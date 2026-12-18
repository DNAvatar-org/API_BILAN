// File: API_BILAN/demo/js/acp_jauges.js
// Desc: ACP des essais de jauges, sans cible : les entrées sont la matrice des essais d'une date (config/matrice_sensibilite.js :
//       pour chaque jauge, l'effet de 0 % → 100 % sur les 12 grandeurs mesurées — réfléchi et OLR, tous ciels et ciel clair, par
//       zone, 📱 à T mesurée). Chaque grandeur est centrée et réduite (sur les essais), X ; XᵀX/(n − 1) est la matrice des
//       corrélations entre grandeurs, symétrique : ses valeurs propres (Jacobi) donnent l'importance de chaque composante (part de
//       variance), ses vecteurs propres les grandeurs qui bougent ensemble, et X·v la part de chaque jauge sur la composante.
//       Aucune mesure n'y entre, seulement ce que les jauges savent faire bouger.
// Version 1.8.0 — REPERES / reperes() : positions des composantes de 📡 calage CERES et de 🧮 compensation.
// Version 1.7.0 — compenser retiré ; CP_DEFAUT / etatDefaut : positions des composantes du réglage par défaut (⚖️ 90 %).
// Version 1.6.0 — compenser : bilan → température calé sur le réglage validé à la main (14,26 °C), delta de 0,27 W/m² face à 📡.
// Version 1.5.0 — compenser : bilan imposé (📱 à 14,2 °C), jauges rappelées vers leur source (moins de butées), instantané.
// Version 1.4.0 — NOMS : chaque composante a son logo, son nom et son sens (lus sur la matrice du 2026-12-17), à la place de CPn.
// Version 1.3.0 — état en composantes (cp, r) : les composantes imposent les jauges, une jauge seule ne bouge que son reste.
// Version 1.2.0 — positions absolues (50 % = valeurs des sources), compenser() (bilan net libre, Δnet rendu).
// Version 1.1.0 — direction de chaque composante dans l'espace des jauges (orientée chaude), principales() : une jauge chacune.
// Date: 2026-12-17
// Copyright 2026 DNAvatar.org - Arnaud Maignan

'use strict';

(function () {
    /** Nom de chaque composante, par rang de part de variance, lu sur les directions et les effets par zone de la matrice du
     *  2026-12-17 (W/m² de 0 % à 100 %, sens chaud). Le rang dépend de la matrice : à sa régénération, relire les directions
     *  (fenêtre Calculs, 🧮 ACP) puis refaire ce tableau et NOMS_MATRICE. */
    const NOMS_MATRICE = '2026-12-17';
    const NOMS = [
        { logo: '⚖️', court: 'soleil/IR', nom: 'Bascule soleil ↔ infrarouge',
            sens: 'réfléchi −7 W/m² dans les trois zones et OLR +2,5 à +5,8 : l\'axe de la compensation elle-même. Latitude barocline, T des enclumes et résidu de Manabe vers le bas, nuages bas et neige vers le sombre.' },
        { logo: '🧊', court: 'pôle/trop.', nom: 'Pôle contre tropiques',
            sens: 'réfléchi −5 / −4 aux tropiques et à 30–60° mais +4 aux pôles (ciel clair polaire +10 W/m²). Neige propre contre nuages bas.' },
        { logo: '🌍', court: 'sol/nuage', nom: 'Sol contre nuages',
            sens: 'réfléchi de ciel clair +3,6 / +2,6 (tropiques, 30–60°) pour un réfléchi total plus bas. Albédos de la forêt et du sol contre nuages bas.' },
        { logo: '💧', court: 'vapeur', nom: 'Vapeur',
            sens: 'tout baisse ensemble : réfléchi −3 à −4,5 W/m², OLR clair −1,8 à −2,1 dans les trois zones. Humidité de surface.' },
        { logo: '🌩', court: 'enclume', nom: 'Enclumes contre vapeur',
            sens: 'l\'OLR total baisse de 1,7 à 2,4 W/m² pendant que l\'OLR clair monte aux tropiques (+1,5). T des enclumes contre humidité.' },
        { logo: '🌀', court: 'émission', nom: 'Où la Terre émet',
            sens: 'OLR −2,2 W/m² aux tropiques, +0,5 et +1,5 ailleurs : le transport vers les pôles. Latitude barocline contre résidu de Manabe et enclumes.' },
        { logo: '❄️', court: 'cristaux', nom: 'Cristaux de glace',
            sens: 'taille des cristaux de glace seule, ±0,8 W/m² d\'OLR : négligeable.' }
    ];
    /** Le nom de la composante de rang n (0 = la plus importante). */
    function nom(n) {
        if (window.MATRICE_SENSIBILITE.date !== NOMS_MATRICE) throw new Error('[ACP_JAUGES] les noms des composantes datent de la matrice du ' + NOMS_MATRICE + ', pas de celle du ' + window.MATRICE_SENSIBILITE.date + ' : relire les directions et refaire NOMS');
        return NOMS[n];
    }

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
        // Bilan net de chaque jauge sur sa fourchette [W/m²] (réchauffe > 0) : −Σ_zone f (Δ réfléchi + Δ OLR), tous ciels.
        const aire = {};
        for (const z of window.EARTH.ZONES) aire[z.cle] = z.f;
        const effet = function (champ) {
            return E.map(function (l) { return M.grandeurs.reduce(function (s, g, i) { return g.split('.')[1] === champ ? s + aire[g.split('.')[0]] * l[i] : s; }, 0); });
        };
        const sw = effet('swTous'), olr = effet('olrTous'), swC = effet('swClair'), olrC = effet('olrClair');
        return jacobi(R).map(function (c) {
            const grandeurs = c.vecteur.map(function (w, i) { return { nom: M.grandeurs[i], w: w }; })
                .sort(function (x, y) { return Math.abs(y.w) - Math.abs(x.w); });
            const jauges = X.map(function (l, a) {
                let s = 0;
                for (let i = 0; i < ng; i++) s += l[i] * c.vecteur[i];
                return { cle: cles[a], score: s };
            }).sort(function (x, y) { return Math.abs(y.score) - Math.abs(x.score); });
            // Direction dans l'espace des jauges : les scores X·v (= s·u de la décomposition de X), ramenés à max |d| = 1, orientés
            // pour que la monter RÉCHAUFFE (comme les autres jauges, 100 % = côté chaud).
            const sc = X.map(function (l) { let s = 0; for (let i = 0; i < ng; i++) s += l[i] * c.vecteur[i]; return s; });
            const amax = Math.max.apply(null, sc.map(Math.abs));
            let d = sc.map(function (x) { return x / amax; });
            const net = function (dd) { return dd.reduce(function (s, x, a) { return s - x * (sw[a] + olr[a]); }, 0); };
            if (net(d) < 0) d = d.map(function (x) { return -x; });
            const somme = function (v) { return d.reduce(function (s, x, a) { return s + x * v[a]; }, 0); };
            const direction = {};
            cles.forEach(function (k, a) { direction[k] = d[a]; });
            return { part: c.valeur / total, valeur: c.valeur, grandeurs: grandeurs, jauges: jauges, direction: direction,
                // effet de sa jauge de 0 % à 100 % (chaque jauge k parcourt d_k fourchettes entières) [W/m²], sans les butées
                compensation: { '🪩': somme(sw), '🌑': somme(olr), '🪩🔆': somme(swC), '🌑🔆': somme(olrC) } };
        });
    }

    /** Les composantes qui portent ensemble PART_PRINCIPALE de la variance : une jauge chacune (fenêtre Tuning). */
    const PART_PRINCIPALE = 0.99;
    function principales() {
        const A = analyser(), r = [];
        let cumul = 0;
        for (const c of A) { if (cumul >= PART_PRINCIPALE) break; r.push(c); cumul += c.part; }
        return r;
    }

    /** Position ABSOLUE de chaque composante pour un réglage bg : 50 % = les jauges à la valeur de leur source (t.default) le long
     *  de cette direction ; cp_n = 50 + (bg − m)·d_n / |d_n|². Les directions d_n = X·v_n sont orthogonales dans l'espace des jauges
     *  (d_iᵀd_j = v_iᵀXᵀXv_j = 0) : bouger une composante ne change pas la lecture des autres (aux butées près). */
    function centre() {
        const r = {};
        for (const t of window.FINE_TUNING_BOUNDS.targets) r[t.key] = (t.default - t.min) / (t.max - t.min) * 100;
        return r;
    }
    function positions(comp, bg) {
        const m = centre();
        return comp.map(function (c) {
            let num = 0, den = 0;
            for (const k in c.direction) { num += (bg[k] - m[k]) * c.direction[k]; den += c.direction[k] * c.direction[k]; }
            return 50 + num / den;
        });
    }
    /** L'état des jauges en composantes : cp (0–100 %, ce que l'on règle) et r, le reste de chaque jauge hors des composantes
     *  (jauge = m + Σ_n (cp_n − 50)·d_n + r, puis ses butées 0–100 %). Les composantes IMPOSENT les jauges : bouger cp_n ne touche
     *  ni les autres cp ni r ; bouger une jauge seule ne change que son r, jamais les cp. etatDe lit un réglage venu d'ailleurs
     *  (calage, rappel, Science) : cp = sa projection, bornée à 0–100 %, et r ce qui reste. */
    function etatDe(comp, bg) {
        const cp = positions(comp, bg).map(function (x) { return Math.max(0, Math.min(100, x)); });
        const e = { cp: cp, r: {} }, sans = jaugesDe(comp, { cp: cp, r: {} }, false);
        for (const k in bg) e.r[k] = bg[k] - sans[k];
        return e;
    }
    /** Les jauges d'un état ; borner = false : avant les butées (pour poser une jauge seule à la valeur voulue). */
    function jaugesDe(comp, e, borner) {
        const m = centre(), j = {};
        for (const k in m) {
            let p = m[k] + (k in e.r ? e.r[k] : 0);
            comp.forEach(function (c, n) { p += (e.cp[n] - 50) * c.direction[k]; });
            j[k] = borner ? Math.max(0, Math.min(100, p)) : p;
        }
        return j;
    }
    /** Écart du réglage aux composantes seules [points de jauge, RMS de r] : 0 = les composantes disent tout. */
    function ecart(e) {
        const v = Object.keys(e.r).map(function (k) { return e.r[k] * e.r[k]; });
        return Math.sqrt(v.reduce(function (a, b) { return a + b; }, 0) / v.length);
    }

    /** Positions des composantes du réglage par défaut (📡 CERES : ⚖️ 90 %…). La décomposition en composantes n'est pas unique (le
     *  reste r absorbe l'écart) : la projection du réglage par défaut donnerait ⚖️ en butée, d'où ces positions posées. */
    const CP_DEFAUT = [90, 52, 37, 36, 50, 55];
    /** L'état du réglage par défaut bg : les positions CP_DEFAUT, et r ce qu'elles ne disent pas. */
    function etatDefaut(comp, bg) {
        const sans = jaugesDe(comp, { cp: CP_DEFAUT, r: {} }, false), e = { cp: CP_DEFAUT.slice(), r: {} };
        for (const k in bg) e.r[k] = bg[k] - sans[k];
        return e;
    }

    /** Deux réglages de repère, montrés à droite de chaque composante (jauges_vue.js) : leurs jauges projetées (positions, sans
     *  butée : au-delà de 100 %, la composante ne suffit pas à les rendre). 📡 calage CERES : les jauges les plus près du réfléchi et
     *  de l'OLR mesurés par zone, à 14,27 °C au calcul réel de 📱 (API_BILAN fdd61be). 🧮 compensation : les jauges les plus près de
     *  CERES dont le bilan linéaire donne 14,26 °C en 2000, rappelées vers le réglage validé à la main (c3a115b, prévision seule). */
    const REPERES = [
        { logo: '📡', nom: 'calage CERES', jauges: { CDNC_OCEAN_CM3: 0, R_EFF_PLUIE: 100, LWP_MER: 27.166601705591972, H_CATABATIQUE_M: 50,
            VENT_FOND_N_M_S: 50, H2O_SURFACE_RH_01: 0, SULFATE_CCN_EXPONENT: 61.111111111111114, F_ADIABATIQUE_CONTINENT: 100,
            R_EFF_GLACE: 100, T_ENCLUME: 0, F_POLAIRE_MER: 83.31141399161403, K_MER: 74.81083684641655, '🪩🍰🌳': 100,
            '🪩🍰🌍': 24.89539566150522, '🪩🍰❄️': 65.96229122053028, '🪩🍰🌳❄️': 0, LAMBDA_HUMIDE: 0, SIGMA_INTERFACE: 0,
            LAT_BAROCLINE_DEG: 0, MW_P_RESIDU: 0 } },
        { logo: '🧮', nom: 'compensation', jauges: { F_ADIABATIQUE_CONTINENT: 89.7, CDNC_OCEAN_CM3: 0, LWP_MER: 43.5, R_EFF_PLUIE: 97.3,
            T_ENCLUME: 7.0, LAT_BAROCLINE_DEG: 10.0, R_EFF_GLACE: 97.6, H2O_SURFACE_RH_01: 2.4, MW_P_RESIDU: 5.9, '🪩🍰🌍': 41.2,
            '🪩🍰🌳': 82.5, '🪩🍰❄️': 60.3, '🪩🍰🌳❄️': 0, LAMBDA_HUMIDE: 1.8, SIGMA_INTERFACE: 1.6, F_POLAIRE_MER: 59.7,
            H_CATABATIQUE_M: 50.6, VENT_FOND_N_M_S: 50.6, SULFATE_CCN_EXPONENT: 61.7, K_MER: 56.9 } }
    ];
    /** Les repères et leurs positions sur les composantes comp [%]. */
    function reperes(comp) {
        return REPERES.map(function (R) { return { logo: R.logo, nom: R.nom, cp: positions(comp, R.jauges) }; });
    }

    window.ACP_JAUGES = { analyser: analyser, principales: principales, positions: positions, etatDe: etatDe, etatDefaut: etatDefaut,
        jaugesDe: jaugesDe, ecart: ecart, nom: nom, reperes: reperes };
})();
