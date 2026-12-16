// File: API_BILAN/config/clics_cyan.js
// Desc: SÉQUENCES DE CLICS des époques à clics de la courbe cyan (🪼 🍄 🦕 🦤 🐊 🏔 🦣 — chemins 🐾 et 🦘) et de 🛖 🚂, lues par
//       config/configTimeline.js (🕰.order) : un clic par date de la règle — les ▶ des époques (points violets), les extrema de la
//       cyan dont elle s'éloigne ensuite d'au moins 2 °C, le milieu de chaque petit contre-mouvement de 1 à 2 °C entre
//       deux extrema (dans un segment sans sens, ses pivots) ; le dernier clic arrive à ◀. Le premier extremum d'une époque est
//       abandonné s'il est au niveau de ▶ (la courbe ne s'en est pas écartée de 1 °C) ; le chemin 🦘 n'est pas une date de la
//       règle (dernier maximum glaciaire) ; 🛖 et 🚂 ont des dates fixes (clics de 3,9 ka ; 1875, 1950, 1975). Cyan = le centre de la courbe de référence (CO2/scripts/cyan), à composition figée
//       (l'entrée ou la sortie d'une source ne fait pas un extremum), lissée sur 0,4 Ma avant 🦣 — empreinte de cette courbe :
//       292ca6ea6097. Règle complète : CO2/scripts/histoire/clics_cyan_page.js. Chaque clic porte CE QUI CHANGE EN LUI : 🔺⏳ [Ma],
//       🔺⚖️🏭 et 🔺⚖️🐄 [kg] (et 🔺⚖️🫁 [kg] sur 🪼, 🔺🍰🧪🍳 [mol/mol] de N₂O sur 🦣 🛖 🚂, 🔺⚖️✈ [kg de SO₄] sur 🚂), l'écart des masses de CO₂ et de CH₄ entre
//       son départ et son arrivée (le premier part de la racine de l'époque) ; CLICS.jouer les cumule, getMasses les ajoute à la racine. CO₂ : carottes antarctiques
//       (Bereiter et al. 2015, ± 1 ka) jusqu'à 805,7 ka ; au-delà PhanDA (Judd et al. 2024, CO2_50 en ln entre étages, fenêtre
//       PETM de 55,7 à 56 Ma en palier au CO₂ mesuré de l'événement, Tierney et al. 2022, 2 020 ppm), une moyenne d'étage et non
//       une mesure à la date. CH₄ : carottes (Loulergue et al. 2008)
//       sur 🦣 jusqu'à 805,7 ka (au-delà de sa plus vieille mesure, 799,5 ka, la moyenne des mesures à ± 1 ka de celle-ci), règle
//       de Beerling et al. 2011 de 🍄 à 🏔, la fraction de 🚂 sur 🪼 (encadré « CH₄ DES ÉPOQUES »), inchangé ailleurs. N₂O : carottes
//       (EPICA Dome C et Talos Dome, Schilt et al. 2010a, b) sur 🦣 comme le CH₄, celui de la racine ailleurs. 🛖 et 🚂 : gaz mesurés à la date, racine
//       comprise — splines annuelles de Law Dome (MacFarling Meure et al. 2006) de l'an 1 à 2004, carottes à ± 1 ka avant. Sulfate
//       des clics de 🚂 arrivant en 1875, 1950 et 1975 : charge de la racine + excès industriel de 2000 × rapport des émissions mondiales
//       de SO₂ au-dessus de 1860 (CEDS v_2024_07_08, Hoesly et al. 2024 ; la règle de SULFATE_2025_KG, configTimeline.js). ⚠️ Des
//       MESURES imposées : le moteur n'a pas de cycle long du carbone (dégazage, altération) — à ce CO₂ mesuré, quelle température.
//       CO₂ de PhanDA : une PRESSION PARTIELLE (pCO₂ des proxys, µatm écrits « ppm » à 1 atm), tenue à p_CO₂ = x × P_1atm (P_1atm :
//       l'air sec de 📱) à la pression de l'époque ; window.CLICS_CYAN_RACINES : le CO₂ des racines, de même.
//       Engendré par CO2/scripts/histoire/clics_cyan.py — ne pas éditer.
// Copyright 2026 DNAvatar.org - Arnaud Maignan
'use strict';
window.CLICS_CYAN = {
    '🪼': [   // racine : CO₂ 3908,5 ppm (règle à ▶ : 3261,5), CH₄ 705 ppb ; 3 clics
        { '🕰': '💫', '🔺⏳': 95.3, '🔺⚖️🏭': -2.0770e+16, '🔺⚖️🐄': 1.1471e+11, '🔺⚖️🫁': 3.3953e+17 },   // → 443,500 Ma : CO₂ 623,1 ppm (PhanDA), CH₄ 705 ppb, N₂O 271,2 ppb ; p_CO₂ 60,65 Pa, 694,3 ppm d'air sec à 87353 Pa, 93,5 % de la montée de l'O₂ 6,70 → 13,34 % (Mills et al. 2023, fig. 6, lue à 481,965 et 440,83 Ma, linéaire en temps entre les deux)
        { '🕰': '💫', '🔺⏳': 10, '🔺⚖️🏭': -5.2107e+14, '🔺⚖️🐄': 8.1935e+09, '🔺⚖️🫁': 2.3570e+16 },   // → 433,500 Ma : CO₂ 556,6 ppm (PhanDA), CH₄ 705 ppb, N₂O 271,2 ppb ; p_CO₂ 54,18 Pa, 617,1 ppm d'air sec à 87796 Pa, 6,5 % de la montée de l'O₂ 6,70 → 13,34 % (Mills et al. 2023, fig. 6, lue à 481,965 et 440,83 Ma, linéaire en temps entre les deux)
        { '🕰': '💫', '🔺⏳': 14.3, '🔺⚖️🏭': 6.9681e+15, '🔺⚖️🐄': 1.7911e+09 }    // → 419,200 Ma : CO₂ 1450,6 ppm (PhanDA), CH₄ 705 ppb, N₂O 271,2 ppb ; p_CO₂ 141,20 Pa, 1605,8 ppm d'air sec à 87930 Pa
    ],
    '🍄': [   // racine : CO₂ 1428,2 ppm (règle à ▶ : 1450,6), CH₄ 3614 ppb ; 8 clics
        { '🕰': '💫', '🔺⏳': 14.2, '🔺⚖️🏭': 4.4695e+15, '🔺⚖️🐄': 5.8138e+09 },   // → 405,000 Ma : CO₂ 2031,4 ppm (PhanDA), CH₄ 3614 ppb, N₂O 271,2 ppb ; p_CO₂ 197,73 Pa, 1998,3 ppm d'air sec à 98948 Pa
        { '🕰': '💫', '🔺⏳': 6.5, '🔺⚖️🏭': -4.3363e+15, '🔺⚖️🐄': -5.7117e+09 },   // → 398,500 Ma : CO₂ 1467,9 ppm (PhanDA), CH₄ 3614 ppb, N₂O 271,2 ppb ; p_CO₂ 142,88 Pa, 1445,2 ppm d'air sec à 98865 Pa
        { '🕰': '💫', '🔺⏳': 23.5, '🔺⚖️🏭': -3.7432e+15, '🔺⚖️🐄': -5.6485e+11 },   // → 375,000 Ma : CO₂ 981,8 ppm (PhanDA), CH₄ 3418 ppb, N₂O 271,2 ppb ; p_CO₂ 95,57 Pa, 967,3 ppm d'air sec à 98793 Pa
        { '🕰': '💫', '🔺⏳': 57, '🔺⚖️🏭': -5.0381e+15, '🔺⚖️🐄': -2.3924e+12 },   // → 318,000 Ma : CO₂ 327,9 ppm (PhanDA), CH₄ 2580 ppb, N₂O 271,2 ppb ; p_CO₂ 31,92 Pa, 323,4 ppm d'air sec à 98696 Pa
        { '🕰': '💫', '🔺⏳': 9.75, '🔺⚖️🏭': 3.9230e+14, '🔺⚖️🐄': 3.9351e+08 },   // → 308,250 Ma : CO₂ 378,8 ppm (PhanDA), CH₄ 2580 ppb, N₂O 271,2 ppb ; p_CO₂ 36,87 Pa, 373,6 ppm d'air sec à 98704 Pa
        { '🕰': '💫', '🔺⏳': 29, '🔺⚖️🏭': 2.2228e+15, '🔺⚖️🐄': 7.4730e+11 },   // → 279,250 Ma : CO₂ 667,3 ppm (PhanDA), CH₄ 2842 ppb, N₂O 271,2 ppb ; p_CO₂ 64,95 Pa, 657,8 ppm d'air sec à 98746 Pa
        { '🕰': '💫', '🔺⏳': 23.75, '🔺⚖️🏭': -1.1857e+13, '🔺⚖️🐄': -9.8515e+09 },   // → 255,500 Ma : CO₂ 665,8 ppm (PhanDA), CH₄ 2838 ppb, N₂O 271,2 ppb ; p_CO₂ 64,80 Pa, 656,2 ppm d'air sec à 98746 Pa
        { '🕰': '💫', '🔺⏳': 3.3, '🔺⚖️🏭': 7.0206e+14, '🔺⚖️🐄': 5.4612e+11 }    // → 252,200 Ma : CO₂ 756,9 ppm (PhanDA), CH₄ 3029 ppb, N₂O 271,2 ppb ; p_CO₂ 73,67 Pa, 746,0 ppm d'air sec à 98760 Pa
    ],
    '🦕': [   // racine : CO₂ 714,5 ppm (règle à ▶ : 746,1), CH₄ 3008 ppb ; 11 clics
        { '🕰': '💫', '🔺⏳': 1.902, '🔺⚖️🏭': -3.4851e+14, '🔺⚖️🐄': -2.7458e+11 },   // → 250,000 Ma : CO₂ 700,7 ppm (PhanDA), CH₄ 2914 ppb, N₂O 271,2 ppb ; p_CO₂ 68,20 Pa, 671,1 ppm d'air sec à 101636 Pa
        { '🕰': '💫', '🔺⏳': 23, '🔺⚖️🏭': 2.0737e+15, '🔺⚖️🐄': 1.4244e+12 },   // → 227,000 Ma : CO₂ 970,6 ppm (PhanDA), CH₄ 3400 ppb, N₂O 271,2 ppb ; p_CO₂ 94,48 Pa, 929,2 ppm d'air sec à 101676 Pa
        { '🕰': '💫', '🔺⏳': 24, '🔺⚖️🏭': 2.1247e+15, '🔺⚖️🐄': 6.2754e+11 },   // → 203,000 Ma : CO₂ 1247,3 ppm (PhanDA), CH₄ 3614 ppb, N₂O 271,2 ppb ; p_CO₂ 121,41 Pa, 1193,6 ppm d'air sec à 101717 Pa
        { '🕰': '💫', '🔺⏳': 10.5, '🔺⚖️🏭': -2.4657e+15, '🔺⚖️🐄': -8.3220e+11 },   // → 192,500 Ma : CO₂ 926,3 ppm (PhanDA), CH₄ 3331 ppb, N₂O 271,2 ppb ; p_CO₂ 90,16 Pa, 886,8 ppm d'air sec à 101669 Pa
        { '🕰': '💫', '🔺⏳': 13, '🔺⚖️🏭': -9.9115e+14, '🔺⚖️🐄': -6.5581e+11 },   // → 179,500 Ma : CO₂ 797,2 ppm (PhanDA), CH₄ 3107 ppb, N₂O 271,2 ppb ; p_CO₂ 77,60 Pa, 763,4 ppm d'air sec à 101650 Pa
        { '🕰': '💫', '🔺⏳': 13, '🔺⚖️🏭': 1.0274e+15, '🔺⚖️🐄': 6.7803e+11 },   // → 166,500 Ma : CO₂ 931,0 ppm (PhanDA), CH₄ 3338 ppb, N₂O 271,2 ppb ; p_CO₂ 90,62 Pa, 891,3 ppm d'air sec à 101670 Pa
        { '🕰': '💫', '🔺⏳': 46.5, '🔺⚖️🏭': -8.6551e+14, '🔺⚖️🐄': -5.6400e+11 },   // → 120,000 Ma : CO₂ 818,3 ppm (PhanDA), CH₄ 3146 ppb, N₂O 271,2 ppb ; p_CO₂ 79,65 Pa, 783,5 ppm d'air sec à 101653 Pa
        { '🕰': '💫', '🔺⏳': 13, '🔺⚖️🏭': -3.9405e+13, '🔺⚖️🐄': -2.7480e+10 },   // → 107,000 Ma : CO₂ 813,2 ppm (PhanDA), CH₄ 3136 ppb, N₂O 271,2 ppb ; p_CO₂ 79,15 Pa, 778,6 ppm d'air sec à 101653 Pa
        { '🕰': '💫', '🔺⏳': 14.5, '🔺⚖️🏭': -3.3611e+14, '🔺⚖️🐄': -2.4170e+11 },   // → 92,500 Ma : CO₂ 769,4 ppm (PhanDA), CH₄ 3054 ppb, N₂O 271,2 ppb ; p_CO₂ 74,89 Pa, 736,8 ppm d'air sec à 101646 Pa
        { '🕰': '💫', '🔺⏳': 22.5, '🔺⚖️🏭': 1.3523e+15, '🔺⚖️🐄': 9.0066e+11 },   // → 70,000 Ma : CO₂ 945,4 ppm (PhanDA), CH₄ 3361 ppb, N₂O 271,2 ppb ; p_CO₂ 92,02 Pa, 905,1 ppm d'air sec à 101672 Pa
        { '🕰': '🎇', '🔺⏳': 4, '🔺⚖️🏭': -5.2913e+14, '🔺⚖️🐄': -3.3075e+11 }    // → 66,000 Ma : CO₂ 876,6 ppm (PhanDA), CH₄ 3248 ppb, N₂O 271,2 ppb ; p_CO₂ 85,32 Pa, 839,3 ppm d'air sec à 101662 Pa
    ],
    '🦤': [   // racine : CO₂ 875,9 ppm (règle à ▶ : 876,6), CH₄ 3248 ppb ; 3 clics
        { '🕰': '💫', '🔺⏳': 3.25, '🔺⚖️🏭': -4.9737e+14, '🔺⚖️🐄': -3.2156e+11 },   // → 62,750 Ma : CO₂ 812,1 ppm (PhanDA), CH₄ 3134 ppb, N₂O 271,2 ppb ; p_CO₂ 79,04 Pa, 811,5 ppm d'air sec à 97401 Pa
        { '🕰': '💫', '🔺⏳': 4.5, '🔺⚖️🏭': 9.6760e+14, '🔺⚖️🐄': 6.0427e+11 },   // → 58,250 Ma : CO₂ 937,5 ppm (PhanDA), CH₄ 3349 ppb, N₂O 271,2 ppb ; p_CO₂ 91,25 Pa, 936,7 ppm d'air sec à 97419 Pa
        { '🕰': '💫', '🔺⏳': 2.25, '🔺⚖️🏭': 8.3442e+15, '🔺⚖️🐄': 7.5772e+11 }    // → 56,000 Ma : CO₂ 2020,0 ppm (Tierney 2022), CH₄ 3614 ppb, N₂O 271,2 ppb ; p_CO₂ 196,62 Pa, 2014,9 ppm d'air sec à 97580 Pa
    ],
    '🐊': [   // racine : CO₂ 2014,9 ppm (règle à ▶ : 2020,0), CH₄ 3611 ppb ; 4 clics
        { '🕰': '💫', '🔺⏳': 0.15, '🔺⚖️🏭': -1.7998e+11, '🔺⚖️🐄': 7.9266e+09 },   // → 55,850 Ma : CO₂ 2020,0 ppm (Tierney 2022), CH₄ 3614 ppb, N₂O 271,2 ppb ; p_CO₂ 196,62 Pa, 2014,9 ppm d'air sec à 97580 Pa
        { '🕰': '💫', '🔺⏳': 0.4, '🔺⚖️🏭': -7.5571e+15, '🔺⚖️🐄': -3.2284e+11 },   // → 55,450 Ma : CO₂ 1039,6 ppm (PhanDA), CH₄ 3503 ppb, N₂O 271,2 ppb ; p_CO₂ 101,19 Pa, 1038,5 ppm d'air sec à 97434 Pa
        { '🕰': '💫', '🔺⏳': 3.6, '🔺⚖️🏭': 1.0796e+15, '🔺⚖️🐄': 3.1431e+11 },   // → 51,850 Ma : CO₂ 1179,6 ppm (PhanDA), CH₄ 3614 ppb, N₂O 271,2 ppb ; p_CO₂ 114,81 Pa, 1178,1 ppm d'air sec à 97455 Pa
        { '🕰': '💫', '🔺⏳': 17.45, '🔺⚖️🏭': -3.3096e+15, '🔺⚖️🐄': -1.6852e+12 }    // → 34,400 Ma : CO₂ 750,5 ppm (PhanDA), CH₄ 3017 ppb, N₂O 271,2 ppb ; p_CO₂ 73,05 Pa, 750,0 ppm d'air sec à 97391 Pa
    ],
    '🏔': [   // racine : CO₂ 731,7 ppm (règle à ▶ : 732,1), CH₄ 2980 ppb ; 2 clics
        { '🕰': '💫', '🔺⏳': 15.175, '🔺⚖️🏭': -1.0802e+15, '🔺⚖️🐄': -8.9219e+11 },   // → 18,725 Ma : CO₂ 592,1 ppm (PhanDA), CH₄ 2663 ppb, N₂O 271,2 ppb ; p_CO₂ 57,63 Pa, 591,9 ppm d'air sec à 97368 Pa
        { '🕰': '💫', '🔺⏳': 16.145, '🔺⚖️🏭': -2.3956e+15, '🔺⚖️🐄': -2.3611e+11 }    // → 2580,0 ka : CO₂ 281,7 ppm (PhanDA), CH₄ 2580 ppb, N₂O 271,2 ppb ; p_CO₂ 27,41 Pa, 281,7 ppm d'air sec à 97322 Pa
    ],
    '🦣': {   // racine : CO₂ 281,7 ppm (règle à ▶ : 281,7), CH₄ 695 ppb
        '🐾': [   // 76 clics
            { '🕰': '🐾', '🔺⏳': 0.0285, '🔺⚖️🏭': 8.3690e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2551,5 ka : CO₂ 282,7 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 27,52 Pa, 282,8 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.0315, '🔺⚖️🏭': 9.2368e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2520,0 ka : CO₂ 283,9 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 27,64 Pa, 284,0 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.016, '🔺⚖️🏭': 4.7066e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2504,0 ka : CO₂ 284,5 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 27,70 Pa, 284,6 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.018, '🔺⚖️🏭': 5.3071e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2486,0 ka : CO₂ 285,2 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 27,76 Pa, 285,3 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.018, '🔺⚖️🏭': 5.3198e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2468,0 ka : CO₂ 285,9 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 27,83 Pa, 285,9 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.03, '🔺⚖️🏭': 8.8951e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2438,0 ka : CO₂ 287,1 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 27,94 Pa, 287,1 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.04, '🔺⚖️🏭': 1.1916e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 2398,0 ka : CO₂ 288,6 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 28,09 Pa, 288,6 ppm d'air sec à 97323 Pa
            { '🕰': '🐾', '🔺⏳': 0.038, '🔺⚖️🏭': 1.1379e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 2360,0 ka : CO₂ 290,1 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 28,24 Pa, 290,1 ppm d'air sec à 97323 Pa
            { '🕰': '🐾', '🔺⏳': 0.0275, '🔺⚖️🏭': 8.2714e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2332,5 ka : CO₂ 291,2 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 28,34 Pa, 291,2 ppm d'air sec à 97323 Pa
            { '🕰': '🐾', '🔺⏳': 0.0285, '🔺⚖️🏭': 8.6044e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2304,0 ka : CO₂ 292,3 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 28,45 Pa, 292,3 ppm d'air sec à 97323 Pa
            { '🕰': '🐾', '🔺⏳': 0.0305, '🔺⚖️🏭': 9.2446e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2273,5 ka : CO₂ 293,5 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 28,56 Pa, 293,5 ppm d'air sec à 97323 Pa
            { '🕰': '🐾', '🔺⏳': 0.0305, '🔺⚖️🏭': 9.2824e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2243,0 ka : CO₂ 294,7 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 28,68 Pa, 294,7 ppm d'air sec à 97324 Pa
            { '🕰': '🐾', '🔺⏳': 0.03, '🔺⚖️🏭': 9.1674e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2213,0 ka : CO₂ 295,9 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 28,80 Pa, 295,9 ppm d'air sec à 97324 Pa
            { '🕰': '🐾', '🔺⏳': 0.021, '🔺⚖️🏭': 6.4392e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2192,0 ka : CO₂ 296,7 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 28,88 Pa, 296,7 ppm d'air sec à 97324 Pa
            { '🕰': '🐾', '🔺⏳': 0.04, '🔺⚖️🏭': -1.4855e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 2152,0 ka : CO₂ 294,8 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 28,69 Pa, 294,8 ppm d'air sec à 97324 Pa
            { '🕰': '🐾', '🔺⏳': 0.012, '🔺⚖️🏭': -4.8639e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 2140,0 ka : CO₂ 294,1 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 28,63 Pa, 294,2 ppm d'air sec à 97324 Pa
            { '🕰': '🐾', '🔺⏳': 0.068, '🔺⚖️🏭': -2.7364e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 2072,0 ka : CO₂ 290,6 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 28,28 Pa, 290,6 ppm d'air sec à 97323 Pa
            { '🕰': '🐾', '🔺⏳': 0.048, '🔺⚖️🏭': -1.9117e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 2024,0 ka : CO₂ 288,1 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 28,04 Pa, 288,2 ppm d'air sec à 97323 Pa
            { '🕰': '🐾', '🔺⏳': 0.0425, '🔺⚖️🏭': -1.6790e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1981,5 ka : CO₂ 285,9 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 27,83 Pa, 286,0 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.041, '🔺⚖️🏭': -1.6078e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1940,5 ka : CO₂ 283,9 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 27,63 Pa, 283,9 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.042, '🔺⚖️🏭': -1.6348e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1898,5 ka : CO₂ 281,7 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 27,42 Pa, 281,8 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.0525, '🔺⚖️🏭': -2.0264e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1846,0 ka : CO₂ 279,1 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 27,17 Pa, 279,2 ppm d'air sec à 97321 Pa
            { '🕰': '🐾', '🔺⏳': 0.053, '🔺⚖️🏭': -2.0266e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1793,0 ka : CO₂ 276,5 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 26,91 Pa, 276,5 ppm d'air sec à 97321 Pa
            { '🕰': '🐾', '🔺⏳': 0.018, '🔺⚖️🏭': -6.8387e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1775,0 ka : CO₂ 275,6 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 26,83 Pa, 275,6 ppm d'air sec à 97321 Pa
            { '🕰': '🐾', '🔺⏳': 0.033, '🔺⚖️🏭': -1.2482e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1742,0 ka : CO₂ 274,0 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 26,67 Pa, 274,0 ppm d'air sec à 97321 Pa
            { '🕰': '🐾', '🔺⏳': 0.048, '🔺⚖️🏭': -1.8024e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1694,0 ka : CO₂ 271,6 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 26,44 Pa, 271,7 ppm d'air sec à 97320 Pa
            { '🕰': '🐾', '🔺⏳': 0.031, '🔺⚖️🏭': -1.1559e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1663,0 ka : CO₂ 270,2 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 26,30 Pa, 270,2 ppm d'air sec à 97320 Pa
            { '🕰': '🐾', '🔺⏳': 0.055, '🔺⚖️🏭': -2.0352e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1608,0 ka : CO₂ 267,5 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 26,04 Pa, 267,6 ppm d'air sec à 97320 Pa
            { '🕰': '🐾', '🔺⏳': 0.03, '🔺⚖️🏭': -1.1017e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1578,0 ka : CO₂ 266,1 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 25,90 Pa, 266,1 ppm d'air sec à 97319 Pa
            { '🕰': '🐾', '🔺⏳': 0.016, '🔺⚖️🏭': -5.8518e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1562,0 ka : CO₂ 265,3 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 25,83 Pa, 265,4 ppm d'air sec à 97319 Pa
            { '🕰': '🐾', '🔺⏳': 0.028, '🔺⚖️🏭': -1.0200e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1534,0 ka : CO₂ 264,0 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 25,70 Pa, 264,0 ppm d'air sec à 97319 Pa
            { '🕰': '🐾', '🔺⏳': 0.048, '🔺⚖️🏭': -1.7369e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1486,0 ka : CO₂ 261,8 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 25,48 Pa, 261,8 ppm d'air sec à 97319 Pa
            { '🕰': '🐾', '🔺⏳': 0.025, '🔺⚖️🏭': -8.9871e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1461,0 ka : CO₂ 260,6 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 25,36 Pa, 260,6 ppm d'air sec à 97319 Pa
            { '🕰': '🐾', '🔺⏳': 0.025, '🔺⚖️🏭': -8.9474e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1436,0 ka : CO₂ 259,4 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 25,25 Pa, 259,5 ppm d'air sec à 97318 Pa
            { '🕰': '🐾', '🔺⏳': 0.0275, '🔺⚖️🏭': -9.7962e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1408,5 ka : CO₂ 258,2 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 25,13 Pa, 258,2 ppm d'air sec à 97318 Pa
            { '🕰': '🐾', '🔺⏳': 0.0295, '🔺⚖️🏭': -1.0455e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1379,0 ka : CO₂ 256,8 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 25,00 Pa, 256,9 ppm d'air sec à 97318 Pa
            { '🕰': '🐾', '🔺⏳': 0.021, '🔺⚖️🏭': -7.4097e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1358,0 ka : CO₂ 255,8 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,90 Pa, 255,9 ppm d'air sec à 97318 Pa
            { '🕰': '🐾', '🔺⏳': 0.0315, '🔺⚖️🏭': -1.1062e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1326,5 ka : CO₂ 254,4 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,76 Pa, 254,5 ppm d'air sec à 97318 Pa
            { '🕰': '🐾', '🔺⏳': 0.0375, '🔺⚖️🏭': -1.3089e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1289,0 ka : CO₂ 252,7 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,60 Pa, 252,8 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.033, '🔺⚖️🏭': -4.7037e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1256,0 ka : CO₂ 252,1 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,54 Pa, 252,2 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.018, '🔺⚖️🏭': -2.3238e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1238,0 ka : CO₂ 251,8 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,51 Pa, 251,9 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.034, '🔺⚖️🏭': -4.3817e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1204,0 ka : CO₂ 251,2 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,45 Pa, 251,3 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.02, '🔺⚖️🏭': -2.5728e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1184,0 ka : CO₂ 250,9 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,42 Pa, 251,0 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.06, '🔺⚖️🏭': -7.6982e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1124,0 ka : CO₂ 249,9 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,33 Pa, 250,0 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.054, '🔺⚖️🏭': -6.9022e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1070,0 ka : CO₂ 249,0 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,24 Pa, 249,1 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.021, '🔺⚖️🏭': -2.6775e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1049,0 ka : CO₂ 248,7 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,20 Pa, 248,7 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.023, '🔺⚖️🏭': -2.9282e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1026,0 ka : CO₂ 248,3 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,17 Pa, 248,3 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.022, '🔺⚖️🏭': -2.7968e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1004,0 ka : CO₂ 247,9 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,13 Pa, 248,0 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.035, '🔺⚖️🏭': -4.4409e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 969,0 ka : CO₂ 247,4 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,08 Pa, 247,4 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.015, '🔺⚖️🏭': -1.9001e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 954,0 ka : CO₂ 247,1 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 24,05 Pa, 247,2 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.0365, '🔺⚖️🏭': -4.6157e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 917,5 ka : CO₂ 246,5 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 23,99 Pa, 246,6 ppm d'air sec à 97316 Pa
            { '🕰': '🐾', '🔺⏳': 0.0435, '🔺⚖️🏭': -5.4863e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 874,0 ka : CO₂ 245,8 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 23,92 Pa, 245,8 ppm d'air sec à 97316 Pa
            { '🕰': '🐾', '🔺⏳': 0.016, '🔺⚖️🏭': -2.0140e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 858,0 ka : CO₂ 245,5 ppm (PhanDA), CH₄ 695 ppb, N₂O 271,2 ppb ; p_CO₂ 23,90 Pa, 245,6 ppm d'air sec à 97316 Pa
            { '🕰': '🐾', '🔺⏳': 0.057, '🔺⚖️🏭': -3.6208e+14, '🔺⚖️🐄': -7.4972e+11, '🔺🍰🧪🍳': -2.1500e-08 },   // → 801,0 ka : CO₂ 198,7 ppm (carottes), CH₄ 428 ppb, N₂O 249,7 ppb
            { '🕰': '🐾', '🔺⏳': 0.019, '🔺⚖️🏭': 4.3776e+14, '🔺⚖️🐄': 5.7156e+11, '🔺🍰🧪🍳': 2.5000e-08 },   // → 782,0 ka : CO₂ 255,4 ppm (carottes), CH₄ 632 ppb, N₂O 274,7 ppb
            { '🕰': '🐾', '🔺⏳': 0.025, '🔺⚖️🏭': -3.4739e+14, '🔺⚖️🐄': -4.7394e+11, '🔺🍰🧪🍳': 4.0750e-09 },   // → 757,0 ka : CO₂ 210,4 ppm (carottes), CH₄ 463 ppb, N₂O 278,8 ppb
            { '🕰': '🐾', '🔺⏳': 0.0295, '🔺⚖️🏭': 2.8059e+12, '🔺⚖️🐄': 1.7477e+11, '🔺🍰🧪🍳': -1.6125e-08 },   // → 727,5 ka : CO₂ 210,8 ppm (carottes), CH₄ 525 ppb, N₂O 262,6 ppb
            { '🕰': '🐾', '🔺⏳': 0.0215, '🔺⚖️🏭': 1.9501e+14, '🔺⚖️🐄': 2.1475e+11, '🔺🍰🧪🍳': 8.8500e-09 },   // → 706,0 ka : CO₂ 236,0 ppm (carottes), CH₄ 602 ppb, N₂O 271,5 ppb
            { '🕰': '🐾', '🔺⏳': 0.072, '🔺⚖️🏭': -3.2025e+14, '🔺⚖️🐄': -6.7701e+11, '🔺🍰🧪🍳': -3.6057e-08 },   // → 634,0 ka : CO₂ 194,5 ppm (carottes), CH₄ 361 ppb, N₂O 235,4 ppb
            { '🕰': '🐾', '🔺⏳': 0.03, '🔺⚖️🏭': 3.4440e+14, '🔺⚖️🐄': 4.3182e+11, '🔺🍰🧪🍳': 2.8557e-08 },   // → 604,0 ka : CO₂ 239,1 ppm (carottes), CH₄ 515 ppb, N₂O 264,0 ppb
            { '🕰': '🐾', '🔺⏳': 0.028, '🔺⚖️🏭': 9.6149e+13, '🔺⚖️🐄': 2.0818e+11, '🔺🍰🧪🍳': -2.1000e-09 },   // → 576,0 ka : CO₂ 251,6 ppm (carottes), CH₄ 589 ppb, N₂O 261,9 ppb
            { '🕰': '🐾', '🔺⏳': 0.034, '🔺⚖️🏭': -3.3577e+14, '🔺⚖️🐄': -5.0778e+11, '🔺🍰🧪🍳': -8.5987e-09 },   // → 542,0 ka : CO₂ 208,1 ppm (carottes), CH₄ 408 ppb, N₂O 253,3 ppb
            { '🕰': '🐾', '🔺⏳': 0.048, '🔺⚖️🏭': 2.4163e+14, '🔺⚖️🐄': 2.7101e+11, '🔺🍰🧪🍳': 3.5487e-09 },   // → 494,0 ka : CO₂ 239,4 ppm (carottes), CH₄ 504 ppb, N₂O 256,8 ppb
            { '🕰': '🐾', '🔺⏳': 0.057, '🔺⚖️🏭': -2.3738e+14, '🔺⚖️🐄': -3.2164e+11, '🔺🍰🧪🍳': -3.0699e-09 },   // → 437,0 ka : CO₂ 208,7 ppm (carottes), CH₄ 390 ppb, N₂O 253,8 ppb
            { '🕰': '🐾', '🔺⏳': 0.033, '🔺⚖️🏭': 5.2379e+14, '🔺⚖️🐄': 7.7815e+11, '🔺🍰🧪🍳': 3.1520e-08 },   // → 404,0 ka : CO₂ 276,5 ppm (carottes), CH₄ 667 ppb, N₂O 285,3 ppb
            { '🕰': '🐾', '🔺⏳': 0.058, '🔺⚖️🏭': -5.5197e+14, '🔺⚖️🐄': -7.9316e+11, '🔺🍰🧪🍳': -5.1243e-08 },   // → 346,0 ka : CO₂ 205,0 ppm (carottes), CH₄ 385 ppb, N₂O 234,1 ppb
            { '🕰': '🐾', '🔺⏳': 0.019, '🔺⚖️🏭': 4.6396e+14, '🔺⚖️🐄': 7.1655e+11, '🔺🍰🧪🍳': 4.7018e-08 },   // → 327,0 ka : CO₂ 265,1 ppm (carottes), CH₄ 639 ppb, N₂O 281,1 ppb
            { '🕰': '🐾', '🔺⏳': 0.0345, '🔺⚖️🏭': -4.0722e+14, '🔺⚖️🐄': -5.2827e+11, '🔺🍰🧪🍳': -5.2375e-08 },   // → 292,5 ka : CO₂ 212,3 ppm (carottes), CH₄ 452 ppb, N₂O 228,7 ppb
            { '🕰': '🐾', '🔺⏳': 0.0225, '🔺⚖️🏭': -1.6712e+14, '🔺⚖️🐄': -8.7474e+09, '🔺🍰🧪🍳': 1.1714e-08 },   // → 270,0 ka : CO₂ 190,7 ppm (carottes), CH₄ 448 ppb, N₂O 240,4 ppb
            { '🕰': '🐾', '🔺⏳': 0.0365, '🔺⚖️🏭': 3.9292e+14, '🔺⚖️🐄': -4.1928e+10, '🔺🍰🧪🍳': 2.2233e-08 },   // → 233,5 ka : CO₂ 241,6 ppm (carottes), CH₄ 434 ppb, N₂O 262,6 ppb
            { '🕰': '🐾', '🔺⏳': 0.0215, '🔺⚖️🏭': 5.6741e+13, '🔺⚖️🐄': 4.2526e+11, '🔺🍰🧪🍳': -1.1947e-08 },   // → 212,0 ka : CO₂ 248,9 ppm (carottes), CH₄ 585 ppb, N₂O 250,7 ppb
            { '🕰': '🐾', '🔺⏳': 0.073, '🔺⚖️🏭': -3.8906e+14, '🔺⚖️🐄': -5.1412e+11, '🔺🍰🧪🍳': -3.6712e-08 },   // → 139,0 ka : CO₂ 198,6 ppm (carottes), CH₄ 402 ppb, N₂O 214,0 ppb
            { '🕰': '🐾', '🔺⏳': 0.016, '🔺⚖️🏭': 6.1142e+14, '🔺⚖️🐄': 5.8154e+11, '🔺🍰🧪🍳': 4.9312e-08 },   // → 123,0 ka : CO₂ 277,8 ppm (carottes), CH₄ 609 ppb, N₂O 263,3 ppb
            { '🕰': '🐾', '🔺⏳': 0.0645, '🔺⚖️🏭': -4.1209e+14, '🔺⚖️🐄': -3.0397e+11, '🔺🍰🧪🍳': -1.0850e-08 },   // → 58,5 ka : CO₂ 224,4 ppm (carottes), CH₄ 501 ppb, N₂O 252,5 ppb
            { '🕰': '🐾', '🔺⏳': 0.0389, '🔺⚖️🏭': -2.5409e+14, '🔺⚖️🐄': -3.7014e+11, '🔺🍰🧪🍳': -4.4520e-08 },   // → 19,6 ka : CO₂ 191,5 ppm (carottes), CH₄ 369 ppb, N₂O 207,9 ppb
            { '🕰': '🐾', '🔺⏳': 0.007875, '🔺⚖️🏭': 5.0069e+14, '🔺⚖️🐄': 6.0480e+11, '🔺🍰🧪🍳': 3.8912e-08 }    // → 11,7 ka : CO₂ 256,3 ppm (carottes), CH₄ 584 ppb, N₂O 246,8 ppb
        ],
        '🦘': [   // 2 clics
            { '🕰': '🦘', '🔺⏳': 2.559, '🔺⚖️🏭': -7.0832e+14, '🔺⚖️🐄': -9.2022e+11, '🔺🍰🧪🍳': -6.9775e-08 },   // → 21,0 ka : CO₂ 189,9 ppm (carottes), CH₄ 368 ppb, N₂O 201,4 ppb
            { '🕰': '🦘', '🔺⏳': 0.009275, '🔺⚖️🏭': 5.1248e+14, '🔺⚖️🐄': 6.0819e+11, '🔺🍰🧪🍳': 4.5417e-08 }    // → 11,7 ka : CO₂ 256,3 ppm (carottes), CH₄ 584 ppb, N₂O 246,8 ppb
        ]
    },
    '🛖': [   // racine : CO₂ 256,3 ppm (règle à ▶ : 256,3), CH₄ 584 ppb ; 3 clics
        { '🕰': '💫', '🔺⏳': 0.0039, '🔺⚖️🏭': 3.0963e+13, '🔺⚖️🐄': 1.2215e+11, '🔺🍰🧪🍳': 1.0712e-08 },   // → 7,8 ka : CO₂ 260,3 ppm (carottes), CH₄ 628 ppb, N₂O 257,6 ppb
        { '🕰': '💫', '🔺⏳': 0.0039, '🔺⚖️🏭': 9.8304e+13, '🔺⚖️🐄': -1.5208e+11, '🔺🍰🧪🍳': 5.8574e-09 },   // → 3,9 ka : CO₂ 273,1 ppm (carottes), CH₄ 573 ppb, N₂O 263,4 ppb
        { '🕰': '💫', '🔺⏳': 0.00365, '🔺⚖️🏭': 2.8836e+13, '🔺⚖️🐄': 3.7094e+11, '🔺🍰🧪🍳': 7.7906e-09 }    // → 275 ans : CO₂ 276,8 ppm (Law Dome), CH₄ 705 ppb, N₂O 271,2 ppb
    ],
    '🚂': [   // racine : CO₂ 276,8 ppm (règle à ▶ : 276,8), CH₄ 705 ppb ; 4 clics
        { '🕰': '💫', '🔺⏳': 0.000125, '🔺⚖️🏭': 9.8053e+13, '🔺⚖️🐄': 3.4688e+11, '🔺🍰🧪🍳': 3.5000e-09, '🔺⚖️✈': 2.4927e+07 },   // → 150 ans : CO₂ 289,5 ppm (Law Dome), CH₄ 829 ppb, N₂O 274,7 ppb, SO₄ 4,249e+08 kg (CEDS : SO₂ 7,7 Tg/an)
        { '🕰': '💫', '🔺⏳': 7.5e-05, '🔺⚖️🏭': 1.6754e+14, '🔺⚖️🐄': 8.1220e+11, '🔺🍰🧪🍳': 1.3000e-08, '🔺⚖️✈': 3.0263e+08 },   // → 75 ans : CO₂ 311,2 ppm (Law Dome), CH₄ 1117 ppb, N₂O 287,7 ppb, SO₄ 7,276e+08 kg (CEDS : SO₂ 56,1 Tg/an)
        { '🕰': '💫', '🔺⏳': 2.5e-05, '🔺⚖️🏭': 1.4207e+14, '🔺⚖️🐄': 9.0730e+11, '🔺🍰🧪🍳': 1.1400e-08, '🔺⚖️✈': 4.6560e+08 },   // → 50 ans : CO₂ 329,6 ppm (Law Dome), CH₄ 1440 ppb, N₂O 299,1 ppb, SO₄ 1,193e+09 kg (CEDS : SO₂ 130,7 Tg/an)
        { '🕰': '💫', '🔺⏳': 2.5e-05, '🔺⚖️🏭': 2.8724e+14, '🔺⚖️🐄': 8.0024e+11, '🔺🍰🧪🍳': 1.6300e-08 }    // → 25 ans : CO₂ 366,8 ppm (Law Dome), CH₄ 1724 ppb, N₂O 315,4 ppb
    ]
};

// CO₂ [kg] des racines des époques à CO₂ PhanDA ou mesuré (configTimeline.js) — P_1atm = 97334.8 Pa (air sec de 📱).
window.CLICS_CYAN_RACINES = {
    '🪼': 2.5633e+16,   // p_CO₂ 317,454 Pa = 3261,5 ppm de PhanDA × P_1atm ; air sec 81222 Pa → 3908,5 ppm d'air sec
    '🍄': 1.1176e+16,   // p_CO₂ 141,198 Pa = 1450,6 ppm de PhanDA × P_1atm ; air sec 98862 Pa → 1428,2 ppm d'air sec
    '🦕': 5.7341e+15,   // p_CO₂ 72,619 Pa = 746,1 ppm de PhanDA × P_1atm ; air sec 101643 Pa → 714,5 ppm d'air sec
    '🦤': 6.7644e+15,   // p_CO₂ 85,321 Pa = 876,6 ppm de PhanDA × P_1atm ; air sec 97410 Pa → 875,9 ppm d'air sec
    '🐊': 1.5579e+16,   // p_CO₂ 196,616 Pa = 2020,0 ppm de Tierney 2022 × P_1atm ; air sec 97580 Pa → 2014,9 ppm d'air sec
    '🏔': 5.6499e+15,   // p_CO₂ 71,258 Pa = 732,1 ppm de PhanDA × P_1atm ; air sec 97389 Pa → 731,7 ppm d'air sec
    '🦣': 2.1741e+15,   // p_CO₂ 27,414 Pa = 281,7 ppm de PhanDA × P_1atm ; air sec 97322 Pa → 281,7 ppm d'air sec
    '🛖': 1.9783e+15,   // CO₂ 256,3 ppm d'air sec mesuré à ▶ (carottes)
    '🚂': 2.1364e+15,   // CO₂ 276,8 ppm d'air sec mesuré à ▶ (Law Dome)
    '💀': 5.8172e+15,   // p_CO₂ 73,671 Pa = 756,9 ppm de PhanDA × P_1atm ; air sec 101637 Pa → 724,8 ppm d'air sec
};

// CH₄ [kg] des racines tenues à la fraction de CH₄ de 🚂 (configTimeline.js, encadré « CH₄ DES ÉPOQUES ») ou mesurées à ▶.
window.CLICS_CYAN_RACINES_CH4 = {
    '🪼': 1.6858e+12,   // CH₄ 705,3 ppb d'air sec, celui de 🚂, à 81222 Pa
    '🛖': 1.6430e+12,   // CH₄ 584,1 ppb d'air sec, mesuré à ▶ (carottes), à 97318 Pa
    '🚂': 1.9840e+12,   // CH₄ 705,3 ppb d'air sec, mesuré à ▶ (Law Dome), à 97321 Pa
};

// N₂O [mol/mol d'air sec] des racines mesurées à ▶ (configTimeline.js).
window.CLICS_CYAN_RACINES_N2O = {
    '🛖': 2.4684e-07,   // N₂O 246,8 ppb d'air sec mesuré à ▶ (carottes)
    '🚂': 2.7120e-07,   // N₂O 271,2 ppb d'air sec mesuré à ▶ (Law Dome)
};
