# Avancement des corrections de l'audit (doc/AUDIT_2026-11-29.md)

Copyright 2026 DNAvatar.org - Arnaud Maignan

Règle : une ligne n'est cochée que si son TEST est passé et mesuré (sortie de sonde citée). Chaque modification du moteur
porte : le point orange hors fourchette qui l'exige, sa conséquence mesurée, la crédence. Jauges bary figées.
Fin du travail : toutes les lignes cochées, chaîne complète régénérée, `node CO2/scripts/histoire/valider.js` lancé et son
rapport collé en bas.

Outils : validateur `CO2/scripts/histoire/valider.js` ; sonde de bascule
`CO2/scripts/bench_headless/sondes/fragilite_lancer.sh <nom> '<cfg>'` (sorties dans `_sondes/`).

Référence avant correction : orange χ²_ν après δ = 641, 115 points en fausse boule de neige ; 📱 bascule entre −2 % (8,4 °C)
et −3 % de Soleil (−51,9 °C) ; littérature −6 à −9 % (Voigt & Marotzke 2010, géographie actuelle seulement).

| # | Correction | Test de fin | État |
|---|---|---|---|
| X10 | tranches de nuage au point milieu | numérique | fait, non mesuré |
| X11 | une seule T̄ 2000 (14,26 °C, INTERIEUR.CONST.T_S0) | grep | fait |
| X12 | Σ fractions de l'air sec ≠ 1 → crash | pas de crash sur la chaîne | fait, à confirmer |
| X9 | Hu 2010 : c'est bien une fraction en masse (éq. 4) ; ⚠️ WBF déclaré | registre | fait |
| A1 | co-albédo du profil latitude par latitude (grille 30/20/10) | 📱 ±0,3 K ; seuil Soleil mesuré | ✅ codé ; mesuré avec A2 : 📱 −2,3 K, plus fragile (prévu par le relecteur, 55 %) |
| A2 | concentration de banquise continue c_H + (1 − c_H) t | aire 📱 vs NSIDC ±15 % | ❌ REJETÉE par la mesure : banquise ~+80 % de NSIDC ; retour à c_H, 1 si gelée toute l'année |
| A3 | transport océanique : diffusion sur max(T, T_gel) × mer (Rose & Marshall 2009 ; eau au gel sous la banquise), D_o* inversé sur Trenberth & Caron et T₂ observé −28 K | 📱 OHT vs T&C ±50 % ; seuil ≤ −6 % | codé (sonde a5) : 📱 13,73 °C, OHT 45° 0,375 PW (T&C 0,38), 60° 0,16 (0,23), 15° 0,75 (1,59 : tropiques −53 %, loi de Held à coder) ; banquise N 12,4 / S 11,5 Mkm² (NSIDC 8,94 / 8,89) ; bascule toujours entre −1 et −2 % |
| A3b | transport tropical de Held 2001 (cellules subtropicales, non locales, sous 20° ; C inversé sur T&C) | OHT 15° vs T&C ±50 % | ✅ codé (f_sol) : OHT 📱 15° 0,75 → 0,90 PW (T&C 1,59 : −44 %, juste hors ±50 %) ; seuil inchangé (−2/−3 %, −3 % gèle complètement) ; 440,83 Ma gèle (−56 °C) ; ⚠️ flux d'Ekman figé (×4 vers la boule de neige dans les GCM : manque) |
| X | DIAGNOSTIC 440,83 Ma (rétroactions figées à l'état de 482 Ma) : colonne nuageuse entière → +2,2 °C ; fraction nuages bas → −26 ; vapeur → −35 ; banquise → −21 ; marins, continentaux, moyens, calottes, neige → gèlent ; CO₂ 868 et 1069 ppm (PhanDA +1σ, 95 %) gèlent | — | aucun terme isolé aberrant : la branche chaude finit vers 9–10 °C, pas de mode froid stable (Pohl 2014 en a un jusqu'à ~0 °C) |
| X441 | MESURE après D (r_441, frise de 482 Ma puis 441 à CO₂ imposé, moteur 5ccab85) : 620 ppm −21,8 °C (état froid intermédiaire) ; 868 ppm −44,3 ; 1 069 ppm (PhanDA 95 %) −50,8 ; **1 600 ppm +11,1 °C** (A 0,326, banquise 21,8 / 12,3 Mkm²) — branche chaude seulement au-dessus de ~1 100–1 600 ppm, encore 2,7 K sous la cyan (13,8) ; non monotone en CO₂ entre 620 et 1 069 (états froids différents selon le chemin, ⚠️ à comprendre avant de juger) | — | diagnostic ; aucun calage — **MESURÉ 2026-11-30 (traces s_441_*, t_441_*_c10/c5)** : à 620, 868 et 1 069 ppm, et avec un pas Search de 20, 10 ou 5 K, la descente arrive vers −21/−22 °C, glace sur 0,55–0,57 de la surface (bord ~25°) ; là, à T̄ fixé, la glace saute (0,547 ↔ 0,57 ↔ 0,615, pas de point fixe : « saut » 0,16–0,28 K). Côté « plus de glace » → boule de neige (868/1 069 : −44 à −51 °C, étendue 0,84–0,86) ; à 620 ppm le solveur a ACCEPTÉ le saut (−21,8). Ni le pas ni le CO₂ ne sont en cause : c'est l'instabilité de grande calotte (Budyko 1969) ; −21,8 n'est pas un équilibre, 441 gèle pour tout CO₂ ≲ 1 100 ppm (réponse monotone). Voir B3. |
| DYN | ⏸ SOUS LE COUDE (demande de l'utilisateur) : dynamique de la glace (dérive par le vent, export, chenaux, crêtes) — absente ; Voigt & Abbot 2012 (Clim. Past 8:2079) : elle FAVORISE la boule de neige (couverture critique 55 % avec, 85 % sans) — l'ajouter rendrait le modèle plus fragile ; à reprendre quand la branche chaude sera assez robuste | — | en attente |
| M | couche de mélange MESURÉE par latitude (de Boyer Montégut 2004) au lieu de 75 m posés ❔ | aire banquise 📱 ±15 % ; seuil | ❌ NON CODÉ, réfuté : la MLD d'hiver n'est pas la capacité d'une dalle (calage déguisé : écraserait le cycle de la SST sous la mesure) ; la capacité effective mesurée h_eff = \|F_net,1\|/(ωρc\|SST₁\|) ≈ 45 m (30–70) < 75 m donnerait PLUS de glace ; l'amplitude du modèle (N_mid ±1,9 K) est déjà sous l'observé : la couche de mélange n'est probablement pas la cause (crédence 65 %) |
| V | renforcement de Hadley et des alizés (flux d'Ekman) avec le gradient (Held & Hou 1980 ; Voigt & Marotzke 2010 : ×4 vers la boule de neige) | seuil 📱 ; 440,83 Ma ne gèle pas | ❌ NON CODÉ : aucune loi mesurée ; Ψ ∝ MAPE ∝ (G/G₀)^n, n entre 1 et 2 INCONNU (Schneider ; Levine & Schneider 2011) ; sur la plage du modèle avant la bascule Φ ≈ 1,15–1,33 seulement (≈ 1/10 du facteur des GCM), gain ≲ 0,3–0,6 % de Soleil — choisir n serait un calage |
| AHT | transport atmosphérique de 📱 contre la MESURE (Trenberth & Caron 2001 : pic 5,0 PW à 43° N ; Armour 2019 : ~4 PW, ERA-I + CERES) | ±0,5 PW à 30°, 45°, 60° | ❌ DÉFAUT MESURÉ : modèle 3,34 / 3,43 / 2,43 PW contre 4,3 / 4,6 / 3,0 ± 0,5 (−20 à −25 %, crédence 90 % d'un déficit ≥ 0,5 PW) ; latent dans l'observé (1,72 contre 1,4 ± 0,3), ~~SEC à moitié (1,71 contre 3,2 ± 0,6)~~ comparaison RETIRÉE : le terme D c_p ∇T d'une diffusion de h n'est pas le transport d'énergie statique sèche (c_p T + g z) mesuré par la dynamique ; seul le TOTAL se compare. Loi d'Armour sur le profil observé à deux modes (T₂ −28) : 5,0 / 3,4 / 1,6 PW — la forme P₂ met le gradient trop près de l'équateur ; HR du transport passée à 80 % (celle de l'ajustement de D_m, sonde l_hr) ; transport total à 45° 3,8 PW contre ~5 ; ASR des tropiques du modèle ~30 W/m² sous l'ordre de grandeur CERES (à vérifier : recherche CERES zonal en cours) → lien probable avec le point C (albédo 0,325 contre 0,29) |
| CERES | réflexion de 📱 contre CERES EBAF par latitude (Stephens et al. 2015, fig. 9a ; Loeb 2018) | ASR ±6 W/m² par bande | ❌ DÉFAUT MESURÉ : ciel clair JUSTE (53,1 contre 53,3 W/m²) ; nuages −57,4 contre −45,8 W/m² (25 % de trop) ; trop réfléchissant à 5–35° (−21, −30, −22, −14 W/m² d'ASR), pas assez à 45–55° (+7, +20) ; d'où l'albédo 0,325 et le transport trop faible ; nuages par zone de 30° essayés : ❌ (journal des échecs) — il faut des nuages par bande de 10° et corriger ensemble épaisseur (×1,5) et OLR de ciel clair (−7,7) |
| HR | humidité du transport humide = 80 %, celle de l'ajustement de D_m (Armour 2019 § 2c), au lieu de la jauge H2O_SURFACE_RH_01 (0,70–0,77) : la loi et son HR sont une seule mesure — point hors fourchette : 440,83 Ma (−56 °C contre cyan 13,8–23,4) ; crédence 70 % d'une correction de cohérence, 10 % qu'elle sauve 441 | 📱 ; banquise NSIDC ; 441 | ✅ codé (l_hr) : 📱 14,11 → **14,40 °C** ; banquise S **9,00** (NSIDC 8,89 ✅), N 11,77 (+32 % ❌) ; AHT 3,41 / 3,49 / 2,47 PW ; 482 Ma 17,5 °C ; **440,83 Ma −25,8 °C** (était −56 : état froid intermédiaire, plus la boule de neige, encore hors fourchette) ; −1 % 11,8, −2,5 % 8,4 °C |
| R | RÉGRESSION : le moteur C53 (2a58361) bascule entre −5 et −6 % de Soleil ; l'actuel entre −2 et −3 % — la fragilité est arrivée avec C54 (transport humide d'Armour) | trouver le changement | ✅ trouvé : transport sec de North sur le moteur actuel → 440,83 Ma à 9,9 °C, seuil −6 % (k_sec_441, h_sec) ; ❌ NON GARDÉ : Armour 2019 § 3, la diffusion de T « fails » ; l'état actuel sec est faux (T₂ −20, banquise S 2,0) — journal des échecs |
| A5 | écart des boîtes à leur zone reconstruit linéairement dans la bande (❔ interpolation, moyenne de bande conservée) | continuité à 30° et 60° | codé (mer_lat2) : marche à 60° N 5,4 → 4,2 K, reste = boîte polaire unique ; seuil inchangé |
| C1 | K_MER borné à ±3 K (domaine mesuré de Klein 2017, ⚠️ choix au-delà) | — | codé ; PRP des nuages (nuages_prp) : rétroaction SW des nuages ≈ +0,2 W/m²/K au refroidissement (bas 0,10, marins 0,10, continentaux 0,18, moyens −0,19) — pas aberrante ; vapeur SW ≈ +0,2 |
| D1 | banquise sous neige (Semtner, neige = P_GPCP × t à 300 kg/m³ de Warren 1999, k_s 0,30 ❔ 0,14–0,33), neige bornée par la flottaison (Archimède, glace de neige) | aire 📱 vs NSIDC ±15 % | codé (a8) : 📱 **14,17 °C** ; banquise S **8,79** (NSIDC 8,89 ✅), N 12,32 (8,94 : +38 % ❌, boîte polaire zonale sans Atlantique chaud ⚠️) ; bascule toujours entre −1 et −2 % ; flottaison : sonde a9 |
| D2 | neige bornée par la flottaison (Archimède) | aire 📱 ±15 % NSIDC | codé (a9) : 📱 13,71 °C, banquise S remonte à 11,67 (+31 %) — l'accord de D1 venait d'une glace trop mince ; rampe continue = frise (bascule −1,5 → −2 %, pas un effet du chemin) ; 440,83 Ma à 620 ppm gèle encore (−52,3 °C) |
| S | DIAGNOSTIC (copies du moteur, rien de gardé) : seuils de bascule — actuel −1/−2 % ; D_atm ×1,5 : −4/−6 % (mais T₂ 📱 −18 K) ; D_océan ×2 : −3/−4 % ; neige sèche 0,75 : −3/−4 % vers un état froid à −10 °C | — | le transport méridien est le levier dominant : il manque un transport qui se renforce quand le gradient se creuse (recherche sourcée en cours) |
| T1 | transport barocline D_m(T₂) | — | ❌ NON CODÉ : réfuté par les relecteurs (T₂ ne se creuse que de ~10 % avant la bascule, effet ×1,1 ; exposant = bouton libre) |
| D3 | air SATURÉ au-dessus de la banquise qui fond (flux latent mesuré 1,1 W/m² à SHEBA, Persson 2002 table 1 ; le modèle en mettait ~28) | albédo effectif banquise ~0,6 (SHEBA) ; seuil | codé (b1) : 📱 **14,09 °C**, banquise S 10,64 / N 12,08 ; albédo effectif banquise 0,80–0,83 → 0,75–0,78 ; **bascule −2/−3 %** (était −1/−2) ; 440,83 Ma gèle encore (−57 °C) |
| D4 | palier de fusion de la surface de la banquise | albédo effectif ~0,6 | ❌ NON CODÉ, prémisse réfutée par la sonde (m_palier, après HR 80 %) : la dalle de 75° N est au-dessus de −0,1 °C **76 j** (était ~45 ; SHEBA ~75 ❔ de mémoire) ; 70° N 107 j, 78° N 46 j ; le min(Tglace, 0) est déjà le zéro couche plafonné de Semtner 1976 (fonteJour = bilan de surface à T₀) ; ce qu'un palier latent (regel des mares) pourrait encore changer : nœuds d'automne après la première fonte, 6 % (75° N) à 15 % (78° N) de l'énergie d'été sur la glace — il faudrait d_m, f_m des mares MESURÉS (Perovich 2002, téléchargement) ; relecteur : 440,83 Ma resterait hors fourchette (85 %) ; ⚠️ 1 nœud par latitude où l'arc dit « eau libre » et la dalle < 0 (deux histoires thermiques, ligne nouvelle si besoin) ; réflexion / énergie du point 0,74–0,77 |
| A4 | profil par hémisphère (Gondwana : plus de moyenne N/S) : GRILLE de 120 cellules sur x ∈ [−1, 1], Held signé, flux à l'équateur calculé, mode P₁ des boîtes retiré (sinon compté deux fois) — point hors fourchette : 440,83 Ma ; crédence de gain ≥ 5 K annoncée 30 % | 441 Ma à 620 ppm ne gèle pas | ✅ codé, T1 exact (miroir 8,5e-14 K, ancien profil retrouvé à 1e-13 K), coût +10 % (a4_t1, a4_t3, a4_t6) ; 📱 14,40 → **14,49 °C**, T₂ −25,0 ; banquise N 12,05 (+35 % ❌), S **7,49** (−16 %, limite) ; AHT N 3,63/3,58/2,51, S 3,22/3,39/2,42 PW, 0,22 PW vers le nord à l'équateur ; OHT N 45° 0,25 (T&C 0,37–0,41), 60° N 0,06 (0,22–0,25 ❌) ; −1 % 12,23, −2 % 9,78 ; 482 Ma 17,67 °C (pôle S −12,3, pôle N +1,9 °C) ; **440,83 Ma −25,8 → −52,4 °C** ❌ (calottes S jusqu'aux tropiques, boule de neige convergée, dr 5e-9) : gardé — la moyenne N/S n'était pas physique et MASQUAIT la fragilité de la branche froide ; journal des échecs |
| B1 | une seule diffusivité : les boîtes saisonnières prennent la diffusivité effective du profil, D_Armour (1 + (L_v/c_p) HR dq*/dT) à T̄ (📱 ≈ 0,58), au lieu du D calé de North (0,649) | 📱 inchangé ; seuil | ✅ codé (b2) : 📱 14,08 °C ; −2 % 9,1 °C ; −3 % : état froid intermédiaire −25,4 °C (plus de saut direct à −52) |
| B2 | point fixe sans « encadre » (X2) : un encadrement sous la tolérance sans convergence est un SAUT (pas de point fixe) ; le côté de plus petit \|G − x\| est réévalué une fois et l'arrêt est signalé (diag.arret = 'saut', diag.saut) — point hors fourchette : aucun directement (bug d'état : branche selon l'ordre des itérations) ; crédence 90 % d'un code plus juste, 5 % d'un effet sur la courbe | même branche pour deux graines | ✅ codé (n_graines) : 📱, 🪼, 🦕, 🏔 « convergé », graines T₂ ± 8 K → même T₂ à 0,05 K près, A à ±0,001 (calottes du prédicteur-correcteur) ; aucun saut rencontré sur ces 4 époques |
| C | nuages : MÉTHODE par crédence croissante (doc/NUAGES_FIGES.md § MÉTHODE) — chaque maillon jugé sur son test direct, gardé s'il passe (le bary absorbe), jamais rejeté sur une époque | voir le tableau d'ordre | en cours — r118 (deux implémentations ; réfutateurs NE confirment PAS le tableau proposé, confirment les mesures) : le rang 1 « mêmes fractions » n'existe plus (fractions GOCCP 2010 PAR ZONE en ENTRÉE, physics.js:603, meridien.js:446, invariant déclaré contraire à §0.2) ; la COLONNE (eau, τ) reste unique : τ_L 7,26 partout contre ISCCP 3,82/5,20/13,86 ; CRE SW 📱 −54,1 ± 0,2 contre −45,56 (A1 ❌, −8,5) ; maillons en ÉCHEC sans loi d'état codable : même fraction de bas sur mer et sur terre (ISCCP terre/mer 0,64 trop, 0,33 mid ; moteur ≈ 0,9 ; a·R terre ×2,5/×3,9 ; crédence 5 %), valeur de LWP_MER (τ marin 7,0 contre 3,9/5,1 ; 10–35 %), colonne à la T de zone (essayée : τ 6,8/7,5/6,9, ÉCHOUE) ; F1 épaisseur marine en T : signe passe en trop, ampleur non jugée (20–55 %) ; C2/C3b exigent une inversion (EIS ≈ 0 au moteur) | |
| Cf | nuages bas continentaux sous-adiabatiques f_ad = 0,3 (maillon de crédence 15 % → 2 % au test direct ISCCP terre ×3,6 et ARM) | CRE SW 📱 vers −45,6 ; eau continentale dans 20–150 g/m² (ARM) | ✅ 6847e73 : CRE −49,1 ; eau ~45 g/m² ; 441 Ma à 1 069 ppm +14,9 °C (cyan ✅), à 620 ppm −20,6 (saut) ; 482 Ma 22,5 (PhanDA 5 % 22,6) ; 📱 libre 20,8 (+6,5 K : compensations exposées — OLR clair −7,7, hauts τ 5,8 contre 3,8, bas marins trop peu nombreux 0,40 contre 0,58 CC et trop épais) |
| OLR | DIAGNOSTIC 📱 à T_s observée 287,41 K imposée (après Cf ; sondes CO2/.../_sondes/olr_*, xvs) : OLR total 231,0 contre 240,1 CERES (−9,1) = ciel clair 259,2 contre 266,85 (−7,7) + CRE LW 28,2 contre 26,75 (+1,5 de trop) ; le SW est presque juste (CRE −49,1 contre −45,6). Transfert des gaz validé (RTMIP, CIRC/LBLRTM à ~1 W/m²) : ce n'est PAS l'opacité. Termes : stratosphère trop froide (+3,1 W/m² si AFGL ; sommet 248 K à 2 000 points, 267 K à 6 000 : équilibre non convergé en spectre), dont vapeur stratosphérique 10,8 ppmv contre 4–6 mesurés (piège froid à la tropopause MOYENNE 208,7 K au lieu du point froid tropical ~190 K) : imposer 4 ppmv → +1,8 W/m², strato +4–5 K ; gradient troposphérique +1,3 ; colonne trop sèche (17 contre ~25 kg/m², −1,7, compense) ; O₃ −0,5 ; hétérogénéité de l'humidité ≈ +2,6 (AFGL, non mesurée sans CERES clr par bande) ; reste ≈ 2,8 (ordre de l'écart 2 000/6 000 points) | — | ordre suivant (crédence) : convergence spectrale de l'équilibre stratosphérique (numérique) ; vapeur stratosphérique par le point froid (structure par zone) ; humidité |
| CONV | MESURE convergence spectrale (📱 à T obs, sonde conv_strato) : OLR clair 259,2 / 260,2 / 261,0 / 260,5 W/m² à 2 000 / 4 000 / 6 000 / 10 000 points ; haute stratosphère 248 / 251 / 267 / 267 K (AFGL ~270 : converge à ≥ 6 000) ; coût 1,5 / 5,5 / 7,6 / 11,6 s par évaluation. Part numérique du déficit d'OLR ≈ +1,3 W/m² seulement ; cause : section efficace échantillonnée en UN point par intervalle (repliement, mémoire 2026-11-04), pire en stratosphère (raies Doppler ~10⁻³ cm⁻¹) | coût ≤ ×2 | ✅ r118 (mesure VA, réfutateur confirme 85 %) : equilibreStratosphere = 2,6 % du run 📱 (3,5 % en régime établi, 31 ms × 28 appels) à 2 000 points ; SW 45 %, IR 21–27 %, méridien 13 %, calottes 7,5 % ; à 6 000 points partout 📱 crash « bistable » à 12,56 °C (×2,7 jusque-là) ; hybride strato 6 000 / reste 2 000 : ×1,7 en régime établi, ×2,2 au 1ᵉʳ clic, 📱 13,06 (−1,3 K), OLR clair +0,96 (moitié du gain de 6 000) ; non intégré (piste spectrale suspendue) | |
| SENS | MESURE bary recalé après f_ad (sonde fragilite, bary non commité) : FROID 21,3 / CHAUD 18,8 → 📱 14,47 °C convergé ; 482 Ma 13,62 °C (PhanDA 22,6–36,9, médiane 32) avec calottes S_pol 0,66 ; 440,83 Ma −47,2 °C à 620 ppm, −21,2 °C (saut) à 1 069 ppm. Le gain de f_ad sur 441 disparaît au recalage. Défaut racine : réponse aux climats chauds trop faible (482 Ma ≈ 📱 au lieu de +18 K ; ECS modèle ~3,6 vs ESS apparente ~8 °C/doublement, Judd et al. 2024, Science 385, doi 10.1126/science.adk3705) | 482 Ma dans la fourchette PhanDA | ✅ r116 (deux mesures M4/M1, réfutateurs confirment ; aucun code) : à T̄ fixée ΔF(482 − 📱) ≈ +0,6 W/m² seulement : Soleil −8,9 à −9,3 (Gough/Judd ✅), CO₂ ×9 +12,2 à +12,4 (Myhre 🎯 +4–6 % ✅), sulfate +2,6, géographie +1,8–2,0, O₂/pression −4,8 à −5,2 W/m² et −4,4 à −5,5 K ❌ (Wade 2019 : +1,2–1,5 K pour 10 → 35 %, ≈ −0,6 K ici ; GCM contradictoires sur le signe, Poulsen 2015), CH₄+N₂O −1,1 (×1,5), calottes −0,8 (23,8 Mkm² portées à 482 Ma ❌ Trémadocien sans grande calotte), forêt −0,4 ; fermeture +0,055 K ; avec O₂ l'albédo MONTE (+0,006 à l'Init, +0,023 à l'équilibre par glace de mer et neige, calottes inchangées) alors que la Rayleigh le ferait baisser ; l'O₃ suit la pression (299 → 235 DU), fixe chez Wade. Reste après O₂ : ~4–6 W/m², l'énigme publiée par Judd 2024 (albédo −0,03) ; crédences : forçage net plutôt que sensibilité 60–80 %, O₂/pression maillon fautif 35–65 % | |
| C5 | nettoyage nuages sans physique (NUAGES_FIGES § C5) | banc 📱 identique à 1e-6 | ✅ r114 : 📱 14,359431290 °C, OLR 232,429446029, A 0,317206095 identiques au 1e-9 (🪼 aussi), seule ☁️ disparaît ; indice de Sundqvist, calculateCloudCoverage, calculateH2OForcing (NaN affiché) retirés ; l'interface lit 🍰🪩⛅ au lieu de ☁️ ; humidité relative gardée (calculerHumiditeRelative) ; bibliographie réparée (5 orphelins, cassée au HEAD) ; pages CO2, équations, bibliographie, lexique ouvertes sans exception ; réfutateur : confirmé ; crédence 99 % moteur, 85 % UI |
| C6a | F_POLAIRE_MER (0,85, occurrence totale SHEBA) appliquée à la couverture TOTALE et non à bas + moyens (NUAGES_FIGES § C6a) | 📱 et 🦣 chiffrés | ✅ r114 : fBas pol 0,782 → 0,705, couverture totale 0,889 → 0,850 (SW au sol et LW↓ lisent la même 0,85) ; 📱 14,359 → 14,376 °C (+0,016), T₂ −28,37 → −28,35 ; 🦣 reprises +0,004 / +0,015 / +0,008 K ; 🪼 +0,029 ; 441 Ma 5,586 → 5,597 °C (toujours 7,35 K sous PhanDA) ; T13 non comparable au sens strict (pol N+S terres comprises 0,540 vs Pistone 0,48–0,52 océan N) : condition de C6b non tranchée ; réfutateur : confirmé ; crédence 80 % (catégorie) |
| C1n | OLR de ciel clair : stratosphère par sa loi (equilibreStratosphere), US 1976 retirée, aucun facteur (NUAGES_FIGES § C1) | OLR clair 📱 vs 266,85 (Loeb 2018 + Kato) ; 📱 libre ne gèle pas | ✅ r115 (deux implémentations M4/M1, réfutateurs confirment ; aucun code) : DÉJÀ REMPLI sur le fond — stratosphère par equilibreStratosphere, aucune température US 1976/AFGL en entrée ; restent déclarées 3 constantes US 1976 qu'aucune grandeur du moteur ne donne : borne de grille P_STRATOPAUSE (🔢, 10 Pa : 📱 +0,08 K), σ_t,réf de la forme de Manabe & Wetherald, tropopause de la forme d'O₃ AFGL. TEST DIRECT ÉCHOUÉ, DÉCLARÉ (C1 ne se règle pas) : OLR clair 📱 à T obs 260,24 contre 266,85 (−6,61 ; 261,33 à 6 000 points) ; termes : stratosphère +3,40, troposphère haute (x_v, HR) +3,17/+0,94, colonne trop sèche −3,88, O₃ −0,75 ; vapeur stratosphérique 5,38 ppmv (dans 4–6 mesurés, ligne OLR périmée), levier < 0,1 W/m² ; Brewer 1949/Fueglistaler 2009 non codable (une seule T_strato 203,7 K pour toutes les zones, point froid observé 190 K) ; 📱 libre 14,3758 ne gèle pas ; crédence 90 % |
| C1σ | repère σ_t,réf de la forme d'humidité de Manabe & Wetherald : 226 hPa (US 1976, latitudes moyennes) alors que le σ_t du moteur est la tropopause la plus haute (tropiques, 145 hPa) → étirement 0,912 dès 📱 ; σ_t,réf 100 hPa : OLR clair +2,45 W/m², étirement 1 : +1,46 (r115 CA) — à trancher en LISANT M&W 1967 (données et tropopause de ces données) avant tout code ; crédence 55 % | OLR clair 📱 vs 266,85 ; 📱 libre dans sa cyan | ❌ r116 (deux implémentations : 0,142 et 0,101 ; réfutateurs NE confirment PAS) : OLR clair 260,24 → 262,38 / 263,73 mais par ASSÈCHEMENT (colonne 16,7 → 16,1–16,3 contre ~25,7 ; HR 300–500 hPa s'éloigne d'AFGL) = compensation ; le haut de la forme de M&W 1967 (p. 243, fig. 3) est ancré sur Mastenbrook (Minneapolis, Washington : latitudes moyennes) et Murgatroyd n'est pas établi tropical/hémisphérique : ni 102 ni 144 hPa justifiés ; 📱 −2,5 / −3,9 K, 441 Ma −3,6 / −5,6 K. US 1976 gardée, déclarée ; crédence que σ_t,réf soit faux 45 % | |
| D | glace : la glace tropicale nue d'une boule de neige établie prend son albédo MESURÉ, 🪩🍰🟦 = 0,57 (glace bleue qui sublime, ciel clair ; Dadic et al. 2013, JGR Earth Surf. 118:1658), au lieu des 0,70 de la glace de mer froide de CCSM3 (X5) ; la neige mouillée garde 0,70 (❔) ; Stefan avec neige : fait en D1 — point hors fourchette : 440,83 Ma (−56,6 °C) ; crédence annoncée 30 % d'un gain ≥ 5 K | Lebedev ±15 % ; SHEBA | ✅ codé (p_bleu, p_bleu_441) : 📱 **14,49 °C inchangé** (pas de glace tropicale) ; ⛄ −60,4 → **−53,7 °C** (A 0,664 → 0,629) ; 482 Ma 17,67 inchangé ; **440,83 Ma −56,6 → −21,8 °C** (A 0,450 ; banquise 110 / 89 Mkm²) : plus la boule de neige, encore hors fourchette (cyan 13,8–23,4) ; ⚠️ décalage spectral sous nuage absent (0,65) ; Lebedev (q_lebedev, 📱) : h = 0,56–0,90 × 1,33 FDD^0,58, ~−25 % ❌ hors ±15 % — glace TROP MINCE (le défaut X7 « 40 % trop épaisse » est inversé par la neige de D1 ; k_s 0,30 ❔ dans 0,14–0,33) ; la banquise N trop étendue (+35 %) n'en vient donc pas — le −21,8 °C à 441 était un saut accepté, pas un équilibre (X441) : gain de D à 441 nul ; ⛄ −60,4 → −53,7 reste mesuré. |
| E | puits de vapeur inventé supprimé (X3) : seuil 💭☔, rampe /0,2, P = W/τ, facteurs convectifs (T/288)^1,2 (RH/0,7) sans source, dans la boucle externe ET dans l'Init ; clés 💭☔, 🧲⚖️💦, 🔺⏳💦, constantes et carte d'équation retirées — point hors fourchette : aucun (l'audit l'avait mesuré inerte) ; crédence 95 % d'un effet nul | 📱 et seuil inchangés | ✅ fait (o_e) : 📱 14,49 °C, banquise 12,05 / 7,49, −1 % 12,23, −2 % 9,78, −2,5 % 8,30 (était 8,31) ; 482 Ma 17,67 : identiques ; 440,83 Ma −52,4 → −56,6 °C (boule de neige dans les deux cas ; état profond différent de 4 K, non attribué) ; la vapeur est HR × q_sat bornée par l'eau disponible |
| B3 | solveur : un état « saut » (B2) accepté comme équilibre | aucun clic rendu en « saut » ; 441 monotone en CO₂ | ❌ règle d'orientation de l'encadrement codée puis REJETÉE par la mesure (ECHECS 2026-11-30) ; découpée en B3a et B3b |
| B3a | une évaluation = UN état méridien : aujourd'hui resoudre est appelé deux fois par évaluation (cycleDeLeau/calculateAlbedo puis calculateSolarFluxAbsorbed), avec des entrées différentes ; à T̄ fixé, T₂ diffère de 3 à 11 K et l'étendue de 0,55 à 0,62, Δ de 10–15 W/m² : Δ(T̄) n'est pas une fonction, le résultat dépend du chemin (441, 620–1 069 ppm) | deux évaluations à la même T̄ rendent le même Δ à la tolérance près ; 📱, 482 Ma inchangés ; puis 441 indépendant du pas (cap 20/10/5) | ✅ (8b15fd6, contrôlé r68) : une seule résolution méridienne par évaluation (calculateAlbedo dans evaluerBilan, parti de l'état d'entrée figé et de la graine du clic) ; Δ identique au bit à la même T̄ dans trois ordres (📱 ; 441 Ma à 620 et 1 069 ppm, ±2 K), T₂ d'un 2ᵉ appel à ≤ 0,06 K et SW à ≤ 0,19 W/m² ; 441 Ma : 5,31 °C (620) / 9,59 °C (1 069) aux caps 20/10/5 ; branche à cycles eau/albédo multiples retirée (r68) |
| B3b | crash-first : une sortie du solveur global sans équilibre (🧮🛑 'oscillation', 'max_iter', ou arrêt méridien 'saut') est aujourd'hui rendue comme résultat du clic, date et océan avancés (calculations_flux.js ~l. 1124–1127, 1190–1203) | un clic sans équilibre crashe avec son diagnostic ; aucune régression sur la chaîne jusqu'à 482 Ma | ✅ (r69 KB) : oscillation/max_iter crashaient déjà ; à l'équilibre, méridien en « saut » au-delà de MERIDIEN.TOLERANCE_K → crash 'saut', |Δ| > tol sur racine encadrée → crash 'bistable' (deux côtés nommés) ou 'saut' ; 📱, 482, 441 (620/1 069), 🦣 20/30/40, 🍄 3 identiques au bit ; 🍄 reprise 1 crashe ('saut' 0,0218 K) ; cycleDeLeau mort au gel retiré |
| GCM441 | MESURE r124 (sondes M4, HEAD dc6c125, départ chaud 482 Ma) : 441 Ma au CO₂ imposé de 620,4 ppm PhanDA (pression partielle ; 1 069 = PhanDA 95 %) ; balayage 560 / 620 / 1 120 / 1 614 / 2 240 / 3 360 ppm → 5,10 / 5,60 / 10,27 / 13,52 / 15,52 / 17,83 °C à 0,88 atm et O₂ 13,3 % ; 8,46 / 8,97 / 13,91 / 16,34 / 18,03 / 19,90 °C à O₂ 21 % et 0,96 atm ; branche chaude, sans saut, ~4–5 K par doublement. GCM publiés (valeurs non relues dans ce round) : FOAM (Pohl 2014, 450 Ma) −0,3 / 4,5 / 12,1 / 20,8 / 22,5 °C à 560 / 1 120 / 1 680 / 2 240 / 3 360 ; HadCM3L (Valdes 2021, prior de PhanDA) 19,27 °C à 1 614 ppm | le moteur est DANS la dispersion des GCM à forçage égal (FOAM 11,3 – HadCM3L 19,3 à 1 614 ppm ; moteur 13,5 / 16,3) ; au CO₂ imposé (620 ppm) AUCUN GCM publié n'atteint la cyan 12,95–24,42 (FOAM ≈ 0,4 °C ; HadCM3L tourné à 1 614 ppm) : énigme CO₂–T de Judd 2024 ; la cyan de 441 Ma n'est pas un critère de défaut du moteur sans le CO₂ qui va avec | ✅ diagnostic : l'écart orange/cyan du Paléozoïque n'est PAS la preuve d'un moteur trop froid (crédence 75–80 %) ; part pression + O₂ 2–3,6 K ; départ froid (hystérésis FOAM) non testé ; r125 F (M1, réfutateur confirme) : PAS de saut de type FOAM entre 1 120 et 2 240 ppm ; branche froide (graine 253 K) qui ne sort qu'entre 350 et 420 ppm, chute de la chaude entre 175 et 140 ppm, mesurées en RELANCES ; ⚠ la relance à la même date n'a pas le point fixe du clic (620 ppm : 5,60 → 4,82 ; 560 : 5,10 → 3,0, sensibilité ×3) : un état porté par le clic manque à la relance → ligne RELANCE ; clic à graine froide 263 K : 2,1 °C (calotte S 51 Mkm²) contre 5,6 : second état possible par les calottes, non établi |
| CDNC | MESURE r124 (sonde M1) : CDNC_CONTINENT_CM3 = 200 cm⁻³ figé à l'actuel (Gultepe & Isaac 2004, air continental AVEC végétation) ; avant les plantes, air continental ≈ maritime 60–100 (Andreae 2004, 2009 ; Pöschl 2010 ; hypothèse, aucune mesure directe). Constante 200 → 100 / 60 : 441 Ma 5,60 → 12,69 / 14,24 °C ; 📱 14,38 → 20,17 / 21,68 (ΔCRE SW +5,2–11,3 W/m²) : la constante fixe AUSSI l'eau des nuages par le seuil de pluie (LWC_pluie ∝ k N), W 📱 168 → 124 g/m² : d ln W / d ln N ≈ +0,44 contre ~0 à négatif mesuré (Toll et al. 2019, Nature 572:51 ; Gryspeerdt 2019) | (1) test direct de la réponse de l'eau au nombre de gouttes contre Toll 2019 ; (2) continent nu par le rapport de CCN de l'époque (Twomey seul, comme le veut le code) au Paléozoïque, valeur déclarée | ✅ diagnostic r125 (réfutateur confirme le diagnostic 97 %) : au HEAD l'eau des nuages bas NE dépend PAS du nombre de gouttes de l'époque (d ln W/d ln N = 0 par construction : seuil de pluie au N ACTUEL, Twomey seul, d ln τ/d ln N = 0,334 ; dans −0,3 à +0,1 de Bellouin 2020, haut de fourchette, Gryspeerdt 2019 −0,15 à −0,4) ; eau continentale 68,7 g/m² dans ARM 20–150 ; les 7 K de r124 = mauvais levier (la constante cale l'eau ACTUELLE). ❌ loi continent nu (100 cm⁻³ avant 385 Ma, Twomey seul) : +1,2 K (482 Ma), +1,9 K (441 Ma), 📱 inchangé, mais aucun test direct, Andreae 2004 décrit une FORÊT propre à N marin (déclencheur contredit), double compte possible avec rapportCCN : non intégrée (crédence 25 %) |
| RELANCE | relancer api.run à la même date, état porté, ne redonne pas l'état du clic : 441 Ma 620 ppm 5,597 → 4,828 → 4,820 → 4,815 ; 560 ppm 5,098 → 3,18 → 3,01 (non convergé) (r125 F) : le point fixe dépend de l'opérateur (durée du clic, climat interpolé du clic, orbite, prédicteur-correcteur méridien ?) — même famille que la SCIE | relance = clic à ±0,05 K ; dire quel état le clic porte que la relance n'a pas | CAUSE TROUVÉE r126 R (M1, sondes de bascule champ par champ) : la graine T₂ du point fixe méridien (DATA['🧮']['🌡️🎱'], MERIDIEN.figerGraine au début de computeRadiativeTransfer) est prise après le calculateAlbedo d'initForConfig, à la T̄ de DÉPART (clic −27,1 K, relance −35,5 K) ; à T̄ égale le point fixe glace ↔ T₂ a plusieurs solutions et la graine choisit (ΔA 0,0030 ≈ 1,07 W/m²) : clic avec la graine de la relance 5,597 → 4,873 ; vrai équilibre = relance itérée (4,815 à 620 ppm, 3,0 à 560) ; orange : 📱 −0,06, 🪼 +0,02, 441 Ma 0,8–2,1 K. Correction : refiger la graine au méridien résolu à la T̄ d'arrivée et boucler jusqu'à concordance (coût linéaire) → r127 ; r127 GR ❌ (3 variantes, M1) : graine refigée à l'arrivée (G) → clic = relance à 0,04 K mais dépendance à T₀ 1,4 K (plusieurs points fixes de la boucle graine → arrivée, ou état d'éval figé à T₀ : réfutateur 50 %) ; graine canonique (G2, G3) → T₀-indépendant à 0,07–0,16 K mais 🏂 tombe à −46,6 °C puis « calotte ↔ T₂ sans point fixe » (HEAD −34,7) : la graine porte une vraie mémoire de branche ; coût ×1,2–2. Défaut de fond = multiplicité du point fixe glace ↔ T₂ à T̄ égale (SCIE, OHT60) |
| G | configs frontière retirées, chaîne complète, orange régénérée, validateur | χ²_ν après δ ≤ 1,5 | r126 (M4) : chaîne depuis ⚫ PLANTE au clic 🎇 → 🔥 (Search ☯=0, Δ −1 960 contre tol 1 669 ; régression bissectée : 36486a8 « nuages par zone GOCCP », c8be3e3 passe) ; depuis 🦠 plante au clic 🦕 6 (203,55 → 179,45 Ma : calotte ↔ T₂ sans point fixe, écart 0,077 K) ; chaîne 🦕 → 2025 passe. Composite 136 points : aucun gel hors glaciations datées (Sturtien/Marinoen −34 °C ✅), 2000 13,96, 2025 14,52 ; validateur χ²_ν 2,26 → 2,28 après δ (critère 1,5 ❌) ; Précambrien 1,48 ✅ ; Phanérozoïque 3,45 → 1,70 (δ −6,1 K, 23 % dans ±1σ) ; Quaternaire 1,84 (minima trop chauds, cycles trop faibles) ; plafond chaud : 216–34 Ma orange 17,7–21,5 °C à 654–1 269 ppm, Turonien −15,5 K, PETM −12 K, 482 Ma −17 K ; pentes orange 2,6–5,9 K/doublement contre cyan 3,9–7,6. Rapport _sondes/r126_valider.txt. Reste : réparer 🎇→🔥 et la non-convergence de 🦕 6, puis chaîne d'un seul tenant ; r127 HA ✅ intégré (réfutateur confirme 90–95 %) : crash 🎇→🔥 = l'Init à intérieur fondu fermait 🧲🌕 sur l'OLR du 1er calculateAlbedo (399 865,7) au lieu de l'opérateur des évaluations (402 038,5) → fermeture par une évaluation figée ; + sauvegarde d'Anderson par le pas simple dans transfertStratoStable (cycle de période 3 à ☄️ 3). Chaîne ⚫ → 🦠 passe (🔥 2 550 °C, ☄️ 3 602,7, 🦠 313 °C) ; 📱 identique au bit ; chemin 🪼 + 4 clics identique au millième. RESTE : 🦠 💫 1 plante (CALOTTES.colonne appelée dans un monde à 586 K / 313 atm, c_p molaire à 3 000 K), déjà avant 36486a8 ; 🦕 6 « calotte ↔ T₂ sans point fixe » ; r128 ✅ intégrés (réfutateurs confirment) : (a) colonne des calottes à la loi de Dalton (p_a = 🎈(1 − x_v), x₀ = e/(p_a + e) < 1 ; Pierrehumbert 2010 § 2.6–2.7) : 🦠 💫 1 ne plante plus sur les calottes (x₀ était 8,6) ; (dk) cycle de période p du point fixe calotte ↔ T₂ détecté et arrêté au pas de plus petit |ΔT₂| (comme l'arrêt « saut ») : 🦕 6 converge (21,52 → 19,39), 20 clics jusqu'à 🦣 passent ; 📱 −1,4e-5 K, chemin 🪼 15,098 / 14,310 / 14,873 / 5,589 / 4,916. RESTE : 🦠 💫 1 plante ensuite dans transfertStratoStable (173 °C, mésosphère oscillante) ; cause amont probable : 🎈 de l'Init = air sec seul (0,867 atm) au lieu de l'air + vapeur de l'océan chaud (~75–100 atm) ; marge du dôme posée cellule par cellule (calotte discontinue en climat) ; r129 CH (M1, HEAD b2faece) : chaîne 🦠 → 2025 D'UN SEUL TENANT, 136 points, aucun gel hors glaciations datées, 🦕 6 passe ; 2000 13,98, 2025 14,54 ; validateur χ²_ν 2,25 → 2,26 (δ +0,12) ❌ ; Précambrien 1,48, Phanérozoïque 3,42 → 1,71 (δ −5,98, pente orange 2,6 contre cyan 3,9 K/doublement), Quaternaire 1,81 (cycles trop faibles), instrumental 0,01. r129 PA (M4, réfutateur confirme) : la vapeur de l'Init était calculée contre l'AIR SEC et 🎈 jamais recalculé (w gelé à 0,445 de 586 à 446 K ; les 313 atm de 🦠 = air fictif) → loi de Dalton en forme fermée (a² + (e − p₀)a − εp₀e = 0, x_v = e/p_s exact) + seuil d'ébullition par Dalton : 🦠 devient TEMPÉRÉ (11,5–19,6 °C, dans la cyan, au lieu de 313 °C), chaîne ⚫ → 1a passe, puis NaN de la glace saisonnière à 1a → ⛄ (état hors DATA) ; 📱 +0,026, 🪼 +0,28 (q exact εe/(p − (1−ε)e)) → à intégrer après chaîne complète (r130) ; r130 NAN ✅ intégré (réfutateur confirme par test discriminant, 95 %) : le NaN de 1a → ⛄ n'était pas la glace saisonnière mais le cache _Do/_Ch de meridien.js (diffusivité océanique, Held) qui inversait la table de Trenberth & Caron au rayon de l'époque du 1er appel : une page partie de ⚫ (5 096,8 km) avait un transport (6371/5096,8)² = 1,56 fois trop fort sur toute la chaîne → T₂ part à −807 K à 1a → ⛄ ; correctif : rayon d'aujourd'hui, celui de la mesure (TIMELINE 📱) ; intégré avec la vapeur de l'Init par Dalton (r129 PA) : 📱 14,401 (+0,026), 🪼 15,374 / 14,311 / 15,014 / 5,865 / 4,961 ; 🦠 → 1a → ⛄ → 1b → 🏂 passe, l'historique de page n'a plus d'effet. RESTE : depuis ⚫, la chaîne plante à 🔥 → 🦠 dans transfertStratoStable (cycle exact de période 3 Anderson/pas simple à 80,8 °C, écart 0,096 contre tol 0,05 ; masqué jusque-là par le transport ×1,56). r130 QA (M4, mesure) : refroidissement DMG du moteur −3,0 K (Tierney −6,1, Annan −4,5), PORTÉ À 100 % PAR LES GAZ ; calottes nord +0,54 Mkm² contre +19 mesurés (≈ 1,4 m de niveau marin contre 125), forçage d'albédo des calottes NUL ; Antarctique effondré à 3,4–3,9 Mkm² dès 2,58–0,73 Ma (14 mesurés) ; N₂O figé à 275 ppb (carottes ≈ 200 au DMG, −0,62 K) ; poussières absentes ; r131 ST ✅ intégré (réfutateur rejoue, 95 %) : le cycle de période 3 de 🔥 → 🦠 vient d'une discontinuité de G au changement de maille de la tropopause (saut 0,245 K sur 0,007 K de profil, répétable au bit) → cycle détecté puis bissection sur la paire où r change de sens, arrêt au profil de plus petit écart (0,0508 contre tol 0,05) ; 📱 et 🪼 au bit, 1 seul déclenchement en 145 clics. Réserves du réfutateur : tracer l'écart gardé, exiger une revisite à |r| non décroissant. CHAÎNE ⚫ → 2025 D'UN SEUL TENANT (145 points, aucun gel hors glaciations datées) : 🦠 → 2025 χ²_ν 2,38 (r129 : 2,26) ; Précambrien 1,46, Phanérozoïque 1,92 (δ −6,46 ; 🍄 −1,3 à −4,9 K depuis r130), Quaternaire 1,73, instrumental 0,00 ; 2000 14,10, 2025 14,64 ; Hadéen 1 297 (🔥 ☄️ 1 524 contre cyan ponctuelle 1 453,5). r131 AN ✅ intégré (test direct passe, 441 Ma observé et non veto) : effondrement de l'Antarctique à 730 ka = instabilité de Schoof sans borne parce que robustesse() rangeait une cuvette marine (77° S, socle −594 m) au cœur du dôme ; cellules sous la mer englacées après la terre émergée, la moins profonde d'abord (Weertman 1974, Schoof 2007, Bentley 2014) : Antarctique 14,9–16,4 Mkm² sur tout 🦣 (HEAD 3,1–3,8 ; ICE-6G ≈ 14) ; 📱 −0,0015 ; chemin 🪼 15,374 / 14,302 / 14,960 / 5,470 / 5,321 (point bistable : écart clic/relance 0,90 → 0,15 K). RESTE : calottes nord (Laurentide), N₂O des carottes, pasPropre sans perte marine ; r132 GA ✅ intégré (réfutateur confirme) : revisite à écart non décroissant + écart gardé dans _hystDiag.strato ; 📱 et 🪼 au bit. CHAÎNE ⚫ → 2025 au HEAD (avec r131 AN et GA) d'un seul tenant : 🦠 → 2025 χ²_ν 2,10 (r131 2,38) ; Précambrien 1,41, Phanérozoïque 1,59 (δ −5,69 ; 🪼 +1,1, 🍄 +3,6 K : effet de l'Antarctique tenu), Quaternaire 1,78 (δ +0,04 ; amplitude 🦣 toujours 3,9 K ; nord +1,9 Mkm² au DMG contre +19), instrumental 0,01 après δ −0,61 ; 2000 13,60, 2025 14,24 (−0,5 K : Antarctique préindustriel 15,2 Mkm² au lieu de 3,8) → re-bary légitime du lot calottes. r132 LA (M4, mesure) : Laurentide = cinétique, pas équilibre (aEq nord 16,9 Mkm², étés et ELA justes) ; accumulation ×0,23 ; facteur ×1,5 bascule à 26,6 Mkm² (calage, ECHECS) ; loi manquante = P par classe de longitude. r132 GA b : forçage CH₄ ×1,78 Etminan = repli de la quadrature à 2 000 points (bande dense juste) ; N₂O des carottes non fait (série à télécharger) ; r133 QU ❌ (réfutateur : schéma k-corrélé retenu parce qu'il passe, le convergé sort à 0,89 Etminan ; ECHECS) ; r133 PL : GPCP maillée absente ; le déficit d'accumulation du Groenland (70 contre 300) vient du rapport e_point/e_mesure de l'apport, pas du zonal (P zonale 366–381) ; r134 ❌ ×2 (ECHECS) : accumulation de Robin à constante mesurée bute sur l'air libre polaire trop froid (−10 K au Groenland) ; k-corrélé : le −7 % est le recouvrement au hasard, le mélange en η (RRTM) converge mais coûte ×1,5 ; r135 KM ✅ intégré (réfutateur confirme, + test hors réglage H₂O ×3/×0,3 dans ±2,1 %) : bande 1150–1450 cm⁻¹ en k du mélange CH₄+H₂O+N₂O paramétré par η, ζ (Mlawer 1997), 360 points, table HITRAN locale 21,9 Mo ; forçages CH₄ 368 → 700 / 700 → 1 800 / N₂O 275 → 200 à ≤ 2 % du raie par raie dense du moteur (HEAD +55/+80 % sur le CH₄) ; coût ×1,1 ; 📱 14,40 → 13,83 (dense 13,92 : biais de grille retiré) → RE-BARY À FAIRE ; chemin 🪼 14,783 / 13,911 / 14,410 / 5,329 / 5,132 ; r135 AL ❌ (ECHECS : air polaire zonal) ; r136 RB : re-bary du lot quadrature FROID 10 → 17 intégré (📱 frise 14,3435 ✅) ; chaîne ⚫ → 2025 d'un seul tenant : 🦠 → 2025 χ²_ν 2,22 ; Précambrien 1,40, Phanérozoïque 1,61 (δ −5,80), Quaternaire 1,87 (amplitude 🦣 3,08 K), instrumental 0,02 ; 2000 de la CHAÎNE 13,60 contre 14,26 ❌ : écart frise − chaîne 0,74 K (état porté) qu'aucune jauge seule ne ferme ; calottes DMG nord 3,3 / sud 15,0, préindustriel 2,26 / 15,22. r136 KH : k du mélange TIENT sur 🦠, 🍄, 🐊, 🦣 (bande ≤ 0,8 %, frise ≤ 0,11 K du dense ; vapeur ×6 : ≤ 1 %) ; coût 📱 ×1,19, 🦠 ×2,2 par le chemin de la sécante (pas la table) ; r137 FC (M1, mesure partielle) : écart frise 📱 − chaîne 2000 (0,74 K) = 0,25 K d'OCÉAN PROFOND transitoire (frise = équilibre, flux nul ; chaîne : 🧲🌊🔽 −0,22 W/m², physique contre le déséquilibre mesuré 0,5–0,9) + 0,48 K hérités de 🦣/🛖 (frise 🚂 13,49 contre chaîne 13,01), candidat : calottes portées (Groenland chaîne 2,26 contre 1,71 Mkm² mesurés) non encore substitué ; conséquence : le bary réglé sur la frise compare un équilibre à une observation transitoire. r137 SV (M4) : Illinois (Dowell & Jarratt 1971) au lieu de la bissection d'encadrement : mêmes bascules, racines à la tolérance en flux (0,03–0,04 K), −10 à −34 % d'appels sur les clics qui encadrent ; frises inchangées (n'encadrent pas) ; non intégré (gain modeste, _sondes/r137_IL.patch) ; chemin 🪼 au HEAD : 15,481 / 14,581 / 15,067 / 6,905 / 6,013 ; r138 (mesures, M1 + M4) : les 0,43–0,48 K hérités en 🚂 = CALOTTES MAL PLACÉES de la chaîne (0,24–0,36 K) + mémoire de l'océan profond (0,07–0,12) ; gaz, aérosols, forêt, banquise, T₂ : 0. La chaîne est FAUSSE, la frise juste : N_pol 0,91 Mkm² (Groenland fondu à l'optimum holocène sur la branche basse, ne repousse pas : accumulation ×0,2) ; calottes de montagne N_mid 0,58 (56,7° N, 2 110 m) et N_trop 0,48 (Tibet, NAÎT au préindustriel ; glaciers mesurés ≲ 0,05) : cellule par classe de socle sans hypsométrie ni chauffage du plateau ; Antarctique aEq 15,0 quel que soit le départ (posé 12,3 ; + plates-formes 13,9) : pas de flottaison, perte marine aux A, C idéalisés de MISMIP3d. Cible nord à juger par bande (N_pol ≈ 1,8–2,05 avec les glaciers arctiques). Ne PAS re-barycentrer sur ces 0,43 K ; r139 ❌ ×2 (ECHECS) : flottaison juste à l'équilibre (12,65 Mkm²) mais effondrement à 148 ka par le rang des cellules marines (r91) ; calottes de montagne = air libre des terres trop froid de 4–10 K contre CIRA-86 (P₂ de surface, boîte terre, gradient) ; r140 DC ✅ intégré (réfutateur rejoue au bit) : flottaison r139 + rang géométrique de dome() (cellule marine candidate seulement après toute la terre émergée du continent, la moins profonde d'abord ; Weertman 1974, Schoof 2007) : Antarctique posé 12,0–12,3 Mkm² au préindustriel et sur tout 🦣 (Bedmap2 12,3 ✅), 148 ka 12,14 (r139 8,73) ; 📱 14,3433 ; chemin 🪼 15,481 / 14,537 / 15,048 / 6,559 / 6,064 ; DMG posé 12,15 (pas RAISED : niveau marin sans calottes nord ; à η −134 m : 14,39). RESTE : 2ᵉ racine étroite 14,14–14,28 (socle uniforme par cellule) atteinte depuis un état porté > 14,1 ; clic 🚂 → 📱 depuis la chaîne 🦣 « pas d'équilibre (bistable) » (saut 0,137 W/m² sur 0,006 K), préexistant au HEAD. r140 AT ❌ (ECHECS : air des terres, surface HN −5 à −8 K) ; r141 SD ✅ intégré (réfutateur : témoin HEAD bistable, patch converge, au bit) : le saut de Δ au clic 🚂 → 📱 (−0,137 W/m² sur 0,006 K, tout sur le SW absorbé) venait de la vapeur sous la base des nuages bas (wSousBase +16 % en une marche) : le pas raccourci au niveau de condensation était compté au-dessus du nuage → compté sous la base, une ligne, sans garde ; clic 13,90 °C convergé ; 📱 14,3409 (−0,002) ; chemin 🪼 (M1) −0,02 à −0,10 K. Marches voisines restantes (tMoyen/fLiqMoyen, wSousMoyen, tEnclume au pas de 100 m). CHAÎNE ⚫ → 2025 (M4, HEAD + r140 + SD) d'un seul tenant, 145 points, 0 plantage, 0 gel parasite : 🦠 → 2025 χ²_ν 2,20 ❌ (Précambrien 1,42, Phanérozoïque 1,60 δ −5,77, Quaternaire 1,83 52 % dans ±1σ, instrumental 0,00) ; 2000 13,82 (r136 13,60), 2025 14,36 ; Antarctique posé 12,45 au préindustriel, 12,54 au DMG (Bedmap2 12,3 ✅) ; nord DMG 3,31 (ICE-6G +19 ❌) ; amplitude 🦣 3,59 K (DMG 10,22). Rapport collé en bas (r141) ; r142 MA (M1, registre) : tMoyen/fLiqMoyen, wSousMoyen, tEnclume interpolés au franchissement exact (v1.26.3, _sondes/r142_MA.patch) : marches retirées (fLiqMoyen ÷24, tEnclume inerte), mais elles ne pèsent que 2e-3 W/m² sur Δ ; tMoyen portait un biais d'un demi-pas (≈ 0,33 K trop froid) : 📱 −0,016, chemin 🪼 −0,05 / −0,04 / −0,01 / −0,09 / −0,20 → réfutateur en r143. Le VRAI saut près de 📱 : +0,237 W/m² à 13,51 °C = banquise tout-ou-rien de l'arc 9 de S_mid (C50). r142 SR (M4, registre) : la 2ᵉ racine de l'Antarctique (14,33) est un artefact : boîtes de socle uniformes par cellule qui se recouvrent dans une classe → socle « vu » qui remonte vers le large (h* 721 → 544 m) ; hypsométrie marine mise en commun (Q(s) monotone, _sondes/r142_SR.patch) : racine unique 13,84 (🚂) / 13,73 (DMG) depuis 8 départs, 📱 et 🪼 au millième, mais posé 13,24 contre Bedmap2 12,30 : l'ancien accord tenait à l'artefact ; à intégrer en lot avec la perte marine mesurée (A, C de MISMIP3d −35 % contre Rignot 2019) → r143 ; r143 MA ✅ intégré (réfutateur confirme 85 % : biais de demi-pas mesuré sur 160 colonnes, −0,19 K en moyenne, −0,30 K aux pas de 100 m ; ni garde ni calage ; −0,20 K de 🪼 4 = pente de Hu 2010 ×4–5 en climat froid) : 📱 14,325. r143 SG ❌ (ECHECS) : le saut de banquise à 13,51 °C n'est pas un tout-ou-rien de f mais un PLI DU POINT FIXE MÉRIDIEN à l'échelle d'une cellule de 3° (une latitude = une T) ; arc gelé de la cellule (Wagner & Eisenman 2015) retire la marche mais fait diverger le point fixe (🚂 → 📱, 🪼 3–4 plantent), 📱 −0,135, banquise S 21,9 → 24,3 contre 18,5. r143 AC (M4, registre) : SR + A de Glen d'Arrhenius (Cuffey & Paterson 2010) : racine unique 13,64, 📱/🪼 au millième, mais posé 13,24 contre Bedmap2 12,30 inchangé (figé par ≈ 0,95 Mkm² de cellules marines peu profondes de la table, −54 à −106 m) ; décharge à l'équilibre 1 391 contre 2 163 Gt/an (Rignot 2019) = ACCUMULATION de l'Antarctique −29 % (1 499 contre SMB 2 098 ± 133), pas A. Maillons restants : socle marin de la table, neige antarctique, profil T de la colonne ; r144 PF (M1, registre) : le pli de la banquise à −58° est un artefact de résolution (latitude de 4° à T unique, part gelée ∝ √δ, alors que la longueur de diffusion ≈ 25° de latitude), avec hystérésis selon l'histoire de l'évaluation ; arc gelé de la cellule + glaceConcentree (c_H·q explicite) : plus de saut, 200/201 convergés, 🚂 → 📱 13,785, 📱 −0,025 ; 🪼 et banquise en Mkm² NON mesurés → r145. Défaut préexistant trouvé : la marche de concentration t ≥ 1 (C33) est morte par arrondi (Σ 1/24 = 0,9999999999999996) : le HEAD tourne avec c_H partout. r144 NA ❌ (réfutateur infirme, ECHECS) : neige antarctique −29 % = terme Wr de Clausius-Clapeyron, référence T_mes = P₂ seul de North 1981 alors que le profil calculé porte un reste de −7 à −10 K aux pôles (P/GPCP 0,48 à 88,75° S même à 📱) ; correctif « reste de l'époque » : SMB 2 106 Gt/an, mais il annule le reste climatique (DMG non testé), compare un brut à un net (sublimation), Groenland aEq 1,10 → 2,50 contre 1,71 ; à refaire avec une référence FIXE (r145) ; r145 PT (M1, registre) : marche morte de concentration NEUTRE (0 appel t ≥ 1 sur 160 000) ; r144 PF sans plantage (🪼, chaîne 🦣 66 → 🚂 💫 tous convergés), 📱 −0,025, mais S max 21,85 → 23,99 contre NSIDC 18,5 : le bord continu expose l'océan Austral déjà trop froid vers 58–64° S → lot avec ce maillon. r145 NF (M4, registre → r146) : neige des calottes contre une référence FIXE = profil du moteur à 📱 figé (méthode des anomalies, Huybrechts 2002 ; data/profil_mesure_gpcp.js) : Wr = 1,0000 à 📱 (invariant tenu) ; 🚂 : Antarctique 104,8 → 144,8 kg/m²/an (Arthern 143 ± 4 net), Groenland 54 → 116 (Bales 300) ; DMG/🚂 0,55 conservé (carottes 0,5–0,6) ; DMG : calottes nord 3,2 → 13,7 Mkm² (ICE-6G +19), refroidissement −2,86 → −4,03 K (Annan −4,5) ; 📱 −0,103 ; aEq N_pol 1,10 → 2,59 (cible bande 1,8–2,05 : plus près ; Groenland seul 1,71 : plus loin) ; CIRA-86 inutilisable (vide sous 789 hPa au sud de 65° S) ; r146 NF ❌ intégration (réfutateur infirme, chaîne M4, ECHECS) : chiffres reproduits au bit ; profil 📱 figé = 🛠 copie calculée (pas 🎯), anomalie appliquée à la neige et pas à la fonte, Arthern « ✓ » = brut contre net ; aEq N_pol à 📱 1,906 (HEAD, DANS la bande 1,8–2,05) → 2,414 ; chaîne : plantage bistable à ⛄ 💫 1 et 🏂 💫 1 (T̄ −33,68 °C, saut −2,9/−3,5 W/m²), calotte nord 8–11 Mkm² à 🦕/🦤/🐊 (18–20 °C), 2000 13,44 ; gains : DMG 8,83 °C (−4,09 K, Annan −4,5), nord DMG +12,0 Mkm² (ICE-6G +19), amplitude 🦣 4,48 K → registre, LOT avec l'air de surface 55–80° N. CHAÎNE HEAD 2e94342 (MA, M4) ⚫ → 2025 d'un seul tenant, 145 points : 🦠 → 2025 χ²_ν 2,19 ❌ (Précambrien 1,43, Phanérozoïque 1,60 δ −5,80, Quaternaire 1,82, instrumental 0,00) ; 2000 13,81, 2025 14,35 ; DMG 10,00 °C, nord 4,07 ; amplitude 3,79 K. Rapport collé en bas (r146 HEAD) ; r147 SB (M1, diagnostic 90 %) : le pli bistable de NF à ⛄ 💫 1 / 🏂 💫 1 = MARCHE DU MANTEAU NEIGEUX PÉRENNE DES TERRES (EARTH.manteauNeigeux, physics.js l. 277 : bilan net > 0 → couverture 0,95 d'un coup, sinon Roesch 0,37–0,46 en boule de neige) propagée en cascade aux 10 latitudes de S_mid par le point fixe méridien (T₂ −1,2 K, SW −2,9/−3,5 W/m²) ; NF la place dans la fenêtre de la racine (P S_mid −14 à −24 %) ; marche coupée : plus de saut ; PF ne la lève pas → part pérenne continue de la cellule (analogue de PF sur les terres) en r148. r147 SO (M4, registre) : la colonne d'eau est comptée DEUX FOIS sous l'Antarctique (table PALEOGEO rechargée d'eau, z = u/(1 − ρ_w/ρ_m), et profondeur() recharge : d ×1,45) → socle sec dans socleCouvert (_sondes/r147_SM.patch, 📱 au bit) ; mais l'aire posée passe à 14,86 (SR + SM) contre 12,30 : l'ancien accord tenait aussi à ce d trop profond ; la vraie cause de l'excès = le rang en profondeur couvre 0,76 Mkm² de plateau ouvert peu profond (63–72° S, libre à 0 Ma) avant les bassins intérieurs surcreusés ; correction dans le générateur (connexité à la mer ouverte) → CSV PaleoDEM absents en local (téléchargement 20 Mo à autoriser) |
| CHAINE | MESURE chaîne cyan complète (HEAD 91fa74d, bary 23,3/40/70, époques en parallèle M1+M4) : gels 🪼 435,76 Ma (597 ppm), 🍄 311,085 Ma (337 ppm), 🦣 0,601 Ma (232 ppm), chacun précédé d'un état froid intermédiaire (−1 à −6,5 °C, étendue 0,30–0,42) qui bascule au clic suivant même si le CO₂ remonte. Phanérozoïque non gelé : Δ orange − cyan moyen −7,3 K (19/25 hors fourchette froide), SANS dépendance au CO₂ (pente 4,7 vs 5,4 K/doublement) : plafond chaud ~22–23 °C (Turonien −14,1, PETM −11,2). Quaternaire : niveau juste (−0,2 K), amplitude 30 % de Snyder | 0 gel, orange dans la cyan | à faire : plafond chaud (masque WV 29 % vs 15 %, tropiques trop froids de ~2 K : T₂ −25 vs −28), état froid intermédiaire instable (calottes), amplitude quaternaire |
| X441b | MESURE (round 7, trace t441) : à 440,83 → 435,76 Ma les calottes restent à l'équilibre pendant les 29 évaluations à −1,9 °C ; c'est le SOLVEUR qui saute à −41,6 °C : l'état froid intermédiaire (étendue 0,30, arrêt « saut ») est une discontinuité de Δ(T̄) au seuil d'instabilité de la grande calotte, pas un équilibre stable | un état froid stable à étendue 0,3–0,4 (Pohl 2014, Rose & Marshall 2009) | ✅ r118 (deux mesures M4/M1 ; XB confirmé 70 %, XA non confirmé 35 % ; aucun code) : plus de saut du solveur sur le chemin 🪼 + 4 clics (155 résolutions « convergé » ; 441 Ma 5,587 / 436 Ma 4,943 °C, étendue 0,225/0,231, bord 51° N / 45° S) ; balayage du CO₂ à 441 Ma : branche intermédiaire stable ×1,5 → ×0,25 (étendue 0,20 → 0,37, bord 54° → 36°), pli entre ×0,25 et ×0,2 (−7,5 K, étendue 0,37 → 0,49), branche froide jusqu'à ×0,1 sans boule de neige ; hystérésis 3,7–6,4 W/m² contre ≈ 1,4 (Ferreira, Marshall & Rose 2011, EBM) et seuil 3–6× plus bas que Pohl 2014. DÉFAUT RÉSIDUEL → ligne SCIE | |
| SCIE | glace de mer par latitude (saisons.js resoudreGlace) : chaque latitude n'échange qu'avec la moyenne de sa bande → colonne BISTABLE (eau libre / dalle gelée, plus petite racine) : Δ(T̄) en scie (pente −0,58 W/m²/K moyenne, marches de +0,08 à +0,61 W/m² à chaque latitude de bord qui saute de g 0,19–0,27 à 0), 2,7 K d'indétermination de l'équilibre à 441 Ma selon le départ, crash « bistable » sur la branche froide (r118 XA) | Δ(T̄) monotone sans marche > 0,1 W/m² ; équilibre 441 Ma indépendant du départ à ±0,3 K ; 📱 ne gèle pas | à faire — r119 ❌ (deux implémentations, réfutateurs confirment le rejet) : diffusion de North entre latitudes voisines (WE15 éq. 6) appliquée aux harmoniques n = 1, 2 du schéma (g, plus petite racine) : la scie se DÉPLACE (5 marches > 0,1 W/m², bistabilité collective de bande, crash « bistable » à −10,27 °C, non-convergence N_mid), 441 Ma 4,83 → −2,2 °C, 📱 −0,9 K, glace de 📱 pire contre NSIDC, coût ×1,4–3. MESURE DU PRÉSENT (HEAD, NSIDC G02135 1981–2010, étendue Mkm²) : N mars 21,3 vs 15,4 ; N sept 12,3 vs 6,4 ; S sept 23,8 vs 18,5 ; S mars 5,2 vs 4,0 → glace de mer de 📱 TROP étendue (+40 à +90 %). Prochain maillon (crédence 55–60 %) : la fermeture harmonique elle-même (part gelée g, plus petite racine, moyenne annuelle imposée par le profil) → enthalpie E(t) intégrée en temps par latitude (WE15 éq. 1–9) ; test direct : NSIDC saisonnier + Δ(T̄) monotone ; coût à mesurer sur prototype avant tout ; r120 ❌ (deux transcriptions de l'enthalpie intégrée en temps, Newton sur le cycle périodique ; réfutateurs : rejet 97 %) : 📱 ne termine pas (crash « cycle périodique non atteint », S_pol : latitudes côtières à T̄ −8/−9 °C, glace pérenne sans flux de fond, épaisseur sans point fixe fini, carte annuelle non lisse) ; cause disputée : absence de flux de fond (55–75 %) ou intégrateur/fermeture (état caché tg dans Newton, épaisseur asservie à T̄ par la forme en écart ; 65–70 %) ; WE15 admet F_b = 0 (fourchette 0–10 de Thorndike) ; prochain essai : intégration PSEUDO-TEMPORELLE sur plusieurs années avec état porté (pas de Newton périodique), F_b = convergence océanique du profil + géothermie (déjà dans le moteur) ; r121 ❌ (deux implémentations pseudo-temporelles à état porté, 20–40 ans par appel, WE15 § 3 ; réfutateurs : rejet 92 %) : NSIDC s'éloigne (N sept 12,9–21,3 ; S mars 7,0–23,1), scie toujours là (5–8 marches > 0,1 W/m²), 441 Ma selon le départ −9,5 / 0,5 / 1,5 °C (11 K), 📱 −0,35 à −3,2 K ; coût ×1,07–1,5. CAUSE EN AMONT DÉSIGNÉE → ligne OHT60 : flux de fond NUL au-delà de 60° (transport océanique du profil arrêté), glace pérenne sans borne (8–25 m). Bloquée sur OHT60 |
| OHT60 | transport océanique du profil NUL au-delà de 60° à 📱 (convergence 0,00 sur les 20 latitudes polaires, toute la chaleur converge juste sous 60° : 65,7 W/m² à 58° S) : meridien.js agit sur τ = max(T, T_gel), et une latitude gelée en moyenne annuelle coupe le gradient — contre 175 ± 48 TW mesurés aux portes de l'Arctique (Tsubouchi et al. 2018) et un flux de fond sous la banquise de 2–5 W/m² (Maykut & Untersteiner 1971 ; Maykut & McPhee 1995) (r121) | transport océanique à 60°, 65°, 70° N/S contre Trenberth & Caron 2001 et Tsubouchi 2018 ; flux de fond sous la glace pérenne de 📱 dans 2–5 W/m² ; glace de mer de 📱 vers NSIDC | r122 ❌ (deux implémentations convergent sur la MÊME loi, diffusion sur T toutes surfaces, Rose 2015 § 4.2 — RÉPÉTITION de ECHECS 2026-12-02 « eau = T » ; réfutateur OA : integrable non confirmé, OB : rejet confirmé 88 %) : N60 0 → 155 TW (T&C 230 ± 45), N70–75 82–83 (Tsubouchi 175 ± 48, JPO 2018, 2005–2006, océan + glace), S65 0 → 276 (112 : ×2,5), flux de fond N 7–23 W/m² (SHEBA 7,5–12,4, Perovich & Elder 2002), NSIDC presque inchangé ; 📱 +0,04, 441 Ma +0,02, scie 3 → 2 marches. Rose 2015 juge cette forme « unphysical » sans son éq. 5 (seuil de lisière T_f − ηF_o/B) et l'épaisseur. CAUSE restante (65 %) : transport ADVECTIF sur la température de la MER (couche atlantique sous l'halocline), donnée de SST zonale à télécharger → bloquée sur téléchargement ; essai suivant possible sans donnée : éq. 5 de Rose avec H_min sourcé |
| STRATO | MESURE (round 8, deux sondes indépendantes) : transfertStratoStable (convergence/calculations_flux.js, STRATO_EVAL_MAX = 4) change de régime selon T̄ — couches basses figées à l'Init ou toutes mobiles, sommet 259–313 K — d'où une MARCHE d'OLR de 3–10 W/m² à albédo constant (620 ppm : −1,8 → −1,7 °C, 205,2 → 207,7 W/m²). L'état « −1,9 °C saut » de la chaîne est posé sur cette marche ; l'Init crashe aussi (« sans point fixe après 10 transferts ») | Δ(T̄) sans marche > 0,5 W/m² par 0,1 K ; aucun crash d'Init aux clics 440,83 / 435,76 / 326,87 / 311,085 Ma ; 📱 ±0,3 K | round 9 : marche = strates vides (tropopause > 1 hPa) ; solveur marche_temps continu là où une tropopause existe, non intégré ; reste le pli « sans tropopause » sous −2,5 °C (ligne TROPO) |
| TROPO | MESURE (round 9) : temperatureEnvironnement applique γ_Stone (≈ 1 K/km à T₂ −40 K) jusqu'au sommet ; la tropopause exige toutes les zones à T_strato ; sous −2,5 °C à 441 Ma aucune tropopause dans 130 km, OLR −10 à −15 W/m² | tropopause par zone contre radiosondes à 📱 ; tropopause partout dans la grille et Δ(T̄) continu de −14 à +8 °C à 441 Ma | ✅ 777c324 (round 10, Held 1982 sur mid + marche_temps) : pas ≤ 0,37 W/m² par 0,1 K, chaînes 🪼/🍄/🦣 sans gel, bary 11/40/70 (📱 14,36). Restent : pôles (parcelle, 6,7 km vs 8–9), tropiques (203 K vs 190–195, une seule T_strato), Paléozoïque −7 à −24 K, Quaternaire 2,8 K d'amplitude vs ~9, pente OLR 1,25 vs 2,09 |
| NUAGES_M | MESURE (round 11) : τ des nuages moyens au froid 3,7–5,2 vs 9–12 ISCCP-H (glace, sommet 230–250 K), 8,9 vs 6,7 à 📱 : contraste inversé ; eau empruntée aux nuages bas | τ_M et IWP par zone et phase contre ISCCP-H 2010 et CloudSat 2C-ICE, SW et IR ensemble | round 12 |
| PRESSION | MESURE (round 11) : O₂ 21 → 9 % coûte −3,7 K à 📱 (Wade 2019 / Payne 2016 : −0,5 à −1,1) | décomposition ciel clair LW / Rayleigh / nuages SW / diffusivité contre Wade 2019 | à faire — r116 SENS le désigne : O₂ 21 → 6,7 % à 482 Ma coûte −4,4 à −5,5 K (×4–8 sur Wade) ; décomposer en FORÇAGE INSTANTANÉ (eau, nuages, glace figés) : ciel clair LW (élargissement), Rayleigh, O₃ (fixe chez Wade), nuages SW ; l'albédo monte quand P baisse (suspect : réponse rapide des nuages ou de la glace) | ✅ r117 (deux décompositions M4/M1 ; aucun code) : à T̄ fixée, O₂ 21 → 6,7 % = FORÇAGE −5,3 W/m² (−4,6 à O₃ fixe), pas une sensibilité : Rayleigh +0,55 (∝ masse de colonne ✅, l'albédo de ciel clair BAISSE), O₃ −0,8 SW −0,7 LW, O₂ SW −0,1, vapeur −0,3, nuages bas −1,5 (eau +15 % : Γ_ℓ baisse avec p, seuil de pluie VOLUMIQUE, N par m³), LW clair −4,4 (élargissement, validé r87 contre Li 2009 : −4,12 vs −4,3 ± 0,5) ; la montée d'albédo à l'Init = nuages + O₃, pas la glace (surface +0,18). AUCUN maillon hors de sa loi ; l'écart ×4–8 à Wade 2019 est un écart moteur/GCM (Wade : O₃ fixe, nuages de signe opposé ; Poulsen 2015 signe opposé). Restent DÉCLARÉS sans loi qui tranche : N des gouttes par m³ ou par kg d'air sous une autre pression (signe du terme nuages, crédence 35 % qu'il soit faux) ; O₃ ∝ pO₂^0,19 (loi de modèles, Ji 2023 non relu). Crédence que O₂/pression porte le déficit de SENS : 25–60 % selon l'agent | |
| CAL482 | calottes S portées à 482 Ma (22 Mkm² dès ~525 Ma, 23,8 à 482) contre un Cambrien/Trémadocien sans grande calotte (Pohl 2016, Goldberg 2021, à lire) | naissance par le bilan de masse sous le climat du clic ; coût mesuré ≈ −0,8 W/m² / ≥ 1,5 K (r116 EB, 60 %) | ✅ r117 (deux diagnostics M4/M1 ; aucun code) : CONSÉQUENCE du climat, pas un maillon de calottes.js : la calotte S naît au 1ᵉʳ clic (525 Ma, sommet 86,5° S, air −30 °C, fonte nulle même à +8 K), non héritée ; bilan de masse conforme (accumulation 142 vs Arthern 143 ± 4, PDD 6,0–6,6 mm/°C·j vs 3–8, Antarctique moderne 12,28 Mkm²) ; seuil mesuré à 482 Ma par CO₂ multiplié : calotte présente à 22,7 °C de GMST, absente à 25,2 °C, sans hystérésis visible ; PhanDA 482 Ma médiane 32,1 : sous le climat publié le moteur n'a pas de calotte, comme la géologie (Goldberg 2021 sans glace avant 458 Ma) ; crédence 50–80 % (réfutateur KA : 525 Ma est dans la cyan, KT2018 12,7 °C) | |
| NEIGE_CAL | MESURE (round 11) : neige du Groenland 190–304 Gt/an vs 673 ± 77 (van den Broeke 2016) ; calotte nord DMG ≤ 6,6 Mkm² vs ~27 | accumulation contre Bales 2009 / Arthern 2006, puis bilan intégré (deux côtés) | round 12 |
| PALEO | MESURE (round 15) : orange 4–7 K sous HadCM3L-anom au Paléozoïque (pression/O₂ −3,7 K ; calottes 27–59 Mkm² −3 à −4 K ; albédo planétaire +0,016…+0,030 vs −0,01…−0,02) ; bistabilité à 441 Ma (−4,2 à +3 °C) par contraste terre–mer tropical de 24 K ; haute troposphère −7 à −10 K (300–150 hPa) | haute troposphère par zone (CIRA-86), WTG tropical (Sutton 2007), ciel clair vs CIRC, OLR clair vs pression (Goldblatt 2009), calottes vs étendues publiées | round 16 |
| NEIGE_TERRE | ✅ (round 17, bd8869a) : manteau neigeux des terres en bilan de masse + couverture Roesch 2001 ; aire enneigée HN RMS 11,5 → 8,2 Mkm² vs Rutgers ; 📱 14,26, 441 Ma 5,06 °C ; bistabilité 441 Ma déplacée à [−6,25 ; +2,75] °C, toujours présente |
| CYCLE_TERRE | ✅ (round 21, ec2d7ec) : terres forcées par l'insolation locale (Berger) ; neige HN RMS 8,19 → 6,03 Mkm² vs Rutgers ; 📱 14,34 ; Paléozoïque 2/19 dans la fourchette (r17 1/17) ; 🦣 55/63, amplitude 3,35 K |
| SOLVEUR_STRATO | ✅ (round 21 eade7f2, round 22 c8be3e3) : marcheStrates à pas local + transfertStratoStable ; 🔥 ☄️ 0,1 et 100 Ma passent ; 1er clic de 🦠 converge (pluie de Kessler) ; arrêt au 2ᵉ clic de 🦠 sur le SW à μ₀ rasant |
| NUAGES_ZONES | ✅ (round 36, 36486a8) : fractions de nuages par zone CALIPSO-GOCCP 2010 (lidar) ; réflexion vs CERES zonal trop +11,5 / mid +3,6 / pôle −1,6 W/m² (RMS 17,8 → 8,5) ; gradient polaire barocline 5,9 K/km (CIRA 5,6) ; bary 10/55/70, 📱 14,44 ; 🦣 59/63 ; reste : bas tropicaux +17–20 W/m² et enclumes absentes (vs ISCCP-H), Ts des calottes (niveau −3 à −5 K, Groenland sans fonte) |
| OZ56 | ozone par la photochimie à familles explicites (r56, ECHECS 2026-12-03) | profil ML ±20 % 50–1 hPa, colonne 292 DU, puis T strato vs CIRA et OLR clair 265,9 à T épinglée | ⚠️ forme 50–2 hPa passée, colonne et époques non ; branchement suspendu à la preuve que l'ozone cause le froid de 146–10 hPa (r57) |
| NIR60 | chauffage solaire proche IR de la stratosphère (r60, ECHECS 2026-12-03) | taux contre CS99 fig. 2 (écart CO₂), AFGL imposé ±2 K 70–8 hPa, 📱 couplé vs CIRA corrigé, vapeur 4–6 ppmv, OLR clair | ❌ seule : test 1 −23 % à 50 hPa sous la bonne définition, vapeur 7,7–7,9 ppmv ; à rejouer en paire avec un piège froid tropical (r61) |
| CPT61 | point froid tropical par remontée de Brewer-Dobson sur la couche 0 globale (r61) | T_cp ±2 K de ~191 K, vapeur d entrée 3,5–4 ±0,7 ppmv | ❌ T_cp +7 à +11 K, piège inerte ; il faut une TTL tropicale à équilibre radiatif propre (r62) |
| TTL62 | TTL tropicale à équilibre radiatif propre + remontée uniforme (r62) | AFGL tropical imposé : LZRH 125 ±10 hPa, T(100/70/50) ±2 K ; puis point froid et vapeur d entrée | ❌ 0b : 50 hPa −4 à −5 K, 100 hPa trop chaud ; w(p) et ozone SW 30–50 hPa à mettre en fiche (r63) |
| OZ63 | chauffage SW ozone par couche (r63 piste O) | ±15 % contre FR99 LBL même cas | ⚠️ non concluant (cas FR99 non reproduit) ; défaut d implémentation prouvé : faisceau réfléchi réparti selon la forme descendante (éq. 14 LH74) |
| W63 | TTL + w(p) mesuré (r63 piste W) | AFGL tropical ±2 K, point froid, vapeur d entrée | ❌ 50 hPa −7 K (chauffage radiatif net −0,25 K/j), point froid ✅ 191,5 K, vapeur d entrée 0,6–0,9 ppmv (humidité MW) |
| OZ64 | répartition ozone LH74 éq. 14 (r64 piste E) | moteur = calcul indépendant ±1 %, 📱, bary, reprises | ✅ intégré (bary 10/45/70, 📱 14,36 °C) |
| LW64 | LW total sur AFGL tropical contre Mlawer 1997 LBLRTM (r64 piste L) | ±15 % ou ±0,05 K/j 100–10 hPa | ❌ le moteur refroidit trop peu de 0,4 à 1,1 K/j de 70 à 10 hPa ; cause non identifiée (O₃ LW ?) |
| H64 | vapeur de la TTL par air détraîné saturé (r64 piste H) | entrée 3,75 ±0,7, piège actif, HU 200 hPa, 441 Ma | ❌ tautologique ou plantage ; HU haute troposphère trop sèche (MW) |
| TX65 | haute troposphère extratropicale (r65) | profils mid/pol 850–200 hPa ±3 K contre CIRA zonal, tropopause de zone | ❌ coupure à T_strato globale (300–200 hPa) + couche limite sans inversion (850–500) ; couplé, plafond chaud creuse l OLR clair |
| RCE66 | stratosphère du moteur contre RCE publiés aux mêmes entrées (r66) | konrad/RRTMG ±3 K 150–1 hPa ; MW67 ±5 K | ✅ konrad (bilan net juste par compensation LW/proche IR) ; froid du 📱 = ses entrées (nuages, vapeur) + dynamique sans fiche ; strate du sommet −5 à −7 K (maillage) |
| S67 / N67 / D67 | maillage du sommet, proche IR par gaz, Brewer-Dobson (r67) | ±1 K colonne fine ; ±20 % FR99 ; conception | ❌ / ❌ diagnostic / conception : la stratosphère n est plus le maillon de la surface (effets ≤ 0,05 K) |
| P68 / B3a68 | plafond chaud décomposé (482 Ma, PETM) ; une évaluation = un état méridien (r68) | décomposition fermée ; Δ(T̄) fonction | diagnostic : O₂/pression −4,7 K reconfirmé (482 Ma seul) ; ECS 3,48 → 2,96 K du 📱 au PETM (baisse au chaud ; fautif 50 %, CAM4/CAM5 divergent) ; B3a ✅ déjà vrai depuis 8b15fd6, branche inerte retirée ; colonne SW au T₂ résolu : 441 Ma −2,25 K, non intégrée (contradiction avec ≤ 0,06 K, boucle sans crash) |
| C69 / K69 / N69 | colonne SW au T₂ résolu ; B3b ; nuages au chaud par APRP (r69) | colonne à 1e-6 ; crash des non-équilibres ; fourchette multi-modèle | ❌ C (stratosphère du transfert après l'albédo ; 441 Ma à 620 ppm mal posé : Δ plat, tout en « saut » ; colonne calculée avant les surfaces géologiques = défaut HEAD) / ✅ K intégré / ⚠️ N : SW nuages APRP 0,345 → 0,14 au PETM, 70 % par la saturation de Klein à ±3 K (choix) |
| L70 / INT71 | nuages bas SST + EIS (r70) ; une seule histoire de l'intérieur (r71) | — ; phase magma identique au bit quelle que soit l'époque cliquée | ❌ L (pas d'inversion dans le profil) / ✅ INT71 intégré : magma sous 🔥, courbe posée une fois, ΔT ≤ 4e-6 K, Init frise −15 s ; reste : un clic frise hérite de l'état du clic frise précédent (−0,026 K sur 📱) ; X70 interrompu, à relancer |
| X72 / F72 / C73 | point fixe méridien (r72 X) ; héritage frise (r72 F) ; calottes plus rapides (r73) | 441 Ma : 0 saut avec le mélange λ (XA) ; frise → frise au bit ; calculer identique au bit | ⏸ X (🍄 1 : marche de calotte au bord de cellule) / ✅ F72 intégré (FB) / ✅ C73 intégré (B, ×1,3 sur calculer) ; bins par phase en essai |
| M74 | point fixe méridien continu (λ glace de mer + bord de calotte) | λ : 441/436 Ma convergent, 📱 +0,0002 K ; 🍄 1 : marche de S_mid = pli de B(a) + méthode de racine (F(a) = B(a; a) n'a qu'une racine) | ⏸ non intégré : 🍄 1 saute encore, 🍄 3 +4,4 K non attribué → r75 |
| R75 | 🍄 3 attribué ; marche S_mid localisée | bins par phase = fausse branche froide (🍄 3 0,62 → 7,06 à 2 000 bins) ; λ −0,007 K ; marche dans eqAncien | ✅ λ + 2 000 bins partout intégrés / ⏸ calotte (MB : thC retiré) et double racine 441/482 Ma → r76 |
| R76 | encadrement périmé ; air propre des calottes | tous les resoudre « convergé » (🍄 1, 441 Ma, chemin) ; 📱 au bit | ✅ RA intégré (encadrement vérifié + air hors point fixe à dT) / ⏸ θ_C dans l'air et la mesure GPCP → r77 |
| R77 | air propre des calottes + eMesure ; O₂/pression à 482 Ma | θ_C : test au plateau mal posé (peau contre abri) ; O₂ : termes dans leur loi, écart au GCM = forçage d'ozone et nuages | ⏸ θ_C → r78 (névé, Loewe 1970) / ✅ O₂ diagnostiqué, argon manquant → r78 |
| R78 | air propre rejugé au névé ; argon | θ_C : test non discriminant (pente) ; argon juste, pression fausse par vapeur ×3,1 et g de surface | ❌ θ_C non intégré / ⏸ argon → r79 avec la pression complète |
| R79 | argon + vapeur et g de colonne ; forçages contre priors HadCM3L | pression : loi juste, vapeur de colonne −34 % (profil unique trop sec) → 🎈 −1,15 hPa ; forçages exacts à leur source, écart paléozoïque porté à ≈ 6,3 K par la réponse O₂/pression | ❌ pression non intégrée / ✅ forçages diagnostiqués → r80 : vapeur zonale, réponse à la pression |
| R80 | vapeur zonale (convexité) ; réponse O₂/pression terme par terme | convexité = 64 % du manque de vapeur, mais OLR clair −14 W/m² démasqué (📱 +7,4 K) ; pression : profil/nuages bas +2, élargissement +2,5, glace +1,6–2,7 K, aucun terme faux ; 🍄 3 = 311 Ma | ❌ vapeur non intégrée / ✅ pression diagnostiquée → r81 : unité du CO₂ des proxys (pCO₂ contre ppm), OLR clair |
| R81 | unité du CO₂ PhanDA ; déficit d'OLR clair | CO₂ PhanDA = pCO₂ (CO2SYS type 4) : tenu en pression partielle, 482 Ma +1,19, 441 Ma +1,59 K, 📱 inchangé ; OLR clair : transfert par zone neutre (+0,27), déficit dans le profil de T (stratosphère globale trop froide) | ✅ CO₂ intégré (076ef27 / 3c6299c) / ❌ OLR → r82 : stratosphère par zone, HR extratropicale |
| R82 | stratosphère ; humidité extratropicale | strato : aucun maillon (bruit de grille ±10 K au-dessus de 8 hPa, 9ᵉ round) ; humidité : convexité saisonnière ferme mid, pôle −35 % faute de vapeur advectée | ❌ rien d'intégré → r83 : nuages bas sous pression, vapeur polaire advectée |
| R83 | nuages bas sous pression ; vapeur polaire | nuages : un seul terme, Γ_ℓ(p), juste ; N volumique conforme ; vapeur : transport latent juste, la borne ne mord pas, pas d'inversion polaire | ✅ diagnostics, rien à intégrer → r84 : O₂ ordovicien relu à la source, inversion polaire |
| R84 | O₂ ordovicien relu ; inversion polaire | O₂ : ancien encadré hors règle, mais jeu de sources non fixé (9,5–12 % / 14,3–17,7 %), effet ≤ 0,8 K ; inversion : fermeture de colonne et air du bord réfutées ; OLR de zone North linéaire ≠ transfert | ❌ rien d'intégré → r85 : jeu unique de sources O₂ ; OLR de zone de MERIDIEN contre transfert |
| R85 | O₂ par jeu unique ; OLR de zone North contre transfert | O₂ : jeux composés réfutés par leurs propres critères (GEOCARBSULFOR-2023, familles) ; modèles cohérents 5–6 % à 482 Ma, halite contre ; B : corde du transfert compatible à 📱, +12–16 % au Paléozoïque (+0,65 K en sonde) ; Jensen +4,5 W/m² | ❌ rien d'intégré → r86 : O₂ mesure > synthèse ; B par clic ; Jensen par époque |
| R86 | O₂ mesure > synthèse ; B par clic ; Jensen | O₂ : Mills 2023 (6,70 / 13,34 %), halite écartée par Mills, CH₄ en fraction ; Paléozoïque −0,4 à −1,2 K ; B : pente r85 = artefact, corde ≈ North, résidu = courbure ; Jensen varie ≤ 0,5 W/m² | ✅ O₂ intégré (1a44323 / 15efbee, état 47) / ❌ B, Jensen → r87 : élargissement des raies contre raie par raie publié ; table des maillons |
| R87 | élargissement des raies ; table des maillons du déficit | élargissement juste contre Li 2009 (−4,1 contre −4,3 W/m²) ; table à 482 Ma : O₂/pression +4,4 K (GCM +0,7), calotte 23,8 Mkm² et nuages sans rétroaction de fraction ensuite | ✅ diagnostics → r88 : seuil de pluie des nuages bas contre la bruine mesurée ; ozone contre O₂ ; calotte cambro-ordovicienne contre la géologie |
| R88 | seuil de pluie ; calotte cambro-ordovicienne ; ozone | seuil volumique juste (déclenchement local r_e 14 µm, profondeur ∝ N) ; calotte de 525/482 Ma contraire au registre, née du froid global, étendue de Weertman jamais mesurée ; ozone : jauge dans l'enveloppe, fiches corrigées | ✅ diagnostics, citations corrigées → r89 : fraction des nuages bas par la stabilité (EIS) ; sommet des nuages bas continentaux ; étendue d'équilibre des calottes |
| R89 | étendue de la calotte terme par terme ; couche mélangée stationnaire (Lilly/BW97) | calotte : 525 Ma = froid polaire (17,5 Mkm² sans effet propre de la glace), termes non réfutés mais fonte de marge, dôme, Antarctique 📱 (aEq +20 %) non testés ; couche mélangée : RF01 observé juste, LWP stationnaire et VOCALS faux sans bruine, coût ×3 000 ; EIS ≈ 0 = troposphère libre du moteur | ❌ rien d'intégré → r90 : troposphère libre subsidente sèche au-dessus des eaux froides (WTG) ; couche mélangée en formes fermées + bruine ; fonte d'ablation contre PROMICE |
| R90 | troposphère libre WTG au-dessus des eaux froides ; fonte d'ablation et Antarctique actuel | WTG : parcelle des eaux chaudes trop chaude (EIS +1 à +7 K), loi rejetée ; la troposphère libre du moteur est JUSTE (θ700 à < 1 K) : EIS ≈ 0 = surface de zone sans eaux froides ; calottes : fonte sous air mesuré non réfutée à S6, trop faible au-dessus de 1 000 m par le terme turbulent ; air polaire et Groenland trop froids ; perte marine −35 % (Rignot) ; aEq Antarctique = plafond du continent | ❌ rien d'intégré → r91 : profil zonal polaire contre climatologie à 2 m ; perte marine et flottaison contre Rignot/Bedmap2 |
| R91 | air polaire zonal à 2 m ; perte marine et flottaison de l'Antarctique | Arctique −6,5 à −7,5 K contre ERA5, asymétrie HN − HS au mauvais signe (ASR HN − HS −4,5 contre < 0,2 W/m²), convergence polaire −16 %, océan nul au nord de 60° N, banquise nord +59 % ; décharge antarctique −35 % par la géométrie de bordure, flottaison sans effet ; commentaire A(T) de calottes.js corrigé | ❌ rien d'intégré → r92 : symétrie hémisphérique de l'albédo ; branche océanique sous la glace et transport transéquatorial |
| R92 | océan sous la glace et aux tropiques ; symétrie N/S de l'albédo | BUG : la loi directe du transport océanique (bornée à T_gel) n'est pas l'inverse de son inversion (non bornée) ; correction seule : N60 0,07 contre 0,23 ; inversion sur CIRA : tropiques dans les barres mais 🦣 20 plante et référence unique violée ; nuages identiques N/S, l'asymétrie mesurée est dans l'océan austral | ❌ rien d'intégré → r93 : inversion océanique cohérente (CIRA référence unique + glace observée ISCCP-H) ; banquise nord contre ISCCP-H |
| R93 | inversion océanique cohérente ; banquise nord | opérateur océanique = inverse exact de son inversion (bug réglé) mais test direct ❌ par la loi ∝ ξ à D commun (S ≈ 2 N contre N ≈ S) et la banquise ; plantage de 🦣 20 = état de calotte non déterministe contre la tolérance B3b (75 %) ; banquise : loi de gel juste sous air mesuré, excès par le froid et la durée ; marche de c du pack pérenne fausse au nord de 78° N | ❌ rien d'intégré → r94 : déterminisme du solveur (état de calotte entre appels) ; enthalpie de la banquise (Wagner & Eisenman 2015) |
| R94 | déterminisme du point fixe ; banquise par enthalpie | ✅ point fixe calotte ↔ T₂ par blocs (calotte figée par recherche) : 🦣 20 ne plante plus sous l'inversion océanique, non-régression à 0,03 K, coût ×1,01 ; WE15 : glace pérenne partout sans chaleur océanique sous la glace | ✅ SA intégré / ❌ WE15 → r95 : transport océanique par barrière continentale (gyres fermés) contre T&C N ≈ S ; diffusion atmosphérique sur profil mesuré |
| R95 | barrières océaniques ; diffusion atmosphérique sur profil mesuré | aucune loi publiée sans facteur pour l'OHT selon les barrières ; loi d'Armour juste aux moyennes latitudes, −37 à −60 % à 70° N sur le profil mesuré (part sèche ; inversion de surface) : le froid arctique est le prix du transport | ❌ rien d'intégré → r96 : inversion polaire (surface contre troposphère libre : transport et OLR de la calotte) |
| R96 | inversion polaire ; diffusion de la MSE de troposphère libre | colonne polaire sans inversion (6,08 K/km, T850 − T_s −8 contre −0,4 / −1,45) ; bilan de surface en nuit polaire non fermé sans F_c et U (2–10 K) ; aucune D publiée pour la troposphère libre, F60/F43 0,39–0,49 contre 0,62 à tous niveaux | ❌ rien d'intégré → r97 : couche limite saisonnière polaire (F_c par épaisseur de glace) ; structure latitudinale de D |
| R97 | couche limite polaire fermée par la glace ; fermetures publiées de D(φ) | inversion DJF juste (+6,5 à +9,5 K) à U SHEBA mesuré, mais épaisseur non fermée (F_w libre) et LW↓ d'été de la loi −31 W/m² ; aucune fermeture (Green, Stone, HL, BCT) ne donne F60/F43 (0,16–0,43 contre 0,62), le Sud passe déjà à D constant | ❌ rien d'intégré → r98 : loi de surface réelle du moteur sur la banquise et LW↓ d'été ; part stationnaire du transport HN |
| R98 | banquise réelle du moteur ; transport stationnaire HN | pas de bilan de surface sur la banquise (T_s = North–Cahalan–Coakley harmonique, OLR linéaire) : −9 à −10 K d'ensemble venu du profil méridien, automne −4 à −7 K ; stationnaires = 25–33 % du transport HN mais 26–28 % seulement de l'écart de forme ; aucune loi fermée | ❌ rien d'intégré → r99 : bilan de la calotte contre CERES ; diffusivité transitoire par hémisphère (Lapeyre & Held, ε_d local) |
| R99 | bilan de la calotte terme par terme ; diffusivité transitoire par hémisphère | Sud juste au sommet (60–90° S), Nord faux : ASR −13,7, OLR −27,6, océan 0 contre 7–16 W/m² ; loi de transport juste à 60° N sur ERA5, −44 à −48 % à 70° N ; LH03 juste au Nord, fausse au Sud et en N/S ; MMC robuste, Ferrel esclave | ❌ rien d'intégré → r100 : océan entrant dans l'Arctique ; surface trop claire au Nord (ciel clair −10,7 W/m²) |
| R100 | chaleur océanique de l'Arctique ; surface claire du Nord | l'océan s'annule au nord de 58° N parce que sa loi lit l'air zonal (−3,5 °C à 60° N) au lieu de la mer (+5,4) ; aucune diffusion à D commune ne porte N et S (chaleur atlantique advective) ; surface claire = conséquence de l'été trop froid de la dalle (jamais à 0 °C), loi d'albédo juste à fonte imposée | ❌ rien d'intégré → r101 : retournement atlantique par une loi fermée ; cycle d'été et d'automne de la mer polaire |
| R101 | retournement atlantique ; cycle d'été de la mer polaire | Gnanadesikan 1999 calé par son auteur (C sur 17 Sv), g' exige le sel, débit sans profil : aucune loi fermée ; palier de fusion déjà présent, Steele inerte : le cycle polaire suit la moyenne annuelle, à reprendre après | ❌ rien d'intégré → r102 : retour aux points orange hors cyan (Paléozoïque 5,6–8 K trop froid) par séparation des facteurs ; forçage CO₂ à haute pression partielle |
| R102 | séparation des facteurs 482/441 Ma ; forçage CO₂ contre raie par raie | Soleil faible = premier facteur froid, loi de Gough et son forçage justes ; le manque contre la cyan est l'énigme publiée de PhanDA (Judd 2024 : CO₂ trop bas pour compenser le Soleil) ; forçage CO₂ −5 à −12 % au-delà de ×8 (≈ 1–1,5 K) ; rétroaction claire juste | ❌ rien d'intégré → r103 : forçage IR à tropopause fixe et isotopologues ; ozone contre O₂ (pO₂^0,19) |
| R103 | forçage IR du CO₂ à tropopause fixe ; ozone contre O₂ | transfert IR juste à ±10 % du raie par raie jusqu'à ×64 ; courbure faussée par le REPLIEMENT de la grille de 2 000 points uniforme en λ (1 990 points : juste) ; colonne d'ozone dans l'enveloppe photochimique ; forme fausse (pic 3,5 contre 6,6 hPa à 📱, ne descend pas quand O₂ baisse) | ❌ rien d'intégré → r104 : quadrature spectrale sans repliement ; forme d'ozone par une loi (Chapman) |
| R104 | quadrature spectrale sans repliement ; forme d'ozone de Chapman | repliement ±6 % non monotone jusqu'à 20 000 points ; seul un k-corrélé trié sur le κ total à paramètre η (tables précalculées) passe (±0,3 %) ; Chapman pur faux en forme (transport, catalyse), AFGL étirée juste à ±20 % de 10 à 100 hPa | ❌ rien d'intégré → r105 : tables k à paramètre η précalculées ; air lu par les calottes contre Summit et l'Antarctique |
| R105 | tables k à paramètre η ; air lu par les calottes | k-corrélé η : aucune table sous 20 Mo ne passe (CO₂ mineur sous O₃, gaz mineurs moyennés sur les g ; borne idéale +1 W/m² d'OLR à G64) ; calottes : bilan de surface juste sous air libre mesuré (Summit −29,2, inversion 6,7 K), le froid du Groenland vient de la bande (−7,6 K) et de la colonne sans inversion sous 850 hPa | ❌ rien d'intégré → r106 : couche d'inversion dans la colonne polaire du transfert (stabiliteExtratropicale) ; gaz mineurs explicites par g |
| R106 | inversion dans la colonne polaire ; gaz mineurs explicites par g | la surface pol est juste en N+S, T850 trop froid d'≈ 8 K (pente de la colonne) ; bilan de neige sèche sous T850 mesurée trop chaud de 2–5 K sur la banquise (nuages du Groenland, pas de conduction ni de fonte) ; mineurs en recouvrement aléatoire justes, un schéma à ≈ ×1,03 (b1) passe tout sauf la surface, non tabulé | ❌ rien d'intégré → r107 : bilan de banquise mesuré (GOCCP, fonte, conduction) ; schéma b1 tabulé en η |
| R107 | bilan de banquise mesuré ; schéma b1 tabulé | banquise : la loi de neige aux paramètres SHEBA/GOCCP passe sous l'air ERA5 à 76–88° N (±2 K, épaisseur 1,8–3,4 m) mais gèle sous l'air du moteur (T850 13–16 K trop froid) ; la pente fausse est la couche limite polaire (droite de Held depuis la surface), pas le mélange N+S ; b1 tabulé échoue aux critères stricts (surface, profil chaud) mais reste 3× meilleur que la grille | ❌ rien d'intégré → r108 : équilibre radiatif-advectif de la basse troposphère polaire (Cronin & Jansen 2016) ; b1 jugé contre la grille actuelle et la précision publiée de RRTMG |
| R108 | équilibre radiatif-advectif polaire ; b1 contre la grille | RAE grise : passe sous l'apport mesuré seulement par τ0/β/b sans fiche, échoue sous l'apport du moteur (162 contre 196 W/m²) → le défaut de l'air polaire est d'abord l'énergie reçue par la calotte ; ERA5 et CIRA-86 se contredisent de 3,4 K sur la forme ; b1 meilleur que la grille sur 71/80 grandeurs mais chauffage stratosphérique et surface humide hors précision publiée | ❌ rien d'intégré → r109 : énergie reçue par la calotte arctique (arbitrage radiosondes) ; b1 à g resserrés et auto-élargissement |
| R109 | intégration de la surface de banquise ; b1 à g resserrés | loi codée (patch r109_IB) : Ts juste sous air ERA5 à 76–88° N (21/21), épaisseur 1,8–3,7 m quand la fonte est le surplus du même bilan ; défauts du patch : pression 850 hPa dans airNeige, deux lois de fonte ; chaîne non mesurée (M4 injoignable) ; spectre : l'erreur stratosphérique de b1 vient de H₂O 10–350 et de l'O₃, pas du CO₂ | ❌ rien d'intégré → r110 : patch banquise corrigé (pression, une seule fonte), puis chaîne sur le M4 |
| R110 | banquise, une seule loi d'énergie | pression de surface juste ; une seule loi d'énergie fait disparaître la fonte d'été au nord de 82° N (fonte 0,1–0,26 m, épaisseur 3,7–7,8 m) : le passage de r109 venait du calendrier SHEBA imposé ; manquent la chaleur latente et le déclenchement de la fonte (LW↓ d'été, variabilité de l'air) ; M4 injoignable | ❌ rien d'intégré → r111 : LW↓ d'été mesuré, σ journalier de T850 ERA5 arctique, chaleur latente dans le même bilan |
| R111 | déclenchement de la fonte de banquise | LW↓ d'été trop faible de 15–30 W/m² parce que Brutsaert est nourri par T850 ; σ de juin 2× Seguinot ; chaleur latente à T850 tue la fonte ; mémoire de l'état mouillé aide à 80–84° N seulement ; aucune combinaison sans coefficient ne passe | ❌ rien d'intégré → r112 : air de la couche de surface (similitude de Monin–Obukhov) entre l'air libre et la banquise, une loi partagée avec les calottes |
| R112 | air de la couche de surface (Monin–Obukhov, SHEBA) | prolongée jusqu'à 850 hPa, la similitude sort de son domaine (h/L 176–520) : surface trop couplée, banquise trop chaude, fonte 2–3 m ; la hauteur de couche limite décide de tout et n'a pas de fiche ; calottes justes au Groenland sous l'air du sommet d'inversion mesuré | ❌ rien d'intégré → r113 : hauteur de la couche limite stable par une loi publiée (Zilitinkevich) |
| R113 | hauteur de couche limite stable (Zilitinkevich 2007) | h turbulent 14–57 m, juste en ordre de grandeur pour la couche turbulente mais l'inversion réelle est une couche élevée rayonnante et advective de quelques centaines de mètres, absente du moteur ; banquise et calottes échouent | ❌ rien d'intégré ; boucle r105–r113 revenue au même maillon amont : colonne polaire et énergie reçue par la calotte (r96, r99, r108), sans loi publiée fermée trouvée ; M4 injoignable depuis r109 : aucune chaîne mesurable |

## Rapport du validateur — chaîne 🦠 → 2025, HEAD b2faece (r129)

```
VALIDATION orange / cyan — _sondes/r129_courbe_CH.js — 136 points, σ_moteur 0.5 K, σ_CO₂ par étage PhanDA (ECS 3.6 K)

1. Variations
   χ²_ν brut 2.25 ; décalage global δ = 0.12 °C ; χ²_ν après δ 2.26 ; dans ± 1σ : 49 % (attendu ≈ 68 %)
   N = 136, autocorrélation ρ₁ = 0.26, N effectif ≈ 79 ; séquences R = 63 pour 66.9 attendues (z = -0.7)
   critère : χ²_ν après δ ≤ 1,5 et z des séquences > −2 → ÉCHOUE

2. Segments  (N, χ²_ν brut, δ, χ²_ν après δ, dans ±1σ)
   Hadéen           1         —        —         —  
   Précambrien     18      1.71     3.02      1.48  72 %
   Phanérozoïque   39      3.42    -5.98      1.71  23 %
   Quaternaire     75      1.88     0.42      1.81  53 %
   instrumental     3      0.19    -0.31      0.01  100 %

3. Événements
   ⬜ non joué — Makganyene (boule de neige datée) : 0/0 points gelés
   ✅ Sturtien (boule de neige datée) : 3/4 points gelés
   ✅ Marinoen (boule de neige datée) : 3/4 points gelés
   ✅ aucune boule de neige hors des glaciations datées : 0 point(s)

4. Hors fourchette : 70 / 136
          652 Ma hysteresis 1b  T   27.01  cyan 11.05 / 13.82 / 17.07  +4.02 σ
       423.87 Ma 🪼             T    8.45  cyan 28.66 / 34.05 / 37.61  -3.75 σ
       435.76 Ma 🪼             T    4.96  cyan 18.6 / 24.36 / 29.02  -3.24 σ
        0.923 Ma 🦣             T   12.51  cyan 5.9 / 7.61 / 9.11  +3.07 σ
       91.645 Ma 🦕             T   20.62  cyan 30.68 / 35.56 / 41.14  -3 σ
        0.123 Ma 🦣             T   13.11  cyan 15.19 / 15.99 / 16.81  -3 σ
       0.0595 Ma 🦣             T   11.39  cyan 7.42 / 8.45 / 9.34  +2.82 σ
        55.85 Ma 🐊             T   21.07  cyan 29.06 / 33.59 / 37.82  -2.72 σ
      431.775 Ma 🪼             T    4.06  cyan 14.32 / 19.9 / 24.34  -2.7 σ
        0.802 Ma 🦣             T   11.14  cyan 5.1 / 6.79 / 8.33  +2.66 σ
           56 Ma 🐊             T   20.95  cyan 28.41 / 32.91 / 37.04  -2.63 σ
        1.262 Ma 🦣             T   12.47  cyan 5.83 / 7.72 / 9.5  +2.56 σ
      311.085 Ma 🍄             T    6.03  cyan 13.61 / 18.09 / 21.84  -2.47 σ
       250.89 Ma 🦕             T   16.04  cyan 23.71 / 28.5 / 31.83  -2.4 σ
      481.965 Ma 🪼             T   14.98  cyan 25.02 / 32.1 / 35.95  -2.38 σ
          375 Ma 🍄             T   16.18  cyan 23.07 / 27.91 / 31.29  -2.36 σ
       440.83 Ma 🪼             T    5.60  cyan 13.8 / 19.48 / 23.41  -2.33 σ
        639.1 Ma hysteresis 1b  T   12.18  cyan -56.18 / -35.65 / -15.04  +2.32 σ
        0.365 Ma 🦣             T   10.97  cyan 6.4 / 7.83 / 9.1  +2.28 σ
         0.46 Ma 🦣             T   11.03  cyan 6.04 / 7.57 / 9.02  +2.23 σ
        1.379 Ma 🦣             T   12.73  cyan 7.93 / 9.54 / 10.89  +2.19 σ
        1.049 Ma 🦣             T   12.60  cyan 6.43 / 8.65 / 10.39  +2.16 σ
        419.2 Ma 🍄             T   16.92  cyan 26.1 / 32.04 / 36.06  -2.14 σ
        0.022 Ma 🦣             T   10.04  cyan 6.62 / 7.72 / 8.66  +2.14 σ
         1.01 Ma 🦣             T   12.54  cyan 7.89 / 9.68 / 10.92  +2.11 σ
        0.904 Ma 🦣             T   12.52  cyan 8.15 / 9.68 / 10.91  +2.11 σ
       0.0039 Ma 🛖             T   12.59  cyan 13.57 / 14.08 / 14.55  -2.1 σ
      256.895 Ma 🍄             T   12.17  cyan 17.72 / 22.19 / 25.12  -2.09 σ
        1.298 Ma 🦣             T   12.46  cyan 7.9 / 9.55 / 10.88  +2.03 σ
        0.969 Ma 🦣             T   12.79  cyan 7.96 / 9.55 / 11.07  +2 σ
        1.132 Ma 🦣             T   12.52  cyan 6 / 7.92 / 10.17  +1.99 σ
        62.62 Ma 🦤             T   20.10  cyan 24.28 / 28.85 / 31.98  -1.85 σ
        117.3 Ma 🦕             T   20.63  cyan 25.84 / 32 / 36.21  -1.83 σ
        389.8 Ma 🍄             T   13.34  cyan 17.85 / 22.49 / 26.17  -1.82 σ
        41.96 Ma 🐊             T   19.64  cyan 23.23 / 27.51 / 31.07  -1.82 σ
         34.4 Ma hysteresis 2   T   17.69  cyan 21.16 / 25.36 / 28.11  -1.81 σ
        1.775 Ma 🦣             T   13.38  cyan 14.62 / 15.95 / 17.31  -1.78 σ
        0.148 Ma 🦣             T   10.26  cyan 6.78 / 8.18 / 9.26  +1.72 σ
       0.0078 Ma 🛖             T   12.59  cyan 13.32 / 13.96 / 14.58  -1.69 σ
        1.535 Ma 🦣             T   12.84  cyan 9 / 10.41 / 11.75  +1.68 σ
   … 30 autres
```

## Rapport du validateur — chaîne ⚫ → 2025, r131 (SC, avant AN)

```
VALIDATION orange / cyan — _sondes/r131_courbe.js — 145 points, σ_moteur 0.5 K, σ_CO₂ par étage PhanDA (ECS 3.6 K)

1. Variations
   χ²_ν brut 141.11 ; décalage global δ = 5.05 °C ; χ²_ν après δ 131.71 ; dans ± 1σ : 51 % (attendu ≈ 68 %)
   N = 145, autocorrélation ρ₁ = 0.06, N effectif ≈ 128 ; séquences R = 13 pour 23.0 attendues (z = -5.6)
   critère : χ²_ν après δ ≤ 1,5 et z des séquences > −2 → ÉCHOUE

2. Segments  (N, χ²_ν brut, δ, χ²_ν après δ, dans ±1σ)
   Hadéen          10   2013.74    29.77   1296.89  80 %
   Précambrien     18      1.61     2.60      1.46  72 %
   Phanérozoïque   39      3.91    -6.46      1.92  21 %
   Quaternaire     75      1.89     0.58      1.73  56 %
   instrumental     3      0.05    -0.16      0.00  100 %

3. Événements
   ⬜ non joué — Makganyene (boule de neige datée) : 0/0 points gelés
   ✅ Sturtien (boule de neige datée) : 3/4 points gelés
   ✅ Marinoen (boule de neige datée) : 3/4 points gelés
   ✅ aucune boule de neige hors des glaciations datées : 0 point(s)

4. Hors fourchette : 71 / 145
     4509.899 Ma 🔥             T 1524.44  cyan 1453.51 / 1453.51 / 1453.51  +141.86 σ
          652 Ma hysteresis 1b  T   26.72  cyan 11.05 / 13.82 / 17.07  +3.93 σ
       423.87 Ma 🪼             T    8.43  cyan 28.66 / 34.05 / 37.61  -3.76 σ
     4409.899 Ma 🔥             T  602.72  cyan 0 / 137.61 / 275.21  +3.38 σ
          375 Ma 🍄             T   11.24  cyan 23.07 / 27.91 / 31.29  -3.35 σ
       435.76 Ma 🪼             T    4.91  cyan 18.6 / 24.36 / 29.02  -3.25 σ
        0.923 Ma 🦣             T   12.65  cyan 5.9 / 7.61 / 9.11  +3.16 σ
       91.645 Ma 🦕             T   20.65  cyan 30.68 / 35.56 / 41.14  -3 σ
        389.8 Ma 🍄             T    8.61  cyan 17.85 / 22.49 / 26.17  -2.76 σ
       0.0595 Ma 🦣             T   11.32  cyan 7.42 / 8.45 / 9.34  +2.75 σ
      311.085 Ma 🍄             T    4.74  cyan 13.61 / 18.09 / 21.84  -2.73 σ
      431.775 Ma 🪼             T    4.01  cyan 14.32 / 19.9 / 24.34  -2.71 σ
        55.85 Ma 🐊             T   21.19  cyan 29.06 / 33.59 / 37.82  -2.7 σ
        1.262 Ma 🦣             T   12.66  cyan 5.83 / 7.72 / 9.5  +2.66 σ
        0.802 Ma 🦣             T   11.13  cyan 5.1 / 6.79 / 8.33  +2.65 σ
        0.123 Ma 🦣             T   13.46  cyan 15.19 / 15.99 / 16.81  -2.64 σ
           56 Ma 🐊             T   21.01  cyan 28.41 / 32.91 / 37.04  -2.61 σ
      256.895 Ma 🍄             T    9.90  cyan 17.72 / 22.19 / 25.12  -2.56 σ
        419.2 Ma 🍄             T   14.67  cyan 26.1 / 32.04 / 36.06  -2.46 σ
      481.965 Ma 🪼             T   14.73  cyan 25.02 / 32.1 / 35.95  -2.42 σ
       440.83 Ma 🪼             T    5.49  cyan 13.8 / 19.48 / 23.41  -2.34 σ
        0.365 Ma 🦣             T   11.05  cyan 6.4 / 7.83 / 9.1  +2.34 σ
        1.379 Ma 🦣             T   12.92  cyan 7.93 / 9.54 / 10.89  +2.32 σ
        639.1 Ma hysteresis 1b  T   12.06  cyan -56.18 / -35.65 / -15.04  +2.31 σ
       250.89 Ma 🦕             T   16.61  cyan 23.71 / 28.5 / 31.83  -2.29 σ
        1.049 Ma 🦣             T   12.79  cyan 6.43 / 8.65 / 10.39  +2.26 σ
         0.46 Ma 🦣             T   11.03  cyan 6.04 / 7.57 / 9.02  +2.23 σ
         1.01 Ma 🦣             T   12.67  cyan 7.89 / 9.68 / 10.92  +2.21 σ
        0.904 Ma 🦣             T   12.64  cyan 8.15 / 9.68 / 10.91  +2.2 σ
        0.022 Ma 🦣             T   10.05  cyan 6.62 / 7.72 / 8.66  +2.15 σ
        1.298 Ma 🦣             T   12.60  cyan 7.9 / 9.55 / 10.88  +2.12 σ
        0.969 Ma 🦣             T   12.95  cyan 7.96 / 9.55 / 11.07  +2.1 σ
        1.664 Ma 🦣             T   13.52  cyan 9.49 / 10.92 / 12.08  +2.02 σ
        1.132 Ma 🦣             T   12.50  cyan 6 / 7.92 / 10.17  +1.98 σ
       0.0039 Ma 🛖             T   12.74  cyan 13.57 / 14.08 / 14.55  -1.89 σ
        62.62 Ma 🦤             T   20.17  cyan 24.28 / 28.85 / 31.98  -1.84 σ
        117.3 Ma 🦕             T   20.67  cyan 25.84 / 32 / 36.21  -1.83 σ
        41.96 Ma 🐊             T   19.68  cyan 23.23 / 27.51 / 31.07  -1.81 σ
         34.4 Ma hysteresis 2   T   17.70  cyan 21.16 / 25.36 / 28.11  -1.8 σ
        1.535 Ma 🦣             T   12.98  cyan 9 / 10.41 / 11.75  +1.78 σ
   … 31 autres
```

## Rapport du validateur — chaîne ⚫ → 2025, r132 (HEAD avec r131 AN + r132 GA)

```
VALIDATION orange / cyan — _sondes/r132_courbe.js — 145 points, σ_moteur 0.5 K, σ_CO₂ par étage PhanDA (ECS 3.6 K)

1. Variations
   χ²_ν brut 140.84 ; décalage global δ = 4.68 °C ; χ²_ν après δ 132.93 ; dans ± 1σ : 48 % (attendu ≈ 68 %)
   N = 145, autocorrélation ρ₁ = 0.06, N effectif ≈ 128 ; séquences R = 11 pour 24.7 attendues (z = -7.1)
   critère : χ²_ν après δ ≤ 1,5 et z des séquences > −2 → ÉCHOUE

2. Segments  (N, χ²_ν brut, δ, χ²_ν après δ, dans ±1σ)
   Hadéen          10   2013.74    29.77   1296.89  80 %
   Précambrien     18      1.63     2.94      1.41  72 %
   Phanérozoïque   39      3.13    -5.69      1.59  21 %
   Quaternaire     75      1.75     0.04      1.78  51 %
   instrumental     3      0.74    -0.61      0.01  100 %

3. Événements
   ⬜ non joué — Makganyene (boule de neige datée) : 0/0 points gelés
   ✅ Sturtien (boule de neige datée) : 3/4 points gelés
   ✅ Marinoen (boule de neige datée) : 3/4 points gelés
   ✅ aucune boule de neige hors des glaciations datées : 0 point(s)

4. Hors fourchette : 75 / 145
     4509.899 Ma 🔥             T 1524.44  cyan 1453.51 / 1453.51 / 1453.51  +141.86 σ
          652 Ma hysteresis 1b  T   26.72  cyan 11.05 / 13.82 / 17.07  +3.93 σ
     4409.899 Ma 🔥             T  602.72  cyan 0 / 137.61 / 275.21  +3.38 σ
       423.87 Ma 🪼             T   11.43  cyan 28.66 / 34.05 / 37.61  -3.32 σ
        0.123 Ma 🦣             T   12.85  cyan 15.19 / 15.99 / 16.81  -3.27 σ
       435.76 Ma 🪼             T    5.33  cyan 18.6 / 24.36 / 29.02  -3.18 σ
       91.645 Ma 🦕             T   20.20  cyan 30.68 / 35.56 / 41.14  -3.09 σ
        0.923 Ma 🦣             T   12.25  cyan 5.9 / 7.61 / 9.11  +2.9 σ
        55.85 Ma 🐊             T   21.59  cyan 29.06 / 33.59 / 37.82  -2.61 σ
      431.775 Ma 🪼             T    4.72  cyan 14.32 / 19.9 / 24.34  -2.59 σ
       0.0039 Ma 🛖             T   12.26  cyan 13.57 / 14.08 / 14.55  -2.56 σ
           56 Ma 🐊             T   21.49  cyan 28.41 / 32.91 / 37.04  -2.51 σ
        1.262 Ma 🦣             T   12.28  cyan 5.83 / 7.72 / 9.5  +2.45 σ
       250.89 Ma 🦕             T   16.02  cyan 23.71 / 28.5 / 31.83  -2.4 σ
        0.802 Ma 🦣             T   10.59  cyan 5.1 / 6.79 / 8.33  +2.32 σ
        639.1 Ma hysteresis 1b  T   12.06  cyan -56.18 / -35.65 / -15.04  +2.31 σ
      481.965 Ma 🪼             T   15.80  cyan 25.02 / 32.1 / 35.95  -2.27 σ
       0.0595 Ma 🦣             T   10.80  cyan 7.42 / 8.45 / 9.34  +2.26 σ
      311.085 Ma 🍄             T    7.18  cyan 13.61 / 18.09 / 21.84  -2.23 σ
       440.83 Ma 🪼             T    6.41  cyan 13.8 / 19.48 / 23.41  -2.19 σ
       0.0078 Ma 🛖             T   12.19  cyan 13.32 / 13.96 / 14.58  -2.19 σ
        1.775 Ma 🦣             T   12.85  cyan 14.62 / 15.95 / 17.31  -2.15 σ
          375 Ma 🍄             T   17.61  cyan 23.07 / 27.91 / 31.29  -2.07 σ
        1.049 Ma 🦣             T   12.42  cyan 6.43 / 8.65 / 10.39  +2.06 σ
      256.895 Ma 🍄             T   12.38  cyan 17.72 / 22.19 / 25.12  -2.04 σ
        1.379 Ma 🦣             T   12.50  cyan 7.93 / 9.54 / 10.89  +2.04 σ
        419.2 Ma 🍄             T   17.92  cyan 26.1 / 32.04 / 36.06  -2 σ
         1.01 Ma 🦣             T   12.27  cyan 7.89 / 9.68 / 10.92  +1.91 σ
        0.904 Ma 🦣             T   12.25  cyan 8.15 / 9.68 / 10.91  +1.91 σ
        0.365 Ma 🦣             T   10.42  cyan 6.4 / 7.83 / 9.1  +1.88 σ
        117.3 Ma 🦕             T   20.41  cyan 25.84 / 32 / 36.21  -1.87 σ
        0.969 Ma 🦣             T   12.54  cyan 7.96 / 9.55 / 11.07  +1.85 σ
         0.46 Ma 🦣             T   10.41  cyan 6.04 / 7.57 / 9.02  +1.83 σ
         34.4 Ma hysteresis 2   T   17.66  cyan 21.16 / 25.36 / 28.11  -1.81 σ
        41.96 Ma 🐊             T   19.88  cyan 23.23 / 27.51 / 31.07  -1.76 σ
        62.62 Ma 🦤             T   20.61  cyan 24.28 / 28.85 / 31.98  -1.75 σ
        1.931 Ma 🦣             T   12.95  cyan 14.25 / 15.76 / 17.27  -1.75 σ
        1.132 Ma 🦣             T   11.97  cyan 6 / 7.92 / 10.17  +1.75 σ
        1.298 Ma 🦣             T   11.90  cyan 7.9 / 9.55 / 10.88  +1.64 σ
         33.9 Ma 🏔             T   18.41  cyan 20.89 / 25.1 / 27.85  -1.57 σ
   … 35 autres
```

## Rapport du validateur — chaîne ⚫ → 2025, r136 (HEAD avec k du mélange, bary FROID 17)

```
VALIDATION orange / cyan — _sondes/r136_courbe.js — 145 points, σ_moteur 0.5 K, σ_CO₂ par étage PhanDA (ECS 3.6 K)

1. Variations
   χ²_ν brut 140.78 ; décalage global δ = 4.90 °C ; χ²_ν après δ 131.98 ; dans ± 1σ : 48 % (attendu ≈ 68 %)
   N = 145, autocorrélation ρ₁ = 0.06, N effectif ≈ 128 ; séquences R = 13 pour 14.3 attendues (z = -1.2)
   critère : χ²_ν après δ ≤ 1,5 et z des séquences > −2 → ÉCHOUE

2. Segments  (N, χ²_ν brut, δ, χ²_ν après δ, dans ±1σ)
   Hadéen          10   2011.48    29.76   1295.08  80 %
   Précambrien     18      1.49     2.22      1.40  72 %
   Phanérozoïque   39      3.21    -5.80      1.61  21 %
   Quaternaire     75      1.93     0.40      1.87  49 %
   instrumental     3      0.64    -0.56      0.02  100 %

3. Événements
   ⬜ non joué — Makganyene (boule de neige datée) : 0/0 points gelés
   ✅ Sturtien (boule de neige datée) : 3/4 points gelés
   ✅ Marinoen (boule de neige datée) : 3/4 points gelés
   ✅ aucune boule de neige hors des glaciations datées : 0 point(s)

4. Hors fourchette : 76 / 145
     4509.899 Ma 🔥             T 1524.40  cyan 1453.51 / 1453.51 / 1453.51  +141.78 σ
          652 Ma hysteresis 1b  T   25.94  cyan 11.05 / 13.82 / 17.07  +3.69 σ
     4409.899 Ma 🔥             T  604.78  cyan 0 / 137.61 / 275.21  +3.39 σ
       423.87 Ma 🪼             T   12.37  cyan 28.66 / 34.05 / 37.61  -3.18 σ
       91.645 Ma 🦕             T   19.81  cyan 30.68 / 35.56 / 41.14  -3.17 σ
       435.76 Ma 🪼             T    6.03  cyan 18.6 / 24.36 / 29.02  -3.06 σ
        0.923 Ma 🦣             T   12.50  cyan 5.9 / 7.61 / 9.11  +3.06 σ
        0.123 Ma 🦣             T   13.16  cyan 15.19 / 15.99 / 16.81  -2.95 σ
       0.0595 Ma 🦣             T   11.43  cyan 7.42 / 8.45 / 9.34  +2.86 σ
        55.85 Ma 🐊             T   21.19  cyan 29.06 / 33.59 / 37.82  -2.7 σ
        0.802 Ma 🦣             T   11.04  cyan 5.1 / 6.79 / 8.33  +2.6 σ
           56 Ma 🐊             T   21.15  cyan 28.41 / 32.91 / 37.04  -2.58 σ
        1.262 Ma 🦣             T   12.49  cyan 5.83 / 7.72 / 9.5  +2.57 σ
      431.775 Ma 🪼             T    4.97  cyan 14.32 / 19.9 / 24.34  -2.55 σ
       250.89 Ma 🦕             T   15.71  cyan 23.71 / 28.5 / 31.83  -2.46 σ
        0.365 Ma 🦣             T   11.11  cyan 6.4 / 7.83 / 9.1  +2.38 σ
        639.1 Ma hysteresis 1b  T   11.83  cyan -56.18 / -35.65 / -15.04  +2.3 σ
         0.46 Ma 🦣             T   11.13  cyan 6.04 / 7.57 / 9.02  +2.3 σ
        0.022 Ma 🦣             T   10.19  cyan 6.62 / 7.72 / 8.66  +2.28 σ
      481.965 Ma 🪼             T   15.98  cyan 25.02 / 32.1 / 35.95  -2.25 σ
      311.085 Ma 🍄             T    7.33  cyan 13.61 / 18.09 / 21.84  -2.2 σ
        1.049 Ma 🦣             T   12.67  cyan 6.43 / 8.65 / 10.39  +2.2 σ
        1.379 Ma 🦣             T   12.73  cyan 7.93 / 9.54 / 10.89  +2.19 σ
          375 Ma 🍄             T   17.31  cyan 23.07 / 27.91 / 31.29  -2.13 σ
         1.01 Ma 🦣             T   12.53  cyan 7.89 / 9.68 / 10.92  +2.1 σ
       440.83 Ma 🪼             T    7.00  cyan 13.8 / 19.48 / 23.41  -2.09 σ
      256.895 Ma 🍄             T   12.16  cyan 17.72 / 22.19 / 25.12  -2.09 σ
        0.904 Ma 🦣             T   12.49  cyan 8.15 / 9.68 / 10.91  +2.09 σ
       0.0039 Ma 🛖             T   12.61  cyan 13.57 / 14.08 / 14.55  -2.07 σ
        419.2 Ma 🍄             T   17.66  cyan 26.1 / 32.04 / 36.06  -2.03 σ
        1.298 Ma 🦣             T   12.45  cyan 7.9 / 9.55 / 10.88  +2.02 σ
        1.775 Ma 🦣             T   13.07  cyan 14.62 / 15.95 / 17.31  -2 σ
        0.969 Ma 🦣             T   12.79  cyan 7.96 / 9.55 / 11.07  +2 σ
        1.132 Ma 🦣             T   12.36  cyan 6 / 7.92 / 10.17  +1.92 σ
        117.3 Ma 🦕             T   20.17  cyan 25.84 / 32 / 36.21  -1.91 σ
        41.96 Ma 🐊             T   19.23  cyan 23.23 / 27.51 / 31.07  -1.91 σ
         34.4 Ma hysteresis 2   T   17.47  cyan 21.16 / 25.36 / 28.11  -1.86 σ
        0.148 Ma 🦣             T   10.41  cyan 6.78 / 8.18 / 9.26  +1.85 σ
        62.62 Ma 🦤             T   20.30  cyan 24.28 / 28.85 / 31.98  -1.81 σ
        0.542 Ma 🦣             T   11.37  cyan 7.11 / 8.84 / 10.14  +1.8 σ
   … 36 autres
```

## Rapport du validateur — chaîne ⚫ → 2025, r141 (HEAD avec r140 flottaison + SD vapeur sous la base), coupe 🦠 → 2025

```
VALIDATION orange / cyan — _sondes/r141_courbe.js (coupe 🦠 → 2025) — 136 points, σ_moteur 0.5 K, σ_CO₂ par étage PhanDA (ECS 3.6 K)

1. Variations
   χ²_ν brut 2.19 ; décalage global δ = 0.15 °C ; χ²_ν après δ 2.20 ; dans ± 1σ : 47 % (attendu ≈ 68 %)
   N = 136, autocorrélation ρ₁ = 0.25, N effectif ≈ 82 ; séquences R = 63 pour 66.5 attendues (z = -0.6)
   critère : χ²_ν après δ ≤ 1,5 et z des séquences > −2 → ÉCHOUE

2. Segments  (N, χ²_ν brut, δ, χ²_ν après δ, dans ±1σ)
   Hadéen           1         —        —         —  
   Précambrien     18      1.53     2.33      1.42  72 %
   Phanérozoïque   39      3.18    -5.77      1.60  21 %
   Quaternaire     75      1.93     0.47      1.83  52 %
   instrumental     3      0.37    -0.43      0.00  100 %

3. Événements
   ⬜ non joué — Makganyene (boule de neige datée) : 0/0 points gelés
   ✅ Sturtien (boule de neige datée) : 3/4 points gelés
   ✅ Marinoen (boule de neige datée) : 3/4 points gelés
   ✅ aucune boule de neige hors des glaciations datées : 0 point(s)

4. Hors fourchette : 72 / 136
          652 Ma hysteresis 1b  T   25.85  cyan 11.05 / 13.82 / 17.07  +3.66 σ
       423.87 Ma 🪼             T   11.96  cyan 28.66 / 34.05 / 37.61  -3.24 σ
        0.923 Ma 🦣             T   12.55  cyan 5.9 / 7.61 / 9.11  +3.09 σ
       435.76 Ma 🪼             T    5.97  cyan 18.6 / 24.36 / 29.02  -3.07 σ
       91.645 Ma 🦕             T   20.28  cyan 30.68 / 35.56 / 41.14  -3.07 σ
       0.0595 Ma 🦣             T   11.44  cyan 7.42 / 8.45 / 9.34  +2.87 σ
        0.123 Ma 🦣             T   13.31  cyan 15.19 / 15.99 / 16.81  -2.79 σ
        55.85 Ma 🐊             T   21.16  cyan 29.06 / 33.59 / 37.82  -2.7 σ
        0.802 Ma 🦣             T   11.08  cyan 5.1 / 6.79 / 8.33  +2.62 σ
        1.262 Ma 🦣             T   12.55  cyan 5.83 / 7.72 / 9.5  +2.6 σ
           56 Ma 🐊             T   21.12  cyan 28.41 / 32.91 / 37.04  -2.59 σ
      431.775 Ma 🪼             T    5.01  cyan 14.32 / 19.9 / 24.34  -2.54 σ
       250.89 Ma 🦕             T   15.63  cyan 23.71 / 28.5 / 31.83  -2.48 σ
        0.365 Ma 🦣             T   11.17  cyan 6.4 / 7.83 / 9.1  +2.42 σ
         0.46 Ma 🦣             T   11.16  cyan 6.04 / 7.57 / 9.02  +2.32 σ
        639.1 Ma hysteresis 1b  T   11.83  cyan -56.18 / -35.65 / -15.04  +2.3 σ
        0.022 Ma 🦣             T   10.22  cyan 6.62 / 7.72 / 8.66  +2.3 σ
      481.965 Ma 🪼             T   15.77  cyan 25.02 / 32.1 / 35.95  -2.27 σ
      311.085 Ma 🍄             T    7.07  cyan 13.61 / 18.09 / 21.84  -2.25 σ
        1.379 Ma 🦣             T   12.76  cyan 7.93 / 9.54 / 10.89  +2.21 σ
        1.049 Ma 🦣             T   12.70  cyan 6.43 / 8.65 / 10.39  +2.21 σ
         1.01 Ma 🦣             T   12.56  cyan 7.89 / 9.68 / 10.92  +2.12 σ
        0.904 Ma 🦣             T   12.54  cyan 8.15 / 9.68 / 10.91  +2.12 σ
       440.83 Ma 🪼             T    6.93  cyan 13.8 / 19.48 / 23.41  -2.1 σ
      256.895 Ma 🍄             T   12.11  cyan 17.72 / 22.19 / 25.12  -2.1 σ
          375 Ma 🍄             T   17.51  cyan 23.07 / 27.91 / 31.29  -2.09 σ
        1.298 Ma 🦣             T   12.50  cyan 7.9 / 9.55 / 10.88  +2.05 σ
        0.969 Ma 🦣             T   12.86  cyan 7.96 / 9.55 / 11.07  +2.05 σ
        419.2 Ma 🍄             T   17.65  cyan 26.1 / 32.04 / 36.06  -2.03 σ
       0.0039 Ma 🛖             T   12.67  cyan 13.57 / 14.08 / 14.55  -1.98 σ
        1.132 Ma 🦣             T   12.41  cyan 6 / 7.92 / 10.17  +1.94 σ
        1.775 Ma 🦣             T   13.21  cyan 14.62 / 15.95 / 17.31  -1.9 σ
        117.3 Ma 🦕             T   20.28  cyan 25.84 / 32 / 36.21  -1.89 σ
        0.148 Ma 🦣             T   10.42  cyan 6.78 / 8.18 / 9.26  +1.86 σ
         34.4 Ma hysteresis 2   T   17.50  cyan 21.16 / 25.36 / 28.11  -1.85 σ
        0.542 Ma 🦣             T   11.41  cyan 7.11 / 8.84 / 10.14  +1.83 σ
        62.62 Ma 🦤             T   20.27  cyan 24.28 / 28.85 / 31.98  -1.82 σ
        41.96 Ma 🐊             T   19.66  cyan 23.23 / 27.51 / 31.07  -1.81 σ
        1.535 Ma 🦣             T   12.88  cyan 9 / 10.41 / 11.75  +1.71 σ
        1.664 Ma 🦣             T   13.07  cyan 9.49 / 10.92 / 12.08  +1.67 σ
   … 32 autres
```

## Rapport du validateur — chaîne ⚫ → 2025, r146 (HEAD 2e94342 : r141 SD + r143 MA), coupe 🦠 → 2025

```
VALIDATION orange / cyan — _sondes/r146_hd (coupe 🦠 → 2025) — 136 points, σ_moteur 0.5 K, σ_CO₂ par étage PhanDA (ECS 3.6 K)

1. Variations
   χ²_ν brut 2.17 ; décalage global δ = 0.09 °C ; χ²_ν après δ 2.19 ; dans ± 1σ : 47 % (attendu ≈ 68 %)
   N = 136, autocorrélation ρ₁ = 0.24, N effectif ≈ 83 ; séquences R = 63 pour 66.5 attendues (z = -0.6)
   critère : χ²_ν après δ ≤ 1,5 et z des séquences > −2 → ÉCHOUE

2. Segments  (N, χ²_ν brut, δ, χ²_ν après δ, dans ±1σ)
   Hadéen           1         —        —         —  
   Précambrien     18      1.53     2.26      1.43  72 %
   Phanérozoïque   39      3.20    -5.80      1.60  21 %
   Quaternaire     75      1.89     0.42      1.82  52 %
   instrumental     3      0.40    -0.45      0.00  100 %

3. Événements
   ⬜ non joué — Makganyene (boule de neige datée) : 0/0 points gelés
   ✅ Sturtien (boule de neige datée) : 3/4 points gelés
   ✅ Marinoen (boule de neige datée) : 3/4 points gelés
   ✅ aucune boule de neige hors des glaciations datées : 0 point(s)

4. Hors fourchette : 72 / 136
          652 Ma hysteresis 1b  T   25.85  cyan 11.05 / 13.82 / 17.07  +3.66 σ
       423.87 Ma 🪼             T   11.74  cyan 28.66 / 34.05 / 37.61  -3.27 σ
       435.76 Ma 🪼             T    5.84  cyan 18.6 / 24.36 / 29.02  -3.09 σ
       91.645 Ma 🦕             T   20.25  cyan 30.68 / 35.56 / 41.14  -3.08 σ
        0.923 Ma 🦣             T   12.50  cyan 5.9 / 7.61 / 9.11  +3.06 σ
       0.0595 Ma 🦣             T   11.45  cyan 7.42 / 8.45 / 9.34  +2.88 σ
        0.123 Ma 🦣             T   13.26  cyan 15.19 / 15.99 / 16.81  -2.84 σ
        55.85 Ma 🐊             T   21.16  cyan 29.06 / 33.59 / 37.82  -2.7 σ
        0.802 Ma 🦣             T   11.06  cyan 5.1 / 6.79 / 8.33  +2.61 σ
           56 Ma 🐊             T   21.11  cyan 28.41 / 32.91 / 37.04  -2.59 σ
        1.262 Ma 🦣             T   12.49  cyan 5.83 / 7.72 / 9.5  +2.57 σ
      431.775 Ma 🪼             T    4.98  cyan 14.32 / 19.9 / 24.34  -2.55 σ
       250.89 Ma 🦕             T   15.63  cyan 23.71 / 28.5 / 31.83  -2.48 σ
        0.365 Ma 🦣             T   11.04  cyan 6.4 / 7.83 / 9.1  +2.33 σ
         0.46 Ma 🦣             T   11.14  cyan 6.04 / 7.57 / 9.02  +2.31 σ
        639.1 Ma hysteresis 1b  T   11.80  cyan -56.18 / -35.65 / -15.04  +2.3 σ
      481.965 Ma 🪼             T   15.74  cyan 25.02 / 32.1 / 35.95  -2.28 σ
      311.085 Ma 🍄             T    6.98  cyan 13.61 / 18.09 / 21.84  -2.27 σ
        1.379 Ma 🦣             T   12.71  cyan 7.93 / 9.54 / 10.89  +2.18 σ
        1.049 Ma 🦣             T   12.64  cyan 6.43 / 8.65 / 10.39  +2.18 σ
       440.83 Ma 🪼             T    6.80  cyan 13.8 / 19.48 / 23.41  -2.12 σ
      256.895 Ma 🍄             T   12.01  cyan 17.72 / 22.19 / 25.12  -2.12 σ
        0.022 Ma 🦣             T   10.00  cyan 6.62 / 7.72 / 8.66  +2.1 σ
          375 Ma 🍄             T   17.49  cyan 23.07 / 27.91 / 31.29  -2.09 σ
        0.904 Ma 🦣             T   12.50  cyan 8.15 / 9.68 / 10.91  +2.09 σ
         1.01 Ma 🦣             T   12.50  cyan 7.89 / 9.68 / 10.92  +2.08 σ
       0.0039 Ma 🛖             T   12.61  cyan 13.57 / 14.08 / 14.55  -2.07 σ
        419.2 Ma 🍄             T   17.64  cyan 26.1 / 32.04 / 36.06  -2.04 σ
        0.969 Ma 🦣             T   12.81  cyan 7.96 / 9.55 / 11.07  +2.02 σ
        1.298 Ma 🦣             T   12.44  cyan 7.9 / 9.55 / 10.88  +2.01 σ
        1.775 Ma 🦣             T   13.17  cyan 14.62 / 15.95 / 17.31  -1.93 σ
        117.3 Ma 🦕             T   20.25  cyan 25.84 / 32 / 36.21  -1.89 σ
         34.4 Ma hysteresis 2   T   17.50  cyan 21.16 / 25.36 / 28.11  -1.85 σ
        1.132 Ma 🦣             T   12.19  cyan 6 / 7.92 / 10.17  +1.84 σ
        0.148 Ma 🦣             T   10.39  cyan 6.78 / 8.18 / 9.26  +1.83 σ
        62.62 Ma 🦤             T   20.26  cyan 24.28 / 28.85 / 31.98  -1.82 σ
        41.96 Ma 🐊             T   19.65  cyan 23.23 / 27.51 / 31.07  -1.82 σ
        0.542 Ma 🦣             T   11.27  cyan 7.11 / 8.84 / 10.14  +1.73 σ
       0.0078 Ma 🛖             T   12.61  cyan 13.32 / 13.96 / 14.58  -1.67 σ
        1.535 Ma 🦣             T   12.77  cyan 9 / 10.41 / 11.75  +1.63 σ
   … 32 autres
```
