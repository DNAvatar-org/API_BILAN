# La « température moyenne de la Terre » : ce qu'elle veut dire, et comment je l'ai traitée

Copyright 2026 DNAvatar.org - Arnaud Maignan
Matière pour un texte ou une vidéo qui explique la démarche. Rédigé à partir de la discussion du 2026-12-06, pendant la
reconstruction de la courbe de référence (la « cyan », CO2/scripts/cyan/), puis relu par trois relecteurs sceptiques
(chiffres recalculés depuis les fichiers, physique vérifiée sur les sources, sincérité). Points de validation et de
sincérité.

---

## 0. Avertissement d'ouverture — à dire dès la première minute

**Une « température moyenne de la Terre » ne désigne rien de précis.** La Terre n'a pas une température : elle en a des
milliards, de −80 °C sur le plateau antarctique à +50 °C dans les déserts, qui changent avec l'heure, la saison et
l'altitude. Pour en tirer un seul nombre, il faut choisir *quoi* on moyenne (l'air à 2 m ? l'eau de surface ? la peau du
sol ? le rayonnement ?), *où* on mesure, et *comment* on comble les trous. Chaque choix change le résultat de quelques
dixièmes de degré à un degré environ ; cumulés, ils dépassent la précision qu'on prête au chiffre.

**Je l'utilise quand même, et je dis pourquoi.** Ce nombre est celui du débat public : le GIEC, les agences, les médias
et les discours alarmistes parlent de « +1,5 °C » ou de « 14 °C en moyenne ». Pour répondre à cet usage, je suis obligé
de passer par le même artifice de la moyenne. Mais je lui donne le sens le plus clair que je puisse défendre en toute
sincérité scientifique :
- **je dis toujours de quelle température je parle** : ma courbe de référence est en air à 2 m, l'échelle du débat ;
- **je dis quelle grandeur la physique du rayonnement fixe vraiment** (sections 2 et 3), et l'écart entre les deux ;
- **je montre, chiffres à l'appui, l'incertitude que chaque définition ajoute.**

---

## 1. Point de départ du projet

Mon hypothèse initiale : **le bilan radiatif — l'énergie qui entre et qui sort de la Terre — devrait suffire à définir
la température**, sans le grand calcul approximatif qui consiste à moyenner des thermomètres. Un an de travail sur un
modèle radiatif (spectre raie par raie, vapeur, nuages, glace, calottes, 4,5 milliards d'années) m'a montré que c'est en
partie vrai, et en partie non. La frontière entre les deux est le cœur de ce texte.

---

## 2. Ce que le bilan radiatif définit le mieux : la température d'émission

- La Terre renvoie vers l'espace environ **240 W/m²** d'infrarouge. Le satellite **CERES** mesure ce rayonnement à
  environ ±2 W/m² près (étalonnage seul : ≈ 1,8 W/m²).
  - Sincérité : ce n'est pas un relevé brut. Le passage des radiances au flux passe par des modèles de distribution
    angulaire et une interpolation sur la journée ; le produit de référence (EBAF) ajuste en outre ses flux, dans leurs
    marges d'erreur, pour respecter la chaleur stockée par les océans (Argo). C'est tout de même le chiffre global le
    plus direct dont on dispose.
- Par la loi de Stefan-Boltzmann, ce flux correspond à une **température d'émission T_e = (240 / σ)^¼ ≈ 255 K, soit
  −18 °C, à ±0,3–0,5 K près**. Aucune couche de l'atmosphère n'est à 255 K partout : c'est la température d'un corps noir
  qui rayonnerait autant.
- **Aucun choix de station, de grille ni de comblement n'intervient.** C'est la grandeur globale la moins dépendante des
  conventions.
- **Limite importante** : à l'équilibre, ce que la Terre rayonne égale ce qu'elle absorbe du Soleil. T_e est donc fixée
  par la part de lumière que la Terre réfléchit (l'albédo), presque pas par l'effet de serre : doubler le CO₂ ne change
  pas T_e une fois l'équilibre revenu. **T_e juge l'albédo d'un modèle, pas sa surface.** Dans le mien, l'albédo n'est
  juste qu'en partie par compensation (nuages trop réfléchissants, section 8) : un accord sur T_e ne validerait pas la
  surface. D'où le besoin des profils (MSU) et de la peau (AIRS), section 5.

## 3. Ce que le bilan radiatif ne définit pas seul : la température de surface

- Entre ces −18 °C et la surface, il y a **32 à 34 °C d'effet de serre** selon la température de surface retenue. En
  flux : la surface émet ≈ 398 W/m², l'espace n'en reçoit que ≈ 240. Ce chiffre suppose l'albédo actuel. Il dépend du
  profil vertical de l'atmosphère : convection, vapeur d'eau, nuages. Mon modèle les calcule, mais avec ses défauts
  (section 8).
- **Question de moyenne.** Une surface rayonne en σT⁴, et la moyenne de T⁴ n'est pas la moyenne de T. La température qui
  a un sens pour le bilan est la **température radiative ⟨σT⁴⟩^¼**, pas la moyenne arithmétique des thermomètres.
  - Ordre de grandeur : ⟨T⁴⟩^¼ − ⟨T⟩ ≈ 1,5 · σ_T² / T̄, où σ_T est la dispersion des températures de surface (lieux,
    saisons, jour et nuit). Pour σ_T ≈ 15 K autour de 288 K, l'écart vaut **environ 1 K** (1 à 1,5 K selon les
    estimations ; la dispersion réelle n'a pas encore été mesurée ici sur une réanalyse complète).
  - Contrôle : les ≈ 398 W/m² émis par la surface équivalent à ≈ 289 K en corps noir, soit ≈ 16 °C, contre ≈ 14,4 °C
    pour l'air à 2 m.
  - Sincérité : une surface réelle n'est pas un corps noir parfait (émissivité ≈ 0,95–0,99), et ce flux montant de la
    surface n'est pas mesuré directement par satellite : les produits « surface » de CERES le **calculent** avec un modèle
    de transfert radiatif. La température radiative de surface est mieux définie que la moyenne des thermomètres, mais
    moins directement mesurée que T_e.
- **Plusieurs « températures de surface » coexistent**, et elles ne sont pas égales :
  - l'air à 2 m (stations, réanalyses) : la convention des climatologues, ≈ 14,4 °C pour 1991–2020 selon ERA5 ;
  - l'eau de surface de la mer, à quelques mètres de profondeur (navires, bouées) ;
  - la peau, le premier millimètre (satellites infrarouges) : en mer, plus froide que l'eau d'environ 0,17 K par vent
    modéré (davantage ou moins selon le vent et l'heure) ; plus froide que l'air sur la neige l'hiver, plus chaude que
    l'air sur le sol au soleil ;
  - la température radiative ⟨σT⁴⟩^¼.

**Mes hypothèses n'ont pas encore été jugées sur la bonne grandeur.** Le « 14,4 °C à 2 m » est une convention, pas une
grandeur du bilan. Le test juste, contre CERES, MSU et AIRS (section 5), reste à faire.

---

## 4. Les thermomètres : la pente mieux que le niveau

- **Le doute sur les stations est légitime.** Une station de 1950 qui se retrouve au milieu d'un aéroport ou d'un parking
  ne mesure plus la même chose (îlot de chaleur urbain).
- **Mais avant 1979, il n'y a pas de satellites : on n'a pas mieux.** Les thermomètres restent la seule source sur
  1850–1979. Ils mesurent mieux la **variation** (la pente) que le **niveau absolu**.
- **Le niveau absolu est ambigu d'environ ±0,5 °C.** Le GISS l'estime par l'écart entre modèles météorologiques et
  méthodes statistiques, faute de mesure directe : une carte absolue de l'air à 2 m ne peut être faite qu'avec un modèle.
  Exemple chiffré : Berkeley Earth donne pour 1951–1980 **14,10 °C** si l'on compte l'air au-dessus de la banquise,
  **14,70 °C** si l'on compte l'eau sous la banquise. 0,6 °C d'écart pour un seul choix de définition sur une petite
  partie du globe.
  - ⚠️ Ce ±0,5 °C n'a rien à voir avec l'incertitude de mon modèle (un autre ±0,5 K, qui vient de l'échantillonnage du
    spectre). Ce sont deux incertitudes distinctes.
  - Question encore ouverte : faut-il ajouter ce ±0,5 °C à la bande de la courbe de référence en 2000 ? Pour l'instant,
    il n'y est pas.
- **Contrôle de l'effet urbain : la mer seule.** J'ai ajouté deux séries de température de l'eau de mer, sans aucune
  station (HadSST4, ERSSTv5). Réchauffement entre les moyennes 1850–1900 et 1991–2020 :

  | Série | Réchauffement | Tendance 1979–2020 |
  |---|---|---|
  | HadSST4 (mer seule) | +0,71 °C | 0,144 °C/décennie |
  | ERSSTv5 (mer seule) | +0,53 °C | 0,114 °C/décennie |
  | HadCRUT5 (terre + mer) | +0,91 °C | 0,195 °C/décennie |
  | NOAAGlobalTemp v6 (terre + mer) | +0,79 °C | 0,184 °C/décennie |

  - **Sans aucune station, la mer seule se réchauffe de deux tiers à trois quarts autant que l'ensemble terre + mer**,
    selon la série choisie (HadSST4 / HadCRUT5 : 78 % ; ERSSTv5 / NOAAGlobalTemp : 66 %). L'essentiel de la pente ne vient
    donc pas des stations.
  - L'excès terre + mer (+0,2 à +0,27 °C) **ne prouve pas** un effet urbain : les terres se réchauffent physiquement plus
    vite que la mer. Ces séries ne séparent pas les deux causes.
  - **Surprise honnête** : les deux séries de mer, issues des mêmes mesures de navires et de bouées, divergent entre
    elles (+0,71 contre +0,53 °C, 35 %) autant que la terre diverge de la mer. Même la pente dépend fortement des
    corrections et de la couverture choisies : à 20–30 % près.
- **Le réchauffement de ma courbe est celui du GIEC, et ce n'est pas une confirmation.** Entre 1850–1900 et 2011–2020,
  la courbe de référence donne **+1,10 °C**. Le GIEC (AR6, groupe I, résumé pour décideurs § A.1.2, relu sur le texte)
  écrit **1,09 [0,95 à 1,20] °C**, intervalle à 90 %. L'accord à 0,01 °C près n'est pas une vérification indépendante :
  c'est le même calcul sur les mêmes séries. Le tableau 2.3 du chapitre 2 de l'AR6 moyenne quatre jeux (HadCRUT5 1,12 ;
  NOAA 1,02 ; Berkeley Earth 1,14 ; Kadow 1,09, qui complète un jeu existant par apprentissage automatique) ; mon ancrage en utilise trois,
  dans leurs versions actuelles (HadCRUT5 +1,12 ; NOAA v6 +1,01 ; Berkeley Earth +1,18).
  - Être méfiant envers le GIEC ne change donc pas ce chiffre : sur 1850–1979, il n'existe pas d'autre mesure.
  - Ce que la méfiance change, c'est la lecture : pour les mêmes relevés bruts, le réchauffement va de **+1,01 à
    +1,18 °C** selon la série, et la mer seule donne +0,87 °C (HadSST4) ou +0,68 °C (ERSSTv5) sur ces mêmes périodes
    (GIEC : 0,88 [0,68 à 1,01] sur l'océan, 1,59 [1,34 à 1,83] sur les terres).
  - Le GIEC écrit lui-même (note 8 du résumé) que la température « de surface » mélangée (eau de mer + air sur les
    terres) et l'air à 2 m partout diffèrent d'au plus 10 %, sans qu'on sache dans quel sens.
- **« 14,3 °C en 2000 » est une moyenne de vingt ans.** La courbe donne 14,15 °C pour l'année 2000 seule et 14,27 °C
  pour la moyenne 1991–2010. Un modèle à l'équilibre ou une moyenne se comparent à la seconde, une année à la première.
- **Les forages** (température du sol en profondeur, qui garde la mémoire des siècles passés) sont une mesure
  indépendante, mais rares : 616 forages, sur tous les continents sauf l'Antarctique, dans Huang, Pollack & Shen 2000
  (chiffre relu par recherche web, non vérifié dans l'article). Un contrôle, pas une couverture. Aucun isotope ni être
  vivant ne donne mieux le niveau absolu du XXᵉ siècle.

---

## 5. Les satellites : la référence physique du présent, avec leurs propres limites

Mon modèle calcule un **profil vertical** et un **bilan radiatif**. Il devrait donc être jugé sur ce que les satellites
mesurent, au même niveau :

- **CERES (2000 →)** : rayonnement sortant et réfléchi → la température d'émission et l'albédo (section 2).
- **MSU/AMSU (1979 →)** : la température de la troposphère, que mon modèle calcule. En appliquant au profil du modèle les
  « fonctions de poids » publiées des canaux (bas, milieu, haut de troposphère), on compare à peu près la même grandeur,
  surtout en variation. Réserves : les fonctions de poids dépendent aussi de la surface et de l'angle de visée, le canal
  du milieu reçoit une part de la stratosphère. Les deux équipes (UAH et RSS) divergent par la façon de corriger la
  dérive des orbites et de raccorder les satellites entre eux ; leur écart sert d'incertitude.
- **AIRS (2002 →)** : la peau de la surface, à comparer à la peau du modèle, pas à l'air à 2 m.
  - Sincérité : deux versions du même instrument (v6 et v7) diffèrent de **0,10 °C par décennie** sur 2003–2017, et la
    validation publiée porte sur la v6, pas la v7. Le satellite Aqua dérive en fin de mission : la série diverge après
    2023. Un satellite n'est pas une vérité absolue ; il est seulement plus homogène qu'un réseau de stations.

Ces validations directes sont notées pour la reprise du modèle (doc/A_REPRENDRE_2026-12-06.md, § 3). Elles ne remplacent
pas la courbe de référence sur 4,5 milliards d'années : aucun satellite n'existait avant 1979.

---

## 6. La courbe de référence (« cyan ») reconstruite sur des critères sceptiques

Pour le passé, il faut une courbe de référence à laquelle comparer le modèle. Mon idée de départ, « prendre ce que dit
la littérature », s'est révélée bien plus ambiguë que prévu. Les règles retenues :

1. **Méfiance assumée.** Ce qui vient du GIEC, ou de recherches financées avec un intérêt au résultat, est suspect par
   principe : c'est ma position. Comme presque tout le domaine est concerné, la réponse n'est pas d'exclure, mais de
   **privilégier les mesures directes et les réplications indépendantes**, et de rendre visible le statut de chaque
   source : mesure, traceur, assimilation, modèle, contrainte.
2. **Un modèle de climat ne juge pas un modèle.** Les sorties de modèles purs (HadCM3L de Valdes, LOVECLIM, PlioMIP2)
   sont tracées comme **repères**, hors de la moyenne. Exception décidée et affichée : le modèle de Krissansen-Totton
   (2018) vote au Précambrien, parce que c'est la seule courbe globale de cette époque.
   **Mais il faut le dire** : beaucoup de reconstructions qui votent passent elles-mêmes par un modèle — assimilations
   (PhanDA dans HadCM3L, le modèle même qu'on écarte chez Valdes ; Osman et Tierney dans iCESM ; Zheng passe du local au
   global par HadCM3L), facteurs d'échelle tirés
   de modèles (Snyder, Friedrich). Au Précambrien, la référence est entièrement modélisée (KT2018, températures des
   glaciations tirées de modèles publiés, équations pour l'Hadéen).
3. **Une source ne vote qu'aux dates qu'elle résout.** Une série au pas de 5 millions d'années n'a rien à dire sur le
   dernier maximum glaciaire, il y a 21 000 ans. Et une série vote sur toute une ère, ou pas du tout : jamais par morceaux
   (section 12).
4. **Les sources dépendantes ne comptent qu'une fois.** Deux reconstructions faites avec le même modèle, les mêmes
   auteurs ou les mêmes données sont moyennées en une seule voix.
5. **Centre = moyenne des voix** (pas la médiane : avec 2 à 4 voix indépendantes, la médiane n'a presque pas de sens).
6. **Bande large** : l'**enveloppe** de toutes les bandes à un sigma, c'est-à-dire le désaccord entre les sources **plus**
   leurs barres d'erreur publiées. Le σ publié par une étude « ne vaut pas grand-chose seul ». C'est un choix large, pas
   une limite du possible : une bande à un sigma laisse dehors environ un tiers des cas, et on aurait pu prendre ±2σ.
7. **σ manquant → le plus grand voisin** : une source qui ne publie pas d'incertitude prend la plus grande publiée par
   une autre source à la même date, et la bande n'a pas d'interruption.
8. **Pas de trou caché** : là où aucune source ne vote, la courbe est interpolée et tracée en tirets, et la page le dit.

**Limites de ces règles, à dire aussi :**
- les groupes de dépendance et les crédences (en %) ont été **proposés par l'IA** et ne sont pas encore corrigés ; les
  crédences ne servent pas encore de poids : KT2018 à 35 % pèse autant qu'une mesure ;
- l'ancrage est un choix : niveau mis sur ERA5 (air à 2 m, 1991–2020), Kaufman 2020 comme seul pont vers l'Holocène ;
- les σ manquants sont empruntés, et les séries sont interpolées entre leurs points ;
- **au Phanérozoïque, trois voix qui ne s'accordent pas** : PhanDA (assimilation dans HadCM3L), Scotese (lithologie) et
  Zheng 2026 (altération chimique de 18 368 roches, sans δ18O, mais passée au global par HadCM3L) ; à l'Ordovicien elles
  donnent 28, 15 et 10 °C. Zheng ne publie qu'une valeur par période géologique : elle ne vote qu'avant 66 Ma, où les
  autres voix sont à l'étage. Au Précambrien, un seul modèle : là, « voter » est un bien grand mot.

**Ce que cela montre aux dates clés :**

| Époque | Valeurs des sources | Écart | Commentaire |
|---|---|---|---|
| 2000 | 14,15 °C pour l'année 2000 seule ; 14,27 °C pour la moyenne 1991–2010 | 0,05 °C | forcé par l'ancrage commun ; le vrai doute est le niveau (±0,5), pas encore dans la bande |
| Dernier maximum glaciaire, 21 000 ans | 6,4 à 9,8 °C | ≈ 3,4 °C | sept séries qui votent, quatre voix ; bande de la cyan 6,0 à 11,3 °C autour de 8,4 °C |
| PETM, 56 Ma | 25 à 34 °C | ≈ 9 °C | sources qui votent ; jusqu'à 13 °C en comptant le modèle de Valdes |
| Ordovicien, 450 Ma | 28, 15 et 10 °C | 18 °C | trois reconstructions (PhanDA, Scotese, Zheng) ; le modèle de Valdes donne 18 °C |
| Archéen, 3,5 Ga | ≈ 18 °C (modèle global KT2018) à 70 °C (chert local) | — | aucune moyenne globale mesurée |

Largeur médiane de la bande obtenue : **0,2 °C** à l'époque instrumentale, **≈ 2 °C** à l'Holocène, **≈ 5 °C** au
Quaternaire et au Cénozoïque, **≈ 20 °C** au Phanérozoïque, **≈ 18 °C** au Précambrien. C'est l'état de la connaissance
tel que ces règles le résument ; d'autres règles donneraient une autre largeur. Il reste bien moins précis que ce que
suggèrent les courbes lissées des publications.

---

## 7. Comment juger le modèle (encore à définir)

- Le critère d'accord (un χ²) reste à définir : un point par clic ou par époque, et comment compter l'incertitude propre
  du modèle (commune à tous les points ou propre à chacun).
- On juge d'abord les **variations entre époques**, puis le niveau.

## 8. Ce que le modèle n'a pas réussi — à dire aussi

Après un an d'acharnement à le rendre précis, le modèle garde des défauts identifiés (liste complète :
doc/A_REPRENDRE_2026-12-06.md). Ils ont été mesurés contre l'**ancienne** référence ; il faudra les remesurer contre la
nouvelle :

- l'air de l'hémisphère nord, hors tropiques, trop froid de 5 à 8 °C (transport de chaleur océanique vers l'Arctique
  absent) ;
- des cycles glaciaires trop plats ;
- un Phanérozoïque trop froid face à l'ancienne référence (PhanDA) ;
- des nuages qui réfléchissent trop, compensés par d'autres termes : le climat actuel est juste en partie **par
  compensation** ;
- une banquise trop étendue, une couverture de neige mal répartie entre hiver et été.

Il est probable qu'on ne fera pas beaucoup mieux, même en reprenant cette liste. Le dire fait partie de la démarche.

## 9. Sur la méthode elle-même : les erreurs corrigées en route

Une part de ce travail a été faite avec une IA. Elle a commis des erreurs, que la contestation systématique a fait
apparaître :
- des erreurs de calcul ;
- une première courbe de référence **plus étroite** que l'ancienne, alors que la règle était maximaliste ;
- des contraintes ponctuelles étalées sur des millions d'années ;
- des sources mal rangées ;
- jusque dans la première version de ce texte, des chiffres faux ou trop flatteurs, trouvés par relecture sceptique.

Chacune a été corrigée, et la règle qui l'a corrigée est écrite. **Le scepticisme envers l'outil, et envers ses propres
conclusions, fait partie de la méthode.**

---

## 10. Phrases-clés possibles pour la vidéo

- « La température moyenne de la Terre n'existe pas comme grandeur physique précise. Je l'utilise parce que c'est le
  chiffre du débat, mais je dis à chaque fois laquelle, et avec quelle incertitude. »
- « La température globale la moins dépendante des conventions, c'est la température d'émission : 255 K, tirée du
  rayonnement que mesure le satellite CERES. Mais elle juge l'albédo, pas la surface. »
- « La moyenne des thermomètres n'est pas la température qui compte pour le rayonnement : la différence fait environ un
  degré. »
- « Les thermomètres disent mieux combien ça change qu'à quel niveau on est : ±0,5 °C sur le niveau, rien qu'en changeant
  la définition. »
- « Sans aucune station, la mer seule se réchauffe de deux tiers à trois quarts autant que l'ensemble terre + mer, selon
  la série de mer choisie. »
- « Au dernier maximum glaciaire, les reconstructions s'écartent d'environ 3,5 °C entre elles. À l'Ordovicien, trois
  reconstructions donnent 28, 15 et 10 °C. »
- « J'ai fait voter les sources, une voix par groupe indépendant, et j'ai pris pour bande l'enveloppe de leurs désaccords
  et de leurs barres d'erreur. C'est un choix large, pas une limite du possible. »

## 11. Ajouts après relecture des groupes (2026-12-06)

- Les cinq séries instrumentales ne font **qu'une voix** : elles partagent les mêmes relevés bruts (navires ICOADS, stations
  GHCN) ; seules leurs corrections diffèrent, et leur enveloppe donne l'incertitude structurelle.
- Shakun 2012 ne vote plus : son propre en-tête dit que ce n'est pas une moyenne globale.
- La glaciation du Paléoprotérozoïque (2,46–2,426 Ga) apparaît dans la référence comme une boule de neige possible
  (−48 °C, bande −73 à +22 °C), comme celles du Cryogénien : la géologie les date, le modèle doit pouvoir les montrer.
- Une troisième voix au Phanérozoïque, Zheng et al. 2026 (Nat. Commun.), par l'altération chimique des roches et non par
  les isotopes de l'oxygène. Elle confirme Scotese plutôt que PhanDA au Paléozoïque inférieur. Sa valeur centrale est la
  borne chaude des auteurs eux-mêmes.
- Conséquence : la bande du Phanérozoïque passe d'environ 9 à environ 19 °C de large. Ce n'est pas une perte de
  précision : c'est le désaccord réel entre trois méthodes indépendantes, qu'on cachait avec deux.

## 12. Ajouts après une relecture indépendante de la construction (2026-12-06)

- La courbe a été relue par une autre IA, sans qu'on lui donne les conclusions de la première. Défaut trouvé : la règle
  « une source ne vote qu'aux dates qu'elle résout » utilisait des seuils ronds (1 000 ans, 5 Ma, 10 Ma). Les séries au
  pas irrégulier votaient donc **par morceaux** : PhanDA en 8 morceaux, Hansen en 5 sous 30 000 ans. À chaque entrée ou
  sortie, le centre sautait, et la série qui se taisait se retrouvait **hors de la bande** — alors que la bande est
  censée couvrir toutes les sources. Entre 5 et 66 Ma, PhanDA était hors bande à 397 dates sur 1 220.
- Correction : le seuil de chaque ère est fixé juste au-dessus du plus grand pas des séries qui la résolvent (1,5 ka
  sous 30 000 ans, 8 Ma au Cénozoïque, 16 Ma au Phanérozoïque). Une série vote sur toute son étendue dans l'ère, ou pas
  du tout. Résultat mesuré : plus aucun saut du centre de plus de 1 °C dû à un morceau au Quaternaire et au Cénozoïque,
  PhanDA n'est plus jamais hors bande entre 5 et 541 Ma, et la bande s'élargit un peu (Cénozoïque 4,9 → 5,3 °C,
  Phanérozoïque 19 → 20 °C). L'époque instrumentale ne change pas.
- Au dernier maximum glaciaire, la reconstruction benthique de Hansen (9,8 °C) votait à 18 000 et à 25 000 ans mais se
  taisait à 21 000 : elle vote maintenant partout, et la bande passe de 6,0–9,9 à 6,0–11,3 °C. Le refroidissement
  glaciaire lu sur la courbe est donc de **−5,1 °C [−7,5 à −2,2]** par rapport à 1850–1900 : plus incertain qu'avant, et
  plus honnête.
- Un choix a été écarté et il faut le dire : un seuil de 3 000 ans évitait aussi les morceaux, mais faisait voter à
  l'Holocène une série benthique (CENOGRID convertie par nous) dont le décalage connu de −1 °C vient de la calibration
  et non du climat. Elle aurait élargi la bande vers le froid de 1,3 à 2,8 °C entre 8 000 et 11 000 ans. Élargir une
  bande avec un défaut connu n'est pas du scepticisme, c'est de la complaisance envers le modèle qu'on juge.
