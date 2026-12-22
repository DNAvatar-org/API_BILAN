// File: API_BILAN/data/alphabet.js - Alphabet des clés : caractères et descriptions
// Desc: En français, dans l'architecture, je suis le VOCABULAIRE du modèle : quel emoji désigne quelle
//       grandeur, et comment il se dit en clair. Rien que des définitions — aucun DOM, aucune image, aucun
//       chemin de fichier. C'est ce qui me rend chargeable par n'importe quel hôte de l'API, y compris un
//       banc sans interface. Le rendu (lexique HTML, pictos PNG, logos) vit dans CO2/static/compute/alphabet_render.js.
// Version 2.11.0 — ❄ et 💥 : les deux familles de gaz halogénés.
// Version 2.10.0 — ⚗ : le scénario SSP0 (le bouton ⚗ DETAILS, invisible, a sa propre bulle).
// Version 2.9.0
// - v2.9.0 (2026-12-17): 🩹 compensation (réfléchi 🪩 trop fort, OLR 🌑 trop faible), 🔆 ciel clair, ⏫ ⏬ côté de la jauge qui la réduit : jauges de la fenêtre Tuning.
// - v2.8.3 (2026-12-15): 🛢 ⛽ 🪾 nomment les scénarios d'émissions de 📱 ; × (facteur de tranche) retiré.
// - v2.8.2 (2026-12-10): 🚩, état initial d'une époque (EPOCH.🚩).
// - v2.8.1 (2026-12-05): CLOUD_FORMATION retiré (indice ☁️ de Sundqvist, code mort) ; ☁️ = logo des nuages bas.
// - v2.8.0 (2026-12-02): N2O 🍳 et O3 🛡 (couche d'ozone) dans CHARS : boutons de l'organigramme et parts EDS 📛.
// Date: [December 15, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.
// See https://commonsclause.com/ for full terms.
// ¬Ā (/nʌl nʌl eɪ/) (/nɔ̃ a ma.kʁɔ̃/) : ¬¬Aristotelicisme via UTF8.
// "La carte c'est le territoire, le territoire c'est le code."
// UTF8 est la sémantique pour CODE & UI

(function () {
    'use strict';

// ============================================================================
// DÉFINITION DES CARACTÈRES (CHARS)
// ============================================================================
// Source unique de référence pour tous les caractères (logos) utilisés dans l'application
const CHARS = {
    CO2: '🏭',      // CO2 : usine (émissions industrielles)
    CH4: '🐄',       // CH4 : pompe à essence (combustibles fossiles, pets de vache)
    H2O: '💧',      // H2O : goutte d'eau
    GEOTHERMAL_FLUX: '🌕', // Geothermal flux : lune (flux géothermique)
    FLUX_START: '▶', // Flux start : flèche droite (valeur de départ)
    FLUX_END: '◀', // Flux end : flèche gauche (valeur de fin)
    ENERGY_FLUX: '🧲', // Energy flux : sources chaudes (W/m²)
    O2: '🫁',       // O2 : poumons (affichage)
    N2O: '🍳',      // N2O : protoxyde d'azote
    O3: '🛡',       // O3 : couche d'ozone (bouclier UV)
    HALOGENES: '🧯', // gaz halogénés (CFC, HCFC, HFC, CCl₄, SF₆) : extincteur (halons, fréons)
    N2: '💨',       // N2 : vent (azote/air)
    SULFATE: '\u2708\uFE0F',  // SO₄ proxy — présentation emoji (U+2708 + VS16)
    WEIGHT: '⚖️',   // Poids : balance (masse)
    DENSITY: '💨',  // Densité : vent
    ALTITUDE: '🧿', // Altitude : galaxie (Ligne de Kármán, frontière atmosphère/espace)
    ANIMATION: '🎞', // Animation : film
    TROPOPAUSE: '🛩', // Tropopause : avion
    GREENHOUSE_FORCING: '♻', // Greenhouse forcing : recyclage
    CLOUD_ALBEDO: '🌤', // Cloud albedo contribution : soleil avec nuage
    MAX_VAPOR: '🌧', // Max vapor fraction : pluie
    ALBEDO: '🪩',   // Albédo : miroir
    EDS: '📛',      // EDS (effet de serre) ; ΔF = convention affichage
    TEMP: '🌡️',     // TEMP : Température
    PHASE: '⚧',     // Phase : symbole transgenre (phase de convergence)
    T0: '🚩',        // T0 : drapeau (température initiale)
    DIRECTION: '☯', // Direction : yin-yang (direction du delta)
    BIG_IMPACT: '🎇', // Big impact : feu d'artifice (événement d'impact majeur)
    TIC_TIME: '💫',      // TicTime : étoile (événement d'avancement temporel)
    EMISSIONS: '⛽',     // 📱 : émissions mesurées de 2000 à 2025, (remplace 💫 pour 📱)
    SATELLITE: '🛰', // Satellite : satellite (événement)
    VU_DEN_HAUT: '👁', // Vu d'en haut par un satellite passif (simulateur ISCCP, radiative/nuages_isccp.js)
    FLUX_CN: '🌑', // Flux sortant : lune noire (rayonnement corps noir sortant)
    TOLERANCE: '🔬', // Tolérance : précision pour le test d'arrêt
    DESERT: '🏜️',   // Désert : plage (utilisé dans albedo breakdown)
    VOLCANO_VEIL: '🗻', // Volcan (action-1a) : voile atmosphérique — assombrit le Soleil (événement)
    VOLCANO: '🌋',  // Volcan (action-1b) : +CO₂ + noircissement glace (événement)
    OCEAN: '🌊',    // Océan : vagues (utilisé dans albedo breakdown)
    FOREST: '🌳',   // Forêt : arbre (utilisé dans albedo breakdown)
    ICE: '🧊',      // Glace : glaçon (utilisé dans albedo breakdown)
    CLOUD: '⛅',     // Nuages : nuage avec soleil (utilisé dans albedo breakdown)
    COMPUTE: '🧮',  // Compute : sablier (pour les valeurs de convergence)
    GREENHOUSE_FORCING_ALT: '🌴',  // Greenhouse forcing alternatif : palmier
    CARDINAL: '📿', // Cardinal : 🎓
    DELTA: '🔺',    // Delta : triangle
    METER: '📏',    // Mètre : règle
    PROPORTION: '🍰', // Proportion : 🍰 🧩
    POWER: '🔋',    // Puissance : batterie (Watts)
    SUN_ORIGIN: '☀️', // Soleil
    GEOMETRY_ORIGIN: '🎱', // Géometrie : boule de billard
    PROFIL: '〰️',   // Profil : ce qu'une grandeur a de plus que son mode principal (le reste du profil méridien hors P₂)
    SPECTRAL: '🌈', // Spectre : arc-en-ciel
    ATMOSPHERE: '🫧', // Atmosphère : vent
    CONFIG: '📜',   // Config : parchemin
    METEORITE_COUNT: '☄️', // Nombre de météorites
    FLUX_IN: '🔽',  // Flux entrant (réception, +)
    FLUX_OUT: '🔼', // Flux sortant (émission, -)
    // Époques géologiques
    EPOCH: '📜',    // Époque : parchemin
    CORPS_NOIR: '⚫', // Corps Noir (libellé UI = CHARS_DESC['⚫'])
    HADEEN: '🔥',   // Hadéen : feu/lave
    ARCHEEN: '🦠',  // Archéen : microbe unicellulaire
    PROTEROZOIC: '🪸', // Protérozoïque (2500–750 Ma) : corail (multicellularité, eucaryotes)
    HYSTERESIS_1A: 'hysteresis 1a', // Sturtienne (750–720 Ma) — bascule albédo↓ (id stable, logo ☃)
    SNOWBALL_ENTRY: '☃', // Pré-sturtienne (alias affichage hyst 1a) : dernier état chaud avant le Snowball Sturtien
    PRE_STURTIAN_EXIT: '🫠', // Pré-sortie sturtienne (tictime de ⛄, 660 Ma) : dernier état gelé avant la sortie
    PRE_MARINOAN: '🌨', // Pré-snowball marinoen (tictime de 1b, 639,1 Ma) : dernier état avant le Snowball Marinoen
    PRE_MARINOAN_EXIT: '🫗', // Pré-sortie marinoen (tictime de 🏂, 635,3 Ma) : dernier état gelé avant la sortie
    SNOWBALL: '⛄',  // Snowball Sturtien (717–659 Ma) : accumulation CO₂ sous glace
    HYSTERESIS_1B: 'hysteresis 1b', // Sortie Sturtienne + interglaciaire (659–639 Ma) — hyst 1b (id stable, logo 🌦)
    CRYO_INTERLUDE: '🌦', // Sortie Sturtienne / interglaciaire cryogénien (alias affichage hyst 1b)
    SNOWBALL_MARINOAN: '🏂', // Snowball Marinoen (639–635,2 Ma) : 2ᵉ glaciation globale
    HYSTERESIS_1C: 'hysteresis 1c', // Sortie Marinoenne (635,2–538,8 Ma) — hyst 1c (logo ⛈)
    SNOWBALL_EXIT: '⛈', // Sortie Marinoenne (alias affichage hyst 1c) : déglaciation brutale, pluies acides
    PALEOZOIC_MARINE: '🪼', // Paléozoïque marin (600–420 Ma) : méduse (vie marine, explosion cambrienne)
    PALEOZOIC_LAND: '🍄', // Paléozoïque terrestre (420–280 Ma) : champignon (Prototaxites, forêts Dévonien)
    PERMIAN_TRIASSIC: '💀', // Extinction permienne (280–250 Ma) : crise Permien-Trias −252 Ma, Trapps sibériens
    MESOZOIC: '🦕', // Mésozoïque (250–66 Ma) : dinosaure sauropode
    CENOZOIC: '🦤', // Cénozoïque (66–50 Ma) : dodo (recovery post-K/Pg, radiation oiseaux)
    PETM_HOUSE: '🐊', // Éocène (50–35 Ma), pic thermique type PETM
    HYSTERESIS_2: 'hysteresis 2', // Eocène-Oligocène (35–33 Ma) — hyst 2 (id stable, logo 🐧)
    EOCENE_OLIGOCENE: '🐧', // Eocène-Oligocène (alias affichage hyst 2) : calotte Antarctique
    EOT: '🏔',      // Grande Coupure (33–2 Ma) : Himalaya, altération silicates
    QUATERNARY: '🦣', // Quaternaire (2 Ma–10 ka) : mammouth (Pléistocène, glaciations)
    HOLOCENE: '🛖', // Holocène (10 ka–1800) : agriculture, villages
    TODAY: '🚂',    // Industriel (1800–2000) : train
    MODERN: '📱',   // Aujourd'hui (2000–2100) : smartphone
    FUTURE: '🔮',   // Futur (2100–2300) : repère de la frise et d'Histoire, hors TIMELINE — window.TIMELINE_FUTUR
    EVENTS: '🕰',   // Événements : horloge
    CYCLE: '🔁',    // Cycles : états successifs appliqués par tic (🕰.🔁, ex. glaciaire/interglaciaire)
    TEXTURE: '🖼',  // Texture de la planète imposée (suite 🕰.🖼, parcourue par les tics)
    NIGHTMAP: '🌙', // Carte de nuit superposée (🕰.🌙) : lumières des villes côté ombre
    OBLIQUITY: '⚾', // Obliquité ε de l'axe terrestre (degrés) — Milankovitch
    TRANSITION: '⏩', // Transition : flèche rapide
    DATE: '📅',     // Date : calendrier
    PLANET_RADIUS: '📐', // Rayon de la planète : équerre
    GRAVITY: '🍎',  // Gravité : pomme (gravité)
    MOLAR_MASS_AIR: '🧪', // Masse molaire de l'air : flacon (chimie)
    ALEMBIC: '⚗',  // Alembic (chimie / science)
    PRESSURE: '🎈', // Pression : ballon (pression)
    INDEX_EPOCH: '👉', // Index de l'époque : pointeur
    LOGO_EPOCH: '🗿', // Logo/Nom de l'époque : statue
    TRIPLE_POINT: '┴', // Point triple : pont (P,T au point triple)
    GLOBE_AFRICA: '🌍',   // Globe Afrique (terre Protérozoïque, Cénozoïque)
    GLOBE_AMERICAS: '🌎', // Globe Amériques (terre Mésozoïque)
    GLOBE_ASIA: '🌏',     // Globe Asie (terre Paléozoïque)
};

// Logo (emoji) -> image pour affichage des PICTO (boutons, frise).
// ⚠️ charsImages ne touche JAMAIS aux textures Three.js !
// ============================================================================
// DESCRIPTIONS DES CARACTÈRES (CHARS_DESC) - Utilise directement les emojis
// ============================================================================
// ─── LA RÈGLE DE L'ALPHABET ──────────────────────────────────────────────────────────────
// Le PREMIER caractère d'une clé donne son UNITÉ. C'est la règle qui rend l'écriture des
// formules vérifiable : une somme de ⚖️ avec un 🧲 se voit à l'œil nu.
//
// Pour 🍰 (proportion, sans dimension), l'unité ne suffit pas : une proportion DE QUOI ?
// Le DEUXIÈME caractère le dit, et cette règle était déjà respectée par 34 clés sur 36 —
// elle n'était simplement écrite nulle part. Elle l'est maintenant :
//
//     🍰🫧…  proportion MASSIQUE de l'atmosphère   (kg/kg)   ex. 🍰🫧🏭 = ⚖️🏭 / ⚖️🫧
//     🍰💧…  proportion MASSIQUE de l'eau totale   (kg/kg)   ex. 🍰💧🧊
//     🍰🪩…  proportion de SURFACE (albédo)        (m²/m²)   ex. 🍰🪩🌊
//     🍰🗻…  proportion de SURFACE (géologie)      (m²/m²)   ex. 🍰🗻🌊
//     🍰📛…  proportion d'ÉNERGIE (effet de serre) (W/W)     ex. 🍰📛🏭
//     🍰🧪…  proportion MOLAIRE                    (mol/mol) ex. 🍰🧪🌧
//     🍰🌧…  proportion de la SATURATION (q/q_sat)  (kg/kg ÷ kg/kg) ex. 🍰🌧💧 = humidité relative
//            (v-2026-09-23 : ex-🍰🫧☔, dont le 🫧 la faisait passer pour une fraction massique de l'air)
//     🍰📅…  proportion du TEMPS (de l'année)       (s/s)     ex. 🍰📅🧊 = part de l'année sous la glace
//     🍰☀️…  proportion de l'ÉNERGIE SOLAIRE reçue  (J/J)     ex. 🍰☀️🧊 = part de l'insolation annuelle reçue sous la glace
//
// 📛 et ☀️ disent tous deux une proportion d'énergie, mais pas du même tout — l'effet de serre, l'insolation —, comme 🫧 et 💧
// pour la masse et 🪩 et 🗻 pour la surface : le 2ᵉ caractère nomme le TOUT dont on prend la part.
//
// ⚠️ v-2026-09-23 : deux clés violaient la règle, et ce sont exactement les deux qui ont produit
// des bugs répétés (voir doc/archive/DIAGNOSTIC_RETROACTION_VAPEUR.md) :
//   • 🍰🧪🌧 était une fraction MOLAIRE rangée sous 🧮 (« Calculs »), au milieu de voisines
//     massiques → renommée 🍰🧪🌧. La confusion massique/molaire a frappé trois fois
//     (ln_H2O, computePWV, calculateMolarMassAir) faute que le symbole le dise.
//   • 🧲⚖️💦 était un DÉBIT en kg/m²/s — ni une proportion, ni une masse → renommée 🧲⚖️💦.
//
// Aucun emoji nouveau n'a été créé : 🧪 (molaire) et 🧲⚖️ (flux de masse) composent des
// caractères d'unité qui existaient déjà, comme ┴ compose (🎈,🌡️).
//
// PRÉFIXES (v-2026-09-23) — ils ne portent pas d'unité, ils la laissent au caractère qui suit :
//     🔺…  variation : 🔺⚖️🏭 = Δ kg          🧮…  valeur courante du calcul : 🧮🌡️ = K
// Le LIEU vient APRÈS l'unité, jamais avant : ⚖️🌊🏭, donc 🔺⚖️🌊🏭 (et non 🌊🔺⚖️🏭, renommée
// ce jour avec 🌳🔺⚖️🏭 → 🔺⚖️🌳🏭 : leur 1ᵉʳ caractère était un lieu, et la page 🔎 affichait
// « unité inconnue »). ⚾ porte sa propre unité (degré), comme 🍎 ou 🧪.
// Clés d'INTERFACE, pas des grandeurs mais typées quand même : 📝 texte, 🖼 🌙 chemin d'image,
// 🔘 identifiant de bouton, ⚧ phase, ☯ signe, 🔄 compteur.
const CHARS_DESC = {
    // Unités
    '📿': 'Cardinal (#)',
    '🍰': 'Proportion sans dimension [0,1] — le 2ᵉ caractère dit de quoi : 🫧💧 massique, 🪩🗻 surfacique, 📛 énergétique (effet de serre), ☀️ énergétique (insolation reçue), 📅 temporelle (de l\'année), 🧪 molaire, 🌧 de la saturation',
    '📏': 'Longueur (km)',
    '⚖️': 'Masse (kg)',
    '🎈': 'Pression (atm)',
    '🌡️': 't° (K)',
    '🔋': 'Puissance (W)',
    '🔽': 'Réception (+)',
    '🔼': 'Émission (-)',
    '🍎': 'Gravité (m/s²)',
    '🧲': 'Flux surfacique (W/m²) — 🧲⚖️ = flux de MASSE (kg/m²/s)',
    '🧪': 'Molaire — seul : masse molaire (kg/mol) ; en 2ᵉ position : rapport MOLAIRE (mol/mol)',
    '┴': 'Point triple de l\'eau (🎈,🌡️) = 611,657 Pa à 273,16 K (IAPWS)',
    '⚧': 'Phase (Init/Search/Dicho)',
    '☯': 'Direction Search (+/-)',
    // Éléments
    '💧': 'H₂O',
    '🐄': 'CH₄',
    '🏭': 'CO₂',
    '🍳': 'N₂O',
    '🛡': 'O₃ (ozone)',
    '🧯': 'Gaz halogénés (chlore, fluor, brome)',
    '❄': 'Gaz halogénés du transfert infrarouge (CFC, HCFC, HFC, CCl₄, SF₆ : réfrigérants, isolants)',
    '💥': 'Gaz halogénés qui ne servent qu\'à la couche d\'ozone (CH₃CCl₃, halons, CH₃Br, CH₃Cl : ils détruisent l\'ozone)',
    '🫁': 'O₂',
    '✈': 'SO₄²⁻ (aérosols sulfate)',
    '🧊': 'Glace',
    '⛅': 'Nuages',
    '🌊': 'Océan',
    '🎾': 'Lave',
    '⚽': 'Voile SW stratosphérique',
    '🏜️': 'Désert',
    '🌳': 'Forêt',
    '🌍': 'Continents',
    '🟫': 'Sol nu humide',
    '🫧': 'Atmosphère',
    '☀️': 'Soleil',
    '🎱': 'Géometrie',
    '〰️': 'Profil (reste hors du mode principal)',
    '🌈': 'Spectre',
    // Calculs
    '🧮': 'Calculs O(🧲🔬x🔬🌈x🔬🫧)',
    '🎞': 'Animation',
    '🔺': 'Delta (*)',
    '🔬': 'Tolérance (précision)',
    '⌊': 'Plancher (borne basse) — 🧲🔬⌊ : plancher de la tolérance en flux (W/m²), déclaré par chaque époque',
    '🚩': 'T0 (t° initiale) ; état initial d’une époque (EPOCH.🚩)',
    '🪩': 'Albédo',
    '🌕': 'Géothermie',
    '📛': 'EDS (effet de serre)',
    '🌑': 'Flux sortant (σT⁴)',
    '🩹': 'Compensation : ce que le moteur ne tient juste que par des erreurs opposées — à la température mesurée de 2000, il réfléchit trop de soleil (🪩 104,2 pour 99,1 W/m²) et émet trop peu d\'infrarouge (🌑 235,6 pour 240,1)',
    '🔆': 'Ciel clair (sans nuages)',
    '⏫': 'Monter la jauge (vers 100 %) : réduit la compensation 🩹 qui le précède',
    '⏬': 'Baisser la jauge (vers 0 %) : réduit la compensation 🩹 qui le précède',
    '☁️': 'Nuages bas (logo des jauges et des fractions de nuages bas)',
    '👁': 'Vu d\'en haut (satellite passif, simulateur ISCCP)',
    // Événements
    '💫': 'TicTime',
    '🐾': 'Pas à pas — suivre les carottes de glace, d\'un extremum de la courbe cyan au suivant',
    '🦘': 'Le saut — jusqu\'au dernier maximum glaciaire, puis l\'Holocène',
    '⚗': 'Scénario d’émissions SSP0 (⛽ → 🏡 → 🌈 → 🌐, puis 100 GtCO₂ retirées de l’air tous les 25 ans ; non publié)',
    '🌐': 'Scénario d’émissions SSP1-2.6 (voie durable)',
    '🏡': 'Scénario d’émissions SSP4-6.0 (inégalités)',
    '⛽': 'Émissions mesurées de 2000 à 2025 ; après 2025, scénario d’émissions SSP3-7.0 (rivalités régionales)',
    '🛢': 'Scénario d’émissions SSP5-8.5 (tout fossile)',
    '☄️': 'Météorite de glace',
    '🗻': 'Volcan — voile atmosphérique',
    '🌋': 'Volcan — CO₂ + noircissement de la glace',
    '🛰': 'Satellite',
    '🌧': 'Saturation H₂O',
    '🎇': 'Big impact',
    '▶': 'Début',
    '◀': 'Fin',
    '🧿': 'Ligne de Kármán',
    '🛩': 'Tropopause',
    // Autres
    '💨': 'N₂',
    // Époques géologiques
    '📜': 'Époque (Ma)',
    '👉': 'Index',
    '🗿': 'Logo',
    '⚫': 'Corps Noir',
    '🔥': 'Hadéen',
    '🦠': 'Archéen',
    '🪸': 'Protérozoïque',
    '☃': 'Pré-sturtienne',
    '🫠': 'Pré-sortie sturtienne',
    '🌨': 'Pré-snowball marinoen',
    '🫗': 'Pré-sortie marinoen',
    '⛄': 'Snowball Sturtien',
    '🏂': 'Snowball Marinoen',
    '⛈': 'Sortie Marinoen',
    '🌦': 'Sortie Sturtienne',
    '🪼': 'Paléozoïque marin',
    '🍄': 'Paléozoïque terrestre',
    '💀': 'Extinction permienne',
    '🦕': 'Mésozoïque',
    '🦤': 'Cénozoïque',
    '🐊': 'Éocène',
    '🐧': 'Eocène-Oligocène',
    '⛰': 'Montagne (relief)',
    'hysteresis 1a': 'Pré-sturtienne',
    'hysteresis 1b': 'Sortie Sturtienne',
    'hysteresis 1c': 'Sortie Marinoen',
    'hysteresis 2': 'Eocène-Oligocène',
    '🏔': 'Grande Coupure',
    '🦣': 'Quaternaire',
    '🛖': 'Holocène',
    '🚂': 'Industriel',
    '📱': 'Aujourd\'hui',
    '🔮': 'Futur (2100 → 2200) — hors modèle, aucune projection',
    '🕰': 'Événements',
    '🔁': 'Cycles (états par tic)',
    '🖼': 'Texture planète (suite)',
    '🌙': 'Carte de nuit (superposée)',
    '⚾': 'Obliquité ε (°)',
    '🧫': 'Biosphère marine : part de la boucle CLAW moderne [0,1] (1 = 📱), porte sa propre unité comme ⚾',
    '⏩': 'Transition',
    '📅': 'Date (années : avant 2025 pour une époque géologique, calendaires pour 🛖 🚂 📱)',
    '📐': 'Rayon planète',
    '🍎': 'Gravité (m/s²)',
    '┴': 'Point triple de l\'eau (🎈,🌡️) = 611,657 Pa à 273,16 K (IAPWS)',
    // ÉPISTÉMOLOGIE (data/episteme.js) — deux axes, chacun = son logo + un logo de statut. Le statut est porté par chaque
    // USAGE d'une référence (une valeur, une formule), pas par la référence : une même publication peut donner une mesure
    // ici et une simulation là.
    '🧭': 'Épistémologie : d\'où vient la connaissance',
    '⚛': 'Physique : une équation la dérive, ou une définition exacte',
    '📡': 'Mesure directe : instrument, laboratoire, datation',
    '🦴': 'Reconstruction : mesure indirecte inversée par un modèle de proxy (paléosols, δ¹⁸O, Δ¹⁷O, PhanDA, PaleoDEM)',
    '💻': 'Simulation publiée : sortie du modèle d\'un autre — pas une mesure',
    '❔': 'Inexistant, donc extrapolé : interpolation, ordre de grandeur, bornes',
    '⚠️': 'Sans source : ni équation, ni mesure, ni reconstruction, ni simulation',
    '🛠': 'Usage : ce que le modèle en fait',
    '📌': 'Valeur posée',
    '🎚️': 'Jauge : fourchette parcourue par le réglage fin',
    '🔧': 'Calage : posé pour que le résultat tombe juste — à éliminer',
    '🔢': 'Numérique : grille, borne, tolérance — ne doit jamais mordre',
    '🎯': 'Comparaison seulement : cible à valider ou invalider, n\'entre jamais dans le calcul',
    '📖': 'Contexte : cadre, justification ou piste citée — n\'entre pas dans le calcul et n\'est pas une cible'
};
// Les deux axes, dans l'ordre d'affichage. Libellés : CHARS_DESC.
const EPISTEME = {
    AXE: '🧭', STATUTS: ['⚛', '📡', '🦴', '💻', '❔', '⚠️'],
    USAGE: '🛠', USAGES: ['📌', '🎚️', '🔧', '🔢', '🎯', '📖']
};

// alt2sec des époques : déplacé dans static/texts/epochs_alt2sec.js (récit + chiffres lus à la source).


// ============================================================================
// EXPOSITION GLOBALE — définitions seulement
// ============================================================================

window.CHARS = CHARS;
window.LOGOS = CHARS; // Alias historique (configOrganigramme, organigramme)
window.CHARS_DESC = CHARS_DESC;
window.EPISTEME = EPISTEME;
// Source unique pour mapper id époque (emoji ou 'hysteresis Xy') → nom français.
window.epochName = function (id) {
    return (CHARS_DESC[id] !== undefined) ? CHARS_DESC[id] : id;
};

})();
