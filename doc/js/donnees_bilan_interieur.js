// File: API_BILAN/doc/js/donnees_bilan_interieur.js
// Desc: Figures des cartes du bilan, du Soleil et de l'intérieur (doc/equation.html) : sensibilité et océan profond contre leurs
//       contrôles, orbite La2004, chaleur radiogénique et convection de l'intérieur (fonctions du moteur, geology/interieur.js),
//       fourchettes des capacités et du rayon, fraction fondue de la surface. Chiffres du modèle : ceux de la carte.
// Version 1.0.0
// Date: [November 28, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.

'use strict';

(function () {
    const T = window.TRACE, fr = T.fr;

    /** Une fourchette de la littérature et la valeur retenue par le moteur, sur un axe à elles. */
    const fourchette = (cat, de, a, v, unite, axe, srcF) => ({
        x: { min: axe[0], max: axe[1], titre: unite }, y: { cats: [cat] },
        series: [
            { type: 'intervalles', c: 7, nom: 'fourchette de la littérature', pts: [{ y: 0, de: de, a: a, t: fr(de) + ' – ' + fr(a) + ' ' + unite + ' (' + srcF + ')' }] },
            { type: 'points', c: 1, nom: 'valeur du moteur', pts: [{ y: 0, x: v, t: fr(v) + ' ' + unite }] }
        ]
    });

    T.carte('eq-equilibre-sommet-atmosphere', () => ({
        titre: 'Sensibilité au doublement du CO₂ contre la fourchette publiée',
        panneaux: [{
            x: { min: 2, max: 4.5, titre: 'ΔT d’équilibre pour CO₂ × 2 [K]' }, y: { cats: ['📱 actuel', '🏔 Éocène–Oligocène', '🐊 Crétacé'] },
            series: [
                { type: 'bandeX', c: 3, nom: '🎯 Sherwood et al. 2020 : 2,6–3,9 K (probable)', de: 2.6, a: 3.9 },
                { type: 'points', c: 1, nom: 'modèle (forçage instantané)', pts: [
                    { y: 0, x: 2.72, t: '📱 +2,72 K (14,41 → 17,12 °C)' }, { y: 1, x: 2.95, t: '🏔 +2,95 K' }, { y: 2, x: 2.56, t: '🐊 +2,56 K' }] }
            ]
        }],
        legende: '📱 et 🏔 tombent dans la fourchette probable ; 🐊 juste en dessous (2,56 contre 2,6 K). Calottes portées, même géographie.'
    }));

    T.carte('eq-ocean-profond', () => ({
        titre: 'Chemin 1750 → 2025 : réchauffement et déséquilibre au sommet',
        panneaux: [{
            titre: 'Réchauffement',
            x: { min: 0, max: 1.6, titre: 'ΔT [K]' }, y: { cats: ['2000 → 2025', '1750 → 2025'] },
            series: [
                { type: 'barres', c: 1, nom: 'modèle (clics de 125 puis 25 ans)', decal: -4, pts: [{ y: 0, x: 0.46, t: '2000 → 2025 : +0,46 K' }, { y: 1, x: 0.84, t: '1750 → 2025 : +0,84 K' }] },
                { type: 'points', c: 2, forme: 'carre', nom: 'mesuré (≈)', decal: 4, pts: [{ y: 0, x: 0.64, t: '2000 → 2025 : ≈ +0,64 K' }, { y: 1, x: 1.4, t: '1750 → 2025 : ≈ +1,4 K' }] }
            ]
        }, {
            titre: 'Déséquilibre au sommet',
            x: { min: 0, max: 1.2, titre: 'W/m²' }, y: { cats: ['modèle 2000', 'modèle 2025', 'CERES'] },
            series: [
                { type: 'barres', c: 1, nom: 'modèle γ_eff (T − T₀)', pts: [{ y: 0, x: 0.15, t: '2000 : 0,15 W/m²' }, { y: 1, x: 0.40, t: '2025 : 0,40 W/m²' }] },
                { type: 'intervalles', c: 3, nom: '🎯 Loeb et al. 2021 : +0,5 → +1,0 W/m²', pts: [{ y: 2, de: 0.5, a: 1.0, t: 'de +0,5 à +1,0 W/m² (2005 → 2019)' }] }
            ]
        }],
        legende: '<span class="ecart">ÉCART</span> déclaré : le modèle réchauffe de 0,6 à 0,7 fois la mesure et reste sous le déséquilibre '
            + 'observé — sa sensibilité transitoire est trop basse, ce que l’équilibre (+1,36 K) masquait. C₀ = '
            + fr(window.EARTH.OCEAN_PROFOND.C0_W_AN) + ' W an m⁻² K⁻¹, γ = ' + fr(window.EARTH.OCEAN_PROFOND.GAMMA)
            + ' W m⁻² K⁻¹ (moteur, EARTH.OCEAN_PROFOND ; Geoffroy et al. 2013 : 91 ± 27 et 0,74 ± 0,18).'
    }));

    T.carte('eq-orbite-date', () => {
        const L = window.LA2004, n = 1000;   // 1 Ma, pas de 1 ka
        const e = [], eps = [];
        for (let i = 0; i <= n; i++) { e.push([i, L.e1e6[i] * 1e-6]); eps.push([i, L.eps1e6[i] * 1e-6 * 180 / Math.PI]); }
        return {
            titre: 'Solution La2004 lue par le moteur, du présent à −1 Ma',
            panneaux: [{
                titre: 'Excentricité',
                x: { min: 0, max: n, titre: 'milliers d’années avant 2000' }, y: { min: 0, max: 0.05, titre: 'e' }, hauteur: 150,
                series: [{ type: 'ligne', c: 1, nom: 'La2004 (table du moteur, pas de 1 ka)', pts: e },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 an 2000', pts: [{ x: 0, y: 0.016702, t: 'e = 0,016702' }] }]
            }, {
                titre: 'Obliquité',
                x: { min: 0, max: n, titre: 'milliers d’années avant 2000' }, y: { min: 22, max: 24.6, titre: 'ε [°]' }, hauteur: 150,
                series: [{ type: 'ligne', c: 1, nom: 'La2004 (table du moteur, pas de 1 ka)', pts: eps },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 an 2000', pts: [{ x: 0, y: 23.439, t: 'ε = 23,439°' }] }]
            }],
            legende: 'Table CO2/static/astronomie_la04.js (Laskar et al. 2004). 🎯 Insolation du solstice d’été à 65° N en 2000 : '
                + '477,9 W/m² calculés, 477,4 chez Berger &amp; Loutre 1991 (0,5 W/m², 0,1 %).'
        };
    });

    T.carte('eq-chaleur-radiogenique', () => {
        const I = window.INTERIEUR, K = I.CONST;
        const conc = { U: K.U_BSE, Th: K.TH_BSE, K: K.K_BSE };
        const iso = (x) => (t) => K.M_BSE * conc[x.element] * x.part * x.h * Math.exp(Math.LN2 / x.demiVie * t) / 1e12;
        const couleurs = [2, 4, 7, 3];
        const series = [{ type: 'ligne', c: 1, nom: 'total, INTERIEUR.puissanceRadiogenique', pts: T.courbe((g) => I.puissanceRadiogenique(g * 1e9) / 1e12, 0, 4.5, 90) }];
        K.ISOTOPES.forEach((x, k) => series.push({ type: 'ligne', c: couleurs[k], tirets: true, nom: x.nom, pts: T.courbe((g) => iso(x)(g * 1e9), 0, 4.5, 90) }));
        const h0 = I.puissanceRadiogenique(0) / 1e12;
        series.push({ type: 'points', c: 1, nom: 'aujourd’hui', pts: [{ x: 0, y: h0, t: fr(h0, 3) + ' TW' }] });
        return {
            titre: 'Puissance radiogénique de la Terre silicatée dans le temps',
            panneaux: [{ x: { min: 0, max: 4.5, titre: 'âge [Ga avant le présent]' }, y: { min: 0, max: 120, titre: 'TW' }, series: series }],
            legende: 'Concentrations McDonough &amp; Sun 1995 (U ' + fr(K.U_BSE * 1e9) + ' ppb, Th ' + fr(K.TH_BSE * 1e9) + ' ppb, K '
                + fr(K.K_BSE * 1e6) + ' ppm), chaleur massique et demi-vies de Turcotte &amp; Schubert 2014 : constantes du moteur. '
                + 'Part du ²³²Th et de l’²³⁸U aujourd’hui : ' + fr(100 * (iso(K.ISOTOPES[0])(0) + iso(K.ISOTOPES[2])(0)) / h0, 2) + ' % ; part du ⁴⁰K '
                + 'et de l’²³⁵U à 3,5 Ga : ' + fr(100 * (iso(K.ISOTOPES[1])(3.5e9) + iso(K.ISOTOPES[3])(3.5e9)) / (I.puissanceRadiogenique(3.5e9) / 1e12), 2) + ' %.'
        };
    });

    T.carte('eq-convection-sous-couche-limite', () => {
        const I = window.INTERIEUR, K = I.CONST, C = 273.15;
        return {
            titre: 'Flux de convection de l’intérieur, ancré sur l’état mesuré',
            panneaux: [{
                x: { min: 1150, max: 1750, titre: 'température du manteau [°C]' }, y: { min: 0, max: 200, titre: 'Q [TW]' },
                series: [
                    { type: 'ligne', c: 1, nom: 'INTERIEUR.puissanceConvective (β = 1/3, E = 300 kJ/mol)', pts: T.courbe((t) => I.puissanceConvective(t + C) / 1e12, 1150, 1750, 120) },
                    { type: 'points', c: 2, forme: 'carre', nom: 'mesure (ancre)', pts: [{ x: K.T0 - C, y: K.Q0 / 1e12, ey: [43, 49],
                        t: fr(K.Q0 / 1e12) + ' ± 3 TW à ' + fr(K.T0 - C) + ' °C (Jaupart 2015 ; Herzberg 2007)' }] }
                ]
            }],
            legende: 'La loi passe par sa mesure par construction (📖, ce n’est pas un contrôle). Sa pente vient de la théorie de la couche '
                + 'limite et de l’énergie d’activation de l’olivine (Karato &amp; Wu 1993) : +100 K au manteau multiplient le flux par '
                + fr(I.puissanceConvective(K.T0 + 100) / K.Q0, 3) + '.'
        };
    });

    T.carte('eq-capacites-thermiques-chaleur-latente', () => {
        const K = window.INTERIEUR.CONST;
        return {
            titre: 'Fourchettes de la littérature et valeurs du moteur',
            panneaux: [
                fourchette('c manteau', 1000, 1300, K.C_MANTEAU, 'J kg⁻¹ K⁻¹', [900, 1400], 'Stevenson 1983'),
                fourchette('c noyau', 700, 850, K.C_NOYAU, 'J kg⁻¹ K⁻¹', [650, 900], 'Stevenson 1983'),
                fourchette('L fusion', 4e5, 7e5, K.L_FUSION, 'J/kg', [3e5, 8e5], 'Solomatov 2000')
            ],
            legende: 'Aucune jauge ne parcourt ces fourchettes : la valeur du moteur (INTERIEUR.CONST) y est posée. c du manteau au bord haut.'
        };
    });

    T.carte('eq-rayon-planete-fonction-temperature', () => {
        const K = window.INTERIEUR.CONST;
        return {
            titre: 'Fourchettes de la littérature et valeurs du moteur',
            panneaux: [
                fourchette('α_V', 1e-5, 3e-5, K.ALPHA_V, 'K⁻¹', [0, 4e-5], 'carte'),
                fourchette('ΔV de fusion', 0, 7, K.DV_FUSION * 100, '%', [0, 8], 'carte')
            ],
            legende: 'Valeurs au milieu de leur fourchette (INTERIEUR.CONST.ALPHA_V, DV_FUSION).'
        };
    });

    T.carte('eq-surface-fusion', () => {
        const K = window.INTERIEUR.CONST;
        const f = (t) => Math.max(0, Math.min(1, (t - K.T_SOLIDUS) / (K.T_LIQUIDUS - K.T_SOLIDUS)));
        return {
            titre: 'Fraction fondue de la surface entre solidus et liquidus mesurés',
            panneaux: [{
                x: { min: 1000, max: 2400, titre: 'température de surface [K]' }, y: { min: 0, max: 1, titre: 'f lave' }, hauteur: 160,
                series: [
                    { type: 'ligne', c: 1, nom: 'f_lave du moteur', pts: T.courbe(f, 1000, 2400, 140) },
                    { type: 'vlignes', c: 2, nom: 'Katz 2003, péridotite à 0 GPa', pts: [
                        { v: K.T_SOLIDUS, t: 'solidus ' + fr(K.T_SOLIDUS) + ' K' }, { v: K.T_LIQUIDUS, t: 'liquidus ' + fr(K.T_LIQUIDUS) + ' K' }] }
                ]
            }],
            legende: 'INTERIEUR.CONST.T_SOLIDUS / T_LIQUIDUS : les mêmes que l’océan de magma de l’intérieur. ❔ Linéaire entre les deux.'
        };
    });
})();
