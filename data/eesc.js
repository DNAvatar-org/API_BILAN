// File: API_BILAN/data/eesc.js
// Desc: CHLORE STRATOSPHÉRIQUE ÉQUIVALENT (EESC, Newman et al. 2007, Atmos. Chem. Phys. 7:4537, éq. 1 et table 1) : ce que
//       chimie/halogenes.js (eesc) lit en plus des gaz du transfert (data/halogenes.js).
//       · FACTEURS : atomes de chlore et de brome, fraction libérée f à l'âge moyen de l'air de AGE ans ; EESC = Σ (nCl + ALPHA_BR nBr)
//         f ρ(t − AGE). Comptées : treize espèces de la table 1 ; CFC-114, CFC-115 et Halon-1202 ne le sont pas (⚠️ déclaré :
//         4 ppt d'EESC, presque autant en 1964–1980 qu'en 2025 ; la remontée n'en change pas de 0,02 DU).
//       · GAZ : gaz de l'EESC absents du transfert, mesurés de 2018 à 2025 [ppt] : CH₃CCl₃ et halons, 📡 NOAA GML (fichier de
//         l'AGGI) ; CH₃Br et CH₃Cl, 📡 flacons NOAA (Montzka), moyenne simple des sites de fond mesurés l'année (10 ou 11 ;
//         ❔ sans pondération par la latitude). M [kg/mol] et tau [an] : Hodnebrog et al. 2020 (durées de vie WMO 2018) ; bilan
//         de masse après 2025 comme les autres (⚠️ F_SURF 1,07 des gaz détruits dans la stratosphère appliqué aussi à CH₃Br et
//         CH₃Cl, détruits surtout dans la troposphère : ≈ 0,2 DU en 2050).
//       · ZERO_PPT : EESC moyen de 1964–1980 (le zéro de la remontée de l'ozone, EARTH.OZONE_DATE), des fractions reconstruites
//         de Meinshausen et al. 2017 (Geosci. Model Dev. 10:2057 ; RCMIP v5.1.0, « historical »).
//       Engendré par CO2/scripts/eesc_vers_js.py — ne pas éditer. Sources : _donnees_brutes/{newman2007_eesc, noaa_aggi_fractions,
//       noaa_hats_methylhalides, rcmip_v5_1_0, hodnebrog2020_ar6}.
// Version 1.1.0
// Copyright 2026 DNAvatar.org - Arnaud Maignan
window.EESC_DATA = {
    AGE: 3, ALPHA_BR: 60, ZERO_PPT: 846.9,
    FACTEURS: {
        'CFC-11': { nCl: 3, nBr: 0, f: 0.47 },
        'CFC-12': { nCl: 2, nBr: 0, f: 0.23 },
        'CFC-113': { nCl: 3, nBr: 0, f: 0.29 },
        'CCl4': { nCl: 4, nBr: 0, f: 0.56 },
        'CH3CCl3': { nCl: 3, nBr: 0, f: 0.67 },
        'HCFC-22': { nCl: 1, nBr: 0, f: 0.13 },
        'HCFC-141b': { nCl: 2, nBr: 0, f: 0.08 },
        'HCFC-142b': { nCl: 1, nBr: 0, f: 0.01 },
        'Halon-1211': { nCl: 1, nBr: 1, f: 0.62 },
        'Halon-1301': { nCl: 0, nBr: 1, f: 0.28 },
        'Halon-2402': { nCl: 0, nBr: 2, f: 0.65 },
        'CH3Br': { nCl: 0, nBr: 1, f: 0.6 },
        'CH3Cl': { nCl: 1, nBr: 0, f: 0.44 }
    },
    GAZ: {
        'CH3CCl3': { formule: 'CH3CCl3', M: 0.1334, tau: 5.0, an: [2018,2019,2020,2021,2022,2023,2024,2025], ppt: [1.9,1.6,1.4,1.2,1.1,1,0.9,0.8] },
        'Halon-1211': { formule: 'CBrClF2', M: 0.16536, tau: 16.0, an: [2018,2019,2020,2021,2022,2023,2024,2025], ppt: [3.31,3.22,3.11,3.03,2.93,2.84,2.75,2.65] },
        'Halon-1301': { formule: 'CBrF3', M: 0.14891, tau: 72.0, an: [2018,2019,2020,2021,2022,2023,2024,2025], ppt: [3.33,3.33,3.32,3.33,3.33,3.33,3.33,3.33] },
        'Halon-2402': { formule: 'CBrF2CBrF2', M: 0.25982, tau: 28.0, an: [2018,2019,2020,2021,2022,2023,2024,2025], ppt: [0.41,0.4,0.4,0.4,0.4,0.4,0.39,0.38] },
        'CH3Br': { formule: 'CH3Br', M: 0.09494, tau: 0.8, an: [2018,2019,2020,2021,2022,2023,2024,2025], ppt: [6.662,6.642,6.724,6.684,6.593,6.539,6.51,6.607] },
        'CH3Cl': { formule: 'CH3Cl', M: 0.05049, tau: 0.9, an: [2018,2019,2020,2021,2022,2023,2024,2025], ppt: [536.4,537,541.2,538.9,539,532.9,538.1,546.5] }
    }
};
