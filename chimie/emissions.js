// File: API_BILAN/chimie/emissions.js
// Desc: Ce que POSE un bouton de 📱 après 2025 : l'émission anthropique de son scénario (config/scenarios_futur.js : CO2_GT
//       [GtCO₂/an], CH4_MT [Mt CH₄/an], N2O_KT [kt N₂O/an], SO2_MT [Mt SO₂/an], et chaque gaz halogéné sous son nom [kt/an]),
//       linéaire entre les années publiées, RACCORDÉE à l'émission mesurée de 2025. Seul endroit où ce raccord est écrit ; lu
//       par les bilans de masse (sinks_ch4.js, sinks_n2o.js, halogenes.js), par le sulfate et le CO₂ de la tranche
//       (convergence/clics.js) et par les infobulles.
//       Raccord par convergence (une des trois méthodes d'harmonisation des scénarios, Gidden et al. 2019, § 2.3) :
//           r        = émission mesurée de 2025 / émission publiée du scénario en 2025
//           posée(t) = publiée(t) × [ 1 + (r − 1) × max(0 ; 1 − (t − 2025) / (AN_RETOUR − 2025)) ]
//       En 2025 le bouton émet ce qui est mesuré ; à partir de AN_RETOUR il EST le scénario publié. ❔ AN_RETOUR = 2050 (la fin du
//       premier clic) : un choix, pas une valeur publiée.
// Réf : Gidden et al. 2019, Geosci. Model Dev. 12:1443 ; Meinshausen et al. 2020, Geosci. Model Dev. 13:3571 — doc/equation.html#eq-scenarios-emissions
// Version 1.8.0 — ⚗ de 2300 à 2325 : l'air à 0 ppm de CO₂ (co2Clic airGt, airAZero), plus d'émission humaine de CH₄, N₂O ni gaz halogénés ; soufre tenu à 2300.
// Version 1.7.0 — co2Clic : la science de ⚗ double son retrait à chaque clic de science qui en suit un (état, pas date).
// Version 1.6.0 — 🌐 : CO₂ jamais sous 1 GtCO₂/an (le retrait de 2075–2100 de SSP1-2.6 passe à ⚗ SSP0 ; choix de l'utilisateur).
// Version 1.5.0 — ⚗ SSP0 : son CHEMIN (⛽ → 🏡 → 🌈 → 🌐), puis sa BASE (🌐) moins RETRAIT_CO2_GT_AN de CO₂ (choix de l'utilisateur).
// Version 1.4.0 — gaz de l'EESC absents du transfert (CH₃CCl₃, halons, CH₃Br, CH₃Cl) ; raccord nul d'un gaz que le scénario n'émet plus : leur émission posée comme celle des autres.
// Version 1.3.0 — 🏡 SSP4-6.0 : l'émission de 2100 + 5 %.
// Version 1.2.0 — CO₂ après 2100 : règle des quatre boutons, à la place de l'extension publiée (qui tombe à 0 en 2250).
// Version 1.1.0 — gaz halogénés (émission mesurée de 2025 : celle qu'exige l'air, HALOGENES.emissionMesuree).
// Date: [December 16, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
'use strict';

window.EMISSIONS = (function () {
    const S = window.SCENARIOS_FUTUR, M = window.MESURES_2025;
    const AN_RETOUR = 2050;   // [an] le scénario publié est rejoint
    const HALOGENES = window.HALOGENES.noms;   // gaz du transfert et gaz de l'EESC seul (chimie/halogenes.js)
    /** Émission mesurée de S.AN, dans l'unité publiée de chaque grandeur (inventaires : config/configTimeline.js MESURES_2025,
     *  config/scenarios_futur.js INVENTAIRE ; gaz halogénés, sans inventaire : l'émission qu'exige l'air mesuré). */
    const MESUREE = { CO2_GT: M.CO2_GT_AN, CH4_MT: S.INVENTAIRE.CH4_MT, N2O_KT: S.INVENTAIRE.N2O_KT, SO2_MT: M.SO2_MT_AN };
    HALOGENES.forEach(function (nom) { MESUREE[nom] = window.HALOGENES.emissionMesuree(nom); });

    // ❔ CO₂ après 2100 : les SSP s'arrêtent en 2100 et l'extension publiée (Meinshausen 2020) n'est qu'une convention, qui ramène
    // l'émission à 0 en 2250 : un choix de l'utilisateur la remplace (17 décembre). 🌐 : 1 GtCO₂/an ; 🌈 : l'émission de 2100 tenue ;
    // 🏡 : celle de 2100 + 5 % ; ⛽ : celle de 2100 + 10 % ; 🛢 : celle de 2100 + 20 %. Constant de 2100 à 2300 ; les autres gaz gardent l'extension publiée.
    // ❔ 🌐 : jamais sous 1 GtCO₂/an, avant 2100 aussi (22 décembre) — SSP1-2.6 publié retire de l'air 150 GtCO₂ de 2075 à 2100 ;
    // ce retrait est le scénario ⚗ SSP0, 🌐 en reste à 25 GtCO₂ par clic de 25 ans. Plancher = la règle de 🌐 après 2100.
    const PLANCHER_GT = { '🌐': 1 };
    const APRES_2100 = { '🌐': { GT: 1 }, '🌈': { FACTEUR: 1 }, '🏡': { FACTEUR: 1.05 }, '⛽': { FACTEUR: 1.1 }, '🛢': { FACTEUR: 1.2 } };
    const AN_FIN_SSP = 2100;   // [an]

    /** Bouton dont ⚗ SSP0 suit les émissions à l'année `an` : le dernier pas de son CHEMIN commencé (config/scenarios_futur.js). */
    function pasDuChemin(bouton, an) {
        const C = S.BOUTONS[bouton].CHEMIN;
        let i = 0;
        while (i + 1 < C.length && C[i + 1][0] <= an) i++;
        return C[i][1];
    }

    /** Émission publiée du scénario de `bouton` à l'année `an` (réelle), dans l'unité publiée : linéaire entre les NOEUDS
     *  (scénario publié seulement : ⚗ n'en a pas, posee le résout). */
    function publiee(bouton, grandeur, an) {
        if (grandeur === 'CO2_GT' && an > AN_FIN_SSP) {
            const R = APRES_2100[bouton];
            return 'GT' in R ? R.GT : R.FACTEUR * publiee(bouton, grandeur, AN_FIN_SSP);
        }
        const N = S.NOEUDS, V = S.EMISSIONS[bouton][grandeur];
        if (an < N[0] || an > N[N.length - 1]) throw new Error('[EMISSIONS] ' + an + ' hors des années publiées (' + N[0] + '–' + N[N.length - 1] + ')');
        let i = 0;
        while (N[i + 1] < an) i++;
        const v = V[i] + (an - N[i]) / (N[i + 1] - N[i]) * (V[i + 1] - V[i]);
        return grandeur === 'CO2_GT' && bouton in PLANCHER_GT ? Math.max(v, PLANCHER_GT[bouton]) : v;
    }

    /** r : émission mesurée de S.AN / émission publiée du scénario cette année-là. Un scénario qui n'émet déjà plus ce gaz (CH₃CCl₃,
     *  publié à 0 dans les cinq) n'a rien à raccorder : r = 1, le bouton n'en émet pas (le reste mesuré de l'air décroît). */
    function rapport(bouton, grandeur) {
        const p = publiee(bouton, grandeur, S.AN);
        return p === 0 ? 1 : MESUREE[grandeur] / p;
    }

    /** Émission POSÉE par le bouton à l'année `an` : la publiée × le facteur de convergence. ⚗ SSP0 (choix de l'utilisateur, pas un
     *  scénario publié) : celle du bouton de son CHEMIN à cette année-là ; à son dernier pas (⚗ lui-même), celle de sa BASE moins
     *  RETRAIT_CO2_GT_AN de CO₂ (100 GtCO₂ par clic de 25 ans). */
    function posee(bouton, grandeur, an) {
        if ('CHEMIN' in S.BOUTONS[bouton]) {
            const pas = pasDuChemin(bouton, an), B = S.BOUTONS[bouton];
            if (pas !== bouton) return posee(pas, grandeur, an);
            // ❔ après AN_AIR (2300, dernière année publiée ; ⚗ seul va jusqu'en 2325) : plus aucune émission humaine de CH₄, de N₂O
            // ni de gaz halogénés (choix de l'utilisateur : forcer la boule de neige) ; le soufre, qui refroidit, tenu à 2300.
            const N = S.NOEUDS[S.NOEUDS.length - 1];
            if (an > B.AN_AIR && grandeur !== 'CO2_GT' && grandeur !== 'SO2_MT') return 0;
            return posee(B.BASE, grandeur, Math.min(an, N)) - (grandeur === 'CO2_GT' ? B.RETRAIT_CO2_GT_AN : 0);
        }
        return publiee(bouton, grandeur, an) * (1 + (rapport(bouton, grandeur) - 1) * Math.max(0, 1 - (an - S.AN) / (AN_RETOUR - S.AN)));
    }

    /** CO₂ émis [GtCO₂] par un CLIC du bouton de an0 à an1, selon l'ÉTAT (le clic d'avant : sa clé cleAvant, son CO₂ gtAvant [GtCO₂]).
     *  Seule différence avec co2Tranche : la science en boucle de ⚗ SSP0 (dernier pas de son CHEMIN). Son premier clic retire
     *  ce que dit co2Tranche (🌐 moins 100 Gt : −75 Gt) ; chaque clic de science qui suit un clic de science seul retire
     *  FACTEUR_SCIENCE fois le précédent (× 2 : −75, −150, −300 Gt…). Choix de l'utilisateur, déclaré : la technique se
     *  développe tant qu'on la joue, et repart de −75 Gt après tout autre clic.
     *  À partir de AN_AIR (2300) le doublement retirerait plus que tout le CO₂ de l'air (airGt [GtCO₂], au début du clic) : le
     *  clic retire ce que l'air porte, étalé sur sa durée, et ce que l'océan rend pendant ce temps est retiré à la fin
     *  (airAZero, convergence/clics.js) : l'air finit à 0 ppm. */
    function co2Clic(bouton, an0, an1, cleAvant, gtAvant, airGt) {
        const B = S.BOUTONS[bouton];
        if (!('CHEMIN' in B) || pasDuChemin(bouton, an0) !== bouton) return co2Tranche(bouton, an0, an1);
        if (airAZero(bouton, an0)) return -airGt;
        const scienceAvant = cleAvant === bouton && pasDuChemin(bouton, an0 - (an1 - an0)) === bouton;
        return scienceAvant ? B.FACTEUR_SCIENCE * gtAvant : co2Tranche(bouton, an0, an1);
    }

    /** Le clic de `bouton` qui part de an0 laisse-t-il l'air à 0 ppm de CO₂ ? ⚗ SSP0 après AN_AIR (choix de l'utilisateur). */
    function airAZero(bouton, an0) {
        return 'AN_AIR' in S.BOUTONS[bouton] && an0 >= S.BOUTONS[bouton].AN_AIR;
    }

    /** CO₂ émis [GtCO₂] de l'année an0 à l'année an1 (entières) : un trapèze par année civile de l'émission posée. Signé : un
     *  scénario qui retire du CO₂ de l'air rend une tranche négative. */
    function co2Tranche(bouton, an0, an1) {
        let gt = 0;
        for (let an = an0; an < an1; an++) gt += (posee(bouton, 'CO2_GT', an) + posee(bouton, 'CO2_GT', an + 1)) / 2;
        return gt;
    }

    // Au chargement : les bilans de masse (chimie/boite.js) et la charge de sulfate ne valent que pour une source positive. Seul
    // le CO₂ peut être négatif, et il ne passe pas par eux.
    Object.keys(S.BOUTONS).forEach(function (bouton) {
        ['CH4_MT', 'N2O_KT', 'SO2_MT'].concat(HALOGENES).forEach(function (grandeur) {
            for (let an = S.AN; an <= S.NOEUDS[S.NOEUDS.length - 1]; an++) {
                if (!(posee(bouton, grandeur, an) >= 0 && posee(bouton, grandeur, an) < Infinity)) throw new Error('[EMISSIONS] ' + bouton + ' ' + grandeur + ' ' + an + ' : émission posée ' + posee(bouton, grandeur, an));
            }
        });
    });

    return { AN_RETOUR: AN_RETOUR, MESUREE: MESUREE, publiee: publiee, rapport: rapport, posee: posee, co2Tranche: co2Tranche, co2Clic: co2Clic, airAZero: airAZero };
})();
