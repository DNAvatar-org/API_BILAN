# À reprendre après la courbe cyan — ce que le modèle n'a pas réussi, et ce qui n'est pas intégré

Copyright 2026 DNAvatar.org - Arnaud Maignan

État au HEAD da75170 (r148 intégré : 📱 frise 14,3054 °C). À relire quand la nouvelle cyan (CO2/scripts/cyan/) et le χ²
seront fixés : plusieurs « mesures » ci-dessous sont jugées sur des références qui se contredisent (CIRA-86 contre ERA5,
Tierney contre Annan, PhanDA contre Scotese et Valdes). Chaque ligne est à rejuger sur la nouvelle cyan et ses σ avant d'agir.

## 1. Ce que le modèle n'a pas réussi, et ce que ça entraîne

| Défaut | Mesure (référence d'alors) | Incidence |
|---|---|---|
| Air de surface du nord, hors tropiques, trop froid | −5 à −8 K contre CIRA-86 et ERA5 | Groenland qui fond à l'Holocène, neige des calottes 2 à 5 fois trop faible, calottes de montagne là où il n'y en a pas, Laurentide qui ne naît pas au DMG. Cause présumée : transport océanique vers l'Arctique absent |
| Quaternaire trop faible | amplitude 3,8 K (Snyder 5,5–6,6) ; DMG −3 K (Tierney −6,1, Annan −4,5) ; calottes nord +1,7 Mkm² (ICE-6G +19) | Cycles glaciaires de l'orange trop plats |
| Phanérozoïque trop froid en bloc | δ −5,8 K ; plafond chaud vers 21 °C (Turonien −15 K, PETM −12 K) | Au CO₂ de PhanDA, aucun modèle publié n'atteint PhanDA non plus ; la nouvelle cyan (PhanDA 28 / Scotese 15 / Valdes 18 à l'Ordovicien) change la question |
| Nuages qui réfléchissent trop, compensés | effet SW −54,5 contre −45,8 W/m² (CERES) ; OLR ciel clair −7 W/m² | Climat actuel juste par compensation : sensibilité aux autres époques douteuse |
| Banquise trop étendue | N mars 21,3 / sept. 12,4 contre 15,4 / 6,4 Mkm² (NSIDC) ; S 21,9 contre 18,5 | Albédo polaire trop fort ; océan Austral trop froid vers 58–64° S ; pli de banquise vers −58° (résolution des cellules) |
| Neige des terres de l'hémisphère nord | janvier 55,6 contre ≈ 47,2 Mkm², août 0,33 contre ≈ 2,7 (Rutgers, Groenland compris) | Trop de neige l'hiver, trop peu l'été (trouvé par r148 MN, défaut ancien) |
| Antarctique | glace posée 12,45 contre 12,3 Mkm², mais eau comptée deux fois et plateau ouvert couvert avant les bassins intérieurs | Juste aujourd'hui, peu fiable aux autres époques ; table PALEOGEO à régénérer depuis PaleoDEM |
| Chaîne contre frise en 2000 | chaîne 13,81 °C, frise 14,3 | Océan profond pas à l'équilibre, calottes mal placées dans la chaîne |
| Plateau de tolérance de la stratosphère | marche de 3e-3 W/m² à ±0,03 K de l'équilibre (STRATO_EVAL_TOL_K = 0,05 K) | Erreur bornée (≈ 0,002 K de T̄) ; la retirer coûte un paramètre ou des transferts |
| Validateur (ancien χ²) | 🦠 → 2025 χ²_ν 2,19 (critère 1,5) | Le χ² lui-même est à refaire (poids, plancher 0,5 K, densité des clics) : ce chiffre ne vaut plus |

## 2. Lois au registre, testées, non intégrées (patchs dans _sondes/)

| Round | Loi | Patch | Pourquoi pas intégrée |
|---|---|---|---|
| r142 SR | socle de l'Antarctique (2ᵉ racine = artefact de socle) | r142_SR.patch | à intégrer en lot avec la table PALEOGEO régénérée depuis PaleoDEM |
| r143 AC | — (voir AVANCEMENT_AUDIT r143) | r143_AC.patch | registre |
| r144 PF | banquise continue (pli à −58°) | r144_PF.patch, r144_PF_un.patch | bloquée par l'air de surface HN / océan Austral trop froid |
| r145 NF | neige des calottes à référence fixe | r145_NF.patch | DMG −4,1 K et calottes nord +12 Mkm², mais casse les boules de neige et pose de la glace en climat de serre ; à mettre en lot avec l'air arctique (MN, intégré, lui retire déjà son pli) |
| r147 SM | socle de l'Antarctique, suite | r147_SM.patch, r147_SM_avecSR.patch | idem SR |

Données déjà téléchargées pour ces lots : `_donnees_brutes/oisst_v2_ltm/` (SST et glace de mer 1991–2020) et
`_donnees_brutes/paleodem_2018/` (109 cartes).

## 3. Validations directes à ajouter (idée de l'utilisateur, 2026-12-06)

Le moteur calcule un PROFIL vertical et un bilan radiatif : on peut le juger sur ce qu'un satellite mesure directement, sans
la définition ambiguë de la « température moyenne à 2 m ».

- **Troposphère, MSU/AMSU (UAH, RSS, NOAA STAR ; 1979 →)** : appliquer au profil du moteur les fonctions de poids publiées
  des canaux TLT / TMT / TLS, et comparer la température de brillance ET sa pente. Réserve : UAH et RSS ont divergé (dérive
  d'orbite) — leur écart est le σ.
- **Rayonnement sortant, CERES EBAF (2000 →)** : OLR et SW réfléchi absolus (étalonnage ±1–2 W/m²), donc la température
  d'émission T_e = (OLR/σ)^¼ ≈ 255 K, mesurée sans définition à choisir.
- **Peau de surface, AIRS/MODIS (2002 →)** : niveau absolu de la peau, ciel clair ; à comparer à la peau du moteur, pas à
  l'air à 2 m.
