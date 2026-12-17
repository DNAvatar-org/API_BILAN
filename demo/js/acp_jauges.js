// File: API_BILAN/demo/js/acp_jauges.js
// Desc: ACP des essais de jauges, sans cible : les entrées sont la matrice des essais d'une date (config/matrice_sensibilite.js :
//       pour chaque jauge, l'effet de 0 % → 100 % sur les 12 grandeurs mesurées — réfléchi et OLR, tous ciels et ciel clair, par
//       zone, 📱 à T mesurée). Chaque grandeur est centrée et réduite (sur les essais), X ; XᵀX/(n − 1) est la matrice des
//       corrélations entre grandeurs, symétrique : ses valeurs propres (Jacobi) donnent l'importance de chaque composante (part de
//       variance), ses vecteurs propres les grandeurs qui bougent ensemble, et X·v la part de chaque jauge sur la composante.
//       Aucune mesure n'y entre, seulement ce que les jauges savent faire bouger.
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

    /** Flux globaux prévus (modèle linéaire de la matrice) : réfléchi tous ciels / clair, OLR tous ciels / clair, et CERES. */
    function globaux(bg) {
        const M = window.MATRICE_SENSIBILITE, aire = {};
        for (const z of window.EARTH.ZONES) aire[z.cle] = z.f;
        const r = { swTous: 0, swClair: 0, olrTous: 0, olrClair: 0 }, c = { swTous: 0, swClair: 0, olrTous: 0, olrClair: 0 };
        M.grandeurs.forEach(function (g, i) {
            const z = g.split('.')[0], ch = g.split('.')[1];
            let y = M.ref[i];
            for (const k in M.y0) y += (bg[k] - M.jauges[k]) / 100 * (M.y100[k][i] - M.y0[k][i]);
            r[ch] += aire[z] * y; c[ch] += aire[z] * M.ceres[i];
        });
        return { moteur: r, ceres: c, net: -r.swTous - r.olrTous };
    }

    // ⚠️ Choix déclarés. SIGMA = 1 W/m² sur chaque grandeur zonale ; MU = 1000 (W/m²)² par fourchette entière, le rappel de chaque
    // jauge vers la valeur de sa source (0,25 laissait 12 jauges en butée dont 4 à 100 % ; 2 : 6 dont 1 à 100 %, pour 0,1 W/m² de
    // compensation en plus). T_VISEE_C : 📱 en 2000, 14,26 °C (décision de l'utilisateur, 17 décembre).
    // Du bilan à la température : le modèle linéaire de la matrice ne rend pas le moteur réel au dixième de W/m² (interactions
    // entre jauges). On le CALE donc sur un réglage dont le moteur réel est connu, avec son delta : le réglage ajusté à la main
    // par l'utilisateur (17 décembre, soir), qui donne 14,26 °C au clic 📱, a un bilan linéaire de −1,41 W/m² ; celui de 📡 CERES
    // (14,27 °C au calcul réel, _sondes/r206_profil/compensation_convergence.out) en avait −1,68 : 0,27 W/m² d'écart pour 0,01 K,
    // que le modèle linéaire ne voit pas. L'ancre est le réglage de l'utilisateur ; de là δT = δF / 1,33 (METHODE, incertitude).
    const SIGMA = 1, MU = 1000, BALAYAGES = 600, T_VISEE_C = 14.26, T_ANCRE_C = 14.26, DNET_ANCRE = -1.555, LAMBDA = 1.33;
    // Réglage de référence (en % de fourchette) : celui que l'utilisateur a validé à la main le 17 décembre au soir ; chaque jauge y
    // est rappelée (MU) (ancre : bilan linéaire −1,555 W/m² = 14,26 °C).
    const REFERENCE = { F_ADIABATIQUE_CONTINENT: 89.7, CDNC_OCEAN_CM3: 0, LWP_MER: 43.5, R_EFF_PLUIE: 97.3, T_ENCLUME: 7.0, LAT_BAROCLINE_DEG: 10.0,
        R_EFF_GLACE: 97.6, H2O_SURFACE_RH_01: 2.4, MW_P_RESIDU: 5.9, '🪩🍰🌍': 41.2, '🪩🍰🌳': 82.5, '🪩🍰❄️': 60.3, '🪩🍰🌳❄️': 0,
        LAMBDA_HUMIDE: 1.8, SIGMA_INTERFACE: 1.6, F_POLAIRE_MER: 59.7, H_CATABATIQUE_M: 50.6, VENT_FOND_N_M_S: 50.6,
        SULFATE_CCN_EXPONENT: 61.7, K_MER: 56.9 };
    // Positions des 6 composantes de ce réglage (⚖️ 90 %…) : la décomposition en cp n'est pas unique (le reste r absorbe l'écart) ;
    // la projection donnerait 100 % pour ⚖️, qui est en butée.
    const REFERENCE_CP = [90, 54, 37, 36, 52, 58];

    /** 🧮 compenser : les 20 jauges les plus près de CERES (réfléchi et OLR, tous ciels et ciel clair, par zone) dont le bilan au
     *  globe est celui de T_VISEE_C, chacune rappelée vers le réglage de référence (MU) : moins de jauges en butée. Modèle linéaire
     *  de la matrice (instantané, sans calcul du moteur) :
     *    min Σ_i w_i (y_i(u) − CERES_i)² + MU Σ_k ((p_k − m_k)/100)²   sous 0 ≤ p ≤ 100 et dnet(u) = dnet_visé,
     *  u_k = (p_k − r_k)/100, w_i = part d'aire de la zone / σ², m_k = % du réglage de référence. Le bilan est imposé par un
     *  multiplicateur de Lagrange ν (dichotomie). Rend l'état en composantes (cp, r) du réglage trouvé. */
    function compenser(comp, etat) {
        const M = window.MATRICE_SENSIBILITE, F = window.FINE_TUNING_BOUNDS, aire = {};
        for (const z of window.EARTH.ZONES) aire[z.cle] = z.f;
        const cles = F.targets.map(function (t) { return t.key; }), n = cles.length, ng = M.grandeurs.length;
        const D = M.grandeurs.map(function (g, i) { return cles.map(function (k) { return M.y100[k][i] - M.y0[k][i]; }); });
        const w = M.grandeurs.map(function (g) { return aire[g.split('.')[0]] / (SIGMA * SIGMA); });
        const e = M.grandeurs.map(function (g, i) { return M.ceres[i] - M.ref[i]; });
        const r0 = cles.map(function (k) { return M.jauges[k]; });
        const m = cles.map(function (k) { return REFERENCE[k]; });
        // Bilan au globe moteur − CERES (tous ciels) : dnet(u) = dnet0 + Σ_k a_k u_k.
        const tous = M.grandeurs.map(function (g) { const ch = g.split('.')[1]; return ch === 'swTous' || ch === 'olrTous' ? aire[g.split('.')[0]] : 0; });
        let dnet0 = 0;
        tous.forEach(function (f, i) { dnet0 -= f * (M.ref[i] - M.ceres[i]); });
        const a = cles.map(function (k, j) { let x = 0; tous.forEach(function (f, i) { x -= f * D[i][j]; }); return x; });
        const H = [], g0 = [];
        for (let p = 0; p < n; p++) {
            H.push([]);
            let s = 0;
            for (let i = 0; i < ng; i++) s += D[i][p] * w[i] * e[i];
            g0.push(s + MU * (m[p] - r0[p]) / 100);
            for (let q = 0; q < n; q++) {
                let h = 0;
                for (let i = 0; i < ng; i++) h += D[i][p] * w[i] * D[i][q];
                H[p].push(h + (p === q ? MU : 0));
            }
        }
        const lo = r0.map(function (x) { return -x / 100; }), hi = r0.map(function (x) { return (100 - x) / 100; });
        const resoudre = function (nu) {
            const u = r0.map(function () { return 0; });
            for (let s = 0; s < BALAYAGES; s++) {
                for (let p = 0; p < n; p++) {
                    let reste = g0[p] - nu * a[p];
                    for (let q = 0; q < n; q++) if (q !== p) reste -= H[p][q] * u[q];
                    u[p] = Math.min(hi[p], Math.max(lo[p], reste / H[p][p]));
                }
            }
            return { u: u, dnet: u.reduce(function (s, x, p) { return s + a[p] * x; }, dnet0) };
        };
        const dnetVise = DNET_ANCRE + LAMBDA * (T_VISEE_C - T_ANCRE_C);
        let bas = -1, haut = 1;
        for (let d = 0; resoudre(bas).dnet < dnetVise; d++) { bas *= 2; if (d > 20) throw new Error('[ACP_JAUGES] compenser : le bilan ' + dnetVise.toFixed(2) + ' W/m² est hors de portée des jauges'); }
        for (let d = 0; resoudre(haut).dnet > dnetVise; d++) { haut *= 2; if (d > 20) throw new Error('[ACP_JAUGES] compenser : le bilan ' + dnetVise.toFixed(2) + ' W/m² est hors de portée des jauges'); }
        for (let i = 0; i < 40; i++) {
            const nu = (bas + haut) / 2;
            if (resoudre(nu).dnet > dnetVise) bas = nu; else haut = nu;
        }
        const R = resoudre((bas + haut) / 2), pct = {}, avant = jaugesDe(comp, etat, true);
        cles.forEach(function (k, p) { pct[k] = r0[p] + 100 * R.u[p]; });
        const sans = jaugesDe(comp, { cp: REFERENCE_CP, r: {} }, false), nouveau = { cp: REFERENCE_CP.slice(), r: {} };
        cles.forEach(function (k) { nouveau.r[k] = pct[k] - sans[k]; });
        const butees = function (j) { return Object.keys(j).filter(function (k) { return j[k] < 0.5 || j[k] > 99.5; }).length; };
        return { cp: nouveau.cp, r: nouveau.r, pct: pct, avant: globaux(avant), apres: globaux(pct), T: T_VISEE_C, dnet: R.dnet,
            ancre: { dnet: DNET_ANCRE, T: T_ANCRE_C },
            butees: { avant: butees(avant), apres: butees(pct) } };
    }

    window.ACP_JAUGES = { analyser: analyser, principales: principales, positions: positions, etatDe: etatDe, jaugesDe: jaugesDe, ecart: ecart,
        compenser: compenser, nom: nom };
})();
