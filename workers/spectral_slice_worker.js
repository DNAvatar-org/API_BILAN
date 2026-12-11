// File: API_BILAN/workers/spectral_slice_worker.js - Tranche spectrale pour parallélisation (découpage bande λ)
// Desc: Tranche (lambda_range, layers) → transfert radiatif → Float32Array transféré au main (Transferable, zero-copy).
// Version 0.20.0
// - v0.20.0 (2026-12-11): tropopause de chaque zone (p.iTropZones) ; ozone et eau de la zone dans la transmission de sa pile.
// - v0.19.0 (2026-12-11): flux montant PROPRE à chaque zone jusqu'à la tropopause (opacités de la colonne, sources à la température de la
//   zone), pour l'équilibre de la stratosphère de chaque zone.
// - v0.18.0 (2026-12-06): bande 1150–1450 cm⁻¹ : κ du mélange CH₄ + H₂O + N₂O par couche (km_C, km_H, km_N, calculations.js kappaMelange).
// - v0.17.0 (2026-12-01): une tranche à cheval sur deux couches de stratosphère compte dans chacune pour sa part (L.strates, L.parts).
// - v0.16.0 (2026-11-16): CO₂ et CH₄ lus à la pression de leur auto-élargissement (iPCO2, iPCH4), comme H₂O.
// Copyright 2025 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.
// Date: [November 16, 2026]


/**
 * Corps du worker. Une seule source, deux usages :
 *   • dans un Worker  → self.onmessage est posé, le worker écoute (appel immédiat plus bas) ;
 *   • dans une page   → publié sur window, worker_pool.js en fait un Blob (seul chemin possible en file://).
 */
function spectralSliceWorkerMain() {
    'use strict';

    function planck(lambda, T, cst) {
        var h = cst.PLANCK_H, c = cst.SPEED_OF_LIGHT, k = cst.BOLTZMANN_KB, cap = cst.MAX_PLANCK_SAFE;
        var term1 = (2 * h * c * c) / Math.pow(lambda, 5);
        var term2 = Math.exp((h * c) / (lambda * k * T)) - 1;
        return Math.min(term1 / term2, cap);   // même loi que PHYS.planckFunction (le worker n'a pas window)
    }

    /** σ à la pression de la couche entre deux nœuds de pression, chacun déjà interpolé en T. */
    function enPression(s0, s1, v) {
        return Math.pow(s0, 1 - v) * Math.pow(s1, v);
    }

    /** ln σ bilinéaire en (1/T, ln P) entre les quatre nœuds s[T][P] : S(T) ∝ Q(T)⁻¹·exp(−c₂E''/T) (Rothman et al. 1998,
     *  JQSRT 60:665 ; Gordon et al. 2022, JQSRT 277:107949). Un nœud nul (aucune raie) ne pèse que si son poids est > 0. */
    function enTP(s00, s10, s01, s11, u, v) {
        return Math.pow(s00, (1 - u) * (1 - v)) * Math.pow(s10, u * (1 - v)) * Math.pow(s01, (1 - u) * v) * Math.pow(s11, u * v);
    }

    var TAU_EFF_MIN = 0;
    var TAU_EFF_MAX = 700;
    var MAX_FLUX_PER_BAND = 1e15;

    // runSliceTransfer : écrit dans un Float32Array local
    // puis transfère l'ownership au main thread (Transferable, zero-copy, sans SharedArrayBuffer).
    // Layout: resultBuf[i * nL + j] pour la tranche de taille nL = jEnd - jStart.
    // Réf : Elsasser 1942, Harvard Meteorological Studies n° 6 ; Goody & Yung 1989, Atmospheric Radiation (Oxford University Press) ; Liou 2002, An Introduction to Atmospheric Radiation (Academic Press) — doc/equation.html#eq-epaisseur-optique-une-couche ; doc/equation.html#eq-equation-schwarzschild-flux-montant
    function runSliceTransfer(p) {
        var cstUse = p.constants;
        var lambda_range = p.lambda_range;
        var lambda_weights = p.lambda_weights;
        // Tables σ[iT·nP + iP][j] (m²/molécule) sur la grille de températures et de pressions ; chaque couche porte iT, wT (linéaire
        // en T) et iP, wP (ln σ linéaire en ln P : σ = σ₀^(1−wP)·σ₁^wP ; un σ nul, aucune raie dans la fenêtre, reste nul).
        var nP = p.nP;
        var sigma_CO2 = p.sigma_CO2;
        var sigma_H2O = p.sigma_H2O;
        var sigma_CH4 = p.sigma_CH4;
        var sigma_O3 = p.sigma_O3;   // O₃ : toute la colonne, forme AFGL (troposphère comprise)
        var sigma_N2O = p.sigma_N2O;
        var cont_self = p.cont_self, cont_foreign = p.cont_foreign;   // MT_CKD [iT][λ] (calculations.js, tablesContinuum)
        // κ [m⁻¹] du mélange CH₄ + H₂O + N₂O par couche, aux points j ∈ [mel0, mel0 + nK) de la tranche (calculations.js, kappaMelange) ;
        // σ de ces trois gaz y vaut 0 (tablesSigma).
        var mel0 = p.mel0, km_C = p.km_C, km_H = p.km_H, km_N = p.km_N, nK = km_C[0].length;
        var cia_CO2 = p.cia_CO2;               // k(λ, T) [cm⁵/molécule²], HITRAN CIA CO₂–CO₂ (tables par T, comme σ)
        var earth_flux = p.earth_flux;
        var layers = p.layers;
        var i_trop = p.i_trop;
        var effective_delta_lambda = p.effective_delta_lambda;
        var D = p.diffusivite;   // flux isotrope : transmission exp(−D·τ_vertical) (EARTH.DIFFUSIVITE, Elsasser)
        var nL = lambda_range.length;
        var nZ = layers.length;
        // Float32Array local : transféré (zero-copy) après calcul
        var resultBuf = new Float32Array(nZ * nL);
        var flux_in = earth_flux.slice();
        // Attribution EDS PAR LONGUEUR D'ONDE (v0.6.0). C'étaient quatre scalaires ; ce sont
        // maintenant quatre spectres, sommés sur les couches mais pas sur λ. Les totaux se
        // retrouvent en sommant à la fin — mêmes nombres, à l'ordre d'addition près.
        // Coût : on remplace 4 `+=` scalaires par 4 `+=` sur Float64Array dans la boucle interne,
        // et 4 allocations de nL par tranche. Pas d'accumulateur supplémentaire.
        // Sert à deux choses : voir DANS QUELLE BANDE chaque gaz piège (le spectre d'émission
        // affiche la part d'EDS par intervalle) et diagnostiquer les nuages, dont le piégeage
        // ne vit que dans la fenêtre 8-12 µm et se noyait dans un scalaire.
        var blk_CO2 = new Float64Array(nL), blk_H2O = new Float64Array(nL);
        var blk_CH4 = new Float64Array(nL), blk_cld = new Float64Array(nL);
        var sum_blocked_cont = 0;
        // Transmission de CHAQUE couche de stratosphère par λ (layout [k·nL + j]) : leurs émissivités 1 − t servent à leur équilibre
        // radiatif (equilibreStratosphere, calculations.js). L.strates / L.parts : les couches de la stratosphère que la tranche couvre et ses parts ([] dans la troposphère).
        var nS = p.nStrates;
        var t_strato = new Float64Array(nS * nL).fill(1);
        // FLUX MONTANT DE CHAQUE ZONE (p.fluxZones : seulement pour l'équilibre de la stratosphère) : les mêmes opacités que la colonne
        // (F↑ est linéaire dans ses sources), mais l'émission de la surface et de chaque couche de la troposphère à la température de
        // LA ZONE (p.TsZones, L.Tz) — B(T_z) développé à l'ordre 2 autour de B(T) de la couche, B(T + d) ≈ B + B'd + B''d²/2. Relevé
        // sous la tranche de la tropopause DE LA ZONE (fZbas) et sur elle (fZhaut, p.iTropZones), lus par equilibreStratosphere.
        var nZo = p.fluxZones ? p.TsZones.length : 0;
        var fZ = new Float64Array(nZo * nL), fZbas = new Float64Array(nZo * nL), fZhaut = new Float64Array(nZo * nL);
        var hcK = cstUse.PLANCK_H * cstUse.SPEED_OF_LIGHT / cstUse.BOLTZMANN_KB;
        for (var zo = 0; zo < nZo; zo++) for (var j0 = 0; j0 < nL; j0++) {
            fZ[zo * nL + j0] = Math.PI * planck(lambda_range[j0], p.TsZones[zo], cstUse) * effective_delta_lambda * lambda_weights[j0];
        }
        fZbas.set(fZ); fZhaut.set(fZ);

        for (var i = 0; i < nZ; i++) {
            var L = layers[i];
            var n_air = L.n_air, n_CO2 = L.n_CO2, n_H2O = L.n_H2O, n_CH4 = L.n_CH4, n_O3 = L.n_O3, n_N2O = L.n_N2O;
            var T = L.T;
            var delta_z_real = L.delta_z_real;
            var a = L.iT, w = L.wT, u = L.uT, q = L.qT;   // w : linéaire en T ; u : ln σ en 1/T ; q : ln en ln T (continuum)
            var r = a * nP + L.iP, v = L.wP, rH = a * nP + L.iPH2O, vH = L.wPH2O;   // lignes (T bas, P bas) ; T haut : + nP
            var rC = a * nP + L.iPCO2, vC = L.wPCO2, rM = a * nP + L.iPCH4, vM = L.wPCH4;   // CO₂, CH₄ : pression de l'auto-élargissement
            var sC00 = sigma_CO2[rC], sC01 = sigma_CO2[rC + 1], sC10 = sigma_CO2[rC + nP], sC11 = sigma_CO2[rC + nP + 1];
            var sM00 = sigma_CH4[rM], sM01 = sigma_CH4[rM + 1], sM10 = sigma_CH4[rM + nP], sM11 = sigma_CH4[rM + nP + 1];
            var sO00 = sigma_O3[r], sO01 = sigma_O3[r + 1], sO10 = sigma_O3[r + nP], sO11 = sigma_O3[r + nP + 1];
            var sN00 = sigma_N2O[r], sN01 = sigma_N2O[r + 1], sN10 = sigma_N2O[r + nP], sN11 = sigma_N2O[r + nP + 1];
            var sH00 = sigma_H2O[rH], sH01 = sigma_H2O[rH + 1], sH10 = sigma_H2O[rH + nP], sH11 = sigma_H2O[rH + nP + 1];
            var cC0 = cia_CO2[a], cC1 = cia_CO2[a + 1];
            var nCO2cm3 = n_CO2 * 1e-6;                  // [molécules/cm³]
            var cS0 = cont_self[a], cS1 = cont_self[a + 1], cF0 = cont_foreign[a], cF1 = cont_foreign[a + 1];
            var cs = L.contSelf, cf = L.contForeign;
            var is_trop = (i < i_trop);
            var tau_cloud_layer = L.tauNuage;
            var kmC = km_C[i], kmH = km_H[i], kmN = km_N[i];   // nuages de la couche (profilAtmosphere : condensat adiabatique, Martin et al. 1994)

            for (var j = 0; j < nL; j++) {
                var lambda = lambda_range[j];
                var kappa_CO2 = enTP(sC00[j], sC10[j], sC01[j], sC11[j], u, vC) * n_CO2;
                var kappa_H2O = enTP(sH00[j], sH10[j], sH01[j], sH11[j], u, vH) * n_H2O;
                var kappa_CH4 = (L.lnTCH4 ? enTP(sM00[j], sM10[j], sM01[j], sM11[j], u, vM)
                    : enPression(sM00[j] + w * (sM10[j] - sM00[j]), sM01[j] + w * (sM11[j] - sM01[j]), vM)) * n_CH4;
                var kappa_cont = enPression(cS0[j], cS1[j], q) * cs + enPression(cF0[j], cF1[j], q) * cf;   // continuum H₂O, m⁻¹ (ln en ln T)
                // CIA CO₂–CO₂ : κ [cm⁻¹] = k·n², ×100 → m⁻¹. Comptée avec le CO₂ (attribution EDS).
                var kappa_CIA = (cC0[j] + w * (cC1[j] - cC0[j])) * nCO2cm3 * nCO2cm3 * 100;
                var kappa_O3 = n_O3 > 0 ? (L.lnTO3 ? enTP(sO00[j], sO10[j], sO01[j], sO11[j], u, v)
                    : enPression(sO00[j] + w * (sO10[j] - sO00[j]), sO01[j] + w * (sO11[j] - sO01[j]), v)) * n_O3 : 0;
                var kappa_N2O = n_N2O > 0 ? enTP(sN00[j], sN10[j], sN01[j], sN11[j], u, v) * n_N2O : 0;
                var m = j - mel0;
                if (m >= 0 && m < nK) { kappa_CH4 += kmC[m]; kappa_H2O += kmH[m]; kappa_N2O += kmN[m]; }   // point du mélange
                var kappa = kappa_CO2 + kappa_CIA + kappa_H2O + kappa_CH4 + kappa_cont + kappa_O3 + kappa_N2O;
                var tau = Math.min(Math.max(D * (kappa * delta_z_real + tau_cloud_layer), TAU_EFF_MIN), TAU_EFF_MAX);
                var transmission = Math.exp(-tau);
                var emissivity = 1 - transmission;
                var has_absorption = (n_CO2 > 0) || (n_H2O > 1e-10) || (n_CH4 > 1e-10) || (n_O3 > 0) || (n_N2O > 0) || (tau_cloud_layer > 1e-10);
                var upval;
                if (!has_absorption) {
                    upval = Math.min(Math.max(flux_in[j], -MAX_FLUX_PER_BAND), MAX_FLUX_PER_BAND);
                } else {
                    var em_flux = emissivity * Math.PI * planck(lambda, T, cstUse) * effective_delta_lambda * lambda_weights[j];
                    var out = flux_in[j] * transmission + em_flux;
                    upval = Math.min(Math.max(out, -MAX_FLUX_PER_BAND), MAX_FLUX_PER_BAND);
                    blk_CO2[j] += flux_in[j] * (1 - Math.exp(-Math.max(0, D * (kappa_CO2 + kappa_CIA) * delta_z_real)));
                    blk_H2O[j] += flux_in[j] * (1 - Math.exp(-Math.max(0, D * (kappa_H2O + kappa_cont) * delta_z_real)));
                    sum_blocked_cont += flux_in[j] * (1 - Math.exp(-Math.max(0, D * kappa_cont * delta_z_real)));
                    blk_CH4[j] += flux_in[j] * (1 - Math.exp(-Math.max(0, D * kappa_CH4 * delta_z_real)));
                    blk_cld[j] += flux_in[j] * (1 - Math.exp(-D * tau_cloud_layer));
                    // part de la tranche dans la pile d'une zone : son ozone et son eau à elle (L.o3Strates, L.h2oStrates : zone / colonne ;
                    // continuum : self ∝ e², étranger ∝ e)
                    for (var m = 0; m < L.strates.length; m++) {
                        var rh = L.h2oStrates[m];
                        var dK = (L.o3Strates[m] - 1) * kappa_O3 + (rh - 1) * kappa_H2O
                            + (rh * rh - 1) * enPression(cS0[j], cS1[j], q) * cs + (rh - 1) * enPression(cF0[j], cF1[j], q) * cf;
                        var tauZ = Math.min(Math.max(tau + D * dK * delta_z_real, TAU_EFF_MIN), TAU_EFF_MAX);
                        t_strato[L.strates[m] * nL + j] *= Math.exp(-L.parts[m] * tauZ);
                    }
                    if (nZo > 0) {
                        var poidsE = emissivity * Math.PI * effective_delta_lambda * lambda_weights[j];
                        var B0 = poidsE > 0 ? em_flux / poidsE : 0;             // B(T) de la couche, celui de em_flux (couche transparente : 0)
                        var x = hcK / (lambda * T), ex = Math.exp(x);
                        var g1 = B0 > 0 ? x * ex / (T * (ex - 1)) : 0;          // B'/B
                        var g2 = B0 > 0 ? g1 * g1 + g1 * (-2 / T + x / (T * (ex - 1))) : 0;   // B''/B
                        for (var zz = 0; zz < nZo; zz++) {
                            if (i >= p.iTropZones[zz]) continue;                 // au-dessus de la tranche de la tropopause de la zone
                            var d = L.Tz[zz] - T, iz = zz * nL + j;
                            fZ[iz] = fZ[iz] * transmission + poidsE * B0 * (1 + g1 * d + 0.5 * g2 * d * d);
                        }
                    }
                }
                resultBuf[i * nL + j] = upval;
                flux_in[j] = upval;
            }
            for (var zs = 0; zs < nZo; zs++) {
                if (i === p.iTropZones[zs] - 2) fZbas.set(fZ.subarray(zs * nL, (zs + 1) * nL), zs * nL);
                if (i === p.iTropZones[zs] - 1) fZhaut.set(fZ.subarray(zs * nL, (zs + 1) * nL), zs * nL);
            }
        }
        // Transférer l'ownership des buffers (zero-copy : le worker perd l'accès après postMessage)
        self.postMessage({
            type: 'sliceTransferDone',
            id: p.id,
            buf: resultBuf.buffer,
            jStart: p.jStart,
            jEnd: p.jEnd,
            // Spectres d'attribution de la tranche (index local 0..jEnd-jStart-1)
            blk_CO2: blk_CO2.buffer,
            blk_H2O: blk_H2O.buffer,
            blk_CH4: blk_CH4.buffer,
            blk_cld: blk_cld.buffer,
            t_strato: t_strato.buffer,
            fZbas: fZbas.buffer,
            fZhaut: fZhaut.buffer,
            sum_blocked_cont: sum_blocked_cont
        }, [resultBuf.buffer, blk_CO2.buffer, blk_H2O.buffer, blk_CH4.buffer, blk_cld.buffer, t_strato.buffer, fZbas.buffer, fZhaut.buffer]);
    }

    self.onmessage = function (e) {
        var msg = e.data;   // le pool n'envoie que 'slice_transfer'
        try {
            runSliceTransfer(msg); // postMessage avec Transferable est dans runSliceTransfer
        } catch (err) {
            // Transport de l'erreur vers le thread principal (worker_pool la rejette) : rien n'est avalé.
            self.postMessage({ type: 'sliceError', id: msg.id, error: String(err) });
        }
    };
}

// Dans un Worker, self n'est pas window : on démarre. Dans une page, on se contente de se publier.
if (typeof window !== 'undefined' && typeof self !== 'undefined' && self === window) {
    window.__SPECTRAL_WORKER_MAIN__ = spectralSliceWorkerMain;
} else {
    spectralSliceWorkerMain();
}
