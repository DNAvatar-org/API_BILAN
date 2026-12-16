// File: API_BILAN/chimie/sinks_n2o.js
// Desc: Le N₂O de 📱 après 2025 sort de son bilan de masse : dB/dt = (F + E) / k − B / τ(B). E : l'émission anthropique que pose
//       le bouton (EMISSIONS, kt N₂O/an, ici en Tg N/an). τ(B) = 116 a × (B / 321 ppb)^(−0,065) : la durée de vie raccourcit quand
//       la charge monte (EARTH.N2O_BOITE, physics.js ; Prather et al. 2015). F : la source que l'inventaire ne porte pas (sols,
//       océans), terme de FERMETURE déclaré, F = k × (dB/dt mesuré + B mesuré / τ(B mesuré)) − inventaire de 2025, tenu constant
//       ensuite. Valeurs publiées : inventaires de terrain 11,8 [7,3–15,9] Tg N/an (Tian et al. 2024, table 3) ; fermeture
//       préindustrielle 10,5 Tg N/an (Prather et al. 2015).
// Réf : Prather et al. 2015, J. Geophys. Res. Atmos. 120:5693 — doc/equation.html#eq-boite-n2o
// Version 1.0.0
// Date: [December 15, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
'use strict';

window.N2O_PUITS = (function () {
    const C = window.EARTH.N2O_BOITE, M = window.MESURES_2025;
    const TGN_PAR_KT_N2O = window.CONST.M_N2 / window.CONST.M_N2O / 1000;   // [Tg N par kt N₂O] : deux N par molécule

    /** Durée de vie du N₂O [an] à la fraction molaire B [ppb]. */
    function tau(B) {
        return C.TAU_ANS * Math.pow(B / C.REF_PPB, C.S);
    }

    /** F [Tg N/an] : source hors inventaire qu'exige l'air mesuré de 2025. */
    function sourceNonInventoriee() {
        const B = M.N2O * 1e9;
        return C.TGN_PAR_PPB * (C.TENDANCE_2025_PPB_AN + B / tau(B)) - window.EMISSIONS.MESUREE.N2O_KT * TGN_PAR_KT_N2O;
    }

    /** N₂O [ppb] à l'année an1, parti de `ppb` à l'année an0 (entières), sous les émissions de `bouton`. */
    function arrivee(ppb, an0, an1, bouton) {
        const F = sourceNonInventoriee();
        return window.BOITE.avancer(ppb, an0, an1, function (an) { return F + window.EMISSIONS.posee(bouton, 'N2O_KT', an) * TGN_PAR_KT_N2O; }, tau, C.TGN_PAR_PPB);
    }

    return { tau: tau, sourceNonInventoriee: sourceNonInventoriee, arrivee: arrivee };
})();
