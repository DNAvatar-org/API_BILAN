// File: API_BILAN/demo/js/jauges_vue.js
// Desc: Vue des jauges du moteur : une jauge par paramètre (FINE_TUNING_BOUNDS.targets), une par ligne (valeur, fourchette,
//       équation qui la lit, lien vers la publication), et le détail par
//       famille dans une fenêtre modale. La vue n'écrit rien elle-même : un glissé appelle poser({ clé: % }), que l'hôte
//       applique (TUNING.applyTuningPayload, puis sa diffusion) ; rafraichir() relit DATA['🎚️'] et les valeurs.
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
    const SEPARATEUR = '<div class="jv-separateur">ci-dessous : ne touchent pas la compensation face à CERES — sans effet à 📱, ou '
        + 'par le ciel clair, déjà juste (réfléchi clair 53,2 pour 53,85 W/m²)</div>';
    function ordre(targets) {
        const tri = function (a, b) { return poids(b) - poids(a); };
        return { oui: targets.filter(concerne).sort(tri), non: targets.filter(function (t) { return !concerne(t); }).sort(tri) };
    }
    function compensationTitre(t) {
        const c = t.compensation, f = function (x) { return (x > 0 ? '+' : '') + x.toFixed(2); };
        return '🩹 ' + poids(t).toFixed(2) + ' W/m² sur l\'axe de la compensation (|Δ🌑 − Δ🪩| / 2). De 0 % à 100 % (matrice, 📱 à T mesurée) : réfléchi 🪩 ' + f(c['🪩']) + ' W/m² (à baisser), OLR 🌑 ' + f(c['🌑'])
            + ' W/m² (à monter), OLR ciel clair 🌑🔆 ' + f(c['🌑🔆']) + ' W/m², réfléchi ciel clair 🪩🔆 ' + f(c['🪩🔆']) + ' W/m². ⏫ : monter la jauge réduit cette compensation ; ⏬ : la baisser.';
    }

    /** 📡 calage CERES (demo/js/calage_ceres.js) : diagonalisation de la matrice stockée et ajustement borné sur les mesures. */
    const CALAGE_TITRE = 'Calage sur CERES : depuis la matrice de sensibilité stockée (config/matrice_sensibilite.js), chaque jauge '
        + 'part de la valeur de sa source et ne s\'en écarte, dans sa fourchette, que si le réfléchi et l\'OLR mesurés par zone y gagnent. '
        + 'Jamais une température. Résultat dans « détail… ».';
    let dernierCalage = null, derniereAcp = null, dernierCompenser = null;
    const COMPENSER_TITRE = 'Porte les composantes là où la compensation face à CERES est la plus faible (réfléchi et OLR tous ciels, '
        + 'réfléchi de ciel clair gardé juste), bilan net libre. Ce qu\'elle cachait ressort en Δnet : de la chaleur que rien de '
        + 'ce qui échappe à CERES ne peut reprendre en 2000. Résultat dans « détail… ».';
    function compenserHtml(R) {
        const f = function (x) { return (x > 0 ? '+' : '') + x.toFixed(2); }, e = function (G, k) { return G.moteur[k] - G.ceres[k]; };
        const ligne = function (nom, k) { return '<tr><td>' + nom + '</td><td class="jv-num">' + f(e(R.avant, k)) + '</td><td class="jv-num">' + f(e(R.apres, k)) + '</td></tr>'; };
        const dnet = R.apres.net - R.avant.net;
        return '<h3>🧮 Compenser (' + R.cp.map(function (x, n) { return 'CP' + (n + 1) + ' ' + x + ' %'; }).join(', ') + ')</h3>'
            + '<table class="jv-table"><thead><tr><th>Globe, moteur − CERES [W/m²]</th><th>avant</th><th>après (prévu)</th></tr></thead><tbody>'
            + ligne('🪩 réfléchi tous ciels', 'swTous') + ligne('🌑 OLR tous ciels', 'olrTous') + ligne('🪩🔆 réfléchi ciel clair', 'swClair')
            + ligne('🌑🔆 OLR ciel clair', 'olrClair') + '</tbody></table>'
            + '<p class="jv-note">Δnet ' + f(dnet) + ' W/m² à T mesurée, soit ≈ ' + f(dnet / 1.33) + ' K une fois le moteur libre '
            + '(δT = δF / 1,33). À 📱 toute jauge qui change la température change le réfléchi ou l\'OLR, donc CERES : rien ne la reprend '
            + 'sans rendre la compensation. Cet écart est la pièce froide manquante (METHODE § 4 : 1,3 à 3,0 W/m²), pas un réglage.</p>';
    }
    /** 🧮 ACP (demo/js/acp_jauges.js) : importance des composantes, sans cible. */
    const ACP_TITRE = 'ACP des essais de jauges, sans mesure : la matrice des effets de chaque jauge, normalisée, fois sa transposée '
        + '(corrélations entre grandeurs) ; ses valeurs propres disent combien de réglages indépendants les jauges portent, et '
        + 'lesquelles font la même chose. Résultat dans « détail… ».';
    function acpHtml(A) {
        const f = function (x) { return (x > 0 ? '+' : '−') + Math.abs(x).toFixed(2); };
        let cumul = 0;
        return '<h3>🧮 ACP des essais (corrélations entre les 12 grandeurs, sans CERES)</h3>'
            + '<table class="jv-table"><thead><tr><th>Composante</th><th>Part</th><th>Cumul</th><th>Grandeurs qui bougent ensemble</th>'
            + '<th>Jauges qui la portent</th></tr></thead><tbody>'
            + A.filter(function (c) { return c.part >= 0.005; }).map(function (c, n) {
                cumul += c.part;
                return '<tr><td class="jv-num">' + (n + 1) + '</td><td class="jv-num">' + (100 * c.part).toFixed(1) + ' %</td><td class="jv-num">'
                    + (100 * cumul).toFixed(1) + ' %</td><td>' + c.grandeurs.slice(0, 4).map(function (g) { return f(g.w) + ' ' + g.nom; }).join(', ')
                    + '</td><td>' + c.jauges.slice(0, 4).map(function (j) { return f(j.score) + ' ' + j.cle; }).join(', ') + '</td></tr>';
            }).join('') + '</tbody></table>';
    }
    function calageHtml(C) {
        const f = function (x) { return (x > 0 ? '+' : '') + x.toFixed(2); };
        const M = C.matrice;
        return '<h3>📡 Calage CERES</h3><p class="jv-note">Matrice du ' + M.date + ' (moteur ' + M.moteur + ', 📱 à ' + M.T_C
            + ' °C, ' + M.points + ' points) ; σ = ' + window.CALAGE_CERES.SIGMA + ' W/m², μ = ' + window.CALAGE_CERES.MU
            + ' ; modèle linéaire : à vérifier par la sonde.</p>'
            + '<table class="jv-table"><thead><tr><th>Grandeur</th><th>CERES</th><th>Moteur − CERES avant</th><th>après (prévu)</th></tr></thead><tbody>'
            + C.residus.map(function (r) {
                return '<tr><td>' + r.grandeur + '</td><td class="jv-num">' + r.ceres.toFixed(1) + '</td><td class="jv-num">' + f(r.avant)
                    + '</td><td class="jv-num">' + f(r.apres) + '</td></tr>';
            }).join('') + '</tbody></table>'
            + '<p class="jv-note">Jauges collées à leur borne (pièce de physique manquante, pas un réglage à forcer) : '
            + (C.bornes.length ? C.bornes.join(', ') : 'aucune') + '.</p>';
    }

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
            + 'famille ' + window.FINE_TUNING_BOUNDS.jauges[t.baryGroup].logo + ' ' + t.baryGroup + '\n' + t.source;
    }

    /** Détail : pour chaque famille, son explication, sa mesure, puis ses paramètres (sens, %, valeur, plage, rôle, source). */
    function detail() {
        const bg = window.DATA['🎚️'].baryByGroup, F = window.FINE_TUNING_BOUNDS;
        return (dernierCompenser === null ? '' : compenserHtml(dernierCompenser)) + (dernierCalage === null ? '' : calageHtml(dernierCalage)) + (derniereAcp === null ? '' : acpHtml(derniereAcp))
            + '<p class="jv-note">Une jauge par paramètre, 100 % = sa valeur la plus chaude dans sa fourchette publiée. '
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

    /** 🧮 Une jauge par composante principale (acp_jauges.js). Position ABSOLUE : 50 % = les jauges à la valeur de leur source
     *  (t.default) le long de cette direction ; elle se lit sur le réglage courant (une jauge seule bougée la déplace aussi). Monter
     *  une composante déplace les 20 jauges le long de sa direction, sans changer la lecture des autres (directions orthogonales). */
    let composantes = null;
    function cpLues() { return window.ACP_JAUGES.positions(composantes, window.DATA['🎚️'].baryByGroup); }
    function ligneComposante(c, n) {
        const tete = window.FINE_TUNING_BOUNDS.targets.slice().sort(function (a, b) {
            return Math.abs(c.direction[b.key]) - Math.abs(c.direction[a.key]);
        }).slice(0, 4);
        const f = function (x) { return (x > 0 ? '+' : '−') + Math.abs(x).toFixed(2); };
        const titre = 'Composante ' + (n + 1) + ' : ' + (100 * c.part).toFixed(1) + ' % de la variance des essais. Monter réchauffe. '
            + 'De 0 % à 100 %, chaque jauge bouge de d × 100 points (' + tete.map(function (t) { return t.court + ' ' + f(c.direction[t.key]); }).join(', ')
            + ') ; effet prévu, sans butées : réfléchi 🪩 ' + f(c.compensation['🪩']) + ', OLR 🌑 ' + f(c.compensation['🌑'])
            + ', réfléchi clair 🪩🔆 ' + f(c.compensation['🪩🔆']) + ', OLR clair 🌑🔆 ' + f(c.compensation['🌑🔆']) + ' W/m².';
        return '<div class="jv-jauge jv-cp">'
            + '<span class="jv-logo" title="' + titre + '">' + tete.slice(0, 3).map(function (t) { return t.logo; }).join('') + '</span>'
            + '<span class="jv-court" title="' + titre + '">🧮 CP' + (n + 1) + ' · ' + (100 * c.part).toFixed(0) + ' %</span>'
            + '<button type="button" class="jv-pas" data-cp="' + n + '" data-pas="-1">−</button>'
            + '<input class="jv-curseur" data-cp="' + n + '" type="range" min="0" max="100" step="1" value="50">'
            + '<button type="button" class="jv-pas" data-cp="' + n + '" data-pas="1">+</button>'
            + '<span class="jv-pct" data-cp-pct="' + n + '">50%</span><span>🔺</span>'
            + '<span class="jv-comp">' + compensation(c) + '</span>'
            + '<span class="jv-cp-tete">' + tete.map(function (t) { return t.logo + ' ' + f(c.direction[t.key]); }).join(' ') + '</span>'
            + '</div>';
    }
    const SEPARATEUR_CP = '<div class="jv-separateur">ci-dessus : une jauge par composante principale (🧮 ACP des essais) ; '
        + 'ci-dessous : les paramètres un par un</div>';

    /** Une ligne : logo, nom court, −, curseur, +, %, sens, valeur lue par la physique, fourchette 0 % → 100 %, équation, lien. */
    function jauge(t, bg) {
        return '<div class="jv-jauge" data-jauge-bulle="' + t.key + '">'
            + '<span class="jv-logo">' + t.logo + '</span><span class="jv-court">' + t.court + '</span>'
            + '<button type="button" class="jv-pas" data-jauge="' + t.key + '" data-pas="-1">−</button>'
            + '<input class="jv-curseur" data-jauge="' + t.key + '" type="range" min="0" max="100" step="1" value="' + bg[t.key] + '">'
            + '<button type="button" class="jv-pas" data-jauge="' + t.key + '" data-pas="1">+</button>'
            + '<span class="jv-pct" data-jauge-pct="' + t.key + '">' + pct(bg[t.key]) + '%</span>'
            + '<span>' + window.TUNING.sensCible(t).logo + '</span>'
            + '<span class="jv-comp" title="' + compensationTitre(t) + '">' + compensation(t) + '</span>'
            + '<span class="jv-val" data-jauge-val="' + t.key + '"></span>'
            + '<span class="jv-plage">[' + avecUnite(t, t.min) + ' → ' + avecUnite(t, t.max) + ']</span>'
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
    }

    /** Construit la vue dans conteneur ; poser({ clé: % }) applique un réglage (l'hôte). */
    function monter(conteneur, poser) {
        const F = window.FINE_TUNING_BOUNDS, bg = window.DATA['🎚️'].baryByGroup;
        composantes = window.ACP_JAUGES.principales();
        conteneur.innerHTML = '<div class="jv-tete"><span class="jv-titre">🧩 ' + F.targets.length + ' paramètres incertains</span><button type="button" class="jv-mesures" title="' + CALAGE_TITRE + '">📡 calage CERES</button>'
            + '<button type="button" class="jv-acp" title="' + ACP_TITRE + '">🧮 ACP</button>'
            + '<button type="button" class="jv-compenser" title="' + COMPENSER_TITRE + '">🧮 compenser</button>'
            + '<button type="button" class="jv-ouvrir-detail">détail…</button></div>'
            + '<div class="jv-grille">' + composantes.map(ligneComposante).join('') + SEPARATEUR_CP + ordre(F.targets).oui.map(function (t) { return jauge(t, bg); }).join('') + SEPARATEUR
            + ordre(F.targets).non.map(function (t) { return jauge(t, bg); }).join('') + '</div>'
            + '<dialog class="jv-detail"><div class="jv-detail-tete"><span>🧩 ' + F.targets.length + ' paramètres, '
            + Object.keys(F.jauges).length + ' familles</span><button type="button" class="jv-fermer" title="Fermer (Échap)">✕</button></div>'
            + '<div class="jv-detail-contenu"></div></dialog>';
        const changer = function (cle, p) {
            const r = {};
            r[cle] = Math.max(0, Math.min(100, p));
            poser(r);
            rafraichir(conteneur);
        };
        const changerCp = function (n, p) {
            const cp = cpLues();
            cp[n] = Math.max(0, Math.min(100, p));
            poser(window.ACP_JAUGES.jaugesPour(composantes, window.DATA['🎚️'].baryByGroup, cp));
            rafraichir(conteneur);
        };
        conteneur.addEventListener('input', function (e) {
            if (e.target.classList.contains('jv-curseur') && 'jauge' in e.target.dataset) changer(e.target.dataset.jauge, Math.round(Number(e.target.value)));
            if (e.target.classList.contains('jv-curseur') && 'cp' in e.target.dataset) changerCp(Number(e.target.dataset.cp), Math.round(Number(e.target.value)));
        });
        conteneur.addEventListener('click', function (e) {
            const el = e.target;
            if (el.classList.contains('jv-pas') && 'cp' in el.dataset) changerCp(Number(el.dataset.cp), Math.round(cpLues()[el.dataset.cp]) + Number(el.dataset.pas));
            if (el.classList.contains('jv-pas') && 'jauge' in el.dataset) changer(el.dataset.jauge, Math.round(window.DATA['🎚️'].baryByGroup[el.dataset.jauge]) + Number(el.dataset.pas));
            if (el.classList.contains('jv-compenser')) {
                dernierCompenser = window.ACP_JAUGES.compenser(window.DATA['🎚️'].baryByGroup);
                poser(dernierCompenser.pct);
                rafraichir(conteneur);
                conteneur.querySelector('.jv-detail').showModal();
            }
            if (el.classList.contains('jv-acp')) {
                derniereAcp = window.ACP_JAUGES.analyser();
                rafraichir(conteneur);
                conteneur.querySelector('.jv-detail').showModal();
            }
            if (el.classList.contains('jv-mesures')) {
                dernierCalage = window.CALAGE_CERES.caler();
                poser(dernierCalage.pct);
                rafraichir(conteneur);
                conteneur.querySelector('.jv-detail').showModal();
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

    window.JAUGES_VUE = { monter: monter, rafraichir: rafraichir };
})();
