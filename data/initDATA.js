// File: API_BILAN/data/initDATA.js - Initialisation DATA + window.DEFAULT (defaults uniques)
// Desc: En français, dans l'architecture, je suis la source unique des valeurs par défaut live interpolées
//       (window.DEFAULT.TUNING : baryByGroup / CLOUD_SW / H2O). Je clone ces defaults dans DATA['🎚️'] au chargement : DATA est ensuite la seule
//       référence live lue par la physique (tuning.js/applyTuningPayload écrit dedans via FINE_TUNING_BOUNDS × baryByGroup).
//       Les paramètres SOLVER (statiques, non interpolés) vivent dans window.CONFIG_COMPUTE (configTimeline.js),
//       pas dans DATA/DEFAULT.
// Version 1.31.0 — 📐 min∂ : six jauges neutres posées pour 2000 à 14,2 °C depuis 🚂 (demande de l'utilisateur), r213 § Étape 34.
// Version 1.30.0 — 📐 retouché (60 / 100 / 85), r213 § Étape 33.
// Version 1.29.0 — 📐 retouché par l'utilisateur (six jauges neutres), r213 § Étape 32.
// Version 1.28.0 — jauges par défaut : 📐, composantes 100/0/52/53/77/0 (décision de l'utilisateur, 19 décembre).
// Version 1.27.0 — jauges par défaut : composantes 100/55/38,5/38,5/53,5/59,5 (orange ≈ 14,25 °C en 2000).
// Version 1.26.0 — jauges par défaut : composantes 100/55/35/35/50/58 (14,2 °C en 2000 sur les états refaits).
// Version 1.25.0 — jauges par défaut : composantes 100/55/40/40/55/60 (14,2 °C en 2000) ; 🧮 compensation en commentaire.
// Version 1.24.0 — jauges par défaut : le réglage de 🧮 compensation, 📡 CERES y remet ; les réglages remplacés en commentaire.
// Version 1.23.0 — jauges par défaut : le réglage ajusté à la main par composantes (⚖️ 90 %), 📡 CERES y remet ; 🧮 compenser retiré.
// Version 1.22.0 — jauges par défaut : le réglage de 📡 calage CERES à 14,26 °C sur 📱.
// Version 1.21.0 — jauges par défaut : le réglage de l'utilisateur par les composantes (17 décembre, soir).
// Version 1.20.0 — humidité de surface 100 % (décision de l'utilisateur : côté qui baisse le réfléchi).
// Version 1.19.0 — famille PROFIL (λ, σ_I, latitude barocline, résidu σ₀).
// Version 1.18.0 — humidité de surface 0 %, T des enclumes 0 %, neige 100 % (décision de l'utilisateur).
// Version 1.17.0 — une jauge par paramètre (16 dans baryByGroup, familles dépliées par tuning.js).
// Version 1.15.0 — SUBTIL = l'exposant du sulfate seul (groupe OZONE retiré) ; jauges FROID 30 / CHAUD 55 / SUBTIL 80 inchangées.
// Date: [December 19, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.
// See https://commonsclause.com/ for full terms.
// ¬Ā (/nʌl nʌl eɪ/) (/nɔ̃ a ma.kʁɔ̃/) : ¬¬Aristotelicisme via UTF8.
// "La carte c'est le territoire, le territoire c'est le code."
// UTF8 est la sémantique pour CODE & UI

(function () {
    'use strict';

    // ============================================================================
    // window.DEFAULT — defaults uniques (source de clonage vers DATA['🎚️']).
    // Séparé en deux sous-objets :
    //   - DEFAULT.TUNING : valeurs scalaires live (copiées dans DATA['🎚️']).
    //   - DEFAULT.BOUNDS : plages {min, max, default, sens_threshold} pour interpolation UI
    //                      (pas dans DATA, lues directement par les panneaux).
    // ============================================================================
    window.DEFAULT = {};

    window.DEFAULT.TUNING = {
        // Jauge unique ATM : même % CLOUD_SW et SCIENCE (initDATA v1.0.9) — flou scientifique (titre visu).
        // v-2026-09-23 : 45 → 65 %. Les fourchettes du banc ayant été re-sourcées (PhanDA pour le
        // Phanérozoïque, GISTEMP+Jones pour le moderne), le barycentre est le levier LÉGITIME pour
        // recoller — c'est la jauge d'ignorance déclarée, et la déplacer À L'INTÉRIEUR de plages
        // mesurées n'est pas un calage sur le résultat. Convention : 100 % = valeur la plus
        // REFROIDISSANTE de chaque plage, 0 % = la plus réchauffante (vérifié au banc : 45 → 65 %
        // refroidit les 19 époques de 0,8 à 8,6 °C). Effet : 8 → 11 époques dans leur fourchette.
        // v-2026-09-23 (soir) : 65 → 60 %. Balayage 40–80 % au banc : 60 % minimise l'écart à 1800
        // et 2000 (RMS 0,08 °C aux milieux 13,5 / 14,4 °C, GISTEMP+Jones), sans perdre d'époque
        // dans sa fourchette (8/15 depuis la Sturtienne, contre 7/15 à 65 %).
        // v-2026-09-23 : 60 → 62 %. La correction de MODERN_REF_O2 (molaire → massique) réchauffe le
        // moderne de ~0,1 °C ; rebalayé 55–65 % par pas de 1 avec tictime : 62 % donne 1800 = 13,58 °C
        // et 2000 = 14,32 °C (RMS 0,083 °C), 8/15 époques dans leur fourchette depuis la Sturtienne.
        // v-2026-10-13 : 62 → 15 %. Le modèle a changé de physique (transfert solaire Lacis & Hansen, nuages bas
        // adiabatiques limités par la pluie + enclumes, fractions GEWEX). Les jauges ATM portent maintenant des
        // fourchettes MESURÉES (CDNC 40–89 cm⁻³, seuil de pluie 13–14 µm, exposant sulfate 0,11–0,29). Banc 15/20/25 %
        // sans CIA inventée : 15 % recolle 1800 (13,37 °C) et 2000 (14,36 °C), 11/21 époques dans leur fourchette.
        // v-2026-10-13 (soir) : jauges séparées (fine_tuning_bounds v1.6.x). Avec la spectroscopie complétée (raies de la
        // fenêtre, CO₂ 850–2500 cm⁻¹, CIA mesurée) : FROID 45 → 📱 15,8 / 🚂 14,7 ; FROID 55 → 📱 14,2 / 🚂 12,8.
        // FROID 50 entre les deux (attendu ≈ 📱 15,0 / 🚂 13,7).
        // FROID 50 / CHAUD 50 : milieu des plages mesurées, point de départ des explorations (2026-10-26, demande utilisateur ;
        // essai dans l'interface : 📱 14,49 °C, 14,4 mesurés).
        // FROID 61 / CHAUD 53 : réglage de hauteur du propriétaire (interface, 2025 à 14,9 °C par le clic depuis 2000).
        // FROID 60 (2026-11-18, après C39–C45) : chemin 1750 → 2025 à FROID 61 : 14,01 / 14,88 / 15,46 °C, forme juste (+1,45 K),
        // hauteur +0,55 K ; −0,47 K par point de FROID (balayage 61 → 50 : −5,2 K ; plus bas = plus de nuages bas = plus froid).
        // ⚠️ les commentaires ci-dessus datent d'une autre physique : leur sens n'est plus celui-ci.
        // FROID 30 / CHAUD 55 / SUBTIL 80 : chaînes ⚫ → 2025 contre la cyan figée. FROID règle le niveau d'ensemble (grossier,
        // 0,075 °C par point en 2000), CHAUD le niveau du présent (fin, +0,14 °C pour 10 points), en dernier. SUBTIL ne porte que
        // l'exposant du sulfate ; son test direct (Δln N_d 1850 → 2005–2015 de Bellouin et al. 2020, 0,05–0,17) contient toute la
        // jauge (0,11 à 60 %, 0,13 à 80 %) et ne la départage pas (config/fine_tuning_bounds.js, cible SULFATE_CCN_EXPONENT).
        // Chaîne à 30/55/80 avec les gaz halogénés (CO2/static/histoire/courbe_modele.js) : 1750 / 1875 / 1950 / 1975 / 2000 / 2025 à
        // 13,53 / 13,68 / 13,60 / 13,62 / 14,24 / 15,10 °C pour 14,16 et 14,94 °C mesurés en 2000 et 2025 ; industriel 1,09 °C pour
        // 1,13 ± 0,20 ; score 3,77. CHAUD 45 essayé avec eux (_sondes/r198_halogenes/chaine_F30C45S80_critere.txt) : score 4,02,
        // niveau 0,14 °C trop bas ; les jauges ne bougent pas.
        // Une jauge par paramètre (tuning.js) : les familles FROID / CHAUD / SUBTIL posent ici leurs paramètres d'un même %, puis
        // chaque paramètre de la matrice r201 hors famille à la position de sa valeur publiée (physics.js) dans sa fourchette
        // (config/fine_tuning_bounds.js) : le moteur est le même qu'avec les trois jauges seules. Au chargement, tuning.js déplie
        // les familles : baryByGroup ne porte plus ensuite qu'une clé par paramètre.
        // Décision de l'utilisateur (17 décembre) : trois jauges à leur borne, dans le sens qui réduit la compensation (moteur à
        // T mesurée : OLR 235,6 pour 240,1, réfléchi 104,2 pour 99,1 ; matrice r201) — humidité de surface à 100 % (0,77 : réfléchi
        // −1,09 W/m² ; tous ciels l'OLR ne bouge que de 0,05), T des enclumes à 0 % (228,9 K : plus d'OLR), neige propre à 100 % (0,80 : calottes moins
        // brillantes, le ciel clair polaire du moteur réfléchit trop).
        // Décision de l'utilisateur (17 décembre, soir) : le réglage de 📡 calage CERES (fenêtre Tuning) sur 📱 à 14,26 °C — les jauges
        // les plus près de CERES par zone, à l'écart de bilan au globe (−1,68 W/m² moteur − CERES à T mesurée) qui fait arriver le
        // calcul réel à 14,27 °C. Sonde à T mesurée (_sondes/r206_profil/compensation_convergence.out), moteur − CERES au globe :
        // réfléchi +2,60, OLR −1,01, OLR clair −2,07, réfléchi clair +0,11 ; 9 jauges en borne (physique manquante, règle 4).
        // Orange, états d'époque et magenta NON refaits : ils sont ceux de FROID 30 / CHAUD 55 / SUBTIL 80.
        // Décision de l'utilisateur (17 décembre, nuit) : le réglage par défaut est celui qu'il a ajusté à la main sur les composantes
        // (⚖️ 90 / 🧊 52 / 🌍 37 / 💧 36 / 🌩 50 / 🌀 55 %, acp_jauges.js CP_DEFAUT), relevé à l'écran et mesuré 14,31 °C au clic 📱 ; 📡 CERES y remet les jauges. Il remplace le calage par calculs réels (9 jauges en borne : 2 ici).
        // Décision de l'utilisateur (18 décembre) : le réglage par défaut est celui que rendait 🧮 compenser (c3a115b, rejoué sur la
        // matrice : les jauges les plus près de CERES dont le bilan linéaire, −1,555 W/m², donne 14,26 °C en 2000, rappelées vers le
        // réglage validé à la main) ; ses composantes projetées ⚖️ 100 / 🧊 54,8 / 🌍 37,2 / 💧 36,5 / 🌩 52,3 / 🌀 57,6 %
        // (acp_jauges.js CP_DEFAUT ; ⚖️ projeté à 100,9, en butée) ; 📡 CERES y remet. Le calage CERES par calculs réels y disait la
        // même chose mais demandait ⚖️ à 108 % (au-delà de la butée).
        // Décision de l'utilisateur (18 décembre, soir) : le défaut de 🧮 compensation donnait 13,8 °C au clic 📱 ; le réglage par
        // défaut devient les composantes ⚖️ 100 / 🧊 55 / 🌍 40 / 💧 40 / 🌩 55 / 🌀 60 % posées depuis lui (reste r gardé), 14,2 °C
        // à l'écran (acp_jauges.js CP_DEFAUT) ; 📡 CERES y remet. La colonne grise de Tuning garde les % de 🧮 compensation.
        // Décision de l'utilisateur (18 décembre, nuit) : composantes 100 / 55 / 38,5 / 38,5 / 53,5 / 59,5 % (acp_jauges.js CP_DEFAUT),
        // interpolées entre deux chaînes complètes pour l'orange à ≈ 14,25 °C en 2000 : 100/55/40/40/55/60 → 14,49 ;
        // 100/55/35/35/50/58 → 13,63 (_sondes/r209_chaine_35/). Le clic frise n'en rend qu'un tiers (14,2 à 35/35) : règle 8.
        // Réglages remplacés, gardés pour y revenir :
        //  - 100/55/35/35/50/58 (18 décembre, nuit), 14,2 °C au clic 📱, 13,63 dans la chaîne : CDNC_OCEAN_CM3 0, R_EFF_PLUIE 97.6,
        //    LWP_MER 43.2, H_CATABATIQUE_M 52, VENT_FOND_N_M_S 52, H2O_SURFACE_RH_01 1.5, SULFATE_CCN_EXPONENT 63.1,
        //    F_ADIABATIQUE_CONTINENT 88.1, R_EFF_GLACE 98.4, T_ENCLUME 4.3, F_POLAIRE_MER 60.8, K_MER 58.2, 🪩🍰🌳 83.8, 🪩🍰🌍 42.3,
        //    🪩🍰❄️ 58, 🪩🍰🌳❄️ 3.1, LAMBDA_HUMIDE 2.9, SIGMA_INTERFACE 3, LAT_BAROCLINE_DEG 6.9, MW_P_RESIDU 4.8 ;
        //  - 100/55/40/40/55/60 (18 décembre, soir), 14,19 °C au clic 📱 sur les états du 17, 14,59 sur les siens : CDNC_OCEAN_CM3 3.5,
        //    R_EFF_PLUIE 97.2, LWP_MER 44.4, H_CATABATIQUE_M 48.1, VENT_FOND_N_M_S 48.1, H2O_SURFACE_RH_01 4.9, SULFATE_CCN_EXPONENT 59.2,
        //    F_ADIABATIQUE_CONTINENT 93.7, R_EFF_GLACE 97, T_ENCLUME 9.4, F_POLAIRE_MER 57.4, K_MER 54.3, 🪩🍰🌳 82.4, 🪩🍰🌍 41.3,
        //    🪩🍰❄️ 62.5, 🪩🍰🌳❄️ 0, LAMBDA_HUMIDE 0, SIGMA_INTERFACE 0, LAT_BAROCLINE_DEG 10.1, MW_P_RESIDU 8.5 ;
        //  - 🧮 compensation (18 décembre), 13,8 °C au clic 📱 : CDNC_OCEAN_CM3 0.2, R_EFF_PLUIE 97.5, LWP_MER 43.7,
        //    H_CATABATIQUE_M 50.6, VENT_FOND_N_M_S 50.6, H2O_SURFACE_RH_01 2.1, SULFATE_CCN_EXPONENT 61.7, F_ADIABATIQUE_CONTINENT 90.1,
        //    R_EFF_GLACE 97.8, T_ENCLUME 5.9, F_POLAIRE_MER 59.7, K_MER 56.9, 🪩🍰🌳 82.6, 🪩🍰🌍 41.3, 🪩🍰❄️ 60.5, 🪩🍰🌳❄️ 0,
        //    LAMBDA_HUMIDE 1.7, SIGMA_INTERFACE 1.5, LAT_BAROCLINE_DEG 9.3, MW_P_RESIDU 5.1 (composantes 100/54,8/37,2/36,5/52,3/57,6) ;
        //  - défaut du 17 décembre (nuit), relevé à l'écran, 14,31 °C au clic 📱 : CDNC_OCEAN_CM3 0, R_EFF_PLUIE 97.0, LWP_MER 42.8,
        //    H_CATABATIQUE_M 51.2, VENT_FOND_N_M_S 51.2, H2O_SURFACE_RH_01 3.8, SULFATE_CCN_EXPONENT 62.3, F_ADIABATIQUE_CONTINENT 87.9,
        //    R_EFF_GLACE 97.2, T_ENCLUME 3.1, F_POLAIRE_MER 60.4, K_MER 57.6, 🪩🍰🌳 82.0, 🪩🍰🌍 40.8, 🪩🍰❄️ 62.6, 🪩🍰🌳❄️ 0.6,
        //    LAMBDA_HUMIDE 2.6, SIGMA_INTERFACE 2.3, LAT_BAROCLINE_DEG 11.8, MW_P_RESIDU 4.7 (composantes 90/52/37/36/50/55) ;
        //  - 📡 calage CERES par calculs réels (fdd61be), 14,27 °C au clic 📱 : CDNC_OCEAN_CM3 0, R_EFF_PLUIE 100, LWP_MER 27.17,
        //    H_CATABATIQUE_M 50, VENT_FOND_N_M_S 50, H2O_SURFACE_RH_01 0, SULFATE_CCN_EXPONENT 61.11, F_ADIABATIQUE_CONTINENT 100,
        //    R_EFF_GLACE 100, T_ENCLUME 0, F_POLAIRE_MER 83.31, K_MER 74.81, 🪩🍰🌳 100, 🪩🍰🌍 24.90, 🪩🍰❄️ 65.96, 🪩🍰🌳❄️ 0,
        //    LAMBDA_HUMIDE 0, SIGMA_INTERFACE 0, LAT_BAROCLINE_DEG 0, MW_P_RESIDU 0 (projection 108/52/36/32/48/57).
        // Décision de l'utilisateur (19 décembre) : le réglage par défaut est 📐 (acp_jauges.js JAUGES_PENTE), composantes
        // 100 / 0 / 52 / 53 / 77 / 0 % : clic d'époque 📱 14,19 °C, 🎢 de 📱 14,11 °C. 📡 CERES (98 / 55 / 36 / 36 / 54 / 58 %,
        // décision du même jour) est dans acp_jauges.js JAUGES_CERES, que le bouton 📡 pose.
        // 22 décembre, demande de l'utilisateur (2000 à 14,2 °C depuis 🚂) : λ humide, σ interface 39,5 ; forêt neige 53,2 ; nuages pôles 86,3 ; catabatique, vent
        // Summit 61,1 (jauges neutres sur 📡 et 📐, demo/js/influence_jauges.js) ; r213 § Étapes 32–34.
        baryByGroup: { CDNC_OCEAN_CM3: 0, R_EFF_PLUIE: 85.14, LWP_MER: 34.33, H_CATABATIQUE_M: 61.1, VENT_FOND_N_M_S: 61.1,
            H2O_SURFACE_RH_01: 4.44, SULFATE_CCN_EXPONENT: 51.1, F_ADIABATIQUE_CONTINENT: 77.2, R_EFF_GLACE: 75.39, T_ENCLUME: 2.48,
            F_POLAIRE_MER: 86.3, K_MER: 48.68,
            '🪩🍰🌳': 74.35, '🪩🍰🌍': 38.64, '🪩🍰❄️': 93.01, '🪩🍰🌳❄️': 53.2,
            LAMBDA_HUMIDE: 39.5, SIGMA_INTERFACE: 39.5, LAT_BAROCLINE_DEG: 76.63, MW_P_RESIDU: 0 },

        // Nuages SW : nombre de gouttes, seuil de pluie, fractions, exposant sulfate (jauges mesurées).
        // Une constante par ligne, son UNITÉ entre crochets en tête du commentaire : la page
        // 🔎 Paramètres (CO2/scripts/params_doc/generate.py) la lit là et REFUSE d'écrire si elle manque.
        CLOUD_SW: {
            // CCN_BASE, CCN_O2_WEIGHT, BIOMASS_GAIN, ANTHRO_RISE_* / ANTHRO_DECAY_*, MODERN_REF_O2, MODERN_REF_FOREST
            // retirés le 2026-10-13 avec le « proxy CCN » O₂ × biomasse × anthropique (sans physique : l'O₂ n'est pas un
            // CCN). Le rapport de CCN n'est plus que la loi sulfate mesurée (calculations_albedo.js → rapportCCN).
            // SULFATE_BOOST_SCALE / SULFATE_BOOST_MAX supprimés (2026-09-22) : le facteur linéaire
            // et son plafond posé à la main sont remplacés par la loi de puissance mesurée de
            // McCoy 2018 (aerosols/sulfate_ccn.js). Une loi de puissance sature toute seule.
            SULFATE_CCN_EXPONENT: 0.29,      // [sans dimension (exposant de McCoy 2018)] valeur d'amorce, réinterpolée par tuning.js au chargement
            // Nombre de gouttes des nuages sur OCÉAN, Terre actuelle — jauge de FINE_TUNING_BOUNDS (Bennartz 2007, MODIS :
            // 40–89 cm⁻³ sur les océans éloignés). Lu par le profil nuageux (radiative/calculations.js, EARTH.NUAGES).
            // v-2026-10-12 : remplace PRESSURE_FACTOR_MAX, OXIDATION_*, OPTICAL_EFF_BASE, OXIDATION_SOFT_*,
            // CLOUD_FRACTION_BASE / _INDEX_GAIN / _MAX — la fraction est mesurée, la réflectance calculée.
            CDNC_OCEAN_CM3: 89,              // [cm⁻³] valeur d'amorce, réinterpolée par tuning.js au chargement
            // Rayon effectif d'initiation de la pluie (sommet des nuages bas) — jauge mesurée 13–14 µm.
            R_EFF_PLUIE: 14e-6,              // [m] valeur d'amorce, réinterpolée par tuning.js au chargement
            // Eau liquide moyenne des nuages bas marins — jauge 58–72 g/m² sans mesure climatologique (❔) : la table 2 de Wood &
            // Hartmann 2006 ne donne que 4 scènes d'exemple MODIS, 59–92 g/m² (config/fine_tuning_bounds.js).
            LWP_MER: 65e-3                   // [kg/m²] valeur d'amorce, réinterpolée par tuning.js au chargement
        },

        // Note : paramètres SOLVER (tolérance, caps, FIRST_SEARCH_STEP_CAP_K, DELTA_T_ACCELERATION_DAYS) →
        // window.CONFIG_COMPUTE dans configTimeline.js. Statiques, pas interpolés → pas dans DATA/DEFAULT.

        // RADIATIVE (H2O_EDS_SCALE) retiré le 2026-10-13 : le multiplicateur de κ_H₂O n'a plus d'objet (fine_tuning_bounds v1.5.1).
        // Humidité relative de surface (ex-EARTH.H2O_SURFACE_RH_01) — jauge CHAUD ; interpolée par tuning.js.
        H2O: {
            H2O_SURFACE_RH_01: 0.735         // [Pa/Pa (humidité relative e/e_sat)]
        },
        // Profondeur de la couche du vent de pente au-dessus de la glace (Ball 1960 ; physics/calottes.js, colonne) — jauge CHAUD ;
        // interpolée par tuning.js.
        GLACE: {
            H_CATABATIQUE_M: 300,            // [m] valeur d'amorce, réinterpolée par tuning.js au chargement
            VENT_FOND_N_M_S: 4.5             // [m/s] vent de fond au sommet des calottes du nord (Summit), réinterpolé par tuning.js
        }
    };

    // ============================================================================
    // Création DATA depuis KEYS (dico.js) + clone DEFAULT.TUNING dans DATA['🎚️'].
    // ============================================================================
    // Les groupes de DATA à leur état VIERGE (KEYS + jauges par défaut) : DATA au chargement, et l'état d'où part un clic frise
    // (CLICS.frise), pour qu'il ne dépende d'aucun clic précédent.
    function donneesVierges() {
        var KEYS = window.KEYS;
        var DATA = {};
        var categoryKey, category, keysArray, fullKey;
        for (categoryKey in KEYS) {
            category = KEYS[categoryKey];
            DATA[categoryKey] = {};
            keysArray = Array.isArray(category) ? category : Object.values(category);
            for (fullKey of keysArray) {
                if (fullKey.startsWith('🔘')) {
                    DATA[categoryKey][fullKey] = false;
                } else if (fullKey.includes('⚧')) {
                    DATA[categoryKey][fullKey] = '';
                } else if (fullKey.includes('☯')) {
                    DATA[categoryKey][fullKey] = 0;
                } else {
                    DATA[categoryKey][fullKey] = 0.0;
                }
            }
        }


        // Calottes : posées par CLICS.frise (config de l'époque, puis son état initial EPOCH.🚩 — physics/calottes.js). null d'ici là : un calcul lancé
        // sans clic frise crashe à la lecture au lieu de partir d'un état inventé.
        DATA['🗻']['🍰🗻🧊'] = null;
        DATA['🗻']['🧮🍰🗻🧊'] = null;   // posé par MERIDIEN.resoudre à chaque itération
        DATA['🗻']['🔺📏🗻🧊'] = null;   // socle des calottes, posé avec elles (CALOTTES.depuisConfig)
        DATA['🗻']['🧮🔺📏🗻🧊'] = null;   // posé par MERIDIEN.resoudre à chaque itération
        DATA['🗻']['📿🗻🧊'] = null;       // sommets des calottes, posés avec elles (CALOTTES.depuisConfig)
        DATA['🗻']['🧮📿🗻🧊'] = null;     // posé par MERIDIEN.resoudre à chaque itération
        DATA['🗻']['⚖️🗻🧊'] = null;       // masse des calottes portées, posée avec elles
        DATA['🗻']['🧮⚖️🗻🧊'] = null;     // masse des calottes du pas
        DATA['🗻']['🧮🪩🗻🧊'] = null;     // albédo annuel des calottes du pas, par bande (physics/meridien.js)
        DATA['🗻']['🍰🗻🌳'] = null;       // forêt des bandes, posée à chaque itération du bilan méridien (ALBEDO.poserForet)
        DATA['🧮']['🌡️🎱'] = null;         // T₂ du profil méridien, posé au clic frise (physics/meridien.js)
        DATA['🧮']['🌡️🎱〰️'] = null;      // reste du profil méridien hors P₂ [K] aux 120 cellules de MERIDIEN.GRILLE (x = sin φ de −1 à 1), posé au clic frise
        DATA['🧮']['🌊〰️'] = null;         // transport océanique vers le nord aux 121 bords de MERIDIEN.GRILLE [W/m² par unité de x], posé par le profil
        DATA['🧮']['🌡️🌊'] = null;         // T de l'océan profond : celle de l'état initial de l'époque (CLICS.frise, EPOCH.🚩), sinon posée à la fin du premier calcul
        DATA['🧮']['🌡️⏮'] = null;          // T de surface à la fin du calcul précédent (début du clic), posée par avancerOceanProfond
        DATA['📜']['🔘🔬'] = null;         // précision demandée sur T (K), posée par api.prepare (config.precisionK)
        DATA['📜']['🔺🍰🧯'] = null;      // écart des gaz halogénés à leur mesure, par gaz : posé à l'entrée dans une époque (CLICS, HALOGENES.ecartNul)
        DATA['📜']['🧫'] = null;           // biosphère marine du clic, posée à chaque calcul (getEpochDateConfig, convergence/compute.js)
        // Glace saisonnière des bandes ({ N_pol, S_pol, N_mid, S_mid, N_trop, S_trop } × { terre, mer }) et sa part d’énergie réfléchie,
        // posées par EARTH.glaceSaisonniere à chaque itération du bilan méridien ; son albédo effectif, posé par calculateAlbedo (null
        // sans glace saisonnière).
        DATA['🪩']['🍰📅🧊'] = null;
        DATA['🪩']['🍰☀️🧊'] = null;
        DATA['🪩']['🍰☀️🪩🧊'] = null;
        DATA['🪩']['🍰☀️🧊〰️'] = null;    // les mêmes, latitude par latitude (SAISONS.points de chaque bande), au m² de terre et de mer
        DATA['🪩']['🍰☀️🪩🧊〰️'] = null;
        DATA['🪩']['🍰📅🧊〰️'] = null;     // part de l'année sous la glace × concentration, de la mer de chaque latitude   // part de l'énergie solaire réfléchie par la glace saisonnière, par bande (EARTH.glaceSaisonniere)
        DATA['🪩']['🧮🪩🍰🧊'] = null;

        // DATA['🎚️'] = deep clone de DEFAULT.TUNING (source live de la physique).
        // Copie indépendante : modifier DATA['🎚️'] n'affecte pas DEFAULT (qui reste la graine).
        DATA['🎚️'] = JSON.parse(JSON.stringify(window.DEFAULT.TUNING));

        // Réservoir océan (cycle CO2) : non présent dans KEYS, on l'initialise ici.
        DATA['🌊'] = { '⚖️🌊🏭': 0 };

        // Flags runtime (anim plot) : hors dico KEYS — 🔘🎞 = false au boot (crash-first : objet toujours présent).
        DATA['🔘'] = { '🔘🎞': false, '🔘🔬': 0 };   // 🔘🔬 : précision demandée par la page [K] (CO2 ui/precision.js), 0 = la plus fine
        return DATA;
    }
    window.DONNEES_VIERGES = donneesVierges;
    var DATA = donneesVierges();
    // DATA['📅'] = l'ÉPOQUE courante, TIMELINE[DATA['📜']['👉']] : un accesseur, ni copie ni groupe de clés ; non énumérable,
    // JSON.stringify(DATA) ne l'emporte pas. Personne ne l'écrit (l'époque se pose par 📜👉, CLICS) : toute écriture crashe, que
    // l'écrivain soit en mode strict ou non.
    Object.defineProperty(DATA, '📅', {
        enumerable: false,
        get: function () {
            var E = window.TIMELINE[DATA['📜']['👉']];
            if (E === undefined) throw new Error("[DATA] DATA['📅'] : aucune époque à DATA['📜']['👉'] = " + DATA['📜']['👉'] + ' (clic frise ou CLICS.passer d\'abord)');
            return E;
        },
        set: function () {
            throw new Error("[DATA] DATA['📅'] est l'époque TIMELINE[📜👉] (accesseur) : on ne l'écrit pas, on pose 📜👉");
        }
    });

    window.DATA = DATA;

    // ============================================================================
    // window.UI_STATE — flags contrôlés par l'UI (toggles utilisateur, options).
    // ============================================================================
    window.UI_STATE = {};
    // Toggles modules physiques activables par l'utilisateur (checkboxes panel).
    window.UI_STATE.waterVaporEnabled = true;
    window.UI_STATE.methaneEnabled = true;
    // Flags UI divers (debug).
    window.UI_STATE.FPSalert = 25;     // seuil sous lequel updateFluxLabels est skippé
    // ?debugAPI=1 (ou true) : logs groupés du moteur (api.js, calculations_flux.js).
    var debugParam = new URLSearchParams(window.location.search).get('debugAPI');
    window.UI_STATE.debugAPI = (debugParam === '1' || debugParam === 'true');

    window.DEBUG_SYNC_PANELS = false;
    window.DEBUG_CONVERGENCE_BINS = false;
    window.DEBUG_TIMELINE_HIDDEN = false;

    // ============================================================================
    // window.SYNC_STATE — état d'exécution partagé avec les pages hôtes (époque affichée, mode animation,
    // calcul en cours). Créé ICI et nulle part ailleurs : avant, chaque hôte fournissait le sien (l'iframe scie
    // de CO2 l'oubliait). window.ABORT_COMPUTE : interruption demandée par l'interface.
    // ============================================================================
    window.SYNC_STATE = {
        epochId: '⚫',
        animEnabled: false,
        ticTime: 0,
        calculationInProgress: false,
        hotePret: false,   // l'hôte (CO2/index) a fini son init (loader_panels.initAfterLoad) : il peut calculer
        lastRunRequestSource: 'unknown',
        runningCompute: null
    };
    window.ABORT_COMPUTE = false;

    // ============================================================================
    // window.RUNTIME_STATE — état live d'exécution (calculs en cours, mesures, caches).
    // ============================================================================
    window.RUNTIME_STATE = {};
    // Convergence / calcul
    window.RUNTIME_STATE.calculationConverged = false;
    window.RUNTIME_STATE.calculationTimeouts = [];
    // Spectral
    window.RUNTIME_STATE.spectralConverged = false;
    window.RUNTIME_STATE.spectralPrecisionTarget = null;
    window.RUNTIME_STATE.showSpectralBackground = false;
    // H2O live (recalculés à chaque cycle)
    window.RUNTIME_STATE.h2oVaporPercent = 0;
    window.RUNTIME_STATE.h2oIceFractionFromCalculation = 0;
    // Époque courante
    window.RUNTIME_STATE.currentEpochName = null;
    // Mesure FPS (live, mise à jour par Three.js loop)
    window.RUNTIME_STATE.fps = 60;
    // T0 numérique (dernier T0 calculé, partagé plot/organigramme)
    window.RUNTIME_STATE.T0_num = 0;
    // Bonus volcan H2O (flag run-specific)
    window.RUNTIME_STATE.volcanoH2OBonus = 0;
})();
