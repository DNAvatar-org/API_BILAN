// File: API_BILAN/demo/js/calculs_vue.js
// Desc: Vue des calculs des jauges (fenêtre Calculs de l'index) : la compensation face à CERES prévue pour le réglage courant
//       (matrice de sensibilité, 📱 à T mesurée, par zone et globe), les positions des composantes, les réglages gardés (📌, avec
//       la température notée), et les derniers résultats de 🧮 compenser, 📡 calage CERES et 🧮 ACP (boutons de la fenêtre Tuning).
// Version 1.1.0 — résultat 🎯 convergence (calculs réels, un par ligne).
// Version 1.0.0
// Date: 2026-12-17
// Copyright 2026 DNAvatar.org - Arnaud Maignan

'use strict';

(function () {
    const f = function (x) { return (x > 0 ? '+' : '') + x.toFixed(2); };
    const CLE_GARDES = 'tuning_reglages_gardes';   // localStorage : [{ quand, note, bg }]
    const resultats = { convergence: null, compenser: null, calage: null, acp: null };

    /** Prévision de la matrice pour un réglage : moteur − CERES par grandeur (zone.champ) et au globe, Δnet face aux jauges de la
     *  matrice (W/m² à T mesurée ; > 0 : le moteur libre sera plus chaud). */
    function prevoir(bg) {
        const M = window.MATRICE_SENSIBILITE, aire = {};
        for (const z of window.EARTH.ZONES) aire[z.cle] = z.f;
        const ecart = {}, globe = { swTous: 0, swClair: 0, olrTous: 0, olrClair: 0 };
        let dnet = 0;
        M.grandeurs.forEach(function (g, i) {
            let dy = 0;
            for (const k in M.y0) dy += (bg[k] - M.jauges[k]) / 100 * (M.y100[k][i] - M.y0[k][i]);
            ecart[g] = M.ref[i] + dy - M.ceres[i];
            const z = g.split('.')[0], ch = g.split('.')[1];
            globe[ch] += aire[z] * ecart[g];
            if (ch === 'swTous' || ch === 'olrTous') dnet -= aire[z] * dy;
        });
        return { ecart: ecart, globe: globe, dnet: dnet };
    }

    const CHAMPS = [['swTous', '🪩 réfléchi'], ['olrTous', '🌑 OLR'], ['swClair', '🪩🔆 réfléchi clair'], ['olrClair', '🌑🔆 OLR clair']];
    function tableReglage(P) {
        const ZONES = [['trop', 'tropiques'], ['mid', '30–60°'], ['pol', 'pôles']];
        return '<table class="jv-table"><thead><tr><th>moteur − CERES [W/m²]</th>' + CHAMPS.map(function (c) { return '<th>' + c[1] + '</th>'; }).join('')
            + '</tr></thead><tbody>'
            + ZONES.map(function (z) {
                return '<tr><td>' + z[1] + '</td>' + CHAMPS.map(function (c) { return '<td class="jv-num">' + f(P.ecart[z[0] + '.' + c[0]]) + '</td>'; }).join('') + '</tr>';
            }).join('')
            + '<tr><td><b>globe</b></td>' + CHAMPS.map(function (c) { return '<td class="jv-num"><b>' + f(P.globe[c[0]]) + '</b></td>'; }).join('') + '</tr>'
            + '</tbody></table>';
    }

    function compenserHtml(R) {
        const e = function (G, k) { return G.moteur[k] - G.ceres[k]; };
        const dnet = R.apres.net - R.avant.net;
        return '<h3>🧮 Compenser (' + R.cp.map(function (x, n) { return 'CP' + (n + 1) + ' ' + x + ' %'; }).join(', ') + ')</h3>'
            + '<table class="jv-table"><thead><tr><th>Globe, moteur − CERES [W/m²]</th><th>avant</th><th>après (prévu)</th></tr></thead><tbody>'
            + CHAMPS.map(function (c) { return '<tr><td>' + c[1] + '</td><td class="jv-num">' + f(e(R.avant, c[0])) + '</td><td class="jv-num">' + f(e(R.apres, c[0])) + '</td></tr>'; }).join('')
            + '</tbody></table>'
            + '<p class="jv-note">Δnet ' + f(dnet) + ' W/m² à T mesurée, soit ≈ ' + f(dnet / 1.33) + ' K une fois le moteur libre '
            + '(δT = δF / 1,33). À 📱 toute jauge qui change la température change le réfléchi ou l\'OLR, donc CERES : rien ne la reprend '
            + 'sans rendre la compensation. Cet écart est la pièce froide manquante (METHODE § 4 : 1,3 à 3,0 W/m²), pas un réglage.</p>';
    }
    function convergenceHtml(R) {
        return '<h3>🎯 Convergence sur ' + R.cible.toFixed(2) + ' °C (' + R.epoque + ')' + (R.fini ? '' : ' — en cours…') + '</h3>'
            + '<table class="jv-table"><thead><tr><th>Calcul</th><th>Bilan moteur − CERES à T mesurée [W/m²]</th><th>T calculée</th>'
            + '<th>Jauges en borne</th></tr></thead><tbody>'
            + R.pas.map(function (p, n) {
                return '<tr' + (R.fini && p === R.meilleur ? ' style="color:#9fdf9f"' : '') + '><td class="jv-num">' + (n + 1) + '</td><td class="jv-num">'
                    + f(p.dnet) + '</td><td class="jv-num">' + (p.T === null ? '…' : p.T.toFixed(2) + ' °C') + '</td><td class="jv-num">' + p.bornes + '</td></tr>';
            }).join('') + '</tbody></table>'
            + '<p class="jv-note">Chaque calcul pose le calage 📡 le plus près de CERES à bilan imposé, puis calcule l\'époque pour de vrai. '
            + 'Le bilan qui donne la température voulue est ce que la physique actuelle laisse : ce qui reste face à CERES ci-dessus est la '
            + 'compensation que les jauges ne peuvent pas défaire.</p>';
    }
    function acpHtml(A) {
        const s = function (x) { return (x > 0 ? '+' : '−') + Math.abs(x).toFixed(2); };
        let cumul = 0;
        return '<h3>🧮 ACP des essais (corrélations entre les 12 grandeurs, sans CERES)</h3>'
            + '<table class="jv-table"><thead><tr><th>Composante</th><th>Part</th><th>Cumul</th><th>Grandeurs qui bougent ensemble</th>'
            + '<th>Jauges qui la portent</th></tr></thead><tbody>'
            + A.filter(function (c) { return c.part >= 0.005; }).map(function (c, n) {
                cumul += c.part;
                return '<tr><td class="jv-num">' + (n + 1) + '</td><td class="jv-num">' + (100 * c.part).toFixed(1) + ' %</td><td class="jv-num">'
                    + (100 * cumul).toFixed(1) + ' %</td><td>' + c.grandeurs.slice(0, 4).map(function (g) { return s(g.w) + ' ' + g.nom; }).join(', ')
                    + '</td><td>' + c.jauges.slice(0, 4).map(function (j) { return s(j.score) + ' ' + j.cle; }).join(', ') + '</td></tr>';
            }).join('') + '</tbody></table>';
    }
    function calageHtml(C) {
        return '<h3>📡 Calage CERES</h3><p class="jv-note">σ = ' + window.CALAGE_CERES.SIGMA + ' W/m², μ = ' + window.CALAGE_CERES.MU + '.</p>'
            + '<table class="jv-table"><thead><tr><th>Grandeur</th><th>CERES</th><th>Moteur − CERES avant</th><th>après (prévu)</th></tr></thead><tbody>'
            + C.residus.map(function (r) {
                return '<tr><td>' + r.grandeur + '</td><td class="jv-num">' + r.ceres.toFixed(1) + '</td><td class="jv-num">' + f(r.avant)
                    + '</td><td class="jv-num">' + f(r.apres) + '</td></tr>';
            }).join('') + '</tbody></table>'
            + '<p class="jv-note">Jauges collées à leur borne (pièce de physique manquante, pas un réglage à forcer) : '
            + (C.bornes.length ? C.bornes.join(', ') : 'aucune') + '.</p>';
    }

    function gardes() { const g = window.localStorage.getItem(CLE_GARDES); return g === null ? [] : JSON.parse(g); }
    function ecrireGardes(g) { window.localStorage.setItem(CLE_GARDES, JSON.stringify(g)); }
    function gardesHtml() {
        const g = gardes();
        return '<h3>📌 Réglages gardés</h3>'
            + (g.length === 0 ? '<p class="jv-note">Aucun : « 📌 garder » note le réglage courant.</p>'
                : '<table class="jv-table"><thead><tr><th>quand</th><th>note (T de 2000…)</th><th>🪩</th><th>🌑</th><th>🌑🔆</th><th></th></tr></thead><tbody>'
                + g.map(function (r, n) {
                    const P = prevoir(r.bg);
                    return '<tr><td>' + r.quand + '</td><td><input class="cv-note" data-garde="' + n + '" value="' + r.note.replace(/"/g, '&quot;') + '"></td>'
                        + '<td class="jv-num">' + f(P.globe.swTous) + '</td><td class="jv-num">' + f(P.globe.olrTous) + '</td><td class="jv-num">' + f(P.globe.olrClair) + '</td>'
                        + '<td><button type="button" class="cv-rappeler" data-garde="' + n + '" title="Remettre les jauges à ce réglage">↩</button>'
                        + '<button type="button" class="cv-oublier" data-garde="' + n + '" title="Oublier ce réglage">✕</button></td></tr>';
                }).join('') + '</tbody></table>');
    }

    function rafraichir(conteneur) {
        const bg = window.DATA['🎚️'].baryByGroup, P = prevoir(bg), M = window.MATRICE_SENSIBILITE;
        const cp = window.ACP_JAUGES.positions(window.ACP_JAUGES.principales(), bg);
        conteneur.querySelector('.cv-contenu').innerHTML = '<h3>🩹 Ce réglage, face à CERES (prévision de la matrice)</h3>'
            + tableReglage(P)
            + '<p class="jv-note">Δnet ' + f(P.dnet) + ' W/m² face aux jauges du dépôt, soit ≈ ' + f(P.dnet / 1.33) + ' K de plus une fois '
            + 'le moteur libre. Composantes : ' + cp.map(function (x, n) { return 'CP' + (n + 1) + ' ' + Math.round(x) + ' %'; }).join(', ')
            + '. Matrice du ' + M.date + ' (moteur ' + M.moteur + ', 📱 à ' + M.T_C + ' °C, ' + M.points + ' points) ; vérifiée par '
            + 'sonde à moins de 0,35 W/m² près.</p>'
            + gardesHtml()
            + (resultats.convergence === null ? '' : convergenceHtml(resultats.convergence))
            + (resultats.compenser === null ? '' : compenserHtml(resultats.compenser))
            + (resultats.calage === null ? '' : calageHtml(resultats.calage))
            + (resultats.acp === null ? '' : acpHtml(resultats.acp));
    }

    /** Construit la vue ; poser({ clé: % }) applique un réglage (l'hôte). */
    function monter(conteneur, poser) {
        conteneur.innerHTML = '<div class="jv-tete"><span class="jv-titre">🩹 Compensation et calculs des jauges</span>'
            + '<button type="button" class="cv-garder" title="Noter le réglage courant des 20 jauges (gardé dans ce navigateur)">📌 garder</button></div>'
            + '<div class="cv-contenu"></div>';
        conteneur.addEventListener('click', function (e) {
            const el = e.target;
            if (el.classList.contains('cv-garder')) {
                const g = gardes();
                g.unshift({ quand: new Date().toLocaleString('fr-FR'), note: '', bg: Object.assign({}, window.DATA['🎚️'].baryByGroup) });
                ecrireGardes(g);
                rafraichir(conteneur);
            }
            if (el.classList.contains('cv-rappeler')) { poser(gardes()[el.dataset.garde].bg); rafraichir(conteneur); }
            if (el.classList.contains('cv-oublier')) {
                const g = gardes();
                g.splice(Number(el.dataset.garde), 1);
                ecrireGardes(g);
                rafraichir(conteneur);
            }
        });
        conteneur.addEventListener('change', function (e) {
            if (!e.target.classList.contains('cv-note')) return;
            const g = gardes();
            g[e.target.dataset.garde].note = e.target.value;
            ecrireGardes(g);
        });
        rafraichir(conteneur);
    }

    /** Un résultat des boutons de la fenêtre Tuning : 'compenser', 'calage' ou 'acp'. */
    function resultat(nom, R) {
        if (!(nom in resultats)) throw new Error('[CALCULS_VUE] résultat inconnu : ' + nom);
        resultats[nom] = R;
    }

    window.CALCULS_VUE = { monter: monter, rafraichir: rafraichir, resultat: resultat, prevoir: prevoir };
})();
