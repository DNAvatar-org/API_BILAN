# Le critère d'accord modèle / cyan (« χ² ») — définition proposée

Copyright 2026 DNAvatar.org - Arnaud Maignan
Proposition du 2026-12-06, relue par un réfutateur (9 défauts, tous intégrés ci-dessous), à valider par l'utilisateur.
Codé dans `CO2/scripts/cyan/critere/` (`node CO2/scripts/cyan/critere/critere.js <courbe de chaîne>`) ; les choix que ce
texte laissait ouverts et que le code a dû trancher sont au § 9. L'ancien CO2/scripts/histoire/valider.js juge contre
l'ANCIENNE cyan (litterature.js), au centre : il n'est plus la référence.

## 0. Ce que ce critère est, et n'est pas

- **Un outil de réglage**, pas un résultat affiché (décision de l'utilisateur) : choisir les barycentres des jauges, repérer
  ce qui manque au modèle.
- **Pas un χ² statistique.** La bande de la cyan est une ENVELOPPE de bandes à 1σ, pas une loi normale ; les points sont
  autocorrélés et leur densité vient du choix des clics. On parle de **portes** et de **score**, sans aucune probabilité.
- **Juge : la courbe orange de la CHAÎNE** (état porté de clic en clic), seule comparable au climat réel. Réserve : la
  chaîne est en partie transitoire (océan profond) ; les portes 3 et 4 se lisent ensemble.

## 1. Les points comparés

- Un point par clic de la chaîne, à sa date t exacte ; référence : `C.point(t)` et `C.voix(t)` de la nouvelle cyan
  (CO2/scripts/cyan), pas le point de grille voisin.
- **Exclus** : les dates sans voix (raccords), et tout clic à un pas de grille au plus d'un raccord.
- **Datation** : au Quaternaire, où la cyan bouge vite (déglaciations, ≈ 1 K/ka), le point est comparé à la bande la plus
  favorable sur t ± 1 ka — sans quoi 1 à 2 K d'écart ne viennent que de l'horloge. La tolérance est la même pour tout le
  segment ; aucune incertitude de datation publiée n'est utilisée (§ 9).
- **Clics** : placés aux extrema de la nouvelle cyan (`CO2/scripts/histoire/clics_cyan.py`, § 8). Les clics instrumentaux
  restent 1750, 1875, 2000, 2025 : la porte 3 interpole le modèle à 2015,5 entre ses clics de 2000 et 2025 (§ 8).

## 2. Distance à la bande, pas au centre (décision de l'utilisateur)

Avec T le modèle (décalé de δ là où δ s'applique, § 3) :

- **dedans** [bas, haut] → pénalité **0** ;
- **dehors** → excès e au-delà du bord, rapporté au **σ propre, de ce côté, de la SÉRIE qui fixe ce bord** — le membre, pas la voix de son groupe, dont la
  bande est déjà l'enveloppe de ses membres (sur r141 : score 11,70 avec le σ de la série, 7,44 avec celui de la voix) — (et non à la
  demi-largeur de toute l'enveloppe, qui compterait deux fois l'écart entre voix : sur la cyan du 2026-12-06, cette
  demi-largeur vaut 1,9 fois le σ du bord en médiane sur la grille et jusqu'à 5,9 fois, 5,3 au Phanérozoïque ; une
  pénalité de 1 n'y serait atteinte qu'à 45,5 °C à 450 Ma et 14,1 °C au DMG, pour des bandes qui s'arrêtent à 31,6 et
  11,3 °C) :
  **p = (e / max(σ_bord, plancher))²**.
- **p ≤ 1** ⇔ à 2σ au plus de la série la plus proche (sa propre bande à 1σ, plus un σ) : c'est le sens de « compatible à 2σ ».
- Réserve écrite : un σ emprunté (règle du plus grand voisin) n'est pas celui de la série ; au Précambrien (une seule voix, KT2018), le « 2σ » est celui d'un autre modèle — conforme à la
  décision de l'utilisateur, mais à dire. La part du score qui repose sur des σ empruntés est affichée (§§ 6, 9).
- **Plancher = la part ALÉATOIRE seulement** : variabilité d'une année à l'autre de la GMST (≈ 0,1–0,15 K, un clic est un
  état, la cyan une année) et part de l'erreur du moteur qui change d'un clic à l'autre (à mesurer) → **≈ 0,2 K**. La part
  systématique du moteur est dans δ (§ 3) : la mettre aussi dans le plancher la compterait deux fois et rendrait
  l'instrumental aveugle à la pente (avec 0,5 K, un modèle sans aucun réchauffement passait).
- **Hadéen** : là où un côté de la bande est nul (bas = centre), σ_bord = σ de l'autre côté ; sinon ne garder que la porte
  qualitative.

## 3. Le niveau : un décalage δ, là où il a un sens

- δ représente (a) l'ambiguïté du niveau de l'air à 2 m (≈ ±0,5 °C, GISS, ordre de grandeur et non σ) et (b) la part
  SYSTÉMATIQUE de l'erreur du moteur (±0,5 K mesuré le 2026-11-04 comme un ÉCART entre résolutions spectrales, à remesurer
  depuis r135).
- Ces deux « ±0,5 » sont des étendues (≈ 2σ) : **a priori (δ / 0,35)²** (0,35 ≈ √(0,25² + 0,25²)).
- **δ ne vaut que pour les SÉRIES ancrées sur ERA5** : les anomalies que `construire.js` met en absolu, et ERA5 lui-même.
  Ce sont les cinq séries instrumentales, Kaufman 2020 (Holocène), Tierney 2020 et Annan 2022 (DMG), Clark 2024, Snyder
  2016 et Friedrich 2016 (Quaternaire, Pliocène), **CENOGRID (Westerhold 2020), qui vote de 31 ka à 67 Ma**, et Burke
  2018 (50 Ma). δ agit donc jusqu'au bout du Cénozoïque, pas seulement jusqu'au Quaternaire. Les séries « absolu
  publié » (Osman 2021, Hansen 2013, Inglis 2020, Tierney 2022, PhanDA, Scotese, Zheng, KT2018, fenêtres, Hadéen) ont
  chacune leur propre niveau : δ ne leur est pas appliqué.
- Réserve : la part (b), systématique, de l'erreur du moteur vaut contre toutes les références ; elle n'est pourtant
  appliquée qu'aux séries ancrées.
- δ est estimé, affiché, et toujours lu avec la porte 3 : il peut masquer la moitié d'une erreur de pente. Une alerte est
  affichée quand |δ| dépasse 0,7 °C (2σ de l'a priori) et quand δ atteint la borne de sa recherche (§ 9).

## 4. Score par segment (bornes de l'échelle internationale)

| Segment | Dates |
|---|---|
| instrumental | 1850 → 2025 |
| Holocène | 11,7 ka → 1850 |
| Quaternaire | 2,58 Ma → 11,7 ka |
| Cénozoïque | 66 → 2,58 Ma |
| Phanérozoïque | 538,8 → 66 Ma |
| Précambrien | 4,0 Ga → 538,8 Ma |
| Hadéen | > 4,0 Ga |

- Pénalité d'un segment = **max(moyenne, maximum / 2)** de ses points : un point très mauvais ne se dilue pas dans la
  moyenne de ses voisins.
- **Le Quaternaire contraint peu, même ainsi** : sa bande est large (demi-largeur moyenne 2,5 °C aux 73 clics de la chaîne
  r141, pour un centre dont l'écart-type n'y est que de 1,6 °C). Sur r141, un DMG entièrement raté (le clic de 22 ka à la
  température de 1875) vaut 1,24 de pénalité, soit 0,62 pour le segment ; un Quaternaire entièrement plat vaut la même
  chose. La chaîne elle-même y a une amplitude glaciaire de −2,85 °C pour −5,00 °C à la cyan, et une pénalité de 0,01.
  L'amplitude glaciaire est donc affichée à part (§§ 6, 9).
- Un segment sans point est déclaré **absent**, jamais compté 0 ; deux scores ne se comparent que sur le même ensemble de
  points.
- **Score = Σ poids × segment + (δ / 0,35)²** (poids 2 pour l'instrumental, 1 ailleurs, § 8), à minimiser sur δ puis sur
  les réglages.

## 5. Portes (avant tout score)

1. **Points au-delà de 2σ** (p > 1) : 5 % au plus du nombre EFFECTIF de points (autocorrélation), liste triée sinon.
   (Une vraie bande gaussienne à 1σ laisserait ≈ 5 % dehors à 2σ : la porte stricte « aucun » serait plus dure que les
   données.)
2. **Boules de neige** : gelé (T̄ < −20 °C) dans les glaciations datées (Makganyene 2,46–2,426 Ga, Sturtien, Marinoen), et
   nulle part ailleurs (valider.js, étage 3) — pas même là où aucune voix ne vote.
3. **Pente industrielle** obligatoire : le réchauffement est T(2015,5) − T(1875), avec T(2015,5) interpolé entre 2000 et
   2025. Le modèle est lu sur ses clics de 1875, 2000 et 2025, qui sont des états SANS variabilité d'une année à l'autre ;
   la cyan par la même formule sur son centre LISSÉ : 1875 = sa moyenne 1850–1900 (13,50 °C), 2000 et 2025 = sa droite des
   moindres carrés 1995–2025 lue à ces deux dates (14,25 et 14,86 °C) → **+1,13 °C**. Lue aux trois années isolées, la cyan
   donne 1,18 °C : 0,05 °C de bruit des années lues (1875 est 0,04 °C sous sa période, 2000 à −0,10 °C de la droite, 2025
   à +0,08 °C). Entre ses moyennes 1850–1900 et 2011–2020 elle donne 1,10 °C : la corde 2000 → 2025 lue à 2015,5 est
   0,03 °C au-dessus de la moyenne 2011–2020, et le modèle est lu par la même corde — ce 0,03 °C reste donc dans la cible.
   La cible bouge peu avec le début de la droite (1980, 1985, 1990, 2000 : 1,12 à 1,13 °C). σ = **0,10 °C** : la
   dispersion entre séries du réchauffement 1850–1900 → 2011–2020 (HadCRUT5 1,12, Berkeley 1,18, NOAA v6 1,01 :
   écart-type 0,086) ⊕ 0,057, arrondi ; 0,057 est un **calcul du projet** sur HadCRUT5 (la dispersion de son ensemble de
   200 membres et son terme de couverture supposé entièrement corrélé dans chaque période : une borne haute, pas un
   chiffre publié ; la plage publiée, AR6 Tableau 2.4, 1,12 [1,06 à 1,18] en 5–95 %, vaut 0,036 à 1σ et ne compte pas la
   couverture) ; les bords de l'enveloppe ne conviennent pas (erreurs corrélées). Porte : écart ≤ 2σ = 0,20 °C. Aucun
   autre jeu de la cyan ne publie d'incertitude pour cette différence ; les changements de VERSION d'un même jeu pèsent
   autant (Berkeley 1,10 → 1,18).
4. **Chaleur stockée** sur le clic 2000 → 2025 (−`ocean` : l'océan profond est le seul réservoir du modèle, donc toute
   la chaleur que son système gagne — bilan au sommet + géothermie — y entre ; c'est ce que mesurent les inventaires)
   contre les inventaires de chaleur TOTAUX 2005–2025, intervalles tels que publiés : Johnson et al. 2016 0,71 ± 0,10 W/m² (2005,5–2015,5) ;
   Loeb et al. 2021 0,77 ± 0,06 (mi-2005 → mi-2019) ; von Schuckmann et al. 2023 0,76 ± 0,2 (2006–2020) ; Forster et al.
   2026 1,04 [0,82 à 1,25] (2006–2025) → porte : dans l'enveloppe **0,56 à 1,25 W/m²**. CERES n'est pas une seconde
   mesure du niveau : sa moyenne est calée sur l'océan (0,71 sur 07/2005–06/2015 par construction) ; seule sa tendance
   (+0,50 ± 0,47 W/m² par décennie) est indépendante. La chaîne ne gardait pas ce flux : le champ `ocean` est ajouté aux
   points (`CO2/static/histoire/point_modele.js`). **Signe** : le champ est négatif
   quand l'océan PREND la chaleur (`fluxOceanProfond` : γ_eff × (T de l'océan profond − T), γ_eff = γ C₀/(C₀ + γ Δt) :
   0,37 W/m²/K pour un clic de 125 ans, 0,61 pour 25 ans) ; la porte lit le clic 2000 → 2025 et aucun autre. La porte ne
   tranche qu'à plus de 0,05 W/m² d'un bord — ce que le calcul lui-même laisse sur −`ocean` ; en deçà : « au bord, non
   résolu ». Mesure et lectures voisines : § 9, porte 4.

Un réglage qui passe les 4 portes est **compatible** ; le score départage les compatibles.

## 6. Diagnostics affichés à côté (ils ne votent pas)

La zone plate (dedans = 0) cache les biais qui durent : un modèle collé au bord bas de tout le Phanérozoïque aurait un score
nul. On garde donc, par segment :

- la position signée moyenne dans la bande où le point est jugé, (T − centre) / demi-largeur du côté du point ;
- le test des séquences (Wald–Wolfowitz) sur le signe des écarts (z < −2 : un biais qui dure ; z > +2 : alternance), et
  le N effectif (autocorrélation), comme valider.js ;
- la pente dT / d ln(CO₂) du modèle contre celle de la cyan (c'est ainsi qu'avait été trouvé « 2,6 contre 3,9 K par
  doublement ») ;
- la part de la pénalité qui repose sur des σ empruntés.

Et pour toute la chaîne : la part du score qui repose sur des σ empruntés ; l'amplitude glaciaire (clic du DMG − clic de
1875) du modèle à côté de celle de la cyan lue aux mêmes dates ; les points du Quaternaire au-dessus de la bande au-delà
de 2σ ; les alertes sur δ (§ 9).

## 7. Le futur (1850 → 2300)

- Rester dans la bande du passé est nécessaire, pas suffisant : les bandes anciennes laissent la sensibilité libre d'un
  facteur 2 environ (DMG).
- Donc : chercher **toute la plage de réglages compatibles** et montrer pour 2100–2300 l'**éventail** qu'elle donne.

## 8. Décisions prises en l'absence de l'utilisateur — À CONFIRMER

Prises le 2026-12-06 par les deux sessions de travail, sur délégation rapportée (« décidez seuls »), toutes réversibles.

1. **Poids de l'instrumental : ×2** dans le score (1850–2300 est ce qui compte le plus) ; la porte 3 reste obligatoire.
2. **Porte 1 : 5 % du N effectif**, avec au moins UN point toléré (sous 20 points effectifs, 5 % redevient « aucun », que
   le § 5 dit plus dur que les données).
3. **Clics régénérés sur la nouvelle cyan** (`API_BILAN/config/clics_cyan.js`, 111 → 109 clics : 🪼 7 → 3, 🍄 10 → 8,
   🦕 11 → 11, 🦤 3 → 3, 🐊 3 → 4, 🏔 2 → 2, 🦣 🐾 73 → 76, 🦘 2 → 2). La règle (`CO2/scripts/histoire/clics_cyan_page.js`),
   époque par époque : les extrema dont la courbe s'éloigne ENSUITE d'au moins 2 °C (ce qui suit ◀ compte) ; entre deux
   extrema, le milieu en temps de chaque contre-mouvement de 1 à 2 °C ; dans un segment sans sens (écart net < 1 °C), ses
   pivots. Ce que cette régénération a décidé, à confirmer :
   - **Composition figée** : la courbe lue est le centre de la cyan sans les marches que fait l'entrée ou la sortie d'une
     source (une série et celle à qui elle cède sa place sont la même voix : étages de PhanDA ↔ tranche PETM, KT2018 ↔
     fenêtres de glaciation). Il reste une marche de +0,7 K au point PETM d'Inglis et les marches de période de Zheng.
   - **Lissage sur 0,4 Ma avant 🦣**, aucun sur 🦣. Sans lissage la règle pose 52 clics sur 🏔 au lieu de 2 (les cycles
     orbitaux du Pliocène, que les séries benthiques résolvent). ⚠️ Le moteur calcule l'orbite (La2004, jusqu'à 51 Ma)
     de la date d'arrivée de chaque clic : la cible est lissée, pas le modèle. Suivre ces cycles est possible (≈ 50 clics
     de plus) — option laissée à l'utilisateur.
   - **Premier extremum d'une époque abandonné** si, de ▶ à lui, la courbe ne s'est jamais écartée de 1 °C de son niveau
     à ▶ (▶ est déjà un clic au même niveau).
   - **PETM** : deux clics (55,85 et 55,45 Ma) et, pour le CO₂, la tranche PETM de PhanDA tenue en palier sur sa fenêtre
     (55,7–56 Ma : 1 271 ppm) au lieu d'être étalée par l'interpolation entre étages (57,62 → 52,04 Ma). Ces deux clics
     sont fragiles : avec un lissage de 0,5 Ma, celui de 55,85 Ma disparaît et celui de 55,45 Ma passe à 55,4 Ma ; hors
     de la tranche de PhanDA, le pic est porté par CENOGRID seul ; 55,45 Ma est la sortie de la tranche plus une
     demi-fenêtre de lissage, pas une date mesurée.
   - **O₂ de 🪼** (6,70 → 13,34 %, deux lectures de Mills 2023 à 481,965 et 440,83 Ma) réparti entre les clics,
     linéairement en temps, au lieu d'être porté par un clic à 440,83 Ma qui n'existe plus. Le premier clic de 🪼 dure
     95 Ma.
   - **CH₄ de 🦣** : carottes (Loulergue 2008) tant que le CO₂ vient des carottes ; au-delà de sa plus vieille mesure
     (799,5 ka), la moyenne des mesures à ± 1 ka de celle-ci (428 ppb).

   Sensibilité mesurée de la règle (aucune de ces variantes n'est retenue) : seuil du contre-mouvement 1,1 °C → 101 clics,
   0,9 °C → 112 ; seuil de l'extremum 1,8 °C → 111, 2,2 °C → 102 ; lissage 0,2 ou 0,3 Ma → 109, 0,5 Ma → 106 ; médiane de
   trois points sur 🦣 → 70 clics au lieu de 76 ; marches de Zheng interpolées entre milieux de période → 9 dates changent.
   Les deux clics intérieurs de 🦤 (63,65 et 58,3 Ma) tiennent à T(58,3) − T(66,0) = −0,096 K : d'un seul tenant la règle
   y poserait 60,975 Ma. Deux lectures indépendantes de la règle redonnent les mêmes 109 clics.
   ⚠️ **Un score ne se compare qu'entre chaînes jouées sur les mêmes clics** : les dates jugées ont changé, les scores
   d'avant (r141 : 11,70) ne se comparent pas à ceux d'une chaîne jouée sur ces 109 clics.
4. **Pas de clic ajouté dans 2011–2020** : il demandait de toucher la mécanique des clics de 📱 (une seule durée par
   tranche, quatre conditions d'arrêt de chaîne, le scénario de l'hôte, les textes). La porte 3 lit le modèle à ses clics de
   1875, 2000 et 2025, et la cyan lissée (moyenne 1850–1900, droite 1995–2025 — point 11).
5. **Hiver d'impact K/Pg de Scotese (66 Ma, 8,4 °C)** : sorti du vote (des décennies, étalées sur 5 Ma par
   l'interpolation) ; tracé comme repère. Détail : `CO2/scripts/cyan/SOURCES.md` § 5.
6. **σ emprunté** : formule inchangée, part du score qui en dépend affichée (§ 9) — décidé en l'absence de l'utilisateur, à confirmer.
7. **Quaternaire** : amplitude glaciaire et points au-dessus de 2σ affichés, sans vote (§ 9) — décidé en l'absence de l'utilisateur, à confirmer.
8. **δ** : alerte à |δ| > 0,7 °C et sur la borne ±1,5 °C, sans fermer de porte (§ 9) — décidé en l'absence de l'utilisateur, à confirmer.
9. **Porte 1** : position prise à la date jugée, N effectif gardé, marge affichée (§ 9) — décidé en l'absence de l'utilisateur, à confirmer.
10. **Bord de fenêtre datée** : un demi-pas de grille au plus d'une date PUBLIÉE de la fenêtre, deux états voisins au plus (§ 9) — décidé en l'absence de l'utilisateur, à confirmer.
11. **Porte 3** : le modèle est lu sur ses clics de 1875, 2000 et 2025, la cyan par la même formule sur son centre lissé (moyenne 1850–1900, droite 1995–2025) : cible 1,13 °C (§§ 5, 9) ; remplace l'erreur d'interpolation du point 4. Le lissage a été demandé par l'autre session (les années isolées portent ≈ 0,05 °C de bruit) — décidé en l'absence de l'utilisateur, à confirmer.
12. **Porte 4** : −`ocean` (toute la chaleur stockée par le modèle) comparé aux inventaires TOTAUX, la lecture la plus
    exigeante au bord bas ; la part de l'océan (89 %) et le bilan au sommet du modèle sont affichés sans voter ; la
    porte ne tranche pas à moins de 0,05 W/m² d'un bord (« au bord, non résolu ») ; erreur si le champ manque au clic de 2025 (§ 9) — décidé en l'absence de l'utilisateur, à confirmer.
13. **Porte 2** : un point gelé là où aucune voix ne vote ferme la porte (§ 9) — décidé en l'absence de l'utilisateur, à confirmer.

## 9. Choix du code là où ce texte ne tranchait pas (`CO2/scripts/cyan/critere/`)

Les exemples chiffrés sont ceux de la chaîne `_sondes/r141_courbe.js` contre la cyan du 2026-12-08 (score 11,70,
δ = +0,40 °C). Les lettres A à H renvoient aux décisions 6 à 13 du § 8.

- **Entrées** : une chaîne vide ou sans ses barycentres, un point sans date finie ≥ 0, sans température finie ou sans
  CO₂ fini ≥ 0, un mode autre que `clic` ou `frise`, un point sans champ `st`, deux clics à la même date, une chaîne dont
  aucun clic n'est jugé, une option inconnue sur la ligne de commande → erreur, aucun résultat. Le champ `st` est lu : un clic
  jugé qui n'est pas `converged` est mis en alerte, et reste jugé (à décider : l'exclure). Le champ `genere` est
  facultatif ; son absence est dite.
- **Où δ s'applique** : δ est ajouté au modèle face aux SÉRIES ancrées sur ERA5 — les anomalies mises en absolu par
  `construire.js` et ERA5 lui-même (son niveau est précisément l'ambiguïté). Une série est ancrée si son niveau n'est pas
  « absolu » ; son décalage d'ancrage, non nul, doit le confirmer, sinon erreur. Concrètement ces séries sont décalées
  de −δ et l'enveloppe est refaite ; une voix qui mêle séries ancrées et absolues (iCESM : Tierney ancrée, Osman
  absolue) est traitée série par série. Balayage de δ de −1,5 à +1,5 °C par pas de 0,01 (le score contient un max : il
  n'est pas lisse).
- **δ sous surveillance (C)** : une alerte est affichée quand |δ| > 0,7 °C (2σ de l'a priori, l'étendue que le § 3
  déclare). Quand l'optimum est sur la borne ±1,5 °C, le rapport le dit : le vrai minimum est peut-être au-delà, le score
  et les portes sont ceux de la borne. Aucune des deux alertes ne ferme une porte.
- **σ du bord** : celui de la SÉRIE qui fixe le bord (son propre σ de ce côté), pas l'enveloppe de son groupe. Un σ nul
  d'un côté prend celui de l'autre côté, et le rapport l'écrit (« σ de l'autre côté ») ; sur la grille, cela n'arrive
  qu'aux ancres de l'Hadéen. Un σ nul des deux côtés est une erreur. ⚠️ **Fragilité mesurée** : quand cette série ne
  publie pas de σ, le sien est emprunté (règle du plus grand voisin). À 57,62 Ma le bord bas est Scotese, dont le σ
  emprunté est celui de PhanDA de ce côté (0,68 °C) : un excès de 2,35 °C y vaut 12,1 de pénalité et fait à lui seul le
  score du Cénozoïque (6,07). **La formule est gardée (A)** ; le rapport affiche, par segment et au total, la part du
  score qui disparaît quand on compte 0 pour les points hors bande dont le σ du bord est emprunté (δ inchangé) : 52 % du
  score (11,70 → 5,63, 7 points), 100 % de la pénalité du Cénozoïque (5 points).
- **Points jugés** : les clics seulement (un point de frise part d'un état initial imposé : celui où la chaîne de clics arrive à l'époque, `config/etats_chaine.js`). Exclus : date sans voix ; date à un pas de
  grille au plus d'une date de grille sans voix (le pas de grille est celui de la date du point).
- **Dates candidates** : un point est comparé à sa date ; au Quaternaire (11,7 ka – 2,58 Ma), aussi aux dates de
  t ± 1 ka, par pas de 100 ans ; au bord d'une fenêtre datée, aussi à l'état voisin (ci-dessous). La plus favorable est
  retenue, avec sa bande et son σ. Ailleurs : aucune tolérance.
- **Bord d'une fenêtre datée (E)** : une contrainte qui vote change d'état (elle apparaît, disparaît ou change de valeur)
  à ses lignes, à un demi-pas de grille de ses lignes — un point isolé et les paliers du DMG votent jusque-là, c'est la
  résolution de la grille ; une glaciation aux bords datés ne vote pas hors de son palier — et à mi-chemin de deux lignes
  voisines. Si un tel changement se trouve à un demi-pas de grille au plus du
  clic, le clic est comparé à sa date et à UNE seule autre : l'état juste de l'autre côté du changement LE PLUS PROCHE
  (à égalité, le plus ancien). Deux états voisins au plus, jamais trois. **La tolérance se compte depuis une date
  publiée** : seule une contrainte dont une ligne (ou l'entrée `depuis`) est à un demi-pas de grille au plus du clic
  donne un état voisin. Sans cela le demi-pas du vote hors palier et celui de l'état voisin s'ajoutaient : un clic gelé
  était admis, avec une pénalité nulle, jusqu'à un pas entier (5 Ma au Précambrien) hors d'une glaciation datée — plus
  que la durée du Marinoen. Mesuré sur des chaînes d'essai (un clic à −40 °C ajouté à une chaîne au centre de la cyan) :
  721,9 Ma (4,9 Ma avant le Sturtien) et 641,6 Ma (2,6 Ma avant le Marinoen) ferment la porte 2 ; 719,0, 641,4 et
  640,0 Ma (à un demi-pas au plus de l'entrée publiée : admis par l'état voisin, la cyan elle-même n'y est plus gelée) et 635,0 Ma (à
  0,2 Ma de la fin publiée) restent admis. Un clic strictement à l'intérieur d'un palier où
  la contrainte vote ne reçoit d'elle aucune tolérance : son état est daté. Un clic pile sur une date où la table porte
  plusieurs lignes (fin d'une glaciation et sa sortie) est comparé à l'état que la cyan y retient, la dernière ligne, et
  à celui d'avant. Exemples : le clic de 659,0 Ma est comparé à la sortie de glaciation (40 à 60 °C) et à la glaciation,
  pas à l'interglaciaire ; celui de 639,1 Ma à la glaciation et à l'interglaciaire, pas à la sortie ; ceux de 652 et
  645 Ma, à plus d'un demi-pas de tout changement, à KT2018 seul ; celui de 66,000 Ma (présent dans toute chaîne), à
  75 ans de l'entrée de Zheng (`depuis` 66 000 075), est comparé à sa date et à l'état du Crétacé avec Zheng — c'est
  aussi le segment où il compte (ci-dessous) : sur r141 sa pénalité passe de 0,31 à 0. Les clics de 419,200 et 251,902 Ma
  sont eux aussi à 75 ans d'une marche de Zheng (lignes écrites à + 75 ans, l'écart BP → 2025 de FORMAT.md), mais du côté
  INTÉRIEUR du palier suivant : ils sont jugés contre ce seul palier, sans état voisin. Incohérent avec 66,000 Ma, sans
  effet aujourd'hui (les deux sont dans la bande) — à trancher : traiter un clic à 75 ans au plus d'une borne comme posé
  sur la borne. Conséquence mesurée : le clic de 652 Ma (25,85 °C, CO₂
  de scénario) vaut 7,33 de pénalité contre KT2018 (11,05 à 17,07 °C) et fait le score du Précambrien (3,66). À décider :
  les clics « hysteresis » doivent-ils être jugés contre KT2018, qui ignore les glaciations.
- **Segments** : [borne jeune, borne ancienne[. Le clic qui arrive pile sur une borne (2,58 Ma, 66 Ma, 538,8 Ma, 11 725
  ans avant 2025 = 11,7 ka b2k) est le dernier de la chaîne de l'ère ancienne et compte avec elle.
- **Score** : pénalité d'un segment = max(moyenne, maximum / 2), zéros compris ; segment sans point = absent ; total =
  Σ poids × segment + (δ / 0,35)². Deux totaux ne se comparent que sur les mêmes clics jugés.
- **Porte 1 (D)** : comptée à δ optimal, sur tous les points jugés ; N effectif = N (1 − ρ₁) / (1 + ρ₁), ρ₁ =
  autocorrélation d'ordre 1 de la position signée. La position d'un point est prise dans la bande où il est jugé (la
  date candidate retenue), comme sa pénalité. N effectif est borné à [1, N] : une alternance (ρ₁ < 0) ne donne pas plus
  de points qu'il n'y en a, et ρ₁ est affiché pour que l'écrêtage se voie ; pour un point seul ou des positions toutes
  égales (à l'arrondi près : variance par point ≤ 1e-18) ρ₁ n'existe pas, et N effectif = N. La position est
  (T − centre) / demi-largeur DU CÔTÉ du point (haut − centre ou centre − bas ; avec (haut − bas) / 2, r141 donnerait
  ρ₁ = +0,25 et N effectif 84, toujours 4 tolérés). Le nombre toléré va donc de 1 à 5 % de N (7 pour 140 points). Le rapport
  affiche la marge : points au-delà de 2σ, tolérés, N effectif, et le N effectif sous lequel la porte fermerait.
  ⚠️ **N effectif est dominé par quelques positions** : ρ₁ = +0,22 et N effectif = 89 pour 140 points, mais trois
  positions (652 Ma, 2025, 57,62 Ma) portent 34 % de la variance ; sans elles N effectif tombe à 67 et un point de moins
  est toléré (3 au lieu de 4). Le verdict tient à peu : 3 points pour 4 tolérés à δ = +0,40, 4 pour 3 à δ = +0,30.
  (Les portes dépendent de δ, lui-même tiré du score : l'ordre « portes avant score » du § 5 est un ordre de lecture.)
- **Porte 2 (H)** : gelé = T < −20 °C. Dans une glaciation datée, TOUS les clics strictement à l'intérieur doivent être
  gelés ; une glaciation sans clic (Makganyene : la chaîne n'y a aucun clic) est « non évaluée », et la porte reste
  « non évaluable » : le verdict ne peut pas être « compatible » tant qu'aucun clic n'y est posé. Ailleurs, un point gelé
  n'est admis que dans une glaciation datée, bornes comprises, ou là où la bande d'une de ses dates candidates descend
  sous −20 °C (Hadéen froid, bords de fenêtre). Un point gelé là où aucune voix ne vote ferme la porte, comme les autres —
  même posé sur un raccord que la cyan trace gelé (4 600 à 4 515 Ma, −78 °C entre deux lignes du corps noir) : un raccord
  n'est pas un vote, aucune voix n'y autorise le gel ; aucune chaîne n'a de clic là.
  Seuls les clics sont lus (un point de frise gelé est ignoré). Les bornes des glaciations sont lues dans les fenêtres
  de la cyan (`paleoproterozoique_fenetre`, `cryogenien_fenetre`), pas recopiées.
- **Porte 3 (F)** : modèle et cyan sont lus par la même formule, T(2000) + 0,62 × (T(2025) − T(2000)) − T(1875), avec
  0,62 = 15,5 / 25 : le modèle sur ses clics ; la cyan sur son centre lissé — T(1875) = moyenne 1850–1900, T(2000) et
  T(2025) = droite des moindres carrés 1995–2025 lue à ces dates (1,13 °C). Le rapport affiche aussi, pour information,
  la cyan aux trois années isolées (1,18 °C) et entre ses moyennes de périodes (1,10 °C). Seuil : 2 × 0,10 °C. Sans les
  trois clics : « non évaluable ». Sur r141 : 1,08 °C.
- **Porte 4 (G)** : −`ocean` du clic de 2025 (flux moyen du clic 2000 → 2025, au sens de son unique pas d'Euler
  implicite) contre les inventaires 2005–2025. Les périodes ne coïncident pas ; rien n'a mesuré que l'enveloppe
  0,56–1,25 l'absorbe. `geo` (0,053 W/m² en 2025) n'est ni ajouté ni retranché : la chaleur de la géothermie est déjà
  dans ce que l'océan stocke. Chaîne sans aucun champ `ocean` (r136, r141, r146, antérieures à ce champ), ou sans clic
  de 2000 ou de 2025 : « non évaluable ». Chaîne qui le porte mais dont un de ces deux clics n'a pas `ocean`, dont le
  clic de 2025 n'a pas `geo` ou ne dure pas 25 ans : erreur.
  *Verdict à trois états* : passe ou échoue seulement à plus de 0,05 W/m² d'un bord ; sinon « au bord, non résolu »
  (compté parmi les portes non évaluées). 0,05 est ce que le calcul laisse sur −`ocean` : le même océan rejoué en
  continu depuis les températures de la chaîne (surface en rampe ou en marche entre les clics, ou pas d'Euler
  sous-découpé) donne 0,51 à 0,54 W/m² pour 0,565 avec un pas par clic ; la tolérance du solveur (|Δ| ≤ 0,01 W/m² à
  📱) laisse ±0,003 à ±0,012.
  *Première chaîne à porter le champ*, `_sondes/r148_cyan109_courbe.js` : 0,5645 W/m², à 0,0045 du bord bas →
  **au bord, non résolu**.
  *Signe et valeur, mesurés* : l'océan profond rejoué à part depuis les seules températures de la chaîne (C₀ = 91
  W an m⁻² K⁻¹, γ = 0,74 W m⁻² K⁻¹, Euler implicite par clic) redonne −0,288 (1875 → 2000) et −0,565 (2000 → 2025) ;
  sur les 134 clics à océan l'écart au champ de la chaîne est de 0,003 W/m² au plus ; 132 signes concordent, les 2
  contraires (2,243 Ma, 954 ka) sont des flux de 10⁻⁶ à 10⁻⁵ W/m², sous la résolution du rejeu (T à 0,01 °C). L'océan
  profond passe de 13,40 °C (2000) à 13,56 °C (2025) sous une surface à 14,32 °C.
  *Grandeur comparée, trois lectures* (le code les affiche, seule la première vote) :
  (1) −`ocean` contre les inventaires TOTAUX (0,56 à 1,25) : 0,5645, à 0,0045 du bord bas. Le modèle n'a qu'un
  réservoir de chaleur (la glace y fond sans coût d'énergie) ; ce qu'il y met est tout ce que son système gagne, comme
  l'inventaire total est tout ce que la Terre gagne.
  (2) −`ocean` contre la seule part de l'océan, 89 % de l'inventaire (von Schuckmann et al. 2023, résumé : « about
  89 % ») : 0,498 à 1,113, dedans de 0,07. C'est la lecture homogène si l'on tient l'océan profond du modèle pour le
  seul océan réel.
  (3) Bilan au sommet du modèle, −`ocean` − `geo` = 0,511 W/m² : hors de 0,56–1,25, mais cette comparaison-là n'est pas
  homogène — l'équilibre du moteur est solaire absorbé + géothermie + `ocean` − infrarouge sortant = 0, donc le sommet
  ne voit pas la chaleur que la géothermie apporte, alors qu'un inventaire compte la chaleur stockée quelle qu'en soit
  l'origine. La lecture (1) est la plus exigeante des deux lectures homogènes au bord bas (au bord haut, c'est la 2).
  *Ce qui déplace −`ocean` de plus que la marge* : le schéma en temps (−0,02 à −0,05) ; la tolérance du solveur
  (±0,003 à ±0,012) ; le choix de lecture (0,05 à 0,06) ; la dispersion de C₀ et γ que le projet cite (91 ± 27 et
  0,74 ± 0,18 : −`ocean` de 0,47 à 0,64 à températures figées) ; les périodes qui ne coïncident pas.
  *Dans l'autre sens* : le modèle ne compte pas la chaleur de la couche de mélange (traitée à l'équilibre) : sa
  capacité (7,3 W an m⁻² K⁻¹, `physics.js`) × 0,53 °C en 25 ans = 0,155 W/m² de plus.
  *Non relu* : la cible sur laquelle Geoffroy et al. 2013 calent C₀ et γ (le site de l'éditeur refuse la lecture).
- **Amplitude glaciaire (B)** : un diagnostic, il ne vote pas. Modèle : le clic le plus proche de 21 ka BP, pris dans la
  tranche 19–23 ka BP (le palier des contraintes du DMG de la cyan, Tierney 2020 et Annan 2022, lu dans leurs séries),
  moins le clic de 1875 (1850–1900, le préindustriel de la cyan). Cyan : son centre aux deux mêmes dates, sans
  tolérance de datation ni δ, et l'étendue que sa bande permet (bas − haut à haut − bas). Sans l'un des deux clics :
  « non lue ». Le rapport liste
  aussi, et met en alerte, les points du Quaternaire AU-DESSUS de la bande au-delà de 2σ (p > 1, le 2σ du § 2 et de la
  porte 1). Sur r141 : −2,85 °C pour −5,00 °C (la bande permet −7,41 à −2,08), aucun point au-dessus de 2σ.
- **Seuils d'affichage** : le test des séquences et la pente contre ln CO₂ demandent 4 points au segment ; la pente n'est
  affichée que si le CO₂ y varie de plus de × 1,2 (en deçà, elle n'est que du bruit).
- **Verdict**, trois cas : « INCOMPATIBLE » si une porte échoue ; « compatible » si les quatre passent ; sinon « aucune
  porte ne ferme, mais non évaluées : … » avec la liste — une porte non évaluable n'ouvre ni ne ferme, et le mot
  « compatible » n'est pas écrit tant qu'il en reste une.
- **Détails du code** : à égalité de score, δ = le plus petit |δ|, puis le signe + ; une date candidate sans voix est
  ignorée, une date candidate négative retirée ; une position exactement nulle compte comme positive au test des
  séquences ; un clic sans CO₂ (ppm = 0, Hadéen) n'entre pas dans la pente contre ln CO₂ ; la pente de la cyan y est
  prise sur son centre à la date du clic, sans δ ni date candidate.
- **Non repris** : le σ du CO₂ imposé (PhanDA 16–84 %) que la version de travail de valider.js ajoutait — ce texte n'en
  dit rien ; à décider.
- **Hadéen** : jugé comme les autres segments, mais ses ancres sont des équations (corps noir, océan de magma) proches
  de celles du modèle : la comparaison y est en partie circulaire. `hadeen_ancres` porte trois lignes à 4 509,999 Ma
  (2 550, 2 171, 1 984 °C) : la cyan n'y lit que la dernière, celle du milieu n'est jamais lue. Le clic posé à cette
  date est au bord d'un changement d'état : il est comparé à 1 984 ± 250 °C (σ emprunté) et à l'état d'avant, 2 300 à
  2 800 °C (règle du bord de fenêtre). Fragilité connue de la règle d'exclusion : le clic de 4 510,000 Ma est exclu
  (à 5,000 Ma du raccord de 4 515 Ma) et celui de 4 509,999 Ma gardé (à 5,001 Ma), pour un pas de grille de 5 Ma.

## 10. Première mesure sur les 109 clics (`_sondes/r148_cyan109_courbe.js`, 2026-12-08)

Moteur r148, barycentres 17 / 45 / 70, chaîne complète (142 clics, tous convergés), 138 jugés. δ = +0,41 °C ; score 11,71
(19,39 à δ = 0) : instrumental 0,29, Holocène 0,00, Quaternaire 0,20, Cénozoïque 5,84, Phanérozoïque 0,06, Précambrien
3,66, Hadéen 0,00. Portes : 1 passe (3 points pour 5 tolérés, N effectif 116) ; 2 non évaluable (aucun clic dans
Makganyene ; Sturtien 2/2, Marinoen 2/2, aucun gel ailleurs) ; 3 passe (1,10 °C pour 1,13 ± 0,20) ; 4 au bord, non résolue (0,5645 W/m²
pour 0,56 à 1,25, à 0,0045 du bord bas quand le calcul laisse ±0,05 ; contre la part de l'océan 0,498 à 1,113 : dedans ;
bilan au sommet 0,511 : dehors, lecture non homogène — § 9). σ empruntés : 50 % du score (11,71 → 5,87, 9 points). Amplitude glaciaire : −2,74 °C pour −5,15 (la
bande permet −7,69 à −2,36). Hors bande : 17 clics sur 138, dont 55,45 Ma (p 11,68), 652 Ma (7,31), 58,3 Ma (3,42).
Détail et lecture : `COMPTE_RENDU_CYAN_CRITERE_2026-12-08.md`.
