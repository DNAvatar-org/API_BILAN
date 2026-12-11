// File: API_BILAN/data/controles_mesures.js
// Desc: CONTRÔLES 🎯 de la Terre actuelle : des mesures, jamais des entrées du calcul. La sonde « contrôles 📱 »
//       (CO2/scripts/bench_headless/sondes/controles.js) imprime le modèle en face de chacune. Chaque valeur porte sa source,
//       sa période, son statut (alphabet : 📡 mesure directe, 💻 simulation ou réanalyse) et ce qu'elle mesure EXACTEMENT.
// Version 1.1.0 — ciel clair de la région totale : la valeur de CERES (Ed4.1, table 2-1) remplace celle de Kato et al. 2013.
// Date: [December 11, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
'use strict';

window.CONTROLES_MESURES = {
    // ─── Flux au sommet de l'atmosphère, moyennes globales annuelles [W/m²] ────────────────────────────────────────────────
    // CERES EBAF Ed4.0, juillet 2005 – juin 2015, « with constraint » (Loeb et al. 2018, J. Climate 31:895, table 5) : flux
    // SW et LW ajustés dans leurs incertitudes pour que le net vaille 0,71 ± 0,10 W/m² (contenu de chaleur de l'océan,
    // Johnson et al. 2016). Incertitude régionale mensuelle 1σ : 2,5–3 W/m² tous ciels, 4,5–6 W/m² ciel clair (même article) ;
    // incertitude des moyennes globales elles-mêmes : non donnée dans cette table (❔).
    ceres: {
        statut: '📡',               // surévalué : produit DÉRIVÉ de radiances (modèles angulaires empiriques, cycle diurne
                                    // modélisé), puis ajusté par la contrainte de net — pas une mesure directe au sens de l'alphabet
        source: 'Loeb et al. 2018, J. Climate 31:895, table 5 (EBAF Ed4.0, with constraint)',
        periode: '2005-07 – 2015-06',
        solaire: 340.0,
        olr: 240.1,                 // LW tous ciels
        swReflechi: 99.1,           // SW tous ciels → albédo planétaire 99,1/340,0 = 0,291
        net: 0.71,                  // IMPOSÉ par la contrainte, pas mesuré par CERES : contenu de chaleur de l'océan (Johnson
                                    // et al. 2016), ± 0,10 (95 %), incertitude jugée basse par la source (0,2–0,4 ailleurs)
        olrClair: 268.1,            // LW ciel clair : zones SANS nuages seulement (voir correction plus bas)
        swClair: 53.3,              // SW ciel clair → albédo du ciel clair 0,157
        creLW: 27.9,                // effet des nuages LW = olrClair − olr
        creSW: -45.8,               // effet des nuages SW
        creNet: -17.9
    },
    // Un modèle calcule son ciel clair en retirant les nuages de TOUTES les colonnes, nuageuses comprises, plus humides que les
    // zones claires que voit le satellite : son OLR clair est plus bas. CERES publie depuis l'édition 4.1 ce ciel clair de la
    // RÉGION TOTALE (ajustement ΔC, calculé par transfert radiatif sur les profils de la réanalyse) : 265,9 W/m² en LW pour
    // 268,1 sans ajustement (−2,2), 53,8 pour 53,3 en SW (+0,5) — la même définition que le ciel clair du moteur. À AJOUTER aux
    // valeurs CERES avant de les comparer au modèle (olrClair 265,9, swClair 53,8 ; creLW 25,7, creSW −45,3). Avant : Kato et
    // al. 2013 (−1,25 et +0,24), une estimation antérieure au produit.
    cielClairModele: {
        statut: '💻',
        source: 'CERES EBAF Ed4.1 Data Quality Summary V3 (2021), table 2-1, juillet 2005 – juin 2015 (_donnees_brutes/ceres_ebaf_dqs/)',
        dOlrClair: -2.2,
        dSwClair: 0.5
    },

    // ─── Eau précipitable, moyenne globale [kg/m²] ──────────────────────────────────────────────────────────────────────────
    // Masse de vapeur de l'atmosphère, réanalyse ERA-40 (Trenberth & Smith 2005, J. Climate 18:864) : 1,25 × 10¹⁶ kg ± 0,1 dans le
    // manuscrit, 1,27 × 10¹⁶ kg dans le résumé — version publiée non lue (❔ sur le dernier chiffre). Rapportée à la surface du
    // globe 4π (6 371 km)² = 5,10 × 10¹⁴ m² : 24,5 – 24,9 kg/m², ± 2. 💻 : une réanalyse assimile des mesures dans un modèle.
    eauPrecipitable: {
        statut: '💻',
        source: 'Trenberth & Smith 2005, J. Climate 18:864 (ERA-40)',
        min: 24.5,
        max: 24.9,
        incertitude: 2.0
    }
};
