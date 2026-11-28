// File: API_BILAN/doc/js/donnees_surface.js
// Desc: Figures des cartes de l'albédo de surface et de la glace saisonnière (doc/equation.html) : albédos des matériaux du
//       moteur contre leurs mesures, étendues de banquise et de neige contre NSIDC / Rutgers, co-albédo par zone de North &
//       Coakley, ligne des arbres. Chiffres du modèle sur 📱 : ceux de la carte.
// Version 1.0.0
// Date: [November 28, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.

'use strict';

(function () {
    const T = window.TRACE, fr = T.fr;

    T.carte('eq-albedos-surfaces', () => {
        const A = window.EARTH['🪩🍰'];
        const lignes = [['🪩🍰🌊', 'océan (Fresnel)'], ['🪩🍰🎾', 'lave'], ['🪩🍰🌳', 'forêt'], ['🪩🍰🌍', 'terres'], ['🪩🍰🏜️', 'désert'],
            ['🪩🍰🌳❄️', 'forêt enneigée'], ['🪩🍰🏊', 'glace fondante'], ['🪩🍰🧊', 'glace / neige mouillée'], ['🪩🍰❄️', 'neige']];
        const idx = (cle) => lignes.findIndex((l) => l[0] === cle);
        return {
            titre: 'Albédos du moteur (EARTH[\'🪩🍰\']) et leurs mesures',
            panneaux: [{
                x: { min: 0, max: 1, titre: 'albédo' }, y: { cats: lignes.map((l) => l[1]) },
                series: [
                    { type: 'intervalles', c: 2, nom: 'mesures (fourchette)', decal: 4, pts: [
                        { y: idx('🪩🍰🌳'), de: 0.09, a: 0.15, t: 'forêt sans neige, MODIS 0,09–0,15 (Jia et al. 2022)' },
                        { y: idx('🪩🍰🌍'), de: 0.15, a: 0.22, t: 'arbustes, prairies, cultures 0,15–0,22 (Jia et al. 2022)' },
                        { y: idx('🪩🍰🌳❄️'), de: 0.33, a: 0.45, t: 'forêt boréale enneigée ~0,33 à 0,40–0,45 (Jia et al. 2022)' },
                        { y: idx('🪩🍰❄️'), de: 0.80, a: 0.90, t: 'neige propre 0,80–0,90 (Warren & Wiscombe 1980)' }] },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 océan mesuré d’avion', decal: 4, pts: [
                        { y: 0, x: 0.057, t: '0,057 sur le disque (Taylor et al. 1996)' }, { y: 0, x: 0.06, t: '0,06 en lumière diffuse (Briegleb et al. 1986)' }] },
                    { type: 'points', c: 1, nom: 'valeur du moteur', decal: -3, pts: lignes.map((l, i) => ({ y: i, x: A[l[0]], t: l[1] + ' ' + fr(A[l[0]], 3) })) }
                ]
            }],
            legende: 'Océan : Fresnel d’une mer plane, indice ' + fr(window.EARTH.INDICE_EAU) + ' (EARTH.albedoFresnel). ⚠️ Lave et désert sans source.'
        };
    });

    T.carte('eq-glace-saisonniere-voit-soleil', () => {
        const cats = ['banquise arctique, mars', 'banquise arctique, sept.', 'banquise antarct., sept.', 'banquise antarct., fév.', 'neige HN, janvier', 'neige HN, août'];
        const mes = [[15, 15, '~15 (NSIDC)'], [4, 6, '~4–6 (NSIDC)'], [18, 19, '~18–19 (NSIDC)'], [3, 3, '~3 (NSIDC)'], [45, 47, '~45–47 (Rutgers)'], [2, 4, '~2–4 (Rutgers)']];
        const mod = [17.0, 0.45, 21.8, 0, 60.9, 0];
        return {
            titre: 'Étendues de glace et de neige sur 📱 contre les climatologies 1981–2010',
            panneaux: [{
                x: { min: 0, max: 65, titre: 'étendue [10⁶ km²]' }, y: { cats: cats },
                series: [
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 observé (valeurs approchées)', decal: 4, pts: mes.map((m, i) => ({ y: i, x: (m[0] + m[1]) / 2, ex: m[0] === m[1] ? null : [m[0], m[1]], t: cats[i] + ' : ' + m[2] })) },
                    { type: 'points', c: 1, nom: 'modèle', decal: -3, pts: mod.map((v, i) => ({ y: i, x: v, t: cats[i] + ' : ' + fr(v) })) }
                ]
            }],
            legende: '<span class="ecart">ÉCART</span> déclaré : le cycle est trop ample — trop de glace l’hiver, presque pas de banquise pérenne '
                + 'l’été (pas d’enthalpie de glace d’une année à l’autre). Concentration de la banquise du moteur (NSIDC, aire / étendue) : '
                + fr(window.EARTH.CONCENTRATION_BANQUISE.N, 3) + ' au nord, ' + fr(window.EARTH.CONCENTRATION_BANQUISE.S, 3) + ' au sud.'
        };
    });

    T.carte('eq-bilan-energie-meridien', () => {
        const M = window.MERIDIEN, P2 = M.P2, Z = window.EARTH.ZONES;
        const obs = (x) => 0.681 - 0.202 * P2(x);
        const zones = ['tropiques', 'latitudes moyennes', 'pôles'];
        return {
            titre: 'Co-albédo par zone et gradient de température',
            panneaux: [{
                titre: 'Co-albédo observé (North & Coakley 1979)',
                x: { min: 0, max: 1, titre: 'x = sin φ', ticks: [0, Z[0].x1, Z[1].x1, 1], fmt: (v) => fr(Math.asin(v) * 180 / Math.PI, 2) + '°' },
                y: { min: 0.3, max: 0.85, titre: 'co-albédo' }, hauteur: 160,
                series: [{ type: 'ligne', c: 2, nom: '0,681 − 0,202 P₂(x)', pts: T.courbe(obs, 0, 1, 60) }]
            }, {
                titre: 'Moyenne de zone au poids solaire',
                x: { min: 0.4, max: 0.8, titre: 'co-albédo' }, y: { cats: zones },
                series: [
                    { type: 'points', c: 1, nom: 'modèle 📱', decal: -3, pts: [0.737, 0.701, 0.482].map((v, i) => ({ y: i, x: v, t: zones[i] + ' ' + fr(v) })) },
                    { type: 'points', c: 3, forme: 'losange', nom: '🎯 observé', decal: 4, pts: [0.758, 0.642].map((v, i) => ({ y: i, x: v, t: zones[i] + ' ' + fr(v) })) },
                    { type: 'points', c: 2, forme: 'carre', nom: '📖 observé, a servi à choisir une forme', decal: 4, pts: [{ y: 2, x: 0.520, t: 'pôles 0,520' }] }
                ]
            }, {
                titre: 'Écart à la moyenne du globe, T₂ P₂(x)',
                x: { min: 0, max: 1, titre: 'x = sin φ', ticks: [0, Z[0].x1, Z[1].x1, 1], fmt: (v) => fr(Math.asin(v) * 180 / Math.PI, 2) + '°' },
                y: { min: -32, max: 16, titre: 'K' }, hauteur: 170,
                series: [
                    { type: 'ligne', c: 2, nom: '📖 observé T₂ = ' + fr(M.NORTH1981.T2_DEPART) + ' °C (D ajusté dessus)', pts: T.courbe((x) => M.NORTH1981.T2_DEPART * P2(x), 0, 1, 60) },
                    { type: 'ligne', c: 1, nom: 'modèle 📱 T₂ = −25,2 °C', pts: T.courbe((x) => -25.2 * P2(x), 0, 1, 60) }
                ]
            }],
            legende: 'Tropiques à 3 % de la mesure ; <span class="ecart">ÉCART</span> : les latitudes moyennes absorbent 9 % de trop, les pôles '
                + 'sont plus chauds (T₂ moins négatif). B = ' + fr(M.NORTH1981.B) + ', D = ' + fr(M.NORTH1981.D) + ' W m⁻² °C⁻¹ (MERIDIEN.NORTH1981).'
        };
    });

    T.carte('eq-foret-ligne-des-arbres', () => {
        const F = window.ALBEDO.FORET;
        const bandes = ['N_pol', 'N_mid', 'tropiques', 'S_mid', 'S_pol'], part = [0.387, 0.458, 0.458, 0.433, 0];
        return {
            titre: 'Ligne des arbres et forêt des bandes sur 📱',
            panneaux: [{
                titre: 'Latitude de la ligne des arbres',
                x: { min: 50, max: 76, titre: 'latitude [°]' }, y: { cats: ['hémisphère sud', 'hémisphère nord'] },
                series: [
                    { type: 'intervalles', c: 3, nom: '🎯 observé', decal: 4, pts: [{ y: 0, de: 54.7, a: 55.3, t: 'forêt la plus australe ~55° S (Terre de Feu)' }, { y: 1, de: 67, a: 72, t: '67–72° N (Walker et al. 2005)' }] },
                    { type: 'points', c: 1, nom: 'modèle', decal: -3, pts: [{ y: 0, x: 54, t: '~54° S' }, { y: 1, x: 73, t: '~73° N (72° N boisé à 85 %, 75° N nu)' }] }
                ]
            }, {
                titre: 'Part des terres sous la forêt',
                x: { min: 0, max: 0.6, titre: 'part des terres' }, y: { cats: bandes },
                series: [
                    { type: 'vlignes', c: 2, nom: 'part préagricole 0,31 × 6,0/4,06 (FAO 2020 ; Williams 2006)', pts: [{ v: F.PART_PREAGRICOLE, t: fr(F.PART_PREAGRICOLE, 3) }] },
                    { type: 'barres', c: 1, nom: 'modèle 📱', pts: part.map((v, i) => ({ y: i, x: v, t: bandes[i] + ' ' + fr(v) })) }
                ]
            }],
            legende: 'Au sud la loi passe ; au nord, <span class="ecart">EN LIMITE</span> : la ligne du modèle est 1 à 6° trop au nord '
                + '(été de 61–68° N trop chaud), la neige masquée par la forêt va trop loin. Seuils de Paulsen &amp; Körner 2014 : '
                + F.SAISON_JOURS + ' jours ≥ ' + fr(F.T_JOUR_C) + ' °C, ' + fr(F.T_SAISON_C) + ' °C en moyenne sur eux (ALBEDO.FORET).'
        };
    });
})();
