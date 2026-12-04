// File: API_BILAN/config/clics_cyan.js
// Desc: SÉQUENCES DE CLICS des époques à clics de la courbe cyan (🪼 🍄 🦕 🦤 🐊 🏔 🦣 — chemins 🐾 et 🦘), lues par
//       config/configTimeline.js (🕰.order) : un clic par date de la règle — les ▶ des époques (points violets), les extrema de la
//       cyan dont elle s'éloigne ensuite d'au moins 2 °C, le milieu de chaque petit contre-mouvement de 1 à 2 °C entre deux extrema ;
//       le dernier clic arrive à ◀. Chaque clic porte CE QUI CHANGE EN LUI : 🔺⏳ [Ma], 🔺⚖️🏭 et 🔺⚖️🐄 [kg] (et 🔺⚖️🫁 [kg] sur 🪼), l'écart des masses de
//       CO₂ et de CH₄ mesurées entre son départ et son arrivée (le premier part de la racine de l'époque) ; CLICS.jouer les cumule,
//       getMasses les ajoute à la racine. CO₂ : carottes antarctiques (Bereiter et al. 2015, ± 1 ka) jusqu'à 805,7 ka, PhanDA
//       (Judd et al. 2024, CO2_50 en ln entre étages) au-delà ; CH₄ : carottes (Loulergue et al. 2008) sur 🦣, règle de Beerling et
//       al. 2011 de 🍄 à 🏔, la fraction de 🚂 sur 🪼 (encadré « CH₄ DES ÉPOQUES »), inchangé ailleurs. ⚠️ Des MESURES imposées : le moteur n'a pas de cycle
//       long du carbone (dégazage, altération) — à ce CO₂ mesuré, quelle température.
//       CO₂ de PhanDA : une PRESSION PARTIELLE (pCO₂ des proxys, µatm écrits « ppm » à 1 atm), tenue à p_CO₂ = x × P_1atm (P_1atm :
//       l'air sec de 📱) à la pression de l'époque ; window.CLICS_CYAN_RACINES : le CO₂ des racines, de même.
//       Engendré par CO2/scripts/histoire/clics_cyan.py — ne pas éditer.
// Copyright 2026 DNAvatar.org - Arnaud Maignan
'use strict';
window.CLICS_CYAN = {
    '🪼': [   // racine : CO₂ 3908,5 ppm (règle à ▶ : 3261,5), CH₄ 697 ppb ; 7 clics
        { '🕰': '💫', '🔺⏳': 13.55, '🔺⚖️🏭': 0.0000e+00, '🔺⚖️🐄': 0.0000e+00 },   // → 525,250 Ma : CO₂ 3261,5 ppm (PhanDA), CH₄ 697 ppb ; p_CO₂ 317,45 Pa, 3908,5 ppm d'air sec à 81222 Pa
        { '🕰': '💫', '🔺⏳': 43.285, '🔺⚖️🏭': 0.0000e+00, '🔺⚖️🐄': 0.0000e+00 },   // → 481,965 Ma : CO₂ 3261,5 ppm (PhanDA), CH₄ 697 ppb ; p_CO₂ 317,45 Pa, 3908,5 ppm d'air sec à 81222 Pa
        { '🕰': '💫', '🔺⏳': 41.135, '🔺⚖️🏭': -2.0793e+16, '🔺⚖️🐄': 1.2158e+11, '🔺⚖️🫁': 3.6310e+17 },   // → 440,830 Ma : CO₂ 620,4 ppm (PhanDA), CH₄ 697 ppb ; p_CO₂ 60,39 Pa, 687,8 ppm d'air sec à 87806 Pa, O₂ 6,70 → 13,34 % (Mills et al. 2023, fig. 6, à 481,965 et 440,83 Ma ; encadré O₂ de 🪼 dans configTimeline.js)
        { '🕰': '💫', '🔺⏳': 5.07, '🔺⚖️🏭': 8.6375e+13, '🔺⚖️🐄': 1.8983e+07 },   // → 435,760 Ma : CO₂ 631,5 ppm (PhanDA), CH₄ 697 ppb ; p_CO₂ 61,47 Pa, 700,0 ppm d'air sec à 87807 Pa
        { '🕰': '💫', '🔺⏳': 3.985, '🔺⚖️🏭': -9.8266e+14, '🔺⚖️🐄': -2.4963e+08 },   // → 431,775 Ma : CO₂ 505,5 ppm (PhanDA), CH₄ 697 ppb ; p_CO₂ 49,20 Pa, 560,4 ppm d'air sec à 87788 Pa
        { '🕰': '💫', '🔺⏳': 7.905, '🔺⚖️🏭': 5.7609e+15, '🔺⚖️🐄': 1.4635e+09 },   // → 423,870 Ma : CO₂ 1244,5 ppm (PhanDA), CH₄ 697 ppb ; p_CO₂ 121,13 Pa, 1378,1 ppm d'air sec à 87899 Pa
        { '🕰': '💫', '🔺⏳': 4.67, '🔺⚖️🏭': 1.6059e+15, '🔺⚖️🐄': 4.0792e+08 }    // → 419,200 Ma : CO₂ 1450,6 ppm (PhanDA), CH₄ 697 ppb ; p_CO₂ 141,20 Pa, 1605,8 ppm d'air sec à 87930 Pa
    ],
    '🍄': [   // racine : CO₂ 1428,2 ppm (règle à ▶ : 1450,6), CH₄ 3614 ppb ; 10 clics
        { '🕰': '💫', '🔺⏳': 29.4, '🔺⚖️🏭': -5.7161e+15, '🔺⚖️🐄': -1.9549e+12 },   // → 389,800 Ma : CO₂ 708,4 ppm (PhanDA), CH₄ 2931 ppb ; p_CO₂ 68,95 Pa, 698,2 ppm d'air sec à 98752 Pa
        { '🕰': '💫', '🔺⏳': 14.8, '🔺⚖️🏭': 2.1061e+15, '🔺⚖️🐄': 1.3902e+12 },   // → 375,000 Ma : CO₂ 981,8 ppm (PhanDA), CH₄ 3418 ppb ; p_CO₂ 95,57 Pa, 967,3 ppm d'air sec à 98793 Pa
        { '🕰': '💫', '🔺⏳': 48.13, '🔺⚖️🏭': -4.8651e+15, '🔺⚖️🐄': -2.3923e+12 },   // → 326,870 Ma : CO₂ 350,4 ppm (PhanDA), CH₄ 2580 ppb ; p_CO₂ 34,10 Pa, 345,5 ppm d'air sec à 98699 Pa
        { '🕰': '💫', '🔺⏳': 15.785, '🔺⚖️🏭': -9.9807e+13, '🔺⚖️🐄': -5.4508e+07 },   // → 311,085 Ma : CO₂ 337,4 ppm (PhanDA), CH₄ 2580 ppb ; p_CO₂ 32,84 Pa, 332,8 ppm d'air sec à 98697 Pa
        { '🕰': '💫', '🔺⏳': 5.735, '🔺⚖️🏭': 6.8620e+14, '🔺⚖️🐄': 6.4524e+08 },   // → 305,350 Ma : CO₂ 426,5 ppm (PhanDA), CH₄ 2580 ppb ; p_CO₂ 41,51 Pa, 420,5 ppm d'air sec à 98711 Pa
        { '🕰': '💫', '🔺⏳': 13.335, '🔺⚖️🏭': 3.1650e+14, '🔺⚖️🐄': 2.9761e+08 },   // → 292,015 Ma : CO₂ 467,5 ppm (PhanDA), CH₄ 2580 ppb ; p_CO₂ 45,51 Pa, 461,0 ppm d'air sec à 98717 Pa
        { '🕰': '💫', '🔺⏳': 20.225, '🔺⚖️🏭': -9.9180e+14, '🔺⚖️🐄': -9.3260e+08 },   // → 271,790 Ma : CO₂ 338,8 ppm (PhanDA), CH₄ 2580 ppb ; p_CO₂ 32,98 Pa, 334,2 ppm d'air sec à 98698 Pa
        { '🕰': '💫', '🔺⏳': 14.895, '🔺⚖️🏭': 2.0415e+15, '🔺⚖️🐄': 3.2175e+11 },   // → 256,895 Ma : CO₂ 603,8 ppm (PhanDA), CH₄ 2692 ppb ; p_CO₂ 58,77 Pa, 595,2 ppm d'air sec à 98737 Pa
        { '🕰': '💫', '🔺⏳': 3.825, '🔺⚖️🏭': 1.4298e+15, '🔺⚖️🐄': 1.1409e+12 },   // → 253,070 Ma : CO₂ 789,3 ppm (PhanDA), CH₄ 3092 ppb ; p_CO₂ 76,83 Pa, 777,9 ppm d'air sec à 98764 Pa
        { '🕰': '💫', '🔺⏳': 0.87, '🔺⚖️🏭': -2.5004e+14, '🔺⚖️🐄': -1.7879e+11 }    // → 252,200 Ma : CO₂ 756,9 ppm (PhanDA), CH₄ 3029 ppb ; p_CO₂ 73,67 Pa, 746,0 ppm d'air sec à 98760 Pa
    ],
    '🦕': [   // racine : CO₂ 714,5 ppm (règle à ▶ : 746,1), CH₄ 3008 ppb ; 11 clics
        { '🕰': '💫', '🔺⏳': 1.012, '🔺⚖️🏭': -2.7319e+14, '🔺⚖️🐄': -2.1384e+11 },   // → 250,890 Ma : CO₂ 710,5 ppm (PhanDA), CH₄ 2935 ppb ; p_CO₂ 69,16 Pa, 680,4 ppm d'air sec à 101637 Pa
        { '🕰': '💫', '🔺⏳': 11.66, '🔺⚖️🏭': 2.8553e+13, '🔺⚖️🐄': 2.2792e+10 },   // → 239,230 Ma : CO₂ 714,2 ppm (PhanDA), CH₄ 2943 ppb ; p_CO₂ 69,52 Pa, 684,0 ppm d'air sec à 101638 Pa
        { '🕰': '💫', '🔺⏳': 22.71, '🔺⚖️🏭': 2.2338e+15, '🔺⚖️🐄': 1.4932e+12 },   // → 216,520 Ma : CO₂ 1005,0 ppm (PhanDA), CH₄ 3452 ppb ; p_CO₂ 97,82 Pa, 962,1 ppm d'air sec à 101681 Pa
        { '🕰': '💫', '🔺⏳': 12.97, '🔺⚖️🏭': 2.0029e+15, '🔺⚖️🐄': 4.7539e+11 },   // → 203,550 Ma : CO₂ 1265,8 ppm (PhanDA), CH₄ 3614 ppb ; p_CO₂ 123,21 Pa, 1211,2 ppm d'air sec à 101719 Pa
        { '🕰': '💫', '🔺⏳': 24.1, '🔺⚖️🏭': -3.6001e+15, '🔺⚖️🐄': -1.4889e+12 },   // → 179,450 Ma : CO₂ 797,1 ppm (PhanDA), CH₄ 3107 ppb ; p_CO₂ 77,58 Pa, 763,3 ppm d'air sec à 101650 Pa
        { '🕰': '💫', '🔺⏳': 12.72, '🔺⚖️🏭': 1.0637e+15, '🔺⚖️🐄': 7.0023e+11 },   // → 166,730 Ma : CO₂ 935,6 ppm (PhanDA), CH₄ 3346 ppb ; p_CO₂ 91,06 Pa, 895,7 ppm d'air sec à 101671 Pa
        { '🕰': '💫', '🔺⏳': 49.43, '🔺⚖️🏭': -5.2852e+14, '🔺⚖️🐄': -3.3399e+11 },   // → 117,300 Ma : CO₂ 866,8 ppm (PhanDA), CH₄ 3232 ppb ; p_CO₂ 84,37 Pa, 829,9 ppm d'air sec à 101661 Pa
        { '🕰': '💫', '🔺⏳': 10.45, '🔺⚖️🏭': -4.1747e+14, '🔺⚖️🐄': -2.8304e+11 },   // → 106,850 Ma : CO₂ 812,4 ppm (PhanDA), CH₄ 3135 ppb ; p_CO₂ 79,08 Pa, 777,9 ppm d'air sec à 101652 Pa
        { '🕰': '💫', '🔺⏳': 15.205, '🔺⚖️🏭': -4.4889e+14, '🔺⚖️🐄': -3.2621e+11 },   // → 91,645 Ma : CO₂ 754,0 ppm (PhanDA), CH₄ 3024 ppb ; p_CO₂ 73,39 Pa, 722,0 ppm d'air sec à 101644 Pa
        { '🕰': '💫', '🔺⏳': 22.56, '🔺⚖️🏭': 1.4483e+15, '🔺⚖️🐄': 9.7562e+11 },   // → 69,085 Ma : CO₂ 942,5 ppm (PhanDA), CH₄ 3357 ppb ; p_CO₂ 91,74 Pa, 902,3 ppm d'air sec à 101672 Pa
        { '🕰': '🎇', '🔺⏳': 3.085, '🔺⚖️🏭': -5.0654e+14, '🔺⚖️🐄': -3.1714e+11 }    // → 66,000 Ma : CO₂ 876,6 ppm (PhanDA), CH₄ 3248 ppb ; p_CO₂ 85,32 Pa, 839,3 ppm d'air sec à 101662 Pa
    ],
    '🦤': [   // racine : CO₂ 875,9 ppm (règle à ▶ : 876,6), CH₄ 3248 ppb ; 3 clics
        { '🕰': '💫', '🔺⏳': 3.38, '🔺⚖️🏭': -5.1651e+14, '🔺⚖️🐄': -3.3442e+11 },   // → 62,620 Ma : CO₂ 809,6 ppm (PhanDA), CH₄ 3130 ppb ; p_CO₂ 78,80 Pa, 809,1 ppm d'air sec à 97400 Pa
        { '🕰': '💫', '🔺⏳': 5, '🔺⚖️🏭': 1.1413e+15, '🔺⚖️🐄': 7.0613e+11 },   // → 57,620 Ma : CO₂ 957,6 ppm (PhanDA), CH₄ 3380 ppb ; p_CO₂ 93,21 Pa, 956,7 ppm d'air sec à 97422 Pa
        { '🕰': '💫', '🔺⏳': 1.62, '🔺⚖️🏭': 2.1851e+15, '🔺⚖️🐄': 6.6081e+11 }    // → 56,000 Ma : CO₂ 1240,9 ppm (PhanDA), CH₄ 3614 ppb ; p_CO₂ 120,79 Pa, 1239,3 ppm d'air sec à 97464 Pa
    ],
    '🐊': [   // racine : CO₂ 1239,3 ppm (règle à ▶ : 1240,9), CH₄ 3614 ppb ; 3 clics
        { '🕰': '💫', '🔺⏳': 0.15, '🔺⚖️🏭': 2.3242e+14, '🔺⚖️🐄': 3.2377e+08 },   // → 55,850 Ma : CO₂ 1271,1 ppm (PhanDA), CH₄ 3614 ppb ; p_CO₂ 123,72 Pa, 1269,3 ppm d'air sec à 97469 Pa
        { '🕰': '💫', '🔺⏳': 13.89, '🔺⚖️🏭': -2.3972e+15, '🔺⚖️🐄': -6.4952e+11 },   // → 41,960 Ma : CO₂ 960,2 ppm (PhanDA), CH₄ 3384 ppb ; p_CO₂ 93,46 Pa, 959,4 ppm d'air sec à 97423 Pa
        { '🕰': '💫', '🔺⏳': 7.56, '🔺⚖️🏭': -1.6178e+15, '🔺⚖️🐄': -1.0367e+12 }    // → 34,400 Ma : CO₂ 750,5 ppm (PhanDA), CH₄ 3017 ppb ; p_CO₂ 73,05 Pa, 750,0 ppm d'air sec à 97391 Pa
    ],
    '🏔': [   // racine : CO₂ 731,7 ppm (règle à ▶ : 732,1), CH₄ 2980 ppb ; 2 clics
        { '🕰': '💫', '🔺⏳': 13.9175, '🔺⚖️🏭': -1.1038e+15, '🔺⚖️🐄': -9.1405e+11 },   // → 19,983 Ma : CO₂ 589,0 ppm (PhanDA), CH₄ 2655 ppb ; p_CO₂ 57,33 Pa, 588,8 ppm d'air sec à 97367 Pa
        { '🕰': '💫', '🔺⏳': 17.4025, '🔺⚖️🏭': -2.3719e+15, '🔺⚖️🐄': -2.1425e+11 }    // → 2,580 Ma : CO₂ 281,7 ppm (PhanDA), CH₄ 2580 ppb ; p_CO₂ 27,41 Pa, 281,7 ppm d'air sec à 97322 Pa
    ],
    '🦣': {   // racine : CO₂ 281,7 ppm (règle à ▶ : 281,7), CH₄ 695 ppb
        '🐾': [   // 73 clics
            { '🕰': '🐾', '🔺⏳': 0.4965, '🔺⚖️🏭': 7.3615e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 2,083 Ma : CO₂ 291,2 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 28,34 Pa, 291,2 ppm d'air sec à 97323 Pa
            { '🕰': '🐾', '🔺⏳': 0.1335, '🔺⚖️🏭': -5.2874e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1,950 Ma : CO₂ 284,3 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 27,68 Pa, 284,4 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.019, '🔺⚖️🏭': -7.4237e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,931 Ma : CO₂ 283,4 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 27,58 Pa, 283,4 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.028, '🔺⚖️🏭': -1.0894e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1,903 Ma : CO₂ 282,0 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 27,44 Pa, 282,0 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.016, '🔺⚖️🏭': -6.2008e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,887 Ma : CO₂ 281,2 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 27,37 Pa, 281,2 ppm d'air sec à 97322 Pa
            { '🕰': '🐾', '🔺⏳': 0.023, '🔺⚖️🏭': -8.8827e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,864 Ma : CO₂ 280,0 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 27,25 Pa, 280,0 ppm d'air sec à 97321 Pa
            { '🕰': '🐾', '🔺⏳': 0.014, '🔺⚖️🏭': -5.3891e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,850 Ma : CO₂ 279,3 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 27,19 Pa, 279,4 ppm d'air sec à 97321 Pa
            { '🕰': '🐾', '🔺⏳': 0.04, '🔺⚖️🏭': -1.5323e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1,810 Ma : CO₂ 277,3 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 26,99 Pa, 277,4 ppm d'air sec à 97321 Pa
            { '🕰': '🐾', '🔺⏳': 0.023, '🔺⚖️🏭': -8.7620e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,787 Ma : CO₂ 276,2 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 26,88 Pa, 276,2 ppm d'air sec à 97321 Pa
            { '🕰': '🐾', '🔺⏳': 0.012, '🔺⚖️🏭': -4.5570e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,775 Ma : CO₂ 275,6 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 26,83 Pa, 275,6 ppm d'air sec à 97321 Pa
            { '🕰': '🐾', '🔺⏳': 0.0305, '🔺⚖️🏭': -1.1539e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1,744 Ma : CO₂ 274,1 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 26,68 Pa, 274,1 ppm d'air sec à 97321 Pa
            { '🕰': '🐾', '🔺⏳': 0.0305, '🔺⚖️🏭': -1.1476e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1,714 Ma : CO₂ 272,6 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 26,54 Pa, 272,7 ppm d'air sec à 97320 Pa
            { '🕰': '🐾', '🔺⏳': 0.018, '🔺⚖️🏭': -6.7433e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,696 Ma : CO₂ 271,7 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 26,45 Pa, 271,8 ppm d'air sec à 97320 Pa
            { '🕰': '🐾', '🔺⏳': 0.011, '🔺⚖️🏭': -4.1104e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,685 Ma : CO₂ 271,2 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 26,40 Pa, 271,3 ppm d'air sec à 97320 Pa
            { '🕰': '🐾', '🔺⏳': 0.021, '🔺⚖️🏭': -7.8248e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,664 Ma : CO₂ 270,2 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 26,30 Pa, 270,2 ppm d'air sec à 97320 Pa
            { '🕰': '🐾', '🔺⏳': 0.03, '🔺⚖️🏭': -1.1128e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1,634 Ma : CO₂ 268,8 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 26,16 Pa, 268,8 ppm d'air sec à 97320 Pa
            { '🕰': '🐾', '🔺⏳': 0.0165, '🔺⚖️🏭': -6.0945e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,617 Ma : CO₂ 268,0 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 26,08 Pa, 268,0 ppm d'air sec à 97320 Pa
            { '🕰': '🐾', '🔺⏳': 0.0375, '🔺⚖️🏭': -1.3785e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1,580 Ma : CO₂ 266,2 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 25,91 Pa, 266,2 ppm d'air sec à 97319 Pa
            { '🕰': '🐾', '🔺⏳': 0.017, '🔺⚖️🏭': -6.2195e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,563 Ma : CO₂ 265,4 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 25,83 Pa, 265,4 ppm d'air sec à 97319 Pa
            { '🕰': '🐾', '🔺⏳': 0.017, '🔺⚖️🏭': -6.2003e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,546 Ma : CO₂ 264,6 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 25,75 Pa, 264,6 ppm d'air sec à 97319 Pa
            { '🕰': '🐾', '🔺⏳': 0.011, '🔺⚖️🏭': -4.0020e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,535 Ma : CO₂ 264,1 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 25,70 Pa, 264,1 ppm d'air sec à 97319 Pa
            { '🕰': '🐾', '🔺⏳': 0.0225, '🔺⚖️🏭': -8.1614e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,512 Ma : CO₂ 263,0 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 25,60 Pa, 263,0 ppm d'air sec à 97319 Pa
            { '🕰': '🐾', '🔺⏳': 0.0265, '🔺⚖️🏭': -9.5704e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,486 Ma : CO₂ 261,8 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 25,48 Pa, 261,8 ppm d'air sec à 97319 Pa
            { '🕰': '🐾', '🔺⏳': 0.027, '🔺⚖️🏭': -9.7046e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,459 Ma : CO₂ 260,5 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 25,36 Pa, 260,5 ppm d'air sec à 97319 Pa
            { '🕰': '🐾', '🔺⏳': 0.01, '🔺⚖️🏭': -3.5824e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,449 Ma : CO₂ 260,0 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 25,31 Pa, 260,1 ppm d'air sec à 97318 Pa
            { '🕰': '🐾', '🔺⏳': 0.0385, '🔺⚖️🏭': -1.3733e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1,411 Ma : CO₂ 258,3 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 25,14 Pa, 258,3 ppm d'air sec à 97318 Pa
            { '🕰': '🐾', '🔺⏳': 0.0315, '🔺⚖️🏭': -1.1166e+13, '🔺⚖️🐄': 0.0000e+00 },   // → 1,379 Ma : CO₂ 256,8 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 25,00 Pa, 256,9 ppm d'air sec à 97318 Pa
            { '🕰': '🐾', '🔺⏳': 0.018, '🔺⚖️🏭': -6.3528e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,361 Ma : CO₂ 256,0 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,92 Pa, 256,0 ppm d'air sec à 97318 Pa
            { '🕰': '🐾', '🔺⏳': 0.019, '🔺⚖️🏭': -6.6834e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,342 Ma : CO₂ 255,1 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,83 Pa, 255,2 ppm d'air sec à 97318 Pa
            { '🕰': '🐾', '🔺⏳': 0.02, '🔺⚖️🏭': -7.0107e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,322 Ma : CO₂ 254,2 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,74 Pa, 254,3 ppm d'air sec à 97318 Pa
            { '🕰': '🐾', '🔺⏳': 0.024, '🔺⚖️🏭': -8.3800e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,298 Ma : CO₂ 253,1 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,64 Pa, 253,2 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.019, '🔺⚖️🏭': -4.8641e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,279 Ma : CO₂ 252,5 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,58 Pa, 252,5 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.017, '🔺⚖️🏭': -2.1981e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,262 Ma : CO₂ 252,2 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,55 Pa, 252,3 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.027, '🔺⚖️🏭': -3.4860e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,235 Ma : CO₂ 251,8 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,50 Pa, 251,8 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.016, '🔺⚖️🏭': -2.0628e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,219 Ma : CO₂ 251,5 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,48 Pa, 251,5 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.031, '🔺⚖️🏭': -3.9904e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,188 Ma : CO₂ 251,0 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,43 Pa, 251,0 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.056, '🔺⚖️🏭': -7.1878e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,132 Ma : CO₂ 250,0 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,34 Pa, 250,1 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.056, '🔺⚖️🏭': -7.1612e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,076 Ma : CO₂ 249,1 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,25 Pa, 249,2 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.027, '🔺⚖️🏭': -3.4432e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,049 Ma : CO₂ 248,7 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,20 Pa, 248,7 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.023, '🔺⚖️🏭': -2.9282e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,026 Ma : CO₂ 248,3 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,17 Pa, 248,3 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.016, '🔺⚖️🏭': -2.0344e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 1,010 Ma : CO₂ 248,0 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,14 Pa, 248,1 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.012, '🔺⚖️🏭': -1.5244e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 998 ka : CO₂ 247,8 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,12 Pa, 247,9 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.029, '🔺⚖️🏭': -3.6789e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 969 ka : CO₂ 247,4 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,08 Pa, 247,4 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.015, '🔺⚖️🏭': -1.9001e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 954 ka : CO₂ 247,1 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,05 Pa, 247,2 ppm d'air sec à 97317 Pa
            { '🕰': '🐾', '🔺⏳': 0.031, '🔺⚖️🏭': -3.9209e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 923 ka : CO₂ 246,6 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 24,00 Pa, 246,6 ppm d'air sec à 97316 Pa
            { '🕰': '🐾', '🔺⏳': 0.019, '🔺⚖️🏭': -2.3992e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 904 ka : CO₂ 246,3 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 23,97 Pa, 246,3 ppm d'air sec à 97316 Pa
            { '🕰': '🐾', '🔺⏳': 0.046, '🔺⚖️🏭': -5.7959e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 858 ka : CO₂ 245,5 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 23,90 Pa, 245,6 ppm d'air sec à 97316 Pa
            { '🕰': '🐾', '🔺⏳': 0.0265, '🔺⚖️🏭': -3.3310e+12, '🔺⚖️🐄': 0.0000e+00 },   // → 832 ka : CO₂ 245,1 ppm (PhanDA), CH₄ 695 ppb ; p_CO₂ 23,86 Pa, 245,2 ppm d'air sec à 97316 Pa
            { '🕰': '🐾', '🔺⏳': 0.0295, '🔺⚖️🏭': -3.5882e+14, '🔺⚖️🐄': 0.0000e+00 },   // → 802 ka : CO₂ 198,7 ppm (carottes), CH₄ 695 ppb
            { '🕰': '🐾', '🔺⏳': 0.021, '🔺⚖️🏭': 4.2649e+14, '🔺⚖️🐄': -1.9316e+11 },   // → 781 ka : CO₂ 253,9 ppm (carottes), CH₄ 626 ppb
            { '🕰': '🐾', '🔺⏳': 0.025, '🔺⚖️🏭': -3.7782e+14, '🔺⚖️🐄': -5.4390e+11 },   // → 756 ka : CO₂ 205,0 ppm (carottes), CH₄ 433 ppb
            { '🕰': '🐾', '🔺⏳': 0.026, '🔺⚖️🏭': 4.5387e+13, '🔺⚖️🐄': 3.2348e+11 },   // → 730 ka : CO₂ 210,9 ppm (carottes), CH₄ 548 ppb
            { '🕰': '🐾', '🔺⏳': 0.024, '🔺⚖️🏭': 1.9420e+14, '🔺⚖️🐄': 1.5100e+11 },   // → 706 ka : CO₂ 236,0 ppm (carottes), CH₄ 602 ppb
            { '🕰': '🐾', '🔺⏳': 0.043, '🔺⚖️🏭': -3.4371e+14, '🔺⚖️🐄': -6.1232e+11 },   // → 663 ka : CO₂ 191,5 ppm (carottes), CH₄ 384 ppb
            { '🕰': '🐾', '🔺⏳': 0.019, '🔺⚖️🏭': 2.9515e+13, '🔺⚖️🐄': 6.6105e+10 },   // → 644 ka : CO₂ 195,3 ppm (carottes), CH₄ 408 ppb
            { '🕰': '🐾', '🔺⏳': 0.043, '🔺⚖️🏭': 2.8670e+14, '🔺⚖️🐄': 3.6712e+11 },   // → 601 ka : CO₂ 232,4 ppm (carottes), CH₄ 538 ppb
            { '🕰': '🐾', '🔺⏳': 0.022, '🔺⚖️🏭': 1.4422e+14, '🔺⚖️🐄': 1.9623e+11 },   // → 579 ka : CO₂ 251,1 ppm (carottes), CH₄ 608 ppb
            { '🕰': '🐾', '🔺⏳': 0.037, '🔺⚖️🏭': -3.3219e+14, '🔺⚖️🐄': -5.6193e+11 },   // → 542 ka : CO₂ 208,1 ppm (carottes), CH₄ 408 ppb
            { '🕰': '🐾', '🔺⏳': 0.048, '🔺⚖️🏭': 2.4162e+14, '🔺⚖️🐄': 2.7101e+11 },   // → 494 ka : CO₂ 239,4 ppm (carottes), CH₄ 504 ppb
            { '🕰': '🐾', '🔺⏳': 0.034, '🔺⚖️🏭': -2.6285e+14, '🔺⚖️🐄': -2.4710e+11 },   // → 460 ka : CO₂ 205,4 ppm (carottes), CH₄ 416 ppb
            { '🕰': '🐾', '🔺⏳': 0.051, '🔺⚖️🏭': 5.7320e+14, '🔺⚖️🐄': 8.1389e+11 },   // → 409 ka : CO₂ 279,6 ppm (carottes), CH₄ 706 ppb
            { '🕰': '🐾', '🔺⏳': 0.044, '🔺⚖️🏭': -6.0523e+14, '🔺⚖️🐄': -7.4311e+11 },   // → 365 ka : CO₂ 201,2 ppm (carottes), CH₄ 442 ppb
            { '🕰': '🐾', '🔺⏳': 0.033, '🔺⚖️🏭': 5.2931e+14, '🔺⚖️🐄': 7.6791e+11 },   // → 332 ka : CO₂ 269,8 ppm (carottes), CH₄ 715 ppb
            { '🕰': '🐾', '🔺⏳': 0.041, '🔺⚖️🏭': -3.5228e+14, '🔺⚖️🐄': -6.6287e+11 },   // → 291 ka : CO₂ 224,1 ppm (carottes), CH₄ 479 ppb
            { '🕰': '🐾', '🔺⏳': 0.02, '🔺⚖️🏭': -2.1331e+14, '🔺⚖️🐄': -7.7668e+10 },   // → 271 ka : CO₂ 196,5 ppm (carottes), CH₄ 451 ppb
            { '🕰': '🐾', '🔺⏳': 0.035, '🔺⚖️🏭': 3.8391e+14, '🔺⚖️🐄': 1.3865e+11 },   // → 236 ka : CO₂ 246,2 ppm (carottes), CH₄ 501 ppb
            { '🕰': '🐾', '🔺⏳': 0.009, '🔺⚖️🏭': -2.1666e+14, '🔺⚖️🐄': 5.6213e+10 },   // → 227 ka : CO₂ 218,2 ppm (carottes), CH₄ 521 ppb
            { '🕰': '🐾', '🔺⏳': 0.011, '🔺⚖️🏭': 1.9132e+14, '🔺⚖️🐄': -4.9658e+10 },   // → 216 ka : CO₂ 243,0 ppm (carottes), CH₄ 503 ppb
            { '🕰': '🐾', '🔺⏳': 0.068, '🔺⚖️🏭': -3.6390e+14, '🔺⚖️🐄': -1.8923e+11 },   // → 148 ka : CO₂ 195,8 ppm (carottes), CH₄ 436 ppb
            { '🕰': '🐾', '🔺⏳': 0.025, '🔺⚖️🏭': 6.3257e+14, '🔺⚖️🐄': 4.8661e+11 },   // → 123 ka : CO₂ 277,8 ppm (carottes), CH₄ 609 ppb
            { '🕰': '🐾', '🔺⏳': 0.0635, '🔺⚖️🏭': -4.2812e+14, '🔺⚖️🐄': -4.5423e+11 },   // → 60 ka : CO₂ 222,3 ppm (carottes), CH₄ 447 ppb
            { '🕰': '🐾', '🔺⏳': 0.0375, '🔺⚖️🏭': -2.6477e+14, '🔺⚖️🐄': -2.2134e+11 },   // → 22 ka : CO₂ 188,0 ppm (carottes), CH₄ 369 ppb
            { '🕰': '🐾', '🔺⏳': 0.010275, '🔺⚖️🏭': 5.2740e+14, '🔺⚖️🐄': 6.0627e+11 }    // → 12 ka : CO₂ 256,3 ppm (carottes), CH₄ 584 ppb
        ],
        '🦘': [   // 2 clics
            { '🕰': '🦘', '🔺⏳': 2.559, '🔺⚖️🏭': -7.0837e+14, '🔺⚖️🐄': -9.2022e+11 },   // → 21 ka : CO₂ 189,9 ppm (carottes), CH₄ 368 ppb
            { '🕰': '🦘', '🔺⏳': 0.009275, '🔺⚖️🏭': 5.1249e+14, '🔺⚖️🐄': 6.0819e+11 }    // → 12 ka : CO₂ 256,3 ppm (carottes), CH₄ 584 ppb
        ]
    }
};

// CO₂ [kg] des racines des époques à CO₂ PhanDA (configTimeline.js) — P_1atm = 97334.8 Pa (air sec de 📱).
window.CLICS_CYAN_RACINES = {
    '🪼': 2.5633e+16,   // p_CO₂ 317,454 Pa = 3261,5 ppm de PhanDA × P_1atm ; air sec 81222 Pa → 3908,5 ppm d'air sec
    '🍄': 1.1176e+16,   // p_CO₂ 141,198 Pa = 1450,6 ppm de PhanDA × P_1atm ; air sec 98862 Pa → 1428,2 ppm d'air sec
    '🦕': 5.7341e+15,   // p_CO₂ 72,619 Pa = 746,1 ppm de PhanDA × P_1atm ; air sec 101643 Pa → 714,5 ppm d'air sec
    '🦤': 6.7644e+15,   // p_CO₂ 85,321 Pa = 876,6 ppm de PhanDA × P_1atm ; air sec 97410 Pa → 875,9 ppm d'air sec
    '🐊': 9.5743e+15,   // p_CO₂ 120,786 Pa = 1240,9 ppm de PhanDA × P_1atm ; air sec 97464 Pa → 1239,3 ppm d'air sec
    '🏔': 5.6499e+15,   // p_CO₂ 71,258 Pa = 732,1 ppm de PhanDA × P_1atm ; air sec 97389 Pa → 731,7 ppm d'air sec
    '🦣': 2.1741e+15,   // p_CO₂ 27,414 Pa = 281,7 ppm de PhanDA × P_1atm ; air sec 97322 Pa → 281,7 ppm d'air sec
    '💀': 5.8172e+15,   // p_CO₂ 73,671 Pa = 756,9 ppm de PhanDA × P_1atm ; air sec 101637 Pa → 724,8 ppm d'air sec
};

// CH₄ [kg] des racines tenues à la fraction de CH₄ de 🚂 (configTimeline.js, encadré « CH₄ DES ÉPOQUES »).
window.CLICS_CYAN_RACINES_CH4 = {
    '🪼': 1.6660e+12,   // CH₄ 697,0 ppb d'air sec, celui de 🚂, à 81222 Pa
};
