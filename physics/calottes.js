// File: API_BILAN/physics/calottes.js - Calottes de glace continentales (profil plastique + bilan de masse intégré)
// Desc: Je calcule les calottes PERMANENTES posées sur les continents (Antarctique, Groenland, Laurentide, Gondwana…), bande par
//       bande de latitude et par hémisphère, avec des équations publiées — pas de surface posée par époque :
//         · PLACE : le continent de la bande est découpé en cellules, tranches de latitude de 5° × classes de socle, avec l'aire,
//           la latitude et le socle moyens de chacune (data/paleogeo_zones.js, PaleoDEM Scotese & Wright 2018) : les deux
//           variables dont dépend le bilan d'un point. La marge d'une calotte avance d'abord là où le bilan du SOL NU (air libre, au
//           socle de la table, le plateau continental au niveau de la mer, sous l'orbite de la fin du clic) est le plus robuste :
//           les cellules sont rangées par ΔT*, le réchauffement que ce bilan supporte avant de s'annuler — l'ordre dans lequel un
//           refroidissement uniforme les englacerait, froides (haute latitude, socle haut) et enneigées d'abord ; les cellules dont le
//           socle est sous la mer viennent APRÈS la terre émergée, la moins profonde d'abord : sans sol nu où la neige tienne, elles ne
//           s'englacent que par l'avancée de la ligne d'échouage depuis la calotte des terres (Weertman 1974 ; Schoof 2007 ; Bentley
//           et al. 2014, avancée du DMG antarctique sur le plateau). La calotte de
//           fraction a couvre, depuis son SOMMET et dans cet ordre, les cellules que son DÔME ATTEINT — un dôme de rayon R ne
//           couvre que des terres à moins de R de son sommet : la tranche d'une cellule est à la distance max(0, |φ − φ_sommet| −
//           2,5°) du sommet, et la cellule n'est gagnée que si le dôme qui la couvre a ce rayon (sinon la plus proche ; ❔ la portée est
//           celle d'un dôme de l'aire cumulée, sans N ; les cellules sous la mer seulement après toute la terre émergée, dome) —, jusqu'à l'aire a A_bande. Le relief est continu : la marge gagne une cellule par son HAUT, la part couverte d'une cellule est
//           sa part la plus haute (socleCouvert). Le rang est celui du climat du calcul (boîtes, profil méridien), pas une place
//           posée. SOMMET : un des candidats de la bande, la cellule de terre émergée la plus robuste de chaque tranche (la neige ne s'accumule pas
//           sur la mer : la calotte gagne le plateau depuis la terre) ; une calotte NAÎT (a = 0) sur le premier, dans l'ordre de
//           robustesse, dont le dôme GRANDIT — le bilan intégré B̄ reste positif sur le chemin jusqu'à couvrir sa cellule et la
//           suivante, sa seule cellule quand le continent n'en a qu'une (une neige qui tient sur un sommet dont le dôme ne peut
//           pas grandir ne fait pas de calotte) —, sinon sur le plus robuste ; une calotte posée par la config, d'aire connue et
//           de place inconnue, a le sommet du meilleur B̄ à son aire ; une calotte qui existe garde le sien, porté d'un clic à
//           l'autre (📿🗻🧊) tant que son aire est positive et que sa cellule existe à la date ;
//         · GÉOMÉTRIE : un DÔME parfaitement plastique (Nye 1952) sur un socle à l'équilibre d'Airy : τ = ρ_i g H |∇z_s|,
//           z_s = socle déchargé + (1 − ρ_i/ρ_m) H, d'où H = C √s, C = √(2 τ / (ρ_i g (1 − ρ_i/ρ_m))), s la distance à la marge
//           (H² proportionnel à s, solution de |∇(H²)| = constante nulle sur la marge). Une calotte est d'un seul tenant : sur la
//           carte, celle qui couvre la part a / continent du continent de la bande, la terre la plus froide d'abord, forme des
//           morceaux connexes d'aires A_i, de nombre effectif N = (Σ A_i)² / Σ A_i² (PALEOGEO.n_morceaux, ⚛ la connexité sur la carte,
//           ⚠️ le classement T₂ P₂(sin φ) − Γ z, ❔ N = 1 avant 540 Ma ; nDomes : linéaire entre deux parts, au-delà de 0,95 la dernière,
//           N = 1 à aire nulle) ; un même nombre de km² de glace éparpillés sur plusieurs reliefs fait des dômes plus petits et plus
//           minces (H ∝ √R) que s'ils formaient un seul dôme. La calotte est N dômes égaux (⚠️ des morceaux de même aire), chacun de
//           rayon R = √(a A_bande / (N π)) : V = N (8π/15) C R^(5/2) = N^(−1/4) (8π/15) C (S/π)^(5/4), V ∝ S^(5/4) à N donné (la loi
//           d'échelle des calottes plastiques ; Paterson 1972, Rev. Geophys. 10:885 ; Bahr, Pfeffer & Kaser 2015, Rev. Geophys. 53:95,
//           γ = 5/4) ; τ = PALEOGEO.tau_Pa, fermé sur le volume et l'aire posés de l'Antarctique par le script de la table
//           (CO2/scripts/paleogeo/paleodem_zones.py) avec le même dôme à N = 1 (l'Antarctique posé est d'un seul tenant) : une seule
//           loi, une seule géométrie, un seul τ. Les anneaux de chaque dôme, du sommet à la marge, sont les cellules couvertes dans
//           l'ordre où la marge les a gagnées, chaque cellule pour sa part dans chaque dôme (❔ croissance concentrique : la première
//           cellule est le sommet, la dernière gagnée est la marge ; la table ne donne que la latitude des cellules, pas leur
//           longitude) ; épaisseur moyenne
//           exacte de chaque anneau ;
//         · isostasie RETARDÉE : le socle s'enfonce de d, qui relaxe vers l'équilibre d'Airy (ρ_i / ρ_m) H au temps τ_b
//           (asthénosphère relaxante locale, Le Meur & Huybrechts 1996, Ann. Glaciol. 23:309, éq. 1 et 4) ; τ_b = 4π η / (ρ_m g λ),
//           demi-espace visqueux de Haskell (Schubert, Turcotte & Olson 2001, Mantle Convection, éq. 5.2.32) ; ⚠️ η = 10²¹ Pa·s
//           mesure posée (tirée du soulèvement daté de la Fennoscandie : Haskell 1935 ; Mitrovica 1996, 0,65–1,1e21) ;
//           λ = (3 000 / 1 350) × largeur de la charge, le rapport de Schubert et al. pour la Fennoscandie (⚠️ un seul cas), largeur
//           = 2 × le rayon du dôme unique qui couvrirait le continent de la bande (❔ la déformation garde la largeur de la plus grande
//           charge, celle qui compte quand une calotte fond ; sans N) ; socle porté par cellule, z = socle déchargé + H − (ρ_i/ρ_m) H −
//           écart. Le socle resté bas sous une calotte qui fond l'expose à l'air plus chaud (Abe-Ouchi et al. 2013, Nature 500:190) ;
//         · BILAN INTÉGRÉ sur toute la calotte, chaque cellule à SA latitude et SON altitude (Weertman 1976, Nature 261:17 ;
//           Pollard 1978, Nature 272:233). AIR LIBRE d'un point (sommet de la couche limite) : au niveau de la mer, la température
//           zonale du bilan méridien à sa latitude, T̄ + MERIDIEN.ecart(sin φ) (physics/meridien.js), décalée de l'écart des boîtes
//           de sa bande à celles de l'état (physics/saisons.js, mode saisonnier de North et al. 1981 : boîte CALOTTE, l'air qui
//           traverse la calotte et que son albédo refroidit ; boîte TERRE LIBRE), et son cycle annuel, celui de ces boîtes, forcé par
//           les harmoniques de l'insolation À LA DATE de chaque sous-pas (obliquité et précession). L'AIR SUR LA GLACE va de la
//           terre libre au bord à la boîte calotte vers l'intérieur : l'air entre par le
//           bord avec la terre libre et prend la température de la glace en avançant ; un anneau du dôme lit la part φ de la boîte
//           calotte, φ = sa distance moyenne au bord rapportée à celle du disque (R/3), plafonnée à 1 (❔ profil linéaire, saturé ;
//           contrôle 📖 : bilan de masse du transect K, Groenland ouest, van de Wal et al. 2012, ESSD 4:31 — ligne d'équilibre
//           1 553 m mesurée, le profil donne trop de fonte au bord). Les DEUX BOÎTES sont celles de la calotte calculée, pas de
//           l'état : sa surface change le co-albédo de la bande, dont la moyenne répond par le modèle diffusif de North, et les parts
//           des trois boîtes (SAISONS, pour) — une calotte qui grandit refroidit son air et efface la terre libre chaude qui la
//           bordait. Un sol nu lit la terre libre. ALTITUDE : une seule lecture de la colonne — l'air libre monte selon le profil de
//           la zone du point (radiative/calculations.js : parcelle adiabatique sèche puis humide, Pierrehumbert 2010 éq. 2.33 ;
//           hors des tropiques, gradient de Held 1982 à la stabilité de la zone barocline). SURFACE DE LA GLACE : racine du BILAN
//           D'ÉNERGIE de la neige sèche sous cet air (colonne) — soleil absorbé, ciel de Brutsaert 1975 sous les nuages bas et
//           moyens mesurés au-dessus de la glace (CALIPSO-GOCCP), émission de la neige, flux sensible de transfert neutre réduit
//           en air stable par la fonction de Louis 1979 —, au vent du point : vent de pente de Ball 1960 (équilibre flottabilité de
//           l'inversion / Coriolis / frottement d'une couche de profondeur h ; Parish & Bromwich 1987) sur la pente du profil de
//           Vialov 1958, composé au vent de fond mesuré au sommet des dômes (Dôme C, Aristidi et al. 2005 ; Summit, jauge).
//           L'inversion sort du bilan, sans régression posée. Par saison (bilanPoint), la surface suit cette racine au premier ordre
//           et ne dépasse pas 0 °C : l'inversion d'hiver vient du bilan, celle d'été disparaît quand la neige fond.
//           Contrôles 🎯 : surface annuelle des stations du plateau antarctique (Fortuin & Oerlemans 1990), inversions d'été et
//           d'hiver du Groenland (Summit ; transect K, van den Broeke et al. 2008). Un SOL SANS GLACE (le sommet d'une calotte qui
//           n'est pas née) n'a pas d'inversion de neige : il conduit et stocke la chaleur et absorbe le soleil d'été. Sa surface suit
//           l'air libre, parti de la boîte terre libre au niveau de la mer (❔ pas d'inversion propre à l'altitude sur un sol nu).
//           Le bord d'une calotte est la dernière cellule gagnée, la moins favorable, la plus mince et la plus proche de l'air de
//           la terre libre : c'est là qu'elle fond, ce qui borne sa taille ;
//         · accumulation : la précipitation MESURÉE de la latitude sur la terre (GPCP v2.3 1991–2020, Adler et al. 2018,
//           Atmosphere 9:138 ; data/gpcp_precipitation.js, terre et mer séparées), à l'échelle de l'eau que porte l'air de l'époque :
//           P = P_mes(φ) × W(T(x)) / W(T_mes(x)), W = ε e*(T)/g la vapeur saturante de la colonne (sur la glace sous le point triple),
//           T(x) = T̄ + T₂ P₂(x) le profil du bilan de North, T_mes(x) celui de la période de la mesure (T̄ = 14,4 °C, ERA5 ; T₂ = −28 °C,
//           North et al. 1981, ❔ observé avant 1981, hémisphère nord) ; dans un clic, T(x) suit le climat interpolé (CLIMAT DU CLIC).
//           Réponse THERMODYNAMIQUE de la convergence P − E (Held & Soden 2006, J. Climate 19:5686 : Clausius-Clapeyron ; sur la
//           glace E ≈ 0 et P est la convergence ; ❔ la part recyclée des terres mesurée dans P est mise à la même échelle ; la
//           circulation de la mesure est gardée) ; ❔ la terre et la mer d'aujourd'hui pour la géographie
//           de toute époque ; ❔ uniforme en longitude sur la terre de la latitude. Une surface gelée n'évapore pas (❔ sublimation,
//           7 à 12 % de P mesurés : van Wessem et al. 2018, Box & Steffen 2001). Le transport d'humidité en diffusion d'un modèle
//           zonal (Siler, Roe & Armour 2018) ne donne qu'une moyenne de la latitude, sans rails des dépressions, sans contraste
//           terre/mer ni relief : à 60° N, P − E ≈ 290 kg m⁻² an⁻¹ (330 sur la glace avec l'évaporation de la mer libre) contre
//           650–690 mesurés sur la terre. La précipitation d'un point suit la vapeur
//           saturante de l'air libre au-dessus de lui (sur la glace, le sommet de la couche d'inversion) rapportée à celle de la
//           surface que voit la mesure, la géographie de 0 Ma avec sa glace posée (le masque GPCP la compte comme terre) :
//           P × e*(point)/⟨e*⟩_mesure (Huybrechts & Oerlemans 1990, Pollard & DeConto 2012) — une glace pareille à celle
//           d'aujourd'hui reçoit la mesure ; plus haute ou plus froide, moins (intérieur sec, marges humides) ; les jours de gel
//           seulement (la pluie ne s'accumule pas) ;
//         · fonte : BILAN D'ÉNERGIE DE SURFACE d'une surface qui fond (à 0 °C), Q = τ(1 − α) S + LW↓ − σT₀⁴ + H + LE, linéarisé
//           autour de T₀ en Q = absorbé + c₀ + c₁ (T_a − T₀) : S = insolation journalière À LA DATE au nœud (physics/orbite.js et
//           physics/saisons.js) × Soleil de l'époque, τ(1 − α) = part absorbée au sol par une neige sèche, une neige mouillée ou une
//           glace nue (transfert solaire du modèle, physics/meridien.js) ; LW↓ = ε σ T_a⁴, ciel clair de Brutsaert 1975 (Water Resour. Res.
//           11:742), ε = 1,24 (e_a/T_a)^(1/7), nuages bas et moyens du modèle noirs à T_a (❔ les moyens sont plus froids) ;
//           H et LE par la formule de transfert neutre de Monin–Obukhov, C = κ² / [ln(z_v/z₀) ln(z_T/z₀)] (❔ stabilité négligée,
//           z_h = z₀), vent et rugosité MESURÉS (van den Broeke et al. 2008, The Cryosphere 2:179, table 2), humidité de surface du
//           modèle, chaleur latente et c_p des mêmes courbes que le profil. Chaque jour s'écarte du cycle annuel selon une loi
//           normale d'écart-type σ = 1,66 − 0,15 min(T, 0) K (Seguinot & Rogozhina 2014, J. Glaciol. 60:603, éq. 3, ERA-40 sur le
//           Groenland ; ❔ appliquée aussi aux terres sans glace ; au-dessus de 0 °C σ garde sa valeur de 0 °C) : fonte attendue
//           E[max(0, Q)]/L_f en forme semi-analytique (celle des degrés-jours de Calov & Greve 2005, J. Glaciol. 51:173, éq. 6,
//           autour du seuil T* = −(absorbé + c₀)/c₁) sur 24 nœuds de l'année ; une NEIGE SÈCHE ne fond que le jour où son propre bilan,
//           sous son albédo, atteint la fusion (seuil T*_sec), puis fond mouillée (fonteJour, la même loi pour la neige des terres et
//           la banquise, EARTH.glaceSaisonniere) ; neige de l'année fondue d'abord, puis glace nue
//           (Reeh 1991, Polarforschung 59:113) ; REGEL de la fonte M de l'année dans le névé : son froid, (c_i/L_f) max(0, −T̄) ×
//           neige, et la rétention capillaire de la neige restante, (ρ_e/ρ_o − 1)(neige − M), nulle en zone d'ablation (Pfeffer et
//           al. 1991, sous la forme de Janssens & Huybrechts 2000, Ann. Glaciol. 31:133, écrite par Reijmer et al. 2012, The
//           Cryosphere 6:743, éq. 5 ; ρ_o = 300, ρ_e = 960 kg/m³ mesurées). Pas de facteur degrés-jours : ceux de Braithwaite 1995
//           (J. Glaciol. 41:153, neige ~3, glace ~8 mm d'eau par °C·jour) sont un contrôle 🎯 du rapport fonte / degrés-jours.
//           L'orbite est celle de la DATE de chaque sous-pas (âge de fin du clic + temps restant), lue entre les deux lignes de la
//           table La2004 (pas de 1 ka) qui l'encadrent ; ⚠️ T̄ et T₂ (moyenne annuelle) sont ceux de la fin du clic (ils demandent
//           le solveur) ;
//         · ALBÉDO de la calotte (lu par le co-albédo de sa zone, physics/meridien.js) : moyenne annuelle pondérée par
//           l'insolation, neige sèche hors fonte, neige mouillée puis glace nue pendant la fonte (probabilité de fonte de chaque nœud) ;
//         · NAISSANCE sur le plus robuste des sommets dont le dôme peut grandir (PLACE), puis ÉQUILIBRE : l'aire où le bilan
//           intégré s'annule, plafonnée par le continent de la bande ;
//         · EXISTENCE : une calotte n'existe que dans un monde à océan (h2o/calculations_h2o.js, mondeOcean) ; hors de lui l'eau n'a
//           pas de phase condensée (au-dessus de son point critique, ou toute en vapeur) ou aucune atmosphère ne porte de neige :
//           aire, masse et albédo nuls, socle qui relaxe sans charge ;
//         · ÉTAT PORTÉ (DATA['🗻']['🍰🗻🧊'], le socle ['🔺📏🗻🧊'] par cellule et le sommet ['📿🗻🧊'], datés 📅🗻🧊) : au clic sur
//           la frise, l'état est l'état initial de l'époque (EPOCH['🚩'], celui où la chaîne de clics y arrive : CLICS.frise) ; les
//           aires sourcées de la CONFIG (EPOCH['🗻']['🍰🗻🧊']) sont la référence du niveau de la mer, et l'état de ⚫ (socle à
//           l'équilibre, sommet à placer) ; au clic time, il
//           part de l'état du clic précédent et avance sur le temps écoulé par la CONSERVATION DE LA MASSE,
//           dV/dt = a A_bande B̄ / ρ_i (plafond : le continent de la bande, le surplus part à la mer), avec le socle. Variable
//           intégrée q = V^(1/5) : pour N dômes égaux, dq/dt = (π/5) ((8π/15) C)^(−4/5) N^(1/5) B̄ / ρ_i, fini à la naissance et
//           constant à bilan constant, et l'aire de V est N^(1/5) fois celle d'un dôme de volume V, N pris à l'aire (point fixe en 4
//           itérations, N^(1/5) varie peu). Heun en sous-pas bornés par τ_b / PAS_PAR_REBOND (la ligne d'échouage suit l'écart du
//           socle, qui relaxe en τ_b : un schéma explicite doit résoudre ce temps) et par le temps propre de la calotte,
//           ρ_i max(H̄, tolérance) / max(accumulation, fonte), sur les MEMOIRE_ANS derniers ans du clic, jusqu'à sa fin (le
//           forçage change à chaque sous-pas) ; avant, Euler implicite de la même loi en pas qui doublent sous la MOYENNE DES BILANS
//           de quatre orbites espacées d'un quart de précession au milieu de cet intervalle (un pas de plusieurs cycles orbitaux ne
//           tient pas l'orbite d'une date ; la fonte est convexe en insolation d'été ; ⚠️ quatre phases de la précession, obliquité et
//           excentricité du milieu), borné par l'équilibre de ce bilan moyen (stable, un clic plus long avance plus loin) ; socle exact sous une charge linéaire sur chaque pas.
//           CLIMAT DU CLIC : interpolé linéairement entre celui du départ (🌡️🗻🧊, T̄ et T₂ du calcul qui a daté l'état porté) et
//           celui de l'arrivée (ce calcul), en écart des boîtes de la bande, ΔT̄ + ΔT₂ ⟨P₂⟩ de sa zone (❔ uniforme dans la bande ;
//           l'humidité apportée et les nuages restent ceux de l'arrivée) ; sans lui, un clic d'un extremum à l'autre vivrait toute sa
//           durée au climat de son arrivée.
//         · MASSE : ρ_i Σ V des calottes du pas (🧮⚖️🗻🧊, posée par physics/meridien.js), engagée avec elles (⚖️🗻🧊) ; c'est la
//           glace continentale du partage de l'eau (h2o/calculations_h2o.js).
//       Contrôles 🎯 (pas des entrées) : accumulation moyenne de l'Antarctique posé, 143 ± 4 kg m⁻² an⁻¹ (Arthern et al. 2006, JGR
//       111:D06107) ; celle du Groenland, 300 ± 24 (Bales et al. 2009, JGR 114:D06116) à 337 ± 48 (Burgess et al. 2010, JGR
//       115:F02004) ; rapport fonte / degrés-jours positifs sur le Groenland, neige ~3 et glace ~8 mm d'eau par °C·jour (Braithwaite
//       1995) ; température annuelle à 2 m des stations S5, S6, S9 du Groenland ouest (van den Broeke et al. 2008, table 2) ;
//       volume du Groenland (BedMachine v3, 2,99e6 km³). Pas des contrôles (📖) : le bilan de masse de ces stations (la forme de
//       l'inversion hivernale regarde leur fonte d'été) et la masse des calottes portées (τ est fermé sur le volume de Bedmap2).
//       Approximations DÉCLARÉES : une calotte par bande et par hémisphère, de N dômes égaux (⚠️ des morceaux de même aire ; ⚠️ la
//       part du continent couverte, la terre la plus froide d'abord ; ❔ N = 1 avant 540 Ma), dont la portée en latitude (❔ celle
//       d'un dôme de l'aire cumulée) ne voit pas la longitude ;
//       chaque cellule à sa latitude et à son socle moyens (❔ socle uniforme dans la cellule, centré sur sa moyenne et contenu
//       dans sa classe, pour la part que couvre la marge) ; ⚠️ rang des cellules fixé sur un calcul (orbite de la fin du clic) ;
//       ❔ le plateau continental est rangé comme une terre au niveau de la mer ; la glace qui le couvre n'est POSÉE que là où elle
//       ne flotte pas, ρ_i H ≥ ρ_w d (echouage ; ❔ anneaux concentriques ; le socle sous la mer est l'hypsométrie de toute la
//       mer du continent de la bande, couverte la moins profonde d'abord, hypsometrieMarine : ❔ socle uniforme dans chaque cellule) : au-delà de la ligne
//       d'échouage, une plate-forme, sans poids sur le socle ni place dans le bilan de masse de la glace posée ;
//       ⚠️ l'écart du socle est porté par cellule : une cellule qui change de rang garde son écart, pas son enfoncement ; relief
//       du socle ignoré dans la loi plastique (il s'ajoute sous la glace) ; plateaux continentaux jusqu'au seuil du continent de la
//       table compris (PALEOGEO.socle_continent_m, −1 000 m) ;
//       socle SANS glace : la charge, c'est ce fichier
//       qui la pose, la table la retire, même croûte pour les deux calottes (glace de la carte 0 Ma retirée cellule par cellule,
//       rebond d'Airy et recharge d'eau de mer des socles restés sous la mer ; sur les cartes qui copient la carte 0 Ma,
//       l'empreinte transportée de la calotte reçoit ce socle déchargé, ⚠️ relief propre de la carte remplacé ; ⚠️ l'aire
//       antarctique posée est une entrée de τ ; Groenland fermé sur BedMachine v3, ⚠️ socle chargé uniforme ; ⚠️ marche de 80 à
//       85 Ma : les reconstructions plus anciennes restent au niveau chargé) ; boîte calotte de la bande (moyenne et cycle) sur toute
//       la calotte et terre libre de la bande mêlées selon la distance au bord, boîtes de la calotte calculée à T moyenne de bande
//       linéarisée (réponse de North ; colonnes exactes à chaque kelvin entier de décalage, linéaires entre deux), cycle indépendant de l'altitude ; ⚠️ vent et rugosité de la zone d'ablation du Groenland ouest pour toutes les
//       calottes et terres ; un seul τ_b par bande ; avant la première carte (540 Ma) :
//       la terre de l'époque (1 − 🍰🗻🌊) dans les bandes tropicales et moyennes d'abord, aux pôles seulement ce qui dépasse leur aire (❔ sans carte :
//       aucune glaciation entre 2,2 et 0,72 Ga, Hoffman et al. 2017 ; Rodinia aux basses latitudes, Li et al. 2008 ; Nuna sans données
//       suffisantes, Meert & Santosh 2022), à la fois continent et terre émergée (❔ pas de plateau continental distinct), répartie par classe de socle comme la terre émergée de toutes les bandes de la carte de 540 Ma, dans
//       la tranche du milieu de la bande (❔).
//       Terre de chaque bande (parts) : le continent (socle > −1 000 m, toutes ses cellules) porte les calottes ; la terre émergée
//       (cellules de socle > 0) est la terre thermique et d'albédo du bilan méridien et de l'albédo planétaire — une seule source
//       par bande et par date.
// Version 1.40.0 — sous-pas de Heun de la fin du clic : τ_b / PAS_PAR_REBOND (la calotte marine et son socle sont résolus ensemble).
// Version 1.39.0 — air libre barocline : gradient min(Γ_p, Γ_h) par couche (RADIATIVE.gradientBarocline), comme le transfert.
// Version 1.39.0 — air libre : σ_I de EARTH.PROFIL (jauge).
// Version 1.38.0 — air libre des calottes : stabilité de la zone barocline avec sa part humide (RADIATIVE.stabiliteHumideEtat).
// Date: [December 15, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.

(function () {
    'use strict';

    const K = {
        RHO_MANTEAU: 3300,       // [kg/m³] manteau supérieur (Turcotte & Schubert 2014) — isostasie
        // Bilan d'énergie de surface. Contrôle 🎯 (pas une entrée) : facteurs degrés-jours de Braithwaite 1995, neige ~3, glace ~8
        // kg m⁻² °C⁻¹ j⁻¹ (mm d'eau par °C·jour), comparés à fonte / degrés-jours positifs du modèle (ddf_neige, ddf_glace).
        KARMAN: 0.40,            // [-] constante de von Kármán (mesurée, Högström 1996, Boundary-Layer Meteorol. 78:215 : 0,40 ± 0,01)
        Z_VENT: 10,              // [m] hauteur du vent mesuré (van den Broeke et al. 2008, table 2)
        Z_TEMPERATURE: 2,        // [m] hauteur de la température de l'air (même table)
        // ⚠️ MESURE RÉGIONALE : rugosité d'une neige, minimum de mars aux stations S5 et S6 (~10⁻⁴ m ; 10⁻⁵ à S9, jusqu'à 2·10⁻² sur
        // la glace rugueuse de fin d'été) — van den Broeke et al. 2008, § 3.1 et table 2 ; z_h = z₀ (❔ Andreas 1987 le donne pour
        // une neige lisse ; sur la glace rugueuse z_h ≪ z₀ compense en partie un z₀ plus grand).
        Z0_M: 1e-4,              // [m]
        // ⚠️ FOURCHETTE MESURÉE, milieu : vent moyen annuel à 10 m sur la zone d'ablation du Groenland ouest, 5,0 / 6,4 / 7,3 m/s
        // à S5 / S6 / S9 (van den Broeke et al. 2008, table 2) → 6,15, appliqué à toutes les calottes et terres.
        VENT_SURFACE_M_S: 6.15,  // [m/s]
        BRUTSAERT_A: 1.24,       // [-] émissivité du ciel clair ε = 1,24 (e_a/T_a)^(1/7), e_a en hPa (Brutsaert 1975, éq. 11)
        BRUTSAERT_N: 7,          // [-] exposant 1/7 de la même formule
        SIGMA_FONTE_K: 1.66,     // [K] écart-type des températures journalières à 0 °C (Seguinot & Rogozhina 2014, éq. 3)
        PENTE_SIGMA: -0.15,      // [K/°C] sa pente sous 0 °C (même régression, ERA-40 1958–2001 sur le Groenland, r² = 0,79)
        RHO_NEIGE_SECHE: 300,    // [kg/m³] névé sec (Janssens & Huybrechts 2000, d'après Pfeffer et al. 1991)
        RHO_NEIGE_MOUILLEE: 960, // [kg/m³] névé saturé d'eau (même source)
        NOEUDS: 24,              // nœuds de l'année du cycle annuel (degrés-jours stochastiques) — résolution, pas un réglage
        // Inversion de surface : BILAN D'ÉNERGIE de la neige sèche (colonne, surfaceSous). Stabilité de Louis 1979 (Boundary-Layer
        // Meteorol. 17:187, éq. 15) : F_h = 1/(1 + 3b Ri √(1 + d Ri)), b = d = 5 (ajustés par Louis sur Businger-Dyer).
        LOUIS_B: 5,              // [-]
        LOUIS_D: 5,              // [-]
        NEWTON_MAX: 40,          // pas de Newton au plus du bilan de surface couplé au vent — numérique
        // VENT DE SURFACE AU-DESSUS DE LA GLACE SÈCHE : vent de pente d'une couche d'inversion (Ball 1960, Antarctic Meteorology, Pergamon, 9–16 ;
        // Parish & Bromwich 1987, Nature 328:51 ; 2007, MWR 135:1961), équilibre flottabilité / Coriolis / frottement d'une couche
        // de profondeur h : g (Δθ/θ) h sin α = V √(C_D² V² + f² h²), Δθ = Ta − Ts l'inversion du bilan de surface (couplés : point
        // fixe), sin α = τ/(ρ_i g H) la pente du dôme plastique (Nye 1952) au point, C_D neutre à Z_VENT sur Z0_M, f = 2Ω sin φ.
        // ❔ Ω de la Terre actuelle (IERS : 7,2921e-5 rad/s) à toute époque.
        OMEGA_RAD_S: 7.2921e-5,  // [rad/s]
        // VENT DE FOND (synoptique) au-dessus de la glace, MESURÉ au SOMMET d'un dôme, là où la pente et donc le vent de Ball sont
        // nuls : Dôme C 2,9 m/s (Aristidi et al. 2005, A&A 430:739, moyenne de la station automatique) pour le sud ;
        // le nord : jauge GLACE.VENT_FOND_N_M_S (Summit, sommet du Groenland). Composé au vent de pente en quadrature (vent de
        // pente le long de la pente, vent de fond de direction quelconque : ❔ composantes indépendantes, ⟨U²⟩ = V² + U_f²).
        // ❔ la mesure d'aujourd'hui de chaque hémisphère pour toute calotte de cet hémisphère.
        VENT_FOND_S_M_S: 2.9,    // [m/s]
        // Profil de surface d'un dôme en loi de Glen n = 3 sur socle plat (Vialov 1958 ; Paterson 1994 éq. 11.13) :
        // H = H₀ (1 − (ρ/R)^(4/3))^(3/8) — pente NULLE au sommet, contrairement au dôme plastique (cuspide τ/(ρ_i g H₀)).
        VIALOV_N: 3,
        // Couverture des nuages bas et moyens MESURÉE AU-DESSUS DE LA GLACE (CALIPSO-GOCCP v3.1.2 2010, Chepfer et al. 2010 ;
        // CO2/scripts/mesures/goccp_calottes.py, moyenne annuelle, 1 − (1 − bas)(1 − moyens) comme la couverture du modèle) :
        // Groenland 65–80° N, 55–25° W : bas 0,238, moyens 0,354 → 0,508 ; plateau antarctique : bas 0,128, moyens 0,222 → 0,321.
        // ❔ la glace d'aujourd'hui de chaque hémisphère pour toute calotte de cet hémisphère (comme GPCP pour la précipitation).
        COUVERTURE_GLACE: { N: 1 - (1 - 0.2381) * (1 - 0.3539), S: 1 - (1 - 0.1275) * (1 - 0.2217) },
        PAS_COLONNE_M: 100,      // [m] pas de la table T(z), p(z) de la colonne d'un point (montée de la loi adiabatique) — numérique
        // ⚠️ MESURE POSÉE : viscosité moyenne du manteau jusqu'à ~1 400 km, tirée du soulèvement daté de la Fennoscandie par
        // l'équation du demi-espace visqueux (Haskell 1935 ; Mitrovica 1996, JGR 101:555 : 0,65–1,1e21 Pa·s)
        VISCOSITE_MANTEAU: 1e21, // [Pa·s]
        // ⚠️ λ / largeur de la charge : 3 000 km pour les 1 350 km de la Fennoscandie (Schubert, Turcotte & Olson 2001, ch. 5), un seul cas
        LAMBDA_SUR_LARGEUR: 3000 / 1350,
        MEMOIRE_ANS: 1e5,        // [an] fin d'un clic intégrée en Heun ; avant, Euler implicite en pas doublés (coût borné)
        // Sous-pas de Heun par temps de rebond τ_b du socle — numérique. La perte à la ligne d'échouage (Schoof 2007, h*^4,75) suit
        // l'écart du socle sous la marge, qui relaxe en τ_b : la calotte marine et son socle forment un système couplé à ce temps.
        // Heun rend e^(−x) par 1 − x + x²/2, x = pas / τ_b : 36 % d'erreur par pas à x = 1, 0,3 % à x = 1/4 (Süli & Mayers 2003,
        // § 12.5). Mesuré sur S_pol de 🛖, climat figé, 30 ka : 1 → la calotte saute de ±0,02 de sa bande d'un pas à l'autre sans
        // se poser (0,405 à 0,446) ; 4 → 0,4446 ; 16 → 0,4460 (équilibre du bilan : 0,4463).
        PAS_PAR_REBOND: 4,       // [-]
        QUART_PRECESSION_ANS: 5750,   // [an] quart de la période climatique de la précession, ~23 ka (Berger 1978)
        // Ligne d'échouage (Schoof 2007) : n de Glen ; A de Glen MESURÉ, loi d'Arrhenius de Cuffey & Paterson 2010 (The Physics of
        // Glaciers, 4e éd., éq. 3.35 et table 3.4 : A* = 3,5e-25 Pa⁻³ s⁻¹ à T* = −10 °C homologue ; Q = 60 kJ/mol sous T*, 115 kJ/mol
        // au-dessus ; table 3.4 restituée à ≤ 2 % de −30 à 0 °C), moyenné sur la colonne qui passe la ligne (perteMarine) ;
        // ⚠️ C de l'expérience idéalisée MISMIP3d (Pattyn et al. 2013, J. Glaciol. 59:410 : C = 10⁷ Pa m^(−1/3) s^(1/3), frottement de
        // Weertman d'exposant m = 1/3) : le frottement n'existe qu'en champ inversé, sans valeur continentale publiée à cet exposant.
        GLEN_N: 3,               // [-] Glen 1955 (Cuffey & Paterson 2010, § 3.3)
        GLEN_A_ETOILE: 3.5e-25,  // [Pa⁻³ s⁻¹] A à T* (C&P 2010 table 3.4, ± ≈ 20 % selon la glace)
        GLEN_T_ETOILE: 263.15,   // [K] T* homologue (C&P 2010 éq. 3.35)
        GLEN_Q_FROID: 6e4,       // [J/mol] énergie d'activation sous T* (C&P 2010 p. 76)
        GLEN_Q_CHAUD: 1.15e5,    // [J/mol] énergie d'activation au-dessus de T* (C&P 2010 p. 76)
        GLEN_COUCHES: 200,       // [-] couches de la moyenne verticale de A^(−1/n) (midpoint ; numérique, 200 → 2000 : < 1e-5)
        SCHOOF_C: 1e7,           // [Pa m^(−1/3) s^(1/3)]
        SCHOOF_M: 1 / 3,         // [-]
        PLAGE_RANG_K: 40         // [K] plage de la recherche de ΔT* (rang des cellules), 10 bissections : 0,08 K — numérique
    };
    // Bandes : chaque zone d'EARTH.ZONES (bornes en sin φ, la seule définition) dans chaque hémisphère (h, signe de la latitude) ;
    // aire = 2πR² Δsin φ par hémisphère. Ordre : pôles, moyennes latitudes, tropiques, le sud avant le nord.
    const BANDES = [];
    for (const z of window.EARTH.ZONES.slice().reverse()) {
        for (const h of [-1, 1]) BANDES.push({ cle: (h < 0 ? 'S_' : 'N_') + z.cle, zone: z.cle, h: h, x0: z.x0, x1: z.x1 });
    }
    /** Rapport ρ_i/ρ_m de l'isostasie d'Airy : enfoncement du socle par mètre de glace. */
    const isostasie = () => window.CONST.RHO_GLACE / K.RHO_MANTEAU;
    /** Pente de surface sin α AU POINT ρ [m] d'un dôme de rayon R [m] : profil de Vialov 1958 (Glen n = 3, Paterson 1994 éq. 11.13)
     *  de même hauteur H₀ = C √R et même rayon que le dôme plastique de la géométrie, surface = (1 − ρ_i/ρ_m) H sur socle d'Airy :
     *  sin α = (1 − ρ_i/ρ_m) (H₀/2R) (ρ/R)^(1/3) (1 − (ρ/R)^(4/3))^(−5/8) — nulle au sommet (pas la cuspide plastique τ/(ρ_i g H₀)). */
    const pente = (rho, R) => {
        const u = rho / R, n = K.VIALOV_N, H0 = plastique() * Math.sqrt(R);
        return (1 - isostasie()) * H0 / (2 * R) * Math.pow(u, 1 / n) * Math.pow(1 - Math.pow(u, (n + 1) / n), -(n + 2) / (2 * n + 2));
    };
    /** Classes de socle de la table et cellules d'une bande (tranches × classes, indice j · NCLASSES + k). */
    const nClasses = () => window.PALEOGEO.socle_bornes_m.length + 1;
    const nCellules = () => window.PALEOGEO.tranches * nClasses();
    /** La cellule i est-elle de la terre émergée ? Sa classe de socle k est au-dessus de la mer (borne basse k − 1 ≥ 0). */
    const emergee = (i) => { const k = i % nClasses(); return k > 0 && window.PALEOGEO.socle_bornes_m[k - 1] >= 0; };

    /** Paléogéographie de la date courante (INTERIEUR.ageCourant) : { cle: cellules de la bande }, chaque bande { N, aire [part de
     *  la bande], lat [°], x = sin |φ|, socle [m] par cellule, cellules (indices des cellules non vides), continent, emerge }. Entre
     *  deux cartes de 5 Ma : aire interpolée, latitude et socle moyens des deux cartes pondérés par leurs aires (une cellule vide
     *  n'existe pas à cette date). Avant la première carte : terre de l'époque (1 − 🍰🗻🌊) hors des pôles, répartie par classe de socle comme la
     *  terre émergée de la carte la plus ancienne, dans la tranche du milieu de la bande, à la latitude de ce milieu (❔). */
    // Réf : Scotese & Wright 2018, PALEOMAP PaleoDEMs (doi:10.5281/zenodo.5460860) — doc/equation.html#eq-calottes-bilan-integre
    function geographie() {
        const G = window.PALEOGEO, A = G.ages_Ma, ageMa = window.INTERIEUR.ageCourant() / 1e6, N = nCellules(), K = nClasses(), out = {};
        const avant = ageMa > A[A.length - 1];
        let i = 0;
        while (i < A.length - 2 && A[i + 1] < ageMa) i++;
        const w = Math.max(0, Math.min(1, (ageMa - A[i]) / (A[i + 1] - A[i])));
        for (const b of BANDES) {
            const aire = new Float64Array(N), lat = new Float64Array(N), socle = new Float64Array(N);
            if (avant) {
                // ❔ Sans carte, la terre de l'époque dans les bandes tropicales et moyennes seulement, à aire totale égale : aucune
                // glaciation n'est connue entre 2,2 et 0,72 Ga (Hoffman et al. 2017), Rodinia est reconstruite aux basses latitudes
                // (Li et al. 2008) ; les données ne suffisent pas pour Nuna (Meert & Santosh 2022).
                // Les basses latitudes d'abord ; les pôles ne portent que la terre qui dépasse leur aire (⚫ sans océan : toute la planète).
                const xPol = window.EARTH.ZONES.find((z) => z.cle === 'pol').x0, F = 1 - window.DATA['📅']['🗻']['🍰🗻🌊'], cBas = Math.min(1, F / xPol);
                const c = b.zone === 'pol' ? (F - xPol * cBas) / (1 - xPol) : cBas, deg = 180 / Math.PI;
                const lm = Math.asin((b.x0 + b.x1) / 2) * deg, l0 = Math.asin(b.x0) * deg, l1 = Math.asin(b.x1) * deg;
                const j = Math.floor((lm - l0) / ((l1 - l0) / G.tranches));
                for (let k = 0; k < K; k++) {
                    aire[j * K + k] = c * G.avant.part[k]; lat[j * K + k] = lm; socle[j * K + k] = G.avant.socle_m[k];
                }
            } else {
                const A0 = G.aire[b.cle][i], A1 = G.aire[b.cle][i + 1], L0 = G.lat_deg[b.cle][i], L1 = G.lat_deg[b.cle][i + 1];
                const Z0 = G.socle_m[b.cle][i], Z1 = G.socle_m[b.cle][i + 1];
                for (let n = 0; n < N; n++) {
                    const a0 = (1 - w) * A0[n], a1 = w * A1[n];
                    aire[n] = a0 + a1;
                    if (aire[n] > 0) { lat[n] = (a0 * L0[n] + a1 * L1[n]) / aire[n]; socle[n] = (a0 * Z0[n] + a1 * Z1[n]) / aire[n]; }
                }
            }
            // Distance de la terre libre à la côte selon la part couverte (PALEOGEO.r_libre), interpolée entre les deux cartes.
            const rLibre = avant ? G.avant.r_libre : G.r_libre[b.cle][i].map((r, k) => (1 - w) * r + w * G.r_libre[b.cle][i + 1][k]);
            // Nombre effectif de dômes selon la part couverte du continent (PALEOGEO.n_morceaux), interpolé entre les deux cartes.
            const nMorceaux = avant ? G.avant.n_morceaux : G.n_morceaux[b.cle][i].map((n, k) => (1 - w) * n + w * G.n_morceaux[b.cle][i + 1][k]);
            const cellules = [];
            let continent = 0, emerge = 0;
            for (let n = 0; n < N; n++) {
                if (aire[n] > 0) cellules.push(n);
                continent += aire[n];
                if (emergee(n)) emerge += aire[n];
            }
            // Contrôle de la table : une part de bande ne dépasse pas 1 (la terre émergée est une partie du continent).
            if (!(continent <= 1 + 1e-9) || !(emerge <= continent)) {
                throw new Error('[CALOTTES] PALEOGEO à ' + ageMa + ' Ma, ' + b.cle + ' : continent ' + continent + ', terre émergée ' + emerge + ' (≤ 1 attendu)');
            }
            out[b.cle] = { N: N, aire: aire, lat: lat, x: lat.map((l) => Math.sin(l * Math.PI / 180)), socle: socle, cellules: cellules,
                continent: continent, emerge: emerge, rLibre: rLibre, nMorceaux: nMorceaux };
        }
        return out;
    }

    /** Terre de chaque bande à la date courante : { cle: { continent, emerge } } [m²/m², part de la bande] — continent (socle >
     *  −1 000 m, support des calottes) et terre émergée (socle > 0, terre thermique et d'albédo) : sommes des cellules de
     *  geographie(), la seule source de la terre par bande. */
    function parts() {
        const G = geographie(), out = {};
        for (const b of BANDES) out[b.cle] = { continent: G[b.cle].continent, emerge: G[b.cle].emerge, rLibre: G[b.cle].rLibre, nMorceaux: G[b.cle].nMorceaux };
        return out;
    }

    /** Aire de la bande d'un hémisphère [m²]. */
    const aireBande = (bande) => 2 * Math.PI * Math.pow(window.DATA['📜']['📐'] * 1000, 2) * (bande.x1 - bande.x0);
    /** Loi plastique sur socle d'Airy, H = C √s [s en m] : C = √(2 τ / (ρ_i g (1 − ρ_i/ρ_m))) [m^½], τ de la table. */
    // Réf : Nye 1952, Nature 169:529 — doc/equation.html#eq-calottes-bilan-integre
    const plastique = () => Math.sqrt(2 * window.PALEOGEO.tau_Pa / (window.CONST.RHO_GLACE * window.DATA['📅']['🍎'] * (1 - isostasie())));
    /** Volume [m³] du dôme de rayon R [m] : (8π/15) C R^(5/2). */
    // Réf : Nye 1952, Nature 169:529 ; Paterson 1972, Rev. Geophys. Space Phys. 10:885 — doc/equation.html#eq-calottes-bilan-integre
    const volumeDome = (R) => 8 * Math.PI / 15 * plastique() * Math.pow(R, 2.5);

    /** Rang des cellules par la terre émergée d'abord, puis par le socle : le rang d'une charge portée hors d'un monde à océan,
     *  sans neige ni bilan (sansCalotte). */
    const rangSocle = (gb) => gb.cellules.slice().sort((p, q) => (emergee(q) - emergee(p)) || (gb.socle[q] - gb.socle[p]));

    /** Valeur d'une table de la carte aux parts PALEOGEO.fractions_libre (r_libre, n_morceaux) à la part f : linéaire entre deux
     *  parts ; au-delà de la dernière (0,95), sa valeur. */
    function selonPart(r, f) {
        const F = window.PALEOGEO.fractions_libre;
        let k = 0;
        while (k < F.length - 2 && F[k + 1] < f) k++;
        const t = Math.min(1, (f - F[k]) / (F[k + 1] - F[k]));
        return r[k] + t * (r[k + 1] - r[k]);
    }
    /** Nombre effectif de dômes d'une calotte de fraction a de la bande : PALEOGEO.n_morceaux à la part a / continent (une calotte est
     *  d'un seul tenant : ses morceaux connexes sur la carte) ; aire nulle : un dôme. */
    // Réf : Scotese & Wright 2018, PALEOMAP PaleoDEMs (doi:10.5281/zenodo.5460860) — doc/equation.html#eq-calottes-bilan-integre
    const nDomes = (gb, a) => a === 0 ? 1 : selonPart(gb.nMorceaux, a / gb.continent);

    /** [m] Épaisseur moyenne exacte du dôme plastique H = C √(R − ρ) sur l'anneau ρ₀ … ρ₁ (moyenne en aire), u₀ = R − ρ₀, u₁ = R − ρ₁
     *  donnés sans soustraction de grands nombres : 2C [(2/3) R P₃ − (2/5) P₅] / ((ρ₀ + ρ₁)(√u₀ + √u₁)), P₃ = u₀ + √(u₀u₁) + u₁,
     *  P₅ = (u₀^(5/2) − u₁^(5/2)) / (√u₀ − √u₁). */
    // Réf : Nye 1952, Nature 169:529 — doc/equation.html#eq-calottes-bilan-integre
    function moyenneAnneau(C, R, r0, r1, u0, u1) {
        const m = Math.sqrt(u0 * u1), P3 = u0 + m + u1, P5 = u0 * u0 + u0 * m + u0 * u1 + u1 * m + u1 * u1;
        return 2 * C * (2 / 3 * R * P3 - 2 / 5 * P5) / ((r0 + r1) * (Math.sqrt(u0) + Math.sqrt(u1)));
    }

    /** Géométrie de la calotte de fraction a de la bande (a ≤ continent) : N = nDomes dômes égaux (⚠️ des morceaux de même aire), de
     *  rayon R = √(a A_bande / (N π)), posés sur les cellules dans l'ordre du rang gb.rang (chaque cellule pour sa part dans chaque
     *  dôme) : part couverte f de chaque cellule (la dernière, la marge, en partie), liste des
     *  cellules couvertes (du sommet à la marge), épaisseur moyenne H [m] de leur partie couverte — moyenne exacte de C √(R − ρ)
     *  sur l'anneau ρ₀ … ρ₁ qu'elle occupe, écrite sans soustraction de grands nombres —, nombre de dômes N, rayon R [m] d'un dôme et
     *  volume V [m³] des N dômes. */
    // Réf : Nye 1952, Nature 169:529 ; Paterson 1972, Rev. Geophys. Space Phys. 10:885 — doc/equation.html#eq-calottes-bilan-integre
    function geometrie(a, bande, gb) {
        const N = nDomes(gb, a), Ab = aireBande(bande), A = a * Ab / N, R = Math.sqrt(A / Math.PI), C = plastique();
        const f = new Float64Array(gb.N), H = new Float64Array(gb.N), phi = new Float64Array(gb.N), couvertes = [];
        const rm = new Float64Array(gb.N);   // [m] rayon médian (en aire) de l'anneau de chaque cellule : son point pour la pente
        const r0s = new Float64Array(gb.N), r1s = new Float64Array(gb.N), u0s = new Float64Array(gb.N);   // anneau [r0, r1] et R − r0 de chaque cellule (echouage)
        let S = 0;
        for (const i of gb.rang) {
            if (!(S < A)) break;
            const w = gb.aire[i] * Ab / N, reste = A - S, marge = w >= reste, c = marge ? reste : w;   // part de la cellule dans un dôme
            const r0 = Math.sqrt(S / Math.PI), r1 = marge ? R : Math.sqrt((S + c) / Math.PI);
            const u0 = reste / (Math.PI * (R + r0)), u1 = (reste - c) / (Math.PI * (R + r1));
            H[i] = moyenneAnneau(C, R, r0, r1, u0, u1);
            r0s[i] = r0; r1s[i] = r1; u0s[i] = u0;
            f[i] = c / w;
            rm[i] = Math.sqrt((r0 * r0 + r1 * r1) / 2);
            // Part de l'air de la boîte calotte dans l'anneau [r0, r1] : sa distance moyenne au bord, R − (2/3)(r1² + r0 r1 + r0²)/(r1 + r0),
            // rapportée à celle du disque, R/3 (l'air entre par le bord avec la terre libre), plafonnée à 1 au-delà.
            phi[i] = Math.min(1, 3 * (R - 2 / 3 * (r1 * r1 + r0 * r1 + r0 * r0) / (r1 + r0)) / R);
            couvertes.push(i);
            S += c;
        }
        return { f: f, H: H, phi: phi, couvertes: couvertes, N: N, R: R, V: N * volumeDome(R), rm: rm, r0: r0s, r1: r1s, u0: u0s, C: C };
    }

    /** [m] Socle moyen de la part f d'une cellule que couvre la calotte (f = 0 : son point le plus haut). La marge gagne une
     *  cellule par son haut : le relief est continu, la part couverte d'une cellule est sa part la plus haute. ❔ La table ne donne
     *  d'une cellule que son socle moyen m et sa classe [bas, haut] : socle uniforme, centré sur m et contenu dans la classe, de
     *  demi-largeur w = min(haut − m, m − bas) (la classe du haut n'a pas de borne haute : w = m − bas ; la classe du bas a pour
     *  borne basse le seuil du continent de la table, PALEOGEO.socle_continent_m) ; la part couverte la plus haute a pour moyenne
     *  m + w (1 − f), m quand la cellule est couverte. Sous la mer, le socle SEC : la table (data/paleogeo_zones.js) donne le socle
     *  à l'équilibre d'Airy sous sa colonne d'eau de mer (bathymétrie de la carte ; socle déchargé de sa glace puis rechargé d'eau,
     *  z = u / (1 − ρ_w/ρ_m)), alors que le moteur pose sur le socle l'Airy de toute sa charge (glace posée : charge ; glace qui
     *  flotte juste, du poids de l'eau qu'elle déplace : profondeur) ; le socle sans charge est u = z (1 − ρ_w/ρ_m), la colonne
     *  d'eau comptée une seule fois (une glace qui flotte juste ne déplace pas le socle : d = −z). */
    // Réf : Turcotte & Schubert 2014, Geodynamics § 2.2 (isostasie d'Airy)
    function socleCouvert(gb, i, f) {
        if (!emergee(i)) return socleMarin(gb, i, f) * (1 - window.CONST.RHO_EAU_MER / K.RHO_MANTEAU);
        const [m, w] = boite(gb, i);
        return m + w * (1 - f);
    }

    /** Socle d'une cellule selon la table : [moyenne m, demi-largeur w] de son socle uniforme centré sur m et contenu dans sa classe
     *  (socleCouvert). */
    function boite(gb, i) {
        const G = window.PALEOGEO, B = G.socle_bornes_m, k = i % nClasses(), m = gb.socle[i];
        const bas = k === 0 ? G.socle_continent_m : B[k - 1];
        return [m, k === B.length ? m - bas : Math.min(B[k] - m, m - bas)];
    }

    /** HYPSOMÉTRIE DU SOCLE SOUS LA MER de la bande, pour le rang gb.rang (calculée une fois par rang) : les cellules dont le socle est
     *  sous la mer, chacune uniforme sur [m − w, m + w] (boite), mises en commun. G(z) = Σ aire_k × part de [m_k − w_k, m_k + w_k]
     *  au-dessus de z est l'aire du socle marin plus haut que z (linéaire par morceaux entre les bornes des cellules) ; sa réciproque
     *  Q(s), le socle de l'aire marine s couverte la moins profonde d'abord, est continue et décroissante. La ligne d'échouage avance sur
     *  le socle le moins profond (Weertman 1974, J. Glaciol. 13:3 ; Schoof 2007, JGR 112:F03S28) : celui de TOUTE la mer du continent,
     *  pas seulement d'une cellule — deux cellules d'une même classe se recouvrent en altitude, et le haut de l'une est moins profond
     *  que le bas de celle qui la précède. Renvoie les bornes Z (décroissantes), G(Z), l'intégrale I(Z) = ∫₀^G Q ds et le début
     *  dans s de chaque cellule marine (aire marine des cellules qui la précèdent dans le rang). */
    // Réf : Weertman 1974, J. Glaciol. 13:3 ; Schoof 2007, J. Geophys. Res. 112:F03S28 — doc/equation.html#eq-calottes-ligne-echouage
    const hypsometries = new WeakMap();
    function hypsometrieMarine(gb) {
        if (!hypsometries.has(gb.rang)) {
            const cel = gb.rang.filter((k) => !emergee(k)), boites = cel.map((k) => boite(gb, k)), debut = new Map();
            const Z = [...new Set(boites.flatMap(([m, w]) => [m - w, m + w]))].sort((p, q) => q - p);
            const G = Z.map((z) => cel.reduce((S, k, j) => {
                const [m, w] = boites[j];
                return S + gb.aire[k] * (z >= m + w ? 0 : z <= m - w ? 1 : (m + w - z) / (2 * w));
            }, 0));
            // Deux cellules de même socle ont leur bas de boîte à un arrondi près : la dernière borne ne porte alors aucune aire
            // (G égal), et le point le plus profond de la mer s'y lirait en 0 / 0.
            while (G[G.length - 1] === G[G.length - 2]) { Z.pop(); G.pop(); }
            const I = [0];
            for (let j = 1; j < Z.length; j++) I.push(I[j - 1] + (G[j] - G[j - 1]) * (Z[j - 1] + Z[j]) / 2);
            let S = 0;
            for (const k of cel) { debut.set(k, S); S += gb.aire[k]; }
            hypsometries.set(gb.rang, { Z: Z, G: G, I: I, debut: debut });
        }
        return hypsometries.get(gb.rang);
    }

    /** [m] Socle moyen de la part f de la cellule marine i que couvre la calotte, sur l'hypsométrie marine de la bande
     *  (hypsometrieMarine) : la cellule tient l'aire marine [s₀, s₀ + f aire_i] (s₀ : son début dans le rang), son socle est la
     *  moyenne de Q sur cet intervalle, (I(s₁) − I(s₀))/(s₁ − s₀) ; f = 0 : Q(s₀), le point le plus haut du socle marin encore libre. */
    function socleMarin(gb, i, f) {
        const h = hypsometrieMarine(gb), s0 = h.debut.get(i), s1 = s0 + f * gb.aire[i];
        const point = (s) => {   // [Q(s), I(s)] : Q linéaire en s entre deux bornes (G linéaire en z)
            let j = 0;
            while (j < h.Z.length - 2 && !(s < h.G[j + 1])) j++;
            const z = h.Z[j] + (h.Z[j + 1] - h.Z[j]) * (s - h.G[j]) / (h.G[j + 1] - h.G[j]);
            return [z, h.I[j] + (s - h.G[j]) * (h.Z[j] + z) / 2];
        };
        const p0 = point(s0);
        return f === 0 ? p0[0] : (point(s1)[1] - p0[1]) / (s1 - s0);
    }

    /** [m] Profondeur d'eau au socle de la part f de la cellule k que couvre une glace qui y FLOTTE juste (ρ_i H = ρ_w d) : socle
     *  de sa part couverte (socleCouvert) moins l'écart porté e, sous le NIVEAU MARIN EUSTATIQUE eta (niveauMarin), enfoncé de
     *  l'Airy de cette glace (❔ local, sans flexion de la lithosphère) : d (1 − (ρ_i/ρ_m)(ρ_w/ρ_i)) = eta + e − socle ; nulle sur
     *  un socle émergé. */
    // Réf : Schoof 2007, J. Geophys. Res. 112:F03S28 (§ 2, condition de flottaison) — doc/equation.html#eq-calottes-ligne-echouage
    function profondeur(geo, k, f, e, eta) {
        return Math.max(0, eta + e[k] - socleCouvert(geo, k, f)) / (1 - isostasie() * window.CONST.RHO_EAU_MER / window.CONST.RHO_GLACE);
    }

    /** FLOTTAISON de la calotte g (geometrie) sur son socle (écart e [m], niveau marin eta [m]) : la glace n'est POSÉE que là où
     *  ρ_i H ≥ ρ_w d, d la profondeur d'eau au socle (profondeur) ; la LIGNE D'ÉCHOUAGE est là où cela cesse d'être vrai, la glace
     *  au-delà flotte (plate-forme : pas de poids sur le socle, pas d'aire posée, hors du bilan de la glace posée). Dans l'anneau
     *  [ρ₀, ρ₁] d'une cellule du dôme (❔ croissance concentrique, comme l'épaisseur), H = C √(R − ρ) est posée jusqu'à
     *  ρ_g = R − (h_f/C)², h_f = (ρ_w/ρ_i) d l'épaisseur qui flotte juste sur cette cellule. Renvoie, par cellule, la part posée de
     *  sa partie couverte (pose) et l'épaisseur moyenne de cette part posée (Hp, moyenne exacte sur [ρ₀, ρ_g]) ; la part de la
     *  bande posée (aire) et les lignes d'échouage (passages de la glace posée à la glace flottante, du sommet vers la marge :
     *  rayon ρ* et épaisseur h* = C √(R − ρ*) de la glace qui les franchit). */
    // Réf : Weertman 1974, J. Glaciol. 13:3 ; Schoof 2007, J. Geophys. Res. 112:F03S28 — doc/equation.html#eq-calottes-ligne-echouage
    function echouage(g, geo, e, eta) {
        const rW = window.CONST.RHO_EAU_MER, rI = window.CONST.RHO_GLACE, C = g.C, R = g.R;
        const pose = new Float64Array(geo.N), Hp = new Float64Array(geo.N), lignes = [];
        let aire = 0, posee = true;   // la glace est-elle posée au bord intérieur de la cellule suivante (au sommet : oui)
        for (const k of g.couvertes) {
            const hf = rW / rI * profondeur(geo, k, g.f[k], e, eta), uf = (hf / C) * (hf / C), rg = R - uf;
            const r0 = g.r0[k], r1 = g.r1[k];
            if (rg >= r1) { pose[k] = 1; Hp[k] = g.H[k]; }
            else if (rg > r0) { pose[k] = (rg * rg - r0 * r0) / (r1 * r1 - r0 * r0); Hp[k] = moyenneAnneau(C, R, r0, rg, g.u0[k], uf); }
            if (posee && rg < r1) lignes.push({ k: k, rho: Math.max(r0, rg), h: rg > r0 ? hf : C * Math.sqrt(g.u0[k]) });
            posee = rg >= r1;
            aire += g.f[k] * geo.aire[k] * pose[k];
        }
        return { pose: pose, Hp: Hp, aire: aire, lignes: lignes };
    }

    /** [kg m⁻² an⁻¹] Perte de la calotte g à ses LIGNES D'ÉCHOUAGE (echouage, E), par m² du dôme : la glace posée y passe au flux
     *  d'une calotte marine sans contrefort, q = [A (ρ_i g)^(n+1) (1 − ρ_i/ρ_w)^n / (4^n C)]^(1/(m+1)) h*^((m+n+3)/(m+1)) (Schoof
     *  2007, JGR 112:F03S28, éq. 29), h* l'épaisseur à la ligne d'échouage (celle qui flotte juste sur son socle, ou celle de la
     *  glace posée qui arrive au bord d'une cellule où elle flotte déjà), le long de chaque ligne de rayon ρ* de chacun des N dômes :
     *  ρ_i Σ q 2πρ* N, rapportée à l'aire N πR² des dômes (2ρ* / R²). Cette glace quitte la glace posée (plate-forme qui fond ou vêle).
     *  La profondeur suit le niveau marin eustatique (Schoof 2007, § 5 ; Gomez et al. 2010, Nat. Geosci. 3:850). Sans ligne
     *  d'échouage (marge sur la terre émergée), rien. */
    // Réf : Schoof 2007, J. Geophys. Res. 112:F03S28 ; Pattyn et al. 2013, J. Glaciol. 59:410 (C, m ; A : glenMoyen) — doc/equation.html#eq-calottes-ligne-echouage
    function perteMarine(g, E, Ts) {
        const rI = window.CONST.RHO_GLACE, rW = window.CONST.RHO_EAU_MER, n = K.GLEN_N, m = K.SCHOOF_M, gr = window.DATA['📅']['🍎'];
        const Q = (A) => Math.pow(A * Math.pow(rI * gr, n + 1) * Math.pow(1 - rI / rW, n) / (Math.pow(4, n) * K.SCHOOF_C), 1 / (m + 1));
        let s = 0;
        for (const l of E.lignes) s += Q(glenMoyen(Ts.get(l.k))) * Math.pow(l.h, (m + n + 3) / (m + 1)) * 2 * l.rho / (g.R * g.R);   // [s⁻¹ m] × … → [m s⁻¹]
        return rI * s * window.CONST.AN_TROPIQUE_JOURS * window.CONV.SECONDS_PER_DAY;
    }

    /** [Pa⁻³ s⁻¹] Facteur de Glen de la COLONNE qui passe une ligne d'échouage, moyenne verticale de la viscosité de la glace :
     *  Ā = (⟨A^(−1/n)⟩_z)^(−n) (B = A^(−1/n), moyenne de l'écoulement en couche mince d'une glace qui glisse, MacAyeal 1989, JGR 94:4071),
     *  A(T_h) d'Arrhenius (Cuffey & Paterson 2010, éq. 3.35), en température homologue T_h de la surface Ts [K] (température annuelle
     *  de la surface, celle de la glace à ~10 m ; Cuffey & Paterson 2010 § 9.4 ; bornée au point de fusion : sous une surface
     *  plus chaude la colonne est tempérée, la loi d'Arrhenius ne va pas au-delà) au point de fusion au lit (T_h = T₀ : lit tempéré à la
     *  ligne d'échouage, où la glace glisse ; ❔) ; ⚠️ profil linéaire de conduction pure, sans l'advection qui refroidit la colonne
     *  (Robin 1955) : la glace y est plus chaude que mesurée, A par excès. */
    // Réf : Cuffey & Paterson 2010, The Physics of Glaciers, éq. 3.35, table 3.4 ; MacAyeal 1989, JGR 94:4071 — doc/equation.html#eq-calottes-ligne-echouage
    function glenMoyen(Ts) {
        const T0 = window.CONST.T0_WATER, N = K.GLEN_COUCHES, n = K.GLEN_N;
        let b = 0;
        for (let i = 0; i < N; i++) {
            const Tg = Math.min(Ts, T0), T = Tg + (T0 - Tg) * (i + 0.5) / N, Qc = T < K.GLEN_T_ETOILE ? K.GLEN_Q_FROID : K.GLEN_Q_CHAUD;
            b += Math.pow(K.GLEN_A_ETOILE * Math.exp(-Qc / window.CONST.R_GAS * (1 / T - 1 / K.GLEN_T_ETOILE)), -1 / n) / N;
        }
        return Math.pow(b, -n);
    }

    /** [m³] Volume de la calotte de part a de la bande (N dômes égaux de l'aire a A_bande, en-tête GÉOMÉTRIE) : il ne dépend que de
     *  l'aire, pas de la place des cellules. */
    function volumeA(a, bande, gb) {
        if (!(a > 0)) return 0;
        const N = nDomes(gb, a);
        return N * volumeDome(Math.sqrt(a * aireBande(bande) / (N * Math.PI)));
    }

    /** [m] NIVEAU MARIN EUSTATIQUE au départ du clic, rapporté à celui de la carte de l'époque : la carte (PaleoDEM) est dessinée à la
     *  mer de son époque, que la config pose avec sa glace (EPOCH.🗻.🍰🗻🧊) ; la glace des continents en plus de celle-là est de l'eau
     *  retirée de l'océan, eta = ρ_i (V_config − V_départ) / (ρ_mer A_océan), A_océan = 🍰🗻🌊 × 4πR² (conservation de la masse d'eau,
     *  ❔ sans la réponse visco-élastique ni le géoïde, Gomez et al. 2010 ; ❔ niveau du départ du clic, tenu sur le clic ; ⚠️ la carte
     *  à la glace de la config). Lu par perteMarine (profondeur de la ligne d'échouage, Schoof 2007). */
    // Réf : Schoof 2007, J. Geophys. Res. 112:F03S28 ; Lambeck et al. 2014, PNAS 111:15296 (contrôle 🎯 : −134 m au DMG)
    function niveauMarin(geo, depart) {
        const D = window.DATA, C = window.CONST, cfg = D['📅']['🗻']['🍰🗻🧊'], R = D['📜']['📐'] * 1000;
        let dV = 0;
        for (const b of BANDES) {
            const gb = geo[b.cle];
            dV += volumeA(Math.min(cfg[b.cle], gb.continent), b, gb) - volumeA(Math.min(depart[b.cle], gb.continent), b, gb);
        }
        return C.RHO_GLACE * dV / (C.RHO_EAU_MER * D['🗻']['🍰🗻🌊'] * 4 * Math.PI * R * R);
    }

    /** Charge d'équilibre d'Airy [m], moyenne de chaque cellule : (ρ_i/ρ_m) f p H_p, la part posée p de sa partie couverte et son
     *  épaisseur moyenne H_p (E : echouage) ; la glace qui flotte ne pèse pas sur le socle (0 hors de la calotte). */
    // Réf : Le Meur & Huybrechts 1996, Ann. Glaciol. 23:309 — doc/equation.html#eq-calottes-rebond-socle
    function charge(g, N, E) {
        const L = new Float64Array(N);
        for (const i of g.couvertes) L[i] = isostasie() * g.f[i] * E.pose[i] * E.Hp[i];
        return L;
    }

    // erfc d'Abramowitz & Stegun 1964, 7.1.26 (|ε| ≤ 1,5e-7) : erfc(a) = t P(t) e^(−a²), t = 1/(1 + p a), p = 0,3275911
    const AS = [0.254829592, -0.284496736, 1.421413741, -1.453152027, 1.061405429];
    /** Loi normale réduite en z : [densité φ(z), répartition Φ(z)] (erfc d'Abramowitz & Stegun). */
    function normale(z) {
        const a = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * a), ex = Math.exp(-a * a);
        const y = t * (AS[0] + t * (AS[1] + t * (AS[2] + t * (AS[3] + t * AS[4])))) * ex;      // erfc(|z|/√2)
        return [ex / Math.sqrt(2 * Math.PI), z >= 0 ? 1 - y / 2 : y / 2];
    }

    /**
     * Fonte d'un jour de nœud [kg m⁻² j⁻¹] : UNE loi pour toute neige et toute glace (calottes, neige des terres, banquise —
     * EARTH.glaceSaisonniere). T [°C] : air du nœud, dont les jours s'écartent selon une loi normale d'écart-type
     * σ(T) = SIGMA_FONTE_K + PENTE_SIGMA min(T, 0) (Seguinot & Rogozhina 2014) ; S [W/m²] : insolation du nœud ; ab = { sec, neige,
     * glace } : parts de S absorbées au sol par une neige sèche, une neige mouillée et une glace nue (transfert solaire du modèle) ;
     * seb = { c0, c1 } : bilan d'une surface en fusion (T₀ = 0 °C), Q = ab S + c0 + c1 T. Une NEIGE SÈCHE ne fond que le jour où son
     * propre bilan, sous son albédo, atteint la fusion : T > T*_sec = −(ab.sec S + c0)/c1 ; elle fond alors mouillée (son albédo tombe),
     * Q = ab.neige S + c0 + c1 T. Fonte attendue E[Q 1(T > T*_sec)] = c1 [σ φ(m_s/σ) + m_n Φ(m_s/σ)], m_s = T − T*_sec,
     * m_n = T − T*_neige (≥ 0 : T*_neige ≤ T*_sec). Une glace nue n'a pas d'état sec : elle fond dès T > T*_glace (même forme,
     * Calov & Greve 2005, éq. 6). ❔ Chaque jour est tiré seul : la neige d'hier, mouillée, ne garde pas son albédo.
     * Renvoie { p : probabilité de fonte de la neige, neige, glace [kg m⁻² j⁻¹], gel : probabilité d'un jour sous 0 °C, pdd [°C] }.
     */
    function fonteJour(T, S, ab, seb) {
        const s = K.SIGMA_FONTE_K + K.PENTE_SIGMA * Math.min(T, 0);
        const q = window.CONV.SECONDS_PER_DAY / window.CONST.L_FUSION_GLACE * seb.c1;    // [kg m⁻² j⁻¹ par K]
        const ms = T + (ab.sec * S + seb.c0) / seb.c1, ns = normale(ms / s), mn = T + (ab.neige * S + seb.c0) / seb.c1;
        const mg = T + (ab.glace * S + seb.c0) / seb.c1, ng = normale(mg / s), n0 = normale(T / s);
        return { p: ns[1], neige: q * (s * ns[0] + mn * ns[1]), glace: q * (s * ng[0] + mg * ng[1]), gel: 1 - n0[1], pdd: s * n0[0] + T * n0[1] };
    }

    /**
     * Bilan de masse annuel [kg m⁻² an⁻¹] en un point de calotte :
     *   Ta : air libre annuel au-dessus du point [K] ; srf : surface de la glace (racine du bilan de la neige sèche et ses dérivées,
     *   colonne) ou null pour un sol nu ; cyc = { a1, d1, r2, i2 } : cycle annuel de la
     *   boîte de son point (calotte ; terre libre pour la marge et un sol nu) à la date (physics/saisons.js) ; Sn : insolation moyenne de chaque nœud de l'année à la date, à sa
     *   latitude [W/m², Soleil de l'époque] ; absorbe = { sec, neige, glace } : part de l'insolation absorbée au sol par une neige
     *   sèche, mouillée, une glace nue ; seb = { c0 [W/m²], c1 [W m⁻² K⁻¹] } : bilan d'énergie d'une surface qui fond,
     *   Q = absorbé + c0 + c1 (T_a − T₀) ; apport : eau qui tombe sur le point s'il est gelé, P [kg m⁻² an⁻¹] (contexte.apportPoint).
     *   Albédos des matériaux : DATA['🪩🍰'].
     * Nœud k de l'année (θ = 2π t / an depuis l'équinoxe de printemps) : air T = Ta + a1 sin(θ − d1) + r2 cos 2θ − i2 sin 2θ ; fonte du nœud par fonteJour (part gelée, degrés-jours positifs pour le diagnostic, fonte
     * d'une neige qui part sèche et d'une glace nue).
     */
    function bilanPoint(Ta, srf, cyc, Sn, absorbe, seb, apport) {
        // BILAN D'ÉNERGIE DE SURFACE PAR SAISON (nœuds de l'année). Chaque nœud a son AIR, Ta + cycle (❔ le cycle de la boîte du
        // point pour l'air du point), et son insolation Sn[k]. fonteJour est le bilan d'une surface à 0 °C sous cet air
        // (Q = ab S + c0 + c1 (Ta − T₀), seb) : la neige qui fond est plafonnée à 0 °C et l'excès d'énergie part dans la fonte
        // (Calov & Greve 2005 ; van den Broeke et al. 2008, K-transect) — la MÊME voie que le bilan de masse, l'énergie convertie en
        // kg/m² par L_f ; les degrés-jours ne sont qu'un diagnostic. Sur la glace (srf = { Ts, gA, gS } : racine du bilan de la
        // neige sèche sous l'air annuel et ses dérivées, colonne), la surface de chaque nœud est cette racine suivie au premier
        // ordre, Ts_k = min(T₀, Ts + gA δ_k + gS ab_sec (S_k − S̄)) : l'inversion d'hiver vient du bilan, celle d'été disparaît
        // quand la surface atteint 0 °C ; la Ts annuelle (névé froid du regel, diagnostic) est la moyenne des nœuds.
        // Sol nu (srf = null) : surface = air.
        const T0 = window.CONST.T0_WATER, M = window.DATA['🪩🍰'];  // albédos des matériaux
        const h = window.CONST.AN_TROPIQUE_JOURS / K.NOEUDS, w = 2 * Math.PI / K.NOEUDS;
        let sMoy = 0;
        for (let k = 0; k < K.NOEUDS; k++) sMoy += Sn[k] / K.NOEUDS;
        let pdd = 0, gel = 0, mN = 0, mG = 0, sS = 0, sSf = 0, tS = 0, iE = 0, iH = 0, tE = 0;
        for (let k = 0; k < K.NOEUDS; k++) {
            const th = w * (k + 0.5);
            const dk = cyc.a1 * Math.sin(th - cyc.d1) + cyc.r2 * Math.cos(2 * th) - cyc.i2 * Math.sin(2 * th);
            const T = Ta - T0 + dk;                                     // [°C] air du nœud
            const tk = srf === null ? Ta + dk : Math.min(T0, srf.Ts + srf.gA * dk + srf.gS * absorbe.sec * (Sn[k] - sMoy));
            tS += tk / K.NOEUDS;
            // Diagnostic : inversion air − surface de l'été et de l'hiver de l'hémisphère nord (JJA : θ ∈ [75°, 165°], DJF : [255°, 345°]).
            if (k >= 5 && k <= 10) { iE += (Ta + dk - tk) / 6; tE += tk / 6; }
            if (k >= 17 && k <= 22) iH += (Ta + dk - tk) / 6;
            const j = fonteJour(T, Sn[k], absorbe, seb);
            pdd += h * j.pdd;                                           // [°C·jour]
            gel += j.gel / K.NOEUDS;                                    // part de l'année sous 0 °C
            mN += h * j.neige;                                          // [kg m⁻²] fonte d'une neige pendant le nœud
            mG += h * j.glace;                                          // [kg m⁻²] fonte d'une glace nue
            sS += Sn[k]; sSf += Sn[k] * j.p;
        }
        const neige = apport * gel;                 // [kg m⁻² an⁻¹] neige des jours de gel
        // Neige de l'année fondue d'abord, puis glace nue (Reeh 1991) : la neige couvre la part p de la saison de fonte (sans neige,
        // glace nue toute la saison).
        const p = neige === 0 ? 0 : Math.min(1, neige / mN);
        const Mfonte = p * mN + (1 - p) * mG;                           // fonte de l'année
        // Regel (Janssens & Huybrechts 2000, sous la forme de Reijmer et al. 2012, The Cryosphere 6:743, éq. 2 et 5) :
        // E_r = min(P_r, M), P_r = (c_i/L_f) |T̄| C + (C − M)(ρ_e/ρ_o − 1) — froid du névé de l'année (nul à T̄ ≥ 0 °C) et eau retenue
        // par capillarité dans la neige restante. En zone d'ablation (M > C), le second terme est négatif et le regel s'annule
        // (P_r ≥ 0). La borne de J&H par la précipitation de l'année tient d'elle-même : E_r ≤ M ≤ C, ou P_r < C dès que M > C.
        const mu = tS - T0;                                             // [°C] surface annuelle
        const R = Math.max(0, Math.min(Mfonte, window.CONST.CP_GLACE / window.CONST.L_FUSION_GLACE * Math.max(0, -mu) * neige
            + (K.RHO_NEIGE_MOUILLEE / K.RHO_NEIGE_SECHE - 1) * (neige - Mfonte)));
        const fonte = Mfonte - R;
        // Albédo de l'année pondéré par l'insolation : neige sèche hors fonte ; pendant la fonte (probabilité de chaque nœud),
        // neige mouillée sur la part p de la saison, glace nue sur le reste.
        const aFonte = p * M['🪩🍰🧊'] + (1 - p) * M['🪩🍰🏊'];
        return { B: neige - fonte, accumulation: neige, fonte: fonte, pdd: pdd, mNeige: mN, mGlace: mG, Ts: tS, invJJA: iE, invDJF: iH, TsJJA: tE,
            sS: sS, sA: M['🪩🍰❄️'] * sS - (M['🪩🍰❄️'] - aFonte) * sSf };
    }

    /**
     * Colonne d'un point de latitude x = sin |φ| (signe h) de la bande. AIR LIBRE au niveau de la mer : sur la glace, la température
     * zonale du bilan méridien à la latitude du point, Tzone0 = T̄ + MERIDIEN.ecart(h x), décalée du seul écart du climat de la
     * date à celui du calcul (partie) ; sur un sol nu, Tl0 = SAISONS.temperaturePoint de la boîte terre libre. L'air libre monte selon le profil
     * de la zone (montee : parcelle adiabatique, gradient de Held 1982 hors des tropiques ; table au pas PAS_COLONNE_M, prolongée
     * à la demande), depuis la pression et l'humidité de surface du modèle (DATA).
     *   · lire(z, sa), SOUS LA CALOTTE (air de Tzone0) : la surface est la racine du BILAN D'ÉNERGIE de la neige sèche sous l'air
     *     libre Ta(z), couplé au vent de pente de Ball 1960 sur la pente sa (surfaceVent) → { Ts, dI (inversion Ta − Ts au point
     *     moins celle du niveau de la mer à la même pente), e (vapeur saturante de l'air libre, pour la neige), p, Ta, V (vent),
     *     gA, gS (réponse de la racine à l'air et au soleil, pour les saisons de bilanPoint) } ;
     *   · glace(z, phi, dC, dL, sa) : la même lecture à la part phi de l'air de la boîte calotte (décalée de dC) et 1 − phi de celui
     *     de la terre libre (décalé de dL) — l'air qui entre par le bord ;
     *   · libre(z) et nu(z, dL), SOL SANS GLACE : la surface suit l'air libre parti de Tl0 → { Ts = T(z), dI = 0, e = p_sat(T(z)), p } ;
     *     un sol nu n'a pas l'inversion d'une neige (il conduit, stocke la chaleur et absorbe le soleil d'été).
     * Réf : Louis 1979, BLM 17:187 ; Ball 1960 ; Parish & Bromwich 1987, Nature 328:51 ; Vialov 1958 ; Brutsaert 1975 —
     * doc/equation.html#eq-calottes-bilan-integre
     */
    function colonne(bande, x, c) {
        const D = window.DATA, PHYS = window.PHYS, sb = c.saisons[bande.cle];
        const Tl0 = window.SAISONS.temperaturePoint(sb.terre.T, bande, x, sb.pente.terre);
        const HR = D['🎚️'].H2O.H2O_SURFACE_RH_01;
        // AIR DE SURFACE DU POINT (loi de Dalton) : les non condensables gardent la pression partielle de l'air de surface du
        // modèle, p_a = p_s (1 − x_v) (x_v : RADIATIVE.fractionVapeurSurface, la même vapeur que le transfert) ; la vapeur du
        // point est celle de son humidité, e = HR p_sat,liq(T₀) ; sa pression de surface est p_a + e. La vapeur ne peut donc
        // jamais dépasser la pression qui la porte (x₀ = e/(p_a + e) < 1) : dans une atmosphère de vapeur (océan chaud, la
        // pression de saturation de dizaines de bars), la pression de surface du point est faite de cette vapeur, comme celle du
        // monde (H2O : 🎈 = air sec + vapeur). Réf : Pierrehumbert 2010, Principles of Planetary Climate, § 2.6–2.7.
        const pA = D['🫧']['🎈'] * window.CONV.STANDARD_ATMOSPHERE_PA * (1 - window.RADIATIVE.fractionVapeurSurface(c.LOI));
        // L'AIR LIBRE est celui du profil de la ZONE de la bande (radiative/calculations.js, temperatureEnvironnement, Te.zones),
        // parti de la surface du point : tropiques = la parcelle ; latitudes moyennes et pôles = la troposphère barocline à la
        // stabilité globale Δ de la zone (Schneider & Walker 2006 ; RADIATIVE.stabiliteExtratropicale + stabiliteHumideEtat, la
        // MÊME Δ que les zones du transfert), hauteur de Held H_T = (T0 − T_strato + Δ)/Γ_d, gradient min(Γ_p, Γ_h) couche par
        // couche (RADIATIVE.gradientBarocline, la même loi que le transfert), l'équilibre radiatif de la stratosphère (🌡️🫧🛩[0]) le
        // plancher. Γ_d est celui de la parcelle du point à p_I = 0,6 p0 (❔ celle de mid dans le transfert : écart de c_p(T)
        // ≲ 0,3 %). Pression hydrostatique sur ce profil.
        const Tstrato = D['🫧']['🌡️🫧🛩'][0], held = bande.zone !== 'trop';
        /** Montée de l'air libre depuis T0 au niveau de la mer : (z) → { T, p } interpolés dans la table. */
        const montee = (T0) => {
            const e0 = HR * PHYS.pSatLiquide(T0), p0 = pA + e0;
            const T = [T0], P = [p0], Pc = [e0], Th = [T0], Ph = [p0];
            const etendre = (n1) => {
                while (T.length < n1) {
                    const n = T.length - 1, e = c.LOI.ascension(T[n], P[n], Pc[n] / P[n], K.PAS_COLONNE_M);
                    T.push(e.T); P.push(e.p); Pc.push(e.pc);
                }
            };
            let iI = 0;
            while (P[iI] > window.EARTH.PROFIL.SIGMA_INTERFACE * p0) { iI++; etendre(iI + 1); }
            const gSec = c.LOI.gammaSec(T[iI], 0), delta = window.RADIATIVE.stabiliteExtratropicale(gSec) + window.RADIATIVE.stabiliteHumideEtat(gSec);
            const HT = (T0 - Tstrato + delta) / gSec, nH = Math.max(0, Math.ceil(HT / K.PAS_COLONNE_M));   // [m] (Held 1982 §4)
            etendre(nH + 1);
            const gp = (k) => (T[k] - T[k + 1]) / K.PAS_COLONNE_M;                       // [K/m] gradient de la parcelle, couche k
            const couches = Array.from({ length: nH }, (_, k) => k);
            const gammaH = window.RADIATIVE.gradientBarocline(couches.map(gp), couches.map((k) => Math.min(K.PAS_COLONNE_M, HT - k * K.PAS_COLONNE_M)), T0 - Tstrato);
            // Surface plus froide que la stratosphère (boule de neige) : Γ_h < 0, une inversion sous T_strato : air libre à T_strato,
            // comme dans le transfert (RADIATIVE, zoneHeld).
            return (z) => {
                const u = Math.max(0, z) / K.PAS_COLONNE_M, i = Math.floor(u), f = u - i;
                etendre(i + 2);
                while (Th.length < i + 2) {
                    const n = Th.length;
                    const t = held ? Math.max(Tstrato, Th[n - 1] - Math.min(gp(n - 1), gammaH) * K.PAS_COLONNE_M) : T[n];
                    Th.push(t);
                    Ph.push(!held ? P[n] : Ph[n - 1] * Math.exp(-c.LOI.g * c.LOI.M_a * K.PAS_COLONNE_M / (window.CONST.R_GAS * (Th[n - 1] + t) / 2)));
                }
                return { T: Th[i] + f * (Th[i + 1] - Th[i]), p: Ph[i] + f * (Ph[i + 1] - Ph[i]) };
            };
        };
        // BILAN D'ÉNERGIE DE SURFACE d'une NEIGE SÈCHE en moyenne annuelle (Kuipers Munneke et al. 2009, The Cryosphere 3:155 ;
        // Miller et al. 2017, The Cryosphere 11:497 ; Summit), sous l'air libre Ta (sommet de la couche limite) :
        //   0 = ab_sec S̄ + ε_a σ Ta⁴ − σ Ts⁴ + ρ c_p C_n F_h(Ri) U (Ta − Ts),
        //   S̄ = insolation moyenne annuelle du point (orbite de référence × Soleil de l'époque), ab_sec = part absorbée au sol par la
        //   neige sèche (transfert solaire du modèle, physics/meridien.js) ; ε_a = ε_clair (1 − n) + n, ε_clair = 1,24 (HR e*(Ta)/Ta)^(1/7)
        //   (Brutsaert 1975), n = nuages bas et moyens MESURÉS AU-DESSUS DE LA GLACE (K.COUVERTURE_GLACE, CALIPSO-GOCCP), noirs à Ta ;
        //   C_n neutre (le même que la fonte), F_h de Louis 1979 en stable, Ri = g z_v (Ta − Ts)/(Ta U²) ; ❔ instable : neutre ;
        //   ❔ sublimation et flux du névé négligés en moyenne annuelle ; U = vent mesuré (van den Broeke et al. 2008).
        const absZ = c.absorbe[bande.zone], nG = K.COUVERTURE_GLACE[bande.h < 0 ? 'S' : 'N'], sig = window.CONST.STEFAN_BOLTZMANN;
        const latP = bande.h * Math.round(Math.asin(x) * 180 / Math.PI);
        // Insolation MOYENNE ANNUELLE du point (BES annuel : la saison ne vaut que −0,4 K au plateau, r38).
        const Sk = window.SAISONS.sommesNoeuds(window.ORBITE.REFERENCE, latP, K.NOEUDS);
        let Sm = 0;
        for (const S of Sk) Sm += S;
        const Sa = absZ.sec * window.SAISONS.soleil() * Sm / K.NOEUDS;
        const Cn = K.KARMAN * K.KARMAN / (Math.log(K.Z_VENT / K.Z0_M) * Math.log(K.Z_TEMPERATURE / K.Z0_M));
        const Uf = bande.h < 0 ? K.VENT_FOND_S_M_S : D['🎚️'].GLACE.VENT_FOND_N_M_S;
        const fCor = 2 * K.OMEGA_RAD_S * Math.abs(x), Cd = Math.pow(K.KARMAN / Math.log(K.Z_VENT / K.Z0_M), 2), hK = D['🎚️'].GLACE.H_CATABATIQUE_M;
        /** Vent de pente de Ball 1960 [m/s] sous l'inversion dT [K] à l'air Ta, pente sa : racine de C_D² V⁴ + f² h² V² = (g' h sa)² ;
         *  sans couche froide (dT ≤ 0) il n'y a pas d'écoulement de pente (Ball : flottabilité motrice nulle ou de sens contraire). */
        const ball = (dT, Ta, sa) => {
            if (dT <= 0) return 0;
            const gh = c.LOI.g * dT / Ta * hK * sa, fh2 = fCor * fCor * hK * hK;
            return Math.sqrt((Math.sqrt(fh2 * fh2 + 4 * Cd * Cd * gh * gh) - fh2) / (2 * Cd * Cd));
        };
        /** Surface et vent du point COUPLÉS, résolus ENSEMBLE (une seule équation en Ts : le vent est une fonction explicite de
         *  l'inversion) : 0 = bilan de la neige sèche (ci-dessus) à U = √(ball(Ta − Ts)² + U_f²). Newton depuis Ta, à DÉRIVÉE ANALYTIQUE
         *  (même équation que le bilan et ball, termes ne dépendant que de Ta et p calculés une fois par appel) :
         *    f(Ts) = S_a + ε_a σ Ta⁴ − σ Ts⁴ + K_h G(d), d = Ta − Ts, K_h = ρ c_p C_n, G = F_h(Ri) U d, Ri = (g z_v/Ta) d/U²,
         *    U² = v² + U_f², v² = (Q − f²h²)/(2 C_D²), Q = √(f⁴h⁴ + 4 C_D² q² d²), q = g h sin α/Ta (d > 0 ; v = 0 sinon) ;
         *    f'(Ts) = −4σTs³ − K_h dG/dd, dG/dd = F_h U + d (F_h' Ri' U + F_h U'), dU²/dd = 2q²d/Q,
         *    Ri' = (g z_v/Ta)(1/U² − d (dU²/dd)/U⁴), F_h' = −3b (s + d_L Ri/(2s))/(1 + 3b Ri s)², s = √(1 + d_L Ri) (Ri ≥ 0, Louis 1979).
         *  Crash avec diagnostic s'il ne converge pas. */
        /** Termes du bilan qui ne dépendent que de l'air (Ta, p) : calculés une fois par air (le niveau de la mer d'une montée est
         *  relu à chaque pente). */
        const airBilan = (Ta, p) => {
            const eC = K.BRUTSAERT_A * Math.pow(HR * PHYS.pSatEau(Ta) / 100 / Ta, 1 / K.BRUTSAERT_N), epsA = eC * (1 - nG) + nG;
            // dF0/dTa [W m⁻² K⁻¹] : d[ε_a σ Ta⁴]/dTa, ε_clair ∝ (e*(Ta)/Ta)^(1/7) (Brutsaert 1975) : dε/dTa = (1 − n) ε_clair/7 (d ln e*/dTa − 1/Ta).
            const dLn = Math.log(PHYS.pSatEau(Ta + 0.5) / PHYS.pSatEau(Ta - 0.5));
            const dEps = (1 - nG) * eC / K.BRUTSAERT_N * (dLn - 1 / Ta);
            return { Ta: Ta, p: p, F0: Sa + epsA * sig * Ta * Ta * Ta * Ta, Kh: p * D['🫧']['🧪'] / (window.CONST.R_GAS * Ta) * c.LOI.cpa(Ta) * Cn,
                Ag: c.LOI.g * K.Z_VENT / Ta, dF0: 4 * epsA * sig * Ta * Ta * Ta + dEps * sig * Ta * Ta * Ta * Ta };
        };
        const surfaceVent = (air, sa) => {
            const Ta = air.Ta, p = air.p;
            // Anneau de largeur nulle au bord (ρ = R) : la pente de Vialov y est infinie, le vent de Ball aussi dès que d > 0, et la
            // racine du bilan est sa limite Ts = Ta (pas d'inversion) ; vent rendu = vent de fond (ce que donnait le Newton à
            // différences centrées de r40 sur ce point, où f(Ta − 0,005) = +∞ donnait un pas nul).
            if (sa === Infinity) return { Ts: Ta, V: Uf, gA: 1, gS: 0 };
            const F0 = air.F0, Kh = air.Kh, Ag = air.Ag;
            const q = c.LOI.g / Ta * hK * sa, fh2 = fCor * fCor * hK * hK, Uf2 = Uf * Uf, Cd2 = Cd * Cd, b3 = 3 * K.LOUIS_B, dL = K.LOUIS_D;
            let t = Ta, U = Uf;
            for (let i = 0; i < K.NEWTON_MAX; i++) {
                const d = Ta - t;
                let U2 = Uf2, dU2 = 0;
                if (d > 0) {
                    const Q = Math.sqrt(fh2 * fh2 + 4 * Cd2 * q * q * d * d);
                    U2 = (Q - fh2) / (2 * Cd2) + Uf2; dU2 = 2 * q * q * d / Q;
                }
                U = Math.sqrt(U2);
                const Ri = Ag * d / U2;
                let Fh = 1, dFh = 0;
                if (Ri > 0) {
                    const sq = Math.sqrt(1 + dL * Ri), den = 1 + b3 * Ri * sq;
                    Fh = 1 / den;
                    dFh = -b3 * (sq + dL * Ri / (2 * sq)) / (den * den) * Ag * (1 / U2 - d * dU2 / (U2 * U2));
                } else if (d >= 0) {
                    // d = 0 (départ du Newton) : dérivée du côté stable (d > 0), là où la surface descend sous l'air.
                    dFh = -b3 * Ag / U2;
                }
                const t3 = t * t * t, f = F0 - sig * t3 * t + Kh * Fh * U * d;
                const dG = Fh * U + d * (dFh * U + Fh * dU2 / (2 * U));
                const dx = -f / (-4 * sig * t3 - Kh * dG);
                t += dx;
                if (Math.abs(dx) < 1e-3) {
                    // Réponse de la racine aux saisons (bilanPoint) : dTs = gA dTa + gS d(S absorbé), dérivées du MÊME bilan à sa racine
                    // (−∂f/∂Ts = 4σTs³ + K_h dG/dd ; ∂f/∂Ta = dF0/dTa + K_h dG/dd, à K_h, g z_v/Ta et q pris à l'air annuel).
                    const v = ball(Ta - t, Ta, sa), mf = 4 * sig * t3 + Kh * dG;
                    return { Ts: t, V: Math.sqrt(v * v + Uf2), gA: (air.dF0 + Kh * dG) / mf, gS: 1 / mf };
                }
            }
            throw new Error('[CALOTTES.colonne] bilan de la neige au vent couplé : Newton non convergé (' + bande.cle + ', Ta = ' + Ta.toFixed(2) + ' K, p = ' + p.toFixed(0) + ' Pa, pente ' + sa.toExponential(2) + ')');
        };
        // ANCRAGE DE L'AIR LIBRE (r38 B) : l'air libre au-dessus de la glace est le profil ATMOSPHÉRIQUE de la zone, parti de la
        // température zonale de surface au niveau de la mer à la latitude du point (T̄ + MERIDIEN.ecart(h x)), pas de la surface
        // de la calotte ; la surface de la glace sort de son bilan d'énergie et de son vent sous cet air.
        const Tzone0 = D['🧮']['🧮🌡️'] + window.MERIDIEN.ecart(bande.h * x);
        /** Glace sous l'air libre parti de Ta0 au niveau de la mer : (z, sa) → surface du bilan au vent de pente du point (pente sa).
         *  dI : inversion Ta − Ts du point moins celle du niveau de la mer à la même pente. */
        const sous = (Ta0) => {
            const air = montee(Ta0), niveau = new Map(), air0 = airBilan(Ta0, air(0).p);   // surface au niveau de la mer, par pente (ne dépend pas de z)
            let zM = NaN, sM = NaN, rM = null;   // dernier point lu : la glace lit deux fois la même colonne quand ⌊dC⌋ et ⌊dL⌋ se touchent
            return (z, sa) => {
                if (z === zM && sa === sM) return rM;
                if (!niveau.has(sa)) niveau.set(sa, surfaceVent(air0, sa));
                const a = air(z), s = surfaceVent(airBilan(a.T, a.p), sa), s0 = niveau.get(sa);
                zM = z; sM = sa;
                rM = { Ts: s.Ts, dI: (a.T - s.Ts) - (Ta0 - s0.Ts), e: PHYS.pSatEau(a.T), p: a.p, Ta: a.T, V: s.V, gA: s.gA, gS: s.gS };
                return rM;
            };
        };
        /** Air libre de la terre libre, parti de T0 au niveau de la mer. */
        const libreDe = (T0) => {
            const air = montee(T0);
            return (z) => { const a = air(z); return { Ts: a.T, dI: 0, e: PHYS.pSatEau(a.T), p: a.p, Ta: a.T, V: 0, gA: 1, gS: 0 }; };
        };
        // Colonnes EXACTES aux boîtes décalées d'un nombre entier de kelvins (cache par décalage) ; un décalage dT [K] se lit
        // linéairement entre les deux qui l'encadrent, ⌊dT⌋ et ⌊dT⌋ + 1 (adiabatiques voisines, 1 K d'écart) — à tout écart de
        // climat (le climat interpolé d'un clic s'écarte de dizaines de kelvins de celui du calcul).
        const parDegre = (fabrique, T0) => {
            const cache = new Map();
            const de = (k) => { if (!cache.has(k)) cache.set(k, fabrique(T0 + k)); return cache.get(k); };
            return (z, dT, sa) => {
                const k = Math.floor(dT), t = dT - k, u = de(k)(z, sa), u1 = de(k + 1)(z, sa);
                return { Ts: u.Ts + t * (u1.Ts - u.Ts), dI: u.dI + t * (u1.dI - u.dI),
                    e: u.e + t * (u1.e - u.e), p: u.p + t * (u1.p - u.p), Ta: u.Ta + t * (u1.Ta - u.Ta), V: u.V + t * (u1.V - u.V),
                    gA: u.gA + t * (u1.gA - u.gA), gS: u.gS + t * (u1.gS - u.gS) };
            };
        };
        const lire = sous(Tzone0), libre = libreDe(Tl0);
        const airGlace = new Map();   // montées de l'air libre au-dessus de la glace, par température de départ (eGlace)
        const calotteA = parDegre(sous, Tzone0), libreA = parDegre(libreDe, Tl0);
        return {
            x: x, lire: lire, libre: libre,
            /** Sous la calotte, à la part phi de l'air de la calotte (le reste : l'air de la terre libre qui entre par le bord),
             *  décalés de dC et dL (partie : dC l'écart du climat de la date, dL celui de la boîte terre libre). */
            glace: (z, phi, dC, dL, sa) => {
                const u = calotteA(z, dC, sa), v = calotteA(z, dL, sa), m = (p, q) => phi * p + (1 - phi) * q;
                return { Ts: m(u.Ts, v.Ts), dI: m(u.dI, v.dI), e: m(u.e, v.e), p: m(u.p, v.p), Ta: m(u.Ta, v.Ta), V: m(u.V, v.V), gA: m(u.gA, v.gA), gS: m(u.gS, v.gS) };
            },
            /** Vapeur saturante de l'air libre au-dessus de la glace (ne dépend pas de la surface). */
            eGlace: (z, phi, dC, dL) => {
                // Même montée exacte que r40 ; sa table est gardée par air de départ T0 (eMesure la relit pour chaque classe de la
                // tranche, au même décalage) au lieu d'être refaite à chaque lecture.
                const T0 = Tzone0 + phi * dC + (1 - phi) * dL;
                if (!airGlace.has(T0)) airGlace.set(T0, montee(T0));
                return PHYS.pSatEau(airGlace.get(T0)(z).T);
            },
            /** Sol nu, terre libre décalée de dL. */
            nu: (z, dL) => libreA(z, dL)
        };
    }

    /**
     * Bilan INTÉGRÉ de la calotte de fraction a de la bande sur son socle : chaque cellule couverte à sa latitude et à son
     * altitude, z = socle couvert + H − (ρ_i/ρ_m) H − e — socle couvert m + w (1 − f), la part f de la cellule que couvre la marge,
     * la plus haute (socleCouvert : socle déchargé moyen m de la cellule, demi-largeur w dans sa classe) ; e [m] : écart du socle à
     * son équilibre d'Airy, + : plus bas ; zéro : équilibre —, pondérée par son aire couverte, sous la calotte (colonne lire), sa
     * marge — le dernier anneau — dans l'air de la terre libre (colonne marge). Une calotte d'aire nulle vaut le bilan de son
     * sommet, la première cellule du rang (geo.rang), à son point le plus haut (m + w), SANS GLACE : sa surface suit l'air libre
     * de la terre libre (colonne libre) tant qu'aucune calotte ne la couvre. Renvoie aussi l'épaisseur
     * moyenne H̄ [m], l'altitude, la latitude et la température moyennes, la distance du sommet à la marge (rayon d'un dôme, marge
     * [km]), les degrés-jours, la fonte possible d'une neige et d'une glace (contrôle 🎯 des facteurs degrés-jours) et l'albédo
     * annuel. o : orbite de la date.
     * Réf : Weertman 1976, Nature 261:17 ; Pollard 1978, Nature 272:233 — doc/equation.html#eq-calottes-bilan-integre
     */
    function bilanCalotte(a, bande, geo, c, e, o, dT) {
        const P = c.partie(a, bande, geo, e, dT), g = P.g, ab = c.absorbe[bande.zone];
        let B = 0, acc = 0, fonte = 0, Ts = 0, z = 0, lat = 0, H = 0, poids = 0, pdd = 0, mN = 0, mG = 0, sS = 0, sA = 0;
        // Neige du point : la précipitation mesurée de sa latitude à la vapeur saturante du point rapportée à celle de la surface
        // de la mesure (contexte.apportPoint) — glace sous son inversion, à la part phi de l'air calotte ; sol nu à son socle.
        const points = P.points.map((q) => ({ k: q.k, w: q.w, pose: q.pose, zk: q.zk, glace: q.glace, col: q.col, pente: q.pente, mp: null }));
        for (let i = 0; i < points.length; i++) {
            const q = points[i], { k, w, zk, glace, col } = q, ph = glace ? g.phi[k] : 0;
            const mp = bilanPoint(col.Ta, glace ? col : null, c.cycleGlace(bande, o, ph, a), c.insolation(o, bande.h * geo.lat[k]), ab, P.points[i].seb, P.points[i].apport);
            B += w * q.pose * mp.B; acc += w * mp.accumulation; fonte += w * mp.fonte; Ts += w * mp.Ts; q.mp = mp; z += w * zk; lat += w * geo.lat[k];
            H += w * g.H[k]; poids += w; pdd += w * mp.pdd; mN += w * mp.mNeige; mG += w * mp.mGlace; sS += w * mp.sS; sA += w * mp.sA;
        }
        // Bilan de MASSE de la glace POSÉE (echouage), par m² du dôme : la neige et la fonte de sa part posée, moins ce qui passe ses
        // lignes d'échouage ; la glace qui flotte au-delà (plate-forme) n'y entre pas (❔ le dôme suit la masse de sa glace posée).
        // Accumulation, fonte, température, altitude et albédo restent ceux de toute la surface de glace du dôme.
        const marin = P.marin;
        B -= marin * poids;
        return { B: B / poids, accumulation: acc / poids, fonte: fonte / poids, marin: marin, Ts: Ts / poids, z: z / poids, lat: lat / poids,
            H: H / poids, marge: g.R / 1000, points: points.map((q) => ({ lat: geo.lat[q.k], w: q.w, z: q.zk, H: g.H[q.k], pente: q.pente, Ts: q.mp.Ts, TsSec: q.col.Ts, invJJA: q.mp.invJJA, invDJF: q.mp.invDJF, TsJJA: q.mp.TsJJA, fonte: q.mp.fonte, acc: q.mp.accumulation, Ta: q.col.Ta, V: q.col.V })), pdd: pdd / poids, ddf_neige: mN / pdd, ddf_glace: mG / pdd, albedo: sA / sS };
    }

    /** Ce que le bilan intégré de la calotte de fraction a (socle e, écart dT) ne lit pas de l'orbite : géométrie, points (colonne,
     *  pente, bilan de fonte, apport de neige) et perte marine — calculés une fois par appel de calculer pour ces entrées
     *  (contexte.partie), puis lus sous chaque orbite par bilanCalotte. */
    function partie(a, bande, geo, c, e, dT) {
        const g = c.geometrie(a, bande, geo), E = echouage(g, geo, e, c.niveau);
        const cols = c.colonnes(bande, geo);
        // Air de la calotte : le profil zonal du calcul (colonne, Tzone0), décalé de dT [K] seul — l'écart du climat de la date au
        // climat du calcul (calculer : climat du clic interpolé entre son départ et son arrivée) ; comme la mesure de la vapeur
        // (eMesure). Un écart de la boîte calotte de CETTE calotte à celle de l'état n'y entre pas : la colonne de la glace part du
        // profil zonal, pas de la boîte, et au point fixe (a = calotte de l'état) cet écart est nul — l'ajouter hors du point fixe
        // donnait à la calotte d'aire a un air qu'elle n'a jamais à l'aire a (bilan B(a; a_état) ≠ B(a; a)). Terre libre (marge,
        // sol nu) : sa boîte sous CETTE calotte (SAISONS, pour), écart à celle de l'état, plus dT — sa colonne part de sa boîte.
        const dC = dT, dL = c.saisons[bande.cle].pour(a).terre.T - c.saisons[bande.cle].terre.T + dT;
        const points = (a === 0 ? [geo.rang[0]] : g.couvertes).map((k) => {
            const w = a === 0 ? 1 : g.f[k] * geo.aire[k];   // aire nulle : le sommet seul, à son point le plus haut
            const zk = socleCouvert(geo, k, a === 0 ? 0 : g.f[k]) + (1 - isostasie()) * g.H[k] - e[k];
            const glace = a > 0, sa = glace ? pente(g.rm[k], g.R) : null;
            const col = glace ? cols[k].glace(zk, g.phi[k], dC, dL, sa) : cols[k].nu(zk, dL);
            return { k: k, w: w, pose: a === 0 ? 1 : E.pose[k], zk: zk, glace: glace, col: col, pente: sa, seb: c.seb(bande.zone, col.p),
                apport: c.apportPoint(bande, geo, k, col.e, glace ? g.phi[k] : 0, dT) };
        });
        return { g: g, points: points, marin: perteMarine(g, E, new Map(points.map((q) => [q.k, q.col.Ts]))) };
    }

    /** Cellules de la bande rangées par la ROBUSTESSE du bilan de leur SOL NU : ΔT*, le réchauffement que ce bilan supporte avant
     *  de s'annuler (colonne libre au socle de la table, le plateau au niveau de la mer, sous l'orbite o ; B₀(T_s + ΔT) décroît
     *  avec ΔT : bissection sur ±PLAGE_RANG_K). C'est l'ordre dans lequel un refroidissement uniforme englacerait les cellules —
     *  froides et enneigées d'abord ; hors de la plage, la plus froide d'abord. Ce rang ne vaut que pour la TERRE ÉMERGÉE : une
     *  cellule dont le socle est sous la mer n'a pas de sol nu où la neige tienne (sommets : la neige ne s'accumule pas sur la mer) ;
     *  elle ne porte de glace que posée par l'avancée de la ligne d'échouage depuis la calotte des terres (Weertman 1974, J. Glaciol.
     *  13:3 ; Schoof 2007, JGR 112:F03S28 : le flux à la ligne d'échouage croît avec la profondeur d'eau, la ligne avance d'abord sur
     *  le socle le moins profond ; reconstructions du DMG antarctique, Bentley et al. 2014, QSR 100:1 : avancée sur le plateau depuis
     *  la calotte posée). Les cellules sous la mer viennent donc APRÈS la terre émergée, la moins profonde d'abord — l'ordre de
     *  rangSocle. */
    function robustesse(bande, geo, c, o) {
        const cols = c.colonnes(bande, geo), cyc = c.cycle(bande, o, 'terre'), ab = c.absorbe[bande.zone];
        const dT = new Float64Array(geo.N), Ts = new Float64Array(geo.N);
        for (const k of geo.cellules) {
            const col = cols[k].libre(geo.socle[k]), Sn = c.insolation(o, bande.h * geo.lat[k]), seb = c.seb(bande.zone, col.p);
            // Neige du socle nu au réchauffement m : le rapport e/⟨e⟩_mesure est pris à l'état, m n'entre que par Clausius-Clapeyron
            // (apport) ; sans précipitation, pas de neige (apportPoint).
            const neige = (m) => { const P = c.apport(bande, geo.x[k], 'terre', m); return P === 0 ? 0 : P * col.e / c.eMesure(bande, geo, k, 0, 0); };
            let lo = -K.PLAGE_RANG_K, hi = K.PLAGE_RANG_K;
            for (let j = 0; j < 10; j++) {
                const m = (lo + hi) / 2;
                if (bilanPoint(col.Ts + m, null, cyc, Sn, ab, seb, neige(m)).B > 0) lo = m; else hi = m;
            }
            dT[k] = lo; Ts[k] = col.Ts;
        }
        return geo.cellules.slice().sort((p, q) => (emergee(q) - emergee(p)) || (emergee(p) ? (dT[q] - dT[p]) || (Ts[p] - Ts[q]) : geo.socle[q] - geo.socle[p]));
    }

    /** Anneaux d'un dôme né sur la cellule s : la marge gagne les cellules dans l'ordre de robustesse r, mais seulement celles
     *  qu'elle ATTEINT — un dôme de rayon R ne couvre que des terres à moins de R de son sommet. La table ne donne des cellules
     *  que la latitude : distance de s à la tranche de la cellule k, d_k = max(0, |φ_k − φ_s| − Δφ/2) R_p (Δφ : largeur d'une
     *  tranche, R_p : rayon de la planète) ; k est atteinte quand le dôme qui la couvre a le rayon √((S + aire_k)/π) ≥ d_k (S :
     *  aire déjà couverte). Si aucune ne l'est, la plus proche (la calotte franchit la mer qui l'en sépare).
     *  RANG GÉOMÉTRIQUE de la marge : une cellule dont le socle est sous la mer n'est gagnée qu'après TOUTE la terre émergée du
     *  continent de la bande — la glace posée s'étend du sommet vers la côte, la ligne d'échouage n'avance sur le socle marin
     *  qu'au-delà de la côte, depuis la calotte des terres, et d'abord sur le socle le moins profond (l'ordre de r ; Weertman 1974,
     *  J. Glaciol. 13:3 ; Schoof 2007, JGR 112:F03S28) ; une cellule sous la mer atteinte avant une terre plus lointaine ne
     *  s'intercale pas dans le dôme (elle y formerait une cuvette flottante au milieu de la glace posée). ❔ La table ne donne pas
     *  la distance de chaque cellule à la côte (PALEOGEO.r_libre : celle de la terre libre de la bande, en bloc) : la côte est
     *  la frontière terre émergée / socle marin des classes de socle. */
    function dome(geo, s, r, bande) {
        const Ab = aireBande(bande), D2R = Math.PI / 180, demi = (Math.asin(bande.x1) - Math.asin(bande.x0)) / D2R / window.PALEOGEO.tranches / 2;
        const rayon = window.DATA['📜']['📐'] * 1000;   // [m] rayon de la planète
        const dist = (k) => Math.max(0, Math.abs(geo.lat[k] - geo.lat[s]) - demi) * D2R * rayon;
        const reste = r.filter((k) => k !== s), out = [s];
        let S = geo.aire[s] * Ab;
        while (reste.length > 0) {
            const terre = reste.some(emergee), permise = (k) => !terre || emergee(k);   // la mer après toute la terre émergée
            let j = reste.findIndex((k) => permise(k) && dist(k) <= Math.sqrt((S + geo.aire[k] * Ab) / Math.PI));
            if (j < 0) j = reste.reduce((m, k, i) => (permise(k) && dist(k) < dist(reste[m]) ? i : m), reste.findIndex(permise));
            const k = reste.splice(j, 1)[0];
            out.push(k); S += geo.aire[k] * Ab;
        }
        return out;
    }

    /** Sommets candidats de la bande, dans l'ordre de robustesse r : la cellule de terre émergée la plus robuste de chaque tranche
     *  (la neige ne s'accumule pas sur la mer : la calotte gagne le plateau depuis la terre ; une bande dont le continent n'émerge
     *  nulle part : ses cellules). La portée ne voit que la latitude : deux sommets d'une même tranche ne diffèrent que par la
     *  première cellule du dôme, et la plus robuste est le haut de la tranche. */
    function sommets(r) {
        const e = r.filter(emergee), vus = new Set(), out = [];
        for (const k of (e.length > 0 ? e : r)) {
            const t = Math.floor(k / nClasses());
            if (!vus.has(t)) { vus.add(t); out.push(k); }
        }
        return out;
    }

    /**
     * Sommet et rang de la calotte de la bande (en-tête, PLACE) : pose geo.rang, le dôme du sommet (dome) sur l'ordre de robustesse
     * r, et renvoie { s, aEq }, aEq l'équilibre de ce dôme depuis a0 (socle d'Airy, orbite oFin). Trois cas :
     *   · a0 = 0, NAISSANCE : le premier candidat (sommets, ordre de robustesse) dont le dôme GRANDIT — son équilibre depuis l'aire
     *     nulle couvre les min(2, longueur du rang) premières cellules de son dôme, sa cellule et la suivante : le bilan intégré
     *     reste positif sur le chemin quand il gagne une autre cellule ; un continent d'une seule cellule, s'il la couvre toute ;
     *     si aucun, le plus robuste (sa neige, s'il y en a) ;
     *   · a0 > 0 et sommet porté dont la cellule existe à la date (aire > 0) : la calotte garde son sommet ;
     *   · a0 > 0 sans sommet (posée par la config) ou dont la cellule n'existe plus à la date (la carte a changé) : la calotte, d'aire
     *     connue, a le sommet du meilleur bilan intégré B̄(a0), sur son socle porté e, à l'orbite oDepart du départ du clic.
     * Réf : Weertman 1976, Nature 261:17 — doc/equation.html#eq-calottes-bilan-integre
     */
    function rangBilan(bande, geo, c, r, a0, porte, e, oDepart, oFin) {
        const zero = new Float64Array(geo.N), cand = sommets(r);
        const poser = (s) => { geo.rang = dome(geo, s, r, bande); };
        if (a0 === 0) {
            for (const k of cand) {
                poser(k);
                const q = equilibre(0, bande, geo, c, zero, oFin);
                if (q >= geo.rang.slice(0, 2).reduce((S, i) => S + geo.aire[i], 0)) return { s: k, aEq: q };
            }
            poser(cand[0]);                                  // aucun dôme ne grandit : le plus robuste, sa neige s'il y en a
            return { s: cand[0], aEq: equilibre(0, bande, geo, c, zero, oFin) };
        }
        let s = porte;
        if (porte === null || !(geo.aire[porte] > 0)) {
            let B = -Infinity;
            for (const k of cand) {
                poser(k);
                const b = bilanCalotte(a0, bande, geo, c, e, oDepart, 0).B;
                if (b > B) { B = b; s = k; }
            }
        }
        poser(s);
        return { s: s, aEq: equilibre(a0, bande, geo, c, zero, oFin) };
    }

    /** Aire d'équilibre (fraction de la bande) depuis a0, socle e, sous l'orbite o : on suit le signe du bilan intégré jusqu'à son
     *  annulation, plafond = continent. Le chemin est lu aux N pas de la grille ET aux bords des cellules du dôme (aires cumulées
     *  du rang geo.rang) : un creux du bilan plus étroit qu'un pas — la marge mince d'une cellule nouvellement gagnée — arrête la
     *  calotte, qui ne le franchit pas. */
    // Réf : Weertman 1976, Nature 261:17 — doc/equation.html#eq-calottes-bilan-integre
    function equilibre(a0, bande, geo, c, e, o) {
        return equilibreDe(a0, geo, (a) => bilanCalotte(a, bande, geo, c, e, o, 0).B);
    }
    /** Le même pour un bilan intégré B(a) quelconque (moyenne des bilans de plusieurs orbites, partie ancienne d'un clic). */
    function equilibreDe(a0, geo, B) {
        const cap = geo.continent;
        const a1 = Math.min(Math.max(a0, 0), cap);
        const N = 40, bords = [];
        let S = 0;
        for (const k of geo.rang) { S += geo.aire[k]; bords.push(Math.min(S, cap)); }
        if (B(a1) > 0) {                                    // croissance : premier zéro au-dessus, sinon tout le continent
            const pts = bords.filter((a) => a > a1);
            for (let k = 1; k <= N; k++) pts.push(a1 + (cap - a1) * k / N);
            pts.sort((p, q) => p - q);
            let lo = a1;
            for (const a of pts) {
                if (!(B(a) > 0)) { let hi = a; for (let j = 0; j < 20; j++) { const m = (lo + hi) / 2; if (B(m) > 0) lo = m; else hi = m; } return lo; }
                lo = a;
            }
            return cap;
        }
        if (a1 === 0) return 0;                             // ni glace ni bilan positif au sommet : pas de calotte
        const pts = bords.filter((a) => a < a1);            // décroissance : premier zéro en dessous, sinon plus de calotte
        for (let k = 1; k <= N; k++) pts.push(a1 * (1 - k / N));
        pts.sort((p, q) => q - p);
        let hi = a1;
        for (const a of pts) {
            if (B(a) > 0) { let lo = a; for (let j = 0; j < 20; j++) { const m = (lo + hi) / 2; if (B(m) > 0) lo = m; else hi = m; } return lo; }
            hi = a;
        }
        return 0;
    }

    /**
     * [kg m⁻² an⁻¹] Eau qui tombe sur une surface GELÉE (calotte, neige des terres, banquise) de la surface 'terre' ou 'mer' à
     * x = sin |φ| de la bande, dT [K] l'écart au profil du calcul : la précipitation MESURÉE de la latitude sur cette surface
     * (data/gpcp_precipitation.js, GPCP v2.3 1991–2020 ; ❔ la terre et la mer d'aujourd'hui pour la géographie de toute époque), à
     * l'échelle de l'eau que porte l'air de l'époque, P = P_mesurée(φ) × W(T(x)) / W_mes(T_mes(x)), W = ε e*(T) / g la vapeur
     * saturante de la colonne (Held & Soden 2006 : réponse thermodynamique, circulation de la mesure, ❔), T(h x) le profil du bilan
     * méridien, T_mes(x) celui de la mesure (T̄ 1991–2020 de la table, T₂ mesuré de North et al. 1981) ; ε et g de l'atmosphère
     * standard pour la mesure. Au-delà du point critique de l'eau, ou dès que l'eau bout sous la pression de surface de l'époque,
     * rien ne condense : 0. L'évaporation d'une surface gelée est négligée (❔, sublimation 7 à 12 % de P mesurés : van Wessem et
     * al. 2018, Box & Steffen 2001). La seule : calottes (contexte.apport), neige des terres et de la banquise.
     * Réf : Adler et al. 2018 (GPCP v2.3) ; Held & Soden 2006 — doc/equation.html#eq-neige-des-calottes
     */
    function precipitation(bande, x, surface, dT) {
        const D = window.DATA, CONST = window.CONST, PHYS = window.PHYS, CONV = window.CONV, GPCP = window.GPCP_PRECIPITATION;
        const L = GPCP.lignes, PAS_LAT = L[1][0] - L[0][0], COL = { terre: 1, mer: 2 }, P2 = window.MERIDIEN.P2;
        const vapeur = (T, M, g, p) => (T >= PHYS.EAU.T_C || PHYS.pSatEau(T) >= p ? 0 : CONST.M_H2O / M * PHYS.pSatEau(T) / g);   // [kg/m²] ε e*/g
        const phi = bande.h * Math.asin(x) * 180 / Math.PI, u = Math.min(L.length - 1, Math.max(0, (phi - L[0][0]) / PAS_LAT));
        const j = Math.min(L.length - 2, Math.floor(u)), t = u - j, Pm = L[j][COL[surface]] * (1 - t) + L[j + 1][COL[surface]] * t;
        const T = D['🧮']['🧮🌡️'] + window.MERIDIEN.ecart(bande.h * x) + dT;
        const Tm = CONST.T0_WATER + GPCP.T_moyenne_C + window.MERIDIEN.NORTH1981.T2_DEPART * P2(x);
        return Pm * vapeur(T, D['🫧']['🧪'], D['📅']['🍎'], D['🫧']['🎈'] * CONV.STANDARD_ATMOSPHERE_PA)
            / vapeur(Tm, CONV.RAYLEIGH_M_AIR_REF, CONV.RAYLEIGH_G_REF, CONV.STANDARD_ATMOSPHERE_PA);
    }

    /**
     * Contexte d'un calcul des calottes : ce qui ne dépend ni de l'aire, ni du socle, ni de la date, et ses caches. saisons : boîtes
     * calotte, terre libre et mer de chaque bande (SAISONS.cycles) ; absorbe = { pol, mid, trop } → { neige, glace } part de l'insolation absorbée au
     * sol par une surface qui fond, et couverture : nuages bas et moyens du modèle (physics/meridien.js) — les deux, grandeurs de
     * travail de l'itération du bilan méridien. Le profil méridien (T̄ = 🧮🌡️, T₂ = 🌡️🎱), la pression, la masse molaire de l'air,
     * la gravité, le rayon et l'humidité de surface se lisent dans DATA. Renvoie les fonctions lues par bilanCalotte : la
     * précipitation sur une surface gelée (apport), bilan d'énergie de surface seb(p), colonnes des cellules d'une bande, cycle de la boîte du point (calotte, ou terre libre) et insolation des nœuds à
     * une date.
     * Réf : Adler et al. 2018 (GPCP v2.3) ; Held & Soden 2006 — doc/equation.html#eq-neige-des-calottes
     */
    function contexte(saisons, absorbe) {
        const D = window.DATA, CONST = window.CONST, PHYS = window.PHYS, S = window.SAISONS, CONV = window.CONV;
        // Bilan d'énergie d'une surface qui fond, T₀ = 0 °C, linéarisé en T_a autour de T₀ : Q = absorbé + c0 + c1 (T_a − T₀),
        //   LW : d[ε(T) σ T⁴] avec ε = ε_clair (1 − n) + n, ε_clair = 1,24 (HR e*(T)/T)^(1/7) (Brutsaert 1975), nuages n noirs à T_a ;
        //   H + LE : ρ C U [c_p (T_a − T₀) + L_v (HR q*(T_a) − q*(T₀))], C de Monin–Obukhov neutre, ρ = p M_air/(R T₀) au point ;
        //   c_p de l'air (JANAF, loi adiabatique du profil), L_v = R_v T₀² d ln e*/dT (même courbe que le profil).
        const LOI = window.RADIATIVE.loiAdiabatique();
        const T0 = CONST.T0_WATER, sig = CONST.STEFAN_BOLTZMANN, HR = () => D['🎚️'].H2O.H2O_SURFACE_RH_01;
        const e0 = PHYS.pSatLiquide(T0), dl0 = PHYS.dLnPSatLiquide(T0);
        const Lv = CONST.R_GAS / CONST.M_H2O * T0 * T0 * dl0;                       // [J/kg]
        const C = K.KARMAN * K.KARMAN / (Math.log(K.Z_VENT / K.Z0_M) * Math.log(K.Z_TEMPERATURE / K.Z0_M));
        const cp = LOI.cpa(T0);
        const sol = S.soleil();
        const refs = new Map(), lignes = new Map(), dates = new Map(), cycles = new Map(), colonnes = new Map(), mesures = new Map();
        const vapeursMesure = new Map(), apports = new Map();   // valeurs d'eMesure et de l'apport d'une cellule, par entrée exacte (cet appel seul)
        const geometries = new WeakMap(), parties = new WeakMap();   // par rang (geo.rang) puis socle e : géométries et parties de bilan (cet appel seul)
        /** Clé exacte d'une aire : 1/a sépare −0 de +0 (le rayon d'un dôme d'aire −0 est −0). */
        const cleAire = (a) => a + '/' + 1 / a;
        const parNoeud = (cache, cle, P, l) => {
            if (!cache.has(cle)) cache.set(cle, S.sommesNoeuds(P, l, K.NOEUDS));
            return cache.get(cle);
        };
        const cleDate = S.cle;
        /** Bilan de fonte sous la couverture n [m²/m²] des nuages noirs, l'air à l'humidité relative hr [-] : (p [Pa]) → { c0 [W/m²],
         *  c1 [W m⁻² K⁻¹] }. */
        const bilanSous = (n, hr) => {
            const eC = K.BRUTSAERT_A * Math.pow(hr * e0 / 100 / T0, 1 / K.BRUTSAERT_N);   // ε du ciel clair, e_a en hPa (Brutsaert 1975)
            const epsA = eC * (1 - n) + n, dEps = (1 - n) * eC / K.BRUTSAERT_N * (dl0 - 1 / T0);   // [-], [1/K]
            return (p) => {
                const ech = p * D['🫧']['🧪'] / (CONST.R_GAS * T0) * C * K.VENT_SURFACE_M_S;    // [kg m⁻² s⁻¹] ρ C U
                const eps = CONST.M_H2O / D['🫧']['🧪'], den = p - (1 - eps) * e0, qs = eps * e0 / den;
                return {
                    c0: -(1 - epsA) * sig * Math.pow(T0, 4) - ech * Lv * (1 - hr) * qs,
                    c1: 4 * epsA * sig * Math.pow(T0, 3) + sig * Math.pow(T0, 4) * dEps + ech * cp + ech * Lv * hr * qs * dl0 * p / den
                };
            };
        };
        const sebZone = {};
        for (const z of window.EARTH.ZONES) sebZone[z.cle] = bilanSous(absorbe[z.cle].couverture, HR());
        const c = {
            saisons: saisons, absorbe: absorbe, LOI: LOI,
            /** [kg m⁻² an⁻¹] Eau qui tombe sur une surface GELÉE (calotte, neige des terres, banquise) de la surface 'terre' ou 'mer' à
             *  x = sin |φ| de la bande, dT [K] l'écart au profil du calcul (climat interpolé d'un clic, ΔT* du rang) : la précipitation mesurée de la latitude sur cette surface (❔ la terre et la mer d'aujourd'hui
             *  pour la géographie de toute époque), à l'échelle de la vapeur saturante de l'époque (contexte, Held & Soden 2006 :
             *  réponse thermodynamique, circulation de la mesure, ❔). L'évaporation d'une surface gelée est négligée (❔,
             *  sublimation 7 à 12 % de P mesurés : van Wessem et al. 2018, Box & Steffen 2001). */
            apport: precipitation,
            /** [Pa] Vapeur saturante moyenne de la SURFACE DE LA MESURE GPCP « terre » de la tranche de la cellule k : la géographie de
             *  0 Ma (PALEOGEO, aire pour poids), sa glace posée (glace0_part, à l'altitude de sa surface glace0_surface_m, à la
             *  vapeur saturante de l'air libre au-dessus d'elle, à la part phi de l'air calotte du point — ❔ l'air de bord de la mesure est pris égal à celui du
             *  point) et sa terre émergée hors de cette glace (air libre au socle) — le masque GPCP compte la glace posée comme terre ;
             *  lue dans les colonnes de la cellule, boîtes de l'état décalées de dT : le climat se simplifie dans le rapport du point.
             *  Une tranche sans terre ni glace à 0 Ma : la mesure y est celle de la mer, au niveau de la mer.
             *  Réf : Huybrechts & Oerlemans 1990, Clim. Dyn. 5:93 ; Pollard & DeConto 2012, GMD 5:1273 */
            eMesure: (bande, geo, k, phi, dT) => {
                const cle = bande.cle + ':' + k;
                if (!mesures.has(cle)) {
                    const G = window.PALEOGEO, nk = nClasses(), j = Math.floor(k / nk);
                    const A = G.aire[bande.cle][0], Z = G.socle_m[bande.cle][0], g = G.glace0_part[bande.cle], zs = G.glace0_surface_m[bande.cle];
                    const glace = [], nu = [];
                    for (let i = j * nk; i < (j + 1) * nk; i++) {
                        glace.push([A[i] * g[i], zs[i]]);
                        nu.push([Z[i] > 0 ? A[i] * (1 - g[i]) : 0, Z[i]]);   // terre de la mesure : socle émergé hors de la glace
                    }
                    const w = glace.concat(nu).reduce((S, q) => S + q[0], 0);
                    // Un terme de poids nul ajoute 0 à la somme : il n'est pas lu (la colonne d'une glace absente à 0 Ma n'est pas montée).
                    const pese = (q) => q[0] > 0;
                    mesures.set(cle, w > 0 ? { glace: glace.filter(pese), nu: nu.filter(pese), w: w } : { glace: [], nu: [[1, 0]], w: 1 });
                }
                const cleV = cle + ':' + phi + ':' + dT;
                if (!vapeursMesure.has(cleV)) {
                    const m = mesures.get(cle), col = c.colonnes(bande, geo)[k];
                    let S = 0;
                    for (const [a, z] of m.glace) S += a * col.eGlace(z, phi, dT, dT);
                    for (const [a, z] of m.nu) S += a * col.nu(Math.max(0, z), dT).e;
                    vapeursMesure.set(cleV, S / m.w);
                }
                return vapeursMesure.get(cleV);
            },
            /** [kg m⁻² an⁻¹] Eau qui tombe sur le point de vapeur saturante e [Pa] (sommet de l'inversion sur la glace, air de la
             *  surface sur un sol nu) de la cellule k : la précipitation mesurée de sa latitude sur la terre (apport) × e / eMesure,
             *  la vapeur de la surface de la mesure (même phi, même dT) — une glace pareille à celle de 0 Ma reçoit la mesure ; plus
             *  haute ou plus froide, moins ; un plateau sec, une plaine humide (Budd & Smith 1979, Huybrechts 2002). ❔ Seules
             *  l'altitude et l'inversion répartissent la précipitation d'une latitude, ni la distance à la mer ni l'ombre des reliefs. */
            apportPoint: (bande, geo, k, e, phi, dT) => {
                const cleP = bande.cle + ':' + k + ':' + dT;
                if (!apports.has(cleP)) apports.set(cleP, c.apport(bande, geo.x[k], 'terre', dT));
                const P = apports.get(cleP);
                if (P === 0) return 0;   // pas de précipitation (eau au-delà de son point d'ébullition) : rien à répartir, sans lire de colonne
                return P * e / c.eMesure(bande, geo, k, phi, dT);
            },
            /** (zone, p) → { c0 [W/m²], c1 [W m⁻² K⁻¹] } à la pression p [Pa] du point, sous les nuages bas et moyens de la zone
             *  (absorbe[zone].couverture, physics/meridien.js). */
            seb: (zone, p) => sebZone[zone](p),
            /** Le même sous la couverture n [m²/m²] (mer d'une zone : absorbe.mer, physics/meridien.js). */
            bilanSous: bilanSous,
            /** Géométrie de la calotte de fraction a sur le rang courant de la bande (geometrie), une fois par rang et par aire. */
            geometrie: (a, bande, geo) => {
                if (!geometries.has(geo.rang)) geometries.set(geo.rang, new Map());
                const m = geometries.get(geo.rang), cle = cleAire(a);
                if (!m.has(cle)) m.set(cle, geometrie(a, bande, geo));
                return m.get(cle);
            },
            /** Partie du bilan intégré qui ne lit pas l'orbite (partie), une fois par rang, socle e, aire et écart dT. */
            partie: (a, bande, geo, e, dT) => {
                if (!parties.has(geo.rang)) parties.set(geo.rang, new WeakMap());
                const parSocle = parties.get(geo.rang);
                if (!parSocle.has(e)) parSocle.set(e, new Map());
                const m = parSocle.get(e), cle = cleAire(a) + ':' + dT;
                if (!m.has(cle)) m.set(cle, partie(a, bande, geo, c, e, dT));
                return m.get(cle);
            },
            /** Colonnes des cellules de la bande (geo : cellules de la date du calcul), une par cellule non vide. */
            colonnes: (bande, geo) => {
                if (!colonnes.has(bande.cle)) {
                    const t = new Array(geo.N);
                    for (const k of geo.cellules) t[k] = colonne(bande, geo.x[k], c);
                    colonnes.set(bande.cle, t);
                }
                return colonnes.get(bande.cle);
            },
            /** Cycle annuel de la boîte de la bande ('calotte' ou 'terre' libre) à la date o (forçage solaire de la date). */
            cycle: (bande, o, boite) => {
                const cle = bande.cle + cleDate(o) + boite;
                if (!cycles.has(cle)) cycles.set(cle, S.cycleDe(saisons[bande.cle][boite], S.forcage(o)[bande.cle]));
                return cycles.get(cle);
            },
            /** Cycle sous la calotte à la part phi de l'air de sa boîte (réponses G1, G2 mêlées à celles de la terre libre). */
            cycleGlace: (bande, o, phi, a) => {
                const cle = bande.cle + cleDate(o) + 'g' + phi.toFixed(4) + ':' + a.toFixed(6);
                if (!cycles.has(cle)) {
                    const bx = saisons[bande.cle].pour(a), C = bx.calotte, L = bx.terre, m = (p, q) => [phi * p[0] + (1 - phi) * q[0], phi * p[1] + (1 - phi) * q[1]];
                    cycles.set(cle, S.cycleDe({ G1: m(C.G1, L.G1), G2: m(C.G2, L.G2) }, S.forcage(o)[bande.cle]));
                }
                return cycles.get(cle);
            },
            /** [W/m²] Insolation moyenne de chaque nœud de l'année à la latitude latDeg (arrondie au degré, la résolution
             *  d'ORBITE), à la date o, Soleil de l'époque : référence + écarts des deux lignes de la table qui l'encadrent. */
            insolation: (o, latDeg) => {
                const l = Math.round(latDeg), cle = cleDate(o) + ':' + l;
                if (!dates.has(cle)) {
                    const R = parNoeud(refs, (o.hors ? 'h' + o.obliquite + ':' : 'r') + l, S.reference(o), l);
                    const A0 = parNoeud(lignes, o.k * 181 + l + 90, window.ORBITE.anomalieLigne(o.k), l);
                    const A1 = parNoeud(lignes, (o.k + 1) * 181 + l + 90, window.ORBITE.anomalieLigne(o.k + 1), l);
                    dates.set(cle, R.map((v, j) => sol * (v + (1 - o.w) * A0[j] + o.w * A1[j])));
                }
                return dates.get(cle);
            }
        };
        return c;
    }

    /** Temps de rebond du demi-espace visqueux de la bande [an], τ_b = 4π η / (ρ_m g λ), λ = (3 000/1 350) × largeur de la calotte
     *  qui couvre son continent, deux fois le rayon du dôme unique qui le couvrirait (en-tête). */
    // Réf : Haskell 1935, Physics 6:265 ; Schubert, Turcotte & Olson 2001, Mantle Convection in the Earth and Planets (Cambridge University Press), ch. 5 — doc/equation.html#eq-calottes-rebond-socle
    const tempsRebond = (bande, gb) => 4 * Math.PI * K.VISCOSITE_MANTEAU
        / (K.RHO_MANTEAU * window.DATA['📅']['🍎'] * K.LAMBDA_SUR_LARGEUR * 2 * Math.sqrt(gb.continent * aireBande(bande) / Math.PI))
        / (window.CONST.AN_TROPIQUE_JOURS * window.CONV.SECONDS_PER_DAY);

    /**
     * Calottes hors d'un monde à océan (H2O.mondeOcean faux) : l'eau n'a pas de phase condensée à la surface (au-dessus de son point
     * critique, ou toute en vapeur : PHYS.eauSansLiquide), ou aucune atmosphère ne porte de neige (vapeur saturante nulle sans eau liquide).
     * Il n'y a ni neige ni glace : pas de calotte. Aire, équilibre, masse, accumulation et fonte nuls ; albédo nul (aucune lumière
     * réfléchie : c'est la contribution des calottes au co-albédo de zone et à l'albédo planétaire) ; température, degrés-jours,
     * gradient de surface et sommet d'une calotte sans objet (null). La glace portée, s'il y en avait, n'est plus : le socle relaxe sans charge
     * depuis son enfoncement porté, d(t) = (L₀ + e₀) e^(−t/τ_b) (L₀ : charge d'Airy de la calotte portée, e₀ : écart porté) ; sans
     * neige ni bilan, la charge portée est rangée par le socle (rangSocle).
     * Réf : Le Meur & Huybrechts 1996, Ann. Glaciol. 23:309 — doc/equation.html#eq-calottes-rebond-socle
     */
    function sansCalotte(geo, dureeAns) {
        const D = window.DATA, depart = D['🗻']['🍰🗻🧊'], socle = D['🗻']['🔺📏🗻🧊'], res = {};
        for (const b of BANDES) {
            const gb = geo[b.cle], N = gb.N;
            if (socle[b.cle].length !== N) throw new Error('[CALOTTES] socle porté de ' + b.cle + ' : ' + socle[b.cle].length + ' valeurs pour ' + N + ' cellules de la table');
            gb.rang = rangSocle(gb);
            // Sans océan, rien ne flotte : toute la charge portée est posée.
            const g0 = geometrie(Math.min(depart[b.cle], gb.continent), b, gb), tauB = tempsRebond(b, gb);
            const L0 = charge(g0, N, { pose: new Float64Array(N).fill(1), Hp: g0.H });
            const ex = Math.exp(-dureeAns / tauB);
            const e = Float64Array.from(socle[b.cle], (v, i) => (L0[i] - 1000 * v) * ex);   // [m] écart à l'équilibre sans charge (+ : plus bas)
            res[b.cle] = { a: 0, aEq: 0, pose: 0, poseEq: 0, terre: 0, H: 0, z: null, accumulation: 0, fonte: 0, marin: 0, Ts: null, lat: null, tau: Infinity, marge: 0,
                socle: Array.from(e, (v) => -v / 1000), tauSocle: tauB, sousPas: 0, ecart_m: Math.max(...e.map(Math.abs)),
                pdd: null, ddf_neige: null, ddf_glace: null, albedo: 0, Gamma_s: null, sommet: null };
        }
        res.masse = 0;
        return res;
    }

    /**
     * Calottes de l'état courant. saisons : boîtes calotte, terre libre et mer de chaque bande (SAISONS.cycles : moyenne annuelle,
     * réponse au forçage solaire), d'où vient la température des points de calotte, de leur marge et d'un sol nu (colonne) ; absorbe = { pol, mid, trop } →
     * { neige, glace } part de l'insolation absorbée au sol par une surface qui fond, et couverture (nuages bas et moyens) — les deux
     * de physics/meridien.js, à l'itération courante de son point fixe. Le reste se lit dans DATA : profil méridien du bilan de North
     * (T(x) = T̄ + T₂ P₂(x), 🧮🌡️ et 🌡️🎱), lu par la précipitation des surfaces gelées (contexte.apport) ; état d'où l'on part, porté d'un clic à
     * l'autre — calottes { cle: a } (🗻.🍰🗻🧊), socle { cle: [Δz par cellule, km] } (🗻.🔺📏🗻🧊), altitude du socle moins celle de
     * son équilibre d'Airy sous la calotte a (négatif : resté plus bas, la calotte ayant pesé plus), et sommets { cle: cellule ou
     * null } (🗻.📿🗻🧊), datés de 📅🗻🧊 ; le temps écoulé
     * depuis cet état jusqu'à l'âge courant (INTERIEUR.ageCourant ; 0 : l'état lui-même).
     * Calotte et socle avancent ENSEMBLE par la conservation de la masse, dV/dt = a A_bande B̄(a, socle, orbite de la date) / ρ_i,
     * intégrée en q = V^(1/5) (dôme) : Heun (taux au départ du sous-pas, puis à l'état prédit et à la date d'arrivée, calotte ET
     * socle) sur les MEMOIRE_ANS derniers ans du clic, jusqu'à sa fin, en sous-pas bornés par τ_b / PAS_PAR_REBOND et par le temps propre
     * ρ_i max(H̄, tolérance) / max(accumulation, fonte) — la tolérance du point fixe méridien ramenée en altitude,
     * MERIDIEN.TOLERANCE_K / Γ_s (gradient de surface de la colonne du sommet) : une calotte plus mince ne se voit pas, et le pas
     * ne se réduit pas sans fin quand elle fond ;
     * avant, Euler implicite (même taux, à l'état d'arrivée et à son socle) sous la moyenne des bilans de quatre orbites de cet
     * intervalle (un quart de précession d'écart), en pas qui doublent depuis ce sous-pas, cherché entre l'état courant et
     * l'équilibre de ce bilan moyen ; socle relaxé vers l'équilibre d'Airy
     * d'une charge qui varie linéairement sur le pas (solution exacte de dd/dt = (L − d)/τ_b).
     * aEq : équilibre à socle d'Airy sous l'orbite de la fin du clic ; tau : temps de renouvellement au départ.
     * Hors d'un monde à océan (H2O.mondeOcean), pas de calotte : sansCalotte.
     * Le sommet et le rang des cellules (rangBilan) sont ceux du climat du calcul, sous l'orbite de la fin du clic.
     * Renvoie { cle: { a, aEq, terre, H, z, accumulation, fonte, Ts, lat, tau, marge, socle, tauSocle, sousPas, ecart_m, pdd,
     * ddf_neige, ddf_glace, albedo, Gamma_s, sommet } } et masse [kg] (ρ_i Σ V) ; sommet : cellule du sommet de la calotte du
     * pas (null si son aire est nulle) ; terre : part de la bande que la calotte couvre sur la terre
     * émergée ; H, z, accumulation, fonte, Ts, lat (latitude moyenne, °), marge
     * (distance du sommet à la marge, rayon du dôme, km), degrés-jours, fonte / degrés-jours d'une neige et d'une glace (contrôle
     * 🎯) et albédo annuel sont ceux de la calotte portée a, sur son socle porté, à la fin du clic (aire nulle : ceux du sommet nu) ;
     * Gamma_s [K/km] : gradient de surface au sommet.
     * Réf : Weertman 1976, Nature 261:17 ; Pollard 1978, Nature 272:233 — doc/equation.html#eq-calottes-bilan-integre ; Le Meur & Huybrechts 1996, Ann. Glaciol. 23:309 — doc/equation.html#eq-calottes-rebond-socle ; Marshall & Clark 2002, GRL 29:2214 (contrôle 🎯 de tau) — doc/equation.html#eq-inertie-calottes
     */
    // ─── CALOTTES D'UN CLIC : PRÉDICTEUR-CORRECTEUR (Heun au pas du clic) ─────────────────────────────────────────────────
    // Le climat que voit une calotte pendant un clic va de celui de son départ à celui de son arrivée, et l'arrivée dépend de la
    // calotte : près d'un seuil glaciaire, ce couplage implicite n'a pas de solution unique (à T̄ fixé, la calotte de 30–60° N
    // d'un clic de 14 ka sortait à 0,19 ou à 0,44 de sa bande, un dôme naissait ou non pour 0,01 K de T₂), et le bilan du solveur
    // n'était plus une fonction de T. Le calcul d'un clic intègre donc la calotte deux fois, chaque fois FIGÉE ensuite pendant la
    // recherche de T : prédicteur, au climat du départ (le premier état résolu du calcul, à la température de départ) → T* ;
    // correcteur, au climat interpolé du départ jusqu'à T* (le premier état résolu à T*) → T. Schéma de Heun : second ordre, une
    // seule solution, la calotte n'y dépend plus de l'itéré du solveur. Dans le premier état résolu, la calotte et T₂ sont mis
    // d'accord par blocs (MERIDIEN.resoudre) : chaque recherche de T₂ voit une calotte figée — la PORTÉE au premier bloc du
    // prédicteur, celle du prédicteur au premier bloc du correcteur —, puis la calotte est intégrée une fois aux boîtes de l'état
    // résolu, jusqu'à ce que T₂ ne bouge plus de la tolérance. Hors d'un calcul (sondes, affichage), la calotte est intégrée à
    // chaque itéré.
    // Réf : Süli & Mayers 2003, An Introduction to Numerical Analysis (Cambridge University Press), §12.5 (méthode de Heun)
    let fige = null, aFiger = false, passe = 0;
    /** Début du calcul d'un clic : la calotte sera intégrée au premier état résolu (premier bloc sous la calotte portée), puis
     *  figée — le prédicteur. */
    function predire() { passe = 1; fige = null; aFiger = true; }
    /** Prédicteur convergé : la calotte sera intégrée au premier état résolu suivant (premier bloc sous la calotte du prédicteur),
     *  puis figée — le correcteur. Renvoie false s'il n'y a plus rien à corriger (correcteur déjà fait, ou hors d'un
     *  calcul). */
    function corriger() { if (passe !== 1) return false; passe = 2; aFiger = true; return true; }
    /** Fin d'une recherche de T₂ (MERIDIEN.resoudre) : si une intégration est demandée, la calotte est intégrée sur le clic aux
     *  boîtes de cet état résolu (saisons, absorbe) et la remplace ; renvoie true (la recherche est à refaire sous elle), sinon
     *  false. */
    function avancer(saisons, absorbe) {
        if (!aFiger) return false;
        fige = integrer(saisons, absorbe, true);
        return true;
    }
    /** La calotte intégrée est cohérente avec l'état résolu sous elle : elle reste figée. */
    function figer() { aFiger = false; }
    /** Fin du calcul : calotte libre. */
    function liberer() { passe = 0; fige = null; aFiger = false; }

    /** Calottes vues par le point fixe méridien : la calotte figée ; une intégration demandée et aucune calotte figée (premier
     *  bloc du prédicteur) : la calotte PORTÉE, sans intégration (son aire, son socle et son sommet ; albédo et bilan aux boîtes
     *  de l'itéré) ; hors d'un calcul : intégrée sur le clic. */
    function calculer(saisons, absorbe) {
        if (fige !== null) return fige;
        return integrer(saisons, absorbe, !aFiger);
    }

    function integrer(saisons, absorbe, integre) {
        const D = window.DATA, CONST = window.CONST, depart = D['🗻']['🍰🗻🧊'], socle = D['🗻']['🔺📏🗻🧊'], portes = D['🗻']['📿🗻🧊'];
        const ageFin = window.INTERIEUR.ageCourant(), dureeAns = D['🗻']['📅🗻🧊'] - ageFin;   // [an] âge courant, temps écoulé
        const climatDepart = D['🗻']['🌡️🗻🧊'];   // { T [K], dT { bande } [K] } du départ du clic (engager) ; au clic frise, celui de l'état initial de l'époque, et la durée est nulle
        const ecartsArrivee = window.MERIDIEN.ecartsBandes();
        const duree = integre ? dureeAns : 0;   // [an] temps intégré : nul pour la calotte portée
        if (!(dureeAns >= 0)) throw new Error('[CALOTTES] durée ' + dureeAns + ' an : l\'état des calottes est daté APRÈS la date courante (clic frise oublié ?)');
        const geo = geographie();
        if (!window.H2O.mondeOcean()) return sansCalotte(geo, dureeAns);
        const c = contexte(saisons, absorbe);
        c.niveau = niveauMarin(geo, depart);   // [m] niveau marin eustatique du départ du clic (perteMarine)
        // Orbite au temps t du clic (années depuis son départ) : celle de sa date, âge de fin + temps restant ; hors de la solution
        // La2004, l'orbite de référence à l'obliquité de l'époque (physics/saisons.js).
        const orbite = (t) => window.SAISONS.date(ageFin + dureeAns - t);
        const oDepart = orbite(0), oFin = orbite(dureeAns);
        // Part ancienne du clic (avant ses MEMOIRE_ANS derniers ans) : un pas qui dure plusieurs cycles orbitaux ne tient pas l'orbite
        // d'une seule date. Son bilan est la MOYENNE DES BILANS de quatre orbites espacées d'un quart de période de précession au
        // milieu de l'intervalle — la fonte est convexe en insolation d'été : le bilan de l'orbite moyenne la sous-estimait. Hors de
        // La2004, une seule orbite (celle de référence).
        const milieu = ageFin + K.MEMOIRE_ANS + Math.max(0, dureeAns - K.MEMOIRE_ANS) / 2, vues = new Map();
        for (let j = 0; j < 4; j++) { const o = window.SAISONS.date(milieu + (j - 1.5) * K.QUART_PRECESSION_ANS); vues.set(window.SAISONS.cle(o), o); }
        const orbitesAnciennes = [...vues.values()];
        const res = {};
        let masseTotale = 0;
        for (const b of BANDES) {
            const gb = geo[b.cle], N = gb.N;
            if (socle[b.cle].length !== N) throw new Error('[CALOTTES] socle porté de ' + b.cle + ' : ' + socle[b.cle].length + ' valeurs pour ' + N + ' cellules de la table');
            if (gb.continent === 0) {
                // Bande sans terre : ni calotte ni sommet ; le socle porté, sans objet, est gardé tel quel.
                res[b.cle] = { a: 0, aEq: 0, pose: 0, poseEq: 0, terre: 0, H: 0, z: null, accumulation: 0, fonte: 0, marin: 0, Ts: null, lat: null, tau: Infinity, marge: 0,
                    socle: socle[b.cle], tauSocle: Infinity, sousPas: 0, ecart_m: Math.max(...socle[b.cle].map((v) => 1000 * Math.abs(v))),
                    pdd: null, ddf_neige: null, ddf_glace: null, albedo: 0, Gamma_s: null, sommet: null };
                continue;
            }
            const zero = new Float64Array(N);                                   // socle à l'équilibre d'Airy
            const a0 = Math.min(depart[b.cle], gb.continent);
            let e = Float64Array.from(socle[b.cle], (v) => -1000 * v);          // [m] écart à l'équilibre d'Airy (+ : plus bas)
            // Sommet (naissance, porté ou placé) et rang de la calotte, équilibre de son dôme.
            const place = rangBilan(b, gb, c, robustesse(b, gb, c, oFin), a0, portes[b.cle], e, oDepart, oFin), aEq = place.aEq;
            // Tolérance du point fixe méridien ramenée en altitude : gradient de surface Γ_s de la colonne du sommet, sur son socle.
            const sommet = c.colonnes(b, gb)[gb.rang[0]], zs = gb.socle[gb.rang[0]];
            const gs = (sommet.libre(zs).Ts - sommet.libre(zs + K.PAS_COLONNE_M).Ts) / K.PAS_COLONNE_M;   // [K/m] (air libre du sommet)
            const tolZ = window.MERIDIEN.TOLERANCE_K / gs;                                            // [m]
            // Climat vu par la calotte au temps t du clic : interpolé linéairement entre celui de son départ (l'état porté, 🌡️🗻🧊 : T̄ et
            // T₂ du calcul qui l'a daté) et celui de son arrivée (ce calcul) — un clic qui va d'un extremum de la courbe à l'autre ne tient
            // pas toute sa durée au climat de son arrivée. Écart de la boîte de la bande : ΔT̄ − ΔdT_b de la bande (❔ uniforme dans la
            // bande ; le cycle et l'insolation sont ceux de l'orbite de la date). Durée nulle (clic frise) : le climat du calcul.
            const ecart = duree === 0 ? () => 0
                : (t) => (1 - t / duree) * (climatDepart.T - D['🧮']['🧮🌡️'] - climatDepart.dT[b.cle] + ecartsArrivee[b.cle]);
            const ancien = Math.max(0, duree - K.MEMOIRE_ANS);
            let tau;
            if (a0 > 0) {
                const mb0 = bilanCalotte(a0, b, gb, c, zero, oDepart, ecart(0));
                tau = CONST.RHO_GLACE * mb0.H / Math.max(mb0.accumulation, mb0.fonte);
            } else if (aEq > 0) {
                const mbEq = bilanCalotte(aEq, b, gb, c, zero, oFin, 0);
                tau = CONST.RHO_GLACE * mbEq.H / mbEq.accumulation;
            } else {
                tau = Infinity;                                  // pas de glace, pas d'équilibre englacé à la fin du clic
            }
            const tauB = tempsRebond(b, gb);
            // Intégration en q = V^(1/5) : le dôme V = (8π/15) C (S/π)^(5/4) donne dq/dt = (π/5) ((8π/15) C)^(−4/5) B̄ / ρ_i — fini à
            // la naissance, constant à bilan constant ; aire du dôme de volume V, πR² avec R = (15 V / (8π C))^(2/5), plafonnée par le
            // continent (au plafond, le surplus part à la mer : la calotte garde le volume du dôme du continent).
            const eq = 1 / 5, Kq = Math.PI / 5 * Math.pow(8 * Math.PI / 15 * plastique(), -0.8) / CONST.RHO_GLACE;
            // N dômes égaux : V = N^(−1/4) (8π/15) C (S/π)^(5/4) ⇒ dq/dt = Kq N^(1/5) B̄ et S = N^(1/5) × celle d'un dôme de volume V,
            // N pris à l'aire (point fixe, N^(1/5) varie peu).
            const versA = (qq) => {
                if (!(qq > 0)) return 0;
                const un = Math.PI * Math.pow(15 * Math.pow(qq, 5) / (8 * Math.PI * plastique()), 0.8) / aireBande(b);
                let x = Math.min(gb.continent, un);
                for (let it = 0; it < 4; it++) x = Math.min(gb.continent, un * Math.pow(nDomes(gb, x), 0.2));
                return x;
            };
            const taux = (ak, gk, Bk) => Kq * Math.pow(gk.N, 0.2) * Bk;
            // Charge : la glace posée seule (echouage), sur le socle du départ du sous-pas (❔ la flottaison tenue sur le sous-pas).
            let a = a0, g = c.geometrie(a, b, gb), L = charge(g, N, echouage(g, gb, e, c.niveau));
            let d = L.map((v, i) => v + e[i]);                                   // [m] enfoncement moyen de chaque cellule, + vers le bas
            // Socle au bout de h années sous une charge qui passe linéairement de L (calotte courante) à celle de aN :
            // solution exacte de dd/dt = (L(t) − d)/τ_b, d(h) = L_N + (d − L) e^(−x) − (L_N − L)(1 − e^(−x))/x, x = h/τ_b.
            const socleApres = (aN, h) => {
                const gN = c.geometrie(aN, b, gb), LN = charge(gN, N, echouage(gN, gb, e, c.niveau));
                const x = h / tauB, ex = Math.exp(-x), ph = x === 0 ? 1 : -Math.expm1(-x) / x;   // (1 − e^(−x))/x, limite 1 en 0
                const dN = d.map((v, i) => LN[i] + (v - L[i]) * ex - (LN[i] - L[i]) * ph);
                return { a: aN, g: gN, L: LN, d: dN, e: dN.map((v, i) => v - LN[i]) };
            };
            const prendre = (s) => { a = s.a; g = s.g; L = s.L; d = s.d; e = s.e; };
            // Sous-pas : τ_b et le temps propre de la calotte, épaisseur comptée au moins à la tolérance ; sans calotte, τ_b.
            const pasPropre = (mb) => Math.min(tauB, a === 0 ? Infinity : CONST.RHO_GLACE * Math.max(mb.H, tolZ) / Math.max(mb.accumulation, mb.fonte));
            // Sous-pas de Heun (explicite) : il résout en plus le couplage de la marge marine à son socle, τ_b / PAS_PAR_REBOND.
            const pasHeun = (mb) => Math.min(tauB / K.PAS_PAR_REBOND, pasPropre(mb));
            let t = 0, n = 0;
            // Part ancienne du clic : Euler implicite en q sous le bilan moyen des orbites anciennes, q(a') = q + h dq/dt(a', socle
            // d'arrivée), a' entre a et l'équilibre de ce bilan moyen (socle d'Airy) ; pas doublés.
            const bilanAncien = (x, ex) => {
                const m = { B: 0, H: 0, accumulation: 0, fonte: 0 };
                for (const o of orbitesAnciennes) { const r = bilanCalotte(x, b, gb, c, ex, o, ecart(ancien / 2)); for (const k in m) m[k] += r[k] / orbitesAnciennes.length; }
                return m;
            };
            let eqAncien = null;                                 // équilibre du bilan moyen, cherché au premier pas ancien
            let hAncien = pasPropre(bilanAncien(a, e));
            while (t < ancien) {
                const h = Math.min(hAncien, ancien - t), q0 = Math.pow(g.V, eq);
                const G = (x) => {
                    const s = socleApres(x, h);
                    return Math.pow(s.g.V, eq) - q0 - h * taux(x, s.g, bilanAncien(x, s.e).B);
                };
                const s0 = Math.sign(G(a));
                if (eqAncien === null) eqAncien = equilibreDe(a, gb, (x) => bilanAncien(x, zero).B);
                let lo = a, hi = eqAncien;
                for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (Math.sign(G(m)) === s0) lo = m; else hi = m; }
                prendre(socleApres((lo + hi) / 2, h));
                t += h; hAncien *= 2; n++;
            }
            // Fin du clic : Heun en q, calotte et socle, l'orbite à la date de départ puis d'arrivée de chaque sous-pas, jusqu'au bout
            // (le forçage change d'un sous-pas à l'autre : rien ne se prolonge au rythme d'un seul).
            while (t < duree) {
                const mb = bilanCalotte(a, b, gb, c, e, orbite(t), ecart(t));
                const h = Math.min(pasHeun(mb), duree - t), q0 = Math.pow(g.V, eq), r1 = taux(a, g, mb.B), o = orbite(t + h);
                const p = socleApres(versA(q0 + h * r1), h);
                prendre(socleApres(versA(q0 + h * (r1 + taux(p.a, p.g, bilanCalotte(p.a, b, gb, c, p.e, o, ecart(t + h)).B)) / 2), h));
                t += h; n++;
            }
            const mb = bilanCalotte(a, b, gb, c, e, oFin, 0);   // l'état porté, sur son socle porté
            let terre = 0;                                     // part de la bande couverte sur la terre émergée
            for (const k of g.couvertes) if (emergee(k)) terre += g.f[k] * gb.aire[k];
            // Part de la bande où la glace est POSÉE (echouage), à la fin du clic et à l'équilibre aEq (socle d'Airy).
            const pose = echouage(g, gb, e, c.niveau).aire, poseEq = echouage(c.geometrie(aEq, b, gb), gb, zero, c.niveau).aire;
            res[b.cle] = { a: a, aEq: aEq, pose: pose, poseEq: poseEq, terre: terre, H: mb.H, z: mb.z, accumulation: mb.accumulation, fonte: mb.fonte, marin: mb.marin, Ts: mb.Ts, lat: mb.lat, tau: tau,
                marge: mb.marge, socle: Array.from(e, (v) => -v / 1000), tauSocle: tauB, sousPas: n, ecart_m: Math.max(...e.map(Math.abs)),
                pdd: mb.pdd, ddf_neige: mb.ddf_neige, ddf_glace: mb.ddf_glace, albedo: mb.albedo, Gamma_s: 1000 * gs,
                sommet: a > 0 ? place.s : null, points: mb.points };   // une calotte d'aire nulle n'a pas de sommet : la prochaine naît
            masseTotale += CONST.RHO_GLACE * g.V;
        }
        res.masse = masseTotale;
        res.niveau = c.niveau;
        return res;
    }

    /** Socle à l'équilibre d'Airy sous les calottes portées : écart nul dans chaque cellule de chaque bande. */
    function socleEquilibre() {
        const out = {};
        for (const b of BANDES) out[b.cle] = Array.from({ length: nCellules() }, () => 0);
        return out;
    }

    /** Clic sur la frise, avant l'état initial de l'époque (EPOCH.🚩, que CLICS.frise pose par-dessus : les calottes où la chaîne
     *  de clics arrive) : l'état des calottes de la CONFIG de l'époque (part de chaque bande sous calotte à ▶), daté de ▶, socle
     *  à l'équilibre sous elles, sommets à placer (null : la config donne l'aire, pas la place ; le calcul les pose, rangBilan).
     *  Une part de 1 = toute la bande : le continent de la bande la plafonne. */
    function depuisConfig() {
        const DATA = window.DATA, EPOCH = DATA['📅'];
        const C = EPOCH['🗻']['🍰🗻🧊'], etat = {}, places = {};
        for (const b of BANDES) {
            if (!(C[b.cle] >= 0 && C[b.cle] <= 1)) throw new Error('[CALOTTES] ' + EPOCH['📅'] + " : 🗻.🍰🗻🧊." + b.cle + ' = ' + C[b.cle] + ' (part de bande attendue dans [0, 1])');
            etat[b.cle] = C[b.cle];
            places[b.cle] = null;
        }
        DATA['🗻']['🍰🗻🧊'] = etat;
        DATA['🗻']['📿🗻🧊'] = places;
        DATA['🗻']['📅🗻🧊'] = window.INTERIEUR.ageDe(EPOCH, EPOCH['▶']);
        DATA['🗻']['🔺📏🗻🧊'] = socleEquilibre();
        DATA['🗻']['🌡️🗻🧊'] = null;   // climat de ▶ : pas encore calculé (le premier calcul, à durée nulle, ne le lit pas ; engager le pose)
        // Masse de ces calottes : elle dépend du rayon de la planète à ▶ (aire des bandes), que l'intérieur ne pose qu'au calcul
        // (INTERIEUR.avancer) ; le premier calcul la donne (🧮⚖️🗻🧊) et engager la porte. D'ici là, elle n'est pas connue.
        DATA['🗻']['⚖️🗻🧊'] = null;
    }

    /** Fin de convergence : le résultat du dernier pas (🧮🍰🗻🧊, 🧮🔺📏🗻🧊, 🧮📿🗻🧊, 🧮⚖️🗻🧊) devient l'état porté, daté de maintenant. */
    function engager() {
        const DATA = window.DATA;
        for (const b of BANDES) {
            DATA['🗻']['🍰🗻🧊'][b.cle] = DATA['🗻']['🧮🍰🗻🧊'][b.cle];
            DATA['🗻']['🔺📏🗻🧊'][b.cle] = DATA['🗻']['🧮🔺📏🗻🧊'][b.cle];
            DATA['🗻']['📿🗻🧊'][b.cle] = DATA['🗻']['🧮📿🗻🧊'][b.cle];
        }
        DATA['🗻']['⚖️🗻🧊'] = DATA['🗻']['🧮⚖️🗻🧊'];
        DATA['🗻']['📅🗻🧊'] = window.INTERIEUR.ageCourant();
        DATA['🗻']['🌡️🗻🧊'] = { T: DATA['🧮']['🧮🌡️'], dT: window.MERIDIEN.ecartsBandes() };   // le climat de cette date (T̄, écarts des bandes) : départ du clic suivant
    }

    window.CALOTTES = { K: K, BANDES: BANDES, precipitation: precipitation, aireBande: aireBande, parts: parts, geographie: geographie, geometrie: geometrie, normale: normale, fonteJour: fonteJour, bilanPoint: bilanPoint,
        colonne: colonne, contexte: contexte, bilanCalotte: bilanCalotte, calculer: calculer, depuisConfig: depuisConfig,
        engager: engager, predire: predire, corriger: corriger, avancer: avancer, figer: figer, liberer: liberer, socleEquilibre: socleEquilibre, rangBilan: rangBilan, nDomes: nDomes, robustesse: robustesse, sommets: sommets, dome: dome, equilibre: equilibre };
})();
