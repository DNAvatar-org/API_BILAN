# À reprendre — ce que le modèle ne réussit pas encore

Copyright 2026 DNAvatar.org - Arnaud Maignan

Journal tenu à jour : il ne porte que ce qui est OUVERT. Ce qui est réglé en sort (l'historique est dans git, les mesures
dans `REGLAGE_2026-12-06.md` et `_sondes/`). Lois essayées et rejetées : `ECHECS.md`. Tri des clics hors bande, piste par
piste avec sa réfutation : `_sondes/r156_tri_hors_bande.json`.

## État

Chaîne ⚫ → 2025 aux jauges FROID 23 / CHAUD 45 / SUBTIL 60, jugée par le critère (`CHI2.md`) sur la cyan figée : score 9,10,
niveau δ −0,06 °C, 16 clics hors bande sur 138, aucune porte fermée (chaleur stockée au bord : 0,53 pour 0,56 à 1,25 W/m²).
La courbe par époque suit la chaîne (`config/etats_chaine.js`). Presque tout le score tient à deux clics : 55,45 Ma et 652 Ma.

## 1. Aujourd'hui est juste par compensation (priorité)

À surface imposée à la température mesurée (14,26 °C), face à CERES : solaire réfléchi 107,0 pour 99,1 W/m² (+7,9, tout par
les nuages : effet solaire −52,8 pour −45,6), infrarouge sortant 233,1 pour 240,1 (−7,0, dont ciel clair −5,7). Les deux
erreurs s'annulent ; la sensibilité aux autres climats en devient douteuse, et les trois défauts suivants peuvent en venir.

| Côté | Établi | Essayé, sans succès | Manque |
|---|---|---|---|
| Nuages, solaire | excès tropical (+11,5 W/m² aux tropiques, +3,6 aux latitudes moyennes, −1,6 aux pôles), par les nuages bas : trop nombreux vus d'en haut (0,30 pour 0,23), tous les étages trop épais ; la diffusion de Rayleigh manque dans les colonnes nuageuses (+4,15 W/m²) : l'excès réel est d'environ 12 | Rayleigh seul (📱 10 °C, 482 Ma gèle) ; nuages minces seuls (17,7 °C) ; les deux ensemble ; six essais par zone ISCCP (une époque gèle à chaque fois) | une loi d'état de l'épaisseur des nuages bas tropicaux, ou une climatologie mesurée de leur eau (MAC-LWP, Elsaesser 2017 : non téléchargée) |
| Ciel clair, infrarouge | le transfert est à ≈ 1 W/m² du raie par raie à profil imposé : ce n'est pas l'opacité, c'est le PROFIL de température (stratosphère trop froide : +2,0 à +3,4 W/m² ; basse troposphère hors tropiques trop froide de 3 à 6,6 K) | neuf essais sur la stratosphère ; infrarouge corrigé seul : 📱 en boule de neige | une loi du profil (un profil mesuré substitué serait un calage par table) |
| Échantillonnage spectral (2 000 points) | accord fortuit à ±1 W/m² ; stratosphère haute 248 K contre 267 K à 6 000 points | hybride stratosphère 6 000 / reste 2 000 points : ciel clair +0,96 W/m², 📱 −1,3 K — seul correctif mesuré qui réduit les deux côtés | son coût : chaîne de 35 min → 1 h à 1 h 15 (accord de l'utilisateur) |

Les deux côtés doivent entrer ensemble : chacun seul gèle ou surchauffe, et la jauge FROID n'a qu'environ 1,5 K de marge.
Les jauges ne ferment pas la compensation (toute la plage de l'eau marine reprend ≈ 2,3 W/m² sur 8) ; chaque loi qui en retire
une part est rattrapée par FROID : suivre sa position dans sa plage.
L'eau précipitable (16,8 kg/m² pour 24,7) n'est PAS un défaut : c'est la colonne à la température moyenne comparée à la
moyenne d'un globe où T varie ; la somme des zones donne 21,3, avec les saisons ≈ 22,7.
Tests directs avant tout changement : l'infrarouge sortant par bande spectrale contre le raie par raie (`sondes/rtmip_mls.js`).

## 2. Réponse transitoire trop faible d'environ un quart (pèse sur 1850 → 2300)

De 2000 à 2025 le modèle gagne 0,56 °C pour 0,70 à 0,90 sur la cyan ; de 1875 à 2015, 0,96 pour 1,13 ± 0,10 ; il stocke
0,53 W/m² pour 0,56 à 1,25. Aucune position des jauges ne le règle (24 chaînes). Leviers non essayés : l'océan (C₀ = 91 ± 27,
γ = 0,74 ± 0,18), la sensibilité du ciel clair (§ 1), le forçage des aérosols (exposant du sulfate).
Le préindustriel du modèle se trouve là où la banquise saisonnière des latitudes moyennes sud recule (13,4–13,6 °C) : la pente
du bilan y tombe à −0,5 W/m²/K, et le réchauffement industriel fait une bosse selon le niveau (un point de jauge change de
régime). À vérifier contre NSIDC : cette banquise (2,3 % de la bande en 1875, 0,03 % en 2025).
Condition manquante (tri des points hors bande, estimations non mesurées) : le clic 2000 → 2025 ne change que le CO₂ ; le CH₄
reste à 1,74 ppm pour 1,94 mesuré et le N₂O à 316 ppb pour 338 (≈ +0,08 et +0,07 W/m², ≈ +0,05 °C chacun sur 2025). Les clics
du futur en héritent.

## 3. Paléogène trop froid

Cinq clics de 63,65 à 51,5 Ma sous la bande, de 1,3 à 3,1 °C (55,45 Ma : 20,7 °C pour 23,8 au bord). Le modèle réchauffe
de 3,6 K par doublement de CO₂ où la cyan en demande 7,2 ; son plafond chaud est vers 21 °C.
Aucune condition dans sa fourchette ne ramène 55,45 Ma (il faudrait ≈ 2 000 ppm pour 900 à 1 330 sourcés) : défaut du modèle.
À mesurer : la biosphère marine 🧫 passe de 0,3 (🦤) à 1,0 (🐊) à 56,0 Ma, ce qui coûterait ≈ 1 °C au moment du PETM
(déduit des points de la chaîne) ; l'excursion de CO₂ du PETM de la config est la moitié de celle de Tierney et al. 2022.

## 4. Glaciations trop plates, nord trop froid

- Amplitude glaciaire −3,0 °C pour −5,15 (bande −7,7 à −2,4 : dedans, de justesse) ; quatre creux du Quaternaire trop chauds
  de 0,1 à 1,0 °C.
  Avant 806 ka le CO₂ des clics est une moyenne, sans creux glaciaire ; N₂O, poussières et végétation glaciaires absents.
- La calotte nord ne se construit pas (0,05 à 1,2 Mkm² au dernier maximum glaciaire pour plus de 10 reconstruits) et grandit
  pendant l'Holocène au lieu de fondre.
- Air de surface du nord hors tropiques trop froid de 5 à 8 K (CIRA-86, ERA5) : neige des calottes 2 à 5 fois trop faible ;
  cause présumée : transport océanique vers l'Arctique absent. La loi « neige à référence fixe » (r145 NF, au registre) en
  dépend : seule, elle casse les boules de neige et pose de la glace en climat de serre.
- Banquise trop étendue (nord, mars 21,3 / septembre 12,4 pour 15,4 / 6,4 Mkm², NSIDC ; sud 21,9 pour 18,5) ; neige des terres
  du nord : janvier 55,6 pour ≈ 47,2 Mkm², août 0,33 pour ≈ 2,7 (Rutgers).
- Antarctique : plateau ouvert couvert avant les bassins intérieurs ; table PALEOGEO à régénérer depuis PaleoDEM
  (`_donnees_brutes/paleodem_2018/`, 109 cartes ; SST et glace de mer : `_donnees_brutes/oisst_v2_ltm/`).

## 5. Cryogénien entre les deux boules de neige

652 Ma : 26,1 °C pour une bande 11–17 ; 645 Ma : 18,3 pour 11–16,9 ; 659 et 635,2 Ma : 36,5 pour 40–60. Configs de scénario
(rampe de CO₂ de la sortie du Sturtien vers le Marinoen) : relève des conditions des époques, pas de la physique.
Piste la plus sûre du tri : le CO₂ et le CH₄ retombent en ligne droite sur les 20 Ma de l'époque, durée qui ne vient d'aucune
source ; Le Hir et al. 2009 (déjà cité) donne un retour au fond en quelques Ma. Les deux clics seraient alors vers 12 °C, dans
la bande (score estimé 9,1 → 5,3) ; le passage vers le Marinoen est à rejouer. La date d'entrée du Marinoen est elle-même
floue (649,9 à 639,0 Ma, Hoffman et al. 2017).

## 6. Validations directes à ajouter (idée de l'utilisateur)

Juger le profil et le bilan sur ce qu'un satellite mesure, sans la « température moyenne à 2 m » :
- troposphère MSU/AMSU (UAH, RSS, NOAA STAR) : fonctions de poids TLT / TMT / TLS appliquées au profil du moteur ; l'écart
  UAH–RSS est le σ ;
- rayonnement sortant CERES EBAF : température d'émission (OLR/σ)^¼ ≈ 255 K ;
- peau de surface AIRS/MODIS, ciel clair, contre la peau du moteur.

## 7. Numérique

- Un bit d'arrondi sur une jauge déplace la chaîne de 0,02 °C en moyenne quadratique (0,16 au plus) : sensibilité à seuil
  (tolérance du solveur ou cliquets de l'état porté), qui borne ce que le réglage distingue. À mesurer : où le premier écart
  naît (3,2 Ga) et ce qu'une tolérance deux fois plus fine en retire.
- L'état trouvé dépend parfois du chemin : clic frise de 🦠 0,42 °C sous la chaîne, sorties de boule de neige +0,25 °C ; un
  recalcul de 🚂 sans rien changer passe de 13,64 à 13,70 °C. Cause non identifiée (pas l'intérieur). Les clics qui suivent un
  clic frise s'écartent de la chaîne jusqu'à 0,2 °C de 🐊 à 🚂.
- Plantage à certaines jauges (eau marine 36,7 %, gouttes océaniques 18,4 %) : albédo de surface NaN à 639 Ma, cause non cherchée.
- `geleCellule` / `froidCellule` (`physics/saisons.js`) : mal conditionnées quand l'écart de la cellule tombe sous ~1e-9 K ;
  forme bien conditionnée connue, non intégrée (change les bits pour rien de mesurable).
- Plateau de tolérance de la stratosphère : marche de 3e-3 W/m² à ±0,03 K de l'équilibre (≈ 0,002 K).
- L'état initial des époques vaut pour les jauges 23 / 45 / 60 : le fichier les porte en commentaire, sans contrôle à l'exécution.

## 8. Documentation

- Contrôles publiés des calottes (`doc/equation.html`, `data/episteme.js`) : mesurés sur les calottes de la config, à remesurer
  sur l'état initial des époques ; valeurs 📱 des cartes de la glace non remesurées.
- Sans carte ni fiche : manteau neigeux des terres, Roesch et al. 2001, MAC-LWP, Mlawer 1997, Burnet & Brenguier 2007,
  Dong 2005, Leahy 2012, Shonk 2010 ; l'ancre `doc/equation.html#eq-calottes-ligne-echouage` citée par `physics/calottes.js`
  n'existe pas ; les valeurs CERES, NSIDC et Bedmap2 sont recopiées d'articles, aucun fichier dans `_donnees_brutes/`.
- La cyan gravée commence à 4,6 Ga : les clics ⚫ plus anciens n'ont pas de trait dessous (regraver : décision de l'utilisateur).
- La fourchette `tC` du banc et la graine de ⚫ viennent de `litterature.js`, pas de la cyan figée.

## Laissé volontairement (moins de 0,2 K, ne plus s'en occuper)

Configs frontière du Sturtien, obliquité de l'Archéen, glace sale, pas du solveur, première eau, effusivité du sol,
température d'enclume, vent de fond, couche catabatique, exposant de l'ozone. Paramètres à fort levier posés à une valeur
(f_ad 0,3 ; gouttes continentales 200 cm⁻³ ; glace des nuages 30 µm ; océan profond ; transport océanique de Trenberth & Caron) :
ne pas en faire des jauges. Variante `un` de la banquise continue (📱 −0,38 K) : au registre.
