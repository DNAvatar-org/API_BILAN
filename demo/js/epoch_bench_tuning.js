// File: API_BILAN/demo/epoch_bench_tuning.js
// Desc: Panneau fine-tuning du banc : une jauge par paramètre (FINE_TUNING_BOUNDS.targets), en trois colonnes ; détail par
//       famille avec la valeur LIVE des cibles, synchronisation avec la page parente.
// Version 4.0.0
// - v4.0.0 (2026-12-17): une jauge par paramètre (16), grille de trois colonnes ; familles dans le détail seulement.
// - v3.4.0 (2026-10-26): alt0sec / alt2sec de chaque jauge (ce qu'elle règle, son sens, ses paramètres et leur valeur).
// - v3.3.0 (2026-10-15): boutons −1 / +1 de part et d'autre de chaque curseur.
// - v3.2.0 (2026-10-15): libellé et jauges en classes (.bench-ft-label, .bench-ft-jauge) ; bouton détail sorti de la fenêtre.
// - v3.1.0 (2026-10-13): sens de chaque jauge et cible (TUNING.sensJauge / sensCible : 🔺 🔻 ↕️).
// Date: 2026-12-17
// Copyright 2026 DNAvatar.org - Arnaud Maignan

'use strict';

/** Nombre lisible : entier tel quel, très grand / très petit en exposant, sinon 6 chiffres significatifs. */
function benchFormatTuningValue(value) {
    if (Number.isInteger(value)) return String(value);
    if (Math.abs(value) >= 1000 || (Math.abs(value) > 0 && Math.abs(value) < 0.001)) return value.toExponential(3);
    return parseFloat(value.toFixed(6)).toString();
}

/** % affiché : entier tel quel, sinon un chiffre après la virgule. */
function benchPct(p) {
    return Number.isInteger(p) ? String(p) : p.toFixed(1);
}

/** Détail : pour chaque famille, son explication, la mesure qui l'a classée, puis ses paramètres (sens, % de leur jauge, valeur
 *  lue par la physique, plage 0 % → 100 %, rôle, source). */
function benchRenderTargets() {
    const bg = window.DATA['🎚️'].baryByGroup;
    const F = window.FINE_TUNING_BOUNDS;
    return '<p class="bench-ft-note">Une jauge par paramètre, 100 % = sa valeur la plus chaude dans sa fourchette publiée. '
        + 'Familles : sens mesuré (bilan net à la graine, ou matrice de sensibilité r201 à 📱 épinglé).</p>'
        + Object.keys(F.jauges).map(function (j) {
            const J = F.jauges[j];
            const lignes = window.TUNING.ciblesDe(j).map(function (t) {
                return '<tr>'
                    + '<td class="bench-ft-key" title="' + window.TUNING.sensCible(t).titre + '">' + window.TUNING.sensCible(t).logo + ' ' + t.logo + ' ' + t.group + '.<b>' + t.key + '</b></td>'
                    + '<td class="bench-ft-num">' + benchPct(bg[t.key]) + ' %</td>'
                    + '<td class="bench-ft-num">' + benchFormatTuningValue(t.objet()[t.key]) + '</td>'
                    + '<td class="bench-ft-num">' + benchFormatTuningValue(t.min) + ' → ' + benchFormatTuningValue(t.max) + '</td>'
                    + '<td class="bench-ft-note">' + t.note + ' — ' + t.source + '</td>'
                    + '</tr>';
            }).join('');
            return '<h3>' + J.logo + ' ' + j + ' — ' + J.titre + '</h3>'
                + '<p class="bench-ft-note">' + J.explication + '</p>'
                + '<p class="bench-ft-note">📏 ' + J.mesure + '</p>'
                + '<table class="bench-ft-table"><thead><tr><th>Paramètre</th><th>Jauge</th><th>Valeur</th><th>Plage 0 % → 100 %</th>'
                + '<th>Rôle — source</th></tr></thead><tbody>' + lignes + '</tbody></table>';
        }).join('');
}

/** Cible d'une jauge (sa clé de paramètre). */
function benchCible(cle) {
    return window.TUNING.ciblesDe(cle)[0];
}

/** alt0sec d'une jauge : le paramètre, sa position, son sens. */
function benchJaugeAlt0sec(cle) {
    const t = benchCible(cle), sens = window.TUNING.sensCible(t);
    return t.logo + ' ' + t.court + ' — ' + t.note + ' — ' + benchPct(window.DATA['🎚️'].baryByGroup[cle]) + ' % — ' + sens.logo + ' ' + sens.titre;
}

/** alt2sec d'une jauge : valeur lue par la physique, plage 0 % → 100 %, famille, source. */
function benchJaugeAlt2sec(cle) {
    const t = benchCible(cle);
    return '<b>' + t.key + '</b> = ' + benchFormatTuningValue(t.objet()[t.key]) + ' ' + t.unit
        + ' (0 % → 100 % : ' + benchFormatTuningValue(t.min) + ' → ' + benchFormatTuningValue(t.max) + ')\n'
        + 'famille ' + window.FINE_TUNING_BOUNDS.jauges[t.baryGroup].logo + ' ' + t.baryGroup + '\n' + t.source;
}

/** Bulles des jauges remises à la valeur courante (tooltips.js relit data-tooltip / data-alt2sec à chaque survol). */
function benchSyncJaugeBulles() {
    document.querySelectorAll('[data-jauge-bulle]').forEach(function (el) {
        el.setAttribute('data-tooltip', benchJaugeAlt0sec(el.dataset.jaugeBulle));
        el.setAttribute('data-alt2sec', benchJaugeAlt2sec(el.dataset.jaugeBulle));
    });
}

/** Titre de la popup : combien de paramètres, sous combien de jauges. */
function benchDetailTitle() {
    const F = window.FINE_TUNING_BOUNDS;
    return '🧩 Fine-tuning — ' + F.targets.length + ' paramètres incertains, une jauge chacun, ' + Object.keys(F.jauges).length + ' familles';
}

/** Construit l'en-tête (une jauge par rangée + bouton détail) et le contenu de la popup. */
function benchDisplayFineTuning() {
    const F = window.FINE_TUNING_BOUNDS;
    const bg = window.DATA['🎚️'].baryByGroup;
    document.getElementById('bench-ft-title-slot').innerHTML = '<span class="bench-ft-label">🧩 Fine-tuning</span>'
        + '<div class="bench-ft-grille">' + F.targets.map(function (t) {
            const j = t.key;
            return '<span class="bench-ft-jauge" data-jauge-bulle="' + j + '">'
                + '<span class="bench-ft-logo">' + t.logo + '</span><span class="bench-ft-court">' + t.court + '</span>'
                + '<button type="button" class="bench-ft-pas" data-pas="-1" data-jauge="' + j + '" onclick="window.__BENCH_FT__.pas(this.dataset.jauge, -1)">−</button>'
                + '<input class="bench-ft-curseur" data-jauge="' + j + '" type="range" min="0" max="100" step="any" value="' + bg[j]
                + '" oninput="window.__BENCH_FT__.onInput(this.dataset.jauge, this.value)">'
                + '<button type="button" class="bench-ft-pas" data-pas="1" data-jauge="' + j + '" onclick="window.__BENCH_FT__.pas(this.dataset.jauge, 1)">+</button>'
                + '<span class="bench-ft-pct" data-jauge-pct="' + j + '">' + benchPct(bg[j]) + '%</span>'
                + '<span>' + window.TUNING.sensCible(t).logo + '</span></span>';
        }).join('') + '</div>';   // le bouton « détail… » est hors de la fenêtre des jauges (#bench-ft-detail, epoch_bench.html)
    // Le sens est dans l'alt0sec de la jauge entière : plus de title sur son logo (deux bulles l'une dans l'autre).
    benchSyncJaugeBulles();
    document.querySelectorAll('[data-jauge-bulle]').forEach(function (el) {
        window.addTooltipFromAttribute(el);
        el.setAttribute('data-tooltip-initialized', 'true');
    });
    document.getElementById('bench-ft-dialog-title').textContent = benchDetailTitle();
    document.getElementById('bench-ft-content').innerHTML = benchRenderTargets();
}

/** Remet jauges et valeurs à jour sans reconstruire l'en-tête (pas de rebuild pendant un glissé). */
function benchSyncFineTuningSlidersFromBary() {
    const bg = window.DATA['🎚️'].baryByGroup;
    document.querySelectorAll('.bench-ft-curseur').forEach(function (el) { el.value = String(bg[el.dataset.jauge]); });
    document.querySelectorAll('[data-jauge-pct]').forEach(function (el) { el.textContent = benchPct(bg[el.dataset.jaugePct]) + '%'; });
    benchSyncJaugeBulles();
    document.getElementById('bench-ft-dialog-title').textContent = benchDetailTitle();
    document.getElementById('bench-ft-content').innerHTML = benchRenderTargets();
}

/** Le banc parle : sync:tuning vers la page parente (index.html → sync_panels.js), sans relancer de calcul. */
function benchEmitTuningToParent() {
    if (window.parent === window) return;   // banc ouvert seul : personne à prévenir
    window.parent.postMessage({
        type: 'sync:tuning',
        payload: { baryByGroup: Object.assign({}, window.DATA['🎚️'].baryByGroup), run: false }
    }, '*');
}

/** Bouton −1 / +1 : un cran de la jauge, borné à [0, 100]. */
function benchPasJauge(jauge, pas) {
    benchOnFineTuningBaryInput(jauge, Math.max(0, Math.min(100, window.DATA['🎚️'].baryByGroup[jauge] + pas)));
}

/** Glissé d'une jauge. */
function benchOnFineTuningBaryInput(jauge, percentRaw) {
    const bary = {};
    bary[jauge] = Number(percentRaw);
    window.TUNING.applyTuningPayload({ baryByGroup: bary });
    benchSyncFineTuningSlidersFromBary();
    benchEmitTuningToParent();
}
