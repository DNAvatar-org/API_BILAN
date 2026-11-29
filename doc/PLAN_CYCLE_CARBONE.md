# Variations de CO₂ et de CH₄ d'un clic à l'autre : plan « physique d'abord »

> Écrit avant le passage aux écarts par clic : les états 🔁 dont il parle sont devenus les 🔺⚖️🏭 / 🔺⚖️🐄 de chaque entrée de 🕰.order (config/clics_cyan.js, CO2/scripts/histoire/clics_cyan.py) ; les clics de 🦣 suivent la règle de la cyan (73 sur 🐾), pas les 64 dates d'avant.

Aucun fichier n'a été modifié et rien n'a été téléchargé. Toutes les affirmations reprises ici ont été confirmées par une contre-vérification. Les affirmations réfutées ou non vérifiées sont signalées comme telles.

## 0. Réponse à la question

**Ce que fait le code aujourd'hui.** Aucune évolution naturelle du CO₂ ou du CH₄ n'est calculée entre deux clics. Il n'y a donc pas de dynamique existante à « casser ».
- Hors 📱, les masses de gaz sont posées par la config : racine de l'époque, rampe 🔀 ou état 🔁.
- La seule physique présente est le partage de Henry, et elle est neutralisée.
- En 📱, seul le CO₂ injecté évolue, sous l'effet des puits.

**Ce que dit la littérature.**
- *Échelle géologique.* Le CO₂ suit un équilibre forcé : altération W(T, pCO₂, ruissellement, aire) = dégazage V (+ termes organiques). C'est l'éq. 2 de Walker, Hays & Kasting 1981 : P/P₀ = (V/V₀)^(10/3)·exp(−ΔT/4,11). Un écart de CO₂ vient d'un changement de V (rides, arcs, provinces magmatiques), d'aire altérable, de plantes ou de soleil. Il ne s'impose pas comme un saut de ppm.
- *Quaternaire.* Le cycle glaciaire n'est pas une suite d'événements volcaniques. C'est une réponse interne de l'océan, cadencée par l'orbite (Brovkin 2007 et 2012). Aucun bilan lu ne fait intervenir le volcanisme. L'hypothèse d'un volcanisme déglaciaire existe, mais elle est non vérifiée.

## 1. Audit : ce que fait le code (confirmé)

**1. La seule source des masses : getMasses (API_BILAN/convergence/compute.js:37-63).**
- Elle prend la racine de l'époque, puis applique 🔀⚖️ (interpolation en ln selon bary = ⏳/durée, compute.js:143-176), puis 🔁⚖️ (état imposé).
- En 📱 seulement, elle ajoute le cumul émission − puits océan − puits terres (:57-59).
- Elle est rappelée à chaque pas de convergence (h2o/calculations_h2o.js:423 et 431). Toute modification du CO₂ faite ailleurs est donc écrasée.

**2. Les rampes 🔀⚖️ n'existent que pour 🦠, 🪸, 1b et 🏔.** Partout ailleurs, la masse est constante sur l'époque, puis saute à la frontière. Exemples :
- 🚂 reste à 276,8 ppm de 1750 à 2000, puis passe à 370 ppm.
- ⛄ reste à 4 250 ppm, puis passe à 97 583 ppm à 1b.
- Le ◀⚖️ de 📱 (CH₄ 2100) est mort : le CH₄ reste figé à sa valeur de 2000.

**3. Les états 🔁 sont des masses mesurées mais imposées.** 🍄 en a 3 (PhanDA et Beerling). 🦣 en a 64 (EPICA, chemin 🐾) ou 1 (chemin 🦘).

**4. Les actions 🗻 / 🌋 / 🎇 / ☄️ ne portent aucun CO₂** (clics.js:222-249 ; configTimeline.js:653, 771, 925, 1136). 🗻 et 🌋 ne posent que le voile 🔺🍰⚽, ☄️ ne porte que de l'eau.

**5. Le partage de Henry est neutralisé** (co2/calculations_co2.js:17-118). Deux raisons :
- getMasses rétablit la valeur de l'époque ;
- ⚖️🌊🏭 est réensemencé à l'équilibre de Henry à T₀ à chaque initForConfig (calculations_flux.js:285-292).

Ce n'est pas re-mesuré ici. configTimeline.js:1897-1898 et episteme.js:566 le notent déjà.

**6. Les compteurs 🔺⚖️🏭, 🔺⚖️🌊🏭 et 🔺⚖️🌳🏭 sont remis à 0 à chaque changement d'époque** (clics.js:25, 37-44). Rien n'est mémorisé d'une époque à l'autre.

**7. Les facteurs 🌊🏭 par époque n'ont aucun effet réel.**
- Ce sont des valeurs choisies, sans équation ni mesure derrière.
- Leur seul effet est la porte 0/1 du seed et le pas d'un partage déjà inerte. sinks_ocean.js:101-116 ne lit pas le facteur.
- Incohérences confirmées : le commentaire de calculations_co2.js:39-49 donne ⛄ = 0,0 et 1b = 2,0, alors que la config a ⛄ = 0,5 et 1b = 0. episteme.js:680 attribue « 2,0 pour 1b » à Higgins & Schrag.

**8. Les puits de 📱 sont une perturbation autour de C0** (3 réservoirs océaniques, fertilisation, azote, repousse). Je n'ai pas vérifié leurs valeurs contre les sources citées. Le CH₄ n'y a aucune dynamique.

**9. Le récit alt2sec raconte des mécanismes que le moteur n'a pas.** Exemples : « la glace coupe l'altération », « l'altération enfouit » (texts/epochs_alt2sec.js:63, 246, 286, 296).

**Défaut physique du Henry actuel (confirmé dans le code et recalculé).**
- Le partage est appliqué à la T̄ de l'air de surface, avec r = 50 et 2400 K, plancher à 271,15 K.
- Depuis 280 ppm, l'équilibre donne : −19 ppm à −2,5 K, −23 ppm à −3 K, −45 ppm à −6 K.
- Avec un refroidissement de l'air d'environ −6 K au DMG (valeur courante, non vérifiée ici), ce Henry produirait environ la moitié du ΔCO₂ glaciaire, alors qu'il devrait n'en faire qu'environ un quart. Il compte deux fois la solubilité.
- Le r = 50 est le rapport carbone total océan/air. Or Henry ne porte que sur le CO₂ dissous ; la vraie sensibilité passe par la chimie des carbonates. La pente du pCO₂ de l'eau de mer d'environ 4,2 %/K (Takahashi 1993) est non vérifiée.
- Réserve : le moteur n'applique que la fraction effPump de l'écart à l'équilibre à chaque pas.

## 2. Prérequis d'architecture (sans eux, aucune physique ne tient)

- **A.** getMasses doit lire un stock de carbone porté (air + océan), et non plus la racine de l'époque. Le CO₂ de la config devient la valeur de contrôle comparée au cyan, et la graine du premier clic seulement.
- **B.** Ne plus réensemencer ⚖️🌊🏭 à chaque calcul. Ne plus remettre les compteurs à 0 au changement d'époque. Sinon une injection ou un déséquilibre W − V est oublié au clic suivant.
- **C.** Une injection (en Gt C) doit être partagée entre l'air et l'océan par une chimie des carbonates (facteur de Revelle), pas par r = 50. Avec r = 50, l'air ne garderait qu'environ 1/51 d'une injection, et l'altération n'aurait plus rien à rendre.
- **D. Unités.** Les sources mélangent Gt CO₂ et Gt C (rapport 44/12 ≈ 3,67). Convertir avec les constantes du modèle, sous leur clé de référence unique (lire alphabet.js et dico.js d'abord).

## 3. Mécanismes à coder, du plus solide au moins solide

**M1. Henry appliqué à une température d'océan, et non à la T de l'air.**
- Physique : K0(T,S) a été mesuré en laboratoire (Weiss 1974, non relu ici).
- Il faut la T des zones de ventilation, avec un plancher au gel. sinks_ocean.js:73-84 pondère déjà par zone : à vérifier dans le code.
- Ordre attendu : 6 ppm/°C de T océanique moyenne (Brovkin 2007, §3.2.1, sans changement de circulation ni compensation). Sigman & Boyle 2000 trouvent −30 ppm en boîtes, ce que les GCM jugent surestimé. Brovkin 2012 attribue environ 10 ppm à la solubilité sur environ 40 ppm pour environ 2 °C de SST.
- Coût : O(1) par cycle, linéaire.

**M2. Salinité et volume de l'océan, à partir du niveau marin des calottes déjà porté.**
- Physique : conservation du sel, de l'alcalinité et du DIC, plus la chimie des carbonates.
- Sigman & Boyle : +3 % de salinité donnent +6,5 ppm. Brovkin 2007 : +8 ppm avant compensation, +12 ppm après.
- Coût : O(1), linéaire.

**M3. Compensation des carbonates.**
- C'est une seule équation différentielle sur l'alcalinité, avec τ de 5 à 10 ka. Elle amplifie ou amortit les autres termes.
- Brovkin 2012 : −10 ppm à 110 ka. ATTENTION : le rapport amont donnait +10. C'est réfuté, la compensation amplifie la baisse.
- Brovkin 2007 : récifs et carbonates peu profonds, −12 ppm.
- La constante de temps n'est pas une mesure directe. Statut : modèle de sédiments.
- Coût : linéaire, il faut porter un état d'un clic à l'autre.

**M4. Cycle long : dM/dt = V(t) − W(T, pCO₂, Q, aire) − B_org.**

Loi d'altération, avec des paramètres de terrain plutôt que de GCM :

| Source | Loi ou paramètre | Statut |
|---|---|---|
| Walker 1981 | W/W₀ = (P/P₀)^0,3·exp(ΔT/13,7) | Eₐ en laboratoire (Lagache, 100–200 °C) ; exposant 0,3 mesuré à 2–20 bar, extrapolation aux faibles pCO₂ non vérifiée par les auteurs |
| Walker 1981 | ruissellement ∝ exp((T−285)/60) | GCM, pas une mesure |
| West, Galy & Bickle 2005 | Eₐ = 63 ± 14 kJ/mol (74 ± 29 avec une constante libre) | ajustement sur bassins versants |
| Dessert et al. 2003 | f = R_f·323,44·exp(0,0642·T) ; puits basaltique ≈ 4,08×10¹² mol/an | régression sur rivières (unité °C non revérifiée ligne à ligne) |
| GEOCARB III | ACT = 0,09 (15 kcal/mol), dite vérifiée par Louvat 1997 | terrain |
| GEOCARB III | Γ et RUN | GCM CCM-3 |
| GEOCARB III | FERT = 0,4 | « poorly known » |
| GEOCARB III | f_E = 0,875 (p. 197) | calage sur Ekart 1999, à exclure |
| SCION | Eₐ = 20 kJ/mol | paramètre de modèle, bien plus bas que le terrain ; origine (West 2012) non lue |

Dégazage V(t) :
- Walker 1981 donne le flux actuel : 3,3 ± 1,1×10¹⁴ g CO₂/an (Holland 1978). Ce flux doublerait le carbone océan + air en 400 ka.
- L'évolution passée vient de proxys géométriques multipliés par ce flux actuel. Bornes SCION confirmées : basse par la longueur des zones de subduction et des rifts (Mills 2017/2019, Brune 2017), haute par les modèles cinématiques (Seton 2012, Domeier & Torsvik).
- Statut : proxy × flux actuel.

Mode de résolution selon la durée du clic :
- *Phanérozoïque (clics de 1 à 50 Ma).* Clics bien plus longs que le temps de réponse (≈ 240 ka, Colbourn 2015, non vérifié). Résoudre l'équilibre W = V à chaque clic. Coût : la mise à jour du CO₂ doit entrer comme point fixe dans la boucle Search existante. Une recherche de racine qui relancerait tout le solveur serait imbriquée, donc à éviter. Mesurer le surcoût d'itérations avant de l'adopter (règle ×2).
- *Quaternaire (clics de 1 à 25 ka).* Le thermostat n'est qu'une dérive lente. Intégrer W − V sur chaque clic, avec le stock porté (prérequis B). Coût linéaire.
- *Boule de neige (⛄).* W ≈ 0 sous la glace, donc dM/dt = V. Walker 1981 (p. 9781, confirmé) : environ 1 bar de CO₂ en 20 Ma. Ce mécanisme remplace directement le saut 4 250 → 97 583 ppm par une intégrale sur la durée de ⛄. C'est le gain le plus direct. Coût linéaire.

**M5. Injections des provinces magmatiques et du PETM, en masse de carbone au clic.**
- On injecte la masse, puis M2, M3 et M4 la réabsorbent. Il faut une masse publiée et le partage air/océan C.
- Masses confirmées :

| Événement | Masse | Source et réserve |
|---|---|---|
| Sibérie | ~36 000 Gt C, pic ~5 Gt C/an | Cui 2021, inversion de modèle |
| CAMP | jusqu'à 10⁵ Gt CO₂ ≈ 27 000 Gt C ; pulses de ~5×10¹⁶ mol CO₂ ≈ 600 Gt C sur ~0,5 ka | Capriolo 2020 |
| Deccan | 1 000 à 6 000 Gt C selon le rapport intrusif/extrusif | Hernandez Nava 2021 |
| PETM | ~10 200 Pg C | Gutjahr 2017, dépend du modèle d'âge R07sm et d'un pH initial de 7,75 fixé par modèle |

- Coût : O(1) par clic.

**M6. Puits sans masse chiffrée.** Plantes vasculaires, arc taconique, orogenèse varisque, enfouissement organique du Silurien, Himalaya. Ils se coderaient comme un changement de paramètre de W (aire, lithologie). Mais aucun paramètre n'est mesuré : f_E est un calage, l'aire de l'arc taconique est contestée. Ils restent donc en Δ imposé résiduel tant qu'aucune mesure n'est trouvée.

**M7. Circulation australe, AMOC, fer et pompe biologique.** Il n'existe pas d'équation fermée. Cela demanderait un océan profond, ou un modèle en boîtes à paramètres réglés, donc du calage. C'est un Δ imposé résiduel, avec le statut « modèle seulement ».

**CH₄.** Aucun rapport n'a sourcé de physique du CH₄. La durée de vie par OH et les sources naturelles restent à rechercher. Seul fait de code : le CH₄ est figé en 📱. Pour le Karoo, un chiffre de méthane biogénique (Qiu 2025) est non vérifié.

## 4. Tableau par clic

Légende du statut :
- **mesuré** : masse lue dans une source confirmée ;
- **proxy** : proxy géométrique multiplié par le flux actuel ;
- **modèle** : chiffre issu d'un modèle publié ;
- **inconnu** : aucune masse trouvée.

« Δ résiduel » = valeur de contrôle (cyan) − physique codée. Il ne s'impose que là où aucune physique codable n'existe.

| Clic (Ma sauf mention) | Cause physique documentée | Masse / ppm | À coder | Δ imposé résiduel, statut |
|---|---|---|---|---|
| Précambrien (⚫ 🔥 🦠 🪸 1a 1c 🏂) | non couvert par les rapports, sauf le cas boule de neige | — | M4 (équilibre W = V) | à évaluer après M4 ; inconnu |
| ⛄ → 1b | altération coupée sous la glace, accumulation du dégazage | ~1 bar / 20 Ma (Walker 1981) | M4 avec W ≈ 0 ; supprimer le saut de racine | aucun si la durée de ⛄ suffit ; à mesurer |
| 538,8 → 525,25 | aucune trouvée | — | M4 | non requis si V(t) est disponible ; proxy |
| 525,25 → 481,965 | Kalkarindji, 510,7 ± 0,6 Ma. Mécanisme mis en avant : le soufre, pas le CO₂ | inconnue | M4 ; voile soufré (hors CO₂) | proxy / inconnu |
| 481,965 → 440,83 | altération de l'arc taconique (puits, paléolatitude contestée) ; δ⁷Li à l'Hirnantien (pas une masse) | inconnue | M4 ; M6 si une aire est mesurée | résiduel ; inconnu |
| 440,83 → 419,2 | enfouissement organique et de pyrite (Mulde, Ireviken) confirmé. RÉFUTÉ : « sans province magmatique » est une inférence par absence | inconnue | M4 | résiduel ; inconnu |
| 419,2 → 389,8 | aucune chiffrée | — | M4 | proxy |
| 389,8 → 375 | plantes vasculaires (puits) ; Viluy 376,7 ± 1,7. Le 6 300 → 2 100 ppmv est non vérifié | inconnue | M4 ; M6 bloqué (f_E est un calage) | résiduel ; inconnu |
| 375 → 326,87 | Viluy 364,4 ± 1,7 ; début de l'âge glaciaire. Goddéris 2017 (simulations) : altération liée à l'orogenèse plutôt qu'aux plantes | inconnue | M4 | résiduel ; modèle |
| 326,87 → 292,015 | âge glaciaire, puits varisques non chiffrés | inconnue | M4 | résiduel ; inconnu |
| 292,015 → 271,79 | fin de l'âge glaciaire : abaissement des montagnes + aridité de la Pangée (Goddéris, simulations) | inconnue | M4 (aire, ruissellement) | résiduel ; modèle |
| 271,79 → 256,895 | Emeishan ; signe contesté (préprint, non vérifié) | inconnue | M4 | résiduel ; inconnu |
| 256,895 → 253,07 | aucune | — | M4 | proxy |
| 253,07 → 251,902 (💀) | Sibérie. Extinction à 251,941 ± 0,037 Ma (Burgess, Bowring & Shen 2014, PNAS ; CORRECTION : pas Burgess & Bowring 2015) | 36 000 Gt C, mesuré (inversion) | M5 + M3 + M4 | aucun ; mesuré |
| 251,902 → 239,23 | suite de la Sibérie, sans masse séparée | — | M4 réabsorbe | aucun |
| 239,23 → 216,52 | Wrangellia et épisode pluvial du Carnien (injections documentées) | inconnue | M4 | résiduel ; inconnu |
| 216,52 → 203,55 | aucune | — | M4 | proxy |
| 203,55 → 179,45 | CAMP (pic 201,6–201,1) | ≤ 27 000 Gt C, mesuré | M5 en pulses de ~600 Gt C | aucun ; mesuré |
| même clic | Karoo-Ferrar, Toarcien | 20 500 Gt C (Heimdal 2021) NON VÉRIFIÉ ; 27 400 Gt CO₂ (Svensen 2007) NON VÉRIFIÉ | M5 après lecture des sources | en attente |
| 179,45 → 166,73 | aucune | — | M4 | proxy |
| 166,73 → 117,3 | Paraná-Etendeka / Weissert : RÉFUTÉ dans les attributions du rapport amont (Rocha 2020 est une datation, pas une étude du mercure ; Percival 2023 ne parle pas de baisse de CO₂). Ontong Java / OAE1a : 29 200 Pg C et 8×10¹⁸ mol non vérifiés | — | M4 ; M5 après vérification | résiduel ; inconnu |
| 117,3 → 106,85 | non recherché | — | M4 | proxy |
| 106,85 → 91,645 | OAE2, Caraïbes et/ou Kerguelen | 14 000 à 46 000 Pg C, NON VÉRIFIÉ | M5 après vérification | en attente |
| 91,645 → 69,085 | aucune | — | M4 | proxy |
| 69,085 → 66 | Deccan | 1 000 à 6 000 Gt C, mesuré (fourchette) | M5 au milieu de fourchette | aucun ; mesuré |
| 66 → 57,62 | derniers pulses du Deccan | dans la masse précédente | M4 | proxy |
| 57,62 → 55,85 | province nord-atlantique / PETM | ~10 200 Pg C (modèle) | M5 | aucun ; modèle |
| 55,85 → 34,4 | non recherché (optimum de l'Éocène inférieur, MECO) | — | M4 | résiduel ; inconnu |
| 33,9 → 19,98 | transition Éocène–Oligocène. Seuil de ~750–780 ppmv = MODÈLE (DeConto), dépendant du modèle (Gasson 2014). Cause de la baisse du CO₂ non trouvée | — | M4 | résiduel ; inconnu |
| 19,98 → 2,58 | Columbia River : plus de 95 % entre 16,7 et 15,9 Ma, simple coïncidence avec l'optimum du Miocène moyen. Himalaya (Raymo & Ruddiman 1992) non lu | inconnue | M4 | résiduel ; inconnu |
| 🦣 (2,58 Ma → 11,7 ka) | rétroaction océanique cadencée par l'orbite | voir §5 | M1 + M2 + M3 (+ biosphère) | EPICA − (M1 + M2 + M3) ; modèle |
| 🛖 | non couvert par les rapports | — | M1 et M3 en continu | inconnu |
| 🚂 1750 → 2000 | émissions anthropiques : cause documentée mais absente du code (palier à 276,8 ppm puis saut à 370 ppm) | inventaire historique (à télécharger) | étendre emettre et les puits de 📱 à 🚂 | aucun une fois les données présentes ; mesuré |
| 📱 | émissions + puits (existant) ; CH₄ figé | 973 Gt CO₂ 2000 → 2025 | CH₄ : physique à sourcer | CH₄ ; inconnu |

## 5. Quaternaire : ce que Henry explique et ce qui manque

**Henry corrigé (M1, T de l'océan).** Environ −18 ppm pour −3 °C d'océan moyen, soit environ un quart des 80–90 ppm des carottes (Brovkin 2007). Le Henry actuel, appliqué à la T de l'air, en ferait environ −45 ppm et masquerait ce qui manque.

**Physique codable, de signes opposés :**
- salinité et volume : +6,5 à +12 ppm ;
- biosphère terrestre : +15 ppm après compensation, pour 500–540 Pg C contraints par le δ¹³C benthique (+45 ppm avant compensation, texte de Sigman & Boyle) ;
- compensation des carbonates : −10 ppm à 110 ka (Brovkin 2012) ; carbonates peu profonds : −12 ppm (Brovkin 2007).
- Total de Sigman & Boyle pour solubilité + salinité + biosphère : −8,5 ppm seulement.

**Ce qui manque, sans équation fermée :**
- circulation (AMOC, eau australe) : −30 à −43 ppm ;
- isolement austral : −4 à −20 ppm, facteur 5 selon le modèle ;
- fer subantarctique : −37 ppm (Atlantique et Indien), −7 ppm (Pacifique).

Même Brovkin 2007 n'explique que 65 ppm sur 80–90. Archer 2000 conclut que le mystère reste entier.

**Conséquence pour les 64 états 🐾.** Après le codage de M1 à M3, le Δ imposé résiduel = EPICA − physique codée, avec le statut « modèle, non fermé ». C'est la majeure partie du ΔCO₂, et il ne faut pas le recaler sur Henry. Les chiffres de Kohfeld & Ridgwell 2009 sont NON VÉRIFIÉS (texte inaccessible).

**Avant 800 ka.** Il n'existe pas de courbe continue mesurée.
- Hönisch 2009 (bore) : glaciaires environ 31 µatm plus hauts avant la transition du Pléistocène moyen, interglaciaires semblables.
- Yamamoto 2022 (cires foliaires) : interglaciaires plus bas. Les deux sources se contredisent.
- Martínez-Botí 2015 : la sensibilité du système Terre au Pliocène est moitié moindre ; l'ECS est identique après correction des calottes.
- Rae 2021 : environ 1 500 ppm à l'Éocène. Le Miocène est NON TRANCHÉ (500 ou 550 ppm selon la version du résumé).

## 6. Ordre de travail proposé

Tous les chantiers sont linéaires, sauf le 6, à mesurer.
1. Prérequis A, B, C : stock porté, plus de réensemencement ni de remise à zéro.
2. M1 (Henry à la T de l'océan).
3. ⛄ en dM/dt = V.
4. M2 + M3 ; tester sur 🦣 (DMG et 110 ka).
5. 🚂 avec les émissions historiques.
6. M4 en point fixe dans Search ; tester sur 🦕 et 🐊 en parallèle.
7. M5 (Sibérie, CAMP, Deccan, PETM).
8. Recalculer les résiduels, leur donner un statut dans data/episteme.js, et corriger les incohérences 🌊🏭 et le récit alt2sec.

## 7. Données à télécharger (NON téléchargées ; tailles estimées, non vérifiées)

- **Global Carbon Budget, émissions historiques fossiles et usage des sols depuis 1750.** Source : globalcarbonproject.org / ICOS, xlsx. Quelques Mo. Pour 🚂.
- **CH₄ historique (Law Dome et NOAA, depuis 1750).** NOAA NCEI paleo et gml.noaa.gov, txt, moins de 1 Mo. Pour 🚂 et 📱.
- **Dégazage de Müller et al. 2022 (rides + arcs + sédiments subductés).** Zenodo (lien dans l'article), quelques dizaines de Mo. Pour V(t).
- **Code et forçages de SCION (Mills et al. 2021) : bornes de dégazage, aires basalte/granite.** Dépôt GitHub des auteurs, données MATLAB, de l'ordre de 10 à 100 Mo.
- **Longueurs des zones de subduction et des rifts (Mills et al. 2017, Nat. Commun. 8:1110, 750 Ma → aujourd'hui).** Matériel supplémentaire, moins de 1 Mo.
- **Optionnel : EPICA CH₄ (Loulergue 2008).** NOAA NCEI, moins de 1 Mo, si les 64 états 🐾 ne portent pas déjà le CH₄ (à vérifier dans configTimeline.js:1349-1412).
- **Optionnel : GLiM (Hartmann & Moosdorf 2012), lithologie actuelle.** PANGAEA, environ 100 Mo et plus, pour la part basaltique.

Fichiers du code concernés :
- /Users/dnavatar/Desktop/_dnavatar/site/bilan_radiatif/API_BILAN/convergence/compute.js
- /Users/dnavatar/Desktop/_dnavatar/site/bilan_radiatif/API_BILAN/convergence/clics.js
- /Users/dnavatar/Desktop/_dnavatar/site/bilan_radiatif/API_BILAN/convergence/calculations_flux.js
- /Users/dnavatar/Desktop/_dnavatar/site/bilan_radiatif/API_BILAN/co2/calculations_co2.js
- /Users/dnavatar/Desktop/_dnavatar/site/bilan_radiatif/API_BILAN/ocean/sinks_ocean.js
- /Users/dnavatar/Desktop/_dnavatar/site/bilan_radiatif/API_BILAN/config/configTimeline.js
- /Users/dnavatar/Desktop/_dnavatar/site/bilan_radiatif/API_BILAN/data/episteme.js
- /Users/dnavatar/Desktop/_dnavatar/site/bilan_radiatif/CO2/static/texts/epochs_alt2sec.js