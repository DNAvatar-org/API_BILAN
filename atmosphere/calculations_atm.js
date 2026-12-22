// File: API_BILAN/atmosphere/calculations_atm.js - Calculs composition atmosphérique
// Desc: En français, dans l'architecture, je suis le module de calculs atmosphériques
// Version 1.6.0 — gaz halogénés de la date dans DATA : 🍰🫧🧯 (treize du transfert), 🍰🫧💥 et 🍰🧯💥 (fractions et part d'EESC des six de l'EESC seul).
// Version 1.5.1
// - v1.5.1 (2026-12-15): 🛡 = forme (état naturel) + écarts anthropiques de la date, à toute époque.
// - v1.5.0 (2026-12-14): 🛡 = forme + écarts mesurés de la date (🔺🛡🫧, 🔺🛡🫧🛩) sur 🚂 et 📱.
// - v1.4.1 (2026-12-14): N₂O porté par les clics (carottes, Law Dome, NOAA GML).
// - v1.4.0 (2026-12-12): sommet de la grille sur la colonne totale (vapeur comprise) et à 1e-4 Pa.
// - v1.3.4 (2026-12-02): pose la colonne d'ozone DATA['🫧']['🛡'] avec la pression.
// - v1.3.3 (2026-10-29): gravité lue par un seul chemin, DATA['📅']['🍎'] (l'époque courante) ; rayon courant 📜📐.
// - v1.3.2 (2026-10-13): calculateTropopauseHeight = RT/Mg (limite de la grille fine) ; facteur 1,0261 [CALIB] retiré.
// - v1.3.1 (2026-10-12): facteur de tropopause = CONFIG_COMPUTE.factorTropopause (constante ; plus de drapeau ni de cible fixe).
// Date: [December 15, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause. 
// See https://commonsclause.com/ for full terms.
// ¬Ā (/nʌl nʌl eɪ/) (/nɔ̃ a ma.kʁɔ̃/) : ¬¬Aristotelicisme via UTF8.
// "La carte c'est le territoire, le territoire c'est le code."
// UTF8 est la sémantique pour CODE & UI
// - Fix: use DATA['🧮']['🧮🌡️'] in calculateAtmosphereProperties (was typo 🌡️)
// - Suppression logs calculateMolarMassAir
// - co2KgToFraction, ch4KgToFraction (masse kg → fraction molaire pour updateLevelsConfig)
// - updateAtmosphereHeightFromCurrentT() : met à jour 📏🫧🧿 et 📏🫧🛩 depuis T courante (même grille verticale cold/warm start)
//
// ============================================================================
// CALCUL DE PRESSION ET STRUCTURE ATMOSPHÉRIQUE
// ============================================================================

//Calcule les propriétés structurelles de l'atmosphère (utilise DATA directement)
function calculateAtmosphereProperties() {
    // console.log(`🫧 [calculateAtmosphereProperties@calculations_atm.js]`);
    const DATA = window.DATA;
    
    const temperature_K = DATA['🧮']['🧮🌡️'];
    window.ATM.calculateMolarMassAir();
    const molar_mass_kg_mol = DATA['🫧']['🧪'];

    const CONST = window.CONST;
    
    // Calcul physique de l'échelle de hauteur H = RT / Mg
    const scale_height = (CONST.R_GAS * temperature_K) / (molar_mass_kg_mol * DATA['📅']['🍎']);
    
    // Seuil pour atmosphère massive : ~5x la masse actuelle (5.15e18 kg) = 2.5e19 kg
    const is_massive = DATA['⚖️']['⚖️🫧'] > 2.5e19;
    
    // Calcul de z_max basé sur la pression au sol P0
    const planet_radius_m = DATA['📜']['📐'] * 1000;
    const surface_area = 4 * Math.PI * Math.pow(planet_radius_m, 2);
    // Sommet de la grille : là où la colonne TOTALE (air sec + vapeur, comme calculatePressureAtm) tombe à P_limit. Sur l'air sec
    // seul, une atmosphère de vapeur (🔥, des centaines de bars d'eau sur quelques bars d'air sec) avait une grille de 220 km quand sa
    // troposphère humide en demande ~270 (477 K au sol, tropopause à 186 K : ~20 hauteurs d'échelle) — « pas de tropopause ».
    // La vapeur est celle du pas : les appelants posent la grille APRÈS calculateH2OParameters (calculations_flux.js).
    const frac_vapor = DATA['💧']['🍰🫧💧'];
    const atm_mass = DATA['⚖️']['⚖️🫧'] + (frac_vapor > 0 && frac_vapor < 1 ? DATA['⚖️']['⚖️🫧'] * frac_vapor / (1 - frac_vapor) : 0);
    const P0 = atm_mass * DATA['📅']['🍎'] / surface_area;
    // [Pa] sommet de la grille. 1e-4 et non 0,01 : une atmosphère saturée de vapeur (🔥 vers 🦠, 477 K au sol) suit la courbe de
    // saturation et n'atteint la tropopause (186 K) que vers p_sat(186 K) ≈ 0,03 Pa. Sur 📱 et 🪸 rien ne change (8 couches de 5 km
    // presque vides au-dessus de 140 km), 🦠 −0,06 °C (sonde r193).
    const P_limit = 1e-4;

    // Tout à 0 (pas d'atmosphère) → une seule couche très fine, calcul en une passe (corps noir, 🧲🌈🔼 = σT⁴)
    if (atm_mass <= 0 || P0 <= 0) {
        return { z_max: 1e-6, scale_height: 0, is_massive: false };
    }

    // Éviter NaN si scale_height = 0 ou P0 invalide
    let z_max_theoretical = 0;
    if (scale_height > 0 && P0 > 0) {
        z_max_theoretical = scale_height * Math.log(Math.max(P0, 1e-5) / P_limit);
        z_max_theoretical = Math.max(0, z_max_theoretical);
    }

    let z_max = z_max_theoretical;
    if (P0 > 100) {
        z_max = Math.max(120000, z_max_theoretical);
    } else {
        z_max = Math.max(1, z_max_theoretical);
    }

    if (is_massive && z_max < 300000) {
        z_max = 300000;
    }

    if (z_max > 1000) {
        z_max = Math.ceil(z_max / 10000) * 10000;
    } else {
        z_max = Math.ceil(z_max);
    }

    return {
        z_max, // en mètres
        scale_height, // en mètres
        is_massive
    };
}


// ============================================================================
// FONCTIONS HELPER POUR CALCULER LES PARAMÈTRES DEPUIS LA CONFIG
// ============================================================================

//Calcule la masse molaire moyenne de l'air depuis les fractions actuelles (utilise DATA directement)
function calculateMolarMassAir() {
    const DATA = window.DATA;
    const CONST = window.CONST;
    // 🔒 UTILISER LES FRACTIONS ACTUELLES (après renormalisation avec H2O), pas les masses de l'époque
    // Les fractions sont déjà normalisées : 🍰🫧🏭 + 🍰🫧🐄 + 🍰🫧🫁 + 🍰🫧💨 + 🍰🫧💧 = 1.0
    const frac_CO2 = DATA['🫧']['🍰🫧🏭'];
    const frac_CH4 = DATA['🫧']['🍰🫧🐄'];
    const frac_O2 = DATA['🫧']['🍰🫧🫁'];
    const frac_N2 = DATA['🫧']['🍰🫧💨'];
    const frac_H2O = DATA['💧']['🍰🫧💧'];
    // ⚠️ CES FRACTIONS SONT MASSIQUES, PAS MOLAIRES.
    // 🍰🫧❀ = masse_❀ / ⚖️🫧 (calculateAtmosphereComposition, quelques lignes plus haut) et
    // 🍰🫧💧 = fraction massique de vapeur. Pour des fractions MASSIQUES wᵢ, la masse molaire
    // moyenne est la moyenne HARMONIQUE, pas l'arithmétique :
    //
    //     n_total = Σ nᵢ = Σ (mᵢ/Mᵢ) = m_total · Σ (wᵢ/Mᵢ)
    //     M = m_total / n_total = 1 / Σ (wᵢ/Mᵢ)
    //
    // v-2026-09-23 : le code faisait Σ(wᵢ·Mᵢ), avec en commentaire « approximation : fractions
    // volumiques ≈ fractions molaires » — mais ce ne sont pas des fractions volumiques. Erreur
    // mesurée au banc sur les 19 époques : 0,03 à 0,6 % sur les atmosphères N₂/O₂ (M_N2 et M_O2
    // sont proches, les deux moyennes coïncident presque), mais **3,7 % sur 🦠 Archéen et 6,7 %
    // sur 🔥 Hadéen**, où l'atmosphère est dominée par le CO₂ et mélangée à de la vapeur : plus
    // les masses molaires diffèrent, plus les deux moyennes s'écartent.
    // 🧪 entre dans la pression, la hauteur d'échelle, la densité de molécules et toutes les
    // conversions massique ↔ molaire : l'erreur se propage partout.
    const inv_M = frac_CO2 / CONST.M_CO2 + frac_CH4 / CONST.M_CH4 + frac_O2 / CONST.M_O2
        + frac_N2 / CONST.M_N2 + frac_H2O / CONST.M_H2O;
    // Sans atmosphère (⚫, toutes les fractions nulles) : masse molaire de référence.
    DATA['🫧']['🧪'] = inv_M > 0 ? 1 / inv_M : CONV.molar_mass_air_ref;
    return true;
}

// Calcule la pression atmosphérique (utilise DATA directement).
// P = (masse totale × 🍎) / (4π × R²) ; masse totale = air sec (⚖️🫧) + vapeur d'eau.
// Vapeur : 🍰🫧💧 = fraction massique vapeur ⇒ masse_vapeur = ⚖️🫧 × 🍰🫧💧 / (1 − 🍰🫧💧).
// → 🎈 ~0.988–0.995 atm (2025) au lieu de ~0.976 si on ignorait la vapeur (📏🫧🛩, Clausius-Clapeyron cohérents).
function calculatePressureAtm() {
    const DATA = window.DATA;
    const CONST = window.CONST;
    const planet_radius_m = DATA['📜']['📐'] * 1000;
    const surface_area = 4 * Math.PI * Math.pow(planet_radius_m, 2);
    const atm_mass_dry = DATA['⚖️']['⚖️🫧'];
    const frac_vapor = DATA['💧']['🍰🫧💧'];
    const denom = Math.max(1e-10, 1 - frac_vapor);
    const mass_vapor = (frac_vapor > 0 && frac_vapor < 1) ? (atm_mass_dry * frac_vapor / denom) : 0;
    const atm_mass_total = atm_mass_dry + mass_vapor;
    const gravity = DATA['📅']['🍎'];
    const pressure_pa = (atm_mass_total * gravity) / surface_area;

    DATA['🫧']['🎈'] = pressure_pa / CONV.STANDARD_ATMOSPHERE_PA;
    // Colonne d'ozone [cm STP] : la forme (état naturel) suit la pression et l'O₂ de l'air sec ; plus les écarts anthropiques
    // mesurés de la date (troposphère 🔺🛡🫧, stratosphère 🔺🛡🫧🛩 ; nuls avant l'ère industrielle), chacun posé dans sa couche
    // par profilAtmosphere.
    const o3Date = window.SOLAIRE.ozoneDeLaDate();
    DATA['🫧']['🔺🛡🫧'] = o3Date.tropo;
    DATA['🫧']['🔺🛡🫧🛩'] = o3Date.strato;
    DATA['🫧']['🛡'] = window.SOLAIRE.colonneOzone() + o3Date.tropo + o3Date.strato;

    return true;
}

// ============================================================================
// FONCTION PRINCIPALE : CALCULER COMPOSITION DEPUIS OBJET AVEC LOGOS
// ============================================================================

// ─── AIR SEC vs AIR HUMIDE — à lire avant toute comparaison à NOAA/Mauna Loa ──────────────
// 🍰🫧🏭 (et 🍰🫧🐄, 🍰🫧🫁, 🍰🫧💨) sont des fractions MASSIQUES d'air HUMIDE : le dénominateur
// ⚖️🫧 contient la vapeur (renormalisation après calculateWaterPartition). Converties en molaire
// par × 🧪/M_CO2, elles donnent donc une fraction molaire HUMIDE.
//
// NOAA, Mauna Loa, GCB, toute la littérature CO₂ publient en fraction molaire d'air SEC.
// Les deux diffèrent de la fraction molaire de vapeur (≈ 1,06 % sur Terre moderne) :
//
//     ppm_sec = ppm_humide / (1 − x_H2O)     avec x_H2O = 🍰🫧💧 × 🧪 / M_H2O
//
// Vérifié 2026-09-20 sur 📱 (bench headless, 2000 spectraux) :
//     an 2000 : modèle 365,0 humide → 368,9 sec   (NOAA 369,5 — reste −0,6)
//     an 2025 : modèle 419,2 humide → 423,9 sec   (NOAA 424,6 — reste −0,7)
// Les masses de config (⚖️🏭 = 2,887e15 kg) et les puits CARBON_SINKS sont donc justes :
// l'écart apparent de ~4 ppm qu'on croyait voir n'était que cette conversion manquante.
// Le résidu de −0,6/−0,7 ppm reste non expliqué (composition N₂/O₂ sans argon ? masses molaires ?).
//
// ⚠️ NE PAS « corriger » la physique pour ça : le transfert radiatif consomme n_CO2 = n_air × 🍰🫧🏭,
// c'est-à-dire la densité RÉELLE de molécules dans l'air réel, humide. C'est la comparaison qui
// doit convertir, pas le modèle. Concerne : bench (epoch_bench_format.js), affichage app,
// et BENCH_LIT_BY_EPOCH_ID['📱'].co2 dont la grille [365, 375] a été posée sur le chiffre humide.
// ──────────────────────────────────────────────────────────────────────────────────────────

//Calcule la composition atmosphérique depuis DATA (met à jour DATA['🫧'])
function calculateAtmosphereComposition() {
    const DATA = window.DATA;
    // 🔒 CORRECTION : Les fractions sont calculées par rapport à ⚖️🫧 (masse atmosphérique totale)
    // ⚖️🫧 = ⚖️🏭 + ⚖️🐄 + ⚖️🫁 + ⚖️💨 (air sec, sans vapeur d'eau pour l'instant)
    // La vapeur d'eau sera ajoutée après dans calculateWaterPartition()
    const atm_mass_total = DATA['⚖️']['⚖️🫧'];
    
    const mass_CO2 = DATA['⚖️']['⚖️🏭'];
    const mass_CH4 = DATA['⚖️']['⚖️🐄'];
    // N₂O : une trace (10⁻⁷), déclarée par l'époque en rapport MOLAIRE d'air sec, hors des sommes de masse et de moles (comme ✈).
    // 📜🔺🍰🧪🍳 : l'écart mesuré porté par les clics (carottes sur 🦣 et 🛖, Law Dome sur 🚂, NOAA GML sur 📱), nul ailleurs.
    DATA['🫧']['🍰🧪🍳'] = DATA['📅']['🍰🧪🍳'] + DATA['📜']['🔺🍰🧪🍳'];
    // Gaz halogénés de la date (chimie/halogenes.js) : fractions des treize du transfert (🍰🫧🧯, que lit le transfert) ; part des
    // six de l'EESC seul (halons, halogénures de méthyle, CH₃CCl₃) dans le chlore stratosphérique équivalent (🍰🧯💥), dans le
    // domaine de leur mesure seulement (dès 2018 + l'âge de l'air de l'EESC) : null avant.
    const H = window.HALOGENES, E = window.EESC_DATA, an = window.AN_PRESENT - window.INTERIEUR.ageCourant();
    DATA['🫧']['🍰🫧🧯'] = H.fractionsDeLaDate();
    const tous = H.fractions(an, DATA['📜']['🔺🍰🧯']), x = {};
    for (const nom of H.nomsEesc) x[nom] = tous[nom];
    DATA['🫧']['🍰🫧💥'] = an >= Math.min(...H.nomsEesc.map((nom) => E.GAZ[nom].an[0])) ? x : null;   // [mol/mol] mesurés depuis 2018
    if (an - E.AGE >= Math.min(...H.nomsEesc.map((nom) => E.GAZ[nom].an[0]))) {
        const parts = H.eescParGaz(an, DATA['📜']['🔺🍰🧯'], DATA['📜']['🔘🕰']);
        let tout = 0, six = 0;
        for (const nom in parts) { tout += parts[nom]; if (H.nomsEesc.includes(nom)) six += parts[nom]; }
        DATA['🫧']['🍰🧯💥'] = six / tout;
    } else DATA['🫧']['🍰🧯💥'] = null;
    const mass_O2 = DATA['⚖️']['⚖️🫁'];
    const mass_N2 = DATA['⚖️']['⚖️💨'];
    const mass_SULFATE = DATA['⚖️']['⚖️✈'];
    
    // 🔒 GESTION CAS SANS ATMOSPHÈRE (corps noir, etc.) : toutes les fractions à 0
    if (atm_mass_total <= 0) {
        DATA['🫧']['🍰🫧🏭'] = 0;
        DATA['🫧']['🍰🫧🐄'] = 0;
        DATA['🫧']['🍰🫧🫁'] = 0;
        DATA['🫧']['🍰🫧💨'] = 0;
        DATA['🫧']['🍰🫧✈'] = 0;
        DATA['💧']['🍰🫧💧'] = 0;
    } else {
        // 🔒 FORMULES CORRIGÉES : Toutes les fractions sont calculées par rapport à ⚖️🫧
        // 🍰🫧🏭 = ⚖️🏭 / ⚖️🫧
        DATA['🫧']['🍰🫧🏭'] = mass_CO2 / atm_mass_total;
        // 🍰🫧🐄 = ⚖️🐄 / ⚖️🫧
        DATA['🫧']['🍰🫧🐄'] = mass_CH4 / atm_mass_total;
        
        // 🍰🫧🫁 = ⚖️🫁 / ⚖️🫧
        DATA['🫧']['🍰🫧🫁'] = mass_O2 / atm_mass_total;
        
        // 🍰🫧💨 = ⚖️💨 / ⚖️🫧
        DATA['🫧']['🍰🫧💨'] = mass_N2 / atm_mass_total;
        // 🍰🫧✈ = ⚖️✈ / ⚖️🫧 (fraction massique de sulfate ; hors renormalisation air sec)
        DATA['🫧']['🍰🫧✈'] = mass_SULFATE / atm_mass_total;
    }
        
    // H2O atmosphérique (vapeur) : sera calculé dans calculateWaterPartition()
    // 🍰🫧💧 = ⚖️💧 × 🍰🧪🌧 / ⚖️🫧 (sera calculé après)
    DATA['💧']['🍰🫧💧'] = 0;
        
    // ⚖️🫧 est la somme des masses de l'air sec : ses fractions font 1. Sinon une masse a changé sans ⚖️🫧 (ou l'inverse) : crash.
    const total_fraction_dry = DATA['🫧']['🍰🫧🏭'] + DATA['🫧']['🍰🫧🐄'] + DATA['🫧']['🍰🫧🫁'] + DATA['🫧']['🍰🫧💨'];
    if (atm_mass_total > 0 && Math.abs(total_fraction_dry - 1.0) > 1e-6) {
        throw new Error('[ATM] ' + DATA['📅']['📅'] + " : Σ fractions de l'air sec = " + total_fraction_dry + ' ≠ 1 (⚖️🫧 = ' + atm_mass_total
            + ' kg, ⚖️🏭 + ⚖️🐄 + ⚖️🫁 + ⚖️💨 = ' + (mass_CO2 + mass_CH4 + mass_O2 + mass_N2) + ' kg)');
    }
    
    const props = window.ATM.calculateAtmosphereProperties();
    const altitude = props.z_max;
    const tropopause = calculateTropopauseHeight();
    
    // Mettre à jour DATA directement
    DATA['🫧']['📏🫧🧿'] = altitude / 1000;  // Altitude max en km
    DATA['🫧']['📏🫧🛩'] = tropopause / 1000;  // Tropopause en km

    if (window.CONFIG_COMPUTE.logCo2RadiativeDiagnostic) {
        const frac = DATA['🫧']['🍰🫧🏭'];
        const mAtm = '🔎 DIAG CO2: ⚖️🏭= ' + DATA['⚖️']['⚖️🏭'].toExponential(3)
            + ' 🍰🫧🏭= ' + frac.toExponential(6) + ' ppm= ' + (frac * 1e6).toFixed(1);
        console.log(mAtm);
        window.debugMirrorConfigLogToFile('logCo2RadiativeDiagnostic', mAtm);
    }

    return true;
}

/** Met à jour 📏🫧🧿 et 📏🫧🛩 à partir de la T courante (DATA['🧮']['🧮🌡️']).
 *  À appeler au début de chaque pas radiatif pour que cold start et warm start
 *  aient la même grille verticale à même T (évite Δ différent à 15,8°C). */
function updateAtmosphereHeightFromCurrentT() {
    const props = window.ATM.calculateAtmosphereProperties();
    const tropopause_m = calculateTropopauseHeight();
    window.DATA['🫧']['📏🫧🧿'] = props.z_max / 1000;
    window.DATA['🫧']['📏🫧🛩'] = tropopause_m / 1000;
    return true;
}

// ============================================================================
// EXPOSITION GLOBALE
// ============================================================================

function calculateTropopauseHeight() {
    const DATA = window.DATA;
    const CONST = window.CONST;
    if (DATA['⚖️']['⚖️🫧'] === 0) return 0;   // sans atmosphère (⚫)
    const scale_height_m = (CONST.R_GAS * DATA['🧮']['🧮🌡️']) / (DATA['🫧']['🧪'] * DATA['📅']['🍎']);
    // ⚠️ Ce n'est PAS la tropopause : la vraie sort du profil (radiative/calculations.js → profilAtmosphere, iTrop, où T
    // atteint la température de peau). Ce nombre ne fixe que la limite de la grille verticale fine (30 m dessous,
    // 150 m dessus) et un diagnostic d'affichage. Le facteur 1,0261 [CALIB] qui le multipliait est retiré (2026-10-13).
    return scale_height_m;
}

function pressureAtZ(z) {
    const DATA = window.DATA;
    const CONST = window.CONST;
    if (DATA['⚖️']['⚖️🫧'] === 0) return 0;
    const P0_pa = DATA['🫧']['🎈'] * CONV.STANDARD_ATMOSPHERE_PA;
    const H = (CONST.R_GAS * DATA['🧮']['🧮🌡️']) / (DATA['🫧']['🧪'] * DATA['📅']['🍎']);
    return P0_pa * Math.exp(-z / H);
}

function airNumberDensityAtZ(z) {
    const CONST = window.CONST;
    return pressureAtZ(z) / (CONST.BOLTZMANN_KB * window.RADIATIVE.temperatureAtZ(z));
}

/** Convertit masse CO2 (kg) en fraction molaire : (mass_CO2/M_CO2) / (mass_total/M_air) */
function co2KgToFraction(co2_kg, total_atm_kg, molar_mass_air) {
    const CONST = window.CONST;
    if (total_atm_kg === 0) return 0;   // sans atmosphère (⚫)
    return (co2_kg * molar_mass_air) / (total_atm_kg * CONST.M_CO2);
}

/** Convertit masse CH4 (kg) en fraction molaire : (mass_CH4/M_CH4) / (mass_total/M_air) */
function ch4KgToFraction(ch4_kg, total_atm_kg, molar_mass_air) {
    const CONST = window.CONST;
    if (total_atm_kg === 0) return 0;   // sans atmosphère (⚫)
    return (ch4_kg * molar_mass_air) / (total_atm_kg * CONST.M_CH4);
}

var ATM = window.ATM = {};
ATM.calculateAtmosphereProperties = calculateAtmosphereProperties;
ATM.calculateMolarMassAir = calculateMolarMassAir;
ATM.calculatePressureAtm = calculatePressureAtm;
ATM.calculateAtmosphereComposition = calculateAtmosphereComposition;
ATM.updateAtmosphereHeightFromCurrentT = updateAtmosphereHeightFromCurrentT;
ATM.calculateTropopauseHeight = calculateTropopauseHeight;
ATM.pressureAtZ = pressureAtZ;
ATM.airNumberDensityAtZ = airNumberDensityAtZ;
ATM.co2KgToFraction = co2KgToFraction;
ATM.ch4KgToFraction = ch4KgToFraction;
// Expositions : tout passe par window.ATM (doublons window.foo retirés).
