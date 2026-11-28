// File: API_BILAN/doc/js/donnees_atmosphere.js
// Desc: Figures des cartes de l'atmosphère et de la spectroscopie (doc/equation.html) : vapeur saturante (PHYS du moteur),
//       humidité de Manabe & Wetherald, vapeur de surface sur la fourchette de la jauge, forçages contre Myhre / Etminan,
//       fonctions de partition TIPS lues par hitran.js, continuum MT_CKD et absorption CO₂–CO₂ des tables du dépôt.
// Version 1.0.0
// Date: [November 28, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.

'use strict';

(function () {
    const T = window.TRACE, fr = T.fr;
    const jauge = (cle) => window.FINE_TUNING_BOUNDS.targets.find((j) => j.key === cle);
    const bornes = (j) => [Math.min(j.min, j.max), Math.max(j.min, j.max)];

    T.carte('eq-pression-vapeur-saturante-eau', () => {
        const P = window.PHYS, C = window.CONST, E = P.EAU;
        return {
            titre: 'Vapeur saturante de l’eau, du froid au point critique',
            panneaux: [{
                x: { min: 170, max: 660, titre: 'T [K]' }, y: { min: 1e-3, max: 1e8, log: true, titre: 'p_sat [Pa]' },
                series: [
                    { type: 'ligne', c: 7, tirets: true, nom: 'sur l’eau liquide (Murphy & Koop sous le point triple)', pts: T.courbe(P.pSatLiquide, 170, 330, 80) },
                    { type: 'ligne', c: 1, nom: 'PHYS.pSatEau (glace sous le point triple, IAPWS au-dessus)', pts: T.courbe(P.pSatEau, 170, E.T_C - 0.01, 200) },
                    { type: 'points', c: 2, forme: 'carre', nom: 'points fixes mesurés (IAPWS)', pts: [
                        { x: C.T_TRIPLE_WATER, y: C.P_TRIPLE_WATER, t: 'point triple ' + fr(C.T_TRIPLE_WATER) + ' K, ' + fr(C.P_TRIPLE_WATER) + ' Pa', etiq: 'triple' },
                        { x: E.T_C, y: E.P_C, t: 'point critique ' + fr(E.T_C) + ' K, ' + fr(E.P_C / 1e6) + ' MPa', etiq: 'critique' }] }
                ]
            }],
            legende: 'Courbes du moteur (physics.js). Sous 273,16 K, l’eau surfondue garde plus de vapeur que la glace : '
                + fr(P.pSatLiquide(253.15) / P.pSatEau(253.15), 3) + ' fois à −20 °C. Au-delà de ' + fr(E.T_C) + ' K, plus de liquide.'
        };
    });

    T.carte('eq-humidite-moyenne-altitude', () => {
        const N = window.EARTH.NUAGES, rh = bornes(jauge('H2O_SURFACE_RH_01'));
        const f = (rhs) => (s) => rhs * Math.max(0, (s - N.MW_P_RESIDU) / (1 - N.MW_P_RESIDU));
        const pts = (rhs) => T.courbe(f(rhs), 0, 1, 50).map((q) => [q[1], q[0]]);
        return {
            titre: 'Forme de Manabe & Wetherald, à la tropopause de la mesure',
            panneaux: [{
                x: { min: 0, max: 0.85, titre: 'humidité relative de l’air moyen' }, y: { min: 1, max: 0, titre: 'σ = p / p_s' },
                series: [
                    { type: 'aire', c: 7, nom: 'jauge RH_s ' + fr(rh[0]) + '–' + fr(rh[1]), bas: pts(rh[0]).map((q, i) => [q[0], q[1]]),
                        haut: pts(rh[1]) },
                    { type: 'ligne', c: 1, nom: 'RH_s (σ − 0,02)/0,98, bornes de la jauge', pts: pts(rh[1]) },
                    { type: 'ligne', c: 1, pts: pts(rh[0]) },
                    { type: 'hlignes', c: 2, nom: 'tropopause de la mesure (US 1976, 11 km)', pts: [{ v: N.MW_SIGMA_TROPOPAUSE, t: 'σ_t,réf = ' + fr(N.MW_SIGMA_TROPOPAUSE, 4) }] }
                ]
            }],
            legende: 'Tracé de la forme avec les constantes du moteur (EARTH.NUAGES.MW_P_RESIDU, MW_SIGMA_TROPOPAUSE) et la jauge '
                + 'H2O_SURFACE_RH_01 ; σ* = σ quand la tropopause est celle de la mesure. Dans un autre climat la forme s’étire jusqu’à '
                + 'la tropopause du profil, et la parcelle la plafonne (non tracé : dépend du profil).'
        };
    });

    T.carte('eq-vapeur-surface', () => {
        const P = window.PHYS, C = window.CONST, rh = bornes(jauge('H2O_SURFACE_RH_01'));
        const q = (r) => (t) => 1000 * r * C.M_H2O / window.CONV.RAYLEIGH_M_AIR_REF * P.pSatEau(t) / window.CONV.STANDARD_ATMOSPHERE_PA;
        return {
            titre: 'Vapeur de surface sur la fourchette de la jauge CHAUD (1 atm d’air sec)',
            panneaux: [{
                x: { min: 250, max: 310, titre: 'T_s [K]' }, y: { min: 0, max: 30, titre: 'q_s [g/kg]' },
                series: [
                    { type: 'aire', c: 7, nom: 'RH_s ' + fr(rh[0]) + '–' + fr(rh[1]) + ' (ERA5 0,70–0,75 ; Manabe & Wetherald 0,77)', bas: T.courbe(q(rh[0]), 250, 310, 60), haut: T.courbe(q(rh[1]), 250, 310, 60) },
                    { type: 'ligne', c: 1, nom: 'borne haute', pts: T.courbe(q(rh[1]), 250, 310, 60) },
                    { type: 'ligne', c: 1, tirets: true, nom: 'borne basse', pts: T.courbe(q(rh[0]), 250, 310, 60) }
                ]
            }],
            legende: 'PHYS.pSatEau, masse molaire de l’air sec de référence ; la largeur de la jauge vaut ±5 % de la vapeur à toute T.'
        };
    });

    T.carte('eq-stratosphere-temperature-peau', () => ({
        titre: 'Forçage du doublement du CO₂ : instantané, ajusté, publié',
        panneaux: [{
            x: { min: 2.5, max: 4.6, titre: 'W/m²' }, y: { cats: ['📱', '🏔', '🐊'] },
            series: [
                { type: 'vlignes', c: 3, nom: '🎯 forçage ajusté publié (Terre actuelle)', pts: [{ v: 3.71, t: 'Myhre et al. 1998 : 3,71 W/m²' }, { v: 3.80, t: 'Etminan et al. 2016 : 3,80 W/m²' }] },
                { type: 'points', c: 1, nom: 'instantané (celui du moteur)', decal: -3, pts: [{ y: 0, x: 2.93, t: '📱 2,93' }, { y: 1, x: 3.27, t: '🏔 3,27' }, { y: 2, x: 3.66, t: '🐊 3,66' }] },
                { type: 'points', c: 7, forme: 'carre', nom: 'ajusté (stratosphère à l’équilibre, hors moteur)', decal: 3, pts: [{ y: 0, x: 3.62, t: '📱 3,62' }, { y: 1, x: 3.97, t: '🏔 3,97' }, { y: 2, x: 4.44, t: '🐊 4,44' }] }
            ]
        }],
        legende: 'L’ajusté de 📱 tombe à 2–5 % des valeurs publiées ; le moteur équilibre l’instantané, 1,21 à 1,24 fois plus petit '
            + '(stratosphère de peau, indépendante du CO₂).'
    }));

    T.carte('eq-elargissement-par-pression', () => ({
        titre: 'Forçage du CH₄ de 0,7 à 1,8 ppm, état figé, au sommet',
        panneaux: [{
            x: { min: 0.5, max: 0.9, titre: 'W/m²' }, y: { cats: ['📱', '🏔', '🐊', '📱 ciel clair'] },
            series: [
                { type: 'vlignes', c: 3, nom: '🎯 publié', pts: [{ v: 0.575, t: 'Myhre et al. 1998 : 0,575 (ondes longues, sans N₂O)' }, { v: 0.66, t: 'Etminan et al. 2016 : 0,66 (ondes courtes comprises)' }] },
                { type: 'vlignes', c: 2, nom: 'raie par raie dense (0,01 cm⁻¹), profil 📱', pts: [{ v: 0.71, t: '0,71 W/m²' }] },
                { type: 'points', c: 1, nom: 'modèle (ciel complet sauf mention)', pts: [{ y: 0, x: 0.60, t: '📱 0,60' }, { y: 1, x: 0.61, t: '🏔 0,61' }, { y: 2, x: 0.60, t: '🐊 0,60' }, { y: 3, x: 0.86, t: '📱 ciel clair 0,86' }] }
            ]
        }],
        legende: 'PASSE : entre les deux formules publiées. L’écart au raie par raie dense (0,11 W/m²) est l’échantillonnage spectral, sans signe fixe.'
    }));

    T.carte('eq-fonctions-partition', () => {
        const Q = window.HITRAN.partitionFunctionQ;
        const rr = { CO2: (t) => 286.09 * t / 296, H2O: (t) => Q(296, 'H2O') * Math.pow(t / 296, 1.5), CH4: (t) => Q(296, 'CH4') * Math.pow(t / 296, 1.5) };
        const c = { CO2: 1, H2O: 2, CH4: 7 };
        return {
            titre: 'Rotateur rigide de la carte contre TIPS 2021 lu par le moteur',
            panneaux: [{
                x: { min: 100, max: 2000, titre: 'T [K]' }, y: { min: 0, max: 1.1, titre: 'Q rotateur / Q TIPS' },
                series: ['CO2', 'H2O', 'CH4'].map((m) => ({ type: 'ligne', c: c[m], nom: m.replace('2', '₂').replace('4', '₄'),
                    pts: T.courbe((t) => rr[m](t) / Q(t, m), 100, 2000, 120) })).concat([
                    { type: 'hlignes', c: 3, nom: 'TIPS (référence, Gamache et al. 2021)', pts: [{ v: 1, t: 'rapport 1' }] }])
            }],
            legende: 'Le moteur lit les tables TIPS 2021 (data/hitran_tips.js, HITRAN.partitionFunctionQ) ; le rotateur rigide décrit par '
                + 'la carte, normé à 296 K, manque les vibrations : à 1 000 K il sous-estime Q du CO₂ de '
                + fr(100 * (1 - rr.CO2(1000) / Q(1000, 'CO2')), 2) + ' %, du CH₄ de ' + fr(100 * (1 - rr.CH4(1000) / Q(1000, 'CH4')), 2) + ' %.'
        };
    });

    T.carte('eq-continuum-vapeur-eau', () => {
        const M = window.MTCKD_H2O, pts = (tab) => tab.map((v, i) => [M.nu0 + i * M.pas, v]).filter((q) => q[0] >= 10 && q[0] <= 3000 && q[1] > 0);
        return {
            titre: 'Continuum de la vapeur lu par le moteur : MT_CKD 4.3',
            panneaux: [{
                x: { min: 10, max: 3000, titre: 'ν [cm⁻¹]' }, y: { min: 1e-27, max: 1e-20, log: true, titre: 'coefficient [cm² molécule⁻¹ (cm⁻¹)⁻¹]' },
                series: [
                    { type: 'bandeX', c: 3, nom: 'fenêtre 8–12 µm', de: 833, a: 1250 },
                    { type: 'ligne', c: 1, nom: 'propre (self), ' + M.tRef + ' K', pts: pts(M.self) },
                    { type: 'ligne', c: 2, nom: 'étranger (foreign)', pts: pts(M.foreign) }
                ]
            }],
            legende: 'data/mtckd_h2o.js (Mlawer et al. 2012), lu par radiative/calculations.js → tablesContinuum. Dans la fenêtre, le '
                + 'continuum propre dépasse l’étranger d’un facteur ~' + fr(M.self[Math.round((1000 - M.nu0) / M.pas)] / M.foreign[Math.round((1000 - M.nu0) / M.pas)], 2)
                + ' à 1 000 cm⁻¹ : il croît comme le carré de la vapeur et ferme la fenêtre d’une atmosphère humide. '
                + 'La carte cite Roberts et al. 1976 : le moteur lit MT_CKD.'
        };
    });

    T.carte('eq-absorption-induite-par-collisions', () => {
        const B = window.HITRAN_CIA_CO2_CO2, couleurs = [1, 2];
        const series = [];
        B.forEach((b) => {
            [0, b.T.length - 1].forEach((iT, j) => series.push({ type: 'ligne', c: couleurs[j], tirets: j === 1,
                nom: j === 0 ? 'T la plus froide du jeu' : 'T la plus chaude du jeu',
                pts: b.k[iT].map((k, i) => [b.nu0 + i * b.pas, k]).filter((q) => q[1] > 0) }));
        });
        series.push({ type: 'bandeX', c: 3, nom: 'fenêtre (750–1 120 cm⁻¹) : 0', de: 750, a: 1120 });
        return {
            titre: 'CO₂–CO₂ : coefficient binaire mesuré, HITRAN CIA 2024',
            panneaux: [{
                x: { min: 1, max: 3300, titre: 'ν [cm⁻¹]' }, y: { min: 1e-50, max: 1e-42, log: true, titre: 'k [cm⁵ molécule⁻²]' },
                series: series
            }],
            legende: 'data/cia_CO2_CO2.js : ' + B.map((b) => b.bande + ' (' + b.T[0] + '–' + b.T[b.T.length - 1] + ' K)').join(', ')
                + '. Hors de l’intervalle mesuré d’une bande, le moteur prend le jeu le plus proche (⚠️ extrapolation à T constante).'
        };
    });
})();
