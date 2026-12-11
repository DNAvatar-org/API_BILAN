# La « température moyenne de la Terre » : ce qu'elle veut dire, et comment je l'ai traitée

Copyright 2026 DNAvatar.org - Arnaud Maignan
Matière pour un texte ou une vidéo qui explique la démarche. Rédigé à partir de la discussion du 2026-12-06, pendant la
reconstruction de la courbe de référence (la « cyan », CO2/scripts/cyan/), puis relu par trois relecteurs sceptiques
(chiffres recalculés depuis les fichiers, physique vérifiée sur les sources, sincérité).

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
  - Ce ±0,5 °C n'est pas ajouté à la bande de la courbe de référence. Décision prise : quand on juge le modèle, il est
    traité comme UN décalage commun à tous les points (section 7), pour juger les variations avant le niveau.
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
- **« 14,3 °C en 2000 » est une moyenne de vingt ans.** La courbe donne 14,16 °C pour l'année 2000 seule et 14,27 °C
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
  dérive des orbites et de raccorder les satellites entre eux ; leur écart (mêmes radiances) n'est qu'une borne inférieure
  de l'incertitude ; l'incertitude publiée porte sur les anomalies, la valeur absolue n'en a pas.
- **AIRS (2002 →)** : la peau de la surface, à comparer à la peau du modèle, pas à l'air à 2 m.
  - Sincérité : deux versions du même instrument (v6 et v7) diffèrent de **0,10 °C par décennie** sur 2003–2017, et la
    validation publiée porte sur la v6, pas la v7. Le satellite Aqua dérive en fin de mission : la série diverge après
    2023. Un satellite n'est pas une vérité absolue ; il est seulement plus homogène qu'un réseau de stations.

Ces validations directes sont notées pour la reprise du modèle (doc/A_REPRENDRE.md, § 3). Elles ne remplacent
pas la courbe de référence sur 4,5 milliards d'années : aucun satellite n'existait avant 1979.

---

## 6. La courbe de référence (« cyan ») reconstruite sur des critères sceptiques

Pour le passé, il faut une courbe de référence à laquelle comparer le modèle. Mon idée de départ, « prendre ce que dit
la littérature », s'est révélée bien plus ambiguë que prévu.

**Les mots employés ici et à la section 11.**

- **ka, Ma, Ga** : mille, un million, un milliard d'années avant aujourd'hui.
- **Les époques géologiques citées**, de la plus ancienne à la plus récente : l'Hadéen (avant 4 Ga) et l'Archéen (4 à
  2,5 Ga) ; le Précambrien, tout ce qui précède 539 Ma ; le Phanérozoïque, les 539 derniers Ma, dont l'Ordovicien (485 à
  444 Ma) ; le Cénozoïque, les 66 derniers Ma, dont le Pliocène (5,3 à 2,6 Ma) ; le Quaternaire, les 2,6 derniers Ma ;
  l'Holocène, les 11 700 dernières années.
- **Étage** : la plus petite division de l'échelle géologique, en général quelques millions d'années.
- **Ère** : ici, l'une des sept tranches d'âge de la courbe de référence, de l'époque instrumentale (depuis 1850) au
  Précambrien.
- **Série** : une courbe de température publiée par une équipe. **Pas** : l'écart de temps entre deux de ses points.
- **Mesure** : des thermomètres ou des satellites. **Traceur** : une grandeur mesurée dans une roche, une glace ou un
  fossile, et qui varie avec la température ; par exemple le δ18O, un rapport entre deux isotopes de l'oxygène.
  **Modèle** : un calcul du climat. **Assimilation** : un modèle de climat corrigé pour passer par des traceurs.
  **Contrainte** : une valeur donnée pour une date ou un intervalle seulement, pas une courbe.
- **Voix** : ce qui compte pour un dans la moyenne : une série, ou plusieurs séries dépendantes réunies.
  **Repère** : une série montrée sur le graphe, mais qui ne vote pas.
- **Ancrage** : beaucoup de séries sont publiées en écarts par rapport à une période. L'ancrage est le niveau absolu
  qu'on leur ajoute pour les mettre toutes sur la même échelle.
- **σ (sigma)** : l'incertitude d'une valeur. La vraie valeur a environ deux chances sur trois d'être à moins d'un σ.
- **Crédence** : la confiance, en %, accordée à une source.

**Les sources citées, chacune en un mot.**

- **ERA5** : la réanalyse météorologique européenne (les observations depuis 1940, reprises par un modèle de prévision).
- **Kaufman 2020** : la température globale des 12 000 dernières années, par des traceurs.
- **Osman 2021** et **Tierney 2020** : deux assimilations de la dernière glaciation dans le modèle de climat iCESM.
  **Tierney 2022** : la même méthode, appliquée au PETM.
- **Snyder 2016**, **Friedrich 2016**, **Clark 2024** : des températures de surface de la mer des derniers millions
  d'années, passées à une moyenne globale par un facteur d'échelle.
- **Hansen 2013** : une température déduite du δ18O des coquilles du fond des océans, sur 66 Ma. **CENOGRID** : une
  mesure plus récente de ce même δ18O (Westerhold 2020).
- **Inglis 2020** : la température globale de trois intervalles chauds, entre 57 et 49 Ma, par six méthodes.
- **PhanDA** (Judd 2024) : une assimilation de températures de mer dans le modèle de climat HadCM3L, une valeur par
  étage sur 485 Ma.
- **Scotese 2021** : une température des 540 derniers Ma, tirée des roches qui marquent le climat (la lithologie).
- **Zheng 2026** : une température par période géologique, tirée de l'altération chimique des roches.
- **Valdes 2021** : des simulations du modèle de climat HadCM3L sur 540 Ma. **LOVECLIM** et **PlioMIP2** : d'autres
  modèles de climat (un modèle de complexité intermédiaire ; un ensemble de 16 modèles du Pliocène).
- **KT2018** : Krissansen-Totton et al. 2018, un modèle du cycle du carbone, de 4 Ga à aujourd'hui.
- **Chert** : une roche siliceuse, dont le δ18O donne une température locale.
- **PETM** : un réchauffement brutal, il y a 56 Ma. **DMG** : le dernier maximum glaciaire, il y a 21 000 ans.

**Les règles retenues.**

1. **Méfiance assumée.** Ce qui vient du GIEC, ou de recherches financées avec un intérêt au résultat, est suspect par
   principe : c'est ma position. Comme presque tout le domaine est concerné, la réponse n'est pas d'exclure, mais de
   **privilégier les mesures directes et les réplications indépendantes**, et de rendre visible le statut de chaque
   source : mesure, traceur, assimilation, modèle, contrainte.
2. **Un modèle de climat ne juge pas un modèle.** Les sorties de modèles purs (HadCM3L de Valdes, LOVECLIM, PlioMIP2)
   sont tracées comme **repères**, hors de la moyenne. Exception décidée et affichée : KT2018 vote au Précambrien, parce
   que c'est la seule courbe globale de cette époque.
   **Mais il faut le dire** : beaucoup de reconstructions qui votent passent elles-mêmes par un modèle. Ce sont des
   assimilations (PhanDA dans HadCM3L, le modèle même qu'on écarte chez Valdes ; Osman et Tierney dans iCESM), un
   passage du local au global par HadCM3L (Zheng), ou des facteurs d'échelle tirés de modèles (Snyder, Friedrich). Au
   Précambrien, la référence est entièrement modélisée (KT2018, températures des glaciations tirées de modèles publiés,
   équations pour l'Hadéen).
3. **Une source ne vote qu'aux dates qu'elle résout.** Une série au pas de 5 millions d'années n'a rien à dire sur le
   dernier maximum glaciaire, il y a 21 000 ans. Et une série vote sur toute son étendue dans une ère, ou pas du tout :
   jamais par morceaux. Un événement très court n'est pas étalé entre deux points éloignés d'une série : s'il dure
   moins que le pas de la courbe (l'hiver d'impact d'il y a 66 millions d'années : des décennies), il est montré et ne
   vote pas ; s'il dure plus (le PETM), il vote sur sa durée seulement (section 11).
4. **Les sources dépendantes ne comptent qu'une fois.** Deux reconstructions faites avec le même modèle, les mêmes
   auteurs ou les mêmes données sont moyennées en une seule voix.
5. **Centre = moyenne des voix** (pas la médiane : avec 2 à 4 voix indépendantes, la médiane n'a presque pas de sens).
6. **Bande large** : l'**enveloppe** de toutes les bandes à un σ, du plus bas des bords bas au plus haut des bords
   hauts. Elle contient donc le désaccord entre les sources **plus** leurs barres d'erreur publiées. Le σ publié par
   une étude « ne vaut pas grand-chose seul ». C'est un choix large, pas une limite du possible : une bande à un σ
   laisse dehors environ un tiers des cas, et on aurait pu prendre deux σ.
7. **σ manquant → le plus grand voisin** : une source qui ne publie pas d'incertitude prend la plus grande publiée par
   une autre source à la même date (à défaut, la plus proche dans le temps), et la bande n'a pas d'interruption.
8. **Pas de trou caché** : là où aucune source ne vote, la courbe est interpolée entre les deux votes voisins et tracée
   en tirets, et la page le dit.

**Limites de ces règles, à dire aussi :**
- les groupes de dépendance et les crédences ont été **proposés par l'IA**. Je ne peux pas les juger moi-même et je
  m'en remets à elle. Les groupes ont été relus par une relecture sceptique indépendante (section 11), les crédences
  non. Les crédences ne servent pas de poids : KT2018 à 35 % pèse autant qu'une mesure ;
- l'ancrage est un choix : le niveau est celui d'ERA5 (air à 2 m, 1991–2020), et Kaufman 2020 est la seule série
  continue qui relie l'Holocène à 1800–1900 : les séries plus anciennes reçoivent leur niveau par elle seule ;
- les σ manquants sont empruntés, et les séries sont interpolées entre leurs points ;
- **au Phanérozoïque, trois voix qui ne s'accordent pas** : PhanDA (assimilation dans HadCM3L), Scotese (lithologie) et
  Zheng 2026 (altération chimique de 18 368 roches, sans δ18O, mais passée au global par HadCM3L) ; à l'Ordovicien elles
  donnent 28, 15 et 10 °C. Zheng ne publie qu'une valeur par période géologique : elle ne vote qu'avant 66 Ma, là où
  les autres voix n'ont elles-mêmes qu'une valeur par étage. Au Précambrien, un seul modèle : là, « voter » est un bien
  grand mot.

**Ce que cela montre aux dates clés :**

| Époque | Valeurs des sources | Écart | Commentaire |
|---|---|---|---|
| 2000 | 14,16 °C pour l'année 2000 seule ; 14,27 °C pour la moyenne 1991–2010 | 0,04 °C | forcé par l'ancrage commun ; le vrai doute est le niveau (±0,5 °C) : il n'est pas dans la bande, il est traité comme un décalage commun (section 7) |
| Dernier maximum glaciaire, 21 000 ans | 6,4 à 9,8 °C | ≈ 3,4 °C | sept séries qui votent, quatre voix ; le haut (9,8) est Hansen, dont l'amplitude glaciaire est imposée et non mesurée : sans lui, 6,4 à 9,0 °C ; bande de la cyan 6,0 à 11,3 °C autour de 8,4 °C |
| PETM, 56 Ma | 31,6 à 34,1 °C | ≈ 2,5 °C | les trois reconstructions qui résolvent l'événement (Inglis, PhanDA, Tierney) ; trois autres séries qui votent ne le montrent pas à cette date (Hansen 25,1 ; Scotese 25,2 ; CENOGRID 26,6 °C, qui le montre un peu plus tard), et le modèle de Valdes donne 21 °C ; bande de la cyan 20,8 à 36,2 °C autour de 30,7 °C |
| Ordovicien, 450 Ma | 28, 15 et 10 °C | 18 °C | trois reconstructions (PhanDA, Scotese, Zheng) ; le modèle de Valdes donne 18 °C |
| Archéen, 3,5 Ga | ≈ 18 °C (modèle global KT2018) à 70 °C (chert local) | — | aucune moyenne globale mesurée |

Largeur de la bande obtenue (la médiane, chaque date comptant pour la durée qu'elle représente) : **0,2 °C** à l'époque
instrumentale, **0,5 °C** au dernier millénaire, **≈ 2 °C** à l'Holocène, **≈ 4,5 °C** au Quaternaire, **≈ 8,5 °C** au
Cénozoïque (4 °C au Pliocène, 9 °C avant), **≈ 20 °C** au Phanérozoïque, **≈ 16 °C** au Précambrien. C'est l'état de la
connaissance tel que ces règles le résument ; d'autres règles donneraient une autre largeur. Il reste bien moins précis
que ce que suggèrent les courbes lissées des publications.

---

## 7. Comment juger le modèle

- Le critère d'accord est défini dans doc/CHI2.md et codé dans CO2/scripts/cyan/critere/. En bref : un point par clic
  de la chaîne du modèle, à sa date. La distance se mesure à la **bande**, pas au centre : un point dans la bande ne
  coûte rien ; un point dehors coûte le carré de son excès, rapporté au σ de la série qui fixe ce bord.
- Le doute sur le niveau (±0,5 °C, section 4) et la part systématique de l'erreur du modèle forment **un seul décalage
  commun**, appliqué face aux seules séries ancrées sur ERA5 (directement ou par Kaufman), et non un élargissement de
  la bande point par point.
- Quatre conditions passent avant tout score : peu de points au-delà de deux σ, des boules de neige aux dates de la
  géologie et nulle part ailleurs, le réchauffement industriel (+1,10 °C entre les moyennes 1850–1900 et 2011–2020 ;
  +1,13 °C lu comme le modèle, sur trois dates de la courbe lissée), la chaleur que le système stocke aujourd'hui.
- Ce n'est pas un χ² statistique : la bande est une enveloppe, pas une loi normale. C'est un outil de réglage, pas un
  résultat affiché.
- On juge d'abord les **variations entre époques**, puis le niveau.

## 8. Ce que le modèle n'a pas réussi — à dire aussi

Après un an d'acharnement à le rendre précis, le modèle garde des défauts identifiés (liste complète :
doc/A_REPRENDRE.md). Ils ont été mesurés contre l'**ancienne** référence ; il faudra les remesurer contre la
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

Chacune de celles qui ont été trouvées a été corrigée, et la règle qui l'a corrigée est écrite. Les relectures
suivantes en ont encore trouvé (section 11) : rien ne garantit qu'il n'en reste pas. **Le scepticisme envers l'outil,
et envers ses propres conclusions, fait partie de la méthode.**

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
- « Au dernier maximum glaciaire, les reconstructions s'écartent d'environ 3 °C entre elles. À l'Ordovicien, trois
  reconstructions donnent 28, 15 et 10 °C. »
- « J'ai fait voter les sources, une voix par groupe indépendant, et j'ai pris pour bande l'enveloppe de leurs désaccords
  et de leurs barres d'erreur. C'est un choix large, pas une limite du possible. »

## 11. Ce que les relectures ont changé (2026-12-06)

La courbe a été relue plusieurs fois par d'autres IA, sans qu'on leur donne les conclusions des précédentes, avec pour
consigne de chercher ce qui est faux. Les mots et les noms sont ceux du début de la section 6. Ce qu'elles ont changé :

**Qui vote, et ensemble avec qui.**
- Les cinq séries instrumentales ne font **qu'une voix** : elles partagent les mêmes relevés bruts (navires, stations) ;
  seules leurs corrections diffèrent, et leur enveloppe donne l'incertitude de ces corrections.
- Shakun 2012 ne vote plus : c'est la moyenne de 80 séries locales de la déglaciation, non mise à l'échelle d'une
  température globale. Son refroidissement glaciaire (−3,55 °C il y a 22 000 ans) est plus faible que celui des
  reconstructions globales.
- La glaciation d'il y a 2,4 milliards d'années apparaît dans la référence comme une boule de neige possible (−48 °C,
  bande −73 à +22 °C), comme celles d'il y a 700 millions d'années : la géologie les date, le modèle doit pouvoir les
  montrer.
- Une troisième voix au Phanérozoïque, Zheng 2026, par l'altération chimique des roches et non par les isotopes de
  l'oxygène. Au Paléozoïque inférieur (de 539 à 419 Ma), elle est plus proche de Scotese que de PhanDA, et plus froide
  encore (à 470 Ma : PhanDA 31, Scotese 19, Zheng 10 °C). Sa valeur centrale est celle que les auteurs donnent comme
  une borne haute. Elle passe de températures locales à une moyenne globale par le même
  modèle que PhanDA (HadCM3L) : les trois voix ne sont pas indépendantes.
- Conséquence : la bande du Phanérozoïque passe d'environ 9 à environ 20 °C de large. C'est le désaccord entre trois
  méthodes, qu'on cachait avec deux.

**Une série vote partout dans son ère, ou pas du tout.**
- La règle « une source ne vote qu'aux dates qu'elle résout » utilisait des seuils ronds (1 000 ans, 5 Ma, 10 Ma). Les
  séries dont le pas n'est pas régulier votaient donc **par morceaux** : à chaque entrée ou sortie le centre sautait,
  et la série qui cessait de voter se retrouvait **hors de la bande** — alors que j'avais décidé que la bande devait
  couvrir PhanDA et Scotese avec leurs incertitudes. PhanDA était hors bande à 397 dates sur 1 214 entre 5 et
  66 millions d'années.
- Correction : le seuil de chaque ère est au moins égal au plus grand pas des séries admises. Le seuil reste un choix :
  c'est lui qui dit quelles séries sont admises.
- **Ce que cela a coûté.** Par cette règle seule, la bande **s'élargit** (Cénozoïque 7,25 → 8,68 °C, Phanérozoïque
  19,28 → 20,22 °C ; aujourd'hui 8,71 et 20,09 °C). Le **centre bouge** là où PhanDA ne votait pas : jusqu'à +3,5 °C (à
  33 millions d'années : 17,9 → 21,4 °C). Il reste des sauts du centre sans changement de climat : sept de 0,5 à 1 °C
  au Cénozoïque (des séries qui commencent ou finissent ; la frontière, à 5 millions d'années, entre les deux ères de
  la courbe « Quaternaire et Pliocène » et « Cénozoïque »), et +5,5 °C là où PhanDA commence, à 481,5 millions
  d'années. L'époque instrumentale ne change pas.
- Au dernier maximum glaciaire, la reconstruction de Hansen (9,8 °C) votait à 18 000 et à 25 000 ans mais se taisait à
  21 000 : elle vote maintenant partout. Le centre monte de 0,45 °C (8,0 → 8,4 °C). Le refroidissement glaciaire lu sur
  la courbe est de **−5,1 °C, entre −7,5 et −2,2** par rapport à 1850–1900. **Réserve** : le bord chaud de cette
  fourchette (−2,2 °C) n'est donné par aucune reconstruction. C'est la valeur de Hansen, dont l'amplitude glaciaire est
  imposée et non mesurée, plus une incertitude de 1,5 °C empruntée à une autre série parce que Hansen n'en publie pas.
- **Dernier millénaire.** Une série au pas de 1 000 ans (Clark 2024) votait jusqu'en 1775 par une seule interpolation
  entre l'an 900 et 1950. Ce défaut, c'est ma première correction qui l'avait créé. Seules votent maintenant Kaufman et
  Osman, dont les points sont espacés de 100 et 200 ans. La bande fait 0,5 °C de large.

**Une série que j'ai convertie moi-même.**
- CENOGRID est une mesure récente des isotopes de l'oxygène au fond des océans, sur 66 millions d'années. Ses auteurs ne
  publient pas de température : je l'ai convertie avec les équations de Hansen 2013, réglées sur une autre mesure. Son
  niveau n'est donc publié par personne. Je le fixe sur les 5 000 dernières années (+0,3 °C) ; avec une fenêtre de
  8 000 ans ce serait +0,8 °C : c'est un choix.
- Même ainsi, elle s'écarte de Hansen de −1,0 à +1,7 °C en moyenne selon l'époque. Elle vote avec lui, dans la même
  voix, pour que la bande porte ce désaccord entre deux mesures passées par les mêmes équations.
- Elle ne vote pas sous 30 000 ans, parce que son pas (2 000 ans) dépasse le seuil de cette ère. Ce choix cache un
  désaccord : pendant la dernière déglaciation, entre 8 000 et 16 000 ans, elle est 1,7 à 3,7 °C sous Hansen.

**Les événements courts.**
- Scotese pose à 66 millions d'années un « hiver d'impact » à 8,4 °C : des décennies, que l'interpolation étalait sur
  5 millions d'années. Le point est maintenant montré comme repère et ne vote plus (66 Ma : 25,0 °C, bande 21,6–28,3).
  C'est ma décision, pas celle des auteurs, qui gardent l'événement. Elle n'arrange pas mon modèle : étalé, ce point
  élargissait la bande et y faisait entrer mon modèle ; sans lui, mon modèle (la chaîne affichée sur la page) est
  1,2 °C sous la bande à cette date.
- Le PETM de PhanDA (une tranche de 0,3 million d'années, publiée à part des étages) vote maintenant sur sa durée
  seulement. À l'entrée et à la sortie, la courbe fait un saut (+4,2 et −2,7 °C). Le premier ressemble à l'événement ;
  le second dépend de la façon dont je relie les étages de PhanDA après le PETM, et la bande passe pendant 1,3 million
  d'années sous la valeur que PhanDA publie pour cet étage, l'Yprésien.
- **Ce n'est pas le seul étage dans ce cas.** PhanDA publie une valeur par étage ; je la place au milieu de l'étage et
  je relie les milieux. La bande couvre cette courbe reliée, pas la valeur publiée sur toute la durée de l'étage. Pour
  six étages (Tortonien, Yprésien, Sélandien/Danien, Ludfordien, Katien, Trémadocien), la valeur publiée dépasse le
  haut de la bande, à 95 dates de la courbe en tout, de 0,6 à 4,0 °C au plus selon l'étage. À 17 de ces dates
  (Tortonien, Yprésien), toute la fourchette publiée de l'étage est au-dessus de la bande. Ma décision « la bande doit
  couvrir PhanDA avec ses incertitudes » n'est donc tenue que pour PhanDA reliée entre ses milieux d'étage.
- Les incertitudes de PhanDA sont maintenant celles que les auteurs publient, les 16ᵉ et 84ᵉ centiles (les valeurs sous
  lesquelles tombent 16 % et 84 % des cas : l'équivalent de plus ou moins un σ), et non plus une conversion que j'avais
  faite à partir d'autres centiles : jusqu'à 2,3 °C d'écart.

Ces relectures ont aussi trouvé, dans mes propres textes, des justifications fausses (un écart attribué à tort à la
résolution d'une série), des chiffres périmés et des formulations trop favorables. Celles qui ont été trouvées sont
corrigées ici.
