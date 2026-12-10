// File: API_BILAN/doc/js/donnees_calottes.js
// Desc: Figures des cartes des calottes (doc/equation.html) : nombre de dômes des PaleoDEM, volumes contre Bedmap2 / BedMachine,
//       surface du plateau antarctique contre les stations, rebond du socle contre la Laurentide, précipitation GPCP et sa mise à l'échelle de
//       Clausius-Clapeyron, écart-type de Seguinot & Rogozhina, Braithwaite, stations du Groenland ouest, cycle saisonnier contre
//       University of Delaware, temps de renouvellement. Constantes : CALOTTES.K, PALEOGEO, PHYS, MERIDIEN du moteur.
// Version 1.0.0
// Date: [November 28, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.

'use strict';

(function () {
    const T = window.TRACE, fr = T.fr, K = window.CALOTTES.K;

    T.carte('eq-calottes-bilan-integre', () => {
        const P = window.PALEOGEO, f = P.fractions_libre;
        const n = (b) => P.n_morceaux[b][0].map((v, i) => [f[i], v]);
        return {
            titre: 'Dômes, volumes et inversion de surface',
            panneaux: [{
                titre: 'Nombre effectif de dômes, carte de 0 Ma (PALEOGEO.n_morceaux)',
                x: { min: 0, max: 1, titre: 'part couverte du continent de la bande' }, y: { min: 0, max: 7, titre: 'N' }, hauteur: 170,
                series: [
                    { type: 'ligne', c: 1, nom: 'S_pol (Antarctique)', pts: n('S_pol') },
                    { type: 'ligne', c: 2, nom: 'N_pol', pts: n('N_pol') },
                    { type: 'points', c: 3, forme: 'losange', nom: 'calottes posées de 📱', pts: [
                        { x: 0.727, y: 1.04, t: 'Antarctique : 0,727 du continent, N = 1,04' }, { x: 0.063, y: 1.91, t: 'Groenland : 0,063 du continent, N = 1,91' }] }
                ]
            }, {
                titre: 'Volume de glace rapporté à la mesure',
                x: { min: 0.5, max: 1.05, titre: 'volume / volume mesuré' }, y: { cats: ['Antarctique', 'Groenland'] },
                series: [
                    { type: 'vlignes', c: 2, nom: 'mesure : Bedmap2 26,54·10⁶ km³ (📖, ferme τ) ; BedMachine v3 2,99·10⁶', pts: [{ v: 1, t: 'volume mesuré' }] },
                    { type: 'points', c: 7, forme: 'carre', nom: 'dôme unique', decal: -4, pts: [{ y: 0, x: 1, t: 'Antarctique 26,54 (par construction)' }, { y: 1, x: 2.26 / 2.99, t: 'Groenland 2,26·10⁶ km³ (−24 %)' }] },
                    { type: 'points', c: 1, nom: 'moteur (N dômes)', decal: 0, pts: [{ y: 0, x: 26.26 / 26.54, t: 'Antarctique N = 1,04 : 26,26 (−1,1 %)' }, { y: 1, x: 1.92 / 2.99, t: 'Groenland N = 1,91 : 1,92 (−36 %)' }] },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 même loi sur l’empreinte réelle', decal: 4, pts: [{ y: 0, x: 24.92 / 26.54, t: 'Antarctique 24,92·10⁶ km³ (−6,1 %)' }] }
                ]
            }, {
                titre: 'Surface du plateau antarctique : bilan d’énergie de la neige et vent de pente, contre les stations',
                x: { min: -58, max: -46, titre: 'T de surface annuelle [°C]' }, y: { cats: ['Pôle Sud', 'Dôme C', 'Vostok'] },
                series: [
                    { type: 'points', c: 2, forme: 'losange', nom: '🎯 stations (Fortuin & Oerlemans 1990 ; Aristidi 2005)', decal: -3, pts: [
                        { y: 0, x: -49.3, t: 'Pôle Sud −49,3 °C, 2835 m' }, { y: 1, x: -54.5, t: 'Dôme C −54,5 °C, 3233 m' }, { y: 2, x: -55.3, t: 'Vostok −55,3 °C, 3488 m' }] },
                    { type: 'points', c: 1, nom: 'moteur, 📱', decal: 3, pts: [
                        { y: 0, x: -50.37, t: 'Pôle Sud −50,37 °C (inversion 13,0 K, vent 5,3 m/s)' }, { y: 1, x: -53.93, t: 'Dôme C −53,93 °C (inversion 19,0 K, vent 2,9 m/s)' },
                        { y: 2, x: -54.77, t: 'Vostok −54,77 °C (inversion 16,2 K, vent 4,5 m/s)' }] }
                ]
            }],
            legende: '<span class="ecart">ÉCART</span> déclaré : le Groenland, étroit en longitude, manque 24 à 36 % de son volume — un dôme '
                + 'zonal ne voit pas sa forme. La surface de la glace sort d’un bilan d’énergie '
                + 'de la neige par saison, sous l’air libre de la zone et le vent de pente (Ball 1960) : inversion d’hiver forte au plateau, '
                + 'faible en été sur la neige qui fond (Groenland, été 1–3 K). Groenland : pente de surface 7,0 K/km (Fausto 2009, stations de la glace : 7,0) ; '
                + '<span class="ecart">ÉCART</span> de niveau −7 K, hérité de l’air polaire trop froid.'
        };
    });

    T.carte('eq-calottes-rebond-socle', () => {
        const g = window.CONV.RAYLEIGH_G_REF, an = window.CONST.AN_TROPIQUE_JOURS * window.CONV.SECONDS_PER_DAY;
        const tau = (l) => 4 * Math.PI * K.VISCOSITE_MANTEAU / (K.RHO_MANTEAU * g * K.LAMBDA_SUR_LARGEUR * l * 1e3) / an / 1e3;
        return {
            titre: 'Temps de rebond d’un demi-espace visqueux selon la largeur de la charge',
            panneaux: [{
                x: { min: 500, max: 4000, titre: 'largeur de la charge [km]' }, y: { min: 0, max: 12, titre: 'τ_b [ka]' },
                series: [
                    { type: 'ligne', c: 1, nom: 'τ_b = 4πη/(ρ_m g λ), η = 10²¹ Pa·s, λ = 2,22 × largeur', pts: T.courbe(tau, 500, 4000, 80) },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 Laurentide observée', pts: [{ x: 2500, y: 2.6, t: '2 500 km : 2,6 ka observés, ' + fr(tau(2500), 3) + ' ka calculés (−15 %)' }] },
                    { type: 'points', c: 2, forme: 'carre', nom: '📖 Fennoscandie (η et λ en viennent)', pts: [{ x: 1350, y: 4.4, t: '1 350 km : 4,4 ka observés, ' + fr(tau(1350), 3) + ' ka calculés' }] }
                ]
            }],
            legende: 'Schubert, Turcotte &amp; Olson 2001, tableau 5.1 ; constantes CALOTTES.K (VISCOSITE_MANTEAU, RHO_MANTEAU, '
                + 'LAMBDA_SUR_LARGEUR), pesanteur normale. Bandes de 0 Ma : Antarctique 1,19 ka, N_pol 0,94, N_mid 0,66.'
        };
    });

    T.carte('eq-neige-des-calottes', () => {
        const G = window.GPCP_PRECIPITATION, P2 = window.MERIDIEN.P2, ps = window.PHYS.pSatLiquide;
        const tMes = G.T_moyenne_C + 273.15, t2Mes = window.MERIDIEN.NORTH1981.T2_DEPART;
        const facteur = (t2) => (lat) => { const x = Math.sin(Math.abs(lat) * Math.PI / 180); return ps(tMes + t2 * P2(x)) / ps(tMes + t2Mes * P2(x)); };
        const col = (j) => G.lignes.map((l) => [l[0], l[j]]);
        return {
            titre: 'Précipitation mesurée GPCP v2.3 et sa mise à l’échelle de Clausius-Clapeyron',
            panneaux: [{
                titre: 'Climatologie ' + G.periode + ' par latitude (data/gpcp_precipitation.js)',
                x: { min: -90, max: 90, titre: 'latitude [°]', ticks: [-90, -60, -30, 0, 30, 60, 90] }, y: { min: 0, max: 2500, titre: 'kg m⁻² an⁻¹' },
                series: [
                    { type: 'ligne', c: 1, nom: 'terre', pts: col(1) },
                    { type: 'ligne', c: 2, nom: 'mer', pts: col(2) }
                ]
            }, {
                titre: 'Facteur W(T)/W(T_mes) d’un autre gradient, à T̄ = ' + fr(G.T_moyenne_C) + ' °C',
                x: { min: 0, max: 90, titre: 'latitude [°]', ticks: [0, 30, 60, 90] }, y: { min: 0.8, max: 2, titre: 'facteur' }, hauteur: 170,
                series: [
                    { type: 'hlignes', c: 7, nom: 'profil de la mesure, T₂ = ' + fr(t2Mes) + ' °C', pts: [{ v: 1, t: 'facteur 1' }] },
                    { type: 'ligne', c: 1, nom: 'T₂ = −25,2 °C (📱, carte du bilan méridien)', pts: T.courbe(facteur(-25.2), 0, 90, 60) },
                    { type: 'ligne', c: 4, tirets: true, nom: 'T₂ ≈ −23 °C (🦣)', pts: T.courbe(facteur(-23), 0, 90, 60) }
                ]
            }, {
                titre: 'Contrôles sur les calottes de la config de 🦣',
                x: { min: 100, max: 400, titre: 'kg m⁻² an⁻¹' }, y: { cats: ['Groenland', 'Antarctique'] },
                series: [
                    { type: 'intervalles', c: 3, nom: '🎯 mesuré', decal: 4, pts: [
                        { y: 0, de: 276, a: 324, t: 'Groenland 300 ± 24 (Bales et al. 2009)' }, { y: 0, de: 289, a: 385, t: 'Groenland 337 ± 48 (Burgess et al. 2010)' },
                        { y: 1, de: 178, a: 193, t: 'Antarctique, précipitation 178–193 (Behrangi et al. 2016)' }, { y: 1, de: 139, a: 147, t: 'Antarctique, accumulation nette 143 ± 4 (Arthern et al. 2006)' }] },
                    { type: 'points', c: 1, nom: 'modèle', decal: -4, pts: [{ y: 0, x: 233, t: 'Groenland 233' }, { y: 1, x: 264, t: 'Antarctique posé 264' }] }
                ]
            }],
            legende: '<span class="ecart">ÉCART</span> déclaré : des pôles plus chauds que ceux de la mesure portent plus de vapeur '
                + '(facteur ' + fr(facteur(-25.2)(80), 3) + ' à 80° pour T₂ = −25,2 °C, à T̄ égale) ; le Groenland reste sous la mesure. '
                + 'Rails des dépressions (40–65°) et contraste terre / mer viennent de la mesure.'
        };
    });

    T.carte('eq-fonte-bilan-energie', () => {
        const sig = (t) => K.SIGMA_FONTE_K + K.PENTE_SIGMA * Math.min(t, 0);
        const mm = 21 * window.CONV.SECONDS_PER_DAY / window.CONST.L_FUSION_GLACE;   // c₁ ≈ 21 W m⁻² K⁻¹ (carte) en mm d'eau / (K·jour)
        return {
            titre: 'Variabilité journalière, facteurs de fonte et stations du Groenland ouest',
            panneaux: [{
                titre: 'Écart-type des températures journalières (Seguinot & Rogozhina 2014, éq. 3)',
                x: { min: -30, max: 5, titre: 'moyenne du nœud [°C]' }, y: { min: 0, max: 7, titre: 'σ [K]' }, hauteur: 160,
                series: [{ type: 'ligne', c: 1, nom: 'σ = ' + fr(K.SIGMA_FONTE_K) + ' ' + fr(K.PENTE_SIGMA) + ' min(T, 0) (CALOTTES.K ; palier au-dessus de 0 °C)', pts: T.courbe(sig, -30, 5, 70) }]
            }, {
                titre: 'Fonte par degré-jour',
                x: { min: 0, max: 10, titre: 'mm d’eau par °C·jour' }, y: { cats: ['neige', 'glace'] },
                series: [
                    { type: 'vlignes', c: 1, nom: 'terme en T seul du moteur, c₁ ≈ 21 W m⁻² K⁻¹ (📱)', pts: [{ v: mm, t: fr(mm, 2) + ' mm/(K·jour)' }] },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 Braithwaite 1995', pts: [{ y: 0, x: 3, t: 'neige ~3' }, { y: 1, x: 8, t: 'glace ~8' }] }
                ]
            }, {
                titre: 'Stations S5, S6, S9 (67° N ; van den Broeke et al. 2008, table 2)',
                x: { min: 0, max: 1800, titre: 'altitude [m]' }, y: { min: 258, max: 270, titre: 'T à 2 m [K]' }, hauteur: 160,
                series: [{ type: 'points', c: 3, forme: 'losange', nom: '🎯 mesuré (7,0 K/km)', pts: [
                    { x: 490, y: 267.7, t: 'S5, 490 m : 267,7 K' }, { x: 1020, y: 263.4, t: 'S6, 1 020 m : 263,4 K' }, { x: 1520, y: 260.6, t: 'S9, 1 520 m : 260,6 K' }] }]
            }],
            legende: 'Le rapport fonte / degrés-jours du modèle et sa température aux stations sont à remesurer sur 📱 : la figure montre '
                + 'les mesures et le seul terme linéaire du bilan. Aucun facteur degrés-jours n’entre dans le moteur.'
        };
    });

    T.carte('eq-cycle-saisonnier-calcule', () => {
        const pts = [['N_pol', 18.8, 19.6, 'g'], ['S_pol', 12.1, 9.8, 'b'], ['N_mid', 14.3, 18.6, 'g'], ['S_mid', 6.5, 7.0, 'b'], ['tropiques N', 4.0, 5.8, 'b'], ['tropiques S', 4.0, 8.0, '']];
        return {
            titre: 'Cycle annuel des terres : calculé contre mesuré',
            panneaux: [{
                titre: 'Amplitude du premier harmonique (University of Delaware 1981–2010)',
                x: { min: 0, max: 22, titre: 'mesuré [K]' }, y: { min: 0, max: 22, titre: 'calculé 📱 [K]' }, hauteur: 220,
                series: [
                    { type: 'ligne', c: 7, tirets: true, nom: 'égalité', pts: [[0, 0], [22, 22]] },
                    { type: 'points', c: 1, nom: 'bande', pts: pts.map((p) => ({ x: p[1], y: p[2], t: p[0] + ' : ' + fr(p[1]) + ' mesuré, ' + fr(p[2]) + ' calculé', etiq: p[0], cote: p[3] })) }
                ]
            }, {
                titre: 'Retard sur l’insolation',
                x: { min: 0, max: 100, titre: 'jours' }, y: { cats: ['terres extratropicales', 'mers'] },
                series: [
                    { type: 'intervalles', c: 1, nom: 'calculé', decal: -3, pts: [{ y: 0, de: 17, a: 27, t: 'terres 17–27 j' }, { y: 1, de: 80, a: 93, t: 'mers 80–93 j' }] },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 mesuré (McKinnon et al. 2013, HadCRUT4)', decal: 4, pts: [{ y: 0, x: 28, t: 'terres 28 j' }, { y: 1, x: 58, t: 'mers 58 j' }] }
                ]
            }],
            legende: 'RMS 2,7 K ; N_mid et les tropiques au-dessus (même B pour la terre et la mer, co-albédo constant sur l’année). '
                + '<span class="ecart">ÉCART</span> : les mers retardent de 22 à 35 jours de trop. Aucune amplitude n’est posée.'
        };
    });

    T.carte('eq-inertie-calottes', () => ({
        titre: 'Temps de renouvellement des calottes posées de 📱',
        panneaux: [{
            x: { min: 1e3, max: 1e6, log: true, titre: 'années' }, y: { cats: ['Antarctique', 'calotte nord'] },
            series: [
                { type: 'bandeX', c: 3, nom: '🎯 temps de réponse 10⁴–10⁵ ans (Marshall & Clark 2002)', de: 1e4, a: 1e5 },
                { type: 'points', c: 1, nom: 'ρ_i H̄ / max(accumulation, fonte)', pts: [{ y: 0, x: 42100, t: 'Antarctique 42,1 ka' }, { y: 1, x: 2400, t: 'calotte nord 2,4 ka' }] }
            ]
        }],
        legende: 'La calotte nord, presque toute en fonte (carte de la fonte), se renouvelle hors de la fourchette.'
    }));
})();
