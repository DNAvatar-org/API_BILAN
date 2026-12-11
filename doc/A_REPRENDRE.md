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

À surface imposée à la température mesurée (14,26 °C), face à CERES : solaire réfléchi 107,0 pour 99,1 W/m² (+7,9, tout par
les nuages : effet solaire −52,8 pour −45,3), infrarouge sortant 233,1 pour 240,1 (−7,0 : ciel clair −4,7, effet infrarouge
des nuages +2,4 de trop). Le ciel clair de référence est celui de la RÉGION TOTALE de CERES (265,9 W/m², édition 4.1, table
2-1 : la définition d'un modèle). Les deux erreurs s'annulent ; la sensibilité aux autres climats en devient douteuse, et les
trois défauts suivants peuvent en venir.

| Côté | Établi | Essayé, sans succès | Manque |
|---|---|---|---|
| Nuages, solaire | excès tropical (+11,5 W/m² aux tropiques, +3,6 aux latitudes moyennes, −1,6 aux pôles), par les nuages bas : trop nombreux vus d'en haut (0,30 pour 0,23), tous les étages trop épais ; la diffusion de Rayleigh manque dans les colonnes nuageuses (+4,15 W/m²) : l'excès réel est d'environ 12 | Rayleigh seul (📱 10 °C, 482 Ma gèle) ; nuages minces seuls (17,7 °C) ; les deux ensemble ; six essais par zone ISCCP (une époque gèle à chaque fois) | une loi d'état de l'épaisseur des nuages bas tropicaux, ou une climatologie mesurée de leur eau (MAC-LWP, Elsaesser 2017 : non téléchargée) |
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

Fait : températures de brillance micro-ondes MSU/AMSU absolues par zone (UAH v6.1, 1991–2020 ; RSS v4.0 pour l'écart entre
équipes, 0,2 à 0,6 K), fonctions de poids RSS appliquées au profil du moteur — `data/msu_amsu.js`,
`CO2/scripts/mesures/msu_amsu_reference.py`, sonde `sondes/msu_amsu.js` (3 min). Précision de la méthode, mesurée sur les profils
de CIRA-86 : ≈ 1,5 K (LT, MT, LS), 2,3 à 3,5 K (TP).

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
désormais jugé par une mesure directe. Critère pour tout changement du profil : ramener ces douze écarts sous 2 K.
CERES par zone (fichier de l'utilisateur, `data/ceres_zonal.js`, `CO2/scripts/mesures/ceres_zonal.py`), 2005-07 – 2015-06 :
infrarouge sortant 260,3 / 230,7 / 191,9 W/m² (tropiques / 30–60° / 60–90° ; globe 240,3), solaire réfléchi 94,1 / 103,0 / 108,1
(99,2), nuages 62 / 73 / 73 % à 552 / 618 / 634 hPa, épaisseur 3,5 / 6,1 / 5,2. Moteur, chaque zone traitée comme un globe à sa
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
−1,3 K (globe −2,9). Plus froid = plus humide ou plus froid en altitude. Aux tropiques la température est juste (micro-ondes :
MT +0,5, TP +2,8) : la haute troposphère tropicale du moteur est donc TROP HUMIDE, ce qui va dans le sens du manque
d'infrarouge en ciel clair (−3,4 W/m²) ; une part (de l'ordre du kelvin, de mémoire) vient de ce que le satellite ne voit que
les pixels clairs, plus secs. Aux latitudes moyennes, la colonne trop froide de 5 K suffit à l'expliquer. Méthode : brillance
au nadir (diffusivité 1 ; au flux elle serait 3,5 K plus froide), réponse spectrale relevée sur une figure (fenêtre
rectangulaire : +0,5 K).
Suspect désigné : la FORME verticale de l'humidité (Manabe & Wetherald 1967, transportée avec la tropopause, `MW_SIGMA_TROPOPAUSE`)
aux tropiques. Pour chiffrer ce qu'elle coûte en W/m², il faut pouvoir changer l'humidité de la haute troposphère dans une sonde
(aucun crochet aujourd'hui dans profilAtmosphere).
Ce que ces mesures contredisent : aucune publication — elles recoupent CERES (Loeb 2018), CIRA-86 et le diagnostic de 2026-12-01
(ECHECS : stratosphère au-dessus de 100 hPa 6–17 K trop froide, +2,65 W/m², premier poste ; haute troposphère tropicale trop
humide). C'est le MOTEUR qui contredit la physique publiée sur un point : UNE température de stratosphère pour la planète, alors
que la circulation de Brewer-Dobson refroidit la basse stratosphère tropicale (montée) et réchauffe celle des hautes latitudes
(descente) — Yulaeva, Holton & Wallace 1994 (J. Atmos. Sci. 51:169, MSU canal 4) ; Fueglistaler, Haynes & Forster 2011 (ACP
11:3701 : la compensation tropiques / extratropiques n'est pas exacte niveau par niveau ; la rétroaction de l'ozone et la
stabilité par latitude comptent). Le moteur a les deux signes : tropopause tropicale trop chaude (TP +2,8 K), basse
stratosphère extratropicale trop froide (LS −12 K), et cette dernière refroidit la troposphère extratropicale par la loi de
Held (T_strato entre dans la hauteur de tropopause).
Six essais d'une stratosphère par zone ont échoué le 2026-12-01 (ECHECS) — jugés sur CIRA-86 et sur la chaîne, sans juge direct
par zone ; causes : couche 0 trop épaisse (151–74 hPa, la couche de transition tropicale non résolue), tropopauses mal placées,
calotte nord emballée quand le gradient polaire change. Les juges directs existent maintenant (MSU, HIRS, CERES par zone).
LOT proposé (biais opposés, chacun justifié par une mesure directe) : stratosphère par zone à chauffage dynamique de moyenne
nulle (infrarouge sortant +, refroidit) + nuages tropicaux moins réfléchissants (Rayleigh, part mince, épaisseur des hauts et
des moyens : réchauffe). Critère : les douze écarts MSU sous 2 K, CERES par zone, HIRS ; puis 441 Ma et les calottes du nord.
Côté infrarouge du lot, FAIT (r171–r177) : une pile de stratosphère par zone, posée sur SA tropopause, chauffée par la
circulation résiduelle MESURÉE (TEM sur la réanalyse NCEP 2008–2010, `data/circulation_residuelle.js`, débits 1,3 fois les
publications, dans l'écart entre réanalyses), avec l'ozone MESURÉ de la zone (McPeters & Labow 2012, `data/ozone_zonal.js`,
forme rapportée à la tropopause de la zone, colonne 🛡🫧🛩) et l'eau du piège froid tropical (Brewer 1949). Ce qui manquait au
r170 : les piles voyaient l'ozone et l'humidité de la haute troposphère tropicale sous la tropopause de la colonne. MSU, modèle −
mesure (LT / MT / TP / LS) : tropiques −0,7 / −0,3 / +0,2 / −7,7 ; latitudes moyennes −1,6 / 0,0 / +3,1 / 0,0 (étaient −4 / −5 /
−7 / −12) ; pôles −8,4 / −9,4 / −11,3 / −12,0 (inchangés) ; globe −2,2 / −1,5 / −0,3 / −5,4. Bilan d'énergie à peine touché
(ciel clair −0,8 W/m² à 10 000 points, 📱 libre 14,33 → 14,74 °C), comme l'annonçait l'état des lieux. Restent : la basse
stratosphère tropicale trop froide de 8 K (couche 0 à 192 K ; la montée NCEP est 1,3 fois les publications) ; la colonne
polaire trop froide dès la basse troposphère (LT −8,4 : loi du gradient polaire, pas la stratosphère), qui rend le ciel clair
polaire plus sombre de 3,5 W/m² sous l'ozone mesuré.
Chaîne ⚫ → 2025 (M4, `_sondes/r180`, 143 points, jauges 23 / 45 / 60) contre la cyan figée : les VARIATIONS s'améliorent —
Cénozoïque 2,13 → 0,15 (🐊 et 🦤 rentrent dans la bande), amplitude glaciaire −2,92 → −3,27 °C (cyan −5,15), réchauffement
1875–2015 1,09 → 1,15 °C (1,13 ± 0,20), chaleur stockée 2000–2025 dans la fourchette ; le NIVEAU monte d'environ 0,7 K
(2000 : 14,32 → 15,10 °C ; δ −0,10 → −0,71) : quatre points du Quaternaire au-dessus de la bande, porte 1 fermée, score 2,65 →
6,69. Le niveau relève des barycentres : réévaluer FROID / CHAUD / SUBTIL sur la nouvelle chaîne, puis etats_chaine.py et la
courbe frise. Premier passage cassé à 2,5 Ga (r178) : la circulation déplacée avec la tropopause gardait le flux de masse
d'aujourd'hui dans un air plusieurs fois moins massif ; corrigé (même w* en log-pression, m ∝ p/p̃).
Côté solaire du lot : aucune loi d'épaisseur des nuages par zone ne tient (neuf réfutées, ECHECS). La sonde
`nuages_vus_zones.js` 1.1.0 : les hauts tiennent en a·R̄ (τ propre 2,94, l'excès de τ vu est hérité du dessous). Le seul
juge solide de l'excès est CERES (solaire réfléchi tropical +11,8 W/m²). Son attribution aux bas (a·R̄ 0,117 contre 0,069) repose
sur les τ d'ISCCP, inversés en nuage plan homogène et biaisés bas sur les cumulus d'alizé : NON établie. Il faut un juge des bas
indépendant d'ISCCP (MODIS avec son masque partiel, CALIPSO, mesures in situ) avant toute loi de forme de la distribution des τ.
Côté solaire, test direct (`sondes/nuages_vus_zones.js`, `_sondes/r179`), nuages vus d'en haut par zone, modèle / ISCCP-H
(quantité a, τ) : tropiques bas 0,247 / 0,208, τ 7,0 / 3,8 ; moyens 0,109 / 0,136, τ 8,7 / 4,2 ; hauts 0,204 / 0,241, τ 5,5 /
3,6 — latitudes moyennes τ 7,0 / 5,2, 10,0 / 7,7, 7,3 / 4,6 — pôles τ 7,0 / 13,9, 10,6 / 16,6, 8,5 / 2,4. Les quantités sont
proches ; les ÉPAISSEURS sont celles d'une seule population pour la planète (τ des bas 6,96 dans les trois zones), alors que la
mesure va de 3,8 aux tropiques à 13,9 aux pôles : c'est le rang 1 de NUAGES_FIGES (répartition en latitude), confirmé. Il faut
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
