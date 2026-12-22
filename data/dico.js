// File: API_BILAN/data/dico.js - Dictionnaire des clés : structure, descriptions, formules
// Desc: En français, dans l'architecture, je suis la CARTE DES CLÉS de DATA : quelles catégories existent,
//       quelles clés dedans (KEYS, lu par initDATA.js pour construire DATA), ce que chacune veut dire (DESC)
//       et par quelle formule elle est obtenue (FORM). Que des définitions : je documente le calcul, donc je
//       pars avec lui — au même titre que la bibliographie. Le lexique HTML vit dans CO2/static/compute/dico_render.js.
// Version 2.20.0 — 🫧.🍰🫧🧯, 🫧.🍰🫧💥, 🫧.🍰🧯💥 (gaz halogénés de la date), 📛.🍰📛🧯 / 🧲📛🧯 (leur part d'EDS).
// Version 2.19.0 — 📜.🔺⚖️🏭🕰 (CO₂ du dernier clic de 📱, lu par la science de ⚗).
// Version 2.18.0 — 🔺🛡🫧🛩 remonte après 2025 avec l'EESC ; 🔺🍰🧯 porte aussi les gaz de l'EESC seul.
// Version 2.17.0 — 📜.🔺🍰🧯 (écart des gaz halogénés à leur mesure, porté par les clics de scénario).
// Version 2.16.0 — 📱 après 2025 : écarts de CO₂, CH₄, N₂O et sulfate calculés des émissions du bouton ; 📜.🔺⚖️🏭⏮ supprimé.
// Version 2.15.0 — 📜.⏳🌊 (temps joué que l'océan n'a pas encore intégré) ; 🔺⚖️✈ porté aussi par les clics de 🚂 ;
//                  🔺🛡🫧, 🔺🛡🫧🛩 : écarts à l'état naturel (la forme), par année du calendrier.
// Date: [December 16, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.
// See https://commonsclause.com/ for full terms.

// ============================================================================
// OBJET KEYS (toutes les clés regroupées) - Utilise directement les emojis
// ============================================================================
const KEYS = {
    // Configuration de date / Événements
    '📜': ['⏳', '⏳🌊', '📿💫', '📿☄️', '📿🕰', '🔺⚖️💧', '🔺🌡️💫', '🔺🍰⚽', '🔺⚖️🏭', '🔺⚖️🐄', '🔺⚖️🫁', '🔺🧫', '🔺🍰🧪🍳', '🔺🍰🧯', '🔺⚖️✈', '🔺⚖️🌊🏭', '🔺⚖️🌳🏭', '⚾', '🖼', '🌙', '🔘🕰', '🔺⚖️🏭🕰', '🔺⏳', '🔘🔬', '🧲🔬', '🌡️🧮', '🧫'],
    // '📅' : pas un groupe de clés — DATA['📅'] est l'époque courante, TIMELINE[📜👉] (accesseur, data/initDATA.js).
    // Masses
    '⚖️': ['⚖️💧', '⚖️🫧', '⚖️🏭', '⚖️🐄', '⚖️🫁', '⚖️✈', '⚖️💨'],
    // Composition atmosphérique
    '🫧': ['🎈', '🧪', '📏🫧🧿', '📏🫧🛩', '🌡️🫧🛩', '🍰☀️🫧🛩', '📐☀️🫧🛩', '🍰🧪🍳', '🍰🫧🏭', '🍰🫧🐄', '🍰🫧🫁', '🍰🫧✈', '🍰🫧💨', '🍰🫧📿🌈', '🍰🫧🏭🌈', '🍰🫧💧🌈', '🍰🫧🐄🌈', '🛡', '🔺🛡🫧', '🔺🛡🫧🛩', '🍰🫧🧯', '🍰🫧💥', '🍰🧯💥'],   // 🍰💭 retirée le 2026-09-23 avec sa formule (pas de physique CCN dans la couverture nuageuse)
    // Cycle de l'eau
    '💧': ['🍰💧🧊', '🍰💧🌊', '🍰🧪🌧', '🍰🫧💧', '🍰🌧💧'],
    // Albédo
    '🪩': ['🍰🪩📿', '🍰🪩🎾', '🍰🪩🏜️', '🍰🪩🌳', '🍰🪩🌊', '🍰🪩🧊', '🍰🪩⛅', '🍰🪩🌍', '🍰⚽', '🍰🪩⚽', '🍰🪩💧', '🪩🍰⛅', '🪩👁', '🍰📅🧊', '🍰☀️🧊', '🍰☀️🪩🧊', '🍰☀️🧊〰️', '🍰☀️🪩🧊〰️', '🍰📅🧊〰️', '🧮🪩🍰🧊'],
    // Flux (W/m²) ; ΔF = convention affichage (climate.js), pas calcul T
    '🧲': ['🧲☀️🔽', '🧲🌕🔽', '🧲🌊🔽', '🧲🌑🔼', '🧲🌈🔼', '🧲🪩🔼', '🔺🧲'],
    // Convergence
    '🧮': ['🧮🌡️', '🧮⚧', '🧮☯', '🧲🔬', '🔬🌈', '🔬🫧', '🧮🔄☀️', '🧮🔄🌊', '🌡️🎱', '🌡️🎱〰️', '🌊〰️', '🌡️🌊', '🌡️⏮'],
    // Soleil
    '☀️': ['🧲☀️', '🧲☀️🎱', '🔋☀️'],
    // Noyau
    '🌕': ['🧲🌕', '🔋🌕', '🌡️🌕', '📅🌕', '📅🧊🌕'],
    // EDS breakdown (🧲📛, 🍰📛❀, 🧲📛❀) ; 🔺📛❀ = diagnostic ΔF (convention affichage, pas calcul T)
    // 🔺📛🏭, 🔺📛🐄 et 🔺📿📛 retirées le 2026-09-23 : jamais écrites ni lues (page 🔎 Paramètres).
    '📛': ['🧲📛', '🧲📛🏭', '🧲📛💧', '🧲📛🐄', '🧲📛⛅', '🍰📛🏭', '🍰📛💧', '🍰📛🐄', '🍰📛⛅', '🧲📛🍳', '🧲📛🛡', '🧲📛🧯', '🍰📛🍳', '🍰📛🛡', '🍰📛🧯', '🔺📛💧'],
    // Géologie (Surfaces géologiques - Couche A)
    '🗻': ['🍰🗻🌊', '🍰🗻🏔', '🍰🗻🌍', '🍰🗻🧊', '📅🗻🧊', '🌡️🗻🧊', '🧮🍰🗻🧊', '🔺📏🗻🧊', '🧮🔺📏🗻🧊', '📿🗻🧊', '🧮📿🗻🧊', '⚖️🗻🧊', '🧮⚖️🗻🧊', '🧮🪩🗻🧊', '🍰🗻🌳'],
    // Constantes physiques
    // Albédo matériau (EARTH['🪩🍰'], override EPOCH['🪩🍰']), écrit une fois par calcul dans DATA['🪩🍰'] par calculateAlbedo
    '🪩🍰': ['🪩🍰❄️', '🪩🍰🧊', '🪩🍰🏊', '🪩🍰🟦', '🪩🍰🌊', '🪩🍰🌍', '🪩🍰🏜️', '🪩🍰🌳', '🪩🍰🌳❄️', '🪩🍰🎾', '🪩🍰🟫']
};

// ============================================================================
// OBJET DESC (toutes les descriptions) - Structure hiérarchique (2 niveaux)
// Utilise directement les emojis
// ============================================================================
const DESC = {
    '📜': {
        '🌡️🧮': 'Graine du clic (K) : la température où la chaîne de clics arrive à ▶ de l’époque (config/etats_chaine.js ; ⚫, départ de la chaîne : la courbe cyan d’Histoire à ▶), glissée le long de l’époque vers la graine de l’époque suivante quand elle le déclare (🏔, 🦣 : 🕰.◀.📜) — lue par calculateT0 ; sur les états à deux branches, elle choisit la branche du solveur',
        '⏳': 'Temps écoulé dans l’époque courante (Ma) — somme des 🔺⏳ des clics joués (CLICS.jouer) ; la date en découle',
        '📿💫': 'Nombre de ticTime joués dans l’époque',
        '📿☄️': 'Nombre de météore',
        '🔺⚖️💧': 'Eau apportée par les météores de l’époque, cumulée [kg] (chaque entrée ☄️ de 🕰.order porte sa masse 🔺⚖️💧☄️)',
        '🔺🌡️💫': 'Delta t° / ticTime',
        '📿🕰': 'Clics joués dans l’époque courante (curseur de 🕰.order, dont chaque entrée porte sa durée 🔺⏳ ; compte aussi les clics de 📱)',
        '🔺⚖️🏭🕰': 'CO₂ émis par le dernier clic de 📱 [kg] (négatif s\'il en retire) : la science de ⚗ SSP0 double celui du clic de science d\'avant (EMISSIONS.co2Clic)',
        '🔘🕰': 'Bouton du dernier clic (💫, ☄️… ; sur 📱 le bouton de la tranche, ou 🏭 pour une émission libre de CO₂, CLICS.emettre)',
        '⏳🌊': 'Temps joué depuis la fin du dernier calcul abouti (Ma) : ce que l’océan n’a pas encore intégré — CLICS.jouer et CLICS.emettre y ajoutent la durée de chaque clic, la fin du calcul le remet à 0 (avancerOceanProfond)',
        '🔺⏳': 'Temps que le calcul du dernier clic joué intègre (Ma) : 📜⏳🌊 à ce clic — la durée du clic (le 🔺⏳ de son entrée de 🕰.order, ou de l’action de la tranche sur 📱), plus celle des clics joués sans calcul avant lui ; 0 avant le premier',
        '🔺🍰⚽': 'Cumul voile SW stratosphérique (fraction, 🌋)',
        '🔺⚖️🏭': 'CO₂ ajouté depuis l’entrée dans l’époque, cumulé (kg) : le 🔺⚖️🏭 de chaque entrée de 🕰.order jouée (l’écart des masses mesurées entre le départ et l’arrivée du clic, config/clics_cyan.js), ou le CO₂ ÉMIS des tranches de 📱 — mesuré de 2000 à 2025, puis l’intégrale de l’émission que pose le bouton (🌈 ⛽ 🛢 🪾 : EMISSIONS.co2Tranche, signée) — getMasses l’ajoute à la racine, moins ce qu’ont repris l’océan et les forêts',
        '🔺⚖️🐄': 'CH₄ ajouté depuis l’entrée dans l’époque, cumulé (kg) : le 🔺⚖️🐄 de chaque entrée de 🕰.order jouée ; sur 📱, l’écart mesuré de 2000 à 2025, puis celui que CALCULE le bilan de masse depuis les émissions du bouton (CH4_PUITS, chimie/sinks_ch4.js) — getMasses l’ajoute à la racine',
        '🔺⚖️✈': 'Sulfate ajouté depuis l’entrée dans l’époque, cumulé (kg de SO₄) : le 🔺⚖️✈ des clics de 🚂 arrivant en 1875, 1950 et 1975 (config/clics_cyan.js) et des tranches de 📱 jouées — la charge de 2025, puis celle de l’émission de SO₂ que pose le bouton à l’arrivée du clic (chargeSulfate, config/configTimeline.js) — getMasses l’ajoute à la racine',
        '🔺⚖️🫁': 'O₂ ajouté depuis l’entrée dans l’époque, cumulé (kg) : le 🔺⚖️🫁 de chaque entrée de 🕰.order jouée — getMasses l’ajoute à la racine',
        '🔺🍰🧪🍳': 'N₂O ajouté depuis l’entrée dans l’époque [mol/mol d’air sec], cumulé : l’écart mesuré que portent les clics — carottes sur 🦣 et 🛖, Law Dome sur 🚂, NOAA GML de 2000 à 2025 sur 📱 —, puis sur 📱 l’écart que CALCULE le bilan de masse depuis les émissions du bouton (N2O_PUITS, chimie/sinks_n2o.js) ; nul ailleurs',
        '🔺🍰🧯': 'Gaz halogénés ajoutés depuis l’entrée dans l’époque [mol/mol d’air sec], par gaz ({ gaz: écart }), cumulés : nuls jusqu’en 2025 (la fraction mesurée est lue par date, data/halogenes.js), puis sur 📱 l’écart que CALCULE le bilan de masse de chaque gaz depuis les émissions du bouton (chimie/halogenes.js)',
        '🔺🧫': 'Biosphère marine ajoutée depuis l’entrée dans l’époque, cumulée : le 🔺🧫 de chaque entrée de 🕰.order jouée (🦕 : la boucle CLAW moderne au premier clic du Jurassique supérieur)',
        '🔺⚖️🌊🏭': 'CO₂ injecté absorbé par l’océan (kg, Henry/Revelle)',
        '🔺⚖️🌳🏭': 'CO₂ injecté stocké par les forêts (kg, fertilisation)',
        '⚾': 'Obliquité ε que le calcul utilise (°) : celle de l’orbite à la date (La2004, de −51 Ma à aujourd’hui), sinon celle que l’époque déclare (EPOCH[⚾]) — lue par le bilan méridien, la glace saisonnière, les boîtes saisonnières et les calottes',
        '🖼': 'Texture de la planète imposée (suite 🕰.🖼 parcourue par les tics ; sinon déduite de la date)',
        '🌙': 'Carte de nuit superposée (🕰.🌙) — lumières des villes côté ombre',
        '🔘🔬': 'Précision sur T demandée par l’appelant (K) : api.run({ precisionK }) ; 0 = la plus fine que l’époque permet',
        '🧲🔬': 'Précision du calcul sur T (K) : la plus lâche de celle de l’époque (EPOCH.🧲🔬) et de la demandée (🔘🔬). Convertie en flux par la pente du bilan que mesure le solveur (sécante entre deux évaluations, bornée par Planck) ; la tolérance ne descend pas sous le plancher de l’époque, 🧲🔬⌊ (computeToleranceWm2)',
        '🧫': 'Biosphère marine du clic (part de la boucle CLAW moderne, 1 = 📱) : celle de l’époque (EPOCH.🧫) plus le cumul 🔺🧫 des clics joués — module la part DMS du sulfate efficace (ALBEDO.rapportCCN) ; posée par getEpochDateConfig',
    },
    '☀️': {
        '🧲☀️': 'Flux solaire moyen de l’année à 1 UA (W/m²) : Soleil de l’âge courant, orbite elliptique comprise',
        '🧲☀️🎱': 'Flux moyen sphérique',
        '🔋☀️': 'Luminosité du Soleil à l’âge courant (W), Gough 1981 ; L☉ actuelle = CONST.L_SOLEIL_W',
    },
    '🪩': {
        '🍰🪩📿': 'Albédo planétaire effectif : lumière réfléchie au sommet par les zones du bilan méridien (surface, nuages, vapeur, Rayleigh), pondérée par l’insolation que reçoit chacune, puis voile SW 🍰⚽',
        '🍰🪩🎾': 'Lave (surface magmatique)',
        '🍰🪩🏜️': 'Désert',
        '🍰🪩🌳': 'Forêt',
        '🍰🪩🌊': 'Océan',
        '🍰🪩🧊': 'Glace : calottes du pas + glace saisonnière pondérée par l’énergie solaire qu’elle reçoit',
        '🍰🪩⛅': 'Nuages : fraction du ciel couvert vue d’en haut, toutes couches (fractions CALIPSO-GOCCP par zone, recouvrement aléatoire), moyenne d’aire',
        '🍰🪩🌍': 'Continents',
        '🍰⚽': 'Voile SW : fraction d’obstruction (0–1) du flux absorbé en surface après albédo (EPOCH+📜+CONFIG)',
        '🍰🪩⚽': 'Transmission du faisceau SW après A_geo seul = 1 − 🍰⚽ (le voile est déjà fusionné dans 🍰🪩📿)',
        '🍰🪩💧': 'Facteur corps-noir : couche d’eau globale / 10 m, plafonné à 1 — A_geo est multiplié par lui',
        '🪩🍰⛅': 'Albédo au sommet du ciel de nuages bas seuls (population de nuages, δ-Eddington selon l’angle solaire, moyenne sur la sphère)',
        '🍰📅🧊': 'Glace saisonnière : part de l’ANNÉE où les terres (neige, sous 0 °C) et la mer (glace de mer de physics/saisons.js, à sa concentration) de chaque BANDE sont sous la glace, moyenne de ses latitudes (pondérée par leur part de terre sur les terres) — { N_pol, S_pol, N_mid, S_mid, N_trop, S_trop } × { terre, mer }',
        '🍰☀️🧊': 'Glace saisonnière : part de l’ÉNERGIE solaire annuelle des terres et de la mer de chaque bande qui tombe sur elle, moins la fin de la saison de fonte où la glace de mer a fondu (mer libre) — la pondération de son albédo ; { N_pol, S_pol, N_mid, S_mid, N_trop, S_trop } × { terre, mer }',
        '🍰☀️🪩🧊': 'Glace saisonnière : part de l’ÉNERGIE solaire annuelle des terres et de la mer de chaque bande que sa glace RÉFLÉCHIT (albédo qui suit la saison : neige sèche, puis neige mouillée et glace nue ou sol pendant la fonte ; forêt enneigée sur les terres) ; albédo moyen de la glace = 🍰☀️🪩🧊 / 🍰☀️🧊 ; { N_pol, S_pol, N_mid, S_mid, N_trop, S_trop } × { terre, mer }',
        '🍰☀️🧊〰️': 'Glace saisonnière de CHAQUE LATITUDE (les N_X points de SAISONS.points de chaque bande) : part de l’énergie solaire annuelle d’un m² de terre (ou de mer) de la latitude qui tombe sur sa glace — le co-albédo de chaque cellule du profil méridien ; { bande: { terre: [N_X], mer: [N_X] } }',
        '🍰☀️🪩🧊〰️': 'Glace saisonnière de CHAQUE LATITUDE : part de l’énergie solaire annuelle d’un m² de terre (ou de mer) de la latitude que sa glace réfléchit ; { bande: { terre: [N_X], mer: [N_X] } }',
        '🍰📅🧊〰️': 'Mer de CHAQUE LATITUDE : part de l’année sous sa glace (arc gelé de sa cellule : physics/saisons.js, arcCellule) × concentration de la banquise de son hémisphère (EARTH.glaceConcentree) — la glace qui isole l’océan et coupe le transport océanique (MERIDIEN.profilHumide) ; { bande: [N_X] }',
        '🧮🪩🍰🧊': 'Albédo EFFECTIF de la glace saisonnière : lumière qu’elle réfléchit / énergie qu’elle reçoit, sommées sur le globe (🍰☀️🪩🧊 et 🍰☀️🧊 des bandes, pondérées par leur mer et leur terre libres) — affiché ; null sans glace saisonnière',
    },
    '🫧': {
        '🎈': 'Pression atmosphérique',
        '🧪': '!Masse molaire (kg/mol)',
        '📏🫧🧿': 'Ligne de Kármán',
        '📏🫧🛩': 'Tropopause',
        '🌡️🫧🛩': 'Stratosphère : température de chacune de ses couches [K] (équilibre radiatif)',
        '🍰🧪🍳': 'N₂O : rapport MOLAIRE d\'air sec (mol/mol)',
        '🛡': 'Colonne d\'ozone (cm STP ; × 1000 = unités Dobson, DU)',
        '🍰🫧🧯': 'Gaz halogénés du transfert infrarouge (❄ : CFC, HCFC, HFC, CCl₄, SF₆), fraction molaire de la date par gaz [mol/mol d\'air sec] ({ gaz: x }), lue par le transfert',
        '🍰🫧💥': 'Gaz halogénés de l\'EESC seul (💥 : CH₃CCl₃, halons, CH₃Br, CH₃Cl), fraction molaire de la date par gaz [mol/mol d\'air sec] ({ gaz: x }) ; null avant leur première mesure (2018)',
        '🍰🧯💥': 'Part des six gaz halogénés de l\'EESC seul (💥 : CH₃CCl₃, halons, CH₃Br, CH₃Cl) dans le chlore stratosphérique équivalent [0,1] ; null hors du domaine de leur mesure (avant 2018 + âge de l\'air)',
        '🔺🛡🫧': 'Ozone troposphérique de la date moins celui de l\'état naturel, la forme [cm STP] : écart anthropique mesuré, nul avant 1950 ; après 2025, sa dernière mesure plus ce qu\'y ajoute le CH₄ calculé',
        '🔺🛡🫧🛩': 'Ozone stratosphérique de la date moins celui de l\'état naturel, la forme [cm STP] : écart anthropique mesuré, nul avant 1980 ; après 2025, remonte avec la baisse du chlore stratosphérique équivalent du moteur',
        '🍰☀️🫧🛩': 'Stratosphère : part du flux solaire absorbée (ozone)',
        '📐☀️🫧🛩': 'Ozone : par μ₀ de Gauss, M(μ₀), poids 2μ₀w et poids × R̄(μ₀) (répartition Lacis & Hansen 1974 éq. 14)',
        '🍰🫧❀': 'Prop.Rad.EDS<sub>❀∈{🏭, 🐄, 🫁, 💨}</sub>',
        '🍰🫧🏭': '!CO₂',
        '🍰🫧🐄': '!CH₄',
        '🍰🫧🫁': '!O₂ (🫁) [clé historique 🫁]',
        '🍰🫧✈': 'SO₄²⁻ (✈) - fraction massique de sulfate',
        '🍰🫧💨': '!N₂',
        '🍰🫧❀🌈': 'Cap.Rad.IR<sub>❀∈{🏭, 🐄, 💧}</sub>',
        '🍰🫧📿🌈': 'Σ(🍰🫧❀🌈)<sub>❀∈{🏭,🐄,💧}</sub>',
        '🍰🫧🏭🌈': '!Capacité radiative IR de CO₂',
        '🍰🫧💧🌈': 'Cap.Rad.IR H₂O atm.',
        '🍰🫧🐄🌈': '!Capacité radiative IR de CH₄',
    },
    '⚖️': {
        '⚖️❀': 'Masse<sub>❀∈{🏭, 🐄, 🫁, 💨}</sub> (+ ⚖️✈ sulfate)',
        '⚖️💧': 'Masse H₂O totale',
        '⚖️🫧': 'Masse atmosphère sec',
        '⚖️🏭': '!Masse CO₂',
        '⚖️🐄': '!Masse CH₄',
        '⚖️🫁': '!Masse O₂ (🫁) [clé historique 🫁]',
        '⚖️✈': 'Masse SO₄²⁻ (✈) — charge atmosphérique de sulfate, kg de SO₄',
        '⚖️💨': '!Masse N₂',
    },
    '💧': {
        '🍰💧🧊': 'Glace : part massique de l’eau totale ⚖️💧 (calottes et glace de mer)',
        '🍰💧🌊': 'Eau liquide : part massique de l’eau totale ⚖️💧 (le reste)',
        '🍰🧪🌧': 'Fraction MOLAIRE de vapeur à saturation (mol/mol) = 🎈🌧/🎈',
        '🍰🫧💧': 'Fraction MASSIQUE de vapeur, à la SURFACE (kg/kg) — ⚠️ pas une moyenne de colonne',
        '🍰🌧💧': 'Humidité relative de surface (sans dimension) = 🍰🫧💧 / q_sat',
        '🪩👁': 'Nuages VUS D\'EN HAUT (simulateur ISCCP) : par niveau de sommet L / M / H et classe de τ, quantité et τ moyen radiatif de la colonne — à comparer à ISCCP-H (data/isccp_h_2010.js)',
    },
    '🧲': {
        '🧲☀️🔽': 'Flux solaire absorbé',
        '🧲🌕🔽': 'Flux géothermique',
        '🧲🌊🔽': 'Flux reçu de l’océan, océan profond et couche de mélange (W/m²) — négatif quand ils prennent la chaleur de la surface ; nul au calcul sans animation (clic frise, recalcul de l’époque), sauf l’océan profond initial de l’époque (EPOCH.🚩 : 📱)',
        '🧲🌑🔼': 'Flux sortant (σT⁴)',
        '🧲🌈🔼': 'Courbe spectrale',
        '🧲🪩🔼': 'Flux réfléchi',
        '🔺🧲': 'Delta flux',
    },
    '🧮': {
        '🧮🌡️': 'Temp. (t° courante)',
        '🧮⚧': 'Phase (Init/Search/Dicho)',
        '🧮☯': 'Direction (+/-)',
        '🧲🔬': '!Précision en Flux',
        '🔬🌈': 'Résolution spectrale (🔺λ)',
        '🔬🫧': 'Résolution atm. (🔺z)',
        '🧮🔄☀️': 'Cycle radiatif (crossings 0°C/T_boil)',
        '🧮🔄🌊': 'Cycle eau (0=init, 1+=après crossing)',
        '🌡️🎱': 'T₂ : coefficient de P₂ du profil méridien T(x) = T̄ + T₂ P₂(x) + r(x) (K) — variable du point fixe glace ↔ profil, posé par MERIDIEN.resoudre à chaque calcul d’albédo, remis à −28,0 K (condition initiale) au clic frise ; profil en un point lu par MERIDIEN.ecart(x) (x = sin φ signé), écarts de bande par MERIDIEN.ecartsBandes(), de zone (moyenne N/S) par MERIDIEN.ecarts()',
        '🌊〰️': 'Transport OCÉANIQUE vers le NORD aux 121 bords de MERIDIEN.GRILLE (x = sin φ de −1 à 1) [W/m² par unité de x] : nul aux pôles et à l’équateur ; −D_o* ξ ω (1 − x²) dT/dx (gyres), cellules subtropicales de Held 2001 sous 20°, D_o* mesuré aujourd’hui (Trenberth & Caron 2001 sur la température de surface observée à deux modes, T₂ = −28 K de North 1981), ξ mer libre, ω part sans glace de l’année (Rose & Marshall 2009 : nul sous la banquise) — posé par MERIDIEN.profilHumide',
        '🌡️🎱〰️': 'r(x) : reste du profil méridien hors P₂ (K), un nombre par cellule de MERIDIEN.GRILLE (120 cellules, x = sin φ de −1 à 1 : trop 30, mid 20, pol 10 par hémisphère, le sud d’abord) — porte toute l’asymétrie N/S — posé par MERIDIEN.resoudre avec T₂, remis à 0 au clic frise',
        '🌡️🌊': 'Température de l’océan profond (K), portée d’un clic à l’autre : au clic frise, celle de l’état initial de l’époque quand elle en donne une (EPOCH.🚩 : 📱, l’an 2000), sinon posée à T (équilibre) ; avancée à chaque tictime d’une époque à océan (convergence/calculations_flux.js)',
    },
    '🌕': {
        '🧲🌕': 'Flux géothermique (flux de l\'intérieur à la surface)',
        '🔋🌕': 'Puissance perdue par l\'intérieur',
        '🌡️🌕': 'Température potentielle de l\'intérieur (état porté d\'un clic à l\'autre)',
        '📅🌕': 'Date de cet état (années avant 2025)',
        '📅🧊🌕': 'Date de solidification de l\'océan de magma (années avant 2025 ; 0 = pas encore)',
    },
    '📛': {
        '🧲📛': 'EDS (effet de serre) W/m² = 🧲🌑🔼 − 🧲🌈🔼. OLR = 🧲🌈🔼 = flux IR sortant au sommet ; EDS = flux « bloqué » par l’atmosphère. EDS insuffisant ⟺ OLR trop élevé (même T surface).',
        '🧲📛🏭': 'EDS CO₂ W/m² — part mesurée PAR RETRAIT (Schmidt 2010)',
        '🧲📛💧': 'EDS H₂O W/m² — part mesurée PAR RETRAIT (Schmidt 2010), pas un ΔF',
        '🧲📛🐄': 'EDS CH₄ W/m² (part retenue par CH₄)',
        '🧲📛⛅': 'EDS nuages W/m² — part mesurée PAR RETRAIT (doc/DIAGNOSTIC_ATTRIBUTION_EDS.md)',
        '🍰📛🏭': 'Part EDS CO₂ [0,1] — méthode du retrait, normalisée à 1 (recouvrement réparti)',
        '🍰📛💧': 'Part EDS H₂O (vapeur) [0,1]',
        '🍰📛🐄': 'Part EDS CH₄ [0,1]',
        '🍰📛⛅': 'Part EDS nuages [0,1]',
        '🧲📛🍳': 'EDS N₂O W/m² — part mesurée PAR RETRAIT (Schmidt 2010)',
        '🧲📛🛡': 'EDS O₃ W/m² — part mesurée PAR RETRAIT (Schmidt 2010) ; l\'ozone chauffe aussi la stratosphère par le solaire (🍰☀️🫧🛩), hors EDS',
        '🍰📛🍳': 'Part EDS N₂O [0,1]',
        '🍰📛🛡': 'Part EDS O₃ [0,1]',
        '🍰📛🧯': 'Part EDS des gaz halogénés du transfert [0,1] (par retrait)',
        '🧲📛🧯': 'EDS des gaz halogénés du transfert W/m² — part PAR RETRAIT (Schmidt 2010)',
        '🔺📛💧': 'ΔF H₂O affichage (W/m², convention)',
    },
    '🗻': {
        '🍰🗻🌊': 'Bassin océanique : 1 − terre émergée des bandes de latitude (PALEOGEO à la date ; avant 540 Ma, la valeur de l’époque)',
        '🍰🗻🏔': 'Hautes terres posées par l’époque, comptées dans la terre émergée (affichage : aucun calcul ne les lit)',
        '🍰🗻🌍': 'Terres basses : terre émergée moins les hautes terres',
        '🍰🗻🧊': 'Calottes : part de chaque bande (S/N × pol/mid/trop) sous calotte permanente (état porté d\'un clic à l\'autre)',
        '📅🗻🧊': 'Date de cet état des calottes et de leur socle (années avant 2025)',
        '🌡️🗻🧊': 'Climat de la date de cet état : { T [K], dT par bande (S/N × pol/mid/trop) [K] }, température moyenne et écarts des zones du calcul qui l\'a daté — climat de départ du clic suivant pour les calottes',
        '🧮🍰🗻🧊': 'Calottes du pas de calcul courant (avancées depuis 🍰🗻🧊), engagées en fin de convergence ; 0 dans chaque bande hors d’un monde à océan',
        '🔺📏🗻🧊': 'Socle des calottes : altitude moins celle de son équilibre d’Airy sous la calotte portée, dans chacune des 48 cellules de chaque bande (6 tranches de latitude de 5° × 8 classes de socle, data/paleogeo_zones.js ; indice tranche · 8 + classe) (km ; négatif = resté plus bas, la glace ayant pesé plus) — porté avec 🍰🗻🧊',
        '🧮🔺📏🗻🧊': 'Socle des calottes du pas de calcul courant, engagé en fin de convergence',
        '📿🗻🧊': 'Sommet de chaque calotte (S/N × pol/mid/trop) : indice de sa cellule (tranche · 8 + classe), d’où son dôme part ; null tant que la place d’une calotte posée par la config n’est pas choisie, et pour une calotte d’aire nulle — porté avec 🍰🗻🧊',
        '🧮📿🗻🧊': 'Sommets des calottes du pas de calcul courant, engagés en fin de convergence',
        '⚖️🗻🧊': 'Masse des calottes continentales (kg) — état porté avec 🍰🗻🧊 ; au clic frise, celle de l’état initial de l’époque (EPOCH.🚩)',
        '🧮⚖️🗻🧊': 'Masse des calottes du pas de calcul courant (kg), engagée en fin de convergence ; 0 hors d’un monde à océan',
        '🧮🪩🗻🧊': 'Albédo annuel des calottes du pas, par bande (S/N × pol/mid/trop), pondéré par l\'insolation — neige sèche hors fonte, neige mouillée puis glace nue pendant la fonte ; lu par le co-albédo de zone du bilan méridien et par l’albédo planétaire, pondéré par la calotte de chaque bande ; 0 hors d’un monde à océan (eau sans phase condensée, ou pas d’atmosphère) : pas de calotte, aucune lumière réfléchie',
        '🍰🗻🌳': 'Forêt de chaque bande (S/N × pol/mid/trop) : part de sa terre émergée sous la forêt préagricole, là où la saison de croissance de ses latitudes permet l’arbre, moyenne de ses latitudes pondérée par leur part de terre ; elle fait l’albédo de sa terre libre hors de la neige ; 0 hors d’un monde à océan et avant les premiers arbres (~385 Ma) ; 0 au clic frise, portée d’un calcul à l’autre',
    },
    '🪩🍰': {
        '🪩🍰❄️': 'Neige sèche propre : glace saisonnière hors fonte, calottes',
        '🪩🍰🧊': 'Glace de mer froide (0,70, CCSM3) : neige mouillée de la glace saisonnière et des calottes pendant la fonte',
        '🪩🍰🏊': 'Glace de mer fondante (0,50, SHEBA) : glace nue à mares de la banquise saisonnière pendant la fonte, glace nue d’une calotte qui fond',
        '🪩🍰🟦': 'Glace nue froide qui sublime (0,57, Dadic 2013, ciel clair) : plateau de la glace tropicale d’une boule de neige établie',
        '🪩🍰🌊': 'Océan libre',
        '🪩🍰🌍': 'Continents (terres nues, prairies, toundras)',
        '🪩🍰🏜️': 'Désert',
        '🪩🍰🌳': 'Forêt',
        '🪩🍰🌳❄️': 'Forêt enneigée : la canopée masque la neige du sol (0,25, milieu de 0,2–0,3)',
        '🪩🍰🎾': 'Lave',
        '🪩🍰🟫': 'Sol nu humide',
    }
};

// ============================================================================
// OBJET FORM (formules de calcul) - Structure hiérarchique (2 niveaux)
// ============================================================================
const FORM = {
    '🧲': {
        '🧲☀️🔽': '🧲☀️🎱 × (1 - 🍰🪩📿) — 🍰🪩📿 inclut le voile SW (1−(1−A_geo)(1−🍰⚽))',
        '🧲🌕🔽': 'Flux géothermique (constant)',
        '🧲🌊🔽': 'γ u − C (T − 🌡️⏮)/Δt (Δt : 📜🔺⏳), u = T₀(fin) − T de C₀ dT₀/dt = γ (T(t) − T₀) résolu exactement, la surface linéaire en temps de 🌡️⏮ à T : l’océan profond et la couche de mélange qui monte avec la surface (EARTH.OCEAN_PROFOND, Geoffroy et al. 2013) ; Δt nul ou calcul sans animation : γ (T₀ − T) ; Δ = 🧲☀️🔽 + 🧲🌕🔽 + 🧲🌊🔽 − 🧲🌈🔼, le déséquilibre au sommet vaut alors −🧲🌊🔽',
        '🧲🌑🔼': 'σ × T⁴ = Flux émis par la surface (corps noir théorique à température T). Formule: 🧲🌑🔼 = σT⁴ où σ = 5.670374419e-8 W/(m²·K⁴). Pour T=303.5K: ≈501 W/m². ⚠️ Ce n\'est PAS le flux qui sort au sommet (c\'est 🧲🌈🔼). ⚠️ Ne pas comparer directement à 🧲☀️🔽+🧲🌕🔽 car l\'effet de serre fait que la surface émet plus que ce qui sort.',
        '🧲🌈🔼': 'Σ[λ=0.1→100μm] I_λ(z_max) × Δλ = Aire sous courbe spectrale réelle (émission au sommet atmosphère). Δλ = (λ_max−λ_min)/(N−1) = pas réel de la grille (effective_delta_lambda), pas 0.1 μm fixe. Transfert radiatif: τ_λ(z), transmission exp(-τ), émission (1-exp(-τ))×π×B_λ(T). Intégration: 🧲🌈🔼 = Σ[λ] upward_flux[z_max][λ]. En équilibre: 🧲🌈🔼 ≈ 🧲☀️🔽+🧲🌕🔽',
        '🧲🪩🔼': '🧲☀️🎱 - 🧲☀️🔽 = 🧲☀️🎱 × 🍰🪩📿 (non absorbé en surface, dont voile SW)',
        '🔺🧲': '🧲☀️🔽 + 🧲🌕🔽 - 🧲🌈🔼 = déséquilibre flux (entrant - sortant). Δ>0→réchauffer, Δ<0→refroidir. En équilibre: 🔺🧲 ≈ 0',
        '_explication_equilibre': 'Corps noir (70% soleil): 🧲☀️🔽 devrait être ~238 W/m² (pas 341.50) → équilibre à T≈255K',
        '_temperature_equilibre_corps_noir': 'T_équilibre = (S/4σ)^(1/4) = (952/4σ)^(1/4) ≈ 255K (-18°C) pour corps noir pur (S=70% actuel)',
        '_bug_flux_solaire': 'BUG: Si 🧲☀️🔽=341.50 W/m² au lieu de 238 W/m² → code utilise soleil actuel (100%) au lieu de 70%',
        '_effet_serre': 'Avec EDS: surface émet plus (T_surface > T_effective) mais atmosphère bloque → 🧲🌈🔼 < 🧲🌑🔼',
        '_evolution_soleil': 'Soleil jeune (4.5 Ga): 🔋☀️ = 70% actuel (2.68e26 W vs 3.83e26 W) - Faint Young Sun Paradox',
        '_faint_young_sun': 'Paradoxe: Soleil 30% moins lumineux mais Terre pas gelée → EDS plus fort (CO₂, CH₄) compensait',
        '_flux_entrant': '🧲☀️🔽 + 🧲🌕🔽 = Flux entrant total',
        '_formule_planck': 'B_λ(T) = (2hc²/λ⁵) / (exp(hc/λkT) - 1)',
        '_formule_stefan': 'F = σT⁴ ≈ 239.7 W/m² pour T=255K (intégration complète 0→∞)',
        '_note_spectrale': 'Calcul spectral: intégration sur λ ∈ [0.1μm, 100μm] avec Δλ=0.1μm'
    },
    '🧮': {
        '🧮🌡️': 'T° courante (K)',
        '🧮⚧': 'Phase (Init/Search/Dicho)',
        '🧮☯': 'Direction Search (+/-)',
        '🧲🔬': '!Précision en Flux',
        '🔬🌈': 'Résolution spectrale',
        '🔬🫧': 'Résolution atmosphérique',
        '🧮🔄☀️': 'Cycle radiatif (nombre de crossings 0°C/T_boil)',
        '🧮🔄🌊': 'Cycle eau (0=après init, 1+=après crossing)',
        '🌡️🎱〰️': 'r = δ − T₂ P₂, δ le profil de l’énergie statique humide diffusée (MERIDIEN.profilHumide : −d/dx[D (1 − x²) dh/dx] + B T = I a − dF_o/dx − λ, h/c_p = T + (L_v/c_p) HR ε e*/p_s, D = (p_s/g) c_p D_m/R², D_m = 0,96·10⁶ m²/s d’Armour et al. 2019 (transport atmosphérique), F_o transport océanique mesuré (Trenberth & Caron 2001, MERIDIEN.oceanique), B de North 1981, moyenne tenue à T̄ ; x ∈ [−1, 1], chaque cellule au co-albédo et à la mer de sa bande ; volumes finis sur la GRILLE, Picard sur q*, Thomas), aux co-albédos de l’itération du point fixe — physics/meridien.js',
        '🌡️🎱': 'T₂ = (5/2) ∫₋₁¹ δ P₂ dx, δ le profil humide aux co-albédos de l’itération (MERIDIEN.profilHumide), point fixe avec la glace et les calottes : itération simple x ← G(x) sans relaxation tant que la pente ĝ de G (sécante des deux derniers points) est positive et < 1 ; pas de Wegstein x ← x + (G(x) − x)/(1 − ĝ) quand elle est négative (Wegstein 1958 : une calotte qui répond par un saut) ; pas doublé quand ĝ ≥ 1 (x ← G(x) se traîne loin d’un point fixe instable), x ← x + 2ᵏ (G(x) − x), dans le sens de la dérive jusqu’à encadrer la racine ; racine encadrée (dernier T₂ où G(x) − x > 0, dernier où G(x) − x < 0, itérations ≥ 1) : dichotomie, x ← milieu de l’encadrement (elle converge même quand G saute d’une itération à l’autre) ; arrêt quand |G(x) − x| / (1 − max(ĝ, 0)) < 0,01 K, ĝ < 1 (une pente négative ne réduit pas l’erreur), ou quand l’encadrement fait moins de 0,01 K (G saute : une calotte change de branche, le point fixe est à son seuil), crash au-delà de 100 itérations — physics/meridien.js',
        '🌡️🌊': 'T₀ ← (C₀ T₀ + γ Δt T)/(C₀ + γ Δt), à la fin d’un tictime ; T₀ = T à la fin d’un calcul sans animation ou hors d’un monde à océan (H2O.mondeOcean) ; inchangé tant qu’il est l’océan profond initial de l’époque (EPOCH.🚩, durée nulle)',
        '🧮🌡️🚩': 'T° initiale (T0)'
    },
    '☀️': {
        '🧲☀️': '🔋☀️ / (4π × (1 UA)²) × 1/√(1 − e²) — moyenne de l’année sur l’orbite elliptique (Kepler ; e de La2004 à la date, 0 hors de la solution) — compute.js getSoleil',
        '🧲☀️🎱': '🧲☀️ / 4 (Surf.Éclairée/Surf.Tot = πR²/4πR² = 1/4)',
        '🔋☀️': 'L☉ / (1 + 0,4 t/4,57 Ga) (Gough 1981), t = âge courant (INTERIEUR.ageCourant), L☉ = CONST.L_SOLEIL_W = 3,828e26 W (UAI 2015) — compute.js goughLuminosity'
    },
    '🌕': {
        '🧲🌕': '🔋🌕 / (4π × R²) = Flux géothermique (W/m²), où R = rayon planète (m). Intérieur fondu : 🧲🌈🔼 − 🧲☀️🔽 (surface = magma)',
        '🔋🌕': 'Q(🌡️🌕) = Q₀ (ΔT/ΔT₀)^(1+β) (η(T₀)/η(T))^β, convection sous couche limite (W) — geology/interieur.js',
        '🌡️🌕': 'C(T) dT/dt = H(t) − Q(T) : radiogénique U, Th, K moins la perte en surface (K)',
        '📅🌕': 'Âge de l\'état 🌡️🌕 (années avant 2025)',
        '📅🧊🌕': 'Âge où 🌡️🌕 franchit la transition rhéologique T_sol + 0,4 (T_liq − T_sol) (années avant 2025)',
    },
    '🫧': {
        '🎈': 'P = ((⚖️🫧 + m_vapeur) × 🍎) / (4π×(📐×1000)²) / CONV.STANDARD_ATMOSPHERE_PA, avec m_vapeur = ⚖️🫧×🍰🫧💧/(1-🍰🫧💧) - Pression atmosphérique (air sec + vapeur)',
        '🧪': '!Masse molaire (kg/mol)',
        '📏🫧🧿': 'Sommet de la grille : H × ln(P₀ / P_limit), H = RT/(Mg), P₀ = pression de la colonne totale (air sec + vapeur), P_limit = 1e-4 Pa (au-dessus de la tropopause d\'une atmosphère saturée de vapeur)',
        '📏🫧🛩': 'RT/(Mg) [équation hydrostatique] - Tropopause (échelle de hauteur atmosphérique)',
        '🛡': 'u = 0,30 cm × (pO₂ / 0,2095 atm)^k, pO₂ depuis les masses ⚖️ de l\'air sec et 🎈, k = SOLAIRE.OZONE.EXPOSANT (0,19 : dans l\'enveloppe des modèles de Ji 2023, table 1, de 1 à 0,01 PAL ; hors domaine en dessous) ; 0 sans atmosphère — posé par ATM.calculatePressureAtm (SOLAIRE.colonneOzone), lu par le solaire, l\'IR et le méridien ; 0,30 cm = état naturel (sans chimie anthropique), plus les écarts de la date 🔺🛡🫧 + 🔺🛡🫧🛩',
        '🔺🛡🫧': 'EARTH.OZONE_DATE.TROPO_DU à l\'année du calendrier (AN_PRESENT − INTERIEUR.ageCourant) moins sa première ancre (état naturel), /1000 : OMI/MLS v2 2005–2025 (Ziemke 2006), avant 1950 la colonne moderne divisée par la hausse mesurée par bande (Tarasick 2019, table 7a) ; hors des ancres, la plus proche ; après la dernière ancre (scénarios de 📱) : son écart + EARTH.OZONE_DATE.CH4_DU_PAR_PPM × (CH₄ du moteur − CH₄ mesuré de 2025) [ppm] (Holmes 2013, table 5) ; posé par ATM.calculatePressureAtm (SOLAIRE.ozoneDeLaDate) ; l\'IR le répartit sous la tropopause de la forme en part égale',
        '🔺🛡🫧🛩': 'EARTH.OZONE_DATE.STRATO_DU à l\'année du calendrier moins sa première ancre (état naturel, 1964–1980), /1000 : colonne totale WOUDC (Fioletov 2002) moins la troposphérique de la même date ; après 2025, la dernière ancre + STRATO_REMONTEE_DU × (1 − x), x l\'excès d\'EESC du moteur (HALOGENES.eesc, Newman 2007) normalisé à 2025 ; l\'IR le répartit au-dessus de la tropopause de la forme en part égale',
        '🍰🧪🍳': '📅 🍰🧪🍳 de l\'époque, constant dans l\'époque (calculateAtmosphereComposition) : 316e-9 en 2000 et 275e-9 en 1860 (Collins et al. 2006, table 1, RTMIP) ; 275e-9 pour les époques sans N₂O mesuré (❔) ; 0 pour ⚫ et 🔥 (sources biologiques). Trace hors des sommes de masse et de moles ; lu par le transfert IR (profilAtmosphere : n = 🍰🧪🍳·(1 − x_vapeur)·n_total)',
        '🌡️🫧🛩': 'Tableau de RADIATIVE.N_STRATES températures [K] : couches de la stratosphère en parts égales de ln p de la tropopause à 1 hPa, la dernière au-dessus. Chacune est la racine en T_k de Σ_λ ε_k,λ (F↑_λ(bas de k) + F↓_λ(haut de k) − 2πB_λ(T_k)) + Q_k = 0 : émissivité ε = 1 − t (transfert), flux montant depuis la troposphère et descendant depuis les couches du dessus, Q_k = 🧲☀️🎱 × 🍰☀️🫧🛩 réparti selon Lacis & Hansen 1974 éq. 14 (faisceau direct à M(μ₀) puis réfléchi R̄(μ₀) qui remonte, sur les μ₀ de Gauss, 📐☀️🫧🛩) selon l\'ozone de la couche (forme verticale data/ozone_afgl.js, normalisée à la colonne de l\'époque) — résolues ensemble à 0,005 K par marche en temps implicite depuis la graine grise (F↑/2σ)^¼ du transfert (RADIATIVE.equilibreStratosphere), point fixe entre transferts à 0,05 K (transfertStratoStable) ; graine (🧲☀️🎱(1 − 🍰🪩📿)/2σ)^¼ au début du calcul',
        '🍰☀️🫧🛩': 'Lacis & Hansen 1974 éq. 14, moyennée sur μ₀ : a_oz(M u) + A(μ₀)·[a_oz(M u + M̄ u) − a_oz(M u)] — faisceau direct, puis la lumière renvoyée vers le haut qui retraverse l\'ozone (SOLAIRE.albedo, absOzone)',
        '🍰🫧❀': 'Proportion radiative EDS - ∀ ❀ ∈ {🏭, 🐄, 🫁, 💨}',
        '🍰🫧❀🌈': 'Capacité radiative IR de ❀ - ∀ ❀ ∈ {🏭, 🐄, 💧}',
        '🍰🫧📿🌈': 'Σ(🍰🫧❀🌈) - ∀ ❀ ∈ {🏭, 🐄, 💧} (pour normalisation)',
        '🍰🫧✈': '⚖️✈ / ⚖️🫧 (fraction massique de sulfate, hors normalisation air sec)',
        // '🍰💭' RETIRÉE le 2026-09-23 : la couverture nuageuse ne dépend pas des CCN,
        // et sa formule faisait intervenir O₂ et CH₄, qui n'interviennent pas dans l'activation de Köhler.
    },
    '💧': {
        '🍰💧🧊': '(glace de mer + masse des calottes du pas 🗻.🧮⚖️🗻🧊) / ⚖️💧 — H2O.partagerEau, la seule écriture. Monde à océan (H2O.mondeOcean) : posée par calculateAlbedo après le bilan méridien ; glace de mer = Σ_bandes ρ_i A_bande × mer libre × g × h (g part de l’année où la mer de la bande est gelée, moyenne de ses latitudes, lue dans 🪩.🍰📅🧊[bande].mer — la même que pour l’aire et l’albédo de la glace de mer — ; h épaisseur de Stefan de chaque latitude moyennée sur la glace présente, g h = moyenne des t_i h_i : physics/saisons.js). Corps noir et sans atmosphère : calculateWaterPartition',
        '🍰💧🌊': '1 − 🍰💧🧊 − vapeur / ⚖️💧, vapeur = 🍰🫧💧 × ⚖️🫧 (H2O.partagerEau)',
        '🍰🧪🌧': '🎈🌧 / 🎈 — fraction MOLAIRE (mol/mol)<br>🎈🌧 = P_tr × exp(L_v/R_v × (1/T_tr - 1/🧮🌡️)) [Clausius-Clapeyron]<br>P_tr = CONST.P_TRIPLE_WATER = 611.657 Pa, T_tr = CONST.T_TRIPLE_WATER = 273.16 K (point triple, IAPWS),<br>L_v = 2.5e6 J/kg (chaleur latente vaporisation H2O), R_v = 461.5 J/(kg·K) = R/M_H2O, 🧮🌡️ = température actuelle',
        '🍰🫧💧': 'min(HR × 🍰🧪🌧 × (CONST.M_H2O / 🧪), ⚖️💧 / ⚖️🫧) - Fraction massique de vapeur',
        '🍰🌧💧': 'clamp(🍰🫧💧 / ((CONST.M_H2O / 🧪) × 🍰🧪🌧), 0, 1) [Clausius-Clapeyron] - Humidité relative globale (q / q_sat en fraction massique)',
        '🪩👁': 'NUAGES_ISCCP.vusDenHaut(RADIATIVE.colonneNuageuse()) en fin de calcul : sous-colonnes en recouvrement aléatoire, sommet = couche la plus haute, τ de colonne = Σ τ présents, τ radiatif = R⁻¹(⟨R(τ)⟩), R deux-flux de solaire.js',
    },
    '🪩': {
        '🍰🪩📿': '1 − (1 − A × 🍰🪩💧)(1 − 🍰⚽), A = min(0,9, Σ_z w_z A_z(Rg_z)) : albédo au sommet de chaque zone du bilan méridien (transfert solaire de la colonne nuageuse du calcul aux angles solaires de la zone, sur son albédo de surface Rg_z : surfaces libres, glace saisonnière par 🍰☀️🪩🧊, calottes par 🗻.🧮🪩🗻🧊), pondéré par la part w_z = ∫_zone I dx / ∫₀¹ I dx de l’insolation du globe qu’elle reçoit (insolation annuelle de l’orbite circulaire de l’obliquité courante : MERIDIEN.poidsInsolation ; 📱 0,587 / 0,334 / 0,0795 pour trop / mid / pol) ; 🍰🪩💧 = facteur corps noir — calculateAlbedo, MERIDIEN.resoudre (A)',
        '🍰🪩🎾': 'Fraction fondue de la péridotite à la température de surface : clamp((🧮🌡️ − T_solidus)/(T_liquidus − T_solidus), 0, 1), 1 359 et 2 053 K à 0 GPa (Katz et al. 2003 ; INTERIEUR.CONST) — ALBEDO.partLave, la seule : lue aussi par le bilan méridien (la lave couvre terres et mer de chaque bande)',
        '🍰🪩🌊': '🗻.🍰🗻🌊 (la mer de la carte : sous le niveau de la mer de sa reconstruction ; posée par l’époque avant 540 Ma) dans un monde à océan (H2O.mondeOcean ; hors de lui le bassin est à sec, 0), × (1 − 🍰🪩🎾), moins la part en eau des calottes du plateau ((1 − sec) × calottes du plateau, sec = part du bassin à sec), × (1 − part gelée de l’océan libre) — ALBEDO.surfacesSansGlace, calculateAlbedo',
        '🍰🪩🌳': 'Σ_bandes f_b (1 − 🍰🪩🎾) × forêt de la terre libre de la bande (ALBEDO.terresLibres : 🗻.🍰🗻🌳 × terres de la bande — terre émergée et part à sec du bassin —, moins les calottes que le sol et le désert de la bande ne portent pas) × (1 − part de l’énergie solaire de la bande sous la neige, 🪩.🍰☀️🧊 terre) ; f_b part du globe de la bande ; forêt de la bande : ALBEDO.poserForet (0,458 × part de ses latitudes sous la ligne des arbres de leur saison de croissance, Paulsen & Körner 2014) ; 0 hors d’un monde à océan (une plante demande de l’eau liquide et une atmosphère) et avant les premiers arbres (385 Ma) ; elle masque aussi la neige de ses latitudes (forêt enneigée 🪩🍰🌳❄️)',
        '🍰🪩🏜️': 'Σ_bandes f_b (1 − 🍰🪩🎾) × désert de la terre libre de la bande (ALBEDO.terresLibres : min(terres − forêt, aride × terres) de la bande, moins les calottes que le sol de la bande ne porte pas) × (1 − part de l’énergie solaire de la bande sous la neige) ; aride = part aride des terres (ALBEDO.surfacesSansGlace) = base_aridité + 0,6 × variabilité, base_aridité = max(0, 1 − min(1, P_ann/1000)) × max(0, 1 − min(1, 🍰🌧💧/0,6)), variabilité = max(0,5, min(1, (🧮🌡️_C − 5)/10)) × max(0,5, 1 − 0,6 × 🍰🌧💧) — ⚠️ la part aride du globe dans chaque bande ; calculée à toute époque, partage refait à chaque itération du bilan méridien (au plus ce que laisse la forêt de la bande)',
        '🍰🪩🌍': 'Σ_bandes f_b (1 − 🍰🪩🎾) × (terres − forêt − désert de la bande) (ALBEDO.terresLibres), terres de la bande = terre émergée et part à sec du bassin (la part du bassin à sec faute d’eau est une terre) ; les calottes posées sur la terre émergée et la part à sec de celles du plateau y sont prises d’abord, puis sur le désert, puis sur la forêt de la bande ; × (1 − part de l’énergie solaire de la bande sous la neige). Lave, océan, forêt, terres, désert, glace saisonnière et calottes somment à 1 par construction, chacune ≥ 0 (erreur sinon) — steppes, prairies, toundras, montagnes (albédo ~0,18)',
        '🍰🪩🧊': 'Calottes du pas Σ_z f_z c_z × (1 − 🍰🪩🎾) (nulles hors d’un monde à océan : CALOTTES.sansCalotte) + glace saisonnière : océan libre × ⟨e_b,mer⟩ + terres libres × ⟨e_b,terre⟩, moyennes des bandes pondérées par leur mer et leur terre libres (e = 🪩.🍰☀️🧊, MERIDIEN.moyenneBandes) ; sa lumière réfléchie, la même moyenne de r = 🪩.🍰☀️🪩🧊 — la glace du bilan méridien à son état convergé, calculateAlbedo',
        '🍰🪩⛅': 'Σ_z f_z [1 − (1 − f_bas)(1 − f_moyen)(1 − f_haut)]_z — fractions de chaque zone (MERIDIEN.colonnesZones : CALIPSO-GOCCP inversé, RADIATIVE.colonneNuageuse), recouvrement aléatoire des couches (SOLAIRE.albedo → couverture), f_z part d’aire de la zone (calculateAlbedo)',
        '🪩🍰⛅': 'Albédo au sommet du ciel de nuages bas (SOLAIRE.albedo → Abas) : chaque couche en δ-Eddington selon μ₀ (Joseph et al. 1976), diffus = moyenne du direct sur l’hémisphère, moyenne sur la sphère ; τ, ω, g des gouttes et cristaux de Chou & Suarez 1999 (liquide : r_eff de Martin et al. 1994, N = CDNC × rapport CCN)',
        '🍰⚽': 'syncStratosphericVeil01 : clamp(0, 📜[🔺🍰⚽], 0.95) — obstruction',
        '🍰🪩⚽': '1 − 🍰⚽ (transmission SW après voile, écrit dans DATA[🪩] avec 🍰⚽)',
        '🍰🪩💧': 'min(1, volume d’eau / volume d’une couche globale de 10 m) — A_geo × ce facteur. '
            + 'Sur ⚫ : 0 avant les météorites (corps noir, voulu) ; un ☄️ à chaque tic, cumul géométrique 1e17 → 2,4e18 → 5,8e19 '
            + '→ 1,4e21 kg (EAU_ACCRETEE_KG, un océan) ≈ 0,3 m → 7,4 m → 178 m → 4,3 km d’eau globale : facteur 0,03 → 0,74 → 1 → 1 (glace partout, '
            + 'albédo 0,775, ≈ −97 °C sans atmosphère).',
        '🍰📅🧊': 'Bande b, moyenne de ses N_X = 10 latitudes (SAISONS.points, uniformes en sin φ) ; terres : moyenne, pondérée par leur part de terre, de la part gelée de l’arc de chaque point (SAISONS.arc : T aux 24 nœuds de l’année = SAISONS.temperaturePoint — boîte + p (x − x_c) + T₂ P₂(x) + r(x) − la moyenne de bande de T₂ P₂ + r, p pente de l’écart de la boîte à sa bande, centrée entre les bandes voisines du même hémisphère, x_c centre de la bande, r reste du profil méridien — au cycle annuel ET semi-annuel de la terre de sa latitude (SAISONS.cycles, terre.latitudes), linéaire entre deux nœuds), sous 273,15 K (CONST.T0_WATER) ; dans un monde à océan (H2O.mondeOcean), la moyenne de mêmes poids de la couverture annuelle moyenne du manteau neigeux de chaque point (EARTH.manteauNeigeux : neige tombée les jours de gel, fondue par CALOTTES.fonteJour, couverture du sol de Roesch et al. 2001, Clim. Dyn. 17:933, éq. 2), l’arc du point ne valant que sans phase liquide ; mer : moyenne des latitudes, pondérée par leur part de mer, de c_H × part gelée de l’arc de la CELLULE de chaque latitude (physics/saisons.js, arcCellule : T aux 24 nœuds au centre de la cellule, sa température annuelle répartie uniformément sur [T − W/2, T + W/2], W = |T(x + Δx/2) − T(x − Δx/2)| l’écart du profil du moteur entre ses bords (ecartCellule), Δx = (x1 − x0)/N_X ; part gelée de chaque nœud moyennée sur la cellule en forme fermée ; bord de glace continu en latitude, Wagner & Eisenman 2015, J. Climate 28:3998) sous 271,15 K (EARTH.T_FREEZE_SEAWATER_K) au cycle de la mer de sa latitude (la seule glace de mer), c_H = concentration de la banquise de l’hémisphère (EARTH.glaceConcentree(b, q) = c_H q, EARTH.CONCENTRATION_BANQUISE : NSIDC aire/étendue, 0,831 au nord, 0,760 au sud), à toute latitude gelée, gelée toute l’année comprise — EARTH.glaceSaisonniere, à chaque itération du bilan méridien (zéro au départ de son point fixe)',
        '🍰☀️🪩🧊': 'Σ_points λ Σ_nœuds S f α / Σ_points λ Σ_nœuds S (λ part de terre de la latitude sur les terres ; sur la mer, sa part de mer, et la concentration de la banquise c_H de l’hémisphère au numérateur, EARTH.glaceConcentree ; points : N_X latitudes de la bande, SAISONS.points ; nœuds de l’année des calottes ; S insolation du nœud à la latitude du point, à la date ; f part gelée du nœud : sur les terres, couverture du manteau neigeux dans un monde à océan (EARTH.manteauNeigeux, H2O.mondeOcean ; couverture du sol de Roesch et al. 2001, Clim. Dyn. 17:933, éq. 2), arc du point (SAISONS.arc) sans phase liquide ; sur la mer, arc de la cellule (physics/saisons.js, arcCellule)) ; α = f_F 🪩🍰🌳❄️ + (1 − f_F) [α_sec (1 − P) + (p 🪩🍰🧊 + (1 − p − w) α_sous) P], f_F = forêt de la latitude du point sur les terres (ALBEDO.poserForet), 0 sur la mer, α_sec = ALBEDO.albedoGlaceSeche, P = Φ((T − T*_sec)/σ) probabilité qu’une neige sèche atteigne la fusion sous son albédo (CALOTTES.fonteJour : σ de Seguinot & Rogozhina 2014, T*_sec du bilan d’énergie d’une neige sèche, CALOTTES.contexte) ; T : air du nœud — sur les terres, l’air de la terre de sa latitude au point, sans palier ; sur la mer, la surface de la dalle de glace seule, au plus 0 °C (Maykut & Untersteiner 1971), sur la mer, p = min(1, neige / fonte possible) (précipitation mesurée GPCP de la latitude sur la mer, à l’échelle de la vapeur de l’époque, CALOTTES contexte.apport, les jours de gel), w = max(0, 1 − p − ρ_i h / m_G) (m_G fonte possible d’une glace nue, h épaisseur de la glace de la latitude sous sa neige, aux degrés-jours de gel de l’arc de sa cellule : SAISONS.epaisseurGlaceMer) et α_sous = 🪩🍰🏊 ; sur les terres d’un monde à océan, p = 1 et w = 0 (neige mouillée toute la saison de fonte, le sol découvert sort de la couverture du manteau neigeux) ; hors d’un monde à océan P = 0 — EARTH.glaceSaisonniere',
        '🍰☀️🧊': 'Σ_points λ Σ_nœuds S f (1 − w P) / Σ_points λ Σ_nœuds S (λ part de terre de la latitude sur les terres ; sur la mer, sa part de mer, et la concentration de la banquise c_H de l’hémisphère au numérateur, EARTH.glaceConcentree : c_H sous une glace de mer de toute l’année) : S insolation de chaque nœud de l’année (les 24 des calottes) à la latitude du point, à la date (SAISONS.noeuds : orbite de 1950 + écart de la date ; hors La2004, orbite circulaire de l’époque) × Soleil de l’époque ; f part gelée du nœud (sur les terres, couverture du manteau neigeux dans un monde à océan, EARTH.manteauNeigeux, et arc du point, SAISONS.arc, sans phase liquide ; sur la mer, arc de la cellule, physics/saisons.js arcCellule) ; sur la mer, w part de la saison de fonte où la glace a fondu sa masse ρ_i h (mer libre ; h : SAISONS.epaisseurGlaceMer), P probabilité de fonte du nœud (formule de 🍰☀️🪩🧊) — EARTH.glaceSaisonniere',
        '🧮🪩🍰🧊': '[océan libre × ⟨r_b,mer⟩ + terres libres × ⟨r_b,terre⟩] / [océan libre × ⟨e_b,mer⟩ + terres libres × ⟨e_b,terre⟩], r = 🪩.🍰☀️🪩🧊, e = 🪩.🍰☀️🧊, ⟨⟩ moyennes des bandes pondérées par leur mer et leur terre libres (MERIDIEN.moyenneBandes) ; null sans glace saisonnière — calculateAlbedo'
    },
    '🗻': {
        '🍰🗻🌊': '1 − Σ_z f_z (E_z,N + E_z,S)/2, E = part émergée de la bande, somme de ses cellules de socle > 0 (PALEOGEO à la date, CALOTTES.parts) ; avant 540 Ma : EPOCH.🗻.🍰🗻🌊 (❔ la mer posée par l’époque) — calculateGeologySurfaces (crash si les parts de l’époque ne font pas 1, ou si la terre émergée du globe dépasse 1)',
        '🍰🗻🏔': 'EPOCH.🗻.🍰🗻🏔 (crash si elle dépasse la terre émergée de la carte)',
        '🍰🗻🌍': '1 − 🍰🗻🌊 − 🍰🗻🏔',
        '🍰🗻🧊': 'Clic frise : l’état initial de l’époque (EPOCH.🚩, config/etats_chaine.js : celui où la chaîne de clics y arrive) — EPOCH.🗻.🍰🗻🧊 (aires sourcées) reste la référence du niveau de la mer, et l’état de ⚫ ; clic time : dV/dt = a A_bande B̄(a, socle 🔺📏🗻🧊) / ρ_i (plafond : le continent de la bande), V = N (8π/15) C R^(5/2), N dômes plastiques égaux de l’aire de la calotte, R = √(a A_bande / (N π)), N = CALOTTES.nDomes (PALEOGEO.n_morceaux : nombre effectif des morceaux connexes de la carte à la part a / continent du continent, linéaire entre deux parts et deux cartes ; 1 à aire nulle et avant 540 Ma), C = √(2τ / (ρ_i g (1 − ρ_i/ρ_m))), τ = PALEOGEO.tau_Pa ; la calotte couvre, depuis son sommet (🗻.📿🗻🧊) et dans l’ordre de robustesse (ΔT* du bilan du sol nu), les cellules que son dôme atteint ; la marge gagne une cellule par son haut : la part couverte f d’une cellule de socle moyen m est à m + w (1 − f), w = min(haut − m, m − bas) dans les bornes de sa classe (classe du haut : m − bas ; classe du bas : bas = PALEOGEO.socle_continent_m, −1 000 m, le seuil du continent de la table), le sommet nu d’une calotte d’aire nulle au point le plus haut de sa cellule (socleCouvert) ; sommets candidats : dans chaque tranche, la cellule de terre émergée la plus robuste ; une calotte naît (aire nulle) sur le premier candidat, dans l’ordre de robustesse, dont le dôme grandit (son équilibre depuis l’aire nulle couvre les min(2, longueur du rang) premières cellules de son dôme : sa cellule et la suivante, sa seule cellule quand le continent n’en a qu’une), sinon sur le plus robuste ; une calotte posée par la config prend le candidat du meilleur B̄ à son aire ; une calotte qui existe garde son sommet ; équilibre (premier zéro de B̄ sur le chemin) lu aux 40 pas de la grille et aux bords des cellules du dôme ; portée : la tranche d’une cellule est à max(0, |φ − φ_sommet| − 2,5°) du sommet, et la cellule n’est gagnée que si le dôme qui la couvre a ce rayon, √((S + aire)/π), S + aire l’aire cumulée, sans N (sinon la plus proche) — CALOTTES.rangBilan, dome ; intégrée en q = V^(1/5) sous le climat du clic interpolé de son départ (🌡️🗻🧊) à son arrivée, dq/dt = (π/5)((8π/15) C)^(−4/5) N^(1/5) B̄/ρ_i (l’aire d’un volume est N^(1/5) fois celle d’un dôme unique, N lu à l’aire, point fixe) : Heun en sous-pas (τ_b, temps propre ρ_i max(H̄, h_tol)/max(accumulation, fonte)) sur les 100 derniers ka du clic, l’orbite à la date de chaque sous-pas ; Euler implicite en pas qui doublent plus tôt dans le clic — physics/calottes.js',
        '📅🗻🧊': 'Âge de l\'état 🍰🗻🧊 et 🔺📏🗻🧊 (années avant 2025) : ▶ de l\'époque au clic frise, date du calcul ensuite',
        '🌡️🗻🧊': 'Clic frise : EPOCH.🚩 (climat de l’arrivée de la chaîne) ; fin de convergence : CALOTTES.engager ← { T: 🧮🌡️, dT: MERIDIEN.ecartsBandes() } (par bande) ; lu par CALOTTES.calculer : le climat vu par la calotte au temps t du clic est celui de l\'arrivée décalé de (1 − t/Δt)(ΔT̄ − ΔdT de la bande)',
        '🧮🍰🗻🧊': 'Même intégration sur Δt = 📅🗻🧊 − âge courant — posé par MERIDIEN.resoudre à chaque itération de son point fixe, lu par CALOTTES.engager',
        '🔺📏🗻🧊': 'Clic frise : EPOCH.🚩 (socle de l’arrivée de la chaîne) ; clic time : dd/dt = ((ρ_i/ρ_m) H − d)/τ_b par cellule, τ_b = 4π η / (ρ_m g λ), η = 1e21 Pa·s, λ = (3 000/1 350) × 2 √(A_continent/π) (rayon du dôme unique qui couvrirait le continent de la bande, sans N), g = 📅.🍎 ; 🔺📏🗻🧊 = −(d − (ρ_i/ρ_m) H)/1000 ; hors d’un monde à océan (pas de calotte), relaxation sans charge depuis l’enfoncement porté, d(t) = (L₀ + e₀) e^(−t/τ_b) (CALOTTES.sansCalotte)',
        '🧮🔺📏🗻🧊': 'Même intégration sur Δt = 📅🗻🧊 − âge courant — posé par MERIDIEN.resoudre à chaque itération de son point fixe, lu par CALOTTES.engager',
        '📿🗻🧊': 'Clic frise : EPOCH.🚩 (sommets de l’arrivée de la chaîne) ; fin de convergence : CALOTTES.engager ← 🧮📿🗻🧊',
        '🧮📿🗻🧊': 'Candidats : dans chaque tranche, la cellule de terre émergée la plus robuste (ΔT* du bilan du sol nu). Calotte d’aire nulle au départ : le premier candidat, dans l’ordre de robustesse, dont le dôme grandit — son équilibre depuis l’aire nulle (bilan intégré B̄ lu aux pas de la grille et aux bords des cellules du dôme) couvre les min(2, longueur du rang) premières cellules de son dôme : sa cellule et la suivante, sa seule cellule quand le continent n’en a qu’une —, sinon le plus robuste ; calotte portée dont la cellule existe à la date : 📿🗻🧊 ; calotte posée (📿🗻🧊 null) ou dont la cellule n’existe plus : le candidat du meilleur B̄ à l’aire portée, sur son socle porté, à l’orbite du départ du clic ; null si l’aire du pas est nulle — CALOTTES.rangBilan, posé par MERIDIEN.resoudre à chaque itération',
        '⚖️🗻🧊': 'Clic frise : EPOCH.🚩 (masse de l’arrivée de la chaîne) ; fin de convergence : CALOTTES.engager ← 🧮⚖️🗻🧊',
        '🧮⚖️🗻🧊': 'ρ_i Σ_bandes V des calottes du pas (CALOTTES.calculer().masse), posée par MERIDIEN.resoudre à chaque itération de son point fixe ; lue par le partage de l’eau (H2O.partagerEau) ; 0 hors d’un monde à océan (CALOTTES.sansCalotte)',
        '🧮🪩🗻🧊': 'Σ_cellules couvertes Σ_nœuds S [(1 − f) 🪩🍰❄️ + f (p 🪩🍰🧊 + (1 − p) 🪩🍰🏊)] / Σ S, S insolation du nœud, f probabilité de fonte (bilan d\'énergie de surface), p part de la saison de fonte sur la neige de l\'année — physics/calottes.js (bilanPoint), posé par MERIDIEN.resoudre à chaque itération ; 0 hors d’un monde à océan (CALOTTES.sansCalotte)',
        '🍰🗻🌳': 'ALBEDO.FORET.PART_PREAGRICOLE (0,31 × 6,0/4,06 : forêt de 2020, FAO 2020, × forêt d’avant le défrichement, Williams 2006) × part de la bande sous la ligne des arbres : pour chaque latitude de terre de la bande (SAISONS.points, uniformes en sin φ, chaque point portant la terre des tranches de la carte que recouvre sa cellule en sin φ, au prorata de l’aire), à son arc de l’année (T aux 24 nœuds, linéaire entre deux nœuds), saison de croissance L = durée où T ≥ 0,9 °C, marges L − 94 jours et ∫(T − 0,9 °C) dt − 5,5 K × L (Paulsen & Körner 2014 : ≥ 94 jours, moyenne ≥ 6,4 °C) ; chaque marge linéaire entre deux latitudes voisines, part de la cellule de chacune où les deux sont ≥ 0 (la forêt de cette latitude), moyenne des cellules pondérée par la part de terre de chaque latitude (poids des arcs, SAISONS.cycles) — si H2O.mondeOcean et âge ≤ ALBEDO.FORET.AGE_PREMIERS_ARBRES (385 Ma, Gilboa : Stein et al. 2007, 2012), 0 sinon ; ALBEDO.poserForet, appelée par EARTH.glaceSaisonniere à chaque itération du bilan méridien ; 0 au clic frise (MERIDIEN.depuisConfig), le point fixe part de celle du calcul précédent ; ❔ 0,458 = forêt préagricole de TOUTES les terres hors Antarctique (FAO 2020 × Williams 2006), lue comme part des terres sous la ligne des arbres : la forêt sous la ligne est sous-estimée',
        '_note': '🗻 = Géologie : terre et mer de la carte (PALEOGEO), indépendantes des stocks d\'eau, et calottes continentales (aire, socle, masse, albédo)'
    },
    '⚖️': {
        '⚖️❀': 'Masse ❀ - ∀ ❀ ∈ {🏭, 🐄, 🫁, 💨} (+ ⚖️✈ sulfate)',
        '⚖️💧': 'Masse H2O totale',
        '⚖️🫧': 'Masse atmosphère sec = ⚖️🏭 + ⚖️🐄 + ⚖️🫁 + ⚖️💨 (sans vapeur d\'eau ; ⚖️✈ = sulfate, compté à part)'
    },
    '🪩🍰': {
        '🪩🍰❄️': 'Neige sèche de la glace saisonnière hors fonte (ALBEDO.albedoGlaceSeche ; aux tropiques, vers 🪩🍰🧊 avec l’étendue de la glace : une boule de neige établie) et des calottes hors fonte (Warren & Wiscombe 1980 ; Gardner & Sharp 2010) — EARTH défaut 0,85, plafonnée par EPOCH[🌫️❄️] (glace sale) ; écrit par calculateAlbedo',
        '🪩🍰🧊': 'Glace de mer froide de CCSM3 (Briegleb et al. 2004) : neige mouillée de la glace saisonnière et des calottes pendant la fonte — EARTH défaut 0,70, plafonnée par EPOCH[🌫️❄️] ; écrit par calculateAlbedo',
        '🪩🍰🏊': 'Glace de mer fondante (Perovich 2002, SHEBA) : glace nue à mares de la banquise saisonnière pendant la fonte (EARTH.glaceSaisonniere) et glace nue d’une calotte qui fond — EARTH défaut 0,50 ; écrit par calculateAlbedo',
        '🪩🍰🟦': 'Glace bleue des zones d’ablation (Dadic et al. 2013, J. Geophys. Res. Earth Surf. 118:1658 : 0,57 en ciel clair, 0,65 sous nuage), analogue des glaciers de mer d’une boule de neige — EARTH défaut 0,57, plafonnée par EPOCH[🌫️❄️]',
        '🪩🍰🌊': 'Fresnel d’une mer plane, n = 1,333 (Hale & Querry 1973) : EARTH défaut 0,066 — écrit avec les autres matériaux par calculateAlbedo (EARTH ⊕ EPOCH[🪩🍰])',
        '🪩🍰🌍': 'EARTH défaut 0,18, surchargé par EPOCH[🪩🍰] (⚫ : 0) — écrit par calculateAlbedo',
        '🪩🍰🏜️': 'EARTH défaut 0,30 (Idso et al. 1975, sol nu sec) — écrit par calculateAlbedo',
        '🪩🍰🌳': 'EARTH défaut 0,12 (MODIS sans neige, Jia et al. 2022) — écrit par calculateAlbedo',
        '🪩🍰🌳❄️': 'EARTH défaut 0,25 : ⚠️ fourchette mesurée de la canopée boréale enneigée ~0,2–0,3, milieu (Robock 1980 ; Betts & Ball 1997 ; Qu & Hall 2007) — écrit par calculateAlbedo, lu par EARTH.glaceSaisonniere',
        '🪩🍰🎾': 'EARTH défaut 0,05 — écrit par calculateAlbedo',
        '🪩🍰🟫': 'EARTH 0,15 (Idso et al. 1975, sol nu humide) ; remplace 🪩🍰🌍 avant les premiers arbres — écrit par calculateAlbedo'
    }
};


/** alt0sec (data-tooltip, immédiat) — description complète des clés dico. */
const KEYS_ALT0SEC = {
    '🪩🍰❄️':
        'Albédo plateau neige profonde propre (EARTH[\'🪩🍰\'][\'🪩🍰❄️\'], défaut 0.85 — Warren & Wiscombe 1980 ; Warren 1982).\n\n' +
        'Neige sèche de la glace saisonnière hors fonte (aux tropiques tant qu\'une boule de neige n\'est pas établie) et des calottes hors fonte : glace neuve brillante à l\'entrée snowball (1a).\n\n' +
        'Sortie snowball (1b, mudball) : plafonné par min(🪩🍰❄️, EPOCH[🌫️❄️]) quand la poussière volcanique assombrit la neige (Abbot & Pierrehumbert 2010).',
    '🪩🍰🧊':
        'Albédo de la glace de mer froide (EARTH[\'🪩🍰\'][\'🪩🍰🧊\'], défaut 0.70 — CCSM3, Briegleb et al. 2004).\n\n' +
        'Neige mouillée de la glace saisonnière et des calottes pendant la fonte (❔ valeur de la glace froide de CCSM3) (sublimation, pas de neige pristine — Pierrehumbert 2005).\n\n' +
        'Mudball 1b : aussi plafonné par EPOCH[🌫️❄️] (poussière sur toute la surface gelée).',
    '🪩🍰🏊':
        'Albédo de la glace de mer fondante (EARTH[\'🪩🍰\'][\'🪩🍰🏊\'], défaut 0.50 — Perovich SHEBA 2002 ; Briegleb et al. NCAR/TN-463).\n\n' +
        'Glace nue à mares de la banquise saisonnière pendant la fonte, et glace nue d\'une calotte qui fond (fonte et albédo annuel des calottes). Paramètre matériau, pas un réglage d\'époque.'
};

// ============================================================================
// EXPOSITION GLOBALE — définitions seulement (KEYS lu par initDATA.js)
// ============================================================================
window.KEYS = KEYS;
window.DESC = DESC;
window.FORM = FORM;
window.KEYS_ALT0SEC = KEYS_ALT0SEC;
