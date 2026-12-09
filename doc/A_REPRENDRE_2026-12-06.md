# À reprendre après la courbe cyan — ce que le modèle n'a pas réussi, et ce qui n'est pas intégré

Copyright 2026 DNAvatar.org - Arnaud Maignan

État au HEAD da75170 (r148 intégré : 📱 frise 14,3054 °C). À relire quand la nouvelle cyan (CO2/scripts/cyan/) et le χ²
seront fixés : plusieurs « mesures » ci-dessous sont jugées sur des références qui se contredisent (CIRA-86 contre ERA5,
Tierney contre Annan, PhanDA contre Scotese et Valdes). Chaque ligne est à rejuger sur la nouvelle cyan et ses σ avant d'agir.

## 1. Ce que le modèle n'a pas réussi, et ce que ça entraîne

| Défaut | Mesure (référence d'alors) | Incidence |
|---|---|---|
| Air de surface du nord, hors tropiques, trop froid | −5 à −8 K contre CIRA-86 et ERA5 | Groenland qui fond à l'Holocène, neige des calottes 2 à 5 fois trop faible, calottes de montagne là où il n'y en a pas, Laurentide qui ne naît pas au DMG. Cause présumée : transport océanique vers l'Arctique absent |
| Quaternaire trop faible | amplitude 3,8 K (Snyder 5,5–6,6) ; DMG −3 K (Tierney −6,1, Annan −4,5) ; calottes nord +1,7 Mkm² (ICE-6G +19) | Cycles glaciaires de l'orange trop plats |
| Phanérozoïque trop froid en bloc | δ −5,8 K ; plafond chaud vers 21 °C (Turonien −15 K, PETM −12 K) | Au CO₂ de PhanDA, aucun modèle publié n'atteint PhanDA non plus ; la nouvelle cyan (PhanDA 28 / Scotese 15 / Valdes 18 à l'Ordovicien) change la question |
| Nuages qui réfléchissent trop, compensés | effet SW −54,5 contre −45,8 W/m² (CERES) ; OLR ciel clair −7 W/m² | Climat actuel juste par compensation : sensibilité aux autres époques douteuse |
| Banquise trop étendue | N mars 21,3 / sept. 12,4 contre 15,4 / 6,4 Mkm² (NSIDC) ; S 21,9 contre 18,5 | Albédo polaire trop fort ; océan Austral trop froid vers 58–64° S ; pli de banquise vers −58° (résolution des cellules) |
| Neige des terres de l'hémisphère nord | janvier 55,6 contre ≈ 47,2 Mkm², août 0,33 contre ≈ 2,7 (Rutgers, Groenland compris) | Trop de neige l'hiver, trop peu l'été (trouvé par r148 MN, défaut ancien) |
| Antarctique | glace posée 12,45 contre 12,3 Mkm², mais eau comptée deux fois et plateau ouvert couvert avant les bassins intérieurs | Juste aujourd'hui, peu fiable aux autres époques ; table PALEOGEO à régénérer depuis PaleoDEM |
| Chaîne contre frise en 2000 | chaîne 13,81 °C, frise 14,3 | Océan profond pas à l'équilibre, calottes mal placées dans la chaîne |
| Plateau de tolérance de la stratosphère | marche de 3e-3 W/m² à ±0,03 K de l'équilibre (STRATO_EVAL_TOL_K = 0,05 K) | Erreur bornée (≈ 0,002 K de T̄) ; la retirer coûte un paramètre ou des transferts |
| Validateur (ancien χ²) | 🦠 → 2025 χ²_ν 2,19 (critère 1,5) | Le χ² lui-même est à refaire (poids, plancher 0,5 K, densité des clics) : ce chiffre ne vaut plus |

## 2. Lois au registre, testées, non intégrées (patchs dans _sondes/)

| Round | Loi | Patch | Pourquoi pas intégrée |
|---|---|---|---|
| r142 SR | socle de l'Antarctique (2ᵉ racine = artefact de socle) | r142_SR.patch | à intégrer en lot avec la table PALEOGEO régénérée depuis PaleoDEM |
| r143 AC | — (voir AVANCEMENT_AUDIT r143) | r143_AC.patch | registre |
| r144 PF | banquise continue (pli à −58°) | r144_PF.patch, r144_PF_un.patch ; porté au moteur du 8 décembre : r149_PF_porte.patch | bloquée par l'air de surface HN / océan Austral trop froid ; supprime la bistabilité du § 7 (test direct du 8 décembre) |
| r145 NF | neige des calottes à référence fixe | r145_NF.patch | DMG −4,1 K et calottes nord +12 Mkm², mais casse les boules de neige et pose de la glace en climat de serre ; à mettre en lot avec l'air arctique (MN, intégré, lui retire déjà son pli) |
| r147 SM | socle de l'Antarctique, suite | r147_SM.patch, r147_SM_avecSR.patch | idem SR |

Données déjà téléchargées pour ces lots : `_donnees_brutes/oisst_v2_ltm/` (SST et glace de mer 1991–2020) et
`_donnees_brutes/paleodem_2018/` (109 cartes).

## 3. Validations directes à ajouter (idée de l'utilisateur, 2026-12-06)

Le moteur calcule un PROFIL vertical et un bilan radiatif : on peut le juger sur ce qu'un satellite mesure directement, sans
la définition ambiguë de la « température moyenne à 2 m ».

- **Troposphère, MSU/AMSU (UAH, RSS, NOAA STAR ; 1979 →)** : appliquer au profil du moteur les fonctions de poids publiées
  des canaux TLT / TMT / TLS, et comparer la température de brillance ET sa pente. Réserve : UAH et RSS ont divergé (dérive
  d'orbite) — leur écart est le σ.
- **Rayonnement sortant, CERES EBAF (2000 →)** : OLR et SW réfléchi absolus (étalonnage ±1–2 W/m²), donc la température
  d'émission T_e = (OLR/σ)^¼ ≈ 255 K, mesurée sans définition à choisir.
- **Peau de surface, AIRS/MODIS (2002 →)** : niveau absolu de la peau, ciel clair ; à comparer à la peau du moteur, pas à
  l'air à 2 m.

## 4. Rejugé sur la nouvelle cyan (8 décembre)

Chaîne r148 jouée sur les 109 clics de la nouvelle cyan, jugée par le critère (`CHI2.md`, `CO2/scripts/cyan/critere/`) :
score 11,71, décalage de niveau δ = +0,41 °C, 17 clics hors bande sur 138, aucune porte fermée (détail :
`COMPTE_RENDU_CYAN_CRITERE_2026-12-08.md`). Chaque ligne du § 1, relue contre ce résultat :

| Défaut du § 1 | Ce que dit la nouvelle cyan | Suite |
|---|---|---|
| Air de surface du nord trop froid | Non jugé par la cyan (grandeur interne). Son incidence, le Quaternaire, ne sort plus de la bande | Aucun clic hors bande ne l'exige ; reste au registre |
| Quaternaire trop faible | Amplitude glaciaire −2,7 °C pour −5,2 au centre, mais la bande permet −7,7 à −2,4 : dedans, de justesse. Segment 0,20 ; trois clics trop chauds de 0,1 à 0,8 °C (2,07 Ma, 1,66 Ma, 874 ka) | N'est plus un échec au sens du critère ; reste un diagnostic (pente 5,6 K par doublement pour 9,3) |
| Phanérozoïque trop froid en bloc (δ −5,8 K) | Disparu comme défaut de bloc : la bande couvre PhanDA et Scotese, le segment 541–66 Ma vaut 0,06 (un clic hors bande, 308 Ma, de 0,8 °C). Le défaut s'est concentré sur le **Paléogène** : 6 clics sur 10 sous la bande (63,65 à 51,5 Ma et 34,4 Ma), 55,45 Ma à 3,4 °C dessous ; pente 3,5 K par doublement pour 7,2 | Premier défaut du modèle au sens du critère (5,84 points sur 11,71) |
| Nuages qui réfléchissent trop, compensés | Non jugé par la cyan. La sensibilité aux climats chauds, elle, l'est : c'est le Paléogène ci-dessus | Candidat pour la cause du Paléogène ; à établir avant d'agir |
| Banquise trop étendue ; neige des terres du nord | Non jugés par la cyan | Aucun clic hors bande ne les exige ; registre |
| Antarctique | Le clic de la transition Éocène–Oligocène (34,4 Ma) est 0,2 °C sous la bande (pénalité 0,04) | Négligeable au critère ; registre |
| Chaîne contre frise en 2000 | Chaîne 13,79 °C en 2000 pour 14,16 : c'est le décalage δ = +0,41, dans l'ambiguïté de niveau déclarée (±0,5), compté 1,37 dans le score ; 2025 reste 0,15 °C sous la bande après décalage | Réglable par les jauges (niveau) |
| Plateau de tolérance de la stratosphère | Non jugé ; la tolérance du solveur pèse sur la porte 4 (±0,003 à ±0,012 W/m² pour une marge de 0,0045) | Inchangé |
| Validateur (ancien χ²) | Remplacé par le critère (portes + score) | Clos |

Ce qui reste hors bande et pèse : le Paléogène (5,84), les clics « hysteresis » de 652 et 645 Ma (3,66 ; CO₂ de scénario,
scénario et physique non départagés), le niveau (δ : 1,37 ; instrumental 0,29 × 2). Le reste vaut moins de 0,3.

Ordre retenu (DECISION_2026-12-06 § 0, physique figée) : d'abord le réglage des 9 jauges de flou sur ce critère
(`CO2/scripts/reglage/`), qui peut reprendre le niveau et une part du Paléogène ; les lois du § 2 restent au registre.

## 5. Résolution numérique de la chaîne (mesuré le 8 décembre, chantier, pas de la physique)

La chaîne est déterministe et ne dépend pas de la machine : mêmes jauges, même script, M1 et M4 donnent 143 points
identiques. Mais un seul bit d'arrondi sur une jauge (exposant de l'ozone 0,18200000000000002 au lieu de 0,182) déplace
les points de 0,020 °C en moyenne quadratique, de 0,16 °C au plus (433,5 Ma), et le score de 0,14
(`REGLAGE_2026-12-06.md` § 2.1). Ce flou borne ce que le réglage peut distinguer (gain de score, colonnes de la
jacobienne), et ce qu'un changement de code sans effet physique (ordre d'une somme) fera bouger.

Une perturbation de 10⁻¹⁶ qui donne 0,02 °C ne peut pas venir d'une réponse linéaire : c'est une sensibilité à seuil.
Deux causes possibles, non vérifiées : (1) le solveur s'arrête à une tolérance, et le nombre d'itérations change pour un
bit ; (2) les cliquets de l'état porté d'un clic au suivant (calottes, banquise), qui basculent d'un côté ou de l'autre
d'un seuil. Les 142 clics portent ensuite l'écart. Resserrer la tolérance réduirait la première au prix du temps de calcul. C'est une
modification du moteur : pas pendant le réglage (moteur figé). À mesurer d'abord : où le premier écart naît (3,2 Ga) et
de combien une tolérance deux fois plus fine le réduit.

## 6. Ciel clair : moins d'eau, et pourtant moins d'infrarouge sortant (mesuré le 8 décembre, avant les nuages)

Sonde `controles.js`, 📱 à la température mesurée (14,26 °C), face à CERES EBAF (`REGLAGE_2026-12-06.md` § 2.2) :

| | CERES | modèle | écart |
|---|---|---|---|
| Eau précipitable | 24,70 kg/m² | 16,83 | −32 % |
| Infrarouge sortant, ciel clair | 266,85 W/m² | 261,17 | −5,68 |
| Infrarouge sortant, tous ciels | 240,10 | 233,04 | −7,06 |
| Effet solaire des nuages | −45,56 | −53,60 | −8,04 |

(Ces chiffres remplacent ceux du § 1 : effet solaire −54,5 contre −45,8, « ciel clair −7 ».)

Les deux premières lignes se contredisent : à surface égale, un air plus sec laisse sortir PLUS d'infrarouge, pas moins.
Le ciel clair du modèle retient donc davantage que ce que −5,7 W/m² laisse voir : l'eau manquante en cache une part, non
chiffrée. C'est le maillon de plus faible crédence, et il passe avant les nuages : la compensation « nuages qui renvoient
8 W/m² de trop / infrarouge qui en laisse sortir 7 de moins » peut n'en être que la conséquence.

Causes possibles, aucune vérifiée :
- profil de température : gradient, stratosphère trop froide (déjà relevé le 30 novembre : infrarouge sortant à T observée
  −9 W/m²) ;
- spectre : infrarouge lointain coupé à 100 µm (relevé à la validation du 6 novembre ; à revérifier dans le code actuel),
  continuum de la vapeur, recouvrement CO₂ / H₂O ;
- vapeur répartie trop haut ;
- une colonne unique à la température moyenne du globe, comparée à la moyenne CERES d'un globe où T varie (la moyenne de
  T⁴ dépasse la puissance quatrième de la moyenne).

Tests directs à faire avant tout changement : le même profil avec l'eau précipitable mesurée ; l'infrarouge sortant par bande
spectrale contre une référence raie par raie (la sonde `rtmip_mls.js` existe) ; la part au-delà de 100 µm.

## 7. Le réchauffement industriel du modèle contient un saut de banquise (mesuré le 8 décembre, pendant le réglage)

Sur les 16 chaînes complètes du réglage (cache de `reglage.py`), le réchauffement de 1875 à 2000 ne prend que deux valeurs,
selon la température de 1875 :

| Température du clic 1875 | chaînes | 1875 → 2000 | 2000 → 2025 | chaleur stockée en 2000 | − 1900 → 1750 |
|---|---|---|---|---|---|
| 13,04 à 13,38 °C | 12 | +0,69 à +0,76 °C | +0,51 à +0,54 | 0,26 à 0,29 W/m² | +0,34 à +0,42 °C |
| 13,89 à 13,99 °C | 3 | +0,42 à +0,47 °C | +0,51 à +0,61 | 0,16 à 0,18 W/m² | +0,63 à +0,67 °C |
| 14,23 °C (déjà 13,84 °C en − 1900) | 1 | +0,46 °C | +0,60 | 0,17 W/m² | +0,38 °C |

Un saut de +0,3 °C se place dans le clic où la température moyenne traverse 13,4 – 13,9 °C : entre 1875 et 2000 quand le
préindustriel est froid, avant 1750 quand il est plus chaud. Sans lui, le modèle réchauffe de 0,42 à 0,47 °C de 1875 à 2000.

Cause trouvée par sonde directe (🚂 en frise, surface imposée de 12,8 à 14,6 °C par pas de 0,15 ; jauges du pas 1) : la
**banquise saisonnière de la zone tempérée sud** (`saisons.S_mid.glace`, bande 9) vaut 3,9 % — 3,6 % — 3,1 % de la zone
à 13,25 — 13,40 — 13,55 °C (épaisseur 0,25 — 0,21 — 0,17 m), puis exactement 0 à 13,70 °C et au-delà. L'albédo de surface
de la zone passe de 0,1233 à 0,1180, l'absorbé gagne 0,21 W/m² de plus que la pente régulière, et le bilan au sommet n'est
plus monotone (0,125 → 0,229 → 0,067 W/m² à 13,55 — 13,70 — 13,85 °C). Tout le reste varie continûment.

Ce que ça entraîne :
- la porte 3 (réchauffement industriel, 0,93 – 1,33 K pour 1,13 ± 0,10 sur la cyan) ne passe au réglage actuel (1,07 – 1,10 K)
  que parce que ce saut tombe entre 1875 et 2000. Dès que le préindustriel dépasse ≈ 13,6 °C, le modèle donne 0,74 à
  0,85 K et la porte ferme : c'est ce qui borne le réglage du niveau (REGLAGE § 2.3) ;
- la chaleur stockée (porte 4) suit le même saut : 0,28 W/m² en 2000 avec lui, 0,17 sans ;
- la réponse régulière du modèle sur 1875 → 2025 (≈ 1,0 °C, dont 0,5 – 0,6 sur 2000 → 2025) est donc plus faible que la
  cyan de 1875 à 2000 ; la banquise réelle recule continûment, le modèle la perd d'un coup dans une bande.

Sonde fine (même état, pas de 0,02 °C de 13,50 à 13,72 °C, montée puis descente) : **ce n'est pas une marche, c'est une
bistabilité**.
- À la montée, la glace de la zone décroît régulièrement (3,30 % à 13,50 °C, 2,77 % et 0,14 m à 13,62 °C), puis vaut 0 à
  13,64 °C ; la banquise polaire sud perd 1,7 point au même pas (74,8 → 73,0 %).
- À la descente, elle ne revient pas : toujours 0 à 13,50 °C. À la même température, les deux branches diffèrent de
  0,27 W/m² au sommet (0,16 contre 0,43 W/m² à 13,50 °C), soit ≈ 0,3 °C.
- Le calcul part de la solution précédente : la branche suivie dépend donc de l'histoire. C'est un cliquet au sens du § 5,
  et le défaut déjà noté le 25 novembre (C50 : branche chaude trop fragile, banquise à deux modes par bande). Le registre
  porte une loi de banquise continue (§ 2, r144 PF) : son effet sur cette bistabilité est à tester seul, par cette même sonde.

Sonde large aller-retour (12,5 → 14,6 → 12,5 °C par 0,15) : les deux branches ne diffèrent qu'à 13,55 °C ; à 13,40 °C la
glace est revenue. La fenêtre de bistabilité est donc étroite (entre 13,40 et 13,64 °C), mais c'est là que se trouve le
préindustriel du modèle.

**Mécanisme, lu dans le code** (`physics/saisons.js`, `physics/meridien.js` ; lecture par un agent, non rejouée par moi) :
- par latitude, la mer gèle si le minimum annuel de la mer LIBRE, pris au centre de la cellule, passe sous le point de
  gel ; sinon la glace vaut exactement 0 (`saisons.js` 586–611) ;
- dès qu'elle gèle, la part gelée remplace l'inertie de la couche de mélange par celle de la dalle (ligne 517) : le cycle
  annuel grandit, l'hiver refroidit, et la plus petite solution est déjà loin de 0 (~0,2) : une marche quasi verticale ;
- la boucle externe du bilan méridien (`meridien.js`, point fixe glace ↔ gradient) referme cette marche par l'albédo de la
  latitude et le profil ; elle part du profil laissé par le calcul précédent, d'où la mémoire de la branche. Le
  commentaire du code dit lui-même que ce point fixe a plusieurs solutions.
Le même code sert toutes les bandes et les deux hémisphères : toute latitude de mer dont l'hiver sans glace croise le point
de gel a cette marche. Déduit, non mesuré : la part respective de l'albédo local, du gradient et de la banquise polaire sud.

**Test direct de la loi du registre « banquise continue » (r144 PF)**, 8 décembre. Le patch ne s'appliquait plus au moteur
actuel (2 morceaux sur 6) ; il a été porté sur une copie (`_sondes/r149_PF_porte.patch`, 2 fichiers, +71 / −26 ; copie
supprimée après le test). Il remplace le test de gel au centre de la cellule par l'arc gelé de la cellule entière
(température répartie entre ses bords). Même sonde aller-retour, mêmes jauges (sorties : `_sondes/r149_PF_sonde_*.out`) :

| | moteur actuel | avec r144 PF porté |
|---|---|---|
| glace de la zone tempérée sud, 12,5 → 14,6 °C | 5,1 % → 3,1 % (13,55 °C) puis 0 | 5,1 % → 0,2 %, continûment |
| écart entre montée et descente | 0,26 W/m² à 13,55 °C | ≤ 0,001 W/m² partout |
| bilan au sommet contre la température | non monotone | monotone |
| équilibre de 🚂 en frise | 13,96 °C | 13,82 °C |

La loi supprime la bistabilité dans cette sonde. C'est un test direct, pas une intégration : rien n'a tourné en chaîne ;
le registre la notait « bloquée par l'air de surface HN / océan Austral trop froid » ; le patch divise par la largeur de
température de la cellule (profil plat → NaN, non vérifié sur les époques). À décider par l'utilisateur.

Non vérifié : la même bistabilité au nord et à d'autres températures (le code est commun ; la sonde n'a montré que celle-ci
entre 12,5 et 14,6 °C à l'état de 🚂). À sonder par la même méthode (aller-retour à surface imposée, sur une plage plus
large et à d'autres époques) quand la loi sera jugée.

Avant une intégration, la division par la largeur de température de la cellule : quand cette largeur tend vers 0, l'arc
gelé tend vers 0 ou 1 selon le côté du point de gel — c'est l'ancien test au centre, forme limite de la loi. Vérifier
d'abord si une cellule du moteur peut avoir une largeur nulle (pôle, zone à une bande, profil plat d'une boule de neige).
Si le cas n'existe pas : aucune garde (crash-first). S'il existe : écrire la forme limite, avec une largeur minimale
justifiée par la discrétisation, pas un « si largeur = 0 ».

## 8. Plantage : albédo de surface NaN à 639 Ma (trouvé le 8 décembre par le réglage)

Chaîne aux jauges CDNC_OCEAN_CM3 18,396 %, LWP_MER 36,732 %, les autres au départ : au clic suivant « hysteresis 1b 💫
(19,9 Ma écoulés) » (639,1 Ma, 12,39 °C), `[MERIDIEN] zone pol : albédo de surface Rg = NaN hors de [0, 1] à T̄ = 249,14 K`.
Le crash est voulu (crash-first) ; la cause du NaN n'est pas cherchée (calottes du pas, glace saisonnière ou leurs albédos,
d'après le message). Les chaînes voisines (LWP_MER 26,7 % et 36,4 %) passent ce clic.


## 9. Intégration des lois du registre : prête, non faite (9 décembre)

Demande relayée le 9 décembre par la session de relecture, citant l'utilisateur : intégrer les lois validées sans la banquise
continue, montrer le résultat dans le simulateur. Elle n'est pas arrivée par l'utilisateur lui-même dans la session du moteur :
le contrôle de permissions de cette session a refusé l'intégration. Deux lois avaient déjà été commitées (5263c8f, e1fe1b1) ;
elles sont annulées par deux commits inverses (ab37c58, ede9fd5) : le moteur est identique à 93d91a2 (diff vide). Rien n'est
intégré tant que l'utilisateur ne le confirme pas directement.

Ce qui est prêt, vérifié le 9 décembre sur le moteur actuel (les trois patchs s'appliquent ; aucun n'a été rejoué en chaîne
depuis son round) :

| Loi | Patch | Test direct de son round | Effet attendu |
|---|---|---|---|
| r142 SR, socle marin en hypsométrie commune | `r142_SR.patch` | racine unique de l'Antarctique depuis 8 départs, 📱 et 🪼 au millième | aire posée 13,24 Mkm² contre Bedmap2 12,30 |
| r143 AC, A de Glen d'Arrhenius | `r143_AC.patch` (contient SR) | racine unique, 📱 et 🪼 au millième | aire posée inchangée ; décharge 1 391 contre 2 163 Gt/an |
| r147 SM, socle marin sans son eau | `r147_SM_avecSR.patch` | 📱 au bit | avec SR, aire posée 14,86 Mkm² contre 12,30 |

Ordre : SR, puis AC (le fichier d'avant SR + `r143_AC.patch`), puis SM (une ligne dans `socleCouvert` et son commentaire),
un commit par loi. Après les trois : une chaîne pour savoir si un clic plante, aucune n'a été jouée.

Écartées :
- **r145 NF, neige à référence fixe** : sa chaîne plante aux clics ⛄ 💫 1 et 🏂 💫 1 (r146), et son réfutateur l'infirme
  (journal des échecs). Elle ne s'intègre pas seule.
- **r144 PF, banquise continue** : exclue par l'utilisateur, à rediscuter (§ 7).

Constats faits en passant, sans suite donnée :
- L'onglet Histoire trace l'ancienne cyan (`CO2/static/histoire/litterature.js`), alors que le critère juge contre la bande de
  la nouvelle (`CO2/scripts/cyan/`). Le panneau « accord à la cyan » le dit ; les clics hors bande portent la bande du critère.
- L'ancre `doc/equation.html#eq-calottes-ligne-echouage`, citée par `physics/calottes.js`, n'existe pas dans `doc/` (grep).
- La courbe de travail que portait `CO2/static/histoire/courbe_modele.js` (100 points depuis 🦕, engendrée le 5 décembre,
  jauge FROID 10) est gardée dans `_sondes/courbe_modele_travail_2026-12-05.js`.
