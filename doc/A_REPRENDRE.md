# À reprendre — ce que le modèle ne réussit pas encore

Copyright 2026 DNAvatar.org - Arnaud Maignan

Journal tenu à jour : il ne porte que ce qui est OUVERT. Ce qui est réglé en sort et entre dans la ligne FAIT de son chantier
dans `ETAT.md` (point d'entrée de la reprise). Lois essayées et rejetées : `ECHECS.md`. Chaque point dit ce qui est **déjà fait
(ne pas refaire)** et le **prochain geste**. Tri des clics hors bande : `_sondes/r156_tri_hors_bande.json`.

## État

**Moteur r198 (2026-12-16)**, jauges FROID 30 / CHAUD 55 / SUBTIL 80 : r197 + gaz halogénés dans le transfert infrarouge
(r198) + leurs émissions sur les boutons du futur (r198b) (`ETAT.md` § 0). Orange : score 3,77 sur 140 clics (Cénozoïque 3,28),
14 hors bande ; 2000 / 2025 à 14,24 / 15,10 °C (cyan 14,16 / 14,94 ; bandes 14,15–14,24 et 14,93–15,05) ; porte 3 ✅ 1,09 °C ;
chaleur stockée 1,17 W/m² ✅. Orange, états d'époque et magenta sont du même moteur. Ordre de la suite : `METHODE.md` § 4
(orange prolongée après 2025, puis plan des compensations).

Ce qui suit dans cette section est le socle r195 (13 décembre), gardé pour ses mesures par étape.

**Moteur r195 (2026-12-13)** : moteur de Fable (9176777) + étapes 1–3 ci-dessous, jauges FROID 30 / CHAUD 45 / SUBTIL 80. La
dérive chaude des 11–13 déc. venait de deux ajouts chauds d'affilée (stratosphère par zone 73b363f, lot r191 d'un bloc), cachés
par les jauges jusqu'à leur borne (0 / 7 / 90) : `_sondes/r195_retro/`, lignes r195 d'`ECHECS.md`. Orange (30/45/80) : score
4,43, quatre portes évaluables passent, 2000 / 2025 à 14,07 / 14,76 °C, industriel 1,28 °C ; le segment Cénozoïque (🐊 55 Ma,
🦤 58 Ma trop froids de 1–2 °C) fait 3,85 des 4,43. Magenta et états d'époque : ceux de Fable, à refaire après validation.

**Méthode imposée par l'utilisateur** (mémoire « méthode après la dérive chaude ») : un ajout FROID puis un ajout CHAUD, chacun
mesuré seul à jauges fixes 23/45/60 (composantes CERES à T mesurée, MSU, 📱) ; aucun surcoût de calcul notable ; crédences
(satellites ≈ 100 %, réanalyses et produits de modèles ≤ 40 %, GIEC exclu) ; jauges à la fin, sur 2000 et 2025, loin de leurs
bornes (une jauge en borne = physique fausse) ; le niveau se recale par les jauges, les hystérésis (paramètres initiaux flous)
se réajustent.

**Plan de reprise** (chaque étape = un commit et un test direct ; jauges fixes 23/45/60, CERES par zone à 10 000 points) :

| Étape | Commit | Réfléchi (CERES 99,2) | OLR (240,3) | Effet IR des nuages (25,7) | 📱 23/45/60 | 📱 50 |
|---|---|---|---|---|---|---|
| socle de Fable | 6387473 | 106,98 (trop 105,9 / mid 107,8 / pol 108,9) | 234,57 | 27,58 | 14,60 | 17,02 |
| 1 FROID : Rayleigh du visible entre les nuages (physique, 70 %) | 1c26bca | 110,94 (110,7 / 111,6 / 110,1) | 234,50 | 27,65 | 9,99 | 12,98 |
| 2 CHAUD : fractions GOCCP sans inversion (satellite, 85 %) | cfe50ea | 104,88 (105,2 / 103,7 / 106,7) | 235,43 | 26,70 | 15,64 | 17,29 |

Sorties : `_sondes/r195_fable/`, `r195_e1/`, `r195_e2/`. Après la paire : latitudes moyennes et pôles à ±1,5 W/m² en solaire ;
l'excès solaire est TROPICAL (+11,2) ; l'OLR manque partout (−4,1 / −5,5 / −6,0 ; ciel clair −3,7 / −4,1 / −4,4) ; la paire
réchauffe de +1,0 K le socle à 23/45/60 et réduit la plage de FROID (23 → 50 : +2,4 → +1,65 K avec CHAUD/SUBTIL).
3. FROID : stabilité HUMIDE de la zone barocline (O'Gorman 2011, λ = 1 ; physique, crédence 55 %) : Δ = Δ_h + Δ_ma, Δ_ma = gain
   de θ de la parcelle de mid jusqu'à T_strato ; même Δ pour l'air libre des calottes. Choisie parmi trois pistes réfutées
   (contrainte radiative de zone = impasse, déjà vue r170/73b363f ; air libre polaire advecté = r84 IB, compensation). Test direct
   (`_sondes/r195_e3/`), critères posés avant : MSU mid MT −5,03 → −1,22, LT −3,93 → −0,68, TP −7,13 → −2,33 ; pol MT −9,26 → −5,69,
   LT −8,20 → −4,79 ; tropiques +0,1 (MT), +0,3 (TP), +0,6 (LS) : la stratosphère radiative se réchauffe sur une troposphère plus
   chaude (T_strato 203,3 → 204,6 K, tropopause de colonne 13,55 → 13,42 km). HIRS mid −3,79 → −3,01, pol −1,31 → −0,87. CERES :
   OLR 235,43 → 236,75 (clair mid +1,2, pol +0,7) ; effet IR des nuages mid 28,42 → 26,98 (mesuré 26,96), pol 18,85 → 16,94 (17,17) ;
   réfléchi par zone ±0,3. 📱 23/45/60 : 15,64 → 14,04 °C (50 : 17,29 → 15,99). Calottes à l'équilibre d'époque (`ep_e*.out`) :
   🏔 19,11 → 18,02 °C, 🦣 14,96 → 13,08, aire antarctique inchangée (0,449 / 0,452) ; la naissance EOT se juge sur la chaîne.
   Note : relever la seule T de tropopause FAIT baisser Γ (∂Γ/∂T_t < 0, Held) ; ce qui manquait, c'est Δ (≈ 49 K requis pour 33,8).
4. CHAUD, sans loi trouvée. Diagnostic (`_sondes/r195_e4/`, workflow r195) : l'excès solaire tropical (+11 W/m²) est porté par
   l'albédo des nuages LIQUIDES (bas ≈ 7–8, moyens ≈ 3–4 W/m²) : couverture juste (0,600 contre GOCCP 0,619), contraste nuageux
   − clair par unité de couverture 0,227 contre 0,174 CERES ; ciel clair juste (−0,5) ; hauts ≤ 1. Les jauges FROID agissent
   pareil aux tropiques et aux latitudes moyennes (colonne commune) : elles ne peuvent pas le retirer. Rejetés : vapeur du solaire
   par zone (pôles +8 W/m²), fractions GOCCP de jour (identiques). Gestes suivants : sonde GOCCP-OPAQ (altitude d'opacité du
   modèle 3,8–4,4 km contre 5,4 mesurés : trop de bas opaques exposés) + CR(CC) de Konsta 2022 (moyenne, pas médiane) ; puis
   rejouer la colonne nuageuse par zone (r181) sur CERES par zone.
5. Chaînes (`_sondes/r195_chaines/`, `r195_chaines3/`) : la paire 1+2 à 10/45/60 score 2,97 ; 1–3 à 23/45/60 trop froide (δ
   +0,53), à 30/45/60 industriel 1,37 °C (porte 3), SUBTIL 75 / 80 / 85 : 1,31 / 1,28 / 1,23 °C, toutes portes passent. Hadéen :
   l'étape 3 cassait 🔥 → 🦠 (droite de Held 31 K au-dessus de la parcelle tropicale dans l'atmosphère de vapeur,
   `_sondes/r195_hadeen/diag.out`) : plafond par la troposphère tropicale (b9eb422), sans effet sur le présent.

**Suite** (du socle r195 ; (a), la magenta, est faite) : (b) excès tropical (sonde OPAQ) ;
(c) Cénozoïque trop froid (🐊, 🦤 : 1–2 °C sous la bande) ; (d) amplitude glaciaire −2,5 °C contre −5,2 (cyan).

## 1. Aujourd'hui est juste par compensation (priorité)

Priorité confirmée par l'utilisateur. Ce chantier peut tout déplacer : les défauts 2 à 5 sont à rejuger après lui, pas avant.

**Déjà fait (ne pas refaire)** :
- état des lieux en trois lots (r163) ; grille spectrale fine rejetée (r164) ; CERES par zone (r167, r176) ;
- **dénominateur GOCCP tranché** (r190) : fraction conditionnelle à la couche visible (simulateur COSP, Chepfer 2010 § 2b(ii),
  orbite instantanée reproduite à 0,0000 ; `_donnees_brutes/calipso_goccp_instant_2010/`) ; l'inversion du masquage le
  comptait deux fois (bas ET moyens) ;
- **lot r191 mesuré** (sur le moteur à stratosphère par zone, défait en r195 ; à rejouer pièce par pièce, plan de l'État) : fractions GOCCP lues telles quelles + diffusion de Rayleigh du visible dans les colonnes nuageuses (côté
  solaire du lot 1 de Fable, r123), jauge TAU_OPAQUE_LIDAR retirée. Modèle − CERES à T mesurée, 10 000 points, tropiques / 30–60° /
  pôles / globe (`_sondes/r191_lot_goccp_rayleigh/zc_final.out` ; r190 pour les variantes seules) :

  | | Réfléchi | Effet solaire des nuages | OLR | Effet IR des nuages | f_B |
  |---|---|---|---|---|---|
  | avant (r190 00) | +12,7 / +5,9 / +0,7 / +8,6 | −13,0 / −5,8 / +6,0 / −7,8 | −4,8 / −7,1 / −11,5 / −6,5 | +1,1 / +1,7 / +2,5 / +1,5 | 0,363 / 0,558 / 0,538 |
  | Rayleigh seul (R0) | +17,6 / +9,9 / +2,4 / +12,7 | | | | |
  | GOCCP seul (0G) | +7,3 / −1,9 / −2,5 / +2,6 | | −4,1 / −5,6 / −11,3 / −5,6 | +0,4 / +0,4 / +1,4 / +0,5 | 0,306 / 0,445 / 0,470 |
  | lot r190 RG (diffus de l'air à 0,0685) | +12,0 / +2,0 / −1,1 / +6,6 | −12,3 / −1,7 / +7,5 / −5,8 | −4,4 / −5,6 / −10,6 / −5,7 | +0,4 / +0,4 / +1,7 / +0,6 | 0,306 / 0,445 / 0,470 |
  | **r191 intégré** (diffus de l'air intégré sur la loi directe, enclume interpolée) | **+11,5 / +1,5 / −1,7 / +6,1** | −11,8 / −1,2 / +7,9 / −5,3 | −4,5 / −5,6 / −10,6 / −5,7 | **+0,4 / +0,4 / +1,8 / +0,6** | 0,306 / 0,445 / 0,470 |

  Latitudes moyennes et pôles à ±2 W/m² en solaire, effet infrarouge des nuages presque juste partout ; bilan net au sommet à
  T mesurée −0,64 → +0,46 W/m² (CERES +0,82). Époques à l'équilibre, lot r190 RG (`scenarios.js`, jauges 17/45/60, moteur d'avant sur M4, nouveau sur M1 ;
  `_sondes/r191_lot_goccp_rayleigh/scen_*.out`) : 📱 14,76 → 16,00, 🚂 13,71 → 14,80, 🛖 13,07 → 14,30, 🦣 14,56 → 15,59,
  🏔 19,22 → 19,59, 🐊 23,67 → 23,98, 🦕 17,31 → 17,38, 🍄 17,76 → 18,10, 🪼 15,66 → 17,09, 🪸 18,87 → 19,44 °C ; aucune
  bascule ; après les deux corrections de la relecture (r191 intégré) : 📱 16,48, 🪼 17,47 (`scen_final.out`). Variations : industriel (📱 − 🚂) 1,05 → 1,20 ; Cénozoïque (🐊 − 📱) 8,91 → 7,98 (le réchauffement est plus fort
  là où il y a de la glace et des nuages bas).

**Prochain geste** : l'excès qui reste est TROPICAL et nuageux (réfléchi +12 W/m², effet solaire −12,3 pour −42,8 mesuré) :
nuages tropicaux trop épais. Tranché, au REGISTRE : le diffus de Rayleigh en CIEL CLAIR (R̄* = 0,0685 de Lacis & Hansen 1974, p. 131, est la part du flux
TOTAL ; le moteur l'appliquait au visible). Le diffus réciproque des deux ciels passe son test direct et réchauffe de 0,74 K seul
(`_sondes/r197a_rayleigh/RAPPORT.md`, `PATCH_registre.diff`) ; sans pièce froide de sa taille il éloigne 17 cases CERES sur 24
(ECHECS, « r197a LOT ENTIER ») : il entre avec la correction des nuages bas tropicaux, pas avant. Eau des nuages jugée par les micro-ondes (r192, AMSR-E 2010, sans compte) : le moteur a 2 à 3 fois MOINS d'eau liquide que la mesure (tropiques 30 / 83 g/m², 30–60° 45 / 87, pôles 52 / 74) ; l'excès tropical n'est donc pas une quantité d'eau mais sa répartition (tous les nuages bas à τ ≈ 10, forme exponentielle des stratocumulus de Wood & Hartmann appliquée aux alizés). La forme de la distribution n'est pas la sortie non plus : la forme gamma publiée des alizés (Barker 1996, ν 1,7–3) est PLUS homogène que celle du moteur (ν 1,43) et réfléchit plus (ECHECS l. 136) ; il faudrait ν ≈ 0,3 aux tropiques pour effacer l'excès. Toutes les pistes de quantité, de gouttes, de forme et de 3D sont fermées (ECHECS l. 117, 132, 136, 142, 201, 339, r192) ; restent : la séparation des régimes tropicaux (convection profonde, dont l'eau porte la mesure micro-ondes, contre cumulus d'alizé) et l'attribution par étage, à faire avec un juge des étages indépendant d'ISCCP. MAC-LWP (compte NASA) ne ferait que séparer la pluie.
Avant r191, à surface imposée à la température mesurée (14,26 °C), face à CERES : solaire réfléchi 107,0 pour 99,1 W/m² (+7,9, par les
nuages à 1–2 W/m² près, car le ciel clair solaire porte 4 W/m² d'incertitude régionale due au masque de nuages, Loeb et
al. 2018 § 4c ; effet solaire −52,8 pour −45,3), infrarouge sortant 233,1 pour 240,1 (−7,0 : ciel clair −4,7, effet infrarouge
des nuages +2,4 de trop). Le ciel clair de référence est celui de la région totale (265,9 W/m², EBAF édition 4.1, table 2-1 :
la définition d'un modèle) : CERES 268,1 (zones claires) corrigé de −2,2 W/m² CALCULÉS par CERES avec la réanalyse GEOS-5.4.1
(💻, incertitude régionale 1 W/m² LW, 2 W/m² SW), pas une mesure. Les deux erreurs s'annulent ; la sensibilité aux autres climats en devient douteuse, et les
trois défauts suivants peuvent en venir.

| Côté | Établi | Essayé, sans succès | Manque |
|---|---|---|---|
| Nuages, solaire | excès tropical (+11,8 W/m² aux tropiques, +4,9 aux latitudes moyennes, +0,7 aux pôles, r167), dans l'effet solaire des nuages tel que le moteur le calcule (son attribution aux nuages bas, trop nombreux vus d'en haut, 0,30 pour 0,23, est une hypothèse NON établie : τ d'ISCCP reconstruits, voir § 6), tous les étages trop épais ; Rayleigh dans les colonnes nuageuses et fractions GOCCP sans double masquage intégrés (r191) : reste +12,0 aux tropiques, +2,0 / −1,1 ailleurs | Rayleigh seul (📱 10 °C, 482 Ma gèle) ; nuages minces seuls (17,7 °C) ; les deux ensemble ; six essais par zone ISCCP (une époque gèle à chaque fois) | une loi de la FORME de la distribution de l'eau des nuages bas par régime (l'eau moyenne n'est pas en excès : AMSR-E 2010, r192, le moteur a 30 g/m² tout ciel aux tropiques pour 83 mesurés) |
| Ciel clair, infrarouge | à profil MESURÉ (CIRC, LBLRTM, 10 000 points), le transfert est TROP TRANSPARENT de +2,8 à +4,0 W/m² sur les cas chauds, juste en Arctique : le déficit de PROFIL vaut ≈ −6,4 W/m² (−3,3 contre CERES clr_t, r196k). Hors tropiques, c'est la température (profil corrigé par MSU : −5,3 à −5,6 W/m² à 30–60°, −8,2 à −8,5 à 60–90°) ; aux tropiques, la température est juste et le reste (≈ −6) va à la vapeur relue par HIRS en ciel clair, dont le biais d'échantillonnage peut retirer la moitié | neuf essais sur la stratosphère ; infrarouge corrigé seul : 📱 en boule de neige | une loi du profil (un profil mesuré substitué serait un calage par table) ; humidité tous ciels mesurée par zone (micro-ondes) ; CFC/CO/CCl₄ et émissivité de surface, en lot avec le profil |
| Échantillonnage spectral (2 000 points) | bruit ET biais : à stratosphère figée, ±2 W/m² entre grilles voisines (ciel clair 257,5 à 264,0 W/m² de 2 000 à 2 400 points, r164 ; tous ciels 232,3 à 238,6 de 1 800 à 2 400, r196j) pour un biais moyen faible (−0,4) ; à stratosphère RÉÉQUILIBRÉE sur chaque grille, le voisinage de 2 000 points est à −0,9 W/m² du plateau de 6 000–10 000 points (236,7 ± 0,2 à 📱) et la grille du moteur (2 327 points) à −0,7 : biais de l'équilibre de la stratosphère (couches 5–8 plus froides de 4 à 12 K), ≈ +0,5 K à 📱, un niveau que les jauges portent (ECHECS r196j GRILLE ; déjà estimé à −0,9 W/m² contre le raie par raie en r56, l. 207) ; le bruit naît dans la bande de l'ozone (8,7–12 µm : 4,65) puis du CO₂ (1,80) ; la bande en rangs (6,9–8,7 µm) ne bouge pas | grille fine (hybride 6 000 / 2 000) : deux grilles voisines diffèrent de 7 K en haute stratosphère, son gain de +0,96 W/m² est du bruit — rejetée (ECHECS) ; 6 000 puis 10 000 points partout (ECHECS l. 78, r196j GRILLE) : 10 000 points cassent 🔥 ☄️ 3, coût ×1,6, chaîne plus froide partout à jauges fixes | étendre les rangs d'opacité à l'ozone puis au CO₂ (≈ +15 % de points) : supprime la loterie et une part (−0,7 à −0,9 W/m²) du côté infrarouge de la compensation ; puis point fixe de la stratosphère de 🔥 sous grille fine, jauges en dernier |

Les deux côtés doivent entrer ensemble : chacun seul gèle ou surchauffe, et la jauge FROID n'a qu'environ 1,5 K de marge (r195).
Les jauges ne ferment pas la compensation (toute la plage de l'eau marine reprend ≈ 2,3 W/m² sur 8) ; chaque loi qui en retire
une part est rattrapée par FROID : suivre sa position dans sa plage.
L'eau précipitable (16,8 kg/m² pour 24,7) n'est PAS un défaut : c'est la colonne à la température moyenne comparée à la
moyenne d'un globe où T varie ; la somme des zones donne 21,3, avec les saisons ≈ 22,7.
Tests directs avant tout changement : l'infrarouge sortant par bande spectrale contre le raie par raie (`sondes/rtmip_mls.js`).

**État des lieux** (`_sondes/r163_compensation_etat_des_lieux.json`, trois lectures et un classement avec réfutation) :
- l'ajustement barocline est déjà codé (Stone 1978, Held 1982, Schneider & Walker 2006) : le gradient hors tropiques n'est plus
  le gros poste (+0,4 W/m² en moyenne d'aire avec la troposphère de CIRA) ;
- les 7,0 W/m² d'infrarouge se rangent ainsi : haut de la stratosphère numérique ≈ 1,0 ; haute troposphère hors tropiques
  0,6 à 1,5 ; effet infrarouge des nuages trop fort 1,4 à 2,3 ; stratosphère 146–10 hPa ≈ 1,1 (close) ; reste 0,7 à 1,5 (forme
  de l'humidité, sans mesure). Aucun correctif infrarouge légitime ne vaut plus de ≈ 1 W/m² seul ;
- côté solaire, la diffusion de Rayleigh doit entrer dans tout lot (excès réel ≈ 12) ; seule correction mesurée : la part
  mince des nuages bas (−4,2) ; le reste demande une loi ;
- AUCUN lot ne ferme la compensation aujourd'hui. Lot 1 : son côté infrarouge (stratosphère à 6 000 points) est rejeté — bruit
  d'échantillonnage (ECHECS, r164) ; son côté solaire est fait en r191 sous une autre forme (Rayleigh des colonnes nuageuses + fractions
  GOCCP conditionnelles, au lieu des bas minces OPAQ). Lot 2 (30 %) : stabilité humide hors tropiques + loi d'état de la part mince. Lot 3 (25 %) :
  effet infrarouge des nuages hauts et moyens : presque juste depuis r191 (+0,4 / +0,4 / +1,7 W/m²) ;
- écartés : transfert infrarouge par zone (artefact de sonde), température de tropopause par zone (quatre formes), vapeur
  zonale, épaisseur ISCCP en entrée, fractions terre / mer, lois par la stabilité.

## 2. Ère industrielle (pèse sur 1850 → 2300)

**Fait (ne pas refaire)** : gaz mesurés à toutes les dates (N₂O des carottes, Law Dome, NOAA) ; océan profond en rampe exacte ;
couche de mélange en montée ; ozone de la date, forme à l'état naturel et écarts depuis 1750 (troposphère OMI/MLS + Tarasick,
stratosphère WOUDC) ; sulfate CEDS de 1875, 1950, 1975 et 2025 ; clics 1950 et 1975 dans 🚂 ; plancher du solveur 0,01 W/m²
sur 🛖 et 🚂 et sous-pas de S_pol (les sauts de la calotte australe à l'Holocène) ; exposants du sulfate et de l'ozone
séparés ; boutons du futur en émissions (r197b) ; treize gaz halogénés dans le transfert infrarouge, fractions mesurées
jusqu'en 2025 (r198), puis bilan de masse sous les émissions du bouton (r198b).

Chaîne aux jauges 30/55/80 (`CO2/static/histoire/courbe_modele.js`, `_sondes/r198_halogenes/RAPPORT.md` § 5 et § 6) : 1750 /
1875 / 1950 / 1975 / 2000 / 2025 = 13,53 / 13,68 / 13,60 / 13,62 / 14,24 / 15,10 °C (cyan 14,16 et 14,94 en 2000 et 2025) ;
2000 → 2025 +0,86 (mesuré 0,70 à 0,90) ; chaleur stockée 1,17 W/m² (0,56 à 1,25, marge 0,08) ✅ ; **porte 3 ✅ 1,09 °C** de
1875 à 2015,5 pour 1,13 ± 0,20 (0,90 avant les gaz halogénés).

Ouvert :
- **1875 → 1975 : le moteur refroidit encore de 0,06 K** (13,68 → 13,62), la mesure monte de 0,23 à 0,29 K ; 1975 est à
  0,04 °C sous sa bande. La porte 3 passe par la tranche 1975 → 2015. Ne pas le rattraper par SUBTIL (son test direct, Δln N_d
  de Bellouin 2020, ne départage pas 60 de 80 ; décision de l'utilisateur : 80). Causes restantes,
  `_sondes/r197a_so4_1875/RAPPORT.md` :
  1. forçage du sulfate trop précoce : 72 % du forçage nuageux de 2000 déjà en 1950, deux fois plus concave que FaIR/AR6
     (produit de modèle, ≤ 40 %). Piste : part du globe sous panache selon la date ; les émissions CEDS par pays ne suffisent
     pas (fausse piste mesurée), il faut des émissions en grille ;
  2. volcans datés et soleil par date absents.
- 2025 à 15,10 °C, 0,05 °C au-dessus de sa bande ; le niveau ajouté par les gaz halogénés (+0,17 K en 2000, +0,20 en 2025)
  est porté sans jauge (CHAUD 45 essayé : score 4,02, ECHECS). Sous le seuil de 0,15 K : rien à régler ; la pièce froide
  attendue est celle du plan des compensations (nuages bas tropicaux).
- Gaz halogénés, réserves des lots r198 et r198b (`_sondes/r198_halogenes/RAPPORT.md`, `_sondes/r198b_halo_boutons/RAPPORT.md`
  et leurs `CONTRE_VERIF.md`) : tables de laboratoire anciennes (intégrale de bande du CFC-11 12 à 15 % sous la mesure
  récente ; CCl₄ : 56 % de la bande) ; bandes étroites du SF₆ et du CCl₄ sous-échantillonnées par la grille ; gaz tenus pour
  bien mélangés jusqu'au sommet ; gaz non portés ≈ 0,023 W/m² ; deux nœuds de température (220 et 280 K) seulement voient les
  tables. Après 2025 : la boîte n'a pas de test direct indépendant (histoire circulaire pour les CFC, inventaires des HFC qui
  ne referment pas) ; durées de vie constantes, celles de WMO 2018 (SF₆ 3 200 ans : une évaluation plus récente le donne près
  de 1 000 ans, à relire dans sa source) ; facteur surface / moyenne 1,07 appliqué aux HFC et au SF₆ sans source (4 à 6,5 %
  de leur fraction) ; émission de 2025 tirée de la pente de l'air sur deux ans (CFC-12 : 5,5 à 17 kt/an selon la fenêtre) ;
  scénarios publiés loin de l'air de 2025 pour le HFC-32 (4 kt/an pour 109), le HFC-23, le HFC-125 et le HFC-143a ;
  `CLICS.emettre` (hôte embarqué) laisse ces gaz à leur fraction de départ.
- Trou de la grille spectrale de 0,746 cm⁻¹ (1 149,25–1 150,00), antérieur aux gaz halogénés : ≈ 0,1 W/m² d'OLR (§ 7).
- Clic frise de 📱 : 14,18 °C pour 14,07 dans la chaîne (0,11 K, sous le seuil de 0,15 K de la règle 5) ; l'écart était de
  0,04 K avant les clics 1950 et 1975. Cause non cherchée.
- 1750 et 1875 dans la zone bistable de la banquise S_mid (pente −0,5 W/m²/K).
- Boutons du futur, réserves du lot r197b (`_sondes/r197b_boutons/RAPPORT.md`, `CONTRE_VERIF.md`) :
  R1 précurseurs de l'ozone (NOx, CO, COV) absents des boutons : aucune relation colonne ↔ précurseurs ne passe à la fois le
  siècle et 2005–2025 (ECHECS r197b) ; R2 durée de vie du CH₄ constante (9,15 ans), le modèle de Holmes 2013 en entier est au
  registre ; R3 ozone stratosphérique tenu à sa valeur de 2025, la remontée par l'EESC est au registre ; **R4 puits de CO₂
  trop forts aux fortes émissions** : 2300 à 828 ppm (🛢) et 1 225 ppm (🪾) pour 1 483 et 2 162 publiés, donc réchauffement
  de ces deux boutons sous-estimé (2100 : +2,2 et +3,2 °C depuis 2025 ; 2300 : +4,3 et +5,4 ; `_sondes/r198b_halo_boutons/boutons_complet.txt`) — à juger sur le puits mesuré
  (Global Carbon Budget) avant toute loi ; R5 N₂O de 2100 16 à 21 ppb au-dessus de MAGICC7 ; R6 deux bases d'inventaire du
  soufre ; le dépôt d'azote indexé sur le CO₂ émis pèse 1 116 GtCO₂ sur 🪾 de 2025 à 2300.

## 3. Paléogène trop froid

**Déjà fait** : conditions d'époque (r157), biosphère marine 0,3 (r158) ; CO₂ du PETM mesuré (Tierney 2022, 2 020 ppm, clics
56,0 et 55,85 Ma) ; la chaîne suit l'équilibre de frise à 0,05 K près de 66 à 51,85 Ma ; décomposition r196h (ECHECS, dernière
ligne ; `_sondes/r196h_paleo/`, contre-vérifiée au bit dans `_sondes/r196h_vpaleo/`) : le CO₂ de la chaîne est la médiane PhanDA
interpolée en ln entre centres d'étage (937 / 1 038 ppm à 58,25 / 55,45 Ma), dans CenCO2PIP 2,5–97,5 % ; le haut de CenCO2PIP
(1 266 / 1 328) donne +1,19 / +1,03 K, ne ramène aucune des deux dates dans la bande ; calotte S_pol +0,64 K (elle renaît
sans elle) ; O₂ de Mills 2023 (26,6 / 26,5 %) +1,4 K au moteur, mais 21 % est dans l'enveloppe de Mills et la réponse du
moteur à la pression est déjà trop forte (r68) ; K_MER non saturé +0,3–0,4 K (extrapolation). Contre DeepMIP (Hollis 2019),
fenêtre LP (57,1–56,0 Ma, ≈ 1,6–1,9 K plus chaude que 58,25 Ma selon CENOGRID) : déficit aux hautes latitudes, 10 à 20 K
au-delà de 55° après correction de date (ODP 1172, ACEX ; δ18O recristallisés d'ODP 689/690, biais froid : ≈ 10 K), tropiques
≈ justes hors TEX86 ; gradient de SST tropiques − 72° S 32 K contre 18–25 mesurés.
**Prochain geste** : une loi des hautes latitudes en serre, jugée sur DeepMIP au-delà de 55° à la date des sites (un clic dans
la fenêtre LP), pas sur la cyan ; d'abord le nord actuel (−7,9 K à 60–90° N contre Berkeley Earth, chaleur océanique vers
l'Arctique 0 contre ≥ 0,305 PW), dont le défaut se retrouve au Paléogène ; la calotte australe de 70 à 52 Ma (que le volume
de glace mesuré exclut) en est une conséquence, à rejuger après ; garder la naissance antarctique vers 34 Ma. O₂ : marche à
K-Pg (🦕 24 %, 🦤/🐊 21 %, deux valeurs posées) — une source continue (Mills 2023) changerait aussi tout le Mésozoïque : choix
de l'utilisateur, après la réponse à la pression.

L'utilisateur a peu confiance dans la cyan à ces époques (surtout d'autres modèles) : ne pas régler le modèle pour ces points.

Clics de 62,75 à 55,45 Ma sous la bande, de 1,5 à 2,6 °C (55,45 Ma : 21,2 °C pour 23,8 au bord). Le modèle réchauffe
de 2,6 à 2,9 K par doublement de CO₂ à 58,25 et 55,45 Ma (r196h) ; pente du segment Cénozoïque au critère c3 : modèle 3,7, cyan
5,7 K par doublement. De 58,25 à 55,45 Ma le moteur monte de 0,47 K quand CENOGRID en donne ≈ 3 (eau profonde) et la cyan
≈ 2 (centres de bande) ; le CO₂ de la chaîne y monte de 11 %, celui de CenCO2PIP de 28 % (≈ 0,6 K de plus). Aucun CO₂ des
fourchettes publiées ne ramène seul 58,25 ou 55,45 Ma dans la bande : défaut du modèle.
🧫 (biosphère marine) : 0,3 d'un seul tenant de 252 à 34,4 Ma (🦕, 🦤, 🐊), puis 1,0 ; +1 °C sur le Crétacé et sur 🐊.
🔧 ❔ Hypothèse de Kump & Pollard 2008 (plancton stressé par la chaleur, moins de noyaux de condensation), pas une mesure :
0,3 ↔ 1 vaut environ 1 °C, à montrer comme une incertitude de l'orange ; fiche de la référence à ajouter. Sous 0,3 (valeur
d'une crise d'extinction) ce serait du calage. Crétacé : la cyan monte à 29 °C à 92,5 Ma (PhanDA 35,6 °C pour 754 ppm, Valdes
21 °C) quand l'orange reste à 21,3 °C ; le CO₂ de la source n'explique pas sa propre bosse. L'excursion de CO₂ du PETM de la
config portait la moitié de celle de Tierney et al. 2022 : c'est la sienne maintenant.

## 4. Glaciations trop plates, nord trop froid

**Déjà fait** : neige GPCP (C54), dômes séparés, Robin et air libre polaire essayés (ECHECS r134, r135), NF au registre.
**Prochain geste** : transport océanique vers l'Arctique — la branche atlantique est au registre (ECHECS r196h ATL) : sa loi de
la géographie d'abord (ci-dessous) ; puis la calotte nord.

- Amplitude glaciaire −3,09 °C pour −5,15 (chaîne r196, N₂O des carottes compris ; bande −7,7 à −2,4). La réponse rapide du
  moteur vaut ≈ 1,1–1,2 K/(W/m²) sous 14,5 °C et 0,87 au-dessus (par la banquise australe) : probablement trop forte (65 %),
  ce qui masque des forçages absents (calottes, plateaux exposés, poussières, végétation) — à fermer par la physique, jamais
  en réglant λ. Avant 806 ka le CO₂ des clics est une moyenne, sans creux glaciaire ; poussières et végétation absentes.
- Air des terres du nord trop continental (r196 : boîte terre de N_mid, amplitude 38 K crête à crête contre ≈ 26–28 K) :
  hiver trop froid (peu de neige), été juste au présent (sol nu à socle égal contre CRU CL 2.0 : −2,1 à +1,9 K par tranche de
  5°, annuelle −2 à −6 K ; ECHECS r196j LAU) : ce n'est pas le maillon de la calotte nord ; le mélange linéaire φ de la marge
  (🔧) échoue au transect K du Groenland (30 %).
- La calotte nord ne se construit pas (🦘 : 0,29 Mkm² en N_mid + N_pol pour ≈ 23 dans ICE-6G) et grandit pendant l'Holocène
  au lieu de fondre. Diagnostic (ECHECS r196j LAU) : sous la glace ICE-6G imposée, la fonte est nulle et N_mid s'emballe (aEq/a
  2 à 2,8 à toute échelle, aucun état de type Laurentide) ; N_pol ICE-6G SEULE est un équilibre (12,3 → 12,7 Mkm², 9,3 °C, été
  des terres de 30–60° N à −7,1 K contre −7,4 au pollen) ; c'est la réponse du climat à la glace de N_mid qui est trop forte
  (été des terres de 30–60° N −16,5 K, mer de 60–90° N gelée l'été), ni son placement (sommet porté à 57,5° N : même climat), ni
  l'été du présent, ni l'accumulation seule (×0,2 au Groenland : déplace le seuil). Décomposition (ECHECS r196k NMID) : la
  réponse d'été passe par la neige d'été des terres et la banquise (gain ≈ 4,8 ; chaque retrait en ôte ≈ 60 %) ; l'hiver ne
  répond presque pas (DJF −4,9 K ajoutés contre −13,7 en JJA) ; le co-albédo saisonnier r196e ne redresse PAS la saisonnalité
  (jugé contre son propre 📱 : JJA −16,2, DJF −5,6) ; la carte de la calotte par latitude (registre) dépend d'un rang sans
  longitude (Groenland à 79° N). Prochain geste : neige d'été des terres libres de 50–60° N sous la glace contre la mesure,
  puis l'hiver (air froid de la calotte) ; banquise du DMG (MARGO 2009, de Vernal et al. 2005) ensuite. Juger tout test
  d'époque contre le 📱 du même moteur.
- Air de surface du nord hors tropiques trop froid de 5 à 8 K (CIRA-86, ERA5) : neige des calottes 2 à 5 fois trop faible ;
  cause présumée : transport océanique vers l'Arctique absent. La loi « neige à référence fixe » (r145 NF, au registre) en
  dépend : seule, elle casse les boules de neige et pose de la glace en climat de serre.
- Banquise trop étendue (r195 : nord, mars 20,65 / septembre 11,72 pour 15,4 / 6,4 Mkm², NSIDC ; sud septembre 21,03 pour
  18,5, février 1,69 pour ≈ 3,0) ; elle n'atteint jamais la fonte en été (ECHECS r100, toujours actuel : ciel clair 60–90°
  +6,1 W/m²) : la dalle de 78–83° N est 8,2–8,4 K sous l'air mesuré sur la banquise (IABP), son été plafonne à −1/−4 °C ; le palier
  de fusion de HEAD est déjà la forme physique (ECHECS r196g B) : manque l'énergie, pas le palier ; regel de la mer de 70–80° N
  4 à 8 semaines trop tôt (eau libre d'été) ; neige des terres
  du nord : janvier 55,5 sur la terre CRU (54,6 terre libre) pour 44,2 Mkm² (NOAA CDR), RMS 5,67–6,74 ; cause : la T des hivers
  des terres (r196f neige : la loi forcée par CRU donne RMS 2,4–3,2) — à corriger par l'échange, pas par la loi ; août 0,1 pour
  0,6 (CDR, hors Groenland).
- Lot r196f (fermeture d'OLR Φ + part paire de l'océan) rejeté : Φ seule emballe 🦘 (3,3 °C, 30,7 Mkm²) ; la calotte nord manque
  d'énergie (banquise de 60–75° N gelée sur tout le cercle, E3) avant que la fermeture puisse être corrigée (ECHECS r196f).
  Rejouée sur la branche (ECHECS r196i Φ, contre-vérifiée) : 🦘 identique au bit (la branche n'existe pas au DMG). Ce n'est pas
  un emballement de la glace (30,7 Mkm² au nord contre ≈ 21–27 ICE-6G ; sans Φ 0,87 : Laurentide absente) mais un excès de froid
  (3,3 °C contre 6,4–9,8). La forme de Φ n'en est pas la cause démontrée : sa pente froide (1,43 W/m²/K) et la réponse de ses
  nuages (dCRE_LW/dTs 0,62) tombent dans les analogues mesurés d'un changement d'état (CERES × GISTEMP 64–90° N 2001–2025 :
  1,29 ± 0,18 et 0,48 ± 0,11 ; spatial CRU/BE : 1,0–1,7 et 0,5–1,0) ; seule la pente saisonnière (1,76–1,81 ; nuages 0,11) s'en
  écarte. Prochain geste : décomposer le froid de 🦘 sous Φ à glace ICE-6G imposée (calottes, banquise, gaz, nuages), puis E2.
  Lot r196g (part ouverte A + MER + palier B) rejeté (ECHECS r196g) : A ne tient que 60–64° N et casse le sud ; l'eau libre de
  60–75° N en hiver est surtout une eau atlantique libre de glace à +2/+4 °C (OISST), celle des cellules à glace reste au gel.
- Deux eaux par cercle au nord (ECHECS r196h ATL, registre ; `_sondes/r196h_atl/PATCH_branche_atlantique.diff`) : la branche
  atlantique mesurée aux seuils (8,1 Sv, 305 TW ; Tsubouchi 2021, Østerhus 2019) qui garde libre sa part du cercle et plonge au
  gel passe le test direct de 📱 (glace N/OISST RMS 0,320 → 0,146 ; NSIDC N mars 21,2 → 15,3 pour 15,4 ; CERES clair 60–90° N
  80,8 → 68,8 pour 68,55), mais elle n'existe qu'aujourd'hui (🚂, 📱) : marche de +0,6 K entre l'Holocène et 1750 dans la
  chaîne. Restent, dans l'ordre : (1) porte depuis la géographie de l'époque — déjà essayée (ECHECS r196i PORTE, registre :
  `_sondes/r196i_porte/PATCH_porte_atlantique.diff`) : contrôle hydraulique des deux débordements (Whitehead 1998, éq. 12,
  table 3) sous le niveau marin du moteur, interrupteur PaleoDEM « seuil du bassin polaire = crête Groenland–Écosse » ; la marche
  de 1750 disparaît mais parce que tout l'Holocène monte (+0,6 à +0,8 K ; la marche passe à 7 825 → 3 925 BP, +0,46 K), le
  Quaternaire +0,48 K, score 5,19 → 6,50 ; G vaut 0,92–0,95 de 0 à 20 Ma (η du moteur −11 à −20 m, rapporté à la glace de la
  config) : la loi hydraulique est inerte, la porte n'est qu'un interrupteur, et cet interrupteur coupe à 25 Ma alors que la
  crête reste aussi profonde sur PaleoDEM (520 / 479 m à 25 / 30 Ma contre 439–520 de 0 à 20 Ma, `_sondes/r196i_vporte/`).
  Prochain geste : porte par la profondeur de la crête Groenland–Écosse elle-même (PaleoDEM en écart à la carte de 0 Ma), η
  rapporté à la mer actuelle, transport continu quand G → 0 ; la calotte nord du DMG (η −134 m) avant de juger le glaciaire ;
  (2) domaine de l'eau atlantique sans le plateau est-groenlandais (essayé, registre, ECHECS r196i plateau : glace N/OISST RMS
  0,145 → 0,140 mais NSIDC et ciel clair CERES pires) et part ouverte par saison : en mars, 65–80° N a 0,14 à 0,22 de glace de
  moins qu'OISST ; (3) eau atlantique qui passe CHAUDE
  sous la halocline (Aagaard & Carmack 1989) : ≈ 50 TW à 75° N (157 à 70° N) contre 175 ± 48 TW mesurés aux portes de
  l'océan Arctique (Tsubouchi 2018) ; (4) transport des gyres jusqu'aux seuils : la cellule 58–60° N fournit ≈ 0,185 PW à la
  branche ; (5) transport total à 60° N 2,70 → 2,63 PW (CERES 3,35) : Φ par-dessus la branche (ECHECS r196i) le porte à 2,82
  (70° N 1,56 pour 1,76) mais refroidit le pôle de 2,2 K, dégrade la glace et CERES polaire, et 🦘 tombe à 3,3 °C ; l'atmosphère
  au-delà de 60° N manque encore 0,53 PW (E2). Regel de 70–85° N trop tôt (septembre 75–80° N 0,69 contre 0,34) : inchangé.
- Lot de biais opposés pour la branche (ECHECS r196j LOT, contre-vérifié) : aucune pièce FROIDE du registre ne passe son test
  direct (Φ, plateau, variante `un` contre OISST, r145 NF, traversées r196b) ; sous la branche, le nord est juste à CERES (60–90° N :
  ASR 105,1 / 104,6, clair 132,5 / 132,5, effet solaire des nuages −27,5 / −27,9) ; l'excès solaire qui reste est austral (nuages
  de 60–90° S −19,2 contre −28,6 W/m², +0,63 W/m² au globe ; 30–60° S +0,88), sans loi prête, mais le solaire GLOBAL est à
  −4,6 W/m² : l'excès chaud du présent est l'infrarouge (OLR −4,3 W/m², § 1). La seule pièce froide juste, la grille spectrale
  convergée, est un niveau de toutes les époques : elle ne corrige pas la marche de 1750, qui est un défaut de validité d'époque
  de la branche (lot à jauges fixes : score 10,40). La banquise d'été r196b (clair zone pol +6,1) perd son défaut sous la branche (+0,2).
- Sud : la convergence océanique répartie sous la glace est réfutée (ECHECS r196h SUD) ; la cellule 60–61,6° S reçoit tout le
  transport austral (≈ 117 W/m² de sa mer) ; dérive de la glace en hypothèse seulement.
- Antarctique : plateau ouvert couvert avant les bassins intérieurs ; table PALEOGEO à régénérer depuis PaleoDEM
  (`_donnees_brutes/paleodem_2018/`, 109 cartes ; SST et glace de mer : `_donnees_brutes/oisst_v2_ltm/`).

## 5. Cryogénien entre les deux boules de neige

**Déjà fait** : rampe de CO₂ 7 Ma (652 et 645 Ma dans la bande), seuil du voile (r162), CO₂ sous la glace (r159, sans gain).
**Prochain geste** : deux points voisins qui divergent, par `seuils_hysteresis.js` (procédure : `HYSTERESIS_FRONTIERES.md`).

But fixé par l'utilisateur : montrer l'hystérésis par DEUX POINTS VOISINS qui divergent — même CO₂, environ 1 % d'albédo
d'écart au départ (aujourd'hui l'entrée du Sturtien affiche 32,3 % puis 55,2 % : le résultat de la bascule, pas sa cause) ;
de même pour les sorties et les autres bascules. Le déclencheur actuel est le voile de 5 % posé à l'entrée ; son seuil est
mesuré dans `_sondes/r162_voile_sturtien.out`.

Réglé pour 652 et 645 Ma (11,8 et 11,9 °C, bande 11–17) : la retombée du CO₂ finit au premier clic (`🔀⏳` = 7 Ma ; Le Hir
et al. 2009 : quelques Ma ; Higgins & Schrag 2003 : ~10 Ma ; Mills et al. 2011 : plus lent — le bout court, ❔).
Restent 659 et 635,2 Ma : 36,5 °C pour 40–60 à la sortie des deux boules de neige (CO₂ déjà au plafond de sa fourchette).
La cyan trace maintenant les glaciations à leurs dates publiées (`bordsDates`, regravée) ; l'entrée du Marinoen est publiée
entre 649,9 et 639,0 Ma (la cyan en prend 639). À reprendre avec l'utilisateur : les clics d'hystérésis — un clic de plus à la
descente vers 720 Ma, moins au Marinoen, deux points voisins (même glace, même CO₂) qui divergent. Essayé sans gain : le CO₂
qui s'accumule sous la glace (4 238 → 96 122 ppm en six clics) ne réchauffe le Sturtien que de −34,8 à −30,6 °C
(`_sondes/r159_essai_rampe_snowball.out`).

## 6. Validation par satellite de la troposphère (critère direct du profil)

**Déjà fait** : MSU/AMSU (r165), CERES par zone (r167, r176, r190, r191), HIRS (r168), stratosphère par zone (r171–r177), nuages
vus par zone (r179), neuf lois d'épaisseur réfutées (r181). **Prochain geste** : juge des bas indépendant d'ISCCP (CERES FBCT,
MAC-LWP) ; HIRS remesuré ; corrections des fiches (fin du document).

Fait : températures de brillance micro-ondes MSU/AMSU absolues par zone (UAH v6.1, 1991–2020 ; RSS v4.0 TMT pour l'écart entre
équipes, RSS − UAH = +0,64 / +0,21 / −0,31 K aux tropiques / 30–60° / pôles, valeurs non recalculées : borne inférieure de
l'incertitude, mêmes radiances), fonctions de poids des produits RSS (combinaison de visées non documentée dans la notice, une seule atmosphère US standard,
mer à vent de 8 m/s, part de mer 0,71 dans toutes les zones : au pôle, MT et LT ne sont pas jugés) appliquées au profil du moteur — `data/msu_amsu.js`,
`CO2/scripts/mesures/msu_amsu_reference.py`, sonde `sondes/msu_amsu.js` (3 min). Erreur de la méthode, mesurée en
appliquant les mêmes poids aux profils de CIRA-86 (CIRA − UAH), aux tropiques et en 30–60° SEULEMENT (aucun contrôle au pôle) :
un BIAIS de signe constant, pas une précision, MT +0,9 à +1,5 K, TP +2,3 à +3,5 K ; LT −0,5 / +1,1, LS +1,1 / −0,6. Il inclut
l'erreur de CIRA-86 elle-même (années 1980, avant le refroidissement de LS par l'ozone).

Époque actuelle, surface imposée à 14,26 °C, modèle − satellite (`_sondes/r165_msu_amsu.out`) :

| Zone | LT basse troposphère | MT moyenne troposphère | TP tropopause | LS basse stratosphère |
|---|---|---|---|---|
| tropiques | −0,8 | +0,5 | +2,8 | −1,2 |
| 30–60° | −4,0 | −5,0 | −7,1 | −11,8 |
| 60–82,5° | −8,3 | −9,3 | −11,3 | −12,7 |
| globe | −3,1 | −2,9 | −2,7 | −6,6 |

Les tropiques sont justes. Hors des tropiques TOUTE la colonne est trop froide : la troposphère de 4 à 9 K (500 hPa : 247,8 K
pour 254,6 aux latitudes moyennes, 230,9 pour 241,1 au pôle), la basse stratosphère de 12 K (203 K partout, pour 215 à 218
mesurés : une seule température de stratosphère pour la planète, celle des tropiques). C'est le défaut de profil du § 1,
désormais jugé par un produit satellite DÉRIVÉ (radiances inter-étalonnées d'un satellite à l'autre ; l'absolu UAH n'a pas
d'exactitude publiée et dépend d'une constante choisie, Tw0 = 280 K). Critère pour tout changement du profil : ramener sous 2 K
les NEUF écarts indépendants (MT, TP, LS par zone ; LT est une combinaison des trois autres), après retrait du biais de méthode
(MT +0,9 à +1,5 K, TP +2,3 à +3,5 K) ; au pôle, aucun contrôle de méthode.
CERES par zone (`_donnees_brutes/ceres_ebaf_ed421_zonal`, `data/ceres_zonal.js`, `CO2/scripts/mesures/ceres_zonal.py`), 2005-07 – 2015-06 :
infrarouge sortant 260,3 / 230,7 / 191,9 W/m² (tropiques / 30–60° / 60–90° ; globe 240,3), solaire réfléchi 94,1 / 103,0 / 108,1
(99,2) ; nuages (produit INVERSÉ CERES-MODIS, plan-parallèle, tous étages, pas une mesure) 62 / 73 / 73 % à 552 / 618 / 634
hPa, τ 3,5 / 6,1 / 5,2 (de jour) — pression et τ agrégés par moyenne arithmétique NON pondérée par la fraction nuageuse, τ non
moyenné en log comme dans EBAF : indicatifs, comparables ni à ISCCP ni au moteur. Moteur, chaque zone traitée comme un globe à sa
température de surface (`sondes/zones_transfert.js`, approché) : infrarouge −6,6 / −4,7 / −7,6 W/m². Aux tropiques le profil
est juste (satellites) : le manque y vient des nuages ou de l'humidité, pas de la température.
Ciel clair de la RÉGION TOTALE par zone (second fichier, produit EBAF) : infrarouge 287,4 / 257,7 / 209,1 (globe 266,0), solaire
51,3 / 47,8 / 79,9 (53,9) ; effet des nuages : infrarouge +27,1 / +27,0 / +17,2 (+25,7), solaire −42,8 / −55,1 / −28,3 (−45,4).
Bilan au sommet ZONE PAR ZONE (sonde `sondes/zones_ceres.js`, colonne de chaque zone seule, 10 000 points spectraux pour écarter
le bruit ; `_sondes/r167_zones_ceres_10000.out`), modèle − CERES en W/m² :

| Zone | Réfléchi | Réfléchi clair | Effet solaire des nuages | Infrarouge | Infrarouge clair | Effet infrarouge des nuages |
|---|---|---|---|---|---|---|
| tropiques | +11,8 | −0,4 | −12,2 | −4,4 | −3,4 | +1,1 |
| 30–60° | +4,9 | −1,0 | −5,9 | −7,0 | −4,3 | +2,7 |
| 60–90° | +0,7 | +6,8 | +6,1 | −7,1 | −4,8 | +2,3 |
| globe | +7,8 | +0,3 | −7,5 | −5,7 | −3,9 | +1,8 |

Lecture : (1) le plus gros poste est l'excès de réflexion des nuages TROPICAUX (−55,0 pour −42,8 : 6,1 des 7,8 W/m² du globe) ;
(2) en ciel clair, l'infrarouge manque PARTOUT, y compris aux tropiques où la température de la colonne est juste (satellites
micro-ondes) et où la colonne est plus sèche que mesuré (35 kg/m² d'eau précipitable, `_sondes/r166`) : ni la température ni la
quantité d'eau n'expliquent les −3,4 tropicaux — suspects : la répartition verticale de l'humidité (forme de Manabe &
Wetherald), la stratosphère ; hors des tropiques, la colonne trop froide s'y ajoute ; (3) aux pôles la surface est trop
claire en ciel clair (+6,8 : banquise et neige), masquée par des nuages qui réfléchissent trop peu (+6,1) — une compensation de
plus ; (4) l'effet infrarouge des nuages est trop fort partout de 1 à 3 W/m². À 2 000 points, les mêmes écarts d'infrarouge
sont plus négatifs de 0,6 à 1,2 W/m² (bruit d'échantillonnage).
Humidité de la haute troposphère par satellite (canal 12 de HIRS, 6,7 µm, ciel clair, nadir ; `data/uth_hirs.js`, sonde
`sondes/uth_hirs.js`, `_sondes/r168_uth_hirs.out`) — brillance du moteur − mesure : tropiques −2,6 K, 30–60° −3,8 K, 60–90°
−1,3 K (globe −2,9). Plus froid = plus humide ou plus froid en altitude. Aux tropiques, l'écart −2,6 K (r168,
mesuré avant le lot r171–r177, qui a changé l'ozone et l'humidité sous la tropopause tropicale : à remesurer) est compatible
avec le seul biais de ciel clair (John et al. 2011, JGR 116:D14108, doi 10.1029/2010JD015355 : environ −9 %HR, série tropicale
quotidienne, extrait seul, non converti en K ; plausiblement plusieurs K) ajouté au biais d'une colonne zonale
moyenne contre des pixels hétérogènes (la brillance suit à peu près ln UTH : de l'ordre de 2 K, estimé) ; l'erreur de méthode
MSU (MT +0,9 à +1,5 K, TP +2,3 à +3,5 K) est du même ordre. Cet écart ne désigne pas l'humidité. Aux latitudes moyennes,
l'explication par une colonne trop froide de 5 K est périmée (MT 0,0 après le lot) et le produit y sort de son domaine
(surface active, guide § 5.3). Méthode : brillance
au nadir (diffusivité 1 ; au flux elle serait 3,5 K plus froide), réponse spectrale relevée sur une figure (± 0,1 à
0,15 sur le flanc 1 445–1 465 cm⁻¹ ; la fenêtre rectangulaire, +0,5 K, est un autre opérateur et non une borne de cette erreur).
Hypothèse non testée : la FORME verticale de l'humidité (Manabe & Wetherald 1967, transportée avec la tropopause, `MW_SIGMA_TROPOPAUSE`)
aux tropiques. Pour chiffrer ce qu'elle coûte en W/m², il faut pouvoir changer l'humidité de la haute troposphère dans une sonde
(une enveloppe de window.profilAtmosphere suffit, `_sondes/r196k_olr/noyaux.js` : vapeur ×1,1 au-dessus de 500 hPa −0,91 / −0,61 / −0,31 W/m²,
au-dessous −1,33 / −0,76 / −0,37 ; la forme elle-même reste sans mesure tous ciels).
Ce que ces mesures contredisent : aucune publication — elles recoupent CERES (Loeb 2018), CIRA-86 et le diagnostic de 2026-12-01
(ECHECS : stratosphère au-dessus de 100 hPa 6–17 K trop froide, +2,65 W/m², premier poste ; haute troposphère tropicale trop
humide). C'est le MOTEUR qui contredit la physique publiée sur un point : UNE température de stratosphère pour la planète, alors
que la circulation de Brewer-Dobson refroidit la basse stratosphère tropicale (montée) et réchauffe celle des hautes latitudes
(descente) — Holton et al. 1995 (Rev. Geophys. 33:403) pour cet état moyen ; Yulaeva, Holton & Wallace 1994 (J. Atmos. Sci.
51:169, article non relu) ne porte que sur le cycle annuel des anomalies MSU canal 4 ; Fueglistaler, Haynes & Forster 2011 (ACP
11:3701 : la compensation tropiques / extratropiques n'est pas exacte niveau par niveau ; la rétroaction de l'ozone et la
stabilité par latitude comptent). Le moteur a les deux signes : tropopause tropicale trop chaude (TP +2,8 K), basse
stratosphère extratropicale trop froide (LS −12 K), et cette dernière refroidit la troposphère extratropicale par la loi de
Held (T_strato entre dans la hauteur de tropopause).
Six essais d'une stratosphère par zone ont échoué le 2026-12-01 (ECHECS) — jugés sur CIRA-86 et sur la chaîne, sans juge direct
par zone ; causes : couche 0 trop épaisse (151–74 hPa, la couche de transition tropicale non résolue), tropopauses mal placées,
calotte nord emballée quand le gradient polaire change. Les juges directs existent maintenant (MSU, HIRS, CERES par zone).
LOT proposé (biais opposés, chacun justifié par une mesure directe) : stratosphère par zone à chauffage dynamique de moyenne
nulle (infrarouge sortant +, refroidit) + nuages tropicaux moins réfléchissants (Rayleigh, part mince, épaisseur des hauts et
des moyens : réchauffe). Critère : les neuf écarts MSU indépendants sous 2 K (biais de méthode retiré), CERES par zone, HIRS ; puis 441 Ma et les calottes du nord.
Côté infrarouge du lot, FAIT (r171–r177) : une pile de stratosphère par zone, posée sur SA tropopause, chauffée par la
circulation résiduelle CALCULÉE (diagnostic TEM de second ordre sur la réanalyse NCEP 2008–2010, 💻 ; niveaux de 10 à 30 hPa
biaisés par la condition ω = 0 posée à 10 hPa ; de 300 à 200 hPa hors des tropiques, circulation troposphérique ; `data/circulation_residuelle.js`, débits 1,2 à 1,5 fois
les publications selon le niveau et la période, au moins 1,23 à 1,29 fois contre Seviour et al. 2012 à 70 hPa, méthodes
différentes : champ annuel contre retournement mensuel, moyennes quotidiennes contre données à 6 h ; « dans l'écart entre
réanalyses » n'est pas établi, Seviour ne compare pas NCEP R1), avec la forme d'ozone mesurée de la zone (McPeters & Labow 2012, `data/ozone_zonal.js`),
déplacée par la tropopause du modèle (hypothèse non sourcée, voir Cooke 2022 : qualitatif, modèle) et renormalisée à la colonne 🛡🫧🛩 (300 DU aujourd'hui, contre 292 DU mesurés) et l'eau de Manabe & Wetherald à la tropopause tropicale (le piège froid de Brewer 1949 n'est pas appliqué). Ce qui manquait au
r170 : les piles voyaient l'ozone et l'humidité de la haute troposphère tropicale sous la tropopause de la colonne. MSU, modèle −
mesure (LT / MT / TP / LS) : tropiques −0,7 / −0,3 / +0,2 / −7,7 ; latitudes moyennes −1,6 / 0,0 / +3,1 / 0,0 (étaient −4 / −5 /
−7 / −12) ; pôles −8,4 / −9,4 / −11,3 / −12,0 (inchangés) ; globe −2,2 / −1,5 / −0,3 / −5,4 ; la basse stratosphère tropicale
passe de −1,2 à −7,7. Ce n'est plus un contrôle indépendant : le lot a été retenu après un rejet sur ce même juge (r170). Bilan d'énergie à peine touché
(ciel clair −0,8 W/m² à 10 000 points, 📱 libre 14,33 → 14,74 °C), comme l'annonçait l'état des lieux. Restent : la basse
stratosphère tropicale trop froide de 8 K (couche 0 à 192 K ; la montée NCEP est 1,2 à 1,5 fois les publications selon le niveau et la période) ; la colonne
polaire trop froide (MT −9,4, TP −11,3 ; LT −8,4 = 1,54 × MT − 0,55 × TP + 0,01 × LS, sans information propre : la basse troposphère polaire
n'est pas jugée indépendamment, et la surface polaire n'est pas modélisée dans la sonde), qui rend le ciel clair
polaire plus sombre de 3,5 W/m² sous l'ozone mesuré.
Chaîne ⚫ → 2025 (M4, `_sondes/r180`, 143 points, jauges 23 / 45 / 60) contre la cyan figée : les VARIATIONS s'améliorent —
Cénozoïque 2,13 → 0,15 (🐊 et 🦤 rentrent dans la bande), amplitude glaciaire −2,92 → −3,27 °C (cyan −5,15), réchauffement
1875–2015 1,09 → 1,15 °C (1,13 ± 0,20), chaleur stockée 2000–2025 dans la fourchette ; le NIVEAU monte d'environ 0,7 K
(2000 : 14,32 → 15,10 °C ; δ −0,10 → −0,71) : quatre points du Quaternaire au-dessus de la bande, porte 1 fermée, score 2,65 →
6,69. Jauges posées à 17 / 45 / 60 (FROID seul déplace le niveau) : chaîne r187, quatre portes passent, score 3,78, δ −0,46,
1875 / 2000 / 2025 = 14,07 / 14,80 / 15,53, industriel 1,18 °C, amplitude glaciaire −3,42 °C ; reste hors bande : 🐊 et 🦤
trop froids (cyan du Paléogène peu fiable), 874 ka et 1,66 Ma trop chauds. Sur le moteur r191 :
jauges 0 / 7 / 90, chaîne r193 (État, en tête). Premier passage cassé à 2,5 Ga (r178) : la circulation déplacée avec la tropopause gardait le flux de masse
d'aujourd'hui dans un air plusieurs fois moins massif ; corrigé (même w* en log-pression, m ∝ p/p̃).
Côté solaire du lot : aucune loi d'épaisseur des nuages par zone ne tient (neuf réfutées, ECHECS). La sonde
`nuages_vus_zones.js` 1.1.0 : les hauts tiennent en a·R̄ (τ propre 2,94, l'excès de τ vu est hérité du dessous). Le seul
juge solide de l'excès est CERES (solaire réfléchi tropical +11,8 W/m²). Son attribution aux bas (a·R̄ 0,117 contre 0,069) repose
sur un INDICE a·R̄, une reconstruction et non une mesure (quantité ISCCP × réflectance deux-flux du moteur sur le τ inversé
par ISCCP, moyenne radiative conservant l'albédo visible : ATBD) ; le biais de τ des alizés agit sur τ, pas au premier ordre
sur a·R ; incertitudes non propagées : erreur angulaire/3D de 10–30 % sur τ (Rossow & Schiffer 1999 p. 2273), seuil et
dénominateur de GOCCP côté moteur. Attribution NON établie. Il faut un juge des bas
indépendant d'ISCCP (MODIS avec son masque partiel, CALIPSO, mesures in situ) avant toute loi de forme de la distribution des τ.
Côté solaire, test direct (`sondes/nuages_vus_zones.js`, `_sondes/r179`), nuages vus d'en haut par zone, modèle / ISCCP-H
(quantité a, τ) : tropiques bas 0,247 / 0,208, τ 7,0 / 3,8 ; moyens 0,109 / 0,136, τ 8,7 / 4,2 ; hauts 0,204 / 0,241, τ 5,5 /
3,6 — latitudes moyennes τ 7,0 / 5,2, 10,0 / 7,7, 7,3 / 4,6 — pôles τ 7,0 / 13,9, 10,6 / 16,6, 8,5 / 2,4. Les quantités sont
proches ; les ÉPAISSEURS sont celles d'une seule population pour la planète (τ des bas 6,96 dans les trois zones), alors que le
τ inversé par ISCCP va de 3,8 aux tropiques à 13,9 aux pôles. Ces τ pris SEULS sont hors domaine : aux tropiques, τ de pixel
compté plein (cumulus fractionnés, biaisé bas comme τ de nuage) ; aux pôles, τ sur glace, de jour seulement, sans le test à
3,7 µm (biaisé haut) — le gradient est en partie un artefact d'algorithme. Le rang 1 de NUAGES_FIGES (répartition en
latitude) n'est donc PAS confirmé par ce juge (voir l'en-tête de `sondes/nuages_vus_zones.js`). Il faut
une loi d'état de l'épaisseur des nuages par zone (la colonne de chaque zone, sa température et sa stabilité), pas une table.
Reste à faire : la peau de surface AIRS/MODIS.


## 7. Numérique

**Déjà fait** : bruit spectral ±0,5 K mesuré (r164, grille fine rejetée) ; biais de la classe 2 000 points mesuré (r196j : −0,7 à
−0,9 W/m² d'OLR par l'équilibre de la stratosphère ; 10 000 points partout rejetés). **Prochain geste** : où naît le premier écart d'un bit (3,2 Ga).

- Trou de la grille spectrale : aucun point entre 1 149,25 et 1 150,00 cm⁻¹ (0,746 cm⁻¹, à la jonction de deux classes de
  pas) ; ≈ 0,1 W/m² d'OLR (`_sondes/r198_halogenes/CONTRE_VERIF.md`, défaut 8). À fermer avec le biais de la grille de 2 327
  points du plan des compensations.
- Un bit d'arrondi sur une jauge déplace la chaîne de 0,02 °C en moyenne quadratique (0,16 au plus) : sensibilité à seuil
  (tolérance du solveur ou cliquets de l'état porté), qui borne ce que le réglage distingue. À mesurer : où le premier écart
  naît (3,2 Ga) et ce qu'une tolérance deux fois plus fine en retire.
- L'état trouvé dépend parfois du chemin : clic frise de 🦠 0,42 °C sous la chaîne, sorties de boule de neige +0,25 °C ; un
  recalcul de 🚂 sans rien changer passe de 13,64 à 13,70 °C. Cause non identifiée (pas l'intérieur). Les clics qui suivent un
  clic frise s'écartent de la chaîne jusqu'à 0,2 °C de 🐊 à 🚂.
- Plantage à certaines jauges (eau marine 36,7 %, gouttes océaniques 18,4 %) : albédo de surface NaN à 639 Ma, cause non cherchée.
- `geleCellule` / `froidCellule` (`physics/saisons.js`) : mal conditionnées quand l'écart de la cellule tombe sous ~1e-9 K ;
  forme bien conditionnée connue, non intégrée (change les bits pour rien de mesurable).
- Plateau de tolérance de la stratosphère : marche de 3e-3 W/m² à ±0,03 K de l'équilibre (≈ 0,002 K).
- Grille spectrale (ECHECS r196j GRILLE) : à 10 000 points partout, la stratosphère de 🔥 ☄️ 3 n'a pas de point fixe (80
  transferts, T̄ 386,3 °C) ; coût par clic ×1,3–2,1. La grille convergée change le NIVEAU (−0,4 à −1,0 K à jauges fixes ; 441 Ma
  −1,6, 🍄 308 Ma −2,6 dans la chaîne posée sous 545 Ma) : à faire avec les rangs d'opacité de l'ozone et du CO₂, puis jauges
  réglées en dernier (décision de l'utilisateur) ; jamais une grille choisie par l'âge.
- L'Hadéen (🔥 ☄️ 3) est fragile : le Rayleigh entre les nuages avait changé sa trajectoire (r193 : stratosphère en ~45
  transferts, pas d'Anderson extrapolé jusqu'au NaN, tropopause au-dessus du sommet de grille). Les réparations r193 (7446f17)
  sont défaites avec le reste ; à reprendre si l'étape 1 du plan casse 🔥 (grille posée après la vapeur sur la colonne totale :
  physique ; pas d'Anderson borné et 80 transferts : numérique ; sommet 1e-4 Pa : provoquait un saut « bistable » à jauges 50).

## 8. Documentation

- Contrôles publiés des calottes (`doc/equation.html`, `data/episteme.js`) : mesurés sur les calottes de la config, à remesurer
  sur l'état initial des époques ; valeurs 📱 des cartes de la glace non remesurées.
- Sans carte ni fiche : manteau neigeux des terres, Roesch et al. 2001, MAC-LWP, Mlawer 1997, Burnet & Brenguier 2007,
  Dong 2005, Leahy 2012, Shonk 2010 ; les valeurs NSIDC et Bedmap2 sont recopiées d'articles, aucun fichier dans
  `_donnees_brutes/` (CERES y est).
- La cyan gravée commence à 4,6 Ga : les clics ⚫ plus anciens n'ont pas de trait dessous (regraver : décision de l'utilisateur).
- La fourchette `tC` du banc et la graine de ⚫ viennent de `litterature.js`, pas de la cyan figée.

## 9. Interface

- **Demande de l'utilisateur (16 décembre) : prolonger l'orange d'Histoire après 2025** par les quatre suites de scénario
  (SSP1-2.6, 2-4.5, 3-7.0, 5-8.5 : onze tranches chacune jusqu'à 2300), générées et enregistrées comme le reste de la courbe,
  SANS étiquette sur le tracé ; la bulle immédiate d'un point (alt0sec) précise alors les quantités d'émissions de sa tranche
  (CO₂, CH₄, N₂O, soufre). À faire : quatre branches dans `courbe_modele.py clics` (départ de l'état de 2025 de la chaîne),
  émissions de la tranche dans `point_modele.js`, rendu des branches et bulle dans `static/histoire/`. Après le lot des gaz
  halogénés (fait : r198 et r198b), qui déplaçait 2025 et la suite ; la bulle cite aussi leurs émissions.
- Boutons du futur (r197b, r198b) : personne n'a ouvert le navigateur ; liste de ce que l'utilisateur teste,
  `_sondes/r197b_boutons/RAPPORT.md` § 8 (libellés et infobulles des quatre boutons, onze clics jusqu'à 2300, F5), plus la
  ligne « gaz halogénés … kt/an » des infobulles et la ligne « gaz halogénés … ppt » de la fenêtre des calculs.
- Organigramme : le logo du CO₂ peut passer derrière la liste des albédos (la déclarer comme obstacle effondre l'éventail).
- `CO2/static/courbes/plot.js` : 3 300 lignes, à découper ; son échelle suppose un pas de grille tiré du nombre de points tracés,
  pas celui du moteur.
- Bulle d'Histoire : la surface gelée et les gaz ne sont enregistrés que depuis la chaîne du 10 décembre 2026.

## Laissé volontairement (moins de 0,2 K, ne plus s'en occuper)

Configs frontière du Sturtien, obliquité de l'Archéen, glace sale, pas du solveur, première eau, effusivité du sol,
vent de fond, couche catabatique, exposant de l'ozone. Paramètres à fort levier posés à une valeur
(f_ad 0,3 ; gouttes continentales 200 cm⁻³ ; glace des nuages 30 µm ; océan profond ; transport océanique de Trenberth & Caron) :
ne pas en faire des jauges. Variante `un` de la banquise continue (📱 −0,38 K) : au registre.

## Corrections demandées par les fiches (FICHES_REFERENCES.md), avec crédence après réfutation

Dossier complet de chaque ligne (problème, qui mesure, ce qui a déjà été fait, test direct, coût) : workflow de crédence du
2026-12-12, résumé ici. Crédence = probabilité que la correction soit juste ; « poids » = ce qu'elle pèse sur la compensation (§ 1).
Faite et sortie de la liste : dénominateur GOCCP (fraction conditionnelle, intégrée r191, § 1).

| Correction | Crédence | Poids § 1 | Déjà fait | Prochain geste |
|---|---|---|---|---|
| **Stratosphère, ozone** | | | | |
| Colonne d'ozone 300 → 292,1 DU (McPeters & Labow 1988–2010) | 50 % | aucun | chiffre vérifié deux fois | choisir : 292 pour 📱 seul, ou une colonne d'avant les CFC (0,30 cm ancre aussi la loi colonne(O₂) de toutes les époques) ; puis une mesure 📱 + msu_amsu.js |
| Un seul repère de tropopause (ozone r = 105,8/p_t, circulation p̃ = p·150/p_t) | 45 % | faible | défaut estimé r ≈ 0,72 en latitudes moyennes | imprimer `_hystDiag.stratoZones[].pTrop` par zone à 📱 (msu_amsu.js ne l'imprime pas), choisir le repère |
| pTropRef 30–60° en log-pression | 30 % | aucun | recalculé : 192,0 hPa sur 30–60° (165 ne vaut que pour 30–45°) | rien de mesurable ; suit la ligne précédente |
| Ozone fixe en pression au-dessus de 20 hPa | 60 % | faible | — | seulement si le repère ne pose pas la mesure à sa pression à 📱 |
| Angles solaires de la zone pour l'ozone (au lieu de 4 nœuds globaux) | 80 % | aucun | `MERIDIEN.quadratureMu(eps)` existe déjà | essai : quadrature de la zone dans l'ozone de `SOLAIRE.albedo`, mesurer LS au pôle (change surtout la QUANTITÉ absorbée) |
| Eau des piles : loi de Brewer au point froid de la pile tropicale | 25 % | aucun | r115 (4 ppmv imposés : +0,04 W/m²) | imprimer xvPiles en ppmv ; un essai, la couche 0 tropicale étant à 191,9 K |
| **Circulation résiduelle** | | | | |
| ω = 0 posé à 10 hPa : artefact 10–30 hPa | 75 % | faible | chiffré contre une référence publiée | corriger sans compte : intégrer la continuité depuis la surface, ou couper à 30 hPa avec une forme publiée (table déclarée) ; ERA5 = compte (utilisateur) |
| m troposphérique lu à la base des piles extratropicales | 50 % | faible | cause probable : table lue dans le repère de la tropopause TROPICALE pour toutes les zones | corriger le repère, mesurer TP et LS mid/pol |
| NCEP R1 face à Abalos 2015 | 30 % | aucun | lu (fig. 6) : R1 DANS l'ensemble à 100/70/50 hPa, sous l'ensemble à 30–20, ≈ 25× trop faible à 10 hPa | corriger « 1,2 à 1,5 fois les publications » (§ 6, equation.html) après une seconde lecture de la figure |
| Débit à 70 hPa à la méthode de Seviour | 20 % | aucun | la moitié « retournement mensuel » ne peut qu'augmenter le débit ; Abalos utilise la même méthode que le moteur | priorité basse, sans effet sur le moteur |
| **Satellites (juges)** | | | | |
| Remesurer HIRS canal 12 après la stratosphère par zone | 75 % | aucun | couverture et biais de saison réglés (sans effet) | un lancement de uth_hirs.js à 10 000 points ; libellé « couverture » de data/uth_hirs.js |
| Réponse spectrale HIRS/2 officielle | 85 % | aucun | tranché pour le réfutateur (flanc trop haut) | table officielle dans uth_hirs_reference.py, choisir pré-lancement ou décalée (+4,1 cm⁻¹), remesurer |
| Biais de ciel clair John 2011 en K | 65 % | aucun | ≈ 2 K avec une pente publiée vérifiée | texte intégral bloqué (403) ; tri des nuages du CDR non documenté |
| Contrôle de méthode MSU post-ozone et polaire | 70 % | faible | fait sur NCEP R1 2008–2010 | seconde réanalyse (compte), appariement des visées AMSU5, inscrire dans msu_amsu_reference.py |
| Opérateur MSU polaire à surface réelle | 75 % | aucun | ordre de grandeur : ≈ 1 K MT, 1–2 K LT | inutile tant que l'écart est de −10 K |
| Seuil SR 3 du lidar (fourchette des bas) | 50 % | aucun | tableau 3 relu : moyennes globale / terre / mer, pas tropicales | retirer « à vérifier » de physics.js (GOCCP_2010) ; ne pas changer f_B |
| Agréger τ et pression CERES comme EBAF | 15 % | aucun | — | pondérer par cldarea dans ceres_zonal.py (cldarea de jour absent du sous-ensemble) ; contrôle seulement |
| Seuil τ du simulateur ISCCP (0,3 contre 0,15/0,25) | 35 % | aucun | chiffré : ne change rien avec la discrétisation actuelle | rien |
| Rejuger les ❌ d'ECHECS contre CERES zonal | 5 % | faible | aucune des 9 lignes ne bascule | déplacer le drapeau « de mémoire » des lignes 23, 88, 90, 121, 132, 149, 150, 165, 168 vers 153 et 158 |
| **Nuages hauts** | | | | |
| T_ENCLUME 226,3 K : bonne grandeur ? | 20 % | faible | — | calculer la température d'ÉMISSION (pondérée a·ε) des hauts tropicaux sur ISCCP-H HGM 2010 (déjà sur le disque), par zone |
