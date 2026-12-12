# Registre des constats

Un constat n'entre ici qu'avec son **état**, la **sonde** qui le reproduit (dans `CO2/scripts/bench_headless/`) et le **commit**
d'API_BILAN sur lequel il a été mesuré. On ne revient pas sur un constat mesuré sans une nouvelle sonde qui le contredit ; on
ne cite pas de mémoire une valeur de contrôle : elles sont dans `data/controles_mesures.js` et `data/isccp_h_2010.js`.

États : **mesuré** (sonde et sortie), **réfuté** (une sonde le contredit), **hypothèse** (à mesurer, rien ne s'appuie dessus).
Logos de statut : ceux de l'alphabet (`data/alphabet.js`) — ⚛ physique, 📡 mesure, 💻 simulation/réanalyse, ❔ extrapolé,
🔧 calage, 🔢 numérique, 🎯 contrôle.

Avant d'interpréter un champ : vérifier sa définition (moyenne, maximum, vue d'en haut…) dans le code qui l'écrit. Les champs
hors de DATA n'ont pas de ligne de dico : c'est là que se font les contresens (C7).

---

## C1 — Sensibilité au doublement du CO₂ sur 📱
- **mesuré**, `sondes` : scénario `⚖️🏭 x2` (scenarios.js), commit de travail du 2026-11-06 (avant `2df2524`).
- Stratosphère grise de peau, forçage instantané : **+2,72 K** (equation.html, carte du bilan). Le « 1,9 °C » cité ailleurs
  est périmé.
- Stratosphère en équilibre radiatif, sans O₃ IR : **+3,55 K** (14,4 → 17,4 → 20,9 °C).
- Avec O₃ IR (`2df2524`) : +2,57 K, mais sur un 📱 non recalé à 22,6 °C : **non significatif** tant que 📱 n'est pas à sa
  température mesurée.

## C2 — Colonne unique à T̄ (OLR de la température moyenne au lieu de la moyenne des OLR)
- **réfuté** comme source d'erreur, `bilan_vs_T.js` sur 📱 (`2df2524`) : OLR'' = −0,004 W/m²/K² à 14,4 °C ;
  ½·OLR''·⟨ΔT²⟩ avec ⟨ΔT²⟩ = T₂²/5 ≈ 106 K² : **−0,2 W/m²**. L'estimation par σT⁴ (3–4 W/m²) était fausse : l'OLR réel est
  presque linéaire en T (vapeur).

## C3 — Effet de serre de l'ozone
- **mesuré**, 📱 à 14,4 °C imposé (`2df2524`) : retirer O₃ (IR et solaire) monte l'OLR de **5,7 W/m²**.
- 🎯 ordre de grandeur publié : ~10 W/m² en ciel clair (Kiehl & Trenberth 1997, à lire dans l'article avant de citer le
  chiffre exact).

## C4 — Effets des nuages par type (📱, 14,4 °C imposé, `2df2524`)
- **mesuré** (fractions F_BAS, F_MOYEN, F_HAUT mises à 0 une par une) — SW / LW [W/m²] :
  bas −18,5 / +2,7 ; moyens −11,5 / +8,0 ; hauts −8,4 / +18,4 ; tous −40,2 / +31,9.
- 🎯 CERES EBAF Ed4.0 corrigé « ciel clair modèle » : −46,0 / +26,7 (`data/controles_mesures.js`).

## C5 — Nuages vus d'en haut (simulateur ISCCP) contre ISCCP-H 2010 📡
- **mesuré** (📱, 14,4 °C, `2df2524`) — quantité / τ :
  bas 0,236 / 4,5 contre 0,231 / 4,9 ; moyens 0,156 / 6,6 contre **0,189** / 6,7 ; hauts 0,208 / 4,8 contre **0,247 / 3,8** ;
  total **0,599** contre **0,668**.
- Les nuages moyens et hauts sont trop peu vus d'en haut ; les hauts trop épais.
- Lien possible (**hypothèse**) : F_HAUT va de 0,29 (capteur passif) à 0,37 (lidar), alors que la distribution des τ des
  nuages hauts est construite sur les seules parts CALIPSO (validation 2026-11-06, défaut majeur).

## C6 — Eau précipitable
- **mesuré** : 15,5 kg/m² (📱, 14,4 °C, `2df2524`), Σ n_H₂O·dz du profil du transfert.
- 🎯 24,5–24,9 ± 2 kg/m² (Trenberth & Smith 2005, ERA-40, `data/controles_mesures.js`).

## C7 — Eau des nuages bas continentaux (W = 532 g/m², τ ≈ 71)
- **réfuté** comme anomalie : c'est le nuage **le plus profond** de la population (au seuil de pluie), pas une moyenne.
  ⚛ eau maximale avant la pluie (4π/3)ρ k N r³ ≈ 1,4 g/m³ (k 0,67, N 200 cm⁻³, r 13 µm 📡) → ~700 m de nuage → ~480 g/m².
  Contrôle 🎯 : classe épaisse des nuages bas (τ > 22,6) 0,029 à τ 39 contre ISCCP-H 0,022 à τ 43.
- Cause du contresens : `populations[].W` est un champ local, sans ligne de dico qui dise « maximum de la population ».

## C8 — Tableau des contrôles 📱 (`sondes/controles.js`, `2df2524`)
- **mesuré**, surface imposée à la T mesurée (14,26 °C), stratosphère à l'équilibre — modèle / mesure 🎯 / écart :
  OLR 230,4 / 240,1 / −9,7 ; SW réfléchi 101,2 / 99,1 / +2,1 ;
  OLR ciel clair 261,4 / 266,85 / −5,5 ; SW clair réfléchi 61,1 / 53,5 / +7,6 ;
  effet nuages LW 31,0 / 26,75 / +4,3 ; effet nuages SW −40,1 / −45,6 / +5,5 ;
  eau précipitable 15,3 / 24,7 / −9,4 kg/m² ; nuages vus d'en haut 0,60 / 0,67.
- ⚛ La vapeur suit Clausius-Clapeyron : 15,3 kg/m² à 14,3 °C, 29,4 kg/m² à 22,6 °C, soit +8 %/K (C-C ≈ 7 %/K). La
  rétroaction de la vapeur est vivante (la note « morte » du 2026-09-20 est périmée).
- **hypothèse** (à mesurer) : le ciel clair est trop opaque de 5,5 W/m² avec 38 % d'eau en moins que mesuré — soit le
  transfert est trop opaque par molécule, soit l'eau est mal placée sur la verticale. Test qui tranche : un profil mesuré
  (T, H₂O, O₃) passé dans le transfert du modèle, contre un calcul raie par raie publié pour ce même profil.

## C9 — Transfert IR contre le raie par raie de RTMIP (`sondes/rtmip_mls.js`, `2df2524`)
- **mesuré** : profil AFGL été des latitudes moyennes (Anderson et al. 1986), surface 294 K, sans nuages ; forçages
  instantanés au sommet, modèle (6000 points / 2000 points) contre codes LBL (Collins et al. 2006, table 8, moyenne ± σ) :
  CO₂ 287 → 369 ppm : **1,016** contre 1,01 ± 0,02 ; CO₂ 287 → 574 : **2,799** (2,853 à 2000 points) contre 2,80 ± 0,06 ;
  H₂O × 1,2 : **4,05** (4,08) contre **3,78 ± 0,09**.
- ⚛📡 La spectroscopie du CO₂ est validée (écart < 1 %, sous l'écart-type des codes LBL). L'échantillonnage à 2000 points
  ajoute ~2 %.
- La réponse à la vapeur est trop forte de **7 %** (3 σ) : à quantité d'eau égale, le transfert répond trop à H₂O. Elle porte
  la rétroaction de la vapeur, donc la sensibilité au CO₂.
- **hypothèse** (à mesurer) : le continuum de H₂O (Roberts et al. 1976, ancien, défini pour des raies coupées autrement
  qu'à ±5 cm⁻¹) ou les ailes des raies de H₂O. Test qui tranche : refaire 4a−2b avec le continuum MT_CKD (Mlawer et al.,
  coefficients publiés par AER) et le même découpage des raies que MT_CKD (±25 cm⁻¹, « plinthe » retirée).

## C10 — Continuum MT_CKD au lieu de Roberts : le transfert passe RTMIP (`sondes/rtmip_mls.js`, travail sur `2df2524`)
- **mesuré** : continuum MT_CKD 4.3 (data/mtckd_h2o.js) et raies de H₂O à ±25 cm⁻¹ moins la plinthe (sa convention) ;
  modèle 6000 / 2000 points contre LBL RTMIP : CO₂ 287 → 369 **1,022** / 1,050 (1,01 ± 0,02) ; CO₂ 287 → 574 **2,816** / 2,857
  (2,80 ± 0,06) ; H₂O × 1,2 **3,804** / 3,813 (3,78 ± 0,09). Les trois dans l'écart-type des codes LBL à 6000 points.
- Confirme C9 : la réponse à la vapeur trop forte venait du continuum de Roberts (44 % plus fort que MT_CKD à 1000 cm⁻¹,
  296 K). OLR ciel clair du profil MLS : 292,0 → 287,9 W/m² (MT_CKD ajoute le continuum hors de 400–1250 cm⁻¹).
- L'échantillonnage à 2000 points (résolution des époques) surestime les forçages de 1–3 % (bruit spectral connu).

## C11 — Contrôles 📱 après MT_CKD (`sondes/controles.js`, travail sur `2df2524`)
- **mesuré**, surface à la T mesurée (14,26 °C) — modèle / mesure 🎯 / écart : OLR 227,7 / 240,1 / −12,4 ; OLR ciel clair
  257,8 / 266,85 / **−9,1** ; SW clair réfléchi 61,1 / 53,5 / +7,6 ; effet nuages LW 30,1 / 26,65 / +3,5 ; effet nuages SW
  −40,1 / −45,6 / +5,5 ; eau précipitable 15,3 / 24,7. Équilibre : **24,5 °C**.
- Le transfert est validé en SENSIBILITÉ (C10), pas encore en NIVEAU : l'OLR absolu d'un profil mesuré n'a pas de référence
  lue (MLS : 287,9 W/m² dans le modèle).
- **hypothèse** (à mesurer, ⚛, à lire avant de citer : Pierrehumbert 1995, J. Atmos. Sci. 52:1784) : une colonne unique à
  l'humidité moyenne est plus opaque que la Terre réelle. L'OLR décroît comme ln(eau) (convexe) : les régions sèches (air
  descendant des subtropiques) émettent beaucoup plus que la moyenne ne le dit. La courbure mesurée en C2 suivait T à
  humidité relative fixée ; elle ne voit pas la dispersion de l'humidité relative à T donnée.

## C12 — Niveau du transfert IR sur des profils MESURÉS : CIRC phase I (`sondes/circ_clair.js`, MT_CKD, travail sur `2df2524`)
- **mesuré** : OLR du modèle contre LBLRTM (Oreopoulos et al. 2012, table 1 ; fichiers des cas), surface d'émissivité 1, H₂O,
  CO₂, O₃, CH₄ du cas (N₂O, CO, CFC absents du moteur) — modèle 6000 / 2000 points, LBLRTM, écart à 6000 :
  cas 1 (SGP, 1,23 cm) 309,75 / 307,35 / 304,27 / **+5,5** ; cas 2 (SGP, 4,85 cm) 297,60 / 294,77 / 292,65 / **+5,0** ;
  cas 3 (SGP, 2,31 cm) 285,45 / 282,95 / 280,77 / **+4,7** ; cas 4 (NSA, 0,32 cm) 232,03 / 231,22 / 230,51 / **+1,5** ;
  cas 5 (cas 4, 2 × CO₂) 230,53 / 229,76 / 229,18 / +1,4.
- Le transfert n'est **pas** trop opaque : sur des profils mesurés il est un peu TROP TRANSPARENT (+1,5 à +5,5 W/m²), en partie
  par les gaz absents (N₂O, CFC : à chiffrer). Forçage du 2 × CO₂ en Arctique : 1,50 contre 1,33 (LBLRTM).
- Donc l'hypothèse (1) de C11 est **réfutée** : le ciel clair trop opaque de 📱 (−9 W/m² contre CERES) vient de l'ÉTAT de
  l'atmosphère de la colonne unique (profil de T, humidité), pas de l'équation ni de la spectroscopie.
- L'échantillonnage à 2000 points abaisse l'OLR de ~2,5 W/m² par rapport à 6000 (biais spectral, signe fixe ici).

## C13 — N₂O dans le transfert : CIRC refermé à ~2 W/m² (`sondes/circ_clair.js` v1.1.0, travail sur `2df2524`)
- **mesuré** : N₂O ajouté (HITRAN, 24 312 raies, 0–3500 cm⁻¹ ; TIPS) avec le N₂O mesuré de chaque cas — écart à LBLRTM,
  6000 / 2000 points : cas 1 **+2,3** / +1,1 ; cas 2 **+1,9** / +0,3 ; cas 3 **+1,7** / +0,3 ; cas 4 **+0,1** / −0,1 ;
  cas 5 **0,0** / −0,2 W/m².
- N₂O valait 1,5 (Arctique) à 3,2 W/m² (SGP) d'OLR. Reste +1,7 à +2,3 W/m² (0,6–0,7 % de l'OLR) aux latitudes moyennes, 0 en
  Arctique : CFC absents (quelques dixièmes) et, **hypothèse**, la coupure des raies de CO₂ à ±5 cm⁻¹ ou l'échantillonnage.
- À 2000 points (les époques), l'écart tombe sous ±1 W/m², par compensation avec le biais d'échantillonnage (C12) : un
  accord fortuit, pas une validation.
- Les époques n'ont pas encore de N₂O (0 dans profilAtmosphere) : il leur manque 1,5–3 W/m² d'effet de serre.

## C14 — Hétérogénéité et profil de la colonne (`sondes/afgl_heterogeneite.js`, MT_CKD + N₂O, travail sur `2df2524`)
- **mesuré** (ciel clair, 2000 points, surface moyenne 289,98 K, poids d'aire 0,5 / 0,183 / 0,183 / 0,067 / 0,067) :
  (a) moyenne des OLR des cinq profils AFGL **268,95** ; (b) OLR du profil moyen **266,34** (29,4 kg/m² d'eau) ;
  (c) colonne du modèle à la même surface **262,80** (18,7 kg/m² d'eau).
- **Hétérogénéité** (a) − (b) = **+2,6 W/m²** : réelle, modeste (C11 hypothèse (2) confirmée en ordre de grandeur).
- **Colonne du modèle** (b) − (c) = **+3,5 W/m²** malgré 36 % d'eau en moins : sa troposphère est TROP FROIDE —
  T à 3 / 6 / 9 km : modèle ≈ 270 / 251 / 229 K contre profil moyen AFGL 276 / 257 / 237 K (−6 à −8 K). Gradient moyen
  0–9 km : 6,8 K/km contre 5,8 K/km. La tropopause du modèle (213 K) est vers 10,5 km, celle du profil moyen (~210 K) vers 15 km.
- Cause visible (⚛) : la parcelle monte de la surface MOYENNE, non saturée — adiabatique sèche (9,8 K/km) jusqu'à
  la condensation, puis humide. La troposphère réelle n'est pas la parcelle de la surface moyenne.
- (a) − (c) = 6,2 W/m² ; c'est l'essentiel du ciel clair trop opaque de 📱 (C11, C13).

## C15 — Profil moyen des zones dans UNE colonne : réfuté (`sondes/controles.js`, essai retiré, `bb036be`)
- **mesuré** : températures et densités des trois zones du bilan méridien (même humidité relative de surface) moyennées
  couche par couche, puis un seul transfert. À 14,26 °C : OLR ciel clair **240,9** (colonne de la surface moyenne 256,1 ;
  CERES 266,85), eau 20,2 kg/m² ; équilibre de 📱 **36,5 °C**.
- **réfuté** : ⚛ la moyenne par couche fabrique une colonne qui n'existe pas — la vapeur d'altitude vient des tropiques chauds,
  la température d'altitude est tirée vers le bas par les pôles : froide ET humide, opaque, elle émet depuis un niveau froid.
  Une moyenne n'est légitime que sur les FLUX (Σ f_z OLR_z : un transfert par zone, ×3).

## C16 — Un transfert par zone : ne change rien (`sondes/zones_transfert.js`, `bb036be`)
- **mesuré** (📱, 14,26 °C, chaque zone à T̄ − dT_z avec l'humidité du modèle à sa T) : OLR ciel clair trop 276,7 / mid 244,3 /
  pol 213,2 ; Σ f_z = **256,35** contre colonne unique **256,12** (tous ciels 227,05 / 226,49). Eau : 32,1 / 9,9 / 2,8 kg/m².
- Confirme C2 : dans la physique du modèle, l'OLR est presque linéaire en T ; trois zones ne rapportent que 0,2 W/m² pour ×3
  de CPU. **Réfuté** comme correction.
- L'écart à CERES (−10,5 W/m² en ciel clair) est donc dans la COLONNE elle-même : sa troposphère libre est trop froide pour
  sa surface (C14). Zone tropicale du modèle à 23,7 °C : 276,7 W/m² ; profil AFGL tropical à 26,5 °C dans le même transfert :
  288,5 W/m².
- **hypothèse** (⚛, à lire avant de coder) : la troposphère libre n'est pas la parcelle de sa propre surface. Tropiques :
  quasi-équilibre convectif, adiabatique humide de la couche limite (et faibles gradients horizontaux, WTG) ; latitudes
  moyennes : ajustement barocline (Stone 1978, J. Atmos. Sci. 35:561), le gradient vertical tenu par le gradient méridien.

## C17 — Troposphère tropicale : la parcelle du modèle n'est PAS trop froide (lecture et loi du modèle, `bb036be`)
- **mesuré** : loi adiabatique du modèle (RADIATIVE.loiAdiabatique().ascension), parcelle de 299,7 K à 80 % d'humidité,
  contre le profil AFGL tropical à 3 / 6 / 9 / 12 km : 284,5 / 270,3 / 253,1 / 229,0 contre 283,7 / 263,6 / 243,6 / 223,6 K —
  la parcelle est même PLUS CHAUDE en altitude (+7 à +10 K). L'hypothèse « troposphère tropicale trop froide » (C16) ne tient
  pas pour la loi ; le froid de C14 vient de la parcelle de la surface MOYENNE, pas d'une loi fausse.
- Stone 1978 (ajustement barocline) : non lu — AMS refuse le PDF (403), NTRS ne l'a pas. Lu à sa place : Solomon & Lindzen
  2000 (J. Atmos. Sci. 57:3799) : le cisaillement des latitudes moyennes reste proche du critique du modèle à deux niveaux
  de Phillips (1954) ; Stone & Branscome 1992 : proportionnel, légèrement supercritique. Forme et constante du critère non
  lues : pas de fermeture codée.
- **hypothèse** (à mesurer, sonde AFGL) : la STRATOSPHÈRE du modèle — isotherme à ~210 K, ozone mélangé dès la tropopause —
  émet trop peu au centre de la bande du CO₂ (15 µm) et dans celle de l'O₃ (9,6 µm), que la vraie stratosphère, chaude en
  altitude (250–270 K vers 40–50 km), émet davantage.

## C18 — La stratosphère isotherme retire 5 à 9 W/m² d'OLR (`sondes/stratosphere_afgl.js`, `bb036be`)
- **mesuré** (ciel clair, 2000 points ; V0 vraie stratosphère, V1 isotherme à la tropopause, V2 + ozone mélangé, V3 isotherme
  à la température de la stratosphère du modèle, 214 K) :
  tropical (tropopause 17 km, 194,8 K) : V0 **288,46**, V1 280,68, V2 **279,11**, V3 283,98 ;
  été latitudes moyennes (13 km, 215,8 K) : V0 **281,33**, V1 276,35, V2 **274,60**, V3 273,89.
- V0 − V2 = **9,4** (tropical) et **6,7** W/m² (latitudes moyennes) ; dont l'ozone mélangé ~1,5–1,7 W/m².
- ⚛ La vraie stratosphère se réchauffe en altitude (ozone : chauffage solaire) : le centre de la bande du CO₂ (15 µm) et la
  bande de l'O₃ (9,6 µm), qui émettent de là-haut, y émettent plus chaud. Une stratosphère isotherme les fait émettre froid.
- C'est l'essentiel du ciel clair trop opaque de 📱 (−10,5 W/m², C16) : **la cause physique est trouvée**.
- À faire (⚛, coût linéaire) : stratosphère en plusieurs couches, chacune en équilibre radiatif (flux montant ET descendant
  dans la stratosphère), le chauffage solaire de l'ozone réparti selon le profil vertical de l'ozone.

## C19 — Stratosphère en 8 couches en équilibre radiatif (`sondes/controles.js`, travail sur `bb036be`)
- **mesuré** (📱, 14,26 °C) : températures des couches, de la tropopause à 1 hPa puis au-dessus : 207,5 / 204,8 / 207,3 /
  214,2 / 223,3 / 235,4 / **252,8** / 249,4 K — la stratosphère se réchauffe en altitude (atmosphère standard US 1976 :
  ~217 K à 20 km, ~250 K à 40 km, ~271 K à 47 km ; le modèle est plus froid de ~15 K à la stratopause).
- OLR ciel clair **256,1 → 259,1** (+3,0 W/m²), tous ciels 226,5 → 229,0 ; équilibre de 📱 **25,3 → 23,8 °C**.
  Coût : sonde 85 → 97 s (+14 %).
- Reste du ciel clair : −7,8 W/m² contre CERES. Le gain (3,0) est en deçà des 6,7–9,4 de C18 : la basse stratosphère du modèle
  reste froide (205–207 K) et sa tropopause basse (~10,5 km, 213 K ; profil moyen AFGL ~15 km) — la parcelle de la surface
  moyenne (C14).

## C20 — Décomposition refaite avec la stratosphère en couches (`afgl_heterogeneite.js`, `zones_transfert.js`, `67eaac8`)
- **mesuré**, ciel clair, surface 289,98 K : (a) moyenne des OLR AFGL 268,95 ; (b) profil moyen AFGL 266,34 ; (c) colonne du
  modèle **265,21** (avant les couches : 262,80). Colonne du modèle contre profil mesuré : **−1,1 W/m²** (était −3,5).
- 📱 à 14,26 °C, un transfert par zone : 259,12 contre colonne 259,07 (toujours sans effet, C16).
- Ce qui reste contre CERES (ciel clair −7,8 W/m²) n'est plus dans l'équation ni dans la colonne (≤ 1,1 W/m²) :
  · hétérogénéité de l'HUMIDITÉ, réelle (+2,6 W/m² entre profils AFGL ; les zones du modèle, de même humidité relative,
    ne la voient pas) — régions sèches des subtropiques ;
  · le relevé AFGL lui-même, ramené à 14,3 °C (~263,7 W/m²), est ~3 W/m² plus opaque que CERES : les vraies colonnes claires
    sont plus sèches que ces climatologies.
- Côté solaire, l'écart est du même ordre et de signe opposé : ciel clair qui réfléchit +7,6 W/m² de trop (albédo de surface),
  nuages qui réfléchissent 5,5 W/m² de moins (C11).

## C21 — Ciel clair solaire : décomposition contre CERES EBAF-Surface (sonde ponctuelle, `67eaac8`)
- 📡 Kato et al. 2018 (J. Climate 31:4501, table 5, Ed4, 2005–2015), ciel clair : solaire descendant en surface 243,8,
  remonté 29,8 (albédo de surface effectif **0,122**), absorbé par l'atmosphère **73,0**, réfléchi au sommet 53,1 W/m² ;
  infrarouge émis par la surface 397,6 (tous ciels 398,3 — le modèle émet σT̄⁴ = 387,7).
- **mesuré** (📱, 14,26 °C, nuages retirés) : descendant en surface **261,2**, remonté **43,3** (albédo de surface vu par le
  Soleil **0,166**), absorbé par l'atmosphère **60,9**, réfléchi au sommet 61,1 W/m².
- Deux écarts de même sens au sommet, un de chaque côté : l'atmosphère absorbe **12 W/m² de trop peu** (vapeur : 15,4 kg/m²
  contre ~25 — CS99 suit l'eau), la surface renvoie **13,5 W/m² de trop**.
- Surface du modèle (parts × albédos) : océan 0,650 × 0,066 ; forêt 0,099 × 0,17 ; désert 0,069 × 0,30 ; autres terres
  0,052 × 0,18 ; **glace 0,131 × 0,795** — la glace porte plus de la moitié de l'albédo de surface.

## C22 — Le manque de vapeur vient surtout de la température de la colonne (calcul hors moteur, Magnus, `67eaac8`)
- **mesuré** (loi d'humidité du modèle, Manabe & Wetherald, humidité de surface 0,73, intégrée hors moteur) : sur la
  température du profil moyen AFGL **26,9 kg/m²** (0,80 en surface : 29,4) ; sur la température de la colonne du modèle
  **23,0 kg/m²** ; le moteur, sur sa colonne, **18,7 kg/m²** (C20). Mesure globale ~25 (C6).
- La loi d'humidité n'est pas la cause principale : sur une troposphère réelle elle donne la bonne eau. La troposphère du
  modèle est trop froide (3 / 6 / 9 km : 271,4 / 252,5 / 226,8 K contre 275,9 / 256,8 / 237,4) et l'air froid porte moins d'eau
  (−3,9 kg/m²) ; 4,3 kg/m² de plus se perdent dans le moteur lui-même (étirement de la loi à la tropopause basse, borne par la
  parcelle — à mesurer).
- Racine commune des défauts restants (vapeur, absorption solaire, ciel clair IR) : la structure en température de la
  troposphère libre, fixée dans la vraie atmosphère par la dynamique 3D (convection tropicale, tourbillons baroclines).
  Deux fermetures 1D seulement : la théorie (Stone 1978, Held 1982 — PDF refusés par l'AMS, non lus) ou le gradient mesuré
  (6,5 K/km, Manabe & Wetherald 1967, atmosphère standard), qui fige la rétroaction du gradient vertical.

## C23 — Environnement de la colonne = moyenne des zones (Held 1982 éq. 9, Stone 1978 éq. 4) (`sondes/controles.js`)
- Lu : Held 1982 (J. Atmos. Sci. 39:412) et Stone 1978 (J. Atmos. Sci. 35:561), PDF posés par l'utilisateur dans
  `bilan_radiatif/sources_pdf/` (non publiés). Stone : le gradient méridien à 600 hPa reste au critique du modèle à deux
  niveaux de Phillips aux latitudes moyennes et hautes, en toutes saisons ; au-delà de ~70° le critère perd son sens. Held :
  aux tropiques, la parcelle garde son énergie statique humide jusqu'à la tropopause (éq. 9) ; la contrainte qui donne la plus
  grande stabilité l'emporte (§4) ; sa contrainte des latitudes moyennes (éq. 7) est jugée qualitative par l'auteur.
- Codé (radiative/calculations.js, temperatureEnvironnement) : la température de l'environnement est la moyenne, par l'aire,
  de la parcelle tropicale, du plus chaud de la parcelle et du gradient critique de Stone aux latitudes moyennes (T₂ du bilan
  méridien), et de la parcelle polaire (❔) ; la parcelle de la surface moyenne ne sert plus qu'aux nuages bas.
- **mesuré** (📱, 14,26 °C) : OLR ciel clair **259,1 → 263,5** (CERES 266,85 : −3,3, l'ordre de l'hétérogénéité C20) ; eau
  15,4 → 17,8 kg/m² ; tous ciels 229,0 → 230,3 ; effet LW des nuages **30,1 → 33,2** (mesure 26,65) — un ciel clair plus
  chaud augmente le contraste avec des sommets de nuages hauts à température fixée (T_ENCLUME). Équilibre 24,2 °C.
  Coût : sonde 97 → 77 s (moins d'itérations).
- L'écart dominant devient les NUAGES : LW +6,6, SW +5,5 W/m² (trop peu réfléchissants), et le ciel clair solaire +7,3.

## C24 — Population MESURÉE des nuages hauts (CALIPSO sous-visibles + classes ISCCP-H) (`nuages_types.js`, `controles.js` v1.0.1)
- Avant (ln τ uniforme 0,04–11,9, vue ISCCP recalculée — C8–C11 lisaient la vue de l'état convergé, erreur de sonde corrigée) :
  hauts vus 0,078 / 0,109 / 0,021 (fins / moyens / épais) contre ISCCP-H 0,140 / 0,068 / 0,040 ; effets SW / LW des hauts −8,4 / +18,4.
- Codé : 0,13 sous-visibles (CALIPSO, τ < 0,3) + les trois classes vues d'ISCCP-H (0,140 à τ 0,79, 0,068 à 8,27, 0,040 à 47,3) :
  somme 0,378 ≈ total CALIPSO 0,37 ; F_HAUT en fixe le total. ⚠️ Les classes hautes d'ISCCP-H deviennent une ENTRÉE.
- **mesuré** (📱, 14,26 °C) : effets SW / LW des hauts **−11,9** / +18,4 ; tous **−43,5** / +31,6 (CERES −45,6 / +26,65) ;
  OLR tous ciels 231,4, réfléchi 104,3 ; équilibre de 📱 **24,2 → 19,9 °C**.
- La vue ISCCP des hauts (0,081 / 0,083 / 0,053) ne retrouve pas ses entrées : ISCCP classe le τ de la COLONNE (nuages
  dessous compris), le modèle donne au nuage haut le τ de la classe — double compte déclaré, à reprendre.
- Restent : ciel clair solaire +7,3 (albédo de surface, glace), effet LW des nuages +4,9, ciel clair IR −3,9 (hétérogénéité).

## C25 — Glace de 📱 face à NSIDC, Rutgers et SHEBA (sondes de scratchpad, glace / glace_mois / glace_fonte)
- 📡 Mesures lues (moyennes 2001–2020 des fichiers mensuels) : banquise NSIDC Sea Ice Index G02135 v4.0, AIRE (concentration
  comprise) nord 8,94, sud 8,89 Mkm² (étendue 10,76 / 11,69) ; neige NH Rutgers (NH SCE CDR v01r01, sans Groenland) 22,81 Mkm²,
  janvier 45,6, août 0,55. Perovich et al. 2002 (JGR 107:8044, résumé lu) : albédo de banquise pérenne 0,8–0,9 en avril,
  0,4 en moyenne fin juillet (mares 0,1, glace nue 0,65).
- **mesuré** (📱 à 14,26 °C, moyenne annuelle) : banquise nord 12,34, sud 12,88 Mkm² ; neige NH 28,77 ; calottes 12,3 (S) +
  1,72 (N), comme mesuré. Pondérées par l'insolation du jour (⚛, formule journalière) : neige NH −3 % (l'excès est dans la
  nuit d'hiver), banquise nord **+37 %**, sud **+52 %**. Cycle : toute la mer de 60–90° gelée d'octobre à mi-juin (17,1 contre
  13,05 au maximum mesuré ; 16,4 contre 8,7 à la mi-juin, au plus fort du soleil), puis fonte rapide (minimum 0,6 contre 3,5).
- **mesuré** : albédo de la banquise pondéré par le soleil **0,82** (nord comme sud), calottes 0,85, neige des terres 0,70.
  Cause : sur la dalle, l'air est plafonné à 0 °C ; à 0 °C, la neige sèche (0,85) a un bilan 0,093 S + c0 avec
  **c0 = −72,9 W/m²** (LW + latent, couverture nuageuse GLOBALE 0,54 dans Brutsaert) : négatif jusqu'à S ≈ 780 W/m², donc
  fonte un jour sur cinq au solstice (p ≈ 0,2) et la banquise reste presque sèche tout l'été.
- Ordre de grandeur (⚛) : aire en trop ≈ 2,0 W/m² réfléchis au sol, albédo 0,82 au lieu de ~0,6 ≈ 1,2 W/m², soit ~3 des
  ~8,8 W/m² de réflexion au sol en trop (Rg soleil 0,166 contre 0,122).
- Leviers physiques : couverture nuageuse POLAIRE dans le bilan de fonte (pas la globale) ; flux de chaleur océanique sous
  la glace (Atlantique nord, Antarctique) que le bilan zonal n'a pas.
- **Codé (couverture polaire)** : EARTH.NUAGES.F_POLAIRE_MER = 0,85 (📡 SHEBA mai–août 0,88–0,93 en occurrence radar + lidar,
  Intrieri et al. 2002a fig. 5 ; fraction verticale ≈ 0,88, 2002b fig. 3 ; climatologies ≈ 0,80 ; Antarctique > 0,80, Adhikari
  et al. 2012, résumé). Pour la mer de la zone polaire seulement (|φ| > 60°), dans le rayonnement descendant de la fonte
  (CALOTTES.contexte.bilanSous) ET dans le soleil au sol (absorbe.mer : colonne aux nuages bas complétés, fBas 0,40 → 0,81) ;
  la terre, les calottes et la mer des autres zones gardent la colonne. Coût : une table solaire de plus par résolution.
- **mesuré** à 14,26 °C fixé : albédo de la banquise pondéré par le soleil 0,818 → **0,749** (nord), 0,813 → **0,743** (sud) ;
  part du soleil sur la glace 0,637 → 0,620 (nord), 0,514 → 0,492 (sud) ; Rg soleil 0,1487 → 0,1463 ; A 0,3064 → 0,3058. Le soleil
  seul au sol (sans le LW) freinerait la fonte : absorbé de la neige sèche 0,093 → 0,086 ; le LW l'emporte (LW seul : 0,738).
- **mesuré** à l'équilibre libre (frise 📱, référence = même code à F_POLAIRE_MER 0,5366, la couverture globale) : 19,91 →
  **21,36 °C** ; la banquise sud disparaît (part du soleil 0,030 → 0), le nord passe de 0,279 à 0,094. Le 📱 libre, déjà trop
  chaud de 5,6 K (SW clair, LW nuages, vapeur : C24), l'est de 7,1 K : la rétroaction glace-albédo transforme un forçage
  de −0,0006 d’albédo planétaire à T fixé (≈ 0,2 W/m²) en +1,45 K. 🦣 et 🏔 cliqués seuls (sans chaîne) : +0,29 et −0,02 K.
- Reste : l'aire (+37 / +52 % au soleil) vient du cycle de la couche de mélange (SAISONS.cycles, gel sous 271,15 K), que la
  fonte ne touche pas.
- **Codé (part océanique du transport)** : SAISONS.K.PART_OCEAN_60 = 0,07. Le transport de North (D) est TOTAL et allait
  uniformément aux boîtes de la bande ; à la bande polaire, la part de l'océan de ce qui passe 60° (Q = 0,07 D (1 − x₀²) 3|T₂| x₀
  / (1 − x₀) ≈ 6 W/m² de bande à T₂ = −28 K) va à la mer seule, retirée à l'air (somme nulle). 💻 Trenberth & Caron 2001 :
  océan 0,22–0,25 PW (N), 0,21–0,24 (S) ± 0,04–0,05, sur un total ERBE ≈ 3,5 / 3,1 PW (fig. 7, lu) ; contrôles 📡 Tsubouchi et
  al. 2018 175 ± 48 TW (portes de l'Arctique), Aagaard & Greisman 1975 0,14 PW à 65° N. Coût : nul.
- **mesuré** à 14,26 °C fixé (référence = même code à 0) : mer de la bande nord −7,13 → −6,51 °C, terre −5,97 → −6,60 ; aire
  annuelle de la banquise 12,01 → **11,70** Mkm² (N), 12,45 → **12,14** (S), contre 8,94 / 8,89 mesurés (NSIDC). Effet faible :
  le couplage de l'air ν entre mer et terre de la bande rend presque tout l'écart forcé. À l'équilibre libre : 21,36 → 19,16 °C
  (banquise nord 2,0 → 5,7 Mkm², sud 0 → 1,6) — par la terre refroidie (neige, calottes) : le 📱 libre est près d'un seuil, la
  différence d'équilibre dit la sensibilité de la branche, pas l'effet direct.
- Reste ⚛ : la banquise zonale gèle TOUTE la mer de chaque latitude ; l'océan réel concentre sa chaleur dans l'Atlantique nord
  (mers nordiques et Barents libres) — une longitude que le modèle n'a pas. Couche de mélange 75 m (❔, McKinnon 2013).

## C26 — Albédo de surface de 📱 décomposé par surface, pondéré par le soleil (sonde de scratchpad `rg.js`)
- **mesuré** (📱, 14,26 °C fixé, couverture polaire et part océanique de C25 incluses) : Rg soleil **0,146** contre 0,122
  (📡 Kato et al. 2018, ciel clair, C21). Aire × soleil / albédo / part de Rg : eau libre 0,700 / 0,066 / 0,0465 ; terres libres
  0,234 / 0,213 / **0,0498** (forêt 0,107 à 0,17, désert 0,073 à 0,30, sol 0,054 à 0,18) ; neige sur terre 0,025 / 0,705 /
  0,0179 ; banquise 0,024 / 0,746 / 0,0180 ; calottes 0,016 / 0,849 / 0,0138. Zones : tropiques 0,104, moyennes 0,135, pôles 0,50.
- 🔧 Le désert est une part UNIFORME de la terre de chaque bande (ALBEDO.surfacesSansGlace : aride = 0,31 à 📱, formule à
  facteurs posés — VARIABILITY_FACTOR 0,6, F_conv, seuils 1000 mm et 0,6), pôles compris : 15,6 % de la bande 60–90° N à 0,30.
  📡 Barren MODIS : 9,5–12,8 % des terres (NOAA ; Eliades et al. 2024), concentré dans les subtropiques.
- ❔ Forêt 0,17 : à confronter aux albédos MODIS sans neige par classe IGBP (Gao et al. 2014, JARS 8:083532 ; climatologie
  MODIS 20 ans, JGR 2022, 10.1029/2021JD035987) — PDF non obtenus (éditeurs et dépôt NOAA refusent le téléchargement automatique).
- Ordre de grandeur (❔, à sourcer) : désert ramené aux subtropiques et forêt à ~0,13 ≈ 0,009 des 0,024 en trop ; neige sur terre
  et banquise le reste.
- **Codé (forêt)** : 🪩🍰🌳 0,17 (sans source) → **0,12** — 📡 MODIS sans neige, climatologie 20 ans (Jia et al. 2022, fig. 8, lu) :
  conifères sempervirents 0,09–0,12, feuillus sempervirents 0,12–0,13, caducs 0,10–0,15. Le sol 0,18 y est confirmé (arbustes
  0,18–0,21, prairies 0,15–0,22, cultures 0,15–0,19). Désert 0,30 : toujours sans source.
- **mesuré** à 14,26 °C fixé : Rg soleil 0,146 → **0,1406** (terres libres 0,213 → 0,190) ; A 0,3052 → 0,3027. Équilibre libre de
  📱 19,16 → 20,28 °C. Reste 0,019 de Rg au-dessus de Kato (0,122) : désert (part uniforme, pôles compris), neige sur terre
  0,705, banquise 0,746.
- **Codé (désert)** : part UNIFORME (formule à facteurs posés, 0,31 à 📱, CONV.P_ANN_SCALE_MM_AN retirée avec elle) →
  EARTH.DESERT_PAR_BANDE, 📡 Matthews 1983 (carte 1° × 1°, GISS ; data/sources/matthews_desert.py) : 0–30° N 0,264, 30–60° N 0,088,
  60–90° N 0,038, 0–30° S 0,05, 30–60° S 0,006, 60–90° S 0 ; global 0,12 (MODIS terres nues 9,5–12,8 %). ❔ géographie actuelle à
  toute époque.
- **mesuré** à 14,26 °C fixé : désert aire × soleil 0,073 → 0,031 ; terres libres 0,190 → 0,169 ; Rg soleil 0,1406 → **0,1354**
  (Kato 0,122) ; A 0,3027 → 0,3002. Équilibre libre de 📱 20,28 → 20,85 °C. Reste 0,013 de Rg : neige sur terre (0,705) et
  banquise (0,745), à confronter à la fig. 8 de Jia et al. 2022 (forêts enneigées 0,3–0,45, prairies enneigées ~0,7).
- **Codé (neige sous la forêt)** : le masque 🔧 0,31 × clamp((T̄ − 268,15)/25, 0,4, 1), le même à toutes les latitudes (trois nombres
  sans source, ALBEDO.foretSousNeige retirée), → la forêt de chaque latitude (ALBEDO.poserForet, ligne des arbres de Paulsen &
  Körner) ; forêt enneigée 🪩🍰🌳❄️ 0,25 → **0,35** (📡 MODIS saison enneigée 50–70° N, Jia et al. 2022 fig. 8 : conifères
  sempervirents ~0,33, caducs 0,40–0,45).
- **mesuré** à 14,26 °C fixé : neige sur terre 0,705 → **0,629** ; Rg soleil 0,1354 → **0,1333** (Kato 0,122) ; A 0,3002 → 0,2993.
  Équilibre libre de 📱 20,85 → 20,81 °C. ⚠️ À vérifier sur la frise : le masque 🔧 avait été posé parce que la forêt par latitude
  ne recule pas au dernier maximum glaciaire (ligne des arbres du modèle vers 73° N) — 🦣 risque d'être plus chaud.
- Reste 0,011 de Rg : banquise 0,745 (SHEBA en été ~0,4–0,6), neige sèche 0,85 des terres sans forêt (MODIS prairies et arbustes
  enneigés ~0,65–0,70).

## C27 — Chaîne 🏔 → 📱 avec les corrections de C25–C26 (`quaternaire_chaine.js`, sondes q_new / q_old / q_pre)
- Trois chaînes complètes (🏔 frise, 159 clics 🐾 de 🦣, 🛖, 🚂, 📱), même code, la sonde rétablissant ce qui diffère :
  | | 🏔 frise | 🦣 min (âge) | 🦣 fin 15 ka | 📱 | calotte nord |
  |---|---|---|---|---|---|
  | **pré** (C25–C26 annulées : couverture globale, océan 0, forêt 0,17, désert 0,311 partout, masque 🔧) | 21,2 | 15,0 (440 ka) | 19,7 | 22,1 | ≤ 0,02 Mkm² |
  | **ancien masque** (tout C25–C26 sauf la neige sous la forêt) | 25,1 | 18,4 (635 ka) | 19,9 | 23,9 | 0 |
  | **actuel** | 22,7 | 18,3 (185 ka) | 21,8 | 23,5 | 0 |
  📡 Snyder 2016 : ~8 °C au glaciaire (6,2–10,0 à 31 ka) ; 📱 14,3.
- Le masque de la neige par la forêt de chaque latitude ne change presque rien (≤ 2 K, de signe variable). L'ensemble C25–C26
  réchauffe la chaîne de +1,5 K à 📱 et +3,3 K au minimum de 🦣.
- **La chaîne était déjà sans calotte nord et ~8 K trop chaude AVANT ces corrections** (pré : 📱 22,1 °C) : le régime glaciaire
  est perdu en amont (C18–C24 : stratosphère, populations de nuages), pas par l'albédo de surface. Les corrections d'albédo
  retirent des erreurs qui compensaient ; le reste de l'écart est dans les termes de C21–C24 (effet LW des nuages +4,9 W/m²,
  absorption solaire de l'atmosphère 60,9 contre 73,0, vapeur 17,7 contre 24,7 kg/m² à 14,26 °C).

## C28 — Effet des nuages par type contre CloudSat/CALIPSO (Hang 2016, table 5.1 B)
- 📡 Hang 2016 (mémoire, U. Wisconsin, dir. L'Ecuyer ; 2B-FLXHR-LIDAR, moyenne JJA/DJF), couverture / LW / SW [W/m²] : haut fin
  0,088 / +2,3 / −1,2 ; haut épais (convection et multicouches) 0,148 / +8,6 / −19,9 ; moyen fin 0,061 / +3,5 / −4,6 ; moyen épais
  0,076 / +3,3 / −7,9 ; bas 0,241 / +3,1 / −19,1 ; total 0,613 / +20,7 / −52,7. ⚠️ LW total sous CERES (26,7) et sous l'article publié
  (L'Ecuyer et al. 2019, J. Climate 32:6197 : +27,1, résumé) ; types EXCLUSIFS par colonne (le nuage le plus haut nomme la colonne).
- **mesuré** (📱 14,26 °C, retrait par type, C24) : bas 0,41 / +3,15 / −18,0 ; moyens 0,23 / +7,6 / −11,3 ; hauts 0,378 / +18,4 / −11,9.
- ⚠️ La comparaison par retrait (ci-dessus) ne vaut pas : retirer un type le retire aussi là où il est caché sous un autre, alors
  que Hang range chaque colonne sous son nuage le plus haut. Le « moitié moins réfléchissant » venait de là.
- **mesuré** en classes EXCLUSIVES comme Hang (sonde CO2/scripts/bench_headless/sondes/nuages_sommet.js : le mélange des
  sous-colonnes est linéaire en chaque fraction, classe haut = fH·(X(fH = 1) − clair), etc. ; la somme des classes retrouve le
  total à 0,6 W/m² près), 📱 14,26 °C, après la correction C29, couverture / LW / SW :
  | sommet | ancienne population (ISCCP-H) | **CloudSat + CALIPSO** (codée) | Hang 2016 |
  |---|---|---|---|
  | hauts | 0,332 / +21,5 / −23,2 | **0,332 / +19,8 / −19,9** | 0,236 / +10,9 / −21,1 |
  | moyens | 0,154 / +6,6 / −11,5 | 0,154 / +6,6 / −11,5 | 0,137 / +6,8 / −12,5 |
  | bas seuls | 0,205 / +2,0 / −11,0 | 0,205 / +2,0 / −11,0 | 0,241 / +3,1 / −19,1 |
  | total | 0,691 / +29,5 / −45,05 | **0,691 / +27,7 / −41,7** | 0,613 / +20,7 / −52,7 (CERES +26,65 / −45,6) |
- Lecture : les MOYENS sont justes. Les BAS seuls réfléchissent trop peu (−53 W/m² par unité de couverture contre −79) : c'est
  là qu'est le manque solaire de 3,9 W/m², le prochain levier. Les HAUTS : effet solaire juste ; infrarouge au-dessus de Hang
  (+19,8 contre +10,9, +17 si tout l'écart de Hang à CERES leur revient), mais l'infrarouge total (+27,7) n'est plus qu'à
  +1,1 de CERES.
- **Codé : population des nuages hauts depuis les capteurs ACTIFS** (EARTH.NUAGES.HAUTS_GLACE, radiative/solaire.js
  populationHauts) : Hong & Liu 2015 (J. Climate 28:3880, table 1 et §3a, texte lu), DARDAR 2007–2010, parts des nuages de
  glace par classe de τ, 9 / 31 / 39 / 16 / 5 % pour < 0,03 / 0,03–0,3 / 0,3–3 / 3–20 / > 20 ; ln τ uniforme dans la classe,
  nœud au milieu géométrique des bornes (0,017 / 0,095 / 0,95 / 7,7 / 45). τ moyen arithmétique 3,1 (Hong & Liu : ≈ 4, la
  dernière classe bornée à 100) contre 6,8 pour les classes ISCCP-H, qui comptaient le τ de toute la colonne (double compte C24).
  Remplace HAUTS_SOUS_VISIBLES + niveaux.H.classes d'ISCCP-H, redevenues un contrôle. Même nombre de nœuds (5) : coût inchangé.
  ⚠️ Bornes 0,01 et 100 ❔ ; DARDAR compte la glace des latitudes moyennes et hautes sous 5 km, le modèle la met à T_ENCLUME.
- **mesuré** (équilibres libres, même chemin, une page par population ; l'ancienne reproduite exactement par HAUTS_GLACE) :
  📱 22,89 → **23,90** ; 🏔 25,15 → 25,96 ; 🦣 21,76 → 22,93 °C. À 14,26 °C fixé, même page : +3,2 W/m² absorbés, OLR +1,8 :
  **+1,3 W/m² net**, soit ≈ +1 K. Vue ISCCP des hauts (contrôle) : 0,199 à τ 5,47 contre 0,247 à 3,83 ; classes 0,083 / 0,082 /
  0,034 contre 0,140 / 0,068 / 0,040.

## C29 — Stratosphère perdue à l'arrondi près (`radiative/calculations.js`, temperatureEnvironnement)
- Constat : au même état (même T, même stratosphère à 0,1 K près), l'OLR changeait de 1,6 à 3,6 W/m² selon l'histoire de la page,
  puis se figeait (chaque population répétait la même valeur, la stratosphère ne bougeait plus).
- Cause (⚛ numérique) : l'environnement est la moyenne des zones, Te = Σ f_z · max(T_strato, T_z). Toutes les zones dans la
  stratosphère, Te = T_strato · Σ f_z, et Σ f_z ne vaut 1 qu'à un ulp près. Un cheveu au-dessus, le test « Te ≤ T_strato » de
  profilAtmosphere ne passe jamais : pas de tropopause, humidité de Manabe & Wetherald jusqu'au sommet (vapeur ×1,4 à 10 km,
  ×2 dans la « stratosphère »), étirement de la loi d'humidité faux sur toute la colonne (σ_t pris au sommet de la grille),
  aucune couche de stratosphère, donc son équilibre radiatif figé.
- Correction : toutes les zones à T_strato, la moyenne EST T_strato. Mesuré : l'OLR de ciel clair revient à 259,8 W/m² dans tous
  les passages, la stratosphère répond de nouveau ; coût nul.
- ⚠️ Portée : tout calcul passé a pu tomber d'un côté ou de l'autre de l'arrondi. Mesuré : 📱 avec l'ancienne population 20,85
  → 22,89 °C. Les références de C25–C27 (📱 libre 20,8 ; chaîne 23,5) sont donc à remesurer, de même que la dépendance au chemin
  notée sur les équilibres (18,5 contre 19,9).

## C30 — Nuages bas marins trois fois trop minces (sonde de scratchpad `bas_dump.js`)
- **mesuré** (📱 à l'équilibre, 23,9 °C, après C29) : population océan (poids 0,72) — sommet à 248 m au-dessus de la base,
  W 62 g/m², τ_max 8,2 ; nœuds u = 0,1…0,9 : τ 0,23 / 1,2 / 2,7 / 4,6 / 7,0, moyenne ≈ 3,1. Continent (0,28) : 756 m,
  W 535 g/m², τ_max 71, moyenne ≈ 27. Rapport CCN = 1, N océan 59 cm⁻³, r_eff au sommet = seuil de pluie 13,4 µm : les gouttes
  sont justes.
- **référence** 📡 King et al. 2013 (IEEE TGRS 51:3826, texte lu) : stratocumulus marins τ ∼ 10–12, nuages sur terre souvent
  τ > 20 ; r_eff des nuages liquides mode 12–13 µm sur mer, 10–11 µm sur terre.
- **lecture** : le continent est dans la mesure, la mer ne l'est pas, ni en moyenne (3 contre 10–12) ni même au sommet (8,2).
  Deux hypothèses ⚠️ déclarées du nuage bas en sont la cause : (1) le nuage s'arrête au déclenchement de la pluie — or le seuil de
  Rosenfeld marque le DÉBUT de la bruine, un stratocumulus qui bruine continue jusqu'à l'inversion (dynamique 3D, absente en 1D) ;
  (2) toutes les profondeurs de 0 au sommet également représentées (τ ∝ u^5/3 → moyenne 3/8 de τ_max). C'est l'essentiel du
  déficit solaire des nuages bas seuls de C28 (−11 contre −19 W/m²).
- **mesure de la population** 📡 Wood & Hartmann 2006 (J. Climate 19:1748, manuscrit lu) : eau liquide des nuages bas marins
  (MODIS) de loi Gamma dans une scène, paramètre de forme ≈ 1 (fig. 11, mode 0,6–1) ; moyennes des scènes entre 25 et 150 g/m²,
  rarement au-delà (nuages minces instables, bruine qui borne le haut) ; stratocumulus 58–72 g/m² (table 2). L'hypothèse (2)
  est réfutée : 63 % de la population marine du modèle était sous 25 g/m².
- **correction** (radiative/solaire.js, profondeurs) : sur mer, LWP exponentiel de moyenne W au seuil de pluie (⚠️ déclaré :
  62 g/m² sur 📱, dans les 58–72 mesurés), W ∝ u² (adiabatique), dernier nœud au-delà du sommet (u 1,52, 143 g/m², sous la
  borne de 150). Continent inchangé (τ moyen 27, dans la mesure). Toujours 5 nœuds : coût nul.
- **mesuré** (📱 14,26 °C fixé), classes exclusives couverture / LW / SW : hauts 0,332 / 20,2 / −23,1 ; moyens 0,154 / 7,8 /
  −15,5 ; bas seuls 0,205 / 2,5 / −15,7 ; total 0,691 / 29,7 / −53,5 (CERES 26,65 / −45,6). Par unité de couverture, les bas
  seuls réfléchissent −77 W/m² contre −79 (Hang 2016) : la réflectance est juste ; l'excès du total vient des couvertures (hauts
  0,33 contre 0,24 chez Hang, jauge F_HAUT) et des moyens, qui partagent la population (−101 contre −91 par unité).
- **équilibres libres** (sonde hg.js) : 📱 23,90 → **14,14 °C** (mesuré 14,26) ; 🏔 25,96 → 19,34 ; 🦣 22,93 → 13,51.
- **contrôle ISCCP-H** (simulateur, 📱 fixé) : bas vus d'en haut 0,246 à τ 7,4 (ISCCP 0,231 à 4,9), classes < 3,55 / 3,55–22,6 /
  > 22,6 : 0,067 / 0,144 / 0,035 (ISCCP 0,103 / 0,106 / 0,022) ; total 0,630 à τ 7,8 (0,668 à 4,9). Le modèle est plus épais
  qu'ISCCP et plus mince que MODIS (stratocumulus 10–12) : les deux mesures diffèrent d'un facteur 2 sur les nuages bas (pixels
  partiellement couverts comptés minces par ISCCP ; seuil de 5 g/m² chez Wood & Hartmann). Laissé tel quel, déclaré.
- **chaîne 🏔 → 📱 remesurée après C29** (populations de nuages hauts Hong & Liu, nuages bas marins d'AVANT C30) : 🏔 26,2 → 27,8 ;
  🦣 (160 clics) min 22,3 (30 ka) ; 🛖 24,0 ; 🚂 24,4 ; 📱 24,9 °C. Aucune calotte, ni au nord ni au sud. Référence de C27 (23,5)
  remplacée.
- **chaîne 🏔 → 📱 avec C30** : 🏔 19,3 → 20,9 ; 🦣 🐾 1 (805 ka) 13,5 °C ; au 🐾 2 (800 ka, CO₂ 282 → 200 ppm) la planète part en
  boule de neige (−69 °C) et n'en sort plus (📱 −68,7). Trajectoire du solveur (sonde trace2.js) : Δ reste négatif de 13,5 à
  −15 °C (−0,7 à 13,3 ; −1,3 à 8,8 ; −8 à 2,5) — aucune branche chaude, ce n'est pas un saut du solveur.

## C31 — Rétroaction d'albédo de surface ~5 fois l'évaluation (sonde de scratchpad `retro.js`, 📱, T imposée)
- **mesuré** de 14,26 à 9,26 °C (−5 K), même composition : soleil réfléchi par ciel CLAIR 57,2 → 73,6 W/m² (+3,3 W/m²/K) ; effet
  solaire des nuages −53,5 → −45,5 (ils masquent la glace) ; total réfléchi +8,4 (+1,7 W/m²/K) ; OLR −10,1 (2,0 W/m²/K) ; nuages
  bas marins τ_max 8,25 → 9,32 (+13 %, 1/Γ : effet faible). Rétroaction nette ≈ 0,3 W/m²/K : presque rien ne retient la planète.
- **référence** 🎯 Sherwood et al. 2020 (Rev. Geophys. 58:e2019RG000678, table 1, lue) : rétroaction d'albédo de surface
  N(+0,30 ; 0,15) W/m²/K (ciel complet, climat moderne). Le modèle : +1,7, soit ~5,5 fois.
- **lecture** : le modèle était 10 K trop chaud (C27–C29) et loin de la glace ; ramené à 14,1 °C par C30, il se trouve sur la pente
  où glace de mer et neige s'étendent de ~1,6 % de la planète par K (bascule.js : glace 0,098 à 14 °C → 0,226 à 6 °C). Cohérent
  avec les excès déjà mesurés : banquise +37/+52 % au soleil et albédo 0,745 (NSIDC/SHEBA), neige des terres libres 0,85.
- Prochain chantier : aire et albédo de la banquise et de la neige saisonnière contre les mesures (NSIDC, MODIS neige), puis
  remesurer la chaîne. Pas de compensation par les nuages.

## C32 — Convergence : premier Δ calculé sur une stratosphère grise (`convergence/calculations_flux.js`, Init)
- Constat (journal de l'interface, 📱) : 23 pas, Δ qui n'est pas une fonction de T — à 14,3 °C, +8,49 W/m² à l'Init puis −0,23
  au pas 9 —, dichotomie qui rebondit sur des crochets bâtis avec ces Δ.
- Cause (⚛ numérique, sonde trace_strato.js) : calculateT0 pose la stratosphère sur une graine grise isotherme
  (S̄(1 − A)/2σ)^¼ = 234 K ; chaque transfert ne remplace l'équilibre que pour l'évaluation SUIVANTE. Le Δ d'Init portait donc
  cette graine : OLR 257 au lieu de 230 W/m², et l'albédo (sa colonne nuageuse lit la tropopause) 30,1 % au lieu de 32,5 %. Les
  deux transferts suivants voyaient la stratosphère bouger de 20 à 40 K.
- Correction : à l'Init, transfert + albédo itérés à T₀ jusqu'au point fixe de la stratosphère (aucune couche ne bouge de 0,5 K ;
  au-delà de 10 transferts, erreur). Seuil d'abord à 0,1 K : la chaîne s'arrêtait à 🦣 25 ka (l'itération oscille de 0,23 K). Mesuré sur 📱 : Δ d'Init −0,15 W/m² (contre +7,7), recherche monotone, dichotomie en 2 pas,
  14 transferts en tout (6 à l'Init). Coût : +4 à 5 transferts par calcul, linéaire.
- Équilibres (hg.js) : 📱 14,14 → 14,04 ; 🏔 19,34 → 19,39 ; 🦣 13,51 → 13,44 (le retard déplaçait l'équilibre de ~0,1 K).
- Non touché : l'attribution H₂O affichée change au dernier pas (77 → 47 % dans le journal) — c'est l'attribution par retrait,
  calculée seulement à la convergence (calculateFluxForT0(retrait)), pas un défaut du solveur.

## C33 — Concentration de la banquise : la mer gelée du modèle est l'ÉTENDUE, sa glace l'AIRE (`physics/physics.js`)
- **constat** (sonde de scratchpad `glace_T.js`, 📱 à T imposée) : près de 14 °C, 70 % de la hausse de la lumière réfléchie au sol
  quand la planète refroidit vient de la banquise, surtout australe (12,1 → 14,8 Mkm² en 2 K) ; SW réfléchi +1,25 puis
  +1,43 W/m² par K. Aires annuelles 11,0 (N) / 12,1 (S) Mkm² : l'ÉTENDUE de NSIDC (10,76 / 11,69), pas son AIRE (8,94 / 8,89).
- **cause** (⚛ + 📡) : chaque latitude gelée du modèle est couverte à 100 % ; dans le pack réel, chenaux et polynies (divergence
  de la glace sous le vent, dynamique sans équation en 1D) laissent de l'eau libre. Concentration mesurée = aire / étendue
  (NSIDC G02135 v4.0, 2001–2020, C25) : 0,831 au nord, 0,760 au sud.
- **correction** : EARTH.CONCENTRATION_BANQUISE, appliquée par EARTH.concentrationBanquise à la glace de mer de chaque latitude
  (aire, part du soleil, lumière réfléchie) ; ⚠️ déclaré : la moyenne annuelle pour toute saison et toute époque ; ❔ une latitude
  gelée toute l'année (pack pérenne, boule de neige) reste couverte entière — sans bord libre, la glace n'a pas où s'écarter.
  Coût nul.
- **mesuré** à T imposée (14,26 / 13,26 / 12,26 °C) : banquise N 8,80 / 9,35 / 9,78, S 8,62 / 9,62 / 12,55 Mkm² (NSIDC 8,94 / 8,89) ;
  Rg soleil 0,132 → 0,128 (Kato 0,122) ; SW réfléchi 110,15 / 111,22 / 112,58 (+1,07 puis +1,36 W/m² par K, contre +1,25 / +1,43) ;
  OLR −2,1 W/m² par K : rétroaction nette ≈ 1,0 W/m²/K près de 14 °C.
- **équilibres libres** : 📱 14,04 → 14,85 °C (mesuré 14,26) ; 🏔 19,39 → 19,43 ; 🦣 13,44 → 14,40.
- **clics 🏔 → 🦣 🐾** : 805 ka 14,54 ; 800 ka (CO₂ 200 ppm) **11,36** — plus de boule de neige ; 795 → 780 ka 11,9 / 13,0 / 13,9 / 13,6.
  Snyder (cyan) : 7,9 / 7,1 / 8,1 °C à 805 / 800 / 795 ka — le glaciaire du modèle reste ~4 K trop chaud (calottes du nord absentes).
- **chaîne 🏔 → 📱 complète** (après le seuil de C32 à 0,5 K) : 🏔 19,4 → 21,0 ; 🦣 160 clics, de 800 ka à 15 ka moyenne 12,45 °C,
  écart-type 1,0 K, cycles de 10,9 à 14,1 °C au rythme du CO₂ d'EPICA ; minimum **8,51 °C à 25 ka** (Snyder, cyan : ~8–8,5 au
  DMG) ; 🛖 13,45 ; 🚂 13,77 (Copernicus 1850–1900 : 13,5) ; **📱 14,25 °C** (mesuré 14,26). Calottes à 📱 : nord 2,94 Mkm²
  (Groenland 1,72 mesuré), sud 15,26 (12,3). Calotte nord au plus 2,5 Mkm² au DMG (Laurentide + Fennoscandie : ~25–30) : les
  cycles glaciaires restent trop faibles (amplitude ~3 K contre 5,5–6,6 chez Snyder), faute des calottes du nord.

## C34 — Auto-élargissement du CO₂ et du CH₄ (`radiative/calculations.js` 1.19.0, worker 0.16.0)
- **constat** (validation des équations 2026-11-06, `eq-profil-voigt-largeurs`) : seules les raies de H₂O étaient lues à la pression
  effective de leur auto-élargissement ; le CO₂ et le CH₄ l'étaient à P, comme dans l'air pur — alors que le CO₂ fait ~10 % de
  l'atmosphère à l'Archéen et au Protérozoïque, et 10–50 % à l'Hadéen.
- **correction** (⚛ + 📡) : P_eff = P[1 + x(R_self − 1)] pour les trois gaz, x leur fraction molaire, R_self = ΣSγ_self/ΣSγ_air
  tiré des raies HITRAN : H₂O 5,296, CO₂ 1,324, CH₄ 1,348. Coût nul (un index de pression de plus par couche).
- **mesuré** (avant / après, banc `--api` sur la version commitée) : 📱 14,85 / 14,85 ; 🦠 16,68 / 16,94 ; 🪸 21,95 / 22,22 ;
  hysteresis 1b 39,21 / 39,35 ; hysteresis 1c 39,16 / 39,31 ; 🔥 surface fondue, inchangé. Les frontières F2 / F4 (seuils de sortie
  des boules de neige, mesurés avant) se décalent de ce fait — elles étaient déjà périmées (HYSTERESIS_FRONTIERES.md).

## C35 — Neige des calottes : l'humidité conservée sur l'emprise (`physics/calottes.js` 1.21.0)
- **constat** : accumulation de l'Antarctique posé 52 kg m⁻² an⁻¹ contre 143 ± 4 mesurés (Arthern et al. 2006, 🎯) ; la calotte de
  la bande nord moyenne est nourrie à 7–13 au dernier maximum glaciaire (chaîne C33), d'où une calotte nord d'au plus 2,5 Mkm².
  Le P − E de Siler par latitude est juste (≈ 300 kg m⁻² an⁻¹ à 60°, 170 vers 85°) : c'est la réduction avec l'altitude
  p_sat(T_inv(z))/p_sat(T_inv(0)), appliquée point par point, qui retirait l'humidité sans la rendre — l'eau qui converge sur
  la bande et monte sur la pente disparaissait au lieu de tomber sur les marges.
- **correction** (⚛, conservation de la masse) : l'air entre dans la calotte par sa marge, à son altitude, et y est soulevé ; la
  calotte reçoit Σ (P − E)·aire × r_marge sur son emprise, réparti entre ses points ∝ r (intérieur sec, marges humides). Un
  point seul garde P − E × r (le Tibet n'est pas nourri par la colonne du niveau de la mer). Coût nul.
- **mesuré** (avant / après, banc `--api`) : Antarctique 52 → **171** (143 ± 4) ; Groenland, aire d'équilibre 0,028 → 0,050 de la
  bande (actuelle 0,05) ; 2000 14,85 / 14,85 °C, 2025 15,66 / 15,66 °C (les calottes du clic viennent de la config).
  Une première version (colonne du niveau de la mer pour toute calotte, essayée aussi sur état figé en octobre, carte de l'équation)
  donnait au Tibet une calotte d'équilibre de 4 Mkm² aujourd'hui : écartée. Effet sur les cycles glaciaires : chaîne à refaire en
  fin de passe.
- **vu en passant** : 2025 finit en `oscillation` (avant comme après) ; 2000 → 2025 : +0,81 K à l'équilibre contre ~0,6 mesuré
  (transitoire).

## C36 — 2025 en « oscillation » : le Δ en retard d'une stratosphère (`convergence/calculations_flux.js` 1.10.0)
- **constat** (sondes de scratchpad `osc2025.js`, `bruit_delta.js`) : le clic ⛽ 2000 → 2025 finissait en `oscillation` (Δ non
  monotone : +0,049 W/m² à 15,651 °C, −0,061 à 15,648). À T fixée (15,65 °C), Δ vaut −0,40 W/m² juste après une évaluation à
  16,5 °C, −0,12 juste après une à 14,8 °C, −0,275 répétée sur place : le transfert calcule l'OLR avec la stratosphère de
  l'évaluation précédente, puis pose la sienne (chaque transfert ne fait que la moitié du chemin vers son point fixe). Le bruit,
  ±0,14 W/m² pour 0,85 K, valait quatorze fois la tolérance de 📱 (0,01 W/m², plancher voulu pour la pente des satellites).
  L'albédo n'y est pour rien (dépendance au chemin 0,016 W/m², pente lisse −3,4·10⁻³ K⁻¹), le nombre de bins non plus (2 000 en
  dichotomie). Une oscillation n'engage pas les calottes (branche convergée seulement).
- **correction** (numérique) : en dichotomie, chaque évaluation refait le transfert tant qu'une couche de la stratosphère bouge de
  plus de 0,02 K (~0,01 W/m² d'OLR), au plus 4 fois (transfertStratoStable) ; pas pendant la recherche, où Δ vaut des dixièmes à des
  W/m².
- **mesuré** (`nb_transferts.js`) : 2000 inchangé (24 transferts, 35 s, 14,85 °C) ; 2025 **converged** 15,67 °C en 19 transferts et
  21 s (avant : oscillation, 17 transferts, 39 s). Version « à chaque évaluation » essayée : 2000 en 64 transferts et 66 s, écartée.
  Les 168 clics de la chaîne C33 avaient tous convergé : l'effet porte sur les grands sauts de T d'un clic.

## C37 — Océan profond : chaque clic allait jusqu'à l'équilibre (`convergence/calculations_flux.js` 1.11.0, `clics.js`)
- **constat** : 2000 → 2025 donnait +0,82 K, l'équilibre complet en un clic de 25 ans ; la Terre réelle garde ~1 W/m² dans
  l'océan (Loeb et al. 2021) et se réchauffe avec retard. Le moteur n'avait aucune capacité thermique.
- **correction** (⚛ + 💻) : modèle à deux couches (Held et al. 2010) ; couche de mélange à l'équilibre (τ_f = 4,1 ans), océan
  profond C₀ = 91 W an m⁻² K⁻¹, γ = 0,74 W m⁻² K⁻¹ (Geoffroy et al. 2013, table 4, CMIP5 sans INM-CM4, PDF lu) : un tictime d'un
  monde à océan résout S̄(1−A) + F_int − OLR = γ_eff (T − T₀), γ_eff = γ C₀/(C₀ + γ Δt), puis T₀ avance en Euler implicite ; clic
  frise = équilibre, T₀ = T. Nouvelles clés 🧲🌊🔽 et 🧮.🌡️🌊. CLICS.passer garde la durée du clic qui fait passer (elle était
  remise à 0 : le calcul de 2000 au bout du 💫 1875 → 2000 aurait été instantané).
- **mesuré** : frise 2000 14,85 (inchangé) puis tic 2025 15,30 (déséquilibre 0,28 W/m²) ; chemin 🚂 1750 → 1875 → 2000 → 2025 :
  14,29 / 14,28 / **14,67** / **15,13** °C (avant : 14,29 / 14,28 / 14,83 / 15,65), déséquilibre 0,15 puis 0,40 W/m² (mesuré
  +0,5 → +1,0). Réchauffement 2000 → 2025 +0,46 K (≈ +0,64 mesuré), 1750 → 2025 +0,84 K (≈ +1,4) : la sensibilité du modèle
  est trop basse — l'équilibre (+1,36 K) la masquait. ⚠️ Conclusion corrigée par C38 : la sensibilité ne l'est pas, c'est le
  forçage 1750 → 2000 qui est presque nul (sulfate).
  Clics du Quaternaire (5 ka) : γ_eff = 0,018 W m⁻² K⁻¹, l'équilibre à 2 % près.


## C38 — Le réchauffement depuis 1750 manque de forçage, pas de sensibilité (diagnostic, sondes `retro.js`, `noyau.js`, `profil1k.js`, `forcage.js`, `twomey.js`)
- **sensibilité, 📱 à l'équilibre (14,85 °C)** : CO₂ ×2 reconvergé → **+4,39 K** (19,24 °C, albédo 0,322 → 0,308) ; forçage
  instantané 2,37 W/m² (stratosphère figée). À +1 K, eau et albédo libres : λ = 0,94 W m⁻² K⁻¹ ; eau et albédo figés : 2,06.
- **vapeur vivante** : à +1 K l'eau libre, la vapeur monte de 6,4 % au sol à 20–25 % vers 250–190 hPa (Clausius-Clapeyron sous
  l'adiabatique humide, la haute troposphère +1,8 K) ; +10 % de vapeur partout à T fixe : OLR −1,11 W/m² (ciel clair −1,61), la
  moitié dans la haute troposphère. Le λ IR de 2,05 est celui des modèles radiatifs-convectifs à humidité relative fixe. La
  « rétroaction morte » (archive/DIAGNOSTIC_RETROACTION_VAPEUR.md, 2026-09) est périmée ; une sonde « humidité de surface figée » la
  retrouve à tort, car elle fige aussi l'adiabatique humide (+0,63 K en altitude au lieu de +1,8) et pas la vapeur d'altitude.
- **forçage 1750 → 2000 à T fixe, par composante** (instantané) : CO₂ +1,03 ; CH₄ +0,65 ; N₂O +0,12 ; **sulfate ×2,6 : −1,93**
  (albédo +0,0062) ; relief −0,01 ; **total ≈ −0,15 W/m²** (AR6 : ≈ +1,8, dont aérosols ≈ −0,9). Le sulfate efface le forçage des
  gaz.
- **cause** : Twomey sur une colonne unique. Exposant 0,236 → Δln N = 0,228 ; ΔSW = 9,3 W/m² par unité de ln N. Les nuages bas
  (0,40) ET moyens (0,23, mêmes gouttes), y compris ceux sous les nuages hauts, répondent au rapport GLOBAL de sulfate. McCoy et
  al. 2017 (JGR 122:1779, PDF lu, éq. 6–7, fig. 9–11) font le même calcul carte par carte : Nd triple sur les régions polluées
  et ne bouge pas dans presque tout l'hémisphère sud ; −0,84 à −0,92 W/m² avec un exposant 0,31 (nuages à sommet liquide seuls,
  « conservatif »). Écart du modèle ≈ ×2,5 : la moyenne de ln(rapport) sur le globe est plus petite que le ln du rapport moyen
  (convexité, ~−20 % estimé) et la susceptibilité de la colonne unique est plus forte.
- **à faire** : répartir le sulfate anthropique par bande de latitude (moyenne de ln pondérée) et chercher la susceptibilité
  mesurée des nuages (Bellouin et al. 2020, Rev. Geophys. 58:e2019RG000660, PDF non lu : 403 / trop gros) — puis remesurer le
  chemin 1750 → 2025.


## C39 — Sulfate industriel en panache (`albedo/calculations_albedo.js` 1.18.0, `aerosols/sulfate_ccn.js` 1.4.0, `physics/physics.js` 2.21.0)
- **avant** : le rapport de sulfate GLOBAL (×2,6) faisait varier les gouttes de tous les nuages : Δln N = 0,228 de 1750 à 2000,
  forçage −1,93 W/m² (C38).
- **physique** : la loi de McCoy vaut localement (McCoy et al. 2017, éq. 6, fig. 9 : N_d triple sous les panaches, reste plat
  sur presque tout l'hémisphère sud). Twomey est linéaire en ln N_d : la colonne unique prend la moyenne des ln locaux. Le fond
  naturel (≤ 0,40 Tg, Tsigaridis 2006, `CONV.SULFATE_FOND_NATUREL_KG`) couvre tout le globe, sa part DMS suit 🧫. L'excès
  industriel est concentré sur une part f du globe :
  ln N̄ = a·[(1 − f)·ln fond + f·ln(fond + excès/f)], référence 📱 (le rapport vaut 1 en 2000, comme avant).
- **f = 0,25** (`CONV.CCN_PANACHE_FRACTION`, 🛠) : la part qui redonne, avec l'exposant médian 0,22 (McCoy 2018), le Δln N_d
  1850 → 2005-2015 de Bellouin et al. 2020 (Rev. Geophys. 58:e2019RG000660, table 4 : 0,05–0,17, centre 0,11). PDF lu
  (dépôt NOAA, CC BY). Dans les époques sans industrie (⚖️✈ ≤ fond), la loi redevient (fond/fond_ref)^a, comme avant.
- **forçage 1750 → 2000 à T fixe** (`forcage.js`) : sulfate −1,93 → **−1,02 W/m²** (Bellouin RFaci −1,10 à −0,33) ; total de la
  frise 1750 → 2000 : **+0,59 W/m²**. La susceptibilité de la colonne, ≈ 8,5 W/m² par ln N, reste au-dessus de Bellouin
  (S_N·c_N = 26,5 × 0,19–0,29 = 5,0–7,7) : les nuages moyens et ceux qui sont sous les nuages hauts répondent aussi.
- **chemin 1750 → 2025** (`chemin1750.js`, océan profond C37) : 🚂 **13,46** / 2000 **14,42** / 2025 **15,04 °C**. Mesures :
  1850-1900 ≈ 13,5 ; 2000 = 14,26 ; 2025 ≈ 14,9. Réchauffement **+1,58 K** (avant +0,84, mesuré ≈ +1,4). EEI 2025 = 0,58 W/m²
  (CERES ≈ 1). Le clic 🛢 finit en « oscillation » (EEI 0,54) ; le clic 🌈 suivant converge.
- **équilibre** (`p2025.js`) : 2000 14,85 (inchangé), 2025 15,30 (avant 15,67).


## C40 — Nuages moyens à leur propre phase (`radiative/calculations.js` 1.20.0, `radiative/solaire.js` 1.9.0)
- **avant** : les nuages moyens (σ = 0,55, F_MOYEN 0,23) reprenaient les tranches des nuages bas, presque entièrement liquides :
  des gouttes chaudes à −15 °C, qui répondaient toutes à Twomey.
- **physique** : leur part liquide est celle de la rampe de phase à la température de l'environnement de LEUR niveau
  (`fLiqMoyen`, relevée au pas fin de l'intégration ; les couches de l'appelant peuvent n'être que 2). Les gouttes gardent leur
  rayon (Twomey), le reste est en cristaux (optique glace de Chou & Suarez 1999). 📱 : 560 hPa à −15,1 °C → **0,62 liquide**.
- **rampe de phase re-sourcée** : la validation 2026-11-06 l'avait jugée sans source (Hu & Stamnes 1993 n'en parle pas). Contrôle
  satellite : CALIPSO-GOCCP, Li et al. 2017 (ACP 17:1847, CC BY, §3.1) : 55–75 % de liquide à −10 °C sous les tropiques, > 75 %
  aux hautes latitudes ; la rampe donne 0,74. Hu et al. 2010 (CALIOP/IIR/MODIS) et Cesana & Chepfer 2013 (GOCCP) donneraient la
  courbe entière : leurs dépôts bloquent les requêtes automatiques.
- **mesures** : équilibre 📱 14,85 → **13,96 °C** (albédo 0,3226 → 0,3268 : les cristaux, g plus petit, réfléchissent plus) ;
  sulfate −1,02 → −0,95 W/m² ; total de la frise 1750 → 2000 +0,50 W/m². Équilibre 2025 : **14,57**.
- **chemin 1750 → 2025** : 🚂 **12,23** / 2000 **13,52** / 2025 **14,21 °C** (mesures ≈ 13,5 / 14,26 / ≈ 14,9) ; EEI 2025 0,69
  (CERES ≈ 1). Trop froid de ≈ 0,7 K, et le réchauffement +1,98 K dépasse les ≈ +1,4 mesurés, pour un forçage à T fixe de +0,50
  W/m² seulement : l'état froid de 1750 est plus sensible (glace). À diagnostiquer avant les jauges bary.
- **phase MESURÉE (même jour)** : la rampe est remplacée par la part en masse d'eau surfondue de Hu et al. 2010 (JGR 115:D00H34,
  éq. 1 et 4, CALIPSO + IIR + MODIS, lue en libre accès sur le site AGU) : f = 1/(1 + e^(−p)), p polynôme de degré 5 en T [°C] —
  0,985 à −10 °C, 0,75 à −20 °C, 0,09 à −30 °C (la rampe : 0,75 / 0,50 / 0,25). Nuages moyens de 📱 : **0,96 liquide**.
- **mesures avec Hu 2010** : équilibre 📱 **14,80**, 2025 **15,21** ; sulfate −0,95 W/m² ; frise 1750 → 2000 +0,63 W/m².
  **Chemin 1750 → 2025 : 13,10 / 14,22 / 14,90 °C** (mesures ≈ 13,5–13,6 / 14,26 / ≈ 14,9) : 2000 et 2025 à 0,05 K près. EEI
  2025 = 0,70 W/m² (CERES ≈ 1). Reste : 1750 ≈ 0,5 K trop froid, donc un réchauffement de +1,80 K (mesuré ≈ +1,35) ; les deux
  derniers clics finissent en « oscillation ».


## C41 — Précision demandée, et tolérance par la pente mesurée (`api.js` 1.4.0, `convergence/calculations_flux.js` 1.12.0)
- **défaut** : la précision de l'époque (EPOCH.🧲🔬, en K) était convertie en tolérance de flux par la pente de Planck seule
  (3,65 W/m²/K sur 📱) ; la pente du bilan, rétroactions comprises, est ~1 : 0,05 K demandés donnaient 0,16 K d'erreur (14,64
  au lieu de 14,80).
- **correction** : après chaque évaluation, la tolérance vaut précision × pente MESURÉE, la sécante entre les deux dernières
  évaluations (l'Init d'abord : aucun pas de plus), bornée par Planck, jamais sous le plancher de bruit 🧲🔬⌊.
- **précision demandée** : `api.run({ epochId, animEnabled, precisionK })`, obligatoire (crash sinon), en K ; le calcul prend
  la plus lâche de la demandée et de celle de l'époque (📜🧲🔬 = max(EPOCH.🧲🔬, 📜🔘🔬)) ; 0 = la plus fine. Bancs et sondes : 0.
  Page CO2 : réglage « Précision » du bandeau du bas (ui/precision.js, DATA 🔘🔬 : Fine, 0,05, 0,1, 0,5 °C) ; les boutons radio
  de précision de main.js (absents du HTML) et CONFIG_COMPUTE.convergencePrecisionK (que le moteur ne lisait pas) sont retirés.
- **mesure, 📱 frise** : fine 14,804 °C (6 pas, 31–40 s) ; 0,05 → 14,773 (4 pas, 26 s) ; 0,1 → 14,773 (26 s) ; 0,5 → 14,462
  (1 pas, 19 s). Erreur toujours sous la demandée. Les époques à précision large (0,3 K, Hadéen 1,7 K) font désormais plus de pas :
  leur erreur réelle était jusqu'à 4 fois la déclarée.


## C42 — Chaîne complète après C39–C41 (diagnostic, `courbe_modele.py` clics et frise, 2026-11-18)
- **deux plantages anciens corrigés en route** (API_BILAN 4c56dcd) : ⛄ et 🏂 sans N₂O depuis bb036be (la frise s'arrêtait à
  l'hystérésis 1a) ; P − E de Siler NaN au-delà du point critique de l'eau (Hadéen à 641 K, équateur > 647 K) → dq*/dx = 0.
- **frise (graines)**, avant → après C39–C41 : 📱 14,42 → 14,80 (13,9–14,9 ✅) ; 🚂 14,00 → 13,10 ✅ ; 🦣 14,1 → 13,05 ✅ ;
  ⛄ / 🏂 −74,6 → −59 ✅ ; 🦠 16,3 ✅ ; 💀 20,72 (≤ 20,7) ; Phanérozoïque chaud réchauffé de 1 à 3,5 K mais encore trop froid :
  🪼 12,41 (15–25), 🍄 23,16 (26–39), 🦕 20,62 (24–32), 🦤 22,38 (25–32), 🐊 23,55 (30,3–39,2), hysteresis 2 19,22 (25–28),
  🏔 18,52 (21–25), 🛖 12,69 (13–15) ; 🪸 21,59 trop chaud (0–15).
- **chaîne de clics** : bonne jusqu'à hysteresis 1c (38,85 °C), puis le premier clic de 🪼 (même CO₂ que sa graine, 1713 ppm)
  tombe en boule de neige (−52 °C) et n'en sort plus jusqu'à 2025. Pas à pas (`pas_1c.js`) : l'équilibre chaud de 🪼 est au
  PLI de sa branche — Δ y touche 0 (11,2 °C, Δ = −0,02 W/m²) puis la glace fait chuter Δ à −5 W/m² sous 11 °C ; le pas de la
  sécante (8,4 K de 17,9 à 9,5 °C, permis par le plafond « 2 × pas précédent ») l'enjambe ; à pas de 3 K, il est trouvé.
- **conclusion** : le solveur n'est pas en faute — le Phanérozoïque chaud est trop froid de 2,5 à 7 K, ce qui met 🪼 au bord de
  la boule de neige. Les fractions de nuages sont fixées aux mesures actuelles (ISCCP-H, CALIPSO) : le modèle n'a pas de
  rétroaction de la COUVERTURE des nuages bas, mesurée par satellite positive (moins de stratocumulus au chaud). Prochain
  chantier physique. Courbes Histoire NON régénérées (gardées à la version commitée).


## C43 — Rétroaction de couverture des nuages bas, mesurée par satellite (`radiative/calculations.js` 1.21.0, `physics/physics.js`)
- **physique** : F_bas = F_BAS − K_MER · mer libre · (T̄ − 287,41 K), dans [0, 1]. K_MER = 0,0025/0,71 : méta-analyse des cinq
  études satellite des facteurs de contrôle (Klein, Hall, Norris & Pincus 2017, Surv. Geophys. 38:1307, CC BY) : +0,25 ± 0,18
  W m⁻² K⁻¹ sur le globe, à −1 W/m² par point de % de nuages bas (Klein & Hartmann 1993) ; localement ~1 point/K (Zhai 2015 :
  −1,28 %/K de SST). Marine : proportionnelle à la mer libre de l'époque (pas de stratocumulus sur une boule de neige).
  Référence : 14,26 °C (an 2000, échelle Copernicus). ⚠️ Extrapolée loin des variations actuelles où elle est mesurée.
- **mesures** : équilibre 2000 14,80 → 14,88, 2025 15,21 → 15,37. Chemin 1750 / 2000 / 2025 : 12,88 / 14,14 / 14,80–14,92
  (mesures ≈ 13,5 / 14,26 / 14,9). Graines : 🪼 12,41 → 12,04, 🦕 20,62 → 21,43, 🐊 23,55 → 24,43, 🦣 13,05 → 12,72,
  ⛄ −59,0 (inchangé, mer libre 0,15), 🪸 21,59 → 22,32.
- **conclusion** : dans le bon sens, +0,8–0,9 K aux climats chauds, mais trop faible pour le déficit de 3 à 7 K du Phanérozoïque ;
  🪼, plus froid qu'aujourd'hui, en devient plus froid (12,0 °C, toujours au pli de sa branche chaude). Chaîne non relancée.
  Le déficit chaud est ailleurs : à décomposer (forçage CO₂ à haute concentration, vapeur et gradient vertical en climat
  chaud, transport méridien, nuages hauts) — prochain diagnostic.


## C44 — Effet direct des aérosols industriels (Kinne 2019) et CO₂ de 🪼 (PhanDA) (`radiative/solaire.js` 1.10.0, `configTimeline.js`)
- **sensibilité dépendante de l'état** (`retro.js` sur 🐊 et 📱) : ECS 5,1 K en 2000, 3,3 K à l'Éocène (24,4 °C) ; λ infrarouge
  (Planck + vapeur + gradient) 2,06 → 2,10, réponse solaire (nuages et glace) +1,23 → +0,81 W m⁻² K⁻¹ (plus de glace) ; F₂ₓ 2,37 →
  3,04 W/m². La synthèse DeepMIP (Inglis et al. 2020) met l'Éocène vers 23–30 °C pour ~1 500 ppm ; la fourchette PhanDA de 🐊
  (30–39 °C) est plus chaude : la cible est elle-même en débat.
- **recul au seuil de glace essayé puis retiré** : dans le solveur, revenir au milieu quand |ΔS_abs| > |Δ₀| entre deux évaluations de
  même signe. Sur le clic hysteresis 1c → 🪼, l'équilibre chaud n'existait plus (Δ max −0,49 W/m²), et le critère se déclenchait
  sur le bruit de Δ (±0,4 W/m² à T égale) : 57 pas au lieu de 15. Non gardé.
- **CO₂ de 🪼** : 1 713 ppm, « ajusté au banc » sans source → 3 261 ppm, PhanDA CO2_50 du Trémadocien (477–487 Ma, l'étage le plus
  proche : PhanDA ne remonte pas au Cambrien ; règle « tenue à la plus proche hors du domaine »), fourchette banc 2 286–4 665.
  Les sources se contredisent au Cambrien : KT2018 12,7 °C (11,3–14,6) à 525 Ma, PhanDA 32 °C (22,6–36,9) à 482 Ma.
- **effet direct** : la part anthropique de MACv2 (τ 0,032, ω 0,919, g 0,639, Kinne 2019 table 1) suit l'excès industriel de sulfate
  (ALBEDO.excesSulfateIndustriel, lu aussi par rapportCCN) ; naturelle τ 0,088, ω 0,948, g 0,722 ; 2000 inchangé.
- **mesures** : forçage du sulfate 1750 → 2000 −0,95 → −1,40 W/m² (direct −0,45, dans l'ERFari de Bellouin −0,58/−0,23) ; frise
  1750 → 2000 +0,13 W/m². Chemin 1750 / 2000 / 2025 : **13,54 / 14,39 / 14,90–15,07** (mesures ≈ 13,5 / 14,26 / 14,9) ; réchauffement
  +1,4 à +1,5 K (mesuré ≈ +1,4) ; EEI 2025 0,58–0,70. Graines : 🪼 **18,48** (était 12,04, au pli), 🦕 21,82, 🐊 24,84, 🦣 13,30,
  ⛄ −59,46, 🪸 22,82. Équilibre 2000 14,88, 2025 15,37.


## C45 — Les nuages moyens perdent leur glace (règle de Wegener–Bergeron–Findeisen) : le froid redevient stable
- **chaîne C44** : passe tout le Phanérozoïque (🪼 18,4, 🐊 24,8, 🏔 21,8) mais le 2ᵉ clic 🐾 de 🦣 (CO₂ 281,7 → 199,6 ppm, EPICA) tombe
  en boule de neige (−50,8 °C) et y reste jusqu'en 2025.
- **diagnostic** : à 200 ppm, figé de 13 à 5 °C, le bilan reste négatif (max −0,55 W/m² à 9 °C) — l'albédo planétaire monte de 0,005
  à 0,009 par K. Ni C43 (K_MER = 0 : chute aussi), ni la phase de Hu 2010, ni la phase propre des nuages moyens (copies `_api_v1`,
  `_api_v2` : chute aussi). Séparation sur 📱 (`sw_vap.js`, +1 K) : ciel clair, glace et neige +0,58 W/m²/K, vapeur (absorption
  solaire) +0,17 ✅ ; ciel réel, ~+1,0 W/m²/K des NUAGES qui répondent à la vapeur. Nuages marins −2 %/K d'eau (61 g/m² sur 📱,
  58–72 mesurés) ; nuages MOYENS : leur part liquide tombe au froid (0,96 → 0,84 de 15 à 11 °C) mais ils gardaient tout leur τ,
  en cristaux plus réfléchissants — l'inverse de l'observé (McCoy et al. 2015, JGR 120:9539 : un nuage mixte qui se glace perd son
  eau, la glace précipite ; rétroaction de phase négative).
- **correction** : la règle des nuages bas (la glace précipite dès qu'elle se forme ; seuil f_liq·LWC_pluie, ⚠️ déclarée) appliquée
  aux nuages moyens : ils gardent τ_SW et τ_IR × f_liq(T_moyen), en gouttes (`solaire.js` populations, `calculations.js` epsMoyen).
- **mesures** : 🦣 à 200 ppm : **11,12 °C** (était boule de neige) ; équilibre 2000 14,88 → 15,13, 2025 15,37 → 15,77. Chemin 1750 /
  2000 / 2025 : 14,01 / 14,88 / 15,46 (mesures ≈ 13,5 / 14,26 / 14,9) : forme juste (+1,45 K), hauteur +0,55 K → jauges. Graines :
  🪼 18,74, 🦕 21,83, 🐊 24,84, 🦣 14,02, ⛄ −59,46, 🪸 22,84. La réponse solaire de 📱 reste ~1,2 W/m²/K (amincissement des nuages
  bas marins et continentaux, −2 à −2,5 %/K d'eau) : au-dessus de la rétroaction nuageuse satellite (~+0,4) — chantier suivant.


## C46 — Jauge FROID 60 et chaîne complète (2026-11-18)
- **jauge** : FROID 61 → 60 (`data/initDATA.js`), dans les fourchettes mesurées (nuages bas 0,41 ± 0,05, Stubenrauch 2024 ; gouttes
  40–89 cm⁻³, Bennartz 2007) : −0,47 K par point (balayage 61 → 50 : −5,2 K ; 40 : boule de neige).
- **chaîne de clics complète** (`courbe_modele.py`, 207 points) : passe d'un bout à l'autre sans boule de neige parasite — 🪼 18,31,
  🐊 24,52, 🏔 21,67 ; Quaternaire 160 clics 🐾 entre 9,33 et 13,76 °C (amplitude 4,4 K ; Snyder 5,5–6,6) ; **1750 13,53 /
  2000 14,26 / 2025 14,83 °C** (mesures ≈ 13,5 / 14,26 / 14,9).
- **frise (graines)** : 12 / 21 dans leur fourchette (⚫ 🔥 🦠 1a ⛄ 1b 1c 🪼 🦣 🛖 🚂 📱). Hors : 🪸 22,49 (0–15, +7,5) ; 🏂 −60,11
  (−0,1) ; 💀 21,74 (+1,0) ; 🍄 24,38 (−1,6), 🦕 21,6 (−2,4), 🦤 23,45 (−1,6), 🐊 24,47 (−5,8 sur PhanDA ; dans les 23–30 de DeepMIP,
  Inglis 2020), hysteresis 2 20,24 (repère, −4,8), 🏔 19,38 (−1,6).
- **reste** : la réponse solaire des nuages au réchauffement (~+1,0 W/m²/K, nuages bas qui perdent 2–2,5 %/K d'eau au seuil de pluie)
  dépasse la rétroaction nuageuse satellite (~+0,4) ; le Phanérozoïque chaud reste froid de 1,6 à 2,4 K (PhanDA) ; 🪸 trop chaud.
  Courbes Histoire régénérées.


## C47 — CO₂ et CH₄ interpolés en logarithme le long d'une époque : le Protérozoïque se refroidit (2026-11-24)
- **constat** : dans la chaîne de clics, le Protérozoïque (🪸) se réchauffait de 22,4 à 24,1 °C alors que les reconstructions le
  refroidissent jusqu'à la glaciation sturtienne. Cause : `getEpochDateConfig` (🔀) interpolait les masses linéairement entre la
  racine et ◀ (ou la racine suivante). Le forçage du CO₂ et du CH₄ suit ln(C) (Myhre et al. 1998, GRL 25:2715) : sur une chute
  d'un facteur 100, la rampe linéaire garde presque tout l'effet de serre jusqu'au bout, pendant que le Soleil s'éclaircit
  (Gough 1981). De plus, le ◀ de 🦠 visait une composition intermédiaire et non la racine de 🪸 : l'Archéen redescendait (15,1 °C)
  avant de sauter à 22,4.
- **correction** : `compute.js` (GAZ_SERRE_LN) : ⚖️🏭 et ⚖️🐄 interpolés en géométrique, C = C₀·(C₁/C₀)^bary ; les autres masses
  restent linéaires. `configTimeline.js` : ◀ de 🦠 retiré, la rampe va à la racine de 🪸.
- **mesures** (chaîne complète, 207 points) : Archéen 15,97 → 19,55 → 21,23 → 22,42 ; Protérozoïque 22,42 → 16,38 → 11,61 → 1a
  12,41 ; sortie 1b 28,48 → 19,08 → 11,69 (refroidit plus vite après le dégel, même raison). Snowballs ⛄ et 🏂 inchangées ; tout le
  Phanérozoïque, 1750 13,53 / 2000 14,26 / 2025 14,83 °C identiques à C46. La frise (graines) ne dépend pas des rampes.
- **reste** : la fenêtre chaude 3,45–3,25 Ga n'a pas de forçage sourcé dans le modèle (montée régulière, pas de bosse).

## C48 — La marge des calottes dans l'air de la terre libre : un artefact qui masquait un Protérozoïque trop froid (2026-11-24, diagnostic, code non retenu)
- **constat** : l'Antarctique ne naît pas à l'EOT dans la chaîne (🏔 21,67 °C, glace 0), alors qu'il existe depuis 34 Ma. Le bilan
  intégré de S_pol est erratique : la marge, dernière cellule gagnée, est lue dans l'air de la terre libre (colonne `marge`,
  ❔ sans source) avec le cycle de la terre libre. Cette cellule a l'aire d'une case de la table, jusqu'à la moitié d'une calotte
  naissante : fonte de 300 à 6 000 kg m⁻² an⁻¹ pour une Ts moyenne de −30 à −9 °C, quand le sommet ne fond pas. L'équilibre
  plafonne à 0,001–0,004 et la calotte ne naît jamais. Dans un dôme continu, la bande de contact avec l'air libre n'a pas d'aire.
- **essai** : toute surface couverte, marge comprise, lue sous l'air de la calotte (`glace = a > 0`, colonne `marge` supprimée ;
  la boîte calotte suit déjà l'air de la bande pour une petite calotte, κ = 2uC/(πR)). Sondes : aEq de S_pol 0,22 (frise hyst2),
  0,28–0,31 au 🏔 💫 (Oligocène 0,445, actuel 0,36) ; frises inchangées.
- **mesures** (chaîne complète, 207 points) : à l'entrée de 🪸 (22,25 °C, bande polaire à +7 °C), deux calottes de montagne
  naissent sur le socle à 2,6–3,5 km (aEq 0,04, Ts −16 à −26 °C, sans fonte) — physique. Le CO₂ prescrit tombe de 92 600 à
  33 800 ppm au clic suivant : 6,55 °C, calottes sur tout le continent des bandes pol et mid (0,25), puis boule de neige à 1,3 Ga
  (−53,6 °C) que les clics ne défont plus avant ⛄. Après 1c (40,6 °C, sans glace), 🪼 regèle (−51,9 °C, CO₂ 3 256 ppm) et la
  chaîne reste en boule de neige jusqu'à 2025. HEAD : 16,38 / 11,61 / 🪼 18,32 sans glace.
- **lecture** : un monde à 11–16 °C avec des terres à 69° et 3 km de relief porte des calottes ; HEAD ne restait libre de glace au
  Protérozoïque et au Phanérozoïque que grâce à la marge chaude. Le défaut est en amont : le climat de base est trop froid dès que
  le CO₂ baisse au Protérozoïque (C47) et à l'entrée de 🪼 (sonde frise 1c → 🪼 : 3,3 °C sans calotte). Aucune glaciation n'est
  observée entre 2,2 et 0,72 Ga.
- **décision** : code remis à v1.21.1 (la marge chaude reste, ❔ déclarée) tant que le climat de base du Protérozoïque et de 🪼 n'est
  pas corrigé ; ensuite rejouer l'essai (deux lignes de `bilanCalotte` et `colonne`).

## C49 — L'Antarctique naît à l'EOT : air de la glace mêlé du bord à l'intérieur, boîtes de la calotte calculée, CO₂ de 🏔 en rampe (2026-11-25)
- **constat** (suite de C48) : sans la marge chaude, la glace s'emballait, parce que trois choses étaient fausses ensemble.
  1. **Marge :** « tout sous l'air de la calotte » (C48) est trop froid. Au transect K (Groenland ouest), il donne trop peu de
     fonte, et au climat actuel les calottes du nord couvrent tout le continent polaire et la moitié des moyennes latitudes.
     L'anneau de bord dans l'air de la terre libre, lui, était un artefact de taille de table (C48).
  2. **Boîtes figées :** le bilan d'une calotte d'aire a se lisait dans les boîtes de l'état. Une calotte de 0,4 de la bande
     était testée dans l'air d'un continent sans glace. Le refroidissement de son propre air, l'albédo de sa surface et la
     disparition de la terre libre chaude n'agissaient qu'entre deux itérations du point fixe.
  3. **CO₂ de 🏔 :** il restait à 732 ppm de 33,9 à 2,58 Ma, faute de 🔀 '⚖️'. Le Miocène tournait au CO₂ de l'EOT, juste
     au-dessus du seuil de naissance de l'Antarctique (~750 ppm, DeConto & Pollard 2003).
- **corrections** :
  - **`physics/calottes.js` 1.22.0 :** l'air sur la glace va de la terre libre au bord à la boîte calotte vers l'intérieur.
    φ d'un anneau = sa distance moyenne au bord / (R/3), plafonnée à 1. Un sol nu lit la terre libre. Les colonnes de la
    calotte et de la terre libre sont lues à leurs boîtes décalées, linéaires entre T0 et T0 + 1 K.
  - **`physics/saisons.js` 2.12.0 :** `pour(pC)` donne les boîtes calotte et terre libre d'une bande pour une part de calotte
    pC, glace de mer et co-albédos gardés. La moyenne de bande répond à son co-albédo par le modèle diffusif de North
    (`reponseBande`, Σ_l (2l+1)/2 I_l² / ((x1 − x0)(B + l(l+1)D)), 40 modes : 0,152 K par W/m² pour une bande polaire).
  - **`convergence/compute.js` 1.6.1 :** la cible des masses est ◀ s'il la donne, sinon la racine suivante.
  - **`configTimeline.js` 1.13.5 :** 🏔 en 🔀 ['⚖️', '📜'], soit 732 → 450 ppm à 17,9 Ma → 282 ppm à 2,58 Ma. Le Miocène
    entre deux CO2_50 de PhanDA (❔ les étages intermédiaires ne sont pas lus).
- **essais écartés** (sondes, même jour) :
  - **φ = ¾ E(r²/R²)**, fetch isotrope sur un disque (3/4 au bord, 3π/8 au centre, moyenne 1), avec ou sans
    κ = 3πuC/(8R) (chemin moyen de l'air 8R/(3π) au lieu de la corde πR/2) : boule de neige au premier clic 🐾, parce que le
    nord couvre 0,80 + 0,48 de ses bandes à 13,7 °C. Le κ corrigé fait aussi échouer le point fixe de la stratosphère au
    premier clic 🐾.
  - **Marge linéaire seule, boîtes figées :** l'Antarctique reste à 0,02 de l'EOT au Pliocène, même parti de 0,4 sous
    l'orbite moyenne.
- **mesures** (chaîne complète, 207 points, contre C47/C48 (HEAD) :
  - **Protérozoïque :** 22,32 → 16,15 → 6,17 °C → 1a 6,62 (HEAD 16,38 / 11,61 / 12,41) ; ⛄ et 🏂 inchangées.
  - **Phanérozoïque :** à ±0,4 K (🪼 17,94, 🦕 21,13, 🐊 24,47).
  - **🏔 :** 20,85 à 33,9 Ma, 16,52 à 17,9 Ma (Antarctique 0,39, 450 ppm ; HEAD 21,67 sans glace), 13,33 à 2,58 Ma
    (Antarctique 0,48).
  - **Quaternaire 🐾 :** 8,55–13,64, moyenne 11,49 (HEAD 9,33–13,76, 11,81).
  - **Actuel :** 1750 13,15 / 2000 14,05 / 2025 14,68 °C (HEAD 13,53 / 14,26 / 14,83 ; mesures 14,26 et ≈14,9) : −0,2 K,
    dans l'incertitude du moteur (±0,5 K).
  - **Frise violette :** inchangée (±0,01 K).
  - **Banc :** reprise d'un état sauvé (sauver.js / reprise.py du scratchpad), le même clic au centième en 77 s.
- **reste** :
  - Groenland : il recule à l'Holocène (0,05 → 0,016). Au transect K, la marge linéaire fond trop au bord (S5 : −6,4 m d'eau
    par an contre −4,0 mesurés).
  - Antarctique : il déborde sur le plateau continental (0,48 contre 0,36 posés) ; il manque la flottaison et la perte
    marine (Schoof 2007).
  - Miocène : l'orange est à 16,4 °C à 18 Ma contre 24,1 [21,4–26,3] pour PhanDA.
  - Protérozoïque : 6,2 °C à 1,3 Ga, sous la bande ±1σ de KT2018. Ce sont des calottes sur la terre polaire uniforme d'avant
    540 Ma (❔).

## C50 — Mer pesée par sa part de mer, terre d'avant 540 Ma hors des pôles ; la banquise binaire rend le froid instable (2026-11-25)
- **constat** : l'orange, comparée point par point à la cyan (200 points), est trop froide au Protérozoïque (1,3 Ga : 6,2 °C contre
  12,8 [8,0–19,4] ; 1a : 6,6 contre [10,8–18,3]). Au Quaternaire, elle est trop chaude aux glaciaires (69 clics 🐾 sur 160 au-dessus
  de la bande de Snyder) : les calottes du nord ne dépassent pas 0,04 de leur bande.
- **corrections retenues** :
  - **`physics/saisons.js` 2.13.0, `physics/physics.js` 2.23.0 :** chaque latitude de la mer pèse par sa part de mer (1 − sa part
    de terre émergée), dans la part gelée g de la bande et dans la glace saisonnière. Jusqu'ici, la mer de 60–90° S était répartie
    uniformément, donc pour moitié sur l'Antarctique. Banc DMG : les calottes du DMG seules refroidissent de −7,0 K au lieu de −9,9.
  - **`physics/calottes.js` 1.23.0 :** avant 540 Ma, la terre de l'époque est d'abord dans les bandes tropicales et moyennes ; les
    pôles ne portent que ce qui dépasse leur aire (⚫ sans océan : toute la planète). ❔ C'est une inférence, car aucune carte
    n'existe :
    - aucune glaciation n'est connue entre 2,2 et 0,72 Ga (Hoffman et al. 2017) ;
    - Rodinia est reconstruite aux basses latitudes (Li et al. 2008) ;
    - les pôles paléomagnétiques ne fixent pas Nuna (Meert & Santosh 2022).

    Une terre polaire uniforme portait des calottes et refroidissait le Protérozoïque. Avec un bord plus froid, c'était une boule
    de neige à 1,3 Ga.
  - **`doc/equation.html` :** la carte du rebond décrivait encore l'orbite moyenne de C46 ; elle décrit maintenant la moyenne des
    bilans de quatre orbites (C49).
- **diagnostic : la banquise binaire rend le climat froid instable.**
  - **Banc DMG** (🦣 frise ; CO₂ × 0,656, CH₄ × 0,5, calottes ICE-6G N_pol 0,39 / N_mid 0,15 / S_pol 0,41 ; cible −6,1 ± 0,4 K,
    Tierney et al. 2020) :
    - gaz seuls : −3,5 K ;
    - calottes seules : −7,0 K ;
    - les deux : boule de neige ;
    - glace saisonnière figée à son état préindustriel : −1,9 et −2,6 K, les valeurs du PMIP.

    La neige et la banquise saisonnières y ont un gain de 1,8 à l'infini, contre ~1,3–1,5 dans les modèles du PMIP.
  - **Cycle de la banquise moderne** (🚂) : toute la mer de 60–90° gèle l'hiver (N 17, S 21,8 millions de km² ; NSIDC 1981–2010 :
    ~12,4 au nord de 60° N, 18,5 au sud) et dégèle entièrement l'été (NSIDC : 6,3 et 3,0). Chaque latitude a une seule
    température de mer, sans chaleur latente ni écart d'une longitude à l'autre : la glace bascule d'un coup.
  - **Contrôle de Flanner et al. 2011 :** il passe au moderne. L'effet radiatif de la neige et de la banquise du nord vaut −4,2 W/m²
    en moyenne hémisphérique, contre −4,6 à −2,2 mesurés. Le défaut est la croissance de la glace de mer de 30–60° en climat froid.
  - **Rétroaction de la neige et de la banquise saisonnières** (état ×2 et ×½ CO₂ de 📱, albédo recalculé avec la glace de l'autre
    état) : 0,33 W/m²/K au réchauffement (CMIP6 : 0,42 ± 0,1, Zelinka et al. 2020), 0,41 à −2 K, 0,53 à −4,3 K. Elle ne s'emballe
    (~1,7) qu'au-dessous d'environ 7 °C, quand les mers des moyennes latitudes gèlent. Le DMG réel (7,4–7,9 °C) est à ce bord.
  - **Amortissement par les nuages de l'effet de la banquise sur l'albédo au sommet :** 37 % dans le modèle (couverture de colonne
    0,69 partout), contre 56 % sur l'Antarctique et 47 % sur l'Arctique mesurés par CERES (Alkama et al. 2020) ; 55 % sous la
    couverture mesurée de la mer polaire (0,85). Brancher cette couverture sur l'albédo planétaire refroidit le préindustriel de
    1,4 K et ne stabilise pas le DMG. L'état moderne compense : mer polaire libre l'été et peu nuageuse (co-albédo polaire 0,51
    contre ~0,40–0,45 mesuré) ; T₂ −22,7 K contre −28 observé.
  - **ΔF(T) d'un état glaciaire** (calottes du DMG, ~0,75 Ma) : plat entre 0 et 7 °C, avec λ ≈ 0,2 W/m²/K et une albédo qui gagne
    1,7 W/m²/K, surtout par la glace de mer de 30–60°.
- **essais écartés** (sondes, même jour ; chacun garde la physique mais n'y suffit pas) :
  - **φ = ½ au bord, perte à la ligne d'échouage (Schoof 2007, A et C de MISMIP3d), terre émergée avant le plateau dans le rang**
    (diffs dans historique git avant b6835c4, `doc/essais/C50_versionX_*.patch`) :
    - le bilan mesuré à S5 est reproduit (−4,03 contre −4,0 m d'eau par an) ;
    - l'Antarctique naît à l'EOT (0,27 à 18 Ma) et ne déborde plus sur le plateau (0,33 à 2,58 Ma, 0,36 posé) ;
    - les calottes du nord atteignent la taille du DMG vers 0,75 Ma (N_pol 0,44, N_mid 0,10) ;
    - puis la chaîne bascule en boule de neige à 6,8 °C et y reste jusqu'en 2025.

    Sans le bord à ½, la perte marine empêche la naissance à l'EOT : elle ne passait que par des plateaux posés sans perte.
  - **Banquise thermodynamique** :
    - enthalpie d'Eisenman & Wettlaufer 2009, sous le forçage de colonne du bilan méridien : la fonte d'été est trop forte
      (~140 W/m²), ou la glace s'entretient par son albédo jusqu'à 48–51° ;
    - persistance de la masse de Stefan, avec la chaleur océanique mesurée sous la glace (3–4 W/m², Krishfield & Perovich 2005 ;
      25–35 W/m² l'hiver en mer de Weddell, Martinson & Iannuzzi 1998) et le bilan d'énergie de surface : plus de glace pérenne,
      mais le banc DMG bascule dès les calottes seules ;
    - croissance de Stefan avec flux océanique (Maykut & Untersteiner 1971) : même résultat.

    Toute glace qui dure plus longtemps renforce la bascule. Sans banquise australe, les calottes seules ne refroidissent plus que
    de −3,5 K : la glace de l'océan Austral est le principal amplificateur.
  - **Autres pistes :**
    - écart zonal des températures de mer (σ 1–3 K) : plus de glace d'hiver, jusqu'à 28,6 millions de km² au sud ;
    - couche de mélange de 150 m : plus de glace ;
    - chaleur océanique aux moyennes latitudes : sans effet ;
    - transport d'énergie humide (la loi de Siler et al. 2018 déjà utilisée pour la neige) : Éocène +0,3 K, moderne +1,1 K, et un T₂ moderne déjà trop plat (−22,7
      contre −28 observé) ;
    - co-albédo de la mer polaire sous la nébulosité polaire : il ne force que les boîtes.
- **mesures** (chaîne complète, 207 points, contre C49, HEAD) :
  - **Protérozoïque :** 22,27 → 16,05 → 10,45 °C → 1a 11,36, dans la bande de KT2018 (C49 : 16,15 / 6,17 / 6,62) ; ⛄ et 🏂
    inchangées.
  - **Phanérozoïque :** à ±0,1 K (🪼 18,25, 🦕 20,92, 🐊 24,47).
  - **🏔 :** 20,74 à 33,9 Ma, 17,13 à 17,9 Ma (C49 : 16,52), 13,47 à 2,58 Ma.
  - **Quaternaire 🐾 :** 8,58–13,68, moyenne 11,50 (C49 : 8,55–13,64, 11,49) ; 72 clics sur 160 au-dessus de la bande de Snyder.
  - **Actuel :** 1750 13,34 / 2000 14,12 / 2025 14,73 °C (C49 : 13,15 / 14,05 / 14,68 ; mesures 13,5, 14,26 et ≈ 14,9).
  - **Point fixe de la stratosphère :** `convergence/calculations_flux.js` 1.12.1. À l'initialisation, une stratosphère qui oscille
    avec l'albédo (le 109ᵉ clic 🐾 restait à 0,74 K d'écart en 10 transferts) est relaxée, par la moyenne des deux derniers
    profils, vers le même point fixe.
- **reste** :
  - **La banquise :** il faut une glace de mer couplée à l'océan (chaleur latente, flux sous la glace, écart zonal) dont le gain en
    climat froid soit celui des observations. Tant qu'elle manque, le bord des calottes mesuré au Groenland et la perte marine de
    l'Antarctique ne peuvent pas entrer sans faire geler le DMG.
  - **Le reste découle de ce défaut :**
    - le Groenland fond à l'Holocène ;
    - l'Antarctique déborde sur le plateau ;
    - les glaciaires ont des calottes du nord trop petites.
  - **Éocène (56 Ma) :** 24,5 °C, sous PhanDA (32,9) mais dans l'intervalle multi-méthodes d'Inglis et al. 2020 pour le Paléocène
    terminal (26,3 [22,3–28,3]) : c'est un désaccord entre reconstructions.
  - **Sortie de 1b trop chaude** (+11 K 7 Ma après la sortie) : la rampe de CO₂ de la config frontière, pas la physique ; la vitesse
    de l'altération n'y entre pas.

## C51 — Glace de mer latitude par latitude ; la sensibilité du modèle vient des nuages bas (2026-11-26)
- **constat** : dans chaque bande, toutes les latitudes de mer prenaient le cycle saisonnier de la bande. Dès qu'une latitude
  gelait, toute la bande prenait l'amplitude d'une glace ; une latitude gelée presque toute l'année gardait le petit cycle de l'eau
  libre et ne fondait jamais (glace pérenne à 54–58° N avec les calottes du DMG).
- **correction retenue** : `physics/saisons.js` 2.14.0 — chaque latitude de mer a sa part gelée g_i, son épaisseur de Stefan h_i
  et donc son impédance ; elle échange avec la mer de sa bande par l'air de son cercle, ν_φ = u C_air/(2π R cos φ), à sa part de mer
  (le couplage des terres de chaque latitude, McKinnon et al. 2013). La mer de la bande a la moyenne de ses latitudes ; point fixe
  de (g, h) de la bande accéléré par Aitken, dichotomie sur g quand une latitude saute.
  - Banc DMG (🦣 frise, calottes ICE-6G seules) : −6,7 → −5,85 K ; plus de glace pérenne aux moyennes latitudes.
  - Chaîne complète : 1,3 Ga 11,14 (C50 10,45), 1a 11,91 (11,36), 17,9 Ma 16,20 (17,13), 🐾 9,16–13,84 (moyenne 11,30),
    1750 13,08, 2000 14,13, 2025 14,81 °C ; le reste à ±0,1 K.
- **diagnostic : l'ECS du modèle vaut ~4,5 K, et c'est l'épaisseur des nuages bas.** Frise 🦣, préindustriel 13,9 °C :
  - CO₂ × 2 : +4,46 K ; CO₂ × ½ : −4,59 K (calottes immobiles : une ECS, pas une sensibilité du système Terre).
  - Même doublement, colonne nuageuse vue par le Soleil figée au préindustriel : +2,39 K ; optique des nuages seule figée
    (vapeur et fraction libres) : +2,97 K ; épaisseur figée, fraction libre : +2,68 K.
  - L'épaisseur optique des nuages bas vaut donc ~+0,4 W/m²/K (modèles CMIP6 ~0 à +0,1), la fraction (Klein et al. 2017)
    ~+0,17. Sans la première, l'ECS serait ~3,0 K (Sherwood et al. 2020 : 2,6–3,9).
  - Mécanisme : le sommet du nuage bas est le seuil de pluie (LWC fixé), donc W = LWC²/(2Γ_ad), qui baisse de ~2 %/K quand Γ_ad
    croît. Colonnes de zone à leur température (essai) : le nuage marin s'amincit de −13 % aux moyennes latitudes et de −25 % sur
    les mers polaires pour +6,5 K. Le SIGNE est celui des satellites : entre 40 et 70°, l'épaisseur optique des nuages bas ne
    change pas ou diminue légèrement avec T (Terai et al. 2016, MODIS/ISCCP/PATMOS-X ; ce sont les modèles CMIP5 qui
    l'augmentent à tort). C'est l'AMPLITUDE qui dépasse : la rétroaction des nuages bas marins quasi globale contrainte par les
    satellites vaut 0,19 ± 0,12 W/m²/K à 90 % (Myers et al. 2021, fraction et épaisseur ; positive aux moyennes latitudes et pour
    les stratocumulus, quasi nulle pour les alizés ; ECS ~3 K), contre ~0,6 dans le modèle (épaisseur ~0,4, fraction ~0,17).
  - Indice dans la courbe orange : 1750 à 13,08 °C (cyan 13,5) et 1750 → 2025 = +1,73 K, un réchauffement trop fort.
  - La fermeture du sommet au seuil de pluie est de la physique (rayon de bruine mesuré, 14 µm) ; la contrainte de Myers est
    une analyse satellite × modèles. Selon la règle du projet (équation avant littérature), elle reste en place, et l'écart
    est déclaré.
  - Conséquence : DMG trop froid. Le noyau d'albédo polaire est juste (Pistone et al. 2014, CERES : Arctique 0,48–0,52, 0,39 par
    unité de banquise ; modèle 0,50).
- **essais écartés** (même jour ; historique git avant b6835c4, `doc/essais/C51_modes_latente_parlatitude.patch`) :
  - profil de North à 12 modes (deux hémisphères) : juste en principe, mais T₁ s'emballe (−3,7 → −14 K) sous les calottes du
    nord et le DMG gèle ;
  - chaleur latente de la banquise (elle ne disparaît qu'à T_f + ρ_i L_f h/C_mer) : glace pérenne au nord, DMG gelé ; le
    minimum d'été reste nul (pôle trop chaud) ;
  - nébulosité polaire mesurée sur la seule courte longueur d'onde : préindustriel −1,9 K, DMG pire.
- **en cours** : nuages par zone ISCCP-H 2010 (Young et al. 2018 ; rapports zone/globe des fractions, essai d'octobre repris,
  historique git avant b6835c4, `doc/essais/C36_nuages_zonaux_isccp.patch`) : co-albédos 0,740 / 0,644 / 0,501 (cible North & Coakley 0,758 / 0,642 / 0,520),
  T₂ −26 ; le DMG ne gèle plus (FROID 67 : 14,85 → 5,94 °C, gaz −3,8 K, calottes −5,1 K) mais reste trop froid (cible −6,1).
- **reste** : l'amplitude de l'amincissement des nuages bas au réchauffement, à confronter à une contrainte observationnelle
  globale ; tant qu'elle est trop forte, l'ECS et le DMG le sont aussi.

## C52 — Eau des nuages bas marins mesurée, plus le seuil de pluie ; les calottes du Quaternaire ne grandissent pas (2026-11-26)
- **constat** : la population des nuages bas marins avait pour moyenne l'eau au seuil de pluie W_s(T), une hypothèse ⚠️
  déclarée. Toute l'eau marine suivait donc W_s ∝ 1/Γ_ad, −2 %/K : c'est la rétroaction d'épaisseur de C51. Or le seuil de
  Rosenfeld marque le DÉBUT de la bruine ; un stratocumulus qui bruine monte jusqu'à l'inversion, son eau ne suit pas le seuil.
- **correction retenue** (`radiative/solaire.js` 1.11.0, `profondeurs` / `eauMer`) : sur mer, LWP exponentiel de moyenne W̄
  MESURÉE, jauge FROID `LWP_MER` (stratocumulus MODIS 58–72 g/m², Wood & Hartmann 2006, table 2), multipliée par la part liquide
  τ_liq/τ au sommet du nuage adiabatique (règle WBF des nuages bas) ; u = √(−ln(1−q) W̄/W_s). Continent inchangé. Coût nul.
  - Condensat sans noyau (Hadéen, τ = 0 au sommet) : pas de nuage. Point fixe de la banquise de bande : Δ² d'Aitken borné par
    l'encadrement déjà connu (🦕 S_pol, g ~ 0,003, ne convergeait pas en 200 itérations).
- **mesuré, frise 🦣 (FROID 60)** : préindustriel 13,88 °C ; CO₂ × 2 : +3,62 K (C51 : +4,44, Sherwood et al. 2020 : 2,6–3,9) ;
  DMG figé (ICE-6G, CO₂ et CH₄) 5,39 °C, soit −8,5 K (C51 : boule de neige à −51,6 °C).
  - Jauges de FROID déplacées une à une : à température égale, l'ECS ne bouge presque pas ; elle suit l'état moyen (3,0 K à 21 °C).
- **chaîne complète** (contre la bande ±1σ de la littérature : 86/198 points, C51 124/198) :
  - Précambrien plus chaud : 1,3 Ga 14,86 °C (C51 11,14), 1a 15,62 (11,91), dans la bande.
  - Phanérozoïque −1,3 à −1,7 K, Cénozoïque −2,6 à −4 K sous la bande (EOT 17,19 ; 17,9 Ma 15,69).
  - Quaternaire : 🐾 10,43–13,81 °C (moyenne 11,98) ; les glaciaires sortent de la bande par le haut (+0,5 à +2,6 K).
  - 1750 13,14 / 2000 14,11 / 2025 14,65 °C : 1750 → 2025 = +1,51 K (C51 +1,73).
- **lecture** : dans les DEUX chaînes, la glace reste à 2,6–2,8 % de la surface d'un bout à l'autre du Quaternaire. Les calottes
  du nord ne grandissent pas aux glaciaires. Avec C51, une ECS de 4,5 K faisait l'amplitude sans elles (erreur compensée) ; avec
  une ECS mesurée, l'absence des calottes se voit. Le DMG figé avec les calottes ICE-6G descend à −8,5 K : quand elles sont là,
  l'amplitude y est.
- **essai écarté** : nuages par zone ISCCP-H sur C52 (copie `_api_zw`) : la chaîne finit en boule de neige (2025 à −50 °C).
- **reste** : la croissance des calottes du nord au Quaternaire (bilan de masse) ; le Cénozoïque trop froid.

## C53 — Neige des surfaces gelées, marge lue au socle, climat du clic interpolé ; 🐾 aux extrema de la courbe cyan (2026-11-27)

- **constat** (sonde instrumentée, frise 🦣, préindustriel figé) : le Groenland posé reçoit 71 kg m⁻² an⁻¹ contre 300 ± 24
  (Bales 2009) à 337 ± 48 (Burgess 2010). Décomposition : P − E zonal 167 × r_marge 0,45 × gel 0,97. Deux causes physiques :
  - r_marge était lu à la surface de glace de l'anneau de marge (1 110 m), pas au socle du bord où l'air commence à monter ;
  - le P − E de Siler est une moyenne de la latitude, mer comprise : la glace perdait l'évaporation des mers libres.
- **correction** :
  - neige d'une surface gelée = P − E_gel = (P − E) + s E_mer (formule de transfert neutre de la fonte sur la part libre de la mer
    de chaque latitude), pour les calottes et la neige saisonnière ;
  - r_marge au socle du bord, air de la terre libre (Roe & Lindzen 2001) ;
  - climat vu par la calotte interpolé dans le clic entre le départ (🌡️🗻🧊 porté) et l'arrivée : coût nul.
- **frise** : Groenland 122 (ÉCART, ×2,5 trop peu), Antarctique 229 (précipitation mesurée 178–193, Behrangi 2016 : +20 %). Même
  défaut aux deux pôles : le P − E de Siler, sans cellule polaire, est trop plat vers le pôle (trop sec à 55–65°, trop humide à
  80–90°). Référence à poser : la précipitation mesurée par latitude (GPCP v2.3, Adler 2018) — téléchargement à faire.
- **chemin 🐾** : 64 clics au lieu de 160, un par sommet ou creux de la cyan (proéminence ≥ 0,5 K), plus des raccords (corde > 1 K
  ou pas > 25 ka) : CO2/scripts/quaternaire/dates_extrema.js → DATES_CAROTTES_AN ; epica_etats.py v1.3.0.
- **chaîne complète** : 51 min (C52 : 65 min). 51/102 points dans la bande ±1σ (C52 86/198).
  - Quaternaire : l'orange suit le sens de la cyan à chaque extremum, mais l'amplitude reste de 2 à 3 K contre 6 à 8 K :
    interglaciaires −1 à −3,8 K sous la médiane, glaciaires +1 à +2,8 K au-dessus.
  - la glace va de 3,2 à 3,7 % : les calottes du nord ne grandissent toujours pas aux glaciaires (neige trop faible aux latitudes
    des calottes laurentidienne et fennoscandienne).
  - Holocène 11,9 (cyan 14,0), 1750 12,18, 2000 13,17, 2025 13,68 °C : 1,1 K sous la cyan, plus de neige et de glace pérenne.
- **reste** : la précipitation mesurée par latitude ; le Cénozoïque trop froid.
