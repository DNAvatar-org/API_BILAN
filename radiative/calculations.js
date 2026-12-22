// File: API_BILAN/radiative/calculations.js - Calculs de transfert radiatif
// Desc: Module de calculs radiatifs
// Version 1.34.0 — attribution EDS par retrait : 🧯 (les treize gaz halogénés du transfert) a sa part ; huit passes.
// Version 1.33.1 — kMelange : la table ln k déjà en Int16 (data/k_melange.zip, lue au chargement) au lieu du base64.
// Version 1.33.0 — nuages hauts : leur part de glace à tHaut (1 − fLiquide) au lieu de la porte « tout glace » à −40 °C.
// Version 1.32.0 — stabilité barocline : λ·Δ_ma (O'Gorman 2011), σ_I et latitude de EARTH.PROFIL (jauges).
// Version 1.31.0 — gaz halogénés (CFC, HCFC, HFC, CCl₄, SF₆) : κ_halo du mélange de la date par couche (chimie/halogenes.js), retrait 🧯.
// Version 1.30.1 — ozone de la date : sans troposphère, pas de part troposphérique (0/0), un écart troposphérique y est un crash.
// Version 1.30.0 — ozone de la date : chaque couche (troposphère, stratosphère) prend l'écart mesuré de sa colonne (🚂, 📱).
// Version 1.29.0 — troposphère barocline : gradient le plus faible de la parcelle et de Held, couche par couche (sans plafond).
// Version 1.28.0 — stabilité humide de la zone barocline (O'Gorman 2011, λ = 1) : Δ = Δ_h + Δ_ma.
// Version 1.27.0 — base des nuages bas et niveau des hauts (p/p_s) transmis au solaire (Rayleigh entre les nuages).
// Version 1.26.4
// - v1.26.4 (2026-12-06): vapeur de la stratosphère prise À la tropopause (pTrop), non au bout de son pas ; le pas de la tropopause compté à
//   l'eau de la colonne ; Γ_d de Held à l'interface p_I interpolée ; pas saturé de la parcelle coupé au point triple (LOI.pasHumide).
// - v1.26.3 (2026-12-06): niveau des nuages moyens et des enclumes au franchissement exact de leur seuil (interpolation dans le pas).
// - v1.26.2 (2026-12-06): vapeur sous la base : le pas raccourci au niveau de condensation compté sous le nuage (continue en T̄).
// - v1.26.1 (2026-12-02): colonne d'ozone lue dans DATA['🫧']['🛡'] (référence unique).
// - v1.26.0 (2026-12-02): attribution EDS par retrait : O₃ (🛡) et N₂O (🍳) retirés à leur tour (deux passes spectrales de plus).
// - v1.25.0 (2026-12-01): pôles : stabilité globale de la zone barocline (Schneider & Walker 2006) au lieu de la parcelle seule.
// - v1.24.0 (2026-12-01): latitudes moyennes : tropopause de Held 1982 (gradient de Stone sur la profondeur de la troposphère, hauteur
//   par le raccord à la stratosphère en équilibre radiatif) ; sans tropopause dans la grille : crash.
// - v1.23.0 (2026-12-01): stratosphère résolue à la tolérance (marche en temps implicite, graine grise du transfert) ; tranches de
//   grille réparties entre couches et tropopause interpolée : l'équilibre est continu en T̄ (plus de marche d'OLR).
// - v1.22.0 (2026-11-18): nuages moyens : la glace précipite, ils gardent τ × f_liq (C45).
// - v1.21.0 (2026-11-18): couverture des nuages bas selon T̄ et la mer libre (rétroaction mesurée, C43).
// - v1.20.0 (2026-11-17): nuages moyens à leur température : part liquide fLiqMoyen ; phase de Hu et al. 2010 (C40).
// - v1.19.1 (2026-11-17): auto-élargissement en pression partielle (n_gaz·k_B·T) : plus de 0/0 dans le vide (⚫).
// - v1.19.0 (2026-11-16): auto-élargissement du CO₂ (1,32) et du CH₄ (1,35) comme celui de H₂O (pression effective de la couche).
// - v1.18.0 (2026-11-06): stratosphère en N_STRATES couches en équilibre radiatif (flux montant et descendant), ozone à la
//   forme verticale mesurée (data/ozone_afgl.js).
// - v1.17.0 (2026-11-06): continuum H₂O MT_CKD 4.3 (tablesContinuum) au lieu de Roberts 1976 ; stratosphère en équilibre radiatif raie par raie, ozone compris (equilibreStratosphere) : le
//   forçage équilibré est le forçage ajusté ; pas saturé hydrostatique (la vapeur suit p_sat, pas le mélange).
// - v1.16.0 (2026-10-30): sections efficaces à la pression de la couche (tables σ(λ, T, P), ln σ linéaire en ln P) au lieu de
//   σ(1 atm)·√(P/P₀).
// Date: [December 15, 2026]
// - v1.25.0 (2026-12-01): fractions de nuages par zone (CALIPSO-GOCCP) ; colonne IR aux fractions moyennes d'aire.
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.


// Réf : Chase 1998, J. Phys. Chem. Ref. Data Monograph 9 — doc/equation.html#eq-hydrostatique-adiabatique-seche ; Pierrehumbert 2010, Principles of Planetary Climate (Cambridge University Press), éq. 2.33 — doc/equation.html#eq-adiabatique-humide-non-diluee
/** [K/m] Gradient vertical de la parcelle de surface de la colonne moyenne : la loi adiabatique du profil (loiAdiabatique) au sol,
 *  sèche — la parcelle part de l'humidité de surface du modèle (🍰🫧💧), sous la saturation. Lu par temperatureAtZ et par la
 *  hauteur d'échelle de la vapeur (PHYS.computeH2OScaleHeight). */
function gradientSurface() {
    const DATA = window.DATA;
    return loiAdiabatique().gammaSec(DATA['🧮']['🧮🌡️'], DATA['💧']['🍰🫧💧']);
}

/** [K] Température de la colonne moyenne à l'altitude z [m] : gradient de la parcelle de surface (gradientSurface) jusqu'à la
 *  tropopause (ATM.calculateTropopauseHeight), isotherme au-dessus. Diagnostic (densités de calculateRadiativeCapacities). */
function temperatureAtZ(z) {
    return window.DATA['🧮']['🧮🌡️'] - gradientSurface() * Math.min(z, window.ATM.calculateTropopauseHeight());
}


function crossSectionCO2(wavelength) {
    const CONST = window.CONST;
    const T_ref = window.HITRAN.T_REF_K;
    const P_ref = CONV.STANDARD_ATMOSPHERE_PA;
    return window.HITRAN.crossSectionCO2FromLines(wavelength, T_ref, P_ref);
}

// ── Absorption induite par collisions (CIA) du CO₂ : RETIRÉE le 2026-10-13 ──────────────────────────────────────
// Ce n'était pas une mesure : un profil inventé (deux gaussiennes, dont une à 11 µm en pleine fenêtre atmosphérique)
// multiplié par EARTH.CIA_CO2_SCALE = 1e-2, soit 100 fois l'ordre de grandeur de Gruszka & Borysow 1997 (~1e-4
// m⁻¹/amagat² au pic de l'infrarouge lointain), « pour sortir du snowball ». Sur l'Archéen (0,23 bar de CO₂) il fermait
// la fenêtre à lui seul (τ ≈ 16) : OLR 108 W/m² à 288 K. La vraie CIA du CO₂ (bandes roto-translationnelles < 250 cm⁻¹,
// bandes du dimère vers 7 µm) est faible dans la fenêtre sous le bar ; elle reviendra avec les tables mesurées HITRAN CIA.

function crossSectionH2O(wavelength) {
    const CONST = window.CONST;
    const T_ref = window.HITRAN.T_REF_K;
    const P_ref = CONV.STANDARD_ATMOSPHERE_PA;
    return window.HITRAN.crossSectionH2OFromLines(wavelength, T_ref, P_ref);
}

function waterVaporFractionAtZ(z) {
    const DATA = window.DATA;
    // Sans océan possible (PHYS.eauSansLiquide) : rien ne condense près de la surface, la vapeur est bien mélangée
    // (profilVapeurSeule porte le profil complet). Avec océan : vapeur saturée le long du gradient,
    // H_vap = 1/(Γ·d ln p_sat/dT) — physics.js.
    if (window.PHYS.eauSansLiquide()) return DATA['💧']['🍰🫧💧'];
    return DATA['💧']['🍰🫧💧'] * Math.exp(-z / window.PHYS.computeH2OScaleHeight());
}

// ════════════════════════════════════════════════════════════════════════════
// MT_CKD H₂O continuum (Mlawer et al. 2012 JQSRT v3.5 — paramétrique simplifié)
// ════════════════════════════════════════════════════════════════════════════
// PWV (Precipitable Water Vapor) [kg/m²] : intégrale de la densité massique H₂O.
//   ∫ ρ_H₂O(z) dz = ∫ n_air(z) × r(z) × M_H₂O / N_A dz
// Avec n_air(z) = n_0·exp(-z/H_air) et r(z) = r_0·exp(-z/H_H₂O) :
//   PWV = n_0 × r_0 × M_H₂O × k_B / R_GAS × H_eff   où H_eff = 1/(1/H_air + 1/H_H₂O)
// (k_B / R_GAS = 1/N_A ; on exprime sans Avogadro explicite)
function computePWV() {
    const DATA = window.DATA;
    const CONST = window.CONST;
    // Sans vapeur (r0 = 0) ou sans atmosphère (n_air_0 = 0), le produit vaut 0 de lui-même.
    const r0 = DATA['💧']['🍰🫧💧'];
    const T = DATA['🧮']['🧮🌡️'];
    const g = DATA['📅']['🍎'];
    const H_air = (CONST.R_GAS * T) / (DATA['🫧']['🧪'] * g);
    const H_H2O = window.PHYS.computeH2OScaleHeight();
    const H_eff = 1 / (1 / H_air + 1 / H_H2O);
    const n_air_0 = window.ATM.airNumberDensityAtZ(0);
    // column [molec/m²] = n_air_0 × r_0 × H_eff ; mass [kg/m²] = column × M_H₂O / N_A ; N_A = R_GAS / k_B
    return n_air_0 * r0 * CONST.M_H2O * CONST.BOLTZMANN_KB * H_eff / CONST.R_GAS;
}

// ═══ SECTIONS EFFICACES À LA TEMPÉRATURE ET À LA PRESSION DE LA COUCHE ═══════════════════════════════
// HITRAN donne S(296 K), l'énergie de l'état bas E'' et les coefficients d'élargissement : hitran.js en tire S(T), la largeur
// de Lorentz γ_L = P·[x_s γ_self(T) + (1 − x_s) γ_air(T)] et la largeur Doppler γ_D(T). Tables σ(λ) sur une grille de
// températures et de pressions, interpolées à la (T, P) de chaque couche : linéairement en T ; en P, ln σ linéaire en ln P,
// exact pour σ ∝ P^a (aile de Lorentz a = 1, centre d'une raie de Lorentz a = −1, raie gaussienne a = 0). Un point de la grille
// spectrale est presque toujours dans les ailes (points espacés de 2 à 8 cm⁻¹, raies larges de 0,07 cm⁻¹ à 1 atm) : σ y décroît
// comme P. La loi σ(1 atm)·√(P/P₀) est la limite des raies fortes de la largeur équivalente d'une BANDE, pas celle d'une section
// efficace en un point : elle doublerait les ailes vers 250 hPa (forçage du CH₄ de 📱 ×1,45 au sommet, contrôle raie par raie
// dense à 0,01 cm⁻¹).
// Calculées une fois par grille spectrale (mémoire : clé = nombre de bins et bornes).
// ⚠️ La liste de raies est celle de HITRAN (raies fortes à 296 K), pas HITEMP : les bandes chaudes qui comptent
//    au-delà de ~1 000 K y sont incomplètes. S(T) est juste pour les raies présentes ; les absentes manquent.
const T_GRILLE_SIGMA = [20, 50, 100, 160, 220, 280, 350, 500, 800, 1300, 2000, 3000];   // [K] (20 K : le solveur explore des surfaces très froides — 44 K vu au banc, 🏂)
// [atm] demi-décades de 10⁻⁵ à 10⁴ atm. Sous 10⁻⁵ atm, γ_L/γ_D < 10⁻³ : raies gaussiennes, σ ne dépend plus de P, la table de
// 10⁻⁵ atm vaut. Au-dessus de 10⁴ atm : hors domaine (erreur).
const P_GRILLE_SIGMA = Array.from({ length: 19 }, (_, k) => Math.pow(10, k / 2 - 5));
const _tablesSigma = {};
// Réf : Kochanov et al. 2016, J. Quant. Spectrosc. Radiat. Transfer 177:15 — doc/equation.html#eq-elargissement-par-pression
/** Tables σ [m²/molécule] : t[gaz][iT·nP + iP][j] à T_GRILLE_SIGMA[iT], P_GRILLE_SIGMA[iP], lambda_range[j].
 *  Au-dessus de sa table TIPS (O₃ 1000 K, CH₄ 2500 K), une molécule a σ = 0 : elle s'y dissocie (O₃ dès quelques centaines de
 *  kelvins, CH₄ par pyrolyse), sa fonction de partition n'y est d'ailleurs pas publiée. */
function tablesSigma(lambda_range, melange) {
    const cle = lambda_range.length + ':' + lambda_range[0] + ':' + lambda_range[lambda_range.length - 1];
    if (cle in _tablesSigma) return _tablesSigma[cle];
    const P_Pa = P_GRILLE_SIGMA.map((p) => p * CONV.STANDARD_ATMOSPHERE_PA);
    const t = { nP: P_GRILLE_SIGMA.length, CO2: [], H2O: [], CH4: [], O3: [], N2O: [] };
    for (const gaz of ['CO2', 'H2O', 'CH4', 'O3', 'N2O']) {
        for (const T of T_GRILLE_SIGMA) {
            const parPoint = T <= window.HITRAN.tMaxTips(gaz)
                // Point du mélange (bande 1150–1450 cm⁻¹, kappaMelange) : CH₄, H₂O et N₂O y absorbent par la k-distribution du mélange,
                // pas par σ au point (σ = 0 ici) ; CO₂ et O₃ (faibles dans la bande) : σ au centre de l'intervalle, comme ailleurs.
                ? lambda_range.map((l, j) => melange[j] !== null && GAZ_MELANGE.includes(gaz) ? P_Pa.map(() => 0)
                    : window.HITRAN.crossSectionsInAir(gaz, l, T, P_Pa))   // [j][iP]
                : lambda_range.map(() => P_Pa.map(() => 0));
            for (let iP = 0; iP < t.nP; iP++) t[gaz].push(parPoint.map((s) => s[iP]));
        }
    }
    _tablesSigma[cle] = t;
    return t;
}

// k-DISTRIBUTION DU MÉLANGE CH₄ + H₂O + N₂O de la bande 1150–1450 cm⁻¹ (data/k_melange.js). À ~9 cm⁻¹ par point, la grille en λ
// échantillonne des raies larges de 0,002–0,1 cm⁻¹ : le forçage du CH₄ y est faux de ×1,8 (r132 GA). Recouvrement au hasard entre gaz
// (Lacis & Oinas 1991) : −7 % sur le CH₄ (r134, raies du CH₄ dans les creux de H₂O). Ici, comme RRTM (Mlawer et al. 1997, J. Geophys.
// Res. 102:16663, § 2) : la k-distribution du MÉLANGE, triée à chaque (T, P) de la table et à chaque composition (η = part du CH₄ dans
// CH₄ + H₂O, ζ = part du N₂O, parts d'absorption moyenne a_g = n_g⟨σ_g⟩) ; couche : κ = A·k(η, ζ, g) à ses quatre nœuds (T, P),
// interpolé en (η, ζ) puis ln κ bilinéaire en (1/T, ln P). Hors moteur (r135, profil de 📱, raie par raie à 0,005 cm⁻¹) : forçages
// CH₄ 368 → 700, 700 → 1 800, N₂O 275 → 200 à +0,6 / +1,7 / +0,4 %, découpage (10 cm⁻¹, 12 rangs, 11 η, 9 ζ) pris sur la convergence.
const GAZ_MELANGE = ['CH4', 'H2O', 'N2O'];
let _kMelange = null;
/** k du mélange décodé une fois : Float32Array, indice (((nœud·nI + i)·nV + z·nE + e)·nG + g), nœud = iT·nP + iP. */
function kMelange() {
    if (_kMelange) return _kMelange;
    const K = window.K_MELANGE;
    if (K.T.join() !== T_GRILLE_SIGMA.join() || K.nP !== P_GRILLE_SIGMA.length) throw new Error('[k_melange] table engendrée sur une autre grille (T, P) que T_GRILLE_SIGMA × P_GRILLE_SIGMA');
    const q = K.lnk.q, k = new Float32Array(q.length);   // lue dans data/k_melange.zip au chargement
    for (let i = 0; i < q.length; i++) k[i] = q[i] === -32768 ? 0 : Math.exp(K.lnk.lmin + (q[i] + 32767) * K.lnk.pas);
    _kMelange = { K: K, k: k, nI: Math.round((K.nu1 - K.nu0) / K.dI), nE: K.ETA.length, nZ: K.ZETA.length, nG: K.F.length - 1 };
    return _kMelange;
}
/** κ [m⁻¹] du mélange, par couche et par point du mélange (melange[j0 + m] = { i, g }), réparti entre CH₄, H₂O et N₂O au prorata de
 *  leurs parts d'absorption moyenne (attribution EDS). Pression des nœuds : celle de la vapeur (auto-élargissement), qui domine le
 *  mélange là où sa pression effective s'écarte de P ; ailleurs elle vaut P. */
function kappaMelange(couches, melange, j0, nMel) {
    const M = kMelange(), K = M.K, k = M.k, nP = P_GRILLE_SIGMA.length, nI = M.nI, nE = M.nE, nZ = M.nZ, nG = M.nG, nV = nE * nZ;
    const out = { C: [], H: [], N: [] };
    for (const c of couches) {
        const u = c.uT, v = c.wPH2O, n00 = c.iT * nP + c.iPH2O;
        const nodes = [n00, n00 + nP, n00 + 1, n00 + nP + 1], w = [(1 - u) * (1 - v), u * (1 - v), (1 - u) * v, u * v];
        const kap = new Float64Array(nI * nG).fill(1), part = [];   // κ[i·nG + g] = Π_nœuds κ_nœud^w ; part[i] = parts a_g de la couche
        for (let i = 0; i < nI; i++) {
            const ab = [1, 1, 1];
            for (let q = 0; q < 4; q++) {
                const N = nodes[q], aC = c.n_CH4 * K.moy.CH4[N * nI + i], aH = c.n_H2O * K.moy.H2O[N * nI + i], aN = c.n_N2O * K.moy.N2O[N * nI + i], A = aC + aH + aN;
                ab[0] *= Math.pow(aC, w[q]); ab[1] *= Math.pow(aH, w[q]); ab[2] *= Math.pow(aN, w[q]);
                // Sans CH₄ ni H₂O la ligne ζ = 1 ne dépend pas de η ; sans absorbant (A = 0), κ = A·k = 0.
                const ex = aC + aH > 0 ? aC / (aC + aH) : 0, zy = A > 0 ? aN / A : 0;
                let e = 0; while (e < nE - 2 && K.ETA[e + 1] < ex) e++;
                let z = 0; while (z < nZ - 2 && K.ZETA[z + 1] < zy) z++;
                const fx = (ex - K.ETA[e]) / (K.ETA[e + 1] - K.ETA[e]), fy = (zy - K.ZETA[z]) / (K.ZETA[z + 1] - K.ZETA[z]);
                const b00 = ((N * nI + i) * nV + z * nE + e) * nG, b10 = b00 + nG, b01 = b00 + nE * nG, b11 = b01 + nG;
                const c00 = (1 - fx) * (1 - fy), c10 = fx * (1 - fy), c01 = (1 - fx) * fy, c11 = fx * fy;
                for (let g = 0; g < nG; g++) kap[i * nG + g] *= Math.pow(A * (c00 * k[b00 + g] + c10 * k[b10 + g] + c01 * k[b01 + g] + c11 * k[b11 + g]), w[q]);
            }
            const S = ab[0] + ab[1] + ab[2];
            part.push(S > 0 ? [ab[0] / S, ab[1] / S, ab[2] / S] : [0, 0, 0]);
        }
        const rC = new Float64Array(nMel), rH = new Float64Array(nMel), rN = new Float64Array(nMel);
        for (let m = 0; m < nMel; m++) {
            const p = melange[j0 + m], x = kap[p.i * nG + p.g], f = part[p.i];
            rC[m] = x * f[0]; rH[m] = x * f[1]; rN[m] = x * f[2];
        }
        out.C.push(rC); out.H.push(rH); out.N.push(rN);
    }
    return out;
}

/** Encadrement de P [atm] dans la grille, en ln P : { iP, wP } avec ln σ = (1−wP)·ln σ[iP] + wP·ln σ[iP+1]. Sous la grille, la
 *  table de 10⁻⁵ atm (raies gaussiennes) ; au-dessus : erreur. */
function indexPressionSigma(P_atm) {
    const G = P_GRILLE_SIGMA;
    if (!(P_atm <= G[G.length - 1])) throw new Error('[RADIATIVE] P de couche ' + P_atm + ' atm au-dessus de la grille des sections efficaces (' + G[G.length - 1] + ' atm)');
    const x = Math.log(Math.max(P_atm, G[0]) / G[0]) / Math.log(G[1] / G[0]);
    const i = Math.min(Math.floor(x), G.length - 2);
    return { iP: i, wP: x - i };
}

// Absorption induite par collisions CO₂–CO₂ MESURÉE (HITRAN CIA 2024, data/cia_CO2_CO2.js) : table k(λ, T) sur la même
// grille de températures que σ, en cm⁵/molécule² ; le worker en tire κ = k·n_CO₂² (n en molécules/cm³). Interpolation
// linéaire en ν (pas de 1 cm⁻¹) puis en T entre les jeux mesurés ; hors de l'intervalle de T mesuré d'une bande, la
// valeur du jeu le plus proche (⚠️ extrapolation à T constante, déclarée). Hors des bandes : 0.
// Réf : Karman et al. 2019, Icarus 328:160 — doc/equation.html#eq-absorption-induite-par-collisions
const _tablesCIA = {};
function tablesCIA(lambda_range) {
    const cle = lambda_range.length + ':' + lambda_range[0] + ':' + lambda_range[lambda_range.length - 1];
    if (cle in _tablesCIA) return _tablesCIA[cle];
    const bandes = window.HITRAN_CIA_CO2_CO2;
    const kBande = (b, nu, T) => {
        const x = nu - b.nu0;
        if (x < 0 || x > b.k[0].length - 1) return 0;
        const i = Math.min(Math.floor(x), b.k[0].length - 2), f = x - i;
        const kT = (r) => b.k[r][i] + f * (b.k[r][i + 1] - b.k[r][i]);
        if (T <= b.T[0]) return kT(0);
        if (T >= b.T[b.T.length - 1]) return kT(b.T.length - 1);
        let r = 0;
        while (b.T[r + 1] < T) r++;
        const w = (T - b.T[r]) / (b.T[r + 1] - b.T[r]);
        return kT(r) + w * (kT(r + 1) - kT(r));
    };
    const t = T_GRILLE_SIGMA.map((T) => lambda_range.map((l) => {
        const nu = 0.01 / l;                                    // [cm⁻¹]
        return bandes.reduce((s, b) => s + kBande(b, nu, T), 0);
    }));
    _tablesCIA[cle] = t;
    return t;
}

/** Encadrement de T dans la grille : { iT, wT, uT, qT }. Hors grille : erreur.
 *  uT : ln σ linéaire en 1/T, la loi de Boltzmann de S(T) ∝ exp(−c₂E''/T) (raies : Rothman et al. 1998, JQSRT 60:665) ;
 *  qT : ln linéaire en ln T, la loi de puissance (296/T)^texp du continuum MT_CKD (Mlawer et al. 2012) ;
 *  wT : σ linéaire en T (CIA CO₂–CO₂, tables mesurées ; O₃ et CH₄ dans l'intervalle où leur table TIPS s'arrête, ln 0 = −∞). */
function indexTemperatureSigma(T) {
    const G = T_GRILLE_SIGMA;
    if (!(T >= G[0] && T <= G[G.length - 1])) throw new Error('[RADIATIVE] T de couche ' + T + ' K hors de la grille des sections efficaces [' + G[0] + ', ' + G[G.length - 1] + '] K');
    let i = 0;
    while (i < G.length - 2 && G[i + 1] < T) i++;
    return { iT: i, wT: (T - G[i]) / (G[i + 1] - G[i]), uT: (1 / T - 1 / G[i]) / (1 / G[i + 1] - 1 / G[i]), qT: Math.log(T / G[i]) / Math.log(G[i + 1] / G[i]) };
}
/** Le nœud haut de l'intervalle iT est-il sous la table TIPS du gaz (σ > 0 aux deux nœuds) ? Sinon σ = 0 déclaré (tablesSigma) :
 *  interpolation linéaire en T pour ce gaz dans cet intervalle (O₃ au-dessus de 800 K, CH₄ au-dessus de 2 000 K). */
function lnTSigma(gaz, iT) {
    return T_GRILLE_SIGMA[iT + 1] <= window.HITRAN.tMaxTips(gaz);
}

// Auto-élargissement : une molécule d'un gaz élargit ses propres raies plus qu'une molécule d'air — H₂O ≈ 5,3, CO₂ ≈ 1,32,
// CH₄ ≈ 1,35. Négligeable à 1 % de vapeur ou à 400 ppm de CO₂, sensible dans une atmosphère de vapeur ou de CO₂ (Archéen 5–15 %,
// Hadéen 10–50 % de CO₂). Le rapport γ_self/γ_air est tiré des raies elles-mêmes (moyenne pondérée par S), pas posé.
// Réf : Kochanov et al. 2016, J. Quant. Spectrosc. Radiat. Transfer 177:15 — doc/equation.html#eq-auto-elargissement-vapeur
const _rapportSelf = {};
function rapportAutoElargissement(gaz) {
    if (gaz in _rapportSelf) return _rapportSelf[gaz];
    let num = 0, den = 0;
    for (const l of window['HITRAN_LINES_' + gaz]) { num += l.sw * l.gamma_self; den += l.sw * l.gamma_air; }
    _rapportSelf[gaz] = num / den;
    return _rapportSelf[gaz];
}

/**
 * CONTINUUM DE LA VAPEUR D'EAU MT_CKD 4.3 (data/mtckd_h2o.js ; Mlawer et al. 2012, Phil. Trans. R. Soc. A 370:2520) : ce qui
 * absorbe au-delà des raies de Voigt coupées à ±25 cm⁻¹ et privées de leur valeur à 25 cm⁻¹ (la « plinthe », hitran.js) — la
 * convention dans laquelle il a été mesuré. Tables [iT][j] sur T_GRILLE_SIGMA, en cm² molécule⁻¹ par unité de densité réduite :
 *     self(ν, T)    = C_self(ν, 296 K)·(296/T)^texp(ν) · R(ν, T)
 *     foreign(ν, T) = C_foreign(ν, 296 K) · R(ν, T),          R(ν, T) = ν·tanh(c₂ν / 2T) (terme de rayonnement)
 * et κ [cm⁻¹] = n_w·[self·(n_w/n_ref) + foreign·(n_f/n_ref)], n_ref = P_ref/(k T_ref) (1013 hPa, 296 K) : le facteur de couche
 * est dans coucheWorker. Coefficients interpolés linéairement en ν (pas de 10 cm⁻¹). ⚠️ (296/T)^texp est mesuré aux
 * températures atmosphériques : au-dessus de ~350 K et sous ~200 K c'est une extrapolation (atmosphère de vapeur hadéenne).
 */
const _tablesContinuum = {};
function tablesContinuum(lambda_range) {
    const cle = lambda_range.length + ':' + lambda_range[0] + ':' + lambda_range[lambda_range.length - 1];
    if (cle in _tablesContinuum) return _tablesContinuum[cle];
    const M = window.MTCKD_H2O, c2 = window.HITRAN.C2_CMK;
    // Au-delà de la table (ν > 20 000 cm⁻¹, λ < 0,5 µm) : continuum non publié, et sans objet pour l'infrarouge thermique
    // (le solaire de la vapeur est le schéma de Chou & Suarez, solaire.js) : 0, déclaré. En deçà de nu0 : impossible (grille ≥ 10 cm⁻¹).
    const nuMax = M.nu0 + (M.n - 1) * M.pas;
    const coef = (tab, nu) => {
        if (nu >= nuMax) return 0;
        const x = (nu - M.nu0) / M.pas, k = Math.floor(x);
        if (!(k >= 0)) throw new Error('[MT_CKD] ν = ' + nu + ' cm⁻¹ sous la table');
        return tab[k] + (x - k) * (tab[k + 1] - tab[k]);
    };
    const t = { self: [], foreign: [] };
    for (const T of T_GRILLE_SIGMA) {
        t.self.push(lambda_range.map((l) => {
            const nu = 0.01 / l, R = nu * Math.tanh(c2 * nu / (2 * T));
            return coef(M.self, nu) * Math.pow(M.tRef / T, coef(M.texp, nu)) * R;
        }));
        t.foreign.push(lambda_range.map((l) => {
            const nu = 0.01 / l;
            return coef(M.foreign, nu) * nu * Math.tanh(c2 * nu / (2 * T));
        }));
    }
    _tablesContinuum[cle] = t;
    return t;
}

/**
 * Une couche pour le worker. x_v : fraction MOLAIRE de vapeur ; n_H2O_mol = x_v·n_total (continuum, molaire par
 * définition). Sections efficaces à la (T, P) de la couche (tablesSigma) ; pour H₂O, CO₂ et CH₄, l'auto-élargissement donne la
 * pression effective P·(1 + x·(R_self − 1)), x fraction molaire du gaz. CONFIG_COMPUTE.pressureBroadening = false : tables de 1 atm
 * à toutes les couches.
 * Réf : Kochanov et al. 2016, J. Quant. Spectrosc. Radiat. Transfer 177:15 — doc/equation.html#eq-elargissement-par-pression ; MT_CKD 4.3 (Mlawer et al. 2012) — doc/equation.html#eq-continuum-vapeur-eau
 */
function coucheWorker(T, P, n_air, n_CO2, n_H2O, n_CH4, n_O3, n_N2O, x_v, dz, tauNuage) {
    const M = window.MTCKD_H2O;
    const n_ref = M.pRefHpa * 100 / (CONST.BOLTZMANN_KB * M.tRef) * 1e-6;   // [cm⁻³]
    const n_cm3 = n_air * 1e-6, n_w = x_v * n_cm3;
    const P_REF = CONV.STANDARD_ATMOSPHERE_PA;
    const pb = window.CONFIG_COMPUTE.pressureBroadening;
    const it = indexTemperatureSigma(T);
    const P_atm = P / P_REF;
    const ip = indexPressionSigma(pb ? P_atm : 1);
    // P·(1 + x(R−1)) = P + p_gaz(R−1), p_gaz = n_gaz·k_B·T la pression partielle (n = P/k_BT au profil) : nulle dans le vide (⚫, n_air = 0)
    const pEff = (gaz, p_gaz) => indexPressionSigma(pb ? (P + p_gaz * (rapportAutoElargissement(gaz) - 1)) / P_REF : 1);
    const kT = CONST.BOLTZMANN_KB * T;
    const ipH2O = pEff('H2O', x_v * P), ipCO2 = pEff('CO2', n_CO2 * kT), ipCH4 = pEff('CH4', n_CH4 * kT);
    return {
        T: T, n_air: n_air, n_CO2: n_CO2, n_H2O: n_H2O, n_CH4: n_CH4, n_O3: n_O3, n_N2O: n_N2O, delta_z_real: dz,
        n_halo: (1 - x_v) * n_air,   // [m⁻³] air sec, porteur des gaz halogénés : κ = table du mélange (HALOGENES.tableMelange) × n_halo
        tauNuage: tauNuage,   // τ_eff d'absorption IR des nuages de la couche (gris), profilAtmosphere
        strates: [], parts: [], fStrato: 0,   // couches de stratosphère couvertes et parts (profilAtmosphere) ; [] : troposphère
        iT: it.iT, wT: it.wT, uT: it.uT, qT: it.qT,
        lnTO3: lnTSigma('O3', it.iT), lnTCH4: lnTSigma('CH4', it.iT),   // CO₂, H₂O, N₂O : table TIPS jusqu'à 5 000 K, toujours en ln
        iP: ip.iP, wP: ip.wP,                 // O₃, N₂O (traces : sans auto-élargissement)
        iPH2O: ipH2O.iP, wPH2O: ipH2O.wP,     // H₂O, CO₂, CH₄ : pression effective de l'auto-élargissement
        iPCO2: ipCO2.iP, wPCO2: ipCO2.wP,
        iPCH4: ipCH4.iP, wPCH4: ipCH4.wP,
        // Continuum MT_CKD : κ [m⁻¹] = 100·n_w·[self(T)·n_w/n_ref + foreign(T)·n_f/n_ref] (tablesContinuum), n en cm⁻³
        contSelf: 100 * n_w * n_w / n_ref,
        contForeign: 100 * n_w * (n_cm3 - n_w) / n_ref
    };
}

/**
 * PROFIL VERTICAL DE L'ATMOSPHÈRE — une seule loi, de la Terre actuelle à l'atmosphère de vapeur post-impact.
 * Intégré de la surface vers le haut (pas ≤ 100 m), sur les gaz non condensables (a) et la vapeur (c) :
 *   · hydrostatique : dp = −ρ g dz, ρ = (p_a M_a + p_c M_c)/(R T)
 *   · NON SATURÉ (p_c < p_sat(T)) : adiabatique sèche du mélange, dT/dz = −g/c_p(T), composition figée ;
 *   · SATURÉ : adiabatique humide NON DILUÉE (Pierrehumbert 2010, Principles of Planetary Climate, éq. 2.33)
 *       d ln T / d ln p_a = (R_a/c_pa)·[1 + L r/(R_a T)] / [1 + (c_pc/c_pa + (L/(R_c T) − 1)·L/(c_pa T))·r],
 *       r = (R_a/R_c)·p_c/p_a,  p_c = p_sat(T) (IAPWS),  L = R_c T² · d ln p_sat/dT (même courbe) ;
 *     elle tend vers l'adiabatique sèche quand la vapeur est rare et vers la courbe de saturation quand elle domine ;
 *   · STRATOSPHÈRE : N_STRATES couches, chacune à sa température d'équilibre radiatif 🌡️🫧🛩[k] (equilibreStratosphere, raie
 *     par raie, ozone compris), vapeur figée à sa fraction de la tropopause (piège froid), ozone à la forme mesurée. La
 *     tropopause : la parcelle atteint min(🌡️🫧🛩[0], T_surface).
 * c_p(T) de chaque gaz : NIST-JANAF (PHYS.cpMolaire). Densités MOLAIRES (n_i = x_i · p/kT) : l'ancien profil
 * multipliait n_air par des fractions MASSIQUES (CO₂ compté ×1,5, H₂O ×0,6).
 * Remplace : gradient de config 6,5 K/km sous une tropopause RT/Mg × facteur, vapeur en exp(−z/H_vap), isotherme
 * au-dessus — calés sur la Terre actuelle, hors domaine dans une atmosphère chaude et humide.
 * Renvoie { couches, iTrop } (iTrop = 1ʳᵉ couche stratosphérique, pour les nuages).
 * Réf : U.S. Standard Atmosphere 1976, NOAA-S/T 76-1562 — doc/equation.html#eq-humidite-moyenne-altitude ; Stubenrauch et al. 2024, Surv. Geophys. 45:1999 — doc/equation.html#eq-fractions-nuages-bas-hauts ; Marley, Saumon & Goldblatt 2010, ApJL 723:L117 — doc/equation.html#eq-couverture-partielle-dans-transfert ; Hartmann & Larson 2002, GRL 29:1951 ; Kuang & Hartmann 2007, J. Climate 20:2051 ; Young et al. 2018, Earth Syst. Sci. Data 10:583 — doc/equation.html#eq-nuages-hauts-altitude-epaisseurs
 */
/**
 * LOI ADIABATIQUE DU PROFIL, pour la composition et la gravité de DATA (🫧 fractions massiques, 📅 🍎) : la seule loi du gradient
 * vertical du modèle — profilAtmosphere, temperatureAtZ, la hauteur d'échelle de la vapeur (PHYS.computeH2OScaleHeight) et la
 * colonne d'un point de calotte (physics/calottes.js) la lisent.
 *   · non saturé : adiabatique sèche du mélange, dT/dz = −g / [(1 − w_c) c_pa(T) + w_c c_pc(T)] (gammaSec, K/m) ;
 *   · saturé : adiabatique humide non diluée (Pierrehumbert 2010, éq. 2.33), d ln T / d ln p_a (penteHumide) ;
 *   c_p(T) de chaque gaz : NIST-JANAF (PHYS.cpMolaire) ; L = R_c T² d ln p_sat/dT (IAPWS).
 * ascension(T₀, p₀, x₀, z) : état { T [K], p [Pa], pc [Pa, pression partielle de vapeur] } d'une parcelle partie de T₀, p₀ avec
 * la fraction molaire de vapeur x₀, après z mètres de montée, par pas ≤ 100 m, niveau de condensation cherché dans le pas
 * (dichotomie), comme le profil ; repartir de { T, p, pc/p } continue la même montée.
 */
function loiAdiabatique() {
    const DATA = window.DATA;
    const CONST = window.CONST;
    const PHYS = window.PHYS;
    const f = DATA['🫧'];
    const ncs = [
        { w: f['🍰🫧🏭'], M: CONST.M_CO2, cp: 'CO2' },
        { w: f['🍰🫧🐄'], M: CONST.M_CH4, cp: 'CH4' },
        { w: f['🍰🫧🫁'], M: CONST.M_O2, cp: 'O2' },
        { w: f['🍰🫧💨'], M: CONST.M_N2, cp: 'N2' }
    ];
    let nA = 0, wA = 0;
    for (const g of ncs) { nA += g.w / g.M; wA += g.w; }
    const M_a = wA / nA;                                   // [kg/mol] masse molaire des non condensables
    const M_c = CONST.M_H2O;
    const R_a = CONST.R_GAS / M_a, R_c = CONST.R_GAS / M_c;
    const cpa = (T) => ncs.reduce((s, g) => s + g.w * PHYS.cpMolaire(g.cp, T) / g.M, 0) / wA;   // [J/kg/K]
    const cpc = (T) => PHYS.cpMolaire('H2O', T) / M_c;
    const g = DATA['📅']['🍎'];
    /** [K/m] Gradient adiabatique sec du mélange à la fraction massique de vapeur wc. */
    const gammaSec = (T, wc) => g / ((1 - wc) * cpa(T) + wc * cpc(T));
    /** [-] d ln T / d ln p_a de la parcelle saturée à T (p_a, p_c : pressions partielles des non condensables et de la vapeur). */
    const penteHumide = (T, p_a, p_c, dln) => {
        const L = R_c * T * T * dln;
        const r = (R_a / R_c) * p_c / p_a;
        return (R_a / cpa(T)) * (1 + L * r / (R_a * T)) /
            (1 + (cpc(T) / cpa(T) + (L / (R_c * T) - 1) * L / (cpa(T) * T)) * r);
    };
    // Pas SATURÉ de longueur dz depuis (T, p_a, p_c), ρ la densité de l'hydrostatique : Euler sur la pente du départ, de la phase du
    // départ (liquide au-dessus du point triple, glace au point triple et dessous : p_sat change de loi, sa pente saute de L_v à L_s).
    // Le point triple DANS le pas : le pas s'arrête au gel (part h = dz·(T − T_t)/(T − T_fin), T_fin = T_t), la suite repart sur la
    // pente de la glace — comme la condensation dans un pas sec. Pris tout entier sur la pente du départ, le pas qui franchit 0 °C
    // décalait toute la parcelle au-dessus de 0,06 K selon la place du gel dans son pas de 100 m (marche d'OLR de 3,4e-3 W/m²).
    // Renvoie { T, p_a, p_c, dz } : dz la longueur réellement faite.
    const pasHumide = (T, p_a, p_c, rho, dz) => {
        const Tt = CONST.T_TRIPLE_WATER;
        const dln = T > Tt ? PHYS.dLnPSatEau(T) : PHYS.dLnPSatGlace(T);
        const gam = penteHumide(T, p_a, p_c, dln);
        // Hydrostatique : dp_a + dp_c = −ρ g dz, avec dp_c = p_c (d ln p_sat/d ln T)(d ln T/d ln p_a) dp_a/p_a
        // (la vapeur suit la saturation, pas le mélange) : dp_a/dz = −ρ g / [1 + (p_c/p_a)·T·d ln p_sat/dT·γ].
        const kpa = -rho * g / (1 + p_c / p_a * T * dln * gam);
        const Tfin = T + gam * T * kpa * dz / p_a;
        const h = (T > Tt && Tfin < Tt) ? dz * (T - Tt) / (T - Tfin) : dz;
        const Tn = h < dz ? Tt : Tfin;
        return { T: Tn, p_a: p_a + kpa * h, p_c: PHYS.pSatEau(Tn), dz: h };
    };
    const ascension = (T0, p0, x0, z) => {
        let T = T0, p_c = x0 * p0, p_a = p0 - p_c, reste = Math.max(0, z);
        while (reste > 0) {
            let dz = Math.min(100, reste);
            const p = p_a + p_c, rho = (p_a * M_a + p_c * M_c) / (CONST.R_GAS * T);
            if (p_c < PHYS.pSatEau(T) || T >= PHYS.EAU.T_C) {   // non saturé : adiabatique sèche, composition figée
                const gs = gammaSec(T, p_c * M_c / (rho * CONST.R_GAS * T)), x = p_c / p, T1 = T;
                const sec = (h) => ({ T: T1 - gs * h, pn: p - rho * g * h });
                let e = sec(dz);
                if (e.T < PHYS.EAU.T_C && x * e.pn > PHYS.pSatEau(e.T)) {   // condensation dans le pas : s'y arrêter
                    let lo = 0, hi = dz;
                    for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2, s = sec(m); if (x * s.pn > PHYS.pSatEau(s.T)) hi = m; else lo = m; }
                    dz = hi; e = sec(hi);
                }
                T = e.T; p_c = Math.min(x * e.pn, PHYS.pSatEau(e.T)); p_a = e.pn - p_c;
            } else {                                        // saturé : adiabatique humide non diluée (coupée au gel)
                const e = pasHumide(T, p_a, p_c, rho, dz);
                T = e.T; p_a = e.p_a; p_c = e.p_c; dz = e.dz;
            }
            reste -= dz;
        }
        return { T: T, p: p_a + p_c, pc: p_c };
    };
    return { nA: nA, wA: wA, M_a: M_a, M_c: M_c, R_a: R_a, R_c: R_c, g: g, cpa: cpa, cpc: cpc,
        gammaSec: gammaSec, penteHumide: penteHumide, pasHumide: pasHumide, ascension: ascension };
}

// STRATOSPHÈRE EN COUCHES : N_STRATES couches de température chacune en équilibre radiatif (equilibreStratosphere). Les
// N_STRATES − 1 premières découpent la stratosphère en parts égales de ln p, de la tropopause à P_STRATOPAUSE_PA ; la dernière
// prend tout ce qui est au-dessus (mésosphère). 🔢 8 couches : choix numérique. 📡 Stratopause vers 1 hPa (atmosphère standard
// US 1976 : 47–51 km). Une stratosphère isotherme retirait 6,7 à 9,4 W/m² d'OLR à des profils mesurés (doc/CONSTATS.md C18).
const N_STRATES = 8;
const P_STRATOPAUSE_PA = 100;
/** Couche de stratosphère [0, N_STRATES − 1] d'une pression p [Pa], au-dessus d'une tropopause à pTrop [Pa]. */
function strateDe(p, pTrop) {
    return Math.min(N_STRATES - 1, Math.floor(coordStrate(p, pTrop)));
}
/** Coordonnée continue de la stratosphère : (N_STRATES − 1)·ln(pTrop/p)/ln(pTrop/P_STRATOPAUSE_PA), 0 à la tropopause, N_STRATES − 1
 *  à la stratopause ; au-dessus (ou tropopause déjà sous la stratopause) : la dernière couche. */
function coordStrate(p, pTrop) {
    if (!(pTrop > P_STRATOPAUSE_PA) || p <= P_STRATOPAUSE_PA) return Math.max(N_STRATES - 1, (N_STRATES - 1) * Math.log(pTrop / p) / Math.log(pTrop / P_STRATOPAUSE_PA));
    return Math.max(0, (N_STRATES - 1) * Math.log(pTrop / p) / Math.log(pTrop / P_STRATOPAUSE_PA));
}
/** Parts d'une tranche de grille [sBas, sHaut] (coordStrate) dans chaque couche de stratosphère : { k: [...], w: [...] }, Σ w = 1.
 *  Une tranche à cheval sur deux couches en donne à chacune sa part : l'épaisseur optique d'une couche varie continûment avec la
 *  tropopause (une tranche entière qui change de couche faisait une marche d'OLR). */
function partsStrates(sBas, sHaut) {
    // tranche toute dans la dernière couche (au-dessus de la stratopause) : à elle seule, y compris une tranche qui monte au vide
    // (p du haut sous-dépassé à 0 : sHaut = ∞, la part ∞/∞ de la boucle ; atmosphère de vapeur de 🔥 en tranches de ~100 km)
    if (sBas >= N_STRATES - 1) return { k: [N_STRATES - 1], w: [1] };
    const k = [], w = [], L = sHaut - sBas;
    if (!(L > 0)) { const kk = Math.min(N_STRATES - 1, Math.floor(sBas)); return { k: [kk], w: [1] }; }
    for (let kk = Math.min(N_STRATES - 1, Math.floor(sBas)); kk < N_STRATES; kk++) {
        const haut = kk === N_STRATES - 1 ? Infinity : kk + 1;
        const o = Math.min(sHaut, haut) - Math.max(sBas, kk);
        if (o > 0) { k.push(kk); w.push(o / L); }
        if (sHaut <= haut) break;
    }
    return { k: k, w: w };
}
/** FORME de l'ozone (data/ozone_afgl.js) : rapport de mélange x(p) [mol/mol], interpolé en ln p, et ∫₀^p x dp [Pa], qui
 *  normalise la forme à une colonne : N(au-dessus de p) = I(p)·N_A/(M̄ g). Hors de la table : la valeur de son bord. */
const OZONE_FORME = (function () {
    const O = window.OZONE_AFGL;
    const p = O.p_hPa.map((v) => v * 100).reverse(), x = O.x.slice().reverse();   // p croissant
    const I = [p[0] * x[0]];
    for (let i = 1; i < p.length; i++) I.push(I[i - 1] + 0.5 * (x[i] + x[i - 1]) * (p[i] - p[i - 1]));
    const lnp = p.map(Math.log);
    const cherche = (P) => { let i = 0; while (i < p.length - 2 && p[i + 1] < P) i++; return i; };
    return {
        P_TROPOPAUSE_PA: O.P_TROPOPAUSE_HPA * 100,   // [Pa] tropopause de l'atmosphère de la table
        x: (P) => {
            if (P <= p[0]) return x[0];
            if (P >= p[p.length - 1]) return x[x.length - 1];
            const i = cherche(P), u = (Math.log(P) - lnp[i]) / (lnp[i + 1] - lnp[i]);
            return x[i] + u * (x[i + 1] - x[i]);
        },
        I: (P) => {
            if (P <= p[0]) return P * x[0];
            if (P >= p[p.length - 1]) return I[I.length - 1] + x[x.length - 1] * (P - p[p.length - 1]);
            const i = cherche(P), u = (P - p[i]) / (p[i + 1] - p[i]);
            return I[i] + u * (I[i + 1] - I[i]);
        }
    };
})();

/**
 * TEMPÉRATURE DE L'ENVIRONNEMENT DE LA COLONNE [K] en fonction de z [m] : moyenne, pondérée par l'aire (EARTH.ZONES), des
 * profils des trois zones du bilan méridien (surface T_s − dT_z, MERIDIEN.ecarts ; même humidité relative de surface) :
 *   · TROPIQUES : la parcelle de surface (adiabatique sèche puis humide, LOI.ascension) — quasi-équilibre convectif, la parcelle
 *     garde son énergie statique humide jusqu'à la tropopause (Held 1982, J. Atmos. Sci. 39:412, éq. 9) ;
 *   · LATITUDES MOYENNES : le plus CHAUD de la parcelle et du gradient critique de l'ajustement barocline (Stone 1978, J. Atmos.
 *     Sci. 35:561, éq. 4 : ∂T/∂φ = −H (θ₁ − θ₃)/(z₁ − z₃) cot φ, le gradient observé y colle en toutes saisons) inversé : la
 *     stabilité dθ/dz = −(∂T/∂φ) tan φ / H_T, à l'interface σ = 0,6 (600 hPa chez Stone), ∂T/∂φ = 3 T₂ sin φ cos φ (mode P₂ du
 *     bilan méridien, T₂ = 🧮 🌡️🎱) à la latitude centrale de la zone, sur la profondeur H_T de la troposphère (Held 1978, 1982),
 *     et H_T fixée par le raccord à la stratosphère en équilibre radiatif (contrainte radiative de Held 1982) — Held 1982 §4 : la
 *     contrainte qui donne la plus grande stabilité l'emporte ;
 *   · PÔLES : la stabilité globale Δ de la zone barocline (celle de mid), Schneider & Walker 2006 (au-delà de ~70° le critère
 *     LOCAL de Stone perd sa signification, Stone 1978 §2 ; la parcelle seule, quasi sèche à 264 K, donnait 9,1 K/km).
 * Chaque profil s'arrête à la stratosphère (min T_strato). Une moyenne de TEMPÉRATURES (pas de densités : C15) ; la vapeur suit
 * ensuite la loi d'humidité sur cette température. Par pas de 100 m jusqu'à la tropopause de chaque zone, interpolé.
 * Sonde : doc/CONSTATS.md C22–C23 (la colonne de la parcelle de la surface moyenne était trop froide de 4–10 K en altitude).
 */
/**
 * Stabilité globale Δ [K] de la zone barocline extratropicale (Held 1982 §4, Schneider & Walker 2006) : la différence de θ
 * horizontale de la zone mid (latitude centrale), ramenée en T à l'interface σ_I = p_I/p_s = 0,6 de Stone :
 * Δ = σ_I^κ (−∂T/∂φ) tan φ, κ = R/(M_a c_p), c_p = g/Γ_d (gSec [K/m], Γ_d à la température de la parcelle de mid à p_I).
 * Le gradient méridien est celui de l'état (MERIDIEN.penteSym). Lue par temperatureEnvironnement et par la colonne d'un point
 * des calottes (physics/calottes.js) : une stabilité pour toute la zone barocline.
 */
function stabiliteExtratropicale(gSec) {
    const LOI = loiAdiabatique(), P = window.EARTH.PROFIL, sigmaI = P.SIGMA_INTERFACE;
    const phi = P.LAT_BAROCLINE_DEG * Math.PI / 180, kappa = window.CONST.R_GAS / (LOI.M_a * LOI.g / gSec);
    const dTdPhi = window.MERIDIEN.penteSym(Math.sin(phi)) * Math.cos(phi);   // gradient moyen des deux hémisphères (zone)
    return Math.pow(sigmaI, kappa) * -dTdPhi * Math.tan(phi);
}

/** Profil de parcelle d'une zone de surface T0, par pas de 100 m : [{ z, T, p }] jusqu'à T_strato (ou zMax), même humidité relative
 *  de surface que la colonne (x_c0 à T_s). Lu par temperatureEnvironnement et par la stabilité humide de la zone barocline.
 *  T_strato = −∞ : la parcelle jusqu'à zMax, au-delà de la stratosphère (gradients de la troposphère barocline). */
function parcelleZone(T0, T_s, x_c0, P_s, T_strato, zMax) {
    const LOI = loiAdiabatique(), PHYS = window.PHYS, Tc = PHYS.EAU.T_C, PAS = 100;
    const x0 = (T0 < Tc && T_s < Tc) ? Math.min(1, x_c0 * PHYS.pSatEau(T0) / PHYS.pSatEau(T_s)) : x_c0;
    const pts = [{ z: 0, T: T0, p: P_s }];
    let e = { T: T0, p: P_s, pc: x0 * P_s };
    for (let z = PAS; e.T > T_strato && z <= zMax; z += PAS) {
        e = LOI.ascension(e.T, e.p, e.pc / e.p, PAS);
        pts.push({ z: z, T: e.T, p: e.p });
    }
    return pts;
}
/** Altitude [m] où un profil de parcelle atteint T_strato, interpolée entre ses deux derniers points (+∞ s'il ne l'atteint pas ;
 *  0 si la surface est déjà sous T_strato). */
function zAtteintParcelle(pts, T_strato) {
    const n = pts.length;
    if (pts[n - 1].T > T_strato) return Infinity;
    if (n < 2) return 0;
    return pts[n - 2].z + 100 * (pts[n - 2].T - T_strato) / (pts[n - 2].T - pts[n - 1].T);
}
/**
 * GRADIENT DE HELD de la troposphère barocline, Γ_h [K/m], et le profil de la zone (Held 1982, J. Atmos. Sci. 39:412, §4 : des
 * deux contraintes, celle qui donne la plus grande stabilité l'emporte — appliqué COUCHE PAR COUCHE) : Γ_env(z) = min(Γ_p(z), Γ_h),
 * Γ_p le gradient de la parcelle de la zone (la convection humide ne laisse aucune couche moins stable que l'adiabatique humide) et
 * Γ_h constant (l'ajustement barocline, Stone 1978) tel que la troposphère rejoigne l'équilibre radiatif de la stratosphère à la
 * hauteur de Held : Σ_k min(Γ_p,k, Γ_h) dz_k = T_s − T_strato sur [0, H_T]. La stabilité globale Δ = Δ_h + Δ_ma (dont H_T) reste
 * celle de Held et d'O'Gorman ; seule sa RÉPARTITION en z change : la part humide suit la condensation de la parcelle au lieu d'une
 * droite. Une droite (Γ constant) répartissait Δ_ma linéairement ; sous une courbe de saturation convexe (atmosphère de vapeur),
 * elle passait au-dessus de la parcelle tropicale (r195 : +31 K à 10 km, plafond retiré). Sans solution (Δ_h < 0 : la parcelle
 * n'atteint pas T_strato à H_T), Γ_h = +∞ : la zone suit sa parcelle. Résolution exacte (Σ linéaire par morceaux en Γ_h, couches
 * triées par Γ_p). gp [K/m] : gradients de la parcelle par couche ; dz [m] : épaisseurs jusqu'à H_T ; chute = T_s − T_strato [K].
 * Lue par temperatureEnvironnement et par la colonne d'air libre des calottes (physics/calottes.js).
 */
function gradientBarocline(gp, dz, chute) {
    const ordre = gp.map((g, k) => k).sort((a, b) => gp[a] - gp[b]);
    let S = 0, D = dz.reduce((s, d) => s + d, 0);
    for (const k of ordre) {
        const G = (chute - S) / D;              // Γ_h si toutes les couches restantes sont au-dessus de lui
        if (G <= gp[k]) return G;
        S += gp[k] * dz[k];
        D -= dz[k];
    }
    return Infinity;
}

/**
 * Part HUMIDE de la stabilité de la zone barocline, Δ_ma [K] (O'Gorman 2011, J. Atmos. Sci. 68:75, stabilité effective
 * σ_e = σ − λσ*, λ = EARTH.PROFIL.LAMBDA_HUMIDE, l'asymétrie montée / descente ; Juckes 2000 ; Held 1982 §4) : les tourbillons baroclines ramènent la criticité à ~1 sur la
 * stabilité que ressent leur branche ascendante, qui monte SATURÉE ; la stabilité SÈCHE qui en résulte vaut Δ_h + Δ_ma, où Δ_ma est
 * le gain de θ de la parcelle de surface de la zone mid jusqu'à la tropopause : Δ_ma = T_parcelle(z_ma) + Γ_d z_ma − T_s,mid, z_ma =
 * altitude où la parcelle (même humidité relative de surface que la colonne) atteint T_strato. Sans condensation (parcelle sèche,
 * boule de neige) : Δ_ma ≈ 0, Held sec. Rendue multipliée par λ. Mémorisée sur ses entrées (la parcelle de mid de l'état, relue par la
 * colonne de chaque point des calottes). Contrôle (r195) : à la tropopause observée de 30–60° (≈ 216,5 K), H_T ≈ 12 km et
 * Γ ≈ 5,6 K/km pour ≈ 12 km et 5,8 K/km observés (Held sec : 10,4 km, 6,5 K/km).
 */
const stabiliteHumideMid = (() => {
    let cle = '', pts = null, TsMid = 0, zMa = 0;
    return (T_s, x_c0, P_s, T_strato, zMax, gSec) => {
        const k = T_s + '|' + x_c0 + '|' + P_s + '|' + T_strato + '|' + zMax + '|' + window.MERIDIEN.ecarts().mid;
        if (k !== cle) {
            TsMid = T_s - window.MERIDIEN.ecarts().mid;
            pts = parcelleZone(TsMid, T_s, x_c0, P_s, T_strato, zMax);
            zMa = zAtteintParcelle(pts, T_strato);
            if (!(zMa < Infinity)) throw new Error('[stabiliteHumideMid] la parcelle de mid (T_s ' + TsMid + ' K) n\'atteint pas T_strato ' + T_strato + ' K sous ' + zMax + ' m');
            cle = k;
        }
        const TMa = pts.length < 2 ? pts[0].T : T_strato;
        // λ (O'Gorman 2011) : la part de la stabilité humide que ressentent les tourbillons (EARTH.PROFIL.LAMBDA_HUMIDE).
        return { pts: pts, delta: window.EARTH.PROFIL.LAMBDA_HUMIDE * (TMa + gSec * zMa - TsMid) };
    };
})();
/** Δ_ma de l'état courant (mêmes entrées que profilAtmosphere) : lue par la colonne d'un point des calottes (physics/calottes.js). */
function stabiliteHumideEtat(gSec) {
    const D = window.DATA, LOI = loiAdiabatique(), T_s = D['🧮']['🧮🌡️'];
    return stabiliteHumideMid(T_s, fractionVapeurSurface(LOI), D['🫧']['🎈'] * window.CONV.STANDARD_ATMOSPHERE_PA,
        Math.min(D['🫧']['🌡️🫧🛩'][0], T_s), D['🫧']['📏🫧🧿'] * 1000, gSec).delta;   // sommet de la grille (📏🫧🧿, km) : la grille peut ne pas exister encore
}

function temperatureEnvironnement(T_s, x_c0, P_s, T_strato, zMax) {
    const LOI = loiAdiabatique(), PHYS = window.PHYS, CONST = window.CONST;
    const dT = window.MERIDIEN.ecarts();
    const PAS = 100;
    const ascension = (T0) => parcelleZone(T0, T_s, x_c0, P_s, T_strato, zMax);
    const aZ = (pts, z) => {                                        // T(z) d'un profil, la stratosphère au-dessus de son sommet
        const k = Math.floor(z / PAS);
        if (k + 1 >= pts.length) return T_strato;
        const u = z / PAS - k;
        return Math.max(T_strato, pts[k].T + u * (pts[k + 1].T - pts[k].T));
    };
    const zAtteint = (pts) => zAtteintParcelle(pts, T_strato);
    // Troposphère d'une zone à la stabilité globale Δ [K] (Held 1982 §4 : Δθ vertical = Δθ horizontal) : hauteur de Held
    // H_T = (T_s − T_strato + Δ)/Γ_d ; gradient min(Γ_p, Γ_h) couche par couche (gradientBarocline), la parcelle de la zone prolongée
    // jusqu'à H_T (ou jusqu'à son propre T_strato s'il est plus haut) ; au-dessus : T_strato.
    const zoneHeld = (zn, Ts, pts, delta, gSec) => {
        const HT = (Ts - T_strato + delta) / gSec;                                 // [m] hauteur de la tropopause de Held
        const zTop = Math.min(zMax, Math.max(HT, zAtteint(pts)));
        const pp = parcelleZone(Ts, T_s, x_c0, P_s, -Infinity, zTop + PAS);
        const n = Math.max(0, Math.ceil(HT / PAS));                               // couches de [0, H_T], la dernière partielle
        const gp = pp.slice(1).map((q, k) => (pp[k].T - q.T) / PAS);
        const gammaH = gradientBarocline(gp.slice(0, n), gp.slice(0, n).map((g, k) => Math.min(PAS, HT - k * PAS)), Ts - T_strato);
        const prof = [{ z: 0, T: Ts }];
        for (let k = 0; prof[k].T > T_strato && k < gp.length; k++) prof.push({ z: (k + 1) * PAS, T: prof[k].T - Math.min(gp[k], gammaH) * PAS });
        return { cle: zn.cle, Ts: Ts, f: zn.f, T: (z) => aZ(prof, z), gammaHeld: gammaH, HT: HT, delta: delta, zStrato: zAtteint(prof) };
    };
    const pI = window.EARTH.PROFIL.SIGMA_INTERFACE * P_s;
    // Γ_d à l'interface p_I, la température de la parcelle interpolée en ln p entre les deux points de 100 m qui l'encadrent. Prise
    // au premier point sous p_I, elle suivait la place de p_I dans son pas : c_p(T) sautait de ~0,7 K de T d'un nœud à l'autre, Γ, H_T
    // et Δ de Held avec lui — toute la troposphère des zones mid et pol bougeait de 0,03 K d'un coup (marche d'OLR de 4e-3 W/m²).
    const gSecI = (pts) => {
        const iI = pts.findIndex((q) => q.p <= pI);
        if (iI < 0) return LOI.gammaSec(pts[pts.length - 1].T, 0);
        const a = pts[iI - 1], b = pts[iI], f = Math.log(a.p / pI) / Math.log(a.p / b.p);
        return LOI.gammaSec(a.T + f * (b.T - a.T), 0);
    };
    const TsMid = T_s - dT.mid, ptsMid = stabiliteHumideMid(T_s, x_c0, P_s, T_strato, zMax, 0).pts;
    const gSecMid = gSecI(ptsMid);
    // [K] stabilité globale des extratropiques : part sèche (gradient horizontal, Held) + part humide (branche ascendante saturée)
    const deltaMa = stabiliteHumideMid(T_s, x_c0, P_s, T_strato, zMax, gSecMid).delta;
    const deltaExtra = stabiliteExtratropicale(gSecMid) + deltaMa;
    const zones = window.EARTH.ZONES.map((zn) => {
        const Ts = T_s - dT[zn.cle], pts = zn.cle === 'mid' ? ptsMid : ascension(Ts);
        if (zn.cle === 'trop') return { cle: zn.cle, Ts: Ts, f: zn.f, T: (z) => aZ(pts, z), zStrato: zAtteint(pts) };
        // PÔLES : la stabilité globale Δ_v de la zone barocline extratropicale (Schneider & Walker 2006, J. Atmos. Sci. 63:1569,
        // éq. 3–4 : Δ_v ≈ θ_t − θ_s, S_c = −(f/β) ∂_y θ̄_s / Δ_v ~ 1, moyennes sur la zone barocline, f et β à la latitude du
        // flux de chaleur des tourbillons maximal ; Schneider 2004, J. Atmos. Sci. 61:1317) : UNE stabilité pour toute la zone
        // barocline, celle de mid (latitude centrale 45°), appliquée au T_s polaire. Le critère local (a·tan φ au-delà de 65–70°)
        // n'a pas de sens au pôle (ECHECS 2026-12-01) ; ❔ déclaré : 60–90° n'est barocline que dans sa partie équatoriale.
        if (zn.cle === 'pol') return zoneHeld(zn, Ts, pts, deltaExtra, gSecI(pts));
        // Held 1982 (J. Atmos. Sci. 39:412), deux contraintes JOINTES, par zone :
        //   · DYNAMIQUE (le GRADIENT) : la stabilité de l'ajustement barocline de Stone 1978 (éq. 4), dθ/dz = −(∂T/∂φ) tan φ / h,
        //     où h est la profondeur que pénètrent les tourbillons baroclines instables, h = (f/β)(−∂θ/∂y)/(∂θ/∂z) (Held 1978,
        //     J. Atmos. Sci. 35:572 ; f/β = a tan φ) ; Held 1982 prend h = H_T, la HAUTEUR DE LA TROPOPAUSE (Stone y mettait
        //     l'échelle de hauteur H = RT/Mg : appliquée sans limite vers le haut, ≈ 1 K/km sous T₂ ≈ −40 K, aucune tropopause) ;
        //   · RADIATIVE (la HAUTEUR) : la troposphère à ce gradient se raccorde à la stratosphère en équilibre radiatif (T_strato,
        //     equilibreStratosphere) à H_T : T_s − Γ·H_T = T_strato.
        // Avec Γ = Γ_d − (p_I/p_s)^κ dθ/dz (interface σ = 0,6 de Stone ; Γ_d, c_p, κ à la température de la parcelle à p_I) et
        // Δ = (p_I/p_s)^κ (−∂T/∂φ) tan φ [K] (la différence de θ horizontale de la zone, ramenée en T) : Γ·H_T = Γ_d·H_T − Δ, d'où
        //     H_T = (T_s − T_strato + Δ)/Γ_d,   Γ = Γ_d − Δ/H_T   (Δθ vertical de la troposphère = Δθ horizontal : Held 1982 §4).
        // Couche par couche, la contrainte la plus stable l'emporte (Held 1982 §4) : min(Γ_p, Γ_h) ; au-dessus de H_T : T_strato.
        return zoneHeld(zn, Ts, pts, deltaExtra, gSecMid);
    });
    // Toutes les zones dans la stratosphère : la moyenne EST T_strato. Σ f·T_strato ne vaut T_strato qu'à un arrondi près (Σ f = 1 ± 1 ulp) ;
    // un cheveu au-dessus, le test « Te ≤ T_strato » de profilAtmosphere ne passait jamais : pas de stratosphère, humidité de troposphère
    // jusqu'au sommet, équilibre de la stratosphère figé (3,6 W/m² d'OLR selon l'arrondi, doc/CONSTATS.md C29).
    const Te = (z) => {
        const t = zones.map((zn) => zn.T(z));
        return t.every((x) => x === T_strato) ? T_strato : zones.reduce((s, zn, i) => s + zn.f * t[i], 0);
    };
    // Tropopause de l'environnement [m] : la dernière zone à atteindre T_strato — continue en T̄ (le pas de 100 m de profilAtmosphere
    // ne la voit qu'au pas près : la moyenne y vaut exactement T_strato, écrêtée).
    Te.zStrato = Math.max(...zones.map((zn) => zn.zStrato));
    // Sans tropopause dans la grille (une zone qui n'atteint pas l'équilibre radiatif de la stratosphère sous zMax) : pas de branche
    // « sans stratosphère », l'état est faux — crash avec ce qui le décrit.
    if (!(Te.zStrato <= zMax)) throw new Error('[temperatureEnvironnement] pas de tropopause sous ' + (zMax / 1000).toFixed(1) + ' km : T_s = '
        + T_s.toFixed(2) + ' K, T_strato = ' + T_strato.toFixed(2) + ' K, zones ' + zones.map((zn) => zn.cle + ' T_s ' + zn.Ts.toFixed(2) + ' K → '
        + (zn.zStrato / 1000).toFixed(2) + ' km' + (zn.gammaHeld === undefined ? '' : ' (Γ ' + (zn.gammaHeld * 1000).toFixed(2) + ' K/km, Δ ' + zn.delta.toFixed(2) + ' K)')).join(', '));
    Te.zones = zones;   // diagnostic (sondes) : tropopause et gradient de chaque zone
    return Te;
}

// Part liquide du condensat, en MASSE de colonne, CALCULÉE de deux mesures satellite : Hu et al. 2010 (JGR 115:D00H34,
// doi:10.1029/2009JD012384, éq. 1 lue avec e^(−p) — le PDF imprime e^(+p), sans sens physique — et éq. 4, « fraction of
// supercooled water path » n_w LWP_w / (n_w LWP_w + n_i IWP_i) : occurrence CALIOP de la couche du haut × LWP et IWP de MODIS,
// 2008), p polynôme de degré 5 en T [°C] (température IIR) : 0,985 à −10 °C, 0,75 à −20 °C, 0,09 à −30 °C, T50 = −23,3 °C.
// ⚠️ Ce n'est pas la partition interne d'un nuage mixte (chaque couche est classée par la phase de son sommet) ; biais déclarés
// par la source : glace MODIS ~×2 (§21, trop peu de liquide), couche du haut seule (§22, trop de liquide). ⚠️ La règle de
// précipitation de la glace (plus bas, WBF) jette la glace que f compte déjà au dénominateur : l'occurrence (éq. 3, T50 =
// −25,2 °C) serait la grandeur cohérente pour τ × f ; écart ~2 K sur T50, sous l'incertitude [−27 ; −15] °C (borne froide :
// occurrence mesurée, éq. 2 ; borne chaude : McCoy et al. 2016, JAMES 8:650, sortie de modèle). Si les climats froids sont
// faux, c'est l'un des endroits où chercher. Physique dure seulement à −38 °C (congélation homogène, Koop et al. 2000, Nature
// 406:611) ; entre les deux, la population de noyaux glaçogènes, sans loi fermée. Au-dessus de 0 °C tout est liquide ; à T_TOUT_GLACE (−40 °C), la congélation homogène gèle tout
// (le polynôme y vaut déjà 1e−9). Contrôle indépendant : CALIPSO-GOCCP, Li et al. 2017 (ACP 17:1847), > 75 % de liquide à
// −10 °C aux hautes latitudes. — doc/equation.html#eq-phase-liquide-glace
const HU2010_PATH = [7.6725, 1.0118, 0.1422, 0.0106, 3.39e-4, 3.95e-6];
/** Part liquide du condensat à la température Tc [K]. */
const fLiquide = (Tc) => {
    if (Tc >= CONST.T0_WATER) return 1;
    if (Tc <= window.EARTH.NUAGES.T_TOUT_GLACE) return 0;
    const t = Tc - CONST.T0_WATER;
    const p = HU2010_PATH.reduce((acc, a, k) => acc + a * Math.pow(t, k), 0);
    return 1 / (1 + Math.exp(-p));
};

/** [-] Fraction MOLAIRE de vapeur de l'air de surface du modèle, depuis sa fraction massique 🍰🫧💧 et les non condensables de la
 *  loi (LOI.nA, LOI.wA) : la seule conversion (profil du transfert, colonne d'un point de calotte). */
function fractionVapeurSurface(LOI) {
    const w_c = window.DATA['💧']['🍰🫧💧'];
    return (w_c / LOI.M_c) / (w_c / LOI.M_c + LOI.nA * (1 - w_c) / LOI.wA);
}

function profilAtmosphere(z_range) {
    const DATA = window.DATA;
    const CONST = window.CONST;
    const PHYS = window.PHYS;
    const LOI = loiAdiabatique();
    const w_c = DATA['💧']['🍰🫧💧'];
    const nA = LOI.nA;
    const T_s = DATA['🧮']['🧮🌡️'];
    const P_s = DATA['🫧']['🎈'] * CONV.STANDARD_ATMOSPHERE_PA;
    if (!(P_s > 0)) {   // sans atmosphère (⚫) : le vide, rien n'absorbe
        return { couches: z_range.map((z, i) => coucheWorker(T_s, 0, 0, 0, 0, 0, 0, 0, 0, (i + 1 < z_range.length) ? z_range[i + 1] - z : 1, 0)), iTrop: z_range.length,
            nuage: { W: 0, tauSW: 0, tauIR: 0, base: 0, sommet: 0, lwcPluie: 0,
                populations: [{ nom: 'aucun', marin: false, poids: 1, tranches: { profondeur: [0], tauSW: [0], tauIR: [0], wMoyen: [0], wSature: [0], tauLiq: [0], tauRLiq: [0] }, tauSW: 0, W: 0, sommet: 0 }],
                wTotal: 0, wSousBase: 0, wSousMoyen: 0, sigmaBase: 1, sigmaHaut: 0,
                fBas: 0, fMoyen: 0, fLiqMoyen: 0, fHaut: 0, tHaut: 0,
                fZones: Object.fromEntries(window.EARTH.ZONES.map((z) => [z.cle, { fBas: 0, fMoyen: 0, fHaut: 0 }])) } };
    }
    const M_a = LOI.M_a, M_c = LOI.M_c;
    const xa = [DATA['🫧']['🍰🫧🏭'] / CONST.M_CO2 / nA, DATA['🫧']['🍰🫧🐄'] / CONST.M_CH4 / nA];
    const x_N2O = DATA['🫧']['🍰🧪🍳'];                               // N₂O : rapport molaire d'air sec, déclaré par l'époque
    if (!(x_N2O >= 0)) throw new Error('[profilAtmosphere] 🍰🧪🍳 (N₂O) absent de l\'époque ' + DATA['📅']['📅'] + ' : ' + x_N2O);   // fractions molaires PARMI les non condensables (CO₂, CH₄)
    const g = LOI.g;
    const TS = DATA['🫧']['🌡️🫧🛩'];                          // [K] × N_STRATES : équilibre radiatif (equilibreStratosphere)
    const T_strato = Math.min(TS[0], T_s);                       // la tropopause : là où la parcelle atteint la 1ʳᵉ couche
    // Surface : pression partielle de vapeur depuis la fraction massique 🍰🫧💧 (humidité de surface du modèle).
    const x_c0 = fractionVapeurSurface(LOI);
    let T = T_s, p_c = x_c0 * P_s, p_a = P_s - p_c;
    // T : la PARCELLE (saturation, condensat et sommet des nuages bas) ; Te : l'ENVIRONNEMENT de la colonne (couches du transfert,
    // hydrostatique, vapeur, tropopause, enclumes) — temperatureEnvironnement, la moyenne des zones.
    const TeDe = temperatureEnvironnement(T_s, x_c0, P_s, T_strato, z_range[z_range.length - 1]);
    let Te = T_s;
    // OZONE : toute la colonne de l'époque (DATA['🫧']['🛡'], cm STP — la même que le transfert solaire), de la SURFACE au
    // sommet, avec la FORME verticale mesurée (OZONE_FORME) rapportée à la tropopause (la couche d'ozone suit la tropopause,
    // Cooke et al. 2022) : x_O₃(p) = f·x_forme(p·r), r = p_t,AFGL/p_t, f tel que la colonne au-dessus de la surface soit N_O₃ —
    // N(au-dessus de p_s) = f·I(p_s·r)/r·N_A/(M̄ g). La troposphère en porte sa part mesurée (AFGL : 8 % sous sa tropopause ;
    // charge troposphérique mesurée par satellite ~300–350 Tg ≈ 28–32 DU, TOAR, Gaudel et al. 2018, Elementa 6:39), l'ozone le
    // plus efficace par DU (Stevenson et al. 2013, Atmos. Chem. Phys. 13:3063 : 42 mW/m²/DU).
    // La forme est l'état NATUREL ; 🛡 porte en plus les écarts anthropiques mesurés de la date (🔺🛡🫧 troposphère, 🔺🛡🫧🛩
    // stratosphère, EARTH.OZONE_DATE ; nuls avant l'ère industrielle) : la forme est normalisée à la colonne SANS eux, puis chaque
    // couche prend l'écart de la sienne, en part égale à toute altitude (sous la tropopause de la forme : même hausse relative à
    // la surface et dans la troposphère libre, Tarasick et al. 2019 § 4).
    const N_O3 = (DATA['🫧']['🛡'] - DATA['🫧']['🔺🛡🫧'] - DATA['🫧']['🔺🛡🫧🛩']) * 1e-2 * CONV.STANDARD_ATMOSPHERE_PA / (CONST.BOLTZMANN_KB * CONST.KELVIN_TO_CELSIUS);   // [molécules/m²]
    let strato = Te <= T_strato, x_c_strato = p_c / (p_a + p_c);
    let pTrop = strato ? P_s : NaN;                                 // [Pa] pression de la tropopause (posée en y entrant)
    const couches = [];
    let iTrop = z_range.length;
    // ── VAPEUR MOYENNE ET NUAGE (physics.js EARTH.NUAGES) ───────────────────────────────────────────────────────────
    // La PARCELLE (p_c ci-dessus) fixe la température : elle monte de la surface, sèche puis saturée (adiabatique
    // humide). L'atmosphère MOYENNE n'est pas saturée : son humidité relative suit Manabe & Wetherald (1967) depuis
    // l'humidité de surface. Au-dessus du point critique (T ≥ T_c) l'eau ne condense pas : vapeur de la parcelle.
    const N = window.EARTH.NUAGES;
    const RH_s = x_c0 * P_s / PHYS.pSatEau(T_s);                       // 0 au-dessus de T_c (p_sat = +∞) : sans objet
    // TROPOPAUSE DU PROFIL, σ_t = p/p_s où la parcelle atteint T_strato : la parcelle monte d'abord seule (sa température ne
    // dépend pas de la vapeur moyenne), par pas de 100 m comme le profil, au plus jusqu'au sommet de la grille (au-delà, la
    // troposphère remplit la colonne). Sans troposphère (T_s ≤ T_strato), la loi d'humidité ne sert pas.
    // (hydrostatique de l'environnement, air sec, par pas de 100 m)
    // Jusqu'à la tropopause de l'environnement (TeDe.zStrato, la dernière zone à l'atteindre), le dernier pas raccourci : σ_t continu.
    let pTropo = P_s, Tbas = T_s;
    for (let zt = 0; zt < TeDe.zStrato; zt += 100) {
        const h = Math.min(100, TeDe.zStrato - zt), Tn = TeDe(zt + h);
        pTropo *= Math.exp(-g * M_a / (CONST.R_GAS * 0.5 * (Tbas + Tn)) * h);
        Tbas = Tn;
    }
    const sigmaTrop = pTropo / P_s;
    // La loi de Manabe & Wetherald a été mesurée sous une tropopause à σ_t,réf (EARTH.NUAGES.MW_SIGMA_TROPOPAUSE) ; elle se
    // déplace avec la troposphère, étirée entre la surface et σ_t : σ* = 1 − (1 − σ)·(1 − σ_t,réf)/(1 − σ_t). Humidité de
    // surface et de tropopause invariantes (Sherwood et al. 2010 ; Singh & O'Gorman 2012).
    const etirement = (1 - N.MW_SIGMA_TROPOPAUSE) / (1 - sigmaTrop);
    // Ozone (ci-dessus) : sans troposphère (surface déjà à la température de la stratosphère), la tropopause est la surface.
    const rO3 = OZONE_FORME.P_TROPOPAUSE_PA / (strato ? P_s : sigmaTrop * P_s);
    const f_O3 = N_O3 * rO3 / (OZONE_FORME.I(P_s * rO3) * (CONST.R_GAS / CONST.BOLTZMANN_KB) / ((p_a * M_a + p_c * M_c) / P_s * g));
    // Écarts de la date : f de chaque couche, la forme plus l'écart de sa colonne réparti sur l'intégrale de la forme de la couche,
    // I(p_s·r) − I(p_t,AFGL) sous la tropopause de la forme, I(p_t,AFGL) au-dessus (écarts nuls : f_O3 lui-même).
    // Sans troposphère, aucune couche n'est sous la tropopause de la forme (I(p_s·r) = I(p_t,AFGL)) : f_O3_tropo n'a pas d'objet,
    // et un écart troposphérique n'aurait aucune couche où se poser (la colonne 🛡 ne serait pas conservée) : crash.
    const f_O3_cm = 1e-2 * CONV.STANDARD_ATMOSPHERE_PA / (CONST.BOLTZMANN_KB * CONST.KELVIN_TO_CELSIUS) * rO3 / ((CONST.R_GAS / CONST.BOLTZMANN_KB) / ((p_a * M_a + p_c * M_c) / P_s * g));
    const I_O3_strato = OZONE_FORME.I(OZONE_FORME.P_TROPOPAUSE_PA);
    if (strato && DATA['🫧']['🔺🛡🫧'] !== 0) throw new Error('[profilAtmosphere] écart d\'ozone troposphérique ' + DATA['🫧']['🔺🛡🫧'] + ' cm sans troposphère (T_s ' + T_s + ' K ≤ stratosphère ' + T_strato + ' K)');
    const f_O3_tropo = strato ? f_O3 : f_O3 + f_O3_cm * DATA['🫧']['🔺🛡🫧'] / (OZONE_FORME.I(P_s * rO3) - I_O3_strato);
    const f_O3_strato = f_O3 + f_O3_cm * DATA['🫧']['🔺🛡🫧🛩'] / I_O3_strato;
    /** Vapeur MOYENNE au niveau courant (fraction molaire), à la température de l'environnement, bornée par la surface (l'air n'a
     *  pas plus d'eau que la surface qui l'alimente). */
    const vapeurMoyenne = () => vapeurMoyenneA(p_a + p_c);
    /** La même au niveau de pression p [Pa] (à Te) : la tropopause, interpolée dans son pas. */
    const vapeurMoyenneA = (p) => {
        if (Te >= PHYS.EAU.T_C || T_s >= PHYS.EAU.T_C) return p_c / (p_a + p_c);
        // Humidité relative de radiosonde : par rapport à l'eau LIQUIDE, même sous 0 °C (PHYS.pSatLiquide). Appliquée
        // par rapport à la glace (avant le 2026-10-13), elle privait la haute troposphère de 30–40 % de sa vapeur.
        const sigmaEtire = 1 - (1 - p / P_s) * etirement;
        const r = RH_s * (sigmaEtire - N.MW_P_RESIDU) / (1 - N.MW_P_RESIDU);
        return Math.min(x_c0, r * PHYS.pSatLiquide(Te) / p);
    };
    // NUAGE : la parcelle qui sature au niveau de condensation forme le nuage. Au-dessus, son eau en excès condense
    // (adiabatique : q_c = x_surface − x_sat) ; elle reste en gouttes tant que leur rayon effectif est sous le seuil de
    // pluie (R_EFF_PLUIE, 14 µm mesurés), puis précipite : c'est le SOMMET. Épaisseur, eau et τ en sortent, sans réglage :
    //   LWC(z) adiabatique ;  r_eff (Martin 1994) ;  LWC_pluie = (4π/3) ρ_w k N r_pluie³ ;  τ = Σ 3/2·LWC dz/(ρ_w r_eff).
    // Partition de phase (Hu et al. 2010, CALIPSO) : glace au rayon déclaré ; le seuil de précipitation porte sur le condensat total. La FRACTION f (🍰🪩⛅) est MESURÉE (calculations_albedo) : la dynamique 3D qui la fixe n'a pas
    // d'équation en 1D. Essais rejetés le 2026-10-13 : Ackerman & Marley (colonne saturée, W ≈ 2 kg/m²) et schéma
    // statistique (nuages étalés sur 5 km, W/C ≈ 0,5–1,3 kg/m²) — tous deux sans inversion, donc sans sommet.
    // Fractions MESURÉES par zone (CALIPSO-GOCCP, MERIDIEN.fractionsZones) : sans eau, pas de nuage (branche physique).
    const avecEau = w_c > 0;
    // Nuages bas : la fraction mesurée de chaque zone plus la rétroaction de couverture MESURÉE (EARTH.NUAGES.K_MER, Klein et al. 2017),
    // sur la mer libre de l'époque (🍰🪩🌊, posée par calculateAlbedo à l'évaluation précédente : point fixe du solveur).
    // L'écart de T̄ est borné au domaine où la pente est MESURÉE (±N.DT_DOMAINE_K_MER) : au-delà, elle est inconnue (EARTH.NUAGES).
    const dTmer = Math.max(-N.DT_DOMAINE_K_MER, Math.min(N.DT_DOMAINE_K_MER, DATA['🧮']['🧮🌡️'] - window.INTERIEUR.CONST.T_S0));
    const dBas = -N.K_MER * DATA['🪩']['🍰🪩🌊'] * dTmer;
    const oc = window.ALBEDO.fractionMaritime();                   // masse d'air maritime (bassins, banquise comprise) / continentale
    // DEUX NUAGES BAS, un par masse d'air, chacun avec SES gouttes : maritime (k de Martin 0,80, N jauge Bennartz 2007) et
    // continentale (k 0,67, N 200 cm⁻³, Gultepe & Isaac 2004). Le seuil de pluie LWC_pluie ∝ k N fixe la profondeur, donc
    // τ_max ∝ (k N)² : nuages marins minces, continentaux épais. Moyenner les gouttes en un seul nuage (avant le 2026-10-15)
    // ne donnait ni assez de cumulus ni aucun stratus ; séparés, la population retrouve les classes ISCCP (simulateur
    // radiative/nuages_isccp.js). Poids = part de l'aire (⚠️ déclaré : même fraction de nuages bas sur océan et continent).
    // Profondeur : seuil de pluie atteint avec le nombre de gouttes ACTUEL (mesuré), pas celui de l'époque. Raison mesurée :
    // l'eau nuageuse ne répond presque pas au nombre de gouttes (susceptibilité d ln LWP / d ln N ≈ 0, Toll et al. 2019,
    // Nature 572:51) ; avec N de l'époque, LWC_pluie ∝ N et W ∝ N² (banc 2026-10-13 : 📱 10 °C sous 🚂). L'effet Twomey
    // (même eau, gouttes plus petites, τ plus grand) reste entier : r_eff prend N de l'époque (× rapport de CCN).
    const rCCN = window.ALBEDO.rapportCCN();
    const nuagesBas = [
        { nom: 'océan', marin: true, poids: oc, k: N.K_MARTIN_OCEAN, nActuel: DATA['🎚️'].CLOUD_SW.CDNC_OCEAN_CM3 * 1e6, fad: 1 },
        { nom: 'continent', marin: false, poids: 1 - oc, k: N.K_MARTIN_CONTINENT, nActuel: N.CDNC_CONTINENT_CM3 * 1e6, fad: N.F_ADIABATIQUE_CONTINENT }
    ].map((m) => ({
        nom: m.nom, marin: m.marin, poids: m.poids, k: m.k, n: m.nActuel * rCCN, fad: m.fad,                // [m⁻³] gouttes de l'époque (Twomey)
        lwcPluie: 4 / 3 * Math.PI * CONST.RHO_WATER * m.k * m.nActuel * Math.pow(DATA['🎚️'].CLOUD_SW.R_EFF_PLUIE, 3),   // [kg/m³]
        sommet: false, zSommet: 0, tauSW: 0, tauIR: 0, W: 0, tauIRCouche: z_range.map(() => 0),
        cwc: 0, ecart: 0,                                                       // condensat et écart au seuil du pas précédent (posés à la base)
        // Le nuage tranche par tranche, en CUMULS depuis la base : profondeur [m], τ_SW, τ_IR, eau précipitable effective moyenne et
        // saturée [g/cm²], τ_SW des gouttes et τ_SW × rayon effectif des gouttes [µm] (optique des gouttes, solaire.js). Un nuage
        // plus jeune (moins profond) est le même nuage tronqué : solaire.js en tire la population.
        tranches: { profondeur: [0], tauSW: [0], tauIR: [0], wMoyen: [0], wSature: [0], tauLiq: [0], tauRLiq: [0] }
    }));
    let dansNuage = false, zBase = 0, z = 0, zTrop = 0, pBase = P_s;   // pBase : pression à la base des nuages bas (Rayleigh au-dessus, solaire.js)
    let iEnclume = -1, pEnclume = 0;                     // couche (et pression, pas fin) où la parcelle passe T_ENCLUME (nuages hauts)
    let iMoyen = -1, wSousMoyen = 0, tMoyen = 0;         // couche où p/p_s passe SIGMA_MOYEN (nuages moyens), vapeur effective dessous,
                                                         // température de l'environnement à ce niveau (pas fin, interpolées au niveau)
    // Eau précipitable EFFECTIVE pour la vapeur du rayonnement solaire, à l'échelle des coefficients k de Chou & Suarez 1999
    // (NASA TM-104606 vol. 15, éq. 3.3 et 3.5 ; leur table 2 est calculée raie par raie à p_r = 300 hPa et θ_r = 240 K) [g/cm²] :
    //     w = ∫ q (p/p_r)^0,8 [1 + 0,00135 (T − θ_r)] dp/g
    // Colonne entière, sous la base, et tranche par tranche dans le nuage (vapeur moyenne ET vapeur saturée — dans le nuage l'air
    // est saturé). radiative/solaire.js les lit.
    const CS99 = { P_REF: 30000, M: 0.8, THETA_REF: 240, A_T: 0.00135 };   // [Pa], [-], [K], [1/K]
    const echelleCS = (p, T) => Math.pow(p / CS99.P_REF, CS99.M) * (1 + CS99.A_T * (T - CS99.THETA_REF));
    let wTotal = 0, wSousBase = 0;
    /** Eau précipitable effective d'une tranche dz de fraction molaire de vapeur x [g/cm²]. */
    const wEff = (x, dz) => {
        const p = p_a + p_c;
        return x * p * M_c / (CONST.R_GAS * Te) * dz / 10 * echelleCS(p, Te);
    };
    // Réf : Stephens 1978, J. Atmos. Sci. 35:2123 — doc/equation.html#eq-epaisseurs-optiques-nuage ; Twomey 1977, J. Atmos. Sci. 34:1149 — doc/equation.html#eq-rayon-effectif-gouttes ; Rosenfeld & Gutman 1994, Atmos. Res. 34:259 ; Freud & Rosenfeld 2012, J. Geophys. Res. 117 ; Braga et al. 2021, Atmos. Chem. Phys. 21:14079 — doc/equation.html#eq-sommet-nuage-seuil-pluie
    /** Pas de longueur pas du nuage adiabatique c (océan ou continent) : ses épaisseurs optiques DANS le nuage, à la couche ic ; le
     *  pas où le condensat franchit le seuil de pluie est coupé au sommet. */
    const nuage = (c, pas, ic) => {
        const p = p_a + p_c;
        const rho = (p_a * M_a + p_c * M_c) / (CONST.R_GAS * T);
        const M = rho * CONST.R_GAS * T / p;
        const cwcFin = Math.max(0, x_c0 - p_c / p) * (M_c / M) * rho;            // [kg/m³] condensat adiabatique en fin de pas
        const f_liq = fLiquide(T);
        // Sommet : le condensat TOTAL atteint l'eau maximale avant précipitation. La glace ne retarde pas la précipitation,
        // elle l'accélère : dans un nuage mixte les cristaux grossissent aux dépens des gouttes et tombent (processus de
        // Wegener–Bergeron–Findeisen) — le seuil des gouttes liquides (14 µm) est donc une borne haute pour tout condensat.
        // v-2026-10-13 : seuil = f_liq · LWC_pluie. ⚠️ HYPOTHÈSE déclarée (limite du processus WBF) : la glace précipite dès
        // qu'elle se forme, seule la part liquide (Hu et al. 2010) peut s'accumuler jusqu'au seuil de pluie. Sans elle, un
        // nuage froid ne précipitait jamais : 1 à 8 kg/m² d'eau, τ jusqu'à 500 sous −10 °C (🪸), quand les observations
        // donnent l'eau nuageuse DÉCROISSANTE vers le froid (Somerville & Remer 1984). Aucun effet sur les nuages liquides.
        // Le sommet est là où l'écart au seuil, e = cwc − f_liq·LWC_pluie, s'annule : dans le pas où e change de signe, à la part
        // h = e_avant/(e_avant − e) du pas (interpolation linéaire) ; la dernière tranche a l'épaisseur h·pas et l'eau du seuil. Coupé
        // au pas entier, le sommet tombait par paliers de 10 m : ±4 % de profondeur et ±6 % de τ d'un nuage marin de 250 m, ±0,7 W/m²
        // au sommet de l'atmosphère, un équilibre qui saute d'un palier à l'autre.
        const ecart = cwcFin - f_liq * c.lwcPluie;
        const h = ecart >= 0 ? c.ecart / (c.ecart - ecart) : 1;
        const cwc = c.cwc + h / 2 * (cwcFin - c.cwc), lwc = f_liq * cwc, dz = h * pas;   // condensat au MILIEU de la tranche (règle du point milieu)
        c.cwc = cwcFin; c.ecart = ecart;
        c.sommet = ecart >= 0;
        // Liquide : W/(ρ_w r_eff) = dz·(LWC/ρ_w)^⅔·(4π k N/3)^⅓, r_eff = (3 LWC/(4π ρ_w k N))^⅓ (Martin 1994). Glace : rayon déclaré.
        // Mélange inhomogène (EARTH.NUAGES.F_ADIABATIQUE_CONTINENT) : rayon adiabatique, nombre de gouttes et eau × f_ad.
        const sLiq = c.fad * dz * Math.pow(lwc / CONST.RHO_WATER, 2 / 3) * Math.cbrt(4 * Math.PI * c.k * c.n / 3);
        const s = sLiq + c.fad * (1 - f_liq) * cwc * dz / (CONST.RHO_GLACE * N.R_EFF_GLACE);
        c.tauIRCouche[ic] += 0.75 * s;                                           // absorption (Q_abs ≈ 1)
        c.tauIR += 0.75 * s;
        c.tauSW += 1.5 * s;                                                      // extinction (Q_ext ≈ 2)
        c.W += c.fad * cwc * dz;
        c.zSommet = z - pas + dz;
        const tranches = c.tranches, k = tranches.profondeur.length - 1;
        tranches.profondeur.push(tranches.profondeur[k] + dz);
        tranches.tauSW.push(tranches.tauSW[k] + 1.5 * s);
        tranches.tauLiq.push(tranches.tauLiq[k] + 1.5 * sLiq);
        // sLiq·rLiq = f_ad·dz·LWC/ρ_w exactement (les facteurs en k·N se simplifient) : défini sans goutte (LWC = 0, N = 0).
        tranches.tauRLiq.push(tranches.tauRLiq[k] + 1.5 * c.fad * dz * lwc / CONST.RHO_WATER * 1e6);
        tranches.tauIR.push(tranches.tauIR[k] + 0.75 * s);
        tranches.wMoyen.push(tranches.wMoyen[k] + wEff(vapeurMoyenne(), dz));
        tranches.wSature.push(tranches.wSature[k] + wEff(p_c / p, dz));
    };
    const TSe = (k) => k === 0 ? T_strato : TS[k];
    const pousser = (i) => {
        const p = p_a + p_c;
        const dz = (i + 1 < z_range.length) ? (z_range[i + 1] - z_range[i]) : (z_range[i] - z_range[i - 1]);
        // Stratosphère : la tranche [p, p·e^(−g ρ dz/p)] en parts des couches qu'elle couvre (partsStrates), à leur température moyenne.
        const parts = strato ? partsStrates(coordStrate(p, pTrop), coordStrate(p * Math.exp(-g * (p_a * M_a + p_c * M_c) / (CONST.R_GAS * Te) / p * dz), pTrop)) : null;
        const Tc = strato ? parts.k.reduce((acc, k, m) => acc + parts.w[m] * TSe(k), 0) : Te;
        const n = p / (CONST.BOLTZMANN_KB * Tc);
        const x_v = strato ? x_v_strato : vapeurMoyenne();
        const c = coucheWorker(Tc, p, n, xa[0] * (1 - x_v) * n, x_v * n, xa[1] * (1 - x_v) * n, (p * rO3 > OZONE_FORME.P_TROPOPAUSE_PA ? f_O3_tropo : f_O3_strato) * OZONE_FORME.x(p * rO3) * n, x_N2O * (1 - x_v) * n, x_v, dz, 0);
        c.strates = strato ? parts.k : [];                       // couches de stratosphère (leur équilibre radiatif) et parts ; [] : troposphère
        c.parts = strato ? parts.w : [];
        couches.push(c);
    };
    let x_v_strato = x_c_strato;                        // surface déjà au plancher stratosphérique : la parcelle
    pousser(0);
    for (let i = 1; i < z_range.length; i++) {
        let reste = z_range[i] - z_range[i - 1];
        while (reste > 0) {
            // Pas de 10 m dans le nuage (quelques centaines de mètres d'épaisseur), 100 m ailleurs.
            const dz = Math.min((dansNuage && nuagesBas.some((c) => !c.sommet)) ? 10 : 100, reste);
            reste -= dz;
            z += dz;
            const p = p_a + p_c;
            const rho = (p_a * M_a + p_c * M_c) / (CONST.R_GAS * Te);   // hydrostatique : la masse de l'ENVIRONNEMENT
            if (strato) {                                   // température de sa couche, composition figée
                const pn = p * Math.exp(-g * rho / p * dz);
                p_c = x_c_strato * pn; p_a = pn - p_c;
                const k = strateDe(pn, pTrop);
                Te = T = k === 0 ? T_strato : TS[k];
                wTotal += wEff(x_v_strato, dz);
                continue;
            }
            let pas = dz;                                   // longueur réellement intégrée (raccourcie au niveau de condensation)
            // Sous la base : la tranche intégrée est sous le nuage si la parcelle n'y était pas EN DÉBUT de pas. Le pas où elle condense
            // est raccourci au niveau de condensation (pas = hi) : cette tranche-là est encore de l'air clair sous la base. Comptée au
            // nuage (dansNuage posé dans le pas), elle sortait de wSousBase, et la vapeur sous la base suivait en dents de scie la place
            // de la base dans son pas de 100 m : 0,978 → 1,135 g/cm² (+16 %) quand la base franchit un nœud, ΔA +3,7e-4, saut de Δ de
            // 0,13 W/m² sur 0,0002 K de T̄ (clic 🚂 → 📱 de la chaîne 🦣, « bistable »).
            const sousBase = !dansNuage;
            if (p_c < PHYS.pSatEau(T) || T >= PHYS.EAU.T_C) {   // non saturé (ou supercritique) : adiabatique sèche
                const gammaSec = LOI.gammaSec(T, p_c * M_c / (rho * CONST.R_GAS * T));
                const T0 = T, x0 = p_c / p;
                const sec = (h) => {                        // état de la parcelle après h mètres d'adiabatique sèche
                    const pn = p - rho * g * h;
                    return { T: T0 - gammaSec * h, pn: pn, pc: x0 * pn };
                };
                let e = sec(dz);
                if (e.T < PHYS.EAU.T_C && e.pc > PHYS.pSatEau(e.T)) {
                    // Le niveau de condensation est DANS le pas : le trouver (dichotomie) et s'y arrêter ; le reste du pas
                    // se fait sur l'adiabatique humide. Sans cela la parcelle finissait le pas en sèche, trop froide, avec
                    // un excès d'eau condensée d'un coup — au chaud, au-delà du seuil de pluie dès la base (nuage nul).
                    let lo = 0, hi = dz;
                    for (let k = 0; k < 30; k++) {
                        const mid = (lo + hi) / 2;
                        const m = sec(mid);
                        if (m.pc > PHYS.pSatEau(m.T)) hi = mid; else lo = mid;
                    }
                    e = sec(hi);
                    reste += dz - hi;
                    z -= dz - hi;
                    pas = hi;
                    dansNuage = true; zBase = z; pBase = e.pn;   // base du nuage
                    for (const c of nuagesBas) c.ecart = -fLiquide(e.T) * c.lwcPluie;   // sans condensat, sous le seuil
                }
                T = e.T;
                p_c = Math.min(e.pc, PHYS.pSatEau(e.T)); p_a = e.pn - p_c;
            } else {                                        // saturé : adiabatique humide non diluée, pas coupé au gel (LOI.pasHumide)
                const e = LOI.pasHumide(T, p_a, p_c, rho, dz);
                reste += dz - e.dz;
                z -= dz - e.dz;
                pas = e.dz;
                T = e.T; p_a = e.p_a; p_c = e.p_c;
            }
            const pAvant = p, TeAvant = Te;
            Te = TeDe(z);
            if (Te <= T_strato) {
                // Tropopause DANS le pas, à l'altitude où la dernière zone atteint T_strato (TeDe.zStrato), p log-linéaire : continue en T̄.
                const f = Math.max(0, Math.min(1, (TeDe.zStrato - (z - pas)) / pas));
                zTrop = z - pas + f * pas;
                pTrop = pAvant * Math.pow((p_a + p_c) / pAvant, f);
                Te = T = T_strato; x_c_strato = p_c / (p_a + p_c);
                // Piège froid : la vapeur MOYENNE À la tropopause (pTrop, T_strato), figée. Prise en fin de pas, elle suivait la place
                // de la tropopause dans son pas de grille (p du nœud du dessus) : la vapeur de toute la stratosphère sautait de
                // Δp/p ≈ 0,4–0,9 % quand la tropopause franchit un nœud, une marche d'OLR à chaque pas de grille.
                x_v_strato = vapeurMoyenneA(pTrop);
                // Le pas de la tropopause : sa part sous elle (f·pas) et au-dessus ((1 − f)·pas) comptent à l'eau de la colonne.
                wTotal += wEff(x_v_strato, pas);
                strato = true;
                continue;
            }
            if (iEnclume < 0 && Te <= N.T_ENCLUME) {
                // Niveau T_ENCLUME DANS le pas, p log-linéaire en Te (comme la tropopause) ; colonne déjà sous T_ENCLUME au début du pas : son début.
                iEnclume = i - 1;
                pEnclume = pAvant * Math.pow((p_a + p_c) / pAvant, Math.max(0, Math.min(1, (TeAvant - N.T_ENCLUME) / (TeAvant - Te))));
            }
            const dw = wEff(vapeurMoyenne(), pas);
            // Niveau σ = SIGMA_MOYEN DANS le pas : profil linéaire par morceaux entre le début et la fin du pas, à la part
            // f = (p_début − σ p_s)/(p_début − p_fin) de sa masse. Pris en fin de pas, tMoyen (donc fLiqMoyen) et wSousMoyen
            // suivaient en marches la place du niveau dans son pas de 100 m (≈ 0,65 K de Te d'un nœud à l'autre).
            if (iMoyen < 0 && (p_a + p_c) / P_s <= N.SIGMA_MOYEN) {
                const f = (pAvant - N.SIGMA_MOYEN * P_s) / (pAvant - (p_a + p_c));
                iMoyen = i - 1; wSousMoyen = wTotal + f * dw; tMoyen = TeAvant + f * (Te - TeAvant);
            }
            wTotal += dw;
            if (sousBase) wSousBase += dw;
            if (dansNuage && z > zBase) for (const c of nuagesBas) if (!c.sommet) nuage(c, pas, i - 1);
        }
        if (strato && iTrop === z_range.length) {
            iTrop = i;
            // La tranche de grille sous ce nœud porte la tropopause : sa part au-dessus va à la stratosphère (couches et parts).
            if (i > 0 && couches[i - 1].strates.length === 0) {
                const c = couches[i - 1], fS = Math.max(0, Math.min(1, (z_range[i] - zTrop) / (z_range[i] - z_range[i - 1])));
                const pr = partsStrates(0, coordStrate(p_a + p_c, pTrop));
                c.fStrato = fS; c.strates = pr.k; c.parts = pr.w.map((w) => w * fS);
            }
        }
        pousser(i);
    }
    // POPULATIONS de nuages BAS (océan, continent) : chacun naît à la base et s'épaissit jusqu'à la pluie (sommet). Profondeurs des
    // nœuds : radiative/solaire.js, profondeurs — sur continent toutes également représentées (cycle de vie, ⚠️ déclaré), sur mer
    // l'eau liquide mesurée par MODIS (Wood & Hartmann 2006) ; contrôle : classes ISCCP des nuages bas vus d'en haut,
    // radiative/nuages_isccp.js et data/isccp_h_2010.js.
    // Émissivité de flux (diffusivité D, comme le worker) moyennée sur la population : ε̄ = ⟨1 − e^{−D·τ_IR(u)}⟩.
    // Couverture f, recouvrement maximal dans la couche : transmission 1 − f·ε̄, que le worker obtient avec
    // exp(−D·τ_eff), τ_eff = −ln(1 − f·ε̄)/D, réparti au prorata des τ des couches.
    const D = window.EARTH.DIFFUSIVITE;
    // Deux populations (océan, continent) pondérées : émissivité moyenne, τ_IR réparti au prorata de leur profil pondéré.
    const populations = nuagesBas.map((c) => ({ nom: c.nom, marin: c.marin, poids: c.poids, tranches: c.tranches, tauSW: c.tauSW, W: c.W, sommet: c.zSommet }));
    // FRACTIONS PAR ZONE (CALIPSO-GOCCP, MERIDIEN.fractionsZones) : le transfert solaire les lit par zone ; la colonne IR globale
    // prend leur moyenne sur l'aire (Σ_z f_z). ⚠️ hypothèse déclarée : un seul transfert IR, aux fractions moyennes d'aire.
    const iHaut = iEnclume >= 0 ? iEnclume : iTrop - 1;
    // Au niveau T_ENCLUME, Te interpolée dans son pas vaut T_ENCLUME (prise en fin de pas, elle suivait le nœud de 100 m) ; une
    // colonne partie sous T_ENCLUME a son nuage dans la première couche, où tHaut ne sert qu'au seuil de la glace (< T_TOUT_GLACE).
    const tHaut = iEnclume >= 0 ? N.T_ENCLUME : T_strato;
    // Glace des nuages hauts : leur part de glace à tHaut (1 − fLiquide, Hu et al. 2010), et non une porte « tout glace » à
    // T_TOUT_GLACE. La porte allumait ou éteignait TOUTE la couverture haute quand la tropopause d'un climat chaud passait −40 °C
    // (🔥 vers 1480 °C, T_ENCLUME à 228,9 K : r du profil stratosphérique saute de +120 / −64 K, aucun point fixe). Sous −40 °C
    // la part vaut 1 (polynôme à 1e−9) : un climat dont les nuages hauts sont à T_ENCLUME (📱, tHaut = 222–229 K) est inchangé.
    const glaceHaut = 1 - fLiquide(tHaut);
    const hautPossible = (iEnclume >= 0 || strato) && iHaut >= 0 && glaceHaut > 0;
    const avecMoyen = avecEau && iMoyen >= 0;
    const fLiqMoyen = avecMoyen ? fLiquide(tMoyen) : 0;   // au pas fin de l'intégration (les couches de l'appelant peuvent être 2)
    const fZones = window.MERIDIEN.fractionsZones({ dBas: dBas, bas: avecEau, moyen: avecMoyen, haut: avecEau && hautPossible });
    for (const z of window.EARTH.ZONES) fZones[z.cle].fHaut *= glaceHaut;
    const moyZ = (cle) => window.EARTH.ZONES.reduce((a, z) => a + z.f * fZones[z.cle][cle], 0);
    const fBas = moyZ('fBas'), fHaut = moyZ('fHaut'), fMoyen = moyZ('fMoyen');
    const epsBas = window.SOLAIRE.moyennePopulation(populations, (c) => 1 - Math.exp(-D * c.tauIR));
    const tauEffBas = -Math.log(1 - fBas * epsBas) / D;
    const tauIRCouche = z_range.map((_, i) => nuagesBas.reduce((a, c) => a + c.poids * c.tauIRCouche[i], 0));
    const tauIR = tauIRCouche.reduce((a, t) => a + t, 0);
    for (let i = 0; i < couches.length; i++) couches[i].tauNuage = tauIR > 0 ? tauIRCouche[i] * tauEffBas / tauIR : 0;
    // NUAGES HAUTS (enclumes, cirrus) au niveau T_ENCLUME, ou au sommet de la troposphère s'il est plus chaud ; seulement
    // s'il y fait assez froid pour la glace.
    // Population à ln τ uniforme (physics.js) ; absorption IR = moitié de l'extinction visible (Q_abs ≈ 1, Q_ext ≈ 2).
    // Recouvrement aléatoire avec les nuages bas : le worker multiplie les transmissions des couches.
    // Le niveau T_ENCLUME tombe entre deux couches de la grille (iEnclume, la plus chaude, et la suivante) : τ y est réparti
    // linéairement en température, pour que le nuage émette à T_ENCLUME et non à la température de la couche du dessous.
    // À la tropopause, il est dans la dernière couche de la troposphère. Une colonne partie sous T_ENCLUME (boule de neige)
    // n'a pas de niveau T_ENCLUME : le nuage reste dans sa première couche.
    const epsHaut = window.SOLAIRE.moyenneHauts((tau) => 1 - Math.exp(-D * tau / 2));
    const franchit = iEnclume >= 0 && couches[iHaut].T > N.T_ENCLUME;
    const wHaut = franchit ? (couches[iHaut].T - N.T_ENCLUME) / (couches[iHaut].T - couches[iHaut + 1].T) : 0;
    if (hautPossible) {
        const tauHaut = -Math.log(1 - fHaut * epsHaut) / D;
        couches[iHaut].tauNuage += (1 - wHaut) * tauHaut;
        couches[iHaut + 1].tauNuage += wHaut * tauHaut;
    }
    // NUAGES MOYENS (physics.js EARTH.NUAGES) au niveau σ = SIGMA_MOYEN, s'il est sous la tropopause : populations des nuages
    // bas, recouvrement aléatoire (le worker multiplie les transmissions des couches). Réparti linéairement en σ entre les deux
    // couches qui encadrent le niveau, comme les nuages hauts en température.
    // Phase : la part liquide f_liq de LEUR température (fLiquide, Hu et al. 2010) ; le condensat se partage EN MASSE entre gouttes
    // et cristaux (SOLAIRE.etatMoyen, τ = 3W/2ρr) : un nuage qui se glace s'amincit (cristaux plus gros, McCoy et al. 2015, JGR
    // 120:9539) sans perdre sa glace (ISCCP-H 2010 : τ ≈ 9–12 aux nuages moyens de glace de sommet 230–250 K).
    if (fMoyen > 0) {
        const epsMoyen = window.SOLAIRE.moyennePopulation(populations, (c) => 1 - Math.exp(-D * window.SOLAIRE.etatMoyen(c, fLiqMoyen).tauIR));
        const tauMoyen = -Math.log(1 - fMoyen * epsMoyen) / D;
        const sigmaCouche = (c) => c.n_air * CONST.BOLTZMANN_KB * c.T / P_s;
        const sDessous = sigmaCouche(couches[iMoyen]), sDessus = sigmaCouche(couches[iMoyen + 1]);
        const wMoyen = (sDessous - N.SIGMA_MOYEN) / (sDessous - sDessus);
        couches[iMoyen].tauNuage += (1 - wMoyen) * tauMoyen;
        couches[iMoyen + 1].tauNuage += wMoyen * tauMoyen;
    }
    // nuage : colonne DANS le nuage (avant la fraction f) ; W, τ, sommet, seuil de pluie : moyennes pondérées des deux
    // nuages bas (diagnostic), le détail est dans populations.
    const moy = (cle) => nuagesBas.reduce((a, c) => a + c.poids * c[cle], 0);
    return { couches: couches, iTrop: iTrop,
        nuage: { W: moy('W'), tauSW: moy('tauSW'), tauIR: tauIR, base: zBase, sommet: moy('zSommet'), lwcPluie: moy('lwcPluie'),
            populations: populations, wTotal: wTotal, wSousBase: wSousBase, wSousMoyen: wSousMoyen,
            fBas: fBas, fMoyen: fMoyen, fLiqMoyen: fLiqMoyen, fHaut: fHaut, tHaut: hautPossible ? tHaut : 0, fZones: fZones,
            // p/p_s de la base des nuages bas et du niveau des nuages hauts (T_ENCLUME interpolé dans son pas, ou la tropopause) :
            // la masse d'air au-dessus de chacun, celle de sa diffusion de Rayleigh (radiative/solaire.js, colonneNuageuse).
            sigmaBase: pBase / P_s, sigmaHaut: hautPossible ? (iEnclume >= 0 ? pEnclume : pTrop) / P_s : 0 } };
}

/** Colonne nuageuse à l'état courant (T, composition) : le profil intégré jusqu'au sommet de l'atmosphère. */
function colonneNuageuse() {
    return profilAtmosphere([0, window.DATA['🫧']['📏🫧🧿'] * 1000]).nuage;
}

// Exposer pour debug, plot, sync_panels.
window.RADIATIVE = {
    computePWV: computePWV,
    profilAtmosphere: profilAtmosphere,  // diagnostic : profil T, vapeur, nuages couche par couche
    stabiliteExtratropicale: stabiliteExtratropicale,
    stabiliteHumideEtat: stabiliteHumideEtat,           // Δ_ma [K] de l'état : part humide de la stabilité de la zone barocline (calottes)
    gradientBarocline: gradientBarocline,               // Γ_h [K/m] de la troposphère barocline, min(Γ_p, Γ_h) par couche (calottes)
    temperatureEnvironnement: temperatureEnvironnement,   // diagnostic : profil de chaque zone, tropopause par zone (Te.zones)
    loiAdiabatique: loiAdiabatique,      // loi du gradient vertical (profil, temperatureAtZ, vapeur, colonne d'une calotte)
    fractionVapeurSurface: fractionVapeurSurface,   // [-] fraction molaire de vapeur de l'air de surface (profil, colonne d'une calotte)
    gradientSurface: gradientSurface,    // [K/m] gradient de la parcelle de surface de la colonne moyenne
    colonneNuageuse: colonneNuageuse,    // τ_SW du nuage pour l'albédo (calculations_albedo), même condensat que l'IR
    fLiquide: fLiquide,                  // part liquide du condensat (Hu et al. 2010), lue aussi par doc/js/donnees_nuages.js
    N_STRATES: N_STRATES                 // couches de la stratosphère (graine : calculateT0)
};

// ============================================================================
// MÉTHANE (CH4)
// ============================================================================

// Section efficace CH4 à partir des lignes HITRAN (hitran.js + hitran_lines_CH4.js)
function crossSectionCH4(wavelength) {
    const CONST = window.CONST;
    const T_ref = window.HITRAN.T_REF_K;
    const P_ref = CONV.STANDARD_ATMOSPHERE_PA;
    return window.HITRAN.crossSectionCH4FromLines(wavelength, T_ref, P_ref);
}

function methaneFractionAtZ(z) {
    return window.DATA['🫧']['🍰🫧🐄'];
}

// Transfert radiatif : physique uniquement (pas de calcul relatif type forçage radiatif).
// Flux entrants/sortants absolus : π B_λ(T), τ = κ×Δz (HITRAN), transmission = exp(-τ), Kirchhoff.
// Convergence = équilibre flux_entrant (solaire absorbé + géothermique) vs flux_sortant (OLR).
// Les "forcing" (calculateCO2Forcing, etc.) sont calculés ailleurs pour affichage uniquement (climate.js).
// retrait : '🏭' | '💧' | '🐄' | '🍳' | '🛡' | '🧯' | '⛅' — cet absorbeur ne compte plus dans le TRANSFERT, le profil (T, vapeur, nuages) restant
// celui de l'état courant (attribution par retrait, computeEdsRemovalShares) ; absent : tous les absorbeurs comptent.
// sonde : true pour un transfert hors du calcul de l'époque (CONVERGE.olrNetA, océan de magma) — la stratosphère y garde sa
// température : l'équilibre n'a de sens que pour l'état que le solveur cherche.
const RETRAIT_COUCHE = {
    '🏭': (c) => { c.n_CO2 = 0; },                      // raies et CIA CO₂–CO₂
    '💧': (c) => { c.n_H2O = 0; c.contSelf = 0; c.contForeign = 0; },   // raies et continuum MT_CKD
    '🐄': (c) => { c.n_CH4 = 0; },
    '🍳': (c) => { c.n_N2O = 0; },
    '🛡': (c) => { c.n_O3 = 0; },                      // IR seulement (9,6 µm) : le chauffage solaire de la stratosphère reste
    '🧯': (c) => { c.n_halo = 0; },                    // gaz halogénés (chimie/halogenes.js) : les treize du transfert ; dans l'attribution EDS
    '⛅': (c) => { c.tauNuage = 0; }                    // nuages bas, moyens et hauts
};
// Réf : Schmidt et al. 2010, J. Geophys. Res. 115:D20106 ; Lacis et al. 2010, Science 330:356 — doc/equation.html#eq-olr-effet-serre-repartition
/**
 * [K] × N_STRATES STRATOSPHÈRE EN ÉQUILIBRE RADIATIF. Chaque couche k, d'émissivité ε_k,λ = 1 − t_k,λ (sa transmission diffuse,
 * calculée par le transfert), absorbe ε_k,λ des flux montant (de la troposphère et des couches dessous) et descendant (des couches
 * dessus), plus sa part Q_k du solaire de l'ozone S̄·🍰☀️🫧🛩, et émet ε_k,λ πB_λ(T_k) vers le haut ET vers le bas :
 *     Σ_λ ε_k,λ [F↑_λ(bas de k) + F↓_λ(haut de k) − 2 πB_λ(T_k)] + Q_k = 0.
 * C'est l'équilibre que Fels et al. 1980 et Manabe & Wetherald 1967 donnent à la stratosphère : quand le CO₂ croît, ε croît là
 * où la stratosphère émet plus qu'elle ne reçoit (15 µm), elle se refroidit, et le forçage au sommet devient le forçage AJUSTÉ.
 * ε dépend de T par σ(T) et par la tropopause : il est pris au transfert, le point fixe entre transferts est celui de
 * transfertStratoStable (calculations_flux.js). Sous ce transfert, les N_STRATES équations sont résolues ensemble, à la tolérance,
 * depuis une graine grise qui ne dépend que de ce transfert (marcheStrates).
 * Réf : Fels, Mahlman, Schwarzkopf & Sinclair 1980, J. Atmos. Sci. 37:2265 ; Manabe & Wetherald 1967, J. Atmos. Sci. 24:241 ;
 *       Lacis & Hansen 1974, J. Atmos. Sci. 31:118 (ozone) — doc/equation.html#eq-stratosphere-temperature-peau
 */
function equilibreStratosphere(resultBuf, tStrates, i_trop, earth_flux, lambda_range, lambda_weights, effective_delta_lambda, couches) {
    const DATA = window.DATA, CONST = window.CONST;
    const nL = lambda_range.length, K = N_STRATES;
    const Qtot = DATA['☀️']['🧲☀️🎱'] * DATA['🫧']['🍰☀️🫧🛩'];   // posée par calculateAlbedo, avant chaque transfert
    if (!(Qtot >= 0)) throw new Error('[equilibreStratosphere] chauffage solaire de l\'ozone non posé : ' + Qtot);
    // Chauffage de chaque couche : la part du solaire de l'ozone qu'elle absorbe (Lacis & Hansen 1974 éq. 14, plus bas). R̄(μ₀) est
    // l'albédo au sommet du mélange de la zone (SOLAIRE.albedoMu), pas l'albédo vu sous l'ozone de l'éq. 15 (❔ déclaré, hérité de absOzone).
    const u = new Float64Array(K);
    let uTropo = 0;
    const cmSTP = 1e-2 * CONV.STANDARD_ATMOSPHERE_PA / (CONST.BOLTZMANN_KB * CONST.KELVIN_TO_CELSIUS);   // [molécules/m²] par cm STP
    for (const c of couches) {
        const col = c.n_O3 * c.delta_z_real / cmSTP;
        let fS = 0;
        c.strates.forEach((k, m) => { u[k] += c.parts[m] * col; fS += c.parts[m]; });
        uTropo += (1 - fS) * col;
    }
    const dessus = new Float64Array(K + 1);                        // colonne au-dessus du haut de la couche k
    for (let k = K - 1; k >= 0; k--) dessus[k] = dessus[k + 1] + u[k];
    // Lacis & Hansen 1974 éq. 14 couche par couche, sur les μ₀ de Gauss (SOLAIRE.albedo) : faisceau direct a_oz(x_{l+1}) − a_oz(x_l),
    // x = u M(μ₀) (11, 12), puis le réfléchi R̄(μ₀)[a_oz(x*_l) − a_oz(x*_{l+1})], x*_l = u_t M + M̄(u_t − u_l) (13) : la lumière
    // renvoyée par le dessous retraverse l'ozone par le BAS. Rapporté à l'absorption de toute la colonne par la même loi (la part
    // de l'ozone troposphérique chauffe la troposphère).
    const aOz = window.SOLAIRE.aOz, Mb = window.SOLAIRE.M_DIFFUS_OZONE, uT = dessus[0] + uTropo, MU = DATA['🫧']['📐☀️🫧🛩'];
    const eq14 = (haut, bas) => {   // haut, bas : colonne d'ozone au-dessus du haut et du bas de la couche
        let s = 0;
        for (const o of MU) {
            const xs = (v) => uT * o.M + Mb * (uT - v);
            s += o.P * (aOz(o.M * bas) - aOz(o.M * haut)) + o.PR * (aOz(xs(haut)) - aOz(xs(bas)));
        }
        return s;
    };
    const aTot = eq14(0, uT);
    const Q = new Float64Array(K);
    for (let k = 0; k < K; k++) Q[k] = aTot > 0 ? Qtot * eq14(dessus[k + 1], dessus[k]) / aTot : 0;
    const Ftrop = new Float64Array(nL), poids = new Float64Array(nL);
    let Fhaut = 0;
    for (let j = 0; j < nL; j++) {
        // Flux montant À la tropopause : dans la tranche qui la porte (part fStrato au-dessus), interpolé entre ses deux bords.
        const haut = i_trop > 0 ? resultBuf[(i_trop - 1) * nL + j] : earth_flux[j];
        const bas = i_trop > 1 ? resultBuf[(i_trop - 2) * nL + j] : earth_flux[j];
        Ftrop[j] = i_trop > 0 ? haut + couches[i_trop - 1].fStrato * (bas - haut) : haut;
        poids[j] = Math.PI * effective_delta_lambda * lambda_weights[j];
        Fhaut += Ftrop[j];
    }
    // Graine grise, la même à chaque transfert : la température de peau d'une stratosphère grise mince sous le flux montant de la
    // tropopause, (F↑/2σ)^¼ (Pierrehumbert 2010, §4.3.2) — aucune mémoire des évaluations précédentes.
    const graine = Math.pow(Fhaut / (2 * CONST.STEFAN_BOLTZMANN), 0.25);
    return marcheStrates(K, nL, tStrates, Ftrop, poids, lambda_range, Q, graine);
}

// Tolérance de l'équilibre de la stratosphère [K] : erreur de chaque couche à l'arrêt, |J⁻¹R|∞ (jacobienne complète).
const STRATO_TOL_K = 0.005;
const STRATO_PAS_MAX = 5000;
/**
 * [K] × K ÉQUILIBRE RADIATIF DES COUCHES DE LA STRATOSPHÈRE à transmissions t_k,λ données (celles du transfert), par marche en
 * pseudo-temps implicite vers R_k(T) = Q_k + Σ_λ ε_k,λ (F↑_λ(bas de k) + F↓_λ(haut de k) − 2 πB_λ(T_k)) Δλ = 0.
 * L'équilibre ne dépend pas des capacités : chaque couche avance de s fois SON temps de relaxation radiative τ_k = c_k/(−J_k)
 * (pas de temps local, J_k = ∂R_k/∂T_k = −2 Σ_λ ε_k,λ π ∂B_λ/∂T), Euler implicite linéarisé sur l'émission propre :
 * (c_k/(s τ_k) − J_k) δT_k = R_k, soit δT_k = (R_k/−J_k)·s/(1+s). Avec un pas commun en secondes, une couche lente (mince, au
 * sommet) restait loin de l'équilibre pendant que ses voisines rapides bougeaient : son résidu montait, le pas était refusé et Δt
 * s'effondrait (⚫ → 🔥 : 5000 pas, 271 K de l'équilibre). Le pas est jugé dans la norme |R_k/J_k| de l'état de départ (J à T,
 * la même pour l'avant et l'après) : s doublé si elle décroît, divisé par deux et le pas refait sinon. Arrêt quand l'erreur au
 * premier ordre |J⁻¹R|∞ (jacobienne complète, échanges entre couches compris) passe sous STRATO_TOL_K ; une couche sans air
 * (ε = 0 partout) n'a pas d'équation : elle prend la graine. Sans équilibre en STRATO_PAS_MAX pas : erreur.
 * R est une M-fonction (décroissante en T_k, croissante en T_l, l ≠ k : l'émission d'une voisine chauffe k) : la relaxation de
 * Jacobi non linéaire amortie y converge (Ortega & Rheinboldt 1970, §13.5).
 * Réf : Manabe & Strickler 1964, J. Atmos. Sci. 21:361 (marche en temps vers l'équilibre radiatif) ; Pierrehumbert 2010, ch. 4 ;
 *       Kelley & Keyes 1998, SIAM J. Numer. Anal. 35:508 (pseudo-temps vers l'état stationnaire) ;
 *       Ortega & Rheinboldt 1970, Iterative Solution of Nonlinear Equations in Several Variables, Academic Press.
 */
function marcheStrates(K, nL, t, Ftrop, poids, lambda, Q, graine) {
    const hck = CONST.PLANCK_H * CONST.SPEED_OF_LIGHT / CONST.BOLTZMANN_KB;
    const planck = window.PHYS.planckFunction;
    const eps = new Float64Array(K * nL), vide = new Uint8Array(K);
    for (let k = 0; k < K; k++) {
        let s = 0;
        for (let j = 0; j < nL; j++) { eps[k * nL + j] = 1 - t[k * nL + j]; s += eps[k * nL + j]; }
        vide[k] = s > 0 ? 0 : 1;
    }
    const E = new Float64Array(K * nL), u = new Float64Array(nL), d = new Float64Array(nL);
    // Résidu R_k [W/m²] et dérivée de l'émission propre J_k = ∂R_k/∂T_k [W m⁻² K⁻¹] au profil T.
    const residu = (T, R, J) => {
        for (let k = 0; k < K; k++) {
            R[k] = Q[k]; J[k] = 0;
            for (let j = 0; j < nL; j++) {
                const B = planck(lambda[j], T[k]), x = hck / (lambda[j] * T[k]), e = eps[k * nL + j];
                E[k * nL + j] = poids[j] * B;
                R[k] -= 2 * e * E[k * nL + j];
                J[k] -= B > 0 ? 2 * e * poids[j] * B * x / (T[k] * (-Math.expm1(-x))) : 0;
            }
        }
        d.fill(0);
        for (let k = K - 1; k >= 0; k--) for (let j = 0; j < nL; j++) {
            const i = k * nL + j; R[k] += eps[i] * d[j]; d[j] = d[j] * t[i] + eps[i] * E[i];
        }
        u.set(Ftrop);
        for (let k = 0; k < K; k++) for (let j = 0; j < nL; j++) {
            const i = k * nL + j; R[k] += eps[i] * u[j]; u[j] = u[j] * t[i] + eps[i] * E[i];
        }
    };
    // [K] |J⁻¹R|∞ : jacobienne complète par différences finies (pas de 0,01 K par couche), élimination de Gauss à pivot partiel.
    const Rp = new Float64Array(K), Jp = new Float64Array(K);
    const erreurVraie = (T, R) => {
        const A = [];
        for (let l = 0; l < K; l++) {
            const Tp = Float64Array.from(T); Tp[l] += 0.01;
            residu(Tp, Rp, Jp);
            for (let k = 0; k < K; k++) { A[k] = A[k] || new Float64Array(K + 1); A[k][l] = (Rp[k] - R[k]) / 0.01; }
        }
        residu(T, Rp, Jp);   // E (émission du profil T) remis pour l'appelant
        const actifs = [];
        for (let k = 0; k < K; k++) if (!vide[k]) { A[k][K] = -R[k]; actifs.push(k); }
        const M = actifs.map((k) => actifs.map((l) => A[k][l]).concat([A[k][K]])), n = actifs.length;
        for (let c = 0; c < n; c++) {
            let pv = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[pv][c])) pv = r;
            [M[c], M[pv]] = [M[pv], M[c]];
            if (!(Math.abs(M[c][c]) > 0)) throw new Error('[marcheStrates] jacobienne singulière (couche ' + actifs[c] + ')');
            for (let r = c + 1; r < n; r++) { const f = M[r][c] / M[c][c]; for (let q = c; q <= n; q++) M[r][q] -= f * M[c][q]; }
        }
        const x = new Float64Array(n);
        for (let r = n - 1; r >= 0; r--) { let v = M[r][n]; for (let q = r + 1; q < n; q++) v -= M[r][q] * x[q]; x[r] = v / M[r][r]; }
        return Math.max(0, ...Array.from(x).map(Math.abs));
    };
    const ecartK = (R, J) => { let m = 0; for (let k = 0; k < K; k++) if (!vide[k]) m = Math.max(m, Math.abs(R[k] / J[k])); return m; };
    let T = new Float64Array(K).fill(graine);
    const R = new Float64Array(K), J = new Float64Array(K), Rn = new Float64Array(K), Jn = new Float64Array(K);
    let Tn = new Float64Array(K);
    residu(T, R, J);
    let sPas = 1;   // pas en temps de relaxation radiative de chaque couche (premier : un τ_k)
    let ecart = ecartK(R, J), seuilTest = STRATO_TOL_K;
    for (let n = 0; n < STRATO_PAS_MAX; n++) {
        if (!(ecart > 0)) return Array.from(T);                        // déjà à l'équilibre (ou aucune couche active)
        let pas = 0;
        for (let k = 0; k < K; k++) {
            const dT = vide[k] ? 0 : R[k] / -J[k] * sPas / (1 + sPas);
            Tn[k] = T[k] + dT; pas = Math.max(pas, Math.abs(dT));
        }
        residu(Tn, Rn, Jn);
        // Jugé dans la norme de l'état de départ (J à T) : |R/Jn| change de mesure avec T (régime de Wien : ∂B/∂T chute plus vite
        // que R quand une couche chaude se refroidit vers son équilibre).
        if (!(ecartK(Rn, J) <= ecart) && pas > STRATO_TOL_K) { sPas /= 2; continue; }   // le pas aggrave le résidu : refait, deux fois plus court
        const ecartN = ecartK(Rn, Jn);
        [T, Tn] = [Tn, T]; R.set(Rn); J.set(Jn);
        // Arrêt : la correction diagonale restante passe sous la tolérance, ET l'erreur vraie au premier ordre, |J⁻¹R|∞ avec la
        // jacobienne complète (échanges entre couches compris), aussi — le mode lent où toutes les couches bougent ensemble se
        // contracte peu par pas et la seule correction diagonale le sous-estime.
        ecart = ecartN;
        if (ecart <= seuilTest) {
            const e = erreurVraie(T, R);
            if (e <= STRATO_TOL_K) return Array.from(T);
            seuilTest = ecart * STRATO_TOL_K / e;   // prochain test quand la correction diagonale aura décru d'autant
        }
        sPas *= 2;
    }
    throw new Error('[marcheStrates] stratosphère sans équilibre radiatif après ' + STRATO_PAS_MAX + ' pas (écart ' + ecart.toFixed(4)
        + ' K, pas ' + sPas.toExponential(2) + ' τ, T ' + Array.from(T).map((x) => x.toFixed(2)).join('/') + ', Q ' + Array.from(Q).map((x) => x.toFixed(3)).join('/') + ')');
}

async function calculateFluxForT0(retrait, sonde) {
    const DATA = window.DATA;
    const EPOCH = DATA['📅'];
    // 🔒 Partition eau déjà mise à jour par le caller (calculateH2OParameters avant chaque calculateFluxForT0 dans la boucle radiatif)
    DATA['📊'] = {};
    
    // Credence ~70%. Plage lit. 20–100 m (LBL 20–50 m, GCM ~100 m). 30 m (après fix delta_z_real → épaisseur réelle par couche).
    const delta_z = 30;
    const lambda_min = 0.1e-6;
    // Jusqu'à 1000 µm (10 cm⁻¹) : la bande de rotation de H₂O, opaque, émet depuis la haute troposphère ; s'arrêter à 100 µm
    // retirait ~1,6 W/m² d'OLR (π∫B au-delà de 100 µm : 2,06 W/m² à 288 K) et autant au flux de surface. Au-delà de 1000 µm :
    // < 0,02 W/m².
    const lambda_max = 1000e-6;
    const delta_lambda = 0.1e-6;
    const z_max = DATA['🫧']['📏🫧🧿'] * 1000; // km → m
    
    // Précision fixe (getPrecisionFactorFromFPS retiré en FPS.js v1.2.0, remplacé par courbe Mémoire)
    const precisionFactor = 1;

    // Ajuster delta_z et delta_lambda (toujours à la valeur de base, pas de réduction)
    // Note : delta_z sous tropopause reste constant (pas d'optimisation)
    //const final_delta_lambda = delta_lambda; // Toujours utiliser delta_lambda de base (précision maximale)

    // ⚡ OPTIMISATION : Créer les grilles avec précision adaptative
    // Pour lambda : regrouper en plages de moyennes pour accélérer
    // Pour z : précision fine sous tropopause, grossière au-dessus
    
    
    // Calculer la tropopause pour déterminer les zones de précision (hauteur d'échelle H = R*T/(M*g))
    const z_trop_raw = window.ATM.calculateTropopauseHeight();
    const limit_std_atmosphere_z = 120000;
    const z_trop_precalc = Math.min(z_trop_raw, Math.min(z_max, limit_std_atmosphere_z));

    // Créer la grille lambda avec regroupement adaptatif (sauf si fullSpectre)
    const lambda_range = [];
    const lambda_weights = []; // Poids pour les moyennes pondérées

    // 💧 Résolution spectrale : plafond = CONFIG_COMPUTE.maxSpectralBinsConvergence (défaut 2000)
    // Credence ~70%. Plage lit. bins λ : 100–1000+ (LBL 200–500 typique). 150 = bas de plage ; augmenter si EDS insuffisant.
    const lambda_span = lambda_max - lambda_min;

    let base_delta;   // [m] pas de la grille en λ de base, normalisation des poids (lambda_weights)
    const melange = [];   // par point : null, ou le rang { i, g } de la k-distribution du mélange (bande 1150–1450 cm⁻¹)
    const bornes = [];    // par point : [λ_bas, λ_haut] [m] de sa cellule (absorbants à section efficace moyennée : HALOGENES)
    {
        const maxAllowedBins = window.CONFIG_COMPUTE.maxSpectralBinsConvergence;
        // 🔬🌈 : posé par le solveur (maxSpectralBinsConvergence, calculations_flux.js evaluerBilan) avant chaque appel.
        let expected_points = Math.max(2, Math.min(DATA['🧮']['🔬🌈'], 10000));
        const nMinHITRAN = window.CONFIG_COMPUTE.spectralBinsMinFromHITRAN;   // 0 = pas de plancher
        if (nMinHITRAN > 0) expected_points = Math.max(expected_points, Math.min(nMinHITRAN, 10000));
        expected_points = Math.max(24, Math.min(expected_points, maxAllowedBins)); // plafond = CONFIG

        function buildAdaptiveLambdaGrid(totalBins) {
            // Grille d'origine (bornes fixes) : utilisée pour les calculs spectraux ; HITRAN sert aux sections efficaces, pas aux bornes ici.
            const regions = [
                [0.1e-6, 4.0e-6, 0.05],
                [4.0e-6, 4.6e-6, 0.10],
                [4.6e-6, 7.0e-6, 0.05],
                [7.0e-6, 8.0e-6, 0.10],
                [8.0e-6, 12.0e-6, 0.08],
                [12.0e-6, 17.0e-6, 0.25],
                [17.0e-6, 25.0e-6, 0.15],
                [25.0e-6, 100.0e-6, 0.22],
                [100.0e-6, 1000.0e-6, 0.03]
            ];
            // Répartition homogène par défaut (poids = largeur en λ) → même Δλ/bin, bandes visuellement uniformes. Désactiver avec CONFIG spectralGridHomogeneous = false pour forcer plus de bins en IR thermique.
            // L'infrarouge lointain (100–1000 µm, 2 W/m² sur ~390) garde son poids : à la largeur en λ il prendrait 90 % des bins.
            if (window.CONFIG_COMPUTE.spectralGridHomogeneous) {
                let largeur = 0;
                for (let i = 0; i < regions.length - 1; i++) {
                    regions[i][2] = regions[i][1] - regions[i][0];
                    largeur += regions[i][2];
                }
                regions[regions.length - 1][2] = 0.03 * largeur;   // ~3 % des bins
            }
            const filtered = regions.map(r => [Math.max(lambda_min, r[0]), Math.min(lambda_max, r[1]), r[2]]).filter(r => r[1] > r[0]);
            if (filtered.length === 0) return [];
            const weightSum = filtered.reduce((s, r) => s + r[2], 0);
            const normalized = filtered.map(r => [r[0], r[1], r[2] / weightSum]);
            // On construit des bins "bruts" avec points partagés aux jonctions.
            // Après suppression du premier point de chaque région (sauf la 1re),
            // on doit retomber exactement à totalBins.
            const overlap = normalized.length - 1;
            const rawTarget = totalBins + overlap;
            const bins = normalized.map(r => Math.max(3, Math.round(rawTarget * r[2])));
            let allocated = bins.reduce((s, n) => s + n, 0);
            while (allocated < rawTarget) {
                let idx = 0;
                let best = -1;
                for (let i = 0; i < normalized.length; i++) {
                    const score = normalized[i][2] / bins[i];
                    if (score > best) {
                        best = score;
                        idx = i;
                    }
                }
                bins[idx]++;
                allocated++;
            }
            while (allocated > rawTarget) {
                let idx = -1;
                let best = -1;
                for (let i = 0; i < normalized.length; i++) {
                    if (bins[i] <= 3) continue;
                    const score = bins[i] / normalized[i][2];
                    if (score > best) {
                        best = score;
                        idx = i;
                    }
                }
                if (idx < 0) break;
                bins[idx]--;
                allocated--;
            }
            const lambda = [];
            for (let i = 0; i < normalized.length; i++) {
                const lmin = normalized[i][0];
                const lmax = normalized[i][1];
                const nBins = bins[i];
                const step = (lmax - lmin) / (nBins - 1);
                for (let j = 0; j < nBins; j++) {
                    const lam = (j === nBins - 1) ? lmax : (lmin + j * step);
                    if (i > 0 && j === 0) continue; // point de jonction déjà pris par la région précédente
                    lambda.push(lam);
                }
            }
            if (lambda.length !== totalBins) {
                console.error('[buildAdaptiveLambdaGrid] ❌ longueur invalide: ' + lambda.length + ' attendu=' + totalBins);
                throw new Error('buildAdaptiveLambdaGrid longueur invalide');
            }
            if (Math.abs(lambda[lambda.length - 1] - lambda_max) > 1e-12) {
                lambda[lambda.length - 1] = lambda_max;
            }
            return lambda;
        }

        // BANDE 1150–1450 cm⁻¹ (CH₄ ν4, N₂O ν1, H₂O ν2) : les points de la grille en λ qui y tombent sont remplacés, par intervalle de
        // dI cm⁻¹, par les rangs [F[g], F[g+1]] de la k-distribution du mélange (data/k_melange.js, kappaMelange) : un point par rang, au
        // centre de l'intervalle (décalé de 10⁻⁹ relatif pour garder λ croissant), de poids Δλ_intervalle·(F[g+1] − F[g]).
        const base = buildAdaptiveLambdaGrid(expected_points);
        base_delta = (base[base.length - 1] - base[0]) / (base.length - 1);
        const largeurBase = (i) => i === 0 ? base[1] - base[0] : i === base.length - 1 ? base[i] - base[i - 1] : (base[i + 1] - base[i - 1]) * 0.5;
        const bornesBase = (i) => [i === 0 ? base[0] : (base[i - 1] + base[i]) * 0.5, i === base.length - 1 ? base[i] : (base[i] + base[i + 1]) * 0.5];
        const KM = window.K_MELANGE, lMin = 1e-2 / KM.nu1, lMax = 1e-2 / KM.nu0;
        const points = [];   // [λ, largeur Δλ, point du mélange { i, g } ou null, cellule [λ_bas, λ_haut]]
        for (let i = 0; i < base.length; i++) {
            if (base[i] >= lMin && base[i] <= lMax) continue;
            const [lo, hi] = bornesBase(i);
            // Cellule du point, amputée de ce que la bande du mélange en recouvre (le point est d'un côté ou de l'autre).
            points.push([base[i], largeurBase(i) - Math.max(0, Math.min(hi, lMax) - Math.max(lo, lMin)), null, base[i] < lMin ? [lo, Math.min(hi, lMin)] : [Math.max(lo, lMax), hi]]);
        }
        const nI = Math.round((KM.nu1 - KM.nu0) / KM.dI);
        for (let i = 0; i < nI; i++) {
            const nu0 = KM.nu0 + i * KM.dI, lC = 1e-2 / (nu0 + KM.dI / 2), dL = 1e-2 / nu0 - 1e-2 / (nu0 + KM.dI);
            // Cellule d'un rang : l'intervalle entier (un absorbant gris sur l'intervalle, sans corrélation avec les raies du mélange).
            for (let g = 0; g < KM.F.length - 1; g++) points.push([lC * (1 + 1e-9 * g), dL * (KM.F[g + 1] - KM.F[g]), { i: i, g: g }, [1e-2 / (nu0 + KM.dI), 1e-2 / nu0]]);
        }
        points.sort((p, q) => p[0] - q[0]);
        for (const [l, w, q, b] of points) { lambda_range.push(l); lambda_weights.push(w / base_delta); melange.push(q); bornes.push(b); }
    }

    // Largeur de bin réelle pour l'intégration : Σ π B_λ Δλ doit utiliser le pas de la grille, pas delta_lambda fixe
    // Sinon avec 50 bins (pas ~2 µm) on multipliait par 0.1 µm → flux total ~20× trop faible (visible/IR mal compté)
    // Idéal LBL : pas spectral piloté par HITRAN (largeur de raie γ_L, γ_D par raie) ; ici grille fixe N bins (🔬🌈).
    // Choix d'évolution : dériver pas max ou N min depuis HITRAN (🔬🌈 gardé mais idéalement rempli par HITRAN). HITRAN : précision par raie,
    // pas identique pour les 3 gaz (CO2, H2O, CH4 ont chacun leurs γ_L, γ_D). Nuages EDS : corps gris, pas de λ (τ uniforme) ; leur effet SW (albédo) est dans calculateAlbedo (🍰🪩⛅ × 🪩🍰⛅).
    // Normalisation des poids : le pas de la grille en λ de base (sans la bande du mélange : (λ_max − λ_min)/(N − 1), comme avant).
    const effective_delta_lambda = base_delta;
    const melJ0 = melange.findIndex((q) => q !== null), nMel = melange.filter((q) => q !== null).length;   // points du mélange : contigus en λ

    // Créer la grille z à partir des hauteurs calculées (📏🫧🧿, tropopause). Si tout à 0 → z_max=1e-6, tropo=0 → une couche en une passe.
    const z_range = [];
    const delta_z_troposphere = delta_z;
    const raw_stratosphere = (delta_z * 5) / precisionFactor;
    const delta_z_stratosphere = Math.max(100, raw_stratosphere);
    const delta_z_exosphere = (z_max > 120000) ? 5000 : delta_z_stratosphere;

    if (z_trop_precalc > 0) {
        for (let z = 0; z < z_trop_precalc; z += delta_z_troposphere) {
            z_range.push(z);
        }
        // S'assurer que la tropopause est incluse
        if (z_range.length === 0 || z_range[z_range.length - 1] < z_trop_precalc) {
            z_range.push(z_trop_precalc);
        }
    } else {
        // Tropopause à z=0 ou négative : commencer par z=0
        z_range.push(0);
    }

    const limit_std_atmosphere = 120000;
    let current_z_max_loop = Math.min(z_max, limit_std_atmosphere);
    for (let z = z_trop_precalc + delta_z_stratosphere; z < current_z_max_loop; z += delta_z_stratosphere) {
        z_range.push(z);
    }

    // Si atmosphère massive, continuer au-delà de 120km avec un pas plus grand
    if (z_max > limit_std_atmosphere) {
        // S'assurer d'inclure la limite 120km
        if (z_range[z_range.length - 1] < limit_std_atmosphere) {
            z_range.push(limit_std_atmosphere);
        }

        for (let z = limit_std_atmosphere + delta_z_exosphere; z < z_max; z += delta_z_exosphere) {
            z_range.push(z);
        }
    }

    // S'assurer que z_max est inclus
    if (z_range.length === 0) {
        z_range.push(0);
    } else if (z_range[z_range.length - 1] < z_max) {
        z_range.push(z_max);
    }

    // Plafond couches pour limiter la RAM (4 matrices × nZ × nL peuvent dépasser 1–4 Go)
    const maxLayersConvergence = Math.max(100, window.CONFIG_COMPUTE.maxLayersConvergence);
    if (z_range.length > maxLayersConvergence) {
        const step = (z_range.length - 1) / (maxLayersConvergence - 1);
        const thinned = [];
        for (let k = 0; k < maxLayersConvergence; k++) {
            const idx = (k === maxLayersConvergence - 1) ? z_range.length - 1 : Math.min(Math.floor(k * step), z_range.length - 1);
            thinned.push(z_range[idx]);
        }
        z_range.length = 0;
        z_range.push(...thinned);
    }

    // (flux_init, ychange, YCHANGE_THR initialisés après earth_flux — voir ci-dessous)
    const final_lambda_length = lambda_range.length;
    let sum_blocked_CO2 = 0, sum_blocked_H2O = 0, sum_blocked_CH4 = 0, sum_blocked_clouds = 0, sum_blocked_cont = 0;
    let edsSpectra = null;   // attribution EDS par longueur d'onde (worker v0.7.0)

    // Log du calcul spectral (désactivé pour réduire la taille des logs)
    // console.log(`📊 [calculateFluxForT0@calculations.js] Calcul spectral:`);
    // console.log(`   Nombre de couches atmosphériques: ${num_couches}`);
    // console.log(`   Nombre de plages spectrales: ${num_plages_spectre}`);
    // console.log(`   Produit (cases calculées): ${total_cases}`);

    // Condition limite : flux émis par la surface
    // ⚡ OPTIMISATION : Tenir compte des poids lambda pour les plages regroupées
    const T_surf_flux = DATA['🧮']['🧮🌡️'];
    const earth_flux = lambda_range.map((lambda, idx) => {
        const B = PHYS.planckFunction(lambda, T_surf_flux);
        return Math.PI * B * effective_delta_lambda * lambda_weights[idx];
    });

    // Format 3-flottants-par-λ : flux_init = copie de earth_flux (défini juste au-dessus)
    // ychange = altitude de coupure par λ (init = z_max = pas de coupure observée)
    const flux_init = earth_flux.slice();
    const ychange = new Float64Array(final_lambda_length).fill(z_range[z_range.length - 1]);
    const YCHANGE_THR = 0.05; // 5 % de baisse = début absorption significative

    // Nuages IR : opacité par couche calculée dans profilAtmosphere (condensat adiabatique de la parcelle jusqu'au seuil de
    // pluie, gouttes de Martin et al. 1994, τ = 3/2·LWC·Δz/(ρ_w r_eff) de Stephens 1978 ; fractions bas / moyens / hauts).
    // Remplace τ = ☁️ × CLOUD_LW_TAU_REF (2,6, sans source) réparti uniformément jusqu'à la tropopause.

    // Sections efficaces : tables σ(λ) sur la grille de températures (interpolées à la T de chaque couche).
    const tab = tablesSigma(lambda_range, melange);
    const continuum = tablesContinuum(lambda_range);                 // continuum H₂O MT_CKD 4.3, tables [iT][j]

    // DIAGNOSTIC CO2 (temporaire) : vérifier l'échantillonnage de la bande 15 µm.
    // Activé seulement en mode diagnostic pour éviter un bruit excessif en exécution normale.
    if (window.CONFIG_COMPUTE.logEdsDiagnostic) {
        const cross_section_CO2 = lambda_range.map(lambda => crossSectionCO2(lambda));   // à 296 K (diagnostic)
        const diag_co2 = [];
        const n_co2_surface = window.ATM.airNumberDensityAtZ(0) * DATA['🫧']['🍰🫧🏭'];
        for (let j = 0; j < lambda_range.length; j++) {
            const lambda = lambda_range[j];
            if (lambda >= 13e-6 && lambda <= 17e-6) {
                const sigma = cross_section_CO2[j];
                const kappa = sigma * n_co2_surface;
                diag_co2.push({
                    lambda_um: (lambda * 1e6).toFixed(3),
                    sigma: sigma.toExponential(3),
                    n_CO2: n_co2_surface.toExponential(3),
                    kappa: kappa.toExponential(3)
                });
            }
        }
        console.table(diag_co2);
        const sigma_co2_max_theorique = 1e-22; // m², ordre de grandeur pic 15 µm
        const kappa_co2_theorique = sigma_co2_max_theorique * n_co2_surface;
        let sigma_co2_max_modele = 0;
        for (let j = 0; j < lambda_range.length; j++) {
            const lambda = lambda_range[j];
            if (lambda >= 13e-6 && lambda <= 17e-6 && cross_section_CO2[j] > sigma_co2_max_modele) {
                sigma_co2_max_modele = cross_section_CO2[j];
            }
        }
        const kappa_co2_modele = sigma_co2_max_modele * n_co2_surface;
        const ratio_modele_theorie = kappa_co2_theorique > 0 ? (kappa_co2_modele / kappa_co2_theorique) : 0;
        const mK1 = '[DIAG CO2] kappa_max modèle @15µm : ' + kappa_co2_modele.toExponential(3) + ' m⁻¹';
        const mK2 = '[DIAG CO2] kappa_max théorique @15µm : ' + kappa_co2_theorique.toExponential(3) + ' m⁻¹';
        const mK3 = '[DIAG CO2] ratio modèle/théorie : ' + ratio_modele_theorie.toFixed(3);
        const mK4 = '[DIAG CO2] bins dans bande 13-17µm : ' + diag_co2.length + ' (sur ' + lambda_range.length + ' total)';
        console.log(mK1);
        console.log(mK2);
        console.log(mK3);
        console.log(mK4);
        window.debugMirrorConfigLogToFile('logEdsDiagnostic', 'console.table diag_co2 (rows=' + diag_co2.length + ')');
        window.debugMirrorConfigLogToFile('logEdsDiagnostic', mK1);
        window.debugMirrorConfigLogToFile('logEdsDiagnostic', mK2);
        window.debugMirrorConfigLogToFile('logEdsDiagnostic', mK3);
        window.debugMirrorConfigLogToFile('logEdsDiagnostic', mK4);
    }

    // EARTH.CH4_EDS_SCALE (multiplicateur de κ_CH₄, toujours 1) retiré le 2026-10-13 : un réglage-identité « pour caler
    // sur Haqq-Misra 2008 » ; le retrait du CH₄ (computeEdsRemovalShares) met sa fraction à 0, comme pour le CO₂.

    // h2o_enabled et ch4_enabled sont déjà lus depuis DATA au début de la fonction

    // Log supprimé (non essentiel)

    let flux_in = [...earth_flux];

    // 🔒 Caps numériques : tau≥0 (évite transmission=∞, em_flux=-∞) ; flux/bande borné (évite sum→∞)
    const TAU_EFF_MIN = 0;
    const TAU_EFF_MAX = 700;   // exp(-700) ≈ 0
    const MAX_FLUX_PER_BAND = 1e15;

    // 🔒 LOG : Vérifier les densités numériques à z=0 (première couche)
    const z_log = 0;
        const n_air_log = window.ATM.airNumberDensityAtZ(z_log);
    // Logs désactivés pour réduire la taille


    // ── Dispatch parallèle OBLIGATOIRE (Transferable, N-1 workers) ──────────────────
    // Pré-requis strict : workers/worker_pool.js chargé (scie/visu via loader_panels.js, bench via epoch_bench.html).
    // Ancienne voie série retirée : désynchro numérique silencieuse (ordre d'addition float) → scie 15.28°C vs bench 15.35°C
    // pour même config (📱 2000). Crash-first ici pour éviter que ça se reproduise.
    if (!window.spectralWorkerPool.ready) {
        throw new Error('[calculateFluxForT0] spectralWorkerPool absent ou non-ready. Vérifier chargement API_BILAN/workers/worker_pool.js dans le loader.');
    }
    {
        if (window.CONFIG_COMPUTE.logEdsDiagnostic) {
            const mWd = '⚙️ [workers] dispatch ' + lambda_range.length + ' bins × ' + z_range.length + ' layers → ' + window.spectralWorkerPool.nWorkers + ' workers';
            console.log(mWd);
            window.debugMirrorConfigLogToFile('logEdsDiagnostic', mWd);
        }
        const nL = lambda_range.length;
        const nZ = z_range.length;
        // Profil vertical : une seule loi physique (adiabatiques sèche / humide non diluée, stratosphère de peau).
        // La grille z reste celle d'avant (pas fin sous calculateTropopauseHeight, plus large au-dessus).
        const profil = profilAtmosphere(z_range);
        const layers_w = profil.couches;
        if (retrait) for (const c of layers_w) RETRAIT_COUCHE[retrait](c);
        const km = kappaMelange(layers_w, melange, melJ0, nMel);
        const i_trop = profil.iTrop;
        const { resultBuf, sums, spectra } = await window.spectralWorkerPool.dispatch({
            lambda_range, lambda_weights,
            sigma_CO2: tab.CO2, sigma_H2O: tab.H2O, sigma_CH4: tab.CH4, sigma_O3: tab.O3, sigma_N2O: tab.N2O, nP: tab.nP, cia_CO2: tablesCIA(lambda_range), cont_self: continuum.self, cont_foreign: continuum.foreign,
            xs_halo: window.HALOGENES.tableMelange(lambda_range, bornes, T_GRILLE_SIGMA),
            earth_flux, layers: layers_w, i_trop, nStrates: N_STRATES,
            melJ0, km_C: km.C, km_H: km.H, km_N: km.N,
            effective_delta_lambda,
            diffusivite: window.EARTH.DIFFUSIVITE,
            T_surf: DATA['🧮']['🧮🌡️'],
            constants: { PLANCK_H: CONST.PLANCK_H, SPEED_OF_LIGHT: CONST.SPEED_OF_LIGHT, BOLTZMANN_KB: CONST.BOLTZMANN_KB, MAX_PLANCK_SAFE: CONST.MAX_PLANCK_SAFE }
        }, nZ, nL);
        sum_blocked_CO2 = sums.CO2; sum_blocked_H2O = sums.H2O;
        sum_blocked_CH4 = sums.CH4; sum_blocked_clouds = sums.clouds;
        edsSpectra = spectra;
        sum_blocked_cont = sums.continuum;   // continuum H₂O (déjà compté dans sums.H2O)
        // Stratosphère : son équilibre radiatif sous ce transfert, pour le profil de l'évaluation suivante (ni sous un retrait :
        // l'attribution garde le profil de l'état courant, ni pour une sonde hors du calcul de l'époque).
        if (!retrait && !sonde) DATA['🫧']['🌡️🫧🛩'] = equilibreStratosphere(resultBuf, spectra.tStrates, i_trop, earth_flux, lambda_range, lambda_weights, effective_delta_lambda, layers_w);
        // Extraire flux_final (dernière ligne de resultBuf) + calculer Ychange — O(nZ × nL), pas de copie 2D
        let OLR_w = 0;
        for (let j = 0; j < nL; j++) {
            const f = resultBuf[(nZ - 1) * nL + j];
            flux_in[j] = f;
            OLR_w += f;
        }
        const z_last_w = z_range[nZ - 1];
        for (let j = 0; j < nL; j++) {
            for (let i = 0; i < nZ; i++) {
                if (resultBuf[i * nL + j] < flux_init[j] * (1 - YCHANGE_THR)) {
                    ychange[j] = z_range[i];
                    break;
                }
            }
        }
        if (window.CONFIG_COMPUTE.logEdsDiagnostic) {
            const mWo = '⚙️ [workers] done OLR=' + OLR_w.toFixed(2) + ' W/m²';
            console.log(mWo);
            window.debugMirrorConfigLogToFile('logEdsDiagnostic', mWo);
        }
        // resultBuf non référencé après ici → GC peut collecter le Transferable
    }


    // flux_in contient le flux au sommet après propagation complète (OLR)
    const total_flux_HITRAN = flux_in.reduce((sum, val) => sum + val, 0);
    if (!Number.isFinite(total_flux_HITRAN)) {
        let jNaN = -1;
        for (let j = 0; j < flux_in.length; j++) {
            if (Number.isNaN(flux_in[j])) { jNaN = j; break; }
        }
        const lamS = (jNaN >= 0) ? (' lam_m=' + lambda_range[jNaN]) : '';
        throw new Error('[calculateFluxForT0] OLR (somme des bins) non fini — intégrale=' + total_flux_HITRAN
            + (jNaN >= 0 ? ' (1er bin NaN j=' + jNaN + lamS + ')' : ''));
    }
    const total_flux = total_flux_HITRAN;   // le continuum H₂O est DANS le transfert (worker), résolu en λ
    const earth_flux_total = earth_flux.reduce((sum, val) => sum + val, 0);
    const EDS = earth_flux_total - total_flux;
    // Le continuum est de la vapeur d'eau : sum_blocked_H2O (worker) l'inclut déjà ; sums.continuum le donne à part
    // pour diagnostic. Σ(CO2,H2O,CH4,Clouds) = 1 par construction.
    const sum_blocked_continuum = sum_blocked_cont;
    const sum_blocked_H2O_total = sum_blocked_H2O;
    const sum_blocked = sum_blocked_CO2 + sum_blocked_H2O_total + sum_blocked_CH4 + sum_blocked_clouds;
    // Rien n'absorbe (⚫, sans atmosphère) : toutes les parts à 0.
    const pct = (v) => (sum_blocked > 0) ? v / sum_blocked : 0;
    const eds_breakdown = {
        EDS_Wm2: EDS,
        CO2: { pct: pct(sum_blocked_CO2) },
        H2O: {
            pct: pct(sum_blocked_H2O_total),
            HITRAN_pct: pct(sum_blocked_H2O - sum_blocked_continuum),
            Continuum_pct: pct(sum_blocked_continuum)
        },
        CH4: { pct: pct(sum_blocked_CH4) },
        Clouds: { pct: pct(sum_blocked_clouds) }
    };

    // ─── ATTRIBUTION EDS PAR LONGUEUR D'ONDE ───────────────────────────────────
    // Exposée hors de DATA À DESSEIN : snapshotEdsForConvergence() fait un
    // JSON.parse(JSON.stringify(DATA['📛'])) à chaque pas de convergence, et y mettre quatre
    // spectres de nL bins recopierait tout ça des dizaines de fois par époque. Même statut que
    // window._hystDiag : un diagnostic vivant, lu par l'affichage, jamais par la physique.
    //
    // Unités : `blocked` est en W/m² de flux de surface intercepté, exactement ce que somment
    // sum_blocked_*. Le total EDS (earth_flux_total − total_flux) n'est PAS la même chose — la
    // part d'un gaz dans l'EDS vaut EDS × blocked[j] / sum_blocked, c'est la normalisation que
    // fait déjà `pct()` juste au-dessus. On expose les deux pour que l'affichage n'ait pas à
    // redériver la convention.
    //
    // Le continuum H₂O est résolu en λ : il est dans le spectre '💧' (raies + continuum).
    if (edsSpectra) {
        window.EDS_SPECTRAL = {
            lambda_m: lambda_range,
            blocked: {
                '🏭': edsSpectra.CO2,      // CO₂
                '💧': edsSpectra.H2O,      // H₂O (raies HITRAN + continuum)
                '🐄': edsSpectra.CH4,      // CH₄
                '⛅': edsSpectra.clouds     // nuages (gris, τ réparti sur la troposphère)
            },
            // Le flux ÉMIS PAR LA SURFACE et le flux QUI SORT, bin par bin. Leur différence est
            // l'EDS à cette longueur d'onde — exacte, sans schéma d'attribution, et sa somme sur
            // tout λ vaut EDS_Wm2 par construction. C'est la seule grandeur par bande qui ne
            // dépende d'aucune convention de partage entre espèces.
            surface_flux: earth_flux,
            olr_flux: flux_in,
            sum_blocked: sum_blocked,          // Σ sur λ ET sur les 4 espèces (continuum dans H₂O)
            EDS_Wm2: EDS,                      // l'effet de serre total, ce que les % rapportent
            T_surf_K: DATA['🧮']['🧮🌡️'],
            epochId: DATA['📅']['📅']
        };
    }

    // Log du delta (flux sortant - flux entrant initial)
    const delta_spectral = total_flux - earth_flux_total;
    // Log désactivé pour réduire la taille des logs
    // console.log(`📊 [calculateFluxForT0@calculations.js] Résultat calcul spectral:`);
    // console.log(`   Flux entrant initial (surface): ${earth_flux_total.toFixed(2)} W/m²`);
    // console.log(`   Flux sortant final (sommet atm): ${total_flux.toFixed(2)} W/m²`);
    // console.log(`   Delta (sortant - entrant): ${delta_spectral.toFixed(2)} W/m²`);

    DATA['📊'].total_flux = total_flux;
    DATA['📊'].eds_breakdown = eds_breakdown;
    DATA['📊'].delta_z = delta_z;

    // Stockage compressé : 3 × nL flottants (flux_init, ychange, flux_final) au lieu de 4 × nZ × nL.
    // getSpectralResultFromDATA reconstruit upward_flux à la volée (100 lignes) pour plot.js.
    DATA['📊'].lambda_range = lambda_range;
    DATA['📊'].lambda_weights = lambda_weights;
    DATA['📊'].z_range = z_range;
    DATA['📊'].flux_init = flux_init;                  // 1D nL : intensité surface
    DATA['📊'].flux_final = flux_in.slice();            // 1D nL : intensité sommet (OLR par λ)
    DATA['📊'].ychange = Array.from(ychange);           // 1D nL : altitude coupure (m) par λ
    DATA['📊'].earth_flux = flux_init;                  // alias pour plot.js

    DATA['🧮']['🔬🌈'] = lambda_range.length;
    DATA['🧮']['🔬🫧'] = z_range.length;
    return true;
}

// Reconstruction de upward_flux à la volée depuis le format compressé (flux_init, ychange, flux_final).
// Produit DISPLAY_ROWS lignes pour plot.js sans stocker la matrice pleine en DATA.
// Profil par λ : intensityInit → (transition au Ychange) → intensityFinal (step function lissée linéairement).
// O(DISPLAY_ROWS × nL) = ~100 × 2000 = rapide ; backward-compatible avec plot.js (upward_flux[i][j] toujours valide).
function getSpectralResultFromDATA() {
    const DATA = window.DATA;
    const CONST = window.CONST;
    const total_flux = DATA['📊'].total_flux;
    const effective_temperature = Math.pow(total_flux / CONST.STEFAN_BOLTZMANN, 0.25);
    const { lambda_range, lambda_weights, z_range, flux_init, flux_final, ychange } = DATA['📊'];
    const nL = lambda_range.length;
    const z_max = z_range[z_range.length - 1];

    // Reconstruction : 100 lignes (z=0 → z=z_max), transition linéaire au Ychange par λ
    const DISPLAY_ROWS = 100;
    const upward_flux = new Array(DISPLAY_ROWS);
    const z_range_display = new Array(DISPLAY_ROWS);
    for (let di = 0; di < DISPLAY_ROWS; di++) {
        const z_rev = (di / Math.max(1, DISPLAY_ROWS - 1)) * z_max; // z=0 (surface) … z=z_max (sommet)
        z_range_display[di] = z_rev;
        const row = new Array(nL);
        for (let j = 0; j < nL; j++) {
            if (z_rev <= ychange[j]) {
                row[j] = flux_init[j]; // en dessous de la coupure : transparent, flux surface
            } else {
                const t = (z_rev - ychange[j]) / Math.max(1, z_max - ychange[j]);
                row[j] = flux_init[j] + t * (flux_final[j] - flux_init[j]); // interpolation linéaire vers OLR
            }
        }
        upward_flux[di] = row;
    }

    return {
        total_flux,
        effective_temperature,
        lambda_range,
        lambda_weights,
        z_range: z_range_display,
        upward_flux,          // 100 × nL reconstruit — backward-compatible plot.js
        optical_thickness: null,
        emitted_flux: null,
        absorbed_flux: null,
        earth_flux: flux_init
    };
}

var RADIATIVE = window.RADIATIVE;   // créé plus haut (computePWV / computeMtCkdContinuumTrap)
/**
 * ─── ATTRIBUTION EDS PAR RETRAIT ───────────────────────────────────────────────────────────
 *
 * Combien chaque absorbeur retient-il RÉELLEMENT ? On l'enlève, à température figée, et on
 * regarde de combien l'OLR remonte. C'est la méthode de Schmidt et al. (2010, JGR 115:D20106)
 * et Lacis et al. (2010, Science 330:356) — celle dont sortent les chiffres qu'on lit partout
 * (vapeur ~50 %, nuages ~25 %, CO₂ ~20 %).
 *
 * ─── POURQUOI ELLE REMPLACE L'ANCIENNE ────────────────────────────────────────────────────
 * Jusqu'au 2026-09-22, DATA['📛'] venait de `sum_blocked_X`, accumulé dans le worker :
 *
 *     sum_blocked_X += flux_in[j] × (1 − exp(−τ_X,couche))      sommé sur ~50 couches
 *
 * Cette somme compte, à CHAQUE couche traversée, ce que l'espèce intercepterait seule. Une
 * bande saturée est donc recomptée cinquante fois, une fenêtre transparente une seule. Mesuré
 * sur 📱 : Σblocked = 11 569 W/m² pour un EDS de 147,5 — un facteur 78. Ce n'était pas une
 * attribution d'effet de serre, c'était un comptage de traversées de couches, et il donnait :
 *
 *     nuages 4,6 W/m² (3 %)   quand le retrait en mesure 54,9 (37 %)
 *     CO₂   54,6 W/m² (37 %)  quand le retrait en mesure 21,6 (15 %)
 *     H₂O   88,3 W/m² (60 %)  quand le retrait en mesure 24,5 (17 %)
 *
 * ─── CE QU'ELLE NE DIT PAS ────────────────────────────────────────────────────────────────
 * Les effets de retrait NE SOMMENT PAS à l'EDS : sur 📱, 54,9 + 24,5 + 21,6 + 1,0 = 102 pour un
 * EDS de 147,5. Les 45 W/m² manquants sont le RECOUVREMENT — quand on retire un absorbeur, les
 * autres reprennent une partie de son travail, donc chaque retrait sous-estime. C'est inhérent
 * à la méthode, pas un bug. Schmidt le contourne en moyennant « retirer un seul » et « ne
 * garder qu'un seul » ; on ne fait ici que le premier, et on normalise pour que les parts
 * ferment à 100 %. Les effets bruts restent exposés dans window.EDS_ATTRIBUTION, non normalisés.
 *
 * ─── COÛT ─────────────────────────────────────────────────────────────────────────────────
 * HUIT passes spectrales de plus, UNE FOIS par époque à la convergence — pas à chaque itération
 * du solveur. Sept retraits, plus une passe de remise en état (les retraits laissent DATA['📊']
 * et window.EDS_SPECTRAL dans l'état du dernier absorbeur enlevé). Désactivable par CONFIG_COMPUTE.edsAttributionByRemoval = false.
 *
 * @returns {Promise<object|null>} { pct, effects_Wm2, sum_effects_Wm2, olr_ref_Wm2, T_K }
 */
async function computeEdsRemovalShares() {
    const DATA = window.DATA;
    const T_K = DATA['🧮']['🧮🌡️'];
    const olrRef = DATA['📊'].total_flux;
    const eff = {};
    try {
        // Retrait dans le TRANSFERT seulement (calculateFluxForT0(retrait), RETRAIT_COUCHE) : T, profil, vapeur et nuages
        // restent ceux de l'état convergé, comme chez Schmidt. Poser la vapeur à 0 dans DATA retirerait aussi les nuages
        // (sans eau, pas de condensat) et remplacerait l'adiabatique humide par la sèche ; poser ☁️ à 0 ne retirerait rien
        // (l'IR lit les fractions de nuages par zone, CALIPSO-GOCCP).
        for (const k of ['⛅', '🏭', '💧', '🍳', '🛡', '🧯', '🐄']) {
            await calculateFluxForT0(k);
            eff[k] = DATA['📊'].total_flux - olrRef;
        }
    } finally {
        // ⚠️ Les six passes ont laissé DATA['📊'] (total_flux, upward_flux, lambda_range…) et
        // window.EDS_SPECTRAL dans l'état de la DERNIÈRE, c'est-à-dire « sans CH₄ ». Le spectre
        // affiché et getSpectralResultFromDATA() liraient ça. D'où une cinquième passe, sans
        // retrait, dont le seul rôle est de rendre l'état de référence. C'est le prix de la méthode.
        await calculateFluxForT0();
    }
    const keys = ['🏭', '💧', '🐄', '🍳', '🛡', '🧯', '⛅'];
    let sum = 0;
    for (let i = 0; i < keys.length; i++) {
        // Un effet négatif n'a pas de sens physique ici (retirer un absorbeur ne peut pas faire
        // baisser l'OLR) ; s'il arrive, c'est du bruit numérique, on le met à zéro plutôt que de
        // le laisser fausser la normalisation.
        if (!(eff[keys[i]] > 0)) eff[keys[i]] = 0;
        sum += eff[keys[i]];
    }
    if (!(sum > 0)) return null;
    const pct = {};
    for (let i = 0; i < keys.length; i++) pct[keys[i]] = eff[keys[i]] / sum;
    const out = { pct: pct, effects_Wm2: eff, sum_effects_Wm2: sum, olr_ref_Wm2: olrRef, T_K: T_K,
                  epochId: DATA['📅']['📅'] };
    window.EDS_ATTRIBUTION = out;
    return out;
}
RADIATIVE.computeEdsRemovalShares = computeEdsRemovalShares;

RADIATIVE.getSpectralResultFromDATA = getSpectralResultFromDATA;

// ============================================================================
// FONCTION : CALCULER LES CAPACITÉS RADIATIVE IR (🍰🫧❀🌈)
// ============================================================================
// Calcule les capacités radiative IR normalisées pour H2O, CO2, CH4
// depuis les données spectrales stockées dans DATA['📊']
//
// FORMULE :
// 🍰🫧❀🌈 = ⟨ 1 - e^{-τ_❀(λ)} ⟩_{IR}
//          = ∫_{λ∈IR} ∫_{z=0}^{z_max} (1 - e^{-τ_❀(λ,z)}) · w(λ) dz dλ
//            ─────────────────────────────────────────────────────────────
//            ∫_{λ∈IR} w(λ) dλ
//
// où :
//   τ_❀(λ,z) = ∫_{z'=0}^{z} κ_❀(λ,z') dz' (épaisseur optique intégrée)
//   κ_❀(λ,z) = σ_❀(λ) × n_❀(z) (coefficient d'absorption)
//   w(λ) = poids radiatif (Planck à T_surface)
//
// Résultat normalisé ∈ [0,1], valable à toutes les époques
function calculateRadiativeCapacities() {
    const DATA = window.DATA;
    const CONST = window.CONST;
    const EPOCH = DATA['📅'];
    
    // 🔒 Initialiser toutes les capacités radiatives à 0
    DATA['🫧']['🍰🫧🏭🌈'] = 0;
    DATA['🫧']['🍰🫧💧🌈'] = 0;
    DATA['🫧']['🍰🫧🐄🌈'] = 0;
    DATA['🫧']['🍰🫧📿🌈'] = 0;
    
    // Grille du dernier calculateFluxForT0 (toujours appelé avant).
    const lr = DATA['📊'].lambda_range;
    const zr = DATA['📊'].z_range;
    // 🔒 FILTRER sur l'IR uniquement (λ > 0.7 μm = 0.7e-6 m)
    // L'IR commence à ~0.7-1 μm, on prend 0.7 μm comme limite
    const lambda_IR_min = 0.7e-6; // 0.7 μm en mètres
    const lambda_IR_indices = [];
    for (let j = 0; j < lr.length; j++) {
        if (lr[j] >= lambda_IR_min) {
            lambda_IR_indices.push(j);
        }
    }
    
    // Calculer le poids radiatif (Planck à T_surface) pour chaque longueur d'onde IR
    const lambda_weights_IR = lambda_IR_indices.map(idx => {
        return planckFunction(lr[idx], DATA['🧮']['🧮🌡️']);
    });
    
    // Intégrale du poids radiatif sur IR (pour normalisation)
    const delta_lambda = lr.length > 1 ? (lr[lr.length - 1] - lr[0]) / (lr.length - 1) : 1e-6;
    const weight_integral = lambda_weights_IR.reduce((sum, w) => sum + w, 0) * delta_lambda;
    
    // Précalculer les sections efficaces pour toutes les longueurs d'onde (calcul répétitif → garder const)
    const cross_section_CO2 = lr.map(lambda => crossSectionCO2(lambda));
    const cross_section_H2O = lr.map(lambda => crossSectionH2O(lambda));
    const cross_section_CH4 = lr.map(lambda => crossSectionCH4(lambda));

    // Initialiser les intégrales pondérées
    let integral_H2O = 0;
    let integral_CO2 = 0;
    let integral_CH4 = 0;
    
    let __firstBad = null;
    function __noteBad(label, idx, j, i, values) {
        if (!__firstBad) __firstBad = Object.assign({ label: label, idx: idx, j: j, i: i }, values);
    }
    for (let idx = 0; idx < lambda_IR_indices.length; idx++) {
        const j = lambda_IR_indices[idx];
        const w_lambda = lambda_weights_IR[idx];
        
        let tau_H2O_lambda = 0;
        let tau_CO2_lambda = 0;
        let tau_CH4_lambda = 0;
        
        for (let i = 0; i < zr.length - 1; i++) {
            const z = zr[i];
            const delta_z = zr[i + 1] - zr[i];
            
            const n_air = window.ATM.airNumberDensityAtZ(z);
            const n_CO2 = n_air * DATA['🫧']['🍰🫧🏭'];
            const n_H2O = n_air * waterVaporFractionAtZ(z);
            const n_CH4 = n_air * methaneFractionAtZ(z);
            
            const kappa_CO2 = cross_section_CO2[j] * n_CO2;
            const kappa_H2O = cross_section_H2O[j] * n_H2O;
            const kappa_CH4 = cross_section_CH4[j] * n_CH4;

            const delta_tau_CO2 = kappa_CO2 * delta_z;
            const delta_tau_H2O = kappa_H2O * delta_z;
            const delta_tau_CH4 = kappa_CH4 * delta_z;
            
            if (!isFinite(delta_tau_CO2) || delta_tau_CO2 < 0) {
                __noteBad('CO2', idx, j, i, {
                    lambda: lr[j], z: z, delta_z: delta_z, n_air: n_air, n_CO2: n_CO2,
                    cross_CO2: cross_section_CO2[j], kappa_CO2: kappa_CO2, delta_tau_CO2: delta_tau_CO2
                });
            }
            if (!isFinite(delta_tau_H2O) || delta_tau_H2O < 0) {
                __noteBad('H2O', idx, j, i, {
                    lambda: lr[j], z: z, delta_z: delta_z, n_air: n_air, n_H2O: n_H2O,
                    waterVaporFrac_z: waterVaporFractionAtZ(z),
                    cross_H2O: cross_section_H2O[j],
                    kappa_H2O: kappa_H2O, delta_tau_H2O: delta_tau_H2O
                });
            }
            if (!isFinite(delta_tau_CH4) || delta_tau_CH4 < 0) {
                __noteBad('CH4', idx, j, i, {
                    lambda: lr[j], z: z, delta_z: delta_z, n_air: n_air, n_CH4: n_CH4,
                    methaneFrac_z: methaneFractionAtZ(z),
                    cross_CH4: cross_section_CH4[j], kappa_CH4: kappa_CH4, delta_tau_CH4: delta_tau_CH4
                });
            }
            tau_CO2_lambda += delta_tau_CO2;
            tau_H2O_lambda += delta_tau_H2O;
            tau_CH4_lambda += delta_tau_CH4;
        }
        
        // Calculer (1 - exp(-tau)) pour chaque gaz
        const transmittance_CO2 = 1 - Math.exp(-tau_CO2_lambda);
        const transmittance_H2O = 1 - Math.exp(-tau_H2O_lambda);
        const transmittance_CH4 = 1 - Math.exp(-tau_CH4_lambda);
        
        // Accumuler les intégrales pondérées
        integral_CO2 += transmittance_CO2 * w_lambda * delta_lambda;
        integral_H2O += transmittance_H2O * w_lambda * delta_lambda;
        integral_CH4 += transmittance_CH4 * w_lambda * delta_lambda;
    }
    
    window.__RAD_CAP_LAST_DBG__ = {
        T_surf: DATA['🧮']['🧮🌡️'],
        IR_bins: lambda_IR_indices.length,
        lr_len: lr.length,
        weight_int: weight_integral,
        integral_CO2: integral_CO2,
        integral_H2O: integral_H2O,
        integral_CH4: integral_CH4,
        cross_CO2_sample: cross_section_CO2[Math.floor(cross_section_CO2.length / 2)],
        cross_H2O_sample: cross_section_H2O[Math.floor(cross_section_H2O.length / 2)],
        n_air_surf: window.ATM.airNumberDensityAtZ(0),
        CO2frac: DATA['🫧']['🍰🫧🏭'],
        H2Ofrac: DATA['💧']['🍰🫧💧'],
        firstBad: __firstBad
    };
    // Normaliser par l'intégrale du poids radiatif
    // 🔒 Si weight_integral = 0 (corps noir, pas d'IR), les capacités restent à 0
    if (weight_integral > 0) {
        DATA['🫧']['🍰🫧🏭🌈'] = Math.max(0, Math.min(1, integral_CO2 / weight_integral));
        DATA['🫧']['🍰🫧💧🌈'] = Math.max(0, Math.min(1, integral_H2O / weight_integral));
        DATA['🫧']['🍰🫧🐄🌈'] = Math.max(0, Math.min(1, integral_CH4 / weight_integral));
        DATA['🫧']['🍰🫧📿🌈'] = DATA['🫧']['🍰🫧🏭🌈'] + DATA['🫧']['🍰🫧💧🌈'] + DATA['🫧']['🍰🫧🐄🌈'];
    }
    // Sinon, les valeurs restent à 0 (déjà initialisées)
    
    return true;
}

RADIATIVE.calculateRadiativeCapacities = calculateRadiativeCapacities;

// ============================================================================
// EXPORT POUR UTILISATION
// ============================================================================

RADIATIVE.temperatureAtZ = temperatureAtZ;
