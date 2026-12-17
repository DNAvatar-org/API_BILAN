// File: API_BILAN/demo/js/calage_ceres.js
// Desc: Calage 📡 des jauges sur CERES (METHODE § 2, matrice de sensibilité) : depuis la matrice stockée
//       (config/matrice_sensibilite.js), modèle linéaire y(p) = y_ref + Σ_k (p_k − r_k)/100 · (y100_k − y0_k) sur les 12 grandeurs
//       (réfléchi et OLR, tous ciels et ciel clair, par zone, 📱 à T mesurée). Ajustement borné (0–100 %) qui minimise
//         Σ_i w_i (y_i(p) − CERES_i)² + μ Σ_k ((p_k − m_k)/100)²,
//       w_i = part d'aire de la zone / σ², m_k = % des valeurs mesurées (t.default) : là où CERES ne dit rien, la jauge reste à la
//       valeur de sa source. Jamais une température. Une jauge qui finit collée à sa borne, ou un résidu de zone, dit une pièce de
//       physique manquante, pas un réglage à forcer.
// Version 1.1.0 — calerANet : le calage le plus près de CERES à bilan net imposé (pour 🎯 convergence).
// Version 1.0.0
// Date: 2026-12-17
// Copyright 2026 DNAvatar.org - Arnaud Maignan

'use strict';

(function () {
    // ⚠️ Choix déclarés, sans source : σ = 1 W/m² sur chaque grandeur zonale (l'incertitude absolue d'EBAF, ≈ 2–3 W/m², est
    // commune aux grandeurs et ne départage rien) ; μ = 0,25 (W/m²)² par fourchette entière : une jauge ne quitte sa valeur mesurée
    // que si CERES y gagne plus d'environ 0,5 W/m² par demi-fourchette.
    const SIGMA = 1;      // [W/m²]
    const MU = 0.25;      // [(W/m²)²]
    const BALAYAGES = 600;

    /** Matrice D (grandeurs × jauges, W/m² par fourchette entière), écart e = CERES − ref, poids w, référence r, cible m. */
    function systeme() {
        const M = window.MATRICE_SENSIBILITE, F = window.FINE_TUNING_BOUNDS;
        const aire = {};
        for (const z of window.EARTH.ZONES) aire[z.cle] = z.f;
        const cles = F.targets.map(function (t) { return t.key; });
        const D = M.grandeurs.map(function (g, i) { return cles.map(function (k) { return M.y100[k][i] - M.y0[k][i]; }); });
        const w = M.grandeurs.map(function (g) { return aire[g.split('.')[0]] / (SIGMA * SIGMA); });
        const e = M.grandeurs.map(function (g, i) { return M.ceres[i] - M.ref[i]; });
        const r = cles.map(function (k) { return M.jauges[k]; });
        const m = F.targets.map(function (t) { return (t.default - t.min) / (t.max - t.min) * 100; });
        return { M: M, cles: cles, D: D, w: w, e: e, r: r, m: m };
    }

    /** Écart de bilan au globe, moteur − CERES (W/m², > 0 = le moteur garde plus d'énergie que CERES à T mesurée, il se
     *  réchauffera) : −(réfléchi + OLR) du moteur + (réfléchi + OLR) de CERES ; δ = δ_ref + Σ_k a_k u_k. */
    function bilan(S) {
        const aire = {};
        for (const z of window.EARTH.ZONES) aire[z.cle] = z.f;
        const tous = S.M.grandeurs.map(function (g) { const ch = g.split('.')[1]; return ch === 'swTous' || ch === 'olrTous' ? aire[g.split('.')[0]] : 0; });
        let ref = 0, ceres = 0;
        tous.forEach(function (f, i) { ref -= f * S.M.ref[i]; ceres -= f * S.M.ceres[i]; });
        const a = S.cles.map(function (k, j) { let x = 0; tous.forEach(function (f, i) { x -= f * S.D[i][j]; }); return x; });
        return { ref: ref - ceres, a: a };
    }

    /** Le calage : % de chaque jauge, résidus avant / après par grandeur, jauges en borne. */
    function caler() { return resoudre(0); }
    /** Le calage sous contrainte de bilan : le plus près de CERES avec un écart de bilan au globe imposé (W/m² à T mesurée).
     *  C'est cet écart qui fixe la température où le moteur s'équilibre : 🎯 convergence le cherche par des calculs réels. */
    // Multiplicateur de Lagrange ν cherché par dichotomie : le bilan du calage à ν donné décroît avec ν (monotone).
    function calerANet(netCible) {
        let bas = -1, haut = 1;
        while (resoudre(bas).dnet < netCible) bas *= 2;
        while (resoudre(haut).dnet > netCible) haut *= 2;
        for (let i = 0; i < 40; i++) {
            const nu = (bas + haut) / 2;
            if (resoudre(nu).dnet > netCible) bas = nu; else haut = nu;
        }
        return resoudre((bas + haut) / 2);
    }

    /** min ½uᵀHu − (g − ν a)ᵀu sur la boîte : le calage, tiré par ν le long de la direction du bilan. */
    function resoudre(nu) {
        const S = systeme(), n = S.cles.length, ng = S.D.length, B = bilan(S);
        // u_k = (p_k − r_k)/100 ; H = DᵀWD + μI, g = DᵀWe + μ(m − r)/100 ; min ½uᵀHu − gᵀu sur la boîte.
        const H = [], g = [];
        for (let a = 0; a < n; a++) {
            H.push([]);
            let ga = 0;
            for (let i = 0; i < ng; i++) ga += S.D[i][a] * S.w[i] * S.e[i];
            g.push(ga + MU * (S.m[a] - S.r[a]) / 100 - nu * B.a[a]);
            for (let b = 0; b < n; b++) {
                let s = 0;
                for (let i = 0; i < ng; i++) s += S.D[i][a] * S.w[i] * S.D[i][b];
                H[a].push(s + (a === b ? MU : 0));
            }
        }
        const lo = S.r.map(function (x) { return -x / 100; }), hi = S.r.map(function (x) { return (100 - x) / 100; });
        const u = S.r.map(function () { return 0; });
        for (let s = 0; s < BALAYAGES; s++) {
            for (let k = 0; k < n; k++) {
                let reste = g[k];
                for (let j = 0; j < n; j++) if (j !== k) reste -= H[k][j] * u[j];
                u[k] = Math.min(hi[k], Math.max(lo[k], reste / H[k][k]));
            }
        }
        const pct = {};
        S.cles.forEach(function (k, a) { pct[k] = S.r[a] + 100 * u[a]; });
        const residus = S.M.grandeurs.map(function (gr, i) {
            let y = S.M.ref[i];
            for (let a = 0; a < n; a++) y += S.D[i][a] * u[a];
            return { grandeur: gr, ceres: S.M.ceres[i], avant: S.M.ref[i] - S.M.ceres[i], apres: y - S.M.ceres[i] };
        });
        const bornes = S.cles.filter(function (k) { return pct[k] < 0.5 || pct[k] > 99.5; });
        let net = B.ref;
        B.a.forEach(function (x, a) { net += x * u[a]; });
        return { pct: pct, residus: residus, bornes: bornes, matrice: S.M, dnet: net };
    }

    window.CALAGE_CERES = { caler: caler, calerANet: calerANet, SIGMA: SIGMA, MU: MU };
})();
