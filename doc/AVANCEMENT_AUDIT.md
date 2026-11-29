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
| DYN | ⏸ SOUS LE COUDE (demande de l'utilisateur) : dynamique de la glace (dérive par le vent, export, chenaux, crêtes) — absente ; Voigt & Abbot 2012 (Clim. Past 8:2079) : elle FAVORISE la boule de neige (couverture critique 55 % avec, 85 % sans) — l'ajouter rendrait le modèle plus fragile ; à reprendre quand la branche chaude sera assez robuste | — | en attente |
| M | couche de mélange MESURÉE par latitude (de Boyer Montégut 2004) au lieu de 75 m posés ❔ | aire banquise 📱 ±15 % ; seuil | ❌ NON CODÉ, réfuté : la MLD d'hiver n'est pas la capacité d'une dalle (calage déguisé : écraserait le cycle de la SST sous la mesure) ; la capacité effective mesurée h_eff = \|F_net,1\|/(ωρc\|SST₁\|) ≈ 45 m (30–70) < 75 m donnerait PLUS de glace ; l'amplitude du modèle (N_mid ±1,9 K) est déjà sous l'observé : la couche de mélange n'est probablement pas la cause (crédence 65 %) |
| V | renforcement de Hadley et des alizés (flux d'Ekman) avec le gradient (Held & Hou 1980 ; Voigt & Marotzke 2010 : ×4 vers la boule de neige) | seuil 📱 ; 440,83 Ma ne gèle pas | ❌ NON CODÉ : aucune loi mesurée ; Ψ ∝ MAPE ∝ (G/G₀)^n, n entre 1 et 2 INCONNU (Schneider ; Levine & Schneider 2011) ; sur la plage du modèle avant la bascule Φ ≈ 1,15–1,33 seulement (≈ 1/10 du facteur des GCM), gain ≲ 0,3–0,6 % de Soleil — choisir n serait un calage |
| AHT | transport atmosphérique de 📱 contre la MESURE (Trenberth & Caron 2001 : pic 5,0 PW à 43° N ; Armour 2019 : ~4 PW, ERA-I + CERES) | ±0,5 PW à 30°, 45°, 60° | ❌ DÉFAUT MESURÉ : modèle 3,34 / 3,43 / 2,43 PW contre 4,3 / 4,6 / 3,0 ± 0,5 (−20 à −25 %, crédence 90 % d'un déficit ≥ 0,5 PW) ; latent dans l'observé (1,72 contre 1,4 ± 0,3), SEC à moitié (1,71 contre 3,2 ± 0,6) ; transport total à 45° 3,8 PW contre ~5 ; ASR des tropiques du modèle ~30 W/m² sous l'ordre de grandeur CERES (à vérifier : recherche CERES zonal en cours) → lien probable avec le point C (albédo 0,325 contre 0,29) |
| CERES | réflexion de 📱 contre CERES EBAF par latitude (Stephens et al. 2015, fig. 9a ; Loeb 2018) | ASR ±6 W/m² par bande | ❌ DÉFAUT MESURÉ : ciel clair JUSTE (53,1 contre 53,3 W/m²) ; nuages −57,4 contre −45,8 W/m² (25 % de trop) ; trop réfléchissant à 5–35° (−21, −30, −22, −14 W/m² d'ASR), pas assez à 45–55° (+7, +20) ; d'où l'albédo 0,325 et le transport trop faible ; nuages par zone de 30° essayés : ❌ (journal des échecs) — il faut des nuages par bande de 10° et corriger ensemble épaisseur (×1,5) et OLR de ciel clair (−7,7) |
| R | RÉGRESSION : le moteur C53 (2a58361) bascule entre −5 et −6 % de Soleil (📱 14,9 → 5,5 °C régulièrement) ; l'actuel entre −2 et −3 % — la fragilité est arrivée avec C54 ou après | trouver le changement | en cours : test diffusion sèche de North sur le moteur actuel (_api_sd) |
| A5 | écart des boîtes à leur zone reconstruit linéairement dans la bande (❔ interpolation, moyenne de bande conservée) | continuité à 30° et 60° | codé (mer_lat2) : marche à 60° N 5,4 → 4,2 K, reste = boîte polaire unique ; seuil inchangé |
| C1 | K_MER borné à ±3 K (domaine mesuré de Klein 2017, ⚠️ choix au-delà) | — | codé ; PRP des nuages (nuages_prp) : rétroaction SW des nuages ≈ +0,2 W/m²/K au refroidissement (bas 0,10, marins 0,10, continentaux 0,18, moyens −0,19) — pas aberrante ; vapeur SW ≈ +0,2 |
| D1 | banquise sous neige (Semtner, neige = P_GPCP × t à 300 kg/m³ de Warren 1999, k_s 0,30 ❔ 0,14–0,33), neige bornée par la flottaison (Archimède, glace de neige) | aire 📱 vs NSIDC ±15 % | codé (a8) : 📱 **14,17 °C** ; banquise S **8,79** (NSIDC 8,89 ✅), N 12,32 (8,94 : +38 % ❌, boîte polaire zonale sans Atlantique chaud ⚠️) ; bascule toujours entre −1 et −2 % ; flottaison : sonde a9 |
| D2 | neige bornée par la flottaison (Archimède) | aire 📱 ±15 % NSIDC | codé (a9) : 📱 13,71 °C, banquise S remonte à 11,67 (+31 %) — l'accord de D1 venait d'une glace trop mince ; rampe continue = frise (bascule −1,5 → −2 %, pas un effet du chemin) ; 440,83 Ma à 620 ppm gèle encore (−52,3 °C) |
| S | DIAGNOSTIC (copies du moteur, rien de gardé) : seuils de bascule — actuel −1/−2 % ; D_atm ×1,5 : −4/−6 % (mais T₂ 📱 −18 K) ; D_océan ×2 : −3/−4 % ; neige sèche 0,75 : −3/−4 % vers un état froid à −10 °C | — | le transport méridien est le levier dominant : il manque un transport qui se renforce quand le gradient se creuse (recherche sourcée en cours) |
| T1 | transport barocline D_m(T₂) | — | ❌ NON CODÉ : réfuté par les relecteurs (T₂ ne se creuse que de ~10 % avant la bascule, effet ×1,1 ; exposant = bouton libre) |
| D3 | air SATURÉ au-dessus de la banquise qui fond (flux latent mesuré 1,1 W/m² à SHEBA, Persson 2002 table 1 ; le modèle en mettait ~28) | albédo effectif banquise ~0,6 (SHEBA) ; seuil | codé (b1) : 📱 **14,09 °C**, banquise S 10,64 / N 12,08 ; albédo effectif banquise 0,80–0,83 → 0,75–0,78 ; **bascule −2/−3 %** (était −1/−2) ; 440,83 Ma gèle encore (−57 °C) |
| D4 | palier de fusion de la surface de la banquise (une surface qui fond reste à 0 °C : le cycle harmonique de la dalle ne le peut pas, 📱 75° N n'est à 0 °C que ~45 j contre ~75 j à SHEBA) | albédo effectif ~0,6 | à faire |
| A4 | profil par hémisphère (Gondwana : plus de moyenne N/S) | 441 Ma à 620 ppm ne gèle pas | à faire |
| B1 | une seule diffusivité : les boîtes saisonnières prennent la diffusivité effective du profil, D_Armour (1 + (L_v/c_p) HR dq*/dT) à T̄ (📱 ≈ 0,58), au lieu du D calé de North (0,649) | 📱 inchangé ; seuil | ✅ codé (b2) : 📱 14,08 °C ; −2 % 9,1 °C ; −3 % : état froid intermédiaire −25,4 °C (plus de saut direct à −52) |
| B2 | point fixe sans « encadre » (X2) | même branche pour deux graines | à faire |
| C | nuages : K_MER borné à son domaine mesuré ±3 K (⚠️ choix), LWP_MER resourcé (Greenwald 2018) | albédo 📱 0,29 ± 0,01 et OLR 240 ± 2 ensemble | à faire |
| D | glace : albédos neige mouillée / glace nue de boule de neige, Stefan avec neige | Lebedev ±15 % ; SHEBA | à faire |
| E | puits de vapeur inventé supprimé (X3), code mort | CC × RH ±2 % | à faire |
| G | configs frontière retirées, chaîne complète, orange régénérée, validateur | χ²_ν après δ ≤ 1,5 | à faire |
