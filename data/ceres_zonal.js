// File: API_BILAN/data/ceres_zonal.js
// Desc: CONTRÔLE 🎯 : flux au sommet de l'atmosphère et nuages de CERES EBAF-TOA Ed4.2.1 par zone du moteur, 2005-07 – 2015-06
//       [W/m², %, hPa, K]. variables : produit EBAF-TOA mensuel (*_clr_c_mon : ciel clair des zones SANS nuages). climatZonal :
//       produit EBAF, climatologie zonale — *_clr_t_clim : ciel clair de la RÉGION TOTALE (la définition d'un modèle),
//       ztoa_cre_* : effets des nuages calculés avec lui. Jamais une entrée du calcul. ENGENDRÉ par
//       CO2/scripts/mesures/ceres_zonal.py — ne pas éditer.
// Copyright 2026 DNAvatar.org - Arnaud Maignan
window.CERES_ZONAL = {
 "source": "CERES EBAF-TOA Edition 4.2.1 (NASA LaRC ; Loeb et al. 2018, J. Climate 31:895), moyennes mensuelles 1° × 1°",
 "statut": "📡 flux *_all (tous ciels) ; *_clr_c : ciel clair des empreintes sans nuages (masque MODIS) ; 💻 *_clr_t et ztoa_cre_* : ciel clair de la région totale, ajustement ΔC calculé sur réanalyse (Loeb et al. 2020) ; inversé : cld* (algorithme nuageux CERES-MODIS)",
 "periode": "2005-07 – 2015-06",
 "zones": {
  "trop": "0–30°",
  "mid": "30–60°",
  "pol": "60–90°",
  "globe": "tout le globe"
 },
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
 },
 "climatZonal": {
  "ztoa_sw_all_clim": {
   "trop": 94.07,
   "mid": 102.91,
   "pol": 108.17,
   "globe": 99.2
  },
  "ztoa_lw_all_clim": {
   "trop": 260.26,
   "mid": 230.76,
   "pol": 191.93,
   "globe": 240.31
  },
  "ztoa_net_all_clim": {
   "trop": 45.04,
   "mid": -23.01,
   "pol": -98.41,
   "globe": 0.91
  },
  "ztoa_sw_clr_c_clim": {
   "trop": 50.84,
   "mid": 47.03,
   "pol": 80.14,
   "globe": 53.37
  },
  "ztoa_lw_clr_c_clim": {
   "trop": 290.49,
   "mid": 260.14,
   "pol": 207.48,
   "globe": 268.26
  },
  "ztoa_net_clr_c_clim": {
   "trop": 58.04,
   "mid": 3.5,
   "pol": -85.93,
   "globe": 18.79
  },
  "ztoa_sw_clr_t_clim": {
   "trop": 51.3,
   "mid": 47.78,
   "pol": 79.9,
   "globe": 53.85
  },
  "ztoa_lw_clr_t_clim": {
   "trop": 287.38,
   "mid": 257.72,
   "pol": 209.11,
   "globe": 266.04
  },
  "ztoa_net_clr_t_clim": {
   "trop": 60.69,
   "mid": 5.17,
   "pol": -87.31,
   "globe": 20.54
  },
  "ztoa_cre_sw_clim": {
   "trop": -42.77,
   "mid": -55.13,
   "pol": -28.27,
   "globe": -45.35
  },
  "ztoa_cre_lw_clim": {
   "trop": 27.12,
   "mid": 26.96,
   "pol": 17.17,
   "globe": 25.73
  },
  "ztoa_cre_net_clim": {
   "trop": -15.64,
   "mid": -28.18,
   "pol": -11.1,
   "globe": -19.62
  }
 }
};
