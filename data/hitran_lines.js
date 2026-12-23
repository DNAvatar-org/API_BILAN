// File: API_BILAN/data/hitran_lines.js - raies HITRAN locales des cinq gaz (CO₂, H₂O, CH₄, O₃, N₂O)
// Desc: Lit data/hitran_lines_<gaz>.zip (à côté de ce fichier) et pose window.HITRAN_LINES_<gaz> = [{ nu, sw, elower, gamma_air,
//       gamma_self, n_air, delta_air }] (ν [cm⁻¹], S [cm/molécule], E″ [cm⁻¹], γ [cm⁻¹/atm], n, δ [cm⁻¹/atm]), lus par
//       spectroscopy/hitran.js et radiative/calculations.js. Format (CO2/scripts/hitran_lines_vers_zip.py) : gzip de 21 octets
//       par raie, colonne par colonne (ν en différences, S en mantisse et exposant, int8 à int32 entiers décimaux), chaque
//       colonne rangée octet de poids par octet de poids ; sans perte : les mêmes doubles que le JSON d'origine.
//       Le chargeur (loader.js, attendre) ne passe au script suivant qu'une fois les cinq gaz lus.
// Version 1.0.0 — raies en binaire compressé (3,4 Mo) au lieu de cinq .js de JSON (39,6 Mo).
// Date: 2026-12-23
// Copyright 2026 DNAvatar.org - Arnaud Maignan
(function () {
    const GAZ = ['CO2', 'H2O', 'CH4', 'O3', 'N2O'];
    const OCTETS_PAR_RAIE = 21;
    const ICI = document.currentScript.src, VERSION = new URL(ICI).search;
    /** Colonne de n entiers signés de k octets, rangés par poids à partir de l'octet o. */
    function colonne(u, o, n, k) {
        const v = new Int32Array(n);
        for (let i = 0; i < n; i++) {
            let x = 0;
            for (let j = 0; j < k; j++) x |= u[o + j * n + i] << (8 * j);
            v[i] = (x << (32 - 8 * k)) >> (32 - 8 * k);
        }
        return v;
    }
    function lire(gaz) {
        return fetch(new URL('hitran_lines_' + gaz + '.zip' + VERSION, ICI))
            .then(function (r) {
                if (!r.ok) throw new Error('[hitran_lines] hitran_lines_' + gaz + '.zip : HTTP ' + r.status);
                return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
            })
            .then(function (buf) {
                const u = new Uint8Array(buf), n = u.length / OCTETS_PAR_RAIE;
                let o = 0;
                const suivante = function (k) { const c = colonne(u, o, n, k); o += k * n; return c; };
                const nu = suivante(4), swM = suivante(2), swE = suivante(1), elower = suivante(4), gAir = suivante(2),
                    gSelf = suivante(2), nAir = suivante(2), delta = suivante(4);
                const raies = new Array(n);
                let nuEntier = 0;
                for (let i = 0; i < n; i++) {
                    nuEntier += nu[i];
                    raies[i] = { nu: nuEntier / 1e6, sw: parseFloat(swM[i] + 'e' + swE[i]), elower: elower[i] / 1e4,
                        gamma_air: gAir[i] / 1e4, gamma_self: gSelf[i] / 1e3, n_air: nAir[i] / 1e2, delta_air: delta[i] / 1e6 };
                }
                window['HITRAN_LINES_' + gaz] = raies;
            });
    }
    window.BILAN_LOADER.attendre(Promise.all(GAZ.map(lire)));
})();
