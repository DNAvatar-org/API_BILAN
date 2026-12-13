// File: API_BILAN/config/model_tuning_biblio.js - Bibliographie et impact des reglages
// Desc: En francais, dans l'architecture, je documente les coefficients de tuning, leurs sources et leur effet thermique signe.
// Version 1.0.6
// - v1.0.6 (2026-11-29): LWP_MER sans mesure climatologique (table 2 de Wood & Hartmann 2006 = 4 scènes d'exemple).
// Date: [November 29, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.
// See https://commonsclause.com/ for full terms.
// ¬Ā (/nʌl nʌl eɪ/) (/nɔ̃ a ma.kʁɔ̃/) : ¬¬Aristotelicisme via UTF8.
// "La carte c'est le territoire, le territoire c'est le code."
// UTF8 est la sémantique pour CODE & UI

window.TUNING_BIBLIO = {
    CLOUD_SW: {
        // CLOUD_FRACTION_BASE, CLOUD_FRACTION_INDEX_GAIN, OPTICAL_EFF_BASE retirés (2026-10-12) : la fraction nuageuse
        // est mesurée (King et al. 2013), la réflectance calculée depuis le condensat (EARTH.NUAGES, physics.js).
        CDNC_OCEAN_CM3: {
            value: 64.5,
            source: "Bennartz 2007 JGR 112:D02201 — nombre de gouttes des nuages bas marins par MODIS (Aqua, 2,5 ans) : 64-89 cm-3 (HN) et 40-67 cm-3 (HS) sur les oceans eloignes.",
            effect_on_warming_when_increased: "negative"
        },
        R_EFF_PLUIE: {
            value: 13.5e-6,
            source: "Braga et al. 2021 ACP 21:14079 (13 um) ; Rosenfeld & Gutman 1994 ; Freud & Rosenfeld 2012 (14 um) — rayon effectif d'initiation de la pluie chaude.",
            effect_on_warming_when_increased: "negative"
        },
        LWP_MER: {
            value: 65e-3,
            source: "Sans mesure climatologique (extrapole) — Wood & Hartmann 2006 J. Climate 19:1748, doi:10.1175/JCLI3702.1, table 2 : 4 scenes d'exemple MODIS de 256 km, LWP 59, 64, 85 et 92 g/m2 (pixels nuageux, LWP > 5 g/m2 ; Pacifique NE et SE, aout-octobre 2000). La fourchette 58-72 g/m2 n'est pas dans l'article ; il mesure la forme exponentielle de l'eau dans une scene.",
            effect_on_warming_when_increased: "negative"
        },
        H_CATABATIQUE_M: {
            value: 300,
            source: "Profondeur de la couche du vent de pente (Ball 1960, Antarctic Meteorology, Pergamon, 9-16 ; Parish & Bromwich 1987 Nature 328:51 ; Connolley 1996 Int. J. Climatol. 16:1333) : ~100 a ~500 m sur l'Antarctique.",
            effect_on_warming_when_increased: "positive"
        },
        VENT_FOND_N_M_S: {
            value: 4.5,
            source: "Vent moyen annuel au sommet du Groenland (Summit, 72,6 N, 3216 m ; pente nulle) : Steffen & Box 2001 JGR 106:33951 (GC-Net) ; van den Broeke et al. 2008 : 4-5 m/s.",
            effect_on_warming_when_increased: "positive"
        },
        TAU_OPAQUE_LIDAR: {
            value: 4,
            source: "Guzman et al. 2017 JGR 122:1066 — altitude d'opacite du lidar CALIPSO (z_opaque) : extinction a tau visible 3 a 5. Inversion des fractions de nuages vues d'en haut par CALIPSO-GOCCP 2010 (Chepfer et al. 2010) en fractions reelles par zone.",
            effect_on_warming_when_increased: "positive"
        },
        SULFATE_CCN_EXPONENT: {
            value: 0.22,
            source: "McCoy et al. 2018 ACP 18:2035 Table 1 — exposant a de CDNC proportionnel a (masse SO4)^a, mesure sur 19 regions : mediane 0.22, quartiles [0.11 , 0.29]. Forme : Boucher & Lohmann 1995 Tellus B 47:281.",
            effect_on_warming_when_increased: "epoch_dependent"
        },
        O3_O2_EXPONENT: {
            value: 0.19,
            source: "Colonne d'ozone proportionnelle a (pO2/PAL)^k. Exposants de 1 a 0,1 PAL (Ji et al. 2023, R. Soc. Open Sci. 10:230056, table 1) : 1D 0,080 ; Segura et al. 2003 Astrobiology 3:689 : 0,068 ; ROCKE-3D 0,082 ; WACCM6 (Cooke et al. 2022, R. Soc. Open Sci. 9:211165) 0,218 ; SOCOL-AERv2 (Jozefiak et al. 2023) ~0,07.",
            effect_on_warming_when_increased: "epoch_dependent"
        }
        // SULFATE_BOOST_SCALE (500, « proxy sulfate interne ») et SULFATE_BOOST_MAX (0.35, « borne
        // numerique de securite ») retires 2026-09-22 : deux nombres inventes, mesures sans aucun
        // effet au banc, remplaces par la loi de puissance ci-dessus. Voir doc/archive/DIAGNOSTIC_SULFATES_CCN.md.
        // TEMP_FACTOR_REF_K (et MIN/MAX) retirés v1.0.2 : partition de phase Hu & Stamnes (1993) ; depuis
        // 2026-10-12 elle porte sur chaque couche du profil nuageux (radiative/calculations.js).
    },
    SOLVER: {
        MAX_SEARCH_STEP_K: {
            value: 100,
            source: "Choix numerique solveur Search",
            effect_on_warming_when_increased: "neutral_on_physics"
        },
        MAX_SEARCH_STEP_LARGE_K: {
            value: 150,
            source: "Choix numerique solveur Search (grands deltas)",
            effect_on_warming_when_increased: "neutral_on_physics"
        },
        LARGE_DELTA_FACTOR: {
            value: 10,
            source: "Seuil de bascule vers cap large du pas Search",
            effect_on_warming_when_increased: "neutral_on_physics"
        }
    }
};
