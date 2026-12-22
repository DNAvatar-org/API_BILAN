// File: API_BILAN/demo/js/jauges_vue.js
// Desc: Vue des jauges du moteur : une jauge par paramètre (FINE_TUNING_BOUNDS.targets), une par ligne (valeur, fourchette,
//       équation qui la lit, lien vers la publication), et le détail par
//       famille dans une fenêtre modale. La vue n'écrit rien elle-même : un glissé appelle poser({ clé: % }), que l'hôte
//       applique (TUNING.applyTuningPayload, puis sa diffusion) ; rafraichir() relit DATA['🎚️'] et les valeurs.
// Version 1.33.1 — titre de 📐 : orange de 2000 à 14,19 °C (§ Étape 34).
// Version 1.33.0 — « Équerre » renommé « min∂ » (logo 📐 gardé). fiche : API_BILAN/doc/WIP/r213_tropopause_zones.md § Étape 34.
// Version 1.32.0 — logos d'influence 📡 📐 en tête de la liste des effets, à droite du 🔺.
// Version 1.31.0 — influence de chaque jauge sur 📡 CERES et 📐 Équerre avant 🔺 (influence_jauges.js), critères dans l'alt2sec.
// Version 1.30.0 — % de 📡 CERES et de 📐 Équerre après la fourchette de chaque jauge et composante, sous leurs boutons.
// Version 1.29.0 — 📌 des jauges figées par CERES retiré (demande de l'utilisateur).
// Version 1.27.0 — 📐 est le réglage par défaut (initDATA.js) ; 📡 CERES pose ses jauges (ACP_JAUGES.JAUGES_CERES).
// Version 1.26.0 — 📐 pose ses jauges figées (ACP_JAUGES.JAUGES_PENTE).
// Version 1.25.0 — la colonne grise sous 📡 montre les % de 📡 CERES (le défaut), plus ceux de 🧮 compensation.
// Version 1.24.0 — 📡 / 📐 lumineux quand les jauges sont leur réglage, éteints sinon.
// Version 1.23.0 — en-tête dans la grille : écart puis détail à droite du titre, 📡 et 📐 au-dessus de leurs %.
// Version 1.22.0 — bouton 📐 (pente minimale, r208) et sa colonne grise à côté de celle de 🧮 compensation.
// Version 1.21.0 — colonne grise = CP_COMPENSATION (le défaut est ailleurs : 100/55/40/40/55/60).
// Version 1.20.0 — titre « 6 composantes principales » en tête, « 20 paramètres incertains » sous le trait.
// Version 1.19.0 — 📡 CERES remet le réglage de 🧮 compensation (le défaut) ; ses % en gris à droite de chaque composante.
// Version 1.18.0 — 🧮 compenser retiré ; le réglage par défaut (📡 CERES) a ses composantes posées (⚖️ 90 %).
// Version 1.17.0 — 🧮 compenser à 14,26 °C.
// Version 1.16.0 — 📡 CERES remet les jauges par défaut (celles du calage) ; la recherche par calculs est retirée.
// Version 1.16.0 — 🧮 compenser à 14,2 °C (texte du bouton).
// Version 1.15.0 — 📡 calage CERES = calage à la température voulue (calculs réels) ; plus de bouton 🎯 à part.
// Version 1.15.0 — bouton 🧮 ACP retiré (il ne faisait qu'afficher la table de l'analyse, sans rien régler).
// Version 1.14.0 — 🎯 convergence : calage CERES le plus proche à la température calculée voulue.
// Version 1.14.0 — chaque composante porte son nom (acp_jauges.js NOMS) à la place de CPn.
// Version 1.13.0 — un seul trait (composantes / paramètres), sans sous-titres ; paramètres en petit.
// Version 1.12.0 — les composantes imposent les jauges (état cp + r) ; une jauge seule ne bouge pas les composantes ; 📏 écart.
// Version 1.11.0 — résultats de 🧮 / 📡 dans la fenêtre Calculs (afficher, hôte).
// Version 1.10.0 — composantes en position absolue (50 % = valeurs des sources), 🧮 compenser.
// Version 1.9.0 — une jauge par composante principale (🧮 CP1…), en tête de la fenêtre.
// Version 1.8.0 — 🧮 ACP à part (acp_jauges.js, corrélations des essais, sans CERES) ; le calage n'a plus de composantes.
// Version 1.7.1 — glissé et ± en % entiers.
// Version 1.7.0 — 📡 calage CERES (calage_ceres.js : matrice stockée, diagonalisée, ajustement borné) ; résultat dans le détail.
// Version 1.6.0 — trait : au-dessus les jauges qui touchent la compensation CERES (nuages, infrarouge), dessous les autres.
// Version 1.5.0 — lignes rangées par leur part sur l'axe de la compensation CERES, |Δ🌑 − Δ🪩| / 2.
// Version 1.4.0 — lignes rangées par importance dans la compensation (|🪩| + |🌑|).
// Version 1.3.0 — bouton 📡 valeurs mesurées (chaque jauge à t.default).
// Version 1.2.0 — 🩹 à côté du sens : compensation déplacée (🪩 réfléchi, 🌑 OLR) et côté qui la réduit (⏫ / ⏬).
// Version 1.1.0 — une colonne : valeur et fourchette avec leur unité, équation (LaTeX, MathJax de l'hôte), lien DOI.
// Date: 2026-12-17
// Copyright 2026 DNAvatar.org - Arnaud Maignan

'use strict';

(function () {
    /** Nombre lisible : entier tel quel, très grand / très petit en exposant, sinon 6 chiffres significatifs. */
    function valeur(v) {
        if (Number.isInteger(v)) return String(v);
        if (Math.abs(v) >= 1000 || (Math.abs(v) > 0 && Math.abs(v) < 0.001)) return v.toExponential(3);
        return parseFloat(v.toFixed(6)).toString();
    }

    /** Valeur avec son unité d'affichage : rayons en µm (le moteur les tient en m), sans unité pour les fractions sans dimension. */
    function avecUnite(t, v) {
        if (t.unit === 'm' && Math.abs(t.max) < 1e-3) return valeur(parseFloat((v * 1e6).toPrecision(6))) + ' µm';
        return valeur(v) + (t.unit === '-' ? '' : ' ' + t.unit);
    }

    /** 🩹 : les compensations que la jauge déplace de plus de 0,3 W/m² sur sa fourchette (t.compensation, matrice de sensibilité,
     *  tous ciels), chacune avec le côté de la jauge qui la RÉDUIT : 🪩 réfléchi à baisser, 🌑 OLR à monter. */
    const COMP_SEUIL = 0.3;   // [W/m²] sous la règle 5 (0,15 K ≈ 0,2 W/m²) on ne dit rien
    function compensation(t) {
        const c = t.compensation;
        const bout = function (logo, d, voulu) {
            if (Math.abs(d) < COMP_SEUIL) return '';
            return '<span class="jv-comp-un">' + logo + (d * voulu > 0 ? '⏫' : '⏬') + '</span>';
        };
        return bout('🪩', c['🪩'], -1) + bout('🌑', c['🌑'], 1);
    }
    /** Ordre des lignes : par importance pour la compensation face à CERES. Le moteur réfléchit trop (🪩 +) et émet trop peu (🌑 −) :
     *  défaire la compensation, c'est baisser 🪩 ET monter 🌑 d'autant, sans changer le bilan net. La part d'une jauge sur cet axe,
     *  sur sa fourchette, vaut |Δ🌑 − Δ🪩| / 2 [W/m²] ; ce qu'elle déplace le long du bilan net (−Δ🪩 − Δ🌑) n'y compte pas : c'est du
     *  niveau. La plus grande d'abord, fixé au montage. */
    function poids(t) { return Math.abs(t.compensation['🌑'] - t.compensation['🪩']) / 2; }
    /** Une jauge touche le problème si sa part sur l'axe dépasse COMP_SEUIL ET si elle agit par les nuages ou l'infrarouge, pas
     *  par le réfléchi de CIEL CLAIR (déjà juste face à CERES : 53,2 pour 53,85 W/m²) — un albédo de surface défait la compensation
     *  tous ciels en faussant le ciel clair. */
    function concerne(t) {
        const c = t.compensation;
        return poids(t) >= COMP_SEUIL && Math.abs(c['🪩🔆']) < poids(t);   // le ciel clair bouge moins que l'axe
    }
    function ordre(targets) {
        const tri = function (a, b) { return poids(b) - poids(a); };
        return { oui: targets.filter(concerne).sort(tri), non: targets.filter(function (t) { return !concerne(t); }).sort(tri) };
    }
    function compensationTitre(t) {
        const c = t.compensation, f = function (x) { return (x > 0 ? '+' : '') + x.toFixed(2); };
        return '🩹 ' + poids(t).toFixed(2) + ' W/m² sur l\'axe de la compensation (|Δ🌑 − Δ🪩| / 2). De 0 % à 100 % (matrice, 📱 à T mesurée) : réfléchi 🪩 ' + f(c['🪩']) + ' W/m² (à baisser), OLR 🌑 ' + f(c['🌑'])
            + ' W/m² (à monter), OLR ciel clair 🌑🔆 ' + f(c['🌑🔆']) + ' W/m², réfléchi ciel clair 🪩🔆 ' + f(c['🪩🔆']) + ' W/m². ⏫ : monter la jauge réduit cette compensation ; ⏬ : la baisser.';
    }

    /** 📐 Impact minimal : le réglage par défaut (data/initDATA.js) ; 📡 CERES : le réglage du calage sur CERES (acp_jauges.js). */
    const PENTE_TITRE = '📐 min∂ — le réglage par défaut : pente 2000 → 2025 la plus douce ; orange de 2000 à 14,19 °C.';
    const CERES_TITRE = '📡 CERES : composantes 98 / 55 / 36 / 36 / 54 / 58 %.';

    /** % affiché : entier tel quel, sinon un chiffre après la virgule. */
    function pct(p) {
        return Number.isInteger(p) ? String(p) : p.toFixed(1);
    }

    /** Bulle courte d'une jauge : le paramètre, sa position, son sens. */
    function alt0sec(t) {
        const sens = window.TUNING.sensCible(t);
        return t.logo + ' ' + t.court + ' — ' + t.note + ' — ' + pct(window.DATA['🎚️'].baryByGroup[t.key]) + ' % — '
            + sens.logo + ' ' + sens.titre;
    }

    /** Bulle longue : valeur lue par la physique, plage 0 % → 100 %, famille, source. */
    function alt2sec(t) {
        return '<b>' + t.key + '</b> = ' + valeur(t.objet()[t.key]) + ' ' + t.unit
            + ' (0 % → 100 % : ' + valeur(t.min) + ' → ' + valeur(t.max) + ')\n'
            + 'famille ' + window.FINE_TUNING_BOUNDS.jauges[t.baryGroup].logo + ' ' + t.baryGroup + '\n' + t.source + criteres(t);
    }

    /** Détail : pour chaque famille, son explication, sa mesure, puis ses paramètres (sens, %, valeur, plage, rôle, source). */
    function detail() {
        const bg = window.DATA['🎚️'].baryByGroup, F = window.FINE_TUNING_BOUNDS;
        return '<p class="jv-note">Une jauge par paramètre, 100 % = sa valeur la plus chaude dans sa fourchette publiée. '
            + 'Familles : sens mesuré (bilan net à la graine, ou matrice de sensibilité r201 à 📱 épinglé).</p>'
            + Object.keys(F.jauges).map(function (j) {
                const J = F.jauges[j];
                const lignes = window.TUNING.ciblesDe(j).map(function (t) {
                    const sens = window.TUNING.sensCible(t);
                    return '<tr><td class="jv-cle" title="' + sens.titre + '">' + sens.logo + ' ' + t.logo + ' ' + t.group + '.<b>' + t.key + '</b></td>'
                        + '<td class="jv-num">' + pct(bg[t.key]) + ' %</td>'
                        + '<td class="jv-num">' + valeur(t.objet()[t.key]) + '</td>'
                        + '<td class="jv-num">' + valeur(t.min) + ' → ' + valeur(t.max) + '</td>'
                        + '<td class="jv-note">' + t.note + ' — ' + t.source + '</td></tr>';
                }).join('');
                return '<h3>' + J.logo + ' ' + j + ' — ' + J.titre + '</h3>'
                    + '<p class="jv-note">' + J.explication + '</p>'
                    + '<p class="jv-note">📏 ' + J.mesure + '</p>'
                    + '<table class="jv-table"><thead><tr><th>Paramètre</th><th>Jauge</th><th>Valeur</th><th>Plage 0 % → 100 %</th>'
                    + '<th>Rôle — source</th></tr></thead><tbody>' + lignes + '</tbody></table>';
            }).join('');
    }

    /** 🧮 Une jauge par composante principale (acp_jauges.js). 50 % = les jauges à la valeur de leur source (t.default) le long de
     *  cette direction. Les composantes IMPOSENT les jauges (état { cp, r }, ACP_JAUGES.etatDe) : en bouger une ne touche aucune
     *  autre composante ; bouger une jauge seule ne change que son reste r, jamais les composantes. Un réglage venu d'ailleurs
     *  (calage, rappel, Science) est relu : composantes = sa projection. 📏 = l'écart du réglage aux composantes seules. */
    // Gardé au F5 (localStorage) : l'état et les jauges qu'il a posées ; repris si les jauges n'ont pas bougé depuis.
    const CLE_ETAT = 'tuning_etat_composantes';
    let composantes = null, etat = null, attendu = null;
    function etatCourant() {
        const bg = window.DATA['🎚️'].baryByGroup;
        const differeDe = function (a) { return Object.keys(bg).some(function (k) { return !(k in a) || Math.abs(bg[k] - a[k]) > 1e-6; }); };
        const differe = differeDe;
        if (attendu === null) {
            const g = window.localStorage.getItem(CLE_ETAT);
            if (g !== null) { const G = JSON.parse(g); if (G.cp.length === composantes.length && !differe(G.attendu)) { etat = G.etat; attendu = G.attendu; } }
        }
        if (attendu === null || differe(attendu)) { const A = window.ACP_JAUGES; etat = !differeDe(A.JAUGES_PENTE) ? A.etatPente(composantes) : (!differeDe(A.JAUGES_CERES) ? A.etatCeres(composantes) : A.etatDe(composantes, bg)); attendu = Object.assign({}, bg); }
        return etat;
    }
    function cpLues() { return etatCourant().cp; }
    // Une jauge influence un critère quand 10 points de jauge le bougent d'au moins SEUIL_INFLUENCE_PCT % de sa valeur au réglage :
    // coût CERES + MSU au réglage 📡, pente 2000 → 2025 au réglage 📐 (window.INFLUENCE_JAUGES, demo/js/influence_jauges.js).
    // Choix déclaré, réglable : 0,5 % (sous 0,5 % de pente, l'écart est de l'ordre du bruit du solveur, ≈ 0,001 K).
    const SEUIL_INFLUENCE_PCT = 0.5;
    /** Effet de t sur 📡 : le pas de 10 points qui bouge le plus le coût (dans les bornes). */
    function effetCeres(t) {
        const c = window.INFLUENCE_JAUGES.jauges[t.key].ceres;
        return Object.keys(c).map(function (d) { return Object.assign({ pas: d }, c[d]); })
            .sort(function (a, b) { return Math.abs(b.dcout) - Math.abs(a.dcout); })[0];
    }
    function influeCeres(t) { return Math.abs(effetCeres(t).dcout) >= SEUIL_INFLUENCE_PCT / 100 * window.INFLUENCE_JAUGES.COUT_CERES; }
    function influeEquerre(t) { return Math.abs(window.INFLUENCE_JAUGES.jauges[t.key].pente) >= SEUIL_INFLUENCE_PCT / 100 * window.INFLUENCE_JAUGES.PENTE_EQUERRE; }
    /** En tête de la liste des effets, juste après 🔺 : 📡 si la jauge pèse sur l'accord à CERES, 📐 si elle pèse sur la pente
     *  de min∂, rien si elle est neutre (le détail : alt2sec). */
    function influence(t) {
        return (influeCeres(t) ? '<span class="jv-comp-un">📡</span>' : '') + (influeEquerre(t) ? '<span class="jv-comp-un">📐</span>' : '');
    }
    /** Les deux critères, et ce que 10 points de t y font (bulle alt2sec). */
    function criteres(t) {
        const I = window.INFLUENCE_JAUGES, e = effetCeres(t), j = I.jauges[t.key], f = function (x, n) { return (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(n); };
        const sensCeres = e.dcout > 0 ? 'l\'éloigne de CERES' : 'le rapproche de CERES par zone mais déplace le bilan global, tenu par 📡';
        const sensPente = j.pente > 0 ? 'raidit la pente, contre min∂' : 'adoucit la pente, pour min∂';
        return '\n<b>Critères</b> (seuil d\'influence : ' + SEUIL_INFLUENCE_PCT + ' % du critère pour 10 points)'
            + '\n' + (influeCeres(t) ? '📡' : '·') + ' CERES : accord aux flux CERES et aux températures MSU par zone, à T mesurée (coût '
            + I.COUT_CERES.toFixed(1) + ' au réglage 📡) ; ' + e.pas.replace('-', '−') + ' points : coût ' + f(e.dcout, 2) + ' (' + sensCeres + '), bilan ' + f(e.dbilan, 2) + ' W/m²'
            + '\n' + (influeEquerre(t) ? '📐' : '·') + ' min∂ : pente 2000 → 2025 la plus douce (' + I.PENTE_EQUERRE.toFixed(3) + ' K au réglage 📐) ; +10 points : pente '
            + f(j.pente, 4) + ' K (' + sensPente + '), 2000 ' + f(j.T2000, 3) + ' K';
    }

    /** % de 📡 CERES et de 📐 min∂ pour une jauge ou une composante (nom), après la fourchette : sous leurs boutons. */
    function reglages(ceres, pente, nom) {
        const repere = function (p, titre) {
            return '<span class="jv-repere" title="' + titre + ' : ' + nom + ' à ' + pct(p) + ' %">' + Math.round(p) + '%</span>';
        };
        return repere(ceres, '📡 CERES') + repere(pente, '📐 min∂');
    }
    function ligneComposante(c, n) {
        const tete = window.FINE_TUNING_BOUNDS.targets.slice().sort(function (a, b) {
            return Math.abs(c.direction[b.key]) - Math.abs(c.direction[a.key]);
        }).slice(0, 4);
        const f = function (x) { return (x > 0 ? '+' : '−') + Math.abs(x).toFixed(2); };
        const N = window.ACP_JAUGES.nom(n);
        const titre = N.logo + ' ' + N.nom + ' (composante ' + (n + 1) + ') : ' + N.sens + ' ' + (100 * c.part).toFixed(1) + ' % de la variance des essais. Monter réchauffe. '
            + 'De 0 % à 100 %, chaque jauge bouge de d × 100 points (' + tete.map(function (t) { return t.court + ' ' + f(c.direction[t.key]); }).join(', ')
            + ') ; effet prévu, sans butées : réfléchi 🪩 ' + f(c.compensation['🪩']) + ', OLR 🌑 ' + f(c.compensation['🌑'])
            + ', réfléchi clair 🪩🔆 ' + f(c.compensation['🪩🔆']) + ', OLR clair 🌑🔆 ' + f(c.compensation['🌑🔆']) + ' W/m².';
        return '<div class="jv-jauge jv-cp">'
            + '<span class="jv-logo" title="' + titre + '">' + N.logo + '</span>'
            + '<span class="jv-court" title="' + titre + '">' + N.court + '</span>'
            + '<button type="button" class="jv-pas" data-cp="' + n + '" data-pas="-1">−</button>'
            + '<input class="jv-curseur" data-cp="' + n + '" type="range" min="0" max="100" step="1" value="50">'
            + '<button type="button" class="jv-pas" data-cp="' + n + '" data-pas="1">+</button>'
            + '<span class="jv-pct" data-cp-pct="' + n + '">50%</span><span>🔺</span>'
            + '<span class="jv-comp">' + compensation(c) + '</span>'
            + '<span class="jv-cp-tete">' + tete.map(function (t) { return t.logo + ' ' + f(c.direction[t.key]); }).join(' ') + '</span>'
            + reglages(window.ACP_JAUGES.CP_CERES[n], window.ACP_JAUGES.CP_PENTE[n], N.nom)
            + '</div>';
    }
    let reglage = null;   // réglage en cours : '📡', '📐' ou null (rafraichir)
    const SEPARATEUR_CP = '<div class="jv-separateur"></div>';
    const SOUS_TITRE = function (texte) { return '<div class="jv-sous-titre">' + texte + '</div>'; };   // composantes au-dessus, paramètres un par un dessous

    /** Une ligne : logo, nom court, −, curseur, +, %, sens, influence (📡 📐) et compensation, valeur lue par la physique, fourchette 0 % → 100 %, équation, lien. */
    function jauge(t, bg) {
        return '<div class="jv-jauge jv-param" data-jauge-bulle="' + t.key + '">'
            + '<span class="jv-logo">' + t.logo + '</span><span class="jv-court">' + t.court + '</span>'
            + '<button type="button" class="jv-pas" data-jauge="' + t.key + '" data-pas="-1">−</button>'
            + '<input class="jv-curseur" data-jauge="' + t.key + '" type="range" min="0" max="100" step="1" value="' + bg[t.key] + '">'
            + '<button type="button" class="jv-pas" data-jauge="' + t.key + '" data-pas="1">+</button>'
            + '<span class="jv-pct" data-jauge-pct="' + t.key + '">' + pct(bg[t.key]) + '%</span>'
            + '<span>' + window.TUNING.sensCible(t).logo + '</span>'
            + '<span class="jv-comp" title="' + compensationTitre(t) + '">' + influence(t) + compensation(t) + '</span>'
            + '<span class="jv-val" data-jauge-val="' + t.key + '"></span>'
            + '<span class="jv-plage">[' + avecUnite(t, t.min) + ' → ' + avecUnite(t, t.max) + ']</span>'
            + reglages(window.ACP_JAUGES.JAUGES_CERES[t.key], window.ACP_JAUGES.JAUGES_PENTE[t.key], t.court)
            + '<span class="jv-eq">\\(' + t.equation + '\\)</span>'
            + '<a class="jv-lien" href="' + t.lien + '" target="_blank" rel="noopener" title="' + t.source.replace(/"/g, '&quot;') + '">📄</a>'
            + '</div>';
    }

    /** Relit DATA['🎚️'] : curseurs, %, bulles et détail (sans reconstruire les jauges : un glissé en cours continue). */
    function rafraichir(conteneur) {
        const bg = window.DATA['🎚️'].baryByGroup;
        conteneur.querySelectorAll('.jv-curseur[data-jauge]').forEach(function (el) { el.value = String(bg[el.dataset.jauge]); });
        const cp = cpLues();
        conteneur.querySelectorAll('.jv-curseur[data-cp]').forEach(function (el) { el.value = String(cp[el.dataset.cp]); });
        conteneur.querySelectorAll('[data-cp-pct]').forEach(function (el) { el.textContent = Math.round(cp[el.dataset.cpPct]) + '%'; });
        conteneur.querySelector('.jv-ecart').textContent = '📏 ' + window.ACP_JAUGES.ecart(etatCourant()).toFixed(1) + ' pts';
        conteneur.querySelectorAll('[data-jauge-pct]').forEach(function (el) { el.textContent = pct(bg[el.dataset.jaugePct]) + '%'; });
        conteneur.querySelectorAll('[data-jauge-val]').forEach(function (el) {
            const t = window.TUNING.ciblesDe(el.dataset.jaugeVal)[0];
            el.textContent = avecUnite(t, t.objet()[t.key]);
        });
        conteneur.querySelectorAll('[data-jauge-bulle]').forEach(function (el) {
            const t = window.TUNING.ciblesDe(el.dataset.jaugeBulle)[0];
            el.setAttribute('data-tooltip', alt0sec(t));
            el.setAttribute('data-alt2sec', alt2sec(t));
        });
        conteneur.querySelector('.jv-detail-contenu').innerHTML = detail();
        // 📡 et 📐 s'allument quand les jauges en cours sont leur réglage (à 0,05 point près), sinon s'éteignent.
        const A = window.ACP_JAUGES, ceres = A.JAUGES_CERES, pente = A.JAUGES_PENTE;
        const egal = function (j) { return Object.keys(j).every(function (k) { return Math.abs(bg[k] - j[k]) < 0.05; }); };
        conteneur.querySelector('.jv-mesures').classList.toggle('jv-allume', egal(ceres));
        conteneur.querySelector('.jv-pente').classList.toggle('jv-allume', egal(pente));
        // Le réglage en cours (📡, 📐 ou null), pour qui l'écoute (CO2 tuning_fenetre.js : branches des scénarios d'Histoire).
        reglage = egal(ceres) ? '📡' : (egal(pente) ? '📐' : null);
        window.dispatchEvent(new CustomEvent('jauges:reglage', { detail: reglage }));
    }

    /** Construit la vue dans conteneur ; poser({ clé: % }) applique un réglage, */
    function monter(conteneur, poser) {
        const F = window.FINE_TUNING_BOUNDS, bg = window.DATA['🎚️'].baryByGroup;
        composantes = window.ACP_JAUGES.principales();
        // En-tête = première rangée de la grille : titre, écart et détail à gauche ; 📡 et 📐 au-dessus de leur colonne de %, après la fourchette.
        conteneur.innerHTML = '<div class="jv-grille"><div class="jv-tete"><span class="jv-titre">🧩 ' + composantes.length + ' composantes principales</span>'
            + '<span class="jv-ecart" title="Écart du réglage aux composantes seules (RMS, en points de jauge) : ce que les jauges bougées une à une '
            + 'ajoutent hors des composantes. 0 : les composantes disent tout."></span>'
            + '<button type="button" class="jv-ouvrir-detail">détail…</button></div>'
            + '<button type="button" class="jv-mesures" title="' + CERES_TITRE + '">📡</button>'
            + '<button type="button" class="jv-pente" title="' + PENTE_TITRE + '">📐</button>'
            + composantes.map(ligneComposante).join('') + SEPARATEUR_CP + SOUS_TITRE('🧩 ' + F.targets.length + ' paramètres incertains') + ordre(F.targets).oui.map(function (t) { return jauge(t, bg); }).join('')
            + ordre(F.targets).non.map(function (t) { return jauge(t, bg); }).join('') + '</div>'
            + '<dialog class="jv-detail"><div class="jv-detail-tete"><span>🧩 ' + F.targets.length + ' paramètres, '
            + Object.keys(F.jauges).length + ' familles</span><button type="button" class="jv-fermer" title="Fermer (Échap)">✕</button></div>'
            + '<div class="jv-detail-contenu"></div></dialog>';
        // Pose les jauges de l'état ; attendu les retient, pour reconnaître ensuite un réglage venu d'ailleurs.
        const poserEtat = function () {
            poser(window.ACP_JAUGES.jaugesDe(composantes, etat, true));
            attendu = Object.assign({}, window.DATA['🎚️'].baryByGroup);
            window.localStorage.setItem(CLE_ETAT, JSON.stringify({ cp: etat.cp, etat: etat, attendu: attendu }));
            rafraichir(conteneur);
        };
        const changer = function (cle, p) {
            const e = etatCourant(), sans = window.ACP_JAUGES.jaugesDe(composantes, e, false);
            e.r[cle] += Math.max(0, Math.min(100, p)) - sans[cle];   // la jauge seule ; les composantes ne bougent pas
            poserEtat();
        };
        const changerCp = function (n, p) {
            etatCourant().cp[n] = Math.max(0, Math.min(100, p));   // une composante ; ni les autres ni les restes ne bougent
            poserEtat();
        };
        conteneur.addEventListener('input', function (e) {
            if (e.target.classList.contains('jv-curseur') && 'jauge' in e.target.dataset) changer(e.target.dataset.jauge, Math.round(Number(e.target.value)));
            if (e.target.classList.contains('jv-curseur') && 'cp' in e.target.dataset) changerCp(Number(e.target.dataset.cp), Math.round(Number(e.target.value)));
        });
        conteneur.addEventListener('click', function (e) {
            const el = e.target;
            if (el.classList.contains('jv-pas') && 'cp' in el.dataset) changerCp(Number(el.dataset.cp), Math.round(cpLues()[el.dataset.cp]) + Number(el.dataset.pas));
            if (el.classList.contains('jv-pas') && 'jauge' in el.dataset) changer(el.dataset.jauge, Math.round(window.DATA['🎚️'].baryByGroup[el.dataset.jauge]) + Number(el.dataset.pas));
            if (el.classList.contains('jv-mesures')) {
                poser(Object.assign({}, window.ACP_JAUGES.JAUGES_CERES));
                etat = window.ACP_JAUGES.etatCeres(composantes);
                poserEtat();
            }
            if (el.classList.contains('jv-pente')) {
                poser(Object.assign({}, window.ACP_JAUGES.JAUGES_PENTE));
                etat = window.ACP_JAUGES.etatPente(composantes);
                poserEtat();
            }
            if (el.classList.contains('jv-ouvrir-detail')) conteneur.querySelector('.jv-detail').showModal();
            if (el.classList.contains('jv-fermer')) conteneur.querySelector('.jv-detail').close();
        });
        // Clic sur la piste loin du curseur : pas de saut de valeur (on ne bouge qu'en tirant le curseur).
        conteneur.addEventListener('mousedown', function (e) {
            const el = e.target;
            if (!el.classList.contains('jv-curseur')) return;
            const r = el.getBoundingClientRect(), x = Number(el.value) / 100;
            if (Math.abs(e.clientX - (r.left + x * r.width)) > 15) e.preventDefault();
        }, true);
        rafraichir(conteneur);
        conteneur.querySelectorAll('[data-jauge-bulle]').forEach(function (el) {
            window.addTooltipFromAttribute(el);
            el.setAttribute('data-tooltip-initialized', 'true');
        });
    }

    window.JAUGES_VUE = { monter: monter, rafraichir: rafraichir, reglage: function () { return reglage; } };
})();
