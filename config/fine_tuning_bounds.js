// File: API_BILAN/config/fine_tuning_bounds.js - Bornes de fine-tuning min/max
// Desc: En français, dans l'architecture, je définis les bornes d'essais (min, moyenne, max) pour calibrer sans sortir des plages visées.
// Version 1.8.1
// - v1.8.1 (2026-11-29): source de LWP_MER : 4 scènes d'exemple de Wood & Hartmann 2006, aucune moyenne climatologique (❔).
// Date: [November 29, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.
// See https://commonsclause.com/ for full terms.
// ¬Ā (/nʌl nʌl eɪ/) (/nɔ̃ a ma.kʁɔ̃/) : ¬¬Aristotelicisme via UTF8.
// "La carte c'est le territoire, le territoire c'est le code."
// UTF8 est la sémantique pour CODE & UI

window.FINE_TUNING_BOUNDS = {
    // ── JAUGES (v1.6.0, 2026-10-13) : le barycentre unique ATM est éclaté. Avec la nouvelle physique des nuages, ses
    // paramètres n'allaient plus tous dans le même sens (banc : 📱 14,4 °C à 15 %, 15,8 à 0 %, −67 à 80 %, 7 à 82 %).
    // Classement MESURÉ (bilan net à la température graine de 📱 🚂 🪸 ⛄ 🦕 🐊 « hysteresis 2 », chaque paramètre de sa
    // borne basse à sa borne haute, les autres à 50 %) :
    //   FROID  — refroidit TOUJOURS (sauf ⛄, sans nuage liquide) : CDNC (−7 à −12 W/m²), seuil de pluie (−4 à −8),
    //            fraction de nuages bas (−5 à −8 ; +3 sur ⛄, nuages au-dessus de la glace) ;
    //   CHAUD  — réchauffe TOUJOURS : fraction de nuages hauts (+2 à +5), humidité de surface (+1 à +1,8 depuis le retrait
    //            du facteur « Iris » ; avant, son signe changeait selon l'époque — artefact) ;
    //   SUBTIL — le signe dépend de l'époque : exposant sulfate (0 sur 📱, +0,8 à +1,5 avant l'industrie).
    // Convention (v1.7.0, 2026-10-13, demande de l'utilisateur) : FROID et CHAUD vont dans le même sens que le climat —
    // 100 % = la valeur la plus RÉCHAUFFANTE de chaque plage (🔺). Avant : 100 % = la plus refroidissante. Bornes inversées,
    // valeurs à 50 % inchangées (milieu des plages).
    // SUBTIL : 100 % = borne haute de chaque plage (pas de sens unique).
    // `explication` et `mesure` sont affichées par les pages scientifique et banc (pas par la visu).
    jauges: {
        FROID: { logo: '☁️', titre: 'nuages bas : gouttes, épaisseur, eau, fraction',
            explication: 'Paramètres qui refroidissent TOUJOURS quand ils augmentent : plus de gouttes (nuages plus brillants, '
                + 'Twomey), seuil de pluie plus grand (nuages bas continentaux plus épais), plus d\'eau dans les nuages bas marins, plus de nuages bas. 100 % = valeurs les plus CHAUDES '
                + '(moins de gouttes, seuil 13 µm, 58 g/m² d\'eau marine, 0,36 de nuages bas) : monter la jauge réchauffe.',
            mesure: 'Bilan net à la graine, borne basse → haute (W/m²) : CDNC −10 à −11 ; seuil de pluie −5 à −6 ; nuages bas −5 à −6 '
                + '(+3 sur ⛄ : nuages au-dessus de la glace). Jauge entière 0 → 100 % : +10 (🦠) à +21 (📱) W/m².' },
        CHAUD: { logo: '🌥', titre: 'nuages hauts et humidité',
            explication: 'Nuages hauts (enclumes, cirrus : froids, ils piègent l\'infrarouge plus qu\'ils ne réfléchissent) et humidité '
                + 'relative de surface (plus de vapeur) : réchauffent TOUJOURS. 100 % = valeurs les plus CHAUDES (0,37 ; 0,77) : '
                + 'monter la jauge réchauffe.',
            mesure: 'Bilan net à la graine, borne basse → haute : nuages hauts 0,29 → 0,37 : +2 à +5 W/m² ; humidité 0,70 → 0,77 : '
                + '+1 à +1,8. (Avant le retrait du facteur « Iris », l\'humidité changeait de signe selon l\'époque : artefact.)' },
        SUBTIL: { logo: '🔀', titre: 'exposants d\'époque (sulfate, ozone) : effet incertain suivant le contexte',
            explication: 'Deux exposants rapportés à l\'état actuel, donc sans effet sur 📱 : a de la loi gouttes ∝ (masse de sulfate)^a, '
                + 'qui réchauffe une époque moins chargée en sulfate qu\'aujourd\'hui et refroidirait une époque plus chargée ; k de la '
                + 'colonne d\'ozone ∝ (pO₂/PAL)^k, qui refroidit une époque pauvre en O₂ et réchauffe une époque riche. 100 % = bornes hautes.',
            mesure: 'Bilan net à la graine, sulfate 0,11 → 0,29 : 0 sur 📱, +0,8 à +1,5 W/m² avant l\'industrie ; ozone 0,07 → 0,23 : 0 sur 📱.' }
    },
    targets: [
        // CLOUD_FRACTION_BASE [0,17 ; 0,23], CLOUD_FRACTION_INDEX_GAIN [0,08 ; 0,14], OPTICAL_EFF_BASE [1,00 ; 1,20]
        // RETIRÉS (v1.5.0) : trois plages posées à la main (« calibration interne », « ajustement interne »,
        // « centrage moderne ») pour une « fraction optique » qui mélangeait couverture et réflectance. La couverture est
        // MESURÉE (King et al. 2013, EARTH.NUAGES.F_OCEAN / F_CONTINENT), la réflectance CALCULÉE (deux-flux sur le
        // condensat du profil). Ce qui reste inconnu, et mesuré dans une fourchette : le nombre de gouttes.
        {
            group: 'CLOUD_SW',
            key: 'CDNC_OCEAN_CM3',
            baryGroup: 'FROID',
            // Nombre de gouttes des nuages bas sur océan, Terre actuelle. Bennartz 2007 (JGR 112:D02201), MODIS Aqua :
            // 64–89 cm⁻³ (hémisphère nord) et 40–67 cm⁻³ (hémisphère sud) sur les océans éloignés → [40 ; 89].
            // Plus de gouttes = gouttes plus petites (Martin et al. 1994) = nuage plus épais optiquement = plus froid :
            // 100 % = 40 (le plus chaud). Le continent (200 cm⁻³, Gultepe & Isaac 2004) et le rapport CCN de l'époque sont ailleurs.
            min: 89,
            max: 40,
            default: 64.5,
            unit: 'cm⁻³',
            note: 'nombre de gouttes des nuages bas marins (Terre actuelle)',
            source: 'Bennartz 2007 JGR 112:D02201 (MODIS Aqua) : 64–89 cm⁻³ HN, 40–67 cm⁻³ HS, océans éloignés.',
            effect: 'negative',
            biblio_ref: 'CDNC_OCEAN_CM3'
        },
        // OPTICAL_EFF_CCN_GAIN RETIRÉ (v1.3.14) — la sensibilité de l'albédo nuageux aux CCN ne se
        // règle pas, elle se CALCULE : Twomey (1991) donne ΔA/[A(1−A)] = Δ(ln N)/3, donc un gain de
        // (1−A)/3 lu sur l'albédo nuageux du modèle. Appliqué dans calculations_albedo.js.
        // L'ancienne valeur 0,45 sur une base 1,10 donnait 0,409 contre 0,193 : 2,1× trop. Et la
        // forme était linéaire en (ccn_ratio − 1) quand Twomey est logarithmique — équivalent près
        // de 1, faux partout ailleurs. Même traitement que TEMP_FACTOR_REF_K en son temps :
        // une grandeur qu'on sait calculer n'a rien à faire dans le barycentre.
        {
            group: 'CLOUD_SW',
            key: 'R_EFF_PLUIE',
            baryGroup: 'FROID',
            // Rayon effectif des gouttes au sommet d'un nuage quand la pluie chaude s'y déclenche : il fixe l'épaisseur
            // des nuages bas (radiative/calculations.js : LWC_pluie = (4π/3) ρ_w k N r³). MESURÉ, dans une fourchette :
            // 13 µm (Braga et al. 2021, ACP 21:14079, avions sur l'Amazonie et l'Atlantique tropical) à 14 µm
            // (Rosenfeld & Gutman 1994 ; Freud & Rosenfeld 2012). Plus grand = nuages plus épais = plus froid : 100 % (le plus chaud) = 13.
            min: 14e-6,
            max: 13e-6,
            default: 13.5e-6,
            unit: 'm',
            note: 'rayon effectif d\'initiation de la pluie chaude (sommet des nuages bas)',
            source: 'Braga et al. 2021 ACP 21:14079 (13 µm) ; Rosenfeld & Gutman 1994 Atmos. Res. 34:259 ; Freud & Rosenfeld 2012 GRL 39:L12803 (14 µm).',
            effect: 'negative',
            biblio_ref: 'R_EFF_PLUIE'
        },
        {
            group: 'CLOUD_SW',
            key: 'LWP_MER',
            baryGroup: 'FROID',
            // Eau liquide MOYENNE des nuages bas marins (radiative/solaire.js, profondeurs). ❔ Aucune mesure climatologique : la
            // table 2 de Wood & Hartmann 2006 (J. Climate 19:1748, doi:10.1175/JCLI3702.1) décrit les 4 scènes d'exemple MODIS de
            // 256 km de leur fig. 2 — LWP 59, 64, 85 et 92 g/m², moyennés sur les pixels nuageux (LWP > 5 g/m²), Pacifique NE et
            // SE, août–octobre 2000 ; la fourchette 58–72 g/m² n'est pas dans l'article. Ce qu'il mesure et que le moteur prend :
            // la forme exponentielle de l'eau dans une scène. Le seuil de pluie (14 µm) marque le début de la bruine, pas le
            // sommet d'un stratocumulus, qui monte jusqu'à l'inversion : l'eau de la scène ne suit pas le seuil.
            // Plus d'eau = nuages plus épais = plus froid : 100 % (le plus chaud) = 58 g/m².
            min: 72e-3,
            max: 58e-3,
            default: 65e-3,
            unit: 'kg/m²',
            note: 'eau liquide moyenne des nuages bas marins',
            source: '❔ sans mesure climatologique — Wood & Hartmann 2006 J. Climate 19:1748, table 2 : 4 scènes d\'exemple MODIS de 256 km, LWP 59–92 g/m² (pixels nuageux ; Pacifique NE et SE, août–octobre 2000).',
            effect: 'negative',
            biblio_ref: 'LWP_MER'
        },
        {
            group: 'CLOUD_SW',
            key: 'F_BAS',
            baryGroup: 'FROID',
            // Fraction de nuages BAS (vue en colonne, nuages masqués compris) : 0,41 ± 0,05 (Stubenrauch et al. 2024,
            // Surv. Geophys. 45:1999, CloudSat-CALIPSO + ISCCP corrigé). Plus de nuages bas = plus froid : 100 % (le plus chaud) = 0,36.
            min: 0.46,
            max: 0.36,
            default: 0.41,
            unit: 'm²/m²',
            note: 'fraction de nuages bas (en colonne)',
            source: 'Stubenrauch et al. 2024 Surv. Geophys. 45:1999 : CAL_col 0,41 ± 0,05.',
            effect: 'negative',
            biblio_ref: 'F_BAS'
        },
        {
            group: 'CLOUD_SW',
            key: 'F_HAUT',
            baryGroup: 'CHAUD',
            // Fraction de nuages HAUTS : 0,29 (capteurs passifs, ISCCP corrigé) à 0,37 (lidar CALIPSO, cirrus fins compris)
            // (Stubenrauch et al. 2024 §3.1). Plus de nuages hauts = plus chaud : 100 % (le plus chaud) = 0,37.
            min: 0.29,
            max: 0.37,
            default: 0.33,
            unit: 'm²/m²',
            note: 'fraction de nuages hauts (enclumes, cirrus)',
            source: 'Stubenrauch et al. 2024 Surv. Geophys. 45:1999 : CAH 0,29 (ISCCP-CVL) – 0,37 (CALIPSO-ST_top).',
            effect: 'positive',
            biblio_ref: 'F_HAUT'
        },
        {
            group: 'H2O',
            key: 'H2O_SURFACE_RH_01',
            baryGroup: 'CHAUD',
            // Humidité relative de surface, moyenne globale : 0,70–0,75 (ERA5) ; 0,77 dans le profil observé de Manabe &
            // Wetherald 1967. Plus d'humidité = plus chaud sur toutes les époques testées : 100 % (le plus chaud) = 0,77.
            min: 0.70,
            max: 0.77,
            default: 0.735,
            unit: 'Pa/Pa',
            note: 'humidité relative de surface',
            source: 'ERA5 (0,70–0,75) ; Manabe & Wetherald 1967 J. Atmos. Sci. 24:241 (0,77).',
            effect: 'positive',
            biblio_ref: 'H2O_SURFACE_RH_01'
        },
        {
            group: 'CLOUD_SW',
            key: 'SULFATE_CCN_EXPONENT',
            baryGroup: 'SUBTIL',
            // REMPLACE SULFATE_BOOST_SCALE [300,700] ET SULFATE_BOOST_MAX [0.20,0.45] (v1.3.15).
            // Les deux étaient des nombres inventés : « gain sulfate proxy » et « garde-fou numérique,
            // pas une grandeur mesurée », de l'aveu de leur propre champ `source`. Et tous deux
            // mesurés SANS EFFET au banc (0,00 °C d'écart entre leurs extrêmes).
            //
            // Ils sont remplacés par UN paramètre, qui est l'exposant a de la loi publiée
            //     CDNC / CDNC_ref = (m_SO₄ / m_ref)^a          Boucher & Lohmann 1995 ; McCoy 2018
            // appliquée dans calculations_albedo.js via AEROSOL.sulfateCcnRatio().
            //
            // Cette plage-ci est MESURÉE, pas posée : McCoy et al. 2018 (ACP 18:2035, Table 1) calent
            // la loi sur 19 régions — CDNC de MODIS, sulfate de MERRA2, 2003-2015, validés contre
            // campagnes aéroportées. Médiane 0,22, quartiles [0,11 ; 0,29], plage complète
            // [−0,02 ; 0,44]. La jauge décrit donc une dispersion RÉGIONALE OBSERVÉE : c'est le seul
            // cas du barycentre où les bornes viennent d'un tableau de mesures.
            // Quartiles retenus plutôt que la plage complète : les extrêmes (dont un exposant négatif)
            // sont des régions où le sulfate n'est pas le contrôle dominant du CDNC.
            //
            // Pas de direction de refroidissement affichable : elle dépend de l'époque. Sur 📱, plus de
            // sulfate qu'à la référence → a plus grand = plus de CCN = plus froid ; sur toute époque
            // pré-industrielle, MOINS de sulfate que la référence → a plus grand = moins de CCN = plus
            // chaud. Un « cools » unique serait faux la moitié du temps.
            min: 0.11,
            max: 0.29,
            default: 0.22,
            unit: 'exposant',
            note: 'exposant a de CDNC ∝ (masse SO₄)^a — dispersion sur 19 régions',
            source: 'McCoy et al. 2018 ACP 18:2035, Table 1 : médiane 0,22, quartiles [0,11 ; 0,29], plage [−0,02 ; 0,44]. Forme de Boucher & Lohmann 1995 Tellus B 47:281.',
            effect: 'epoch-dependent',
            biblio_ref: 'SULFATE_CCN_EXPONENT'
        },
        {
            group: 'OZONE',
            key: 'O3_O2_EXPONENT',
            baryGroup: 'SUBTIL',
            // Exposant k de la colonne d'ozone (pO₂/PAL)^k (radiative/solaire.js, colonneOzone). Les modèles 3D publiés ne
            // s'accordent pas entre 0,4 et 1 PAL (l'O₂ du Paléozoïque) ; exposant équivalent à 0,5 PAL lu sur leurs tables :
            // SOCOL-AERv2 (Józefiak et al. 2023 : 304/319 à 10 % d'O₂) → 0,07 ; WACCM6 (Cooke et al. 2022, R. Soc. Open Sci.
            // 9:211165 : 238/279 à 0,5 PAL) → 0,23. Segura et al. 2003 (1D, 1 % → 100 % PAL) : 0,19, dans la plage.
            // Sans effet sur 📱 (pO₂ = PAL) ; plus grand = moins d'ozone sous 1 PAL (plus froid), plus au-dessus (plus chaud).
            min: 0.07,
            max: 0.23,
            default: 0.15,
            unit: 'exposant',
            note: 'exposant k de la colonne d\'ozone ∝ (pO₂/PAL)^k — désaccord des modèles 3D publiés',
            source: 'Józefiak et al. 2023 (SOCOL-AERv2) : 0,07 ; Cooke et al. 2022 R. Soc. Open Sci. 9:211165 (WACCM6) : 0,23 ; Segura et al. 2003 Astrobiology 3:689 : 0,19.',
            effect: 'epoch-dependent',
            biblio_ref: 'O3_O2_EXPONENT'
        }
        // TEMP_FACTOR_REF_K retiré : remplacé dans calculations_albedo.js par la
        // partition de phase Hu & Stamnes (1993). Plus de borne arbitraire sur T.
        // H2O_EDS_SCALE [1,00 ; 0,60] RETIRÉ (v1.5.1, 2026-10-13) : il remplaçait trois physiques absentes — continuum
        // (Roberts 1976, codé le 2026-10-12), profil d'humidité (Manabe & Wetherald, codé le 2026-10-13) et
        // recouvrement des raies CO₂/H₂O (automatique : les κ sont sommés par longueur d'onde). Avec le facteur de
        // diffusivité, le ciel clair à 288 K vaut 268,5 W/m² sans lui (CERES 266–269). Un multiplicateur à 1 ne
        // porte plus rien : il quitte le code.
    ]
};
