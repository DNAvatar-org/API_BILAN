// File: API_BILAN/demo/js/acp_jauges.js
// Desc: ACP des essais de jauges, sans cible : les entrées sont la matrice des essais d'une date (config/matrice_sensibilite.js :
//       pour chaque jauge, l'effet de 0 % → 100 % sur les 12 grandeurs mesurées — réfléchi et OLR, tous ciels et ciel clair, par
//       zone, 📱 à T mesurée). Chaque grandeur est centrée et réduite (sur les essais), X ; XᵀX/(n − 1) est la matrice des
//       corrélations entre grandeurs, symétrique : ses valeurs propres (Jacobi) donnent l'importance de chaque composante (part de
//       variance), ses vecteurs propres les grandeurs qui bougent ensemble, et X·v la part de chaque jauge sur la composante.
//       Ce n'est pas le calage CERES (calage_ceres.js) : aucune mesure n'y entre, seulement ce que les jauges savent faire bouger.
// Version 1.0.0
// Date: 2026-12-17
// Copyright 2026 DNAvatar.org - Arnaud Maignan

'use strict';

(function () {
    /** Valeurs et vecteurs propres d'une matrice symétrique (Jacobi cyclique), triés par valeur décroissante. */
    function jacobi(A0) {
        const n = A0.length, A = A0.map(function (l) { return l.slice(); });
        const V = A.map(function (l, i) { return l.map(function (x, j) { return i === j ? 1 : 0; }); });
        for (let s = 0; s < 100; s++) {
            let hors = 0;
            for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) hors += A[p][q] * A[p][q];
            if (hors < 1e-20) break;
            for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
                if (A[p][q] === 0) continue;
                const th = (A[q][q] - A[p][p]) / (2 * A[p][q]);
                const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), sn = t * c;
                for (let k = 0; k < n; k++) { const a = A[k][p], b = A[k][q]; A[k][p] = c * a - sn * b; A[k][q] = sn * a + c * b; }
                for (let k = 0; k < n; k++) { const a = A[p][k], b = A[q][k]; A[p][k] = c * a - sn * b; A[q][k] = sn * a + c * b; }
                for (let k = 0; k < n; k++) { const a = V[k][p], b = V[k][q]; V[k][p] = c * a - sn * b; V[k][q] = sn * a + c * b; }
            }
        }
        return A.map(function (l, i) { return { valeur: l[i], vecteur: V.map(function (ligne) { return ligne[i]; }) }; })
            .sort(function (a, b) { return b.valeur - a.valeur; });
    }

    /** L'ACP : composantes { part (de la variance), grandeurs (poids), jauges (scores) }, triées par importance. */
    function analyser() {
        const M = window.MATRICE_SENSIBILITE, cles = window.FINE_TUNING_BOUNDS.targets.map(function (t) { return t.key; });
        const ng = M.grandeurs.length, n = cles.length;
        // Essais : une ligne par jauge, l'effet de sa fourchette entière sur chaque grandeur [W/m²].
        const E = cles.map(function (k) { return M.grandeurs.map(function (g, i) { return M.y100[k][i] - M.y0[k][i]; }); });
        const moy = [], ec = [];
        for (let i = 0; i < ng; i++) {
            let s = 0;
            for (let a = 0; a < n; a++) s += E[a][i];
            moy.push(s / n);
            let v = 0;
            for (let a = 0; a < n; a++) v += (E[a][i] - moy[i]) * (E[a][i] - moy[i]);
            ec.push(Math.sqrt(v / (n - 1)));
            if (!(ec[i] > 0)) throw new Error('[ACP_JAUGES] la grandeur ' + M.grandeurs[i] + ' ne bouge sous aucune jauge : pas de corrélation');
        }
        const X = E.map(function (l) { return l.map(function (x, i) { return (x - moy[i]) / ec[i]; }); });
        const R = [];
        for (let i = 0; i < ng; i++) {
            R.push([]);
            for (let j = 0; j < ng; j++) {
                let s = 0;
                for (let a = 0; a < n; a++) s += X[a][i] * X[a][j];
                R[i].push(s / (n - 1));
            }
        }
        const total = R.reduce(function (s, l, i) { return s + l[i]; }, 0);
        return jacobi(R).map(function (c) {
            const grandeurs = c.vecteur.map(function (w, i) { return { nom: M.grandeurs[i], w: w }; })
                .sort(function (x, y) { return Math.abs(y.w) - Math.abs(x.w); });
            const jauges = X.map(function (l, a) {
                let s = 0;
                for (let i = 0; i < ng; i++) s += l[i] * c.vecteur[i];
                return { cle: cles[a], score: s };
            }).sort(function (x, y) { return Math.abs(y.score) - Math.abs(x.score); });
            return { part: c.valeur / total, valeur: c.valeur, grandeurs: grandeurs, jauges: jauges };
        });
    }

    window.ACP_JAUGES = { analyser: analyser };
})();
