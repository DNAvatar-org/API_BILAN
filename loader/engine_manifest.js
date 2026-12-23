// File: API_BILAN/loader/engine_manifest.js
// Desc: LA liste des scripts du moteur, dans l'ordre des dépendances. Référence unique : toute page qui fait
//       tourner le moteur (index CO2, iframes scie / hystérésis / search, banc époques, scie démo, banc headless)
//       le charge par API_BILAN/loader/loader.js, qui lit cette liste. Avant, chaque page recopiait sa propre
//       liste (7 copies divergentes : event_bus.js manquait au banc, model_tuning.js vide traînait dans CO2…).
//       Chemins relatifs à API_BILAN/.
// Version 1.0.16
// - v1.0.16 (2026-12-23): data/hitran_lines.js (raies des cinq gaz lues dans hitran_lines_<gaz>.zip) au lieu des cinq .js.
// - v1.0.15 (2026-12-20): data/eesc.js (remontée de l'ozone stratosphérique avec la baisse du chlore et du brome).
// - v1.0.14 (2026-12-16): chimie/halogenes.js avant chimie/emissions.js (l'émission mesurée de 2025 des gaz halogénés en sort).
// - v1.0.13 (2026-12-16): data/halogenes.js et chimie/halogenes.js (gaz halogénés dans le transfert infrarouge).
// - v1.0.12 (2026-12-16): convergence/journal.js (journal des étapes d'un calcul).
// - v1.0.11 (2026-12-15): config/scenarios_futur.js et chimie/ (émissions des boutons de 📱, bilans de masse du CH₄ et du N₂O).
// - v1.0.10 (2026-12-10): config/etats_chaine.js (état initial des époques : celui où la chaîne de clics y arrive).
// - v1.0.9 (2026-10-27): physics/saisons.js (cycle annuel calculé des terres et des mers, diagnostic du bilan méridien).
// - v1.0.8 (2026-10-26): orbite La2004 (astronomie_la04.js) à la place des tables de Berger & Loutre 1991.
// Date: [December 16, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan

'use strict';

window.ENGINE_SCRIPTS = [
    'config/model_tuning_biblio.js',
    'config/clics_cyan.js',      // séquences de clics des époques de la courbe cyan (CO2/scripts/histoire/clics_cyan.py)
    'config/etats_chaine.js',    // état initial des époques (graine et 🚩) : l'arrivée de la chaîne de clics (CO2/scripts/bench_headless/etats_chaine.py)
    'config/scenarios_futur.js', // émissions publiées des scénarios des boutons de 📱 après 2025 (CO2/scripts/futur/scenarios_futur.py)
    'config/configTimeline.js',
    '../CO2/static/histoire/litterature.js',   // la courbe cyan : fourchette tC, graine de ⚫ (accesseurs de configTimeline)
    '../CO2/static/histoire/point_modele.js',  // un point des courbes du modèle d'Histoire (banc headless, banc de l'index)
    '../CO2/static/astronomie_la04.js',        // table La2004 (Laskar et al. 2004) de l'orbite, lue par astronomie.js
    '../CO2/static/astronomie.js',             // leur calcul : orbite et insolation journalière à une date
    'data/alphabet.js',
    'data/episteme.js',     // liens épistémiques 🧭 / 🛠 (référence → valeur, avec statut) ; après l'alphabet
    'data/dico.js',
    'data/initDATA.js',
    'config/fine_tuning_bounds.js',
    'physics/physics.js',
    'tuning.js',
    'geology/interieur.js',
    'physics/orbite.js',     // orbite à la date courante (Milankovitch) : ε, e, anomalie d'insolation — après l'intérieur (âges)
    'convergence/journal.js',
    'convergence/compute.js',
    'convergence/clics.js',
    'data/hitran_lines.js',     // raies HITRAN des cinq gaz, lues dans data/hitran_lines_<gaz>.zip (binaire compressé)
    'data/k_melange.js',        // k-distribution du mélange CH₄ + H₂O + N₂O de la bande 1150–1450 cm⁻¹ (raies HITRAN locales, r135)
    'data/hitran_tips.js',      // fonctions de partition TIPS 2021, lues par hitran.js
    'data/cia_CO2_CO2.js',
    'data/halogenes.js',
    'data/eesc.js',             // chlore stratosphérique équivalent : facteurs de Newman 2007, gaz de l'EESC hors transfert, zéro de 1964–1980        // gaz halogénés : fractions molaires par année (NOAA) et sections efficaces de laboratoire (AER)
    'data/mtckd_h2o.js',        // continuum de la vapeur d'eau MT_CKD 4.3 (AER)
    'data/ozone_afgl.js',       // forme verticale de l'ozone (AFGL 1986, atmosphère standard)
    'spectroscopy/hitran.js',
    // Avant le pool : publie la source du worker pour le repli blob: (pages ouvertes en file://).
    'workers/spectral_slice_worker.js',
    'workers/worker_pool.js',
    'physics/climate.js',
    'atmosphere/calculations_atm.js',
    'aerosols/sulfate_ccn.js',
    'albedo/calculations_albedo.js',
    'geology/calculations_geology.js',
    'h2o/calculations_h2o.js',
    'ocean/sinks_ocean.js',
    'land/sinks_land.js',
    'chimie/halogenes.js',      // gaz halogénés : fractions de la date, bilan de masse après 2025, table d'absorption du mélange
    'chimie/emissions.js',      // ce que pose un bouton de 📱 après 2025 : l'émission de son scénario, raccordée à celle de 2025
    'chimie/boite.js',          // bilan de masse d'un gaz bien mélangé (intégration seule)
    'chimie/sinks_ch4.js',      // CH₄ : source hors inventaire et durée de vie
    'chimie/sinks_n2o.js',      // N₂O : idem
    'co2/calculations_co2.js',
    'radiative/calculations.js',
    'radiative/solaire.js',
    'radiative/nuages_isccp.js',   // simulateur ISCCP (nuages vus d'en haut) : diagnostic seul
    'data/isccp_h_2010.js',        // sa référence mesurée (ISCCP-H 2010) ; ses classes de nuages hauts : une entrée (solaire.js)
    'data/controles_mesures.js',   // contrôles 🎯 de la Terre actuelle (CERES EBAF, eau précipitable) : jamais lus par le calcul
    'data/paleogeo_zones.js',   // paléogéographie zonale (PaleoDEM Scotese & Wright 2018), lue par physics/calottes.js
    'data/gpcp_precipitation.js', // précipitation mesurée par latitude, terre et mer (GPCP v2.3), lue par physics/calottes.js
    'data/trenberth_caron_oht.js', // transport océanique mesuré par latitude (Trenberth & Caron 2001), lu par physics/meridien.js
    'physics/calottes.js',      // calottes continentales (profil plastique + bilan de masse)
    'physics/saisons.js',       // cycle annuel calculé des terres et des mers par bande (North 1981) : diagnostic de meridien.js
    'physics/meridien.js',   // bilan méridien (North 1981) : utilise SOLAIRE.albedoMu, lu par calculations_albedo
    'convergence/calculations_flux.js',
    'api.js'
];
