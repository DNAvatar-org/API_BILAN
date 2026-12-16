// File: API_BILAN/doc/js/donnees_solaire.js
// Desc: Figures des cartes du transfert solaire (doc/equation.html), tracées avec les tables et fonctions de radiative/solaire.js
//       (SOLAIRE.CS99, OPTIQUE, OZONE, O2, AEROSOL, SIGMA_RELATIVE, deltaEddington, aOz) : vapeur de Chou & Suarez, ozone de
//       Lacis & Hansen, colonne d'ozone selon l'O₂, Rayleigh contre He et al. 2021, δ-Eddington contre le doublement-addition exact,
//       co-albédo des gouttes et cristaux, aérosol MACv2, absorption de l'O₂.
// Version 1.1.0 — carte de la colonne d'ozone : exposant du moteur (SOLAIRE.OZONE.EXPOSANT) contre la table 1 de Ji et al. 2023.
// Date: [December 15, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.

'use strict';

(function () {
    const T = window.TRACE, fr = T.fr, S = window.SOLAIRE;

    T.carte('eq-vapeur-chou-suarez', () => {
        const C = S.CS99, tr = (h) => (w) => h.reduce((s, hi, i) => s + hi * Math.exp(-C.K[i] * w), 0) / h.reduce((s, v) => s + v, 0);
        const tot = C.K.map((_, i) => C.H_BANDE_9[i] + C.H_BANDE_10[i] + C.H_BANDE_11[i]);
        const ep = window.CONTROLES_MESURES.eauPrecipitable;
        return {
            titre: 'Transmission du proche infrarouge par la vapeur (10 termes k de la table 2)',
            panneaux: [{
                x: { min: 1e-3, max: 100, log: true, titre: 'eau à l’échelle w [g/cm²]' }, y: { min: 0, max: 1, titre: 'transmission' },
                series: [
                    { type: 'bandeX', c: 3, nom: 'colonne d’eau du globe (Trenberth & Smith 2005, ±2 kg/m²)', de: (ep.min - ep.incertitude) / 10, a: (ep.max + ep.incertitude) / 10 },
                    { type: 'ligne', c: 1, nom: 'proche IR entier (Σh = ' + fr(tot.reduce((s, v) => s + v, 0), 5) + ')', pts: T.courbe(tr(tot), 1e-3, 100, 100, true) },
                    { type: 'ligne', c: 2, tirets: true, nom: 'bande 9 (0,70–1,22 µm)', pts: T.courbe(tr(C.H_BANDE_9), 1e-3, 100, 100, true) },
                    { type: 'ligne', c: 7, tirets: true, nom: 'bande 10 (1,22–2,27 µm)', pts: T.courbe(tr(C.H_BANDE_10), 1e-3, 100, 100, true) },
                    { type: 'ligne', c: 4, tirets: true, nom: 'bande 11 (2,27–10 µm)', pts: T.courbe(tr(C.H_BANDE_11), 1e-3, 100, 100, true) }
                ]
            }],
            legende: 'SOLAIRE.CS99 (raie par raie HITRAN 1996, 300 hPa, 240 K) ; validation de l’article : flux à moins de 1 % (table 8). '
                + 'w est l’eau ramenée à 300 hPa et 240 K, plus petite que la colonne brute. 🎯 73 W/m² absorbés en ciel clair '
                + '(Wild et al. 2019) : valeur du modèle à remesurer.'
        };
    });

    T.carte('eq-ozone-chemin-optique', () => {
        const u = S.OZONE.COLONNE_ACTUELLE_CM, M = (m) => 35 / Math.sqrt(1224 * m * m + 1);
        return {
            titre: 'Absorption de l’ozone et chemin optique de Lacis & Hansen 1974',
            panneaux: [{
                titre: 'Part du flux solaire absorbée (SOLAIRE.aOz)',
                x: { min: 1e-4, max: 3, log: true, titre: 'colonne traversée x [cm STP]' }, y: { min: 0, max: 5, titre: '%' }, hauteur: 170,
                series: [
                    { type: 'ligne', c: 1, nom: 'A_oz(x), éq. 8–9', pts: T.courbe((x) => 100 * S.aOz(x), 1e-4, 3, 100, true) },
                    { type: 'vlignes', c: 2, nom: 'colonne actuelle ' + fr(u * 1000) + ' DU', pts: [{ v: u, t: fr(u) + ' cm STP' }] }
                ]
            }, {
                titre: 'Facteur de chemin',
                x: { min: 0.02, max: 1, titre: 'μ₀' }, y: { min: 0, max: 40, titre: 'M' }, hauteur: 160,
                series: [
                    { type: 'ligne', c: 1, nom: 'M = 35/√(1224 μ₀² + 1) (sphéricité, éq. 12)', pts: T.courbe(M, 0.02, 1, 100) },
                    { type: 'ligne', c: 7, tirets: true, nom: '1/μ₀ (atmosphère plane)', pts: T.courbe((m) => 1 / m, 0.025, 1, 100) }
                ]
            }],
            legende: 'Au soleil rasant, la sphéricité borne le chemin à 35 colonnes au lieu de 1/μ₀.'
        };
    });

    T.carte('eq-colonne-ozone-selon-oxygene', () => {
        const O = S.OZONE, PAL = O.P_O2_ACTUELLE_ATM, u = (p) => 1000 * O.COLONNE_ACTUELLE_CM * Math.pow(p / PAL, O.EXPOSANT);
        // Ji et al. 2023, table 1 : colonnes [DU] à 1, 0,1, 0,01 et 0,001 fois l'O₂ actuel.
        const X = [1, 0.1, 0.01, 0.001], pts = (col, nom) => col.map((y, i) => ({ x: X[i] * PAL, y: y, t: nom + ', ' + fr(X[i], 3) + ' PAL : ' + fr(y, 0) + ' DU' }));
        return {
            titre: 'Colonne d’ozone : la loi de puissance du moteur et les modèles photochimiques',
            panneaux: [{
                x: { min: 1e-5, max: 1, log: true, titre: 'p_O₂ [atm]' }, y: { min: 10, max: 1000, log: true, titre: 'colonne [DU]' },
                series: [
                    { type: 'ligne', c: 1, nom: 'moteur : exposant ' + fr(O.EXPOSANT, 2), pts: T.courbe(u, 1e-5, 1, 60, true) },
                    { type: 'points', c: 2, forme: 'carre', nom: 'modèle 1D (Ji et al. 2023)', pts: pts([298, 248, 142, 33], '1D') },
                    { type: 'points', c: 3, forme: 'carre', nom: 'Segura et al. 2003 (1D)', pts: pts([311, 266, 124, 25.3], 'Segura') },
                    { type: 'points', c: 5, forme: 'rond', nom: 'ROCKE-3D (Way et al.)', pts: pts([298, 247, 123, 30], 'ROCKE-3D') },
                    { type: 'points', c: 8, forme: 'losange', nom: 'WACCM6 (Cooke et al. 2022)', pts: pts([279, 169, 66, 18], 'WACCM6') }
                ]
            }],
            legende: 'Colonnes de la table 1 de Ji et al. 2023. De 1 à 0,01 fois l’O₂ actuel la loi reste entre les modèles 1D et WACCM6 ; '
                + '<span class="ecart">ÉCART</span> déclaré : en dessous, tous les modèles tombent plus vite qu’elle (hors domaine, ⚠️).'
        };
    });

    T.carte('eq-diffusion-rayleigh', () => {
        const R = S.SIGMA_RELATIVE, gaz = ['N2', 'O2', 'CO2', 'CH4', 'H2O'], nom = { N2: 'N₂', O2: 'O₂', CO2: 'CO₂', CH4: 'CH₄', H2O: 'H₂O' };
        return {
            titre: 'Sections efficaces de Rayleigh à 532 nm',
            panneaux: [{
                titre: 'Contre la mesure en cavité optique (He et al. 2021, table 2)',
                x: { min: 0, max: 15, titre: 'σ [10⁻²⁷ cm²]' }, y: { cats: ['CO₂', 'O₂', 'CH₄'] },
                series: [
                    { type: 'points', c: 1, nom: 'moteur (indice et dépolarisation mesurés)', decal: -3, pts: [{ y: 0, x: 13.34, t: 'CO₂ 13,34' }, { y: 1, x: 4.64, t: 'O₂ 4,64' }, { y: 2, x: 11.36, t: 'CH₄ 11,36' }] },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 mesuré', decal: 4, pts: [{ y: 0, x: 13.3, t: 'CO₂ 13,3' }, { y: 1, x: 4.55, t: 'O₂ 4,55' }, { y: 2, x: 11.3, t: 'CH₄ 11,3' }] }
                ]
            }, {
                titre: 'Rapports à l’air du moteur (SOLAIRE.SIGMA_RELATIVE)',
                x: { min: 0, max: 3, titre: 'σ_gaz / σ_air' }, y: { cats: gaz.map((g) => nom[g]) },
                series: [{ type: 'barres', c: 1, nom: 'rapport', pts: gaz.map((g, i) => ({ y: i, x: R[g], t: nom[g] + ' ' + fr(R[g], 4) })) }]
            }],
            legende: 'PASSE : à 2 % de la mesure. Une atmosphère de CO₂ diffuse 2,6 fois plus que l’air à colonne de molécules égale.'
        };
    });

    T.carte('eq-delta-eddington', () => {
        const sph = (tau) => { let s = 0; const n = 400; for (let k = 0; k < n; k++) { const mu = (k + 0.5) / n; s += S.deltaEddington(tau, 1, window.EARTH.NUAGES.G_ASYMETRIE, mu)[0] * 2 * mu / n; } return s; };
        const zones = ['tropiques', 'latitudes moyennes', 'pôles'];
        return {
            titre: 'Albédo sphérique d’un nuage conservatif (g = ' + fr(window.EARTH.NUAGES.G_ASYMETRIE) + ')',
            panneaux: [{
                x: { min: 0.3, max: 100, log: true, titre: 'τ' }, y: { min: 0, max: 1, titre: 'albédo sphérique' },
                series: [
                    { type: 'ligne', c: 1, nom: 'SOLAIRE.deltaEddington, ∫ R(μ) 2μ dμ', pts: T.courbe(sph, 0.3, 100, 80, true) },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 doublement-addition exact (HG, 24 angles, δ-M)', pts: [
                        { x: 2, y: 0.219, t: 'τ = 2 : 0,219 (δ-Ed. ' + fr(sph(2), 3) + ')' }, { x: 6, y: 0.427, t: 'τ = 6 : 0,427 (δ-Ed. ' + fr(sph(6), 3) + ')' }, { x: 20, y: 0.699, t: 'τ = 20 : 0,699 (δ-Ed. ' + fr(sph(20), 3) + ')' }] }
                ]
            }, {
                titre: 'Par zone à τ = 6, μ₀ pondéré par l’énergie',
                x: { min: 0.35, max: 0.56, titre: 'albédo' }, y: { cats: zones },
                series: [
                    { type: 'points', c: 1, nom: 'δ-Eddington', decal: -3, pts: [0.383, 0.432, 0.507].map((v, i) => ({ y: i, x: v, t: zones[i] + ' ' + fr(v) })) },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 exact', decal: 4, pts: [0.397, 0.452, 0.539].map((v, i) => ({ y: i, x: v, t: zones[i] + ' ' + fr(v) })) }
                ]
            }],
            legende: '<span class="ecart">ÉCART</span> connu du δ-Eddington (King &amp; Harshvardhan 1986) : −1 à −7 % sur l’albédo sphérique, '
                + 'le plus aux pôles (soleil bas). La courbe est la fonction du moteur, recalculée ici.'
        };
    });

    T.carte('eq-optique-gouttes-cristaux', () => {
        const O = S.OPTIQUE, poly = (a) => (r) => a[0] + a[1] * r + a[2] * r * r;
        const bandes = [[1, 'bande 9 (0,70–1,22 µm)', 1], [2, 'bande 10 (1,22–2,27 µm)', 2], [3, 'bande 11 (2,27–10 µm)', 7]];
        const pan = (B, r0, r1, titre) => ({
            titre: titre, x: { min: r0, max: r1, titre: 'rayon effectif [µm]' }, y: { min: 1e-5, max: 1, log: true, titre: '1 − ω' }, hauteur: 170,
            series: bandes.map(([b, nom, c]) => ({ type: 'ligne', c: c, nom: nom, pts: T.courbe(poly(B[b]), r0, r1, 40).filter((q) => q[1] > 0) }))
        });
        return {
            titre: 'Co-albédo de diffusion simple par bande (Chou & Suarez, table 5)',
            panneaux: [pan(O.EAU.B, 4, 20, 'Gouttes (Mie, Tsay et al. 1989), ajustées de 4 à 20 µm'),
                pan(O.GLACE.B, 20, 130, 'Cristaux (Fu 1996), ajustés de 20 à 130 µm')],
            legende: 'SOLAIRE.OPTIQUE ; nul sous 0,70 µm. Les grosses gouttes et les cristaux absorbent plus. Gouttes de 10 µm : '
                + fr(poly(O.EAU.B[1])(10), 2) + ' (bande 9), ' + fr(poly(O.EAU.B[2])(10), 2) + ' (bande 10), ' + fr(poly(O.EAU.B[3])(10), 2)
                + ' (bande 11), soit ' + fr(poly(O.EAU.B[3])(10) / poly(O.EAU.B[1])(10), 2) + ' fois plus d’absorption par diffusion '
                + 'dans la bande 11 que dans la bande 9.'
        };
    });

    T.carte('eq-aerosol-de-fond', () => {
        const A = S.AEROSOL, B = S.AEROSOL_ANTH;
        return {
            titre: 'Aérosol de fond MACv2 (Kinne 2019, table 1, 550 nm, an 2000)',
            panneaux: [{
                x: { min: 0, max: 1, titre: 'valeur' }, y: { cats: ['épaisseur optique τ', 'albédo de diffusion ω', 'asymétrie g'] },
                series: [
                    { type: 'points', c: 1, nom: 'total (moteur, SOLAIRE.AEROSOL)', decal: -3, pts: [{ y: 0, x: A.TAU, t: 'τ ' + fr(A.TAU) }, { y: 1, x: A.OMEGA, t: 'ω ' + fr(A.OMEGA) }, { y: 2, x: A.G, t: 'g ' + fr(A.G) }] },
                    { type: 'points', c: 2, forme: 'carre', nom: 'part anthropique (mode fin)', decal: 4, pts: [{ y: 0, x: B.TAU, t: 'τ ' + fr(B.TAU) + ' (0,030–0,038 depuis 1850)', ex: [0.030, 0.038] }, { y: 1, x: B.OMEGA, t: 'ω ' + fr(B.OMEGA) }, { y: 2, x: B.G, t: 'g ' + fr(B.G) }] }
                ]
            }],
            legende: 'La part anthropique suit l’excès industriel de sulfate de l’époque ; en 2000 le mélange redonne le total.'
        };
    });

    T.carte('eq-absorption-o2', () => {
        const O = S.O2, d = (x) => O.PART_SPECTRE * (1 - Math.exp(-O.K * Math.sqrt(x)));
        return {
            titre: 'Absorption des bandes de l’O₂ (Chou & Suarez éq. 3.16–3.18)',
            panneaux: [{
                x: { min: 1e4, max: 1e10, log: true, titre: 'w / μ₀ [cm-atm STP]' }, y: { min: 0, max: 0.065, titre: 'ΔF (part du flux solaire)' }, hauteur: 170,
                series: [
                    { type: 'ligne', c: 1, nom: 'ΔF = ' + fr(O.PART_SPECTRE) + ' (1 − e^(−k√(w/μ₀)))', pts: T.courbe(d, 1e4, 1e10, 100, true) },
                    { type: 'hlignes', c: 2, nom: 'part du spectre dans les bandes', pts: [{ v: O.PART_SPECTRE, t: fr(O.PART_SPECTRE * 100) + ' %' }] },
                    { type: 'hlignes', c: 3, nom: 'sonde de 📱 : ΔF ≤ 0,015', pts: [{ v: 0.015, t: 'ΔF ≤ 0,015 à ~1 bar' }] }
                ]
            }],
            legende: 'SOLAIRE.O2, k = ' + fr(O.K) + ' (cm-atm)^−½. ΔF vaut 0,015 à w/μ₀ = '
                + fr(Math.pow(-Math.log(1 - 0.015 / O.PART_SPECTRE) / O.K, 2), 2) + ' cm-atm, la moitié des bandes à '
                + fr(Math.pow(Math.LN2 / O.K, 2), 2) + ' cm-atm.'
        };
    });
})();
