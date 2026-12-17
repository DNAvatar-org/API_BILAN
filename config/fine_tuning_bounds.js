// File: API_BILAN/config/fine_tuning_bounds.js - Bornes de fine-tuning min/max
// Desc: En français, dans l'architecture, je définis les bornes d'essais (min, moyenne, max) pour calibrer sans sortir des plages visées.
// Version 1.14.0 — famille PROFIL : λ (O'Gorman 2011), σ_I, latitude barocline, résidu σ₀ de Manabe ; 🩹 par jauge (compensation).
// Version 1.13.0 — chaque cible : lien (DOI de la source, vérifié sur Crossref) et equation (LaTeX, la loi qui la lit).
// Version 1.12.0 — une jauge par paramètre (DATA['🎚️'].baryByGroup[clé]) ; `jauges` = familles (FROID, CHAUD, SUBTIL, NUAGES, SURFACE),
//   raccourcis qui posent tous leurs paramètres ; 9 paramètres de la matrice r201 ajoutés (EARTH.NUAGES, EARTH['🪩🍰']).
// Date: [December 17, 2026]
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
    //   SUBTIL — le signe dépend de la date : exposant du sulfate, rapporté à 2000 (nul en 2000, +0,8 à +1,5 avant l'industrie).
    // Convention (v1.7.0, 2026-10-13, demande de l'utilisateur) : FROID et CHAUD vont dans le même sens que le climat —
    // 100 % = la valeur la plus RÉCHAUFFANTE de chaque plage (🔺). Avant : 100 % = la plus refroidissante. Bornes inversées,
    // valeurs à 50 % inchangées (milieu des plages).
    // SUBTIL : 100 % = borne haute de la plage (pas de sens unique). Une jauge, UN paramètre : elle ne se juge que sur le test
    // direct de l'exposant (Δln N_d de 1850 à 2005–2015, forçage du sulfate à température fixe), jamais sur une pente de la chaîne.
    // `explication` et `mesure` sont affichées par les pages scientifique et banc (pas par la visu).
    jauges: {
        FROID: { logo: '☁️', titre: 'nuages bas : gouttes, épaisseur, eau, fraction',
            explication: 'Paramètres qui refroidissent TOUJOURS quand ils augmentent : plus de gouttes (nuages plus brillants, '
                + 'Twomey), seuil de pluie plus grand (nuages bas continentaux plus épais), plus d\'eau dans les nuages bas marins (stratocumulus, cumulus d\'alizé). '
                + '100 % = valeurs les plus CHAUDES (moins de gouttes, seuil 13 µm, 58 g/m² d\'eau marine, 37 g/m² aux alizés) : monter la jauge réchauffe.',
            mesure: 'Bilan net à la graine, borne basse → haute (W/m²) : CDNC −10 à −11 ; seuil de pluie −5 à −6 ; eau des alizés '
                + '63 → 37 g/m² : +2,4 K à 📱. Jauge entière 0 → 100 % : +10 (🦠) à +21 (📱) W/m².' },
        CHAUD: { logo: '🌥', titre: 'humidité de surface et vent sur les calottes',
            explication: 'Humidité relative de surface (plus de vapeur), profondeur de la couche du vent catabatique et vent de fond '
                + 'sur les calottes du nord (plus de vent, moins d\'inversion, glace plus chaude) : réchauffent TOUJOURS. 100 % = valeurs '
                + 'les plus CHAUDES (0,77 ; 500 m ; 5 m/s) : monter la jauge réchauffe.',
            mesure: 'Bilan net à la graine, borne basse → haute : humidité 0,70 → 0,77 : +1 à +1,8 W/m² ; couche catabatique et vent de '
                + 'fond : sur les calottes seulement.' },
        SUBTIL: { logo: '🔀', titre: 'exposant du sulfate : effet suivant la charge de l\'époque',
            explication: 'Exposant a de la loi gouttes ∝ (masse de sulfate)^a, rapportée à la charge de l\'an 2000 : sans effet au clic '
                + '2000, il réchauffe toute date moins chargée en sulfate (le passé préindustriel, 2025) et refroidirait une date plus '
                + 'chargée. 100 % = borne haute (0,29). Son test direct ne départage pas la jauge : avec le panache industriel sur un quart '
                + 'du globe, la hausse du nombre de gouttes de 1850 à 2005–2015 vaut Δln N_d = 0,11 à 60 % (a = 0,218) et 0,13 à 80 % '
                + '(a = 0,254), pour 0,05 à 0,17 mesurés.',
            mesure: 'Bilan net à la graine, sulfate 0,11 → 0,29 : 0 en 2000, +0,8 à +1,5 W/m² avant l\'industrie.' },
        NUAGES: { logo: '🌫', titre: 'nuages continentaux, glace, enclumes, pôles, couverture',
            explication: 'Paramètres de nuages de la matrice de sensibilité qui vivent dans EARTH.NUAGES. Chacun a son sens propre '
                + '(100 % = valeur la plus chaude) ; la pente de Klein n\'agit pas à 📱.',
            mesure: 'Matrice r201, bilan net à 📱 épinglé, borne basse → haute (W/m²) : f_ad continental −4,02 ; cristaux +1,22 ; '
                + 'T enclume −2,08 ; nuages polaires +0,08 ; Klein 0.' },
        SURFACE: { logo: '🪩', titre: 'albédos de surface mesurés',
            explication: 'Albédos de la forêt, du sol végétal, de la neige propre et de la forêt enneigée (EARTH[\'🪩🍰\']). '
                + '100 % = l\'albédo le plus sombre (le plus chaud).',
            mesure: 'Matrice r201, bilan net à 📱 épinglé, borne basse → haute (W/m²) : forêt −0,90 ; sol −0,96 ; neige −1,14 ; '
                + 'forêt enneigée −0,19.' },
        PROFIL: { logo: '〰️', titre: 'profil de la troposphère et de sa vapeur',
            explication: 'Nombres des lois du profil hors tropiques (Held 1982, Stone 1978, O\'Gorman 2011, Schneider & Walker 2006) '
                + 'et de la vapeur en altitude (Manabe & Wetherald 1967). Seul λ a une fourchette mesurée ; les trois autres ont une '
                + 'fourchette IMPOSÉE, faute de source. 100 % = le côté le plus chaud.',
            mesure: 'Sonde r206 (_sondes/r206_profil/), 📱 à T mesurée, borne basse → haute (W/m²) : λ net −0,17 ; σ_I −0,19 ; '
                + 'latitude −1,28 ; résidu −0,93 — tous par l\'OLR.' }
    },
    targets: [
        // CLOUD_FRACTION_BASE [0,17 ; 0,23], CLOUD_FRACTION_INDEX_GAIN [0,08 ; 0,14], OPTICAL_EFF_BASE [1,00 ; 1,20]
        // RETIRÉS (v1.5.0) : trois plages posées à la main pour une « fraction optique » qui mélangeait couverture et réflectance.
        // La couverture est MESURÉE (fractions par zone CALIPSO-GOCCP et Stubenrauch 2024, EARTH.NUAGES), la réflectance CALCULÉE
        // (deux-flux sur le condensat du profil). Ce qui reste inconnu, et mesuré dans une fourchette : le nombre de gouttes.
        {
            group: 'CLOUD_SW',
            key: 'CDNC_OCEAN_CM3',
            lien: 'https://doi.org/10.1029/2006JD007547',
            equation: 'r_e = \\left(\\frac{3\\,\\mathrm{LWC}}{4\\pi\\rho_w k N}\\right)^{1/3}',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -3.89, '🌑': 0.12, '🌑🔆': 0.0 , '🪩🔆': 0.05 },
            objet: function () { return window.DATA['🎚️'].CLOUD_SW; },
            logo: '🫧',
            court: 'gouttes mer',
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
            lien: 'https://doi.org/10.5194/acp-21-14079-2021',
            equation: '\\mathrm{LWC}_{pluie} = \\tfrac{4\\pi}{3}\\rho_w k N r_{pluie}^3',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -1.83, '🌑': 0.28, '🌑🔆': 0.01 , '🪩🔆': 0.02 },
            objet: function () { return window.DATA['🎚️'].CLOUD_SW; },
            logo: '🌧',
            court: 'seuil pluie',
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
            source: 'Braga et al. 2021 ACP 21:14079 (13 µm) ; Rosenfeld & Gutman 1994 Atmos. Res. 34:259 ; Freud & Rosenfeld 2012 JGR 117:D02207 (14 µm).',
            effect: 'negative',
            biblio_ref: 'R_EFF_PLUIE'
        },
        {
            group: 'CLOUD_SW',
            key: 'LWP_MER',
            lien: 'https://doi.org/10.1175/JCLI3702.1',
            equation: '\\tau = \\frac{3W}{2\\rho_w r_e}',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -2.26, '🌑': 0.16, '🌑🔆': 0.0 , '🪩🔆': 0.03 },
            objet: function () { return window.DATA['🎚️'].CLOUD_SW; },
            logo: '🌊',
            court: 'eau mer',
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
        // F_BAS (0,41) et F_HAUT (0,33), Stubenrauch et al. 2024, RETIRÉS : les fractions de nuages sont MESURÉES par zone par le
        // lidar CALIPSO-GOCCP 2010 (EARTH.NUAGES.GOCCP_2010, physics/meridien.js fractionsZones), sans inversion ni seuil d'opacité.
        {
            group: 'GLACE',
            key: 'H_CATABATIQUE_M',
            lien: 'https://doi.org/10.1038/328051a0',
            equation: 'u_{pente} \\propto \\frac{g\\,\\Delta\\theta}{\\theta}\\,\\frac{h\\,\\sin\\alpha}{C_d}',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': 0.0, '🌑': 0.0, '🌑🔆': 0.0 , '🪩🔆': 0.0 },
            objet: function () { return window.DATA['🎚️'].GLACE; },
            logo: '🏔',
            court: 'catabatique',
            baryGroup: 'CHAUD',
            // Profondeur h de la couche d'inversion qui porte le vent de pente au-dessus de la glace (Ball 1960 ; physics/calottes.js,
            // colonne) : couche plus profonde = moins de frottement = plus de vent = moins d'inversion = glace plus chaude : 100 % = 500.
            min: 100,
            max: 500,
            default: 300,
            unit: 'm',
            note: 'profondeur de la couche du vent catabatique',
            source: '❔ Parish & Bromwich 1987 Nature 328:51 ; Connolley 1996 Int. J. Climatol. 16:1333 : inversion et couche catabatique de l\'Antarctique de ~100 à ~500 m.',
            effect: 'positive',
            biblio_ref: 'H_CATABATIQUE_M'
        },
        {
            group: 'GLACE',
            key: 'VENT_FOND_N_M_S',
            lien: 'https://doi.org/10.1029/2001JD900161',
            equation: 'H = \\rho c_p C_d\\,U\\,(T_a - T_s)',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': 0.0, '🌑': 0.0, '🌑🔆': 0.0 , '🪩🔆': 0.0 },
            objet: function () { return window.DATA['🎚️'].GLACE; },
            logo: '🌬',
            court: 'vent Summit',
            baryGroup: 'CHAUD',
            // Vent de fond (synoptique) au-dessus des calottes du nord, mesuré au sommet du Groenland (Summit, pente nulle : pas de
            // vent de Ball) ; physics/calottes.js, colonne. Plus de vent = moins d'inversion = glace plus chaude : 100 % = 5.
            min: 4,
            max: 5,
            default: 4.5,
            unit: 'm/s',
            note: 'vent de fond au sommet des calottes du nord',
            source: '📡 Steffen & Box 2001 JGR 106:33951 (GC-Net, Summit) ; van den Broeke et al. 2008 : vent moyen annuel à Summit ≈ 4–5 m/s.',
            effect: 'positive',
            biblio_ref: 'VENT_FOND_N_M_S'
        },
        {
            group: 'H2O',
            key: 'H2O_SURFACE_RH_01',
            lien: 'https://doi.org/10.1175/1520-0469(1967)024<0241:TEOTAW>2.0.CO;2',
            equation: '\\bar r(\\sigma) = RH_s\\,\\frac{\\sigma - 0{,}02}{1 - 0{,}02}',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -1.09, '🌑': -0.05, '🌑🔆': -1.17 , '🪩🔆': -0.3 },
            objet: function () { return window.DATA['🎚️'].H2O; },
            logo: '💦',
            court: 'humidité',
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
            lien: 'https://doi.org/10.5194/acp-18-2035-2018',
            equation: '\\frac{N}{N_{2000}} = \\left(\\frac{m_{SO_4}}{m_{SO_4,2000}}\\right)^{a}',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': 0.0, '🌑': 0.0, '🌑🔆': 0.0 , '🪩🔆': 0.0 },
            objet: function () { return window.DATA['🎚️'].CLOUD_SW; },
            logo: '🏭',
            court: 'sulfate',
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
            // Pas de direction de refroidissement affichable : elle dépend de la date. La loi est rapportée à la charge de 2000 :
            // à toute date MOINS chargée (préindustriel, 2025), a plus grand = moins de CCN = plus chaud.
            //
            // TEST DIRECT (seul juge de cette jauge). La part du globe sous le panache industriel, CONV.CCN_PANACHE_FRACTION =
            // 0,25, est DÉDUITE pour que l'exposant médian redonne le milieu du Δln N_d 1850 → 2005–2015 de Bellouin et al. 2020
            // (0,05–0,17) : a et f sont dégénérés sur cette seule contrainte, déplacer a seul quitte le point où f est posée.
            // a = 0,218 (60 %) : Δln N_d = 0,110 (fond → 2000) et 0,111 (1850 → 2005–2015, émissions CEDS) ; toute la jauge
            // reste dans la plage de Bellouin (0,055 à 0,146), qui ne départage donc pas deux positions de la jauge : 60 % est
            // la médiane MESURÉE de McCoy, celle sur laquelle f est déduite. Forçage du sulfate à température fixe, 1750 → 2000,
            // à 60 % : nuages −0,81 W/m² (Bellouin, RFaci : −1,10 à −0,33), direct −0,40 (RFari : −0,37 à −0,12).
            min: 0.11,
            max: 0.29,
            default: 0.22,
            unit: 'exposant',
            note: 'exposant a de CDNC ∝ (masse SO₄)^a — dispersion sur 19 régions',
            source: 'McCoy et al. 2018 ACP 18:2035, Table 1 : médiane 0,22, quartiles [0,11 ; 0,29], plage [−0,02 ; 0,44]. Forme de Boucher & Lohmann 1995 Tellus B 47:281.',
            effect: 'epoch-dependent',
            biblio_ref: 'SULFATE_CCN_EXPONENT'
        },
        // ── Famille NUAGES et SURFACE : paramètres de la matrice de sensibilité (_sondes/r201_matrice/inventaire.md § 1) qui vivent
        // dans EARTH (leur valeur publiée y est la valeur d'amorce, réécrite ici depuis la jauge). Sens lu sur la matrice : bilan net
        // à 📱 épinglé, borne basse → haute (matrice.json, globe.net). 100 % = la valeur la plus chaude, comme FROID et CHAUD.
        {
            group: 'NUAGES',
            key: 'F_ADIABATIQUE_CONTINENT',
            lien: 'https://doi.org/10.1175/JCLI3342.1',
            equation: '\\mathrm{LWC} = f_{ad}\\,\\mathrm{LWC}_{ad}',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -4.48, '🌑': 0.46, '🌑🔆': 0.01 , '🪩🔆': 0.05 },
            objet: function () { return window.EARTH.NUAGES; },
            logo: '⛰',
            court: 'f_ad terre',
            baryGroup: 'NUAGES',
            // Matrice : 0,2 → 0,5 : net −4,02 W/m² (plus d'eau dans les nuages continentaux = plus froid) : 100 % = 0,2.
            min: 0.5,
            max: 0.2,
            default: 0.3,
            unit: '-',
            note: 'fraction adiabatique des nuages bas continentaux',
            source: '📡 ARM SGP : cumulus f_ad ≈ 0,2 (Zhang et al. 2017 J. Atmos. Sci. 74:3229), stratus 0,4–0,5 (Dong, Minnis & Xi 2005 J. Climate 18:1391) ; mélange non mesuré.',
            effect: 'negative',
            biblio_ref: 'F_ADIABATIQUE_CONTINENT'
        },
        {
            group: 'NUAGES',
            key: 'R_EFF_GLACE',
            lien: 'https://doi.org/10.1109/TGRS.2012.2227333',
            equation: '\\tau_g = \\frac{3W_g}{2\\rho_g r_g}',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -1.41, '🌑': 0.2, '🌑🔆': 0.0 , '🪩🔆': 0.05 },
            objet: function () { return window.EARTH.NUAGES; },
            logo: '💎',
            court: 'cristaux',
            baryGroup: 'NUAGES',
            // Matrice : 20 → 40 µm : net +1,22 W/m² (cristaux plus gros = nuages moins brillants = plus chaud) : 100 % = 40 µm.
            min: 20e-6,
            max: 40e-6,
            default: 30e-6,
            unit: 'm',
            note: 'rayon effectif des cristaux des nuages bas et moyens',
            source: '⚠️ 20–40 µm de mémoire (physics.js). Relu : King et al. 2013 IEEE TGRS 51:3826, MODIS : 23,2–24,0 µm au globe, ≈ 19–28 µm par zone (_sondes/r201a_application/CONTRE_VERIF.md) ; 30 et 40 µm sont hors de cette mesure.',
            effect: 'positive',
            biblio_ref: 'R_EFF_GLACE'
        },
        {
            group: 'NUAGES',
            key: 'T_ENCLUME',
            lien: 'https://doi.org/10.5194/essd-10-583-2018',
            equation: 'T_e(p_{enclume}) = T_{enclume}',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -0.01, '🌑': -2.06, '🌑🔆': -0.02 , '🪩🔆': 0.0 },
            objet: function () { return window.EARTH.NUAGES; },
            logo: '⛈',
            court: 'T enclume',
            baryGroup: 'NUAGES',
            // Matrice : 222,0 → 228,9 K : net −2,08 W/m² (enclume plus chaude = plus d'OLR = plus froid) : 100 % = 222,0 K.
            min: 228.9,
            max: 222.0,
            default: 226.3,
            unit: 'K',
            note: 'température des sommets des nuages hauts',
            source: '📡 ISCCP-H 2010 (Young et al. 2018) : 226,3 K au globe. Les bornes sont l\'écart ENTRE ZONES (pôles 222,0, tropiques 225,1, latitudes moyennes 228,9), pas une incertitude de la moyenne.',
            effect: 'negative',
            biblio_ref: 'T_ENCLUME'
        },
        {
            group: 'NUAGES',
            key: 'F_POLAIRE_MER',
            lien: 'https://doi.org/10.1029/2000JC000423',
            equation: '1-(1-f_b)(1-f_m)(1-f_h) = N_{pol}',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -0.07, '🌑': -0.01, '🌑🔆': 0.0 , '🪩🔆': -0.11 },
            objet: function () { return window.EARTH.NUAGES; },
            logo: '🧊',
            court: 'nuages pôles',
            baryGroup: 'NUAGES',
            // Matrice : 0,80 → 0,90 : net +0,08 W/m² (plus de nuages sur la banquise qui fond = plus chaud) : 100 % = 0,90.
            min: 0.80,
            max: 0.90,
            default: 0.85,
            unit: 'm²/m²',
            note: 'couverture totale de la mer polaire en saison de fonte',
            source: '📡 SHEBA 0,88–0,93 (Intrieri et al. 2002a JGR 107(C10)) ; climatologies de surface et ISCCP-D ≈ 0,80.',
            effect: 'positive',
            biblio_ref: 'F_POLAIRE_MER'
        },
        {
            group: 'NUAGES',
            key: 'K_MER',
            lien: 'https://doi.org/10.1007/s10712-017-9433-3',
            equation: 'F_{bas} = F_{bas,zone} - K\\,f_{mer}\\,(\\bar T - T_{s0})',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': 0.0, '🌑': 0.0, '🌑🔆': 0.0 , '🪩🔆': 0.0 },
            objet: function () { return window.EARTH.NUAGES; },
            logo: '📉',
            court: 'Klein',
            baryGroup: 'NUAGES',
            // Pente de couverture des nuages bas marins (Klein 2017) : sans effet à T_S0 (📱), le signe suit T̄ − T_S0.
            min: 0.0007 / 0.71,
            max: 0.0043 / 0.71,
            default: 0.0025 / 0.71,
            unit: '1/K',
            note: 'baisse de couverture des nuages bas marins par K de réchauffement',
            source: '📡 Klein, Hall, Norris & Pincus 2017 Surv. Geophys. 38:1307 : +0,25 ± 0,18 W m⁻² K⁻¹ (90 %), rapportée à l\'océan actuel (0,71).',
            effect: 'epoch-dependent',
            biblio_ref: 'K_MER'
        },
        {
            group: 'SURFACE',
            key: '🪩🍰🌳',
            lien: 'https://doi.org/10.1029/2021JD035987',
            equation: 'A_{sol} = \\textstyle\\sum_i f_i\\,\\alpha_i',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -0.94, '🌑': 0.03, '🌑🔆': 0.01 , '🪩🔆': -1.43 },
            objet: function () { return window.EARTH['🪩🍰']; },
            logo: '🌳',
            court: 'forêt',
            baryGroup: 'SURFACE',
            // Matrice : 0,09 → 0,15 : net −0,90 W/m² : 100 % = 0,09.
            min: 0.15,
            max: 0.09,
            default: 0.12,
            unit: '-',
            note: 'albédo de la forêt sans neige',
            source: '📡 MODIS (Jia et al. 2022 JGR Atmos. 127:e2021JD035987, fig. 8, lu sur la figure) : conifères 0,09–0,12, caducs 0,10–0,15.',
            effect: 'negative',
            biblio_ref: 'ALB_FORET'
        },
        {
            group: 'SURFACE',
            key: '🪩🍰🌍',
            lien: 'https://doi.org/10.1029/2021JD035987',
            equation: 'A_{sol} = \\textstyle\\sum_i f_i\\,\\alpha_i',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -0.98, '🌑': 0.02, '🌑🔆': 0.0 , '🪩🔆': -1.52 },
            objet: function () { return window.EARTH['🪩🍰']; },
            logo: '🌾',
            court: 'sol végétal',
            baryGroup: 'SURFACE',
            // Matrice : 0,15 → 0,22 : net −0,96 W/m² : 100 % = 0,15.
            min: 0.22,
            max: 0.15,
            default: 0.18,
            unit: '-',
            note: 'albédo du sol végétal (prairie, arbustes, cultures)',
            source: '📡 MODIS (Jia et al. 2022, fig. 8) : arbustes 0,18–0,21, prairies 0,15–0,22, cultures 0,15–0,19.',
            effect: 'negative',
            biblio_ref: 'ALB_SOL'
        },
        {
            group: 'SURFACE',
            key: '🪩🍰❄️',
            lien: 'https://doi.org/10.1175/1520-0469(1980)037<2734:AMFTSA>2.0.CO;2',
            equation: 'A_{sol} = \\textstyle\\sum_i f_i\\,\\alpha_i',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -1.0, '🌑': -0.14, '🌑🔆': -0.05 , '🪩🔆': -1.69 },
            objet: function () { return window.EARTH['🪩🍰']; },
            logo: '⛄',
            court: 'neige',
            baryGroup: 'SURFACE',
            // Matrice : 0,80 → 0,90 : net −1,14 W/m² : 100 % = 0,80.
            min: 0.90,
            max: 0.80,
            default: 0.85,
            unit: '-',
            note: 'albédo de la neige propre profonde',
            source: '📡 Warren & Wiscombe 1980 J. Atmos. Sci. 37:2734 ; Warren 1982 Rev. Geophys. 20:67 : 0,80–0,90.',
            effect: 'negative',
            biblio_ref: 'ALB_NEIGE'
        },
        {
            group: 'SURFACE',
            key: '🪩🍰🌳❄️',
            lien: 'https://doi.org/10.1029/2021JD035987',
            equation: '\\alpha_{neige} = (1-f_F)\\,\\alpha_{sec} + f_F\\,\\alpha_{for\\hat et\\,enneig\\acute ee}',
            // Matrice r201, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -0.17, '🌑': -0.02, '🌑🔆': -0.01 , '🪩🔆': -0.3 },
            objet: function () { return window.EARTH['🪩🍰']; },
            logo: '🌲',
            court: 'forêt neige',
            baryGroup: 'SURFACE',
            // Matrice : 0,33 → 0,45 : net −0,19 W/m² : 100 % = 0,33.
            min: 0.45,
            max: 0.33,
            default: 0.35,
            unit: '-',
            note: 'albédo de la forêt enneigée',
            source: '📡 MODIS (Jia et al. 2022, fig. 8, saison enneigée 50–70° N) : conifères sempervirents ~0,33, conifères caducs ~0,40, feuillus caducs ~0,45.',
            effect: 'negative',
            biblio_ref: 'ALB_FORET_NEIGE'
        },
        {
            group: 'PROFIL',
            key: 'LAMBDA_HUMIDE',
            lien: 'https://doi.org/10.1175/2010JAS3537.1',
            equation: '\\Delta = \\Delta_h + \\lambda\\,\\Delta_{ma}',
            // Sonde r206, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': 0.03, '🌑': -0.2, '🌑🔆': -0.08 , '🪩🔆': 0.01 },
            objet: function () { return window.EARTH.PROFIL; },
            logo: '🌀',
            court: 'λ humide',
            baryGroup: 'PROFIL',
            // λ plus grand = troposphère barocline plus stable, plus chaude en altitude, plus d'OLR = plus froid : 100 % = 0,55.
            min: 0.74,
            max: 0.55,
            default: 0.6,
            unit: '-',
            note: 'part de la stabilité humide ressentie par les tourbillons baroclines (asymétrie montée / descente)',
            source: '📡 O\'Gorman 2011 J. Atmos. Sci. 68:75 : 0,55 aux latitudes moyennes (NCEP-2, fig. 3), ≈ 0,6 typique, 0,64 '
                + '(énergie des tourbillons de son GCM) ; 0,74 dans les cycles de vie baroclines de WRF (page de l\'auteur, pog.mit.edu).',
            effect: 'negative',
            biblio_ref: 'LAMBDA_HUMIDE'
        },
        {
            group: 'PROFIL',
            key: 'SIGMA_INTERFACE',
            lien: 'https://doi.org/10.1175/1520-0469(1978)035<0561:BA>2.0.CO;2',
            equation: '\\Delta_h = \\sigma_I^{\\kappa}\\,\\Bigl(-\\frac{\\partial T}{\\partial \\varphi}\\Bigr)\\tan\\varphi',
            // Sonde r206, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': 0.02, '🌑': -0.21, '🌑🔆': -0.08 , '🪩🔆': 0.01 },
            objet: function () { return window.EARTH.PROFIL; },
            logo: '📶',
            court: 'σ interface',
            baryGroup: 'PROFIL',
            // σ_I plus haut (interface plus basse) = Δ_h plus grand, troposphère plus chaude en altitude = plus froid : 100 % = 0,5.
            min: 0.7,
            max: 0.5,
            default: 0.6,
            unit: 'Pa/Pa',
            note: 'niveau p_I/p_s où se lisent le gradient horizontal et Γ_d (modèle à deux niveaux)',
            source: '⚠️ Fourchette IMPOSÉE (pas de source) : 0,5 (interface à 500 hPa des modèles à deux niveaux) à 0,7. Stone 1978 '
                + 'J. Atmos. Sci. 35:561 ; Held 1982 J. Atmos. Sci. 39:412.',
            effect: 'negative',
            biblio_ref: 'SIGMA_INTERFACE'
        },
        {
            group: 'PROFIL',
            key: 'LAT_BAROCLINE_DEG',
            lien: 'https://doi.org/10.1175/JAS3699.1',
            equation: 'S_c = -\\frac{f}{\\beta}\\,\\frac{\\partial_y \\bar\\theta_s}{\\Delta_v} \\sim 1,\\quad \\frac{f}{\\beta} = a\\tan\\varphi',
            // Sonde r206, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': 0.19, '🌑': -1.47, '🌑🔆': -0.66 , '🪩🔆': 0.1 },
            objet: function () { return window.EARTH.PROFIL; },
            logo: '🧭',
            court: 'latitude barocline',
            baryGroup: 'PROFIL',
            // Plus au nord = tan φ plus grand, Δ plus grand, troposphère plus chaude en altitude = plus froid : 100 % = 40°.
            min: 50,
            max: 40,
            default: 43.06,
            unit: '°',
            note: 'latitude où se lisent f/β = a tan φ et ∂T/∂φ de la zone barocline',
            source: '⚠️ Fourchette IMPOSÉE (pas de source) : 40–50°, autour du flux de chaleur des tourbillons maximal (Schneider & '
                + 'Walker 2006 J. Atmos. Sci. 63:1569) ; par défaut le milieu en aire de la zone 30–60° (43,1°).',
            effect: 'negative',
            biblio_ref: 'LAT_BAROCLINE_DEG'
        },
        {
            group: 'NUAGES',
            key: 'MW_P_RESIDU',
            lien: 'https://doi.org/10.1175/1520-0469(1967)024<0241:TEOTAW>2.0.CO;2',
            equation: '\\bar r(\\sigma) = RH_s\\,\\frac{\\sigma - \\sigma_0}{1 - \\sigma_0}',
            // Sonde r206, 📱 épinglé, de 0 % à 100 % [W/m²] : 🩹 réfléchi tous ciels (à baisser), OLR tous ciels (à monter), OLR ciel clair, réfléchi ciel clair.
            compensation: { '🪩': -0.05, '🌑': -0.88, '🌑🔆': -1.01 , '🪩🔆': -0.02 },
            objet: function () { return window.EARTH.NUAGES; },
            logo: '🌫️',
            court: 'résidu σ₀',
            baryGroup: 'PROFIL',
            // σ₀ plus grand = moins de vapeur en altitude, plus d'OLR = plus froid : 100 % = 0.
            min: 0.05,
            max: 0,
            default: 0.02,
            unit: 'Pa/Pa',
            note: 'niveau σ₀ où l\'humidité relative de Manabe & Wetherald s\'annule (vapeur de la haute troposphère)',
            source: '⚠️ Fourchette IMPOSÉE (pas de source) : 0 à 0,05 autour du 0,02 de Manabe & Wetherald 1967 J. Atmos. Sci. 24:241.',
            effect: 'negative',
            biblio_ref: 'MW_P_RESIDU'
        }
        // L'exposant de la colonne d'ozone en pO₂ n'est pas une jauge : constante déclarée OZONE.EXPOSANT de radiative/solaire.js
        // (désaccord de modèles photochimiques, sans lien avec le sulfate).
        // TEMP_FACTOR_REF_K retiré : remplacé dans calculations_albedo.js par la
        // partition de phase Hu & Stamnes (1993). Plus de borne arbitraire sur T.
        // H2O_EDS_SCALE [1,00 ; 0,60] RETIRÉ (v1.5.1, 2026-10-13) : il remplaçait trois physiques absentes — continuum
        // (Roberts 1976, codé le 2026-10-12), profil d'humidité (Manabe & Wetherald, codé le 2026-10-13) et
        // recouvrement des raies CO₂/H₂O (automatique : les κ sont sommés par longueur d'onde). Avec le facteur de
        // diffusivité, le ciel clair à 288 K vaut 268,5 W/m² sans lui (CERES 266–269). Un multiplicateur à 1 ne
        // porte plus rien : il quitte le code.
    ]
};
