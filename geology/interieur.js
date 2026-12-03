// File: API_BILAN/geology/interieur.js
// Desc: HISTOIRE THERMIQUE DE L'INTÉRIEUR (manteau + noyau, un seul réservoir) — source UNIQUE de DATA['🌕'].
//       Aucune rampe, aucune valeur de flux posée par époque : un bilan d'énergie, intégré dans le temps.
//
//           C(T) · dT/dt = H(t) − Q(T)
//
//         · T    : température potentielle de l'intérieur (DATA['🌕']['🌡️🌕']), portée d'un clic à l'autre
//         · H(t) : chaleur radiogénique de la Terre silicatée (²³⁸U ²³⁵U ²³²Th ⁴⁰K), décroissance exacte
//         · Q(T) : ce que l'intérieur perd par la surface —
//             – OCÉAN DE MAGMA (surface = magma) : Q = 4πR² · (OLR(T) − solaire absorbé), l'OLR étant celui
//               du transfert radiatif du modèle à T. C'est l'énergie émise vers l'espace qui vide l'intérieur ;
//             – INTÉRIEUR SOLIDE (après la transition rhéologique, définitive) : convection sous couche
//               limite, Q = Q₀ · (ΔT/ΔT₀)^(1+β) · (η(T₀)/η(T))^β, η ∝ exp(E/RT)
//         · C(T) : M_manteau·c_m + M_noyau·c_c, plus la chaleur latente du manteau entre solidus et liquidus
//
//       La forme « chute très forte au début, puis ralentissement » n'est écrite nulle part : elle sort de
//       l'équation (Q varie comme T⁴ sous le magma, puis comme exp(−E/RT) sous le solide).
//       Tant que l'intérieur est fondu, le flux est calculé par le transfert radiatif lui-même : avancer() le
//       mesure à T (olrNet), puis l'init de la convergence le recale sur son propre radiatif (calculations_flux.js).
//
//       Approximations DÉCLARÉES : manteau et noyau refroidissent ensemble (un seul T) ; la croûte continentale
//       est dans le même réservoir ; ΔT de la loi de convection pris sur T_s0, la surface de l'état où Q₀ est mesuré,
//       et non sur la T̄ de l'état : d ln Q / dT_s = −(1+β)/ΔT ≈ −0,1 % par K d'écart. La T̄ de l'état n'est connue
//       qu'après le climat, que l'intérieur précède ; au clic où le magma se fige, celle d'avant est celle du magma,
//       plus chaude que l'intérieur. Solidus/liquidus à 0 GPa.
//       Âges : années avant window.AN_PRESENT (config/configTimeline.js, la seule origine) ; année julienne et R : CONST.
// Version 1.4.0 — phase magma d'un clic frise hors de 🔥 : la courbe de 🔥 (🧲🌕〰️), posée une fois, signée par ses entrées.
// - v1.3.0 (2026-11-06): chaleur latente de fusion comptée seulement tant que l'intérieur est fondu (plus dans le manteau solide).
// - v1.2.1 (2026-10-29): T_S0 = T̄ de la Terre actuelle, lue aussi par le partage du CO₂ (T_ref de Van 't Hoff).
// Date: [November 6, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
(function () {
    'use strict';

    const LN2 = Math.LN2;
    const K = {
        // Masses : Terre 5,9722e24 kg (IAU 2015, GM⊕/G) ; noyau 1,932e24 kg (Yoder 1995, AGU Global Earth
        // Physics, table 2). Terre silicatée (manteau + croûte) = différence : équation, pas un second chiffre.
        M_TERRE: 5.9722e24,            // [kg]
        M_NOYAU: 1.932e24,             // [kg]
        // ⚠️ FOURCHETTE, pas une mesure unique : capacités thermiques usuelles des modèles d'histoire thermique
        //    (manteau 1000–1300, noyau 700–850 J/kg/K ; Stevenson, Spohn & Schubert 1983, Icarus 54:466).
        C_MANTEAU: 1250,               // [J/kg/K]
        C_NOYAU: 840,                  // [J/kg/K]
        // Fusion de la péridotite à 0 GPa : Katz, Spiegelman & Langmuir 2003 (G³ 4:1073), éq. 4 et 10 à P = 0.
        T_SOLIDUS: 1085.7 + 273.15,    // [K]
        T_LIQUIDUS: 1780 + 273.15,     // [K]
        // Transition rhéologique : le magma se comporte en solide sous ~40 % de liquide (Abe 1997, PEPI 100:27 ;
        // Lebrun et al. 2013, JGR Planets 118:1155). Fraction de liquide linéaire entre solidus et liquidus.
        PHI_RHEO: 0.4,                 // [-]
        // ⚠️ FOURCHETTE : chaleur latente de cristallisation du manteau 4e5–7e5 J/kg (Solomatov 2000,
        //    Origin of the Earth and Moon, p. 323) → milieu.
        L_FUSION: 5.5e5,               // [J/kg]
        // Radiogénique — concentrations de la Terre silicatée : McDonough & Sun 1995 (Chem. Geol. 120:223).
        U_BSE: 20.3e-9,                // [kg/kg]
        TH_BSE: 79.5e-9,               // [kg/kg]
        K_BSE: 240e-6,                 // [kg/kg]
        // Chaleur par kg d'isotope, abondance massique, demi-vie : Turcotte & Schubert 2014 (Geodynamics 3e, table 4.2).
        ISOTOPES: [
            { nom: '²³⁸U',  h: 9.46e-5, part: 0.9927,  element: 'U',  demiVie: 4.47e9 },    // [W/kg] [-] [an]
            { nom: '²³⁵U',  h: 5.69e-4, part: 0.0072,  element: 'U',  demiVie: 7.04e8 },
            { nom: '²³²Th', h: 2.64e-5, part: 1.0,     element: 'Th', demiVie: 1.40e10 },
            { nom: '⁴⁰K',   h: 2.92e-5, part: 1.28e-4, element: 'K',  demiVie: 1.25e9 }
        ],
        // Convection sous couche limite : Nu ∝ Ra^β, β = 1/3 (théorie de la couche limite ; Turcotte & Schubert
        // 2014 §6.21). Viscosité d'Arrhenius, E = 300 kJ/mol (fluage diffusion de l'olivine sèche, Karato & Wu
        // 1993, Science 260:771). Point de référence = l'état MESURÉ aujourd'hui : Q₀ = 46 TW (Jaupart et al.
        // 2015, Treatise on Geophysics 7.06 : 46 ± 3 TW) à T₀ = 1350 °C (température potentielle des MORB,
        // Herzberg et al. 2007, G³ 8:Q02006 : 1280–1400 °C) sous T_s0 = 14,26 °C (an 2000 à l'échelle de Copernicus, celle de la cyan : ERA5 1991–2020 et la pente
        // satellitaire, CO2/static/histoire/litterature.js). T_s0 est la T̄ de la
        // Terre actuelle, où sont mesurées les grandeurs d'aujourd'hui : Q₀ ici, r = 50 du partage du CO₂ (co2/, ocean/).
        BETA: 1 / 3,                   // [-]
        E_ACTIVATION: 300e3,           // [J/mol]
        Q0: 46e12,                     // [W]
        T0: 1350 + 273.15,             // [K]
        T_S0: 14.26 + 273.15,          // [K] la seule T̄ de la Terre actuelle du moteur (lue aussi par EARTH.NUAGES, co2/, ocean/)
        // RAYON f(T) : la planète se dilate en chauffant et gonfle en fondant.
        // ⚠️ FOURCHETTE : dilatation volumique moyenne de la Terre 1e-5–3e-5 K⁻¹ (manteau supérieur 3e-5,
        //    Turcotte & Schubert 2014 table 4.1 ; elle décroît avec la pression, Chopelas & Boehler 1992 GRL 19:1983 ;
        //    noyau ~1e-5) → milieu.
        ALPHA_V: 2e-5,                 // [1/K]
        // ⚠️ FOURCHETTE : variation de volume à la fusion de la péridotite, ~7 % à 0 GPa → ~0 vers 12 GPa (croisement
        //    de densité liquide/solide, Stolper, Walker, Hager & Hays 1981, JGR 86:6261) ; moyenne sur un manteau
        //    fondu → milieu.
        DV_FUSION: 0.035               // [-]
    };
    K.M_BSE = K.M_TERRE - K.M_NOYAU;                                  // [kg] Terre silicatée
    K.C_SENSIBLE = K.M_BSE * K.C_MANTEAU + K.M_NOYAU * K.C_NOYAU;     // [J/K]
    K.T_RHEO = K.T_SOLIDUS + K.PHI_RHEO * (K.T_LIQUIDUS - K.T_SOLIDUS); // [K]
    const MASSE_ELEMENT = { U: K.U_BSE * K.M_BSE, Th: K.TH_BSE * K.M_BSE, K: K.K_BSE * K.M_BSE };   // [kg]
    /** [s] Une année julienne (les âges se comptent en années juliennes). */
    const secondesAn = () => window.CONST.AN_JULIEN_JOURS * window.CONV.SECONDS_PER_DAY;

    // Réf : McDonough & Sun 1995, Chem. Geol. 120:223 ; Turcotte & Schubert 2014, Geodynamics (3ᵉ éd., Cambridge UP), table 4.2 — doc/equation.html#eq-chaleur-radiogenique
    /** [W] Chaleur radiogénique à tAgo années avant 2025 (plus d'isotopes dans le passé : exp(+λ t)). */
    function puissanceRadiogenique(tAgo) {
        let H = 0;
        for (const iso of K.ISOTOPES) {
            H += MASSE_ELEMENT[iso.element] * iso.part * iso.h * Math.exp(LN2 / iso.demiVie * tAgo);
        }
        return H;
    }

    // Réf : Turcotte & Schubert 2014, Geodynamics (3ᵉ éd., Cambridge UP), §6.21 ; Karato & Wu 1993, Science 260:771 ; Jaupart et al. 2015, Treatise on Geophysics (2ᵉ éd., Elsevier), p. 223 ; Herzberg et al. 2007, Geochem. Geophys. Geosyst. 8:Q02006 — doc/equation.html#eq-convection-sous-couche-limite
    /** [W] Chaleur perdue par convection sous couche limite (intérieur solide). */
    function puissanceConvective(T) {
        const dT = T - K.T_S0, dT0 = K.T0 - K.T_S0;
        if (!(dT > 0)) throw new Error('[INTERIEUR] T intérieur ' + T + ' K ≤ surface de référence');
        return K.Q0 * Math.pow(dT / dT0, 1 + K.BETA) * Math.exp(K.BETA * K.E_ACTIVATION / window.CONST.R_GAS * (1 / K.T0 - 1 / T));
    }

    // Réf : Stevenson, Spohn & Schubert 1983, Icarus 54:466 ; Solomatov 2000, Origin of the Earth and Moon (Univ. Arizona Press), p. 323 — doc/equation.html#eq-capacites-thermiques-chaleur-latente
    /** [J/K] Capacité thermique effective : sensible, plus la latente dans l'intervalle de fusion TANT QUE l'intérieur est fondu.
     *  Solidus et liquidus sont ceux de 0 GPa : le manteau solide est sous son solidus parce que celui-ci monte avec la pression,
     *  il ne fond pas à 1 086 °C. Le même critère que rayonKm (φ = 0 une fois solide). */
    function capacite(T, fondu) {
        const latent = (fondu && T > K.T_SOLIDUS && T < K.T_LIQUIDUS) ? K.M_BSE * K.L_FUSION / (K.T_LIQUIDUS - K.T_SOLIDUS) : 0;
        return K.C_SENSIBLE + latent;
    }

    // Réf : Yoder 1995, AGU Reference Shelf 1:1 (masse du noyau) — doc/equation.html#eq-refroidissement-interieur
    /** Intérieur solide : intègre dT/dt = (H − Q)/C de tAgo0 à tAgo1 (< tAgo0), RK4, pas ≤ 1 Ma et |ΔT| ≲ 1 K. */
    function integrerSolide(T, tAgo0, tAgo1) {
        const f = (T_, tAgo) => (puissanceRadiogenique(tAgo) - puissanceConvective(T_)) / capacite(T_, false) * secondesAn();   // [K/an]
        let t = tAgo0;
        while (t > tAgo1) {
            const pente = Math.abs(f(T, t));
            const h = Math.min(t - tAgo1, 1e6, pente > 0 ? 1 / pente : 1e6);   // [an]
            const k1 = f(T, t), k2 = f(T + h / 2 * k1, t - h / 2), k3 = f(T + h / 2 * k2, t - h / 2), k4 = f(T + h * k3, t - h);
            T += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
            t -= h;
        }
        return T;
    }

    /**
     * Océan de magma : dt = C(T) dT / (4πR²·(OLR(T) − S) − H). olrNet(T) [W/m²] = OLR − solaire absorbé, calculé
     * par le transfert radiatif du modèle (async). Échantillonné sur N températures entre T et T_RHEO,
     * interpolé en log (l'OLR varie de plusieurs ordres de grandeur), intégré finement.
     * Renvoie { T, dureeAn, solide } : T atteinte, durée écoulée, et si la transition rhéologique est franchie.
     * Réf : Katz, Spiegelman & Langmuir 2003, Geochem. Geophys. Geosyst. 4:1073 ; Abe 1997, Phys. Earth Planet. Inter. 100:27 ; Lebrun et al. 2013, J. Geophys. Res. Planets 118:1155 — doc/equation.html#eq-ocean-magma-rayonnement-vide
     */
    async function refroidirMagma(T, tAgo, dureeMaxAn, aireM2, olrNet) {
        return integrerMagma(await echantillonnerMagma(T, olrNet), T, tAgo, dureeMaxAn, aireM2);
    }

    /** Les N+1 échantillons { T, ln(OLR − solaire absorbé) } de refroidirMagma, de T à T_RHEO, par olrNet (le transfert radiatif). */
    async function echantillonnerMagma(T, olrNet) {
        const N = 8, ech = [];
        for (let i = 0; i <= N; i++) {
            const Ti = T + (K.T_RHEO - T) * i / N;
            const net = await olrNet(Ti);
            if (!(net > 0)) throw new Error('[INTERIEUR] OLR − solaire absorbé = ' + net + ' W/m² à ' + Ti.toFixed(0) + ' K : un océan de magma qui ne perd pas d\'énergie');
            ech.push({ T: Ti, ln: Math.log(net) });
        }
        return ech;
    }

    /** Intégration de refroidirMagma sur des échantillons donnés (echantillonnerMagma, de T à T_RHEO). */
    function integrerMagma(ech, T, tAgo, dureeMaxAn, aireM2) {
        const netA = (Tx) => {
            for (let i = 1; i < ech.length; i++) {
                if (Tx >= ech[i].T) {
                    const a = ech[i - 1], b = ech[i], u = (Tx - a.T) / (b.T - a.T);
                    return Math.exp(a.ln + u * (b.ln - a.ln));
                }
            }
            return Math.exp(ech[ech.length - 1].ln);
        };
        const PAS = 2000, dT = (T - K.T_RHEO) / PAS;
        let t = 0;
        for (let i = 0; i < PAS; i++) {
            const Tm = T - (i + 0.5) * dT;
            const perte = aireM2 * netA(Tm) - puissanceRadiogenique(tAgo - t);   // [W]
            const dt = capacite(Tm, true) * dT / perte / secondesAn();                  // [an]
            if (t + dt > dureeMaxAn) return { T: T - i * dT - dT * (dureeMaxAn - t) / dt, dureeAn: dureeMaxAn, solide: false };
            t += dt;
        }
        return { T: K.T_RHEO, dureeAn: t, solide: true };
    }

    /** Âge (années avant AN_PRESENT) d'une date de l'époque, selon son sens (géologique : âge ; calendaire : année). */
    function ageDe(EPOCH, date) {
        return EPOCH['▶'] > EPOCH['◀'] ? date : window.AN_PRESENT - date;
    }

    /** Âge (années avant AN_PRESENT) de la date courante (CLICS.date, depuis 📜⏳) : la seule lecture de l'âge du calcul. */
    function ageCourant() {
        return ageDe(window.DATA['📅'], window.CLICS.date());
    }

    /** L'époque qui porte la condition initiale '🌡️🌕' : l'intérieur commence à son ▶. Exactement une. */
    function epoqueInitiale() {
        const E = window.TIMELINE.filter(e => '🌡️🌕' in e);
        if (E.length !== 1) throw new Error('[INTERIEUR] il faut exactement UNE époque avec 🌡️🌕 (condition initiale), trouvé ' + E.length);
        return E[0];
    }

    /** Remplit DATA['🌕'] depuis l'état : flux [W/m²] et puissance [W]. Fondu : c'est le radiatif qui les a posés
     *  (avancer, puis l'init de la convergence) — on n'y touche pas. */
    function publier() {
        const DATA = window.DATA;
        const N = DATA['🌕'];
        const aire = 4 * Math.PI * Math.pow(DATA['📜']['📐'] * 1000, 2);
        if (!(N['🌡️🌕'] > 0)) { N['🔋🌕'] = 0; N['🧲🌕'] = 0; return; }       // avant l'intérieur (⚫) : rien
        if (estFondu()) return;
        N['🔋🌕'] = puissanceConvective(N['🌡️🌕']);
        N['🧲🌕'] = N['🔋🌕'] / aire;
    }

    /**
     * [km] Rayon de la planète depuis l'état de l'intérieur — UNE source (📜📐), plus de −120 km par clic :
     *   R = R_froid · (1 + α_V/3 · (T − T₀) + φ · ΔV_f/3)
     * R_froid = EPOCH['📐'] : le rayon de la config à T₀ (aujourd'hui, 1 350 °C). φ = fraction fondue (solidus →
     * liquidus) tant que le manteau est un océan de magma ; 0 ensuite (manteau solide — le solidus à 0 GPa ne vaut
     * pas pour tout le manteau). Avant l'intérieur (⚫, proto-Terre) : le rayon de la config, tel quel.
     * Réf : Chopelas & Boehler 1992, Geophys. Res. Lett. 19:1983 ; Stolper, Walker, Hager & Hays 1981, J. Geophys. Res. 86:6261 — doc/equation.html#eq-rayon-planete-fonction-temperature
     */
    function rayonKm() {
        const DATA = window.DATA;
        const R = DATA['📅']['📐'];
        const T = DATA['🌕']['🌡️🌕'];
        if (!(T > 0)) return R;
        const phi = estFondu() ? Math.max(0, Math.min(1, (T - K.T_SOLIDUS) / (K.T_LIQUIDUS - K.T_SOLIDUS))) : 0;
        return R * (1 + K.ALPHA_V / 3 * (T - K.T0) + phi * K.DV_FUSION / 3);
    }

    /** Fondu tant que la transition rhéologique n'a pas été franchie (📅🧊🌕 = date de solidification, 0 = pas encore). */
    function estFondu() {
        const DATA = window.DATA;
        return DATA['🌕']['🌡️🌕'] > 0 && !(DATA['🌕']['📅🧊🌕'] > 0);
    }

    /**
     * Amène l'état de l'intérieur à la date courante. Vers le futur : on intègre depuis l'état. Vers le passé
     * (clic sur une époque plus ancienne) ou sans état : on repart de la condition initiale. Idempotent.
     * olrNet(T) : voir refroidirMagma — appelé seulement si l'intérieur est fondu.
     */
    async function avancer(olrNet) {
        const DATA = window.DATA;
        const N = DATA['🌕'];
        const tAgo = ageCourant();
        const E0 = epoqueInitiale(), t0 = E0['▶'];
        if (tAgo > t0) { N['🌡️🌕'] = 0; N['📅🌕'] = tAgo; N['📅🧊🌕'] = 0; publier(); return; }
        const repart = repartDeLaConditionInitiale(tAgo);
        if (repart) { N['🌡️🌕'] = E0['🌡️🌕']; N['📅🌕'] = t0; N['📅🧊🌕'] = 0; }
        let dureeAn = N['📅🌕'] - tAgo;
        if (dureeAn > 0 && estFondu()) {
            // Reparti de la condition initiale hors de son époque (clic frise) : l'océan de magma a refroidi sous l'atmosphère de
            // 🔥, pas sous celle de l'époque cliquée — sa courbe posée une fois (CONVERGE.poserMagma), signée par ses entrées.
            let r;
            if (repart && DATA['📅'] !== E0) {
                const C = courbeMagma();
                r = integrerMagma(C.ech, N['🌡️🌕'], N['📅🌕'], dureeAn, C.aire);
            } else {
                r = await refroidirMagma(N['🌡️🌕'], N['📅🌕'], dureeAn, 4 * Math.PI * Math.pow(DATA['📜']['📐'] * 1000, 2), olrNet);
            }
            N['🌡️🌕'] = r.T;
            N['📅🌕'] -= r.dureeAn;
            dureeAn -= r.dureeAn;
            if (r.solide) N['📅🧊🌕'] = N['📅🌕'];
        }
        if (dureeAn > 0 && !estFondu()) {
            N['🌡️🌕'] = integrerSolide(N['🌡️🌕'], N['📅🌕'], tAgo);
            N['📅🌕'] = tAgo;
        }
        DATA['📜']['📐'] = rayonKm();
        if (estFondu()) {   // surface = magma : l'intérieur perd ce qui part vers l'espace moins le solaire absorbé
            N['🧲🌕'] = await olrNet(N['🌡️🌕']);
            N['🔋🌕'] = N['🧲🌕'] * 4 * Math.PI * Math.pow(DATA['📜']['📐'] * 1000, 2);
            return;
        }
        publier();
    }

    /** avancer repartira de la condition initiale : pas d'état (clic frise, ⚫) ou état plus jeune que la date courante. */
    function repartDeLaConditionInitiale(tAgo) {
        const N = window.DATA['🌕'];
        return !(N['🌡️🌕'] > 0) || N['📅🌕'] < tAgo;
    }

    /**
     * Les entrées de la courbe 🧲🌕〰️ (CONVERGE.poserMagma) : la config de l'époque initiale (composition, eau, albédo, rayon),
     * les jauges (DATA['🎚️']) et les réglages du calcul (CONFIG_COMPUTE). Une courbe dont la signature diffère est périmée.
     */
    function signatureMagma() {
        return JSON.stringify([epoqueInitiale(), window.DATA['🎚️'], window.CONFIG_COMPUTE]);
    }

    /** La courbe posée, à jour de ses entrées ; périmée ou absente : crash (jamais servie). */
    function courbeMagma() {
        const C = window.DATA['🌕']['🧲🌕〰️'];
        if (C === null) throw new Error("[INTERIEUR] 🧲🌕〰️ n'est pas posée (CONVERGE.poserMagma, appelé par api.run avant un clic frise hors de 🔥)");
        if (C.signature !== signatureMagma()) throw new Error('[INTERIEUR] 🧲🌕〰️ périmée : ses entrées (config de ' + epoqueInitiale()['📅'] + ', jauges, CONFIG_COMPUTE) ont changé depuis sa pose — recalcul explicite : DATA[\'🌕\'][\'🧲🌕〰️\'] = null (TUNING.applyTuningPayload le fait)');
        return C;
    }

    /** api.run, avant de préparer un clic : la courbe est à poser (absente, et ce calcul en repartira hors de l'époque initiale). */
    function courbeMagmaAPoser() {
        const E0 = epoqueInitiale(), tAgo = ageCourant();
        return window.DATA['📅'] !== E0 && tAgo < E0['▶'] && repartDeLaConditionInitiale(tAgo) && window.DATA['🌕']['🧲🌕〰️'] === null;
    }

    window.INTERIEUR = { CONST: K, rayonKm, puissanceRadiogenique, puissanceConvective, capacite, integrerSolide, refroidirMagma, echantillonnerMagma, integrerMagma, avancer, publier, estFondu, ageDe, ageCourant, epoqueInitiale, signatureMagma, courbeMagma, courbeMagmaAPoser };
})();
