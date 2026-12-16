// ============================================================================
// File: API_BILAN/convergence/calculations_flux.js - Calculs de flux radiatif
// Desc: En français, dans l'architecture, je suis le module de calculs de flux radiatif
// Version 1.24.0 — journal du calcul : chaque étape du solveur nommée, avec son résultat (window.JOURNAL ; aucun calcul n'en dépend).
// Version 1.23.1 — l'océan avancé remet à zéro le temps joué sans calcul (📜⏳🌊).
// Version 1.23.0 — couche de mélange en montée : C dT/dt, la surface linéaire en temps sur le clic (comme l'océan profond).
// Version 1.22.0 — océan profond résolu exactement sur le clic, surface linéaire en temps (remplace l'Euler implicite).
// Version 1.21.1 — stratosphère : 80 transferts au plus (relaxation lente de 🔥), pas d'Anderson borné à deux fois le pas simple ; grille posée après la vapeur.
// - v1.21.0 : calcul sans animation : l'océan profond ne joue que s'il est celui de l'état initial de l'époque (EPOCH.🚩, 📱).
// - v1.20.1 (2026-12-05): intérieur fondu : l'Init ferme son flux sur l'OLR de l'opérateur des évaluations (evaluerBilan).
// Date: [December 16, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.
// See https://commonsclause.com/ for full terms.
// ¬Ā (/nʌl nʌl eɪ/) (/nɔ̃ a ma.kʁɔ̃/) : ¬¬Aristotelicisme via UTF8.
// "La carte c'est le territoire, le territoire c'est le code."
// UTF8 est la sémantique pour CODE & UI
// - Init atmosphere from epoch T (🌡️🧮) in both anim/non-anim so same equilibrium (Hadéen)
// - Phase Init cycle eau : utiliser T_epoch (pas T_solver) pour mêmes conditions initiales anim/sans anim
// - Cycle 1 : même calculs anim/sans anim (T_epoch + composition + H2O + albedo), une seule séquence, ref supprimée
// - Suppression computeRadiativeTransferLegacy (chemin mort) ; sans args → rejet, utiliser simulateRadiativeTransfer
// - updateConvergenceBounds(dT_opt) : bornes Init ; dT_opt = pas Search déjà calculé/cappé (1er pas après Init)
// - Premier cycle : phase Search + skip précip pour aligner 🍰🪩⛅ avec 1re itération radiatif
// - Init: next_T_C pour affichage => next_T°C ; franchissement T_input vs T_output (0°C ou T_boil) en sortie → redoWaterCycle
// - Dicho/bounds update après recalc flux (avant snapshot) pour affichage [🔽,🔼] et next_T°C corrects quand ☯=-1
// - Même bloc Dicho/bounds dans crossing ; yinYang = DATA['🧮']['🧮☯'] (source unique, pas Math.sign intermédiaire)
// - Boucle externe retirée : crossing géré en interne (cycleDeLeau + continue), pas de réinit index
// - Pas de push CycleEau après crossing : CycleEauCrossing suffit (évite doublon cycle 2, T cohérente avec => next°C)
// - CycleEauCrossing : T_crossing_C = T_next_K (explicite) pour cohérence avec => next°C
// - Dicho bounds au sign change : min/max(T_prev,T_curr) pour éviter inversion 🔽/🔼 (ex: crossing 37.9→187.9°C)
// - Crossing : ajout getEnabledStates + calculateAlbedo avant calculateFluxForT0 (albedo obsolète → Δ faux → pas de convergence)
// - Bloc post-T (sans crossing) : idem getEnabledStates+calculateAlbedo ; Dicho bounds min/max (éviter inversion comme en haut de boucle)
// - Bloc post-T : mise à jour bornes Dicho (Δ>0→🔽, Δ<0→🔼) manquait → Δ>0 mais T baissait ; retrait cycle1_T_C
// - calculateGasContributionsToEDS : décomposition EDS par gaz (CO2, H2O, CH4) en % ; affichage dans displayConvergence
// - Convention Δ : 🔺🧲 = flux_entrant - flux_sortant (Δ>0→réchauffer→🔽=T, Δ<0→refroidir→🔼=T)
// - expandBracketIfInvalid() : exécuté quelle que soit la phase si 🔽>=🔼 ; dT = |Δ|/(4σT³) (formule physique)
// - Fix oscillation Search : ne pas mettre à jour ☯ quand Δ×☯<0 (changement de signe) pour détecter passage en Dicho
// - ΔT proportionnel à Δ : computeSearchIncrement = Δ/(4σT³), cap maxStepK uniquement ; Init affiche next_T_C (T suivante)
// - computeSearchIncrement: Math.pow(Δ,1/3)=NaN si Δ<0 → sign(Δ)×|Δ|^(1/3)
// - calcul radiatif N : T affichée = température d'entrée (🧮🌡️⏮), pas la sortie après pas
// - next_T_C = T atteinte par le pas (Search et Dicho) pour cohérence cycle albédo
// - Tolérance flux : helper computeToleranceWm2 (source unique), plancher de l'époque (📅 🧲🔬⌊)
// - Dicho T===T_prev : arrêt seulement si convergé ; sinon élargir bracket pour débloquer
// - 3 Dicho même sens d'affilée → retour Search + expansion bornes (comme Search)
// - Crossing (0°C, T_boil) : phase=Search, 🧮🔄🪩++ pour index monotone (éviter cycle 6 puis 1)
// - T===T_prev : tolérance |T-T_prev|<0.01 K (éviter 39.3 vs 39.5°C faux positifs)
// - Search : garde Δ>0⇒T↑, Δ<0⇒T↓ (éviter next_T opposé au sens de Δ)
// - push delta_equilibre = 🧲🔺⏮ (Δ à l'entrée) pour affichage cohérent
// - Snapshot CycleEau après calculateAlbedo : 🧮🔄🪩 (index affichage) pour nouvelle div
// - Init : 🧮🔄🪩++ pour que premier cycle après Init = 1 (pas 0)
// - Crossing pushPayload : T_input=T_prev, next_T=T_crossing (afficher pas 224.6=>263.9°C, pas 263.9=>304.7)
// - CycleEauCrossing : T_transition_C, P_atm pour affichage 💧┴ = T°C [🎈=P atm]
// - pushPayload : albedoIter (🪩), waterIter (💧) ; waterPassCrossing supprimé
// ============================================================================

var CONVERGE = window.CONVERGE = {};

// ============================================================================
// FONCTIONS DE CALCUL DE FLUX RADIATIF
// ============================================================================


// 🔒 VARIABLES GLOBALES : window.enabledStates (créé par getEnabledStates()) remplace isH2O_eds, isCO2_eds, etc.
// Ces variables sont mises à jour UNIQUEMENT au clic sur les boutons (dans organigramme.js)
// Ne PAS vérifier directement le DOM, utiliser ces variables globales

// Fonction helper pour récupérer les logos : définie dans compute.js (chargé avant ce fichier)
// On utilise window.getLogo() exposé depuis compute.js

// Variables d'état : déclarées dans compute.js (chargé avant ce fichier)
// On utilise les variables globales définies dans compute.js
// old_T0, T0, Phase, signeDeltaFirst sont dans DATA['🧮'], flux_entrant est calculé localement

// Fonctions getAnimState() et getEpochDateConfig() : définies dans compute.js (chargé avant ce fichier)
// window.epoch est utilisé directement (pas de fonction getEpochConfig)
// On utilise les fonctions globales définies dans compute.js

/** Log EDS breakdown pour debug (part H₂O). */
/** Log unique à la convergence : 1) W/m² (flux in/out, Δ, EDS total + par composant) ; 2) T°C, albedo, % EDS. */
function logConvergenceT() {
    const DATA = window.DATA;
    const CONST = window.CONST;
    const CONFIG_COMPUTE = window.CONFIG_COMPUTE;
    if (!CONFIG_COMPUTE.logEdsDiagnostic) return;
    const T_C = (DATA['🧮']['🧮🌡️'] - CONST.KELVIN_TO_CELSIUS).toFixed(2);
    const deltaNum = DATA['🧲']['🔺🧲'];
    const delta = deltaNum.toFixed(3);
    const b = DATA['📛'];
    const mEds1 = '[convergence] T=' + T_C + '°C Δ=' + delta + ' EDS=' + b['🧲📛'].toFixed(1)
        + ' CO2%=' + (b['🍰📛🏭'] * 100).toFixed(1) + ' H2O%=' + (b['🍰📛💧'] * 100).toFixed(1);
    console.log(mEds1);
    window.debugMirrorConfigLogToFile('logEdsDiagnostic', mEds1);
    const sens = (Math.abs(deltaNum) <= DATA['🧮']['🧲🔬']) ? 'équilibre (|Δ|≤tol)' : (deltaNum < 0 ? 'trop de sortie → refroidir' : 'pas assez de sortie → réchauffer');
    const mEds2 = '[convergence] ' + delta + ' ' + sens;
    console.log(mEds2);
    window.debugMirrorConfigLogToFile('logEdsDiagnostic', mEds2);
}

/** Construit l'objet DATA['📛'] : EDS total (🧲📛), parts [0,1] (🍰📛❀), W/m² par composant (🧲📛❀). */
function buildEdsBreakdown(b) {
    const E = b.EDS_Wm2;
    const pCloud = b.Clouds.pct;
    return {
        '🧲📛': E,
        '🍰📛🏭': b.CO2.pct,
        '🍰📛💧': b.H2O.pct,
        '🍰📛🐄': b.CH4.pct,
        '🍰📛⛅': pCloud,
        '🧲📛🏭': E * b.CO2.pct,
        '🧲📛💧': E * b.H2O.pct,
        '🧲📛🐄': E * b.CH4.pct,
        '🧲📛⛅': E * pCloud,
        // O₃ et N₂O : la somme par couches du worker ne les sépare pas (aucune des quatre interceptions) ; leur part
        // n'existe que par retrait (computeEdsRemovalShares), qui écrase ces zéros à la convergence.
        '🍰📛🍳': 0, '🍰📛🛡': 0, '🧲📛🍳': 0, '🧲📛🛡': 0
    };
}

/** Snapshot 📛 pour output convergence (sans 🔺📛💧). */
function snapshotEdsForConvergence() {
    const snap = JSON.parse(JSON.stringify(window.DATA['📛']));
    delete snap['🔺📛💧'];
    return snap;
}

/** 6 derniers pas : yoyo (|Δ| ne retombe pas, signes alternent) ou sauts Δ type bistabilité glace/α (max−min > 12 W/m²). */
function detectConvergenceLimitCycle(tCArr, dWm2Arr, tolWm2) {
    if (tCArr.length < 6 || dWm2Arr.length < 6) return false;
    const tS = tCArr.slice(-6);
    const dS = dWm2Arr.slice(-6);
    const tMin = Math.min.apply(null, tS);
    const tMax = Math.max.apply(null, tS);
    const rangeT = tMax - tMin;
    var meanAD = 0;
    var flips = 0;
    for (var j = 0; j < 6; j++) meanAD += Math.abs(dS[j]);
    meanAD /= 6;
    for (var k = 1; k < 6; k++) {
        if (dS[k - 1] * dS[k] < 0) flips++;
    }
    const dMin = Math.min.apply(null, dS);
    const dMax = Math.max.apply(null, dS);
    const deltaSpread = dMax - dMin;
    const highResidual = meanAD > Math.max(0.5, 2 * tolWm2);
    // (1) T presque fixe, résidu moyen haut, Δ change de signe souvent
    if (rangeT <= 5 && highResidual && flips >= 2) return true;
    // (2) Plage T modérée (ex. ⛄ −2 °C ↔ +0,9 °C) mais Δ oscille fort (Briegleb / glace vs eau ouverte)
    if (rangeT <= 10 && deltaSpread > 12 && flips >= 1 && meanAD > 1) return true;
    return false;
}

/** 4 derniers pas : Δ en « période 2 » (Δₙ ≈ Δₙ₋₂, signes alternés) et T sur ≤2 °C — cas albédo 39,3↔39,9 %. */
function detectDeltaPeriod2Stall(tCArr, dWm2Arr, tolWm2) {
    if (dWm2Arr.length < 4) return false;
    const dS = dWm2Arr.slice(-4);
    if (tCArr.length >= 4) {
        const tS = tCArr.slice(-4);
        const tMin = Math.min.apply(null, tS);
        const tMax = Math.max.apply(null, tS);
        if (tMax - tMin > 2) return false;
    }
    if (dS[0] * dS[1] >= 0 || dS[1] * dS[2] >= 0 || dS[2] * dS[3] >= 0) return false;
    const pairEps = Math.max(0.35, 2 * tolWm2);
    if (Math.abs(dS[0] - dS[2]) > pairEps) return false;
    if (Math.abs(dS[1] - dS[3]) > pairEps) return false;
    return true;
}

/** 4 derniers pas : plateau T (≤1 °C) + Δ change de signe au moins 2× — hystérésis albédo/eau sans dérive T (ex. 2,3↔2,4 °C). */
function detectMicroHysteresisStall(tCArr, dWm2Arr, tolWm2) {
    if (tCArr.length < 4 || dWm2Arr.length < 4) return false;
    const tS = tCArr.slice(-4);
    const dS = dWm2Arr.slice(-4);
    const tMin = Math.min.apply(null, tS);
    const tMax = Math.max.apply(null, tS);
    if (tMax - tMin > 1) return false;
    var flips = 0;
    for (var k = 1; k < 4; k++) {
        if (dS[k - 1] * dS[k] < 0) flips++;
    }
    if (flips < 2) return false;
    const dMin = Math.min.apply(null, dS);
    const dMax = Math.max.apply(null, dS);
    const spread = dMax - dMin;
    var meanAD = 0;
    for (var j = 0; j < 4; j++) meanAD += Math.abs(dS[j]);
    meanAD /= 4;
    return spread <= 10 && meanAD > 2 * tolWm2;
}

function detectOscillationStallOnTrace(Tosc, tolWm2) {
    return detectDeltaPeriod2Stall(Tosc.t, Tosc.d, tolWm2)
        || detectConvergenceLimitCycle(Tosc.t, Tosc.d, tolWm2)
        || detectMicroHysteresisStall(Tosc.t, Tosc.d, tolWm2);
}

/**
 * Rétroaction de Planck au niveau d'émission [W/m²/K] : 4σT_e³, T_e = (OLR/σ)^¼. C'est la sensibilité de l'OLR à
 * la température quand tout le profil se décale — celle de la planète, pas celle d'une surface nue (4σT_s³).
 * Terre actuelle : 3,8 (T_e = 255 K) contre 5,4 avec T_s ; sous une atmosphère de vapeur à 1 360 K : ~10 contre 570.
 */
function penteDePlanck(OLR) {
    const CONST = window.CONST;
    return 4 * CONST.STEFAN_BOLTZMANN * Math.pow(OLR / CONST.STEFAN_BOLTZMANN, 0.75);
}

/** Tolérance flux (W/m²) = max(pente × precision_K, plancher de l'époque DATA[📅][🧲🔬⌊]) : « T à precision_K de l'équilibre ».
 *  pente [W/m²/K] : celle du bilan, |dΔ/dT|. Dans la boucle, c'est la sécante MESURÉE entre les deux dernières évaluations
 *  (rétroactions comprises : ~0,9 sur 📱, quand Planck seul donne 3,6 — avec Planck, 0,05 K demandés en donnaient 0,16 ; C41),
 *  bornée par Planck. Avant la première évaluation, Planck (penteDePlanck) : la tolérance de l'Init n'arrête rien. */
function computeToleranceWm2(pente, precision_K) {
    return Math.max(pente * precision_K, window.DATA['📅']['🧲🔬⌊']);
}

// Calcule T0 initial. Nouveau run (previous vide) : toujours T0 = époque. En anim en cours (previous non vide) : garder T actuelle.
function calculateT0() {
    const DATA = window.DATA;
    const CONST = window.CONST;
    // En mode anim : partir toujours de la T0 actuelle du modèle, même si previous est vide (nouveau run).
    // previous est réinitialisé à [] à chaque epoch (sync_panels.js:237), donc !isNewRun
    // était toujours false au premier calcul — le mode anim ne fonctionnait jamais.
    if (window.SYNC_STATE.animEnabled) {
        DATA['🧮']['🧮🌡️🚩'] = DATA['🧮']['🧮🌡️']; // anim : garder T0 actuel
    } else {
        // sans anim : T0 = graine de l'époque + 🔺🌡️💫 × 📿💫
        DATA['🧮']['🧮🌡️🚩'] = DATA['📜']['🌡️🧮'] + DATA['📜']['🔺🌡️💫'] * DATA['📜']['📿💫'];
    }
    if (!(DATA['🧮']['🧮🌡️🚩'] > 0)) {
        throw new Error('[calculateT0] T0 = ' + DATA['🧮']['🧮🌡️🚩'] + ' K (époque ' + DATA['📜']['🗿']
            + ', anim=' + window.SYNC_STATE.animEnabled + ', 📜🌡️🧮=' + DATA['📜']['🌡️🧮'] + ')');
    }
    DATA['🧮']['🧮⚧'] = 'Init'; // Phase d'initialisation
    DATA['🧮']['🧮☯'] = 0;
    delete DATA['🧮']['🧮🌡️🔽'];
    delete DATA['🧮']['🧮🌡️🔼'];
    DATA['🧲']['🧲☀️🔽'] = 0;
    DATA['🧲']['🧲🌕🔽'] = 0;
    DATA['🧲']['🧲🌊🔽'] = 0;
    DATA['🧲']['🧲🌑🔼'] = 0;
    DATA['🧲']['🧲🌈🔼'] = 0;
    DATA['🧲']['🧲🪩🔼'] = 0;
    DATA['🧲']['🔺🧲'] = 0;

    // IMPORTANT: On met toujours à jour DATA['🧮']['🧮🌡️'] avec la valeur calculée
    // Si animation activée : T0_base est lu depuis DATA['🧮']['🧮🌡️'].
    // Si animation désactivée : T0 = DATA['📜']['🌡️🧮'] (graine du clic, compute.js) + adjustment.
    // On doit mettre à jour DATA['🧮']['🧮🌡️'] pour que la convergence utilise cette nouvelle valeur
    // Pour la convergence, c'est TOUJOURS DATA['🧮']['🧮🌡️'] qui est utilisé
    DATA['🧮']['🧮🌡️'] = DATA['🧮']['🧮🌡️🚩'];
    // Stratosphère : graine grise de peau, (S̄(1 − A)/2σ)^¼ ; chaque transfert la remplace par son équilibre radiatif raie par
    // raie (RADIATIVE.equilibreStratosphere), qui suit l'itération du solveur.
    const peau = Math.pow(DATA['☀️']['🧲☀️🎱'] * (1 - DATA['🪩']['🍰🪩📿']) / (2 * CONST.STEFAN_BOLTZMANN), 0.25);
    DATA['🫧']['🌡️🫧🛩'] = Array.from({ length: window.RADIATIVE.N_STRATES }, () => peau);   // une graine par couche
    DATA['🧮']['🧲🔬'] = computeToleranceWm2(penteDePlanck(window.CONST.STEFAN_BOLTZMANN * Math.pow(DATA['🧮']['🧮🌡️'], 4)), DATA['📜']['🧲🔬']);
}

// Fonction helper pour récupérer les valeurs de gaz depuis DATA
// Fonction supprimée : getGasValuesFromConfig() n'était pas utilisée
// Les valeurs sont directement dans DATA['🫧'] après calculateAtmosphereComposition()

// ============================================================================
// initForConfig — Config sans aucun calcul radiatif (affichée dès le debug)
// ============================================================================
function initForConfig() {
    if (window.ABORT_COMPUTE) return false;   // interruption demandée : vraie branche, pas une garde
    const DATA = window.DATA;
    const ALBEDO = window.ALBEDO;
    const ATM = window.ATM;
    const COMPUTE = window.COMPUTE;
    const CONFIG_COMPUTE = window.CONFIG_COMPUTE;
    const H2O = window.H2O;
    // getEpochDateConfig AVANT getSoleil/getNoyau : la date courante (📜📅) et le rayon (📜📐) en sortent.
    const J = window.JOURNAL;
    COMPUTE.getEpochDateConfig();
    COMPUTE.getSoleil();
    COMPUTE.getNoyau();
    J.noter('Date, orbite et Soleil', J.date(window.INTERIEUR.ageCourant()) + ' · obliquité ' + J.nb(DATA['📜']['⚾'], 2) + '° · '
        + J.nb(DATA['☀️']['🧲☀️🎱'], 2) + ' W/m² reçus en moyenne sur le globe');
    calculateT0();
    J.noter('Température de départ', celsius(DATA['🧮']['🧮🌡️']) + (window.SYNC_STATE.animEnabled ? ' : celle où le clic précédent est arrivé' : ' : l\'état initial de l\'époque'));
    ATM.calculateAtmosphereComposition();
    ATM.calculatePressureAtm();
    J.noter('Composition de l\'air', 'pression ' + J.nb(DATA['🫧']['🎈'], 3) + ' atm · CO₂ '
        + Math.round(DATA['🫧']['🍰🫧🏭'] / window.CONST.M_CO2 / (1 / DATA['🫧']['🧪'] - DATA['💧']['🍰🫧💧'] / window.CONST.M_H2O) * 1e6).toLocaleString('fr-FR') + ' ppm · CH₄ '
        + J.nb(ATM.ch4KgToFraction(DATA['⚖️']['⚖️🐄'], DATA['⚖️']['⚖️🫧'], DATA['🫧']['🧪']) * 1e6, 3) + ' ppm · N₂O ' + Math.round(DATA['🫧']['🍰🧪🍳'] * 1e9)
        + ' ppb · O₃ ' + Math.round(DATA['🫧']['🛡'] * 1000) + ' DU · gaz halogénés '
        + Math.round(Object.values(window.HALOGENES.fractionsDeLaDate()).reduce((s, x) => s + x, 0) * 1e12).toLocaleString('fr-FR') + ' ppt');
    // CO₂ de l'océan : équilibre de Henry (Van 't Hoff) avec le CO₂ de l'air à la T de départ T₀ (calculateT0 vient de la
    // poser), par la loi du partage (co2/calculations_co2.js) : r = co2OceanRatioRef mesuré à T_ref = INTERIEUR.CONST.T_S0,
    // pente 2 400 K, eau liquide au plus froid au gel de l'eau de mer. Le premier partage trouve l'océan à l'équilibre : il ne
    // déplace le CO₂ que de ce que T s'écarte de T₀. Nul sans mer (⚖️💧 = 0 : ⚫ 🔥) ou sans pompe (EPOCH['🌊🏭'] = 0 : ⛄).
    // Réf : Sander 2015, Atmos. Chem. Phys. 15:4399 ; Sarmiento & Gruber 2006, Ocean Biogeochemical Dynamics (Princeton University Press) — doc/equation.html#eq-partage-ocean-atmosphere ; T_ref (14,4 °C absolu) : Réf : aucune source mesurée (voir validation 2026-11-06)
    const EPOCH = DATA['📅'];
    const hasOceanWaterGate = (DATA['⚖️']['⚖️💧'] > 0) ? 1.0 : 0.0;
    const epochPumpGate = (EPOCH['🌊🏭'] > 0) ? 1.0 : 0.0;
    const oceanPartitionFactor01 = Math.max(0, CONFIG_COMPUTE.co2OceanPartitionFactor01);
    const T_ocean0 = Math.max(window.EARTH.T_FREEZE_SEAWATER_K, DATA['🧮']['🧮🌡️']);
    const ratio_T0 = CONFIG_COMPUTE.co2OceanRatioRef * Math.exp(2400.0 * (1.0 / T_ocean0 - 1.0 / window.INTERIEUR.CONST.T_S0));
    DATA['🌊']['⚖️🌊🏭'] = hasOceanWaterGate * epochPumpGate * oceanPartitionFactor01 * ratio_T0 * DATA['⚖️']['⚖️🏭'];
    J.noter('CO₂ dissous dans l\'océan, à l\'équilibre avec l\'air', Math.round(DATA['🌊']['⚖️🌊🏭'] / 1e12).toLocaleString('fr-FR') + ' Gt');
    ALBEDO.calculateGeologySurfaces();
    J.ouvrir('Eau, nuages, glace et albédo du départ');
    // Partition eau une fois avec T0 de la config (cache invalidé pour forcer le recalcul)
    // 🔒 WORKAROUND : En Init, calculateH2OParametersWithIteration converge vers 🍰🫧💧=0 (précip sans évap).
    // Utiliser Search (vapeur potentielle) pour avoir nuages/albédo cohérents dès le départ.
    // (calculateT0 vient de poser la phase 'Init'.)
    DATA['🧮']['🧮⚧'] = 'Search';
    H2O._lastH2OParamsCache = null;
    H2O.calculateH2OParameters();
    DATA['🧮']['🧮⚧'] = 'Init';
    ALBEDO.calculateAlbedo();
    J.fermer(texteEauAlbedo());
    DATA['🧮']['🔬🌈'] = window.CONFIG_COMPUTE.maxSpectralBinsConvergence;   // la résolution de toutes les évaluations (evaluerBilan)
    COMPUTE._lastCycleRef = { albedo: DATA['🪩']['🍰🪩📿'], vapor: DATA['💧']['🍰🫧💧'] };
    return true;
}

// ============================================================================
// cycleDeLeau — Cycle eau (h2o, précip, albedo, nuages). Retourne Promise<{ changed }>.
// isFirst: true = après config, on pousse le premier cycle dans Convergence.
// Async + yields pour que le bouton Stop soit cliquable pendant les calculs.
// ============================================================================
/** Dernier point de la recherche (T, Δ) : sert à mesurer la pente réelle dΔ/dT. Remis à zéro à chaque calcul.
 *  Au premier pas de Search, l'encadrement (expandBracketIfInvalid) appelle computeSearchIncrement juste avant le pas, à la
 *  même température : ce point est donc déjà le dernier, la sécante attend le pas suivant et ce pas-là reste sous Planck (et
 *  sans la borne « double du pas précédent »). C'est le chemin avec lequel les configs frontière ont été mesurées : au
 *  passage 🪸 → 1a, la branche chaude n'existe qu'à sa tangente (Δ remonte à −0,006 W/m² vers 10,4 °C) ; une sécante dès ce
 *  pas saute 4 K, arrive avec la glace en retard et ne trouve plus l'équilibre (1a à −67 °C). Le chemin en deux pas de Planck
 *  ne coûte rien de plus : 111 calculs radiatifs contre 110 sur les frises des 21 époques. */
let dernierPointRecherche = null;
// Une évaluation du solveur (T, Δ) : chaque transfert pose l'équilibre radiatif de la stratosphère SOUS ce transfert
// (RADIATIVE.equilibreStratosphere, à sa tolérance) ; la tropopause, la masse et les transmissions des couches dépendent du profil, d'où
// un point fixe entre transferts (transfertStratoStable) : atteint quand plus aucune couche ne bouge de STRATO_EVAL_TOL_K (~0,01 W/m²
// d'OLR) ; sans contraction en STRATO_EVAL_MAX transferts : erreur. Dans toutes les phases, chaque évaluation repart de la stratosphère
// de l'Init (figerEtatEval) : Δ est une fonction de T̄. 80 transferts : à 🔥 (1 099 °C), la stratosphère d'une atmosphère de vapeur
// relaxe de 656 à 494 K zone après zone (tropopause de 13 à 3,9 bars) en ~45 transferts au pas plein ; les autres époques convergent
// en moins de 10.
const STRATO_EVAL_TOL_K = 0.05;
const STRATO_EVAL_MAX = 80;
// ─── OCÉAN PROFOND (EARTH.OCEAN_PROFOND, modèle à deux couches) ───
// Tictime d'un monde à océan : la surface cède γ (T(t) − T₀) à l'océan profond, T₀ partant de celui de la fin du clic précédent,
// résolu exactement sur la durée Δt du clic (📜🔺⏳), la surface linéaire en temps (ecartOceanFin) : Δt → ∞ (clics du Quaternaire)
// redonne l'équilibre, Δt → 0 la réponse rapide seule ; la couche de mélange prend C dT/dt sur la même rampe (fluxCoucheMelange). Calcul sans animation (clic frise,
// puis tout recalcul de l'époque) : l'équilibre, sans flux, et T₀ = T à la fin ; sauf tant que T₀ est celui de l'état initial de
// l'époque (EPOCH.🚩.🧮.🌡️🌊, config/etats_chaine.js : 📱, où la chaîne arrive en 2000 avec un océan profond en retard ; null
// ailleurs) : durée nulle, la surface lui cède γ (T − T₀) et il n'avance pas. Sans océan profond posé (null : aucun calcul abouti depuis le clic frise) ou
// hors d'un monde à océan : ni flux ni mémoire.
// Réf : Held et al. 2010, J. Climate 23:2418 ; Geoffroy et al. 2013, J. Climate 26:1841 — doc/equation.html#eq-ocean-profond
function oceanProfondActif() {
    const D = window.DATA, T0 = D['🧮']['🌡️🌊'];
    return T0 !== null && window.H2O.mondeOcean() && (window.SYNC_STATE.animEnabled || T0 === D['📅']['🚩']['🧮']['🌡️🌊']);
}
/** [W/m²] flux que la surface à T reçoit de l'océan pendant ce clic, océan profond et couche de mélange (négatif : elle leur cède
 *  sa chaleur) */
function fluxOceanProfond(T) {
    if (!oceanProfondActif()) return 0;
    return window.EARTH.OCEAN_PROFOND.GAMMA * ecartOceanFin(T) + fluxCoucheMelange(T);
}
/** [W/m²] chaleur que la couche de mélange (capacité C, EARTH.OCEAN_PROFOND.C_W_AN) rend à la surface pendant le clic : −C dT/dt,
 *  la surface LINÉAIRE en temps de 🌡️⏮ (début du clic) à T sur Δt = 📜🔺⏳, l'hypothèse de l'océan profond (ecartOceanFin) ; exacte
 *  pour une rampe de forçage installée (la couche de mélange suit alors l'équilibre avec un retard constant τ_f dT/dt, τ_f = 4,1 ans).
 *  En montée continue elle n'est pas à l'équilibre : C dT/dt ≈ 0,2 W/m² sur le clic 2000 → 2025. Calcul sans animation ou clic de durée
 *  nulle (CLICS.emettre sur 0 an) : 0, la réponse rapide seule, comme l'océan profond. */
// Réf : Geoffroy et al. 2013, J. Climate 26:1841, éq. 1 et table 4 — doc/equation.html#eq-ocean-profond
function fluxCoucheMelange(T) {
    const D = window.DATA, dt = D['📜']['🔺⏳'] * 1e6;   // [an]
    if (!window.SYNC_STATE.animEnabled || dt === 0) return 0;
    return -window.EARTH.OCEAN_PROFOND.C_W_AN * (T - D['🧮']['🌡️⏮']) / dt;
}
/** [K] T₀(fin) − T à la fin du clic : C₀ dT₀/dt = γ (T(t) − T₀), la surface LINÉAIRE en temps de 🌡️⏮ (fin du calcul précédent, début
 *  du clic) à T sur Δt = 📜🔺⏳ — solution exacte : u = (T₀ − T_d + aτ) e^(−Δt/τ) − aτ, a = (T − T_d)/Δt, τ = C₀/γ. Δt = 0 : T₀ − T ;
 *  Δt → ∞ : 0 (équilibre). Remplace l'Euler implicite (T tenue à sa valeur de fin pendant tout le clic), qui réchauffait l'océan
 *  profond trop tôt : sur la T mesurée (HadCRUT5), flux à la fin de 1875 → 2000 0,30 W/m² contre 0,48 en pas annuels, rampe 0,38 ;
 *  2000 → 2025 0,59 / 0,76, rampe 0,68 (_sondes/r196b_indus/ocean2c.py). Calcul sans animation (océan initial de l'époque, durée
 *  nulle) : T₀ − T. */
function ecartOceanFin(T) {
    const D = window.DATA, O = window.EARTH.OCEAN_PROFOND, T0 = D['🧮']['🌡️🌊'];
    if (!window.SYNC_STATE.animEnabled) return T0 - T;
    const x = D['📜']['🔺⏳'] * 1e6 * O.GAMMA / O.C0_W_AN, Td = D['🧮']['🌡️⏮'];   // Δt/τ [-], T de début du clic [K]
    // Même solution écrite u = (T₀ − T_d) e^(−x) − (T − T_d) φ(x), φ = (1 − e^(−x))/x ; durée nulle (CLICS.emettre sur 0 an) : φ = 1
    const phi = x === 0 ? 1 : -Math.expm1(-x) / x;
    return (T0 - Td) * Math.exp(-x) - (T - Td) * phi;
}
/** Fin du calcul : l'océan profond à la fin du clic (T : la température retenue) ; plus aucun temps joué ne lui reste à intégrer
 *  (📜⏳🌊, d'où CLICS tire 📜🔺⏳ au clic suivant) */
function avancerOceanProfond(T) {
    const D = window.DATA;
    if (!oceanProfondActif()) D['🧮']['🌡️🌊'] = T;
    else if (window.SYNC_STATE.animEnabled) D['🧮']['🌡️🌊'] = T + ecartOceanFin(T);
    D['🧮']['🌡️⏮'] = T;   // début du clic suivant
    D['📜']['⏳🌊'] = 0;
}

async function transfertStratoStable() {
    const DATA = window.DATA;
    // Point fixe x = G(x) du profil de la stratosphère entre transferts (G : l'équilibre radiatif sous le transfert du profil x). La
    // tropopause est là où la troposphère atteint la 1ʳᵉ couche : son altitude, la masse des couches et leurs transmissions dépendent
    // du profil, et la réponse de G dépasse 1 (pas plein : cycle à deux temps entre stratosphère épaisse et vide). Pas pseudo-temporel
    // x ← x + ω r (r = G(x) − x), accéléré par mélange d'Anderson d'ordre 1 (Walker & Ni 2011, SIAM J. Numer. Anal. 49:1715) :
    // x ← x + ω r − γ (Δx + ω Δr), γ = Δr·r / Δr·Δr, pas ramené à la région de confiance de la sécante ; ω part de 1, divisé par
    // deux à chaque transfert où |r|∞ ne décroît pas ET r a changé de sens (dépassement ; ce pas-là sans Anderson), gardé quand
    // |r|∞ croît sans changer de sens (relaxation vers un équilibre éloigné), regagne ×1,5 (jusqu'au pas entier) quand il décroît. Même suite depuis le même état d'entrée (figerEtatEval) : aucune mémoire des évaluations précédentes.
    // L'albédo et l'état méridien restent ceux de l'évaluation (calculateAlbedo avant la boucle) : chaque transfert est une fonction
    // du seul profil de la stratosphère, sans quoi le bord de glace (saut méridien) rendait au même profil des équilibres à ±1 K.
    // CYCLE : G n'est pas continue — la tropopause est une maille (la 1ʳᵉ couche que la troposphère atteint) ; quand elle en change,
    // r = G(x) − x saute (🔥 → 🦠 à T̄ = 80,8 °C : r de la couche 0 passe de +0,045 à −0,200 K quand elle passe 167,817 → 167,824 K,
    // toutes les couches sautent ensemble). Le point fixe est alors au bord du saut, que ni le pas simple ni Anderson n'atteignent :
    // l'itération revient sur un profil déjà visité (à STRATO_EVAL_TOL_K près ; l'application est déterministe) — cycle EXACT de
    // période 3 (écarts 0,0682 → 0,2401 → 0,0958 → 0,0682…, tolérance 0,05 K). Le cycle détecté, le point fixe est cherché par
    // BISSECTION sur le segment entre deux profils consécutifs du cycle dont r change de sens (r·r < 0 : le point fixe, ou le saut,
    // est entre eux) ; le sens au milieu est celui de r projeté sur r à une extrémité. Arrêt dès un écart sous STRATO_EVAL_TOL_K ;
    // sinon, quand le segment est plus court que STRATO_EVAL_TOL_K (le profil est fixé à la tolérance, il n'y a de point fixe que
    // dans le saut), le profil gardé est l'extrémité de plus petit écart — comme l'arrêt « cycle » du point fixe calotte ↔ T₂
    // (physics/meridien.js) — et le transfert est refait à ce profil. 🦠 : cycle vu au 8ᵉ transfert, un milieu (écart 0,212 K), profil
    // gardé à 0,051 K (≈ 0,01 W/m² d'OLR), 10 transferts au lieu de l'erreur à 40 ; 📱 et le chemin 🪼 n'ont aucun cycle (inchangés).
    let ecart = Infinity, omega = 1, xA = null, rA = null;
    const X = [], R = [], E = [];   // profils lus, leurs écarts r et |r|∞, dans l'ordre des transferts
    const transfert = async (x) => {
        DATA['🫧']['🌡️🫧🛩'] = x.slice();
        transfertsN++;
        await window.calculateFluxForT0();
        const r = DATA['🫧']['🌡️🫧🛩'].map((t, i) => t - x[i]);
        return { r: r, e: Math.max(...r.map(Math.abs)) };
    };
    const dot = (u, v) => u.reduce((s, t, i) => s + t * v[i], 0);
    for (let k = 0; k < STRATO_EVAL_MAX; k++) {
        const x = DATA['🫧']['🌡️🫧🛩'].slice();
        transfertsN++;
        await window.calculateFluxForT0();
        const r = DATA['🫧']['🌡️🫧🛩'].map((t, i) => t - x[i]);
        const e = Math.max(...r.map(Math.abs));
        if (e < STRATO_EVAL_TOL_K) { DATA['🫧']['🌡️🫧🛩'] = x; return; }   // le profil que ce transfert a lu : OLR et profil d'un même état
        // REVISITE : un profil déjà lu (hors le précédent) à STRATO_EVAL_TOL_K près, ET un écart qui n'a pas décru depuis (e ≥ E[n]).
        // Sans la 2ᵉ condition, de petits pas après un dépassement (ω réduit, pas ω|r| < tolérance) reviennent près d'un profil
        // récent pendant que l'écart DÉCROÎT : ce n'est pas un cycle, c'est la convergence, et la bissection l'arrêtait à ~0,05/ω K.
        const j = X.findIndex((y, n) => n < X.length - 1 && e >= E[n] && Math.max(...y.map((t, i) => Math.abs(t - x[i]))) < STRATO_EVAL_TOL_K);
        X.push(x); R.push(r); E.push(e);
        let p = -1;   // paire (p, p + 1) du cycle X[j … fin] où r change de sens, de plus petite somme des écarts
        if (j >= 0) for (let i = j; i < X.length - 1; i++) if (dot(R[i], R[i + 1]) < 0 && (p < 0 || E[i] + E[i + 1] < E[p] + E[p + 1])) p = i;
        if (p >= 0) {
            let a = { x: X[p], r: R[p], e: E[p] }, b = { x: X[p + 1], r: R[p + 1], e: E[p + 1] };
            while (Math.max(...a.x.map((t, i) => Math.abs(t - b.x[i]))) >= STRATO_EVAL_TOL_K) {
                const xm = a.x.map((t, i) => (t + b.x[i]) / 2), m = await transfert(xm);
                if (m.e < STRATO_EVAL_TOL_K) { DATA['🫧']['🌡️🫧🛩'] = xm; return; }
                if (dot(m.r, a.r) > 0) a = { x: xm, r: m.r, e: m.e }; else b = { x: xm, r: m.r, e: m.e };
            }
            const best = a.e <= b.e ? a : b;
            await transfert(best.x);
            DATA['🫧']['🌡️🫧🛩'] = best.x;
            // Diagnostic du clic (window._hystDiag.strato, remis à [] au début de computeRadiativeTransfer) : chaque arrêt au bord du
            // saut, avec l'écart GARDÉ — le profil n'est pas un point fixe à la tolérance, il doit se voir.
            window._hystDiag.strato.push({ T: DATA['🧮']['🧮🌡️'] - window.CONST.KELVIN_TO_CELSIUS, ecart: best.e, transferts: X.length });
            return;
        }
        // Le pas a DÉPASSÉ l'équilibre (r change de sens : r·r_préc < 0) sans réduire l'écart : pas deux fois plus court, sans
        // l'histoire d'Anderson. Un écart qui croît SANS changer de sens n'est pas un dépassement : le profil relaxe vers un
        // équilibre éloigné (réponse de G > 1 : une stratosphère plus chaude abaisse la tropopause, s'épaissit et se réchauffe
        // encore ; atmosphère de vapeur à ~1800 K, 🔥). Le point fixe qu'il quitte est instable aussi en temps physique
        // (dx/dt ∝ G(x) − x, de pente G' − 1 > 0) : le pas plein le suit, comme la relaxation radiative le ferait. Raccourcir le
        // pas là arrêtait le profil en chemin (ω → 2e-9, écart figé à 57,6 K).
        const depasse = rA !== null && r.reduce((s, v, i) => s + v * rA[i], 0) < 0;
        const recule = e >= ecart;   // l'écart ne décroît pas : sans l'histoire d'Anderson (sécante d'un autre régime)
        omega = recule ? (depasse ? omega / 2 : omega) : Math.min(1, 1.5 * omega);
        ecart = e;
        let suivant = x.map((t, i) => t + omega * r[i]);
        if (xA && !recule) {
            const dx = x.map((t, i) => t - xA[i]), dr = r.map((v, i) => v - rA[i]);
            const dd = dr.reduce((s, v) => s + v * v, 0);
            if (dd > 0) {
                const g = dr.reduce((s, v, i) => s + v * r[i], 0) / dd;
                const sA = suivant.map((t, i) => t - g * (dx[i] + omega * dr[i]));
                // Région de confiance de la sécante (Dennis & Schnabel 1983, ch. 6) : son pas est ramené à la distance entre ses
                // deux points plus le pas simple. Quand r ne change presque pas d'un point à l'autre (tropopause qui traverse des
                // dizaines de mailles, 🔥 à ~1660 K : pente −0,04), la sécante annonçait un équilibre 1000 K plus bas, sous 0 K.
                // Et au plus deux fois le pas simple : dans une atmosphère de vapeur (🔥 vers 🦠, 376 °C), la sécante menait la stratosphère
                // de 483 à 316 puis à 99 K (pas simples de −76 et −49 K) : tropopause au sommet, profil NaN. Le point fixe ne change pas.
                const pasA = Math.max(...sA.map((t, i) => Math.abs(t - x[i]))), rayon = Math.min(Math.max(...dx.map(Math.abs)) + omega * e, 2 * omega * e);
                const f = Math.min(1, rayon / pasA), sT = sA.map((t, i) => x[i] + f * (t - x[i]));
                // Le pas accéléré garde le SENS de la relaxation (projection positive sur r) : quand r ne change presque pas d'un point
                // à l'autre, la sécante peut renvoyer le profil À CONTRE-SENS de r (🔥 à 897,6 K, r ≈ −17 K sur toutes les couches,
                // pas d'Anderson de +63 K) et le pas simple suivant le ramène : cycle de période 3 sans fin (écart 16,4–19,0 K, ω
                // jamais réduit, r ne changeant pas de sens). Sauvegarde du pas d'Anderson par le pas simple (Peng et al. 2018,
                // ACM Trans. Graph. 37(4):42 : le pas accéléré n'est pris que s'il ne dégrade pas le critère du pas simple).
                if (sT.reduce((a, t, i) => a + (t - x[i]) * r[i], 0) > 0) suivant = sT;
            }
        }
        xA = x; rA = r;
        DATA['🫧']['🌡️🫧🛩'] = suivant;
    }
    throw new Error('[transfertStratoStable] ' + DATA['📅']['📅'] + ' : stratosphère sans point fixe après ' + STRATO_EVAL_MAX
        + ' transferts à T̄ = ' + (DATA['🧮']['🧮🌡️'] - window.CONST.KELVIN_TO_CELSIUS).toFixed(3) + ' °C (écart ' + ecart.toFixed(3) + ' K, ω '
        + omega + ', ' + DATA['🫧']['🌡️🫧🛩'].map((t) => t.toFixed(2)).join('/') + ')');
}

/** Calcule l'incrément Search (incTemp) en K.
 * Pente MESURÉE (sécante sur les deux derniers points) quand elle est exploitable (Δ décroît avec T) : ΔT = −Δ/(dΔ/dT).
 * Sinon (1er pas, pente non décroissante) : rétroaction de Planck au niveau d'émission, ΔT = Δ/(4σT_e³) — l'ancien
 * 4σT_s³ était celle d'une surface nue. Sous une atmosphère épaisse la vraie pente
 * d'OLR est bien plus faible que 4σT³ (sous une atmosphère de vapeur, ~80 W/m²/K contre 3 500 à 2 500 K) : le pas
 * corps noir y fait des pas de 4 à 20 K et n'atteint pas l'équilibre en 101 itérations.
 * Cap max : CONFIG_COMPUTE.maxSearchStepK (20 K : ne pas sauter la fenêtre d'une branche chaude, voir la config), et au plus
 * le DOUBLE du pas précédent. La sécante est mesurée entre deux états dont l'eau, l'albédo et la glace ont changé entre-temps :
 * près d'un seuil de glace, sa pente devient presque nulle (−0,28 W/m²/K sur la frise 🏔, de 21,5 à 19,7 °C) et annonce un
 * équilibre lointain ; un pas de 20 K franchissait alors l'équilibre chaud (15 °C) jusque dans le bassin gelé. Borné par le pas
 * d'avant, le pas peut croître de ×2 par itération mais la planète traverse les températures intermédiaires et s'arrête au
 * premier équilibre rencontré (le principe de maxSearchStepK, configTimeline.js).
 */
function computeSearchIncrement() {
    const DATA = window.DATA;
    const CONST = window.CONST;
    const CONFIG_COMPUTE = window.CONFIG_COMPUTE;
    const T = DATA['🧮']['🧮🌡️'];
    if (!Number.isFinite(T) || T <= 0) {
        throw new Error('[computeSearchIncrement] contrat: 🧮🌡️ Kelvin fini > 0 — reçu ' + T);
    }
    const dFlux = DATA['🧲']['🔺🧲'];
    if (!Number.isFinite(dFlux)) {
        throw new Error('[computeSearchIncrement] contrat: 🔺🧲 (déséquilibre radiatif) fini — reçu ' + dFlux);
    }
    const sigmaT3 = penteDePlanck(DATA['🧲']['🧲🌈🔼']);
    const pente = (dernierPointRecherche !== null && dernierPointRecherche.T !== T)
        ? (dFlux - dernierPointRecherche.d) / (T - dernierPointRecherche.T) : 0;
    let res = pente < 0 ? -dFlux / pente : dFlux / sigmaT3;
    // Pas précédent : sans point d'avant (1er pas) ou à la même température, le plafond seul.
    const pasPrecedent = (dernierPointRecherche !== null && dernierPointRecherche.T !== T) ? Math.abs(T - dernierPointRecherche.T) : Infinity;
    dernierPointRecherche = { T: T, d: dFlux };
    if (Number.isNaN(res)) {
        throw new Error('[computeSearchIncrement] ΔT=Δ/(4σT³) indéterminé (T=' + T + ' Δ=' + dFlux + ' 4σT³=' + sigmaT3 + ')');
    }
    const cap = Math.min(CONFIG_COMPUTE.maxSearchStepK, 2 * pasPrecedent);
    if (Math.abs(res) > cap) res = Math.sign(res) * cap;
    return res;
}

/** Expansion du bracket quand 🔽 >= 🔼. Formule physique : ΔT = |Δ|/(4σT³). Exécuté quelle que soit la phase. */
function expandBracketIfInvalid() {
    const DATA = window.DATA;
    if (DATA['🧮']['🧮🌡️🔽'] < DATA['🧮']['🧮🌡️🔼']) return; // Bracket valide, rien à faire

    //window.alert('[expandBracketIfInvalid] Bracket invalide: 🔽 >= 🔼. Correction en cours.');
    const dT_clamped = computeSearchIncrement();
    if (DATA['🧲']['🔺🧲'] > 0) {
        DATA['🧮']['🧮🌡️🔽'] = DATA['🧮']['🧮🌡️'];
        DATA['🧮']['🧮🌡️🔼'] = DATA['🧮']['🧮🌡️'] + dT_clamped;
    } else {
        DATA['🧮']['🧮🌡️🔼'] = DATA['🧮']['🧮🌡️'];
        DATA['🧮']['🧮🌡️🔽'] = DATA['🧮']['🧮🌡️'] + dT_clamped;
    }
}

async function cycleDeLeau() {
    if (window.ABORT_COMPUTE) return { changed: false };   // interruption demandée
    const DATA = window.DATA;
    const ALBEDO = window.ALBEDO;
    const COMPUTE = window.COMPUTE;
    const CONFIG_COMPUTE = window.CONFIG_COMPUTE;
    const H2O = window.H2O;
    // Cycle du carbone (pompe océanique), puis composition : calculateAtmosphereComposition() remet 🍰🫧💧 à 0,
    // H2O passe donc après.
    window.CO2.calculateCO2Partition();
    window.ATM.calculateAtmosphereComposition();
    window.ATM.calculatePressureAtm();
    H2O.calculateH2OParameters();
    if (window.ABORT_COMPUTE) return { changed: false };
    ALBEDO.calculateAlbedo();
    if (window.ABORT_COMPUTE) return { changed: false };
    ALBEDO.calculerHumiditeRelative();

    const { T_low_K, T_high_K } = PHYS.getWaterCycleTempBoundsFromPressure(DATA['🫧']['🎈']);
    if (DATA['🧮']['🧮🌡️'] < T_low_K || DATA['🧮']['🧮🌡️'] > T_high_K) {
        COMPUTE._lastCycleRef = { albedo: DATA['🪩']['🍰🪩📿'], vapor: DATA['💧']['🍰🫧💧'] };
        return { changed: false };
    }
    const changed = Math.abs(DATA['🪩']['🍰🪩📿'] - COMPUTE._lastCycleRef.albedo) > CONFIG_COMPUTE.cycleTolAlbedo
        || Math.abs(DATA['💧']['🍰🫧💧'] - COMPUTE._lastCycleRef.vapor) > CONFIG_COMPUTE.cycleTolVapor;
    COMPUTE._lastCycleRef = { albedo: DATA['🪩']['🍰🪩📿'], vapor: DATA['💧']['🍰🫧💧'] };
    return { changed };
}

// ============================================================================
// computeRadiativeTransfer() — Radiatif seul. À appeler après initForConfig() et cycleDeLeau(true).
// 🧮🔄🌊 = cycle eau (0=après init, 1+=après crossing 0°C ou T_boil). Lu/écrit dans DATA.
// 🧮🔄☀️ = cycle radiatif (nombre de crossings). Crossing 0°C/T_boil géré en interne.
// Sans appel : rejet (utiliser simulateRadiativeTransfer() pour le calcul principal — chemin sans anim).
// ============================================================================
function dropLastStepSnapshot(DATA) {
    const p = DATA['🧮']['previous'];
    if (p.length) p[p.length - 1].data_snapshot = null;
}

/** Un pas « CycleEau » (eau / albédo à T fixe) : trace de convergence + callback, puis snapshot libéré. */
function cycleEauStep(callback, albedoIter) {
    const DATA = window.DATA;
    const payload = {
        innerIter: null,
        albedoIter: albedoIter,
        waterIter: DATA['🧮']['🧮🔄🌊'],
        phase: 'CycleEau',
        data_snapshot: {
            '🧮': { '🧮🌡️': DATA['🧮']['🧮🌡️'] },
            '🫧': JSON.parse(JSON.stringify(DATA['🫧'])),
            '💧': JSON.parse(JSON.stringify(DATA['💧'])),
            '🪩': JSON.parse(JSON.stringify(DATA['🪩'])),
            '⚖️': JSON.parse(JSON.stringify(DATA['⚖️'])),
            '🌊': JSON.parse(JSON.stringify(DATA['🌊']))
        }
    };
    callback('convergenceStep', payload);
    dropLastStepSnapshot(DATA);
}

/** Journal fichier des diagnostics (drapeaux CONFIG_COMPUTE.log*) : console + miroir hôte. */
// Respirations : entre deux étapes lourdes du fil principal (eau et albédo, transfert, capacités), le moteur rend la main au navigateur
// le temps d'une tâche : la page peint, Stop répond, l'hôte compte. MessageChannel, ni requestAnimationFrame (gelé dans un onglet ou
// une iframe cachés : le calcul s'arrêterait) ni setTimeout (bridé à 1 s par respiration hors de l'onglet actif). Chaque respiration
// émet 'respiration' { n, cycle, phase, etape, T_C } au callback du calcul : n compte les respirations du calcul, cycle les pas
// radiatifs (🧮🔄☀️), phase 'Init' avant le premier pas.
const canalRespiration = new MessageChannel();
const respirationsEnAttente = [];
canalRespiration.port1.onmessage = function () { respirationsEnAttente.shift()(); };
let respirationN = 0;
function respirer(callback, phase, etape) {
    const DATA = window.DATA;
    respirationN++;
    callback('respiration', { n: respirationN, cycle: DATA['🧮']['🧮🔄☀️'], phase: phase, etape: etape,
        T_C: DATA['🧮']['🧮🌡️'] - window.CONST.KELVIN_TO_CELSIUS });
    return new Promise(function (r) { respirationsEnAttente.push(r); canalRespiration.port2.postMessage(0); });
}

// ─── JOURNAL DU CALCUL (convergence/journal.js) : les résultats en clair des étapes, lus dans DATA ; rien n'y est écrit. ───
let transfertsN = 0;   // transferts spectraux de transfertStratoStable depuis le chargement (une étape en lit l'écart)
/** « vapeur · nuages · glace · albédo » de l'état courant. */
function texteEauAlbedo() {
    const D = window.DATA, J = window.JOURNAL;
    return 'vapeur ' + J.nb(D['💧']['🍰🫧💧'] * D['🫧']['🧪'] / window.CONST.M_H2O * 100, 2) + ' % · nuages ' + J.nb(D['🪩']['🍰🪩⛅'] * 100, 0)
        + ' % du ciel · glace ' + J.nb(D['🪩']['🍰🪩🧊'] * 100, 1) + ' % de la surface · albédo ' + J.nb(D['🪩']['🍰🪩📿'] * 100, 2) + ' %';
}
/** « absorbé + intérieur + océan − émis = Δ » [W/m²] de l'état courant (🧲). */
function texteBilan() {
    const F = window.DATA['🧲'], J = window.JOURNAL;
    return 'Soleil absorbé ' + J.nb(F['🧲☀️🔽'], 2) + ' + intérieur ' + J.nb(F['🧲🌕🔽'], 3) + ' + océan profond ' + J.signe(F['🧲🌊🔽'], 3)
        + ' − rayonné vers l\'espace ' + J.nb(F['🧲🌈🔼'], 2) + ' = ' + J.signe(F['🔺🧲'], 3) + ' W/m²';
}
/** Ce que le bilan Δ [W/m²] demande, à la tolérance du clic. */
function texteSens(delta, tol) {
    return Math.abs(delta) <= tol ? 'équilibre' : (delta > 0 ? 'la planète garde de l\'énergie : plus chaud' : 'la planète perd de l\'énergie : plus froid');
}
function celsius(T_K) { return window.JOURNAL.nb(T_K - window.CONST.KELVIN_TO_CELSIUS, 2) + ' °C'; }

function logDiag(flag, msg) {
    console.log(msg);
    window.debugMirrorConfigLogToFile(flag, msg);
}

// État d'entrée des évaluations d'un clic (B3a). Une évaluation écrit l'eau, l'albédo, la stratosphère, la composition, les calottes
// du pas et la forêt ; partie de l'état laissé par l'évaluation précédente, elle rendait un Δ qui dépendait du chemin du solveur (à T̄
// fixé, Δ variait de 0,2 à 15 W/m² selon l'ordre des évaluations). Chaque évaluation repart donc de l'état posé à la fin de l'Init
// (figerEtatEval) : Δ(T̄) est une fonction de T̄ seule, la condition pour que l'encadrement d'une racine ait un sens. Le bilan méridien
// part, lui, de sa graine du clic (MERIDIEN.figerGraine).
const CLES_ETAT_EVAL = ['🫧', '💧', '🪩', '🪩🍰', '⚖️', '🗻', '🌊', '🧲'];
let etatEval = null;
function figerEtatEval() {
    const DATA = window.DATA;
    etatEval = Object.fromEntries(CLES_ETAT_EVAL.map((c) => [c, structuredClone(DATA[c])]));
}
function libererEtatEval() { etatEval = null; }
function restaurerEtatEval() {
    const DATA = window.DATA;
    for (const c of CLES_ETAT_EVAL) DATA[c] = structuredClone(etatEval[c]);
    window.MERIDIEN.poserGraine();   // les écarts de zone que lit la colonne nuageuse, avant le bilan méridien
}

/**
 * Une évaluation du solveur à T̄ = 🧮🌡️ : eau et albédo (bilan méridien parti de la graine du clic), transfert à stratosphère stable,
 * puis flux et Δ (🔺🧲) d'un même état méridien. Renvoie le résultat spectral, null si le calcul est interrompu.
 * Exposée (CONVERGE.evaluerBilan) pour les sondes : la même chaîne que la boucle de convergence.
 */
async function evaluerBilan(callback) {
    const DATA = window.DATA;
    const CONST = window.CONST;
    const CONFIG_COMPUTE = window.CONFIG_COMPUTE;
    restaurerEtatEval();   // l'état d'entrée du clic (figerEtatEval) : Δ ne dépend que de T̄
    // Résolution spectrale fixe : tirée du Δ de l'évaluation précédente, elle déplaçait l'OLR de ±1 W/m² (±0,5 K sur 📱) selon le chemin.
    DATA['🧮']['🔬🌈'] = CONFIG_COMPUTE.maxSpectralBinsConvergence;
    const J = window.JOURNAL;
    J.ouvrir('Eau, nuages, glace et albédo (bilan par latitude)');
    // Eau puis albédo, une fois : calculateAlbedo est la SEULE résolution méridienne de l'évaluation (MERIDIEN.resoudre) ; le solaire
    // absorbé, l'OLR (écarts de zone, MERIDIEN.ecarts) et les calottes du pas lisent tous cet état (B3a). Plusieurs cycles eau/albédo
    // par évaluation en faisaient autant de résolutions, d'entrées différentes : Δ(T̄) dépendait du nombre de cycles.
    window.H2O.calculateH2OParameters();
    // Hauteur de l'atmosphère (📏🫧🧿, 📏🫧🛩) depuis T courante, APRÈS la vapeur : le sommet de la grille suit la colonne totale
    // (ATM.calculateAtmosphereProperties) ; même grille verticale à même T en cold/warm start.
    window.ATM.updateAtmosphereHeightFromCurrentT();
    window.ALBEDO.calculateAlbedo();
    J.fermer(texteEauAlbedo());
    await respirer(callback, DATA['🧮']['🧮⚧'], 'albédo');
    if (CONFIG_COMPUTE.logEdsDiagnostic) logDiag('logEdsDiagnostic', '[cycle] radiatif @' + (DATA['🧮']['🧮🌡️'] - CONST.KELVIN_TO_CELSIUS).toFixed(1) + '°C CO₂=' + DATA['⚖️']['⚖️🏭'].toExponential(2) + 'kg');
    cycleEauStep(callback, DATA['🧮']['🧮🔄🪩']);
    J.ouvrir('Transfert infrarouge, la stratosphère à son équilibre radiatif');
    const transfertsAvant = transfertsN;
    await transfertStratoStable();
    const spectral_result = window.RADIATIVE.getSpectralResultFromDATA();
    J.fermer((transfertsN - transfertsAvant) + ' transferts spectraux · ' + J.nb(spectral_result.total_flux, 2) + ' W/m² rayonnés vers l\'espace');
    await respirer(callback, DATA['🧮']['🧮⚧'], 'transfert');
    // Solaire absorbé à l'albédo du bilan méridien qu'a lu le dernier transfert (transfertStratoStable) : OLR et SW d'un même état
    // méridien, à la même stratosphère d'entrée — Δ est une fonction de T̄.
    DATA['🧲']['🧲☀️🔽'] = DATA['☀️']['🧲☀️🎱'] * (1 - DATA['🪩']['🍰🪩📿']);
    DATA['🧲']['🧲🌕🔽'] = DATA['🌕']['🧲🌕'];
    DATA['🧲']['🧲🌊🔽'] = fluxOceanProfond(DATA['🧮']['🧮🌡️']);
    DATA['🧲']['🧲🌑🔼'] = CONST.STEFAN_BOLTZMANN * Math.pow(DATA['🧮']['🧮🌡️'], 4);
    DATA['🧲']['🧲🌈🔼'] = spectral_result.total_flux;
    DATA['🧲']['🧲🪩🔼'] = DATA['☀️']['🧲☀️🎱'] * DATA['🪩']['🍰🪩📿'];
    // 🔺🧲 = entrant − sortant ; équilibre ⇒ ≈ 0. Si |🔺🧲| > tol mais converged, vérifier tol ou état affiché (doc §2.1).
    DATA['🧲']['🔺🧲'] = DATA['🧲']['🧲☀️🔽'] + DATA['🧲']['🧲🌕🔽'] + DATA['🧲']['🧲🌊🔽'] - DATA['🧲']['🧲🌈🔼'];
    J.noter('Bilan au sommet de l\'atmosphère', texteBilan());
    return spectral_result;
}

/**
 * Racine encadrée à la précision du clic : une évaluation de la trace à moins de precisionK [K] de T [K], de Δ opposé, et l'encadrement
 * stable (le côté chaud perd de l'énergie, dΔ/dT̄ < 0). La dichotomie sur une fonction qui saute par-dessus zéro converge en T̄, pas en
 * Δ : à la précision sur T (precisionRacineK), T̄ est l'équilibre (le bord de glace posé sur une limite de bande, North 1975).
 */
function racineEncadree(T, d, precisionK) {
    const Tr = window._convergenceOscTrace, K = window.CONST.KELVIN_TO_CELSIUS;
    return Tr.t.some((tC, j) => Math.abs(T - (tC + K)) <= precisionK && d * Tr.d[j] < 0 && (T - (tC + K)) * d < 0);
}

/**
 * Précision sur T̄ de l'arrêt par encadrement [K] : max(📜🧲🔬, MERIDIEN.TOLERANCE_K). Chaque Δ(T̄) contient un point fixe méridien
 * (glace ↔ gradient) résolu à TOLERANCE_K près sur T₂ : sous cet écart, deux T̄ ne se distinguent plus par leur état, et un crochet plus
 * serré ne fait que redécouper le même saut de Δ (critère d'arrêt d'une dichotomie |T̄_haut − T̄_bas| < ε, ε borné par la résolution
 * du calcul imbriqué). La tolérance en flux (|Δ| ≤ 🧲🔬) reste celle de l'époque.
 */
function precisionRacineK() {
    return Math.max(window.DATA['📜']['🧲🔬'], window.MERIDIEN.TOLERANCE_K);
}

/** Message du crash d'un calcul sans équilibre : statut, dernier état évalué, état méridien, trace (T, Δ) des dernières évaluations. */
function diagnosticSansEquilibre() {
    const DATA = window.DATA, K = window.CONST.KELVIN_TO_CELSIUS, md = window._hystDiag.meridien, Tr = window._convergenceOscTrace;
    return '[computeRadiativeTransfer] ' + DATA['📅']['📅'] + ' : pas d\'équilibre (' + DATA['🧮']['🧮🛑'] + ') après '
        + DATA['🧮']['🧮🔄☀️'] + ' évaluations — dernier état T̄ = ' + (DATA['🧮']['🧮🌡️'] - K).toFixed(3) + ' °C, Δ = '
        + DATA['🧲']['🔺🧲'].toFixed(4) + ' W/m² (tolérance ' + DATA['🧮']['🧲🔬'].toFixed(4) + '), crochet ['
        + (DATA['🧮']['🧮🌡️🔽'] - K).toFixed(3) + ', ' + (DATA['🧮']['🧮🌡️🔼'] - K).toFixed(3) + '] °C ; méridien ' + md.arret
        + ' (|G − T₂| = ' + md.saut.toFixed(4) + ' K, T₂ = ' + DATA['🧮']['🌡️🎱'].toFixed(3) + ' K) ; trace (T °C, Δ) : '
        + Tr.t.map((t, i) => t.toFixed(3) + '/' + Tr.d[i].toFixed(3)).join(' ');
}

/**
 * Message du crash d'un état final sur une discontinuité de Δ(T̄) (B3b) : la racine est encadrée à la précision du clic (racineEncadree)
 * mais |Δ| > tolérance des deux côtés — Δ change de signe sans zéro. Les deux côtés sont nommés : T̄, Δ, T₂ et arrêt méridien de chacun.
 * Statut 🧮🛑 : 'bistable' quand les deux côtés sont des états méridiens résolus (deux branches, le bord de glace saute d'une bande à
 * l'autre, North 1975) ; 'saut' quand le côté B est un point fixe méridien sans solution (|G − T₂| > MERIDIEN.TOLERANCE_K).
 */
function diagnosticBistable(T, d) {
    const DATA = window.DATA, K = window.CONST.KELVIN_TO_CELSIUS, md = window._hystDiag.meridien, Tr = window._convergenceOscTrace, pK = precisionRacineK();
    const j = Tr.t.findIndex((tC, i) => Math.abs(T - (tC + K)) <= pK && d * Tr.d[i] < 0 && (T - (tC + K)) * d < 0);
    DATA['🧮']['🧮🛑'] = Tr.a[j] === 'saut' && Tr.s[j] > window.MERIDIEN.TOLERANCE_K ? 'saut' : 'bistable';
    return diagnosticSansEquilibre() + ' — côté A (état final) : T̄ = ' + (T - K).toFixed(4) + ' °C, Δ = ' + d.toFixed(4) + ' W/m², T₂ = '
        + DATA['🧮']['🌡️🎱'].toFixed(3) + ' K, méridien ' + md.arret + ' ' + md.saut.toFixed(4) + ' K ; côté B : T̄ = ' + Tr.t[j].toFixed(4)
        + ' °C, Δ = ' + Tr.d[j].toFixed(4) + ' W/m², T₂ = ' + Tr.x[j].toFixed(3) + ' K, méridien ' + Tr.a[j] + ' ' + Tr.s[j].toFixed(4) + ' K'
        + ' ; saut de Δ ' + (d - Tr.d[j]).toFixed(4) + ' W/m² sur ' + (T - K - Tr.t[j]).toFixed(4) + ' K (précision ' + pK + ' K)';
}

/**
 * Convergence radiative depuis l'état préparé par initForConfig (🧮🔄🌊 = 0, previous = []).
 * Contrôle 🎯 (pas une source du calcul) : Sherwood et al. 2020, Rev. Geophys. 58:e2019RG000678 ; Loeb et al. 2021, Geophys. Res. Lett. 48:e2021GL093047 — doc/equation.html#eq-equilibre-sommet-atmosphere
 * @param {function(string, object)} callback - reçoit 'convergenceStep', 'cycleCalcul' et 'respiration' (respirer)
 */
async function computeRadiativeTransfer(callback) {
    const DATA = window.DATA;
    const CONST = window.CONST;
    const CONFIG_COMPUTE = window.CONFIG_COMPUTE;
    const H2O = window.H2O;
    const apiDbg = window.UI_STATE.debugAPI;
    if (apiDbg) console.groupCollapsed('[API_BILAN] computeRadiativeTransfer epoch=', DATA['📜']['🗿']);
    try {
    if (window.ABORT_COMPUTE) return null;
    callback('convergenceStart', null);
    respirationN = 0;
    const J = window.JOURNAL;
    J.ouvrir('État de départ');
    await respirer(callback, 'Init', 'départ');   // le compteur s'affiche avant le premier transfert (tables spectrales à froid : ~10 s)
    dernierPointRecherche = null;
    window.MERIDIEN.figerGraine();   // chaque bilan méridien du clic part de l'état porté (physics/meridien.js)
    window._hystDiag.strato = [];   // arrêts de la stratosphère au bord d'un saut pendant ce clic (transfertStratoStable)
    window._convergenceOscTrace = { t: [], d: [], a: [], s: [], x: [] };
    const maxWaterPass = 5;
    DATA['🧮']['🧮🔄🪩'] = 0;
    // Intérieur amené à la date courante (bilan d'énergie, geology/interieur.js). Fondu : la surface EST le
    // magma — la T de départ est celle de l'intérieur, et le flux intérieur sortira du radiatif de l'init.
    J.ouvrir('Intérieur de la Terre, amené à cette date');
    await window.INTERIEUR.avancer(async function (T_K) {
        const net = await olrNetA(T_K);
        await respirer(callback, 'Init', 'intérieur');
        return net;
    });
    if (window.INTERIEUR.estFondu()) {
        const Tm = DATA['🌕']['🌡️🌕'];
        DATA['🧮']['🧮🌡️'] = Tm; DATA['🧮']['🧮🌡️⏮'] = Tm; DATA['🧮']['🧮🌡️🚩'] = Tm;
    }
    J.fermer(window.INTERIEUR.estFondu() ? 'surface en fusion à ' + celsius(DATA['🌕']['🌡️🌕']) : 'flux de chaleur ' + J.nb(DATA['🌕']['🧲🌕'], 3) + ' W/m²');
    J.ouvrir('Cycle de l\'eau : vapeur, nuages, glace, albédo, jusqu\'à ce qu\'ils ne bougent plus');
    let passesEau = 0;

    // Spin-up climatologique : cycles et refs confirmés en config (majuscules). Poids = ratio clampé [0,1].
    const spinupWeightAtm = Math.max(0, Math.min(1, DATA['⚖️']['⚖️🫧'] / CONFIG_COMPUTE.climateSpinupAtmMassRefKg));
    const spinupWeightWater = Math.max(0, Math.min(1, DATA['⚖️']['⚖️💧'] / CONFIG_COMPUTE.climateSpinupWaterMassRefKg));
    const climateSpinupCyclesEffective = Math.max(0, Math.round(CONFIG_COMPUTE.climateSpinupCycles * spinupWeightAtm * spinupWeightWater));
    if (apiDbg) console.log('[API_BILAN] pré-radiatif', 'spinupEff=' + climateSpinupCyclesEffective, 'maxRadiatifIters=' + CONFIG_COMPUTE.maxRadiatifIters);
    if (climateSpinupCyclesEffective > 0) {
        const phasePrevSpinup = DATA['🧮']['🧮⚧'];
        DATA['🧮']['🧮⚧'] = 'Search';
        for (let w = 0; w < climateSpinupCyclesEffective; w++) {
            const resSpinup = await window.CONVERGE.cycleDeLeau();
            passesEau++;
            await respirer(callback, 'Init', 'eau');
            if (CONFIG_COMPUTE.logEdsDiagnostic) logDiag('logEdsDiagnostic', '[spinup] CycleEau #' + (w + 1) + ' @' + (DATA['🧮']['🧮🌡️'] - CONST.KELVIN_TO_CELSIUS).toFixed(1) + '°C');
            cycleEauStep(callback, w);
            if (!resSpinup.changed) break;
            if (window.ABORT_COMPUTE) return null;
        }
        DATA['🧮']['🧮⚧'] = phasePrevSpinup;
    } else {
        for (let w = 0; w < CONFIG_COMPUTE.maxWaterAlbedoCyclesAtInit; w++) {
            const resInit = await window.CONVERGE.cycleDeLeau();
            passesEau++;
            await respirer(callback, 'Init', 'eau');
            if (CONFIG_COMPUTE.logEdsDiagnostic) logDiag('logEdsDiagnostic', '[cycle] Init @' + (DATA['🧮']['🧮🌡️'] - CONST.KELVIN_TO_CELSIUS).toFixed(1) + '°C');
            cycleEauStep(callback, w);
            if (!resInit.changed) break;
            if (window.ABORT_COMPUTE) return null;
        }
    }

    // Même grille verticale qu’aux pas Search (v1.2.47) ; vapeur C–C à T courante sans branche Init
    // (les cycles ci‑dessus peuvent laisser 🍰🫧💧≈0 : itération Init/précip ou précip feedback × 🔺⏳ long).
    J.fermer(passesEau + (passesEau > 1 ? ' passes · ' : ' passe · ') + texteEauAlbedo());
    window.CALOTTES.predire();   // calottes du clic : prédicteur au climat du départ, figé dès cet état résolu (physics/calottes.js)
    J.noter('Calottes de glace', 'prédites au climat du départ, sur la durée du clic');
    J.ouvrir('Eau, nuages, glace et albédo (bilan par latitude)');
    const phaseBeforeFirstFlux = DATA['🧮']['🧮⚧'];
    DATA['🧮']['🧮⚧'] = 'Search';
    H2O._lastH2OParamsCache = null;
    H2O.calculateH2OParameters();
    window.ATM.updateAtmosphereHeightFromCurrentT();   // après la vapeur (sommet de la grille sur la colonne totale)
    window.ALBEDO.calculateAlbedo();
    DATA['🧮']['🧮⚧'] = phaseBeforeFirstFlux;
    J.fermer(texteEauAlbedo());
    await respirer(callback, 'Init', 'albédo');
    J.ouvrir('Stratosphère amenée à son équilibre radiatif');
    const transfertsInit = transfertsN;

    // Stratosphère : la graine grise de peau (calculateT0) n'est pas son équilibre ; le premier Δ la veut à l'équilibre sous l'état de
    // départ (transfertStratoStable, à la tolérance), l'albédo avec elle (sa colonne nuageuse lit la tropopause — doc/CONSTATS.md C32).
    await transfertStratoStable();
    if (window.ABORT_COMPUTE) { DATA['🧮']['🧮🛑'] = 'abort'; return null; }
    J.fermer((transfertsN - transfertsInit) + ' transferts spectraux');
    await respirer(callback, 'Init', 'stratosphère');
    J.ouvrir('Albédo sous cette stratosphère');
    window.ALBEDO.calculateAlbedo();
    J.fermer(texteEauAlbedo());
    await respirer(callback, 'Init', 'albédo');
    // Intérieur fondu : son flux est fermé sur l'OLR de l'Init (ci-dessous), et la première évaluation doit le redonner (☯ = 0 :
    // Δ ≤ tolérance ou crash). L'OLR du dernier transfert de transfertStratoStable est celui de l'état méridien du PREMIER
    // calculateAlbedo ; le second (lu par chaque évaluation, figerEtatEval) en change la graine T₂, les fractions de nuages par zone
    // et la stabilité Δ des zones de Held : à ~400 000 W/m² (atmosphère de vapeur, 🔥), 0,5 % d'OLR = 2 000 W/m² > tolérance.
    // L'Init lit donc l'OLR de l'opérateur des évaluations (evaluerBilan), parti de l'état que celles-ci figent, puis le rend.
    if (window.INTERIEUR.estFondu()) {
        J.ouvrir('Rayonnement de la surface en fusion');
        figerEtatEval();
        await evaluerBilan(callback);
        restaurerEtatEval();
        J.fermer('le flux de l\'intérieur est ce que la surface perd vers l\'espace, moins ce que le Soleil apporte');
    }
    const flux_solaire_absorbe_init = DATA['☀️']['🧲☀️🎱'] * (1 - DATA['🪩']['🍰🪩📿']);
    const spectral_result_init = window.RADIATIVE.getSpectralResultFromDATA();
    // Intérieur fondu : ce qu'il perd est ce qui part vers l'espace moins ce que le Soleil apporte (surface = magma).
    if (window.INTERIEUR.estFondu()) {
        DATA['🌕']['🧲🌕'] = spectral_result_init.total_flux - flux_solaire_absorbe_init;
        DATA['🌕']['🔋🌕'] = DATA['🌕']['🧲🌕'] * 4 * Math.PI * Math.pow(DATA['📜']['📐'] * 1000, 2);
    }
    const flux_entrant_init = flux_solaire_absorbe_init + DATA['🌕']['🧲🌕'] + fluxOceanProfond(DATA['🧮']['🧮🌡️']);
    // Avertissement mémoire (une fois par session) : pas de garantie cross‑machine, informer si grosse grille
    if (!window._spectralMemoryWarned) {
        const bins = spectral_result_init.lambda_range.length;
        const layers = spectral_result_init.z_range.length;
        const estMB = (bins * layers * 5 * 8) / 1e6;
        if (estMB > 25) {
            console.warn('⚠️ Grille spectrale ~' + estMB.toFixed(0) + ' MB (bins=' + bins + ', couches=' + layers + '). Sur machine peu RAM ou crash (Brave code 5), réduire CONFIG_COMPUTE.maxSpectralBinsConvergence (ex. 50).');
            window._spectralMemoryWarned = true;
        }
    }
    // Équilibre radiatif (sommet de l'atmosphère) :
    // - flux_entrant = solaire absorbé + géothermique (ce que la planète reçoit).
    // - flux_sortant_effectif = intégrale du spectre d'émission réel au sommet = aire sous la courbe "réelle"
    //   (ce qui s'échappe vers l'espace ; 🧲🌈🔼 = total_flux du transfert radiatif).
    // - À l'équilibre : flux_entrant = flux_sortant_effectif ⇒ Δ = 0.
    // La surface émet σT⁴ (corps noir à T) ; l'atmosphère absorbe une partie → ce qui sort au sommet
    // (aire sous la courbe réelle) est < σT⁴. Donc "aire courbe Planck T" ≠ "aire courbe réelle" en général ;
    // le delta est bien (flux_entrant − aire courbe réelle), pas la différence entre deux aires spectrales.
    const flux_sortant_effectif_init = spectral_result_init.total_flux;
    const delta_equilibre_init = flux_entrant_init - flux_sortant_effectif_init;
    if (!Number.isFinite(flux_entrant_init) || !Number.isFinite(flux_sortant_effectif_init) || !Number.isFinite(delta_equilibre_init)) {
        throw new Error('[computeRadiativeTransfer] Init: flux TOA non fini — entrant=' + flux_entrant_init
            + ' sortant_olr=' + flux_sortant_effectif_init + ' 🧮🌡️=' + DATA['🧮']['🧮🌡️']
            + ' (spectral/physique, pas le pas Search)');
    }
    // DATA['🧮']['🔬🌈'] et DATA['🧮']['🔬🫧'] déjà mis à jour par calculateFluxForT0
    DATA['🧲']['🧲☀️🔽'] = flux_solaire_absorbe_init;
    DATA['🧲']['🧲🌕🔽'] = DATA['🌕']['🧲🌕'];
    DATA['🧲']['🧲🌊🔽'] = fluxOceanProfond(DATA['🧮']['🧮🌡️']);
    DATA['🧲']['🧲🌑🔼'] = CONST.STEFAN_BOLTZMANN * Math.pow(DATA['🧮']['🧮🌡️'], 4);
    DATA['🧲']['🧲🌈🔼'] = flux_sortant_effectif_init;
    DATA['🧲']['🧲🪩🔼'] = DATA['☀️']['🧲☀️🎱'] * DATA['🪩']['🍰🪩📿'];
    // À l'équilibre TOA : flux_entrant = flux_sortant ⇒ 🔺🧲 ≈ 0 ; sinon 🧲🌈🔼 (OLR) ou flux solaire incohérent. Voir doc/API/SENS_CONVERGENCE_ET_VALEURS.md §2.1.
    DATA['🧲']['🔺🧲'] = delta_equilibre_init;
    if (CONFIG_COMPUTE.logEdsDiagnostic) logDiag('logEdsDiagnostic', '[Init] OLR=' + flux_sortant_effectif_init.toFixed(2) + ' Δ=' + delta_equilibre_init.toFixed(2));
    DATA['📛'] = buildEdsBreakdown(DATA['📊'].eds_breakdown);
    window.H2O.calculateH2OGreenhouseForcing();
    DATA['🧮']['🧲🔬'] = computeToleranceWm2(penteDePlanck(flux_sortant_effectif_init), DATA['📜']['🧲🔬']);
    J.noter('Premier bilan au sommet de l\'atmosphère', texteBilan() + ' · tolérance ' + J.nb(DATA['🧮']['🧲🔬'], 3) + ' W/m²');
    J.fermer(celsius(DATA['🧮']['🧮🌡️']) + ' · ' + texteSens(delta_equilibre_init, DATA['🧮']['🧲🔬']));
    J.ouvrir('Recherche de la température d\'équilibre');
    let evaluationsN = 0;

    DATA['🧮']['🧮☯'] = Math.sign(delta_equilibre_init);
    DATA['🧮']['🧮⚧'] = 'Search';
    DATA['🧮']['🧮🔄☀️'] = 0;
    const dT_first_after_init = computeSearchIncrement();
    // v1.2.88 : cap 1er pas Search (firstSearchStepCapK) supprimé — patch historique SB linéarisé, obsolète.
    // v1.2.84 : pas d'updateConvergenceBounds ici (revert v1.2.80). Bornes posées par la boucle Search lignes 815-823.
    DATA['🧮']['🧮🌡️⏮'] = DATA['🧮']['🧮🌡️'];
    DATA['🧮']['🧲🔺⏮'] = delta_equilibre_init;
    DATA['🧮']['🧮🛑'] = ''; // Réinit pour que le snapshot Init n'affiche pas l'ancien 'converged'

    const incInit = dT_first_after_init;
    const T_init_K = DATA['🧮']['🧮🌡️'];
    const initPayload = {
        innerIter: -1,
        albedoIter: 0,
        waterIter: 0,
        phase: 'Init',
        temperature_K: T_init_K,
        temperature_C: T_init_K - CONST.KELVIN_TO_CELSIUS,
        delta_equilibre: delta_equilibre_init,
        albedo: DATA['🪩']['🍰🪩📿'],
        yinYang: Math.sign(delta_equilibre_init),
        next_T_C: T_init_K + incInit - CONST.KELVIN_TO_CELSIUS,
        data_snapshot: {
            '🧮': (() => { const d = { ...DATA['🧮'] }; delete d.previous; return JSON.parse(JSON.stringify(d)); })(),
            '🧲': JSON.parse(JSON.stringify(DATA['🧲'])),
            '🫧': JSON.parse(JSON.stringify(DATA['🫧'])),
            '🪩': JSON.parse(JSON.stringify(DATA['🪩'])),
            '📛': snapshotEdsForConvergence()
        }
    };
    callback('convergenceStep', initPayload);
    dropLastStepSnapshot(DATA);
    if (CONFIG_COMPUTE.logEdsDiagnostic) logDiag('logEdsDiagnostic', '[Init] ' + (delta_equilibre_init < 0 ? 'trop de sortie → refroidir' : (delta_equilibre_init > 0 ? 'pas assez de sortie → réchauffer' : 'équilibre')));
    DATA['🧮']['🧮🌡️'] = T_init_K + incInit;
    DATA['🧮']['🧮🔄🪩']++; // Cycle eau s'incrémente à Init (premier cycle après = 1)
    callback('convergenceRefresh', null);

    const maxInnerIters = CONFIG_COMPUTE.maxRadiatifIters;
    let innerConverged = false;
    DATA['🧮']['🧮🛑'] = null;
    let dichoSameDirCount = 0;
    let lastDichoSign = 0;
    let T_evalue;   // [K] température du dernier état évalué (eau, albédo, calottes, flux, Δ) : 🧮🌡️ s'en écarte dès le pas suivant
    // Évaluation précédente (T, Δ) — l'Init d'abord — et pente du bilan qu'elles mesurent (computeToleranceWm2). Une évaluation à la
    // même T que la précédente ne mesure rien : la pente reste celle d'avant.
    let evalPrec = { T: DATA['🧮']['🧮🌡️⏮'], d: DATA['🧮']['🧲🔺⏮'] };
    let penteBilan = penteDePlanck(DATA['🧲']['🧲🌈🔼']);
    DATA['🧮']['🧮🌡️Hist'] = [];
    figerEtatEval();   // l'état d'entrée de chaque évaluation de ce clic
    while (DATA['🧮']['🧮🔄☀️'] < maxInnerIters && !innerConverged) {
        if (apiDbg) console.log('[API_BILAN] radiatif step', DATA['🧮']['🧮🔄☀️'], 'phase', DATA['🧮']['🧮⚧'], 'T_C', (DATA['🧮']['🧮🌡️'] - CONST.KELVIN_TO_CELSIUS).toFixed(2), 'Δ', DATA['🧲']['🔺🧲'].toFixed(4));
        if (window.ABORT_COMPUTE) { DATA['🧮']['🧮🛑'] = 'abort'; return null; }
        evaluationsN++;
        J.ouvrir('Évaluation ' + evaluationsN + ' à ' + celsius(DATA['🧮']['🧮🌡️'])
            + (DATA['🧮']['🧮⚧'] === 'Dicho' ? ' (l\'équilibre est encadré entre ' + celsius(DATA['🧮']['🧮🌡️🔽']) + ' et ' + celsius(DATA['🧮']['🧮🌡️🔼']) + ')' : ''));
        const spectral_result = await evaluerBilan(callback);
        if (spectral_result === null) return null;   // interrompu (🧮🛑 = 'abort')
        T_evalue = DATA['🧮']['🧮🌡️'];
        if (T_evalue !== evalPrec.T) {
            penteBilan = Math.min(penteDePlanck(DATA['🧲']['🧲🌈🔼']), Math.abs((DATA['🧲']['🔺🧲'] - evalPrec.d) / (T_evalue - evalPrec.T)));
        }
        evalPrec = { T: T_evalue, d: DATA['🧲']['🔺🧲'] };
        DATA['🧮']['🧲🔬'] = computeToleranceWm2(penteBilan, DATA['📜']['🧲🔬']);
        J.fermer('bilan ' + J.signe(DATA['🧲']['🔺🧲'], 3) + ' W/m² pour une tolérance de ' + J.nb(DATA['🧮']['🧲🔬'], 3) + ' · ' + texteSens(DATA['🧲']['🔺🧲'], DATA['🧮']['🧲🔬']));
        const b = DATA['📊'] && DATA['📊'].eds_breakdown;
        DATA['📛'] = buildEdsBreakdown(b);
        if (DATA['📛']) window.H2O.calculateH2OGreenhouseForcing();
        // Phase AVANT mise à jour : pour affichage cohérent (phase utilisée pour le pas précédent)
        const phaseAtInput = DATA['🧮']['🧮⚧'];

        // Dicho : encadrer Δ=0. Δ=flux_entrant-flux_sortant : Δ>0→réchauffer(🔽=T), Δ<0→refroidir(🔼=T)
        if (DATA['🧮']['🧮⚧'] === 'Search' && DATA['🧮']['🧮🔄☀️'] > 0) {
            if (DATA['🧲']['🔺🧲'] > 0) {
                DATA['🧮']['🧮🌡️🔽'] = DATA['🧮']['🧮🌡️'];
                if (DATA['🧮']['🧮🌡️🔼'] <= DATA['🧮']['🧮🌡️']) DATA['🧮']['🧮🌡️🔼'] = DATA['🧮']['🧮🌡️'] + 50;
            } else if (DATA['🧲']['🔺🧲'] < 0) {
                DATA['🧮']['🧮🌡️🔼'] = DATA['🧮']['🧮🌡️'];
                if (DATA['🧮']['🧮🌡️🔽'] >= DATA['🧮']['🧮🌡️']) DATA['🧮']['🧮🌡️🔽'] = Math.max(100, DATA['🧮']['🧮🌡️'] - 50);
            }
        }
        // ☯ = ancien signe(Δ). Passage en Dicho quand signe(Δ) change (Δ×☯<0). Affiché ☯ = signe(Δ) actuel (mis à jour en fin de boucle).
        const switchedToDicho = (DATA['🧮']['🧮☯'] !== 0 && DATA['🧲']['🔺🧲'] * DATA['🧮']['🧮☯'] < 0);
        if (switchedToDicho) {
            DATA['🧮']['🧮⚧'] = 'Dicho';
            dichoSameDirCount = 1;
            lastDichoSign = Math.sign(DATA['🧲']['🔺🧲']);
            // Convention 🔽 = min T, 🔼 = max T. Utiliser min/max pour éviter inversion selon sens du pas.
            const T_prev = DATA['🧮']['🧮🌡️⏮'];
            const T_curr = DATA['🧮']['🧮🌡️'];
            DATA['🧮']['🧮🌡️🔽'] = Math.min(T_prev, T_curr);
            DATA['🧮']['🧮🌡️🔼'] = Math.max(T_prev, T_curr);
        }
        DATA['🧮']['🧮🌡️⏮'] = DATA['🧮']['🧮🌡️'];
        if (DATA['🧮']['🧮🔄☀️'] === 0) {
            DATA['🧮']['🧮⚧'] = 'Search';
            dichoSameDirCount = 0;
            lastDichoSign = 0;
        } else if (!switchedToDicho) {
            if (DATA['🧮']['🧮⚧'] === 'Dicho') {
                const signDelta = Math.sign(DATA['🧲']['🔺🧲']);
                if (signDelta === lastDichoSign) dichoSameDirCount++;
                else { dichoSameDirCount = 1; lastDichoSign = signDelta; }
                if (dichoSameDirCount >= 3) {
                    DATA['🧮']['🧮⚧'] = 'Search';
                    DATA['🧮']['🧮☯'] = signDelta;
                    // Hadéen (T>2000K) : expansion réduite (30 K) pour éviter oscillation
                    const expK = (DATA['🧮']['🧮🌡️'] > 2000) ? 30 : 50;
                    if (signDelta > 0) {
                        DATA['🧮']['🧮🌡️🔽'] = DATA['🧮']['🧮🌡️'];
                        DATA['🧮']['🧮🌡️🔼'] = DATA['🧮']['🧮🌡️'] + expK;
                    } else {
                        DATA['🧮']['🧮🌡️🔼'] = DATA['🧮']['🧮🌡️'];
                        DATA['🧮']['🧮🌡️🔽'] = Math.max(100, DATA['🧮']['🧮🌡️'] - expK);
                    }
                    if (CONFIG_COMPUTE.logEdsDiagnostic) {
                        const T_C_exp = DATA['🧮']['🧮🌡️'] - CONST.KELVIN_TO_CELSIUS;
                        const bLowC = DATA['🧮']['🧮🌡️🔽'] - CONST.KELVIN_TO_CELSIUS;
                        const bHighC = DATA['🧮']['🧮🌡️🔼'] - CONST.KELVIN_TO_CELSIUS;
                        const mBe = '[conv-diag] bracket-expand Dicho→Search step=' + DATA['🧮']['🧮🔄☀️'] + ' T=' + T_C_exp.toFixed(2) + '°C Δ=' + DATA['🧲']['🔺🧲'].toFixed(2) + ' signΔ=' + signDelta + ' expK=' + expK + ' → [' + bLowC.toFixed(2) + ', ' + bHighC.toFixed(2) + ']°C';
                        logDiag('logEdsDiagnostic', mBe);
                    }
                    dichoSameDirCount = 0;
                    lastDichoSign = 0;
                }
            } else {
                DATA['🧮']['🧮☯'] = Math.sign(DATA['🧲']['🔺🧲']);
                dichoSameDirCount = 0;
                lastDichoSign = 0;
            }
            if (DATA['🧮']['🧮⚧'] !== 'Dicho') DATA['🧮']['🧮⚧'] = 'Search';
        }

        // ☯=0 en Search ⇒ Math.sign(Δ)=0 ⇒ Δ=0 : équilibre atteint, sinon l'algorithme est incohérent.
        if (DATA['🧮']['🧮⚧'] === 'Search' && DATA['🧮']['🧮☯'] === 0) {
            if (Math.abs(DATA['🧲']['🔺🧲']) > DATA['🧮']['🧲🔬']) {
                const F = DATA['🧲'];
                throw new Error('Crash algo: ☯=0 en phase Search, Δ hors tol. step=' + DATA['🧮']['🧮🔄☀️'] + ' flux_entrant=' + (F['🧲☀️🔽'] + F['🧲🌕🔽']) + ' flux_sortant=' + F['🧲🌈🔼'] + ' 🔺🧲=' + F['🔺🧲'] + ' tol=' + DATA['🧮']['🧲🔬']);
            }
            innerConverged = true;
            DATA['🧮']['🧮🛑'] = 'converged';
        }
        expandBracketIfInvalid();
        if (CONFIG_COMPUTE.logEdsDiagnostic) {
            // 🔽/🔼 n'existent pas encore au 1er pas Search (calculateT0 les efface) : affichés NaN.
            const K = CONST.KELVIN_TO_CELSIUS;
            logDiag('logEdsDiagnostic', '[conv-diag] step=' + DATA['🧮']['🧮🔄☀️'] + ' ⚧=' + DATA['🧮']['🧮⚧'] + ' ☯=' + DATA['🧮']['🧮☯']
                + ' T=' + (DATA['🧮']['🧮🌡️'] - K).toFixed(2) + '°C Δ=' + DATA['🧲']['🔺🧲'].toFixed(2) + ' 🧲📛=' + DATA['📛']['🧲📛'].toFixed(2)
                + ' [🔽=' + (DATA['🧮']['🧮🌡️🔽'] - K).toFixed(2) + ', 🔼=' + (DATA['🧮']['🧮🌡️🔼'] - K).toFixed(2) + ']°C');
        }
        window.CONVERGENCE_DEBUG = { bins: DATA['🧮']['🔬🌈'], step: DATA['🧮']['🧮🔄☀️'], delta: DATA['🧲']['🔺🧲'] };
        callback('convergenceRefresh', null);

        // Prédicteur des calottes convergé (|Δ| ≤ tol) : correcteur — la calotte est intégrée à nouveau au climat interpolé du départ
        // jusqu'à cette température, au prochain état résolu (même T), puis figée ; la recherche repart de là, comme après l'Init.
        // Équilibre à la précision du clic : |Δ| ≤ tol, ou racine encadrée plus serré que cette précision (Δ(T̄) saute par-dessus zéro).
        const equilibre = Math.abs(DATA['🧲']['🔺🧲']) <= DATA['🧮']['🧲🔬'] || racineEncadree(T_evalue, DATA['🧲']['🔺🧲'], precisionRacineK());
        if (equilibre && window.CALOTTES.corriger()) {
            J.noter('Calottes de glace', 'corrigées au climat trouvé : la recherche repart de cette température');
            innerConverged = false;
            DATA['🧮']['🧮🛑'] = null;
            window._convergenceOscTrace = { t: [], d: [], a: [], s: [], x: [] };   // les calottes corrigées font une autre fonction Δ(T̄) : la trace d'avant n'encadre rien
            DATA['🧮']['🧮⚧'] = 'Search';
            DATA['🧮']['🧮☯'] = 0;
            delete DATA['🧮']['🧮🌡️🔽'];
            delete DATA['🧮']['🧮🌡️🔼'];
            dernierPointRecherche = null;
            dichoSameDirCount = 0;
            lastDichoSign = 0;
            DATA['🧮']['🧮🔄☀️']++;
            continue;
        }
        // Arrêt à l'équilibre. Crash-first (B3b) : un état dont le point fixe méridien saute (|G(T₂) − T₂| au-delà de sa tolérance
        // MERIDIEN.TOLERANCE_K : glace, gradient et calottes incohérents ; un « saut » plus petit est un état résolu à cette précision) ou dont la racine n'est qu'encadrée sur un saut de Δ(T̄) (|Δ| > tolérance) n'est pas un équilibre : il n'engage
        // ni date, ni calottes, ni océan profond.
        if (equilibre) {
            if (window._hystDiag.meridien.arret === 'saut' && window._hystDiag.meridien.saut > window.MERIDIEN.TOLERANCE_K) { DATA['🧮']['🧮🛑'] = 'saut'; throw new Error(diagnosticSansEquilibre()); }
            if (Math.abs(DATA['🧲']['🔺🧲']) > DATA['🧮']['🧲🔬']) throw new Error(diagnosticBistable(T_evalue, DATA['🧲']['🔺🧲']));
            innerConverged = true;
            DATA['🧮']['🧮🛑'] = 'converged';
            J.fermer(evaluationsN + (evaluationsN > 1 ? ' évaluations' : ' évaluation') + ' · équilibre à ' + celsius(T_evalue));
            J.ouvrir('État final');
            // Calottes (physics/calottes.js) : le pas qui vient d'être évalué — T, Δ, albédo et 🧮🍰🗻🧊 à la même température —
            // devient l'état porté, daté de maintenant ; le clic suivant part de là. Ici seulement : une sortie sans
            // convergence n'engage rien.
            window.CALOTTES.engager();
            J.noter('Calottes de glace', 'celles de cette température deviennent l\'état porté au clic suivant');
            // Sync DATA['📊'] avec 🔬🌈 : si convergence dès la 1re itération, 📊 peut encore être à 100 bins (init)
            const currentBins = DATA['🧮']['🔬🌈'];
            const actualBins = DATA['📊'].lambda_range.length;
            if (actualBins !== currentBins) {
                await window.calculateFluxForT0();
                await respirer(callback, DATA['🧮']['🧮⚧'], 'résolution');
                const spectral_sync = window.RADIATIVE.getSpectralResultFromDATA();
                DATA['🧲']['🧲🌈🔼'] = spectral_sync.total_flux;
                DATA['🧲']['🔺🧲'] = DATA['🧲']['🧲☀️🔽'] + DATA['🧲']['🧲🌕🔽'] + DATA['🧲']['🧲🌊🔽'] - DATA['🧲']['🧲🌈🔼'];
                DATA['📛'] = buildEdsBreakdown(DATA['📊'].eds_breakdown);
                window.H2O.calculateH2OGreenhouseForcing();
            }
            const maxBins = CONFIG_COMPUTE.maxSpectralBinsConvergence;
            const estMBFinal = (maxBins * DATA['📊'].z_range.length * 5 * 8) / 1e6;
            const skipFinalPassRAM = estMBFinal > CONFIG_COMPUTE.spectralMaxMB;
            if (DATA['🧮']['🔬🌈'] < maxBins && !skipFinalPassRAM) {
                // Passe finale à résolution max pour courbe spectrale et EDS précis
                DATA['🧮']['🔬🌈'] = maxBins;
                J.ouvrir('Transfert à la pleine résolution spectrale');
                await window.calculateFluxForT0();
                J.fermer(maxBins + ' points de spectre');
                await respirer(callback, DATA['🧮']['🧮⚧'], 'passe finale');
                const spectral_final = window.RADIATIVE.getSpectralResultFromDATA();
                DATA['🧲']['🧲🌈🔼'] = spectral_final.total_flux;
                DATA['🧲']['🧲🪩🔼'] = DATA['☀️']['🧲☀️🎱'] * DATA['🪩']['🍰🪩📿'];
                DATA['🧲']['🔺🧲'] = DATA['🧲']['🧲☀️🔽'] + DATA['🧲']['🧲🌕🔽'] + DATA['🧲']['🧲🌊🔽'] - DATA['🧲']['🧲🌈🔼'];
                if (DATA['📊'] && DATA['📊'].eds_breakdown) {
                    DATA['📛'] = buildEdsBreakdown(DATA['📊'].eds_breakdown);
                    if (DATA['📛']) window.H2O.calculateH2OGreenhouseForcing();
                }
            }
            // Capacités radiatives par gaz (🍰🫧❀🌈) : diagnostic lu par les bancs seuls, rien dans le bilan ne les lit ; une fois,
            // à l'état convergé (dans la boucle, ≈ 1,5 s par évaluation : un quart d'un clic paléozoïque).
            J.ouvrir('Capacité de chaque gaz à retenir le rayonnement');
            window.RADIATIVE.calculateRadiativeCapacities();
            J.fermer('diagnostic, hors bilan');
            // ── ATTRIBUTION EDS PAR RETRAIT ──────────────────────────────────────────────
            // Ici et nulle part ailleurs : l'époque est convergée, à sa température finale et à sa
            // résolution spectrale finale. Sept passes de plus, pas quarante.
            // Écrase les 🍰📛❀ / 🧲📛❀ que buildEdsBreakdown vient de poser depuis `sum_blocked`,
            // qui compte les traversées de couches et pas l'effet de serre : il donnait les nuages
            // à 3 % de l'EDS quand le retrait en mesure 37 %. Voir doc/DIAGNOSTIC_ATTRIBUTION_EDS.md.
            if (CONFIG_COMPUTE.edsAttributionByRemoval && DATA['📛']) {
                J.ouvrir('Part de chaque absorbant dans l\'effet de serre (chacun retiré à son tour)');
                const shares = await window.RADIATIVE.computeEdsRemovalShares();
                J.fermer(shares && shares.pct
                    ? 'effet de serre ' + J.nb(DATA['📛']['🧲📛'], 1) + ' W/m² · ' + Object.keys(shares.pct).map((g) => window.CHARS_DESC[g].split(' ')[0] + ' ' + J.nb(shares.pct[g] * 100, 0) + ' %').join(' · ')
                    : 'pas d\'effet de serre à partager');
                await respirer(callback, DATA['🧮']['🧮⚧'], 'attribution');
                if (shares && shares.pct) {
                    const E = DATA['📛']['🧲📛'];
                    DATA['📛']['🍰📛🏭'] = shares.pct['🏭'];
                    DATA['📛']['🍰📛💧'] = shares.pct['💧'];
                    DATA['📛']['🍰📛🐄'] = shares.pct['🐄'];
                    DATA['📛']['🍰📛⛅'] = shares.pct['⛅'];
                    DATA['📛']['🍰📛🍳'] = shares.pct['🍳'];
                    DATA['📛']['🍰📛🛡'] = shares.pct['🛡'];
                    DATA['📛']['🧲📛🏭'] = E * shares.pct['🏭'];
                    DATA['📛']['🧲📛💧'] = E * shares.pct['💧'];
                    DATA['📛']['🧲📛🐄'] = E * shares.pct['🐄'];
                    DATA['📛']['🧲📛⛅'] = E * shares.pct['⛅'];
                    DATA['📛']['🧲📛🍳'] = E * shares.pct['🍳'];
                    DATA['📛']['🧲📛🛡'] = E * shares.pct['🛡'];
                    // 🔺📛💧 (ΔF H₂O) se dérive de 🧲📛💧 : à refaire après l'écrasement.
                    window.H2O.calculateH2OGreenhouseForcing();
                }
            }
            window.CONVERGENCE_DEBUG = { bins: DATA['🧮']['🔬🌈'], step: DATA['🧮']['🧮🔄☀️'], delta: DATA['🧲']['🔺🧲'] };
            // Push état convergé pour cohérence affichage (sinon Arrêt montre Δ final non listé)
            const data_snapshot_conv = {
                '🧮': (() => { const d = { ...DATA['🧮'] }; delete d.previous; return JSON.parse(JSON.stringify(d)); })(),
                '🧲': JSON.parse(JSON.stringify(DATA['🧲'])),
                '🫧': JSON.parse(JSON.stringify(DATA['🫧'])),
                '🪩': JSON.parse(JSON.stringify(DATA['🪩'])),
                '📛': snapshotEdsForConvergence()
            };
            const pushConv = {
                innerIter: DATA['🧮']['🧮🔄☀️'],
                albedoIter: DATA['🧮']['🧮🔄🪩'],
                waterIter: DATA['🧮']['🧮🔄🌊'],
                temperature_K: DATA['🧮']['🧮🌡️'],
                temperature_C: DATA['🧮']['🧮🌡️'] - CONST.KELVIN_TO_CELSIUS,
                delta_equilibre: DATA['🧲']['🔺🧲'],
                phase: DATA['🧮']['🧮⚧'],
                albedo: DATA['🪩']['🍰🪩📿'],
                yinYang: DATA['🧮']['🧮☯'],
                data_snapshot: data_snapshot_conv
            };
            pushConv.next_T_C = DATA['🧮']['🧮🌡️'] - CONST.KELVIN_TO_CELSIUS;
            if (DATA['🧮']['🧮⚧'] === 'Dicho') {
                pushConv.dichoT_low_C = DATA['🧮']['🧮🌡️🔽'] - CONST.KELVIN_TO_CELSIUS;
                pushConv.dichoT_high_C = DATA['🧮']['🧮🌡️🔼'] - CONST.KELVIN_TO_CELSIUS;
            }
            callback('convergenceStep', pushConv);
            dropLastStepSnapshot(DATA);
            logConvergenceT(); // Log unique à la convergence pour régler T° (cible ~15°C)
        }
        if (innerConverged) break;

        // Sauvegarder Δ à l'entrée (avant pas) pour push cohérent : afficher Δ@T_input, pas Δ@T_output
        DATA['🧮']['🧲🔺⏮'] = DATA['🧲']['🔺🧲'];

        // Phase utilisée pour ce pas (avant tout changement) : afficher phase réelle du pas, pas celle du suivant
        const phaseForStep = DATA['🧮']['🧮⚧'];
        // ☯ figé à T_input (avant step) : pour push cohérent, ☯ affiché = ☯@T_input
        const yinYangForPush = DATA['🧮']['🧮☯'];

        // Calculer T_next AVANT de déplacer (pour snapshot cohérent : T, Δ, bounds, next_T)
        // Search : pas linéarisé ; Dicho : milieu du bracket. (La phase est forcément l'une des deux ici.)
        let T_next_K;
        if (DATA['🧮']['🧮⚧'] === 'Search') {
            const increment = computeSearchIncrement();
            const T_curr_S = DATA['🧮']['🧮🌡️'];
            T_next_K = T_curr_S + increment;
            // Garde : Δ>0 ⇒ T augmente, Δ<0 ⇒ T diminue (éviter T_next opposé au sens de Δ)
            if ((DATA['🧲']['🔺🧲'] > 0 && T_next_K < T_curr_S) || (DATA['🧲']['🔺🧲'] < 0 && T_next_K > T_curr_S)) {
                const incAbs = Math.abs(increment);
                T_next_K = DATA['🧲']['🔺🧲'] > 0 ? T_curr_S + incAbs : T_curr_S - incAbs;
            }
            T_next_K = Math.min(T_next_K, CONFIG_COMPUTE.maxSearchT_K);
            DATA['🧮']['🧮🌡️'] = T_next_K;
        } else if (DATA['🧮']['🧮⚧'] === 'Dicho') {
            if (DATA['🧲']['🔺🧲'] > 0 && DATA['🧮']['🧮🌡️'] > DATA['🧮']['🧮🌡️🔽'] && DATA['🧮']['🧮🌡️'] < DATA['🧮']['🧮🌡️🔼'])
                DATA['🧮']['🧮🌡️🔽'] = DATA['🧮']['🧮🌡️'];
            else if (DATA['🧲']['🔺🧲'] < 0 && DATA['🧮']['🧮🌡️'] < DATA['🧮']['🧮🌡️🔼'] && DATA['🧮']['🧮🌡️'] > DATA['🧮']['🧮🌡️🔽'])
                DATA['🧮']['🧮🌡️🔼'] = DATA['🧮']['🧮🌡️'];
            T_next_K = (DATA['🧮']['🧮🌡️🔽'] + DATA['🧮']['🧮🌡️🔼']) / 2;
            // Garde : Δ>0 ⇒ T augmente, Δ<0 ⇒ T diminue (sinon bracket incohérent → forcer Search)
            const T_curr = DATA['🧮']['🧮🌡️'];
            if ((DATA['🧲']['🔺🧲'] > 0 && T_next_K < T_curr) || (DATA['🧲']['🔺🧲'] < 0 && T_next_K > T_curr)) {
                const inc = computeSearchIncrement();
                T_next_K = T_curr + inc;
            }
            DATA['🧮']['🧮🌡️'] = T_next_K;
        } else {
            throw new Error('[computeRadiativeTransfer] phase inattendue avant le pas : ' + DATA['🧮']['🧮⚧']);
        }
        const T_boil = window.H2O.temperatureEbullition();   // océan sous sa propre atmosphère (loi de Dalton) : seuil fixe dans le clic
        const crosses = (DATA['🧮']['🧮🌡️⏮'] < CONST.T0_WATER && T_next_K >= CONST.T0_WATER) || (DATA['🧮']['🧮🌡️⏮'] >= CONST.T0_WATER && T_next_K < CONST.T0_WATER)
            || (DATA['🧮']['🧮🌡️⏮'] < T_boil && T_next_K >= T_boil) || (DATA['🧮']['🧮🌡️⏮'] >= T_boil && T_next_K < T_boil);
        if (crosses) {
            const T_prev_K = DATA['🧮']['🧮🌡️⏮'];
            const T_crossing_C = T_next_K - CONST.KELVIN_TO_CELSIUS;
            DATA['🧮']['🧮🔄☀️']++;
            if (await evaluerBilan(callback) === null) return null;   // la même évaluation que la boucle : Δ(T̄) reste une fonction
            T_evalue = DATA['🧮']['🧮🌡️'];   // passage du gel ou de l'ébullition : l'état est réévalué au pas atteint
            const bCross = DATA['📊'] && DATA['📊'].eds_breakdown;
            DATA['📛'] = buildEdsBreakdown(bCross);
            if (DATA['📛']) window.H2O.calculateH2OGreenhouseForcing();
            // Même bloc Dicho/bounds qu'en flux normal : sinon snapshot incohérent (☯, [🔽,🔼])
            if (DATA['🧮']['🧮⚧'] === 'Search' && DATA['🧮']['🧮🔄☀️'] > 0) {
            if (DATA['🧲']['🔺🧲'] > 0) {
                DATA['🧮']['🧮🌡️🔽'] = DATA['🧮']['🧮🌡️'];
                if (DATA['🧮']['🧮🌡️🔼'] <= DATA['🧮']['🧮🌡️']) DATA['🧮']['🧮🌡️🔼'] = DATA['🧮']['🧮🌡️'] + 50;
            } else if (DATA['🧲']['🔺🧲'] < 0) {
                DATA['🧮']['🧮🌡️🔼'] = DATA['🧮']['🧮🌡️'];
                if (DATA['🧮']['🧮🌡️🔽'] >= DATA['🧮']['🧮🌡️']) DATA['🧮']['🧮🌡️🔽'] = Math.max(100, DATA['🧮']['🧮🌡️'] - 50);
            }
        }
            const switchedCross = (DATA['🧮']['🧮☯'] !== 0 && DATA['🧲']['🔺🧲'] * DATA['🧮']['🧮☯'] < 0);
            if (switchedCross) {
                const T_prev = DATA['🧮']['🧮🌡️⏮'];
                const T_curr = DATA['🧮']['🧮🌡️'];
                DATA['🧮']['🧮🌡️🔽'] = Math.min(T_prev, T_curr);
                DATA['🧮']['🧮🌡️🔼'] = Math.max(T_prev, T_curr);
            }
            // Crossing = changement d'état (0°C, T_boil) : toujours repasser en Search (nouveau régime eau)
            DATA['🧮']['🧮⚧'] = 'Search';
            DATA['🧮']['🧮☯'] = Math.sign(DATA['🧲']['🔺🧲']);
            dichoSameDirCount = 0;
            lastDichoSign = 0;
            expandBracketIfInvalid();
            const data_snapshot = {
                '🧮': (() => { const d = { ...DATA['🧮'] }; delete d.previous; return JSON.parse(JSON.stringify(d)); })(),
                '🧲': JSON.parse(JSON.stringify(DATA['🧲'])),
                '🫧': JSON.parse(JSON.stringify(DATA['🫧'])),
                '🪩': JSON.parse(JSON.stringify(DATA['🪩'])),
                '📛': snapshotEdsForConvergence()
            };
            const pushPayload = {
                innerIter: DATA['🧮']['🧮🔄☀️'] - 1,
                albedoIter: DATA['🧮']['🧮🔄🪩'],
                waterIter: DATA['🧮']['🧮🔄🌊'],
                temperature_K: T_prev_K,
                temperature_C: T_prev_K - CONST.KELVIN_TO_CELSIUS,
                delta_equilibre: DATA['🧮']['🧲🔺⏮'],
                phase: phaseForStep,
                albedo: DATA['🪩']['🍰🪩📿'],
                yinYang: DATA['🧮']['🧮☯'],
                data_snapshot
            };
            pushPayload.next_T_C = T_crossing_C;
            if (phaseForStep === 'Dicho') {
                pushPayload.dichoT_low_C = DATA['🧮']['🧮🌡️🔽'] - CONST.KELVIN_TO_CELSIUS;
                pushPayload.dichoT_high_C = DATA['🧮']['🧮🌡️🔼'] - CONST.KELVIN_TO_CELSIUS;
            }
            DATA['🧮']['previous'].push(pushPayload);
            callback('convergenceStep', pushPayload);
            dropLastStepSnapshot(DATA);
            DATA['🧮']['🧮🔄🪩']++;
            const isTboilCross = (T_prev_K < T_boil && T_next_K >= T_boil) || (T_prev_K >= T_boil && T_next_K < T_boil);
            const P_atm = DATA['🫧']['🎈'];
            // À P≈0 atm : pas de liquide, seul solide↔gaz (0°C) a un sens. T_boil=100°C serait faux.
            const T_transition_C = (P_atm < 0.01) ? 0 : (isTboilCross ? (T_boil - CONST.KELVIN_TO_CELSIUS) : 0);
            const crossingPayload = {
                innerIter: -0.5,
                albedoIter: DATA['🧮']['🧮🔄🪩'],
                waterIter: DATA['🧮']['🧮🔄🌊'],
                phase: 'CycleEauCrossing',
                cycleNum: DATA['🧮']['🧮🔄🪩'],
                temperature_C: T_crossing_C,
                T_transition_C,
                P_atm,
                data_snapshot: {
                    '🫧': JSON.parse(JSON.stringify(DATA['🫧'])),
                    '💧': JSON.parse(JSON.stringify(DATA['💧'])),
                    '🪩': JSON.parse(JSON.stringify(DATA['🪩']))
                }
            };
            callback('convergenceStep', crossingPayload);
            dropLastStepSnapshot(DATA);
            H2O._lastH2OParamsCache = null;
            window.CONVERGENCE_DEBUG = { bins: DATA['🧮']['🔬🌈'], step: DATA['🧮']['🧮🔄☀️'], delta: DATA['🧲']['🔺🧲'] };
            callback('convergenceRefresh', null);
            if (DATA['🧮']['🧮🔄🌊'] >= maxWaterPass) {
                DATA['🧮']['🧮🛑'] = 'max_water';
                throw new Error(diagnosticSansEquilibre());
            }
            // L'évaluation suivante (evaluerBilan, même T̄) repart de l'état d'entrée du clic : une résolution d'eau ici serait effacée.
            DATA['🧮']['🧮🔄🌊']++;
            // Ne pas réinitialiser 🧮🔄🪩 : garder l'index monotone pour affichage
            // Pas de push CycleEau ici : CycleEauCrossing suffit (évite doublon "cycle 2" et T incohérente)
            continue;
        }
        // Arrêt si T inchangée vs n−1 ou même qu’un retour n−2 / n−3 (🧮🌡️Hist) ; si |Δ|>tol mais motif
        // d’oscillation → oscillation, sinon élargir le bracket.
        const epsT_K = 0.01;
        const T_currSt = DATA['🧮']['🧮🌡️'];
        const T_inSt = DATA['🧮']['🧮🌡️⏮'];
        const Hst = DATA['🧮']['🧮🌡️Hist'];
        const nearTK = function (a, b) { return Math.abs(a - b) < epsT_K; };
        // Hst[1], Hst[2] : undefined tant que l'historique est court → NaN → pas proche (comparaison fausse).
        const tStagn = nearTK(T_currSt, T_inSt) || nearTK(T_currSt, Hst[1]) || nearTK(T_currSt, Hst[2]);
        const twStall = DATA['🧮']['🧲🔬'];
        const histPush = DATA['🧮']['🧮🌡️Hist'];
        histPush.unshift(T_currSt);
        if (histPush.length > 3) histPush.length = 3;
        // Trace des pas : la température de l'état évalué T_n et SON déséquilibre Δ(T_n) (pas la température du pas d'après).
        (function hystTraceOsc_() {
            const T = window._convergenceOscTrace;
            T.t.push(T_evalue - CONST.KELVIN_TO_CELSIUS);
            T.d.push(DATA['🧲']['🔺🧲']);
            T.a.push(window._hystDiag.meridien.arret);   // arrêt méridien de l'état, |G − T₂| et T₂ (diagnostic B3b)
            T.s.push(window._hystDiag.meridien.saut);
            T.x.push(DATA['🧮']['🌡️🎱']);
            if (T.t.length > 8) { T.t.shift(); T.d.shift(); T.a.shift(); T.s.shift(); T.x.shift(); }
        })();
        // Oscillation (|Δ| ≤ tol est déjà sorti plus haut, même Δ : ici Δ est hors tolérance).
        //   · Dicho : le crochet encadre un changement de signe de Δ et se divise par deux à chaque pas ; Δ y change de signe par
        //     construction, sans que ce soit une oscillation. Elle ne se déclare que quand le changement de signe ne peut plus être
        //     resserré : l'état évalué et un état de la trace, à moins de 2 epsT_K l'un de l'autre (la précision sur T), ont des Δ
        //     opposés, tous deux hors tolérance — Δ y saute de plus de 2 tol (ou n'est pas une fonction de T), il n'y a pas
        //     d'équilibre à cette précision. Un crochet qui rétrécit sans encadrer de changement de signe ne déclare rien.
        //   · Search : un pas mène T à une température nouvelle, dans le sens de Δ (les changements de signe de la trace viennent du
        //     Dicho d'avant, dont le crochet a rétréci). Les motifs de la trace (detectOscillationStallOnTrace) ne décident que quand
        //     T stagne ou revient à une température déjà évaluée ; sans motif, le crochet s'élargit autour de son milieu.
        const enDicho = phaseForStep === 'Dicho';
        const Tr = window._convergenceOscTrace, n = Tr.t.length;
        // Δ(T̄) est une fonction (evaluerBilan) : deux états proches de Δ opposés encadrent une racine, ou un saut de Δ par-dessus zéro ;
        // la dichotomie le resserre jusqu'à la précision du clic (racineEncadree). Il n'y a pas d'équilibre seulement quand l'encadrement
        // est instable (le côté chaud gagne de l'énergie : dΔ/dT̄ > 0, Budyko 1969, North 1975) — oscillation.
        const saut = Tr.t.slice(0, n - 1).some((t, j) => Math.abs(Tr.t[n - 1] - t) < 2 * epsT_K && Tr.d[n - 1] * Tr.d[j] < 0
            && (Tr.t[n - 1] - t) * Tr.d[n - 1] > 0);
        if (saut || (tStagn && !enDicho && detectOscillationStallOnTrace(Tr, twStall))) {
            innerConverged = true;
            DATA['🧮']['🧮🛑'] = 'oscillation';
        } else if (tStagn && !enDicho) {
            const mid = (DATA['🧮']['🧮🌡️🔽'] + DATA['🧮']['🧮🌡️🔼']) / 2;
            const eps = Math.max(0.5, (DATA['🧮']['🧮🌡️🔼'] - DATA['🧮']['🧮🌡️🔽']) * 0.5);
            if (DATA['🧲']['🔺🧲'] > 0) { DATA['🧮']['🧮🌡️🔽'] = mid; DATA['🧮']['🧮🌡️🔼'] = mid + eps; }
            else { DATA['🧮']['🧮🌡️🔼'] = mid; DATA['🧮']['🧮🌡️🔽'] = mid - eps; }
        }
        DATA['🧮']['🧮🔄☀️']++;

        // REFACTO : plus de post-step recalc water/albedo/flux/Δ ici.
        // La boucle suivante démarre par un recalc complet à T_next (lignes 755-824) :
        // water, albedo, flux et Δ sont évalués à T_next AVANT de décider du pas suivant.
        // Le bracket update + switch Dicho sont aussi faits en début de boucle (lignes 829-887).
        // => Ce bloc post-step faisait le même travail en double (2× coût de flux par itération).
        //
        // Snapshot figé à T_input (= DATA['🧮']['🧮🌡️⏮'] après sauvegarde ligne 850 de l'itération précédente) :
        // - T, Δ, water, albedo, ☯, phase, EDS : tous à T_input (state à l'entrée du pas)
        // - Bornes 🔽/🔼 : reflètent la tightening Dicho du step (utiles pour l'affichage midpoint utilisé)
        // On override snapshot['🧮']['🧮🌡️'] à T_input car DATA['🧮']['🧮🌡️'] vaut T_next après step.
        const data_snapshot = {
            '🧮': (() => { const d = { ...DATA['🧮'] }; delete d.previous; return JSON.parse(JSON.stringify(d)); })(),
            '🧲': JSON.parse(JSON.stringify(DATA['🧲'])),
            '🫧': JSON.parse(JSON.stringify(DATA['🫧'])),
            '🪩': JSON.parse(JSON.stringify(DATA['🪩'])),
            '📛': snapshotEdsForConvergence()
        };
        // T affichée = température d'entrée du calcul radiatif (avant le pas), pas la sortie
        const T_input_iter = DATA['🧮']['🧮🌡️⏮'];
        data_snapshot['🧮']['🧮🌡️'] = T_input_iter; // cohérence : snapshot entier à T_input
        const pushPayload = {
            innerIter: DATA['🧮']['🧮🔄☀️'] - 1,
            albedoIter: DATA['🧮']['🧮🔄🪩'],
            waterIter: DATA['🧮']['🧮🔄🌊'],
            temperature_K: T_input_iter,
            temperature_C: T_input_iter - CONST.KELVIN_TO_CELSIUS,
            delta_equilibre: DATA['🧮']['🧲🔺⏮'],
            phase: phaseForStep,
            albedo: DATA['🪩']['🍰🪩📿'],
            yinYang: yinYangForPush,
            data_snapshot
        };
        if (phaseForStep === 'Dicho') {
            pushPayload.dichoT_low_C = DATA['🧮']['🧮🌡️🔽'] - CONST.KELVIN_TO_CELSIUS;
            pushPayload.dichoT_high_C = DATA['🧮']['🧮🌡️🔼'] - CONST.KELVIN_TO_CELSIUS;
        }
        // next_T_C = T atteinte par le pas (Search et Dicho)
        pushPayload.next_T_C = DATA['🧮']['🧮🌡️'] - CONST.KELVIN_TO_CELSIUS;
        callback('convergenceStep', pushPayload);
        dropLastStepSnapshot(DATA);
        DATA['🧮']['🧮🔄🪩']++;

        // Fin de pas : UNE émission. L'hôte en fait ce qu'il veut (rafraîchir des étiquettes, prévenir une page
        // parente, dessiner le spectre) ; s'il rend une promesse (dessin pas à pas en animation), on l'attend.
        await callback('cycleCalcul', {
            iteration: DATA['🧮']['🧮🔄☀️'] - 1,
            T0: DATA['🧮']['🧮🌡️'],
            total_flux: spectral_result.total_flux,
            phase: phaseForStep,
            CO2_fraction: DATA['🫧']['🍰🫧🏭'],
            result: spectral_result,
            isInitial: false
        });
    }
    if (!DATA['🧮']['🧮🛑']) {
        const Tosc = window._convergenceOscTrace;
        if (!innerConverged && detectOscillationStallOnTrace(Tosc, DATA['🧮']['🧲🔬'])) {
            DATA['🧮']['🧮🛑'] = 'oscillation';
        } else {
            DATA['🧮']['🧮🛑'] = 'max_iter';
        }
    }
    if (apiDbg) console.log('[API_BILAN] compute fin', '🧮🛑=', DATA['🧮']['🧮🛑'], '🧮🔄☀️=', DATA['🧮']['🧮🔄☀️']);
    // Oscillation ou max_iter : le pas d'après n'a pas été évalué. T revient à celle du dernier état évalué, où Δ (hors
    // tolérance, gardé dans 🔺🧲), l'albédo et les calottes du pas ont été calculés : un seul état, statut 🧮🛑 à l'appui. Les
    // calottes ne sont pas engagées (branche convergée seulement) : 📅🗻🧊 garde sa date, le clic suivant intègre toute la
    // durée depuis là.
    // Crash-first (B3b) : un calcul sans équilibre n'est pas un résultat. Rendu comme tel, il avançait la date, l'océan profond et
    // la graine du clic suivant depuis un état où le bilan n'est pas nul (Δ hors tolérance) ou ne change de signe qu'en sautant.
    if (DATA['🧮']['🧮🛑'] !== 'converged') { DATA['🧮']['🧮🌡️'] = T_evalue; throw new Error(diagnosticSansEquilibre()); }
    // Nuages vus d'en haut (simulateur ISCCP, radiative/nuages_isccp.js) : diagnostic de l'état convergé, hors bilan.
    DATA['🪩']['🪩👁'] = window.NUAGES_ISCCP.vusDenHaut(window.RADIATIVE.colonneNuageuse());
    J.noter('Nuages tels qu\'un satellite les verrait', 'diagnostic, hors bilan');
    avancerOceanProfond(DATA['🧮']['🧮🌡️']);   // l'océan profond à la fin du clic, d'où part le suivant
    J.noter('Océan profond à la fin du clic', celsius(DATA['🧮']['🌡️🌊']) + ' · il ' + (DATA['🧲']['🧲🌊🔽'] < 0 ? 'prend ' : 'rend ')
        + J.nb(Math.abs(DATA['🧲']['🧲🌊🔽']), 3) + ' W/m² à la surface');
    J.fermer(celsius(DATA['🧮']['🧮🌡️']) + ' · bilan ' + J.signe(DATA['🧲']['🔺🧲'], 3) + ' W/m²');
    return true;
    } finally {
        window.CALOTTES.liberer();
        window.MERIDIEN.libererGraine();
        libererEtatEval();
        if (apiDbg) console.groupEnd();
    }
}

// Exposer les fonctions globalement. Aucune n'est dans window.DATA (DATA = données). Pas de window.FUNC.
CONVERGE.initForConfig = initForConfig;
CONVERGE.cycleDeLeau = cycleDeLeau;
CONVERGE.evaluerBilan = evaluerBilan;
CONVERGE.figerEtatEval = figerEtatEval;       // sondes : l'état d'entrée des évaluations (evaluerBilan)
CONVERGE.libererEtatEval = libererEtatEval;
CONVERGE.computeRadiativeTransfer = computeRadiativeTransfer; // async (RAF yield indispensable), callback(event, payload) obligatoire

// ── OLR − SOLAIRE ABSORBÉ À T IMPOSÉE (v1.2.108) ────────────────────────────────────────────────────
// Ce qu'une surface à T_K perd net vers l'espace [W/m²], avec l'atmosphère et l'albédo COURANTS : mêmes
// fonctions que la convergence (préparation de la sonde ci-dessous). Sert à intégrer le refroidissement de
// l'océan de magma (INTERIEUR.avancer). L'état de DATA est rendu tel qu'il était.
async function olrNetA(T_K) {
    const DATA = window.DATA;
    const save = { T: DATA['🧮']['🧮🌡️'], Tp: DATA['🧮']['🧮🌡️⏮'], Tf: DATA['🧮']['🧮🌡️🚩'], T2: DATA['🧮']['🌡️🎱'], r: DATA['🧮']['🌡️🎱〰️'] };
    const pin = (T) => { DATA['🧮']['🧮🌡️'] = T; DATA['🧮']['🧮🌡️⏮'] = T; DATA['🧮']['🧮🌡️🚩'] = T; };
    const preparer = () => {
        window.ATM.calculateAtmosphereComposition();
        window.H2O._lastH2OParamsCache = null;
        window.H2O.calculateH2OParameters();
        window.ATM.updateAtmosphereHeightFromCurrentT();
        window.ALBEDO.calculateAlbedo();
    };
    try {
        pin(T_K); preparer(); pin(T_K);
        if (await window.calculateFluxForT0(null, true) !== true) throw new Error('[olrNetA] calculateFluxForT0 a échoué à ' + T_K + ' K');
        const OLR = window.RADIATIVE.getSpectralResultFromDATA().total_flux;
        const Sabs = DATA['☀️']['🧲☀️🎱'] * (1 - DATA['🪩']['🍰🪩📿']);
        return OLR - Sabs;
    } finally {
        pin(save.T); DATA['🧮']['🧮🌡️⏮'] = save.Tp; DATA['🧮']['🧮🌡️🚩'] = save.Tf;
        DATA['🧮']['🌡️🎱'] = save.T2; DATA['🧮']['🌡️🎱〰️'] = save.r;   // le point fixe méridien repart du profil d'avant la sonde
        preparer();
    }
}
CONVERGE.olrNetA = olrNetA;

// ── COURBE DE L'OCÉAN DE MAGMA SOUS 🔥 (DATA['🌕']['🧲🌕〰️']) ─────────────────────────────────────────────────
// Il n'y a qu'UNE histoire de l'intérieur : un clic frise hors de 🔥 en repart à 🌡️🌕 de 🔥, et son océan de magma refroidit
// sous l'atmosphère de 🔥 (composition, eau, albédo de son clic frise), pas sous celle de l'époque cliquée. Les 9 transferts
// (echantillonnerMagma, olrNetA) se font sur un DATA VIERGE (data/initDATA.js, aux jauges du calcul) mis dans l'état d'un clic
// frise 🔥 (api.prepare), résolution spectrale fixe ; DATA est ensuite rendu — les mêmes objets, non touchés. Posée une fois, signée par ses entrées
// (INTERIEUR.signatureMagma) : périmée, elle crashe à la lecture (INTERIEUR.courbeMagma).
async function poserMagma(callback) {
    const DATA = window.DATA, E0 = window.INTERIEUR.epoqueInitiale(), signature = window.INTERIEUR.signatureMagma();
    const cles = Object.keys(DATA), gardes = {}, anim = window.SYNC_STATE.animEnabled, V = window.DONNEES_VIERGES();
    for (const c of cles) { gardes[c] = DATA[c]; delete DATA[c]; }
    Object.assign(DATA, V);                                  // aucun héritage d'un clic précédent (stratosphère, albédo, océan profond…)
    DATA['🎚️'] = structuredClone(gardes['🎚️']);              // les jauges du calcul : une entrée de la courbe (signatureMagma)
    let courbe;
    try {
        window.CLICS.frise(E0['📅']);
        window.SYNC_STATE.animEnabled = false;
        window.COMPUTE.getMasses();
        DATA['🧮']['previous'] = [];
        DATA['🧮']['🧮🔄🌊'] = 0;
        DATA['🧮']['🧮🔄🪩'] = 0;
        initForConfig();
        const N = DATA['🌕'];   // l'état d'où avancer repart à ▶ de 🔥 (INTERIEUR.avancer)
        N['🌡️🌕'] = E0['🌡️🌕']; N['📅🌕'] = E0['▶']; N['📅🧊🌕'] = 0;
        DATA['🧮']['🔬🌈'] = window.CONFIG_COMPUTE.maxSpectralBinsConvergence;
        const aire = 4 * Math.PI * Math.pow(DATA['📜']['📐'] * 1000, 2);
        const ech = await window.INTERIEUR.echantillonnerMagma(N['🌡️🌕'], async function (T_K) {
            const net = await olrNetA(T_K);
            await respirer(callback, 'Init', 'intérieur');
            return net;
        });
        courbe = { ech: ech, aire: aire, signature: signature };
    } finally {
        for (const c of Object.keys(DATA)) if (!(c in gardes)) delete DATA[c];
        for (const c of cles) DATA[c] = gardes[c];
        window.SYNC_STATE.animEnabled = anim;
    }
    DATA['🌕']['🧲🌕〰️'] = courbe;
}
CONVERGE.poserMagma = poserMagma;

// ── SONDE DIAGNOSTIC : OLR(CO₂) à T FIGÉE (v-2026-07-16) ───────────────────────────────────────
// But : isoler la réponse RADIATIVE PURE de la boucle de convergence. Sur la branche froide, si l'OLR
// MONTE quand le CO₂ monte (à T fixe), c'est l'anti-serre (inversion) qui empêche le CO₂ de piloter la
// déglaciation 1b — le scan CO₂ ne peut alors jamais converger. Réutilise EXACTEMENT les fonctions de la
// convergence (fidélité totale). Usage : sur la page hystérésis, époque 1b chargée, dans la console :
//     await probeOLRvsCO2AtFixedT()                 // T = T courante, grille ×[0.1..30] du CO₂ baseline
//     await probeOLRvsCO2AtFixedT(-17)              // T figée à -17 °C
//     await probeOLRvsCO2AtFixedT(-17, [1e17,1e18,1e19])   // grille CO₂ explicite (kg)
async function probeOLRvsCO2AtFixedT(T_C, co2Grid) {
    const DATA = window.DATA;
    const K = window.CONST.KELVIN_TO_CELSIUS;
    const T_K = Number.isFinite(T_C) ? (T_C + K) : DATA['🧮']['🧮🌡️'];
    // Le CO₂ est piloté via la TIMELINE : getMasses() (appelé par calculateH2OParameters) réécrase DATA['⚖️']
    // depuis EPOCH['⚖️🏭'] à chaque pas. Écrire dans DATA ne survivrait pas ; on écrit donc dans la config.
    const EP = window.TIMELINE.find(it => it['📅'] === DATA['📜']['🗿']);
    const epCo2_0 = EP['⚖️🏭'];
    const grid = (Array.isArray(co2Grid) && co2Grid.length)
        ? co2Grid.slice()
        : [0.1, 0.3, 1, 3, 10, 30].map(fac => epCo2_0 * fac);
    const save = { T: DATA['🧮']['🧮🌡️'], Tp: DATA['🧮']['🧮🌡️⏮'], Tf: DATA['🧮']['🧮🌡️🚩'], T2: DATA['🧮']['🌡️🎱'], r: DATA['🧮']['🌡️🎱〰️'] };
    const pinT = () => { DATA['🧮']['🧮🌡️'] = T_K; DATA['🧮']['🧮🌡️⏮'] = T_K; DATA['🧮']['🧮🌡️🚩'] = T_K; };
    const f = (v, n) => Number.isFinite(v) ? v.toFixed(n) : '—';
    const rows = [];
    console.log('🔭[probe OLR(CO₂)@T] T FIGÉE=' + (T_K - K).toFixed(2) + '°C — ' + grid.length + ' pas CO₂ (réponse radiative pure, branche isolée)');
    try {
        for (let i = 0; i < grid.length; i++) {
            const co2 = grid[i];
            EP['⚖️🏭'] = co2;                                 // getMasses lira CETTE valeur
            window.COMPUTE.getMasses();
            window.ATM.calculateAtmosphereComposition();
            pinT();
            window.H2O._lastH2OParamsCache = null;
            window.H2O.calculateH2OParameters();
            window.ATM.updateAtmosphereHeightFromCurrentT();
            pinT();
            window.ALBEDO.calculateAlbedo();
            pinT();
            await window.calculateFluxForT0();
            const b = DATA['📊'].eds_breakdown;
            const OLR = DATA['📊'].total_flux;
            const EDS = b.EDS_Wm2;
            const co2W = EDS * b.CO2.pct;
            const h2oW = EDS * b.H2O.pct;
            const frac = DATA['🫧']['🍰🫧🏭'];
            const Sabs = DATA['☀️']['🧲☀️🎱'] * (1 - DATA['🪩']['🍰🪩📿']);
            rows.push({ co2, ppm: frac * 1e6, OLR, EDS, co2W, h2oW, Sabs });
            console.log('🔭  CO₂=' + co2.toExponential(2) + ' kg (' + f(frac * 1e6, 0) + ' ppm) | OLR=' + f(OLR, 2)
                + ' | EDS=' + f(EDS, 2) + ' [CO₂ ' + f(co2W, 1) + ' · H₂O ' + f(h2oW, 1) + ']'
                + ' | Sabs=' + f(Sabs, 1) + ' W/m²');
        }
        if (rows.length >= 2) {
            const dOLR = rows[rows.length - 1].OLR - rows[0].OLR;
            const verdict = dOLR > 0.5
                ? '⚠️ OLR MONTE avec le CO₂ (+' + dOLR.toFixed(1) + ' W/m²) → ANTI-SERRE confirmée : le CO₂ REFROIDIT à T fixe. C\'est ça qui bloque 1b.'
                : dOLR < -0.5
                    ? '✅ OLR BAISSE avec le CO₂ (' + dOLR.toFixed(1) + ' W/m²) → serre normale : le CO₂ réchauffe. L\'inversion vue au scan vient d\'ailleurs (convergence/albédo/vapeur).'
                    : '≈ OLR QUASI PLAT (' + dOLR.toFixed(1) + ' W/m²) → CO₂ = levier ~NUL sur cette branche (bandes saturées, fenêtre pas refermée).';
            console.log('🔭[verdict] ' + verdict);
        }
    } finally {
        // Restauration : rendre à la timeline son CO₂ baseline + re-prep pour laisser DATA cohérent
        EP['⚖️🏭'] = epCo2_0;
        window.COMPUTE.getMasses();
        DATA['🧮']['🧮🌡️'] = save.T; DATA['🧮']['🧮🌡️⏮'] = save.Tp; DATA['🧮']['🧮🌡️🚩'] = save.Tf; DATA['🧮']['🌡️🎱'] = save.T2; DATA['🧮']['🌡️🎱〰️'] = save.r;
        window.ATM.calculateAtmosphereComposition();
        window.H2O._lastH2OParamsCache = null;
        window.H2O.calculateH2OParameters();
        window.ATM.updateAtmosphereHeightFromCurrentT();
        window.ALBEDO.calculateAlbedo();
        console.log('🔭[probe] état restauré (CO₂ timeline=' + epCo2_0.toExponential(3) + ' kg, T=' + (save.T - K).toFixed(2) + '°C)');
    }
    return rows;
}
window.probeOLRvsCO2AtFixedT = probeOLRvsCO2AtFixedT;   // outil console

