// File: API_BILAN/demo/js/calculs_vue.js
// Desc: Vue des calculs des jauges (fenêtre Calculs de l'index) : la compensation face à CERES prévue pour le réglage courant
//       (matrice de sensibilité, 📱 à T mesurée, par zone et globe), les positions des composantes, les réglages gardés (📌, avec
//       la température notée), et le dernier résultat de 🧮 compenser (bouton de la fenêtre Tuning).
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
    const CLE_GARDES = 'tuning_reglages_gardes';   // localStorage : [{ quand, note, bg }]
    const resultats = { compenser: null };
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

    function compenserHtml(R) {
        const e = function (G, k) { return G.moteur[k] - G.ceres[k]; };
        return '<h3>🧮 Compenser à ' + R.T.toFixed(2) + ' °C (' + R.cp.map(function (x, n) { return etiquette(n) + ' ' + x + ' %'; }).join(', ') + ')</h3>'
            + '<table class="jv-table"><thead><tr><th>Globe, moteur − CERES [W/m²]</th><th>avant</th><th>après (prévu)</th></tr></thead><tbody>'
            + CHAMPS.map(function (c) { return '<tr><td>' + c[1] + '</td><td class="jv-num">' + f(e(R.avant, c[0])) + '</td><td class="jv-num">' + f(e(R.apres, c[0])) + '</td></tr>'; }).join('')
            + '</tbody></table>'
            + '<p class="jv-note">Bilan moteur − CERES au globe ' + f(R.dnet) + ' W/m² : celui du réglage validé au calcul réel (' + f(R.ancre.dnet) + ' W/m² '
            + 'pour ' + R.ancre.T.toFixed(2) + ' °C ; δT = δF / 1,33), donc ' + R.T.toFixed(2) + ' °C en 2000. Jauges à 0 ou 100 % : ' + R.butees.avant + ' avant, ' + R.butees.apres + ' après. '
            + 'Prévision linéaire de la matrice : le calcul réel du clic 📱 la confirme ou la corrige.</p>';
    }
    function gardes() { const g = window.localStorage.getItem(CLE_GARDES); return g === null ? [] : JSON.parse(g); }
    function ecrireGardes(g) { window.localStorage.setItem(CLE_GARDES, JSON.stringify(g)); }
    function gardesHtml() {
        const g = gardes(), bg = window.DATA['🎚️'].baryByGroup;
        const courant = function (r) { return Object.keys(bg).every(function (k) { return k in r.bg && Math.abs(bg[k] - r.bg[k]) < 1e-6; }); };
        return '<h3>📌 Réglages gardés</h3>'
            + (g.length === 0 ? '<p class="jv-note">Aucun : « 📌 garder » note le réglage courant.</p>'
                : '<table class="jv-table"><thead><tr><th>quand</th><th>note (T de 2000…)</th><th>🪩</th><th>🌑</th><th>🌑🔆</th><th></th></tr></thead><tbody>'
                + g.map(function (r, n) {
                    const P = prevoir(r.bg);
                    return '<tr' + (courant(r) ? ' class="cv-actif" title="Ce réglage est celui des jauges"' : '') + '><td>' + r.quand + '</td><td><input class="cv-note" data-garde="' + n + '" value="' + r.note.replace(/"/g, '&quot;') + '"></td>'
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
            + '<p class="jv-note">Δnet ' + f(P.dnet) + ' W/m² face aux jauges de référence de la matrice, soit ≈ ' + f(P.dnet / 1.33) + ' K de plus une fois '
            + 'le moteur libre. Composantes : ' + cp.map(function (x, n) { return etiquette(n) + ' ' + Math.round(x) + ' %'; }).join(', ')
            + '. Matrice du ' + M.date + ' (moteur ' + M.moteur + ', 📱 à ' + M.T_C + ' °C, ' + M.points + ' points) ; vérifiée par '
            + 'sonde à moins de 0,35 W/m² près.</p>'
            + gardesHtml()
            + (resultats.compenser === null ? '' : compenserHtml(resultats.compenser));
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

    /** Un résultat des boutons de la fenêtre Tuning : 'compenser'. */
    function resultat(nom, R) {
        if (!(nom in resultats)) throw new Error('[CALCULS_VUE] résultat inconnu : ' + nom);
        resultats[nom] = R;
    }

    window.CALCULS_VUE = { monter: monter, rafraichir: rafraichir, resultat: resultat, prevoir: prevoir };
})();
