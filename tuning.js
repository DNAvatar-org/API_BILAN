// File: API_BILAN/tuning.js - Interpolation barycentre fine-tuning
// Desc: Logique autonome d'interpolation [0-100 %] entre bornes min/max pour chaque paramètre incertain. Une jauge PAR PARAMÈTRE :
//       DATA['🎚️'].baryByGroup[clé de la cible] ; une famille (FINE_TUNING_BOUNDS.jauges : FROID, CHAUD, SUBTIL, NUAGES, SURFACE)
//       nommée dans un réglage pose le même % à tous ses paramètres. La valeur est écrite dans l'objet de la cible (target.objet()).
//       Aucune dépendance DOM — utilisable API seule.
// Version 1.5.0 — une jauge par paramètre ; familles = raccourcis ; cibles dans DATA['🎚️'] ou EARTH (target.objet).
// Date: [December 17, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.
// See https://commonsclause.com/ for full terms.

(function () {
    'use strict';

    /**
     * Valeur d'une cible pour un barycentre donné (0 % → min, 100 % → max).
     * Ce qu'on CONNAÎT se calcule dans le code et quitte les targets ; ce qu'on IGNORE reste dans le barycentre.
     */
    function interpolate(target, baryPercent) {
        const alpha = Math.max(0, Math.min(1, baryPercent / 100));
        return target.min + (target.max - target.min) * alpha;
    }

    /** % fini, borné à [0, 100] ; un % absent ou non numérique est une erreur. */
    function requirePercent(percentRaw, label) {
        if (!Number.isFinite(percentRaw)) throw new Error('[tuning.js] ' + label + ' requis et invalide: ' + String(percentRaw));
        return Math.max(0, Math.min(100, percentRaw));
    }

    /** Cibles nommées par une clé de réglage : une famille → tous ses paramètres ; une clé de paramètre → lui seul. */
    function ciblesDe(cle) {
        const t = window.FINE_TUNING_BOUNDS.targets.filter(x => x.baryGroup === cle || x.key === cle);
        if (t.length === 0) throw new Error('[tuning.js] ni famille ni paramètre de FINE_TUNING_BOUNDS : ' + cle);
        return t;
    }

    /**
     * Remplissage complet depuis baryByGroup : les familles qu'il nomme sont d'abord dépliées en leurs paramètres (dans l'ordre
     * des clés : une clé posée après une famille l'emporte), puis chaque cible lit SON % et écrit sa valeur dans target.objet().
     */
    function fillDataTuningFromBary() {
        const bg = window.DATA['🎚️'].baryByGroup;
        const parCle = {};
        for (const k of Object.keys(bg)) for (const t of ciblesDe(k)) parCle[t.key] = requirePercent(bg[k], 'baryByGroup.' + k);
        for (const k of Object.keys(bg)) delete bg[k];
        for (const t of window.FINE_TUNING_BOUNDS.targets) {
            bg[t.key] = requirePercent(parCle[t.key], 'baryByGroup.' + t.key);
            t.objet()[t.key] = interpolate(t, bg[t.key]);
        }
    }

    /**
     * Point d'entrée : { baryByGroup: { clé de paramètre ou famille : % } } — seules les jauges nommées changent, puis tout est
     * réinterpolé.
     */
    function applyTuningPayload(payload) {
        Object.assign(window.DATA['🎚️'].baryByGroup, payload.baryByGroup);
        fillDataTuningFromBary();
    }

    // ── SENS D'UNE JAUGE : que fait la température quand la jauge MONTE ? ─────────────────────────────────────────────
    // Lu sur les cibles elles-mêmes (pas une seconde table) : `effect` dit le signe de dT/d(valeur) — 'positive' (la
    // valeur réchauffe), 'negative' (elle refroidit), autre ('epoch-dependent', 'mixed') = pas de signe unique — et le
    // sens min → max dit comment la valeur suit la jauge (0 % → min, 100 % → max).
    const SENS = {
        monte:  { logo: '🔺', titre: 'monter la jauge RÉCHAUFFE' },
        baisse: { logo: '🔻', titre: 'monter la jauge REFROIDIT' },
        ambigu: { logo: '↕️', titre: 'effet incertain suivant le contexte' }
    };
    /** +1 : la cible réchauffe quand sa jauge monte ; −1 : refroidit ; 0 : ambigu. */
    function signeCible(target) {
        const e = target.effect === 'positive' ? 1 : (target.effect === 'negative' ? -1 : 0);
        return e * Math.sign(target.max - target.min);
    }
    /** { logo, titre } du sens d'une cible. */
    function sensCible(target) {
        const s = signeCible(target);
        return s > 0 ? SENS.monte : (s < 0 ? SENS.baisse : SENS.ambigu);
    }
    /** { logo, titre } du sens d'une jauge ou d'une famille : celui de ses cibles si elles vont toutes dans le même sens, sinon ambigu. */
    function sensJauge(jauge) {
        const signes = ciblesDe(jauge).map(signeCible);
        const s = signes[0];
        if (s === 0 || !signes.every(x => x === s)) return SENS.ambigu;
        return s > 0 ? SENS.monte : SENS.baisse;
    }

    window.TUNING = {
        applyTuningPayload: applyTuningPayload,
        fillDataTuningFromBary: fillDataTuningFromBary,
        ciblesDe: ciblesDe,
        SENS: SENS,
        sensCible: sensCible,
        sensJauge: sensJauge
    };

    // Auto-init : déplie les familles de baryByGroup et interpole chaque cible dès que le module est chargé.
    // Pré-requis : initDATA.js + fine_tuning_bounds.js + physics.js chargés avant (engine_manifest.js).
    fillDataTuningFromBary();

})();
