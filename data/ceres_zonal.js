// File: API_BILAN/data/ceres_zonal.js
// Desc: CONTRÔLE 🎯 : flux au sommet de l'atmosphère et nuages de CERES EBAF-TOA Ed4.2.1 par zone du moteur, 2005-07 – 2015-06
//       [W/m², %, hPa, K]. *_clr_c_mon : ciel clair des zones SANS nuages ; *_clr_t_mon : ciel clair de la région totale (la
//       définition d'un modèle), s'il est dans le fichier. Jamais une entrée du calcul. ENGENDRÉ par
//       CO2/scripts/mesures/ceres_zonal.py — ne pas éditer.
// Copyright 2026 DNAvatar.org - Arnaud Maignan
window.CERES_ZONAL = {
 "source": "CERES EBAF-TOA Edition 4.2.1 (NASA LaRC ; Loeb et al. 2018, J. Climate 31:895), moyennes mensuelles 1° × 1°",
 "statut": "📡",
 "periode": "2005-07 – 2015-06",
 "zones": {
  "trop": "0–30°",
  "mid": "30–60°",
  "pol": "60–90°",
  "globe": "tout le globe"
 },
 "cielClairRegionTotale": false,
 "variables": {
  "toa_sw_all_mon": {
   "trop": 94.08,
   "mid": 102.95,
   "pol": 108.12,
   "globe": 99.21
  },
  "toa_lw_all_mon": {
   "trop": 260.26,
   "mid": 230.73,
   "pol": 191.91,
   "globe": 240.29
  },
  "toa_net_all_mon": {
   "trop": 45.14,
   "mid": -22.99,
   "pol": -98.51,
   "globe": 0.96
  },
  "toa_sw_clr_c_mon": {
   "trop": 50.85,
   "mid": 47.05,
   "pol": 80.1,
   "globe": 53.38
  },
  "toa_lw_clr_c_mon": {
   "trop": 290.49,
   "mid": 260.11,
   "pol": 207.45,
   "globe": 268.25
  },
  "toa_net_clr_c_mon": {
   "trop": 58.13,
   "mid": 3.54,
   "pol": -86.03,
   "globe": 18.83
  },
  "solar_mon": {
   "trop": 399.47,
   "mid": 310.69,
   "pol": 201.52,
   "globe": 340.46
  },
  "cldarea_total_daynight_mon": {
   "trop": 61.72,
   "mid": 73.02,
   "pol": 73.34,
   "globe": 67.41
  },
  "cldpress_total_daynight_mon": {
   "trop": 551.66,
   "mid": 618.36,
   "pol": 634.22,
   "globe": 587.13
  },
  "cldtemp_total_daynight_mon": {
   "trop": 260.18,
   "mid": 257.57,
   "pol": 245.2,
   "globe": 257.22
  },
  "cldtau_total_day_mon": {
   "trop": 3.47,
   "mid": 6.07,
   "pol": 5.21,
   "globe": 4.65
  }
 }
};
