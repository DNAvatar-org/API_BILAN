// File: API_BILAN/data/uth_hirs.js
// Desc: CONTRÔLE 🎯 PAR SATELLITE de l'humidité de la haute troposphère : température de brillance du canal 12 de HIRS
//       (6,7 µm), ciel clair, nadir, par zone du moteur, 2005–2015, et la réponse spectrale du canal. Jamais une entrée du
//       calcul. ENGENDRÉ par CO2/scripts/mesures/uth_hirs_reference.py — ne pas éditer.
//       couverture : part des cases ayant au moins un mois valide, pas la part des mois valides (≈ 0,93 en 60–90°) ; chaque mois
//       calendaire est moyenné sur ses seules valeurs valides : au pôle, les mois manquants biaisent la saison.
// Copyright 2026 DNAvatar.org - Arnaud Maignan
window.UTH_HIRS = {
 "source": "NOAA CDR IR Sounder Upper Tropospheric Humidity BT v04r00 (Shi & Bates 2011, J. Geophys. Res. 116:D04108, doi 10.1029/2010JD014847), ciel clair, nadir, ramené à NOAA-12",
 "statut": "produit dérivé (pas 📡) : radiances HIRS inter-étalonnées sur un satellite de référence (NOAA-12) ; exactitude absolue non déterminable, exactitude relative ≈ 0,1 K (C-ATBD § 4.2.2) ; le plus adapté aux tropiques (guide), surface active aux hautes latitudes",
 "periode": "2005-01 – 2015-12",
 "zones": {
  "trop": "0–30°",
  "mid": "30–60°",
  "pol": "60–90°",
  "globe": "tout le globe"
 },
 "couverture": {
  "trop": 1.0,
  "mid": 1.0,
  "pol": 1.0
 },
 "brillanceK": {
  "trop": 247.49,
  "mid": 242.9,
  "pol": 235.21,
  "globe": 244.17
 },
 "reponseSpectrale": {
  "source": "HIRS/2 NOAA-12, canal 12, relevée sur la figure 1 du guide (Shi & Bates 2011), ± 0,05 annoncé ; ± 0,1 à 0,15 sur le flanc 1 445–1 465 cm⁻¹ (courbes N06/N12 confondues)",
  "cm1_rel": [
   [
    1420,
    0.03
   ],
   [
    1430,
    0.12
   ],
   [
    1440,
    0.55
   ],
   [
    1450,
    0.97
   ],
   [
    1455,
    0.95
   ],
   [
    1460,
    0.88
   ],
   [
    1470,
    0.9
   ],
   [
    1480,
    0.99
   ],
   [
    1485,
    1.0
   ],
   [
    1495,
    0.9
   ],
   [
    1505,
    0.7
   ],
   [
    1515,
    0.45
   ],
   [
    1520,
    0.5
   ],
   [
    1528,
    0.62
   ],
   [
    1535,
    0.3
   ],
   [
    1545,
    0.03
   ]
  ]
 }
};
