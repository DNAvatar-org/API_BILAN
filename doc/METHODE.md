# MÉTHODE — à lire par tout modèle qui reprend le travail

Copyright 2026 DNAvatar.org - Arnaud Maignan

Ce fichier dit COMMENT travailler sur ce moteur, et où en est le travail en cours. `ETAT.md` dit quel document fait foi,
`A_REPRENDRE.md` ce qui reste ouvert, `ECHECS.md` ce qui a été essayé. Chemins depuis `bilan_radiatif/`.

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

## 2. Décisions de l'utilisateur en vigueur (15 décembre 2026)

- **Compensations** : à éliminer au maximum ; c'est le chantier principal après l'état livré.
- **SUBTIL (60 ou 80)** : « sujet délicat, on verra à la fin, ça reste un flou scientifique ». Ne pas le changer dans le dépôt
  sans lui ; présenter les deux lectures quand le reste est réglé.
- **Scénarios après 2025** : tout dans les quatre boutons, sans jauge de plus ; chaque bouton suit un scénario publié complet
  (🌈 SSP1-2.6, ⛽ SSP2-4.5, 🛢 SSP3-7.0, 🪾 SSP5-8.5) ; la tranche mesurée 2000 → 2025 ne change pas.
  **Un bouton ne pose que des ÉMISSIONS** (« ce qui m'intéresse ce sont les émissions, pas les concentrations ; s'il y a un
  équilibre qui se crée tout seul sur les autres gaz, il faut garder tout ça ») : CO₂, CH₄, N₂O, soufre, précurseurs de l'ozone.
  Les concentrations sortent des équations du moteur (puits, durées de vie), validées sur l'histoire mesurée 1750 → 2025.
  Aucune concentration de scénario n'est imposée. `_sondes/r197_futur_proposition/PROPOSITION.md` est périmée sur ce point ;
  la spécification en vigueur est `_sondes/r197b_boutons/SPEC_EMISSIONS.md` (lot r197b, en copie du moteur, après r197a).
- **Cyan** : figée. Magenta : règle 9.
- **Commits** : chaque modification vérifiée, sans demander, message terminé par la ligne `Co-Authored-By` du modèle qui commite.
  Les commandes `cd … && publish` se donnent une par bloc, sans `git push`.

## 3. Où en est le moteur

État livré et publié : jauges FROID 30 / CHAUD 55 / SUBTIL 80 (API_BILAN 7fb2c5e, CO2 59563dc, ETAT_VERSION 60) ; orange
1750 / 1875 / 2000 / 2025 = 13,37 / 13,69 / 14,18 / 14,95 °C ; clic frise de 📱 14,22 °C ; score 3,86.

Le niveau est juste par compensation. Contrôles à la température mesurée de 2000 (moteur | mesure) : OLR 236,1 | 240,1 W/m² ;
solaire réfléchi 104,1 | 99,1 ; effet solaire des nuages −50,0 | −45,3 ; OLR ciel clair 262,3 | 265,9 ; eau précipitable
18,1 | 24,7 kg/m². Deux racines : nuages bas tropicaux trop brillants (froid) ; hautes latitudes et profil trop froids en
altitude, transport vers les pôles trop faible (chaud au sommet, froid en surface polaire : banquise, Paléogène, glaciations).

Relecture contre-vérifiée des commits 9176777 → 30b3351 : `_sondes/revue_opus_synthese/REVUE.md`. À corriger : diffus de
Rayleigh (majeur) ; forme d'ozone dite « de 2000 » (marche de 0,09 K en 1750) ; clic de 125 ans 1875 → 2000 (2000 trop chaud
de 0,10 à 0,13 K) ; plancher du solveur de 🚂 ; sauts de la calotte australe à l'Holocène. Le reste est valide avec réserves.

## 4. Travail en cours, et comment le reprendre s'il s'est arrêté

**Lot r197a (corrections de la relecture).** Cinq pièces codées chacune dans sa copie du moteur, mesurées sur leur test direct :

| Pièce | Sens | Sortie attendue |
|---|---|---|
| `rayleigh` : diffus réciproque, deux ciels | chaud | `_sondes/r197a_rayleigh/PATCH.diff`, `RAPPORT.md` |
| `ozone` : forme naturelle, écarts depuis 1750 | chaud faible | `_sondes/r197a_ozone/` |
| `clics` : clics 1950 et 1975 dans 🚂 | froid | `_sondes/r197a_clics/` |
| `subtil` : exposants du sulfate et de l'ozone séparés, test direct | pente | `_sondes/r197a_subtil/` (voir § 2 : non décidé) |
| `plancher` : tolérance 0,01 W/m² sur 🛖 et 🚂, sauts de S_pol | bruit | `_sondes/r197a_plancher/` |

Puis intégration dans `_api_r197a/`, contrôles CERES, recalage FROID puis CHAUD par chaînes courtes, UNE chaîne complète,
contre-vérification : `_sondes/r197a_lot/RAPPORT.md`, `PATCH_valide.diff`, `chaine.js`.

**Où en est le lot (15 décembre, après-midi).** Les cinq pièces ont leur `RAPPORT.md` et passent leur test direct. Elles sont
réunies dans `_api_r197a/` (`_sondes/r197a_lot/PATCH_lot.diff`) ; l'intégrateur s'est arrêté avant son rapport. Mesuré
(`_sondes/r197a_lot/court_*.txt`, `tableau_controles.txt`, `chaine.js` jouée à 20 / 55 / 60) :

- Niveau : FROID 30 → 20 rend 2000 et 2025 à la cyan (14,16 / 14,97 à SUBTIL 80 ; 14,11 / 14,92 à SUBTIL 60).
- **La porte 3 tombe** : pente 1875 → 2015,5 de 0,84 °C à SUBTIL 80 et 0,92 à SUBTIL 60, pour un bord bas à 0,93. Elle passait
  (0,97) par l'erreur du clic de 125 ans. Avec les clics 1950 et 1975 le moteur REFROIDIT de 1875 à 1975 (−0,09 à −0,16 K)
  quand la mesure monte de 0,23 à 0,29 K : le sulfate annule l'effet de serre jusqu'en 1975.
- Pièce ajoutée à l'essai, copie `_api_r197a_so4/` : le clic de 1875 gardait la charge naturelle de sulfate ; la règle CEDS
  des clics 1950 et 1975 lui donne 4,249e8 kg. 1875 baisse de 0,07 à 0,08 K ; pente 0,89 à SUBTIL 80, 0,99 à SUBTIL 60
  (`court_F20C55S80_so4.txt`, `court_F20C55S60_so4.txt`). Sa réfutation : `_sondes/r197a_so4_1875/RAPPORT.md`.
- Le lot ne passe donc ses quatre portes qu'à SUBTIL 60, valeur de son test direct ; à 80 il manque 0,04 °C. C'est la
  décision de l'utilisateur (§ 2) : ne rien appliquer au dépôt avant sa réponse. Chaînes complètes prêtes pour les deux :
  `_sondes/r197a_lot/chaine_so4_S80.js`, `chaine_so4_S60.js`. Contre-vérification du lot : `_sondes/r197a_lot/CONTRE_VERIF.md`.

Si une pièce n'a pas de `RAPPORT.md`, elle n'est pas finie : la refaire seule, dans une copie neuve (règles 2 et 10). Supprimer
les copies `_api_r197a_*` restées à la racine ; garder `_api_r197a/` et `_api_r197a_so4/` jusqu'à l'application du lot.

Quand le lot est validé :
1. `cd API_BILAN && patch -p1 --dry-run < ../_sondes/r197a_lot/PATCH_valide.diff`, puis sans `--dry-run` ; les rejets de fin
   de fichier d'`ECHECS.md` se recollent à la main (lignes à 7 champs) ; supprimer `.rej` et `.orig`.
2. Régénérer côté CO2 ce que le lot demande (générateur des clics `scripts/histoire/clics_cyan.py`).
3. `cd CO2/scripts/bench_headless` ; tunnel du M4 : `./tunnel_m4.sh`.
   - orange : `python3 -I courbe_modele.py clics --hote m4` (≈ 47 min) ;
   - contrôles : `python3 -I run.py sondes/controles.js --timeout 1800 --hote m4 > out` ;
   - critère de la page : `node ../histoire/critere_page.js ../../static/histoire/courbe_modele.js out` ;
   - états d'époque : `python3 -I etats_chaine.py --hote m4` (≈ 47 min) ;
   - magenta : `python3 -I courbe_modele.py frise --hote m4`.
   Une chaîne déjà jouée aux mêmes jauges par `_sondes/r193_jauges/chaine_bary.py` est la même courbe que l'orange : elle
   s'installe avec l'en-tête du générateur, sans la rejouer.
4. `ETAT_VERSION` + 1 dans `CO2/static/ui/embarque.js` ; commentaire des jauges dans `data/initDATA.js` ; `ETAT.md` § 0,
   `A_REPRENDRE.md` (ce qui est réglé en sort), `ECHECS.md`, ce fichier § 3 et § 4.
5. Commits dans les deux dépôts ; fermer le tunnel ; vérifier M1 et M4 ; donner les deux commandes de publication.

**Plan des compensations.** FAIT et contre-vérifié : `_sondes/r197_comp_plan/PLAN.md` (rapports de lecture dans
`_sondes/r197_comp_nuages/`, `r197_comp_poles/`, `r197_comp_profil/`). Ce qu'il établit :
- À la température mesurée le moteur réfléchit 5,0 W/m² de trop et émet 3,4 à 4,0 de trop peu. Par zone la compensation
  n'existe pas : les tropiques perdent 6,4 W/m² de trop, 30–60° en gardent 2,6 de trop, les calottes 5,4 (≈ 0,62 PW de
  transport manquant à 30° par hémisphère). Un troisième appui tient le niveau : la grille spectrale de 2 327 points retient
  0,84 W/m² par un biais numérique.
- AUCUNE pièce n'est prête à intégrer, et il n'existe pas de lot équilibré aujourd'hui : côté chaud 2,8 à 4,3 W/m² (cumulus
  marins, N1′), côté froid sourcé 1,7 W/m² au mieux (proche infrarouge des strates C1, rangs d'opacité G), aucun des deux prêt.
- Ordre : (a) finir r197a et refaire la base ; (b) sans machine : part des deux régimes de nuages bas par zone depuis
  GOCCP-OPAQ, pente CERES × SST contre Klein 2017 ; (c) tests directs en sonde de N1′ et de C1 ; (d) note de conception de G
  avant tout code ; (e) composition du lot sur ces MESURES. La branche atlantique attend une règle d'existence qui ne soit pas
  un seuil de profondeur. On ne réduit pas un paramètre pour faire entrer une pièce : elle reste au registre (règle 2).
- L'écart d'eau précipitable (18,1 pour 24,7 kg/m²) est pour 4,3 kg/m² un artefact de comparaison (colonne unique contre
  somme des zones) : ne pas le citer comme un défaut de 27 %.

**Lot r197b (boutons du futur, § 2).** Quatre étapes : spécification « émissions » (`_sondes/r197b_boutons/SPEC_EMISSIONS.md` :
bilans de masse du CH₄ et du N₂O testés sur 1750 → 2025), réfutation de la spécification, code dans la copie `_api_r197b/`
(fichiers de CO2 en miroir sous `_sondes/r197b_boutons/CO2/`), contre-vérification (`RAPPORT.md`, `PATCH_valide.diff`,
`CO2_valide.diff`). À appliquer APRÈS r197a : les deux lots touchent l'ozone de la date et `convergence/clics.js` ; rejouer
ensuite le clic mesuré 2000 → 2025, qui doit rester identique. L'interface n'est pas ouverte dans un navigateur : l'utilisateur
la teste. Les clics d'après 2025 ne sont pas jugés par la cyan : pas de chaîne à refaire pour ce lot, `ETAT_VERSION` + 1.
Où il en est : spécification réfutée et corrigée (v1.1.0 : les boutons posent aussi NOx, CO et COV, qui règlent la durée de vie
du CH₄ ; raccord en 2025 par retour au scénario publié en 2050 ; halogènes par la trajectoire du protocole de Montréal, hors
boutons) ; code avancé dans `_api_r197b/` (boîtes vérifiées contre un calcul indépendant, clic 2000 → 2025 identique), à finir,
à raccorder sur `_api_r197a/` et à contre-vérifier. Le patch livré est relatif à `_api_r197a/`, pas à HEAD.

## 5. Pièges rencontrés

- `ssh` vers le M4 : une commande qui liste `~/Desktop` ou porte un glob reste bloquée ; écrire `ssh -n -o BatchMode=yes`
  et `find` au lieu des globs.
- `publish` envoie ce qui est commité depuis le dernier marqueur : ne rien commiter d'à moitié fait.
- Les scores de chaîne ne se comparent que sur les mêmes clics jugés et la même cyan (regravée le 14-12 ; les clics 1950 et
  1975 du lot r197a changeront le compte).
- Deux équilibres gelés coexistent en boule de neige (🏂 à −48 ou −35 °C pour 1 % d'humidité) : la porte 2 ne le voit pas.
