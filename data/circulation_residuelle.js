// File: API_BILAN/data/circulation_residuelle.js
// Desc: CIRCULATION RÉSIDUELLE de la Terre actuelle (réanalyse NCEP/NCAR 2008–2010, équations TEM) : flux de masse vertical
//       par zone du moteur et par niveau [kg m⁻² s⁻¹, vers le haut]. Lu par EARTH.fluxMasseZones (chauffage dynamique de la
//       stratosphère de chaque zone). ENGENDRÉ par CO2/scripts/mesures/circulation_residuelle.py — ne pas éditer.
// Copyright 2026 DNAvatar.org - Arnaud Maignan
window.CIRCULATION_RESIDUELLE = {
 "source": "Réanalyse NCEP/NCAR (Kalnay et al. 1996, Bull. Amer. Meteor. Soc. 77:437), moyennes quotidiennes 2008–2010 ; vitesse verticale résiduelle TEM (Andrews, Holton & Leovy 1987)",
 "statut": "💻",
 "unite": "kg m⁻² s⁻¹, vers le haut, moyenne annuelle par zone (0–30°, 30–60°, 60–90°)",
 "p_hPa": [
  300,
  250,
  200,
  150,
  100,
  70,
  50,
  30,
  20,
  10
 ],
 "trop": [
  0.00025001,
  0.00020928,
  0.00016328,
  0.00010995,
  5.3765e-05,
  2.9928e-05,
  1.7908e-05,
  8.6031e-06,
  4.2691e-06,
  2.2843e-07
 ],
 "mid": [
  -0.00028102,
  -0.00024135,
  -0.0001757,
  -0.00010894,
  -4.3329e-05,
  -1.8037e-05,
  -7.0782e-06,
  1.6036e-06,
  4.282e-06,
  1.5906e-05
 ],
 "pol": [
  -0.00010478,
  -7.266e-05,
  -8.9612e-05,
  -8.4503e-05,
  -6.694e-05,
  -5.2853e-05,
  -4.1105e-05,
  -3.2576e-05,
  -2.5163e-05,
  -4.1632e-05
 ],
 "moyenne": [
  -3.055e-09,
  -1.094e-07,
  -1.439e-07,
  -9.051e-08,
  -3.768e-08,
  -5.032e-09,
  1.284e-08,
  1.899e-08,
  9.624e-09,
  2.693e-08
 ],
 "debitMontantTropiquesKgS": {
  "300": 139200000000.0,
  "250": 121400000000.0,
  "200": 87150000000.0,
  "150": 43400000000.0,
  "100": 13800000000.0,
  "70": 7622000000.0,
  "50": 5085000000.0,
  "30": 2736000000.0,
  "20": 1553000000.0,
  "10": 734900000.0
 }
};
