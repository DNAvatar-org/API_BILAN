# MÉTHODE — à lire par tout modèle qui reprend le travail

Copyright 2026 DNAvatar.org - Arnaud Maignan

Ce fichier dit COMMENT travailler sur ce moteur, et où en est le travail en cours. `ETAT.md` dit quel document fait foi,
`A_REPRENDRE.md` ce qui reste ouvert, `ECHECS.md` ce qui a été essayé. `doc/WIP/<chantier>.md` : les fiches du
chantier en cours, une par étape (temps, objectif, essai, sens, modif, épistémo, crédence, résultat, prochaine étape, équilibre
chaud/froid) ; chaque ligne de version d'un en-tête de code touché renvoie à sa fiche. Chemins depuis `bilan_radiatif/`.

Le but de l'utilisateur : un modèle dont le présent n'est pas juste par compensation d'erreurs, et dont la période 1850 → 2300
tient. Chaque règle ci-dessous est suivie de la faute réelle qu'elle évite : ces fautes ont toutes été commises ici.

## 1. Les règles de méthode

1. **Fermer un sujet avant d'en ouvrir un autre.** Une vague = un sujet, mené jusqu'à un verdict écrit. Faute commise : quatre
   vagues de nuit ouvrant chacune deux sujets neufs, aucune loi intégrée, les mêmes défauts redécouverts.
2. **Une loi se juge d'abord sur SON test direct** (la mesure satellite de la grandeur qu'elle calcule : CERES par zone, MSU,
   HIRS, GOCCP, NSIDC, OISST, Δln N_d…), jamais sur le score de la chaîne à jauges fixes. Une loi qui passe son test direct
   n'est pas rejetée parce qu'elle déplace le niveau : elle va au registre et attend son lot. Faute commise : la branche
   atlantique passe trois tests satellites et sort sur un score de chaîne.
3. **Intégrer par lots de biais opposés** : une correction chaude et une froide ensemble, jugées sur les VARIATIONS entre époques
   (états repris, chaînes courtes), le niveau recalé EN DERNIER. Faute commise : deux ajouts chauds d'affilée, cachés par les
   jauges jusqu'à leur borne (dérive des 11–13 décembre).
4. **Les jauges sont le calage final, pas un outil de physique.** FROID règle le niveau d'ensemble, CHAUD le niveau du présent ;
   SUBTIL a un test direct (Δln N_d de Bellouin 2020). Une jauge ne sert jamais à faire passer une porte. Une jauge qui part
   vers sa borne dit que la physique est fausse. Faute commise : SUBTIL monté de 60 à 80 pour déplacer la pente industrielle
   de 0,09 °C, alors que son test direct dit 60 et que la pente bougeait d'autant par le bruit du solveur.
5. **Rien ne se règle sous 0,15 K.** Le niveau 1750–2025 varie de ±0,1 K selon la part de calotte australe portée (elle saute
   d'un clic à l'autre pendant l'Holocène) et de 0,07 à 0,09 K selon le plancher de tolérance du solveur de 🚂.
6. **Toute constante se relit dans sa source (le PDF, pas la mémoire), avec sa convention** : spectre total ou visible,
   massique ou molaire, globe ou 60° S–60° N. Elle s'écrit une seule fois (référence unique). Faute commise : 0,0685, albédo
   diffus du spectre TOTAL (Lacis & Hansen 1974, p. 131), appliqué à un flux rapporté au visible, écrit cinq fois en littéral :
   0,5 à 0,75 K de biais froid absorbé par FROID.
7. **Tout résultat est contre-vérifié par un second lecteur indépendant, qui cherche à le réfuter** et recalcule les chiffres
   depuis les fichiers. Les contre-vérifications de cette session ont corrigé 15 points d'une proposition et trouvé l'erreur de
   Rayleigh en ciel clair que le premier lecteur n'avait pas vue.
8. **Une jauge ne s'essaie pas dans l'interface.** Le clic frise tient l'océan profond : il ne rend que le tiers de l'effet
   qu'aura la jauge dans la chaîne (+0,047 K pour 10 points de CHAUD au clic, +0,15 K dans la chaîne).
9. **Orange refaite ⇒ états d'époque et magenta refaits dans la foulée**, sans attendre qu'on le demande (§ 4). Faute commise :
   orange refaite seule ; le clic sur 📱 affichait 14,2 °C depuis un état périmé quand la chaîne donnait 14,03.
10. **Le dépôt reste publiable à tout instant.** Un essai vit dans une copie du moteur (`_api_r…/`, lue par `run.py --api`),
    jamais dans `API_BILAN/` : l'utilisateur publie quand il veut. La copie se supprime après usage.
11. **Tests ciblés, une chaîne complète à la fin.** Une modification se mesure sur ses époques (états repris, chaînes courtes
    frise 🛖 → 2025). M1 et M4 portent des lots différents. Chrome de banc, `run.py`, profils `/tmp/banc-chrome-*` : tués et
    supprimés dès la fin, sur les deux machines.
12. **Chaque essai laisse sa ligne dans `ECHECS.md`**, avec la façon dont il a été jugé (« test direct » ou « score de chaîne à
    jauges fixes »). Un rejet du second type n'est pas une réfutation : le dire quand on le cite.
13. **Ne pas demander.** Aucune question de physique ni de go/no-go : chercher, télécharger (public, < 1 Go, sans compte, dans
    `_donnees_brutes/<jeu>/` avec `SOURCE.md`), décider, écrire ce qui a été décidé et pourquoi. Répondre en français, chaque
    chiffre avec le fichier d'où il vient, sans messages d'attente.
14. **Physique > mesure > fourchette déclarée.** Aucun paramètre libre, aucune loi calée sur une température. Les satellites
    jugent ; réanalyses et produits de modèles ≤ 40 % de crédence ; le GIEC n'est pas un juge. Une loi vaut à toute époque ou
    déclare son domaine avec une source.

Interdits absolus : `git stash` ; publier (`publish.php`, `rsync`, `scp`) ou pousser ; toucher aux fichiers de l'utilisateur
(`CO2/scripts/histoire/valider.js`, `CO2/fonts/pics/*`, les sondes non suivies de CO2) ; commiter `.publish-last` ; regraver la
cyan sans décision de l'utilisateur ; tuer `serve_site.py` (port 8001).

## 2. Décisions de l'utilisateur en vigueur (16 décembre 2026)

- **Compensations** : à éliminer au maximum ; c'est le chantier principal après l'état livré.
- **SUBTIL** (précisé le 16 décembre : « garder 80 » n'était pas définitif ; il peut bouger si cela règle le sulfate) : « Garder 80 » (15 décembre au soir ; « ça reste de toute façon un flou scientifique »). Son test direct (Δln N_d
  de Bellouin 2020 : 0,05 à 0,17) contient toute la jauge (0,11 à 60, 0,13 à 80) et ne départage pas. Ne pas la baisser pour
  faire passer la porte 3 (règle 4).
- **Scénarios après 2025** : tout dans les quatre boutons, sans jauge de plus ; chaque bouton suit un scénario publié complet
  (🌈 SSP1-2.6, ⛽ SSP2-4.5, 🛢 SSP3-7.0, 🪾 SSP5-8.5) ; la tranche mesurée 2000 → 2025 ne change pas.
  **Un bouton ne pose que des ÉMISSIONS** (« ce qui m'intéresse ce sont les émissions, pas les concentrations ; s'il y a un
  équilibre qui se crée tout seul sur les autres gaz, il faut garder tout ça ») : CO₂, CH₄, N₂O, soufre, précurseurs de l'ozone.
  Les concentrations sortent des équations du moteur (puits, durées de vie), validées sur l'histoire mesurée 1750 → 2025.
  Aucune concentration de scénario n'est imposée. `_sondes/r197_futur_proposition/PROPOSITION.md` est périmée sur ce point ;
  la spécification en vigueur est `_sondes/r197b_boutons/SPEC_EMISSIONS.md` (lot r197b, appliqué : § 4).
  **22 décembre** : sixième bouton ⚗ SSP0, NON publié (choix de l'utilisateur, « pour voir ») : un chemin ⛽ (2025–2050) →
  🏡 → 🌈 → 🌐 (2100–2125), puis la science en boucle : son premier clic retire 100 GtCO₂ de plus que 🌐 (−75 Gt nets), chaque
  clic de science qui SUIT un clic de science retire le double du précédent (−150, −300… : selon l'ÉTAT, `📜🔺⚖️🏭🕰`, pas la date),
  après tout autre clic il repart de −75 Gt (`config/scenarios_futur.js` CHEMIN / BASE / RETRAIT_CO2_GT_AN / FACTEUR_SCIENCE,
  `chimie/emissions.js` co2Clic). Joué jusqu'en 2300 : 52 ppm et 10,0–10,1 °C (`CO2/static/histoire/scenarios_reglages.js`). 🌐 ne descend plus sous 1 GtCO₂/an, avant 2100 aussi : son retrait publié de 2075–2100 (−150 Gt)
  devient +25 Gt ; le retrait est le rôle de ⚗.
  **22 décembre, 🧯 dans DATA et l'organigramme** : `🫧.🍰🫧🧯` (fractions des treize gaz halogénés du transfert, lues par le
  transfert), `🫧.🍰🧯💥` (part des six de l'EESC seul dans l'EESC, null avant 2021), `📛.🍰📛🧯` / `🧲📛🧯` (part d'EDS par retrait,
  une passe spectrale de plus à la convergence ; 📱 2000 : 0,46 W/m², 0,3 %). ETAT_VERSION 86 : états regénérés.
- **Cyan** : figée. Magenta : règle 9.
- **Lots (précision du 16 décembre)** : une pièce chaude peut être contrebalancée par PLUSIEURS pièces froides cumulées, chacune
  dans sa fourchette mesurée ; on se promène dans les W/m² à rééquilibrer. Si même la somme des froids ne compense pas, on
  s'arrête et on fait un rapport.
- **Tableaux de synthèse** : distinguer intégré / pas intégré, avec la raison, en logos.
- **Jauge des fourchettes de nuages (16 décembre)** : l'utilisateur demande une jauge barycentrique qui parcourt les fourchettes
  mesurées de la brillance des nuages bas (part mince GOCCP-OPAQ, facteurs adiabatiques par régime, couverture vue par le
  soleil…), une fois ces lois codées ; bornes = fourchettes publiées, 0 % / 100 % = côté froid / chaud comme les autres jauges.
- **Matrice de sensibilité (16 décembre, décision de l'utilisateur)** : à terme retirer les jauges barycentriques ; chaque
  paramètre incertain va dans une matrice (sensibilité de chaque grandeur satellite par zone à chaque paramètre, dans sa
  fourchette mesurée), analyse en composantes principales et ajustement borné sur les MESURES (CERES par zone, NSIDC, MSU…),
  jamais sur une température. Paramètre collé à sa borne ou résidu de zone = pièce de physique manquante, pas réglage à forcer.
  Les jauges restent jusqu'à ce que l'ajustement tienne ; elles prennent alors les valeurs ajustées.
- **Commits** : chaque modification vérifiée, sans demander, message terminé par la ligne `Co-Authored-By` du modèle qui commite.
  Les commandes `cd … && publish` se donnent une par bloc, sans `git push`.

## 3. Où en est le moteur

État commité le 16 décembre (API_BILAN d8259bc, CO2 4ff610c, ETAT_VERSION 63 ; la graine d'époque porte l'intérieur 🌕, un clic frise ne refait plus l'océan de magma de 🔥) : jauges FROID 30 / CHAUD 55 / SUBTIL 80 ; orange
1750 / 1875 / 1950 / 1975 / 2000 / 2025 = 13,53 / 13,68 / 13,60 / 13,62 / 14,24 / 15,10 °C (cyan 14,16 et 14,94 en 2000 et
2025) ; clic frise de 📱 14,36 °C ; score 3,77 sur 140 clics ; chaleur stockée 1,17 W/m² ✅ (marge 0,08 sous la borne de 1,25)
(`CO2/static/histoire/critere_modele.js`, `_sondes/r198_halogenes/RAPPORT.md` § 6).

**La porte 3 passe** : 1,09 °C de 1875 à 2015,5 pour 1,13 ± 0,20, depuis que les gaz halogénés sont dans le transfert (0,90
avant). Il reste que le moteur refroidit de 0,06 K de 1875 à 1975 quand la mesure monte de 0,23 à 0,29 K : la porte passe par
la tranche 1975 → 2015. Cela ne se rattrape pas par une jauge (règle 4). Causes restantes
(`_sondes/r197a_so4_1875/RAPPORT.md`) : forçage du sulfate trop précoce (72 % du forçage nuageux de 2000 déjà en 1950, deux
fois plus concave que FaIR/AR6, qui est un produit de modèle : ≤ 40 %) ; volcans datés et soleil par date absents.

Le niveau est juste par compensation, et les gaz halogénés l'ont monté de 0,2 K sans contrepartie (2025 à 0,05 °C au-dessus
de sa bande ; CHAUD 45 essayé et rejeté, ECHECS). Contrôles à la température mesurée de 2000 (moteur | mesure ;
`_sondes/r198_halogenes/controles_applique.out`) : OLR 235,6 | 240,1 W/m² ; solaire réfléchi 104,2 | 99,1 ; effet solaire des
nuages −50,1 | −45,3 ; OLR ciel clair 261,7 | 265,9 ; réfléchi ciel clair 54,1 | 53,8. Deux racines : nuages bas tropicaux
trop brillants (froid) ; hautes latitudes et profil trop froids en altitude, transport vers les pôles trop faible (chaud au
sommet, froid en surface polaire : banquise, Paléogène, glaciations).

Relecture contre-vérifiée des commits 9176777 → 30b3351 : `_sondes/revue_opus_synthese/REVUE.md`. Le lot r197a en a corrigé la
forme d'ozone, le clic de 125 ans, le plancher du solveur de 🚂 et les sauts de la calotte australe. Il en reste le diffus de
Rayleigh en ciel clair, au registre (§ 4).

**Réglage par composantes (17 décembre au soir, décision de l'utilisateur)** : matrice des 20 jauges recalculée et stockée
(`config/matrice_sensibilite.js`, sonde `CO2/scripts/bench_headless/sondes/matrice_jauges.js`, ≈ 14 min : à refaire en
vérification avant une publication seulement), fenêtre Tuning avec une jauge par composante principale (6 composantes = 99 % de
la variance) qui imposent les jauges ; fenêtre Calculs (étapes du calcul, compensation prévue du réglage). Le réglage trouvé par
l'utilisateur dans l'interface est devenu les jauges par défaut (`data/initDATA.js`, une clé par paramètre, ETAT_VERSION 68).
Sonde à T mesurée (`_sondes/r206_profil/compensation_reglage_defaut.out`), moteur − CERES au globe : réfléchi +4,68 (+4,11 avant),
OLR −3,10 (−3,63), OLR clair −3,18 (−4,70), réfléchi clair +0,18 (−0,62) ; tropiques réfléchi +9,98. Orange, états d'époque et
magenta NON refaits (ceux de FROID 30 / CHAUD 55 / SUBTIL 80).
📡 calage CERES à la température voulue (Tuning, `CO2/static/ui/convergence_tuning.js`) : calage CERES à écart de bilan imposé (`calerANet`, multiplicateur de
Lagrange), écart cherché par calculs réels de l'époque jusqu'à la T voulue. Sur 📱 depuis les jauges par défaut : 3 calculs, Δbilan
−1,68 W/m² → 14,27 °C ; sonde (`_sondes/r206_profil/compensation_convergence.out`), globe réfléchi +2,60, OLR −1,01, OLR clair −2,07,
réfléchi clair +0,11 ; tropiques réfléchi +7,63 ; 9 jauges en borne. Posé par défaut (ETAT_VERSION 69). Le bouton 📡 CERES remet
ces jauges ; la recherche par calculs réels est retirée du code (CO2 fdd61be : `convergence_tuning.js`, API_BILAN 62ac039 :
`calage_ceres.js` calerANet), à reprendre de là pour recaler après un changement du moteur.

**Jauges par paramètre (17 décembre, décision de l'utilisateur)** : 16 jauges, une par paramètre de la matrice r201 (fenêtre
Tuning de l'index) ; humidité de surface 100 % (0,77 ; d'abord 0 %, remise à 100 % : réfléchi −1,09 W/m²), T des enclumes 0 % (228,9 K), neige propre 100 % (0,80), à fond dans le sens
qui réduit la compensation. Clic frise de 📱 14,36 → 13,96 °C. Orange, états d'époque et magenta NON refaits (consigne « ne rejoue
pas tout ») : ils sont ceux des jauges d'avant.
Famille PROFIL (r206, même jour) : λ d'O'Gorman 2011 (0,55–0,74 mesuré ; le moteur avait 1, hors fourchette, posé à 0,6),
σ_I, latitude barocline et résidu σ₀ de Manabe (fourchettes IMPOSÉES, sans source) ; chaque jauge porte son 🩹 (compensation
déplacée, `_sondes/r206_profil/RAPPORT.md`). Clic frise de 📱 13,96 → 14,25 °C ; humidité à 100 % : 14,74 °C.

**Chaîne aux jauges par défaut et scénarios (17 décembre au soir)** : nuages hauts à part de glace 1 − fLiquide(tHaut) au lieu de
la porte à −40 °C (sans elle, T des enclumes à 0–37 % plantait la stratosphère de 🔥, ECHECS r207 ; 📱 −0,03 K). Orange refaite
aux jauges par défaut (`data/initDATA.js`, ⚖️ 90 %) : 1750 / 1875 / 1950 / 1975 / 2000 / 2025 = 12,78 / 12,93 / 12,90 / 12,96 /
13,65 / 14,61 °C, environ 0,5 K sous la cyan ; score 8,01 (16 clics hors bande sur 140), réchauffement industriel 1,32 °C ✅,
chaleur stockée 1,34 W/m² ❌ (borne 1,25). Quatre branches de 2025 à 2300 (`HISTOIRE.modele.scenarios`) : 🌐 15,51,
🌈 16,75, ⛽ 21,84, 🛢 23,83 °C en 2300. États d'époque et magenta refaits (📱 frise 13,79 °C).

**Histoire refaite aux jauges par défaut actuelles (19 décembre)** : composantes 100/55/38,5/38,5/53,5/59,5 (`data/initDATA.js`,
ETAT_VERSION 80). Orange (CO2 c6e8e5c) 1750 / 1875 / 1950 / 1975 / 2000 / 2025 = 13,37 / 13,56 / 13,55 / 13,61 / 14,30 /
15,20 °C ; score 4,04, décalage −0,10 K, 13 clics hors bande sur 140, réchauffement industriel 1,30 °C ✅, chaleur stockée au
sommet 1,23 W/m² ✅ (`CO2/static/histoire/critere_modele.js`). Contrôles à T mesurée (moteur | CERES) : OLR 237,7 | 240,1 ;
réfléchi 101,9 | 99,1 ; OLR clair 263,3 | 265,9. États d'époque (API_BILAN f5563d3) et 🎢 (`CO2/static/etats_orange/`,
CO2 7bacb6a : le 🎢 de 📱 rend 14,303 pour 14,304), magenta (🛖 12,80, 🚂 13,37, 📱 14,41 : le clic frise refait
l'équilibre de 2000 au lieu d'enchaîner 1975 → 2000), état de 2025 (15,2), branches 📡 (départ 15,22 ; 2300 : 🌐 15,98,
🌈 17,22, 🏡 18,53, ⛽ 22,26, 🛢 24,26 °C). Comparée aux oranges 40/40 et 35/35 : mêmes 145 étapes, mêmes frontières
d'hystérésis, ⚫ et 🔥 identiques ; pour une petite retouche des jauges, une chaîne reprise depuis 🦣 (`fin_chaine.py`) suffit,
la chaîne complète seulement si une frontière peut bouger (au réglage 35/35, l'entrée 1a → ⛄ était tombée sur l'autre
équilibre gelé).

**📐 min∂ par défaut (22 décembre)** : « Équerre » renommé « min∂ » ; six jauges neutres posées pour 2000 à 14,2 °C depuis 🚂
(demande de l'utilisateur, calage déclaré) : 39,5 / 53,2 / 86,3 / 61,1 ; ETAT_VERSION 84 ; orange depuis ⚫ 1750 / 2000 / 2025 =
13,29 / 14,19 / 15,03 °C ; magenta 📱 14,29 (§ Étape 34). Une chaîne courte depuis 🚂 rend l'orange complète au centième.

**📐 Équerre par défaut (21 décembre)** : jauges du 📐 retouchées par l'utilisateur (six jauges neutres : 60 / 100 / 85), par
défaut (ETAT_VERSION 83) ; orange depuis ⚫ 1750 / 1875 / 1950 / 1975 / 2000 / 2025 = 13,44 / 13,62 / 13,62 / 13,70 / 14,33 /
15,15 °C, score 6,68 ; magenta 📱 14,42 ; états d'époque, état de 2025, 🎢 et branches refaits (`doc/WIP/r213_tropopause_zones.md`
§ Étape 33). L'orange monte de 0,36 K sur l'étape 32 (jauges 20 / 90 / 60 reprises
depuis l'ancien 🦣) : jauges « neutres » au clic, pas neutres dans la chaîne.

## 4. Lots faits, registre, suite

**Lot r197a (corrections de la relecture) : APPLIQUÉ, sans Rayleigh** (API_BILAN 17853c9, CO2 4143629). Ozone à l'état naturel
avec ses écarts depuis 1750 (exposant 0,19 constant, hors jauges) ; plancher du solveur 0,01 W/m² sur 🛖 et 🚂 et sous-pas de
S_pol ; exposants du sulfate et de l'ozone séparés (SUBTIL ne porte plus que le sulfate) ; clics 1950 et 1975 dans 🚂 ;
sulfate CEDS de 1875, 1950 et 1975. Jauges inchangées. Chaque pièce a son `_sondes/r197a_<pièce>/RAPPORT.md` ; lot :
`_sondes/r197a_lot/CONTRE_VERIF.md`. Orange, états d'époque et magenta refaits (règle 9).

**Au registre : diffus de Rayleigh en ciel clair** (`_sondes/r197a_rayleigh/PATCH_registre.diff`, 4 fichiers, `patch -p1`
dans `API_BILAN/`). Il passe son test direct et réchauffe de 0,74 K à lui seul. Intégré sans contrepartie il a forcé FROID
30 → 20, éloigné de CERES 17 cases de zone sur 24 et porté le score de 3,86 à 4,44 (ECHECS, « r197a LOT ENTIER »). Il attend
une pièce froide de sa taille (règle 3) : les nuages bas tropicaux du plan des compensations.

**Lot r197b (boutons du futur) : APPLIQUÉ** (API_BILAN b2e3526, CO2 59b9219). Les quatre boutons posent des émissions de CO₂,
CH₄, N₂O et SO₂ (RCMIP v5.1.0, départ à l'inventaire de 2025, scénario publié rejoint en 2050) ; le moteur calcule les
concentrations : puits du CO₂, boîtes de masse du CH₄ et du N₂O (`chimie/`, sources naturelles 204,7 Tg/an et 11,9 Tg N/an
fermées sur 1750 → 2025), ozone troposphérique suivant le CH₄ calculé. Le clic mesuré 2000 → 2025 est identique à l'avant-lot.
Spécification `_sondes/r197b_boutons/SPEC_EMISSIONS.md`, rapport et contre-vérification dans le même dossier ; dernier banc
sur le dépôt : `_sondes/r198b_halo_boutons/boutons_complet.txt`. Réserves déclarées, toutes ouvertes (`A_REPRENDRE.md` § 2) : précurseurs de l'ozone
(NOx, CO, COV) absents des boutons ; durée de vie du CH₄ constante (9,15 ans) ; ozone stratosphérique tenu à 2025 ; CO₂ du
moteur très en dessous des scénarios publiés aux fortes émissions (2300 : 🛢 828 ppm pour 1 483, 🪾 1 225 pour 2 162), donc
réchauffement de 🛢 et 🪾 sous-estimé ; N₂O de 2100 16 à 21 ppb au-dessus de MAGICC7 ; deux bases d'inventaire du soufre.
L'interface n'a été ouverte par personne : la liste de ce que l'utilisateur teste est au § 8 du rapport.

**Lot r198 (gaz halogénés dans le transfert infrarouge) : APPLIQUÉ** (API_BILAN c14eef0, CO2 387a591). Treize gaz (CFC, HCFC,
HFC, CCl₄, SF₆), fractions mesurées NOAA GML par année, sections efficaces de laboratoire moyennées par cellule de la grille
(`data/halogenes.js`, engendré par `CO2/scripts/halogenes_vers_js.py` ; `chimie/halogenes.js`). Test direct : efficacités
radiatives raie par raie de Hodnebrog 2020 (un calcul, pas une mesure). Pièce chaude portée sans jauge ni contrepartie
(+0,17 K en 2000) : c'est la limite de la règle 3, acceptée parce que le niveau reste sous 0,15 K de ses bandes ; la pièce
froide suivante lui est due. Rapport, contre-vérification et réserves : `_sondes/r198_halogenes/`.

**Lot r198b (émissions des gaz halogénés sur les boutons) : APPLIQUÉ** (mêmes commits). Après 2025 chaque gaz suit un bilan de
masse à une boîte sous l'émission du bouton (RCMIP), partie de l'émission qu'exige l'air mesuré de 2025 et raccordée au
scénario publié en 2050 ; l'écart est porté par les clics dans 📜🔺🍰🧯. Identique au dernier chiffre jusqu'en 2025 : orange,
états et magenta ne dépendent pas de lui. La boîte n'a pas de test direct indépendant (déclaré). Rapport, contre-vérification
et banc des quatre boutons jusqu'à 2300 : `_sondes/r198b_halo_boutons/` (`boutons_complet.txt`).

**Lot r211 (ozone stratosphérique des scénarios) : APPLIQUÉ** (2026-12-20). Réserve R3 de r197b levée : après 2025 la stratosphère
remonte avec l'EESC du moteur (Newman 2007, treize espèces, cinq gaz ajoutés aux boîtes), test direct WOUDC 1,12 DU ; aucun
changement jusqu'en 2025. `_sondes/r211_ozone_strato/` ; `ETAT.md` § 0.

**Suite, dans l'ordre.**
1. Plan des compensations, `_sondes/r197_comp_plan/PLAN.md` (rapports de lecture dans `_sondes/r197_comp_nuages/`,
   `r197_comp_poles/`, `r197_comp_profil/`). Ce qu'il établit : à la température mesurée le moteur réfléchit 5,0 W/m² de trop
   et émet 3,4 à 4,0 de trop peu ; par zone la compensation n'existe pas (les tropiques perdent 6,4 W/m² de trop, 30–60° en
   gardent 2,6 de trop, les calottes 5,4 ; ≈ 0,62 PW de transport manquant à 30° par hémisphère) ; la grille spectrale de
   2 327 points retient 0,84 W/m² par un biais numérique. Aucune pièce n'est prête : côté chaud 2,8 à 4,3 W/m² (cumulus
   marins N1′, Rayleigh du registre), côté froid sourcé 1,7 W/m² au mieux (proche infrarouge des strates C1, rangs d'opacité
   G). Ordre : (a) sans machine, part des deux régimes de nuages bas par zone depuis GOCCP-OPAQ, pente CERES × SST contre
   Klein 2017 ; (b) tests directs en sonde de N1′ et de C1 ; (c) note de conception de G avant tout code ; (d) composition du
   lot sur ces MESURES. La branche atlantique attend une règle d'existence qui ne soit pas un seuil de profondeur. On ne
   réduit pas un paramètre pour faire entrer une pièce : elle reste au registre (règle 2).
   **Essayé le 16 décembre (b, côté chaud) : N1′ en sonde** (`_sondes/r199_n1prime/RAPPORT.md` et `CONTRE_VERIF.md`).
   Effet direct mesuré et conforme à l'attendu : réfléchi tropical moteur − CERES +10,45 → +2,7 (s = 0,6) / +4,6 (s = 0,45)
   W/m², effet IR inchangé, coût × 1,04, +2,1 à +2,8 K à lui seul. **Non validé** : s est libre (il a été tiré de la même
   réflexion qui le juge ; étape a, GOCCP-OPAQ, d'abord) ; aux critères écrits avant l'essai, les réfléchis hors tropiques
   bougent de plus de ±0,3 à état répondant ; et l'EAU contredit la loi (eau dans le nuage 68 → 34–42 g/m² ; sous AMSR-E dans
   les trois régimes de subsidence, sous Schnitt 2024 à s = 0,6) ; aucun s ne passe ensemble part mince, réflexion et eau.
   Au registre (`PATCH.diff`). Prochain geste : la contradiction part mince / eau (un cumulus marin moins brillant à eau
   égale : gouttes, hétérogénéité, f_ad), avant toute composition de lot.
   **Mesuré le 16 décembre (r200, hors moteur, contre-vérifié)** (`_sondes/r200_brillance_eau/RAPPORT.md`, `CONTRE_VERIF.md`) :
   Cloud_cci MODIS-Aqua 2010 dit que le τ dans le nuage des bas marins est trop fort × 1,47 aux tropiques et × 1,13 à 30–60°,
   et que la part mince manque (P(τ < 3,6) 0,26 pour 0,49). Eau et gouttes ne se séparent pas (le biais de r_e du satellite
   porte les deux : eau tropicale −10 à −37 %) ; RICO in situ met r_e près du moteur. La contradiction d'eau de N1′ n'est plus
   établie à s = 0,45. Décision de l'utilisateur (16-12) : le facteur adiabatique 1 sur mer est trop brutal, à remplacer par un
   mélange stratocumulus / cumulus pondéré par les parts mesurées, LWP_MER sorti de la jauge s'il devient redondant ; nombre de
   gouttes sur terre par type de surface ensuite. Condition (contre-vérification) : f_ad doit PORTER l'eau marine de chaque
   régime (≈ 43 g/m² tropiques, 59 à 30–60°), sinon il ne gagne rien ou éclaircit dans le mauvais sens ; la part de cumulus
   (≈ 0,5, 0,4–0,65 aux tropiques) se lit d'abord sur GOCCP-OPAQ (étape a), critères au § 4 de `CONTRE_VERIF.md`.
   **Étape (a) faite (r200b, `_sondes/r200b_part_cumulus/RAPPORT.md`)** : GOCCP-OPAQ de JOUR (`_donnees_brutes/
   calipso_goccp_opaq_jour_2010/`, le jour + nuit faussait la part mince), f_Sc 0,766 (Braun et al. 2018,
   `_donnees_brutes/braun2018_fad_stratocumulus/`), f_Cu 0,35 (Gerber 2008). s tropiques 0,58–0,73 (accord limite), 30–60°
   0,12–0,57 (désaccord), pôles sans lecture ; l'eau marine qui en découle (41–47 / 57–63 g/m²) tombe sur la demande de r200.
   **Essai r200f (f_ad par régime, contre-vérifié) : AU REGISTRE** (`_sondes/r200f_fad_regimes/`, `PATCH.diff`). τ ramené au
   mesuré, mais réflexion propre des bas tropicaux 0,228 / 0,215 pour 0,158–0,19 : la part mince manque ; réunie à la forme de
   N1′ (hors moteur, sans paramètre libre) la réflexion passe (0,184) mais l'eau tombe à 35 g/m² (≥ 42). 30–60° est juste par
   compensation avec le ciel clair (−1,06 W/m²). Cible refaite avec GOCCP de JOUR et MODIS passif (r200g, contre-vérifiée) :
   0,21–0,23 par unité de couverture DE JOUR, mais le moteur lit les fractions jour + nuit (jour = 0,895 × jour + nuit sur les
   bas seuls) : sa cible reste 0,16–0,20 et r200f reste en échec ; les +6 W/m² tropicaux restants viennent des nuages bas de
   l'océan. Cycle diurne mesuré (r200h, ISCCP-H HGH 2010, contre-vérifié) : la couverture basse vue par le soleil vaut 0,94–0,95
   de la moyenne jour + nuit sur la mer tropicale, 1,21–1,24 sur les terres ; effet tropical −0,14 à −0,74 W/m² seulement,
   pièce légitime de second ordre ; cible r_bas tropicale du moteur ≈ 0,20 (0,197–0,201) pour 0,273. Le défaut est la
   BRILLANCE des bas marins tropicaux (36–39 %). Forme des cumulus (r200i, lidar WALES d'EUREC4A, contre-vérifié) : une
   profondeur distribuée échoue (P(τ<1) 0,138 pour 0,438) ; trois formes de cumulus essayées, aucune ne corrige. **Piste
   ouverte, la meilleure à ce jour** : partager la couverture basse en part MINCE et part OPAQUE lues par zone sur GOCCP-OPAQ
   de jour (même rang que les fractions GOCCP déjà lues), la population actuelle du moteur dans l'opaque : aux tropiques r_bas
   0,185–0,199 et τ̄ 5,9–6,4 sans nombre libre ; mais 30–60° tombe à 0,22 pour 0,27–0,32 : cette zone est juste par
   compensation et demande une part opaque plus brillante à eau mesurée, à sourcer avant tout essai
   (`_sondes/r200i_forme_cumulus/contre_verif/cv_mince.out`). Le patch r50 de l'ancien essai est introuvable : à réécrire.
   Balayage des fourchettes (r200j) : aucune combinaison ne passe tropiques ET 30–60°. **Matrice de sensibilité (r201,
   contre-vérifiée)** : la cause est STRUCTURELLE — `physics/meridien.js` `colonnesZones` donne UNE seule colonne de nuages bas
   aux trois zones (τ̄ 9,17 partout) ; aucun paramètre ne crée de contraste. **Prochain geste** : une colonne de nuages bas par
   zone, à τ jugé sur ISCCP-H (4,99 tropiques, 8,08 à 30–60°) et la part mince GOCCP-OPAQ, puis le lot avec les froids de l'IR
   clair (il manque 1,3 à 3,0 W/m² de froid sourcé, r200j CONTRE_VERIF).
   **Fait en copie (r202, contre-vérifié) : AU REGISTRE** (`_sondes/r202_colonne_zones/PATCH.diff`). Défaut structurel levé :
   tropiques τ̄ 5,05 et r_bas 0,197 ✅, réfléchi tropical +10,45 → +5,24 ; 30–60° r_bas 0,255 et −2,34 W/m² ❌ (manque de stratus
   épais : la pièce porte 53,5 g/m² pour 67–80 mesurés) ; 📱 +1,70 K ; coût × 1,19. **Prochain geste** : en sonde, l'eau de
   zone mesurée à 30–60° (≈ 73 g/m² pour 0,273) ; corriger les 3 défauts mineurs du patch ; coût par inverse exact ; attribuer
   les +5,2 tropicaux (moyens, bas continentaux) ; puis composer le lot avec les froids de l'IR clair.
   **Fait en copie (r202e, contre-vérifié) : AU REGISTRE** (`_sondes/r202e_eau_zone/PATCH.diff`, contient r202 corrigé). Eau
   des bas par zone mesurée (Cloud_cci 43,7 / 68,2 g/m²) : 30–60° passe sur les bas isolés (τ̄ 8,28, r_bas 0,272, −1,18 W/m²) ;
   tropiques non (r_bas 0,208, réfléchi −4,47). L'opaque a × 1,17 de τ par gramme de trop dans LES DEUX zones (biais B de r200).
   Excès tropical restant : nuages moyens d'abord (+3 à +4,5 W/m²). **Prochain geste** : τ par gramme de l'opaque (r_e,
   dispersion) sourcé ; eau des nuages moyens par zone (ISCCP-H), LWP_MER sorti de FROID ensuite ; nœuds Gauss–Laguerre (coût).
   **Fait en copie (r203, contre-vérifié) : AU REGISTRE** (`_sondes/r203_tau_moyens/PATCH.diff`, contient r202e). Gauss–Laguerre
   passe (coût × 0,89, eau rayonnée +0,6 %, 4 nœuds à essayer contre un biais froid de 0,21 W/m²). τ par gramme de l'opaque non
   tranché : seul RICO ferme le × 1,17, la chaîne satellite corrigée en laisse × 1,12–1,20. Nuages moyens × 1,30 (tropiques) et
   × 1,55 (30–60°) trop épais : ils n'ont ni gouttes ni phase propres (glace refaite en gouttes, pôles +5,4 W/m²) ; ISCCP-H ne
   mesure pas leur eau. **Prochain geste** : phase des moyens par zone (loi Hu 2010 déjà dans `calculations.js`, contrôle ISCCP-H
   TC ≥ 253 K), r_e des moyens à sourcer (altocumulus in situ), GL à 4 nœuds ; LWP_MER reste dans FROID d'ici là.
   **Fait en copie (r204, contre-vérifié) : AU REGISTRE** (`_sondes/r204_phase_moyens/PATCH.diff`, 13 fichiers, contient r203).
   Tropiques : tous critères passés, réfléchi − CERES +10,45 → +2,14 ; 30–60° −1,11 (creLW −0,80 ❌) ; pôles +1,98 ❌ ; coût
   × 0,855 ; LWP_MER hors de FROID. Pièce chaude +3,67 W/m² (📱 libre 16,16 °C) : PAS DE LOT, 1,7 W/m² de froid sourcé seulement.
   Profil polaire trop froid confirmé par ISCCP-H (−37,8 °C pour −24,1 au sommet des moyens ; ≈ 2,1 K viennent de ce que chaque
   zone est lue à l'altitude de la colonne moyenne). **Prochain geste** : les FROIDS — lois de l'IR de ciel clair (vapeur haute
   HIRS, profil hors tropiques et polaire, lecture par zone à sa propre altitude) ; puis refaire la matrice sur le moteur corrigé.
   **Matrice appliquée hors barycentre sur le dépôt (r201a, contre-vérifiée) : RÉFUTÉE EN L'ÉTAT** (`_sondes/r201a_application/`).
   Dans les fourchettes publiées la compensation ne bouge que de ≈ 0,2 W/m² de chaque côté (T_ENCLUME est une mesure, 40 µm de
   glace n'est pas publié) ; aucun paramètre ne porte l'OLR de ciel clair. À refaire sur le moteur corrigé, avec les candidats
   d'OLR clair (profil d'humidité, MW_P_RESIDU, cirrus, grille) ; les jauges restent d'ici là.
   **Fait en copie (r205, relu par recalcul, second lecteur dû) : AU REGISTRE** (`_sondes/r205_altitude_zones/`, `PATCH.diff`).
   Chaque zone lue à sa propre altitude (moyenne d'aire à pression égale, `zn.Tp`) : sur le dépôt OLR −0,10 W/m², net +0,095
   CHAUD, 📱 libre +0,05 K, coût × 1,085 ; sur r204 la couche polaire des moyens gagne +1,98 K (−35,84 °C pour −24,1), net
   +0,08 CHAUD. Aucun froid : le manque reste 1,3 à 3,0 W/m². La lecture `zn.Tp` entre avec r204 à son report. La colonne est
   1 à 2 K sous NCEP à 850–500 hPa dans les deux conventions : le défaut est le PROFIL (physique). **Prochain geste** : profil
   de la troposphère hors tropiques et polaire contre MSU, vapeur haute contre HIRS.
2. Sulfate trop précoce : la part du globe sous panache est fixe (0,25) à toute date ; c'est elle, pas SUBTIL, qui fait la
   chronologie (SUBTIL ne change que la taille du forçage). Essai r199 (`_sondes/r199_sulfate_panache/RAPPORT.md`) : panaches
   qui se recouvrent, surface qui croît avec l'émission, aucun nombre nouveau : rend FaIR à 4 points près, gagne +0,09 K sur
   1875 → 1950, mais refroidit 1950 → 1975 de 0,13 K et chauffe 2025 de 0,08 K. Au registre : le maillon est géographique
   (glissement Europe → Asie). Suite : géométrie de panaches publiée (Stevens et al. 2017, MACv2-SP), test direct N_d MODIS
   2003–2022 par région. Pas de chargement par pays (l'utilisateur le refuse, et la piste CEDS par pays est fausse).

L'écart d'eau précipitable (18,1 pour 24,7 kg/m²) est pour 4,3 kg/m² un artefact de comparaison (colonne unique contre somme
des zones) : ne pas le citer comme un défaut de 27 %.

**Quand un lot est validé** (essai en copie `_api_r…/`, jamais dans le dépôt avant) :
1. Reporter le lot dans `API_BILAN/` (`patch -p1 --dry-run` puis sans ; les rejets de fin de fichier d'`ECHECS.md` se
   recollent à la main, lignes à 7 champs ; supprimer `.rej` et `.orig`).
2. Régénérer côté CO2 ce que le lot demande (générateur des clics `scripts/histoire/clics_cyan.py`).
3. `cd CO2/scripts/bench_headless` ; tunnel du M4 : `./tunnel_m4.sh`.
   - orange : `python3 -I courbe_modele.py clics --hote m4` (≈ 47 min) ;
   - contrôles : `python3 -I run.py sondes/controles.js --timeout 1800 --hote m4 > out` ;
   - critère de la page : `node ../histoire/critere_page.js ../../static/histoire/courbe_modele.js out` ;
   - états d'époque : `python3 -I etats_chaine.py --hote m4` (≈ 47 min) ;
   - magenta : `python3 -I courbe_modele.py frise --hote m4`.
   - état de 2025 montré à la première visite : `python3 -I etat_2025.py --hote m4` (≈ 5 min ; à refaire aussi à chaque
     `ETAT_VERSION`, sinon la première visite recalcule ⚫).
   Une chaîne déjà jouée aux mêmes jauges par `_sondes/r193_jauges/chaine_bary.py` est la même courbe que l'orange : elle
   s'installe avec l'en-tête du générateur, sans la rejouer.
4. `ETAT_VERSION` + 1 dans `CO2/static/ui/embarque.js` ; commentaire des jauges dans `data/initDATA.js` ; `ETAT.md` § 0,
   `A_REPRENDRE.md` (ce qui est réglé en sort), `ECHECS.md`, ce fichier § 3 et § 4.
5. Commits dans les deux dépôts ; fermer le tunnel ; supprimer les copies ; vérifier M1 et M4 ; donner les deux commandes de
   publication.

## 5. Pièges rencontrés

- `ssh` vers le M4 : une commande qui liste `~/Desktop` ou porte un glob reste bloquée ; écrire `ssh -n -o BatchMode=yes`
  et `find` au lieu des globs.
- `publish` envoie ce qui est commité depuis le dernier marqueur : ne rien commiter d'à moitié fait.
- Les scores de chaîne ne se comparent que sur les mêmes clics jugés et la même cyan (regravée le 14-12 ; 140 clics jugés
  depuis les clics 1950 et 1975 du lot r197a, 138 avant).
- `run.py` écrit ses lignes de progression (`…  41s  mesure`) sur la sortie avant le JSON : lire la sortie à partir du
  premier `{` en début de ligne.
- Un état gardé ou repris d'avant le lot r198b n'a pas 📜🔺🍰🧯 : il plante à la lecture (voulu). `ETAT_VERSION` monte à chaque
  lot qui ajoute une clé à l'état.
- Deux équilibres gelés coexistent en boule de neige (🏂 à −48 ou −35 °C pour 1 % d'humidité) : la porte 2 ne le voit pas.
