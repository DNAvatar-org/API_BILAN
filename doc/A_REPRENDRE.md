# À reprendre — ce que le modèle ne réussit pas encore

Copyright 2026 DNAvatar.org - Arnaud Maignan

Journal tenu à jour : il ne porte que ce qui est OUVERT. Ce qui est réglé en sort (l'historique est dans git, les mesures
dans `REGLAGE_2026-12-06.md` et `_sondes/`). Lois essayées et rejetées : `ECHECS.md`. Tri des clics hors bande, piste par
piste avec sa réfutation : `_sondes/r156_tri_hors_bande.json`.

## État

Chaîne ⚫ → 2025 aux jauges FROID 23 / CHAUD 45 / SUBTIL 60, jugée par le critère (`CHI2.md`) sur la cyan figée : score 2,65,
niveau δ −0,10 °C, 11 clics hors bande sur 138, les quatre portes évaluables passent (chaleur stockée 0,62 pour 0,56 à 1,25 W/m²).
La courbe par époque suit la chaîne (`config/etats_chaine.js`). Presque tout le score tient au Paléogène (55,45 et 58,3 Ma).

## 1. Aujourd'hui est juste par compensation (priorité)

Priorité confirmée par l'utilisateur. Ce chantier peut tout déplacer : les défauts 2 à 5 sont à rejuger après lui, pas avant.

À surface imposée à la température mesurée (14,26 °C), face à CERES : solaire réfléchi 107,0 pour 99,1 W/m² (+7,9, par les
nuages à 1–2 W/m² près, car le ciel clair solaire porte 4 W/m² d'incertitude régionale due au masque de nuages, Loeb et
al. 2018 § 4c ; effet solaire −52,8 pour −45,3), infrarouge sortant 233,1 pour 240,1 (−7,0 : ciel clair −4,7, effet infrarouge
des nuages +2,4 de trop). Le ciel clair de référence est celui de la région totale (265,9 W/m², EBAF édition 4.1, table 2-1 :
la définition d'un modèle) : CERES 268,1 (zones claires) corrigé de −2,2 W/m² CALCULÉS par CERES avec la réanalyse GEOS-5.4.1
(💻, incertitude régionale 1 W/m² LW, 2 W/m² SW), pas une mesure. Les deux erreurs s'annulent ; la sensibilité aux autres climats en devient douteuse, et les
trois défauts suivants peuvent en venir.

| Côté | Établi | Essayé, sans succès | Manque |
|---|---|---|---|
| Nuages, solaire | excès tropical (+11,8 W/m² aux tropiques, +4,9 aux latitudes moyennes, +0,7 aux pôles, r167), dans l'effet solaire des nuages tel que le moteur le calcule (son attribution aux nuages bas, trop nombreux vus d'en haut, 0,30 pour 0,23, est une hypothèse NON établie : τ d'ISCCP reconstruits, voir § 6), tous les étages trop épais ; la diffusion de Rayleigh manque dans les colonnes nuageuses (+4,15 W/m²) : l'excès réel est d'environ 12 | Rayleigh seul (📱 10 °C, 482 Ma gèle) ; nuages minces seuls (17,7 °C) ; les deux ensemble ; six essais par zone ISCCP (une époque gèle à chaque fois) | une loi d'état de l'épaisseur des nuages bas tropicaux, ou une climatologie mesurée de leur eau (MAC-LWP, Elsaesser 2017 : non téléchargée) |
| Ciel clair, infrarouge | le transfert est à ≈ 1 W/m² du raie par raie à profil imposé : ce n'est pas l'opacité, c'est le PROFIL de température (stratosphère trop froide : +2,0 à +3,4 W/m² ; basse troposphère hors tropiques trop froide de 3 à 6,6 K) | neuf essais sur la stratosphère ; infrarouge corrigé seul : 📱 en boule de neige | une loi du profil (un profil mesuré substitué serait un calage par table) |
| Échantillonnage spectral (2 000 points) | bruit, pas biais : à stratosphère figée le ciel clair va de 257,5 à 264,0 W/m² entre 2 000 et 2 400 points, et 10 000 points redonnent leur moyenne (261,3) ; le bruit naît dans la bande de l'ozone (8,7–12 µm : 4,65) puis du CO₂ (1,80) ; la bande en rangs (6,9–8,7 µm) ne bouge pas | grille fine (hybride 6 000 / 2 000) : deux grilles voisines diffèrent de 7 K en haute stratosphère, son gain de +0,96 W/m² est du bruit — rejetée (ECHECS) | étendre les rangs d'opacité à l'ozone puis au CO₂ : robustesse (≈ +15 % de points), pas un correctif de la compensation |

Les deux côtés doivent entrer ensemble : chacun seul gèle ou surchauffe, et la jauge FROID n'a qu'environ 1,5 K de marge.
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
  d'échantillonnage (ECHECS, r164) ; reste son côté solaire (Rayleigh des colonnes nuageuses + bas minces par zone, net ≈ 0),
  à reporter sur le moteur actuel (les correctifs r123 ne s'appliquent plus tels quels). Lot 2 (30 %) : stabilité humide hors tropiques + loi d'état de la part mince. Lot 3 (25 %) :
  effet infrarouge des nuages hauts et moyens, après CERES en moyennes zonales (téléchargement avec compte) ;
- écartés : transfert infrarouge par zone (artefact de sonde), température de tropopause par zone (quatre formes), vapeur
  zonale, épaisseur ISCCP en entrée, fractions terre / mer, lois par la stabilité.

## 2. Ère industrielle : le préindustriel bascule selon l'état transmis (pèse sur 1850 → 2300)

Chaîne actuelle : 1750 / 1875 / 2000 / 2025 = 13,63 / 13,64 / 14,32 / 14,98 °C ; 2000 → 2025 +0,66 °C pour 0,70 à 0,90 sur la
cyan ; 1875 → 2015 +1,09 pour 1,13 ± 0,20 ; chaleur stockée 0,62 W/m² pour 0,56 à 1,25. Le clic 2000 → 2025 porte le CH₄ et le
N₂O mesurés (+0,09 °C).
Le préindustriel se trouve là où la banquise saisonnière des latitudes moyennes sud recule (13,4–13,6 °C) : la pente du bilan
y tombe à −0,5 W/m²/K, et il bascule d'un côté ou de l'autre sans que sa config change — 13,72 °C, puis 13,38 après le
changement de l'Éocène, puis 13,63 après celui du Crétacé, par le seul état transmis de clic en clic. Le réchauffement
industriel lu sur la courbe en dépend d'autant (1,17 / 1,43 / 1,34 °C de 1875 à 2025). À vérifier contre NSIDC ; leviers non
essayés : l'océan (C₀ = 91 ± 27, γ = 0,74 ± 0,18), la sensibilité du ciel clair (§ 1), le forçage des aérosols.
Conditions encore absentes : 1875 garde la composition de 1750 (Law Dome à 1875 non lu) ; après 2025 seul le CO₂ change
(CH₄, N₂O et sulfate restent ceux de 2025 et de 2000).

## 3. Paléogène trop froid

L'utilisateur a peu confiance dans la cyan à ces époques (surtout d'autres modèles) : ne pas régler le modèle pour ces points.

Clics de 63,65 à 55,45 Ma sous la bande, de 0,6 à 2,1 °C (55,45 Ma : 21,7 °C pour 23,8 au bord). Le modèle réchauffe
de 4,1 K par doublement de CO₂ où la cyan en demande 7,2. Aucun CO₂ sourcé ne ramène 55,45 Ma (il faudrait ≈ 2 000 ppm pour
900 à 1 330) : défaut du modèle.
🧫 (biosphère marine) : 0,3 d'un seul tenant de 252 à 34,4 Ma (🦕, 🦤, 🐊), puis 1,0 ; +1 °C sur le Crétacé et sur 🐊.
🔧 ❔ Hypothèse de Kump & Pollard 2008 (plancton stressé par la chaleur, moins de noyaux de condensation), pas une mesure :
0,3 ↔ 1 vaut environ 1 °C, à montrer comme une incertitude de l'orange ; fiche de la référence à ajouter. Sous 0,3 (valeur
d'une crise d'extinction) ce serait du calage. Crétacé : la cyan monte à 29 °C à 92,5 Ma (PhanDA 35,6 °C pour 754 ppm, Valdes
21 °C) quand l'orange reste à 21,3 °C ; le CO₂ de la source n'explique pas sa propre bosse. L'excursion de CO₂ du PETM de la
config est la moitié de celle de Tierney et al. 2022.

## 4. Glaciations trop plates, nord trop froid

- Amplitude glaciaire −2,9 °C pour −5,15 (bande −7,7 à −2,4 : dedans, de justesse) ; quatre creux du Quaternaire trop chauds
  de 0,1 à 1,0 °C.
  Avant 806 ka le CO₂ des clics est une moyenne, sans creux glaciaire ; N₂O, poussières et végétation glaciaires absents.
- La calotte nord ne se construit pas (0,05 à 1,2 Mkm² au dernier maximum glaciaire pour plus de 10 reconstruits) et grandit
  pendant l'Holocène au lieu de fondre.
- Air de surface du nord hors tropiques trop froid de 5 à 8 K (CIRA-86, ERA5) : neige des calottes 2 à 5 fois trop faible ;
  cause présumée : transport océanique vers l'Arctique absent. La loi « neige à référence fixe » (r145 NF, au registre) en
  dépend : seule, elle casse les boules de neige et pose de la glace en climat de serre.
- Banquise trop étendue (nord, mars 21,3 / septembre 12,4 pour 15,4 / 6,4 Mkm², NSIDC ; sud 21,9 pour 18,5) ; neige des terres
  du nord : janvier 55,6 pour ≈ 47,2 Mkm², août 0,33 pour ≈ 2,7 (Rutgers).
- Antarctique : plateau ouvert couvert avant les bassins intérieurs ; table PALEOGEO à régénérer depuis PaleoDEM
  (`_donnees_brutes/paleodem_2018/`, 109 cartes ; SST et glace de mer : `_donnees_brutes/oisst_v2_ltm/`).

## 5. Cryogénien entre les deux boules de neige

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
CERES par zone (fichier de l'utilisateur, `data/ceres_zonal.js`, `CO2/scripts/mesures/ceres_zonal.py`), 2005-07 – 2015-06 :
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
(aucun crochet aujourd'hui dans profilAtmosphere).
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
trop froids (cyan du Paléogène peu fiable), 874 ka et 1,66 Ma trop chauds. Calage fin de 2000 par CHAUD à la fin ; la
magenta (etats_chaine.py, frise) seulement après l'orange validée. Premier passage cassé à 2,5 Ga (r178) : la circulation déplacée avec la tropopause gardait le flux de masse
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
- L'état initial des époques vaut pour les jauges 23 / 45 / 60 : le fichier les porte en commentaire, sans contrôle à l'exécution.

## 8. Documentation

- Contrôles publiés des calottes (`doc/equation.html`, `data/episteme.js`) : mesurés sur les calottes de la config, à remesurer
  sur l'état initial des époques ; valeurs 📱 des cartes de la glace non remesurées.
- Sans carte ni fiche : manteau neigeux des terres, Roesch et al. 2001, MAC-LWP, Mlawer 1997, Burnet & Brenguier 2007,
  Dong 2005, Leahy 2012, Shonk 2010 ; l'ancre `doc/equation.html#eq-calottes-ligne-echouage` citée par `physics/calottes.js`
  n'existe pas ; les valeurs CERES, NSIDC et Bedmap2 sont recopiées d'articles, aucun fichier dans `_donnees_brutes/`.
- La cyan gravée commence à 4,6 Ga : les clics ⚫ plus anciens n'ont pas de trait dessous (regraver : décision de l'utilisateur).
- La fourchette `tC` du banc et la graine de ⚫ viennent de `litterature.js`, pas de la cyan figée.

## 9. Interface

- Organigramme : le logo du CO₂ peut passer derrière la liste des albédos (la déclarer comme obstacle effondre l'éventail).
- `CO2/static/courbes/plot.js` : 3 300 lignes, à découper ; son échelle suppose un pas de grille tiré du nombre de points tracés,
  pas celui du moteur.
- Bulle d'Histoire : la surface gelée et les gaz ne sont enregistrés que depuis la chaîne du 10 décembre 2026.

## Laissé volontairement (moins de 0,2 K, ne plus s'en occuper)

Configs frontière du Sturtien, obliquité de l'Archéen, glace sale, pas du solveur, première eau, effusivité du sol,
température d'enclume, vent de fond, couche catabatique, exposant de l'ozone. Paramètres à fort levier posés à une valeur
(f_ad 0,3 ; gouttes continentales 200 cm⁻³ ; glace des nuages 30 µm ; océan profond ; transport océanique de Trenberth & Caron) :
ne pas en faire des jauges. Variante `un` de la banquise continue (📱 −0,38 K) : au registre.

## Corrections de physique demandées par les fiches des références (FICHES_REFERENCES.md), à mesurer avant d'entrer

- **Colonne d'ozone actuelle : 300 DU (valeur ronde non sourcée) → 292,1 DU (moyenne d'aire de McPeters & Labow, 1988–2010)** — −2,7 % d'ozone dans les trois zones (275/327/320 → 268/318/312 DU). Chauffage solaire de la stratosphère un peu plus faible : basse stratosphère plus froide de quelques dixièmes de K, MSU LS déjà trop froid. Effet faible sur l'OLR et sur T de surface (≤ 0,1 K attendu). À mesurer sur 📱 et msu_amsu.js (API_BILAN/radiative/solaire.js:150, OZONE.COLONNE_ACTUELLE_CM 0,30 → 0,292).
- **Un seul repère de tropopause tropicale : la forme de l'ozone est étirée par r = 105,8 hPa / p_t (tropopause OMM de NCEP, biais de +2 à 6 hPa selon Randel 2000), alors que la circulation résiduelle est lue avec p̃ = p·150 hPa/p_t (EARTH.P_TTL_REF_PA)** — Si la tropopause tropicale du moteur est vers 150 hPa, l'ozone tropical est descendu d'un facteur ≈ 1,4 en pression (≈ 2,4 km). Rapporter l'ozone au même repère que la circulation (ou recalculer pTropRef selon la définition de tropopause du moteur) remonterait l'ozone. Moins d'ozone près de la tropopause → basse stratosphère tropicale encore plus froide (déjà −7,7 K en LS). À mesurer avec _hystDiag.stratoZones[].pTrop puis MSU LS par zone (API_BILAN/radiative/calculations.js:~757 (r = F.P_TROPOPAUSE_PA / pTropZ[iz]) et physics/physics.js:195 (P_TTL_REF_PA = 15000)).
- **pTropRef de la zone 30–60° : la moyenne linéaire des pressions (202 hPa) mêle les tropopauses subtropicale et polaire. Une moyenne en log-pression donnerait ≈ 165 hPa en 30–45°** — Une référence plus haute changerait r pour la zone mid et déplacerait la forme de l'ozone des latitudes moyennes. Effet sur MSU LS mid à mesurer, signe incertain (CO2/scripts/mesures/ozone_zonal_profils.py (moyenne de pres.tropp), puis data/ozone_zonal.js pTropRef_hPa mid).
- **Dénominateur des fractions GOCCP MapLowMidHigh (profils « not fully attenuated » exclus ou non) et, selon la réponse, retirer l'inversion du masquage des bas dans fractionsZones (f_B = L au lieu de L/((1−p_H f_H)(1−p_M f_M)))** — Si L est déjà conditionnelle, la fraction réelle des bas tropicaux redescend d'environ 0,37 vers 0,313 : moins de bas, donc moins de solaire réfléchi aux tropiques. Cela réduit l'excès CERES de +11,8 W/m² et réchauffe 📱. Quantité à mesurer par la sonde zones_ceres.js (API_BILAN/physics/meridien.js fractionsZones (l. ~444-465), EARTH.NUAGES.GOCCP_2010).
- **Incertitude du seuil de détection lidar sur la fraction des bas (SR 5 contre SR 3) : la borne doit être vérifiée sur le tableau 3 relu proprement, puis déclarée comme fourchette des GOCCP_2010.L** — Bas tropicaux de +0,05 à +0,10 au seuil SR 3, ce qui augmente l'albédo des nuages. Le signe est opposé au point précédent (API_BILAN/physics/physics.js GOCCP_2010).
- **Ne plus translater la forme d'ozone avec la tropopause au-dessus d'environ 20 hPa : garder la forme mesurée à sa pression, là où l'ozone est photochimique** — Aux tropiques (r ≈ 0,78), le pic d'ozone de 10 hPa ne glisse plus. Le chauffage solaire de la haute stratosphère et la température des piles de zone changent. L'effet sur le ciel clair infrarouge est faible et reste à mesurer, à l'écart MSU LS près (API_BILAN/radiative/calculations.js profilAtmosphere (x_O₃(p) = f·x_forme(p·r))).
- **Rejuger, sur data/ceres_zonal.js (climatZonal, ciel clair de la région totale), les lois rejetées ou jugées contre un « CERES zonal » cité de mémoire** — Certains verdicts ❌ peuvent basculer. Exemple l. 149 : rejet sur « mid −6,8, pôle −16,9 », valeurs qui ne viennent pas du fichier mesuré (API_BILAN/doc/ECHECS.md l. 23, 88, 90, 121, 132, 149, 150, 165, 168 (par reprise d'état et sonde zones_ceres.js)).
- **Remesurer l'écart HIRS canal 12 (sonde uth_hirs.js) après le lot stratosphère r171-r177. Calculer la couverture comme part de mois valides et pondérer la climatologie polaire contre le biais de saison** — L'écart tropical −2,6 K est périmé ; les biais de ciel clair et de colonne moyenne (≈ 2 à 3 K chacun, non vérifiés) peuvent l'expliquer en entier. Changer MW_SIGMA_TROPOPAUSE sur cette seule base n'est pas justifié (CO2/scripts/bench_headless/sondes/uth_hirs.js ; CO2/scripts/mesures/uth_hirs_reference.py (calcul de couverture et de clim)).
- **Imprimer xvPiles (vapeur des piles de stratosphère, ppmv) dans une sonde, puis tester la loi de Brewer dans la pile TROPICALE : saturation sur glace au point froid de la pile tropicale (stratoZone('trop', k) minimal), RH = 1, à la place de vapeurA(pTropo, T_strato)** — Aujourd'hui ≈ 0,16 × p_sat liquide à ≈ 205 K (≈ 5–9 ppmv selon les versions, juste par compensation). Brewer donnerait 3–4 ppmv seulement si le point froid tropical atteint 190–192 K (la couche 0 tropicale est à 192 K, donc plausible maintenant) ; ECHECS r115 : 4 ppmv imposés = +0,04 W/m² d'OLR clair, effet climatique faible, mais la caution physique deviendrait vraie (API_BILAN/radiative/calculations.js (xvPiles, ~l. 783) ; sonde msu_amsu.js ou zones_ceres.js).
- **Remplacer la réponse spectrale HIRS/2 NOAA-12 canal 12 relevée sur figure (SRF_N12) par la table numérique officielle** — Lecture du flanc 1 445–1 465 cm⁻¹ peut-être trop haute de 0,1 à 0,15 (0,97/0,95/0,88 contre ≈ 0,85/0,75 lus par le réfutateur, non tranché) : brillance du moteur décalée de quelques dixièmes de K, à mesurer ; la fenêtre rectangulaire (+0,5 K) n'en est pas une borne (CO2/scripts/mesures/uth_hirs_reference.py (SRF_N12) → API_BILAN/data/uth_hirs.js ; sonde sondes/uth_hirs.js).
- **Contrôle de méthode MSU/AMSU au pôle et sur une climatologie postérieure à l'appauvrissement de l'ozone (ex. ERA5 1991–2020 au lieu de CIRA-86), et appariement des visées (AMSU5 à 38,31° de 1999 à 2020)** — Chiffrer le biais de méthode au pôle (inconnu aujourd'hui) et corriger celui de LS ; MT/TP polaires restent jugeables (poids de surface ≈ 0 pour LS et TP) ; le critère « 9 écarts sous 2 K » pourrait alors être appliqué après retrait du biais (CO2/scripts/mesures/msu_amsu_reference.py (controleCira86) ; sonde msu_amsu.js).
- **Débit montant tropical à 70 hPa recalculé à la méthode de Seviour et al. 2012 (retournement mensuel, données à 6 h) sur NCEP R1** — Dire si le rapport ≥ 1,23–1,29 vient de la méthode (champ annuel, moyennes quotidiennes : covariance infra-journalière perdue) ou de la réanalyse ; si la méthode le réduit, la circulation de la stratosphère par zone change (basse stratosphère tropicale −7,7 K aujourd'hui) (data/circulation_residuelle.js (générateur TEM)).
- **Quadrature μ₀ propre à chaque zone (moyenne annuelle et diurne de la distribution de μ₀ sur la bande de latitude) pour M(μ₀), le poids et la répartition par couche de Lacis & Hansen éq. 12-14, au lieu des 4 nœuds de Gauss globaux (∫ 2μ₀ dμ₀) appliqués à toutes les zones** — Pile polaire (60-90°) : soleil plus rasant, M plus grand → chauffage de l'ozone placé plus haut et fraction absorbée plus grande ; devrait réchauffer la basse stratosphère polaire (MSU LS pôle −12 K) et réduire l'écart TP/LS polaire ; inverse modéré aux tropiques. Chemins x > 1 cm plus fréquents aux pôles (extrapolation de l'éq. 9 hors ajustement, à suivre) (API_BILAN/radiative/solaire.js albedo() (ozoneMu, l. 637-648) → calculations_albedo.js (ozoneMuZone) → calculations.js equilibreStratosphere (eq14)).
- **Conversion en K du canal 12 de HIRS du biais de ciel clair −9 %HR (John et al. 2011, série tropicale quotidienne), avec le tri des nuages réel du CDR mensuel** — Si le terme vaut plusieurs K (plausible), l'écart −2,6 K tropical s'explique par l'échantillonnage seul et ne désigne pas une haute troposphère trop humide ; s'il est de l'ordre du kelvin, l'hypothèse « forme verticale de l'humidité trop humide » reste ouverte (CO2/scripts/bench_headless/sondes/uth_hirs.js (sonde) ; à confronter à l'écart tropical −2,6 K (r168, à remesurer après r171-r177)).
- **Position de NCEP R1 face à l'ensemble ERA-Interim / JRA-55 / MERRA d'Abalos 2015 à 70 hPa et à 100 hPa (débit de la circulation résiduelle utilisée comme entrée, 1,2 à 1,5 fois les publications)** — Si R1 est hors de l'ensemble, la montée tropicale trop forte refroidit trop la basse stratosphère tropicale (LS tropiques −7,7 K) : ramener le débit vers l'ensemble la réchaufferait. Aucune valeur changée ici (API_BILAN/data/circulation_residuelle.js (EARTH.fluxMasseZones), carte eq-stratosphere-temperature-peau).
- **Agréger cldtau (de jour) et cldpress de CERES EBAF en les pondérant par cldarea, et moyenner τ en log (exp de la moyenne pondérée des ln τ), comme le fait EBAF** — τ et pression des nuages par zone redeviennent des grandeurs EBAF (pas le cas des 3,47 / 6,07 / 5,21 et 552 / 618 / 634 hPa actuels). Contrôle seulement : moteur inchangé. Seuls les écarts nuageux de A_REPRENDRE se déplacent (CO2/scripts/mesures/ceres_zonal.py:64–73 (moyennes) et :52 (nanmean en longitude) → API_BILAN/data/ceres_zonal.js).
- **Opérateur MSU au pôle : part de surface réelle (banquise, neige, terre, plateau antarctique en altitude) au lieu de la mer fixe 0,71 à vent de 8 m/s, plus un contrôle de méthode au pôle** — Les écarts MT et LT au pôle (−9,3 et −8,3 K) changent d'une quantité aujourd'hui inconnue. Le critère « neuf écarts sous 2 K » n'a pas de base au pôle tant que ce n'est pas fait (CO2/scripts/bench_headless/sondes/msu_amsu.js:66–70 (M.fractionMer) ; contrôle CIRA-86 dans msu_amsu_reference.py (trop et mid seulement)).
- **Condition au sommet du calcul TEM (ω = 0 posé à 10 hPa) : retirer ou corriger les niveaux 10–30 hPa, et refaire le même script sur ERA-Interim/ERA5 pour savoir si l'excès ×1,23–1,5 vient de R1 ou du calcul. Calculer aussi v'θ' sur des données à 6 h** — m tropical plus fort à 10–30 hPa (aujourd'hui 2,3e-7 à 10 hPa, ≥ 20 fois trop faible), m des latitudes moyennes négatif au lieu de positif à 10–30 hPa, descente polaire à 10 hPa sans l'amplification de bord. Le chauffage dynamique des couches hautes des trois piles de stratosphère change, donc LS et le profil stratosphérique aussi (CO2/scripts/mesures/circulation_residuelle.py:78–83 → API_BILAN/data/circulation_residuelle.js → EARTH.fluxMasseZones (physics.js)).
- **Lecture de m sous la tropopause des zones extratropicales : de 300 à 200 hPa en mid et pol, fluxMasseZones lit la circulation TEM troposphérique (−1,8 à −2,4e-4 en mid, 4 à 5 fois la valeur à 100 hPa)** — Chauffage par descente trop fort à la base des piles extratropicales. Le limiter à la stratosphère réchaufferait moins la basse stratosphère extratropicale (LS déjà −12 K) : à mesurer, ne pas caler (API_BILAN/physics/physics.js:195 (EARTH.fluxMasseZones), bas des piles mid (≈ 202 hPa) et pol (≈ 264 hPa)).
- **Seuil de détection du simulateur ISCCP du moteur (τ ≥ 0,3) contre le seuil réel d'ISCCP (τ ≈ 0,15 sur mer, 0,25 sur terre pour un pixel plein ; fraction de pixel détectable ≈ 0,1 sur mer)** — La quantité vue d'en haut des nuages minces (hauts surtout) augmente un peu côté moteur. La comparaison par étage avec ISCCP-H se déplace (nuages_isccp.js l. 24 (seuil du simulateur)).
- **T_ENCLUME 226,3 K : c'est une moyenne globale ISCCP-H de tous les nuages hauts (TAUCOR, nnHIRS, cirrus frontaux compris), pas le niveau de détraînement des enclumes. Il faut une mesure propre aux enclumes tropicales (FAT, CloudSat/CALIPSO)** — Sommets des enclumes probablement plus froids que 226,3 K : effet infrarouge des nuages hauts plus fort, OLR plus bas. À mesurer (Constante T_ENCLUME (eq-nuages-hauts-altitude-epaisseurs ; episteme young2018)).
