// File: API_BILAN/data/trenberth_caron_oht.js
// Desc: Transport de chaleur OCÉANIQUE vers le pôle MESURÉ, Trenberth & Caron 2001 (J. Climate 14:3433) : résidu du bilan de
//       l'atmosphère sous ERBE (réanalyses NCEP–NCAR et ECMWF, 1985–1989), table symétrique en |φ| [°] : moyenne des deux réanalyses
//       et des deux hémisphères [PW], erreur déclarée [PW]. Seules les latitudes mesurées dans les deux hémisphères (jusqu'à 65,6°).
//       Lue par physics/meridien.js (profilHumide : convergence océanique prescrite).
//       Engendré par data/sources/trenberth_caron_oht.py — ne pas éditer.
// Copyright 2026 DNAvatar.org - Arnaud Maignan
'use strict';
window.TRENBERTH_CARON_OHT = {"periode": "1985-02/1989-04", "colonnes": ["lat", "PW", "erreur_PW"], "lignes": [[1.4, 0.32, 0.37], [4.19, 0.8425, 0.36], [6.98, 1.17, 0.345], [9.77, 1.385, 0.335], [12.56, 1.53, 0.325], [15.35, 1.585, 0.305], [18.14, 1.5525, 0.295], [20.93, 1.46, 0.28], [23.72, 1.3425, 0.27], [26.51, 1.2225, 0.26], [29.3, 1.1275, 0.24], [32.09, 1.025, 0.23], [34.88, 0.885, 0.21], [37.67, 0.69, 0.195], [40.46, 0.4925, 0.18], [43.25, 0.385, 0.165], [46.04, 0.3825, 0.145], [48.84, 0.4, 0.13], [51.63, 0.3925, 0.11], [54.42, 0.36, 0.085], [57.21, 0.295, 0.07], [60.0, 0.23, 0.045], [62.79, 0.155, 0.025], [65.58, 0.1125, 0.0]]};
