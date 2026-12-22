# r213 — tropopause et basse stratosphère par zone : compte rendu au fil de l'eau

> Dossier `doc/WIP/` : les fiches des chantiers en cours, une par étape, au format de l'utilisateur. Les en-têtes de version
> du code renvoient ici (« fiche : doc/WIP/<chantier>.md § Étape N »). Fichiers de sonde cités : `_sondes/r213_tropopause_zones/`.

Copyright 2026 DNAvatar.org - Arnaud Maignan

Objectif d'ensemble : DIMINUER LA COMPENSATION. Le lot r212 (nuages bas par zone + Rayleigh, `../r212_lot_compensation/`) ôte la
compensation solaire (réfléchi tropical − CERES +9,85 → +0,82 W/m²) mais laisse le moteur trop CHAUD de ≈ 3,1 W/m² à T mesurée
(bilan +3,89 pour ≈ +0,8 mesuré), tout dans l'OLR (globe −2,43, pôles −7,87 W/m²). Il faut une pièce FROIDE de cette taille.
Fil rouge : chaque étape dit dans quel sens elle pousse ; une étape chaude appelle une froide et inversement (lots de biais opposés).

Règle des paramètres : tout nombre incertain qu'une loi fait apparaître (vitesse de Brewer-Dobson, partage de la descente entre
zones…) va dans une jauge barycentrique, bornée par sa fourchette mesurée ; seule la physique (constantes, lois fermées) n'en a pas.

Règle d'intégration : une pièce qui passe SON test direct (mesure de la grandeur qu'elle calcule) s'intègre, quelle que soit la
taille de son gain en W/m² ; un gain faible veut seulement dire qu'une autre pièce froide doit rejoindre le lot.

Mesure, sur 📱 (an 2000) : (1) à la température mesurée 14,26 °C, sonde `zones_ceres.js` (10 000 points) — réfléchi, OLR, ciel
clair, effets des nuages par zone en face de CERES EBAF ; on lit les écarts en W/m² référence → essai, et le bilan au sommet
(absorbé − OLR) contre ≈ +0,8 mesuré ; (2) test direct, sonde `msu_amsu.js` et CIRA-86 par zone sur le même état ; (3) clic
📱 libre (K que vaut la pièce), puis chaînes courtes 🛖 → 2025 (variations entre époques) ; niveau recalé aux jauges en dernier.

Crédences : satellites (CERES, MSU/AMSU, HIRS, MLS/HALOE) 80–90 % ; compilations de radiosondes et fusées (CIRA-86) 70 % ;
réanalyses et produits de modèles ≤ 40 % ; fourchettes imposées sans source 20 %.

---

## Étape 1 — relire les essais passés

- **Temps estimé** : 15 min (fait).
- **Objectif** : ne pas refaire un essai raté.
- **Essai** : relecture d'ECHECS.md (tropopause, stratosphère par zone, Brewer-Dobson).
- **Sens de recherche** : le lot r212 est trop chaud → chercher du FROID (plus d'OLR).
- **Modif** : aucune.
- **Épistémo** : diagnostic du 1er décembre (profils AFGL substitués un terme à la fois) : stratosphère au-dessus de 100 hPa
  trop froide de 6–17 K = +2,65 W/m² d'OLR clair retenu, premier poste ; basse troposphère polaire et moyenne = +1,91.
- **Crédence** : 60 % (diagnostic d'un moteur qui a changé depuis ; AFGL = profils types, pas une mesure de zone).
- **Résultat** : la pièce froide existe en ordre de grandeur (≈ 4,6 W/m² > 3,1) : c'est la TEMPÉRATURE de la stratosphère et du
  haut des zones hors tropiques. Essais ratés : Held 1982 seul au pôle (tropopause 18,9 km), Held + Stone (11,6 km), Thuburn &
  Craig (4,5 km au pôle), peau grise par zone (contraste de signe faux), Brewer-Dobson à flux mesuré (contraste 3,4 K pour 16,
  couche 0 trop épaisse). Leçon : une stratosphère extratropicale en équilibre RADIATIF est froide ; la mesurée est chaude parce
  que l'air y DESCEND (chauffage dynamique de Brewer-Dobson).
- **Prochaine étape** : situer le défaut contre une mesure par zone.
- **À comparer avec l'étape suivante** : —

## Étape 2 — le profil du moteur en face de CIRA-86 par zone

- **Temps estimé** : 15 min (fait).
- **Objectif** : savoir OÙ le profil est faux avant d'écrire une loi.
- **Essai** : lot r212, 📱 à T mesurée (`../r212_lot_compensation/msu_r212.out`) contre CIRA-86 zonal annuel
  (`_donnees_brutes/cira86/zonal_annuel.json`).
- **Sens de recherche** : froid.
- **Modif** : aucune.
- **Épistémo** : CIRA-86 = radiosondes, fusées et satellites (Fleming et al. 1990), climatologie zonale ; MSU UAH v6.1 par zone.
- **Crédence** : 70 % (CIRA), 85 % (MSU).
- **Résultat** (moteur − CIRA, K) :

  | hPa | tropiques | 30–60° | 60–90° |
  |---|---|---|---|
  | 500 | +0,8 | −2,9 | −7,4 |
  | 300 | +1,1 | −0,7 | −4,8 |
  | 200 | −2,5 | −5,8 | −14,2 |
  | 100 | +5,1 | −9,1 | −14,0 |

  Stratosphère (une seule ; état 2025 : 205 / 206 / 213 / 221 / 229 / 241 / 260 / 262 K de la tropopause à 1 hPa) contre la
  moyenne d'aire de CIRA : ≈ −8 K à 50 hPa, −6 à −10 K de 30 à 2 hPa, juste à 100 et 1 hPa. Trois défauts :
  - **D1** stratosphère de toute la planète trop froide de 7–9 K (50–2 hPa) : défaut RADIATIF ;
  - **D2** hors tropiques, 200–100 hPa trop froids de 6 à 14 K : chaque zone est plafonnée par la stratosphère unique (204 K),
    quand la mesurée est presque isotherme vers 213–218 K ; aux tropiques le point froid mesuré (199 K) est plus FROID que le
    moteur. En moyenne d'aire, 100 hPa est juste : D2 est une RÉPARTITION entre zones (Brewer-Dobson), pas un manque de chaleur ;
  - **D3** troposphère moyenne trop froide hors tropiques (500 hPa −2,9 et −7,4 K).
- **Prochaine étape** : chiffrer en W/m² ce que D2 retient d'OLR (planchers de zone CIRA substitués, diagnostic, pas une loi).
- **À comparer avec l'étape suivante** : —

## Étape 3 — combien pèse D2 (diagnostic en cours)

- **Temps estimé** : 30 min (deux sondes de 15 min en parallèle, M1 et M4).
- **Objectif** : savoir si la tropopause par zone est la pièce froide de la taille du lot.
- **Essai** : copie `_api_r213/` = lot r212 + crochet de DIAGNOSTIC `window.__PLANCHER__` : les zones 30–60° et 60–90° ne
  descendent plus sous 215,8 et 218,3 K (moyennes CIRA 200–100 hPa) au lieu de 204 K ; la stratosphère reste celle du moteur.
  Sonde `zones_ceres.js`, 10 000 points, référence sans plancher (M4) contre planchers (M1).
- **Sens de recherche** : froid — d'après CERES (OLR du moteur sous CERES : globe −2,43, pôles −7,87 W/m²).
- **Modif** : `radiative/calculations.js` (`temperatureEnvironnement`), copie seulement.
- **Épistémo** : substitution de mesure = diagnostic de taille ; ne sera pas une loi. La loi qui suivra fera apparaître des
  paramètres (vitesse d'ascension tropicale de Brewer-Dobson, partage de la descente 30–60° / 60–90°) : jauges bary bornées par
  leurs mesures, sauf ce que la physique fixe (relaxation radiative calculée par le moteur, conservation de la masse).
- **Crédence** : —
- **Résultat** (`z_ref.out`, `z_cira.out`) : gain FAIBLE. OLR du moteur (colonne unique) 238,10 → 238,32 W/m² (+0,22) ; par
  zone, OLR − CERES 30–60° −2,10 → −1,89, pôles −7,87 → −7,32 ; bilan au sommet du globe +3,89 → +3,69 W/m² (cible ≈ +0,8).
  Raison : le plancher ne touche que 10,5–13,5 km hors tropiques (air mince, 250–150 hPa) ; au-dessus la stratosphère reste la
  moyenne, juste en moyenne d'aire à 100 hPa. D2 est une RÉPARTITION, il pèse peu sur l'OLR. Il reste ≈ 2,9 W/m² de chaud.
- **Prochaine étape** : écrire la loi de D2 quand même (elle s'intègre si elle passe MSU/CIRA) ; la pièce froide de la taille du
  lot est ailleurs : D3 (troposphère polaire trop froide de 7 K à 500 hPa, OLR polaire −7,3) et D1 (stratosphère du globe trop
  froide de 7–9 K).
- **À comparer avec l'étape suivante** : étape froide de −0,2 W/m² ; la suivante (loi D2) sera du même signe et de même taille.

## Étape 4 — la loi de Brewer-Dobson par zone

- **Temps estimé** : 1 h (code 30 min, deux sondes de 15 min en parallèle, lecture 10 min).
- **Objectif** : diminuer la compensation ; que chaque zone ait SA tropopause et SA basse stratosphère.
- **Essai** : refroidir via l'algorithme de la troposphère — chaque zone plafonnée à sa propre stratosphère.
- **Sens de recherche** : froid, d'après CERES.
- **Modif** (copie `_api_r213/`) : `equilibreStratosphere` résout l'équilibre de la colonne (inchangé), puis celui de chaque zone
  avec le chauffage adiabatique de la circulation résiduelle, Q_dyn,k = −Δp_k · w_z [W/m²] (montée tropicale w, descente
  hors tropiques à masse conservée) ; écart de zone = son équilibre − celui de la colonne, recentré à moyenne d'aire nulle
  (`DATA['🫧']['🌡️🫧🛩🧭']`). `temperatureEnvironnement` plafonne chaque zone à la 1ʳᵉ couche de SA stratosphère (Held : H_T et
  gradient de chaque zone à son plancher). La colonne du transfert garde la moyenne.
- **Épistémo** : physique = conservation de la masse, chauffage adiabatique, relaxation radiative calculée par le moteur (aucun
  temps imposé). Deux nombres : W_ASCENSION 0,3 mm/s (bande enregistreuse HALOE, Mote 1996, fourchette 0,2–0,4 à relire dans le
  PDF) et PART_POLAIRE 0,35 (⚠️ imposée 0,2–0,5) → jauges bary à l'intégration. ⚠️ Déclarés : couche isotherme ; même flux de
  tropopause pour toutes les zones ; même w à toutes les altitudes.
- **Crédence** : loi 70 % (physique classique, Holton 1995, Haynes 1991) ; w mesuré 80 % ; partage 30 %.
- **Résultat, test direct** (`m_ref.out` sans BD, `m_bd.out` avec ; moteur − UAH, K) :

  | zone | LT | MT | TP | LS |
  |---|---|---|---|---|
  | tropiques | −0,68 → −0,63 | +0,65 → −0,16 | +3,07 → **+0,56** | −0,81 → **−8,58** ❌ |
  | 30–60° | −1,27 → −0,80 | −1,96 → −0,66 | −3,36 → **−0,47** | −10,95 → **−4,61** |
  | 60–90° | −6,65 → −5,22 | −7,37 → −4,49 | −8,78 → **−3,14** | −12,00 → **−2,73** |

  Σ|écarts| des 12 cases : 57,6 → 32,1 K. Tropopauses 13,5 / 13,1 / 10,5 → 14,3 / 12,5 / 9,7 km (mesuré 16–17 / 11–12 / 8–9).
  Écarts posés (couches 0 et 1) : tropiques −7,2 / −8,5, 30–60° +6,5 / +7,7, pôles +9,2 / +10,8 K ; CIRA à 100 hPa −6,6 / +7,8 /
  +12,6, à 50 hPa −3,4 / +2,8 / +4,1. Le test passe hors tropiques et à la tropopause tropicale ; la basse stratosphère
  TROPICALE devient trop froide : la stratosphère du globe y est déjà froide de 6 K (D1), et l'écart reste fort en altitude
  (−7,6 K à 30 hPa pour ≈ −1 mesuré : la montée ne garde pas la même vitesse au-dessus de 50 hPa).
- **Résultat CERES** (`zbd_ref.out` → `zbd_bd.out`, W/m²) : OLR du moteur 238,10 → 238,48 (+0,38) ; OLR − CERES pôles −7,87 →
  −6,60, 30–60° −2,10 → −1,64, tropiques −1,20 inchangé ; réfléchi inchangé ; bilan au sommet du globe +3,89 → **+3,56**
  (cible ≈ +0,8). Pièce froide de −0,33 W/m² : petite, mais elle passe son test direct hors tropiques → à intégrer (avec D1).
  ⚠️ La sonde par zone garde la stratosphère de la planète au-dessus de chaque colonne de zone : l'OLR de zone ne voit que les
  planchers ; la colonne unique du moteur, elle, est juste en moyenne.
- **Prochaine étape** : D1 (stratosphère du globe trop froide de 6–9 K) — c'est elle qui fait le −8,6 tropical.
- **À comparer avec l'étape suivante** : étape froide (OLR à venir) ; D1 corrigée réchauffe la stratosphère, donc plus d'OLR :
  aussi froide. Deux froids de suite, permis ici : le lot r212 est chaud de ≈ 3 W/m².

## Étape 5 — chauffage solaire du proche infrarouge dans la stratosphère (D1)

- **Temps estimé** : 1 h 30 (fait en ≈ 1 h ; calculs partagés M1 / M4).
- **Objectif** : diminuer la compensation — stratosphère du globe trop froide de 6 à 9 K (D1), donc OLR trop faible.
- **Essai** : réchauffer la stratosphère par la physique qui lui manque. Diagnostic d'abord (`d5_diag.js`, M1) : le seul
  chauffage des couches est l'ozone (11,3 W/m², Lacis & Hansen), la vapeur y vaut 4,67 ppmv (dans la mesure, 3,5–5 : pas la
  cause), la grille plafonne à 10 000 points (30 000 demandés = mêmes chiffres). Déjà vu dans `ECHECS.md` (l. 95, 105, 125,
  211, 212, r66) : le transfert du moteur est juste à ±2,6 K de konrad/RRTMG aux mêmes entrées ; il manque le PROCHE
  INFRAROUGE du CO₂, de la vapeur et de l'O₂, loi déjà écrite (r18/r60/r123c) et jamais intégrée parce qu'elle mouillait la
  stratosphère (piège froid sur la tropopause globale).
- **Sens de recherche** : froid (plus d'OLR), d'après CERES.
- **Modif** (copie `_api_r213/`) : loi (c) du lot r123 reportée telle quelle — `data/proche_ir_strato.js` (table raie par raie
  HITRAN du moteur), `SOLAIRE.procheIRDessus`, et dans `equilibreStratosphere` chaque couche reçoit la part de S̄ absorbée entre
  son bas et son haut (2,2 W/m² sur la stratosphère, dont 0,87 dans la couche de la tropopause).
- **Épistémo** : physique pure (raies HITRAN, Beer-Lambert, O₂ par Chou & Suarez) : aucun paramètre nouveau, rien pour les
  jauges. ⚠️ Déclarés : la part du CO₂ est prise au faisceau sans changer l'albédo (≈ 0,3 W/m² non conservés) ; élargissement par
  l'air seul.
- **Crédence** : 80 % (test direct passé deux fois en décembre : taux de chauffage à ±20 % de Kiehl 1985, colonne 3,3 W/m² =
  Chou & Suarez 1999 ; à la limite contre CS99 fig. 2, −20 %).
- **Résultat, test direct** :
  - stratosphère du globe − CIRA-86 (94 / 47 / 23 / 12 / 6 / 3 hPa) : −4,3 / −9,1 / −8,6 / −7,6 / −7,3 / −5,0 →
    0,0 / −5,4 / −6,2 / −5,7 / −5,4 / −3,5 K (`d5_diag.out` → `d5_nir.out`) ;
  - MSU (moteur − UAH, K ; `m_bd.out` → `m_nir.out`) :

    | zone | LT | MT | TP | LS |
    |---|---|---|---|---|
    | tropiques | −0,63 → −0,65 | −0,16 → +0,21 | +0,56 → +1,72 | −8,58 → **−5,10** |
    | 30–60° | −0,80 → −0,46 | −0,66 → +0,16 | −0,47 → +1,27 | −4,61 → **−1,56** |
    | 60–90° | −5,22 → −4,57 | −4,49 → −3,28 | −3,14 → −0,87 | −2,73 → **+0,32** |

    Σ|écarts| des 12 cases : 32,1 → **20,2 K**.
  - ❌ effet de bord connu : la vapeur de la stratosphère monte de 4,67 à **7,39 ppmv** (mesure 3,5–5) — la stratosphère plus
    chaude abaisse la tropopause (133 → 144 hPa) et le piège froid, pris sur la tropopause moyenne, laisse passer plus d'eau.
- **Résultat CERES** (`zbd_bd.out` → `zbd_nir.out`, W/m²) : OLR du moteur +0,96 ; OLR − CERES globe −2,09 → **−1,12**,
  tropiques −1,20 → −0,47, 30–60° −1,64 → −0,55, pôles −6,60 → −5,09 ; réfléchi inchangé ; bilan au sommet +3,56 → **+2,57**.
  Avec la vapeur tenue à 4,67 ppmv (sonde seule, `zbd_nirxv.out`, `d5_nirxv.out`) : OLR − CERES globe **−0,30**, tropiques
  +0,22, 30–60° +0,31, pôles −3,93 ; bilan **+1,73** ; stratosphère − CIRA +1,6 / −3,4 / −4,6 / −4,3 / −4,3 / −2,8 K. L'eau en
  trop coûte donc 0,78 W/m² : c'est la loi de la vapeur qui est fausse, pas le proche infrarouge.
- **Verdict** : test direct passé (MSU et CIRA rapprochés), mais loi **NON intégrable seule** : elle porte une erreur, l'eau
  qu'elle fait entrer dans la stratosphère (7,39 ppmv). Elle n'entre au lot qu'avec la correction de la vapeur (étape 6).
- **Prochaine étape** : vapeur de la stratosphère par le point froid TROPICAL (Brewer 1949 ; Fueglistaler et al. 2009 : entrée
  3,5–4 ppmv), maintenant codable puisque chaque zone a sa stratosphère. Obstacle déjà noté (ECHECS l. 125, r115) : la
  saturation à la température MOYENNE de la tropopause tropicale du moteur (≈ 199 K à 144 hPa) donne ≈ 10 ppmv ; l'air se sèche
  aux points les plus froids (Pacifique ouest, hiver boréal : ≈ 190 K vers 90 hPa). Il faut la dispersion mesurée du point
  froid autour de la moyenne de zone (radio-occultation GPS), à chercher avant tout code. ≈ 1 h 30.
- **À comparer avec l'étape suivante** : deux froids (BD −0,33, proche IR −0,99 W/m²) ; la vapeur juste serait un troisième
  froid (−0,78). Le lot r212 était chaud de ≈ 3,1 W/m² : avec les trois, le bilan à T mesurée passerait de +3,89 à ≈ +1,7
  (cible ≈ +0,8). Le reste se recalera à la fin (consigne : on valide les lois, on recalibre après).

## Étape 6 — vapeur de la stratosphère par le point froid tropical (corrige l'erreur de l'étape 5)

- **Temps estimé** : 1 h 30 (fait en ≈ 40 min).
- **Objectif** : diminuer la compensation ; retirer l'eau que le proche infrarouge faisait entrer (7,39 ppmv).
- **Essai** : piège froid de Brewer 1949 — l'air entre par la tropopause tropicale et se sèche à ses points les plus froids.
- **Sens de recherche** : froid (moins d'eau stratosphérique = plus d'OLR), d'après CERES.
- **Modif** (copie `_api_r213/`) : vapeur de la stratosphère = min(vapeur de la troposphère à la tropopause, saturation sur glace
  à T_pf / p_trop), T_pf = 1ʳᵉ couche de la stratosphère des tropiques − `EARTH.POINT_FROID.ECART_K`.
- **Épistémo** : physique (saturation sur glace, Wagner 2011, déjà dans le moteur). Un nombre MESURÉ (`igra_pf.py`) : radiosondes
  IGRA2 2000–2010, 229 stations 30° S–30° N, moyennes mensuelles à 100 hPa : moyenne 196,74 K, 5ᵉ centile 191,09 K → écart
  5,65 K ; la saturation au 5ᵉ centile (3,9 ppmv) est l'entrée mesurée 3,5–4 ppmv (Fueglistaler 2009). ⚠️ Le centile est un
  choix : 4,88 K (10ᵉ) – 8,54 K (minimum) → **jauge bary**.
- **Crédence** : loi 85 % (Brewer 1949, Fueglistaler 2009) ; écart mesuré 70 % (stations terrestres, centile choisi).
- **Résultat, test direct** (`d5_pf.out`) : vapeur 7,39 → **5,55 ppmv** (mesure : 3,5–4 à l'entrée, ≈ 5 avec l'oxydation du
  méthane plus haut) ; point froid du moteur 195,5 K à 144 hPa (mesuré ≈ 191 K vers 100 hPa : tropopause tropicale trop basse).
- **Résultat CERES** (`zbd_nir.out` → `zbd_pf.out`, W/m²) : OLR − CERES globe −1,12 → **−0,57**, tropiques −0,47 → +0,04, 30–60°
  −0,55 → −0,01, pôles −5,09 → −4,38 ; bilan au sommet +2,57 → **+2,01** (cible +0,8).
- **Verdict** : test direct passé ; l'erreur de l'étape 5 est corrigée → étapes 5 et 6 entrent ENSEMBLE au lot.
- **Prochaine étape** : le reste du bilan est POLAIRE (OLR −4,4 W/m², troposphère polaire trop froide, MSU LT −4,6 K) : transport
  de chaleur vers les pôles (A_REPRENDRE § 1 et § 6).
- **À comparer avec l'étape suivante** : quatre froids depuis le lot r212 (+3,89 → +2,01 W/m²) ; la suite (pôles plus chauds)
  ajoute de l'OLR polaire : encore du froid au sommet.

## Étape 7 — le froid polaire : diagnostic (pas de loi codée)

- **Temps estimé** : 1 h 30 (diagnostic seul, ≈ 30 min).
- **Objectif** : diminuer la compensation ; le reste du bilan est polaire (OLR − CERES pôles −4,38 W/m², clair −4,90).
- **Essai** : trouver ce qui est trop froid aux pôles.
- **Sens de recherche** : froid au sommet (plus d'OLR polaire), d'après CERES.
- **Modif** : aucune.
- **Résultat** : les SURFACES sont justes. Moteur à 14,26 °C (`zbd_pf.out`) contre CRU absolute (Jones 1999, 1961–1990,
  `_sondes/r196k_olr/cru_zones.py`) : tropiques 24,51 / 24,48, 30–60° 10,57 / 9,87, pôles **−13,87 / −14,01 °C**. C'est
  l'ATMOSPHÈRE polaire qui est trop froide (MSU 60–90° LT −4,6, MT −3,3 K) : il lui manque l'inversion — radiosondes IGRA
  T850 − Ts ≈ 0 à 72–83° N, moteur −5,0 à −5,9 (ECHECS r196f E1). Le profil polaire part de la surface avec le gradient de
  Held (`temperatureEnvironnement`, zone pol).
- **Épistémo** : déjà vu sans loi — couche limite stable de Zilitinkevich (r113 : 14–57 m, pas les centaines de mètres
  mesurées), équilibre radiatif-advectif de Cronin & Jansen (pas d'inversion en moyenne annuelle). Le maillon est la couche
  d'inversion ÉLEVÉE, radiative et advective, saisonnière (hiver polaire) : aucune loi sourcée prête.
- **Crédence** : diagnostic 85 % ; aucune loi.
- **Prochaine étape** : avant d'écrire une loi d'inversion, finir la stratosphère par zone (étape 8), qui touche aussi la
  colonne polaire.
- **À comparer** : une loi d'inversion serait froide au sommet (OLR polaire +2 à +4 W/m² d'après E1).

## Étape 8 — chauffage solaire de la stratosphère selon l'insolation de chaque zone

- **Temps estimé** : 30 min (fait).
- **Objectif** : diminuer la compensation ; la basse stratosphère tropicale restait trop froide (MSU LS −5,1 K).
- **Essai** : à l'étape 4, chaque zone recevait le chauffage solaire (ozone + proche IR) du soleil MOYEN ; or les tropiques
  reçoivent ≈ 1,2 fois l'insolation moyenne et les pôles ≈ 0,5.
- **Sens de recherche** : froid (stratosphère tropicale plus chaude = plus d'OLR), d'après MSU et CERES.
- **Modif** (copie) : dans `equilibreStratosphere`, Q de la zone × I_z/f_z (`MERIDIEN.poidsInsolation`, la même insolation que
  le bilan méridien). En-tête `calculations.js` v1.37.0.
- **Épistémo** : physique pure, aucun nombre. ⚠️ Déclaré : la répartition verticale reste celle du globe (chemin oblique des
  hautes latitudes non porté). Le partage de la descente (PART_POLAIRE, imposé 0,2–0,5) devient décisif → jauge.
- **Crédence** : loi 90 % ; partage 30 %.
- **Résultat, test direct MSU** (moteur − UAH, K ; `m_nir.out` → `m_ins.out` à PART_POLAIRE 0,35 → `m_pp5.out` à 0,5) :

  | | LS trop | LS mid | LS pol | TP pol | MT pol | Σ des 12 |
  |---|---|---|---|---|---|---|
  | avant | −5,10 | −1,56 | +0,32 | −0,87 | −3,28 | 20,2 |
  | insolation, partage 0,35 | **−2,16** | −2,32 | −4,48 ❌ | −3,10 | −4,39 | 26,9 |
  | insolation, partage 0,5 | **−2,14** | −3,72 | −0,65 | −0,50 | −3,01 | **19,3** |

  Les tropiques passent ; les pôles ne tiennent qu'avec une descente polaire au haut de sa fourchette : la loi révèle que la
  descente polaire du moteur est trop faible (la circulation réelle chauffe davantage la stratosphère polaire d'hiver).
- **Résultat CERES** (`zbd_pf.out` → `zbd_ins.out` → `zbd_pp5.out`, W/m²) : OLR − CERES globe −0,57 → −1,01 → −0,93 ; pôles
  −4,38 → −5,67 → −4,69 ; bilan +2,01 → +2,45 → **+2,38**. La pièce est CHAUDE au sommet (+0,37 W/m²) par la vapeur : la
  tropopause tropicale plus chaude d'1 K laisse passer 6,48 ppmv au lieu de 5,55 (`d5_pp5.out` : point froid 196,6 K à 149 hPa).
- **Verdict** : loi de physique pure, test direct passé aux tropiques et dans l'ensemble (Σ 20,2 → 19,3 avec le partage dans
  sa fourchette) → au lot, avec PART_POLAIRE en jauge à recaler sur MSU par zone. Le défaut restant est la tropopause
  TROPICALE trop basse (149 hPa pour ≈ 95 mesurés) : elle fait l'eau en trop.
- **Prochaine étape** : hauteur de la tropopause tropicale (D2) : la parcelle tropicale atteint son plancher trop bas.
- **À comparer** : pièce chaude au sommet (+0,37 W/m²) après quatre froides : le lot r213 reste froid de −1,5 W/m² au total.

## Étape 9 — tropopause tropicale trop basse : d'abord la résolution des couches

- **Temps estimé** : 45 min.
- **Objectif** : diminuer la compensation ; la tropopause tropicale à 149 hPa (≈ 95 mesurés) laisse 6,5 ppmv de vapeur entrer
  dans la stratosphère (≈ 4–5 mesurés) : la vapeur en trop retient de l'OLR.
- **Essai** : la parcelle tropicale s'arrête sur la couche 0 de la stratosphère (202,5 K), qui couvre 149 → 72 hPa. Les couches
  0 et 1 tropicales sont presque isothermes (202,5 K à 100 hPa et à 50 hPa ; CIRA : 199 et 210 K, `m_pp5.out` contre
  `_donnees_brutes/cira86/zonal_annuel.json` : +3,4 K à 100 hPa, −7,6 K à 50 hPa). Une couche aussi épaisse ne peut pas porter
  un point froid. Avant toute loi, essai NUMÉRIQUE : 16 couches au lieu de 8 (couche 0 : 149 → 107 hPa).
- **Sens de recherche** : froid (tropopause plus haute et plus froide → moins de vapeur → plus d'OLR), d'après CERES et CIRA.
- **Modif** (copie) : `N_STRATES` 8 → 16 dans `radiative/calculations.js` (ligne marquée DIAG, essai seulement).
- **Épistémo** : choix numérique, pas de physique. Le nombre de couches doit être celui au-delà duquel le résultat ne bouge
  plus ; s'il bouge beaucoup, 8 était un biais de résolution (comme la grille spectrale de r197).
- **Crédence** : 50 % que la résolution soit la cause principale (le reste : une loi du TTL, la zone de transition tropicale).
- **Résultat** (8 → 16 couches ; MSU `m_pp5.out` → `m_n16.out` sur le M1, CERES `zbd_pp5.out` → `zbd_n16.out` sur le M4) :
  - tropopause tropicale 13,67 → **13,58 km** : elle ne monte pas ;
  - la stratosphère moyenne prend un point froid (208,4 / 206,3 / **205,7** / 206,9 K sur les 4 premières couches), mais AU-DESSUS
    de la tropopause : la parcelle s'arrête toujours sur la couche 0 ;
  - tropiques, moteur − CIRA : 100 hPa +3,4 → +0,8 K ; 50 hPa −7,6 → −8,8 ; 10 hPa −11,7 → −6,0 ;
  - MSU, somme des 12 écarts 19,3 → 21,0 K (LS tropiques −2,14 → −3,64) ;
  - CERES, OLR globe −0,93 → −1,03 W/m² ; bilan +2,38 → +2,48 (−0,1 W/m², sous le seuil de la règle 5).
- **Verdict** : la résolution N'EST PAS la cause de la tropopause trop basse ❌. Le profil à 8 couches n'est pas convergé en
  forme (±3 K à 100 hPa, ±6 K à 10 hPa) mais l'est au sommet (0,1 W/m²) : 8 couches gardées (coût), incertitude de résolution
  déclarée. La cause est PHYSIQUE : la parcelle tropicale s'arrête sur un plancher de 202,5 K quand la tropopause mesurée est à
  191–195 K (IGRA2, étape 6) ; il manque 7 à 10 K de refroidissement dans la zone de transition tropicale (TTL), entre 150 et
  95 hPa. Copie remise à 8 couches.
- **Prochaine étape** : loi de la TTL — refroidissement adiabatique de la montée tropicale à sa vraie vitesse en bas de la
  stratosphère (la montée est plus forte vers 100 hPa qu'au-dessus : Rosenlof 1995, à relire), ou tropopause posée au niveau où
  le chauffage radiatif s'annule (Gettelman & Forster 2002). À chercher dans la littérature avant tout code.
- **À comparer** : bilan +2,38 W/m², vapeur 6,48 ppmv, point froid 196,6 K à 149 hPa.

## Étape 10 — la parcelle tropicale monte jusqu'au point froid de la colonne

- **Temps estimé** : 15 min (fait).
- **Objectif** : relever la tropopause tropicale (étape 9) sans aucun nombre.
- **Essai** : le plancher tropical = la couche LA PLUS FROIDE de la stratosphère tropicale (moyenne + écart de Brewer-Dobson),
  au lieu de la couche 0 : la convection monte tant que l'environnement est plus froid qu'elle (tropopause du point froid). À
  16 couches (à 8, couches 0 et 1 sont égales : rien à gagner).
- **Sens de recherche** : froid (moins de vapeur), d'après CERES et IGRA2.
- **Modif** (copie) : `planchersZones`, drapeau DIAG `__POINTFROID__` ; `N_STRATES` 16 le temps de l'essai, remis à 8.
- **Épistémo** : physique (ajustement radiatif-convectif, Manabe & Strickler 1964 : T = max(parcelle, stratosphère)) ; aucun
  nombre.
- **Crédence** : 60 % avant l'essai.
- **Résultat** (`m_n16.out` → `m_pf16.out`, `zbd_n16.out` → `zbd_pf16.out`) : tropopause tropicale 13,58 → **14,04 km** ;
  point froid ≈ 199 K (205,4 − 6,4) pour 191–195 mesurés ; tropiques − CIRA 100 hPa +0,8 → +0,5 K, 50 hPa −8,8 → −8,9 ;
  MSU Σ12 21,0 → 21,8 K ; OLR globe −1,03 → −1,06 W/m² (rien).
- **Verdict** : juste en principe, sans effet mesurable ❌ (le point froid de la colonne n'est que 1,5 K sous la couche 0). Le
  défaut est la FORME verticale de la stratosphère tropicale : trop chaude vers 100 hPa, trop froide de 9 K à 50 hPa. Une vitesse
  de montée uniforme ne peut pas faire les deux : il faut une montée plus forte en bas (refroidit la TTL) et plus faible au-dessus.
- **Prochaine étape** : vitesse de Brewer-Dobson qui décroît avec l'altitude, MESURÉE (horloge de la vapeur de HALOE, Mote 1996 ;
  Rosenlof 1995), à lire dans les PDF avant le code. ≈ 1 h.
- **À comparer** : bilan +2,38 W/m² (8 couches, étape 8).

## Étape 11 — deux pistes menées en parallèle : montée tropicale par niveau (A) et inversion polaire d'hiver (B)

Les 20 jauges du Tuning n'agissent sur aucun des deux défauts (nuages, albédos, troposphère, sulfate, océan) : il faut une
loi dans chaque cas, pas un réglage (règle 4).

| | **A — stratosphère tropicale (TTL)** | **B — inversion polaire d'hiver** |
|---|---|---|
| **Temps estimé** | 1 h (lecture 20 min, code 15 min, sondes M1 + M4 10 min) | 2 h (lecture 30 min, code 45 min, juges 45 min) |
| **Objectif** | moins de vapeur dans la stratosphère → plus d'OLR ; forme verticale juste | OLR polaire (−4,7 W/m² sous CERES) et profil polaire (MSU LT −4,4, MT −3,0 K) |
| **Défaut mesuré** | tropiques − CIRA : +0,5 à +3,4 K vers 100 hPa, −8,9 K à 50 hPa ; point froid 199 K pour 191–195 (IGRA2) ; vapeur 6,5 ppmv | T850 − Ts : moteur −5 à −8 K toute l'année ; SHEBA +3,8 K en annuel, +9 à +10,5 K en déc.–févr. ; IGRA côtier ≈ 0 en annuel |
| **Essai** | vitesse de montée de Brewer-Dobson qui DÉCROÎT avec l'altitude (plus forte vers 100 hPa, plus faible au-dessus), au lieu de 0,3 mm/s partout | mélange mensuel de deux états (Stramler 2011) : T850 − Ts = p·ΔT_opaque + (1 − p)·ΔT_clair, p = part de nuages bas LIQUIDES (phase du moteur) |
| **Sens de recherche** | froid (TTL plus froide → moins de vapeur), d'après CERES, CIRA, MSU LS | froid au sommet (air libre polaire plus chaud émet plus), d'après CERES pôles et MSU ; ⚠️ surface plus froide → banquise et calottes (r196f E1 : −3,8 K à 60–90° N) |
| **Modif prévue** | `EARTH.BREWER_DOBSON` : w(p) mesuré au lieu de W_ASCENSION ; `equilibreStratosphere` lit w au niveau de chaque couche | colonne polaire : sol découplé de l'air libre en état clair, bilan de surface de l'état clair (conduction glace + neige, flux sensible), moyenne mensuelle par les boîtes de `saisons.js` |
| **Épistémo** | physique : refroidissement adiabatique de la montée ; w(p) = MESURE (horloge de vapeur HALOE / MLS) ; la forme exacte → jauge si les sources divergent | forme à deux états = mesure (SHEBA) ; ε_atm 0,6 / 0,9 = un seul site → jauge ; durée de l'état clair = verrou, à mesurer (N-ICE2015, Persson 2002) |
| **Crédence** | 65 % (le refroidissement de la TTL par la montée est établi ; sa part dans les 7–10 K manquants ne l'est pas) | forme 70 % ; coefficients 40 % ; fermeture de l'état clair 30 % tant que le verrou tient |
| **Lecture** | faite (étape 12) | faite (étape 13) : verrou levé par la conduction mesurée |
| **Test direct** | CIRA tropiques 100 / 50 hPa, point froid IGRA2, MSU LS, vapeur 4–5 ppmv | T850 − Ts par mois : SHEBA (`_sondes/r213_tropopause_zones/sheba_inversion.out`) et IGRA (Eureka, Alert, tous sondages) ; MSU LT / MT pôles |
| **Résultat** | étape 12 : OLR globe −0,93 → −0,42 W/m², vapeur 6,48 → 5,46 ppmv, MSU Σ12 19,3 → 19,2 K | — |
| **Verdict** | ✅ au lot (étape 12) | — |
| **À comparer** | A est froid au sommet (vapeur en moins) | B est froid au sommet mais REFROIDIT la surface polaire : ils ne s'équilibrent pas entre eux ; la pièce chaude due reste Rayleigh (registre) |

Bilan au sommet de départ : +2,38 W/m² (étape 8, CERES +0,8).

## Étape 12 — piste A : montée tropicale mesurée par niveau

- **Temps estimé** : 1 h (fait : lecture 6 min en parallèle, code 10 min, sondes M1 + M4 15 min).
- **Objectif** : diminuer la compensation ; forme verticale de la stratosphère tropicale (étape 10).
- **Essai** : la vitesse de montée tropicale de Brewer-Dobson à la pression de chaque couche, au lieu de 0,3 mm/s partout.
- **Sens de recherche** : froid (TTL plus froide → moins de vapeur), d'après CERES, CIRA, MSU.
- **Sources** (lecture par un second agent, textes intégraux) : MESURE Mote et al. 1998, JGR 103:8651, doi:10.1029/98JD00203,
  fig. 1, vitesse des marques de vapeur HALOE (14° S–14° N, 1992–1997) : 0,42 / 0,27 / 0,22 / 0,20 / 0,31 / 0,38 / 0,42 / 0,41
  mm/s à 100 / 83 / 68 / 46 / 32 / 21,5 / 14,7 / 10 hPa (lu sur la figure à ±0,03) ; même figure, CALCUL de Rosenlof 1995 mis à
  jour : 0,31 / 0,21 / 0,24 / 0,26 / 0,35 / 0,49 / 0,63 / 0,62. Concordants avec Abalos et al. 2012 (ACP 12:11505, ≤ 40 %),
  Schoeberl et al. 2008 (minimum 0,3 vers 20 km, résumé) et Fueglistaler et al. 2009 (chauffage nul à 125 hPa en ciel clair).
  Le flux de masse constant (w ∝ 1/ρ) est réfuté par ces mesures.
- **Modif** (copie) : `physics/physics.js` v2.34.0, `EARTH.BREWER_DOBSON.W_PROFIL` (mesure) et `W_PROFIL_CALCUL` (Rosenlof),
  `W_ASCENSION_M_S` retiré ; `radiative/calculations.js` v1.38.0, `equilibreStratosphere` lit w à la pression du milieu de
  chaque couche (interpolation en ln p, tenue aux bouts) ; la descente de 30–60° et des pôles suit couche par couche (masse
  conservée à pression égale).
- **Épistémo** : physique (refroidissement adiabatique de la montée) ; w(p) = MESURE. Choix déclarés : sous 100 hPa w tenu à sa
  valeur de 100 hPa (la montée n'y est pas séparable de la convection) ; mesure (HALOE) et calcul (Rosenlof) bornent une jauge.
  PART_POLAIRE reste une jauge : MSU LS pôles −2,43 K à 0,35, +1,86 K à 0,5 → zéro vers 0,44.
- **Crédence** : 80 %.
- **Résultat** (PART_POLAIRE 0,5 ; `m_pp5.out` → `m_w.out`, `zbd_pp5.out` → `zbd_w.out`, `d5_pp5.out` → `d5_w.out`) :
  - CERES, moteur − mesure (W/m²) : OLR globe −0,93 → **−0,42** ; tropiques −0,22 → +0,08 ; 30–60° −0,53 → −0,08 ; pôles
    −4,69 → **−3,20** ; OLR clair globe −1,63 → −1,22 ; réfléchi inchangé ; **bilan +2,38 → ≈ +1,87** ;
  - vapeur de la stratosphère 6,48 → **5,46 ppmv** (mesuré 4–5) ; tropopause tropicale 149 → 147 hPa ; point froid 196,6 →
    195,4 K (IGRA2 191–195) ;
  - tropiques − CIRA : 100 hPa +3,4 → +2,2 K ; 50 hPa −7,6 → −6,9 ;
  - MSU (K) : Σ12 19,3 → 19,2 ; LS 30–60° −3,72 → −2,39 ; LS pôles −0,65 → +1,86 ; TP pôles −0,50 → +1,97 ; MT pôles −3,01 →
    −1,63 ; LT pôles −4,37 → −3,57 ;
  - à PART_POLAIRE 0,35 (`m_w35.out`, `zbd_w35.out`) : Σ12 21,3, OLR pôles −4,65 : moins bon.
- **Verdict** : ✅ loi mesurée, test direct passé (vapeur, point froid, 100 et 50 hPa dans le bon sens, MSU égal ou mieux) → au
  lot. Pièce FROIDE au sommet (+0,5 W/m² d'OLR). Reste : 50 hPa tropical −6,9 K (le chauffage de l'ozone y manque : défaut D1),
  tropopause tropicale toujours vers 147 hPa (la TTL basse, 150–100 hPa, n'est pas portée).
- **Prochaine étape** : piste B (inversion polaire), lecture en cours. Variante Rosenlof (`__WCALCUL__`) à passer avec le
  recalage des jauges.
- **À comparer** : bilan ≈ +1,87 W/m² ; le lot r213 est froid (≈ −2,0 W/m² depuis r212) sans pièce chaude encore.

## Étape 13 — piste B : note de conception de l'inversion polaire d'hiver (avant tout code)

- **Temps estimé** : lecture 6 min (fait, second agent) ; code 1 h 30 ; juges 45 min.
- **Objectif** : OLR polaire (−3,20 W/m² sous CERES après l'étape 12), profil polaire (MSU LT −3,6, MT −1,6 K), T850 − Ts (moteur
  −5 à −8 K, SHEBA +3,8 K en annuel).
- **Le verrou de l'étape 11 est levé.** L'état clair n'est pas « transitoire » : la peau de neige répond en moins d'un jour,
  les épisodes durent 2 à 14 jours (Morrison 2012 ; Persson 2017, Clim. Dyn. 49:1341, CC BY) ; chaque état est à l'équilibre de
  surface. Les −20 W/m² de bilan non fermé de SHEBA et MOSAiC sont un biais de flux (conduction « estimation grossière »,
  Persson 2002). La fermeture se fait par la CONDUCTION mesurée : la stabilité de l'état clair varie d'un facteur 2 quand k_s
  varie d'un facteur 2 (Pithan 2014, chap. 4 de sa thèse, texte lu), et k_s mesuré 0,14–0,33 W/m/K couvre l'écart 22 → 13 K.
- **Mesures retenues (juges et entrées)** :
  - part de l'état clair en novembre–mars : SHEBA 0,59, stations North Pole 0,63, MOSAiC 0,64–0,65 (Duffey et al. 2025, JGR-Atm
    130, doi:10.1029/2024JD041412 ; Shupe et al. 2026, Elementa 14:1) ; l'opaque contient du liquide 79–84 % du temps ;
  - modes en janvier–février (Graham et al. 2017, JGR-Atm 122:5716, table 1) : SHEBA clair T2m −37 °C, T850 − T2m 12,0 ± 3,0,
    LWd 130 W/m², vent 4 m/s ; opaque −22 °C, 6,5 ± 5,9, LWd 225, vent 9 m/s ; moyenne SHEBA 10,7 (janv.–févr.), 8,3 ± 0,4
    (nov.–mars) ;
  - flux par état (Persson 2017, déc.–févr.) : clair turbulent +11,4 et conduction +11,6 W/m² vers la surface ; opaque
    conduction +5,0, turbulent −2,3 ;
  - pentes : −0,5 K par K de T2m, −0,67 K par m/s de vent (SHEBA).
- **Loi** (une par mois, dans les boîtes de `saisons.js`, zone 60–90°) :
  1. deux états à l'ÉQUILIBRE de surface : NetLW(Ts) + H_s + F_c = 0 ;
  2. LWd opaque = émission de la base du nuage (≈ l'air du sommet de l'inversion, ε ≈ 1) ; LWd clair = transfert de ciel clair
     du moteur (glace mince comprise) ;
  3. F_c = (T_f − Ts)/(h_i/k_i + h_s/k_s), T_f = −1,8 °C, k_i = 2,0 (1,0 dans le haut), k_s = 0,3 (0,14 = borne froide → jauge),
     h_i et h_s : banquise et neige du moteur ;
  4. H_s = ρ c_p C_H(ζ) U (T_a − Ts), stabilité de Grachev 2007 (φ_h de SHEBA), U clair 4 / opaque 9 m/s (mesures SHEBA) ;
  5. inversion du mois = f_clair·I_clair + (1 − f_clair)·I_opaque ; f_clair = 1 − part de nuages bas LIQUIDES du moteur (sa
     phase), jugée contre 0,59–0,65 ; l'été, surface en fonte (Ts ≤ 273 K).
- **Épistémo** : physique (bilans de surface) ; entrées mesurées (k, U, épaisseurs). Paramètres incertains → jauges : k_s
  (0,14–0,33), f_clair si la phase du moteur ne le donne pas. ⚠️ Non établi : épaisseur de neige représentative (Sturm 2002 non
  lu) ; le dégagement du ciel par mélange latéral (Persson 2017) contre la microphysique (Pithan) ; f_clair dépend des
  intrusions d'air humide, pas encore une loi.
- **Crédence** : forme 80 % ; fermeture par la conduction 65 % ; f_clair par la phase du moteur 40 %.
- **Test direct** : T850 − Ts par mois contre SHEBA (`_sondes/r213_tropopause_zones/sheba_inversion.out`) ; modes 12 / 6,5 K ;
  MSU LT / MT pôles ; OLR pôles CERES.
- **Risque déclaré (à comparer)** : la surface polaire se refroidit (r196f E1 : −3,8 K à 60–90° N, calottes 32,8 Mkm²) ; ce
  refroidissement doit être porté par la banquise du moteur, jugée sur NSIDC. Pièce froide au sommet ; le lot r213 n'a toujours
  aucune pièce chaude (Rayleigh, registre).
- **Prochaine étape** : lire comment la zone 60–90° fait aujourd'hui sa surface et son profil (`zoneHeld`, `saisons.js`,
  banquise) et où la loi s'insère, puis la coder dans la copie.

## Étape 14 — piste B, première marche : combien vaut l'inversion au sommet (I imposée, pas encore la loi)

- **Temps estimé** : 30 min (fait).
- **Objectif** : mesurer, avant de coder la loi à deux états, ce que l'inversion polaire change au sommet et dans le profil,
  et quelle inversion de zone les satellites demandent.
- **Essai** : profil de la zone 60–90° avec T(850 hPa) = Ts + I : l'air libre au-dessus de 850 hPa suit la troposphère de Held
  partie d'une surface virtuelle telle que T(850) = Ts + I, linéaire de Ts à Ts + I en dessous. I = +3,8 K (SHEBA annuel).
- **Sens de recherche** : froid (air polaire plus chaud émet plus), d'après CERES pôles et MSU.
- **Modif** (copie) : `temperatureEnvironnement`, branche 'pol', drapeau DIAG `__INV_K__` (essai seulement).
- **Épistémo** : I imposée = un essai de sensibilité, pas une loi ; la loi (étape 13) devra la calculer.
- **Crédence** : —
- **Résultat** (à T mesurée ; `m_w.out` → `m_inv.out`, `zbd_w.out` → `zbd_inv.out`) :
  - inversion de la zone : moteur **−4,8 K** (850 hPa 254,5 K sur Ts 259,3) → +3,1 K ; tropopause polaire 8,9 → 9,7 km ;
  - CERES, OLR − mesure (W/m²) : pôles −3,20 → **+4,72** (dépasse) ; globe −0,42 → +0,69 ; OLR clair pôles −4,18 → −0,47 ;
  - MSU pôles (K) : LT −3,57 → +1,16 ; MT −1,63 → +2,12 ; TP +1,97 → +3,86 (dépasse).
  - Interpolés linéairement en I, les zéros : **OLR pôles à I ≈ −1,6 K ; MSU MT à −1,4 K ; MSU LT à +0,8 K**.
- **Verdict** : ✅ diagnostic. Les satellites et les sondages disent la MÊME chose indépendamment : l'inversion annuelle de la zone
  60–90° vaut ≈ −1,5 à +1 K (IGRA côtier ≈ 0 ; ERA5 −0,4 à −1,5, ≤ 40 %), et le moteur a −4,8 K. Les 3,8 K de SHEBA sont ceux de la
  banquise seule ; la zone porte aussi les côtes, les terres et l'Antarctique. À I ≈ −1 K : OLR pôles ≈ +0,6, OLR globe ≈ +0,5
  W/m² gagné → **bilan ≈ +1,87 → +1,3 W/m²** (estimation linéaire, à mesurer avec la loi).
- **Prochaine étape** : la loi à deux états (étape 13) doit rendre ≈ −1 K de moyenne de zone ; sa part banquise se juge sur
  SHEBA (+3,8 annuel, +10 l'hiver), le reste sur IGRA par station (Eureka, Alert, Barrow, côtes de l'Antarctique).
- **À comparer** : pièce froide d'environ +0,5 W/m² ; la surface polaire n'a pas encore pu répondre (T imposée) : à juger sur
  NSIDC dans le clic libre.

## Étape 15 — piste B : test direct HORS MOTEUR de la loi à deux états sur SHEBA ❌

- **Temps estimé** : 30 min (fait).
- **Objectif** : savoir si la loi de l'étape 13 rend l'inversion mesurée AVANT de la brancher sur `saisons.js` (2 h de code).
- **Essai** : l'air libre T850 mesuré est donné ; chaque état met sa surface à l'équilibre, ε σ Ta⁴ − σ Ts⁴ + h (Ta − Ts) +
  (T_f − Ts)/R = 0 ; I = Ta − Ts mélangée par f_clair = 0,59. Deux versions : T850 du mois pour les deux états ; T850 de chaque état
  (Graham 2017 : clair 248,2 K, opaque 257,7 K en janv.–févr.).
- **Sens de recherche** : —(test direct d'une loi).
- **Modif** : aucune dans le moteur ; `_sondes/r213_tropopause_zones/deux_etats_sheba.py`, sortie `.out`.
- **Épistémo** : ε 0,6 / 0,9 (Stramler, un site) ; h = 0,95 W/m²/K (flux sensible clair / inversion claire, Persson 2017) ;
  glace 2 m, k_i 1,0 sur 0,5 m puis 2,0 (Persson 2017) ; neige 0,1–0,4 m, k_s 0,14–0,33 (fourchettes mesurées).
- **Crédence** : 65 % avant l'essai.
- **Résultat** :
  - T850 du mois : biais moyen nov.–mars **+3,1 à +5,1 K** selon k_s et h_s (inversion trop forte) ; décembre 11,1–12,3 pour 8,9 ;
    janvier 12,0–13,0 pour 9,9 ;
  - T850 de chaque état : opaque **3,0–4,2 K** pour 6,5 ± 5,9 ✅ ; clair **14,9–18,2 K** pour 12,0 ± 3,0 ❌, dans la barre
    seulement à neige 0,1 m ET k_s 0,33, deux bornes à la fois.
- **Verdict** : ❌ test direct non passé pour l'état clair. Ce n'est pas un réglage : l'équilibre de surface de l'état clair
  exagère l'inversion de ≈ 4 K parce que son bilan mesuré n'est PAS fermé (−20 W/m² à SHEBA et MOSAiC) : il manque ≈ 20 W/m²
  apportés à la surface claire, que ni la conduction ni le flux sensible mesurés ne portent. Rien codé ; ligne dans ECHECS.
  L'étape 14 reste valable : la zone demande ≈ −1 K, le moteur a −4,8 K.
- **Prochaine étape** : chercher ce qui porte les 20 W/m² (mélange intermittent et advection d'air chaud au-dessus de la couche
  stable, Persson 2017 ; chaleur latente de la croissance de la glace sous la neige ?) avant tout nouveau code de B. En attendant,
  défaut D1 (stratosphère à 50 hPa, −6,9 K aux tropiques : chauffage de l'ozone).
- **À comparer** : bilan ≈ +1,87 W/m² (étape 12) ; B aurait donné ≈ +0,5 W/m² d'OLR : reste à trouver.

## Étape 16 — piste B : la conduction EFFECTIVE mesurée ferme la moyenne des deux états ✅ (état clair au bord)

- **Temps estimé** : 20 min (fait ; lecture 5 min par un second agent).
- **Objectif** : lever l'échec de l'étape 15 (état clair trop fort de ≈ 4 K, bilan de surface mesuré non fermé de −20 W/m²).
- **Lecture** : MOSAiC montre le même trou que SHEBA et le désigne : la croissance de glace mesurée ferme avec le flux
  atmosphérique, mais la conduction calculée en 1D n'en porte que 72 % (Shupe et al. 2026, Elementa 14:1,
  doi:10.1525/elementa.2025.00100, texte lu) → c'est la CONDUCTION RÉELLE qui est plus forte. Conductivité effective de la
  neige mesurée par 13 bouées : 0,39 (0,33–0,47) W/m/K (Sledd et al. 2024, Elementa 12:1, doi:10.1525/elementa.2023.00086, texte
  lu) ; résidu −8 W/m² en ciel clair. Points chauds de la géométrie : facteur jusqu'à 1,4 (Sturm, Perovich & Holmgren 2002,
  JGR 107:8047, résumé). Flux sensible mesuré par covariance (pas la formule bulk) : pas porteur ; pyrgéomètres ±5 W/m² ;
  givre et stockage négligeables.
- **Essai** : l'étape 15 avec g = f_h / (R_glace + h_s/k_s), k_s 0,33–0,47, f_h 1,0–1,4, air libre de chaque état mesuré.
- **Modif** : aucune dans le moteur ; `_sondes/r213_tropopause_zones/deux_etats_sheba_b.py`, sortie `.out`.
- **Épistémo** : k_s = MESURE (0,40 ; fourchette 0,33–0,47 → jauge) ; f_h = facteur d'hétérogénéité sous la maille, borné par
  le calcul (1,05–1,18 pour des épaisseurs à loi gamma) et Sturm 2002 (1,4) → jauge ; écart d'air libre entre états (≈ 9,5 K,
  Graham 2017, un site) : ⚠️ le moteur ne le connaît pas, à déclarer.
- **Crédence** : 60 %.
- **Résultat** (neige 0,3 m) : moyenne des deux états **9,4–11,2 K pour 10,7 mesurés** (SHEBA janv.–févr.) ✅ sur toute la
  fourchette ; clair 14,1–16,6 K pour 12,0 ± 3,0 (au bord haut) ; opaque 2,7–3,6 K pour 6,5 ± 5,9 ✅.
- **Verdict** : ✅ pour la grandeur que lit le moteur (la moyenne du mois) ; l'état clair reste ≈ 3 K trop fort (le résidu de
  MOSAiC, −8 W/m² en ciel clair, n'est pas expliqué). La loi va au code, avec k_s et f_h en jauges.
- **Prochaine étape** : brancher la loi dans la copie : pour la banquise de 60–90°, chaque nœud de l'année (`SAISONS`, Tglace de
  la mer de chaque latitude, épaisseur de Stefan h_i) → I des deux états → moyenne annuelle ; terres et calottes : à sourcer à
  part (IGRA Eureka, Alert, Barrow ; plateau antarctique) ; jugée sur SHEBA par mois puis sur CERES / MSU (cible de zone
  ≈ −1 K, étape 14).
- **À comparer** : pièce froide attendue ≈ +0,5 W/m² d'OLR (étape 14) ; surface polaire à juger sur NSIDC.

## Étape 17 — piste B : la loi à deux états branchée dans la copie ❌ pour la zone (banquise ✅, terres et calotte trop fortes)

- **Temps estimé** : 2 h (fait, 1 h 30).
- **Objectif** : OLR polaire et profil polaire (cible de zone de l'étape 14 : ≈ −1,5 à +1 K).
- **Essai** : `inversionPolaire` : chaque surface des bandes 60–90° (calotte, terre libre, banquise de chaque latitude, eau
  libre), à chacun des 24 nœuds de l'année (`SAISONS.etat`), dans les deux états à l'équilibre de surface ; l'air libre est celui
  dont la surface moyenne des deux états est la surface du nœud ; surface fondante ou eau libre : profil de Held. Banquise :
  conduction g = F_H/(h_i/k_i + h_s/k_s), h_i et h_s ceux du moteur ; terre et calotte : chaleur rendue par le sol sous le cycle de
  la boîte (milieu semi-infini, effusivité des boîtes). Le profil de 60–90° prend T(850) = Ts + I (construction de l'étape 14).
- **Sens de recherche** : froid au sommet, d'après CERES pôles.
- **Modif** (copie) : `physics/physics.js` v2.35.0 (`EARTH.INVERSION_POLAIRE`, sourcé) ; `physics/saisons.js` v2.20.0
  (K_NEIGE_MER 0,30 → 0,40, mesuré) ; `physics/meridien.js` v1.25.0 (`SAISONS.etat`) ; `radiative/calculations.js` v1.39.0
  (`inversionPolaire`, drapeau DIAG `__INV_LOI__`) ; `convergence/calculations_flux.js` (graine : pas d'inversion avant le
  premier méridien ; la première version plantait à la préparation).
- **Épistémo** : forme et constantes mesurées (étape 16) ; TAU_CLAIR / TAU_OPAQUE imposés sans source (printemps, automne).
- **Crédence** : 55 % avant l'essai.
- **Résultat** (à T mesurée ; `m_loi3.out` M1, `zbd_loi3.out` M4 ; décomposition `m_loi2.out`) :

  | bande | surface | part | I de la loi (K) | juge |
  |---|---|---|---|---|
  | sud | calotte | 0,45 | 11,6 | ⚠️ 850 hPa est sous le plateau |
  | sud | mer (glace 74 %) | 0,56 | 4,3 | SHEBA 3,8 annuel ✅ |
  | nord | terre libre | 0,49 | 6,9 | IGRA côtier ≈ 0 ❌ |
  | nord | mer (glace 91 %) | 0,50 | 4,9 | SHEBA 3,8 ✅ (glace du moteur trop étendue ?) |

  Zone : **I = +6,7 K** (Held −4,7). CERES pôles : OLR −3,20 → **+5,82** ; OLR ciel clair −4,18 → **+0,01** ; globe +0,87.
  MSU pôles : LT −3,57 → **+2,81**, MT −1,63 → **+3,45**, TP +4,59 ; Σ12 19,2 → 23,0 K. La chaleur du sol ne change presque rien
  (terre 7,8 → 6,9 K ; calotte 11,7 → 11,6).
- **Verdict** : ❌ pour la zone. Le ciel clair de CERES tombe juste, mais MSU, qui mesure l'air lui-même, le dit trop chaud de
  3 K : le ciel clair juste vient d'un air trop chaud qui compense un autre défaut du ciel clair polaire (vapeur trop basse ?) —
  la remarque de l'utilisateur (« un truc qui va dans l'autre sens ») est confirmée, mais ce n'est pas la loi qui est juste. La
  banquise passe (4,3–4,9 K pour 3,8 à SHEBA) ; l'excès vient des TERRES (6,9 K) et de la CALOTTE (11,6 K). Deux défauts de
  construction : (1) la calotte antarctique est un plateau à ≈ 3 km : une inversion « 850 hPa − surface » n'y a pas de sens, et la
  surface du plateau n'est pas celle de la colonne de la zone ; (2) l'inversion est posée en décalant TOUTE la troposphère libre
  de I − I_held (≈ 11 K), alors qu'une inversion de surface refroidit la surface sous un air libre fixé par le transport.
- **Prochaine étape** : (a) juger les terres sur IGRA intérieur par mois (Eureka, Alert, Barrow, Iakoutsk : T850 − Ts de tous les
  sondages) ; (b) sortir la calotte de la loi (plateau : profil propre, à sourcer sur les sondages du Pôle Sud et de Dôme C) ;
  (c) reconstruire l'insertion : l'air libre reste celui du transport, l'inversion porte sur la couche sous 850 hPa ; (d) la
  pièce d'en face : vapeur et nuages polaires en ciel clair et tous ciels (CERES creLW pôles, AIRS).
- **À comparer** : la loi n'est PAS au lot. Bilan toujours ≈ +1,87 W/m² (étape 12).

## Étape 18 — réglage optimal sur CERES par zone : ce que les jauges rattrapent, et où elles butent

- **Temps estimé** : 1 h 15 (matrice sur la copie 2 × 8 min en parallèle M1 / M4, ajustement borné 5 min, vérification par
  un vrai calcul 10 min, fiche 15 min).
- **Objectif** : chiffrer l'erreur CERES qui reste quand les paramètres incertains sont à leur MEILLEUR point dans leurs
  fourchettes publiées ; lire quels paramètres collent à une borne (= pièce de physique manquante, décision du 16 décembre) et
  quelles cases de zone restent hors d'atteinte. Ce n'est pas un calage de température : la cible est la mesure CERES à T mesurée.
- **Essai** : matrice de sensibilité recalculée sur la copie `_api_r213/` (r212 + r213 jusqu'à l'étape 12, sans la loi
  d'inversion de l'étape 17, refusée) : les 20 jauges à 0 % et 100 %, plus les trois fourchettes que r213 a ouvertes sans jauge
  (PART_POLAIRE 0,2–0,5 ; montée tropicale mesure HALOE ↔ calcul Rosenlof ; écart du point froid 4,88–8,54 K). Ajustement borné
  par moindres carrés sur les 12 grandeurs (réfléchi et OLR, tous ciels et ciel clair, trois zones), pondérées par l'aire de zone,
  réponse linéaire par morceaux (0 % – réf. – 100 %). Puis un vrai calcul au point trouvé (`zones_ceres.js`, `msu_amsu.js`).
- **Sens de recherche** : les deux (le réglage déplace froid et chaud ensemble) ; d'après l'étape 12 le reste est polaire
  (OLR −3,20, réfléchi clair +5,18 W/m²) et le réfléchi de 30–60° (−2,14).
- **Modif** : aucune dans le moteur ; sonde `_sondes/r213_tropopause_zones/matrice_r213.js`, ajustement `ajuste_ceres.py`.
- **Épistémo** : les jauges sont des fourchettes MESURÉES ou déclarées, l'ajustement ne crée aucun paramètre ; la réponse
  linéaire par morceaux est une approximation (vérifiée par le vrai calcul). MSU n'entre pas dans l'ajustement : il juge après.
- **Crédence** : 70 % que le réglage optimal laisse les pôles hors d'atteinte (aucune jauge ne porte l'OLR clair polaire, r201a).
- **Résultat** (à T mesurée 14,26 °C ; matrice `matrice_r213_0.out` M1 + `_1.out` M4, références identiques ; ajustement
  `ajuste_ceres.py` → `ajuste_ceres.out` / `.json` ; vrai calcul au point A `zbd_A.out` M4, `m_A.out` M4) :
  - référence = jauges de la copie, PART_POLAIRE 0,35 (son défaut ; l'étape 12 était à 0,5) : écart à CERES du bilan **+1,12** W/m²,
    écart quadratique par zone (pondéré par l'aire) 3,76 W/m² ;
  - **A (pondéré par l'aire), vrai calcul** : écart du bilan **+1,12 → +0,10** W/m² ; prédiction linéaire confirmée à ≤ 0,3 W/m² ;
    moteur − CERES (W/m²) :

    | zone | réfléchi | réfléchi clair | OLR | OLR clair |
    |---|---|---|---|---|
    | tropiques | +0,74 → **+1,46** | −1,44 → −0,37 | +0,09 → −0,42 | −0,35 → −0,16 |
    | 30–60° | −2,07 → **−1,66** | −0,80 → −0,39 | +0,15 → **+1,14** | −1,16 → +0,12 |
    | 60–90° | −1,52 → **−2,18** | +5,31 → **+4,19** | −4,67 → −1,03 | −5,07 → **−2,32** |
    | globe | −0,17 | +0,23 | +0,07 | −0,35 |

  - B (zones égales, prédiction) : écart du bilan −0,45, quadratique 2,86 : même diagnostic, autres bornes ;
  - **11 paramètres sur 23 en borne** dans A (10 : LWP_MER est sans effet dans la copie, correction du 21 déc.) : R_EFF_PLUIE 0, LWP_MER 100, K_MER 100, F_POLAIRE_MER 100, 🪩🍰❄️ 100,
    PART_POLAIRE 100 (0,5), ECART_PF 100 (8,54 K), LAMBDA_HUMIDE 0, SIGMA_INTERFACE 0 (+ CDNC_OCEAN, MW_P_RESIDU, W_CALCUL déjà
    en borne à la référence) ; déplacés sans borne : H_CATABATIQUE 40 → 4, 🪩🍰🌳 74 → 15, T_ENCLUME 2,5 → 38, SULFATE 51 → 84 ;
  - **MSU (test direct de l'air) se dégrade** : Σ12 |écart| 21,3 (réf., `m_w35.out`) → **23,1 K** ; 30–60° MT −0,62 → +2,13,
    TP +2,16 → +3,86 ; pôles LT −4,53 → −1,79 ✅, MT −3,37 → +0,33 ✅, TP −1,24 → +4,23, LS −2,43 → +3,41 ; tropiques LS −2,48 → −1,32.
- **Verdict** : ❌ comme réglage, ✅ comme diagnostic. Les jauges ferment le bilan global (+0,10 W/m²) mais en DÉPLAÇANT la
  compensation : l'OLR des pôles et de 30–60° est rattrapé par un air trop chaud au-dessus de 500 hPa (profil : LAMBDA_HUMIDE et
  SIGMA_INTERFACE en borne, stratosphère polaire +3,4 K), que MSU réfute ; l'écart quadratique par zone ne descend que de 3,76 à
  2,6 W/m². Hors d'atteinte de toute jauge : **réfléchi de ciel clair polaire +4,2** (surface polaire trop brillante, 🪩🍰❄️ déjà
  en borne), **OLR clair polaire −2,3**, réfléchi de 30–60° −1,7 et tropical +1,5 (nuages ; ⚠️ correction du 21 déc. : LWP_MER n'a AUCUN effet dans la copie, sa colonne de matrice est nulle —
  sa « borne » ne veut rien dire). Ce sont les pièces de physique manquantes ; le réglage A n'est pas posé (règle 4). ECHECS : une ligne.
- **Prochaine étape** : (a) ajustement CERES + MSU ensemble (la sonde de matrice lit aussi les canaux MSU : 2 × 8 min), pour
  savoir ce qui reste quand l'air est tenu par sa mesure ; (b) l'albédo de ciel clair polaire (+4,2 W/m²) : neige et banquise
  au soleil contre CERES clair par bande et NSIDC/CLARA-A3 — le plus gros résidu, et aucune jauge ne le porte.
- **À comparer** : écart du bilan à CERES +1,12 W/m² (référence) ; la pièce suivante doit être jugée à air tenu par MSU.

## Étape 19 — réglage optimal sur CERES ET MSU : l'erreur qui reste quand l'air est tenu par sa mesure

- **Temps estimé** : 1 h (sonde 10 min, matrice 2 × 9 min M1 / M4, ajustement 5 min, vrai calcul 10 min, fiche 15 min).
- **Objectif** : l'étape 18 a fermé le bilan en réchauffant l'air (MSU Σ12 21,3 → 23,1 K) ; ici le réglage doit tenir CERES par
  zone ET les températures de brillance MSU/AMSU par zone ; ce qui reste alors est la vraie pièce manquante.
- **Essai** : même matrice (20 jauges + 3 fourchettes de r213, copie `_api_r213/`), chaque cas lisant aussi LT, MT, TP, LS par
  zone (construction de `msu_bd.js`) ; ajustement borné sur 12 grandeurs CERES (W/m²) + 12 MSU (K), pondérées par l'aire de zone,
  chacune divisée par son incertitude : CERES 1 W/m² par zone (EBAF, ordre de grandeur du biais zonal), MSU 1,5 K (précision de
  la méthode des poids, contrôlée sur CIRA-86) ; TP 3 K (2,3 à 3,5 K de précision).
- **Sens de recherche** : les deux ; d'après l'étape 18, l'air de 30–60° et la haute atmosphère polaire ne doivent plus se
  réchauffer, donc l'OLR polaire et le réfléchi clair polaire devraient rester hors d'atteinte.
- **Modif** : aucune dans le moteur ; sonde `matrice_r213_msu.js`, ajustement `ajuste_ceres_msu.py`.
- **Épistémo** : les incertitudes ci-dessus sont des CHOIX de pondération (déclarés), pas des mesures d'erreur ; le résultat
  se lit aussi à poids MSU × 0,5 et × 2 pour voir s'il en dépend.
- **Crédence** : 75 % que l'albédo de ciel clair polaire (+4 W/m²) reste le premier résidu.
- **Résultat** (à T mesurée ; matrice `matrice_r213_msu_0.out` M1 + `_1.out` M4 ; `ajuste_ceres_msu.py` → `.out` / `.json` ;
  vrai calcul au point « MSU × 1 » `zbd_J.out` M4, `m_J.out` M1 ; référence MSU `m_w35.out`, même sonde) :
  - **vrai calcul** : écart du bilan à CERES **+1,12 → +0,09 W/m²** ; CERES quadratique par zone 3,76 → 2,70 W/m² (2,64 à l'étape 18,
    CERES seul) ; **MSU Σ12 21,3 → 19,9 K** (23,1 à l'étape 18) ; prédiction de la matrice confirmée à ≤ 0,3 W/m² et ≤ 0,5 K ;
  - moteur − mesure au point trouvé :

    | zone | réfléchi | réfl. clair | OLR | OLR clair | LT | MT | TP | LS |
    |---|---|---|---|---|---|---|---|---|
    | tropiques | +1,64 | −0,33 | −0,05 | +0,01 | −0,83 | +0,36 | +2,53 | −1,46 |
    | 30–60° | −1,64 | −0,42 | +0,73 | −0,28 | +0,40 | +1,31 | **+2,94** | −0,86 |
    | 60–90° | −2,50 | **+4,13** | −1,61 | **−2,63** | **−2,52** | −0,47 | **+3,33** | **+2,88** |

  - stable sous les trois pondérations (MSU × 0,5 / 1 / 2 : CERES 2,66 / 2,70 / 2,78 W/m², MSU Σ12 20,7 / 19,7 / 18,4 K, mêmes
    résidus à ±0,4) ;
  - **en borne dans les trois** : ECART_PF 100 (8,54 K), F_POLAIRE_MER 100, 🪩🍰❄️ 100, H2O_SURFACE_RH 0, SIGMA_INTERFACE 0,
    LAMBDA_HUMIDE 0 (+ CDNC_OCEAN, MW_P_RESIDU, W_CALCUL déjà en borne à la référence) ; K_MER 88–100, PART_POLAIRE 0,46–0,5 ;
    (LWP_MER y bouge de 34 à 61 sans effet : jauge morte dans la copie, correction du 21 déc.) ; déplacés : 🪩🍰🌳 74 → 14–16, H_CATABATIQUE 40 → 2 (sauf MSU × 2), SULFATE 51 → 6 (MSU × 1) ou 67 (× 2) : mal contraints.
- **Verdict** : ✅ diagnostic, réglage non posé (règle 4 ; neuf paramètres en borne = physique manquante). À air tenu par MSU, les
  jauges ferment encore le bilan global (+0,09 W/m²) sans dégrader MSU, mais pas les zones. Ce qui reste, et qu'aucune
  pondération ne déplace : **(1) 60–90° en ciel clair : réfléchi +4,1, OLR −2,6 W/m², basse troposphère −2,5 K** — une surface
  polaire trop brillante ET trop froide sous un air trop froid : trop de neige ou de glace, ou trop peu de chaleur apportée
  aux pôles (transport, METHODE § 3) ; **(2) TP trop chaud de 2,5 à 3,3 K partout, stratosphère polaire +2,9 K** : la
  troposphère haute et la tropopause chaudes servent à rendre l'OLR que la surface polaire ne donne pas (PART_POLAIRE et
  point froid poussés au bout) ; **(3) réfléchi tous ciels tropical +1,6 et de 30–60° −1,7** : nuages, en sens opposés.
  Crédence de (1) comme premier résidu : confirmée (75 % → 85 %).
- **Prochaine étape** : (1) contre NSIDC (étendue de banquise par mois) et CLARA-A3 / CERES clair (albédo de surface 60–90°) sur
  le même état : surface trop englacée ou trop brillante à couverture juste ? Le résultat dit si la pièce est l'albédo de la
  neige et de la glace, ou le transport vers les pôles.
- **À comparer** : la pièce polaire doit être CHAUDE en surface polaire (−2,5 K de LT) et froide au sommet (+2,6 W/m² d'OLR clair
  à rendre) : elle rendrait la stratosphère et le point froid à leurs valeurs mesurées.

## Étape 20 — report du lot r212 + r213 dans le dépôt, meilleur réglage CERES + MSU sur 📡

- **Temps estimé** : 3 h (report 20 min, contre-vérification en parallèle, orange 47 min et états 47 min en parallèle M4 / M1,
  magenta, état de 2025, fin d'orange et branches de 📡, docs).
- **Objectif** : demande de l'utilisateur (« mets déjà tout au mieux du mieux ; si les bary changent, change le bouton CERES ») :
  le moteur le moins compensé qu'on ait dans le dépôt, et le réglage qui colle le mieux à CERES et MSU sur le bouton 📡.
- **Essai** : `_api_r214/` = `_api_r213/` SANS l'étape 17 (inversion polaire refusée : `inversionPolaire`,
  `EARTH.INVERSION_POLAIRE`, `SAISONS.etat`) et sans les drapeaux de diagnostic (`__POINTFROID__`, `__XVS_FORCE__`,
  `__DIAG_STRATO__`, `__WCALCUL__`, `__INV_*`). Lot = r212 (nuages bas et moyens par zone, Rayleigh) + r213 étapes 4–6, 8, 12
  (Brewer-Dobson par zone et par niveau, proche IR de la stratosphère, point froid tropical, chauffage par l'insolation de la zone)
  + K_NEIGE_MER 0,40 (mesure MOSAiC, étape 16). 📡 = l'ajustement CERES + MSU des 20 JAUGES SEULES (les trois fourchettes de r213
  tenues à leurs valeurs déclarées : PART_POLAIRE 0,35, ECART_K 5,65, montée mesurée) ; le défaut 📐 ne change pas.
- **Sens de recherche** : le lot est chaud de ≈ +1,1 W/m² (étape 19) ; 📡 le ferme par les jauges (règle 4 : c'est un réglage,
  pas de la physique ; neuf jauges en borne, déclarées).
- **Modif** : fichiers de `_api_r214/` reportés dans `API_BILAN/` ; `config/matrice_sensibilite.js` refait sur ce moteur ;
  `demo/js/acp_jauges.js` (📡) ; orange, états, magenta, état de 2025, courbes de 📡 refaits (règle 9).
- **Épistémo** : choix déclaré : les trois fourchettes de r213 restent à leur valeur centrale ou mesurée, parce que l'ajustement les
  pousse en borne (ECART_K 8,54) et réchauffe la stratosphère polaire de 3 K (étape 19) ; sans elles, MSU est meilleur.
- **Crédence** : 70 % que l'orange aux jauges par défaut sorte plus chaude que l'actuelle (lot chaud de +1,1 W/m²).
- **Résultat** :
  - nettoyage neutre : `zbd_neutre_r213.out` / `zbd_neutre_r214.out`, écart maximal 0 ;
  - ajustement jauges seules (`ajuste_ceres_msu_jauges.out`), vrai calcul `zbd_K.out` (M4) / `m_K.out` (M1) : écart du bilan à
    CERES **+1,12 → +0,18 W/m²** ; MSU Σ12 21,3 → **20,3 K** (prédit 19,2) ; moteur − mesure :

    | zone | réfléchi | réfl. clair | OLR | OLR clair | LT | MT | TP | LS |
    |---|---|---|---|---|---|---|---|---|
    | tropiques | +1,71 | −0,29 | −0,16 | −0,51 | −0,84 | +0,24 | +2,17 | −2,41 |
    | 30–60° | −1,53 | −0,43 | +1,05 | −0,39 | +0,76 | +1,72 | +3,45 | −0,58 |
    | 60–90° | −2,74 | +4,00 | −3,08 | −3,85 | −3,36 | −2,26 | −0,26 | −2,25 |

    en borne : R_EFF_PLUIE 0, K_MER 100, F_POLAIRE_MER 100, R_EFF_GLACE 100, 🪩🍰❄️ 100, H2O_SURFACE_RH 0, SIGMA_INTERFACE 0,
    LAMBDA_HUMIDE 0 (+ CDNC_OCEAN 0, MW_P_RESIDU 0 à la référence) ;
  - **report essayé puis RETIRÉ du dépôt** (le dépôt n'a jamais été commité avec) : la chaîne des états plante à ⚫ (proche IR de la
    stratosphère, rapport de mélange 0/0 sans air : corrigé, v1.38.1 de la copie) ; puis un clic par époque (`test_ep_a.out` M1,
    `test_ep_b.out` M4) : **🔥, ⛄ et 🏂 plantent** dans `regimeMer` (lot r212, `radiative/solaire.js`) : « eau 0,0377 kg/m² sous la
    part mince et les seuils », w̄ = −2 à −9·10¹⁰. La loi impose À TOUTE ÉPOQUE l'eau et le τ des nuages bas marins mesurés en 2010
    (Cloud_cci, GOCCP) : c'est une table du présent, pas une loi climatique (règle 14 : une loi vaut à toute époque ou déclare son
    domaine). Les autres époques passent ; clic frise de 📱 à 15,51 °C (dépôt 📐 : 14,3).
  - **contre-vérification** (second lecteur, 21 déc.) : « pas encore ». Bloquant : `partMerZones` (`physics/meridien.js`) met la
    part de mer par zone en cache sur l'âge seul, or avant 540 Ma la terre émergée vient de 🍰🗻🌊 de l'époque (⚫ 0 → 🔥 1 → 🦠 0,85) :
    lecture de l'époque précédente au même âge. À corriger : **LWP_MER est une jauge MORTE dans le lot** (sa colonne de matrice
    est nulle) mais toujours dans `fine_tuning_bounds.js` et `initDATA.js` — **les étapes 18 et 19 l'ont comptée « en borne » à
    tort** ; doc du lot (equation, épistémè) non reportée ; point froid saturé à la tropopause du moteur (≈ 147 hPa) quand l'écart
    5,65 K est mesuré à 100 hPa (facteur 1,47 sur la vapeur, choix non déclaré) ; K_NEIGE_MER 0,40 sans test direct propre (et
    source 0,39) ; PART_POLAIRE 0,35 alors que le test direct de l'étape 12 n'a passé qu'à 0,5 ; en-tête v1.37.0 qui cite
    l'étape 7 au lieu de 8 ; `W_PROFIL_CALCUL` et `tMoyenZones` inutilisés ; doublons (`0.0224140`, masse des couches).
  - **📡 sur le moteur du DÉPÔT** (à défaut du lot) : matrice CERES + MSU du dépôt (`matrice_depot_msu_0/1.out`), ajustement des 20
    jauges avec le bilan global tenu à CERES (`ajuste_depot_bilan.out`), vrai calcul `zbd_D.out` (M4) / `m_D.out` (M1) :

    | 📡 | écart du bilan à CERES | CERES quadratique par zone | MSU Σ12 |
    |---|---|---|---|
    | avant (98/55/36/36/54/58) | −1,53 W/m² (matrice) | 7,11 | 45,7 K |
    | après (100/55/40/31/51/55) | **+0,03** (vrai calcul) | **6,1** | 46,4 K |

    moteur − CERES (W/m²) après : tropiques réfléchi +5,87, OLR −2,43 ; 30–60° réfléchi −3,99 ; pôles réfléchi clair +4,62, OLR
    clair −3,26 ; MSU LS −11,2 (30–60°) et −13,3 K (pôles) : le dépôt n'a pas la stratosphère par zone. **14 jauges en borne.**
    Sans tenir le bilan, l'ajustement le dépasse (+1,39 W/m², `ajuste_depot_msu.out`).
  - **chaîne de 📡 depuis 🦣** (`fin_ceres_d.json` M4, magenta `frise_ceres_d.json` M1, branches `branches_ceres_d.out` M4) :
    1750 / 1875 / 1950 / 1975 / 2000 / 2025 = 14,82 / 14,99 / 14,99 / 15,06 / **15,66 / 16,51 °C** (ancien 📡 : 12,96 / 13,10 / 13,09 /
    13,15 / 13,85 / 14,80) : **+1,8 K**, 2000 à +1,4 K au-dessus de la mesure. Magenta 🦣 15,06, 🛖 14,25, 🚂 14,81, 📱 15,17 ;
    2300 : 🌐 17,26, 🌈 18,34, 🏡 19,69, ⛽ 23,36, 🛢 25,31 °C. Lecture : à bilan fermé sur CERES à T mesurée, le climat libre est
    trop chaud : le moteur garde trop peu des +0,8 W/m² que la Terre stocke (océan) ou répond trop fort ; l'ancien 📡 tenait 2000
    PAR un bilan à −1,5 W/m², c'est-à-dire par compensation. Ce n'est pas une pièce à cacher par une jauge (règle 4).
- **Verdict** : ❌ pour le lot (il ne passe pas toutes les époques ; contre-vérification négative) ; il reste dans `_api_r214/`,
  au registre, avec ses corrections dues. ✅ pour 📡 du dépôt comme meilleur accord CERES à bilan fermé (MSU égal), posé dans
  `demo/js/acp_jauges.js` — mais sa chaîne sort 1,4 K trop chaude en 2000 : la compensation est passée du sommet à la chaleur
  stockée ; défaut 📐 inchangé ; orange, états et magenta de 📐 inchangés (règle 9 : seule la fin d'orange de 📡 est
  refaite).
- **Prochaine étape** : (0) mesurer la chaleur que la chaîne de 📡 stocke en 2000 contre +0,8 W/m² (CERES, Argo) : c'est là que va
  la compensation ; puis remettre le lot en état de passer toutes les époques : (1) une loi CLIMATIQUE des régimes de nuages bas
  marins (la part mince et l'eau comme fonctions du climat de la zone, la mesure de 2010 n'en étant qu'un point de contrôle) ou un
  domaine déclaré avec sa source ; (2) les corrections de la contre-vérification (cache de `partMerZones`, LWP_MER retiré des
  jauges, pression du point froid, PART_POLAIRE en jauge, doc) ; (3) un clic par époque (`test_epoques.js`) AVANT toute chaîne.
- **À comparer** : la surface polaire en ciel clair reste le premier résidu dans le lot comme dans le dépôt (réfléchi clair
  +4 à +4,6 W/m², OLR clair −2,6 à −3,3).

## Étape 21 — pourquoi la chaîne du nouveau 📡 sort 1,4 K trop chaude : chaleur stockée, état de chaîne, pente du bilan

- **Temps estimé** : 45 min (fait).
- **Objectif** : savoir où passe la compensation quand 📡 ferme le bilan sur CERES (étape 20 : 2000 à 15,66 °C pour 14,26 mesurés).
- **Essai** : (1) flux vers l'océan de chaque chaîne (champ `ocean` des points de `fin_chaine.py`) ; (2) bilan par zone à T mesurée
  dans l'ÉTAT DE LA CHAÎNE de 2000 (reprise de `departs` 📱 + clic d'arrivée, `zbd_chaine_<ancien|nouveau>.js`), contre l'état
  de la frise ; (3) même chose à T mesurée + 1 K : pente du bilan λ (atmosphère, nuages, neige et banquise refaits ; calottes et
  océan profond tenus).
- **Sens de recherche** : —(diagnostic).
- **Modif** : aucune ; sondes et sorties dans `_sondes/r213_tropopause_zones/`.
- **Épistémo** : λ ainsi mesuré est la réponse rapide (sans calottes ni océan profond) ; la mesure de λ est un produit d'analyse
  (CERES contre température, effet de motif) : référence ≤ 40 %, pas un juge.
- **Crédence** : —
- **Résultat** :
  - **chaleur stockée** (W/m², vers l'océan, 2000 / 2025) : 📐 0,70 / 1,26 ; ancien 📡 0,73 / 1,34 ; nouveau 📡 **0,64 / 1,20** :
    tous dans la bande mesurée 0,56–1,25 (critère de la page) → **ce n'est PAS le stockage** ;
  - **état de chaîne contre état de frise**, à T mesurée (nouveau 📡) : bilan − CERES +0,04 (`zbd_chaine_nouveau.out`) contre +0,03
    (`zbd_D.out`), mêmes zones à 0,02 près ; ancien 📡 −1,57 (`zbd_chaine_ancien.out`) → l'état de la chaîne n'y est pour rien ;
  - **pente du bilan** (W/m² par K, `zbd_chaine_*_p1.out`) :

    | 📡 | tropiques | 30–60° | 60–90° | globe | dont ciel clair polaire, solaire |
    |---|---|---|---|---|---|
    | ancien | 1,01 | 0,80 | 0,22 | **0,82** | −3,44 |
    | nouveau | 0,94 | 0,72 | 0,25 | **0,77** | −3,19 |

  - lecture : les deux 📡 diffèrent de 1,6 W/m² à T mesurée ; 1,6 / 0,8 ≈ 2,0 K pour +1,8 K entre leurs chaînes : **l'écart vient de
    la jauge de bilan, passée à travers un λ inchangé**. Mais les deux chaînes sont ≈ 1,3 K plus chaudes que ce que donne λ seul
    (nouveau : +0,86 à T mesurée → +0,64 stocké → 14,5 °C attendus, 15,66 obtenus ; ancien : −0,75 → +0,73 → 12,4 attendus, 13,85
    obtenus).
- **Verdict** : ✅ diagnostic. Le dépôt tient 2000 par DEUX erreurs opposées : un bilan au sommet trop froid de ≈ 1,6 W/m² (ancien 📡)
  et une chaîne qui arrive ≈ 1,3 K plus chaude que sa propre pente ne le dit. Fermer le bilan sur CERES (nouveau 📡) laisse voir la
  seconde. λ ≈ 0,8 (sensibilité rapide ≈ 3,7 / 0,8 ≈ 4,6 K pour un doublement) est faible ; aux pôles 0,22–0,25 : la neige et la
  banquise au soleil y portent −3,2 à −3,4 W/m²/K, à juger sur NSIDC et l'albédo clair de CERES (même pièce que le réfléchi clair
  polaire +4,6 W/m², étapes 19–20).
- **Prochaine étape** : (1) d'où viennent les ≈ 1,3 K de la chaîne : la pente à +1 K tient calottes et océan profond ; refaire la
  pente à −1 K et +2 K (non-linéarité) et sur l'état de 1750 (déjà +1,86 K entre les deux 📡 sans stockage) ; (2) la rétroaction
  de la neige et de la banquise contre NSIDC (étendue par K de réchauffement, 1979–2024) et CERES ciel clair polaire.
- **À comparer** : la pièce polaire (surface trop brillante en ciel clair) touche à la fois le niveau (+4,6 W/m²) et la pente
  (−3,2 W/m²/K) : la corriger change les deux.

## Étape 22 — les ≈ 1,3 K de la chaîne : la grille spectrale (DÉJÀ VU)

- **Temps estimé** : 5 min (lecture ; les sondes lancées ont été arrêtées).
- **Objectif** : l'origine des ≈ 1,3 K de l'étape 21.
- **Résultat** : déjà établi (`ECHECS.md` l. 393 r196j, l. 78, l. 207 ; commit 42aa71e) : à 2 000 points spectraux, la grille de la
  chaîne (`config/configTimeline.js` maxSpectralBinsConvergence), l'OLR est ≈ 1,3 W/m² plus bas qu'à ≥ 6 000 points ; 📱 −1,41 K
  à 6 000 points. Les sondes, la matrice et l'ajustement de 📡 (étapes 18–21) tournaient à 10 000 points : 1,3 / λ 0,8 ≈ 1,6 K.
- **Verdict** : les ≈ 1,3 K sont le biais de grille, pas une physique. Le calage de 📡 (étape 20) a été fait à 10 000 points et
  joué à 2 000 : il doit être refait à la grille de la chaîne (matrice et vrai calcul à 2 000 points). La chaîne à 10 000 points
  a été refusée le 12-05 (× 2,7).
- **Prochaine étape** : refaire la matrice CERES + MSU et l'ajustement de 📡 à 2 000 points, puis sa chaîne depuis 🦣.

## Étape 23 — matrice CERES + MSU du dépôt à la grille de la chaîne (2 000 points)

- **Temps estimé** : 15 min (2 × 5 min en parallèle M1 / M4).
- **Objectif** : l'étape 22 a montré que 📡 a été calé à 10 000 points et joué à 2 000 : refaire sa matrice à la grille de la chaîne.
- **Essai** : `matrice_depot_msu.js` de l'étape 20, `window.__POINTS__ = 2000` (2 327 points de grille effectifs), cas pairs sur M1,
  impairs sur M4 ; rien d'autre ne change (même moteur, même référence 📐).
- **Sens de recherche** : — (mesure de la sensibilité à la grille de la chaîne).
- **Modif** : aucune dans le moteur ; `_sondes/r213_tropopause_zones/g2000/matrice_depot_msu_0/1.js`.
- **Épistémo** : la grille de 2 000 points est un CHOIX de coût (la chaîne à 10 000 a été refusée le 12-05, × 2,7) ; son biais
  (OLR ≈ 1 W/m² plus bas) est connu et n'est pas resondé (`ECHECS.md` r196j) ; le calage doit se faire sur la grille où il est joué.
- **Crédence** : 90 % que seule l'infrarouge bouge.
- **Résultat** (`g2000/matrice_depot_msu_0.out` M1, `_1.out` M4 ; références M1 / M4 identiques au dernier chiffre) : à la référence
  📐, 2 000 − 10 000 points : réfléchi 0,00 dans les trois zones ; OLR −0,78 (tropiques), −0,95 (30–60°), −1,01 (pôles), OLR clair
  −0,69 / −0,98 / −1,15 W/m² ; colonne unique −0,88. Bilan − CERES de 📐 : −1,63 (10 000) → **−0,75 W/m² (2 000)**.
- **Verdict** : ✅ la matrice tient ; seul l'infrarouge bouge, d'≈ 0,9 W/m² en moyenne, ce qui fait l'écart de chaîne de l'étape 21.
- **Prochaine étape** : ajustement borné sur cette matrice, bilan tenu à CERES.
- **À comparer** : l'écart de bilan de 📐 change de +0,88 W/m² entre les deux grilles ; 📡 doit rendre à peu près autant.

## Étape 24 — ajustement borné CERES + MSU, bilan global tenu à CERES, à 2 000 points

- **Temps estimé** : 10 min.
- **Objectif** : les jauges de 📡 sur la matrice de l'étape 23, même critère qu'à l'étape 20.
- **Essai** : `ajuste_ceres_msu.py` v1.3.0, `MATRICE=g2000/matrice_depot_msu`, `BILAN=1` (pénalité qui tient le bilan global à
  CERES ; l'étape 20 l'avait fait hors fichier : refait à 10 000 points, il redonne 6,15 W/m² et les mêmes bornes que
  `ajuste_depot_bilan.out`, à LWP_MER près, direction plate).
- **Sens de recherche** : le bilan se referme par le côté froid (≈ 0,9 W/m² de moins qu'à 10 000 points).
- **Modif** : aucune dans le moteur ; `g2000/ajuste_depot_bilan.out`, `ajuste_depot_msu.out` (sans tenir le bilan),
  `ajuste_depot_msu_bilan.json`, `jauges_ceres_g2000.json`.
- **Épistémo** : réglage, pas physique (règle 4) ; la cible est CERES et MSU à T mesurée, jamais une température.
- **Crédence** : —
- **Résultat** (prédiction de la matrice) : bilan − CERES 0,00, CERES quadratique par zone 6,90 W/m² (réf. 📐 8,92), MSU Σ12
  45,8 K (réf. 55,9). Sans tenir le bilan : +2,12 W/m² (6,46 ; 46,1). **12 jauges en borne** (14 à 10 000 points) : LAT_BAROCLINE 0,
  R_EFF_GLACE 100, F_ADIABATIQUE_CONTINENT 100, R_EFF_PLUIE 100, 🪩🍰🌳❄️ 0, H2O_SURFACE_RH 0, SIGMA_INTERFACE 0, LAMBDA_HUMIDE 0,
  T_ENCLUME 0, MW_P_RESIDU 0 (+ CDNC_OCEAN 1,4) ; sortis des bornes : K_MER 100 → 51,8, F_POLAIRE_MER 100 → 56,4, 🪩🍰🌳 100 → 90,7 ;
  LWP_MER 93,8 → 51,5 (jauge morte du lot, sans effet ici aussi : à ne pas lire).
- **Verdict** : ✅ comme réglage de 📡 ; les deux grandes dérives de l'étape 20 (mer et banquise polaire au bout) venaient en partie
  de ce qu'il fallait rendre le +0,9 W/m² de la grille.
- **Prochaine étape** : vrai calcul de contrôle à 2 000 points.
- **À comparer** : la prédiction ci-dessus.

## Étape 25 — vrai calcul de contrôle à 2 000 points

- **Temps estimé** : 10 min.
- **Objectif** : vérifier la prédiction linéaire par morceaux.
- **Essai** : `zones_ceres.js` (M4) et `msu_amsu.js` (M1) aux jauges de l'étape 24, à T mesurée, grille 2 000 (`g2000/controle.py`).
- **Sens de recherche** : —
- **Modif** : `g2000/zbd_E.js/.out`, `m_E.js/.out`, résumé `g2000/bilan_controle.py` → `controle_E.out`.
- **Épistémo** : même sonde que l'étape 20 (refaite sur `zbd_D.out` / `m_D.out`, le résumé rend +0,02 / 6,10 / 46,4).
- **Crédence** : 85 % que la prédiction tienne à 0,3 W/m².
- **Résultat** (`g2000/controle_E.out`) : **bilan − CERES −0,06 W/m²** (prédit 0,00), CERES quadratique par zone 6,88 (6,90), MSU
  Σ12 46,2 K (45,8). Moteur − mesure :

  | zone | réfléchi | réfl. clair | OLR | OLR clair | LT | MT | TP | LS |
  |---|---|---|---|---|---|---|---|---|
  | tropiques | +6,89 | −0,90 | −3,29 | −3,28 | −1,37 | −0,25 | +1,78 | −2,18 |
  | 30–60° | −2,97 | −0,89 | −0,05 | −1,81 | +1,25 | +0,98 | +0,28 | −11,20 |
  | 60–90° | −3,63 | +5,06 | −1,12 | −4,22 | −3,32 | −4,26 | −6,13 | −13,24 |

- **Verdict** : ✅ prédiction tenue à 0,06 W/m² ; c'est le meilleur accord à bilan fermé SUR LA GRILLE DE LA CHAÎNE. Les résidus
  restent ceux de l'étape 20 (réfléchi tropical +6,9, réfléchi clair polaire +5,1, OLR clair −1,8 à −4,2, pas de stratosphère par
  zone dans le dépôt : LS −11 et −13 K) ; écart quadratique 6,9 contre 6,1 à 10 000 points : la grille coûte 0,8 W/m² d'accord.
- **Prochaine étape** : poser sur 📡 et refaire sa chaîne.
- **À comparer** : 2000 de la chaîne de 📡 contre 14,26 °C mesurés.

## Étape 26 — 📡 posé, sa chaîne depuis 🦣, magenta et branches

- **Temps estimé** : 50 min (chaîne ≈ 25 min M4, puis magenta M1 et branches M4 en parallèle).
- **Objectif** : la chaîne de 📡 recalé à 2 000 points ; attendu ≈ 14,3 °C en 2000 (15,66 − 0,88 / 0,8 ≈ 14,6, à ±0,3).
- **Essai** : `JAUGES_CERES` et `CP_CERES` (projection 112,9/52,0/38,0/42,4/57,0/58,1, bornée à 100/52/38/42/57/58) dans
  `demo/js/acp_jauges.js` ; `fin_chaine.py 🦣`, `frise_reglage.py`, `branches_reglages.py 📡 --fin`, `courbes_reglages.py`
  (📐 : fichiers de `_sondes/r210_equaire_52/`).
- **Sens de recherche** : froid (≈ −1 K partout).
- **Modif** : `demo/js/acp_jauges.js` v1.16.0 ; CO2 `static/histoire/courbes_reglages.js`, `scenarios_reglages.js`.
- **Épistémo** : aucun calage sur une température : les jauges viennent de l'étape 24 et ne sont pas retouchées après la chaîne.
- **Crédence** : 70 % que 2000 tombe dans la bande cyan.
- **Résultat** (`g2000/fin_ceres_e.json` M4, magenta `frise_ceres_e.json` M1) : 1750 / 1875 / 1950 / 1975 / 2000 / 2025 =
  13,79 / 13,97 / 13,98 / 14,07 / **14,70 / 15,53 °C** (📡 de l'étape 20 : 14,82 / 14,99 / 14,99 / 15,06 / 15,66 / 16,51) : −0,96 K en
  2000, conforme à 0,88 W/m² / λ 0,8 ≈ 1,1 K. Chaleur stockée 0,69 / 1,21 W/m² (bande 0,56–1,25). Magenta 🦣 14,06, 🛖 13,22,
  🚂 13,78, 📱 14,61. Branches arrêtées par l'utilisateur avant la fin.
- **Verdict** : ✅ la grille est rendue ; ❌ 2000 reste **0,44 K au-dessus de 14,26 °C** (bilan à T mesurée −0,06 W/m², chaleur stockée
  0,69 : λ seul donnerait ≈ 14,2 ; il reste ≈ 0,5 K de « chaîne plus chaude que sa pente », hors grille, étape 21). Décision de
  l'utilisateur (21 déc.) : « il va falloir 14,2 en 2000, donc changer les bary, à moins que tu trouves une dernière modif qui
  refroidit » → étape 28, calage déclaré par les jauges que CERES ne voit pas (étape 27).
- **Prochaine étape** : étape 28.
- **À comparer** : 14,70 contre 14,26 °C.

## Étape 27 — quelles jauges CERES fixe (demande de l'utilisateur : un logo sur les 20 paramètres)

- **Temps estimé** : 15 min.
- **Objectif** : séparer les jauges que CERES + MSU fixent à T mesurée de celles qu'ils ne voient pas ; ce sont ces dernières qui
  peuvent bouger sans défaire l'accord de 📡 (l'utilisateur veut 2000 à 14,2 °C : « changer les bary, à moins que tu trouves une
  dernière modif qui refroidit »).
- **Essai** : au réglage de 📡 (étape 24), chaque jauge seule à ±10 points dans la matrice de l'étape 23 : variation du coût de
  l'ajustement (CERES + MSU, pondéré, sans la pénalité de bilan) et du bilan global ; plus l'effet maximal de chaque colonne.
- **Sens de recherche** : —
- **Modif** : `g2000/figees.py` → `figees.out` ; `demo/js/acp_jauges.js` (LIBRES_CERES), `demo/js/jauges_vue.js` v1.28.0 et
  `demo/css/jauges_vue.css` v1.9.0 (📌 devant le nom des jauges figées).
- **Épistémo** : « libre » veut dire sans effet sur les flux au sommet et sur MSU À T MESURÉE ; ces jauges agissent par l'histoire
  (sulfate de 1850 à 2000, calottes, océan profond, banquise) et changent donc la chaîne, pas le calage.
- **Crédence** : 85 %.
- **Résultat** (`g2000/figees.out`) : colonne nulle (0,00 W/m² et K partout) : SULFATE_CCN_EXPONENT, H_CATABATIQUE_M, VENT_FOND_N_M_S ;
  quasi nulle : K_MER (0,04 au plus ; coût ±0,02), F_POLAIRE_MER (0,35 au plus ; coût ±0,05, bilan ±0,01 W/m²). Les 15 autres
  changent le coût de 0,1 à 3,3 pour 10 points (ou sont tenues en borne par lui) : 📌.
- **Verdict** : ✅ 5 libres, 15 figées. Si la chaîne de 📡 reste au-dessus de 14,26 °C en 2000, c'est par ces cinq qu'un réglage peut
  la descendre sans toucher à l'accord CERES — ce serait un calage sur une température (règle 4), à faire seulement sur décision
  déclarée de l'utilisateur, et à écrire comme tel.
- **Prochaine étape** : chiffrer l'effet sur 2000 de la chaîne de chacune des cinq (clic repris 1975 → 2000), après la chaîne.
- **À comparer** : l'écart de 2000 de la chaîne de 📡 (étape 26).

## Étape 28 — 2000 de 📡 calé sur la mesure (CALAGE DÉCLARÉ, décision de l'utilisateur)

- **Temps estimé** : 1 h 30 (deux chaînes de bornes en parallèle, ajustement, chaîne de vérification, contrôle).
- **Objectif** : décision de l'utilisateur (21 déc.) : « il va falloir 14,2 en 2000, donc changer les bary, à moins que tu trouves
  une dernière modif qui refroidit ». Aucune pièce froide prête au registre (METHODE § 4) : calage sur une température,
  contraire à la règle 4, fait sur décision explicite et écrit comme tel.
- **Essai** : (1) les cinq jauges que CERES ne voit pas (étape 27) à 0 % puis à 100 %, chaînes depuis 🦣 ; (2) ce qu'elles ne
  donnent pas, par l'ajustement de l'étape 24 avec le bilan tenu à CERES − 0,25 W/m² (`DECALAGE=-0.25`, `ajuste_ceres_msu.py`
  v1.4.0) : l'optimiseur choisit les jauges qui coûtent le moins à CERES ; −0,25 vient de la réponse mesurée de la chaîne entre
  les étapes 20 et 26 (0,96 K pour 0,88 W/m²) ; (3) chaîne de vérification et contrôle à T mesurée.
- **Sens de recherche** : froid.
- **Modif** : `demo/js/acp_jauges.js` (JAUGES_CERES, CP_CERES 100/55/43/69/75/65) ; `g2000/jauges_ceres_cale.json`.
- **Épistémo** : 🛠 réglage sur une température, pas de la physique ; ce que le calage cache : ≈ 0,5 K de « chaîne plus chaude que
  sa pente » (étape 21, hors grille), dont l'origine reste à trouver. Le choix 0 % des cinq libres et le décalage de bilan sont
  des choix déclarés.
- **Crédence** : —
- **Résultat** :
  - cinq libres (SULFATE, H_CATABATIQUE, VENT_FOND, K_MER, F_POLAIRE_MER) : 2000 = 14,53 °C à 0 % (`fin_libres0.out`, M4), 14,89
    à 100 % (`fin_libres100.out`, M1), 14,70 au réglage de l'étape 24 : 0,36 K de levier, 0 % côté froid ;
  - ajustement à −0,25 W/m² (`g2000/ajuste_dec-0.25.out`) : CERES quadratique 6,90 → 7,00, MSU 45,8 inchangé ; bougent surtout
    🪩🍰❄️ 73,5 → 71,5, LWP_MER 51,5 → 44,4, 🪩🍰🌍 42,9 → 39,0, CDNC_OCEAN 1,4 → 0 ;
  - contrôle à T mesurée (`g2000/controle_F.out`) : bilan − CERES **−0,33 W/m²**, CERES quadratique 7,01, MSU Σ12 46,3 K ;
  - **chaîne** (`g2000/fin_ceres_cale.json`, M4) : 1750 / 1875 / 1950 / 1975 / 2000 / 2025 = 13,08 / 13,27 / 13,43 / 13,59 /
    **14,27 / 15,10 °C** ; chaleur stockée 0,84 / **1,31 W/m²** (bande 0,56–1,25 : 2025 au-dessus de 0,06) ; magenta et branches :
    magenta (`frise_ceres_cale.json`, M1) 🦣 13,46, 🛖 12,62, 🚂 13,08, 📱 14,44 ; branches (`branches_ceres_cale.out`, M4)
    2300 : 🌐 15,61, 🌈 16,81, 🏡 18,12, ⛽ 21,86, 🛢 23,81 °C.
- **Verdict** : ✅ 2000 à 14,27 °C pour 14,26 mesurés, au prix de 0,33 W/m² de bilan à T mesurée et de 0,1 W/m² d'accord par zone ;
  ❌ comme physique (règle 4) : la compensation est déclarée ici et dans `ECHECS.md`. Chaleur stockée de 2025 juste hors bande.
- **Prochaine étape** : l'origine des ≈ 0,5 K de l'étape 21 (pente à −1 K et +2 K, état de 1750) ; la pièce polaire en ciel clair.
- **À comparer** : bilan à T mesurée −0,33 W/m² contre 0 (CERES).

## Étape 29 — le 🎢 part de l'orange du réglage en cours (remarque de l'utilisateur, 21 déc.)

- **Temps estimé** : 1 h (deux fins de chaîne depuis 🦣, M4 et M1 en parallèle ; deux magentas ; code).
- **Objectif** : l'utilisateur voit le 🎢 de 📱 donner 14,1 °C sous 📐 alors que l'orange de 📐 arrive à 13,84, et son départ de 1975
  sur la cyan au lieu du point orange de 1975 ; il demande si le 🎢 prend 📡.
- **Essai** : lecture de `CO2/static/ui/orange_rejouer.js` et de `static/etats_orange/20.js`.
- **Sens de recherche** : interface (aucune physique).
- **Résultat de la lecture** : le 🎢 ne prend ni 📐 ni 📡. Il remet l'état de 1975 de la chaîne complète du 19 décembre
  (`etats_orange/20.js`, arrivée à 13,61 °C en 1975 ; v80) et joue le clic d'arrivée sous les jauges de l'écran. 1975 vaut 13,19 °C
  dans l'orange de 📐 et 13,59 dans celle de 📡 (`CO2/static/histoire/courbes_reglages.js`) : le départ tombe par hasard à 0,02 K
  de 📡, d'où l'impression ; sous 📐 il part 0,42 K trop haut et l'océan profond porté en rend une partie (14,1 pour 13,84).
- **Modif** : `CO2/scripts/bench_headless/etats_orange_reglages.py` (nouveau) écrit `static/etats_orange/equerre/NN.js`,
  `ceres/NN.js` et `reglages.js` depuis les sorties de `fin_chaine.py` (états d'avant les arrivées dans 🛖, 🚂, 📱) ;
  `static/ui/orange_rejouer.js` v1.4.0 : le 🎢 de ces époques part de l'orange du réglage le plus proche des jauges en cours ;
  `static/ui/loader_panels.js` charge `reglages.js`. La fin de 📐 (`_sondes/r210_equaire_52/fin_pente.json`) était d'avant la
  version 82 (sans les six gaz de l'EESC : l'état planterait à la lecture) : refaite depuis 🦣 (`g2000/fin_pente_v82.json`, M4).
  Question suivante de l'utilisateur : « et les concentrations pour que le magenta tombe sur l'orange ? » : le clic frise de
  l'interface partait lui aussi des états d'arrivée de la chaîne complète (`config/etats_chaine.js`), et les magentas de
  `courbes_reglages.js` n'en remplaçaient que la graine (océan profond, calottes, intérieur restaient ceux de la chaîne complète).
  `fin_chaine.js` v1.2.0 relève l'arrivée entière comme `etats_chaine.js` ; `reglages.js` porte ces arrivées ;
  `static/ui/etats_reglage.js` (nouveau) les pose avant un clic frise (`main.js` v1.3.13) pour le réglage proche ;
  `frise_reglage.py` / `.js` v1.1.0 posent l'arrivée entière ; 📡 refaite aussi (`g2000/fin_ceres_v2.json`, M1).
  Les gaz (CO₂, CH₄…) d'un clic frise sont ceux de l'époque, mesurés, les mêmes pour les deux réglages.
- **Épistémo** : choix déclaré : des jauges retouchées partent de l'orange du réglage le plus proche (somme des écarts en points).
- **Crédence** : —
- **Résultat** :
  - fins refaites identiques aux oranges en place (`g2000/fin_pente_v82.out`, `fin_ceres_v2.out`) : 📐 2000 / 2025 = 13,84 / 14,72 ;
    📡 14,27 / 15,10 °C ; océan profond porté à l'arrivée dans 📱 : 13,15 (📐) et 13,41 °C (📡) ;
  - magenta depuis l'arrivée entière (`g2000/frise_pente_v2.out`, `frise_ceres_v2.out`, M4), avant → après, orange :
    📐 🦣 13,34 → 13,34 (13,34), 🛖 12,45 → 12,44 (12,44), 🚂 12,99 → 12,94 (12,93), 📱 14,19 → **13,96** (13,84) ;
    📡 🦣 13,46 → 13,46, 🛖 12,62 → 12,63, 🚂 13,08 → 13,08, 📱 14,44 → **14,38** (14,27).
- **Verdict** : ✅ 🎢 et clic frise suivent le réglage ; la magenta tombe sur l'orange à 0,01 K près sur 🦣, 🛖, 🚂. Sur 📱 il reste
  +0,12 (📐) et +0,11 K (📡) : le clic frise refait l'équilibre de 2000 depuis l'arrivée au lieu d'enchaîner 1975 → 2000
  (supposition non vérifiée, METHODE § 3 le disait déjà pour 📱). Non vu dans l'interface.
- **Prochaine étape** : celle de l'étape 28.
- **À comparer** : 🎢 de 📱 sous chaque réglage contre l'arrivée de son orange en 2000 (📐 13,84, 📡 14,27).

## Étape 30 — le réglage montré partout (demandes de l'utilisateur, 21 déc.)

- **Temps estimé** : 30 min.
- **Objectif** : dire dans Calculs et dans Histoire quel réglage portent les jauges (📐 Équerre, 📡 CERES, ou modifiées à la
  main), et avoir les boutons 📡 📐 de Tuning aussi dans Histoire. Le 📌 de l'étape 27 est retiré à sa demande (« oublie les
  épingles ») avec `LIBRES_CERES`, qui ne servait qu'à lui.
- **Essai / modif** : `CO2/static/ui/etats_reglage.js` v1.1.0 (`exact()`, `logo()` : 📐, 📡 ou ✋ pour des jauges retouchées) ;
  `journal_calcul.js` v1.3.0 (le logo devant chaque calcul) ; `tuning_fenetre.js` v1.4.0 (Histoire reçoit le réglage exact et le
  proche ; ses boutons cliquent ceux de Tuning) ; `static/histoire/reglage_boutons.js` (nouveau : 📡 CERES, 📐 Équerre, ✋) ;
  Histoire montre l'orange du réglage le plus proche (avant : 📡 pour des jauges retouchées), légende « en continu ✋ 📐 » ;
  `API_BILAN/demo/js/jauges_vue.js` v1.29.0, `jauges_vue.css` v1.10.0, `acp_jauges.js` v1.17.0 (📌 retiré).
- **Épistémo** : interface seule.
- **Résultat** : vérifié dans le navigateur (localhost:8001) : jauges par défaut → 📐 allumé dans Histoire, logo 📐 ; clic 📡 dans
  Histoire → Tuning passe à 📡 (bouton allumé) ; un pas sur LWP_MER → ✋ allumé, orange de 📡 gardée ; clic 📐 → retour à 📐.
- **Suite (même jour)** : l'utilisateur ne voyait pas, sur les 20 paramètres, ce que posent 📡 et 📐. Deux colonnes au bout de la
  grille (essayées, `2461691`) sont coupées dans sa fenêtre plus étroite (tout ce qui suit la fourchette l'est, boutons 📡 📐
  compris) : retirées. Essayé ensuite sous la piste des curseurs (`69f5444`) ; l'utilisateur les veut avant le 🔺 : % de 📡 et de
  📐 en colonnes 7 et 8, juste après le %, pour les composantes et les 20 paramètres, leurs boutons (📡, 📐) au-dessus
  (`jauges_vue.js` v1.30.0, `jauges_vue.css` v1.11.0). Vu dans le navigateur à 900 px de large.
- **Verdict** : ✅.
- **Remarque de l'utilisateur** : « Équerre est trop froid en orange, 13,8 °C en 2000 » ; le 🎢 de 2000 rend bien 13,8 depuis
  l'étape 29. C'est le réglage des pentes minimales, non calé sur 2000 (14,26 mesurés) ; pas de recalage sans décision.

## Étape 31 — quelles jauges pèsent sur 📡 CERES, lesquelles sur 📐 Équerre (question de l'utilisateur, 21 déc.)

- **Temps estimé** : 40 min (20 calculs de pente, M1 et M4 ; matrice sans calcul).
- **Objectif** : « tous les 20 paramètres influencent-ils Équerre et CERES de la même façon ? un écart modifie-t-il l'exactitude
  de CERES et/ou augmente-t-il la pente d'Équerre, ou est-il neutre ? » ; un logo avant le 🔺 et la liste des critères dans
  l'alt2sec ; présence d'influence jugée à partir d'un % minimal (proposition de l'utilisateur).
- **Essai** : (1) CERES : depuis le réglage 📡, chaque jauge seule à ±10 points, coût de l'ajustement (CERES + MSU par zone)
  et bilan global par la matrice à 2 000 points (`_sondes/r213_tropopause_zones/g2000/influence/ceres.py`) ; (2) Équerre :
  depuis le réglage 📐, chaque jauge seule à +10 points (−10 pour 🪩🍰❄️ à 93 %), clic frise 📱 puis ⛽ 2000 → 2025
  (`_sondes/r208_pente/pente.js`), pente et T2000 (`influence/pentes_a.jsonl` M4, `pentes_b.jsonl` M1).
- **Épistémo** : le seuil (0,5 % du critère pour 10 points) est un choix déclaré, réglable (`SEUIL_INFLUENCE_PCT`,
  `demo/js/jauges_vue.js`) ; sous 0,5 % de pente (0,004 K), l'écart est de l'ordre du bruit du solveur. La pente du clic
  frise (0,756 K) n'est pas celle de la chaîne (0,88 K de l'orange de 📐) : c'est la mesure qui a défini 📐 (r208).
- **Résultat** (`demo/js/influence_jauges.js`, engendré par `influence/ecrire_js.py`) :
  - 📡 (coût 84,2 au réglage ; seuil 0,42) : 11 jauges — f_ad terre 3,60, gouttes mer 1,76 (le coût baisse mais le bilan monte
    de 0,35 W/m² : le bilan tenu les fixe), eau mer 1,37, résidu σ₀ 1,37, seuil pluie 1,09, neige 1,08, T enclume 0,94, cristaux
    0,88, sol végétal 0,65, forêt 0,58, latitude barocline 0,56 ;
  - 📐 (pente 0,756 K ; seuil 0,0038 K) : 4 jauges, toutes RAIDISSENT la pente quand elles montent — K_MER (Klein) +0,0072,
    forêt +0,0069, sol végétal +0,0068, sulfate +0,0057 ; elles réchauffent peu 2000 (−0,001 à +0,05 K) : Équerre les veut basses ;
    f_ad terre réchauffe 2000 de 0,27 K mais ne bouge la pente que de −0,003 K ;
  - les deux : sol végétal et forêt ; neutres sur les deux : humidité, λ humide, σ interface, forêt neige, nuages pôles,
    catabatique, vent Summit.
- **Verdict** : ✅ les deux exigences ne se recouvrent presque pas : CERES fixe les nuages (gouttes, eau, f_ad, enclume, glace),
  Équerre ne regarde que quatre jauges, qui touchent la pente sans toucher 2000 ; seules l'albédo des sols (végétal, forêt) sert
  les deux. Logos avant 🔺 et critères dans l'alt2sec, vus dans le navigateur.
- **À comparer** : la pente d'Équerre (0,756 K au clic frise) contre celle de la chaîne (0,88 K) : un écart à comprendre.

## Étape 32 — 📐 retouché par l'utilisateur, par défaut, orange refaite (21 déc.)

- **Temps estimé** : 1 h 15 (fin de chaîne depuis 🦣 sur le M4, puis magenta M4 et branches M1 en parallèle).
- **Objectif** : l'utilisateur pose six jauges NEUTRES sur 📡 et 📐 (étape 31) — λ humide, σ interface, forêt neige 20 % ;
  nuages pôles 90 % ; catabatique, vent Summit 60 % — et demande « mets ça sur équerre, et par défaut, et relance tout le
  orange à partir de 1750 manège ».
- **Modif** : `demo/js/acp_jauges.js` JAUGES_PENTE et `data/initDATA.js` baryByGroup ; jauges `g2000/jauges_pente_v2.json` ;
  `fin_chaine.py 🦣` (`g2000/fin_pente_v3.json`, M4), `etats_orange_reglages.py` (🎢 de 🛖 🚂 📱), `frise_reglage.py`
  (`g2000/frise_pente_v3.json`, M4), `branches_reglages.py 📐 --fin` (M1), `courbes_reglages.py`. Pas d'ETAT_VERSION : un état
  gardé dans un navigateur garde ses jauges ; le bouton 📐 pose les nouvelles.
- **Épistémo** : choix de l'utilisateur (jauges sans effet mesurable sur les deux critères) ; pas un calage.
- **Résultat** (orange 1750 / 1875 / 1950 / 1975 / 2000 / 2025, `g2000/fin_pente_v3.out`) : 13,08 / 13,26 / 13,27 / 13,34 / 14,00 /
  14,86 °C (avant 12,93 / 13,11 / 13,11 / 13,19 / 13,84 / 14,72) : +0,15 K partout, pente 2000 → 2025 0,86 K (0,88). Magenta
  🦣 13,49, 🛖 12,56, 🚂 13,08, 📱 14,11. Branches 2300 : 🌐 15,59, 🌈 16,79, 🏡 18,12, ⛽ 21,73, 🛢 23,63 °C.
- **Verdict** : ✅ installé. Les six jauges « neutres » au clic frise de 📱 (étape 31 : < 0,02 K chacune pour 10 points) réchauffent
  ensemble la chaîne de 0,15 K : la chaîne porte l'océan profond et les calottes (règle 8 : le clic ne rend qu'une part de l'effet).
- **À comparer** : 2000 à 14,00 contre 14,2 mesuré (cyan 14,16).

## Étape 33 — 📐 v3 par défaut, procédure complète refaite (21 déc.)

- **Temps estimé** : 2 h 30 (orange complète depuis ⚫ ≈ 1 h sur le M4, états d'époque ≈ 47 min, magenta, 2025, fin 📐, 🎢, branches).
- **Objectif** : l'utilisateur retouche les six jauges neutres — λ humide, σ interface, forêt neige 60 % ; nuages pôles 100 % ;
  catabatique, vent Summit 85 % — « voilà équerre, et par défaut », puis « lance la procédure pour recalculer toute la orange, et
  toute la magenta et la suite pour l'équerre » (METHODE § 4.3).
- **Modif** : `demo/js/acp_jauges.js` JAUGES_PENTE, `data/initDATA.js` baryByGroup, ETAT_VERSION 83 (`CO2/static/ui/embarque.js`) ;
  `courbe_modele.py clics` (orange depuis ⚫, `g2000/orange_v83.out`), `run.py sondes/controles.js` (`g2000/controles_v83.out`),
  `etats_chaine.py` (`config/etats_chaine.js`, `CO2/static/etats_orange/`), `etat_2025.py`, `courbe_modele.py frise`,
  `fin_chaine.py 🦣` (`g2000/fin_pente_v4.json`), `frise_reglage.py`, `branches_reglages.py 📐`, `etats_orange_reglages.py`,
  `courbes_reglages.py`.
- **Épistémo** : choix de l'utilisateur sur des jauges sans effet mesurable aux deux critères ; pas un calage.
- **Résultat** :
  - orange depuis ⚫ (`_logs/courbe_clics.tsv`) 1750 / 1875 / 1950 / 1975 / 2000 / 2025 = 13,44 / 13,62 / 13,62 / 13,70 / 14,33 /
    15,15 °C ; critère de page score 6,68, décalage −0,11 K, 13 clics hors bande sur 140 (`CO2/static/histoire/critere_modele.js`) ;
  - la fin reprise depuis le nouveau 🦣 (`g2000/fin_pente_v4.out`) rend les mêmes valeurs que l'orange complète ; l'étape 32
    (20 / 90 / 60, depuis le 🦣 des jauges d'avant) donnait 13,08 … 14,86 : +0,36 K entre les deux, part des jauges et part du 🦣
    non séparées (l'essai depuis l'ancien 🦣 aux jauges v3 a été arrêté) ;
  - contrôles à T mesurée, moteur − CERES (`g2000/controles_v83.out`) : OLR −3,94, réfléchi +4,33, OLR clair −3,59, réfléchi clair −0,21 W/m² ;
  - magenta (`_logs/courbe_frise.tsv`) 🦣 13,79, 🛖 12,89, 🚂 13,44, 📱 14,42 ; état de 2025 15,2 °C.
  - branches 📐 (`g2000/branches_pente_v4.out`), 2300 : 🌐 15,86, 🌈 17,03, 🏡 18,31, ⛽ 21,94, 🛢 23,83 °C ; 🎢 📱 14,33.
- **Verdict** : ✅ installé. 2000 à 14,33 pour 14,2 mesuré (cyan 14,16).
- **À comparer** : le 📡 CERES garde son orange de l'étape 30 (fichiers 🎢 remis à la version 83).

## Étape 34 — 📐 renommé min∂, six jauges neutres posées pour 2000 à 14,2 °C, procédure refaite (22 déc.)

- **Temps estimé** : 3 h (chaînes courtes depuis 🚂, orange depuis ⚫ ≈ 1 h, états d'époque ≈ 47 min, magenta, 2025, fin 📐, 🎢, branches).
- **Objectif** : l'utilisateur renomme « Équerre » en « min∂ » (logo 📐 gardé), essaie λ humide, σ interface 30 ; forêt neige 50 ;
  nuages pôles 80 ; catabatique, vent Summit 50 (réglés sur le clic de 2000), puis demande « trouve les bons params sur ces 6
  qui font 14.2 °C en 2000 à partir de manège 1750 ». Réglage de 60 / 100 / 85 gardé en sauvegarde (`g2000/jauges_pente_v3.json`,
  commit c485eee).
- **Essai** : les six jauges bougées ensemble sur la droite qui relie les deux réglages de l'utilisateur (60/100/85 → 30/80/50),
  chaîne courte depuis l'état 🚂 jusqu'à 2025 (`fin_chaine.py 🚂`) ; point pris par interpolation linéaire sur T(2000).
- **Épistémo** : CALAGE sur une température, à la demande de l'utilisateur (comme 📡 calé sur 2000 à l'étape 30) ; les six jauges
  sont sans effet mesurable sur les critères satellites (étape 31) ; une seule direction (celle de l'utilisateur), pas un
  ajustement à six degrés de liberté.
- **Résultat** :
  - chaînes courtes depuis 🚂, T(2000) / T(2025) : 60/100/85 14,33 / 15,15 (`g2000/fin_pente_v3_depuis1750.out`) ; 30/80/50
    14,14 / 14,97 (`fin_pente_v5.out`) ; interpolé (t = 0,684) λ humide, σ interface 39,5 ; forêt neige 53,2 ; nuages pôles 86,3 ;
    catabatique, vent Summit 61,1 (`jauges_pente_v5.json`) → 14,19 / 15,03 (`fin_pente_v6.out`) ;
  - posé dans 📐 et par défaut (ETAT_VERSION 84) ; orange depuis ⚫ (`g2000/orange_v84.out`, `_logs/courbe_clics.tsv`)
    1750 / 1875 / 1950 / 1975 / 2000 / 2025 = 13,29 / 13,47 / 13,46 / 13,54 / 14,19 / 15,03 °C, identique à la chaîne courte ;
  - magenta 🦣 13,65, 🛖 12,77, 🚂 13,30, 📱 14,29 ; état de 2025 15,0 °C ; 🎢 📱 14,19 ;
  - critère de page score 6,83, décalage +0,02 K, 14 clics hors bande sur 140 (6,68 et 13 à 60/100/85) ; à T mesurée moteur − CERES
    (`g2000/controles_v84.out`) : OLR −3,81, réfléchi +4,38, OLR clair −3,51 W/m² ;
  - la pente 2000 → 2025 ne bouge pas (0,84 K ; 0,82 à 60/100/85).
  - branches 📐 (`g2000/branches_pente_v7.out`) : 📐 départ 15.03 °C ; 🌐 15.73, 🌈 16.91, 🏡 18.22, ⛽ 21.83, 🛢 23.72 °C en 2300 ;
- **Verdict** : ✅ installé.
- **À comparer** : 📡 CERES 2000 / 2025 = 14,27 / 15,10 (étape 30) ; les deux réglages à 0,1 K l'un de l'autre.

### En parallèle de l'étape 9 (20 décembre)

- **Inversion polaire, données (FAIT)** : radiosondages SHEBA téléchargés (NOAA PSL, sans compte, version 2000 non éditée ;
  `_donnees_brutes/sheba_radiosondes/`, `SOURCE.md`) ; 818 sondages sur 830 ; script et sortie
  `_sondes/r213_tropopause_zones/sheba_inversion.py` / `.out`. T(850 hPa) − T(air à 2 m), K, par mois d'oct. 1997 à sept. 1998 :
  +2,8 / +5,8 / **+8,9 / +10,0 / +10,5** / +7,6 / +3,9 / +0,4 / −1,8 / +1,9 / −1,4 / −2,4 ; **moyenne annuelle +3,8 K**
  (variante robuste +3,9). Réserves : air à 2 m (pas la neige : l'inversion à la neige est plus forte l'hiver), un point qui
  dérive de 75 à 80° N, une seule année. Crédence 85 % pour la banquise de 1997–98. Juges retenus : IGRA ≈ 0 K en
  annuel (72–83° N) ; hiver SHEBA ≈ +10 K ; ERA5 (≤ 40 %) −0,4 à −1,5 K en annuel ; moteur −5 à −8 K toute l'année.
- **Inversion polaire, littérature (FAIT, lecture seule)** : aucune loi fermée publiée. Forme physique retenue : MÉLANGE DE DEUX
  ÉTATS de l'hiver arctique, chacun avec son bilan de surface (Stramler, Del Genio & Rossow 2011, J. Climate 24:1747,
  doi:10.1175/2010JCLI3817.1, texte intégral lu, SHEBA) :
  - opaque (nuage contenant du liquide) : NetLW ≈ 0, ε_atm = LWD/σT_pic⁴ ≈ 0,9, T_pic − Ts ≈ 5 K, bilan de surface ≈ 0 ;
  - clair (nuage de glace ou rien) : NetLW ≈ −40 W/m², ε_atm ≈ 0,6 (= Overland & Guest 1991), T_pic − Ts ≈ 13 K ; bilan de
    surface −19 W/m² : état TRANSITOIRE, compensé par le flux sensible (+10,4) et la conduction dans la neige (+11,3) ;
  - les deux couvrent 87 % de l'hiver ; la part opaque est fixée par la PHASE des nuages bas (Pithan, Medeiros & Mauritsen 2014,
    Clim. Dyn. 43:289, doi:10.1007/s00382-013-1964-9, lu en résumé seulement) : les modèles gèlent l'eau trop chaud et perdent
    l'état opaque ;
  - Cronin & Tziperman 2015 (PNAS 112:11490, texte lu) : colonne unique, T850 − T2 de +10 à +15 K en deux semaines de nuit
    polaire quand le nuage glace ; dalle de surface = 5 cm d'eau (diffusion dans la neige) ;
  - juges : Medeiros et al. 2011 (même définition T850 − Ts ; ERA-Interim ≤ 40 %) ; Zhang et al. 2011 (IGRA, intensité
    CONDITIONNELLE aux sondages inversés : ne se compare pas à une moyenne).
  - **Loi proposée** : T850 − Ts du mois = p·ΔT_opaque + (1 − p)·ΔT_clair, p = part de nuages bas liquides du moteur (sa phase,
    déjà codée) ; ΔT_clair par le bilan de surface de l'état clair avec F_c = (T_f − Ts)/(h_i/k_i + h_s/k_s) (glace et neige du
    moteur) ; l'été, surface en fonte. **Verrou non levé** : l'état clair n'est pas à l'équilibre (à l'équilibre il donne 22 K pour
    13 mesurés) : il faut une durée d'état ou le flux sensible sourcé — le même verrou que r96. Juges : cycle mensuel T850 − Ts
    sur TOUS les sondages IGRA (Eureka, Alert) et SHEBA par mois ; p contre la fréquence de l'état opaque de SHEBA (Stramler
    fig. 2) et la bimodalité ISCCP-FD de janvier à 70–90° N. Crédence de la forme : 70 % ; des coefficients : 40 %.
  - À lire avant tout code : Pithan 2014 (texte), thèse Stramler 2006 (fig. 3.11, T_pic contre Ts).

## Étapes suivantes prévues (temps estimés)

| étape | quoi | temps |
|---|---|---|
| 7 | vitesse de Brewer-Dobson qui décroît avec l'altitude (−7,6 K à 30 hPa aux tropiques), à sourcer | 1 h |
| 8 | troposphère polaire trop froide (MSU 60–90° LT −4,6, MT −3,3 K) | 1 h 30 |
| 9 | clic 📱 libre, chaînes courtes 🛖 → 2025 | 1 h |
| 10 | contre-vérification par un second lecteur, rapport, ECHECS | 1 h |

Total restant : ≈ 6 h.
