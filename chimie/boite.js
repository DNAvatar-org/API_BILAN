// File: API_BILAN/chimie/boite.js
// Desc: Bilan de masse d'un gaz bien mélangé, l'intégration seule : dB/dt = S / k − B / τ (B la fraction molaire, S la source
//       totale, k la masse par unité de B, τ la durée de vie). Ne connaît aucun gaz (sinks_ch4.js, sinks_n2o.js, halogenes.js).
//       pas : solution EXACTE sur une durée dt où S va linéairement de Sa à Sb, à τ tenue :
//           x = exp(−dt/τ) ;  B(t + dt) = B x + (τ/k) [ Sa (1 − x) + (Sb − Sa) (1 − (τ/dt)(1 − x)) ]
//       (vérifiée contre Runge-Kutta à 20 000 pas : écart < 2e-11 ppb, _sondes/r197b_boutons/contre_verif.out § E). ⚠️ Le terme
//       1 − (τ/dt)(1 − x) perd ses chiffres quand dt/τ → 0 : ne pas l'appeler avec dt < 1e-6 τ. Une source totale négative rend
//       une fraction négative : hors domaine (EMISSIONS contrôle la positivité au chargement).
//       avancer : un pas par année civile (les émissions publiées sont linéaires par morceaux), prédicteur-correcteur quand τ
//       dépend de B — un pas avec τ(B), puis le pas refait avec τ au milieu ((B + B prédit) / 2).
// Version 1.0.0
// Date: [December 15, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
'use strict';

window.BOITE = (function () {
    /** B à t + dt. B [unité de fraction], Sa et Sb [masse/an], tau [an], k [masse par unité de fraction], dt [an]. */
    function pas(B, Sa, Sb, tau, k, dt) {
        const x = Math.exp(-dt / tau);
        return B * x + (tau / k) * (Sa * (1 - x) + (Sb - Sa) * (1 - (tau / dt) * (1 - x)));
    }

    /** B à l'année an1, parti de B à l'année an0 (entières). source(an) [masse/an] : la source totale au début de l'année `an` ;
     *  tauDe(B) [an]. */
    function avancer(B, an0, an1, source, tauDe, k) {
        for (let an = an0; an < an1; an++) {
            const Sa = source(an), Sb = source(an + 1);
            const predit = pas(B, Sa, Sb, tauDe(B), k, 1);
            B = pas(B, Sa, Sb, tauDe((B + predit) / 2), k, 1);
        }
        return B;
    }

    return { pas: pas, avancer: avancer };
})();
