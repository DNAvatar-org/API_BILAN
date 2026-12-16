// File: API_BILAN/chimie/sinks_ch4.js
// Desc: Le CH₄ de 📱 après 2025 sort de son bilan de masse : dB/dt = (F + E) / k − B / τ. E : l'émission anthropique que pose le
//       bouton (EMISSIONS, Mt CH₄/an = Tg/an). τ : la durée de vie totale, 1/τ = 1/τ_OH + 1/τ_chlore + 1/τ_strato + 1/τ_sols
//       (EARTH.CH4_BOITE, physics.js) — ⚠️ CONSTANTE, déclaré là. F : la source que l'inventaire ne porte pas (zones humides,
//       sols, océans…), terme de FERMETURE déclaré : ce que l'air mesuré de 2025 exige en plus de l'inventaire,
//           F = k × (dB/dt mesuré + B mesuré / τ) − inventaire de 2025
//       tenu constant ensuite (❔ les sources naturelles ne répondent pas au climat). La tendance au premier clic est donc
//       continue PAR CONSTRUCTION. Valeurs publiées : inversions atmosphériques 202 ± 35 (Prather et al. 2012), 218 [183–248]
//       (Saunois et al. 2020) — déduites des mêmes mesures de l'air ; inventaires de terrain 371 [245–488] Tg/an (Saunois et
//       al. 2020, table 3), seule valeur indépendante : avec elle le bilan dépasse la mesure de 30 %.
//       ⚠️ Deux conversions à ne pas confondre : k (EARTH.CH4_BOITE.TG_PAR_PPB) relie l'émission au ppb ; la masse du moteur
//       (⚖️🐄) se lit et s'écrit en ppb par MESURES_2025.CH4_KG_PAR_PPB (convergence/clics.js), 2,4 % plus grande.
// Réf : Holmes et al. 2013, Atmos. Chem. Phys. 13:285 ; Prather et al. 2012, Geophys. Res. Lett. 39:L09803 — doc/equation.html#eq-boite-ch4
// Version 1.0.0
// Date: [December 15, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
'use strict';

window.CH4_PUITS = (function () {
    const C = window.EARTH.CH4_BOITE, M = window.MESURES_2025;

    /** Durée de vie totale du CH₄ [an]. */
    function tau() {
        return 1 / (1 / C.TAU_OH_ANS + 1 / C.TAU_CHLORE_ANS + 1 / C.TAU_STRATO_ANS + 1 / C.TAU_SOLS_ANS);
    }

    /** F [Tg CH₄/an] : source hors inventaire qu'exige l'air mesuré de 2025. */
    function sourceNonInventoriee() {
        return C.TG_PAR_PPB * (C.TENDANCE_2025_PPB_AN + M.CH4_KG / M.CH4_KG_PAR_PPB / tau()) - window.EMISSIONS.MESUREE.CH4_MT;
    }

    /** CH₄ [ppb] à l'année an1, parti de `ppb` à l'année an0 (entières), sous les émissions de `bouton`. */
    function arrivee(ppb, an0, an1, bouton) {
        const F = sourceNonInventoriee();
        return window.BOITE.avancer(ppb, an0, an1, function (an) { return F + window.EMISSIONS.posee(bouton, 'CH4_MT', an); }, tau, C.TG_PAR_PPB);
    }

    return { tau: tau, sourceNonInventoriee: sourceNonInventoriee, arrivee: arrivee };
})();
