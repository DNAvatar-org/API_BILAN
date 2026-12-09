// File: API_BILAN/physics/saisons.js - Trois boîtes de chaque bande de latitude (calotte, terre libre, mer libre) : moyenne annuelle et cycle annuel
// Desc: Je calcule la température de surface de la calotte, de la terre libre et de la mer libre de chaque bande (zone du bilan méridien × hémisphère) :
//       moyenne annuelle ET cycle annuel, au lieu de poser des amplitudes. C'est le bilan d'énergie diffusif de North, Cahalan &
//       Coakley 1981 (Rev. Geophys. Space Phys. 19:91, éq. 54–58), avec trois boîtes par bande — sa calotte, sa terre libre et sa
//       mer libre — couplées par l'air qui passe de l'une à l'autre, résolu harmonique par harmonique (n = 0 annuel moyen, n = 1
//       annuel, n = 2 semi-annuel) :
//
//           Z_n T̂_n = F_n,     T(t) = T_boîte + Im[T̂₁ e^{iωt}] + Re[T̂₂ e^{2iωt}],     t compté depuis l'équinoxe de printemps
//
//         · forçage : harmoniques de l'insolation journalière moyennée sur la bande, À LA DATE (orbite La2004 de physics/orbite.js :
//           obliquité, excentricité et précession — le terme en e cos(λ − ϖ) compris), sur le calendrier de Kepler de 73 pas
//           depuis l'équinoxe ; × co-albédo de la COLONNE de la boîte (calotte, terre libre ou mer libre, physics/meridien.js) × Soleil
//           de l'époque ; la TERRE DE CHAQUE LATITUDE est forcée par l'insolation de sa latitude (Berger 1978 : celle du point, non
//           la moyenne de la bande — à 31° N, 0,73 fois celle de 30–60° N ; à 28° N, 2,1 fois celle de 0–30° N), la mer et la
//           calotte de la bande à leur cycle de bande ;
//           Insolation de la date = insolation de l'orbite de 1950 (ORBITE.REFERENCE) + écart d'ORBITE à 1950 ; hors de
//           la solution (avant −51 Ma) : orbite circulaire à l'obliquité de l'époque (❔ moyenne sur une précession inconnue) ;
//         · moyenne annuelle (n = 0) : la bande du bilan méridien (T̄ − dT_b, MERIDIEN.ecartsBandes : le profil des deux hémisphères
//           porte l'écart d'une bande à sa zone), plus l'écart de chaque boîte dans la bande, forcé par l'écart de son co-albédo à
//           celui de la bande (somme nulle sur la bande) ;
//         · impédance de la terre : B + n(n+1) D + i nω C_air + e_sol √(i nω) — rayonnement et diffusion méridienne (B, D de
//           North 1981, MERIDIEN.NORTH1981), air couplé à la surface, chaleur conduite dans le sol semi-infini (effusivité e_sol) ;
//           C_air = l'atmosphère de 1 m d'eau du jeu de McKinnon et al. 2013 (Table 1 : celle qu'advecte leur u, sur leur couche de
//           mélange), soit la part K.PART_AIR de la colonne c_p p/g de l'époque ;
//         · impédance de la mer : part libre g' = 1 − g, couche de mélange B + n(n+1) D + i nω (C_eau + C_air) ; part gelée g,
//           glace B + n(n+1) D + i nω C_air + k_i q coth(q h_i), dalle sur l'eau à son point de gel (équation de la chaleur,
//           Carslaw & Jaeger 1959), q = √(i nω/κ_i), épaisseur de Stefan h_i = √(2 k_i FDD / (ρ_i L_f)), g et les degrés-jours
//           de gel FDD tirés du cycle de la mer elle-même (plus petite racine, balayage puis dichotomie) ;
//         · couplage terre libre–mer : ν = u C_air / (2π R cos φ), l'air traverse la bande en un temps 2π R cos φ / u et y
//           échange sa chaleur (réduction à deux boîtes de McKinnon, Stine & Huybers 2013, éq. 3, à leurs u, C_a et C_o). L'air de la
//           terre libre traverse le continent de la bande (calotte comprise : la glace ne déplace pas la côte) sur la distance de la
//           terre libre à la côte, r fois celle de toute la terre émergée : ν/((p_C + p_L) r) par m² de terre libre,
//           ν p_L/((p_C + p_L) r p_M) par m² de mer libre ; r = distanceLibre, PALEOGEO.r_libre (calculé sur la carte PaleoDEM,
//           paleodem_zones.py) à la part p_C/(p_C + p_L) de la terre que couvre la calotte, 1 sans calotte (ν/p_L et ν/p_M : les deux
//           boîtes) et avant 540 Ma (❔ sans carte) ;
//         · CALOTTE (MERIDIEN.surfacesBandes : sa part p_C de la bande, terre émergée et plateau) : l'air de la bande hors calotte
//           (terre libre et mer libre au prorata de leurs aires) la traverse sur sa corde moyenne πR/2 (R : rayon d'UN des N dômes de
//           la calotte, √(p_C A_bande/(N π)), N = CALOTTES.nDomes : ses morceaux connexes sur la carte) et y échange sa chaleur, le
//           même raisonnement que ν à l'échelle du dôme : κ = 2 u C_air / (π R) par m² de calotte ; il en rend l'écart à l'air hors calotte, κ' = κ p_C/(p_L + p_M) par m² de terre libre ou de mer. L'albédo
//           d'une calotte refroidit donc d'abord son propre air, et l'air de la bande par ce qu'il en emporte ; une petite calotte
//           (κ grand) a l'air de la bande, une grande le sien ;
//         · terre de la bande : la terre ÉMERGÉE de PALEOGEO à la date (CALOTTES.parts), moins la calotte qui la couvre : la terre
//           libre ; la mer libre est le reste ;
//         · TERRE DE CHAQUE LATITUDE (latitudes, terreDe) : la part de terre f de la cellule en x du point (la terre des tranches de
//           la carte qu'elle recouvre, au prorata de l'aire : Σ f Δx = la terre de la bande) règle son couplage à la mer de la bande — l'air qui fait le tour de la latitude, en 2π R cos φ / u, passe la part f de son trajet sur la terre (McKinnon et
//           al. 2013 à la part de terre et au cercle de la latitude) : f Z_n T + ν_φ (T − M_n) = f F_n ; les îles d'une mer gelée ont
//           l'été de la mer, l'intérieur d'un continent le sien. Sens unique : la mer de la bande échange avec la terre de la bande ;
//         · TEMPÉRATURE D'UN POINT de latitude x = sin |φ| (temperaturePoint, la seule) : sa boîte plus le profil méridien dans la
//           bande, T(h x) − T_bande, au cycle de sa boîte (annuel et semi-annuel) ; ARC GELÉ d'un point (arc) : ses nœuds de
//           l'année (ceux du bilan des calottes) sous le seuil de gel, interpolés linéairement entre eux, et ses degrés-jours de gel ;
//           sur la mer, arc gelé de la CELLULE (arcCellule) : la température répartie sur l'écart W entre ses bords ;
//         · glace de mer : chaque latitude de la bande (N_X points) gèle sous 271,15 K avec SA part gelée g_i, SON épaisseur de
//           Stefan h_i et donc SON impédance, échangeant avec la mer de la bande par l'air de son cercle (ν_φ, à sa part de mer) ;
//           la mer de la bande a la moyenne g de ses latitudes et leur épaisseur moyenne h ; la SURFACE de la glace de chaque
//           latitude a son propre cycle, celui de sa dalle seule (gelée toute l'année à h_i) : sa fonte.
//       LU : par les calottes (physics/calottes.js : température d'un point de calotte = temperaturePoint de la boîte calotte de sa
//       bande, celle de sa marge et d'un sol nu = temperaturePoint de la boîte terre libre, cycle à la date de chaque sous-pas ; ⚠️ les
//       boîtes de la bande, pas encore la terre de la latitude de la cellule, terreDe)
//       et par la glace saisonnière (EARTH.glaceSaisonniere : arcs gelés de la terre et de la mer de chaque latitude, la terre pesant
//       par sa part de terre ; la part gelée g de la mer est la seule, pour l'aire, l'albédo et la masse de glace de mer du partage de
//       l'eau, h2o/calculations_h2o.js).
//       Contrôle (pas une entrée) : premier harmonique des terres mesuré (University of Delaware 1981–2010 ; ❔ valeurs sans script
//       de relevé, version des données non relevée).
//       Approximations DÉCLARÉES : ⚠️ l'air de la terre libre traverse le continent (calotte comprise) sur la distance de la terre
//       libre à la côte que donne la carte (PALEOGEO.r_libre : le long de la latitude, la calotte sur la terre la plus froide
//       d'abord, ⚠️ classée par T₂ P₂(sin φ) − Γ z, un classement et non une température ; ❔ r = 1 avant 540 Ma, sans carte) ; trois boîtes par bande, la terre de chaque latitude couplée à leur mer (⚠️ ν réduit à une traversée :
//       de la bande, à son milieu, et de chaque latitude pour sa terre ; ⚠️ part de terre des tranches de 5° que recouvre la cellule
//       du point, uniforme en x dans chaque tranche, sans longitude : un continent et un archipel de même part ont le même été) ; ⚠️ n = 2 pour le mode
//       semi-annuel ; co-albédo de chaque boîte constant sur l'année ; glace de mer
//       pondérée par sa part de l'année g, au cycle de la fin du clic ; ⚠️ chaque latitude de mer échange avec la mer moyenne de sa
//       bande, pas avec ses voisines ; ⚠️ mesures posées faute d'équation : couche de mélange, vitesse de l'air et part de la
//       colonne d'air qu'elle advecte, effusivité du sol. Calendrier de Kepler et insolation d'une orbite : ceux de physics/orbite.js.
// Version 2.19.0 — glace de mer : arc gelé de la CELLULE de chaque latitude (sa température répartie entre ses bords), non plus de son centre.
// Version 2.18.0 — terre : écart W de température entre les bords de la cellule de chaque latitude (part pérenne du manteau neigeux).
// Version 2.17.0 — glace de mer en mélange λ ; moyenne de bande = profil méridien résolu (extrapolation Rb retirée).
// Date: [December 9, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.

(function () {
    'use strict';

    const K = {
        CP_EAU_MER: 3991.87,       // [J/(kg·K)] c_p⁰ de l'eau de mer (TEOS-10, IOC et al. 2010)
        // Neige de la banquise : densité MESURÉE 300 kg/m³ (Warren et al. 1999) ; conductivité effective 0,30 W m⁻¹ K⁻¹ (❔ tirée des
        // profils de température, Perovich et al. 1997 ; Maykut & Untersteiner 1971 ; la sonde à aiguille donne 0,14 ± 0,03, Sturm et al.
        // 2002, JGR 107(C10) : la fourchette 0,14–0,33 est le premier suspect sur l'épaisseur de la glace).
        RHO_NEIGE_MER: 300,        // [kg/m³]
        K_NEIGE_MER: 0.30,         // [W/(m·K)]
        H_MELANGE_M: 75,           // [m] ❔ couche de mélange de l'océan, paramètre posé du modèle idéalisé de McKinnon et al. 2013
        VENT_M_S: 6.1,             // [m/s] ⚠️ vitesse de traversée des masses d'air, rétrotrajectoires HYSPLIT à 45–50° N
                                   //       (McKinnon et al. 2013)
        PART_AIR: 0.403,           // [-] part de la colonne d'air couplée à la surface et advectée à VENT_M_S : l'atmosphère de 1 m
                                   //     d'eau, 4,18e6 J m⁻² K⁻¹, du jeu de McKinnon et al. 2013 (Table 1, avec u et la couche de
                                   //     mélange), rapportée à la colonne de 1 atm, c_p p₀/g = 1005 × 101 325 / 9,81 = 1,038e7 J m⁻² K⁻¹ ;
                                   //     ⚠️ la même part de la colonne à toute époque
        EFFUSIVITE_SOL: 1500,      // [J m⁻² K⁻¹ s^-½] ⚠️ effusivité √(kρc) d'un sol minéral : ordre de grandeur, sans source
        GLACE_MAX: 200,            // évaluations du point fixe de l'épaisseur de la glace de mer : au-delà, crash — numérique
        GLACE_SIMPLE: 8,           // itérations simples de ce point fixe avant l'encadrement (pente proche de 1) — numérique
        GLACE_TOL: 1e-7,           // [-] précision sur la part gelée de l'année g, et résidu relatif sur l'épaisseur h — numérique
        GLACE_BALAYAGE: 20,        // pas du balayage de g ∈ [0, 1] avant la dichotomie — numérique
        GLACE_TOL_BANDE: 1e-4,     // [-] résidu relatif sur l'épaisseur h de la mer de la bande (son impédance) — numérique
        N_X: 10,                   // latitudes de la bande, uniformes en x = sin φ, du forçage — numérique
        CACHE_LIGNES: 400          // lignes de la table La2004 gardées en cache (comme ORBITE) — numérique
    };
    const DEG = Math.PI / 180;

    // Nombres complexes [re, im]
    const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
    const div = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
    const add = (a, b) => [a[0] + b[0], a[1] + b[1]];

    /** Date du forçage pour un âge [années avant 2025] : les deux lignes de la table La2004 qui l'encadrent (ORBITE.encadrement),
     *  hors = date hors de la solution (avant −51 Ma) et l'obliquité de son orbite de référence (reference : circulaire à
     *  l'obliquité de l'époque, 📜⚾ ; dans la solution, l'obliquité est celle des lignes : null). */
    const date = (age) => {
        const hors = !window.ORBITE.valide(age);
        return Object.assign(window.ORBITE.encadrement(age), { hors: hors, obliquite: hors ? window.DATA['📜']['⚾'] : null });
    };
    /** Clé d'une orbite pour les caches : ses lignes et, hors de la solution, son obliquité. */
    const cle = (o) => o.k + ':' + o.w + (o.hors ? 'h' + o.obliquite : '');
    let _moyenne = null;
    /** Orbite MOYENNE de ageDebut à ageFin [années avant 2025, ageDebut ≥ ageFin], sur la précession et l'obliquité : circulaire —
     *  la moyenne sur la précession efface les termes en e cos(λ − ϖ) (❔ termes en e² négligés) — à l'obliquité moyenne de La2004
     *  sur l'intervalle, un échantillon par ligne de la table ; hors de la solution, l'obliquité de l'époque (📜⚾ ; ❔ pour un
     *  intervalle à cheval sur −51 Ma, celle que 📜⚾ porte à la date du calcul). Lue par la part ancienne d'un clic
     *  (physics/calottes.js) ; la dernière est gardée (un clic la relit à chaque itération). */
    // Réf : Laskar et al. 2004, A&A 428:261 — doc/equation.html#eq-fonte-insolation-orbite
    function moyenne(ageDebut, ageFin) {
        const eps0 = window.DATA['📜']['⚾'], c = ageDebut + ':' + ageFin + ':' + eps0;
        if (_moyenne === null || _moyenne.c !== c) {
            const n = Math.max(1, Math.ceil((ageDebut - ageFin) / window.LA2004.pasAns));
            let ecart = 0;
            for (let i = 0; i < n; i++) {
                const age = ageFin + (i + 0.5) * (ageDebut - ageFin) / n;
                if (window.ORBITE.valide(age)) ecart += window.ORBITE.obliquiteDeg(age) - eps0;
            }
            _moyenne = { c: c, o: { k: window.ORBITE.N_LIGNES, w: 0, hors: true, obliquite: eps0 + ecart / n } };
        }
        return _moyenne.o;
    }

    /** Soleil de l'époque rapporté au Soleil actuel (luminosités, compute.js et CONST.L_SOLEIL_W) : l'insolation d'astronomie.js est
     *  celle du Soleil actuel. */
    const soleil = () => window.DATA['☀️']['🔋☀️'] / window.CONST.L_SOLEIL_W;

    const _circulaires = new Map();
    /**
     * Insolation de l'orbite de référence, en sommes CUMULÉES par pas à la latitude entière demandée — la forme des lignes
     * d'anomalie d'ORBITE ({ ligne(lat) }, lue par ORBITE.sommeAnomalie). Dans la solution La2004 : l'orbite de 1950, celle dont
     * ORBITE donne l'écart (ORBITE.REFERENCE) ; hors de la solution (o.hors) : orbite circulaire à l'obliquité de l'orbite (o.obliquite)
     * (ORBITE.insolationCumulee) — aucune phase de précession n'y est connue, et la moyenne sur la précession efface les termes en
     * e cos(λ − ϖ) (❔ termes en e² négligés ; l'orbite de 1950, périhélie en janvier, donnerait un été austral plus fort à toutes
     * les époques anciennes).
     * Réf : Berger 1978, J. Atmos. Sci. 35:2362 ; Laskar et al. 2004, A&A 428:261 — doc/equation.html#eq-fonte-insolation-orbite
     */
    function reference(o) {
        if (!o.hors) return window.ORBITE.REFERENCE;
        const eps = o.obliquite * DEG, c = eps.toFixed(8);
        if (!_circulaires.has(c)) {
            _circulaires.set(c, window.ORBITE.insolationCumulee({ obliquite: eps, excentricite: 0, varpi: 0 }));
            if (_circulaires.size > K.CACHE_LIGNES) _circulaires.delete(_circulaires.keys().next().value);
        }
        return _circulaires.get(c);
    }

    /** Points d'une bande : N_X points uniformes en x = sin |φ| (moyenne de bande = moyenne de surface), { x, lat } ; lat = latitude
     *  entière [°] (la résolution d'ORBITE), du signe de l'hémisphère. */
    const points = (b) => Array.from({ length: K.N_X }, (_, i) => {
        const x = b.x0 + (b.x1 - b.x0) * (i + 0.5) / K.N_X;
        return { x: x, lat: b.h * Math.round(Math.asin(x) / DEG) };
    });

    /**
     * [m²/m²] Part de terre émergée de chaque point de la bande b (SAISONS.points). Un point représente sa cellule en x = sin |φ|,
     * [x_i, x_i + Δx], Δx = (x1 − x0)/N_X, et reçoit la terre des tranches de latitude de la carte qu'elle recouvre, au prorata de
     * l'aire (CALOTTES.geographie : PALEOGEO.tranches tranches d'égale largeur en latitude, cellules de terre émergée — classe de
     * socle au-dessus de 0 m, la règle de CALOTTES ; la terre d'une tranche, uniforme en x sur la tranche) :
     *   f_i = [Λ(x_i + Δx) − Λ(x_i)] / Δx,   Λ(x) = terre de la bande entre x0 et x [part de la bande × (x1 − x0)],
     * d'où Σ f_i Δx = Λ(x1) = E (x1 − x0) : la moyenne des points est la terre E de la bande. Hors de la carte (avant son premier âge,
     * CALOTTES.geographie pose toute la terre au milieu de la bande), la terre de la bande partout.
     * Réf : Scotese & Wright 2018, PALEOMAP PaleoDEMs (doi:10.5281/zenodo.5460860) — doc/equation.html#eq-cycle-saisonnier-calcule
     */
    function terreLatitudes(b, gb, E) {
        const G = window.PALEOGEO, nT = G.tranches, nK = G.socle_bornes_m.length + 1, DEG = Math.PI / 180;
        if (window.INTERIEUR.ageCourant() / 1e6 > G.ages_Ma[G.ages_Ma.length - 1]) return points(b).map(() => E);
        const emergee = (k) => k > 0 && G.socle_bornes_m[k - 1] >= 0;   // classe de socle au-dessus de 0 m (la règle de CALOTTES)
        const l0 = Math.asin(b.x0) / DEG, dl = (Math.asin(b.x1) / DEG - l0) / nT;
        const bord = Array.from({ length: nT + 1 }, (_, j) => Math.sin((l0 + j * dl) * DEG));   // limites des tranches en x
        // Λ aux limites des tranches (cumul) et densité de terre en x de chaque tranche (sa part de terre).
        const cumul = [0], densite = [];
        for (let j = 0; j < nT; j++) {
            let e = 0;
            for (let k = 0; k < nK; k++) if (emergee(k)) e += gb.aire[j * nK + k];
            cumul.push(cumul[j] + e * (b.x1 - b.x0));
            densite.push(e * (b.x1 - b.x0) / (bord[j + 1] - bord[j]));
        }
        const Lambda = (x) => {   // x dans la tranche j, la dernière dont la limite basse est sous x (x1 : la dernière tranche)
            let j = 0;
            while (j < nT - 1 && bord[j + 1] <= x) j++;
            return cumul[j] + densite[j] * (x - bord[j]);
        };
        const dx = (b.x1 - b.x0) / K.N_X;
        return points(b).map((_, i) => (Lambda(b.x0 + (i + 1) * dx) - Lambda(b.x0 + i * dx)) / dx);
    }

    /** [m²/m²] Part de terre émergée de chaque point de la bande b à la date (terreLatitudes ; une bande toute mer ou toute terre :
     *  0 ou 1 partout) — lue par le co-albédo de chaque latitude du bilan méridien (MERIDIEN.resoudre). */
    function terrePoints(b) {
        const E = window.CALOTTES.parts()[b.cle].emerge;
        return E === 0 || E === 1 ? points(b).map(() => E) : terreLatitudes(b, window.CALOTTES.geographie()[b.cle], E);
    }

    /** [K] Température annuelle d'un point de latitude x = sin |φ| de la bande b, sur une surface de moyenne annuelle Tboite (boîte
     *  terre ou mer de la bande) : Tboite + T(b.h x) − T_b, le profil méridien de son hémisphère dans la bande (MERIDIEN.ecart en x
     *  signé, plus dT_b = T̄ − T_b de MERIDIEN.ecartsBandes : sa moyenne de bande est nulle). La seule température d'un point : glace
     *  saisonnière (arcs) et calottes. */
    // Réf : North, Cahalan & Coakley 1981, Rev. Geophys. Space Phys. 19:91 — doc/equation.html#eq-cycle-saisonnier-calcule
    // ❔ INTERPOLÉ (choix) : l'écart de la boîte à sa zone (terre, mer ou calotte) n'est pas constant dans la bande — il serait en
    // marche à 30° et 60° (📱 : la mer à 58° N était 5,4 K plus chaude qu'à 61° N) ; il varie linéairement en x autour du centre de
    // la bande, de pente centrée entre ses voisines du même hémisphère (cycles : pente), ce qui garde exactement la moyenne de bande.
    const temperaturePoint = (Tboite, b, x, pente) => Tboite + pente * (x - (b.x0 + b.x1) / 2) + window.MERIDIEN.ecart(b.h * x) + window.MERIDIEN.ecartsBandes()[b.cle];

    const _trig = new Map();
    /** sin θ_k, cos θ_k, sin 2θ_k, cos 2θ_k aux n nœuds de l'année, θ_k = 2π (k + ½)/n depuis l'équinoxe de printemps. */
    function trig(n) {
        if (!_trig.has(n)) {
            const th = Array.from({ length: n }, (_, k) => 2 * Math.PI * (k + 0.5) / n);
            _trig.set(n, { s: th.map(Math.sin), c: th.map(Math.cos), s2: th.map((t) => Math.sin(2 * t)), c2: th.map((t) => Math.cos(2 * t)) });
        }
        return _trig.get(n);
    }
    /** [K] Température aux nœuds de l'année (T, tableau de n = T.length nœuds, θ_k = 2π (k + ½)/n) d'une surface de moyenne annuelle
     *  Tp au cycle cyc = { a1, d1, r2, i2 } : Tp + a1 sin(θ − d1) + r2 cos 2θ − i2 sin 2θ. */
    function temperaturesNoeuds(Tp, cyc, T) {
        const tr = trig(T.length), ca = cyc.a1 * Math.cos(cyc.d1), sa = cyc.a1 * Math.sin(cyc.d1);   // a1 sin(θ − d1) = ca sin θ − sa cos θ
        for (let k = 0; k < T.length; k++) T[k] = Tp + ca * tr.s[k] - sa * tr.c[k] + cyc.r2 * tr.c2[k] - cyc.i2 * tr.s2[k];
        return T;
    }
    /** Part gelée (sous 0) d'un segment où l'écart au seuil va linéairement de a à b ; écart moyen sous le seuil sur cette part [K]. */
    const gele = (a, b) => (a === b ? (a < 0 ? 1 : 0) : Math.min(1, Math.max(0, a < b ? -a / (b - a) : b / (b - a))));
    const froid = (a, b) => -(Math.min(a, b) + Math.min(Math.max(a, b), 0)) / 2;
    /** [m] Épaisseur d'une glace de mer de la latitude x = sin |φ| de la bande b après fdd [°C·jour] degrés-jours de gel, gelée la part t
     *  de l'année, SOUS SA NEIGE : la conduction traverse en série la glace et la neige (modèle à couche zéro de Semtner 1976, J. Phys.
     *  Oceanogr. 6:379 ; Maykut & Untersteiner 1971), ρ_i L_f dh/dt = (T_f − T_s)/(h/k_i + h_s/k_s), intégrée à h_s constant :
     *    h = −(k_i/k_s) h_s + √((k_i h_s/k_s)² + 2 k_i FDD / (ρ_i L_f)).
     *  Neige h_s : la précipitation MESURÉE sur la mer de la latitude (CALOTTES.precipitation, GPCP à l'échelle de la vapeur de
     *  l'époque) tombée pendant la saison gelée, P t (1 an), en neige de 300 kg/m³ (📡 Warren et al. 1999, J. Climate 12:1814, mesures
     *  des stations dérivantes, peu de variation géographique), comptée à la MOITIÉ de son épaisseur finale (❔ neige moyenne de la
     *  saison de croissance, la neige s'accumule au fil du gel). k_s = K.K_NEIGE_MER. Sans neige, Stefan 1891. La seule : épaisseur de
     *  la dalle (cycles), masse de glace à fondre l'été (EARTH.glaceSaisonniere). ⚠️ Sans flux de chaleur de l'océan sous la glace ni
     *  mémoire d'une année à l'autre : une glace pérenne n'a qu'une année de croissance. */
    // Archimède : une neige plus lourde que la flottaison de la glace l'enfonce, l'eau de mer l'inonde et la change en glace
    // (glace de neige, Maksym & Jeffries 2000, JGR 105, doi:10.1029/2000JC900130) — la neige portée ne dépasse pas β h, β = (ρ_eau − ρ_glace) / ρ_neige ;
    // au-delà, la croissance suit la conduction de la glace sous β h de neige : h = √(2 k_eff FDD / (ρ_i L_f)), 1/k_eff = 1/k_i + β/k_s.
    const epaisseurGlaceMer = (b, x, t, fdd) => {
        const C = window.CONST, kI = C.K_GLACE, Q = 2 * fdd * window.CONV.SECONDS_PER_DAY / (C.RHO_GLACE * C.L_FUSION_GLACE);
        const hs = window.CALOTTES.precipitation(b, x, 'mer', 0) * t / K.RHO_NEIGE_MER / 2, a = kI / K.K_NEIGE_MER * hs;   // [m], [m]
        const h = -a + Math.sqrt(a * a + kI * Q), beta = (C.RHO_EAU_MER - C.RHO_GLACE) / K.RHO_NEIGE_MER;
        return hs <= beta * h ? h : Math.sqrt(Q / (1 / kI + beta / K.K_NEIGE_MER));
    };
    /**
     * Arc gelé d'un point de température annuelle Tp [K] au cycle cyc = { a1, d1, r2, i2 } (annuel et semi-annuel), sous le seuil Tf
     * [K] : T aux n = CALOTTES.K.NOEUDS nœuds de l'année (θ_k = 2π (k + ½)/n, les nœuds du bilan des calottes), écrite dans T, linéaire
     * entre deux nœuds ; f[k] = part gelée de l'intervalle du nœud k, [θ_k − π/n, θ_k + π/n]. Renvoie { t [-] part gelée de l'année,
     * fdd [°C·jour] degrés-jours de gel ∫ max(0, Tf − T) dt }. T et f : tableaux de travail de longueur n.
     */
    function arc(Tp, cyc, Tf, T, f) {
        const n = T.length, demi = window.CONST.AN_TROPIQUE_JOURS / (2 * n);   // [jour] demi-nœud
        temperaturesNoeuds(Tp, cyc, T);
        let t = 0, fdd = 0;
        for (let k = 0; k < n; k++) {
            const v = T[k] - Tf, a = (T[(k + n - 1) % n] - Tf + v) / 2, b = (v + T[(k + 1) % n] - Tf) / 2;   // écarts aux bords du nœud
            const pa = gele(a, v), pb = gele(v, b);
            f[k] = (pa + pb) / 2;
            t += f[k] / n;
            fdd += demi * (pa * froid(a, v) + pb * froid(v, b));
        }
        return { t: t, fdd: fdd };
    }
    // Arc gelé d'une CELLULE de mer [x_i − Δx/2, x_i + Δx/2] (Δx = (x1 − x0)/N_X, aire uniforme en x = sin |φ|) : sa température
    // annuelle va linéairement d'un bord à l'autre (profil méridien de temperaturePoint), écart W [K] entre ses bords ; à aire égale,
    // la température annuelle de la cellule est uniforme sur [Tp − W/2, Tp + W/2] autour de celle de son centre, au même cycle. La part
    // gelée de chaque intervalle et les degrés-jours sont leurs moyennes sur la cellule, en forme fermée : sur un segment où l'écart au
    // seuil va linéairement de u à w (bas l = min(u, w), longueur L = |w − u|), décalé de s uniforme sur [−W/2, W/2],
    //   part gelée  = [R(c₁) − R(c₂) − R(c₁ + L) + R(c₂ + L)] / (L W),   froid ∫ max(0, −écart) = [S(c₁) − S(c₂) − S(c₁ + L) + S(c₂ + L)] / (L W),
    //   c₁,₂ = l ∓ W/2, M(z) = max(0, −z), R = M²/2, S = M³/6 (L = 0 : [M(c₁) − M(c₂)]/W et [R(c₁) − R(c₂)]/W).
    // Le bord de glace avance ainsi DANS la cellule, continûment avec le climat (bord de glace continu en latitude, Wagner & Eisenman
    // 2015, J. Climate 28:3998) : au centre seul, une latitude passait d'un coup de « jamais au gel » à « gelée 28 % de l'année » (r142 :
    // S_mid pt 9, Δ +0,237 W/m² sur 0,01 K de T̄, 📱). Aucun paramètre : W est l'écart du profil du moteur entre les bords de la cellule.
    // ⚠️ Épaisseur de Stefan tirée des degrés-jours MOYENS de la cellule (parties jamais gelées comprises) : une glace naissante est
    // mince, elle s'épaissit avec la part gelée de la cellule.
    const R2 = (z) => (z < 0 ? z * z / 2 : 0), S3 = (z) => (z < 0 ? -z * z * z / 6 : 0);
    const geleCellule = (u, w, W) => {
        const l = Math.min(u, w), L = Math.abs(w - u), c1 = l - W / 2, c2 = l + W / 2;
        return L === 0 ? (Math.max(0, -c1) - Math.max(0, -c2)) / W : (R2(c1) - R2(c2) - R2(c1 + L) + R2(c2 + L)) / (L * W);
    };
    const froidCellule = (u, w, W) => {
        const l = Math.min(u, w), L = Math.abs(w - u), c1 = l - W / 2, c2 = l + W / 2;
        return L === 0 ? (R2(c1) - R2(c2)) / W : (S3(c1) - S3(c2) - S3(c1 + L) + S3(c2 + L)) / (L * W);
    };
    /** arc d'une cellule de mer d'écart W [K] entre ses bords (ci-dessus) : T aux nœuds au centre (Tp), f et fdd moyens de la cellule. */
    function arcCellule(Tp, W, cyc, Tf, T, f) {
        const n = T.length, demi = window.CONST.AN_TROPIQUE_JOURS / (2 * n);   // [jour] demi-nœud
        temperaturesNoeuds(Tp, cyc, T);
        let t = 0, fdd = 0;
        for (let k = 0; k < n; k++) {
            const v = T[k] - Tf, a = (T[(k + n - 1) % n] - Tf + v) / 2, b = (v + T[(k + 1) % n] - Tf) / 2;   // écarts aux bords du nœud
            f[k] = (geleCellule(a, v, W) + geleCellule(v, b, W)) / 2;
            t += f[k] / n;
            fdd += demi * (froidCellule(a, v, W) + froidCellule(v, b, W));
        }
        return { t: t, fdd: fdd };
    }
    /** [K] Écart W de température annuelle entre les bords de la cellule [x − Δx/2, x + Δx/2] (Δx = (x1 − x0)/N_X) du point x de la
     *  bande b, au profil du moteur (temperaturePoint) : la cellule couvre [Tp − W/2, Tp + W/2] autour de son centre (EARTH.manteauNeigeux, et arcCellule pour la glace de mer). */
    const ecartCellule = (Tboite, b, x, pente) => {
        const dx = (b.x1 - b.x0) / K.N_X;
        return Math.abs(temperaturePoint(Tboite, b, x + dx / 2, pente) - temperaturePoint(Tboite, b, x - dx / 2, pente));
    };
    /** Arc gelé gardé d'un point de la bande ({ x, lat }) : { x, lat, T, f, t, fdd } (arc, tableaux neufs). */
    const arcPoint = (p, Tp, cyc, Tf) => {
        const n = window.CALOTTES.K.NOEUDS, T = new Float64Array(n), f = new Float64Array(n);
        return Object.assign({ x: p.x, lat: p.lat, T: T, f: f }, arc(Tp, cyc, Tf, T, f));
    };
    /** Arc gelé gardé de la cellule de mer d'un point (arcCellule, tableaux neufs). */
    const arcPointCellule = (p, Tp, W, cyc, Tf) => {
        const n = window.CALOTTES.K.NOEUDS, T = new Float64Array(n), f = new Float64Array(n);
        return Object.assign({ x: p.x, lat: p.lat, T: T, f: f }, arcCellule(Tp, W, cyc, Tf, T, f));
    };

    /** Harmoniques { S0 [W/m²], F1, F2 [W/m², complexes] } de la moyenne de bande d'une série par pas, tirée de sommes cumulées P
     *  ({ ligne(lat) }) : f(θ) = S0 + Im[F1 e^{iθ}] + Re[F2 e^{2iθ}], θ = 2π (j + ½)/N_PAS. */
    function harmoniques(P) {
        const N = window.ORBITE.N_PAS, out = {};
        for (const b of window.CALOTTES.BANDES) {
            let S0 = 0, s1 = 0, c1 = 0, s2 = 0, c2 = 0;
            const pts = [];
            for (const p of points(b)) {
                const L = P.ligne(p.lat);
                let q1 = 0, k1 = 0, q2 = 0, k2 = 0;
                for (let j = 0; j < N; j++) {
                    const f = L[j + 1] - L[j], th = 2 * Math.PI * (j + 0.5) / N;
                    S0 += f; q1 += f * Math.sin(th); k1 += f * Math.cos(th); q2 += f * Math.sin(2 * th); k2 += f * Math.cos(2 * th);
                }
                s1 += q1; c1 += k1; s2 += q2; c2 += k2;
                pts.push({ F1: [2 * q1 / N, 2 * k1 / N], F2: [2 * k2 / N, -2 * q2 / N] });
            }
            const n = N * K.N_X;
            out[b.cle] = { S0: S0 / n, F1: [2 * s1 / n, 2 * c1 / n], F2: [2 * c2 / n, -2 * s2 / n], pts: pts };
        }
        return out;
    }

    const _harmRef = new Map(), _harmLigne = new Map();
    /** Harmoniques de l'écart à 1950 de la ligne k de la table La2004 (zéro au-delà de la table), en cache borné. */
    function harmoniquesLigne(k) {
        if (_harmLigne.has(k)) { const v = _harmLigne.get(k); _harmLigne.delete(k); _harmLigne.set(k, v); return v; }
        const v = harmoniques(window.ORBITE.anomalieLigne(k));
        _harmLigne.set(k, v);
        if (_harmLigne.size > K.CACHE_LIGNES) _harmLigne.delete(_harmLigne.keys().next().value);
        return v;
    }

    /**
     * Forçage solaire de chaque bande à la date o = { k, w, hors } (ORBITE.encadrement, hors = date hors de la solution) :
     * { cle: { S0, F1, F2, pts } } [W/m², Soleil actuel] — pts : { F1, F2 } de chacune des N_X latitudes de la bande (SAISONS.points),
     * l'insolation de la latitude elle-même, dont la moyenne est celle de la bande — ; référence + écart de la ligne k + w × (écart de la ligne k + 1 − celui de k).
     * Réf : Berger 1978, J. Atmos. Sci. 35:2362 ; Laskar et al. 2004, A&A 428:261 — doc/equation.html#eq-fonte-insolation-orbite
     */
    function forcage(o) {
        const r = reference(o), c = o.hors ? 'h' + o.obliquite.toFixed(8) : '1950';
        if (!_harmRef.has(c)) {
            _harmRef.set(c, harmoniques(r));
            if (_harmRef.size > K.CACHE_LIGNES) _harmRef.delete(_harmRef.keys().next().value);
        }
        const R = _harmRef.get(c), A0 = harmoniquesLigne(o.k), A1 = harmoniquesLigne(o.k + 1), w = o.w, out = {};
        const m = (a, b) => [(1 - w) * a[0] + w * b[0], (1 - w) * a[1] + w * b[1]];
        for (const b of window.CALOTTES.BANDES) {
            const x = R[b.cle], u = A0[b.cle], v = A1[b.cle];
            out[b.cle] = { S0: x.S0 + (1 - w) * u.S0 + w * v.S0, F1: add(x.F1, m(u.F1, v.F1)), F2: add(x.F2, m(u.F2, v.F2)),
                pts: x.pts.map((xp, i) => ({ F1: add(xp.F1, m(u.pts[i].F1, v.pts[i].F1)), F2: add(xp.F2, m(u.pts[i].F2, v.pts[i].F2)) })) };
        }
        return out;
    }

    /** [W/m²] Moyenne, sur chacun des n nœuds égaux de l'année (depuis l'équinoxe de printemps), d'une série par pas donnée en
     *  sommes cumulées P ({ ligne(lat) } : référence ou écart d'une ligne d'ORBITE), à la latitude entière lat. */
    function sommesNoeuds(P, lat, n) {
        const h = window.CONST.AN_TROPIQUE_JOURS / n, s = h * window.CONV.SECONDS_PER_DAY, out = new Float64Array(n);
        for (let j = 0; j < n; j++) out[j] = window.ORBITE.sommeAnomalie(P, lat, j * h, (j + 1) * h) / s;
        return out;
    }
    /** [W/m²] Insolation moyenne (Soleil actuel) de chacun des n nœuds de l'année à la latitude entière lat, à la date o :
     *  référence + écarts des deux lignes de la table qui encadrent la date. */
    // Réf : Berger 1978, J. Atmos. Sci. 35:2362 ; Laskar et al. 2004, A&A 428:261 — doc/equation.html#eq-fonte-insolation-orbite
    function noeuds(o, lat, n) {
        const R = sommesNoeuds(reference(o), lat, n), A0 = sommesNoeuds(window.ORBITE.anomalieLigne(o.k), lat, n);
        const A1 = sommesNoeuds(window.ORBITE.anomalieLigne(o.k + 1), lat, n);
        return R.map((v, j) => v + (1 - o.w) * A0[j] + o.w * A1[j]);
    }

    const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
    /**
     * Un harmonique des trois boîtes d'une bande — calotte C, terre libre L, mer libre M, parts p = { C, L, M } (p_A = p_L + p_M :
     * l'air hors calotte) — : impédances Z (calotte et terre libre) et ZM (mer ; null : mer fixe à son point de gel, T_M = 0), forçages
     * F = { C, L, M } [complexes, par W/m² d'insolation], échanges κ (calotte ↔ air hors calotte, par m² de calotte), κ' = κ p_C/p_A
     * (par m² hors calotte), ν (terre libre ↔ mer, par m² de bande) et rL (distance de la terre libre à la côte, rapportée à celle
     * de la terre sans calotte), E = (p_C + p_L) rL :
     *   C : (Z + κ) T_C − κ (p_L T_L + p_M T_M)/p_A = F_C
     *   L : (Z + κ' + ν/E) T_L − κ' T_C − (ν/E) T_M = F_L       M : (Z_M + κ' + ν p_L/(E p_M)) T_M − κ' T_C − (ν p_L/(E p_M)) T_L = F_M
     * Une boîte sans aire n'a pas d'équation : la terre libre prend l'air de la mer et inversement, la calotte celui de l'air hors
     * calotte. Élimination de Gauss sur les boîtes présentes (trois au plus). Renvoie { calotte, terre, mer } [complexes].
     * Réf : McKinnon, Stine & Huybers 2013, J. Climate 26:7852 ; North, Cahalan & Coakley 1981, Rev. Geophys. Space Phys. 19:91 — doc/equation.html#eq-cycle-saisonnier-calcule
     */
    function systeme(Z, ZM, F, p, kap, nu, rL) {
        // Terre libre ↔ mer : l'air traverse le continent (calotte comprise, p_C + p_L : la glace ne déplace pas la côte) sur la
        // distance de la terre libre à la côte, rL fois celle de la terre sans calotte (PALEOGEO.r_libre) ; la mer reçoit le même
        // flux, ν p_L/(E p_M).
        const E = (p.C + p.L) * rL, nL = p.L > 0 ? nu / E : 0, nM = p.L > 0 && p.M > 0 ? nu * p.L / (E * p.M) : 0;
        const pA = p.L + p.M, kp = p.C === 0 || pA === 0 ? 0 : kap * p.C / pA;
        const inc = ['C', 'L', 'M'].filter((k) => p[k] > 0 && (k !== 'M' || ZM !== null));
        const ligne = {
            C: () => ({ C: add(Z, [pA === 0 ? 0 : kap, 0]), L: [-kap * p.L / pA, 0], M: [-kap * p.M / pA, 0] }),
            L: () => ({ L: add(Z, [kp + (p.M > 0 ? nL : 0), 0]), C: [-kp, 0], M: [-nL, 0] }),
            M: () => ({ M: add(ZM, [kp + nM, 0]), C: [-kp, 0], L: [-nM, 0] })
        };
        const A = inc.map((k) => { const l = ligne[k](); return inc.map((c) => l[c]); }), y = inc.map((k) => F[k]), n = inc.length;
        for (let c = 0; c < n; c++) {
            for (let r = c + 1; r < n; r++) {
                const f = div(A[r][c], A[c][c]);
                for (let k = c; k < n; k++) A[r][k] = sub(A[r][k], mul(f, A[c][k]));
                y[r] = sub(y[r], mul(f, y[c]));
            }
        }
        const x = {};
        for (let r = n - 1; r >= 0; r--) {
            let v = y[r];
            for (let k = r + 1; k < n; k++) v = sub(v, mul(A[r][k], x[inc[k]]));
            x[inc[r]] = div(v, A[r][r]);
        }
        if (p.M > 0 && ZM === null) x.M = [0, 0];
        if (p.L === 0) x.L = x.M;
        if (p.M === 0) x.M = x.L;
        if (p.C === 0) x.C = [(p.L * x.L[0] + p.M * x.M[0]) / pA, (p.L * x.L[1] + p.M * x.M[1]) / pA];
        if (pA === 0) { x.L = x.C; x.M = x.C; }
        return { calotte: x.C, terre: x.L, mer: x.M };
    }

    /** Distance de la terre libre à la côte, rapportée à celle de la terre sans calotte, quand une calotte couvre la part f de la
     *  terre de la bande : PALEOGEO.r_libre aux parts PALEOGEO.fractions_libre, linéaire entre deux ; au-delà de la dernière part
     *  (0,95), sa valeur. */
    function distanceLibre(r, f) {
        const F = window.PALEOGEO.fractions_libre;
        let k = 0;
        while (k < F.length - 2 && F[k + 1] < f) k++;
        const t = Math.min(1, (f - F[k]) / (F[k + 1] - F[k]));
        return r[k] + t * (r[k + 1] - r[k]);
    }

    /** Cycle d'une surface : { a1 [K], d1 [rad] (retard sur le soleil), r2, i2 [K] (Re et Im de T̂₂) } ; T(θ) = T + a1 sin(θ − d1)
     *  + r2 cos 2θ − i2 sin 2θ, θ = 2π t / an depuis l'équinoxe de printemps. */
    const cycle = (T1, T2) => ({ a1: Math.hypot(T1[0], T1[1]), d1: -Math.atan2(T1[1], T1[0]), r2: T2[0], i2: T2[1] });
    /** Cycle d'une boîte ({ G1, G2 } : réponse par W/m² d'harmonique d'insolation) au forçage F de sa bande ({ F1, F2 }). */
    const cycleDe = (boite, F) => cycle(mul(boite.G1, F.F1), mul(boite.G2, F.F2));

    /**
     * Les trois boîtes de chaque bande (CALOTTES.BANDES) à l'état de DATA (T̄ = 🧮🌡️, écarts de zone MERIDIEN.ecarts ; terre
     * émergée de chaque bande, gravité et pression de l'époque à la date courante) :
     *   coA = { cle: { calotte, terre, mer } } co-albédos des colonnes d'un m² de calotte, de terre libre et de mer libre de chaque
     *   bande (physics/meridien.js, grandeur de travail de l'itération du bilan méridien) ; leurs parts de la bande :
     *   MERIDIEN.surfacesBandes (calottes du pas de la même itération).
     * Date du forçage de la moyenne annuelle et de la glace de mer : l'âge courant (fin du clic, date()).
     * Renvoie { cle: { calotte, terre, mer, glace, h_glace } }, calotte, terre (libre) et mer (libre) = { T [K] moyenne annuelle, G1, G2 [K/(W/m²), complexes]
     * réponse au forçage solaire de la bande, a1, d1, r2, i2 : cycle à cette date, arcs : arc gelé de chacun de ses points (arcPoint sur la terre, arcPointCellule sur la mer ;
     * terre sous CONST.T0_WATER, au cycle de la terre de sa latitude, avec son poids — sa part de terre ; mer sous
     * EARTH.T_FREEZE_SEAWATER_K) } ; terre.latitudes : la terre de la latitude de chaque point { x, poids, T, G1, G2 } ;
     * glace = part de l'année où la mer est gelée (moyenne de ses
     * latitudes), h_glace [m] épaisseur de Stefan moyenne de sa glace.
     * Réf : North, Cahalan & Coakley 1981, Rev. Geophys. Space Phys. 19:91 ; McKinnon, Stine & Huybers 2013, J. Climate 26:7852 ; Carslaw & Jaeger 1959, Conduction of Heat in Solids (Oxford University Press) — doc/equation.html#eq-cycle-saisonnier-calcule ; Stefan 1891, Ann. Phys. Chem. 42:269 — doc/equation.html#eq-mer-gelee
     */
    function cycles(coA) {
        const D = window.DATA, NCC = window.MERIDIEN.NORTH1981, dT = window.MERIDIEN.ecartsBandes();
        const Dt = window.MERIDIEN.diffusiviteT();   // [W m⁻² K⁻¹] la diffusivité du profil, sur T (une seule loi de transport)
        const F = forcage(date(window.INTERIEUR.ageCourant())), sol = soleil(), P = window.CALOTTES.parts(), GEO = window.CALOTTES.geographie();
        const Cair = K.PART_AIR * window.CONST.CP_AIR * D['🫧']['🎈'] * window.CONV.STANDARD_ATMOSPHERE_PA / D['📅']['🍎'];   // [J m⁻² K⁻¹] air couplé
        const Cmer = window.CONST.RHO_EAU_MER * K.CP_EAU_MER * K.H_MELANGE_M;                                            // [J m⁻² K⁻¹]
        const kI = window.CONST.K_GLACE;
        const eI = Math.sqrt(kI * window.CONST.RHO_GLACE * window.CONST.CP_GLACE);                            // effusivité de la glace
        const an = window.CONST.AN_TROPIQUE_JOURS, jour = window.CONV.SECONDS_PER_DAY;
        const omega = 2 * Math.PI / (an * jour);                                                               // [rad/s]
        const R = D['📜']['📐'] * 1000;
        // Co-albédo de chaque bande : moyenne de ses colonnes calotte, terre libre et mer libre (l'écart de chaque boîte s'y rapporte).
        const SB = window.MERIDIEN.surfacesBandes();
        const aB = {};
        for (const b of window.CALOTTES.BANDES) {
            const s = SB[b.cle], c = coA[b.cle];
            aB[b.cle] = s.calotte * c.calotte + s.terre * c.terre + s.mer * c.mer;
        }
        /** Moyennes annuelles des trois boîtes de la bande b (calotte, terre libre, mer libre) et leurs constantes de couplage. */
        const boites = (b) => {
            const fT = P[b.cle].emerge, Fb = F[b.cle], aC = coA[b.cle].calotte, aT = coA[b.cle].terre, aM = coA[b.cle].mer;
            const p = { C: SB[b.cle].calotte, L: SB[b.cle].terre, M: SB[b.cle].mer }, pA = p.L + p.M;
            const xm = (b.x0 + b.x1) / 2;
            const nu = K.VENT_M_S * Cair / (2 * Math.PI * R * Math.sqrt(1 - xm * xm));                       // [W m⁻² K⁻¹]
            // Calotte : κ = 2 u C_air / (π R) par m² de calotte, R rayon de son dôme ; κ' = κ p_C / p_A par m² hors calotte.
            // R : rayon d'un des dômes de la calotte (CALOTTES.nDomes : ses morceaux connexes sur la carte).
            const kap = p.C === 0 ? 0 : 2 * K.VENT_M_S * Cair / (Math.PI * Math.sqrt(p.C * window.CALOTTES.aireBande(b) / (window.CALOTTES.nDomes(P[b.cle], p.C) * Math.PI)));
            const kp = p.C === 0 || pA === 0 ? 0 : kap * p.C / pA;
            // Moyennes annuelles : bande du profil méridien + écarts des trois boîtes, de somme nulle sur la bande (systeme à n = 0,
            // impédance B) : calotte θ_C = (a_C − ā) S₀ / (B + κ/p_A), air hors calotte θ_A = −p_C θ_C / p_A, terre libre − mer libre
            // u = (a_T − a_M) S₀ / (B + κ' + ν/((p_C + p_L) r) + ν p_L/((p_C + p_L) r p_M)). Une bande sans terre libre ou sans mer libre n'a pas d'écart terre–mer ; sans
            // air (ν = κ = 0, ⚫) chaque boîte est à son équilibre radiatif.
            const Tbande = D['🧮']['🧮🌡️'] - dT[b.cle];
            // Bande polaire : le transport OCÉANIQUE qui y converge (tout ce qui passe 60° de son hémisphère : F(±1) = 0), MERIDIEN.versLePole — celui
            // du profil de l'itération précédente, nul quand la mer de 60° est gelée (Rose & Marshall 2009) —, par m² de bande 2πR² (1 − x₀) — Q [W/m² de bande] va à la MER seule (Q/p_M par m² de mer), l'air
            // de la bande en porte d'autant moins (−Q par m² partout) : somme nulle sur la bande. Sans mer, pas
            // d'océan. Hors des pôles, le transport reste celui de la bande (⚠️ déclaré).
            const Q = b.zone === 'pol' && p.M > 0 ? window.MERIDIEN.versLePole(b) / (1 - b.x0) : 0;
            const thC = p.C === 0 || pA === 0 ? 0 : ((aC - aB[b.cle]) * sol * Fb.S0 - Q) / (NCC.B + kap / pA);
            const thA = pA === 0 ? 0 : -p.C * thC / pA;
            const rL = p.L > 0 ? distanceLibre(P[b.cle].rLibre, p.C / (p.C + p.L)) : 1;   // sans terre libre : sans objet
            const u = p.L === 0 || p.M === 0 ? 0 : ((aT - aM) * sol * Fb.S0 - Q / p.M) / (NCC.B + kp + nu / ((p.C + p.L) * rL) + nu * p.L / ((p.C + p.L) * rL * p.M));
            const Tcal = Tbande + thC, Tterre = pA === 0 ? Tbande : Tbande + thA + p.M / pA * u, Tmer = pA === 0 ? Tbande : Tbande + thA - p.L / pA * u;
            return { fT: fT, Fb: Fb, aC: aC, aT: aT, aM: aM, p: p, pA: pA, xm: xm, nu: nu, kap: kap, kp: kp, Tbande: Tbande, Q: Q, thC: thC, thA: thA, rL: rL, u: u, Tcal: Tcal, Tterre: Tterre, Tmer: Tmer };
        };
        // Pente en x de l'écart de chaque boîte à sa zone (temperaturePoint) : centrée entre les bandes voisines du même hémisphère,
        // d'un côté aux bandes du bord (équateur, pôle).
        const BX = {};
        for (const b of window.CALOTTES.BANDES) BX[b.cle] = boites(b);
        const ecartBoite = (b, s) => BX[b.cle][s] - (D['🧮']['🧮🌡️'] - dT[b.cle]);
        const pentes = {};
        for (const b of window.CALOTTES.BANDES) {
            const voisines = window.CALOTTES.BANDES.filter((c) => c.h === b.h).sort((c1, c2) => c1.x0 - c2.x0), k = voisines.indexOf(b);
            const g = voisines[Math.max(0, k - 1)], d = voisines[Math.min(voisines.length - 1, k + 1)], xg = (g.x0 + g.x1) / 2, xd = (d.x0 + d.x1) / 2;
            pentes[b.cle] = {};
            for (const [cle, s] of [['calotte', 'Tcal'], ['terre', 'Tterre'], ['mer', 'Tmer']]) pentes[b.cle][cle] = (ecartBoite(d, s) - ecartBoite(g, s)) / (xd - xg);
        }
        const out = {};
        for (const b of window.CALOTTES.BANDES) {
            const { fT, Fb, aC, aT, aM, p, pA, xm, nu, kap, kp, Tbande, Q, thC, thA, rL, u, Tcal, Tterre, Tmer } = BX[b.cle];
            const pts = points(b), Tf = window.EARTH.T_FREEZE_SEAWATER_K, TmerP = pts.map((q) => temperaturePoint(Tmer, b, q.x, pentes[b.cle].mer));
            const WmerP = pts.map((q) => ecartCellule(Tmer, b, q.x, pentes[b.cle].mer));   // [K] écart de la cellule de mer de chaque point
            // Un harmonique n : impédances de la calotte et de la terre libre (⚠️ la même) et de la mer, système des trois boîtes ;
            // réponse par W/m² d'insolation.
            // Impédance de la mer à l'harmonique n pour une part gelée g de l'année et une épaisseur h de sa glace : part libre, couche
            // de mélange ; part gelée, dalle d'épaisseur h sur l'eau à son point de gel, flux / température de surface = k_i q coth(q h),
            // q = √(i nω / κ_i), κ_i = k_i/(ρ_i c_i) — k_i q = e_i √(i nω) ; q h = s (1 + i), s = h √(nω / 2κ_i). Une mer jamais gelée
            // n'a pas de glace (g = 0) ; une glace sans épaisseur (g > 0, h = 0) est une dalle infiniment conductrice : la mer reste à
            // son point de gel (impédance infinie, null).
            const impedanceMer = (n, g, h) => {
                const w = n * omega, Dn = NCC.B + n * (n + 1) * Dt, r = Math.sqrt(w / 2);   // √(i w) = √(w/2) (1 + i)
                const libre = [Dn, w * (Cmer + Cair)];
                if (g === 0) return libre;
                if (h === 0) return null;
                const s = h * r * eI / kI, e2 = Math.exp(2 * s);
                const Zg = mul([eI * r, eI * r], div([e2 * Math.cos(2 * s) + 1, e2 * Math.sin(2 * s)], [e2 * Math.cos(2 * s) - 1, e2 * Math.sin(2 * s)]));
                return [(1 - g) * libre[0] + g * (Dn + Zg[0]), (1 - g) * libre[1] + g * (w * Cair + Zg[1])];
            };
            // Un harmonique n : impédances de la calotte et de la terre libre (⚠️ la même) et de la mer de la bande (sa part gelée g et
            // l'épaisseur h de sa glace), système des trois boîtes ; réponse par W/m² d'insolation.
            const mode = (n, g, h) => {
                const w = n * omega, Dn = NCC.B + n * (n + 1) * Dt, r = Math.sqrt(w / 2);
                const ZT = [Dn + K.EFFUSIVITE_SOL * r, w * Cair + K.EFFUSIVITE_SOL * r];
                return systeme(ZT, impedanceMer(n, g, h), { C: [aC * sol, 0], L: [aT * sol, 0], M: [aM * sol, 0] }, p, kap, nu, rL);
            };
            // Glace de mer, LATITUDE PAR LATITUDE (points de la bande, temperaturePoint de la mer). Chaque latitude a sa propre part
            // gelée g_i de l'année et sa propre épaisseur de Stefan h_i, donc sa propre impédance : une latitude libre garde le cycle
            // amorti de sa couche de mélange, une latitude gelée celui de sa dalle. Elle échange avec la mer de sa bande par l'air qui
            // fait le tour de la latitude — le couplage des terres de chaque latitude (lat, plus bas), McKinnon et al. 2013 à la part
            // de mer s_i de la latitude et au cercle de la latitude, ν_φ = u C_air / (2π R cos φ) :
            //   s_i Z_i T̂_i + ν_φ (T̂_i − M̂_n) = s_i a_M S_n,
            // M̂_n le cycle de la mer de la bande. ⚠️ Comme pour la terre : la latitude échange avec la moyenne de la mer de sa bande,
            // pas avec ses voisines (la diffusion méridienne est dans Z, B + n(n+1)D).
            // Poids de chaque latitude dans la mer de la bande : sa part de mer, 1 − sa part de terre émergée (terreLatitudes), rapportée
            // à la moyenne des points ; une bande toute terre ou toute mer, à poids égaux.
            const fL = fT === 0 || fT === 1 ? pts.map(() => 1) : terreLatitudes(b, GEO[b.cle], fT);
            const wM0 = fL.map((f) => Math.max(0, 1 - f)), sM = wM0.reduce((q, v) => q + v, 0);
            const wM = fT === 0 || fT === 1 || sM === 0 ? pts.map(() => 1) : wM0.map((v) => v * pts.length / sM);
            const sMer = fT === 0 || fT === 1 ? pts.map(() => 1 - fT) : wM0;              // part de mer de chaque latitude
            const nuP = pts.map((q) => K.VENT_M_S * Cair / (2 * Math.PI * R * Math.sqrt(1 - q.x * q.x)));   // [W m⁻² K⁻¹] ν_φ
            /** [K par W/m²] Réponse de la latitude i à l'harmonique n, sa mer à (g, h), la mer de la bande répondant mn (complexe). */
            const reponsePoint = (i, n, g, h, mn) => {
                const Z = impedanceMer(n, g, h), s = sMer[i], v = nuP[i];
                if (Z === null) return [0, 0];
                if (s === 0) return mn;
                return div([s * aM * sol + v * mn[0], v * mn[1]], [s * Z[0] + v, s * Z[1]]);
            };
            const Tt = new Float64Array(window.CALOTTES.K.NOEUDS), ft = new Float64Array(window.CALOTTES.K.NOEUDS);   // tableaux de travail
            /**
             * État de la glace d'une mer d'épaisseur et de part gelée inconnues, G(g, h) → { h, d = h' − h, gN = g' } : à g donné,
             * l'épaisseur h est le point fixe de G — itération simple, puis, quand sa pente est proche de 1 (une latitude à peine
             * gelée), encadrement (pas doublés dans ce sens ; G(0) ≥ 0 borne la descente) et dichotomie. Puis g est la plus petite racine
             * de r(g) = g'(g) − g, celle qu'atteint une mer partie sans glace : balayage de [0, 1] jusqu'au premier changement de signe,
             * puis dichotomie. (Une relaxation sur g oscille : une mer gelée a l'impédance d'une terre, une mer libre celle de sa couche
             * de mélange.) Renvoie l'état à cette racine, avec son g et ses parts [[1, état]] ; sur un saut de g' à travers g (pas de racine), le mélange des deux états qui l'encadrent, [[λ, gauche], [1 − λ, droite]].
             */
            const resoudreGlace = (G, quoi) => {
                let n_eval = 0;
                const Gc = (g, h) => {
                    if (++n_eval > K.GLACE_MAX) {
                        throw new Error('[SAISONS] ' + D['📅']['📅'] + ', ' + b.cle + quoi + ' : épaisseur de la glace de mer non convergée en ' + K.GLACE_MAX
                            + ' évaluations (g = ' + g + ', h = ' + h + ' m, mer ' + (Tmer - Tf).toFixed(3) + ' K au-dessus du gel)');
                    }
                    return G(g, h);
                };
                const fini = (a) => Math.abs(a.d) <= K.GLACE_TOL * Math.max(1, a.h + a.d);
                const etat = (g, h0) => {
                    n_eval = 0;
                    let a = Gc(g, h0);
                    for (let it = 0; !fini(a); it++) {
                        if (it === K.GLACE_SIMPLE) {
                            const sens = Math.sign(a.d);
                            let pas = Math.abs(a.d), b2 = Gc(g, Math.max(0, a.h + 2 * sens * pas));
                            while (Math.sign(b2.d) === sens) { a = b2; pas *= 2; b2 = Gc(g, Math.max(0, a.h + 2 * sens * pas)); }
                            while (Math.abs(b2.h - a.h) > K.GLACE_TOL * Math.max(1, a.h)) {
                                const m = Gc(g, (a.h + b2.h) / 2);
                                if (Math.sign(m.d) === sens) a = m; else b2 = m;
                            }
                            return b2;
                        }
                        a = Gc(g, a.h + a.d);
                    }
                    return a;
                };
                // Mer sans glace d'abord (g = 0) ; son épaisseur amorce celle d'une mer en partie gelée.
                const s0 = etat(0, 0);
                let lo = 0, g = 0;
                if (s0.gN > 0) {
                    let hi = 1;
                    for (let k = 1; k <= K.GLACE_BALAYAGE; k++) {
                        const gk = k / K.GLACE_BALAYAGE;
                        if (etat(gk, s0.h).gN - gk <= 0) { hi = gk; break; }
                        lo = gk;
                    }
                    while (hi - lo > K.GLACE_TOL) { const m = (lo + hi) / 2; if (etat(m, s0.h).gN - m > 0) lo = m; else hi = m; }
                    g = (lo + hi) / 2;
                    // g' SAUTE à travers g en g* (encadrement [lo, hi] sous GLACE_TOL, g'(lo) > g* > g'(hi)) : une latitude de mer dont
                    // l'été touche le point de gel (son eau y reste au gel, le cycle de la dalle est plat contre T_f) passe d'un coup
                    // de « gelée toute l'année » à « libre une part de l'été ». Pas de racine : l'état cohérent est un MÉLANGE de la
                    // latitude, une part λ dans l'état de gauche (lo), 1 − λ dans celui de droite (hi), λ tel que la part gelée moyenne
                    // soit g* (bord de glace continu dans la cellule, comme le bord de glace continu en latitude de Wagner & Eisenman 2015, J. Climate 28:3998–4014 ; ⚠️ référence vérifiée, texte non relu). λ varie
                    // continûment avec le climat, l'état de la latitude aussi.
                    const eLo = etat(lo, s0.h), eHi = etat(hi, s0.h);
                    if (eLo.gN - eHi.gN > K.GLACE_TOL) {
                        const lam = (g - eHi.gN) / (eLo.gN - eHi.gN);
                        // Épaisseur de la latitude sur sa glace présente : volume de glace des deux états, λ g_G h_G + (1 − λ) g_D h_D, sur g*.
                        return { g: g, h: (lam * eLo.gN * eLo.h + (1 - lam) * eHi.gN * eHi.h) / g, parts: [[lam, eLo], [1 - lam, eHi]] };
                    }
                }
                const e = etat(g, s0.h);
                return Object.assign(e, { g: g, parts: [[1, Object.assign({}, e)]] });
            };
            /** Glace de la latitude i, la mer de la bande répondant m1.mer et m2.mer : { g, h, cyc, a (arc) }. */
            const glacePoint = (i, m1, m2) => resoudreGlace((g, h) => {
                const cyc = cycle(mul(reponsePoint(i, 1, g, h, m1.mer), Fb.F1), mul(reponsePoint(i, 2, g, h, m2.mer), Fb.F2));
                const a = arcCellule(TmerP[i], WmerP[i], cyc, Tf, Tt, ft);
                return { h: h, d: (a.t === 0 ? 0 : epaisseurGlaceMer(b, pts[i].x, a.t, a.fdd)) - h, gN: a.t, cyc: cyc };
            }, ', latitude ' + pts[i].lat + '°');
            // Mer de la bande : sa part gelée g et l'épaisseur h de sa glace (moyennes de ses latitudes pondérées par leur part de mer ;
            // h sur la glace présente) règlent son impédance, donc le cycle M̂_n avec lequel chaque latitude échange ; point fixe de
            // (g, h), parti d'une mer sans glace : itération simple, accélérée tous les trois pas par le Δ² d'Aitken sur chaque
            // composante (la pente est proche de 1 quand la glace de la bande et celle de ses latitudes se renforcent). Dès que g' − g
            // change de signe, la racine en g est encadrée : dichotomie (une latitude qui gèle ou dégèle fait sauter g', l'itération
            // y oscillerait), h suivant g' ; arrêt quand l'encadrement fait moins de GLACE_TOL.
            let g = 0, h = 0, m1, m2, glaces, gPos = NaN, gNeg = NaN;
            const hist = [];
            const aitken = (x0, x1, x2) => { const d = x2 - 2 * x1 + x0; return d === 0 ? x2 : x2 - (x2 - x1) * (x2 - x1) / d; };
            for (let it = 0; ; it++) {
                m1 = mode(1, g, h); m2 = mode(2, g, h);
                glaces = pts.map((_, i) => glacePoint(i, m1, m2));
                let tt = 0, th = 0;
                glaces.forEach((q, i) => { tt += wM[i] * q.g; th += wM[i] * q.g * q.h; });
                const gN = tt / pts.length, hN = tt === 0 ? 0 : th / tt;
                if (Math.abs(gN - g) <= K.GLACE_TOL && Math.abs(hN - h) <= K.GLACE_TOL_BANDE * Math.max(1, hN)) break;
                if (gN > g) gPos = g; else if (gN < g) gNeg = g;
                if (Math.abs(gPos - gNeg) <= K.GLACE_TOL) break;
                if (it === K.GLACE_MAX) {
                    throw new Error('[SAISONS] ' + D['📅']['📅'] + ', ' + b.cle + ' : glace de la mer de la bande non convergée en ' + K.GLACE_MAX
                        + ' itérations (g ' + g + ' → ' + gN + ', h ' + h + ' → ' + hN + ' m)');
                }
                if (gPos === gPos && gNeg === gNeg) { g = (gPos + gNeg) / 2; h = hN; continue; }
                hist.push([gN, hN]);
                if (hist.length === 3) {
                    const [u, v, w] = hist;
                    // Δ² gardé du côté de la racine déjà connu : g' > g en gPos, la racine est au-dessus (sinon l'extrapolation
                    // ramène g sous gPos et la suite recommence sans jamais encadrer la racine).
                    g = Math.min(gNeg === gNeg ? gNeg : 1, Math.max(gPos === gPos ? gPos : 0, aitken(u[0], v[0], w[0])));
                    h = Math.max(0, aitken(u[1], v[1], w[1]));
                    hist.length = 0;
                } else { g = gN; h = hN; }
            }
            const st = { cyc: cycle(mul(m1.mer, Fb.F1), mul(m2.mer, Fb.F2)) };
            const cT = cycle(mul(m1.terre, Fb.F1), mul(m2.terre, Fb.F2)), cC = cycle(mul(m1.calotte, Fb.F1), mul(m2.calotte, Fb.F2));
            // Terre de chaque latitude : sa part de terre f (terreLatitudes) règle son couplage à la mer de la bande — l'air qui fait le
            // tour de la latitude passe une part f de son trajet sur la terre, ν_φ = u C_air / (2π R cos φ) — ; elle reçoit aussi ce que
            // l'air emporte de la calotte, κ' :
            //   f (Z_n + κ') T − f κ' C_n + ν_φ (T − M_n) = f F_n (n = 1, 2 ; C_n, M_n la calotte et la mer de la bande),
            //   f B (T − T_bande) + f κ' (T − T_cal) + ν_φ (T − T_mer) = f (a_T − ā) S₀ (n = 0).
            // f = 0 : la terre de la latitude est la mer ; f = p_L partout : la terre libre de la bande. Sens unique : la mer et la calotte
            // de la bande échangent avec la terre libre de la bande (système à trois boîtes ci-dessus).
            // Poids de chaque latitude dans la terre de la bande : sa part de terre ; une bande toute terre ou toute mer, à poids égaux.
            const lat = (f, x, i) => {
                const nuL = K.VENT_M_S * Cair / (2 * Math.PI * R * Math.sqrt(1 - x * x));   // [W m⁻² K⁻¹] ν_φ
                // Forçage de la latitude : son insolation Fp (Berger 1978), la mer et la calotte de la bande à leur cycle (réponse mm
                // × forçage de la bande Fb). Rendu en réponse équivalente au forçage de la bande (÷ Fb) : cycleDe(·, Fb) le relit.
                const z = (n, mm) => {
                    const wn = n * omega, Dn = NCC.B + n * (n + 1) * Dt, r = Math.sqrt(wn / 2), Fn = n === 1 ? Fb.F1 : Fb.F2, Fp = n === 1 ? Fb.pts[i].F1 : Fb.pts[i].F2;
                    const Mn = mul(mm.mer, Fn), Cn = mul(mm.calotte, Fn);
                    return div(div([f * aT * sol * Fp[0] + nuL * Mn[0] + f * kp * Cn[0], f * aT * sol * Fp[1] + nuL * Mn[1] + f * kp * Cn[1]],
                        [f * (Dn + K.EFFUSIVITE_SOL * r + kp) + nuL, f * (wn * Cair + K.EFFUSIVITE_SOL * r)]), Fn);
                };
                return fT === 0 || fT === 1 || p.L === 0 || p.M === 0 ? { T: Tterre, G1: div(mul(m1.terre, Fb.pts[i].F1), Fb.F1), G2: div(mul(m2.terre, Fb.pts[i].F2), Fb.F2) }
                    : { T: (f * ((aT - aB[b.cle]) * sol * Fb.S0 - Q + NCC.B * Tbande + kp * Tcal) + nuL * Tmer) / (f * (NCC.B + kp) + nuL), G1: z(1, m1), G2: z(2, m2) };
            };
            const terresLat = fL.map((f, i) => lat(f, pts[i].x, i));
            const terre = Object.assign({ T: Tterre, G1: m1.terre, G2: m2.terre, latitudes: terresLat.map((l, i) => Object.assign({ x: pts[i].x, poids: fL[i] }, l)),
                arcs: pts.map((p, i) => Object.assign(arcPoint(p, temperaturePoint(terresLat[i].T, b, p.x, pentes[b.cle].terre), cycleDe(terresLat[i], Fb), window.CONST.T0_WATER),
                    { poids: fL[i], W: ecartCellule(terresLat[i].T, b, p.x, pentes[b.cle].terre) })) }, cT);   // W : écart de sa cellule (manteau neigeux)
            // Surface de la glace de mer de chaque latitude : sa dalle seule (part gelée 1 à son épaisseur h_i), couplée à la mer de la
            // bande — son propre cycle, sans la couche de mélange de la mer libre ; lue pour la fonte de la glace
            // (EARTH.glaceSaisonniere), aux nœuds de chaque point (Tglace).
            const nN = window.CALOTTES.K.NOEUDS;
            const mer = Object.assign({ T: Tmer, G1: m1.mer, G2: m2.mer,
                // Une latitude en mélange (resoudreGlace : parts λ_j de ses deux états) : arc, degrés-jours de gel et surface de sa dalle
                // moyennés sur ses parts.
                arcs: pts.map((p, i) => {
                    const q = glaces[i], A = Object.assign({ x: p.x, lat: p.lat, T: new Float64Array(nN), f: new Float64Array(nN), t: 0, fdd: 0 },
                        { poids: wM[i], h: q.h, Tglace: new Float64Array(nN) });
                    for (const [lam, e] of q.parts) {
                        const a = arcPointCellule(p, TmerP[i], WmerP[i], e.cyc, Tf);
                        const cG = cycle(mul(reponsePoint(i, 1, 1, e.h, m1.mer), Fb.F1), mul(reponsePoint(i, 2, 1, e.h, m2.mer), Fb.F2));
                        const Tg = temperaturesNoeuds(TmerP[i], cG, new Float64Array(nN));
                        for (let k = 0; k < nN; k++) { A.T[k] += lam * a.T[k]; A.f[k] += lam * a.f[k]; A.Tglace[k] += lam * Tg[k]; }
                        A.t += lam * a.t; A.fdd += lam * a.fdd;
                    }
                    return A;
                }) }, st.cyc);
            // Boîtes calotte et terre libre de la bande pour une calotte de part pC (le reste de l'état gardé : glace de mer, co-albédos
            // d'un m² de chaque surface, transport océanique, température moyenne de la bande) : la surface de la calotte change les
            // parts des trois boîtes, donc leurs écarts et leurs cycles. La moyenne de la bande est celle du profil méridien de
            // l'itéré (T₂ et reste) : la réponse de la bande à sa calotte est celle du profil que résout MERIDIEN.resoudre, relue à
            // chaque itération — le bilan d'une calotte d'aire a est celui du climat de l'aire a, B(a; a), au point fixe a = a_in.
            const E = P[b.cle].emerge, cache = new Map();
            const pour = (pC) => {
                const cle = pC.toFixed(6);
                if (!cache.has(cle)) {
                    const q = { C: pC, L: Math.max(0, E - pC), M: 1 - Math.max(E, pC) }, qA = q.L + q.M;
                    const aBq = q.C * aC + q.L * aT + q.M * aM;
                    const kq = q.C === 0 ? 0 : 2 * K.VENT_M_S * Cair / (Math.PI * Math.sqrt(q.C * window.CALOTTES.aireBande(b) / (window.CALOTTES.nDomes(P[b.cle], q.C) * Math.PI)));
                    const kpq = q.C === 0 || qA === 0 ? 0 : kq * q.C / qA;
                    const Qq = b.zone === 'pol' && q.M > 0 ? window.MERIDIEN.versLePole(b) / (1 - b.x0) : 0;
                    const tC = q.C === 0 || qA === 0 ? 0 : ((aC - aBq) * sol * Fb.S0 - Qq) / (NCC.B + kq / qA);
                    const tA = qA === 0 ? 0 : -q.C * tC / qA;
                    const rq = q.L > 0 ? distanceLibre(P[b.cle].rLibre, q.C / (q.C + q.L)) : 1;
                    const uq = q.L === 0 || q.M === 0 ? 0 : ((aT - aM) * sol * Fb.S0 - Qq / q.M) / (NCC.B + kpq + nu / ((q.C + q.L) * rq) + nu * q.L / ((q.C + q.L) * rq * q.M));
                    const modeq = (n) => {
                        const w = n * omega, Dn = NCC.B + n * (n + 1) * Dt, r = Math.sqrt(w / 2);
                        const ZT = [Dn + K.EFFUSIVITE_SOL * r, w * Cair + K.EFFUSIVITE_SOL * r];
                        return systeme(ZT, impedanceMer(n, g, h), { C: [aC * sol, 0], L: [aT * sol, 0], M: [aM * sol, 0] }, q, kq, nu, rq);
                    };
                    const n1 = modeq(1), n2 = modeq(2);
                    cache.set(cle, { calotte: { G1: n1.calotte, G2: n2.calotte },
                        terre: { T: qA === 0 ? Tbande : Tbande + tA + q.M / qA * uq, G1: n1.terre, G2: n2.terre } });
                }
                return cache.get(cle);
            };
            out[b.cle] = { calotte: Object.assign({ T: Tcal, G1: m1.calotte, G2: m2.calotte }, cC), terre: terre, mer: mer, glace: g, h_glace: h, pour: pour, pente: pentes[b.cle] };
        }
        return out;
    }

    /** Terre de la latitude x = sin |φ| de la bande ({ T, G1, G2 } : celle du point de la bande le plus proche, saisons[b].terre.latitudes). */
    const terreDe = (terre, b, x) => terre.latitudes[Math.floor((x - b.x0) / (b.x1 - b.x0) * K.N_X)];

    window.SAISONS = { K: K, date: date, cle: cle, moyenne: moyenne, terreDe: terreDe, soleil: soleil, reference: reference, forcage: forcage, sommesNoeuds: sommesNoeuds, noeuds: noeuds, cycleDe: cycleDe,
        points: points, terrePoints: terrePoints, temperaturePoint: temperaturePoint, temperaturesNoeuds: temperaturesNoeuds, arc: arc, arcPoint: arcPoint, epaisseurGlaceMer: epaisseurGlaceMer,
        cycles: cycles };
})();
