// File: API_BILAN/loader/loader.js
// Desc: Chargeur unique du moteur. Charge, l'un après l'autre et dans cet ordre : les scripts « avant » de
//       l'hôte, les scripts du moteur (window.ENGINE_SCRIPTS, engine_manifest.js), les scripts « après » de
//       l'hôte. C'est lui qui garantit que tout existe quand le code tourne : le code n'a donc jamais à tester
//       la présence d'un module ou d'une fonction. Le premier script qui échoue arrête tout, avec son chemin.
//       Scripts classiques (pas de modules ES) : les pages s'ouvrent aussi en file://.
//       Un script qui lit une donnée à part (fetch) la confie à attendre(promesse) : le script suivant ne part qu'à sa fin.
// Version 1.1.1 — le worker spectral sous le même cacheBust que les scripts.
// Version 1.1.0 — attendre() : data/k_melange.js lit sa table dans k_melange.zip.
// Date: 2026-12-22
// Copyright 2026 DNAvatar.org - Arnaud Maignan

'use strict';

/** Les lectures confiées par le script qui vient de s'exécuter (attendre), vidées à son onload. */
const attentes = [];

window.BILAN_LOADER = {
    /** Un script en cours d'exécution confie une lecture (promesse) : le chargeur l'attend avant le script suivant. */
    attendre: function (p) { attentes.push(p); },

    /**
     * @param {object} opts
     * @param {string}   opts.apiBase   URL de API_BILAN/ vue de la page (finit par '/')
     * @param {string[]} opts.before    scripts de l'hôte à charger avant le moteur (URL telles quelles)
     * @param {string[]} opts.after     scripts de l'hôte à charger après le moteur
     * @param {string}   opts.cacheBust suffixe ajouté à chaque URL ('' si aucun)
     * @param {function(string, number, number)} opts.onLoaded (src, rang, total) après chaque script
     * @returns {Promise<void>} rejetée au premier échec, avec le chemin du script
     */
    load: function (opts) {
        // Chemin du worker spectral : dérivé de apiBase, une seule fois, ici (worker_pool.js n'a pas de défaut).
        window.__SPECTRAL_WORKER_SCRIPT__ = opts.apiBase + 'workers/spectral_slice_worker.js' + opts.cacheBust;
        const list = window.BILAN_LOADER.list(opts);
        let chain = Promise.resolve();
        list.forEach(function (src, i) {
            chain = chain.then(function () {
                return new Promise(function (resolve, reject) {
                    const s = document.createElement('script');
                    s.src = src + opts.cacheBust;
                    s.onload = function () {
                        const enCours = attentes.splice(0);
                        Promise.all(enCours).then(function () {
                            opts.onLoaded(src, i, list.length);
                            resolve();
                        }, reject);
                    };
                    s.onerror = function () { reject(new Error('[BILAN_LOADER] échec de chargement : ' + src)); };
                    document.body.appendChild(s);
                });
            });
        });
        return chain;
    },

    /** La liste complète, dans l'ordre de chargement (pour l'écran de progression). */
    list: function (opts) {
        return opts.before
            .concat(window.ENGINE_SCRIPTS.map(function (p) { return opts.apiBase + p; }))
            .concat(opts.after);
    }
};
