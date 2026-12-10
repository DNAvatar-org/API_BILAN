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

## 2. Lois au registre (patchs dans _sondes/) — état au 9 décembre

| Round | Loi | Patch | Pourquoi pas intégrée |
|---|---|---|---|
| r142 SR | socle de l'Antarctique (2ᵉ racine = artefact de socle) | r142_SR.patch | **intégrée le 9 décembre** (§ 9) ; la table PALEOGEO reste à régénérer depuis PaleoDEM |
| r143 AC | A de Glen d'Arrhenius | r143_AC.patch | **intégrée le 9 décembre** (§ 9) |
| r144 PF | banquise continue (pli à −58°) | r144_PF.patch, r144_PF_un.patch ; portage r149_PF_porte.patch | **intégrée le 9 décembre** (§ 9) ; la variante `un` (glace jointive des latitudes gelées toute l'année, 📱 −0,38 K) reste au registre |
| r145 NF | neige des calottes à référence fixe | r145_NF.patch | DMG −4,1 K et calottes nord +12 Mkm², mais casse les boules de neige et pose de la glace en climat de serre ; à mettre en lot avec l'air arctique (MN, intégré, lui retire déjà son pli) |
| r147 SM | socle de l'Antarctique, suite | r147_SM.patch, r147_SM_avecSR.patch | **intégrée le 9 décembre** (§ 9) |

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
- spectre : continuum de la vapeur, recouvrement CO₂ / H₂O (la coupure à 100 µm relevée le 6 novembre n'existe plus : la
  grille va jusqu'à 1 000 µm, `radiative/calculations.js` 1249–1252, vérifié le 9 décembre) ;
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


## 9. Intégration des lois du registre (9 décembre, sur la demande directe de l'utilisateur)

Le matin, une demande relayée par une autre session avait été refusée par le contrôle de permissions (deux commits annulés).
L'utilisateur l'a confirmée lui-même l'après-midi : « oui, intègre, puis commit », et « la priorité est de finir toutes les
intégrations prévues […] éliminer les compensations ». Fait, un commit par loi :

| Loi | Commit | Ce qu'elle change |
|---|---|---|
| r142 SR, socle marin en hypsométrie commune | 5261519 | une seule racine de l'Antarctique |
| r143 AC, A de Glen d'Arrhenius | 786ae6c | perte de glace à la mer au coefficient mesuré |
| r147 SM, socle marin sans son eau | e2de681 | la colonne d'eau n'est plus comptée deux fois |
| r144 PF, banquise continue (portage r149) | fe294ec | la mer d'une latitude ne gèle plus d'un coup : plus de bascule de banquise |

Mesuré le 9 décembre (jauges 17 / 45 / 70, mêmes 109 clics ; chaînes ⚫ → 2025 de 35 min sur le M4, courbes dans `_sondes/`) :

| | avant (r148) | + SR, AC, SM (r150) | + banquise continue (r151) |
|---|---|---|---|
| 📱 en frise | 14,31 °C | 14,31 (contrôles CERES identiques) | 14,28 (contrôles à 0,05 W/m² près) |
| Chaîne : 1875 / 2000 / 2025 | 13,02 / 13,79 / 14,32 °C | 12,90 / 13,46 / 14,17 | 12,98 / 13,54 / 14,17 |
| Score du critère ; niveau δ | 11,71 ; +0,41 | 14,12 ; +0,55 | 14,08 ; +0,55 |
| Porte 3, réchauffement 1875 → 2015 (1,13 ± 0,20) | 1,10 °C | 1,00 | 0,95 |
| Porte 4, chaleur stockée 2000 → 2025 (0,56 – 1,25 W/m²) | 0,565 (au bord) | 0,614 | 0,559 (au bord) |
| Cénozoïque / Précambrien / Quaternaire (pénalités) | 5,84 / 3,66 / 0,20 | 7,10 / 3,66 / 0,11 | 6,84 / 3,66 / 0,09 |
| Amplitude glaciaire (cyan −5,15 °C) | −2,7 | −2,76 | −2,92 |

Aucune des deux chaînes ne plante, aucun clic ne gèle hors glaciation datée. Lecture :
- les lois du socle refroidissent la chaîne de 0,3 à 0,5 °C au Quaternaire et de 0,3 °C en 2000 (Antarctique plus étendu :
  aire posée attendue 14,86 Mkm² pour 12,30 mesurés) ; l'écart chaîne / frise en 2000 passe de 0,5 à 0,8 °C ;
- avec la banquise continue, 1875 → 2000 vaut +0,56 °C et 2000 → 2025 +0,63 (sans elle : +0,56 et +0,71, chaleur stockée
  0,614 au lieu de 0,559 W/m²) ; l'écart sur le dernier clic (0,08 °C, 0,055 W/m²) est ce que la bascule y ajoutait
  (déduit de la comparaison des deux chaînes, non sondé). La porte 3 passe par la réponse régulière (0,95 °C), ce que le
  § 7 ne donnait pas pour acquis (0,74 à 0,85 attendus) ; la porte 4 revient au bord ;
- le score monte de 2,4 points : 1,1 par le niveau (δ), 1,0 par le Paléogène (55,45 Ma : 20,35 → 20,07 °C). C'est un pas de
  niveau, que les jauges reprennent (FROID a ≈ 1,5 K de marge côté chaud).

**Relecture contradictoire du même jour** (trois relecteurs, puis deux correcteurs relus) : le code intégré est identique aux
patchs testés. Deux fragilités des lois de calottes, présentes dans les patchs, sont corrigées (b28fde6) :
- `hypsometrieMarine` : une dernière borne sans aire (deux bas de boîte à un arrondi près) donnait 0 / 0 au point le plus profond
  de la mer, sur 4 cartes de la table (S_pol 505 Ma, S_trop 325 Ma, N_mid 20 et 425 Ma) ; aucun clic actuel n'y tombait ;
- `glenMoyen` : la surface n'était pas bornée au point de fusion, l'Arrhenius était extrapolé (flux de Schoof ×1,4 à +5 °C).
Chaîne rejouée (r152, `_sondes/r152_courbe.js`, celle de l'onglet Histoire) : 80 points sur 143 bougent, de 0,17 °C au plus
(Quaternaire plus froid, la glace perd moins à la mer), rms 0,04 °C ; 2025 : 14,17 °C ; 1875 → 2015 : 0,94 °C ; chaleur stockée
0,556 W/m² (au bord) ; score 14,18, δ +0,56 ; contrôles CERES de 📱 identiques.

Laissé par la relecture, sans effet mesuré sur les clics :
- `geleCellule` / `froidCellule` (physics/saisons.js) : différence seconde divisée par L·W, mal conditionnée quand l'amplitude du
  cycle ou l'écart W de la cellule tombe sous ~1e-9 K (part gelée fausse de 1e-6 à 1e-2) ; W = 0 exact donne NaN, qui plante
  plus loin dans MERIDIEN. Forme bien conditionnée proposée par le relecteur (égale à 6e-9 près), non intégrée : elle change
  les bits de la chaîne pour rien de mesurable.
- 36 cellules marines de demi-largeur nulle : leur aire est étalée jusqu'à la borne suivante (1 à 7 m d'écart, ≤ 0,7 % de la bande).
- `demo/parametres.html` ne se régénère plus (`CO2/scripts/params_doc/generate.py` sort en erreur sur son contrôle d'unités :
  clés absentes de UNITE_1, `EARTH.HR_BANQUISE` sans unité, dix `CLOUD_SW.*` lues mais non définies) ; trois formules corrigées à la main.
- Le manteau neigeux des terres n'a pas de carte dans `doc/equation.html` ; Roesch et al. 2001 n'a pas de fiche ; les valeurs
  📱 citées par les cartes de la glace (neige, albédos, parts de l'année) ne sont pas remesurées.
- La cyan gravée commence à 4,6 Ga : les quatre clics ⚫ (5,0 à 4,7 Ga) n'ont pas de trait dessous, alors que le critère en
  juge trois. Graver les ancres plus vieilles que la grille change l'empreinte : décision de l'utilisateur (`--refiger`).
- La fourchette `tC` du banc et la graine de ⚫ viennent de `litterature.js`, pas de la cyan figée ; la graine des autres
  époques est l'arrivée de la chaîne de clics (`config/etats_chaine.js`, § 12).

La chaîne r151 a été jouée sur une copie (e2de681 + `r149_PF_porte.patch`) ; le commit fe294ec en retire le code inutilisé
(champ `un`, somme `sP`) : identique au bit sur 🚂 et 🪼 en frise (température, albédo, glace des six bandes).

Écartée, avec sa raison mesurée : **r145 NF, neige à référence fixe** — sa chaîne (r146) plante aux clics ⛄ 💫 1 et
🏂 💫 1 et pose 8 à 11 Mkm² de calotte nord en climat de serre (🦕, 🦤, 🐊) ; elle demande d'abord l'air de surface du
nord (§ 1, première ligne), qui n'a pas de loi.

Constats faits en passant :
- L'ancre `doc/equation.html#eq-calottes-ligne-echouage`, citée par `physics/calottes.js`, n'existe pas dans `doc/` (grep).
- La courbe de travail que portait `CO2/static/histoire/courbe_modele.js` (100 points depuis 🦕, 5 décembre, jauge FROID 10)
  est gardée dans `_sondes/courbe_modele_travail_2026-12-05.js`.
- La cyan est figée (`CO2/scripts/cyan/SOURCES.md`, en-tête) ; l'onglet Histoire la trace, avec l'orange du moteur actuel et,
  en fin, les deux chaînes d'avant (`CO2/scripts/histoire/variantes_page.js`).


## 10. État des lieux des compensations (9 décembre, après la demande directe de l'utilisateur)

Demande : finir les intégrations prévues, éliminer les compensations en priorité, laisser les calages qui ne déplacent presque
pas la température. Quatre lecteurs et quatre réfutateurs ont relu le code et le journal (lecture seule ; rapports :
`_sondes/r150_etat_des_lieux.json`). Ce qui en sort, vérifié par les réfutateurs dans le code et les sorties de sondes :

### 10.1 La compensation principale n'a aucun correctif prêt

À surface imposée (14,26 °C) : lumière réfléchie +8,2 W/m² (toute par les nuages), infrarouge sortant −7,1 W/m² (ciel clair
−5,7, nuages +1,5). Aujourd'hui n'est juste que par cette annulation.

| Côté | Ce qui est établi | Ce qui a été essayé | Ce qui manque |
|---|---|---|---|
| Nuages, solaire | l'excès est tropical (+11,5 W/m² aux tropiques, +3,6 aux latitudes moyennes, −1,6 aux pôles) et vient des nuages bas ; vus d'en haut ils sont trop nombreux (0,30 pour 0,23) et tous les étages trop épais ; la diffusion de Rayleigh manque dans les colonnes nuageuses (+4,15 W/m² mesurés) : l'excès réel est d'environ 12 | Rayleigh seul : 📱 9,6 à 10,8 °C et 482 Ma gèle ; nuages minces seuls : 17,7 °C ; les deux ensemble (r123) : −54,45 → −54,70, rien ne ferme ; facteur commun sur l'eau : calage, interdit ; six essais par zone ISCCP : une époque gèle à chaque fois | une loi d'état de l'épaisseur des nuages bas tropicaux, ou une climatologie mesurée de leur eau (MAC-LWP, Elsaesser 2017 : non téléchargée) |
| Ciel clair, infrarouge | le transfert est à ≈ 1 W/m² du raie par raie à profil imposé : ce n'est pas l'opacité ; le défaut est le PROFIL de température (stratosphère trop froide : +2,0 à +3,4 W/m² ; basse troposphère hors tropiques trop froide de 3 à 6,6 K) | neuf rounds sur la stratosphère (point froid, couche de transition, Brewer-Dobson, proche infrarouge) : aucun ne passe ; repère de Manabe & Wetherald : assèchement, rejeté ; infrarouge corrigé seul : 📱 en boule de neige | une loi du profil ; substituer un profil mesuré (AFGL, CIRA) serait un calage par table |
| Eau précipitable | **ce n'est pas un défaut du transfert** : 16,8 kg/m² est la colonne à la température MOYENNE du globe, comparée à la moyenne de l'eau d'un globe où T varie (saturation convexe) ; la somme des trois zones du moteur donne 21,3 (−14 %), avec les saisons ≈ 22,6 à 22,9 ; le reste vient du même profil trop froid hors tropiques. La référence 24,7 est la réanalyse ERA-40 (± 2), pas CERES | vapeur des zones dans la colonne unique (r80) : +7,4 K ; infrarouge par zone (r81) : +0,3 W/m² pour un calcul ×3 | rien à intégrer ; la ligne « eau » du contrôle compare deux grandeurs différentes |
| Échantillonnage spectral (2 000 points) | accord fortuit à ±1 W/m² sur profils mesurés ; stratosphère haute 248 K contre 267 K à 6 000 points | hybride stratosphère 6 000 / reste 2 000 points : infrarouge de ciel clair +0,96 W/m², 📱 −1,3 K, seul correctif mesuré qui réduit les deux côtés | son coût : ×1,7 en régime établi, ×2,2 au premier clic (chaîne de 35 min → 1 h à 1 h 15) |

Les deux côtés doivent entrer ensemble (chacun seul gèle ou surchauffe aujourd'hui, et la jauge FROID n'a que ≈ 1,5 K de
marge côté chaud). Aucun lot complet n'existe. Les 9 jauges ne peuvent pas la fermer : toute la plage de l'eau marine reprend
≈ 2,3 W/m² sur 8.

### 10.2 Ce qui était prêt et éliminait une compensation

- **Banquise continue (r144 PF portée)** : INTÉGRÉE le 9 décembre (fe294ec, § 9). Elle lève la bascule de banquise qui
  tenait le réchauffement industriel (§ 7) : la porte 3 passe maintenant par la réponse régulière du modèle.

### 10.3 Classement des autres points (ne plus s'en occuper sauf mention)

- Moins de 0,2 K aujourd'hui, à laisser : configs frontière (Sturtien, CO₂ « choisi en regardant »), obliquité de l'Archéen,
  glace sale, pas du solveur, première eau, effusivité du sol, température d'enclume, tolérance de la stratosphère, vent de
  fond, couche catabatique, exposant de l'ozone. Les clics de 652 et 645 Ma (3,66 points du score) relèvent des conditions
  initiales : à voir avec la courbe par époque.
- Paramètres à fort levier posés à une valeur (f_ad 0,3 ; gouttes continentales 200 cm⁻³ ; glace des nuages 30 µm « de
  mémoire » ; océan profond ; transport océanique sur la table de Trenberth & Caron) : aucun n'est une compensation en soi ;
  ne pas en faire des jauges (f_ad a 6,5 K de levier : ce serait le nouveau bouton).
- Le gain de f_ad sur l'effet solaire des nuages (−57,4 → −49,1) a été repris par le recalage de la jauge FROID (−53,6
  aujourd'hui) : chaque loi qui retire une part de la compensation est rattrapée par la jauge. Indicateur à suivre : la
  position de FROID dans sa plage.
- Sources citées par le code sans fiche dans `doc/BIBLIOGRAPHIE.html` : MAC-LWP, Mlawer 1997, Burnet & Brenguier 2007,
  Dong 2005, Leahy 2012, Shonk 2010 ; les valeurs CERES, NSIDC et Bedmap2 sont recopiées d'articles
  (`data/controles_mesures.js`), aucun fichier dans `_donnees_brutes/`.


## 11. Réponse transitoire trop faible, et la fenêtre 13,4–13,6 °C (mesuré le 9 décembre par l'évaluation des jauges)

Détail et tableaux : `REGLAGE_2026-12-06.md` § 3. Jauges posées : FROID 23, CHAUD 45, SUBTIL 60 (niveau sur la cyan, δ −0,06).

- **Le défaut que les jauges ne règlent pas.** Dans toutes les positions des jauges (24 jeux joués en chaîne complète), le
  modèle gagne 0,55 à 0,64 °C de 2000 à 2025 pour 0,70 à 0,90 sur la cyan ; au-dessus de la bosse il gagne 0,84 à 0,96 °C de
  1875 à 2015 pour 1,13 ± 0,10 et stocke 0,49 à 0,53 W/m² pour 0,56 à 1,25 mesurés. Un seul défaut : la réponse
  transitoire est trop faible d'environ un quart. Leviers physiques non essayés : l'océan (capacité de la couche de
  mélange C₀, échange profond γ), la sensibilité du ciel clair (§ 6), le forçage des aérosols (l'exposant du sulfate à sa
  borne basse 0,11 ajouterait de l'ordre de 0,2 à 0,4 °C au réchauffement industriel, par règle de trois sur un seul pas :
  +0,026 °C pour −10 % à FROID 23, +0,064 pour −10 % à FROID 17 — la réponse n'est pas linéaire, à mesurer en chaîne).
- **La fenêtre.** Aucune chaîne pas à pas (🐾) n'a son préindustriel entre 13,37 et 13,62 °C (la chaîne du saut 🦘 s'y tient,
  13,54 °C en 1875 : c'est l'histoire des glaces qui décide du côté) : la pente du bilan net y tombe à
  −0,5 W/m²/K (contre −0,8 autour) quand la banquise saisonnière des latitudes moyennes sud recule. La bande de la cyan en
  1875 (13,33–13,61 °C) est cette fenêtre. Le réchauffement industriel fait une bosse selon le niveau : 0,88–0,98 °C dans les
  chaînes les plus froides (1875 à 12,88–13,06), 1,03–1,19 quand 1875 est entre 12,97 et 13,36, 0,84–0,96 quand 1875 est
  à 13,63 ou plus ; un point de jauge fait changer de régime (REGLAGE § 3.2). À vérifier contre NSIDC : la banquise des latitudes moyennes sud du modèle (aux jauges
  posées : 2,3 % de la bande en 1875, 0,03 % en 2025) et sa perte de 1875 à 2025.
- **Le nord.** Calotte des latitudes moyennes nord au dernier maximum glaciaire : 0,0005 à 0,0128 de la bande selon les
  jauges (0,05 à 1,2 Mkm², pour plus de 10 Mkm² reconstruits — ordre de grandeur à sourcer) ; elle grandit ensuite pendant
  l'Holocène au lieu de fondre. L'amplitude glaciaire reste à −2,6 à −3,0 °C pour −5,15 dans toutes les chaînes.
- **Couche catabatique** : +10 % refroidit 1875–2025 de 0,10 °C, à l'inverse de son groupe CHAUD (une chaîne ; à confirmer).
- **Températures des chaînes gardées à 0,01 °C** (`CO2/static/histoire/point_modele.js`) : les portes ne se lisent pas à mieux.

## 12. Restes du calage de la courbe par époque (10 décembre, `REGLAGE_2026-12-06.md` § 4)

- **🦠 : clic frise 0,42 °C sous la chaîne.** Cause non identifiée : même intérieur ; la chaîne arrive par le chaud
  (🔥, 878 K), le clic frise part de la graine. Piste à vérifier : les limites de grille verticale enregistrées dans l'état
  d'arrivée (📏🫧🛩 13,4 km, 📏🫧🧿 220 km : 465 K) contre 8,2 et 140 km au clic frise — remises à chaque évaluation, donc a
  priori un reste d'affichage. Sorties de boule de neige 1b et 1c : +0,25 °C
  (la chaîne arrive par le froid). Un état qui dépend du chemin du calcul n'est pas un équilibre unique : à comprendre.
- **Contrôles des calottes publiés** (`doc/equation.html`, `data/episteme.js`) : mesurés sur les calottes de la config ; à
  remesurer sur l'état initial des époques (validation finale des équations).
- **Clics qui suivent un clic frise, de 🐊 à 🚂 : jusqu'à 0,2 °C de la chaîne.** Le clic frise recalcule l'époque et retombe
  à 0,02–0,08 °C de l'arrivée ; les états voisins de la banquise (§ 11) amplifient. Un recalcul de 🚂 sans rien changer passe
  de 13,64 à 13,70 °C : le calcul n'y est pas idempotent.
- **L'état initial ne suit pas les jauges** : `config/etats_chaine.js` vaut pour 23 / 45 / 60. Un clic frise sous d'autres
  jauges part de l'arrivée de cette chaîne-là (avant : de la courbe cyan et des calottes de la config, qui ne les suivaient
  pas non plus). Le fichier porte ses jauges en commentaire, sans contrôle à l'exécution.
- **`CO2/scripts/params_doc/generate.py` refuse d'écrire** `demo/parametres.html` (contrôles d'unité : 🌊〰️, 📐☀️🫧🛩, 🛡,
  EARTH.HR_BANQUISE, clés CLOUD_SW lues dans les jauges) : la page a été reportée à la main pour les clés changées.

