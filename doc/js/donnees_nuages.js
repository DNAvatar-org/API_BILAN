// File: API_BILAN/doc/js/donnees_nuages.js
// Desc: Figures des cartes des nuages (doc/equation.html) : fractions des jauges contre ISCCP-H 2010, rayon effectif de Martin
//       et al., nombre de gouttes, loi du sulfate (AEROSOL.sulfateCcnRatioPanache du moteur), seuil de pluie, population
//       exponentielle de Wood & Hartmann, population des nuages hauts de Hong & Liu contre ISCCP-H.
// Version 1.0.1 — légende GOCCP : fractions conditionnelles lues telles quelles.
// Date: [December 12, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.

'use strict';

(function () {
    const T = window.TRACE, fr = T.fr;
    const N = window.EARTH.NUAGES, C = window.CONST, CONV = window.CONV;
    const jauge = (cle) => window.FINE_TUNING_BOUNDS.targets.find((j) => j.key === cle);
    const bornes = (cle) => { const j = jauge(cle); return [Math.min(j.min, j.max), Math.max(j.min, j.max)]; };
    const I = window.ISCCP_H_2010;

    T.carte('eq-fractions-nuages-bas-hauts', () => {
        const G = N.GOCCP_2010, Z = window.EARTH.ZONES, niv = [['L', 'bas'], ['M', 'moyens'], ['H', 'hauts']];
        const glob = (k) => Z.reduce((a, z) => a + z.f * G[z.cle][k], 0);
        return {
            titre: 'Fractions de nuages vues d’en haut : CALIPSO-GOCCP par zone et ISCCP-H',
            panneaux: [{
                x: { min: 0, max: 0.5, titre: 'fraction du ciel' }, y: { cats: ['bas', 'moyens', 'hauts'] },
                series: Z.map((z, i) => ({ type: 'points', c: 1 + i, nom: '🎯 CALIPSO-GOCCP 2010, zone ' + z.cle, decal: -4 + 3 * i,
                    pts: niv.map((n, j) => ({ y: j, x: G[z.cle][n[0]], t: n[1] + ' ' + fr(G[z.cle][n[0]], 3) })) })).concat([
                    { type: 'points', c: 7, forme: 'losange', nom: '🎯 ISCCP-H 2010, globe', decal: 6, pts: [
                        { y: 0, x: I.niveaux.L.a, t: 'bas (> 680 hPa) ' + fr(I.niveaux.L.a, 3) },
                        { y: 1, x: I.niveaux.M.a, t: 'moyens (440–680 hPa) ' + fr(I.niveaux.M.a, 3) },
                        { y: 2, x: I.niveaux.H.a, t: 'hauts (< 440 hPa) ' + fr(I.niveaux.H.a, 3) }] }])
            }],
            legende: 'ISCCP-H ne voit que le nuage le plus haut. Le lidar CALIPSO-GOCCP (Chepfer et al. 2010) compte chaque couche parmi '
                + 'les profils où elle n’est pas éteinte : en recouvrement aléatoire c’est sa fraction réelle, que le moteur lit telle quelle '
                + 'par zone (physics/meridien.js, fractionsZones). Globe GOCCP : bas ' + fr(glob('L'), 3)
                + ', moyens ' + fr(glob('M'), 3) + ', hauts ' + fr(glob('H'), 3) + ' ; couverture totale ISCCP-H : ' + fr(I.total.a, 3) + '.'
        };
    });

    T.carte('eq-phase-liquide-glace', () => {
        const f = window.RADIATIVE.fLiquide, T0 = C.T0_WATER, tg = N.T_TOUT_GLACE - T0;
        return {
            titre: 'Part liquide du condensat : la loi satellitaire de Hu et al. 2010',
            panneaux: [{
                x: { min: -45, max: 5, titre: 'température du nuage [°C]' }, y: { min: 0, max: 1.05, titre: 'f_liq (masse)' },
                series: [
                    { type: 'vlignes', c: 7, nom: 'bornes du moteur : tout gelé (congélation homogène) / tout liquide', pts: [
                        { v: tg, t: 'T_TOUT_GLACE ' + fr(tg) + ' °C' }, { v: 0, t: '0 °C' }] },
                    { type: 'ligne', c: 1, nom: 'RADIATIVE.fLiquide (CALIOP + IIR + MODIS, 2008)', pts: T.courbe((t) => f(t + T0), -45, 5, 200) },
                    { type: 'points', c: 2, forme: 'carre', nom: 'valeurs données par l’article', pts: [
                        { x: -10, y: 0.985, t: '−10 °C : 0,985' }, { x: -20, y: 0.75, t: '−20 °C : 0,75' }, { x: -30, y: 0.09, t: '−30 °C : 0,09' }] },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 CALIPSO-GOCCP, hautes latitudes (Li et al. 2017)', pts: [
                        { x: -10, y: 0.875, ey: [0.75, 1], t: '−10 °C : plus de 75 % de liquide' }] }
                ]
            }],
            legende: 'La courbe est la fonction du moteur (' + fr(f(T0 - 10), 3) + ' à −10 °C, ' + fr(f(T0 - 20), 3) + ' à −20 °C, '
                + fr(f(T0 - 30), 2) + ' à −30 °C) : elle redonne les valeurs de l’article. PASSE le contrôle indépendant : à −10 °C, '
                + 'au-dessus des 75 % de liquide de CALIPSO-GOCCP. Sert aux nuages bas et moyens, à la température de leur niveau.'
        };
    });

    T.carte('eq-rayon-effectif-gouttes', () => {
        const r = (k, n) => (lwc) => 1e6 * Math.cbrt(3 * lwc * 1e-3 / (4 * Math.PI * C.RHO_WATER * k * n * 1e6));
        const oc = bornes('CDNC_OCEAN_CM3'), pl = bornes('R_EFF_PLUIE');
        return {
            titre: 'Rayon effectif de Martin et al. 1994 selon l’eau et le nombre de gouttes',
            panneaux: [{
                x: { min: 0.01, max: 1, log: true, titre: 'LWC [g/m³]' }, y: { min: 0, max: 26, titre: 'r_eff [µm]' },
                series: [
                    { type: 'bandeY', c: 2, nom: 'seuil de pluie ' + fr(pl[0] * 1e6) + '–' + fr(pl[1] * 1e6) + ' µm (jauge)', de: pl[0] * 1e6, a: pl[1] * 1e6 },
                    { type: 'aire', c: 1, nom: 'océan, N ' + oc[0] + '–' + oc[1] + ' cm⁻³ (jauge, MODIS)', bas: T.courbe(r(N.K_MARTIN_OCEAN, oc[1]), 0.01, 1, 60, true), haut: T.courbe(r(N.K_MARTIN_OCEAN, oc[0]), 0.01, 1, 60, true) },
                    { type: 'ligne', c: 1, nom: 'océan, k = ' + fr(N.K_MARTIN_OCEAN), pts: T.courbe(r(N.K_MARTIN_OCEAN, oc[0]), 0.01, 1, 60, true) },
                    { type: 'ligne', c: 1, pts: T.courbe(r(N.K_MARTIN_OCEAN, oc[1]), 0.01, 1, 60, true) },
                    { type: 'ligne', c: 7, tirets: true, nom: 'continent, k = ' + fr(N.K_MARTIN_CONTINENT) + ', N = ' + N.CDNC_CONTINENT_CM3 + ' cm⁻³', pts: T.courbe(r(N.K_MARTIN_CONTINENT, N.CDNC_CONTINENT_CM3), 0.01, 1, 60, true) }
                ]
            }],
            legende: 'Constantes du moteur (EARTH.NUAGES.K_MARTIN_*, CDNC_CONTINENT_CM3) et jauges. Les gouttes continentales, plus '
                + 'nombreuses, restent sous le seuil de pluie pour une eau qui fait pleuvoir le nuage marin : c’est l’effet Twomey.'
        };
    });

    T.carte('eq-nombre-gouttes', () => {
        const oc = bornes('CDNC_OCEAN_CM3'), n = (no) => (f) => no * f + N.CDNC_CONTINENT_CM3 * (1 - f);
        return {
            titre: 'Nombre de gouttes selon la part d’océan (r_CCN = 1)',
            panneaux: [{
                x: { min: 0, max: 1, titre: 'part d’océan f_oc' }, y: { min: 0, max: 220, titre: 'N [cm⁻³]' }, hauteur: 170,
                series: [
                    { type: 'aire', c: 7, nom: 'jauge N_océan ' + oc[0] + '–' + oc[1] + ' cm⁻³ (Bennartz 2007, MODIS)', bas: T.courbe(n(oc[0]), 0, 1, 10), haut: T.courbe(n(oc[1]), 0, 1, 10) },
                    { type: 'ligne', c: 1, nom: 'bornes de la jauge', pts: T.courbe(n(oc[0]), 0, 1, 10) },
                    { type: 'ligne', c: 1, pts: T.courbe(n(oc[1]), 0, 1, 10) },
                    { type: 'points', c: 2, forme: 'carre', nom: 'continent mesuré (Gultepe & Isaac 2004)', pts: [{ x: 0, y: N.CDNC_CONTINENT_CM3, t: N.CDNC_CONTINENT_CM3 + ' cm⁻³' }] }
                ]
            }],
            legende: 'La jauge FROID parcourt le nombre de gouttes marin ; le continent est posé à sa mesure avion.'
        };
    });

    T.carte('eq-noyaux-condensation-epoque', () => {
        const A = window.AEROSOL, f = CONV.CCN_PANACHE_FRACTION, fond = CONV.SULFATE_FOND_NATUREL_KG, ref = CONV.CCN_SULFATE_REF_KG;
        const r = (a) => (tg) => { const m = tg * 1e9; return A.sulfateCcnRatioPanache(Math.min(m, fond), Math.max(0, m - fond), fond, ref - fond, a, f); };
        const e = bornes('SULFATE_CCN_EXPONENT'), med = A.MCCOY2018_SO4_EXPONENT.median;
        return {
            titre: 'Rapport de gouttes dû au sulfate, sur les quartiles de McCoy et al. 2018',
            panneaux: [{
                x: { min: 0.05, max: 3, log: true, titre: 'sulfate de l’époque [Tg SO₄] (biosphère marine 🧫 = 1)' }, y: { min: 0.4, max: 1.4, titre: 'r_CCN' },
                series: [
                    { type: 'aire', c: 7, nom: 'jauge a = ' + fr(e[0]) + '–' + fr(e[1]) + ' (quartiles, 19 régions)', bas: T.courbe((x) => Math.min(r(e[0])(x), r(e[1])(x)), 0.05, 3, 80, true), haut: T.courbe((x) => Math.max(r(e[0])(x), r(e[1])(x)), 0.05, 3, 80, true) },
                    { type: 'ligne', c: 1, nom: 'AEROSOL.sulfateCcnRatioPanache, médiane a = ' + fr(med), pts: T.courbe(r(med), 0.05, 3, 80, true) },
                    { type: 'vlignes', c: 2, nom: 'charges de Tsigaridis et al. 2006', pts: [
                        { v: fond / 1e9, t: 'fond naturel préindustriel ' + fr(fond / 1e9) + ' Tg' }, { v: ref / 1e9, t: 'an 2000 ' + fr(ref / 1e9) + ' Tg (r_CCN = 1)' }] }
                ]
            }],
            legende: 'Loi du moteur : fond naturel partout, excès industriel en panache sur ' + fr(f * 100) + ' % du globe (moyenne des ln N_d '
                + 'locaux). Au-dessus du fond, la pente se casse : l’excès ne touche que le panache. La carte écrit la loi de puissance '
                + 'simple sur la masse totale ; le moteur applique la forme en panache.'
        };
    });

    T.carte('eq-sommet-nuage-seuil-pluie', () => {
        const pl = bornes('R_EFF_PLUIE'), oc = bornes('CDNC_OCEAN_CM3');
        const lwc = (r) => (n) => 1e3 * 4 * Math.PI / 3 * C.RHO_WATER * N.K_MARTIN_OCEAN * n * 1e6 * r * r * r;
        return {
            titre: 'Eau du seuil de pluie selon le nombre de gouttes (nuage marin)',
            panneaux: [{
                x: { min: 20, max: 250, titre: 'N [cm⁻³]' }, y: { min: 0, max: 3, titre: 'LWC_pluie [g/m³]' }, hauteur: 180,
                series: [
                    { type: 'bandeX', c: 3, nom: 'N océan de la jauge (' + oc[0] + '–' + oc[1] + ')', de: oc[0], a: oc[1] },
                    { type: 'aire', c: 7, nom: 'r_pluie ' + fr(pl[0] * 1e6) + '–' + fr(pl[1] * 1e6) + ' µm (jauge)', bas: T.courbe(lwc(pl[0]), 20, 250, 30), haut: T.courbe(lwc(pl[1]), 20, 250, 30) },
                    { type: 'ligne', c: 1, nom: '(4π/3) ρ_w k N r³, k = ' + fr(N.K_MARTIN_OCEAN), pts: T.courbe(lwc((pl[0] + pl[1]) / 2), 20, 250, 30) }
                ]
            }],
            legende: 'Rosenfeld &amp; Gutman 1994, Freud &amp; Rosenfeld 2012, Braga 2021 : la pluie démarre vers 13–14 µm. Le moteur '
                + 'lit ce seuil avec le N actuel (Toll 2019).'
        };
    });

    T.carte('eq-population-nuages-bas', () => {
        const w = bornes('LWP_MER').map((v) => v * 1e3);
        const pdf = (m) => (x) => 1e3 * Math.exp(-x / m) / m;
        const noeuds = (m) => [0, 1, 2, 3, 4].map((j) => { const q = (j + 0.5) / 5, x = -m * Math.log(1 - q); return { x: x, y: pdf(m)(x), t: 'W̄ ' + m + ' g/m² : nœud q = ' + fr(q) + ' → ' + fr(x, 3) + ' g/m²' }; });
        return {
            titre: 'Eau liquide des nuages bas marins : loi exponentielle de Wood & Hartmann 2006',
            panneaux: [{
                x: { min: 0, max: 300, titre: 'LWP de la scène [g/m²]' }, y: { min: 0, max: 18, titre: 'densité [‰ par g/m²]' },
                series: [
                    { type: 'ligne', c: 1, nom: 'W̄ = ' + w[0] + ' g/m² (jauge LWP_MER, bas)', pts: T.courbe(pdf(w[0]), 0, 300, 90) },
                    { type: 'ligne', c: 7, tirets: true, nom: 'W̄ = ' + w[1] + ' g/m² (haut)', pts: T.courbe(pdf(w[1]), 0, 300, 90) },
                    { type: 'points', c: 1, nom: '5 nœuds du moteur (quantiles médians)', pts: noeuds(w[0]) },
                    { type: 'points', c: 7, forme: 'carre', nom: '5 nœuds, W̄ haut', pts: noeuds(w[1]) }
                ]
            }],
            legende: 'Gamma de forme ≈ 1 (leur fig. 11), moyenne des stratocumulus 58–72 g/m² (leur table 2) : W = −W̄ ln(1 − q) au '
                + 'milieu de 5 quantiles égaux (SOLAIRE.profondeurs). Seule la part liquide reste. 🎯 τ des stratocumulus marins MODIS ≈ 10–12 '
                + '(King et al. 2013) : valeur du modèle non relevée sur la carte.'
        };
    });

    T.carte('eq-nuages-hauts-altitude-epaisseurs', () => {
        const Hg = N.HAUTS_GLACE, b = Hg.BORNES, p = Hg.PARTS;
        const cats = p.map((_, i) => fr(b[i]) + '–' + fr(b[i + 1]));
        // Regroupé dans les classes ISCCP (3,55 ; 22,63) avec l'hypothèse du moteur : ln τ uniforme dans chaque classe.
        const sous = (x) => p.reduce((s, pi, i) => s + pi * Math.max(0, Math.min(1, Math.log(x / b[i]) / Math.log(b[i + 1] / b[i]))), 0);
        const c1 = sous(I.classes_tau[0]), c2 = sous(I.classes_tau[1]);
        const moteur = [c1, c2 - c1, 1 - c2], H = I.niveaux.H;
        const isccp = H.classes.map((c) => c.a / H.a);
        const catsI = ['τ ≤ ' + fr(I.classes_tau[0]), fr(I.classes_tau[0]) + ' – ' + fr(I.classes_tau[1]), 'τ > ' + fr(I.classes_tau[1])];
        return {
            titre: 'Population des nuages de glace : capteurs actifs contre ISCCP-H',
            panneaux: [{
                titre: 'Hong & Liu 2015 (DARDAR 2007–2010), classes de τ visible de la glace',
                x: { min: 0, max: 45, titre: 'part [%]' }, y: { cats: cats },
                series: [{ type: 'barres', c: 1, nom: 'EARTH.NUAGES.HAUTS_GLACE (entrée du moteur)', pts: p.map((v, i) => ({ y: i, x: 100 * v, t: cats[i] + ' : ' + fr(100 * v) + ' %' })) }]
            }, {
                titre: 'Regroupées dans les classes ISCCP, contre les nuages hauts vus d’en haut',
                x: { min: 0, max: 100, titre: 'part des nuages hauts [%]' }, y: { cats: catsI },
                series: [
                    { type: 'barres', c: 1, nom: 'moteur (ln τ uniforme par classe)', decal: -3, pts: moteur.map((v, i) => ({ y: i, x: 100 * v, t: catsI[i] + ' : ' + fr(100 * v, 3) + ' %' })) },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 ISCCP-H 2010, niveau < 440 hPa', decal: 4, pts: isccp.map((v, i) => ({ y: i, x: 100 * v, t: catsI[i] + ' : ' + fr(100 * v, 3) + ' %' })) }
                ]
            }, {
                titre: 'Température des sommets',
                x: { min: 222, max: 231, titre: 'K' }, y: { cats: ['enclume'] },
                series: [
                    { type: 'points', c: 1, nom: 'T_ENCLUME du moteur', decal: -3, pts: [{ y: 0, x: N.T_ENCLUME, t: fr(N.T_ENCLUME) + ' K' }] },
                    { type: 'points', c: 2, forme: 'carre', nom: 'ISCCP-H 2010, émission des sommets', decal: 4, pts: [{ y: 0, x: 225.1, t: 'tropiques 225,1 K' }, { y: 0, x: 228.9, t: 'latitudes moyennes 228,9 K' }] }
                ]
            }],
            legende: 'ISCCP voit moins de nuages hauts fins que le moteur (' + fr(100 * isccp[0], 3) + ' % sous τ = ' + fr(I.classes_tau[0]) + ' contre '
                + fr(100 * moteur[0], 3) + ' %) et plus d’épais : il compte le τ de toute la colonne, liquide sous la glace compris, et '
                + 'classe plus bas une partie des cirrus fins — un contrôle, pas une cible.'
        };
    });
})();
