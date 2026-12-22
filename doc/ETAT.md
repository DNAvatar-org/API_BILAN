# ÉTAT — point d'entrée de la reprise

Copyright 2026 DNAvatar.org - Arnaud Maignan

Ce fichier dit quel document fait foi, où se trouve chaque chantier et quel est le prochain geste. Il ne porte ni l'état chiffré
détaillé (`A_REPRENDRE.md`) ni les essais (`ECHECS.md`) : il dit où les trouver. Chemins depuis `bilan_radiatif/`, qui n'est pas
un dépôt git : `API_BILAN/` (moteur) et `CO2/` (interface, bancs) en sont deux (`GIT_REPOS.md`). `doc/` = `API_BILAN/doc/`.

**La date d'un document fait sa crédibilité.** Tout ce qui date d'avant le 2026-11-29 est rangé dans `doc/archive/` (historique,
ne fait pas autorité). Un document d'après cette date peut porter des chiffres d'un moteur antérieur : la table du § 2 le dit.

## 0. Moteur en vigueur (vérifiable dans le code)

- **📐 min∂ par défaut (2026-12-22)** : « Équerre » renommé « min∂ » ; six jauges neutres (λ humide, σ interface 39,5 ; forêt neige
  53,2 ; nuages pôles 86,3 ; catabatique, vent Summit 61,1) posées pour 2000 à 14,2 °C depuis 🚂, à la demande de l'utilisateur
  (ETAT_VERSION 84). Orange depuis ⚫ 13,29 / 13,47 / 13,46 / 13,54 / 14,19 / 15,03 °C ; magenta 📱 14,29 ; état de 2025 15,0 °C ;
  états, 🎢, branches refaits. `doc/WIP/r213_tropopause_zones.md` § Étape 34.
- **📐 Équerre par défaut (2026-12-21)** : jauges du 📐 retouchées par l'utilisateur (λ humide, σ interface, forêt neige 60 % ;
  nuages pôles 100 % ; catabatique, vent Summit 85 %), posées par défaut (`data/initDATA.js`, ETAT_VERSION 83). Procédure complète
  refaite : orange depuis ⚫ 1750 / 1875 / 1950 / 1975 / 2000 / 2025 = 13,44 / 13,62 / 13,62 / 13,70 / 14,33 / 15,15 °C, score 6,68
  (13 hors bande sur 140) ; à T mesurée moteur − CERES : OLR −3,94, réfléchi +4,33, OLR clair −3,59 W/m² ; magenta 🦣 13,79,
  🛖 12,89, 🚂 13,44, 📱 14,42 ; état de 2025 15,2 °C ; états d'époque, 🎢, branches refaits. `doc/WIP/r213_tropopause_zones.md` § Étape 33.
- **📡 CERES (2026-12-21)** : jauges du meilleur accord CERES + MSU par zone, calées à la grille de la chaîne (2 000 points), puis
  2000 CALÉ sur la mesure sur décision de l'utilisateur (bilan tenu à CERES − 0,25 W/m², cinq jauges que CERES ne voit pas à 0 % :
  `ACP_JAUGES.LIBRES_CERES`, les autres marquées 📌 dans la vue) ; positions 100/55/43/69/75/65 (`demo/js/acp_jauges.js`) ; à T mesurée
  bilan − CERES −0,33 W/m² ; chaîne depuis 🦣 : 2000 / 2025 = 14,27 / 15,10 °C. 📐 inchangé. Le lot r212 + r213 est dans `_api_r214/`,
  PAS dans le dépôt (🔥 ⛄ 🏂 plantent) : `doc/WIP/r213_tropopause_zones.md` § Étapes 20–28.
- **Lot r211 (2026-12-20) : ozone stratosphérique des scénarios** : après 2025 la stratosphère remonte avec la baisse du chlore
  stratosphérique équivalent CALCULÉ par le moteur (Newman et al. 2007, treize espèces, âge 3 ans) : D (1 − x), D = 6,84 DU
  (WOUDC 1964–1980 moins 2021–2025), x normalisé à 2025. Cinq gaz de l'EESC ajoutés aux bilans de masse (CH₃CCl₃, halons 1211,
  1301, 2402, CH₃Br, CH₃Cl ; `data/eesc.js`, `CO2/scripts/eesc_vers_js.py`), émissions RCMIP sur les boutons. Remontée en 2050 :
  🌐 4,35, 🌈 3,53, 🏡 3,36, ⛽/🛢 3,86 DU, 6,84 avant 2100. Test direct WOUDC 1981–2020 : 1,12 DU. Rien ne change jusqu'en 2025
  (orange, états, magenta inchangés). ETAT_VERSION 82. Rapport et contre-vérification : `_sondes/r211_ozone_strato/`.
- **Fins d'orange par réglage (2026-12-20)** : depuis 🦣, aux jauges 📐 (100/0/52/53/77/0) et 📡 (98/55/36/36/54/58)
  (`CO2/static/histoire/courbes_reglages.js`) : 2000 / 2025 = 13,84 / 14,72 (📐) et 13,85 / 14,80 °C (📡). Histoire montre
  l'orange, la magenta et les branches du réglage en cours.
- **Histoire aux jauges par défaut (2026-12-19)** : moteur r198 inchangé ; orange, états, magenta, état de 2025 et branches
  refaits aux composantes 100/55/38,5/38,5/53,5/59,5 : 2000 = 14,30, 2025 = 15,20 °C, score 4,04 (13 hors bande sur 140),
  chaleur 1,23 W/m² ✅. Détail : `doc/METHODE.md` § 3. Le bouton SSP4-6.0 est 🏡. Les chiffres du paragraphe r198 ci-dessous
  sont ceux des jauges 30/55/80.
- **Moteur r198 (2026-12-16)** : r197 + gaz halogénés (lot r198, API_BILAN c14eef0, CO2 387a591) + leurs émissions sur
  les boutons du futur (lot r198b, mêmes commits). r198 : treize gaz (CFC, HCFC, HFC, CCl₄, SF₆ : 94 % du forçage des gaz
  halogénés d'aujourd'hui) dans le transfert infrarouge, fractions mesurées NOAA GML par année (reconstruction avant la
  première mesure, nulles avant 1900), sections efficaces de laboratoire moyennées par cellule de la grille spectrale
  (`data/halogenes.js`, `chimie/halogenes.js`) ; test direct : efficacité radiative du moteur à 0,91–0,99 du calcul raie par
  raie publié pour cinq des six gaz principaux, mélange de 2025 0,344 W/m² pour 0,374. r198b : après 2025, bilan de masse de
  chaque gaz sous l'émission du bouton (RCMIP), partie de la mesure de 2025 (`EARTH.HALOGENES_BOITE`, écart porté par les
  clics dans 📜🔺🍰🧯) ; identique au dernier chiffre jusqu'en 2025.
  **Jauges 30/55/80 inchangées.** Orange (`CO2/static/histoire/courbe_modele.js`) : 1750 / 1875 / 1950 / 1975 / 2000 / 2025 =
  13,53 / 13,68 / 13,60 / 13,62 / 14,24 / 15,10 °C (cyan 14,16 et 14,94) ; score 3,77 sur 140 clics, 14 hors bande ; chaleur
  1,17 W/m² ✅ ; **porte 3 ✅ 1,09 °C** (0,90 avant : première cause de l'échec levée). Boutons : 2100 / 2300 depuis 2025 =
  🌈 +0,5 / +0,6 °C, ⛽ +1,3 / +1,6, 🛢 +2,2 / +4,3, 🪾 +3,2 / +5,4 (`_sondes/r198b_halo_boutons/boutons_complet.txt`).
  Orange, états d'époque et magenta refaits ensemble : clic frise 📱 14,36 °C. ETAT_VERSION 62. Rapports :
  `_sondes/r198_halogenes/`, `_sondes/r198b_halo_boutons/` (chacun avec sa contre-vérification). Au registre : diffus de
  Rayleigh en ciel clair (inchangé). Méthode et suite : `doc/METHODE.md` § 3 et § 4.
- **Moteur r197 (2026-12-16)** : r196 + lot r197a sans Rayleigh (API_BILAN 17853c9, CO2 4143629) + boutons du futur r197b
  (API_BILAN b2e3526, CO2 59b9219). r197a : ozone à l'état naturel avec ses écarts depuis 1750 (exposant 0,19 constant, hors
  jauges), plancher du solveur 0,01 W/m² sur 🛖 et 🚂 et sous-pas de S_pol, exposants du sulfate et de l'ozone séparés, clics
  1950 et 1975 dans 🚂, sulfate CEDS de 1875 / 1950 / 1975. r197b : les quatre boutons posent des émissions (CO₂, CH₄, N₂O,
  SO₂ de RCMIP), le moteur calcule les concentrations (`chimie/`, `config/scenarios_futur.js`).
  **Jauges 30/55/80** (SUBTIL : décision de l'utilisateur, « Garder 80 »). Chaîne (`_sondes/r197a_lot/chaine_sansR.js`) :
  1750 / 1875 / 1950 / 1975 / 2000 / 2025 = 13,53 / 13,68 / 13,59 / 13,57 / 14,07 / 14,90 °C (cyan 14,16 et 14,94) ; score 3,78
  sur 140 clics, 14 hors bande ; chaleur 1,06 W/m² ✅ ; **porte 3 ❌ 0,90 °C** (bord bas 0,93 ; elle passait par l'erreur du
  clic de 125 ans : `A_REPRENDRE.md` § 2). Orange, états d'époque et magenta refaits ensemble : clic frise 📱 14,18 °C.
  ETAT_VERSION 61. Au registre : diffus de Rayleigh en ciel clair (`_sondes/r197a_rayleigh/PATCH_registre.diff`, +0,74 K seul,
  attend une pièce froide). Méthode et suite : `doc/METHODE.md` § 3 et § 4.
- **Moteur r196 (2026-12-14)** : r195 + gaz mesurés à toutes les dates (c43fce8 : N₂O EPICA/Talos, Law Dome, 1875),
  troposphère barocline min(Γ_parcelle, Γ_Held) couche par couche SANS plafond tropical (527b5a5, remplace b9eb422), CO₂ du
  PETM de Tierney 2022 par les clics (6b5b710), océan profond en rampe exacte (9a46cf4), ozone de la date + sulfate 2025 CEDS +
  couche de mélange en montée (0f8b24e). Cyan : Hansen 2013 redaté sur CENOGRID (CO2 35005c6).
  Chaîne r196 c3 (`_sondes/r196_c3/`, jauges 30/45/80) : score 3,82, porte 3 1,01 °C ✅, 2000→2025 +0,78, chaleur 1,00 W/m² ;
  Cénozoïque 3,38 du score (58,25 et 55,45 Ma −2,2/−2,6 K). Orange r196 à 30/45/80 : CO2 83521a7, score 3,82, 2000 / 2025 à 14,03 / 14,81 °C.
  Jauges 30/55/80 d'avant r197 (CHAUD 45 → 55, niveau du présent sur la cyan ; `_sondes/r197_chaud55/`) : 1750 / 1875 / 2000 /
  2025 = 13,37 / 13,69 / 14,18 / 14,95 °C (cyan 14,16 et 14,94), porte 3 0,97 °C ✅, chaleur 0,97 W/m² ✅, score 3,86, 12 hors
  bande sur 138 ; Quaternaire 0,46 (874 ka +1,3 K), 1875 à +0,02 °C de sa bande. Orange, états d'époque (`etats_chaine.js`) et
  magenta refaits ensemble : le clic frise 📱 rend 14,22 °C. ETAT_VERSION 60.
  Vagues r196b–r196k (terres, Arctique, transport, ozone, aérosols, banquise, branche atlantique, porte, Φ, lot et grille, OLR clair, calotte nord) : ECHECS, dernières lignes.
- **Moteur r195 (2026-12-13)** : moteur de Fable (9176777) + trois ajouts jugés seuls sur satellites (État d'A_REPRENDRE) :
  Rayleigh du visible entre les couches nuageuses (1c26bca, froid), fractions GOCCP lues sans inversion du masquage (cfe50ea,
  chaud), réparations numériques de l'Hadéen (277dd41), stabilité humide de la zone barocline, O'Gorman 2011 (c55b193, froid),
  troposphère extratropicale plafonnée par la tropicale (b9eb422). Jauges FROID 30 / CHAUD 45 / SUBTIL 80 (434479d,
  `data/initDATA.js`). Les ajouts des 11–13 déc. (stratosphère par zone, lot r191 d'un bloc, jauges 0/7/90) sont défaits :
  `_sondes/r195_retro/synthese.md`, ECHECS r195. Tout texte qui donne 23/45/60, 17/45/60 ou 0/7/90 est périmé.
- Physique : une stratosphère globale ; calottes SR 5261519 (r142), AC 786ae6c (r143), SM e2de681 (r147), banquise continue PF
  fe294ec (r144), correctif b28fde6 ; nuages par zone CALIPSO-GOCCP (fractions telles quelles) ; eau des bas marins LWP_MER
  mesurée ; vapeur solaire CS99 ; raies HITRAN, Voigt Humlíček W4. Juges (sans effet sur le moteur) : CERES par zone
  (`data/ceres_zonal.js`), MSU/AMSU (`data/msu_amsu.js`), HIRS 6,7 µm (`data/uth_hirs.js`).
- Clics : `API_BILAN/config/clics_cyan.js`, engendré depuis la cyan figée (`CO2/scripts/cyan/`). Ordre des scripts :
  `API_BILAN/loader/engine_manifest.js`. Page : `ETAT_VERSION` 61 de `CO2/static/ui/embarque.js`.
- Orange (CO2 853628d, critère 650a36a) : jauges 30/45/80, score 4,43, quatre portes évaluables passent ; 1875 / 2000 / 2025 à
  13,2 / 14,07 / 14,76 °C, industriel 1,28 °C (1,13 ± 0,20). Magenta `courbe_modele_frise.js` et états `config/etats_chaine.js` :
  encore ceux de Fable, à refaire (etats_chaine.py puis frise) quand l'utilisateur valide l'orange.
- Contrôles CERES de 📱 à T mesurée (`_sondes/r195_chaines3/controles.out`) : OLR −4,1, réfléchi +5,1 W/m² (Fable −7,0 / +7,9),
  ciel clair réfléchi +0,2 ; MSU mid MT −1,2, pol −5,7 K (Fable −5,0 / −9,3) ; excès solaire TROPICAL +11 W/m² (nuages liquides).
- Prochain geste : A_REPRENDRE État, « Suite ».

## 1. Comment reprendre

0. `git -C API_BILAN status ; git -C CO2 status` : du travail non commité existe peut-être (§ 5).
1. ce fichier ;
1 bis. `doc/METHODE.md` : COMMENT travailler (14 règles, chacune avec la faute qu'elle évite), décisions de l'utilisateur en
   vigueur, travail en cours et sa reprise. Chargé à chaque session par `CLAUDE.md` (racine) et `.cursor/rules/00-reprise.mdc` ;
2. `doc/A_REPRENDRE.md` : ce qui reste ouvert, par chantier, avec pour chaque point « déjà fait » et « prochain geste » ;
3. `doc/ECHECS.md` : tout ce qui a été essayé depuis le 29-11 (❌ rejet, ⚠️, ✅ intégré/vérifié, ⏸ en attente) ;
4. `doc/FICHES_REFERENCES.md` : ce que chaque référence du lot du 11-12 peut juger et ne peut pas juger ;
5. `CO2/scripts/bench_headless/README.md` : lancer une sonde, une chaîne, une reprise d'état (`run.py`, `--hote m4`).

Selon le geste : `doc/CHI2.md` (juger une chaîne), `CO2/scripts/cyan/SOURCES.md` (la cyan, figée), `doc/equation.html` (la
carte de la fonction touchée), `doc/AUDIT_2026-11-29.md` § 1.1 et § 5 (le validé, à ne rouvrir qu'avec un point hors fourchette).

**Règle « déjà vu », avant de PROPOSER un travail (loi, sonde, réglage, téléchargement) :**
1. Chercher le sujet (grandeur, auteur, clé, numéro de round) :
   ```
   cd /Users/dnavatar/Desktop/_dnavatar/site/bilan_radiatif
   grep -n -i "MOT" API_BILAN/doc/*.md
   grep -l -i "MOT" _sondes/*.json _sondes/*.md _sondes/*_fiches.txt _donnees_brutes/*/SOURCE.md CO2/scripts/bench_headless/_sondes/*.md
   git -C API_BILAN log --oneline | grep -i "MOT" ; git -C CO2 log --oneline | grep -i "MOT"
   git -C API_BILAN show 34ef5bb^:doc/A_REPRENDRE_2026-12-06.md | grep -n -i "MOT"   # ancien registre des lois (§ 2, § 9, § 10)
   ```
   `doc/archive/` ne se cite qu'en historique. Ne jamais chercher le moteur dans `_api_r*/` (copies de travail).
2. CITER ce qui a été trouvé dans la proposition : « déjà vu : ECHECS l. N (rNNN, verdict) ; A_REPRENDRE § k ; rien dans X ».
3. Une loi rejetée ne se rejoue que si le moteur a changé sous elle (verdict antérieur à une intégration, ou rendu contre un
   « CERES zonal » cité de mémoire) : le dire, avec la ligne d'ECHECS.

**Règle de clôture, à la fin de chaque travail :** ce qui est réglé sort d'A_REPRENDRE et entre dans la ligne FAIT de son chantier
(§ 3) avec commit et round ; chaque round a sa ligne au § 4, même raté ; chaque rejet a sa ligne dans ECHECS ; un résultat qui
n'existe qu'en `.out`/JSON est résumé ici ; un document qui cesse de faire foi part dans `doc/archive/`.

## 2. Carte des documents

Statuts : **A** fait autorité · **P** partiel (lire avec la réserve) · **H** historique utile · **X** périmé et trompeur.

| Document | Rôle | Statut | Réserve |
|---|---|---|---|
| `doc/METHODE.md` | règles de méthode, décisions en vigueur, travail en cours | A | § 3 et § 4 à tenir à jour à chaque intégration |
| `doc/A_REPRENDRE.md` | ouvert, par chantier | A | rechiffrer chaque point après une intégration |
| `doc/ECHECS.md` | essais : effet, verdict, « pour y revenir » | A | commence le 29-11 ; avant : `doc/archive/AUDIT_PHYSIQUE_2026-10-29.md`, `AVANCEMENT_AUDIT`, `CONSTATS` ; r116–r138 sortis dans `CO2/scripts/bench_headless/_sondes/` |
| `doc/FICHES_REFERENCES.md` | 31 fiches du lot strato/nuages du 11-12 (CERES, MSU/AMSU, HIRS, ISCCP-H, GOCCP, ozone, NCEP), puis verdicts des réfutateurs (l. 442 et suiv.) | A | autres références : `AUDIT_REFERENCES_2026-12-02`, `_sondes/*_fiches.txt` |
| `doc/CHI2.md` | critère orange/cyan : portes, score, δ | A | § 8 : décisions « À CONFIRMER » ; § 10 (r148) historique |
| `doc/equation.html`, `doc/BIBLIOGRAPHIE.html` | équations telles que codées ; sources et usages | A | — |
| `data/alphabet.js`, `data/dico.js`, `data/episteme.js` | clés et unités ; statut de chaque usage | A | `doc/ALPHABET_ET_DICO.txt` (publié) : 47 clés manquent |
| `doc/NUAGES_FIGES.md` | spécification v4 des nuages (30-11) | X sauf § 2 | § 1.1 décrit F_BAS/F_HAUT retirés ; T_ENCLUME « gelé » contredit A_REPRENDRE |
| `doc/AUDIT_2026-11-29.md` | validé / calage / faux | A § 1.1, § 5 ; H ailleurs | « jauges à 50 % » caduc |
| `doc/AVANCEMENT_AUDIT.md`, `doc/CONSTATS.md` | journal r56–r147 ; constats C1–C53 | H | r126–r147 dans la cellule « G » |
| `doc/REGLAGE_2026-12-06.md`, `doc/DECISION_2026-12-06.md`, `doc/COMPTE_RENDU_CYAN_CRITERE_2026-12-08.md` | réglage des jauges, magenta ; arrêt de l'exploration ; cyan | H | jauges 23 périmées ; TAU_OPAQUE_LIDAR n'existe plus |
| `doc/AUDIT_REFERENCES_2026-12-02.md` | 43 références-critères | H | « TC01 introuvable » faux (ECHECS) |
| `doc/HYSTERESIS_FRONTIERES.md` | procédure `seuils_hysteresis.js` | P | tableau périmé |
| `doc/DIAGNOSTIC_ATTRIBUTION_EDS.md` | attribution par retrait | H | § 5 = méthode du code |
| `doc/PLAN_CYCLE_CARBONE.md`, `doc/RECIT_TEMPERATURE_MOYENNE.md` | plan dormant ; récit | H ; P | — |
| `doc/archive/` (21 fichiers + `README.md`) | docs de mars à novembre | H | ne fait pas autorité |
| `API_BILAN/README.md` | intégration, graphe d'appels | P | jauges et ordre des scripts : `initDATA.js`, `engine_manifest.js` |
| `CO2/scripts/bench_headless/README.md` | banc headless | A | jauges citées périmées |
| `CO2/scripts/cyan/SOURCES.md`, `FORMAT.md` ; `CO2/scripts/params_doc/README.md` | la cyan, figée ; page Paramètres | A | — |
| `CO2/doc/API/`, `CO2/projet/*.md`, `CO2/TIMELINE_PROPOSITION.md`, `CO2/README.md` | ancienne doc de mars–avril | X | homonymes divergents d'`API_BILAN/doc/` |
| `README.md` (racine), `GIT_REPOS.md`, `DEPLOY.md` | conventions ; dépôts ; publication (humain seul) | A ; A ; P | — |
| `_archive/` (racine) | `REPRISE.md`, `TODO.md`, `hysteresis_algo.txt` de septembre | H | — |
| `_donnees_brutes/<jeu>/SOURCE.md` | provenance des mesures, parfois un résultat (`calipso_goccp_instant_2010` : dénominateur GOCCP) | A | isccp_h_hgm_2010 et ncep_r1_tropopause sans SOURCE.md |
| `_sondes/` (r66–r191) et `CO2/scripts/bench_headless/_sondes/` (r2–r68, part de r116–r138) | sorties de rounds | — | index au § 4 |
| `_sondes/r163_compensation_etat_des_lieux.json` | 3 lots de compensation (Fable) | P | chiffres de r158 ; lot 1 solaire fait en r190–r191 |
| `_sondes/r186_jauges/`, `_sondes/r183_reglage_jauges.out` | choix de FROID 17 | A | seule trace |
| `_logs/courbe_clics.tsv` | points de la dernière chaîne | A | réécrit à chaque chaîne |
| `CO2/scripts/reglage/_journal/reglage.tsv` | journal du réglage auto (r183) | H | ignoré par git |
| Mémoires `feedback_*` (règles), `reference_*` (banc M4, ports, swiftshader, Tailscale) | conduite ; lancer un banc | A | priorites_2026_12_11 « demander avant de télécharger » est remplacé par ne_plus_demander |
| Mémoires `project_*` | genèse de chaque loi | H | chiffres d'état : ici ; « non commité » souvent faux ; voigt_hitran_faux donne un `git apply -R` à NE PAS jouer |

## 3. Chantiers

**Compensation nuages / infrarouge** (priorité de l'utilisateur)
- FAIT : état des lieux en 3 lots (r163) ; CERES par zone r167, r176 ; dénominateur GOCCP tranché (r190 : conditionnel, une orbite
  de nuit, `_donnees_brutes/calipso_goccp_instant_2010/SOURCE.md`) ; lot GOCCP sans inversion + Rayleigh en colonne nuageuse
  intégré (r190–r191, jauge TAU_OPAQUE_LIDAR retirée).
- REJETÉ : ECHECS r123 (lot 1 de Fable : minces + Rayleigh + proche IR, sur l'ancien moteur), r124–r125, r164 (grille fine),
  r181 (neuf lois d'épaisseur par zone), r185.
- PROCHAIN : nuages tropicaux trop épais (réfléchi +12 W/m² aux tropiques) ; juge des bas indépendant d'ISCCP : CERES FBCT Ed4A
  (FICHES l. 106, l. 532) ou MAC-LWP (Elsaesser 2017). OLR de ciel clair −4 à −5 W/m² (strato, RH).

**Stratosphère**
- FAIT : une pile par zone sur sa tropopause, circulation résiduelle TEM sur NCEP R1, ozone McPeters & Labow (73b363f, r171–r177).
- REJETÉ : ECHECS r170 (contraste de mauvais signe), r115 (Brewer), r116 (σ_t).
- PROCHAIN : corrections des fiches (ozone 292 DU, repère de tropopause unique, ω nul à 10 hPa) : A_REPRENDRE, fin.

**Profil hors tropiques**
- FAIT : MSU/AMSU (r165), HIRS canal 12 (r168), colonne plus sèche (r166) ; après le lot, MSU mid −1,6 / 0 / +3,1 / 0 K.
- REJETÉ : colonne et air polaires r105–r113, r80–r99.
- PROCHAIN : remesurer HIRS canal 12 avec la SRF officielle.

**Nuages**
- FAIT : GOCCP par zone (36486a8) puis sans inversion (r191) ; C5 (r114) ; LWP_MER mesuré (C52) ; optique CS99 ; hauts Hong & Liu ;
  nuages vus par zone (r179).
- REJETÉ : ECHECS (62 lignes nuages), dont r70 L (SST + EIS), r181, r185 ; NUAGES_FIGES § 2.
- PROCHAIN : rejuger sur `data/ceres_zonal.js` les lignes d'ECHECS citées par FICHES (CERES zonal « de mémoire »).

**Calottes et banquise**
- FAIT : dômes séparés (d118d5e) ; Dalton (r128) ; DC (r140) ; SR, AC, SM, PF (voir § 0) ; concentration NSIDC (C33) ; Antarctique (C49).
- REJETÉ : ECHECS r100–r113, SCIE, OHT60, r139, SG, NA. Au registre (ancien A_REPRENDRE) : r145 NF, variante « un ».
- PROCHAIN : transport océanique vers l'Arctique (nord trop froid) ; relire ECHECS r100 et r122 d'abord.

**Quaternaire**
- FAIT : clics de la cyan (0295968) ; chemins pas à pas et saut ; neige GPCP (C54) ; amplitude −3,42 °C (r187).
- REJETÉ : ECHECS r132 LA, r133 PL, r134 AC/AD (Robin), r135 AL.
- PROCHAIN : la calotte nord ne se construit pas (A_REPRENDRE § 4).

**Paléogène** — FAIT : conditions d'époque (759e544, r157), biosphère marine 0,3 (9176777, r158). PROCHAIN : aucun réglage, cyan
de ces époques peu fiable (feedback_priorites_2026_12_11).

**Cryogénien et hystérésis** — FAIT : rampe de CO₂ 7 Ma, voile du Sturtien (r162). REJETÉ : r159 (CO₂ sous la glace, absent
d'ECHECS). PROCHAIN : deux points voisins qui divergent, par `seuils_hysteresis.js`.

**Ère industrielle** — FAIT : CH₄ et N₂O 2025 (759e544) ; réchauffement 1,18 °C pour 1,13 ± 0,20 (r187). OUVERT : bistabilité
de la banquise S_mid au préindustriel (13,4–13,6 °C). PROCHAIN : S_mid contre NSIDC ; 1875 par Law Dome ; calage fin de 2000 par
CHAUD en tout dernier.

**Jauges** — FAIT : 0/7/90 (r193 : FROID à sa borne, SUBTIL réglé sur le réchauffement industriel par chaînes complètes).
PROCHAIN : rien tant que la compensation (§ 1) n'a pas bougé ; FROID n'a plus de marge.

**Spectral et numérique** — FAIT : HITRAN, Voigt W4, TIPS 2021, MT_CKD, KM (r135), SD 6e5f06c (r141) ; ±0,5 K = bruit (r164) ; biais de la classe 2 000 points −0,7 à −0,9 W/m² d'OLR par la stratosphère (r196j).
REJETÉ : r104, r105, r133, r164 ; ⏸ correlated-k (+0,8 W/m², coût ×1,75), r70 X (point fixe à 441 Ma).

**Cycle carbone** — dormant (`PLAN_CYCLE_CARBONE.md`).

**Interface et Histoire** — FAIT : clic frise = arrivée de la chaîne (r155) ; orange r187 (CO2 aa47d16). PROCHAIN : découper
`CO2/static/courbes/plot.js`.

## 4. Rounds → où c'est relaté

AV = AVANCEMENT_AUDIT ; AR = A_REPRENDRE ; AR06 = ancien A_REPRENDRE (git) ; EC = ECHECS. Sorties : r2–r68 dans
`CO2/scripts/bench_headless/_sondes/`, à partir de r69 dans `_sondes/`.

| Rounds | Sujet | Relaté dans |
|---|---|---|
| r1–r65 | solveur, albédo, ozone, calottes, spectral, strato, GOCCP par zone (r21), minces (r50) | AUDIT_2026-11-29, AV, EC |
| r66–r113 | strates, bas SST+EIS (r70), point fixe 441 Ma, vapeur, air polaire, banquise ; une piste par round | EC, AV |
| r114–r125 | C5 ; Brewer ; σ_t ; O₂ ; SCIE ; OHT60 ; lot 1 de Fable (r123) | AV, EC |
| r126–r147 | Dalton, ST, GA, KM, DC, SD, SR/AC/PF/NF/SM ; chaînes χ²_ν | AV (cellule G), DECISION, EC |
| r148–r155 | OL+MN ; score 11,71 ; chaînes r150–r152 ; jauges 23 ; magenta | CHI2 § 10, REGLAGE, AR06 |
| r156–r162 | tri hors bande ; conditions d'époque ; biosphère 0,3 ; cyan regravée ; rampe ; voile | `_sondes/r156_*.json`, `r157/r158_critere.out`, AR |
| r163–r168 | compensation (3 lots), grille fine, MSU, CERES zonal, HIRS | AR § 1 § 6, EC |
| r169–r177 | strato par zone : conception, r170 rejeté, intégration | `r169_*.json`, EC, AR |
| r178–r185 | chaîne 2,5 Ga corrigée ; nuages vus ; 9 lois rejetées ; contrôles ; réglage auto ; etats_chaine à 23 ; hauts au seuil | AR, EC, `.out` |
| r186–r189 | FROID 17 ; chaîne 3,78 ; etats_chaine à 17 différé ; contrôles ; ETAT_VERSION 53 (CO2 19cede7) | AR, `critere_modele.js` |
| r190 | lot 1 solaire (Rayleigh en colonne nuageuse) × dénominateur GOCCP, 4 variantes, et orbite instantanée GOCCP | `_sondes/r190_zones_ceres.out`, `_donnees_brutes/calipso_goccp_instant_2010/`, AR § 1, EC |
| r191 | lot RG intégré : CERES par zone + dix époques avant/après | `_sondes/r191_lot_goccp_rayleigh/`, AR § 1, EC |
| r192 | eau liquide des nuages marins contre AMSR-E (RSS v7 2010) : le modèle en a MOINS | `_donnees_brutes/amsre_rss_v7_2010/`, EC |
| r193 | jauges sur le moteur r191, Hadéen réparé (grille, stratosphère, Anderson), chaînes SUBTIL 60–100, orange 0/7/90 | `_sondes/r193_jauges/`, AR État, EC |
| r194 | bissection du biais chaud (7 commits), eau des couches mixtes (rejetée), MSU et HIRS remesurés : la troposphère est trop froide en altitude | `_sondes/r194_bissection/`, AR § 1, EC |
| r195 | rétrospective (bissection + revues) ; retour au moteur de Fable ; socle remesuré (CERES, MSU, HIRS) | `_sondes/r195_retro/`, `_sondes/r195_fable/`, AR État, EC |
| r195 | étapes 1–3 (Rayleigh entre nuages, GOCCP sans inversion, stabilité humide O'Gorman), plafond tropical (Hadéen), étape 4 rejetée (vapeur solaire par zone ; GOCCP de jour) ; jauges 30/45/80, orange score 4,43 | `_sondes/r195_e1..e4/`, `r195_hadeen/`, `r195_chaines*/`, AR État, EC |

## 5. Pièges connus de la reprise

- **Copies du moteur** `_api_r*/` à la racine (aucune aujourd'hui) : un grep les ferait remonter au rang du moteur. Elles se suppriment après usage ; un essai à garder devient un `.patch` dans `_sondes/`.
- **Deux dossiers `_sondes`**, sans index autre que le § 4.
- **Métriques non comparables** : χ²_ν (r126–r146), score sur 109 clics (r148), score sur la cyan figée (2,53 → 3,78). Ne comparer
  que des chaînes jugées sur les mêmes clics et le même moteur.
- **Travail non versionné (CO2)** : `scripts/histoire/valider.js` (fichier de l'utilisateur, ne pas toucher), sondes non suivies
  `ciel_clair_zonal.js`, `toa_zonal.js`, `mini_seuil.js`, `mesures/isccp_bas_zonal.py` : à commiter ou jeter, décision de l'utilisateur.
- **Règles** : la mémoire feedback_pas_de_stash (ABSOLU) prime sur « git stash » du CLAUDE.md global ; commit de chaque modif
  vérifiée (feedback_commit_toujours) ; jamais de publish ni de push par l'IA.
- **Ouvert mais absent d'A_REPRENDRE** : branche chaude (bascule à −2/−3 % de Soleil contre −6 à −10 % publiés, jamais remesurée) ;
  transport atmosphérique −20 à −25 % vs Trenberth & Caron ; réponse à la pression (−3,7 K vs −0,5 à −1,5) ; intérieur 30 TW vs 46 ;
  raies coupées à ±5 cm⁻¹ ; T_WATER_CYCLE_FREEZE / HIGH_K_PER_ATM ; g = 9,81 en dur ; sulfate industriel non réparti ; époques de
  Makganyene et fenêtre chaude archéenne ; découpage de `radiative/calculations.js`.
