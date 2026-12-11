# Nuages : spécification gravée (v4)

Copyright 2026 DNAvatar.org - Arnaud Maignan

v4 : les objections du troisième tour (1 à 10 et les mineures) sont traitées (§5.1). Les tours 1 et 2 restent résolus, sauf là où le tour 3 remplace leur résolution (§5.2).

Règle : on ne modifie une ligne de ce fichier que dans deux cas : un **changement de la liste finie du §3** dont la condition est remplie, ou une **rouverture** par la zone morte (§0.3). Tout essai rejeté va dans ECHECS.md. Le fichier a un état terminal (§4.4), atteignable dans tous les cas (chaque issue d'échec du §3 est écrite).

**Traçabilité.** Les numéros de ligne cités sont ceux du commit **`3f33784`** (HEAD au 30/11), sauf mention « copie de travail ». `physics/meridien.js` et `convergence/calculations_flux.js` sont modifiés et non commités (autre chantier) : leurs numéros vont dériver. La sonde S0 cite un commit propre, et ses numéros remplacent ceux-ci.

---



## MÉTHODE (2026-11-30) — remplace toute « décision de gel » : on ne gèle pas une loi fausse

**Pourquoi on a fait le yoyo** (lu dans ECHECS.md et les essais) :
1. Un changement était REJETÉ sur un symptôme en aval (📱 ou 441 qui gèle), jamais sur son propre test : la répartition des nuages
   en latitude (crédence 10 %, la plus faible) a été rejetée deux fois parce que 📱 gelait, sans jamais être jugée contre la mesure par zone.
2. Erreurs COMPENSÉES : les maillons faibles ont été ajustés les uns contre les autres (LWP_MER 15 % calé, eau continentale 15 %,
   mêmes fractions partout 10 %) ; en corriger un seul défait la compensation → gel → annulation → on recommence ailleurs.
3. L'ordre de travail suivait l'effet espéré sur 441, pas l'incertitude des maillons.
4. Les crédences n'étaient pas mises à jour après les tests : les mêmes idées revenaient.

**Règle** :
- On corrige d'abord le maillon de PLUS FAIBLE crédence (tableaux du §1).
- Il est jugé sur SON test direct (mesure du composant lui-même) ; jamais sur la température d'une époque.
- Passe → GARDÉ, même si 📱 ou une époque bouge : le barycentre (incertitude déclarée, fourchettes sourcées) absorbe ce décalage ;
  il a le droit d'exister et de changer. Un bary qui sature sa borne signale la prochaine loi fausse — c'est une information, pas un rejet.
- Après chaque test, la crédence est mise à jour ici ; la liste se réordonne.
- Un défaut mesuré n'est jamais « déclaré et gelé » : il désigne le maillon faible qui l'explique.

**Ordre actuel (crédences du §1, croissantes)** :
| Rang | Maillon | Crédence | Son test direct | Disponible ? |
|---|---|---|---|---|
| 1 | Répartition en latitude (mêmes fractions dans les 3 zones) | 10 % → **2 %** (MESURÉ 30/11 : ÉCHOUE) | quantités vues d'en haut PAR ZONE contre ISCCP-H 2010 zonal : moteur partout L 0,236/4,5 M 0,156/6,6 H ~0,20/5,5 (total 0,599) ; mesure trop 0,208/3,8 · 0,136/4,2 · 0,241/3,6 (0,585), mid 0,271/5,2 · 0,245/7,7 · 0,256/4,6 (0,772), pol 0,184/13,9 · 0,262/16,6 · 0,249/2,4 (0,695) — contraste mid−trop +0,19 mesuré, 0 au moteur ; τ trop surestimés aux tropiques → explique le déficit d'ASR 5–35° et la CRE SW globale trop forte | oui ; loi d'état en recherche (wf loi-nuages-zones) |
| 2 | Valeur de LWP_MER (calage K4) | 15 % → **60 %** (MESURÉ 30/11 : PASSE) | réflectance vue d'en haut a·R(τ) des bas MARINS (population océan seule, simulateur) contre ISCCP-H 2010 sur mer (eqland = 0, |lat| ≤ 60°) : 0,246 × R(5,87) = 0,106 contre 0,274 × R(4,48) = 0,101 (+5 %) | sondes _sondes/pops.out ; scratchpad isccp_terre_mer.py |
| 2 | Eau des bas continentaux (sommet au seuil de pluie, profondeurs uniformes) — **CORRIGÉE (6847e73)** : nuage sous-adiabatique f_ad = 0,3 (mélange inhomogène, Burnet & Brenguier 2007 ; ARM : Zhang 2017, Dong 2005), crédence 55 % ; CRE SW −57,4 → −49,1 ; eau ~45 g/m² (ARM 20–80 / 151) ; 441 Ma 1 069 ppm −50,8 → +14,9 °C ; 620 ppm toujours −20,6 (saut) ; 482 Ma 17,7 → 22,5 (PhanDA 5 % : 22,6) ; 📱 libre 20,8 °C (compensations exposées) | 15 % → **2 %** (MESURÉ 30/11 : ÉCHOUE ×3,6) | même test sur terre (eqland = 100) : 0,246 × R(13,52) = 0,157 contre 0,134 × R(3,75) = 0,044 ; population continentale W = 525 g/m², τ colonne 70, sommet 1 347 m ; ISCCP voit aussi 2× moins de bas sur terre que sur mer (0,134 / 0,274), le moteur la même quantité | oui — défaut PRINCIPAL de l'épaisseur des nuages (τ moteur 1,5–1,7 × ISCCP à tous les niveaux : bas 7,4/4,9, moyens 9,9/6,7, hauts 6,6/3,8 ; les moyens empruntent les τ continentaux : 18,4) |
| 4 | Épaisseur des bas marins en T | 20 % | rétroaction d'épaisseur (Myers 2021) | sonde PRP |
| 5 | τ des moyens empruntés aux bas (M1) | 25 % | τ_M ISCCP-H par zone | oui |
| 6 | Colonne nuageuse identique dans le transfert par zone | 30 % | ASR / CRE SW par bande CERES | Earthdata |
| … | (suite : §1) | ≥ 35 % | | |

Note : le rang 1 exige une LOI d'état (les mesures 2010 testent, n'entrent pas) ; or le profil du moteur n'a pas d'inversion de
subsidence (trop et pol : parcelle ; mid : gradient de Stone) — une loi des nuages bas par la stabilité n'a donc pas encore son
entrée physique. C'est à mesurer d'abord (rang 1, test direct), puis à remonter la chaîne si le test échoue.

## 0. Comment lire ce fichier

### 0.1 Statuts, crédence, état

**Statuts** :
- **LOI** : équation physique (⚛), évaluée sur l'état local de chaque époque.
- **MESURE** : valeur ou forme tirée d'une observation (📡).
- **HYPOTHÈSE** : choix non sourcé mais déclaré (❔ / ⚠️).
- **CALAGE** : valeur sans source, ou choisie parce qu'elle redonne un résultat (🛠).

**Crédence** : probabilité, en %, que la ligne soit juste à la précision de son test. Ce n'est pas une note de qualité. Toute loi ou constante utilisée hors de son domaine mesuré a une **crédence hors domaine** distincte (§1.9).

**❔ sur une tolérance** : admis seulement si la **procédure** qui fixe le nombre est écrite ici avant S0 (source, variable, formule). Le nombre est alors calculé, pas choisi. Si la procédure ne peut pas être exécutée (donnée absente), l'unité est **NON MESURÉE**, jamais jugée avec un σ inventé.

**État d'un test** :
- **PASSE / ÉCHOUE** : la sonde, le commit et la date sont cités.
- **NON MESURÉ** : la sonde n'a pas encore tourné, ou ses données ne sont pas sur le disque.
- **NON MESURABLE** : le moteur ne peut pas produire la grandeur (résolution, modèle annuel). Ce n'est ni un échec ni une attente : la grandeur n'est pas un critère.
- **À RÉGÉNÉRER** : la valeur vient d'un état ancien. La sonde unique S0 (§3, C0) régénère tout le §4 en une passe, à un seul commit.

**État en vigueur** : les valeurs du §1 marquées « après C0 » sont **celles que fixera C0**. Aujourd'hui (`data/initDATA.js:56`, FROID 60, CHAUD 53, SUBTIL 70), le moteur tourne avec F_BAS 0,40, CDNC 59,6 cm⁻³, r_pluie 13,4 µm, LWP_MER 63,6 g/m², F_HAUT 0,332, exposant sulfate a = 0,11 + 0,7 × 0,18 = 0,236 et HR de surface 0,737.

### 0.2 Règle de l'utilisateur : les mesures actuelles testent, elles n'entrent pas

- Les mesures de la Terre actuelle (ISCCP-H, CERES EBAF, MAC-LWP, CALIPSO-GOCCP, MODIS) **testent** les lois de nuages sur la Terre actuelle.
- Elles ne sont **jamais** imposées comme climatologie à une autre époque. Une climatologie 2010 par bande ou par zone (quantité, τ, eau, part de subsidence) est **interdite comme entrée** du moteur.
- Les nuages sont des **LOIS de l'état local**, évaluées à chaque époque :
  - température et humidité de la zone ;
  - stabilité (profil de Stone en mid, parcelle en trop et en pol : `calculations.js:425–436`, `temperatureEnvironnement`) ;
  - latitude, à travers la circulation calculée (bilan méridien) ;
  - phase (Hu 2010).
- Une constante d'une loi empirique (son ordonnée à l'origine, mesurée aujourd'hui) est admise. Elle doit être déclarée, et son extrapolation chiffrée au §1.9.
- Toute **valeur actuelle constante, appliquée à toute époque**, est une **HYPOTHÈSE « invariante »** déclarée. La liste est **close** ; toute constante de nuages absente de cette liste est une LOI ou une constante physique (§1.9 le vérifie ligne à ligne) :

| n° | Invariant | Valeur | Où | Ligne §3 |
|---|---|---|---|---|
| 1 | F_BAS hors de ±3 K (plateau de K_MER) | 0,41 après C0 | `calculations.js:558`, `physics.js:556` | gelé ; C3b en mid |
| 2 | F_MOYEN | 0,23 | `physics.js:536` | C6 (aucune loi codable) |
| 3 | F_HAUT (pas d'iris) | 0,33 après C0 | `calculations.js:559` | C3c |
| 4 | F_POLAIRE_MER, couverture **totale** sur la banquise polaire en fonte (après C6a) | 0,85 | `physics.js:564`, `meridien.js:583–585` | C6a, C6b |
| 5 | LWP_MER (CALAGE K4) : trop et pol toujours ; mid jusqu'à C2 | 65 g/m² après C0 | `solaire.js:266` | C2 |
| 6 | HR de surface | 0,735 après C0 | `calculations_h2o.js:265,309` | C0 |
| 7 | N marin actuel (base de profondeur K14 et de Twomey) | 64,5 cm⁻³ après C0 | `calculations.js:572` | gelé |
| 8 | Classes de τ des hauts (Hong & Liu, DARDAR) | §1.4 | `physics.js:535` | gelé |
| 9 | C3b : la régression de Wood & Bretherton 2006 vaut pour **tout l'océan de mid** (aucune part de subsidence ; la cellule de Hadley n'est pas résolue) | — | — | C3b |
| 10 | N continental | 200 cm⁻³ | `physics.js:491` | gelé |
| 11 | k de Martin | 0,80 / 0,67 | `physics.js:485` | gelé |
| 12 | r_pluie | 13,5 µm après C0 | `fine_tuning_bounds.js:78` | gelé |
| 13 | R_EFF_GLACE (CALAGE K6) | 30 µm | `physics.js:500` | C4 |
| 14 | Panache f (CALAGE K5) | 0,25 | `physics.js:145` | gelé |
| 15 | Masses de sulfate : référence et fond par époque | 1,05e9 / 4e8 kg | `physics.js:134` | gelé |
| 16 | T_ENCLUME (FAT) | 226,3 K | `physics.js:533` | gelé |
| 17 | SIGMA_MOYEN : niveau des moyens en σ, quelle que soit p_s de l'époque | 560/1013,25 | `physics.js:565` | gelé |
| 18 | f_ad (C2) | 0,8 | — | C2 |
| 19 | Forme exponentielle du LWP (Gamma, ν ≈ 1) | Wood & Hartmann 2006 | `solaire.js:254` | gelé |

La divergence DYCOMS de la v3 est **retirée** de la liste : si la loi de z_i est un diagnostic (§3 C2), elle est superflue ; si c'est un équilibre, C2 est abandonné. Dans les deux cas, elle n'entre pas dans le moteur.

### 0.3 Critère conjoint : ce qui grave, ce qui ne rouvre pas

**Trois rôles, jamais mélangés** (§4) :
- **ENTRÉES** : valeurs qui nourrissent le moteur (Stubenrauch 2024 global, Hong & Liu, Hu 2010, Martin, Bennartz, Klein 2017, T_ENCLUME…). Elles ne testent rien.
- **CONTRÔLES D'IMPLÉMENTATION** : vérifient que le code fait ce que dit la source (K_MER, RFaci, δ-Eddington, jauges sans effet…). Ils ne gravent rien.
- **RÉFUTATIONS** : mesures **indépendantes des entrées**. Seules elles gravent. Une réfutation qui partage sa méthode avec une entrée ne juge que la part qui n'en vient pas (F1 : §4.3).

**Opérateur de projection observation → moteur.** Le moteur a trois zones (trop 0–30°, mid 30–60°, pol 60–90°) et une atmosphère par zone pour les deux hémisphères (`meridien.js`, en-tête). Toute observation par latitude est **repliée** (moyenne des deux hémisphères) et **agrégée** par l'aire à ces zones. Quantités ISCCP projetées : `data/isccp_h_2010_zonal.js` (`zones_moteur`). La forme par bande de 10° et l'asymétrie nord/sud (`hemi_N`, `hemi_S`) sont des **DIAGNOSTICS** : le moteur ne peut pas les représenter. **Zone pol** : hors de toutes les unités (ISCCP n'y voit que le jour ; la CRE SW y est surtout un masquage par la banquise et les calottes ; HadCRUT5 y est incomplet). Elle reste un diagnostic.

**Unités de jugement** (§4.3), toutes fixées **avant** la sonde S0, **M = 14** :
- **A1 à A6** : CERES global, tests individuels (T1, T2, T3-OLR, T3-SW, T4, T5).
- **B1** : contraste trop − mid de la CRE SW (CERES) ; **B2** : contraste trop − mid du SW réfléchi en ciel clair.
- **C_L, C_M, C_H** : quantités L, M et H vues par le simulateur, zones trop et mid, valeurs absolues, covariance pleine (ISCCP-H 2010). **H + M n'est plus jugé** (M y était compté deux fois).
- **D0** : niveau de l'eau liquide océanique de 60°S à 60°N (MAC-LWP) ; **D1** : contraste trop − mid de cette eau, **seulement après C3**.
- **F1** : part d'**épaisseur** de la rétroaction des nuages bas marins, contre Myers et al. 2021 (§4.3).

**Critère** (contrôle du taux d'erreur de l'ensemble) :
- Risque global α = 5 % réparti par Bonferroni : α_i = 0,05/14 = 0,357 % par unité.
- Test individuel : |Δ| ≤ 2,91 σ.
- Famille : χ² = Δᵀ Σ⁻¹ Δ ≤ χ²₁₋α_i(ν). Seuils : 8,49 (ν = 1) ; 11,27 (ν = 2).
- **Covariance** :
  - **C** (valeurs absolues) : pour chaque grandeur X ∈ {L, M, H}, Σ_X = c_X²·𝟙𝟙ᵀ + s_X²·I (2 × 2, trop et mid). c_X est le terme **commun** (étalonnage et algorithme d'ISCCP-H, identique dans les deux zones), s_X le terme **par zone** (variabilité interannuelle). Avec Σ exacte, χ² suit χ²(2) sous l'hypothèse nulle : le taux de faux échec vaut α_i. Simulation (2·10⁶ tirages, c = 0,025 ou 0,020, s = 0,01) : 0,355 % et 0,356 % pour 0,357 % attendu. La v3 (diagonale, L / M / H + M, ν = 6) donnait 2,96 % pour C seule, ×7 le nominal.
  - **B, D1** (contrastes trop − mid) : le terme commun s'annule dans la différence ; σ du contraste = σ_zone·√2, zones supposées indépendantes. Approximation déclarée **prudente** ici seulement : une corrélation positive entre zones réduit la variance réelle du contraste.
  - **A, D0, F1** : tests individuels.
- La règle « aucun écart > 3σ » reste supprimée (9 % de faux échecs pour N = 36).
- Un modèle juste rouvre les nuages avec une probabilité ≤ 5 % au total, **sur l'état final gravé**. Les sondes d'acceptation de chaque changement (C1 + C2, C3, C3b, C3c, C4) rejugent A1–A6 plusieurs fois : le contrôle de α ne porte pas sur ces sondes intermédiaires, mais sur le seul état gravé.

**σ figés** : chaque σ (ou sa procédure) est écrit au §4.3 **avant** S0. Une lecture ultérieure ne peut que les **resserrer**, jamais les desserrer.

**Zone morte (anti-yoyo)** :
- **Unité passée et gravée** : ne se rouvre que si elle dépasse le seuil de rouverture, à 0,1 %/M = 0,0071 % : |Δ| > 3,97 σ ; χ² > 15,77 (ν = 1), 19,09 (ν = 2) ; ou si une nouvelle mesure indépendante, absente de ce fichier, la contredit.
- **Unité gravée en ÉCHEC** : son Δ (ou son χ²) gravé devient sa référence. Elle ne se rouvre que si l'écart à **sa propre valeur gravée** dépasse le seuil de rouverture (|Δ_nouveau − Δ_gravé| > 3,97 σ, ou χ² de la différence > 15,77 / 19,09) **et** que la décomposition ci-dessous attribue la dérive aux nuages. Une unité en échec qui se met à passer est regravée PASSE, sans code.

**Dérives hors nuages (attribution par décomposition, pas par co-mouvement)** : après un changement hors nuages (banquise, albédo de surface, calottes, transport, gaz), la CRE SW de chaque unité touchée est **recalculée avec la surface de l'état gravé** (albédos et glace gravés, nuages du nouvel état). Si cette CRE recalculée reste dans la zone morte de sa valeur gravée, la dérive est un masquage par la surface : rien ne rouvre. Sinon, la part nuageuse dépasse la zone morte et la règle ci-dessus s'applique. Ne rouvre rien non plus une dérive dans l'incertitude du moteur (±0,5 K, δF ≈ 0,67 W/m²). La condition « A6 ou B2 dans le même sens » de la v3 est supprimée.

**Tests à température observée imposée** :
- Toutes les réfutations sont mesurées avec la **température de surface des zones trop et mid** imposée. pol reste libre (diagnostic).
- Valeur : climatologie absolue CRU 1961–1990 (Jones et al. 1999, Rev. Geophys. 37:173, `absolute_v5.nc`) plus l'anomalie HadCRUT5.2.0.0 « analysis » (`cartes_work/hadcrut5/`), moyennée sur 07/2005–06/2015, projetée aux zones. La couverture de HadCRUT5 par zone (part de l'aire avec une anomalie) est imprimée par S0. Sous 90 % de couverture, l'anomalie de zone est la moyenne des cellules couvertes, et l'écart est déclaré.
- **Mise en œuvre** : surcharger `MERIDIEN.ecarts` / `ecartsBandes` depuis le harnais ne suffit **pas**. Cela atteint les lecteurs externes (`calculations.js:406`, saisons, calottes, albédo), mais pas l'appel interne `ecarts()` → `ecartsBandes()` (`meridien.js:474`, copie de travail) ni le point fixe. C0 ajoute donc un **crochet de test** dans `meridien.js` (`MERIDIEN.imposer(dT_bandes)`, lu par `ecartsBandes` ; le point fixe est court-circuité tant qu'il est armé). Sans effet quand il n'est pas armé : banc 📱 identique à 10⁻¹².
- Le profil vertical au-dessus de la surface reste celui des lois du moteur. Son erreur est jugée par A5 (OLR de ciel clair).
- Le run libre n'est qu'un diagnostic.

### 0.4 Le principe qui arrête le yoyo

- Les nuages sont jugés **uniquement** sur les unités du §4.3, par le critère du §0.3.
- Unités passées → nuages gelés, même si une époque gèle ou se réchauffe. Le défaut est alors cherché ailleurs : transport, banquise, calottes, gaz.
- C'est la règle « physique > mesure > reconstruction » : une reconstruction paléo ne rouvre pas une loi validée contre la mesure.
- Ce gel ne vaut que pour ce que les mesures actuelles **peuvent** tester. L'extrapolation hors du domaine mesuré (§1.9) reste une hypothèse déclarée, avec sa crédence hors domaine. Elle n'est pas « validée ».
- **Échecs déclarés d'avance** : la composante **C_M** (F_MOYEN invariant, aucune loi codable : C6) est **exclue** des conditions, des acceptations et des choix de C3, C3b et C3c. Elle reste une unité jugée et son verdict va dans ECHECS.md, mais elle ne déclenche ni ne bloque rien.
- **Après C0, aucune jauge du barycentre ne porte un paramètre de nuages, ni un paramètre qui fixe le condensat.** Les sept cibles actuelles, qui sont **toutes** les cibles du barycentre (`config/fine_tuning_bounds.js:54–162`), quittent `targets` : CDNC_OCEAN_CM3, R_EFF_PLUIE, LWP_MER, F_BAS (FROID), F_HAUT, H2O_SURFACE_RH_01 (CHAUD) et SULFATE_CCN_EXPONENT (SUBTIL). FROID, CHAUD et SUBTIL disparaissent avec leur affichage. Cela touche les règles de l'utilisateur « bary à la fin » et « un barycentre par paramètre » : **décision de l'utilisateur**, signalée, non tranchée ici. Avant C0, cette phrase est **fausse**.

---

## 1. Composants : équation, source, statut, crédence, test

Les états cités viennent de deux sondes :
- **C5** : `doc/CONSTATS.md`, sonde `nuages_types`, commit `2df2524`, 📱 à 14,4 °C ;
- **C28** : `CONSTATS.md:376`, sonde `nuages_sommet`.

Tout est **À RÉGÉNÉRER** par S0. Les valeurs « après C0 » ne sont pas encore en vigueur (§0.1).

### 1.1 Couverture par niveau

| Composant | Équation / valeur (fichier) | Source | Statut | Crédence | Test (rôle) | État |
|---|---|---|---|---|---|---|
| Nuages bas, en colonne | f_bas = F_BAS − K_MER·(mer libre)·clamp(T̄ − T_S0, ±3 K) ; F_BAS = 0,41 **après C0** (`calculations.js:558`) | Stubenrauch et al. 2024, Surv. Geophys. 45:1999 (CAL_col 0,41 ± 0,05) | MESURE + HYPOTHÈSE de recouvrement aléatoire ; même valeur dans les 3 zones | 40 % | global : ENTRÉE ; zones : C_L | bas vus d'en haut 0,236 (C5) contre trop 0,208 / mid 0,271 |
| Pente des bas marins | K_MER = 0,0025/0,71 K⁻¹ par m² d'océan libre, sur l'écart **global** T̄ (`physics.js:555`) ; **globale**, jamais par bande | Klein, Hall, Norris & Pincus 2017, Surv. Geophys. 38:1307 (+0,25 ± 0,18 W m⁻² K⁻¹ par K de T globale, **analyse par facteurs de contrôle**) | MESURE (ENTRÉE) | 65 % | contrôle I1 ; **pas** de réfutation indépendante de la part fraction (Myers 2021 = même méthode : §4.3 F1) | À RÉGÉNÉRER |
| Saturation de K_MER | ±3 K (`physics.js:556`) | domaine de Klein 2017 §5.2.4 | HYPOTHÈSE (borne du domaine) | 50 % ; hors domaine §1.9 | aucun possible | gelé ; C3b en mid |
| Nuages moyens, en colonne | F_MOYEN = 0,23 à SIGMA_MOYEN (`physics.js:536,565`) | Stubenrauch 2024 (CAM_col 0,23 ± 0,03) | MESURE + HYPOTHÈSE de recouvrement ; **invariant n° 2** | 45 % (global) ; 15 % (forme en latitude) | C_M (échec déclaré, exclu des conditions) | moyens vus d'en haut 0,156 (C5) contre trop 0,136 / mid 0,246 : **ÉCHEC prévu** |
| Nuages hauts, en colonne | f_haut = F_HAUT = 0,33 **après C0** (`calculations.js:559`) | Stubenrauch 2024 (0,29 ISCCP-CVL à 0,37 CALIPSO) | MESURE + HYPOTHÈSE de recouvrement ; « pas d'iris » | 40 % | C_H | **trop peu de hauts VISIBLES, et trop épais** : a_H 0,199 contre 0,247 à τ_H 5,47 contre 3,83 (C28) |
| Répartition en latitude | mêmes fractions dans les 3 zones (`meridien.js:37`) | — | HYPOTHÈSE déclarée | 10 % | B1, C_L, C_H | NON MESURÉ |
| Mer polaire en saison de fonte | **C6a fait (r114)** : f_bas,pol = 1 − (1 − 0,85)/((1 − f_M)(1 − f_H)), couverture **totale** 0,85 (`physics.js:564`, `meridien.js:583–585`) | Intrieri et al. 2002a, 2002b (SHEBA, mai–août 1998, **occurrence totale** radar + lidar 0,88–0,93, `physics.js:559–560`) ; Adhikari 2012 | MESURE (une région, une saison) ; **invariant n° 4** | 55 % (actuel) ; hors domaine §1.9 | aucune réfutation directe ; T13 en diagnostic, **et condition de C6b** | À RÉGÉNÉRER (0,50) |
| Sundqvist ☁️ = 1 − (1 − HR)^0,6 | `calculations_albedo.js:155` | Sundqvist 1989 | **code mort** | — | — | à supprimer (C5) |

**F_POLAIRE_MER n'entre pas dans la colonne du sommet, mais elle règle la fonte de la banquise** (`physics.js:291–297` : `absorbe.mer[b.zone]` dans le bilan de fonte). Elle fixe donc l'étendue de la banquise et, par là, l'albédo planétaire à toute époque qui a une banquise polaire.

**Incohérence d'énergie déclarée dans la zone pol.** La surface de la banquise polaire fond sous F_POLAIRE_MER (≈ 0,90 aujourd'hui, 0,85 après C6a), alors que le SW au sommet de la même zone passe par la colonne globale (bas + moyens ≈ 0,55, plus les hauts). La surface et le sommet d'une même zone ne voient pas les mêmes nuages. C3 la réduit : la part gelée de la mer pol y reçoit au sommet la même couverture qu'à sa surface (§3 C3). Sans C3, elle reste déclarée.

**Hauts : le défaut est un manque de hauts visibles, et ceux qui sont vus sont trop épais** (et non « trop de hauts »).
- Le simulateur rend invisibles les classes de Hong & Liu sous τ = 0,3 (TAU_DETECTION, `nuages_isccp.js:23`), soit 40 % de F_HAUT.
- Il voit donc au plus 0,33 × 0,60 ≈ 0,20 de hauts, contre 0,247 pour ISCCP-H. La part visible est trop épaisse (τ 5,47 contre 3,83, +43 %).
- Inverser ISCCP-H pour obtenir f_haut en colonne donnerait ≈ 0,4, au-delà de la borne CALIPSO de 0,37. Les deux définitions ne se superposent pas.
- ISCCP place parfois les cirrus fins posés sur des bas en M ou en L (« location adjusted », non reproduit : `nuages_isccp.js:12`). Ce biais est déclaré dans C_H ; il n'est plus corrigé en jugeant H + M, parce que H + M mêlait l'échec déclaré de M au jugement des hauts.

### 1.2 Recouvrement des couches

| Composant | Équation | Source | Statut | Crédence | Test | État |
|---|---|---|---|---|---|---|
| Recouvrement solaire | aléatoire entre bas, moyens et hauts : 8 sous-colonnes, 1 − Π(1 − f) (`solaire.js:557,589`) | — | HYPOTHÈSE | 45 % | C_L, C_H ; total en diagnostic (T8) | total vu d'en haut 0,599 contre 0,668 (C5) |
| Recouvrement IR | maximal dans une population, τ_eff = −ln(1 − f·ε̄)/D ; aléatoire entre couches (`calculations.js:735,754,769`) | Marley 2010 | LOI / HYPOTHÈSE | 55 % | A2 | NON MESURÉ |
| Conversion vue d'en haut → colonne | aucune, et **aucune à ajouter** | — | — | — | — | — |

### 1.3 Eau liquide et épaisseur des nuages bas et moyens

| Composant | Équation / valeur | Source | Statut | Crédence | Test | État |
|---|---|---|---|---|---|---|
| Vapeur de surface | q_s = HR·q_sat(T_s, p_s), HR = 0,735 **après C0** (`calculations_h2o.js:265,309`) | ERA5 (0,70–0,75) ; Manabe & Wetherald 1967 (0,77) | MESURE (fourchette) ; **invariant n° 6** | 60 % | indirect : A5 | — |
| Condensat adiabatique | q_c = max(0, x_c0 − p_sat/p)·(M_c/M)·ρ ; base au niveau de condensation (`calculations.js:494,608,681`) | thermodynamique | LOI | 60 % | D0 après C2 | NON MESURÉ |
| Sommet au seuil de pluie (continent) | q_c = f_liq·LWC_pluie, LWC_pluie = (4π/3)ρ_w k N r_pluie³ (`calculations.js:576,621`) | Rosenfeld & Gutman 1994 ; Freud & Rosenfeld 2012, GRL 39:L12803 ; Braga 2021, ACP 21:14079 | LOI (forme), MESURE (seuil) ; HYPOTHÈSE : début de la bruine = sommet | 40 % | B1 en partie | — |
| r_pluie | 13,5 µm **après C0** | Braga 2021 (13) ; Freud & Rosenfeld 2012 (14) | MESURE (ENTRÉE) ; invariant n° 12 | 70 % | indirect | — |
| k de Martin | 0,80 mer, 0,67 continent (`physics.js:485`) | Martin, Johnson & Spice 1994, J. Atmos. Sci. 51:1823 | MESURE (ENTRÉE) ; invariant n° 11 | 80 % | **aucun test indépendant** | — |
| N sur mer | 64,5 cm⁻³ **après C0** | Bennartz 2007, JGR 112:D02201 (40–89) | MESURE (ENTRÉE) ; **invariant n° 7** | 70 % | — | — |
| N sur continent | 200 cm⁻³ (`physics.js:491`) | Gultepe & Isaac 2004, QJRMS 130 | MESURE sans fourchette ; invariant n° 10 | 55 % | — | — |
| Profondeur au N actuel | `nActuel` (`calculations.js:572`) | Toll et al. 2019, Nature 572:51 (❔ part à lire avant gravure) | MESURE ; **CALAGE K14** dans la justification | 50 % | I2 (contrôle) | — |
| **Eau des bas marins** | LWP exponentiel (Gamma, ν ≈ 1) de moyenne W̄ = LWP_MER × τ_liq/τ, LWP_MER = 65 g/m² **après C0** (`solaire.js:254,266`) | forme : Wood & Hartmann 2006, J. Climate 19:1748 ; valeur : 4 scènes de leur table 2 | forme : MESURE (invariant n° 19) ; **valeur : CALAGE K4** (invariant n° 5) | forme 60 %, valeur 15 % | D0 (niveau), F1 (épaisseur en T) | remplacé en mid par C2 |
| Eau des bas continentaux | profondeurs u = (j + ½)/n également réparties, W max ≈ 535 g/m² (`solaire.js:254`) | — | **HYPOTHÈSE déclarée** : aucun LWP continental indépendant (les micro-ondes ne voient pas l'eau au-dessus des terres) | 15 % | aucun direct ; B1 en partie | — |
| Moyens | population des bas × f_liq(T à SIGMA_MOYEN) ; glace précipitée (C45) (`solaire.js:409`) | Stubenrauch 2024 ; McCoy 2015, JGR 120:9539 | **HYPOTHÈSE M1** : τ empruntés aux bas | 25 % | C_M ; τ en DIAGNOSTIC | τ_M 6,6 contre 6,7 (C5) |
| Épaisseur optique SW | τ = (3/2)·LWC·Δz/(ρ_w r_eff), Q_ext = 2 ; glace (1 − f_liq) q_c Δz/(ρ_i r_glace) (`calculations.js:627`) | Stephens 1978 | LOI | 90 % | — | — |
| Discrétisation | 5 nœuds bas, 3 moyens | numérique | LOI (0,1 °C contre 10 nœuds) | 90 % | contrôle (banc du 15/10) | PASSE |

**La vapeur de surface est une porte vers les nuages.** HR fixe q_s, donc x_c0 (`calculations.js:494`), donc la base au niveau de condensation et le condensat adiabatique (`calculations.js:608`). Avec C2 (H = z_i − z_LCL), elle fixe aussi l'épaisseur en mid. HR quitte le barycentre en C0.

**ISCCP `wp_types` n'est pas une mesure d'eau, et n'est jamais une source d'eau du moteur.**
- L'en-tête netCDF le définit comme « linear average of optical thickness times particle radius », avec « location adjusted for optically thinner clouds » : τ_ISCCP multiplié par un rayon **supposé** par ISCCP.
- Unité : l'attribut dit « cm », mais les valeurs décompressées (×0,1 + 2500) sont des g/m².
- Σ A·wp / Σ A·τ (`wp_sur_tau_diag`, |lat| ≤ 60°, 12 mois) vaut 9,66 / 10,29 / 11,66 g/m² par unité de τ pour les bas liquides, et 7,5 à 17,0 pour la glace : signature de (2/3)·ρ_w·r_e avec r_e supposé.
- Injecté dans τ = 3W/(2ρ_w r_eff), il redonnerait τ_ISCCP × r_ISCCP/r_Martin : le test τ deviendrait une identité.
- Extrait **en diagnostic seulement**, par bande et désormais par zone du moteur (`wp_diag`, v4). Bas liquides : 60°S–60°N 73,4 g/m² ; trop 51,0, mid 97,1. Moyens liquides : 60°S–60°N 120,9 ; trop 77,1, mid 165,7.
- **L'eau marine se juge sur MAC-LWP** (D0, D1 : Elsaesser et al. 2017), par une loi physique adiabatique (C2, Wood & Hartmann / Bennartz). **Sur terre**, l'eau reste une **HYPOTHÈSE déclarée** (u uniforme, aucune mesure).

### 1.4 Glace des nuages hauts

| Composant | Équation / valeur | Source | Statut | Crédence | Test | État |
|---|---|---|---|---|---|---|
| Classes de τ des hauts | bornes 0,01 / 0,03 / 0,3 / 3 / 20 / 100, parts 0,09 / 0,31 / 0,39 / 0,16 / 0,05 (`physics.js:535`, `solaire.js:341`) | Hong & Liu 2015, J. Climate 28:3880 (DARDAR, table 1) | MESURE (ENTRÉE) ; **invariant n° 8** ; bornes 0,01 et 100 supposées | 60 % | C_H ; τ_H en DIAGNOSTIC | τ_H 5,47 contre 3,83 (C28) |
| Rayon des cristaux | R_EFF_GLACE = 30 µm (`physics.js:500`) | « King 2013, de mémoire » | **CALAGE K6** ; invariant n° 13 | 40 % | A2 | NON MESURÉ ; C4 |
| Phase en fonction de T | f_liq = 1/(1 + e^−p(T)), p de degré 5 ; 0 sous −40 °C, 1 au-dessus de 0 °C (`calculations.js:460`) | Hu et al. 2010, JGR 115:D00H34 (**phase au sommet**) ; Koop 2000 | MESURE au sommet ; HYPOTHÈSE : appliquée à la masse (X9) | sommet 60 % ; masse ≤ 50 % | Li 2017 (sommet seulement) | PASSE (sommet) |

### 1.5 Transfert solaire

| Composant | Équation | Source | Statut | Crédence | Test | État |
|---|---|---|---|---|---|---|
| δ-Eddington | f = g², τ', ω', g' (`solaire.js:203`) | Joseph, Wiscombe & Weinman 1976 | LOI | 95 % | I3 | PASSE |
| Intégrale sur μ | Gauss-Legendre 8 points (`solaire.js:367`) | numérique | LOI | 99 % | I3 | PASSE |
| Addition des couches | direct et diffus séparés (`solaire.js:445`) | Lacis & Hansen 1974 | LOI ; sol lambertien | 90 % | contrôle | PASSE |
| Optique des gouttes et cristaux | 1 − ω et g en polynômes de r_e, bandes 1–11 (`solaire.js:69`) | Chou & Suarez 1999, NASA TM-104606 vol. 15 | MESURE (ajustement publié) | 85 % | T14 (diagnostic) | À RÉGÉNÉRER |
| Vapeur dans le nuage | τ + k·w_saturé (bas) ; 0 pour les moyens (`solaire.js:418`) | Chou & Suarez 1999 | LOI / approximation | 85 % | — | — |
| O₂ sous le nuage | × rapport des flux descendants (`solaire.js:553`) | Chou & Suarez 1999, éq. 6.18 | MESURE | 80 % | — | — |
| Transfert par zone | albedoMu aux μ₀ de la zone ; **colonne nuageuse identique partout**, sauf la banquise pol (F_POLAIRE_MER) | — | LOI pour μ₀ ; HYPOTHÈSE pour la colonne | 30 % | B1, B2 | NON MESURÉ |
| Simulateur ISCCP | sommet le plus haut avec τ ≥ 0,3 ; R deux-flux, g = 0,85 (`nuages_isccp.js`) ; **pas** de « location adjusted » | Klein & Jakob 1999 ; Pincus 2012 ; Hansen & Travis 1974 | LOI (diagnostic) | 75 % | I4 | PASSE |

### 1.6 Aérosols et gouttes (Twomey)

| Composant | Équation / valeur | Source | Statut | Crédence | Test | État |
|---|---|---|---|---|---|---|
| Loi de McCoy | ln N̄ = a[(1 − f) ln fond + f ln(fond + excès/f)] (`sulfate_ccn.js:110`) ; a = 0,22 **après C0**, hors du barycentre, 0,11–0,29 affichée comme incertitude | McCoy 2018, ACP 18:2035, table 1 ; Boucher & Lohmann 1995 | MESURE | 60 % | I2 | À RÉGÉNÉRER |
| Fraction du panache | f = 0,25 (`physics.js:145`) | déduite de Bellouin 2020 avec a = 0,22 | **CALAGE K5** ; invariant n° 14 | 35 % | aucun : I2 l'a calée | gelé, déclaré |
| Masses de sulfate | référence 1,05e9 kg, fond 4e8 kg par époque (`physics.js:134`) | Tsigaridis 2006 ; Carn 2017 ; Lana 2011 | MESURE ; **invariant n° 15** | 60 % | — | — |

### 1.7 Infrarouge et température de sommet

| Composant | Équation / valeur | Source | Statut | Crédence | Test | État |
|---|---|---|---|---|---|---|
| τ IR | τ_IR = τ/2 (Q_abs = 1), gris ; ε des hauts = ⟨1 − e^(−D τ/2)⟩ ; D = 1,66 (`calculations.js:627,750`, `spectral_slice_worker.js:99`) | Stephens 1978 ; Elsasser 1942 | LOI pour D ; HYPOTHÈSE : gris, Q_abs = 1 | 50 % | A2 | NON MESURÉ ; C4 |
| IR des zones | **un seul** transfert IR spectral pour les 3 zones | — | HYPOTHÈSE de résolution | — | CRE LW par zone : NON MESURABLE | — |
| Altitude des hauts | T_ENCLUME = 226,3 K, ou la tropopause si elle est plus chaude (`physics.js:533`) | Hartmann & Larson 2002 ; Young et al. 2018, ESSD 10:583 (tiré d'ISCCP-H) | MESURE (ENTRÉE) ; invariant n° 16 | 65 % | NON MESURABLE (pas de simulateur lidar) | — |
| Altitude des bas | sommet adiabatique (seuil de pluie sur terre ; inversion en mid sur mer après C2) | §1.3, §3 C2 | LOI / HYPOTHÈSE | 40 % | — | — |
| Nuages dans le bilan de fonte | ε = ε_clair(1 − n) + n, bas et moyens **noirs** à T_a (`calottes.js:762`) | Brutsaert 1975 (ε_clair) | HYPOTHÈSE (nuages noirs) | 45 % | — | NON MESURÉ, gelé |

### 1.8 Dépendance à la température : hypothèses déclarées

Le moteur est **annuel** : la colonne nuageuse est évaluée une fois par calcul, `saisons.js` ne porte que la glace et les surfaces. Le cycle saisonnier des nuages est **NON MESURABLE**. La dépendance en T est jugée par **F1**, sur sa seule part d'épaisseur (§4.3).

| Composant | Mécanisme | Source | Statut | Crédence | Test | État |
|---|---|---|---|---|---|---|
| Quantité de bas marins | K_MER sur T̄ global, saturé à ±3 K ; en mid, C3b éventuel | Klein 2017 | MESURE dans ±3 K (ENTRÉE) | 65 % | I1 (contrôle) ; non réfutée indépendamment | — |
| Épaisseur des bas **marins** | aujourd'hui aucune, sauf la phase (LWP_MER) ; après C2 en mid : W = ½ f_ad Γ_ad H², H = z_i − z_LCL | Wood & Bretherton 2004 ; Wood 2012 | HYPOTHÈSE (trop, pol) ; LOI (mid, après C2) | 20 % / 40 % | F1, D0 | — |
| Épaisseur des bas continentaux | **HYPOTHÈSE déclarée : seuil de pluie** ; W = LWC_pluie²/(2Γ_ad), Γ_ad croît d'environ 2 %/K, donc W décroît | Terai 2016 (signe) | LOI / HYPOTHÈSE | 40 % | aucun direct | — |
| Phase des moyens | f_liq(T), Hu 2010 | McCoy 2015 | MESURE | 60 % | signe (diagnostic) | signe PASSE |
| Quantité de hauts et de moyens | **HYPOTHÈSE déclarée : pas d'iris** (Bony 2016 seulement par C3c) ; F_MOYEN constant | — | HYPOTHÈSE | 35 % | C_H ; C3c | — |
| Altitude des hauts | FAT fixe | Hartmann & Larson 2002 | LOI | 70 % | NON MESURABLE | — |
| Géographie des nuages | **HYPOTHÈSE déclarée** : mêmes fractions dans les 3 zones à toute époque (autre rotation, autre largeur de Hadley, autres continents ignorés, sauf par la mer libre et la masse d'air maritime) | — | HYPOTHÈSE | 10 % | B1, C (aujourd'hui seulement) | — |
| Rétroaction totale des bas marins | fraction (K_MER, ENTRÉE) + épaisseur | Myers et al. 2021 | résultat | — | **F1 (épaisseur seule)** | À RÉGÉNÉRER |
| ECS du modèle | toutes les rétroactions | — | résultat | — | diagnostic (3,6 K, C52) | — |

### 1.9 Extrapolation de −50 à +40 °C (T̄ globale)

Domaine mesuré : la Terre actuelle, avec des variations interannuelles et saisonnières de 1 à 4 K de SST locale. La crédence hors domaine dit à quel point la forme de la loi, ou la constante, reste crédible ; elle ne dit rien de son chiffre. **Chaque invariant du §0.2 et chaque loi ou forme de nuages utilisée à toutes les époques a sa ligne** (vérifié contre la liste du §0.2, n° 1 à 19).

| Loi / constante (n° §0.2) | Comment elle s'extrapole | Domaine mesuré | Crédence dans / hors |
|---|---|---|---|
| Condensat adiabatique (Clausius-Clapeyron) | thermodynamique exacte partout où l'eau existe ; Γ_ad croît d'environ 2 %/K vers le chaud | toutes T | 60 / 55 % |
| Seuil de pluie, continent (12) | collision-coalescence, indépendante de T. Sous ≈ −10 °C, WBF domine (f_liq·LWC_pluie). Aucune mesure sous −20 °C, ni pour une base au-dessus de 30 °C | bases de 0 à 25 °C | 40 / 25 % |
| Eau continentale, u uniforme, W max ≈ 535 g/m² | distribution supposée, identique à toute époque | aucun | 15 / 10 % |
| Phase de Hu 2010 | ajustée de −40 à 0 °C ; bornes 0 et 1 au-delà | −40 à 0 °C | 60 / 60 % |
| K_MER, linéaire sur ±3 K (1) | plateau au-delà | ±3 K autour de 📱 | 65 / 15 % |
| F_BAS, F_HAUT (1, 3) | constantes | 📱 | 40 / 15 % |
| F_MOYEN (2) | constante ; aucune loi codable | 📱 | 45 / 15 % |
| Moyens empruntant la population des bas (M1) | même distribution de profondeurs que les bas, à toute époque | 📱 (τ_M 6,6 contre 6,7) | 25 / 15 % |
| SIGMA_MOYEN (17) | niveau fixé en σ : à p_s différente, la pression des moyens suit p_s, sans loi | p_s actuelle | 50 / 30 % |
| F_POLAIRE_MER (4) | constante sur la banquise polaire en fonte. Un pôle sans banquise ne l'utilise pas ; une boule de neige l'applique à toute mer polaire gelée, loin de SHEBA | Arctique, mai–août 1998 | 55 / 15 % |
| HR de surface (6) | quasi invariante au réchauffement (Held & Soden 2000, Annu. Rev. Energy Environ. 25:441) ; pas de mesure en boule de neige ni en serre extrême | climat actuel, ±2 K | 60 / 35 % |
| LWP_MER (5, calage) | constant (trop, pol ; mid jusqu'à C2) | aucun (4 scènes) | 15 / 5 % |
| Forme exponentielle du LWP, ν ≈ 1 (19) | même forme à toute époque | stratocumulus MODIS actuels | 60 / 40 % |
| N marin (7) et base de profondeur K14 | N de l'époque = N actuel × McCoy ; la profondeur garde le N actuel, déjà pollué | océans 2003–2015 | 70 / 30 % |
| N continental (10) | constant, puis McCoy | continents actuels | 55 / 25 % |
| k de Martin (11) | rapport de spectres de gouttes, indépendant de T | nuages actuels | 80 / 60 % |
| Exposant de McCoy a = 0,22 | loi de puissance hors de la plage de sulfate mesurée | 19 régions, 2003–2015 | 60 / 30 % |
| Masses de sulfate, fond 4e8 kg, référence 1,05e9 kg (15) | fond constant par époque, sans loi du volcanisme ni de la biologie marine | flux actuels | 60 / 20 % |
| Panache f = 0,25 (14) | constant | aucun (calage) | 35 / 15 % |
| Classes de τ des hauts (8) | distribution actuelle globale | 2006–2011, globe | 60 / 25 % |
| R_EFF_GLACE (13) | constant ; dépend en réalité de la T de formation | — | 40 / 20 % |
| τ_IR = τ/2, Q_abs = 1, gris | optique géométrique, indépendante de T | gouttes et cristaux actuels | 50 / 45 % |
| T_ENCLUME (16) | 226 K fixe, tant que la vapeur pilote le refroidissement radiatif | toutes T à vapeur abondante | 65 / 50 % |
| Recouvrement aléatoire (SW), maximal (IR) | géométrie supposée, identique à toute époque | — | 45 / 35 % |
| Nuages noirs de Brutsaert dans le bilan de fonte | ε = 1 des nuages, indépendant de leur eau | — | 45 / 35 % |
| C2 : W = ½ f_ad Γ_ad H², H = z_i − z_LCL (mid) | Γ_ad exact ; z_i suit SST et T₇₀₀ du profil de Stone | océans 30–60°, SST 0–25 °C | 40 / 25 % |
| f_ad = 0,8 (18) | constant | stratocumulus actuels | 50 / 35 % |
| C3b, régression EIS de Wood & Bretherton 2006 (9) | linéaire en EIS, sur tout l'océan de mid ; aucune EIS mesurée en climat chaud ou en boule de neige | EIS de 0 à 10 K actuels | 35 / 15 % |
| C3c, iris de stabilité (Bony 2016) | divergence radiative à l'enclume, calculée par le profil | tropiques actuels | 30 / 15 % |
| Optique, transfert (1.5) | lois exactes ou ajustements publiés | — | 85–99 / 85–99 % |

**Conséquence** : une époque de −50 °C ou de +40 °C repose sur des crédences hors domaine de 5 à 35 % pour la quantité et l'eau des nuages. Un résultat paléo n'est ni une réfutation ni une validation des nuages (§0.4). L'écart est inscrit dans ECHECS.md, sur la ligne de l'époque.

---

## 2. Essais déjà faits : ne pas les rejouer

Le détail et les sondes sont dans ECHECS.md, CONSTATS.md et `git log`. Un essai ❌ ne revient que si la condition de la dernière colonne est remplie.

### 2.1 Couverture et répartition en latitude

| Date | Essai | Effet mesuré | Verdict | Condition de retour |
|---|---|---|---|---|
| ≤ 09/2026 | 🍰🪩⛅ = (BASE + GAIN·☁️) × efficacité × Twomey | nuages = 54 % de l'EDS | ❌ plages posées à la main | aucune |
| 10-12 | fraction King 2013 (0,72 / 0,55) | même défaut | ❌ | aucune |
| 10-13 | Sommeria & Deardorff | nuages sur 5 km, W 0,5–1,3 kg/m² | ❌ | aucune |
| 10-13 | un seul type de nuage sur 67 % | banc 5/21 | ❌ | aucune |
| 10-13 | populations bas et enclumes, GEWEX 2024 (`dfc1cf4`) | banc 11/21 | ✅ base actuelle | — |
| 10-15 | moyens 0,23 sur la population des bas | 📱 −4,5 K | ❌ puis repris avec le simulateur | — |
| 10-22 … 11-29 | **nuages par zone de 30° (6 essais)** : rapports ISCCP-H × F_BAS | une époque gèle à chaque fois ; au 29/11, ASR à 35° 217 contre 249, à 15° 291 contre 313 | ❌ | **jamais** sous forme de rapports ISCCP ; seulement des lois d'état (C3b, C3c) |
| 11-18 | K_MER, Klein 2017 (`ccd8de1`) | climats chauds +0,8–0,9 K | ✅ | — |
| 11-29 | K_MER borné à ±3 K | rétroaction SW des bas marins 0,10 W m⁻² K⁻¹ au refroidissement (`nuages_prp`, AVANCEMENT_AUDIT.md, ligne C1) | ✅ gelé | — |
| 11-29 | **K_MER par bande** | non codé | ❌ retiré : pente de Klein sur la T globale | seulement par C3b, en mid |
| 11-26 | nébulosité polaire, ondes courtes seules | préindustriel −1,9 K | ❌ | une mesure SW et LW ensemble |

### 2.2 Eau liquide et épaisseur

| Date | Essai | Effet | Verdict | Condition de retour |
|---|---|---|---|---|
| 10-12 | Ackerman & Marley 2001 | W ≈ 2,1 kg/m², 📱 −77 °C | ❌ | aucune |
| 10-13 | la glace précipite (`9101cbd`) | sans cela, τ jusqu'à 500 | ✅ | — |
| 11-07 | bas marins en LWP exponentiel (C30) | 📱 23,9 → 14,1 °C | ✅ forme gardée | — |
| 11-26 | C51 : sommet marin au seuil de pluie | épaisseur de **tous** les bas ≈ +0,4, fraction ≈ +0,17, total ≈ 0,6 W m⁻² K⁻¹ (CONSTATS.md, C51, par différences d'ECS) | ❌ remplacé par C52 | — |
| 11-26 | LWP_MER (C52, `9199fd1`) | ECS 4,4 → 3,6 K | ⚠️ gardé, CALAGE K4 | C2 en mid |
| 11-29 | **facteur commun ×0,6** sur le liquide | 📱 18,5 °C | ❌ **INTERDIT : calage** | aucune |
| 11-29 | IR de ciel clair corrigé seul | 📱 en boule de neige | ❌ seul | C1 + C2 dans le même commit |
| 11-30 (v1) | **`wp_types` comme « LWP mesuré »** | non codé | ❌ retiré : τ × r supposé | aucune : diagnostic |
| 11-30 (v2) | **C2a : H jusqu'au seuil de pluie sur mer** | non codé | ❌ **retiré pour une raison PHYSIQUE, pas par F1** (voir ci-dessous) | une mesure montrant que le sommet des stratocumulus qui bruinent suit le seuil de Rosenfeld |

**C2a : correction de la v3.** La v3 disait C2a « retiré par une mesure du moteur, +5,2 σ ». C'est faux, pour deux raisons :
- C2a n'a jamais été codé : le chiffre est une **inférence** tirée de l'état C51.
- 0,57 attribuait aux seuls bas marins l'épaisseur de **tous** les bas (continentaux compris), obtenue en figeant toute l'optique des nuages. CONSTATS.md donne ≈ 0,6 (épaisseur ≈ 0,4 + fraction ≈ 0,17) ; 0,57 n'avait pas de dérivation.

Estimation de la part **marine** : le passage C51 → C52 ne change que l'eau marine (seuil de pluie → LWP constant). Sur la même frise 🦣, l'ECS passe de 4,44 à 3,62 K. Avec F₂ₓ = 5,35 ln 2 = 3,71 W/m² (Myhre et al. 1998), supposé identique dans les deux états : Δλ = 3,71 × (1/3,62 − 1/4,44) = **0,19 W m⁻² K⁻¹**. C'est une inférence : C52 change aussi le niveau de l'eau, donc d'autres rétroactions. La fraction vaut 0,10 (`nuages_prp`, SW, au refroidissement) à 0,17 (C51). Sous C2a, la rétroaction des bas marins serait donc ≈ 0,29 à 0,36, soit +1,4 à +2,3 σ contre Myers (0,19 ± 0,073) : **sous le seuil de 2,91 σ**. F1 ne réfute donc pas C2a.

C2a reste retiré pour la raison physique de C52 (CONSTATS.md) : le seuil de Rosenfeld marque le **début** de la bruine, et un stratocumulus qui bruine monte jusqu'à l'inversion (Wood 2012, Mon. Wea. Rev. 140:2373). Le sommet marin est z_i, ce que fait C2. Crédence du retrait : 70 %.

### 2.3 Moyens et phase

| Date | Essai | Effet | Verdict |
|---|---|---|---|
| 11-17 | rampe de phase, puis Hu 2010 (C40) | 📱 14,85 → 13,96 → 14,80 | ✅ (X9 ouvert) |
| 11-18 | moyens WBF, τ × f_liq (C45) | 🦣 à 200 ppm : boule de neige → 11,1 °C | ✅ |

### 2.4 Nuages hauts

| Date | Essai | Effet | Verdict |
|---|---|---|---|
| 10-25 | ln τ dans [0,04 ; 11,9], T_ENCLUME 226,3 K, optique Chou & Suarez (`be515f7`) | banc RMS 4,54 | ✅ |
| 11-06 | sous-visibles CALIPSO + classes ISCCP-H (C24) | double compte du τ | ❌ |
| 11-07 | Hong & Liu 2015 (C28) | LW 27,7, SW −41,7 ; vue ISCCP a_H 0,199, τ 5,47 | ✅ gelé (défaut de visibilité déclaré) |

### 2.5 Aérosols

| Date | Essai | Verdict |
|---|---|---|
| 09-21 | Twomey calculé (`f272cb0`) | ✅ |
| 09-22 | masses de sulfate, loi de McCoy (`1e54def`) | ✅ |
| 09-23 | 🍰💭 supprimé (`0330e77`) | ✅ |
| 11-17 | panache f = 0,25 (C39) | ✅ gardé, CALAGE K5 |

### 2.6 Diagnostics et capacités absentes (rien de codé)

| Date | Diagnostic | Résultat |
|---|---|---|
| 10-24 | attribution de l'EDS par retrait | nuages LW 37,6 W/m² |
| 11-26 | C51 : ECS 4,5 K | épaisseur de tous les bas +0,4–0,55 W m⁻² K⁻¹ ; part marine ≈ 0,19 (inférence, §2.2) |
| 11-29 | compensation nuages / OLR | OLR de ciel clair −7,7 W/m² (stratosphère +3,6, hétérogénéité de HR +2,4) |
| 11-29 | CERES par latitude (Stephens 2015, fig. 9a, à l'œil) | indication graphique seulement |
| 11-30 | ISCCP-H 2010 par bande et par zone (`data/isccp_h_2010_zonal.js`, v4) | ci-dessous |
| 11-30 | **cycle saisonnier des nuages** | **NON MESURABLE** : moteur annuel (χ² = 357 pour 36 bandes, amplitude modèle nulle). Un état mensuel coûterait ≈ ×12 : non inscrit |
| 11-30 | **GOCCP pour les quantités et Z_opaque** | **NON MESURABLE** sans simulateur lidar (COSP, Chepfer 2008). GOCCP reste facultatif |

**Contrôle de l'extraction v4** (`data/sources/isccp_h_2010_zonal.py`, 30/11, `python3 -I` depuis une copie du script hors du dépôt, 16,6 s). Seul ajout de la v4 : `wp_diag` par niveau dans `zones_moteur`, et l'année en argument (2007, 2005–2015). Tous les autres champs sont **identiques** à la v3 (comparaison du JSON).

Écarts déclarés :
- **Convention de relief** : 116 à 536 cellules par mois ont les 6 types bas en NaN alors que la cellule est mesurée (sol au-dessus de 680 hPa). Elles comptent 0 (convention ISCCP, aucun sommet bas possible). Effet : a_L de 30–40°N passe de 0,2060 à 0,1987 (−3,5 %), −90..−80 −4,8 %, −80..−70 −1,4 %, 20–30°N −0,4 %.
- **Couples A > 0 et τ NaN** : 38 à 505 par mois, sur environ 5·10⁵. Retirés de A et de A·R. Effet < 0,1 %.
- **Échantillonnage** : jour seulement (types VIS/IR) ; cellule mesurée = au moins un type renseigné ; mois à poids égaux, sans pondération par l'insolation ni par la couverture du mois ; la nuit polaire est absente. Pour |lat| ≤ 60°, les 12 mois sont mesurés partout.
- **cldamt_irmarg** : quantité des nuages **détectés de justesse** par le seuil IR : un indicateur de détection, pas un σ. Global 0,102.
- **Contrôle global mensuel** (comme `isccp_h_2010.js`) : L 0,2306 / 4,88 (contre 0,2314 : −0,0008 par la convention de relief) ; M 0,1893 / 6,73 ; H 0,2468 / 3,83 ; total 0,6667 / 4,91.
- **Bandes × aire** : L 0,2276 / 5,06 ; M 0,1929 / 7,15 ; H 0,2475 / 3,78 ; total 0,6680 / 5,05. τ_L +3,7 % et τ_M +6,2 % par rapport au contrôle mensuel, par la nuit polaire.
- **60°S–60°N** : L 0,2343 / 4,46 ; M 0,1823 / 5,97 ; H 0,2473 / 4,02 ; total 0,6639 / 4,66.
- **Zones du moteur** (hémisphères repliés) :

| Zone | L | M | H | τ_L / τ_M / τ_H | wp liq. L / M (diag., g/m²) | Nord L / M / H | Sud L / M / H |
|---|---|---|---|---|---|---|---|
| trop 0–30° | 0,2077 | 0,1360 | 0,2413 | 3,82 / 4,21 / 3,61 | 51,0 / 77,1 | 0,189 / 0,133 / 0,264 | 0,227 / 0,139 / 0,218 |
| mid 30–60° | 0,2706 | 0,2455 | 0,2555 | 5,20 / 7,69 / 4,59 | 97,1 / 165,7 | 0,210 / 0,230 / 0,293 | 0,332 / 0,261 / 0,219 |
| pol 60–90° (jour, diagnostic) | 0,1844 | 0,2615 | 0,2487 | 13,86 / 16,58 / 2,43 | 379,9 / 411,8 | 0,204 / 0,267 / 0,240 | 0,165 / 0,257 / 0,258 |

---

## 3. Changements restants : liste finie et ordonnée

**Tout ce qui n'est pas dans cette liste est GELÉ** : l'optique et le transfert (1.5) ; Hong & Liu ; Hu 2010 ; K_MER (global) et sa borne, sauf en mid par C3b ; F_MOYEN ; F_POLAIRE_MER (sauf C6a, C6b) ; McCoy et le panache ; k, N, r_pluie ; T_ENCLUME ; le bilan de fonte.

**Ordre imposé** :
1. C0 (sonde S0 comprise) ;
2. C5 (à tout moment, sans physique) ;
3. C6a (correction de catégorie, sans paramètre) ;
4. C1 + C2 dans **un seul commit** ;
5. C3, seulement si sa condition est remplie ;
6. C3b et C3c, chacun seulement si sa condition est remplie ;
7. C4, seulement si sa condition est remplie ;
8. C6b : décision écrite, code seulement si sa condition est remplie.

Chaque changement donne son coût, ses tests et sa crédence **avant** codage. **Chaque changement a une issue écrite pour chacun de ses cas** (fait, sans objet, échec) : la liste s'épuise toujours. Un changement « sans objet » ou « en échec » est inscrit dans ECHECS.md avec sa cause, et ce qui en dépend devient sans objet.

**Téléchargements requis** : vérifiés le 30/11 par `curl -sI -L`, sans télécharger les données. C'est à l'utilisateur de les récupérer.

| Donnée | Pour | URL | Taille | Compte |
|---|---|---|---|---|
| CERES EBAF-TOA **Ed4.2.1**, fichier complet (mensuel 1°, 03/2000–09/2026, variables tous ciels et ciel clair de la région totale `*_clr_t_mon` ; Loeb et al. 2020, J. Climate 33:61). Le zonal se calcule par moyenne des longitudes | A (clr_t remplace Kato), B1, B2 | https://data.asdc.earthdata.nasa.gov/asdc-prod-protected/CERES/CERES_EBAF-TOA_Edition4.2.1/CERES_EBAF-TOA_Edition4.2.1_200003-202609.nc | 946 415 680 octets (902,6 Mio) | **Earthdata Login** (archive « protected » de l'ASDC). HEAD sans identifiant : 303 vers une URL CloudFront « head- », puis 200 ; cela ne prouve pas l'accès en GET |
| *ou* CERES EBAF Ed4.2.1 (produit sommet + surface : le produit EBAF-TOA n'a PAS les variables clr_t), sous-ensemble « Zonal mean », climat 07/2005–06/2015 — sur le disque : `_donnees_brutes/ceres_ebaf_ed421_zonal/` | idem, plus petit | https://ceres-tool.larc.nasa.gov/ord-tool/jsp/EBAF421Selection.jsp | inconnue avant commande (estimée < 5 Mo) | compte de l'outil de commande CERES (e-mail) |
| CERES EBAF **Ed4.2** Data Quality Summary (pas de DQS Ed4.2.1 à l'adresse homologue : 404) | resserrer les σ de A et B | https://ceres.larc.nasa.gov/documents/DQ_summaries/CERES_EBAF_Ed4.2_DQS.pdf | 4 320 249 octets | aucun |
| MAC-LWP, moyenne mensuelle 1°, 2010 (Elsaesser et al. 2017, J. Climate 30:10193). Variable jugée : **`cloudlwp`** (eau nuageuse sans la pluie) et son erreur ; noms exacts par `ncdump -h` | D0, D1 | https://data.gesdisc.earthdata.nasa.gov/data/LWP/MACLWP_mean.1/maclwp_cloudlwpave_2010_v1.nc4 | 10 445 446 octets (9,96 Mio) | **Earthdata Login** et autorisation de l'application GES DISC (HEAD : 303 puis 200 ; la liste du dossier répond « HTTP Basic: Access denied » sans identifiant) |
| MAC-LWP 2005–2015 (`…_YYYY_v1.nc4`, 11 fichiers) | terme de représentativité de D (σ interannuel) | même dossier | ≈ 11 × 10 Mo ≈ 115 Mo (taille de 2010 seule vérifiée) | Earthdata Login |
| ISCCP-H HGM « Basic » EA1, **2005–2015**, 132 mois (même format que 2010 ; 2007 en fait partie) | σ interannuel s_L, s_M, s_H de C (§4.3) ; **2007** = jeu de choix de C3b / C3c | https://www.ncei.noaa.gov/data/international-satellite-cloud-climate-project-isccp-h-series-data/access/isccp-basic/hgm/ISCCP-Basic.HGM.v01r00.GLOBAL.YYYY.MM.99.9999.GPC.10KM.CS00.EA1.00.nc | 4,1 à 4,4 Mo par mois (2005.07 : 4 235 107 ; 2007.01 : 4 352 490 ; 2015.06 : 4 125 436 octets) ; ≈ 560 Mo en tout, ≈ 51 Mo pour 2007 seule | aucun (HTTP public, HEAD 200) |
| Climatologie absolue CRU 1961–1990 (Jones et al. 1999), 5° | T de surface imposée par zone, avec HadCRUT5 (déjà sur le disque) | https://crudata.uea.ac.uk/cru/data/temperature/absolute_v5.nc | 64 404 octets | aucun |
| *facultatif* CALIPSO-GOCCP v3.1.2, MapLowMidHigh330m et Map_OPAQ330m, 2010 (Chepfer et al. 2010, JGR 115:D00H16) | seulement si un simulateur lidar est un jour codé | https://climserv.ipsl.polytechnique.fr/cfmip-obs/data/GOCCP_v3/2D_Maps/grid_2x2xL40/2010/avg/MapLowMidHigh330m_2010MM_avg_CFMIP2_sat_3.1.2.nc et `Map_OPAQ330m_2010MM_avg_CFMIP2_sat_3.1.2.nc` | 12 × 332 000 octets = 3,98 Mo ; 12 × 916 920 octets = 11,0 Mo | aucun |

ISCCP-H 2010 et HadCRUT5 sont **sur le disque**. A se mesure **sans** téléchargement (Loeb 2018, table 5, plus Kato).

### C0 : sortir les nuages du barycentre et régénérer l'état (sans physique)

**Pourquoi** :
- `config/fine_tuning_bounds.js:54–162` met CDNC_OCEAN_CM3, R_EFF_PLUIE, LWP_MER et F_BAS dans FROID, F_HAUT et H2O_SURFACE_RH_01 dans CHAUD, SULFATE_CCN_EXPONENT dans SUBTIL. `tuning.js:38–42` les interpole selon `baryByGroup`. La jauge FROID vaut +10 à +21 W/m² : un calage de nuages par la porte de derrière.
- Ce sont **toutes** les cibles du barycentre.

**Changement de la liste finie** :
- `config/fine_tuning_bounds.js` : les **7** cibles **quittent `targets`**, chacune fixée au centre de sa source :

| Clé | Valeur fixée | Fourchette gardée comme `incertitude` affichée | Source |
|---|---|---|---|
| CDNC_OCEAN_CM3 | 64,5 cm⁻³ | 40–89 | Bennartz 2007 |
| R_EFF_PLUIE | 13,5 µm | 13–14 | Braga 2021 ; Freud & Rosenfeld 2012 |
| LWP_MER | 65 g/m² (CALAGE K4) | 58–72 | Wood & Hartmann 2006, table 2 |
| F_BAS | 0,41 | 0,36–0,46 | Stubenrauch 2024 |
| F_HAUT | 0,33 | 0,29–0,37 | Stubenrauch 2024 |
| SULFATE_CCN_EXPONENT | 0,22 | 0,11–0,29 | McCoy 2018, table 1 |
| H2O_SURFACE_RH_01 | 0,735 | 0,70–0,77 | ERA5 ; Manabe & Wetherald 1967 |

- Elles passent dans `EARTH.NUAGES` / `EARTH.H2O` (ou un bloc `fixes` sans `baryGroup`), avec le champ `incertitude`. Ce n'est jamais un levier.
- L'amorce `SULFATE_CCN_EXPONENT: 0.29` de `data/initDATA.js` devient 0,22.
- `baryByGroup` (`initDATA.js:56`) devient **vide** : FROID, CHAUD et SUBTIL disparaissent, avec leur affichage (`demo/js/scie_*`, `CO2/static/ui/bench_pilote.js`, `bench19.js`). Aucun de ces 7 paramètres n'entrera dans le chantier « un barycentre par paramètre ».
- **`CO2/static/ui/embarque.js:18` : ETAT_VERSION 32 → 33.** Sans cela, `demarrage.js` (`gardee()`, :24) et `progression.js` remettent dans DATA l'état gardé en IndexedDB, y compris `DATA['🎚️']` (a = 0,236, HR 0,737, F_BAS 0,40), dès que `e.v === ETAT_VERSION` (`embarque.js:43`).
- **Crochet de test** `MERIDIEN.imposer(dT_bandes)` dans `meridien.js` (§0.3), sans effet quand il n'est pas armé.

**Sonde S0** (même commit, commit propre cité) : régénère toutes les valeurs « À RÉGÉNÉRER » des §1 et §4, sur 📱 à température de zone observée imposée.

**Tests** :
- **I5** (§4.2).
- Banc 📱 : l'écart dû au passage de (FROID 60, CHAUD 53, SUBTIL 70) aux valeurs fixées est chiffré par S0, pas jugé.

**Issues** : I5 échoue → C0 n'est pas commité, on corrige le code (aucune physique en jeu). **Coût** : nul. **Crédence : 95 %.**

### C1 + C2 (même commit) : OLR de ciel clair et eau marine de mid par une loi

**Points hors tolérance qui les exigent** (à régénérer par S0) : A1 (CRE SW −57,4 contre −45,56), A4 (albédo 0,325 contre 0,291), A5 (OLR de ciel clair −7,7 W/m² sous 266,85).

**C1, OLR de ciel clair** :
- La **loi** est `RADIATIVE.equilibreStratosphere`. La climatologie MLS **la teste** sur 📱, elle n'est jamais imposée. US 1976 n'entre plus nulle part.
- Hétérogénéité de l'humidité relative : chaque terme a sa source publiée. Sans loi mesurée, sa part (+2,4) reste déclarée non expliquée, sans facteur ajouté.

**C2, eau des bas marins par une loi d'état, en mid seulement.** Dans mid, LWP_MER (K4) est remplacé par l'eau adiabatique :

  W = ½ · f_ad · Γ_ad(T_base, p_base) · H²,   H = z_i − z_LCL

- **Où** : seulement là où le profil a une inversion, c'est-à-dire **mid** (profil de Stone, `calculations.js:425–436`). trop et pol ont le profil de la **parcelle** : l'EIS y est **nulle par définition** sur l'adiabatique humide. L'hypothèse de gradient faible de la v3 (T₇₀₀ de la convection profonde) part de la même SST de zone et redonne EIS ≈ 0 : elle est **retirée**. Aucun contraste de SST convection / subsidence n'est introduit (ce serait un paramètre libre). **trop et pol gardent LWP_MER = K4 déclaré.**
- **Avant C3** (une seule colonne) : W̄ marin de la colonne = Σ_z w_z·W_z, avec w_z la part de l'océan libre de chaque zone (mid : la loi ; trop et pol : K4). Moyenne linéaire de l'eau : approximation déclarée, la forme exponentielle s'applique ensuite autour de W̄. Après C3, chaque zone a sa propre eau.
- **Γ_ad** : déjà calculé par la parcelle (`calculations.js:608`).
- **f_ad = 0,8**, figé ici avant toute sonde, incertitude affichée ±0,15, hors du barycentre. Sources désignées : Wood 2012, Mon. Wea. Rev. 140:2373 ; Grosvenor et al. 2018, Rev. Geophys. 56:409. **Précondition** : page et valeur centrale citées **avant S0**. Si le centre lu s'écarte de 0,8 de plus de 0,1, C2 est réécrit avant S0. Après la première mesure de D0 ou de F1, f_ad ne change plus.
- **z_i : la formule décide du sort de C2, et se lit en premier.** Wood & Bretherton 2004 (J. Climate 17:3576) donne, d'après sa présentation, un **diagnostic** de la hauteur d'inversion à partir de la SST et de T₇₀₀. Deux cas, écrits d'avance :
  - **diagnostic** (SST, T₇₀₀ et constantes publiées) : la divergence de grande échelle est **superflue** et n'entre pas ; C2 se code ;
  - **équilibre** z_i = w_e/D : la fermeture de l'entraînement introduit un paramètre libre. **C2 est sans objet**, LWP_MER reste K4 partout, échec inscrit dans ECHECS.md.
  - Crédence que C2 tombe ici : 40 %.
- f_ad n'entre pas dans le critère de sommet : le sommet est z_i.
- La forme exponentielle de Wood & Hartmann autour de W reste inchangée.
- **Terre** : pas de mesure indépendante, HYPOTHÈSE u uniforme déclarée (§1.3).
- **Moyens** : population des bas (HYPOTHÈSE M1). Leur τ n'est plus jugé (diagnostic).
- **Aucun facteur multiplicatif libre.** `wp_types` n'entre nulle part.

**Tests d'acceptation** (à T de zone imposée) :
- **A1 à A6** individuellement ; Kato appliqué à tous les termes de ciel clair (`controles_mesures.js:31–33`), ou clr_t une fois CERES récupéré.
- **D0** (niveau de l'eau marine, MAC-LWP `cloudlwp`).
- **F1** (part d'épaisseur, §4.3).
- **I1** (contrôle).
- Diagnostics : τ_L et τ_M contre ISCCP-H ; 📱 libre dans sa fourchette cyan.

**Issues, toutes écrites** :
- **C2 échoue** (D0 ou F1) : C2 est retiré du commit, LWP_MER reste K4 déclaré, gelé, hors du barycentre ; échec dans ECHECS.md. On n'impose **pas** la moyenne MAC-LWP 2010.
- **A3 ou A5 échoue à cause de C1** (même verdict avec et sans C2, sonde à deux états) : C1 est une loi sans paramètre, elle **reste** si 📱 libre ne gèle pas ; son échec est déclaré (C1 ne se règle pas). Le sort de C2 se juge alors sur D0 et F1 seulement, à cet état.
- **📱 libre gèle avec C1** (comme le 29/11) : si C2 passe D0 et F1, C1 + C2 sont gardés ensemble ; sinon le commit entier est retiré, C1 + C2 sont **sans objet**, échec déclaré.

**Coût** : une évaluation de z_i sur le profil de mid ≈ 0. **Crédence : 30 %** que A, D0 et F1 passent ensemble. Risque principal : environ 3 W/m² d'IR non attribués (A5).

### C3 : transfert par zone, colonnes nourries par les lois de chaque zone

**Condition** (calculable, sans C_M) : après C1 + C2, **B1, C_L ou C_H** échoue au critère du §0.3. C_M en est exclu (§0.4) : sa présence rendait la condition vraie d'avance.

**Changement** :
- Dans `MERIDIEN.resoudre`, chaque zone reçoit **sa** colonne nuageuse.
- Les lois existantes sont évaluées à l'état de la zone : parcelle et eau (C2 en mid, K4 ailleurs) à T_z = T̄ − dT_z, phase de Hu, Twomey, masse d'air maritime de la zone.
- La mer gelée de pol reçoit **au sommet** la même couverture qu'à sa surface (F_POLAIRE_MER après C6a) : une seule couverture par type de surface (§1.1).
- **Les fractions restent globales** dans C3 lui-même. Seuls C3b et C3c peuvent les rendre locales, par des lois.
- K_MER reste **global**.
- Aucune quantité ISCCP n'entre.
- **Couplage au point fixe méridien** : colonne de zone calculée **une fois par appel de `calculateFluxForT0`**, avec les dT_z de l'appel précédent (décalage d'une évaluation, comme 🍰🪩🌊). Contrôle : à la convergence, écart des colonnes entre les deux dernières évaluations < 10⁻⁴ W/m² en CRE SW.

**Coût, chiffré avant codage** :
- **SW** : `tableColonne` (`meridien.js:428`) appelle déjà `albedoMu` pour 3 zones × 6 albédos × n_μ : une colonne par zone ne change pas le nombre d'appels. `tabPol` calcule 3 zones pour n'en garder qu'une : réduite à pol, elle économise 2/3 de cette table. Tout cache par colonne de `solaire.js` est perdu.
- **Parcelle et nuages** : ×3 sur la partie nuageuse de `calculateFluxForT0`, une fois par appel.
- **IR** : transfert IR spectral **unique**, avec la transmission moyenne par aire des 3 zones (linéaire en f·ε pour une couche ; non linéaire pour l'altitude, erreur bornée **une fois** par un diagnostic à 3 IR). Un IR par zone coûterait ≈ ×3 sur le spectral : non inscrit.
- **Seuil** : temps de 📱 mesuré ≤ ×1,3, mesuré sur un prototype non commité avant tout jugement.

**Tests d'acceptation** : **non-régression** — aucune unité qui passait avant C3 n'échoue après (C_M exclue) ; convergence du point fixe. C3 n'a pas à faire passer C_L ou C_H : avec des fractions globales, il ne le peut pas ; c'est le rôle de C3b et C3c. Diagnostics : B1, C_L, C_H, D1 imprimés ; ASR et OLR par zone ; transport contre Trenberth & Caron 2001 ; signe de dτ/dT par zone (Terai 2016).

**Issues, toutes écrites** :
- **coût > ×1,3** : C3 est **sans objet**, échec (coût mesuré) inscrit dans ECHECS.md ; C3b, C3c et D1 sont sans objet.
- **point fixe non convergent** : C3 n'est pas commité, **sans objet**, échec déclaré ; C3b, C3c, D1 sans objet.
- **non-régression en échec** : C3 est retiré, **sans objet**, échec déclaré avec l'unité qui régresse ; C3b, C3c, D1 sans objet.
- **accepté** : C3 reste, même si une époque gèle ensuite (inscrit dans ECHECS.md comme défaut de la branche froide).

**Crédence** : 45 % d'être accepté ; 20 % en paléo (géographie des fractions toujours supposée).

### C3b : fraction des bas marins de mid par la stabilité (conditionnel)

**Condition** (calculable) : après C3, **C_L** échoue (χ² > 11,27, ν = 2). **F1 n'entre pas** dans la condition : il partage la méthode des facteurs de contrôle (Klein 2017, Myers 2021, Wood & Bretherton 2006), ce qui ferait de C3b jugé sur F1 une quasi-identité.

**Prérequis écrit d'avance** : l'EIS de trop est **nulle par construction** (parcelle) : C3b est **sans objet en trop et en pol**, déclaré dès maintenant. En mid, l'EIS vient du profil de Stone ; si elle ne varie pas avec l'état (dérivée nulle sur la frise), C3b est sans objet.

**Changement** :
- En mid seulement : f_bas,mid = F_BAS + s_EIS·(EIS_mid − EIS_mid,📱) + s_SST·(T_mid − T_mid,📱), qui **remplace** le terme K_MER pour l'océan de mid. trop et pol gardent K_MER (global).
- s_EIS et s_SST : Wood & Bretherton 2006, J. Climate 19:6425 ; Klein 2017 §5. ❔ Coefficients et pages cités **avant S0 de C3b**.
- **Invariant n° 9** : la régression vaut pour **tout l'océan de mid**. Le moteur ne calcule pas de part de subsidence, et une part actuelle (réanalyse) serait une climatologie interdite. La v3 (« seulement aux régions de subsidence, dans la proportion… ») est retirée.

**Décision pré-enregistrée** : entre K_MER global et C3b, on garde la variante dont le **χ² de C_L** sur ISCCP-H **2007** est le plus bas, mesuré une fois. La gravure se juge sur 2010. **Dépendance déclarée** : 2007 et 2010 partagent le capteur et l'algorithme, donc le terme commun c_L ; ils ne sont indépendants que par l'interannuel s_L. Le choix et la gravure partagent l'essentiel de leur erreur systématique, que Σ_L porte (c_L).

**Acceptation** : C_L sur 2010 + non-régression. **Issues** : échec → retiré, sans objet, échec déclaré. **Coût** : nul. **Crédence : 25 %.**

### C3c : quantité de hauts, iris de stabilité (conditionnel)

**Condition** (calculable, seuil chiffré) : après C3, **C_H** échoue (χ² > 11,27, ν = 2). La v3 portait sur H + M : en mid, −0,0895 des −0,146 de H + M venaient de M, et l'iris aurait gonflé les hauts au-delà du H observé (≈ 0,268 contre 0,2555) pour compenser les moyens absents. C'est interdit : C_M est exclu de la condition, du choix et de l'acceptation.

**Changement** : f_haut ∝ divergence radiative au niveau de l'enclume (Bony et al. 2016, PNAS 113:8927), calculée par le profil du moteur, normalisée à F_HAUT sur 📱. ❔ Forme exacte à citer avant codage ; sans forme publiée codable, C3c est sans objet.

**Décision pré-enregistrée** : χ² de **C_H** sur ISCCP-H 2007, mesuré une fois ; gravure sur 2010 ; même dépendance déclarée qu'en C3b.

**Acceptation** : C_H sur 2010 + non-régression. **Issues** : échec → retiré, sans objet, échec déclaré. **Coût** : faible. **Crédence : 25 %.**

### C4 : rayon des cristaux et IR gris (conditionnel)

**Condition** : A2 (CRE LW globale) échoue.

**Changement** : R_EFF_GLACE (K6) relu dans une source publiée (Hong & Liu 2015, ou King 2013, page et figure citées) ; Q_abs des cristaux pris dans Chou & Suarez 1999 (bande IR), au lieu de 1.

**Tests** : A2 + non-régression. **Issues** : échec → retiré, K6 déclaré, échec inscrit. **Crédence : 55 %** que ce soit inutile.

### C5 : nettoyage sans physique

À supprimer ou corriger :
- 🍰🪩⛅ « 0,72 × océan + 0,55 × continent » (`dico.js:86,293`) ;
- ☁️ Sundqvist (`dico.js:136,282`, `calculations_albedo.js:100-157`) ;
- l'en-tête `calculations_albedo.js:38` ;
- `calculateCloudCoverage` (`calculations_albedo.js:668-727`) ;
- `calculateH2OForcing` (`climate.js:96`) et son appel (`visu_dichotomie.js:68`) ;
- le commentaire F_OCEAN / F_CONTINENT (`fine_tuning_bounds.js`) ;
- `_contribution_nuages` (`dico.js:305`).

Mise en lieu sûr (précondition de la gravure) : commiter `data/isccp_h_2010_zonal.js` (v4), `data/sources/isccp_h_2010_zonal.py` (v4) et ce fichier, non suivis aujourd'hui ; ranger `isccp_tc.py` du scratchpad dans `data/sources/` ; ranger la figure CERES.

**Test** : banc 📱 identique au 1e-6. **Crédence : 95 %.**

### C6a : F_POLAIRE_MER appliquée à la couverture totale (correction de catégorie, sans paramètre)

- **Défaut** : 0,85 est une **occurrence totale** (radar + lidar, tous niveaux : `physics.js:559–560`). Le moteur l'impose à bas + moyens, puis remet les hauts de la colonne par-dessus (`meridien.js:583–585`) : couverture effective ≈ 1 − 0,15 × (1 − f_H) ≈ 0,90, et erreur de catégorie.
- **Changement** : f_bas,pol = 1 − (1 − 0,85) / ((1 − f_M)(1 − f_H)), avec f_M et f_H de la colonne. Aujourd'hui 0,805 ; après C6a ≈ 0,709 (f_M 0,23, f_H 0,33). Aucun paramètre nouveau.
- **Tests** : T13 (diagnostic) ; banc 📱 et 🦣 chiffrés, pas jugés. **Issue** : aucune condition, toujours faite. **Fait (r114)** : 📱 +0,016 K, 🦣 ≤ +0,015 K ; au 📱 fBas = 0,705 (f_M 0,313, f_H 0,259). **Coût** : nul. **Crédence : 80 %** que la catégorie corrigée soit la bonne lecture de SHEBA.

### C6b : F_POLAIRE_MER par une loi, et F_MOYEN (décision ; code conditionnel)

- **F_POLAIRE_MER** reste un **invariant déclaré** (n° 4) tant qu'aucune loi n'est codée.
  - **Condition, indépendante de C** : T13 échoue (albédo du noyau polaire hors de 0,48–0,52, Pistone 2014), **ou** le bilan de fonte est le défaut désigné d'une époque froide dans ECHECS.md.
  - **Loi admise** : une relation publiée de la couverture nuageuse arctique en fonction de l'état (stabilité de basse couche, mer libre, phase), coefficients cités. Candidate : Kay & Gettelman 2009, JGR 114:D18204. ❔ À lire avant toute décision. D'après le résumé, la réponse des nuages bas à la perte de banquise y est forte en automne et faible en été ; si c'est confirmé, une couverture **constante en saison de fonte** est cohérente avec cette loi dans le domaine actuel, et l'invariant ne porte que sur l'extrapolation.
  - **Issues** : condition non remplie, **ou** aucune loi chiffrée codable → **sans objet**, invariant maintenu, inscrit dans ECHECS.md. Loi codée qui échoue à T13 ou à la non-régression → retirée, sans objet, échec déclaré.
- **F_MOYEN** reste un **invariant déclaré** (n° 2). Aucune loi d'état des moyens (rails des dépressions, ascendance frontale) n'a de coefficient publié codable dans un modèle à 3 zones. C_M échoue (prévu) : l'échec est déclaré dans ECHECS.md, sans rouverture, et **n'entre dans aucune condition**.

**Coût** : nul sans loi. **Crédence que F_MOYEN constant passe C_M** : 5 %.

---

## 4. Tests

**Domaine commun** :
- 📱 = moyenne 07/2005–06/2015 (période CERES).
- ISCCP-H et MAC-LWP portent sur 2010 seule. Le terme interannuel de σ (C : s_X ; D : terme de représentativité) est **calculé** sur les séries 2005–2015 du même produit (procédure au §4.3), pas posé.
- Toutes les réfutations sont mesurées à la température de zone observée imposée (trop et mid, §0.3).

### 4.1 Entrées (ne testent rien)

| Grandeur | Valeur | Source |
|---|---|---|
| F_BAS, F_MOYEN, F_HAUT (globaux, colonne) | 0,41 / 0,23 / 0,33 | Stubenrauch 2024 |
| K_MER (part fraction des bas marins) | 0,25 ± 0,18 W m⁻² K⁻¹ | Klein 2017 (facteurs de contrôle) |
| Classes de τ des hauts | Hong & Liu 2015 | DARDAR |
| T_ENCLUME | 226,3 K | Young 2018 (ISCCP-H) |
| Phase | Hu 2010 | CALIPSO (sommet) |
| k, N, r_pluie, a | Martin 1994, Bennartz 2007, Gultepe & Isaac 2004, Braga 2021, McCoy 2018 | — |
| HR de surface | 0,735 | ERA5 ; Manabe & Wetherald 1967 |
| f_ad (C2) | 0,8 | Wood 2012 / Grosvenor 2018 |
| F_POLAIRE_MER | 0,85 (totale, après C6a) | Intrieri 2002 ; Adhikari 2012 |
| Température de surface par zone (tests seulement) | CRU 1961–1990 + HadCRUT5, 07/2005–06/2015 | Jones 1999 ; HadCRUT5.2.0.0 |
| Correction de ciel clair (tant que clr_t manque) | −1,25 W/m² LW, +0,24 W/m² SW, **appliquée à tous les termes de ciel clair** | Kato et al. 2013, J. Climate 26:2719, table 2 (`controles_mesures.js:31–33`) |

### 4.2 Contrôles d'implémentation (ne gravent rien)

| # | Grandeur | Attendu | État |
|---|---|---|---|
| I1 | d f_bas / d T̄ (K_MER) ; λ_fraction des bas marins en W m⁻² K⁻¹ (sert de référence à F1) | −0,25 point/K × mer libre / 0,71 ; λ_fraction imprimé | À RÉGÉNÉRER (0,10 au refroidissement, `nuages_prp`) |
| I2 | RFaci | −1,10 à −0,33 W/m² (Bellouin 2020 ; K5 y est calé) | À RÉGÉNÉRER |
| I3 | δ-Eddington, Gauss 8 points, discrétisation | Hansen & Travis 1974 ; 64 points ; 10 nœuds | PASSE |
| I4 | Simulateur ISCCP | convention d'`isccp_h_2010.js` | PASSE |
| I5 | **Aucune jauge ne déplace un nuage** (C0) | (a) `baryByGroup` est **vide** et `targets` ne contient aucune clé ; (b) chacune des 7 constantes, perturbée de ±1 % **là où elle vit** (`DATA['🎚️']` ∪ `EARTH.NUAGES` ∪ `EARTH.H2O`), déplace la sortie nuageuse (f_bas, f_M, f_H, τ_L, τ_M, τ_H, W̄ marin, N̄, CRE SW et LW, quantités simulées) : preuve qu'elle est lue depuis là ; (c) une valeur **résiduelle** de ces 7 clés laissée dans `DATA['🎚️']` (s'il en reste) ne déplace rien à 10⁻¹² ; (d) **chargement avec un état gardé d'avant C0** (IndexedDB, v = 32, FROID 60 / CHAUD 53 / SUBTIL 70) : l'état est refusé (`etatGarde` nul) et la sortie nuageuse est identique à celle d'un profil neuf à 10⁻¹² | à faire avec C0 |
| I6 | Crochet `MERIDIEN.imposer` | désarmé : banc 📱 identique à 10⁻¹² ; armé : `ecarts()` interne et externe redonnent les dT imposés | à faire avec C0 |

### 4.3 Réfutations : unités jugées, σ figés

Critère : §0.3 (M = 14 ; α_i = 0,357 % ; |Δ| ≤ 2,91 σ ; χ² ≤ 8,49 / 11,27 pour ν = 1 / 2). Rouverture : |Δ| > 3,97 σ ; χ² > 15,77 / 19,09.

**A, CERES global, tests individuels.**

Références : CERES EBAF Ed4.0 « with constraint » (Loeb et al. 2018, J. Climate 31:895, table 5), Kato appliqué à tous les termes de ciel clair ; ensuite clr_t d'Ed4.2.1 (Loeb et al. 2020).

**Seuils figés** : |Δ| ≤ 3 W/m² en tous ciels, ≤ 4,5 W/m² en ciel clair, pré-enregistrés depuis la v2. Ce sont les incertitudes 1σ **régionales et mensuelles** de Loeb 2018, lues comme 2,91 σ : σ = 1,03 et 1,55 W/m². Le DQS Ed4.2 ne peut que les resserrer. Les verdicts de A1, A4 et A5 n'en dépendent pas.

| # | Grandeur | Référence (Kato appliqué) | Seuil | État |
|---|---|---|---|---|
| A1 (T1) | CRE SW | −45,56 W/m² (−45,8 + 0,24) ; contrôle CloudSat-CALIPSO −44,2 (L'Ecuyer et al. 2019) | ±3 | **ÉCHOUE** (−57,4 ; à régénérer) |
| A2 (T2) | CRE LW | 26,75 = 266,85 − 240,1 | ±3 | NON MESURÉ |
| A3 (T3) | OLR | 240,1 | ±3 | **ÉCHOUE** (≈ 229 ; à régénérer) |
| A4 (T3) | SW réfléchi | 99,1 (albédo 0,291) | ±3 | **ÉCHOUE** (0,325 ; à régénérer) |
| A5 (T4) | OLR de ciel clair | 266,85 (268,1 − 1,25) | ±4,5 | **ÉCHOUE** (−7,7) |
| A6 (T5) | SW réfléchi en ciel clair | 53,54 (53,3 + 0,24) | ±4,5 | PASSE (53,1 ; à régénérer) |

A5 et A6 jugent le ciel clair : leur échec désigne C1 ou la surface, pas les nuages. Ils comptent dans M.

**B, CERES par zone, contrastes trop − mid** (07/2005–06/2015, opérateur de projection, ν = 1 par grandeur). pol est exclue : CRE SW de masquage par la glace, T non imposée.

| Unité | Grandeur | σ du contraste, figé | Source | État |
|---|---|---|---|---|
| B1 | CRE SW(trop) − CRE SW(mid) | 3·√2 = 4,24 W/m² | 1σ régional mensuel de Loeb 2018 par zone, majorant d'une moyenne décennale ; l'étalonnage commun s'annule | NON MESURÉ |
| B2 | SW clair (clr_t), trop − mid | 4,5·√2 = 6,36 W/m² | idem, ciel clair | NON MESURÉ |
| — | CRE LW par zone | — | **NON MESURABLE** (IR unique) | — |

**C, quantités vues par le simulateur, ISCCP-H 2010** (`zones_moteur`, trop et mid, valeurs **absolues**). Trois unités séparées, ν = 2 chacune, Σ_X = c_X²·𝟙𝟙ᵀ + s_X²·I.

| Unité | Observé trop / mid | c_X (commun) | s_X (par zone) |
|---|---|---|---|
| C_L | 0,2077 / 0,2706 | ❔ procédure ci-dessous | ❔ procédure ci-dessous |
| C_M (échec déclaré, exclu des conditions) | 0,1360 / 0,2455 | idem | idem |
| C_H | 0,2413 / 0,2555 | idem | idem |

**Procédure figée des σ de C** (exécutée avant S0 ; nombres calculés, pas choisis) :
- **c_X**, incertitude d'ISCCP-H lui-même sur la quantité **vue d'en haut** du niveau X : prise dans Young et al. 2018 (ESSD 10:583, comparaisons d'ISCCP-H aux autres produits passifs) ; à défaut, la demi-étendue des produits **passifs** de l'évaluation GEWEX pour la quantité vue d'en haut (Stubenrauch 2024, table des quantités par niveau, pas CAL_col), prise pour 2σ. ❔ Page et table citées avant S0. Les σ de la v3 sont retirés : celui de L (±0,05) portait sur CAL_col, une quantité en colonne, et celui de H (0,29–0,37) sur l'écart de détection passif / lidar, que le simulateur supprime.
- **s_X**, interannuel : écart-type des 11 moyennes annuelles de zone d'ISCCP-H 2005–2015 (même script, année en argument), corrigé de nombre de degrés de liberté (n − 1). Il remplace le « ⊕ 0,01 » non sourcé de la v3.
- Si l'une des deux procédures ne peut être exécutée (téléchargement absent, table introuvable), l'unité est **NON MESURÉE**.

**Prévision** (état mixte, déclaré : L et M de C5 ; H visible 0,199 = H + M 0,355 − M 0,156 de C5, cohérent avec C28) : écarts trop L +0,028, M +0,020, H −0,042 ; mid L −0,035, **M −0,090**, H −0,057. Le χ² attend les σ. C_M échoue presque sûrement (crédence 95 %) ; C_H et C_L sont ouverts. La forme fine et l'asymétrie N/S restent des diagnostics.

**D, eau liquide océanique, MAC-LWP 2010** (Elsaesser 2017). Variable jugée **`cloudlwp`** (sans la pluie), désignée avant S0 : le modèle n'a pas d'eau de pluie dans le nuage. `totallwp` en diagnostic (l'écart vaut 10 à 30 % dans les régions qui précipitent).

| Unité | Grandeur | σ (procédure figée) | État |
|---|---|---|---|
| D0 | niveau : LWP moyen de maille sur océan, 60°S–60°N (f_bas·W̄ + moyens liquides) | ❔ = erreur du produit (variable d'erreur de `cloudlwp`, lue par `ncdump -h`, moyennée sur le domaine en supposant l'erreur systématique corrélée) ⊕ écart-type des moyennes annuelles 2005–2015 (représentativité de 2010 pour 📱). Le « 15 % » de la v3 (⚠️ non sourcé) est **retiré**. Sans variable d'erreur : NON MESURÉ | NON MESURÉ |
| D1 | contraste trop − mid, **seulement après C3** (avant, colonne marine identique : contraste nul par construction) | même procédure, par zone, × √2 | NON MESURABLE avant C3 |

**F1, part d'épaisseur de la rétroaction des nuages bas marins** (calculable par un modèle annuel). **Définition opérationnelle, figée avant S0** :
- **Normalisation** : **contribution à la moyenne globale**, Δ(flux moyen sur tout le globe dû aux bas marins de 60°S–60°N) / ΔT̄ global, en W m⁻² K⁻¹. La moyenne sur l'océan 60°S–60°N seul n'est **pas** utilisée (facteur ≈ 0,6 entre les deux). ❔ À confirmer à la page de Myers 2021 avant S0 ; si la page dit autre chose, F1 est réécrit **avant** S0, jamais après.
- **Grandeur** : décomposition **PRP** (`nuages_prp`, perturbation partielle des propriétés des nuages), pas ΔCRE (qui contient le masquage). SW + LW des nuages bas marins.
- **Forçage** : T des zones imposée **+1 K uniforme** (trop et mid ; pol suit le moteur), CO₂ fixe. **Écart de représentation déclaré** : Myers normalise par la T globale, avec le motif CMIP des facteurs de contrôle (l'EIS augmente avec le réchauffement) ; le moteur produit sa propre ΔEIS en mid (Stone) et aucune en trop (parcelle). Crédence que cet écart reste sous σ : 50 %.
- **Indépendance** : la **part fraction** (K_MER) est une **ENTRÉE** de Klein 2017, analyse par facteurs de contrôle dont Myers 2021 est la mise à jour sur les mêmes satellites. Elle n'est pas testée. F1 juge le **résidu d'épaisseur** : λ_épaisseur = λ_PRP,bas marins − λ_fraction (I1), contre la référence 0,19 − λ_fraction, σ = 0,12/1,645 = 0,073 W m⁻² K⁻¹ (Myers et al. 2021, Nat. Clim. Change 11:501 : 0,19 ± 0,12 à 90 %). Seuil ±2,91 σ = ±0,21.
- **État** : À RÉGÉNÉRER. Aucune valeur « attendue » n'est écrite : `nuages_prp` donne 0,10 pour la part SW des bas marins (au refroidissement, AVANCEMENT_AUDIT.md ligne C1) ; la v3 écrivait « ≈ 0,17 » sans source, retiré.

**Non mesurable** (n'est pas un critère) : cycle saisonnier ; CRE LW par zone ; forme par bande de 10° et asymétrie N/S ; quantités GOCCP et Z_opaque.

**Diagnostics** : imprimés, ne jugent rien.

| # | Grandeur | Référence | Pourquoi ce n'est pas un test | État |
|---|---|---|---|---|
| T8 | Couverture totale vue d'en haut | 0,668 (ISCCP-H) ; irmarg 0,102 | dépend du seuil de détection | 0,599 (C5) |
| T10 | τ radiatif par niveau | 4,88 / 6,73 / 3,83 (global) ; `zones_moteur` | désaccord entre produits (Pincus et al. 2012, J. Climate 25:4699) | τ_L 4,5, τ_M 6,6, τ_H 4,8 (C5) |
| T13 | Albédo du noyau polaire | Pistone 2014 : 0,48–0,52 | une région, une source ; **condition de C6b** | À RÉGÉNÉRER (0,50) |
| T14 | Absorption solaire tous ciels contre ciel clair | Wild et al. 2019 | tolérance non sourcée | À RÉGÉNÉRER |
| — | zone pol (quantités, CRE) | ISCCP (jour), CERES | masquage par la glace, nuit polaire, T libre | — |
| — | ASR et OLR par zone ; CRE LW par zone | CERES | IR unique | — |
| — | `wp_diag` (bandes et zones) | ISCCP-H | τ × r supposé | — |
| — | `totallwp` | MAC-LWP | contient la pluie | — |

### 4.4 État terminal : quand le fichier est gravé

Le fichier est **GRAVÉ** dès que les cinq conditions suivantes sont réunies :
1. La liste du §3 est **épuisée** : chaque changement est fait, ou classé sans objet par sa condition ou par une issue écrite (coût, convergence, non-régression, échec).
2. **A1 à A6** sont mesurés (PASSE ou ÉCHOUE) : ils n'exigent aucun téléchargement. **C_L, C_H et F1** sont mesurés, ou NON MESURÉS faute des séries ISCCP 2005–2015 (sans compte : l'utilisateur peut les obtenir). Le fichier **ne peut pas** être gravé sans aucune réfutation passée par la mesure.
3. **B1, B2, D0, D1** ont un état final ; NON MESURÉ admis seulement faute des données Earthdata, déclaré tel.
4. Les préconditions de lecture sont remplies : f_ad, formule de z_i, σ de C (Young 2018 ou Stubenrauch 2024), normalisation de Myers 2021, s_EIS / s_SST (si C3b), Bony (si C3c), Kay & Gettelman (si C6b), Toll 2019 (K14), toutes citées à la page.
5. C5 est commité : données et script d'extraction suivis par git.

**Les échecs restants ne bloquent pas la gravure.** Chacun est inscrit dans ECHECS.md avec son unité, son Δ/σ ou son χ², et la cause désignée (par exemple : « C_M : moyens sans structure en latitude, F_MOYEN invariant, aucune loi codable »).

Après la gravure, rien ne rouvre les nuages sauf :
- la zone morte (§0.3), pour les unités passées comme pour les unités en échec ;
- une mesure nouvelle et indépendante, absente de ce fichier ;
- une **capacité nouvelle du moteur** qui rend mesurable une grandeur NON MESURABLE (nuages mensuels, IR par zone, simulateur lidar). Elle s'ajoute comme ligne nouvelle du §3, coût chiffré avant codage.

Aucune modification des nuages n'est admise pour un résultat paléo.

**Fichiers concernés** :
- `radiative/solaire.js`, `radiative/calculations.js`, `radiative/nuages_isccp.js`
- `physics/physics.js`, `physics/meridien.js` (C3, C6a, crochet de test)
- `config/fine_tuning_bounds.js`, `data/initDATA.js`, `tuning.js`
- `CO2/static/ui/embarque.js` (ETAT_VERSION), affichages des jauges (`demo/js/scie_*`, `CO2/static/ui/bench_pilote.js`, `bench19.js`)
- `aerosols/sulfate_ccn.js`, `h2o/calculations_h2o.js`
- `data/isccp_h_2010.js`, `data/isccp_h_2010_zonal.js` et `data/sources/isccp_h_2010_zonal.py` (v4, non suivis jusqu'à C5), `data/controles_mesures.js`

---

## 5. Objections traitées

### 5.1 Tour 3

| # | Objection (résumé) | Résolution | Où |
|---|---|---|---|
| 1 | F_MOYEN fait échouer C par construction : condition de C3 vraie d'avance, C3 jamais acceptable, issues d'échec de C3 non écrites, seuil de C3c non chiffré, iris déclenché par le manque de moyens | C scindée en C_L, C_M, C_H ; **C_M exclue** des conditions, acceptations et choix (§0.4). Condition de C3 : B1, C_L ou C_H. Acceptation de C3 = non-régression. Issues écrites : coût > ×1,3, non-convergence, non-régression → « sans objet, échec déclaré dans ECHECS.md », dépendants sans objet. C3c : χ²(C_H) > 11,27 | §0.3, §0.4, §3 C3, C3c |
| 2 | F_POLAIRE_MER sans chemin vers une loi (condition liée à C) ; 0,85 est une occurrence totale appliquée à bas + moyens | **C6a** : 0,85 appliquée à la couverture **totale** (f_bas,pol 0,805 → ≈ 0,709), sans paramètre. **C6b** : condition indépendante de C (T13 ou défaut de fonte désigné) ; Kay & Gettelman ❔ ; issues écrites ; rôle dans l'étendue de banquise et l'albédo planétaire dit | §0.2 n° 4, §1.1, §3 C6a, C6b |
| 3 | F1 non défini avant la mesure (normalisation, grandeur, forçage) ; retrait de C2a fondé sur une grandeur différente ; 0,10 contre « 0,17 » | F1 défini au §4.3 avant S0 : contribution à la moyenne globale, PRP, +1 K uniforme, écart au motif CMIP déclaré. **C2a : la preuve chiffrée de la v3 est fausse et retirée** : part marine estimée par ΔECS C51 → C52 = 0,19, total 0,29–0,36, soit +1,4 à +2,3 σ, sous le seuil. C2a reste retiré pour la raison physique de C52 (sommet = inversion). « 0,17 attendu » retiré, 0,10 cité | §2.2, §4.3 F1 |
| 4 | Circularité Klein / Myers ; C3b jugé sur F1 | F1 juge le **résidu d'épaisseur** (λ_PRP − λ_fraction de I1) ; la part fraction est une ENTRÉE non testée. F1 est retiré de la condition et de l'acceptation de C3b, jugé sur C_L | §0.3, §3 C3b, §4.3 F1 |
| 5 | « ≤ 5 % » faux pour C (décalage commun, M compté deux fois) | Covariance pleine Σ_X = c²𝟙𝟙ᵀ + s²I par grandeur, L, M, H séparés. Simulation : 0,355 % pour 0,357 % attendu (v3 : 2,96 %) | §0.3, §4.3 C |
| 6 | Part de subsidence de C3b = climatologie déguisée | Clause retirée ; **invariant n° 9** : régression sur tout l'océan de mid, crédence 35 / 15 % | §0.2, §1.9, §3 C3b |
| 7 | Critère de C non prudent ; σ portant sur d'autres grandeurs ; interannuel sans source | Même résolution que 5 ; σ de la v3 retirés (CAL_col, détection lidar) ; c_X par Young 2018 ou GEWEX vu d'en haut (❔, procédure figée) ; s_X calculé sur ISCCP-H 2005–2015 | §4.3 C, §3 téléchargements |
| 8 | M empoisonne C3, C3b, C3c ; iris gonflant les hauts à ≈ 0,268 | = 1. C3b jugé sur C_L seul, C3c sur C_H seul, C_M exclu et déclaré | §0.4, §3 |
| 9 | EIS nulle en trop par construction (parcelle, et gradient faible inopérant) | C2 **en mid seulement** (Stone, vérifié `calculations.js:425–436`) ; trop et pol gardent K4 ; hypothèse de gradient faible retirée ; C3b sans objet en trop et pol, écrit d'avance | §3 C2, C3b |
| 10 | C0 ne sort pas les nuages du barycentre dans le navigateur ; I5 trivial ou dépendant du rangement | C0 hausse **ETAT_VERSION 32 → 33** (`embarque.js:18`) ; I5 réécrit : `baryByGroup` vide, perturbation là où les constantes vivent (🎚️ ∪ EARTH.NUAGES ∪ EARTH.H2O), état gardé d'avant C0 refusé | §3 C0, §4.2 I5 |
| m1 | I5 vide après C0 | = 10 | §4.2 |
| m2 | §1.9 incomplet ; §0.2 « close » à 8 | §0.2 : table close de 19 invariants ; §1.9 : eau continentale, M1, SIGMA_MOYEN, ν ≈ 1, recouvrements, τ_IR = τ/2, masses de sulfate, Brutsaert ajoutés ; gradient faible retiré (C2 hors trop) ; divergence DYCOMS retirée | §0.2, §1.9 |
| m3 | σ de D (15 %) non sourcé ; variable MAC-LWP non désignée ; 2010 contre 2005–2015 | 15 % retiré ; σ = variable d'erreur du produit ⊕ interannuel 2005–2015 calculé, sinon NON MESURÉ ; `cloudlwp` désignée | §4.3 D, §3 |
| m4 | 2007 et 2010 partagent l'erreur systématique | Déclaré ; Σ porte le terme commun | §3 C3b, C3c |
| m5 | Exemption des dérives trop large, « même sens » non défini | Attribution par recalcul de la CRE avec la surface gravée ; « même sens » supprimé | §0.3 |
| m6 | Incohérence surface / sommet en pol | Déclarée ; réduite par C3 (même couverture au sommet et à la surface sur la mer gelée) | §1.1, §3 C3 |
| m7 | Références de ligne, fichiers non commités | Commit `3f33784` cité ; F_POLAIRE_MER : `meridien.js:583–585` dans HEAD, 584–586 dans la copie de travail (vérifié) ; S0 cite un commit propre | en-tête, §0.2 |
| m8 | Prévision de C : états mêlés | Dit (L, M de C5 ; H visible = H + M − M de C5, cohérent avec C28) | §4.3 C |
| m9 | Multiplicité des sondes d'acceptation | α porte sur l'état final gravé | §0.3 |
| m10 | z_i de Wood & Bretherton 2004 = diagnostic ou équilibre | Deux issues écrites ; divergence superflue (diagnostic) ou C2 sans objet (équilibre) ; crédence 40 % que C2 tombe là | §3 C2 |
| m11 | C2a « mesure du moteur » ; 0,57 sans dérivation | = 3 : inférence, rejetée avec les chiffres | §2.2 |
| m12 | F1 : motif CMIP contre +1 K uniforme | = 3 : écart de représentation déclaré | §4.3 F1 |
| m13 | B incluant pol | B = contrastes trop − mid (ν = 1) ; pol en diagnostic | §0.3, §4.3 B |
| m14 | Sort de C2 si C1 fait échouer A3 / A5 | Issues écrites (sonde à deux états) | §3 C1 + C2 |
| m15 | Zone morte absente pour les unités en échec | Règle écrite : référence = valeur gravée, attribution par décomposition | §0.3 |
| m16 | Gravure possible sans aucune réfutation | A exigé (sans téléchargement), C_L, C_H, F1 exigés sauf données ISCCP absentes | §4.4 |
| m17 | Rôle de F_POLAIRE_MER dans l'albédo planétaire | Dit (`physics.js:291–297`) | §1.1 |
| m18 | T imposée : surcharge sans effet sur l'appel interne et le point fixe ; HadCRUT5 incomplet aux pôles | Crochet `MERIDIEN.imposer` dans C0 (I6) ; pol libre ; couverture HadCRUT5 imprimée, règle sous 90 % | §0.3, §4.2 I6 |
| m19 | Seuil d'unité appliqué à une composante (C3b) | C3b sur le χ² de C_L (ν = 2) | §3 C3b |
| m20 | Les 7 cibles = tout le barycentre | Dit ; décision de l'utilisateur sur « bary à la fin » et « un barycentre par paramètre » | §0.4, §3 C0 |
| E | Extraction : relief, A > 0 & τ NaN, échantillonnage, wp par niveau | Déjà en v3 (vérifié identique octet pour octet par la relecture) ; v4 ajoute `wp_diag` aux zones et l'année en argument ; régénéré, champs v3 identiques, contrôle global inchangé | §1.3, §2.6, script v4 |

Une objection est **rejetée avec preuve** : le verdict de la relecture « C2a, ≈ +4,5 σ au lieu de +5,2 σ » (11-30, mineure) ne tient pas pour la part marine (+1,4 à +2,3 σ, §2.2). Le retrait de C2a est maintenu pour une autre raison, physique.

### 5.2 Tours 1 et 2 (rappel)

Les résolutions des tours 1 (P1–P16, M1–M17) et 2 (B1–B8, 9–16, m1–m21) restent en vigueur, **sauf** celles que le tour 3 remplace :
- critère et covariance de C (tour 2, n° 7, 15, m14, m15) : remplacés par C_L / C_M / C_H en covariance pleine, M = 14 ;
- H + M (tour 1, P5 / M1 ; tour 2, n° 3) : remplacé par C_H seul ;
- C2a retiré « par F1 » (tour 2, n° 6) : retiré pour une raison physique, la preuve chiffrée est corrigée ;
- condition de C6 (tour 2, n° 2, 16) : remplacée par C6a et C6b ;
- σ de D (15 %) et « ⊕ 0,01 » de C (tour 2, n° 15) : remplacés par des procédures sur les produits ;
- exemption des dérives (tour 2, m18) : remplacée par l'attribution par recalcul ;
- I5 (tour 2, n° 1) : réécrit (ETAT_VERSION, état gardé, lieu des constantes) ;
- hypothèse de gradient faible pour z_i en trop (v3) : retirée, C2 en mid seulement.

Les v1 à v3 de ce fichier n'ont jamais été commitées. La v3 est conservée hors dépôt pour comparaison.
