# Le critère d'accord modèle / cyan (« χ² ») — définition proposée

Copyright 2026 DNAvatar.org - Arnaud Maignan
Proposition du 2026-12-06, relue par un réfutateur (9 défauts, tous intégrés ci-dessous), à valider par l'utilisateur.
Remplace l'étage 1 de CO2/scripts/histoire/valider.js, qui juge encore contre l'ANCIENNE cyan (litterature.js), au centre.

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
- **Exclus** : les dates sans voix (raccords), et tout clic à moins d'un pas de grille d'un raccord.
- **Datation** : là où la cyan bouge vite (déglaciations, ≈ 1 K/ka), le point est comparé à la bande la plus favorable sur
  t ± l'incertitude de datation de la voix (Quaternaire : ±1 ka sauf valeur publiée) — sans quoi 1 à 2 K d'écart ne
  viennent que de l'horloge.
- **Clics** : ils ont été placés aux extrema de l'ANCIENNE cyan ; à régénérer sur les extrema de la nouvelle, et ajouter un
  clic dans 2011–2020 (la porte 3 en a besoin : aujourd'hui les clics instrumentaux sont 1750, 1875, 2000, 2025).

## 2. Distance à la bande, pas au centre (décision de l'utilisateur)

Avec T le modèle (décalé de δ là où δ s'applique, § 3) :

- **dedans** [bas, haut] → pénalité **0** ;
- **dehors** → excès e au-delà du bord, rapporté au **σ propre, de ce côté, de la voix qui fixe ce bord** (et non à la
  demi-largeur de toute l'enveloppe, qui compterait deux fois l'écart entre voix : le réfutateur a mesuré qu'elle tolérait
  2,5σ en médiane et jusqu'à 7,5σ au Phanérozoïque, 44 °C à 450 Ma, un DMG à 11 °C) :
  **p = (e / max(σ_bord, plancher))²**.
- **p ≤ 1** ⇔ à 2σ au plus de la voix la plus proche (sa propre bande à 1σ, plus un σ) : c'est le sens de « compatible à 2σ ».
- Réserve écrite : la bande d'une voix de groupe est déjà l'enveloppe de ses membres, et un σ emprunté (règle du plus grand
  voisin) n'est pas le sien ; au Précambrien (une seule voix, KT2018), le « 2σ » est celui d'un autre modèle — conforme à la
  décision de l'utilisateur, mais à dire.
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
- **δ ne vaut que pour les voix ancrées sur ERA5 / Kaufman** (instrumental, Holocène, voix du Quaternaire ancrées au
  préindustriel). Les voix « absolu publié » (PhanDA, Osman, Hansen, Scotese, Zheng, KT2018, fenêtres, Hadéen) ont chacune
  leur propre niveau : δ ne leur est pas appliqué.
- δ est estimé, affiché, et toujours lu avec la porte 3 : il peut masquer la moitié d'une erreur de pente.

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

- Pénalité d'un segment = **max(moyenne, maximum / 2)** de ses points : un seul DMG raté parmi 73 clics du Quaternaire ne se
  dilue plus.
- Un segment sans point est déclaré **absent**, jamais compté 0 ; deux scores ne se comparent que sur le même ensemble de
  points.
- **Score = Σ segments + (δ / 0,35)²**, à minimiser sur δ puis sur les réglages.

## 5. Portes (avant tout score)

1. **Points au-delà de 2σ** (p > 1) : moins de 5 % du nombre EFFECTIF de points (autocorrélation), liste triée sinon.
   (Une vraie bande gaussienne à 1σ laisserait ≈ 5 % dehors à 2σ : la porte stricte « aucun » serait plus dure que les
   données.)
2. **Boules de neige** : gelé (T̄ < −20 °C) dans les glaciations datées (Makganyene 2,46–2,426 Ga, Sturtien, Marinoen), et
   nulle part ailleurs (valider.js, étage 3).
3. **Pente industrielle** obligatoire : réchauffement 1850–1900 → 2011–2020 du modèle contre la cyan, **+1,10 °C** (mesuré sur
   la nouvelle cyan). σ : la dispersion des pentes des séries instrumentales elles-mêmes, plus leur incertitude publiée
   (ensembles HadCRUT5, Berkeley) — à mesurer ; les bords de l'enveloppe ne conviennent pas (erreurs corrélées).
4. **Déséquilibre radiatif** 2005–2025 contre CERES + Argo (valeur et σ à sourcer : Loeb 2021, von Schuckmann 2023). Le
   modèle actuel échouerait (chaîne : −0,22 W/m² dans l'océan profond contre 0,5–0,9 mesurés).

Un réglage qui passe les 4 portes est **compatible** ; le score départage les compatibles.

## 6. Diagnostics affichés à côté (ils ne votent pas)

La zone plate (dedans = 0) cache les biais qui durent : un modèle collé au bord bas de tout le Phanérozoïque aurait un score
nul. On garde donc, par segment :

- la position signée moyenne dans la bande, (T − centre) / demi-largeur ;
- le test des séquences (Wald–Wolfowitz) sur le signe des écarts, et le N effectif (autocorrélation), comme valider.js ;
- la pente dT / d ln(CO₂) du modèle contre celle de la cyan (c'est ainsi qu'avait été trouvé « 2,6 contre 3,9 K par
  doublement »).

## 7. Le futur (1850 → 2300)

- Rester dans la bande du passé est nécessaire, pas suffisant : les bandes anciennes laissent la sensibilité libre d'un
  facteur 2 environ (DMG).
- Donc : chercher **toute la plage de réglages compatibles** et montrer pour 2100–2300 l'**éventail** qu'elle donne.

## 8. À trancher par l'utilisateur

- le poids de l'instrumental (l'utilisateur dit que 1850–2300 compte le plus : poids double ?) ;
- porte 1 à 5 % du N effectif, ou plus stricte ;
- régénérer les clics sur la nouvelle cyan (change la chaîne, donc tous les chiffres d'avant).
