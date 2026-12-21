// File: API_BILAN/demo/js/calculs_vue.js
// Desc: Vue des calculs des jauges (fenêtre Calculs de l'index) : la compensation face à CERES prévue pour le réglage courant
//       (matrice de sensibilité, 📱 à T mesurée, par zone et globe), les positions des composantes.
// Version 1.6.0 — bouton « 📌 garder » et réglages gardés retirés (demande de l'utilisateur).
// Version 1.5.0 — 🧮 compenser retiré (plus de résultat de bouton dans cette fenêtre).
// Version 1.4.0 — bilan et température lus sur l'ancre du calcul réel (R.ancre).
// Version 1.3.0 — 🧮 compenser à 14,2 °C : bilan imposé, jauges en butée avant / après.
// Version 1.2.0 — réglage gardé identique aux jauges courantes entouré d'un halo vert ; 🧮 ACP retiré.
// Version 1.1.0 — composantes nommées (ACP_JAUGES.nom) à la place de CPn.
// Version 1.0.0
// Date: 2026-12-17
// Copyright 2026 DNAvatar.org - Arnaud Maignan

'use strict';

(function () {
    const f = function (x) { return (x > 0 ? '+' : '') + x.toFixed(2); };
    /** Logo et nom de la composante de rang n. */
    function etiquette(n) { const N = window.ACP_JAUGES.nom(n); return N.logo + ' ' + N.nom; }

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

    function rafraichir(conteneur) {
        const bg = window.DATA['🎚️'].baryByGroup, P = prevoir(bg), M = window.MATRICE_SENSIBILITE;
        const cp = window.ACP_JAUGES.positions(window.ACP_JAUGES.principales(), bg);
        conteneur.querySelector('.cv-contenu').innerHTML = '<h3>🩹 Ce réglage, face à CERES (prévision de la matrice)</h3>'
            + tableReglage(P)
            + '<p class="jv-note">Δnet ' + f(P.dnet) + ' W/m² face aux jauges de référence de la matrice, soit ≈ ' + f(P.dnet / 1.33) + ' K de plus une fois '
            + 'le moteur libre. Composantes : ' + cp.map(function (x, n) { return etiquette(n) + ' ' + Math.round(x) + ' %'; }).join(', ')
            + '. Matrice du ' + M.date + ' (moteur ' + M.moteur + ', 📱 à ' + M.T_C + ' °C, ' + M.points + ' points) ; vérifiée par '
            + 'sonde à moins de 0,35 W/m² près.</p>';
    }

    /** Construit la vue. */
    function monter(conteneur) {
        conteneur.innerHTML = '<div class="jv-tete"><span class="jv-titre">🩹 Compensation et calculs des jauges</span></div>'
            + '<div class="cv-contenu"></div>';
        rafraichir(conteneur);
    }

    window.CALCULS_VUE = { monter: monter, rafraichir: rafraichir, prevoir: prevoir };
})();
