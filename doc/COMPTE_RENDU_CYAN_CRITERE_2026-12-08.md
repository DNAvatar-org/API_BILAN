# Compte rendu — nouvelle cyan, clics, critère d'accord (2026-12-06 → 2026-12-08)

Pour l'utilisateur, à lire au retour. Tout ce qui est marqué **à confirmer** a été décidé en votre absence, sur
délégation rapportée par l'autre session (« décidez seuls ») : rien de tout cela n'est acquis, tout est réversible.
Le moteur n'a pas été touché : ni physique, ni barycentre, ni réglage.

## 1. Ce qui est fait

| Objet | Où | État |
|---|---|---|
| Courbe de référence (« nouvelle cyan ») | `CO2/scripts/cyan/` (page, `SOURCES.md`, `FORMAT.md`) | 53 séries, 26 votent en 15 groupes ; 8 725 dates dont 101 raccords ; relue par cinq tours de relecteurs adverses, dont un recalcul indépendant de toute la courbe depuis les règles écrites (0 écart) ; le dernier tour a relu les corrections elles-mêmes (raccords recalculés à part : 0 écart sur les 101) |
| Clics des époques | `API_BILAN/config/clics_cyan.js` | 109 clics régénérés sur la nouvelle cyan (111 avant) ; deux lectures indépendantes de la règle redonnent les mêmes |
| Critère d'accord (portes + score) | `API_BILAN/doc/CHI2.md`, `CO2/scripts/cyan/critere/` | Écrit, relu trois fois par des relecteurs adverses (calcul indépendant du score : mêmes 140 pénalités sur r141), corrigé après chaque tour ; `node CO2/scripts/cyan/critere/critere.js <chaîne>` |
| Chaîne du modèle sur les 109 clics | `_sondes/r148_cyan109_courbe.js` | Jouée UNE fois le 8 décembre (44 min, M1), moteur r148 inchangé, barycentres 17 / 45 / 70 : complète, 142 clics, tous convergés, aucun gel hors de la cyan |

Ce qui n'a PAS changé : l'interface affiche toujours l'ancienne cyan (`CO2/histoire.html`, graines et fourchettes de
`configTimeline.js`). La nouvelle n'est visible que dans sa page (`CO2/scripts/cyan/page/`).

## 2. Décisions à confirmer

### 2.1 Sur la cyan (détail et mesures : `CO2/scripts/cyan/SOURCES.md` § 5)

| # | Décision | Ce que ça change sur la courbe | Autre choix possible |
|---|---|---|---|
| C1 | CENOGRID (notre conversion du δ18O de Westerhold) vote avec Hansen, niveau calé sur sa moyenne 0–5 ka | Bande du Pliocène 3,4 → 4,3 °C de large ; saut à 5 Ma +1,8 → +0,8 °C | Ne pas la faire voter ; autre fenêtre de calage (0–8 ka : +0,8 °C) |
| C2 | Bandes de PhanDA = percentiles 16 et 84 % publiés | — | — |
| C3 | PhanDA interpolée entre milieux d'étage (pas en paliers d'étage) | La médiane publiée de six étages sort de la bande à 95 dates (dont 17 avec tout le 16–84 % dehors) | Paliers d'étage : 9 sauts de plus de 1 °C au Cénozoïque au lieu de 3, bande plus large |
| C4 | Paliers d'Inglis 2020 aux bornes publiées (57–56 Ma, 53,3–49,1 Ma) | Son σ est prêté à Hansen, CENOGRID, Scotese sur 105 dates : bas de bande 1,2 à 3,2 °C plus bas | Un vote à une seule date par intervalle |
| C5 | Hiver d'impact K/Pg de Scotese (66 Ma, 8,4 °C) sorti du vote | Le bas de bande remonte à 66 Ma (21,6 °C) : le clic du modèle (20,6 °C sur la nouvelle chaîne) y passe de « dans la bande » à 1,1 °C dessous | Le laisser voter (il s'étalait sur 28 dates) |
| C6 | PETM : tranche de PhanDA en palier sur 55,7–56 Ma ; Tierney 2022 à 56,1 Ma (date posée par le projet) | Pic de la cyan à 30,7–30,9 °C, bande 20,8–36,8 | — |
| C7 | Le bord d'un palier vote jusqu'à un demi-pas de grille dehors | Sans cela la boule de neige du Marinoen disparaît de la grille ; la cyan est gelée à 640 Ma, 1 Ma avant l'entrée publiée | Ajouter les dates des contraintes à la grille |
| C8 | Deux lignes de même date : la seconde vote ; égale distance de deux dates : la plus ancienne | Sortie du Marinoen (40/50/60 °C) à 635 Ma ; la sortie du Sturtien (659 Ma) ne tombe sur aucune date de grille | — |
| C9 | `catling_zahnle2020_glaciations` devient un repère local (ne vote plus) | 15 groupes votants | — |
| C10 | Raccord (là où personne ne vote) appuyé aussi sur les lignes des sources que la grille ne voit pas | De 4 600 à 4 515 Ma la courbe tracée lit −78 °C (corps noir d'avant l'impact lunaire) au lieu de 2 550 °C ; 21 dates de raccord changent, aucune date où une source vote | — |

### 2.2 Sur les clics (détail : `CHI2.md` § 8, points 3 et 4)

| # | Décision | Ce que ça change | Autre choix possible |
|---|---|---|---|
| K1 | Règle lue sur la cyan à composition figée | L'entrée ou la sortie d'une source ne fait plus un clic | — |
| K2 | Lissage de 0,4 Ma avant le Quaternaire, aucun sur 🦣 | 🏔 : 2 clics au lieu de 52 (cycles orbitaux du Pliocène non suivis) | Suivre ces cycles : ≈ 50 clics de plus |
| K3 | Premier extremum d'une époque abandonné s'il est au niveau de ▶ | Pas de second clic au niveau de ▶, qui en est déjà un | — |
| K4 | Deux clics au PETM (55,85 et 55,45 Ma), CO₂ de la tranche PETM en palier (1 271 ppm) | 🐊 3 → 4 clics ; ces deux clics sont fragiles (ils tiennent à la largeur de la tranche et au lissage) | Aucun clic au PETM |
| K5 | O₂ de 🪼 réparti linéairement entre les clics | Le clic de 440,83 Ma n'existe plus ; le premier clic de 🪼 dure 95 Ma | — |
| K6 | Pas de clic dans 2011–2020 | La porte 3 lit modèle et cyan aux clics de 1875, 2000, 2025 | Ajouter un clic (touche la mécanique de 📱) |

### 2.3 Sur le critère (détail : `CHI2.md` §§ 8 et 9)

| # | Décision | Ce que ça change |
|---|---|---|
| X1 | Poids ×2 de l'instrumental dans le score | 1850–2025 pèse deux fois un autre segment |
| X2 | Porte 1 : 5 % du N effectif hors de 2σ, au moins un point toléré | Le verdict tient à un point près |
| X3 | σ emprunté : formule gardée, part du score qui en dépend affichée | Voir § 3 |
| X4 | Quaternaire : amplitude glaciaire et points au-dessus de 2σ affichés, sans vote | Le Quaternaire ne contraint presque pas (bande de 4 à 5 °C) |
| X5 | δ : alerte au-delà de 0,7 °C et sur la borne ±1,5 °C, sans fermer de porte | — |
| X6 | Bord d'une fenêtre datée : à un demi-pas de grille au plus d'une date publiée, le clic est comparé à sa date et à l'état voisin, deux états au plus | Les clics de 659,0 et 639,1 Ma sont jugés des deux côtés de la transition ; un clic gelé 4,9 Ma avant le Sturtien ferme la porte 2 |
| X7 | Porte 3 : cible = la cyan lue comme le modèle (1875, et 2015,5 interpolé entre 2000 et 2025), sur sa courbe LISSÉE (moyenne 1850–1900, droite 1995–2025) — lissage demandé par l'autre session | 1,13 ± 0,20 °C (1,18 aux années isolées, 1,10 entre moyennes de périodes) |
| X8 | Porte 4 : −`ocean` du clic de 2025 contre les inventaires de chaleur 2005–2025 (0,56 à 1,25 W/m²), sans la géothermie | Avec la géothermie (0,05 W/m²) le modèle serait à 0,51 : hors de l'enveloppe |
| X9 | Porte 2 : un point gelé là où aucune voix ne vote ferme la porte | — |

## 3. Le critère sur la chaîne jouée sur les 109 clics

`node CO2/scripts/cyan/critere/critere.js _sondes/r148_cyan109_courbe.js` — 138 clics jugés (5 exclus : la frise ⚫, trois
clics de l'Hadéen à un pas d'un raccord, un clic sans voix à 4 031 Ma).

**Verdict : aucune porte ne ferme ; une porte n'est pas évaluable.** Le modèle n'est donc pas encore déclaré
« compatible ».

| Porte | Résultat | Marge |
|---|---|---|
| 1. Points au-delà de 2σ | ✅ 3 pour 5 tolérés (N effectif 116 pour 138 points) | 2 points |
| 2. Boules de neige datées | ⬜ non évaluable : Sturtien 2/2 et Marinoen 2/2 clics gelés, aucun gel ailleurs, mais **la chaîne n'a aucun clic dans la glaciation de Makganyene** (2,46–2,426 Ga) | — |
| 3. Réchauffement industriel | ✅ modèle 1,10 °C pour 1,13 ± 0,20 °C | 0,17 °C |
| 4. Chaleur prise par l'océan (clic 2000 → 2025) | ✅ modèle 0,5645 W/m² pour 0,56 à 1,25 | **0,005 W/m² : au ras du bord bas** |

**Décalage de niveau δ = +0,41 °C** : le modèle est 0,4 °C sous les séries ancrées sur ERA5 (1875 : 13,02 °C pour
13,46 ; 2000 : 13,79 pour 14,16 ; 2025 : 14,32 pour 14,94). C'est dans l'ambiguïté de niveau déclarée (±0,5 °C), et
compté 1,37 dans le score.

**Score 11,71** (19,39 sans décalage). Par segment :

| Segment | Clics | Pénalité | Ce qui la fait |
|---|---|---|---|
| Instrumental (poids 2) | 3 | 0,29 | 2025 reste 0,15 °C sous la bande après décalage |
| Holocène | 3 | 0,00 | — |
| Quaternaire | 76 | 0,20 | trois clics trop chauds (2,07 Ma, 1,66 Ma, 874 ka), de 0,1 à 0,8 °C |
| Cénozoïque | 10 | **5,84** | 55,45 Ma : 20,4 °C pour une bande de 23,8 à 30,5 (3,4 °C dessous) ; 58,3 Ma : 1,6 °C dessous |
| Phanérozoïque | 23 | 0,06 | — |
| Précambrien | 18 | **3,66** | 652 Ma (clic « hysteresis 1b », entre les deux glaciations) : 25,8 °C pour 11,1 à 17,1 |
| Hadéen | 5 | 0,00 | comparaison en partie circulaire (mêmes équations) |

Ce que ces chiffres disent du modèle :

- **Paléogène trop froid** : les 10 clics du Cénozoïque sont tous sous le centre de la cyan, 6 sous la bande (63,65,
  58,3, 55,85, 55,45, 51,5 et 34,4 Ma), en moyenne au-delà du bord bas (position −1,12). Le modèle ne fait pas le PETM :
  21,1 °C à 56,0 et 55,85 Ma avec 1 269 ppm de CO₂, pour un centre de la cyan vers 30,8 °C. Sa pente contre le CO₂ y
  est de 3,5 K par doublement, pour 7,2 lue sur la cyan aux mêmes dates.
- **Amplitude glaciaire de moitié** : −2,7 °C entre le clic de 19,6 ka et 1875, pour −5,2 sur la cyan aux mêmes dates.
  La bande permet −7,7 à −2,4 : le modèle est dedans, de justesse. Aucun point du Quaternaire n'est au-delà de 2σ : le
  Quaternaire ne contraint presque pas (bande large de 4 à 5 °C).
- **Industriel juste en pente, bas en niveau** : +1,10 °C pour +1,13 ; niveau 0,4 °C dessous.

Fragilités du score lui-même :

- **La moitié du score repose sur des σ empruntés** : 11,71 → 5,87 si l'on compte 0 pour les 9 points hors bande dont
  le bord est une source sans incertitude publiée (Scotese, Hansen), à qui la règle prête le σ d'une autre. Toute la
  pénalité du Cénozoïque est dans ce cas.
- **Le point qui fait le Cénozoïque est un des deux clics du PETM** (55,45 Ma), que la règle des clics pose de
  justesse (décision K4).
- Sur l'ancienne chaîne r141 (anciens clics) le score était 11,70 : les deux ne se comparent pas, les dates jugées ont
  changé.

## 4. Ce qui reste ouvert

Sur la cyan :

- **Transition Éocène–Oligocène amortie** : de 34,4 à 33,5 Ma le centre perd 1,43 °C, la voix benthique 2,39 ; PhanDA,
  lissée par étage, 0,46, et compte pour une voix sur deux. La bande couvre les deux lectures.
- **Oligocène – Miocène moyen tiré vers le chaud** : de 33 à 14 Ma le centre est de 1,4 à 3,3 °C au-dessus de la voix
  benthique. Un modèle proche de la voix benthique y est jugé contre le bord bas.
- La médiane publiée de six étages de PhanDA sort de la bande à 95 dates (C3).
- La sortie du Sturtien (659 Ma) ne tombe sur aucune date de grille ; un défaut de lecture à 541 Ma (aucune date de
  grille ni aucun clic jugé n'est touché ; les deux raccords de 541 et 540,5 Ma y font une bosse de 5,6 °C en tirets) ;
  hors grille, le σ emprunté est celui de la date de grille voisine.
- Les paliers de période de Zheng 2026 font des marches (aux frontières de période) que la règle des clics voit.
- La page n'a pas été regardée à l'écran depuis les dernières corrections (testée en node seulement) : la bulle et
  le trait en tirets des raccords lisent maintenant la même fonction que la courbe (`C.raccord`, `C.TRACE`) — le trait
  n'a été que relu, pas rendu.

Sur les clics :

- Les deux clics du PETM et les deux clics intérieurs de 🦤 tiennent à peu (un lissage de 0,5 Ma en retire un ; 🦤 tient
  à 0,096 K).
- Le nombre de clics dépend des seuils : de 101 à 112 pour ±0,1 °C sur le contre-mouvement ou ±0,2 °C sur l'extremum.
- La cible est lissée sur 0,4 Ma avant le Quaternaire, mais le moteur calcule l'orbite exacte de la date d'arrivée.
- Pas de clic dans 2011–2020, aucun dans la glaciation de Makganyene (la porte 2 ne peut pas être évaluée).

Sur le critère :

- Les clics « hysteresis » (652, 645 Ma), dont le CO₂ est un scénario, sont jugés contre KT2018, qui ignore les
  glaciations : à décider.
- Un clic non convergé est jugé et mis en alerte (il n'y en a aucun ici) : l'exclure ?
- Le σ du CO₂ imposé (PhanDA 16–84 %) n'entre pas dans le critère.
- Les clics de 419,200 et 251,902 Ma sont à 75 ans d'une marche de Zheng, du côté intérieur du palier suivant : jugés
  contre ce seul palier, alors que celui de 66,000 Ma reçoit l'état voisin. Sans effet aujourd'hui (dans la bande) ; à
  trancher (`CHI2.md` § 9 E).
- Un clic gelé posé sur un raccord ferme la porte 2 même là où la cyan trace le raccord gelé (4 600 à 4 515 Ma) :
  aucune chaîne n'a de clic là.

Hors de ce travail, vus en passant et non touchés :

- **L'interface affiche toujours l'ancienne cyan** (`CO2/histoire.html`, graines et fourchettes de `configTimeline.js`).
- Des textes d'époque faux dans `CO2/static/texts/epochs_alt2sec.js`.
- `reprendre.py` et `sauver_etats.py` ne vérifient pas que les états sauvés viennent de la même séquence de clics.
- Commentaires périmés : `configTimeline.js:1328`, `meridien.js:825`, `episteme.js:740`, `quaternaire_chaine.js:12`.
- Le fichier source de PhanDA (`CO2/scripts/sources/`) n'a pas de fiche `SOURCE.md`.

## 5. Ce qui n'a pas été vérifié

- Les valeurs publiées citées par la porte 3 et la porte 4 (HadCRUT5 1,12, Berkeley 1,18, NOAA 1,01, AR6, Johnson
  2016, Loeb 2021, von Schuckmann 2023, Forster 2026) n'ont pas été relues sur leurs sources pendant ces deux jours.
- Les masses de CO₂, CH₄ et O₂ de chaque clic (`clics_cyan.js`) : seuls les ppm et les dates ont été recalculés
  indépendamment.
- Le sens physique de −`ocean` comme « déséquilibre radiatif » n'a qu'une chaîne pour lui (celle-ci), et les périodes
  ne coïncident pas (clic 2000 → 2025 contre inventaires 2005–2025).
- La variante « marches de Zheng interpolées » (9 dates de clic changeraient) n'a pas été rejouée par un relecteur.

## 6. Rappel : ce qui était à reprendre après la cyan

Vous m'aviez demandé de vous le rappeler : `API_BILAN/doc/A_REPRENDRE_2026-12-06.md` — ce que le modèle n'a pas réussi
(§ 1), les lois au registre, testées et non intégrées (§ 2, patchs dans `_sondes/`), et les validations directes par
satellite à ajouter (§ 3 : MSU, CERES, AIRS). La cyan et le critère étant posés, c'est la suite prévue.
