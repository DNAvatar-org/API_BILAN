// File: API_BILAN/physics/meridien.js - Bilan d'énergie méridien (North, Cahalan & Coakley 1981)
// Desc: Je calcule l'écart de température de chaque zone de latitude (tropiques 0–30°, moyennes latitudes 30–60°, pôles
//       60–90°) à la moyenne globale, au lieu de le poser par époque. C'est le modèle de bilan d'énergie
//       diffusif de North, Cahalan & Coakley 1981 (Rev. Geophys. Space Phys. 19:91), éq. 22 :
//
//           −d/dx [ D (1 − x²) dT/dx ] + A + B T(x) = I(x) a(x),        x = sin(latitude)
//
//       I(x) = insolation annuelle EXACTE à la latitude x (géométrie orbitale, obliquité comprise : astronomie.insolationJournaliere),
//       a(x) = co-albédo au sommet. Solution à deux modes (éq. 27–30, 32) : T(x) = T̄ + T₂ P₂(x), P₂ = (3x² − 1)/2,
//
//           T₂ = 5 ∫₀¹ P₂(x) I(x) a(x) dx / (6D + B)
//
//       T̄ ne vient pas de ce modèle : c'est la température du transfert radiatif complet (le solveur). On n'en prend que la
//       FORME méridienne ; il donne en retour au solveur l'albédo planétaire, A = Σ_z w_z (1 − a_z), la lumière réfléchie par
//       chaque zone pondérée par la part w_z de l'insolation du globe qu'elle reçoit (poidsInsolation). Les deux constantes sont celles de North, reprises telles quelles : B = 2,09 W m⁻² °C⁻¹ (📡 régression de
//       l'OLR tous ciels observé sur la température de surface, éq. 7, ajustée en paire avec D) et D = 0,649 W m⁻² °C⁻¹ (D/B = 0,310 ;
//       🔧 un réglage, pas une mesure : North le choisit pour que le co-albédo observé de l'hémisphère nord donne son T₂ observé,
//       −28,0 °C). D est constant : un monde plus chaud ou plus humide garde le transport méridien de la Terre actuelle.
//       Le co-albédo de chaque zone vient du transfert solaire du modèle (radiative/solaire.js) avec la distribution annuelle des
//       angles solaires DE LA ZONE et l'albédo de surface de la zone : ses calottes (albédo annuel de chacune, pondéré par
//       l'insolation et par sa fonte, physics/calottes.js), sa glace saisonnière (EARTH.glaceSaisonniere : neige et glace de mer de
//       chaque latitude de ses bandes au cycle de leur terre (celle de chaque latitude) et de leur mer libre, pondérées par
//       l'ensoleillement qu'elles reçoivent et réfléchissant à l'albédo de la saison, 🪩.🍰☀️🪩🧊) et sa surface libre — terre émergée et mer de ses deux bandes (PALEOGEO à la
//       date, CALOTTES.parts), moins les calottes (surfacesBandes) ; terre libre à l'albédo de ses forêt, désert et sol (ALBEDO.terresLibres :
//       la forêt de la bande, ALBEDO.poserForet), un bassin à sec (hors d'un monde à océan) compté en terre —, la lave couvrant le tout, albédos des
//       matériaux lus dans DATA['🪩🍰'] : les surfaces de l'albédo planétaire (ALBEDO.surfacesSansGlace), une seule loi. Le transfert solaire de chaque zone est tabulé une fois par calcul en fonction
//       de l'albédo de surface (tableColonne) : il sert aussi aux colonnes d'un m² de calotte, de terre libre et de mer libre de
//       chaque bande, dont les co-albédos forcent les trois boîtes du cycle saisonnier (physics/saisons.js), et à l'absorption au sol
//       d'une calotte qui fond ; la terre de chaque latitude et la mer libre portent la glace saisonnière de leur bande. La glace dépend de T₂ et T₂ de la glace : point fixe. Glace saisonnière,
//       calottes et leur albédo de chaque itération sont écrits dans DATA (🪩.🍰📅🧊, 🪩.🍰☀️🧊, 🪩.🍰☀️🪩🧊, 🗻.🧮🍰🗻🧊, sa masse 🗻.🧮⚖️🗻🧊 et
//       son albédo 🗻.🧮🪩🗻🧊) : l'albédo planétaire lit ceux de l'état convergé. Hors d'un monde à océan (eau sans phase condensée,
//       ou sans atmosphère), il n'y a pas de calotte : aire, masse et albédo nuls (physics/calottes.js, sansCalotte).
//       T₂ est dans DATA['🧮']['🌡️🎱'] : remis à la condition initiale au clic frise (depuisConfig), porté d'un calcul à
//       l'autre ensuite ; les écarts de bande dT_b = −T₂ ⟨P₂⟩_z − ⟨r⟩_b se lisent par ecartsBandes(), ceux de zone (moyenne des deux bandes) par ecarts(), nulle part ailleurs. Tout l'état se lit dans
//       DATA (T̄, calottes portées et leur date, obliquité, Soleil) ; seuls passent en argument la colonne nuageuse du calcul et,
//       dans le point fixe, les grandeurs de travail de l'itération.
//       Approximations DÉCLARÉES : deux modes (le gradient tropical réel est plus plat, North §3) ; nuages de même eau dans les
//       trois zones, fractions de chaque zone (CALIPSO-GOCCP) ; OLR de zone par B de North (régression tous ciels : l'effet de serre
//       zonal des nuages observés y est déjà) ; ⚠️ même part aride des terres dans toutes les bandes ; une seule atmosphère par zone pour
//       les deux hémisphères (nuages, angles solaires du transfert solaire) ; ⚠️ une calotte couvre d'abord la terre émergée de sa bande, puis le plateau continental ;
//       transfert solaire d'une zone interpolé (cubique) entre six albédos de surface ; boîtes du cycle saisonnier forcées par les
//       co-albédos de l'itération précédente (à la première : calottes de départ, en neige sèche, sans glace saisonnière, forêt du
//       calcul précédent).
// Version 1.21.0 — tableColonne lit l'ozone de chaque zone dans DATA['🫧']['🛡🫧🛩'].
// Version 1.20.1 — F_POLAIRE_MER = couverture TOTALE de la mer polaire (bas complétés sous les moyens et les hauts).
// Version 1.20.0 — encadrement vérifié à l'état courant (un bord relevé avant que les calottes relaxent est oublié).
// Version 1.19.1 — colonne d'ozone lue dans DATA['🫧']['🛡'] ; profil par hémisphère, x ∈ [−1, 1].
// - (2026-12-01): parts opaques au lidar (fractionsZones) intégrées sur les lois continues des moyens et des hauts, non sur leurs nœuds.
// Date: [December 5, 2026]
// - (2026-12-01): fractions de nuages par zone inversées de CALIPSO-GOCCP 2010 (fractionsZones), lues par toutes les voies solaires et la fonte.
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.

(function () {
    'use strict';

    const NORTH1981 = {
        B: 2.09,     // [W/(m²·°C)] éq. 7, ajustement de l'OLR observé (North & Coakley 1979)
        D: 0.649,    // [W/(m²·°C)] coefficient de diffusion méridienne, calé par North sur T₂ observé = −28,0 °C
        // [K] T₂ de départ du point fixe au clic frise : le gradient mesuré de l'hémisphère nord (North et al. 1981). Condition
        // initiale, pas un réglage : il ne décide de rien quand le point fixe est unique, seulement de la branche atteinte quand
        // deux branches stables coexistent.
        T2_DEPART: -28.0
    };
    const ZONES = window.EARTH.ZONES;   // la table des zones de physics.js (même objet)
    /** Polynôme de Legendre P₂(x) = (3x² − 1)/2, le mode méridien du bilan de North (lu aussi par physics/calottes.js). */
    const P2 = (x) => (3 * x * x - 1) / 2;
    const primP2 = (x) => (x * x * x - x) / 2;                       // ∫ P₂ dx
    /** ⟨P₂⟩ de la zone (moyenne sur sa surface, uniforme en x) : −0,375 / 0,2165 / 0,8080. */
    const P2_MOYEN = {};
    for (const z of ZONES) P2_MOYEN[z.cle] = (primP2(z.x1) - primP2(z.x0)) / (z.x1 - z.x0);

    // ─── PROFIL MÉRIDIEN : ÉNERGIE STATIQUE HUMIDE DIFFUSÉE ────────────────────────────────────────────────────────────────
    // La FORME du profil vient du même bilan, résolu sur une grille de latitudes, avec un transport qui diffuse l'ÉNERGIE STATIQUE
    // HUMIDE h = c_p T + L_v q (Armour et al. 2019, J. Climate, doi:10.1175/JCLI-D-18-0563.1 ; Siler et al. 2018,
    // J. Climate) au lieu de la seule température :
    //     −d/dx [ D (1 − x²) dh/dx ] + B T(x) = I(x) a(x) − dF_o/dx − λ,     h/c_p = T + (L_v/c_p) HR q*(T),   (1/2) ∫₋₁¹ T dx = T̄,
    // D = M_A (p_s/(g M_A))^(2/5) c_p D_m / R² la diffusivité d'Armour et al. 2019 (masse de l'air : voir ARMOUR2019_MASSE_KG_M2) (D_m = 0,96·10⁶ m² s⁻¹, 🔧 ajustée par eux sur le transport
    // ATMOSPHÉRIQUE observé, CERES et ERA-Interim, p_s = 1 000 hPa, l'océan observé étant donné), ici à la pression de surface, à la
    // gravité et au rayon de l'époque ; F_o le transport OCÉANIQUE (diffusion sur le gradient, nulle sous la
    // glace, plus bas : Rose & Marshall 2009) ; B de North 1981 (📡) ; λ (la constante A de
    // l'OLR) tient la moyenne à T̄, celle du transfert radiatif complet. q* = ε e*(T)/p_s à l'humidité relative de surface du modèle
    // (🎚️ H2O_SURFACE_RH_01), hors d'un monde à océan : h = c_p T. L'humidité porte la chaleur des tropiques (où q* est grand) : le
    // profil s'y aplatit et se creuse aux moyennes latitudes, comme l'observé — la forme qu'un seul mode P₂ ne peut pas prendre
    // (doc/CONSTATS.md C54 : 30° N +1,3 K, 75° −5,7 K par rapport au transport sec, à co-albédos égaux). Le point fixe garde T₂ (le
    // coefficient de P₂ du profil) pour variable ; le reste du profil, r(x) = T(x) − T̄ − T₂ P₂(x), est porté dans DATA
    // (🧮 🌡️🎱〰️, aux cellules de la GRILLE) et suit chaque itération. Le profil couvre les deux hémisphères, x ∈ [−1, 1] (North,
    // Cahalan & Coakley 1981, éq. 7 et 22, modes impairs compris) : chaque cellule a le co-albédo et la mer de SA bande, le transport
    // atmosphérique traverse l'équateur, r(x) porte toute l'asymétrie N/S. ❔ T̄, l'atmosphère des zones, B, D et HR sont communs aux
    // deux hémisphères ; l'insolation annuelle est symétrique (orbite circulaire). Même humidité relative à toutes les latitudes ; ❔ le transport océanique actuel à toute
    // époque ayant un océan (aucun sans océan), quels que soient ses continents et sa glace.
    const ARMOUR2019_D_M2_S = 0.96e6;   // [m² s⁻¹] Armour et al. 2019, diffusivité de l'énergie statique humide (transport atmosphérique)
    // HR de h = c_p T + L_v q dans la loi : D_m a été ajusté sur ERA-Interim AVEC « fixed (80%) relative humidity » (Armour 2019, § 2c,
    // suivant Hwang & Frierson 2010). D_m et cette HR sont une seule mesure : les découpler (jauge H2O_SURFACE_RH_01) fausse la loi.
    const ARMOUR2019_HR = 0.8;
    // MASSE DE L'AIR : D_m d'Armour est la diffusivité de la colonne de 1 000 hPa à g = 9,81 (M_A = p_A/g_A). Une diffusivité
    // turbulente CONSTANTE ferait D ∝ p_s/g (la colonne porte plus de chaleur à vitesse égale) ; mais les tourbillons baroclines sont
    // forcés par la chaleur reçue PAR KILOGRAMME d'air : D_sec ∝ (p/g) Q^(3/5), Q ≃ ASR/(p/g) (Barry, Craig & Thuburn 2002, Nature
    // 415:774 ; Vladilo et al. 2015, ApJ 804:50, éq. 21–23), soit D_sec ∝ (p_s/g)^(2/5) à insolation et gradient égaux — la
    // décroissance plus douce de ΔT pôle–équateur des GCM à masse variable (Kaspi & Showman 2015, ApJ 804:60, 0,1–100 bar ; validée
    // par Vladilo 2015, § 5). La part humide garde q* = ε e*/p_s (Vladilo, éq. 22 : Λ ∝ q/p_sec).
    const ARMOUR2019_MASSE_KG_M2 = 1e5 / 9.81;   // [kg/m²] colonne de l'ajustement de D_m (Armour 2019 : p_s = 1 000 hPa)
    const VLADILO2015_EXPOSANT_MASSE = 2 / 5;    // [-] D_sec ∝ (p/g)^(2/5) (Vladilo et al. 2015, éq. 23 ; Barry et al. 2002)
    /** Grille en x = sin φ (signé, x < 0 au sud) des six bandes, cellules d'égale largeur dans chaque zone (trop 30, mid 20, pol 10
     *  par hémisphère : ~1/60 en x, un multiple des SAISONS.K.N_X = 10 latitudes de chaque bande : chaque latitude de la glace couvre
     *  3, 2 ou 1 cellules, sans interpolation). L'hémisphère sud est le miroir exact du nord (x → −x), du pôle sud à l'équateur, puis
     *  le nord : { x (centres), dx, bords (n + 1 : −1 … 0 … 1), zone (clé de zone de chaque cellule), bande (clé de bande), nN (cellules
     *  d'un hémisphère), nZ { zone : cellules d'une zone d'un hémisphère }, debut { zone : sa première cellule au nord }, n }. */
    const GRILLE = (() => {
        const n = { trop: 30, mid: 20, pol: 10 }, xN = [], dxN = [], bN = [0], zN = [], debut = {};
        for (const z of ZONES) {
            const h = (z.x1 - z.x0) / n[z.cle];
            debut[z.cle] = xN.length;
            for (let i = 0; i < n[z.cle]; i++) { xN.push(z.x0 + (i + 0.5) * h); dxN.push(h); bN.push(z.x0 + (i + 1) * h); zN.push(z.cle); }
        }
        const nN = xN.length, x = [], dx = [], bords = [], zone = [], bande = [];
        for (let i = nN - 1; i >= 0; i--) { x.push(-xN[i]); dx.push(dxN[i]); zone.push(zN[i]); bande.push('S_' + zN[i]); }
        for (let i = 0; i < nN; i++) { x.push(xN[i]); dx.push(dxN[i]); zone.push(zN[i]); bande.push('N_' + zN[i]); }
        for (let j = nN; j > 0; j--) bords.push(-bN[j]);
        for (let j = 0; j <= nN; j++) bords.push(bN[j]);
        return { x: Float64Array.from(x), dx: Float64Array.from(dx), bords: Float64Array.from(bords), zone: zone, bande: bande, nN: nN, nZ: n, debut: debut, n: x.length };
    })();
    /** Indice de la cellule de la GRILLE qui contient x ∈ [−1, 1], en O(1) : la zone de |x|, puis sa largeur de cellule. */
    function indiceCellule(x) {
        const a = Math.abs(x), z = ZONES.find((zz) => a <= zz.x1), nz = GRILLE.nZ[z.cle];
        const j = GRILLE.debut[z.cle] + Math.min(nz - 1, Math.floor((a - z.x0) / (z.x1 - z.x0) * nz));
        return x < 0 ? GRILLE.nN - 1 - j : GRILLE.nN + j;
    }
    const _cacheIg = {};
    /** Insolation annuelle de chaque cellule de la GRILLE (Soleil actuel, astronomie.SOLAR_CONSTANT ; orbite circulaire d'obliquité eps,
     *  ORBITE.N_PAS longitudes, comme integrales) [W/m²]. */
    function insolationGrille(eps) {
        const cle = eps.toFixed(4);
        if (cle in _cacheIg) return _cacheIg[cle];
        const o = window.EARTH.orbiteCirculaire(eps), N = window.ORBITE.N_PAS, I = new Float64Array(GRILLE.n);
        for (let i = 0; i < GRILLE.n; i++) {
            const phi = Math.asin(GRILLE.x[i]);
            for (let d = 0; d < N; d++) I[i] += window.astronomie.insolationJournaliere(o, 2 * Math.PI * d / N, phi) / N;
        }
        _cacheIg[cle] = I;
        return I;
    }
    /** Constantes du transport humide à l'état de DATA : { D [W m⁻² K⁻¹], humide (h/c_p − T [K] et sa dérivée en T, au K près) }. */
    function transportHumide() {
        const D = window.DATA, C = window.CONST, P = window.PHYS;
        const ps = D['🫧']['🎈'] * window.CONV.STANDARD_ATMOSPHERE_PA, g = D['📅']['🍎'], R = D['📜']['📐'] * 1000;
        const eau = window.H2O.mondeOcean(), k = C.L_VAPORIZATION / C.CP_AIR * ARMOUR2019_HR * C.M_H2O / D['🫧']['🧪'] / ps;
        return {
            D: ARMOUR2019_MASSE_KG_M2 * Math.pow(ps / g / ARMOUR2019_MASSE_KG_M2, VLADILO2015_EXPOSANT_MASSE) * C.CP_AIR * ARMOUR2019_D_M2_S / (R * R),
            q: (T) => (eau ? k * P.pSatEau(T) : 0),                               // [K] (L_v/c_p) HR ε e*/p_s
            dq: (T) => (eau ? k * P.pSatEau(T) * P.dLnPSatEau(T) : 0)             // [-]
        };
    }
    // ─── TRANSPORT OCÉANIQUE : LA PHYSIQUE, PAS LA TABLE D'AUJOURD'HUI ──────────────────────────────────────────────────────
    // Le flux à travers un cercle de latitude est H_o = 2π R cos φ C_o ⟨v'T'⟩ (identité de bilan ; Rose & Marshall 2009, J. Atmos.
    // Sci. 66:2828, éq. 6). Les gyres en équilibre de Sverdrup portent la chaleur vers le pôle en proportion du GRADIENT de la
    // température de surface (RM09 éq. 9–11 : une diffusion, K_o ∝ [rot τ]²) ; les cellules subtropicales aussi (Ekman, Held 2001,
    // J. Atmos. Sci. 58:943, éq. 7–9). Le flux est proportionnel à la part de MER du cercle (Held 2001 ; Wunsch 2005, J. Climate
    // 18:4374) et la banquise l'arrête : elle isole l'océan, le transport s'annule sous elle et converge à son bord (RM09 §3a, §3c ;
    // Rose 2015, JGR Atmos. 120:1404 ; Ferreira, Marshall & Rose 2011, J. Climate 24:992). D'où, aux bords de la GRILLE :
    //     Φ_o(x) = −D_o*(x) ξ(x) (1 − x²) d max(T, T_gel)/dx,
    // ξ la part de mer (hors calotte) de la latitude à la date, T pris à la température de l'eau, max(T, T_gel) : nul dans la
    // banquise, il converge à son bord et la fond par-dessous (plus bas). Le coefficient D_o*(x) est MESURÉ AUJOURD'HUI, par inversion mesure
    // contre mesure : D_o* = [H_TC/(2πR²)] / [ξ₀ (1 − x²) (−dSST₀/dx)], H_TC la table de Trenberth & Caron 2001 (J. Climate
    // 14:3433, résidu ERBE − réanalyses, 1985–1989), ξ₀ la mer de 0 Ma (PALEOGEO, par zone, moyenne des hémisphères), T₀ la
    // température de surface zonale OBSERVÉE — la même variable que le profil du modèle (toutes surfaces, comme Rose & Marshall
    // 2009 prennent la Ts « de la surface exposée ») — sous sa forme mesurée à deux modes, dT₀/dx = 3 T₂ x, T₂ = −28,0 K (North,
    // Cahalan & Coakley 1981, hémisphère nord observé ; NORTH1981.T2_DEPART), ω₀ = 1 (la banquise actuelle est surtout au-delà
    // de 60°, où le transport mesuré est faible).
    // ⚠️ NON VALIDÉ hors de l'actuel : D_o* contient les VENTS actuels (rotationnel, alizés, vents d'ouest), la forme actuelle des
    // BASSINS (MOC, passage de Drake) et la stratification actuelle — aucune loi publiée ne les donne pour une autre géographie ou
    // une autre rotation (modèles couplés 3D seulement), et la circulation de retournement (MOC, ~1,2 PW à 26° N) y est absorbée
    // sans loi. Crédence d'un transport juste à ±50 % : ~70 % au Phanérozoïque récent, ~40 % au Paléozoïque et au Néoprotérozoïque,
    // ~30 % à l'Archéen.
    // TROPIQUES — CELLULES SUBTROPICALES (Held 2001, J. Atmos. Sci. 58:943, éq. 7–9) : sous 20° de latitude, l'océan ne diffuse pas, il
    // porte la chaleur de l'écart entre l'eau de la latitude et celle qui plonge au bord de la cellule de Hadley (subduction vers 30°) :
    //     Φ_o(x) = C(x) ξ(x) [τ(x) − τ(x_H)],   x_H = sin 30°,
    // non local, non nul là où le gradient s'annule (la diffusion y était mal conditionnée : 📱 0,75 PW à 15° contre 1,59 mesurés).
    // C(x) = ξ V c_o / (2πR²) de Held, MESURÉ AUJOURD'HUI par la même inversion : C = [H_TC/(2πR²)] / [ξ₀ (T₀(x) − T₀(x_H))], T₀ à deux
    // modes observé ; entre 20° et 30°, et au-delà, la diffusion des gyres (les deux formes coïncident à 20° sur la Terre actuelle).
    // ⚠️ Le flux de masse d'Ekman V (vents alizés) reste celui d'aujourd'hui : dans les GCM il se renforce d'un facteur ~4 vers une
    // boule de neige (Voigt & Marotzke 2010) — ce stabilisateur manque encore ; ❔ latitude de subduction fixe (30°), la largeur de la
    // cellule de Hadley dépend de la rotation (Held & Hou 1980). ❔ τ(x_H) est pris à l'itération précédente du profil (Picard).
    // ❔ La chaleur qui converge au bord de la glace chauffe la cellule (le profil est la surface, glace ou eau) : sa fonte basale
    // n'est pas suivie dans l'épaisseur de Stefan. ⚠️ ❔ T₀ à deux modes (P₂) au lieu
    // de la climatologie zonale (à télécharger) : le gradient tropical réel est plus plat. Si une bascule en boule de neige ou une
    // sortie se fait au mauvais seuil, c'est l'un des premiers endroits où chercher.
    const DEG_O = Math.PI / 180, X_O_BAS = Math.sin(10 * DEG_O), X_O_HAUT = 1;
    /** [W/m², par unité de x] Table de Trenberth & Caron 2001 en x = sin |φ| : F / (2π R²), linéaire en x entre ses latitudes, 0 à
     *  l'équateur et au pôle — sert seulement à mesurer D_o* aujourd'hui : R est le rayon de la Terre d'AUJOURD'HUI (📐 de 📱),
     *  celui sur lequel la table est mesurée, et non le rayon courant (📜📐 de l'époque du premier appel : D_o* et C, calculés
     *  une fois, en dépendaient — 5 096,8 km pour une page partie de ⚫). */
    function tableTC(x) {
        const L = window.TRENBERTH_CARON_OHT.lignes, R = window.TIMELINE.find((e) => e['📅'] === '📱')['📐'] * 1000;
        const xs = [0].concat(L.map((l) => Math.sin(l[0] * DEG_O)), [1]), F = [0].concat(L.map((l) => l[1]), [0]);
        let i = 0;
        while (xs[i + 1] < x) i++;
        const t = (x - xs[i]) / (xs[i + 1] - xs[i]);
        return (F[i] * (1 - t) + F[i + 1] * t) * 1e15 / (2 * Math.PI * R * R);
    }
    /** [K par unité de x] dT₀/dx de la température de surface zonale observée à deux modes (North et al. 1981) : 3 T₂ x. */
    const penteObservee = (x) => 3 * NORTH1981.T2_DEPART * x;
    const X_HADLEY = 0.5, X_HELD = Math.sin(20 * DEG_O);   // [-] subduction au bord de la cellule de Hadley (30°) ; limite des cellules subtropicales
    let _Do = null, _Ch = null;
    /** C(|x|) de Held aux bords de la GRILLE, mesuré aujourd'hui (voir plus haut), calculé une fois : { C [W m⁻² K⁻¹] (≥ 0, 0 au-delà
     *  de X_HELD), held (bord dans les cellules subtropicales, |x| ≤ X_HELD, équateur compris : C(0) = 0 puisque la table de
     *  Trenberth & Caron y est nulle), signe (de x, 0 à l'équateur : le flux de Held compté vers le nord) }. */
    function coefficientHeld() {
        if (_Ch) return _Ch;
        diffusiviteOcean();
        return _Ch;
    }
    /** [W m⁻² K⁻¹] D_o*(|x|) aux bords de la GRILLE (n + 1 valeurs), mesuré aujourd'hui (voir plus haut), calculé une fois. ❔ Le même
     *  coefficient dans les deux hémisphères : ξ₀ est la mer moyenne des deux, la table de Trenberth & Caron est antisymétrisée ;
     *  chaque hémisphère l'applique à SA mer ξ(x) (Held 2001 ; Wunsch 2005). ⚠️ Trenberth & Caron mesurent N ≈ S à 45° (N 0,37–0,41,
     *  S 0,14–0,59 PW selon la réanalyse) malgré ξ_N 0,51 et ξ_S 0,94 : la loi « ∝ ξ » n'est pas validée par hémisphère aujourd'hui. */
    function diffusiviteOcean() {
        if (_Do) return _Do;
        const G = window.PALEOGEO, nK = G.socle_bornes_m.length + 1, xi0 = {};
        for (const z of ZONES) {
            let e = 0;
            for (const h of ['N_', 'S_']) G.aire[h + z.cle][0].forEach((a, n) => { const k = n % nK; if (k > 0 && G.socle_bornes_m[k - 1] >= 0) e += a / 2; });
            xi0[z.cle] = 1 - e;
        }
        const zoneDe = (x) => ZONES.find((z) => x >= z.x0 && x <= z.x1).cle;
        const D = (x) => tableTC(x) / (xi0[zoneDe(x)] * (1 - x * x) * -penteObservee(x));
        _Do = Float64Array.from(GRILLE.bords, (e) => D(Math.min(X_O_HAUT, Math.max(X_O_BAS, Math.abs(e)))));
        const dT0 = (x) => NORTH1981.T2_DEPART * (P2(x) - P2(X_HADLEY));   // [K] T₀(x) − T₀(x_H), observé à deux modes
        const held = Array.from(GRILLE.bords, (e) => Math.abs(e) <= X_HELD + 1e-12);
        _Ch = { C: Float64Array.from(GRILLE.bords, (e, j) => (held[j] ? tableTC(Math.abs(e)) / (xi0[zoneDe(Math.abs(e))] * dT0(Math.abs(e))) : 0)),
            held: held, signe: Float64Array.from(GRILLE.bords, Math.sign) };
        return _Do;
    }
    /** [W/m², par unité de x] Transport océanique VERS LE NORD en x = sin φ (signé), celui du dernier profil résolu (🧮 🌊〰️, aux bords
     *  de la GRILLE), linéaire entre les bords de la cellule de x. */
    function oceanique(x) {
        const F = window.DATA['🧮']['🌊〰️'], e = GRILLE.bords, i = indiceCellule(x);
        const t = (x - e[i]) / (e[i + 1] - e[i]);
        return F[i] * (1 - t) + F[i + 1] * t;
    }
    /** [W/m², par unité de x] Transport océanique vers le pôle de la bande b au bord bas de la bande, b.h oceanique(b.h x₀) : ce qui
     *  converge dans une bande polaire. */
    const versLePole = (b) => b.h * oceanique(b.h * b.x0);
    const PROFIL_TOL_K = 1e-4;   // [K] itération de Picard de q*(T) : écart maximal entre deux profils — numérique
    const PROFIL_MAX = 200;      // [-] itérations de Picard : au-delà, crash — numérique
    /** Profil T(x) − T̄ [K] aux cellules de la GRILLE (les deux hémisphères) pour le co-albédo coA de chaque cellule (Float64Array), à
     *  T̄ = 🧮🌡️, au Soleil de l'époque (echelle = S/S_réf), à l'obliquité 📜⚾ : différences finies conservatives (flux aux bords des
     *  cellules, nul aux pôles par 1 − x² ; le transport atmosphérique qui traverse l'équateur est calculé, l'océanique y est nul par
     *  C(0) = 0), q* linéarisé autour du profil courant (Picard, relaxé de moitié), contrainte de moyenne par un multiplicateur (deux
     *  balayages de Thomas). Moyenne nulle sur x ∈ [−1, 1]. */
    function profilHumide(coA, merLibre, echelle) {
        const D = window.DATA, T0 = D['🧮']['🧮🌡️'], I = insolationGrille(D['📜']['⚾']), th = transportHumide(), B = NORTH1981.B;
        const n = GRILLE.n, X = GRILLE.x, dx = GRILLE.dx, e = GRILLE.bords;
        const F = new Float64Array(n);
        for (let i = 0; i < n; i++) F[i] = echelle * I[i] * coA[i];
        const k = new Float64Array(n + 1);                                    // conductance de chaque bord, D (1 − x²) / distance des centres
        for (let i = 1; i < n; i++) k[i] = th.D * (1 - e[i] * e[i]) / (X[i] - X[i - 1]);
        // Conductance OCÉANIQUE de chaque bord, D_o* ξ (1 − x²) / distance, ξ la mer hors calotte de la moins marine des deux cellules ;
        // nulle sans océan liquide. Elle agit sur la température de l'EAU, τ = max(T, T_gel) : sous la banquise l'eau est à son point
        // de gel (Maykut & Untersteiner 1971) — le gradient y est nul, le flux s'arrête dans la glace, mais il TRAVERSE son bord et y
        // converge : la chaleur qui arrive sous la glace la fond par-dessous (Rose 2015, éq. 4 ; 175 ± 48 TW mesurés aux portes de
        // l'Arctique, Tsubouchi et al. 2018) au lieu d'être retenue au bord (isolant parfait de Rose & Marshall 2009, la limite k_i = 0).
        const Do = diffusiviteOcean(), H = coefficientHeld(), held = H.held, Sg = H.signe, ko = new Float64Array(n + 1), ch = new Float64Array(n + 1), eau = window.H2O.mondeOcean() ? 1 : 0;
        for (let i = 1; i < n; i++) {
            const xi = eau * Math.min(merLibre[i - 1], merLibre[i]);
            if (held[i]) ch[i] = H.C[i] * xi;                                 // cellules subtropicales (Held 2001), magnitude
            else ko[i] = Do[i] * xi * (1 - e[i] * e[i]) / (X[i] - X[i - 1]);   // gyres (diffusion)
        }
        // Bords de la GRILLE au bord de la cellule de Hadley de chaque hémisphère : l'eau qui plonge, τ_H de son hémisphère.
        const iHN = e.findIndex((v) => Math.abs(v - X_HADLEY) < 1e-12), iHS = e.findIndex((v) => Math.abs(v + X_HADLEY) < 1e-12);
        const dGel = window.EARTH.T_FREEZE_SEAWATER_K - T0;                  // [K] point de gel de l'eau de mer, en écart à T̄
        const thomas = (a, b, c, d) => {                                      // a sous-, b diagonale, c sur-diagonale (Thomas)
            const cp = new Float64Array(n), dp = new Float64Array(n), out = new Float64Array(n);
            cp[0] = c[0] / b[0]; dp[0] = d[0] / b[0];
            for (let i = 1; i < n; i++) { const m = b[i] - a[i] * cp[i - 1]; cp[i] = c[i] / m; dp[i] = (d[i] - a[i] * dp[i - 1]) / m; }
            out[n - 1] = dp[n - 1];
            for (let i = n - 2; i >= 0; i--) out[i] = dp[i] - cp[i] * out[i + 1];
            return out;
        };
        let dl = new Float64Array(n);
        for (let it = 0; ; it++) {
            const dh = new Float64Array(n), c0 = new Float64Array(n);          // h/c_p ≈ dh δ + c0 autour du profil courant
            for (let i = 0; i < n; i++) { const T = T0 + dl[i]; dh[i] = 1 + th.dq(T); c0[i] = T + th.q(T) - dh[i] * dl[i]; }
            // Eau : τ = s δ + (1 − s) δ_gel, s = 1 où le profil courant est au-dessus du point de gel (Picard sur la phase).
            const so = Array.from(dl, (v) => (v > dGel ? 1 : 0)), go = so.map((v) => (1 - v) * dGel);
            // Eau qui plonge au bord de la cellule (itération précédente), par hémisphère ; tH[j] celle de l'hémisphère du bord j.
            const tauHN = (Math.max(dl[iHN - 1], dGel) + Math.max(dl[iHN], dGel)) / 2, tauHS = (Math.max(dl[iHS - 1], dGel) + Math.max(dl[iHS], dGel)) / 2;
            const tH = Float64Array.from(e, (v) => (v > 0 ? tauHN : tauHS));
            const a = new Float64Array(n), b = new Float64Array(n), c = new Float64Array(n), r1 = new Float64Array(n), r2 = new Float64Array(n);
            for (let i = 0; i < n; i++) {
                // Σ_bords k (h_i − h_j) / dx_i + B δ_i = F_i − λ   (B T = B T̄ + B δ, B T̄ absorbé par λ)
                b[i] = B; r1[i] = F[i]; r2[i] = 1;
                if (i > 0) { const kk = k[i] / dx[i], ok = ko[i] / dx[i]; b[i] += kk * dh[i] + ok * so[i]; a[i] = -kk * dh[i - 1] - ok * so[i - 1]; r1[i] -= kk * (c0[i] - c0[i - 1]) + ok * (go[i] - go[i - 1]); }
                if (i < n - 1) { const kk = k[i + 1] / dx[i], ok = ko[i + 1] / dx[i]; b[i] += kk * dh[i] + ok * so[i]; c[i] = -kk * dh[i + 1] - ok * so[i + 1]; r1[i] -= kk * (c0[i] - c0[i + 1]) + ok * (go[i] - go[i + 1]); }
                // Cellules subtropicales : divergence (Φ_{i+1} − Φ_i)/dx_i, Φ_j = s_j ch_j [(τ_{j−1} + τ_j)/2 − τ_H] compté vers le nord
                // (s_j le signe de x au bord : vers le pôle dans chaque hémisphère).
                if (i < n - 1 && held[i + 1]) { const q = Sg[i + 1] * ch[i + 1] / dx[i]; b[i] += q * so[i] / 2; c[i] += q * so[i + 1] / 2; r1[i] -= q * ((go[i] + go[i + 1]) / 2 - tH[i + 1]); }
                if (i > 0 && held[i]) { const q = Sg[i] * ch[i] / dx[i]; b[i] -= q * so[i] / 2; a[i] -= q * so[i - 1] / 2; r1[i] += q * ((go[i - 1] + go[i]) / 2 - tH[i]); }
            }
            const u = thomas(a, b, c, r1), v = thomas(a, b, c, r2);
            let su = 0, sv = 0;
            for (let i = 0; i < n; i++) { su += u[i] * dx[i]; sv += v[i] * dx[i]; }
            const lam = su / sv, nouv = new Float64Array(n);
            let ecart = 0;
            for (let i = 0; i < n; i++) { nouv[i] = (dl[i] + u[i] - lam * v[i]) / 2; ecart = Math.max(ecart, Math.abs(nouv[i] - dl[i])); }
            dl = nouv;
            if (ecart < PROFIL_TOL_K) {
                // Transport océanique de ce profil vers le nord, aux bords (la seule référence : MERIDIEN.oceanique et versLePole, les
                // boîtes polaires de saisons.js) ; nul aux pôles et à l'équateur (C(0) = 0).
                const tau = Array.from(dl, (v) => Math.max(v, dGel));
                D['🧮']['🌊〰️'] = Array.from(ko, (c, j) => (j === 0 || j === n ? 0
                    : held[j] ? Sg[j] * ch[j] * ((tau[j - 1] + tau[j]) / 2 - tH[j]) : -c * (tau[j] - tau[j - 1])));
                return dl;
            }
            if (it === PROFIL_MAX) throw new Error('[MERIDIEN] ' + D['📅']['📅'] + ' : profil humide non convergé en ' + PROFIL_MAX + ' itérations (écart ' + ecart + ' K, T̄ = ' + T0 + ' K)');
        }
    }
    /** T₂ d'un profil de la GRILLE : (5/2) ∫₋₁¹ δ P₂ dx (la projection sur P₂). */
    function projectionP2(dl) {
        let s = 0;
        for (let i = 0; i < GRILLE.n; i++) s += dl[i] * P2(GRILLE.x[i]) * GRILLE.dx[i];
        return 2.5 * s;
    }
    /** [K] Le reste du profil r(x) (🧮 🌡️🎱〰️) en x = sin φ (signé), linéaire entre les centres de la GRILLE (cellule de x en O(1)),
     *  constant au-delà du premier et du dernier. */
    function reste(x) {
        const r = window.DATA['🧮']['🌡️🎱〰️'], X = GRILLE.x, n = GRILLE.n;
        if (x <= X[0]) return r[0];
        if (x >= X[n - 1]) return r[n - 1];
        const k = indiceCellule(x), i = x < X[k] ? k - 1 : k;
        const t = (x - X[i]) / (X[i + 1] - X[i]);
        return r[i] * (1 - t) + r[i + 1] * t;
    }
    /** [K] Écart du profil à T̄ en x = sin φ (signé, négatif au sud) : T(x) − T̄ = T₂ P₂(x) + r(x), T₂ = 🧮 🌡️🎱 — la seule lecture du
     *  profil en un point. */
    const ecart = (x) => window.DATA['🧮']['🌡️🎱'] * P2(x) + reste(x);
    /** [K par unité de x] dT/dx du profil en x signé (P₂ exact, reste en différences centrées sur la GRILLE). */
    function pente(x) {
        const h = 1e-3, a = Math.max(-1, x - h), b = Math.min(1, x + h);
        return 3 * window.DATA['🧮']['🌡️🎱'] * x + (reste(b) - reste(a)) / (b - a);
    }
    /** [K par unité de x] La part antisymétrique de la pente, (pente(x) − pente(−x))/2 : le gradient moyen des deux hémisphères en
     *  x = sin |φ| (ajustement barocline de Stone, radiative/calculations.js). */
    const penteSym = (x) => (pente(x) - pente(-x)) / 2;
    /** [W m⁻² K⁻¹] Diffusivité EFFECTIVE sur la température du transport humide à T̄ (🧮🌡️) : D (1 + (L_v/c_p) HR dq* / dT) — la même
     *  loi que le profil (Armour et al. 2019), lue par les boîtes saisonnières (physics/saisons.js) à la place du D calé de North 1981 :
     *  une seule diffusivité dans le modèle (📱 ≈ 0,58, contre 0,649 chez North ; ~0,3 en climat froid, quand l'air porte peu d'eau). */
    function diffusiviteT() {
        const th = transportHumide();
        return th.D * (1 + th.dq(window.DATA['🧮']['🧮🌡️']));
    }
    /** [W/m², par unité de x] Transport ATMOSPHÉRIQUE d'énergie statique humide en x signé (positif vers le NORD) : −D (1 − x²) dh/dx,
     *  h/c_p = T + q(T) ; l'océan : oceanique(x). */
    function transport(x) {
        const th = transportHumide(), T = window.DATA['🧮']['🧮🌡️'] + ecart(x);
        return -th.D * (1 - x * x) * (1 + th.dq(T)) * pente(x);
    }

    const N_X = 40;      // sous-intervalles en x par zone (intégrale de J)
    const N_HEURES = 24; // angles horaires sur la journée éclairée
    const N_MU = 8;      // classes de μ₀ par zone
    const DEG = Math.PI / 180;

    const _cacheJ = {};
    // Réf : North, Cahalan & Coakley 1981, Rev. Geophys. Space Phys. 19:91 (J_z de la solution à deux modes) — doc/equation.html#eq-bilan-energie-meridien ; insolation journalière : Berger 1978, J. Atmos. Sci. 35:2362 — doc/equation.html#eq-orbite-date
    /** Intégrales de l'insolation annuelle sur chaque zone, pour le Soleil actuel (astronomie.SOLAR_CONSTANT), par ε ; année en
     *  ORBITE.N_PAS longitudes égales (orbite circulaire) : { J: { zone: ∫ P₂(x) I(x) dx }, I: { zone: ∫ I(x) dx } } [W/m²]. */
    function integrales(eps) {
        const cle = eps.toFixed(4);
        if (cle in _cacheJ) return _cacheJ[cle];
        const J = {}, Iz = {}, N = window.ORBITE.N_PAS, o = window.EARTH.orbiteCirculaire(eps);
        for (const z of ZONES) {
            const dx = (z.x1 - z.x0) / N_X;
            let s = 0, sI = 0;
            for (let i = 0; i < N_X; i++) {
                const x = z.x0 + (i + 0.5) * dx;
                const phi = Math.asin(x);
                let I = 0;
                for (let d = 0; d < N; d++) I += window.astronomie.insolationJournaliere(o, 2 * Math.PI * d / N, phi);
                s += P2(x) * (I / N) * dx;
                sI += (I / N) * dx;
            }
            J[z.cle] = s;
            Iz[z.cle] = sI;
        }
        _cacheJ[cle] = { J: J, I: Iz };
        return _cacheJ[cle];
    }
    /** J_z = ∫_zone P₂(x) I(x) dx [W/m²] (integrales). */
    const integralesJ = (eps) => integrales(eps).J;
    // Réf : Berger 1978, J. Atmos. Sci. 35:2362 — doc/equation.html#eq-orbite-date
    /** Part de l'insolation annuelle du globe reçue par chaque zone, w_z = ∫_zone I dx / ∫₀¹ I dx (integrales) : le poids d'une zone
     *  dans la lumière que la planète réfléchit. */
    function poidsInsolation(eps) {
        const I = integrales(eps).I, w = {};
        let s = 0;
        for (const z of ZONES) s += I[z.cle];
        for (const z of ZONES) w[z.cle] = I[z.cle] / s;
        return w;
    }

    const _cacheMu = {};
    /** Distribution annuelle de μ₀ PONDÉRÉE PAR L'ÉNERGIE reçue, par zone et par ε : N_MU classes { mu, poids }. */
    function quadratureMu(eps) {
        const cle = eps.toFixed(4);
        if (cle in _cacheMu) return _cacheMu[cle];
        const Q = {}, N = window.ORBITE.N_PAS;
        for (const z of ZONES) {
            const somme = new Array(N_MU).fill(0), sommeMu = new Array(N_MU).fill(0);
            const dx = (z.x1 - z.x0) / 10;
            for (let i = 0; i < 10; i++) {
                const phi = Math.asin(z.x0 + (i + 0.5) * dx);       // uniforme en x : pondéré par la surface
                for (let d = 0; d < N; d++) {
                    const dec = Math.asin(Math.sin(eps * DEG) * Math.sin(2 * Math.PI * d / N));   // déclinaison (orbite circulaire)
                    const c = -Math.tan(phi) * Math.tan(dec);
                    const H = c >= 1 ? 0 : (c <= -1 ? Math.PI : Math.acos(c));   // demi-durée du jour
                    for (let h = 0; h < N_HEURES; h++) {
                        const w = -H + (h + 0.5) * 2 * H / N_HEURES;
                        const mu = Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(w);
                        if (!(mu > 0)) continue;
                        const e = mu * H;                           // énergie ∝ μ₀ × durée de la tranche horaire
                        const b = Math.min(N_MU - 1, Math.floor(mu * N_MU));
                        somme[b] += e;
                        sommeMu[b] += e * mu;
                    }
                }
            }
            const total = somme.reduce((a, v) => a + v, 0);
            Q[z.cle] = somme.map((v, b) => ({ mu: v > 0 ? sommeMu[b] / v : 0, poids: v / total })).filter((q) => q.poids > 0);
        }
        _cacheMu[cle] = Q;
        return Q;
    }

    // Albédos de surface où le transfert solaire de chaque zone est calculé, de 0 à 1 par pas de 0,2 (à Rg = 1 le sol n'absorbe rien
    // et le transfert reste défini : radiative/solaire.js porte le flux descendant au sol) ; entre eux, interpolation cubique de
    // Lagrange — numérique.
    const PAS_RG = 0.2, RG_NOEUDS = [0, 1, 2, 3, 4, 5].map((i) => i * PAS_RG);
    /**
     * Transfert solaire de chaque zone en fonction de l'albédo de surface Rg, à la colonne du calcul (nuages, vapeur, Rayleigh s,
     * ozone u) et aux angles solaires de la zone (Q) : { zone: { A(Rg), S(Rg) } }, albédo au sommet et part de l'insolation absorbée
     * au sol (SOLAIRE.albedoMu, moyennés sur la distribution annuelle de μ₀ de la zone), calculés aux RG_NOEUDS et interpolés.
     */
    // Fractions RÉELLES de chaque zone (r30) : CALIPSO-GOCCP 2010 (Chepfer et al. 2010, JGR 115:D00H16 ; lidar, mesure ACTIVE ;
    // _donnees_brutes/calipso_goccp_2010, moyennes annuelles cos φ des deux hémisphères), vues d'en haut : une couche est comptée
    // sauf sous un nuage OPAQUE au lidar (τ > jauge TAU_OPAQUE_LIDAR). Inversion avec le recouvrement ALÉATOIRE du moteur :
    // f_H = H ; f_M = M / (1 − p_H f_H) ; f_B = L / ((1 − p_H f_H)(1 − p_M f_M)), p = part opaque de la population de la couche.
    // ⚠️ Cette inversion suppose les profils masqués AU dénominateur ; Chepfer et al. 2010 § 2b(ii) divise par les profils « not
    // fully attenuated », et ni la page GOCCP ni le fichier ne définissent le dénominateur de MapLowMidHigh : s'il exclut les profils
    // atténués, L est déjà une fraction conditionnelle et le masquage est compté deux fois (non établi). Les fractions réelles sont
    // un produit du modèle (recouvrement aléatoire, parts opaques des populations du moteur, jauge TAU_OPAQUE_LIDAR), pas une mesure.
    // Mesurées au présent, transportées aux autres époques (⚠️ déclaré) ; la rétroaction de couverture des bas (K_MER) s'ajoute à
    // la fraction des bas de chaque zone (colonne.dBas). colonne.bas / moyen / haut : la couche existe (eau, niveau sous la tropopause).
    function fractionsZones(colonne) {
        const S = window.SOLAIRE, N = window.EARTH.NUAGES, top = window.DATA['🎚️'].CLOUD_SW.TAU_OPAQUE_LIDAR;
        // Part opaque des moyens : la loi continue de chaque population au-delà du seuil (SOLAIRE.partMoyenAuDela), pas ses nœuds.
        const pM = colonne.populations.reduce((a, pop) => a + pop.poids * S.partMoyenAuDela(pop, colonne.fLiqMoyen, top), 0);
        // Hauts : ln τ uniforme dans chaque classe de Hong & Liu (EARTH.NUAGES.HAUTS_GLACE) ; part de la classe [τ₀, τ₁] au-delà du seuil.
        const G = N.HAUTS_GLACE;
        const pH = G.PARTS.reduce((a, p, i) => a + p * Math.min(1, Math.max(0, Math.log(G.BORNES[i + 1] / top) / Math.log(G.BORNES[i + 1] / G.BORNES[i]))), 0);
        const out = {};
        for (const z of ZONES) {
            const g = N.GOCCP_2010[z.cle], fH = colonne.haut ? g.H : 0, fM = colonne.moyen ? g.M / (1 - pH * fH) : 0;
            out[z.cle] = { fHaut: fH, fMoyen: fM, fBas: colonne.bas ? Math.min(1, Math.max(0, g.L / ((1 - pH * fH) * (1 - pM * fM)) + colonne.dBas)) : 0 };
        }
        return out;
    }
    /** Colonne nuageuse de chaque zone : celle du calcul (eau, gouttes, populations) aux fractions DE LA ZONE (colonne.fZones,
     *  fractionsZones). { trop, mid, pol } — la seule lecture des fractions par le transfert solaire et la fonte. */
    function colonnesZones(colonne) {
        const out = {};
        for (const z of ZONES) out[z.cle] = Object.assign({}, colonne, colonne.fZones[z.cle]);
        return out;
    }
    function tableColonne(colonnes, Q, s) {
        const T = {};
        for (const z of ZONES) {
            const colonne = colonnes[z.cle], u = window.DATA['🫧']['🛡🫧🛩'][z.cle];   // l'ozone de la zone
            const v = RG_NOEUDS.map((r) => {
                let A = 0, S = 0;
                for (const q of Q[z.cle]) { const t = window.SOLAIRE.albedoMu(q.mu, r, colonne, s, u); A += q.poids * t.A; S += q.poids * t.S; }
                return [A, S];
            });
            const lagrange = (Rg, j) => {
                if (!(Rg >= 0 && Rg <= 1)) {
                    throw new Error('[MERIDIEN] ' + window.DATA['📅']['📅'] + ', zone ' + z.cle + ' : albédo de surface Rg = ' + Rg + ' hors de [0, 1] à T̄ = '
                        + window.DATA['🧮']['🧮🌡️'] + ' K (calottes du pas 🗻.🧮🍰🗻🧊 et leur albédo 🗻.🧮🪩🗻🧊, glace saisonnière 🪩.🍰☀️🧊 et 🍰☀️🪩🧊, albédos 🪩🍰)');
                }
                const i = Math.min(RG_NOEUDS.length - 4, Math.max(0, Math.floor(Rg / PAS_RG) - 1));
                let y = 0;
                for (let a = i; a < i + 4; a++) {
                    let l = 1;
                    for (let b = i; b < i + 4; b++) if (b !== a) l *= (Rg - RG_NOEUDS[b]) / (RG_NOEUDS[a] - RG_NOEUDS[b]);
                    y += l * v[a][j];
                }
                return y;
            };
            T[z.cle] = { A: (Rg) => lagrange(Rg, 0), S: (Rg) => lagrange(Rg, 1) };
        }
        return T;
    }

    const TOLERANCE_K = 0.01;   // [K] point fixe glace ↔ gradient : erreur tolérée sur T₂ (lue aussi par les calottes)
    const ITERATIONS_MAX = 100; // [-] itérations du point fixe : au-delà, il ne converge pas et le calcul s'arrête — numérique

    // Réf : North, Cahalan & Coakley 1981, Rev. Geophys. Space Phys. 19:91 — doc/equation.html#eq-bilan-energie-meridien
    /** Écarts des bandes à la moyenne [K], dT_b = T̄ − T_b = −T₂ ⟨P₂⟩_z − ⟨r⟩_b (T₂ = 🧮 🌡️🎱, r = 🧮 🌡️🎱〰️, ⟨r⟩_b sa moyenne en x sur
     *  la bande) : la seule lecture des écarts de bande (cycle saisonnier, calottes). */
    function ecartsBandes() {
        const T2 = window.DATA['🧮']['🌡️🎱'], r = window.DATA['🧮']['🌡️🎱〰️'];
        if (T2 === null) throw new Error("[MERIDIEN] T₂ (DATA['🧮']['🌡️🎱']) n'est pas posé : calcul lancé sans clic frise (MERIDIEN.depuisConfig)");
        const m = {};
        for (const b of window.CALOTTES.BANDES) m[b.cle] = 0;
        for (let i = 0; i < GRILLE.n; i++) m[GRILLE.bande[i]] += r[i] * GRILLE.dx[i];
        const out = {};
        for (const b of window.CALOTTES.BANDES) out[b.cle] = -T2 * P2_MOYEN[b.zone] - m[b.cle] / (b.x1 - b.x0);
        return out;
    }
    /** Écarts des zones à la moyenne [K], dT_z = T̄ − T_z : la MOYENNE des deux bandes de la zone (ecartsBandes), lue par ce qui
     *  n'a qu'une valeur par zone (colonne de l'environnement, puits océaniques, albédo, glace saisonnière des zones). */
    function ecarts() {
        const B = ecartsBandes(), out = {};
        for (const z of ZONES) out[z.cle] = (B['N_' + z.cle] + B['S_' + z.cle]) / 2;
        return out;
    }

    /**
     * [m²/m²] Surfaces de chaque BANDE à l'état de DATA (part de la bande) : calotte (calottes du pas, DATA['🗻']['🧮🍰🗻🧊']) et sa part
     * posée sur la terre émergée (calotteTerre), terre libre et mer libre ; calotte + terre + mer = 1. Terre émergée de la bande à la
     * date : CALOTTES.parts (PALEOGEO), la seule source. ⚠️ Une calotte couvre d'abord la terre émergée de sa bande (ses classes,
     * les plus loin de la mer, sont à l'intérieur des terres), puis le plateau continental, pris à la mer : terre libre =
     * max(0, E − c), mer libre = 1 − max(E, c).
     */
    function surfacesBandes() {
        const a = window.DATA['🗻']['🧮🍰🗻🧊'], S = {};
        const P = window.CALOTTES.parts();
        for (const b of window.CALOTTES.BANDES) {
            const E = P[b.cle].emerge, c = a[b.cle];
            S[b.cle] = { calotte: c, calotteTerre: Math.min(c, E), terre: Math.max(0, E - c), mer: 1 - Math.max(E, c) };
        }
        return S;
    }

    /** [m²/m²] Les mêmes surfaces par ZONE (surfacesBandes), moyennes de ses deux bandes de même aire. */
    function surfacesZones() {
        const B = surfacesBandes(), S = {};
        for (const z of ZONES) S[z.cle] = { calotte: 0, calotteTerre: 0, terre: 0, mer: 0 };
        for (const b of window.CALOTTES.BANDES) {
            for (const k in S[b.zone]) S[b.zone][k] += B[b.cle][k] / 2;
        }
        return S;
    }

    /** Moyenne sur le globe d'une grandeur de bande v(b) (CALOTTES.BANDES) : Σ_b f_b v(b), f_b = (x₁ − x₀)/2 la part du globe de
     *  la bande (la moitié de sa zone). */
    function moyenneBandes(v) {
        let s = 0;
        for (const b of window.CALOTTES.BANDES) s += (b.x1 - b.x0) / 2 * v(b);
        return s;
    }

    /** [m²/m²] Étendue de la glace sur le globe à l'état de DATA, Σ_b f_b [c_b + terre_b t_b,terre + mer_b t_b,mer] : calottes du pas
     *  c_b, terre et mer libres de la bande (surfacesBandes) et part de l'année sous leur glace saisonnière (🍰📅🧊). C'est elle qui
     *  dit si une boule de neige est établie (glace tropicale assombrie, ALBEDO.albedoGlaceSeche) ; lue dans le point fixe comme
     *  dans l'albédo planétaire. */
    function etendueGlace() {
        const S = surfacesBandes(), t = window.DATA['🪩']['🍰📅🧊'];
        return moyenneBandes((b) => S[b.cle].calotte + S[b.cle].terre * t[b.cle].terre + S[b.cle].mer * t[b.cle].mer);
    }

    // Réf : North, Cahalan & Coakley 1981, Rev. Geophys. Space Phys. 19:91 (T₂ observé de l'hémisphère nord) — doc/equation.html#eq-bilan-energie-meridien
    /** Clic frise : T₂ repart de la condition initiale (NORTH1981.T2_DEPART), pas de l'état laissé par le calcul précédent ; la
     *  forêt des bandes (🗻.🍰🗻🌳) de zéro (le point fixe la pose à sa première itération, puis elle est portée d'un calcul à l'autre). */
    function depuisConfig() {
        window.DATA['🧮']['🌡️🎱'] = NORTH1981.T2_DEPART;
        window.DATA['🧮']['🌡️🎱〰️'] = new Array(GRILLE.n).fill(0);   // le profil de départ : P₂ seul
        window.DATA['🧮']['🌊〰️'] = new Array(GRILLE.n + 1).fill(0);  // transport océanique de départ (posé par le premier profil)
        const F = {};
        for (const b of window.CALOTTES.BANDES) F[b.cle] = 0;
        window.DATA['🗻']['🍰🗻🌳'] = F;
    }

    // Graine du point fixe d'un clic : T₂, reste du profil, transport océanique et forêt des bandes. Quand le bord de glace est bas
    // (~25°), le point fixe a plusieurs solutions à T̄ donné : chaque appel qui partirait de l'appel précédent rendrait une glace qui
    // dépend du chemin du solveur, et le bilan ne serait plus une fonction de T̄. L'hystérésis de la glace est portée d'un CLIC à
    // l'autre (l'état convergé, laissé dans DATA), pas d'une évaluation à l'autre : pendant un calcul, chaque appel part de la graine
    // posée au début du clic (figerGraine) ; hors d'un calcul (sondes, affichage), de l'état de DATA.
    let graine = null;
    /** Début du calcul d'un clic : la graine est l'état méridien de DATA (celui qu'a laissé le clic précédent). */
    function figerGraine() {
        const D = window.DATA;
        graine = { T2: D['🧮']['🌡️🎱'], reste: D['🧮']['🌡️🎱〰️'].slice(), ocean: D['🧮']['🌊〰️'].slice(), foret: Object.assign({}, D['🗻']['🍰🗻🌳']) };
    }
    /** Fin du calcul : chaque appel repart de l'état de DATA. */
    function libererGraine() { graine = null; }
    /** Pose la graine dans DATA. Aussi au début d'une évaluation du solveur (calculations_flux.js) : la colonne nuageuse, calculée
     *  avant le bilan méridien, lit les écarts de zone (T₂ et le reste du profil) — ceux de la graine, pas ceux de l'évaluation d'avant. */
    function poserGraine() {
        const DATA = window.DATA;
        DATA['🧮']['🌡️🎱'] = graine.T2;
        DATA['🧮']['🌡️🎱〰️'] = graine.reste.slice();
        DATA['🧮']['🌊〰️'] = graine.ocean.slice();
        DATA['🗻']['🍰🗻🌳'] = Object.assign({}, graine.foret);
    }

    /**
     * Résout le point fixe glace ↔ gradient sur T₂ = DATA['🧮']['🌡️🎱'], en partant de sa valeur courante, et l'y laisse.
     * Appelé par calculateAlbedo, une fois par calcul, après l'écriture des albédos des matériaux (DATA['🪩🍰']).
     *   colonne : colonne nuageuse du profil du calcul (RADIATIVE.colonneNuageuse) ;
     * le reste se lit dans DATA : T̄ (🧮🌡️, le solveur), obliquité (📜⚾), Soleil (☀️🧲☀️), calottes portées, leur socle et leur
     * date (🗻 : 🍰🗻🧊, 🔺📏🗻🧊, 📿🗻🧊, 📅🗻🧊), l'âge courant (INTERIEUR.ageCourant).
     * Chaque itération calcule à son T₂ les boîtes du cycle saisonnier (SAISONS.cycles), forcées par les colonnes de l'itération
     * précédente, et écrit dans DATA la glace saisonnière de ces boîtes (EARTH.glaceSaisonniere) et les calottes du pas
     * (🧮🍰🗻🧊, 🧮🔺📏🗻🧊, 🧮📿🗻🧊, 🧮⚖️🗻🧊, 🧮🪩🗻🧊) ; à la sortie, ce sont celles de l'état convergé.
     * Itération SIMPLE x ← G(x), sans relaxation, tant que la pente de G est dans [0, 1[ : les rétroactions glace–albédo sont
     * positives (G' ≥ 0), une relaxation ne ferait que ralentir ; et elle n'atteint que les points fixes stables (G' < 1), ceux que
     * la planète peut habiter — une sécante ou un Newton convergeraient aussi vers la racine instable d'une bistabilité. Pente ĝ de
     * la sécante des deux derniers points, 1 + Δ(G(x) − x)/Δx. Quand elle est NÉGATIVE (une calotte intégrée sur un long clic
     * répond par un saut : son bilan intégré n'est pas monotone, elle finit sur une branche ou l'autre), l'itération simple
     * oscille autour du point fixe : pas de Wegstein, x ← x + (G(x) − x)/(1 − ĝ) (Wegstein 1958, Commun. ACM 1(6):9), le point
     * fixe de la sécante — G décroissante n'a qu'une racine, et sur un saut il s'arrête au seuil. Quand elle est ≥ 1, x ← G(x) se
     * traîne loin d'un point fixe instable (G(x) − x garde son signe) : le pas double à chaque itération, x ← x + p (G(x) − x),
     * p = 2, 4, 8… dans le sens de la dérive, jusqu'à encadrer la racine. Dès que la racine est ENCADRÉE (le dernier T₂ où
     * G(x) − x > 0 et le dernier où il est < 0, itérations ≥ 1, mêmes colonnes de départ), DICHOTOMIE : elle converge même quand G
     * saute d'une itération à l'autre (une calotte change de branche), où la sécante tourne en rond. Arrêt quand l'erreur estimée
     * sur T₂, |G(x) − x| / (1 − max(ĝ, 0)), ĝ < 1, passe sous TOLERANCE_K : une pente négative ne réduit pas l'erreur — estimée sur
     * une sécante lointaine, ou à la première itération entre deux applications différentes (colonnes de départ en neige sèche),
     * elle ferait passer |G(x) − x| = 0,15 K pour 0,0008 K à ĝ = −179. Quand l'encadrement de la racine fait moins de
     * TOLERANCE_K sans convergence, l'encadrement est VÉRIFIÉ à l'état courant (G lit aussi la glace, les colonnes et les calottes
     * de l'itéré précédent : un bord relevé plus tôt peut être périmé) : le côté de plus petit |G − x| puis le bord opposé sont
     * réévalués ; si le bord opposé a changé de signe, il est oublié et le point fixe reprend ; sinon G saute : pas de point fixe,
     * le côté est réévalué une dernière fois et l'arrêt est signalé (arret = 'saut', saut = |G − x|), sinon 'convergé'. Le T₂ posé est celui où la glace, les
     * co-albédos et les calottes ont été évalués (un seul état). Sans convergence en ITERATIONS_MAX : crash.
     * Renvoie { coAlbedo, Rg, A, RgSoleil, poids, calottes, absorbe, saisons, colonnes, iterations, pente, dr, arret, saut, cycleCalotte,
     * sautCalotte } — cycleCalotte : période du cycle calotte ↔ T₂ (0 : point fixe), sautCalotte : son |ΔT₂| gardé ; dr : écart maximal
     * du reste du profil entre les deux dernières itérations (l'arrêt par encadrement ne le teste pas) ; A : albédo planétaire au
     * sommet avant voile, Σ_z w_z (1 − a_z), w_z part de l'insolation du globe reçue par la zone (poidsInsolation) : l'albédo que lit
     * le solveur (calculateAlbedo) ; RgSoleil = Σ_z w_z Rg_z —, et T2, dT en lecture de DATA.
     * Réf : North, Cahalan & Coakley 1981, Rev. Geophys. Space Phys. 19:91 ; Wegstein 1958, Commun. ACM 1(6):9 — doc/equation.html#eq-bilan-energie-meridien
     */
    function resoudre(colonne) {
        const DATA = window.DATA, M = DATA['🪩🍰'];
        if (graine !== null) poserGraine();
        const Q = quadratureMu(DATA['📜']['⚾']);
        // Soleil de l'époque rapporté à celui des intégrales J (astronomie.SOLAR_CONSTANT) : la constante s'y simplifie.
        const echelle = DATA['☀️']['🧲☀️'] / window.astronomie.SOLAR_CONSTANT;
        const cz = colonnesZones(colonne);
        const tab = tableColonne(cz, Q, window.SOLAIRE.facteurRayleigh());
        const w = poidsInsolation(DATA['📜']['⚾']);
        const coAlbedo = {}, Rg = {};
        // Part de l'insolation absorbée au sol par une neige sèche (🪩🍰❄️ : seuil de sa fonte), une neige mouillée (🪩🍰🧊) et une glace
        // nue (🪩🍰🏊), aux angles solaires de chaque zone : le τ_a (1 − α_s) de la fonte (CALOTTES.fonteJour), par le transfert solaire
        // du modèle (nuages et vapeur compris) ; et couverture des nuages bas et moyens DE LA ZONE (ses fractions, recouvrement
        // aléatoire), noirs pour le rayonnement descendant sur la neige : le ciel qui ombre la neige est celui qui la réchauffe.
        const absorbe = {};
        for (const z of ZONES) absorbe[z.cle] = { couverture: 1 - (1 - cz[z.cle].fBas) * (1 - cz[z.cle].fMoyen),
            sec: tab[z.cle].S(M['🪩🍰❄️']), neige: tab[z.cle].S(M['🪩🍰🧊']), glace: tab[z.cle].S(M['🪩🍰🏊']) };
        // Banquise des pôles (|φ| > 60°) : sous la couverture TOTALE MESURÉE sur la mer polaire en saison de fonte
        // (EARTH.NUAGES.F_POLAIRE_MER, occurrence radar + lidar, tous niveaux) : nuages moyens et hauts de la zone polaire, nuages
        // bas complétés pour que 1 − (1 − f_bas)(1 − f_moyen)(1 − f_haut) = F_POLAIRE_MER (recouvrement aléatoire, celui de
        // SOLAIRE.albedo), mêmes populations ; le rayonnement descendant (couverture) lit la même couverture totale. Ailleurs, la
        // colonne de la zone.
        const nPol = window.EARTH.NUAGES.F_POLAIRE_MER, fBasPol = 1 - (1 - nPol) / ((1 - cz.pol.fMoyen) * (1 - cz.pol.fHaut));
        if (fBasPol < 0) throw new Error('[MERIDIEN] ' + DATA['📅']['📅'] + ' : moyens ' + cz.pol.fMoyen + ' et hauts ' + cz.pol.fHaut
            + ' de la zone polaire couvrent déjà plus que F_POLAIRE_MER = ' + nPol + ' : nuages bas de la mer polaire négatifs');
        const cPol = Object.assign({}, cz.pol, { fBas: fBasPol });
        const tabPol = tableColonne({ trop: cPol, mid: cPol, pol: cPol }, Q, window.SOLAIRE.facteurRayleigh()).pol;
        absorbe.mer = { pol: { couverture: nPol, sec: tabPol.S(M['🪩🍰❄️']), neige: tabPol.S(M['🪩🍰🧊']), glace: tabPol.S(M['🪩🍰🏊']) } };
        for (const z of ['mid', 'trop']) absorbe.mer[z] = absorbe[z];
        // Surfaces de la planète sans glace (ALBEDO.surfacesSansGlace, la seule) : lave l, part du bassin à sec, terres libres et leur
        // partage forêt / désert / sol — celles de l'albédo planétaire.
        const SG = window.ALBEDO.surfacesSansGlace(), l = SG.lave, lave = l * M['🪩🍰🎾'];
        /**
         * Albédos de surface de chaque bande et co-albédos des colonnes d'un m² de sa calotte, de sa terre libre et de sa mer libre, aux
         * surfaces S (surfacesBandes), à la glace saisonnière de DATA et aux albédos de calotte alb { cle } : { Rg: { zone }, colonnes:
         * { cle: { calotte, terre, mer } } }. Hors calotte, la glace saisonnière de la bande couvre sa mer (glace de mer) et sa terre (neige) chacune
         * pendant sa part e de l'énergie solaire (🍰☀️🧊) et en réfléchit la part r (🍰☀️🪩🧊). La terre libre de chaque bande a
         * l'albédo de ses forêt, désert et sol (ALBEDO.terresLibres, après les calottes) ; la part à sec du bassin (SG.sec) est une
         * terre de la bande, sous sa neige. La lave (part l) couvre toute la bande.
         */
        const surfaces = (S, alb) => {
            const RgB = {}, col = {};
            const TL = window.ALBEDO.terresLibres(SG, S);
            for (const b of window.CALOTTES.BANDES) {
                const e = DATA['🪩']['🍰☀️🧊'][b.cle], r = DATA['🪩']['🍰☀️🪩🧊'][b.cle], sb = S[b.cle];
                const sol = r.terre + (1 - e.terre) * TL[b.cle].albedo;      // un m² de terre libre
                const terre = sb.terre * sol;
                const eau = (1 - SG.sec) * (r.mer + (1 - e.mer) * M['🪩🍰🌊']) + SG.sec * sol;   // un m² de mer libre
                const mer = sb.mer * eau;
                RgB[b.cle] = lave + (1 - l) * (sb.calotte * alb[b.cle] + terre + mer);
                const A = tab[b.zone].A;
                col[b.cle] = { calotte: 1 - A(lave + (1 - l) * alb[b.cle]), terre: 1 - A(lave + (1 - l) * sol), mer: 1 - A(lave + (1 - l) * eau) };
            }
            const RgZ = {};
            for (const z of ZONES) RgZ[z.cle] = 0;
            for (const b of window.CALOTTES.BANDES) RgZ[b.zone] += RgB[b.cle] / 2;
            // Co-albédo de CHAQUE LATITUDE de la glace (SAISONS.points, N_X par bande), à sa glace saisonnière (🪩.🍰☀️🧊〰️,
            // 🍰☀️🪩🧊〰️ : au m² de terre et de mer de la latitude), à sa terre émergée (SAISONS.terrePoints) et à sa part de calotte :
            // la rétroaction de la glace tombe sur la latitude gelée, plus étalée sur toute sa zone de 30° au prorata de l'insolation.
            // ⚠️ ❔ La calotte de la bande se répartit au prorata de la terre de chaque latitude (puis, au-delà de la terre de la
            // bande, de sa mer) — la carte de la calotte n'est pas suivie latitude par latitude ; l'atmosphère (nuages, angles
            // solaires : tab[zone]) reste celle de la zone. Chaque cellule prend la latitude de SA bande (hémisphère compris).
            const eP = DATA['🪩']['🍰☀️🧊〰️'], rP = DATA['🪩']['🍰☀️🪩🧊〰️'], P = window.CALOTTES.parts(), coP = {}, merP = {};
            for (const b of window.CALOTTES.BANDES) {
                const fL = window.SAISONS.terrePoints(b), E = P[b.cle].emerge, c = S[b.cle].calotte, A = tab[b.zone].A;
                const e = eP[b.cle], r = rP[b.cle], aTL = TL[b.cle].albedo;
                // Mer de la latitude hors calotte (le transport océanique la traverse ; sous sa banquise, l'eau est au point de gel).
                merP[b.cle] = fL.map((f, p) => 1 - Math.max(f, c <= E ? (E > 0 ? c * f / E : 0) : f + (c - E) * (1 - f) / (1 - E)));
                coP[b.cle] = fL.map((f, p) => {
                    const cp = c <= E ? (E > 0 ? c * f / E : 0) : f + (c - E) * (1 - f) / (1 - E);
                    const sol = r.terre[p] + (1 - e.terre[p]) * aTL;
                    const eau = (1 - SG.sec) * (r.mer[p] + (1 - e.mer[p]) * M['🪩🍰🌊']) + SG.sec * sol;
                    return 1 - A(lave + (1 - l) * (cp * alb[b.cle] + Math.max(0, f - cp) * sol + (1 - Math.max(f, cp)) * eau));
                });
            }
            const nX = window.SAISONS.K.N_X, cellule = new Float64Array(GRILLE.n), merLibre = new Float64Array(GRILLE.n);
            for (let i = 0; i < GRILLE.n; i++) {
                const z = ZONES.find((zz) => zz.cle === GRILLE.zone[i]), p = Math.floor((Math.abs(GRILLE.x[i]) - z.x0) / (z.x1 - z.x0) * nX);
                cellule[i] = coP[GRILLE.bande[i]][p];
                merLibre[i] = merP[GRILLE.bande[i]][p];
            }
            return { Rg: RgZ, colonnes: col, cellule: cellule, merLibre: merLibre };
        };
        let coCellule, calottes, saisons, colonnes, k, sAutre, d, dAvant, xAvant, g, pas, xPos, xNeg, dPos, dNeg, resteNouveau, dr, arret;
        // Un point fixe glace ↔ gradient depuis l'état de DATA (T₂, reste, transport), sous les calottes que rend CALOTTES.calculer.
        const pointFixe = () => {
            k = 0; sAutre = 0; dAvant = NaN; xAvant = NaN; pas = 1; xPos = NaN; xNeg = NaN; dPos = NaN; dNeg = NaN; arret = null;
            DATA['🗻']['🧮🍰🗻🧊'] = DATA['🗻']['🍰🗻🧊'];              // le pas part des calottes portées (remplacé à la 1ʳᵉ itération)
            // Le pas part sans glace saisonnière : elle n'a pas de mémoire d'un calcul à l'autre (remplacée à la 1ʳᵉ itération).
            for (const cle of ['🍰📅🧊', '🍰☀️🧊', '🍰☀️🪩🧊']) {
                DATA['🪩'][cle] = {};
                for (const b of window.CALOTTES.BANDES) DATA['🪩'][cle][b.cle] = { terre: 0, mer: 0 };
            }
            for (const cle of ['🍰☀️🧊〰️', '🍰☀️🪩🧊〰️', '🍰📅🧊〰️']) {
                DATA['🪩'][cle] = {};
                for (const b of window.CALOTTES.BANDES) DATA['🪩'][cle][b.cle] = cle === '🍰📅🧊〰️' ? window.SAISONS.points(b).map(() => 0)
                    : { terre: window.SAISONS.points(b).map(() => 0), mer: window.SAISONS.points(b).map(() => 0) };
            }
            for (;;) {
                const x = DATA['🧮']['🌡️🎱'];                          // T₂ de l'itération (variable de travail du point fixe)
                // Première itération : colonnes des calottes de départ, en neige sèche, sans glace saisonnière ; ensuite, celles de
                // l'itération précédente.
                if (k === 0) {
                    const neigeSeche = {};
                    for (const b of window.CALOTTES.BANDES) neigeSeche[b.cle] = M['🪩🍰❄️'];
                    colonnes = surfaces(surfacesBandes(), neigeSeche).colonnes;
                }
                // Les trois boîtes de chaque bande (calotte, terre libre, mer libre : moyenne annuelle et réponse au forçage solaire) à ce
                // T₂ ; leur glace saisonnière, latitude par latitude (EARTH.glaceSaisonniere) ; puis les calottes continentales : un point
                // de calotte a la température de point (SAISONS.temperaturePoint) de la boîte calotte de sa bande, sa marge et un sol nu
                // celle de la terre libre, cycle à la date de chaque sous-pas
                // (physics/calottes.js). Tous lisent T₂ = x dans DATA.
                saisons = window.SAISONS.cycles(colonnes);
                window.EARTH.glaceSaisonniere(saisons, absorbe);
                calottes = window.CALOTTES.calculer(saisons, absorbe);
                const aPas = {}, soclePas = {}, sommetPas = {}, albPas = {};
                for (const b of window.CALOTTES.BANDES) {
                    aPas[b.cle] = calottes[b.cle].a; soclePas[b.cle] = calottes[b.cle].socle; sommetPas[b.cle] = calottes[b.cle].sommet;
                    albPas[b.cle] = calottes[b.cle].albedo;
                }
                DATA['🗻']['🧮🍰🗻🧊'] = aPas;
                DATA['🗻']['🧮🔺📏🗻🧊'] = soclePas;
                DATA['🗻']['🧮📿🗻🧊'] = sommetPas;
                DATA['🗻']['🧮⚖️🗻🧊'] = calottes.masse;
                DATA['🗻']['🧮🪩🗻🧊'] = albPas;
                const sf = surfaces(surfacesBandes(), albPas);
                colonnes = sf.colonnes;
                for (const z of ZONES) {
                    Rg[z.cle] = sf.Rg[z.cle];
                    coAlbedo[z.cle] = 1 - tab[z.cle].A(Rg[z.cle]);
                }
                // Profil humide aux co-albédos de cette itération : G(x) = sa projection sur P₂, son reste remplace celui de l'itération.
                coCellule = sf.cellule;
                const prof = profilHumide(coCellule, sf.merLibre, echelle), G = projectionP2(prof);
                resteNouveau = Array.from(prof, (v, i) => v - G * P2(GRILLE.x[i]));
                d = G - x;                                              // [K] G(x) − x
                g = 1 + (d - dAvant) / (x - xAvant);                    // pente de G, sécante des deux derniers points (NaN à la première)
                // Encadrement (itérations ≥ 1, mêmes colonnes de départ) : le dernier T₂ où G − x > 0 et le dernier où G − x < 0, et leurs
                // |G − x|.
                if (k > 0) { if (d > 0) { xPos = x; dPos = d; } else { xNeg = x; dNeg = -d; } }
                let encadre = Math.abs(xPos - xNeg);                   // NaN tant qu'un seul signe est vu
                dr = 0;
                for (let i = 0; i < GRILLE.n; i++) dr = Math.max(dr, Math.abs(resteNouveau[i] - DATA['🧮']['🌡️🎱〰️'][i]));
                // Arrêt : T₂ convergé et reste stable. Encadrement sous la tolérance sans convergence : G SAUTE (une glace change de
                // branche), il n'y a pas de point fixe ; l'état gardé est celui du côté du saut le plus près d'être cohérent (|G − x|
                // le plus petit), réévalué une fois, et l'arrêt est SIGNALÉ « saut » (diag.arret, diag.saut = |G − x|) — pas « convergé ».
                const converge = (d === 0 || (g < 1 && Math.abs(d) / (1 - Math.max(g, 0)) < TOLERANCE_K)) && dr < TOLERANCE_K;
                DATA['🧮']['🌡️🎱〰️'] = resteNouveau;
                if (converge) { arret = 'convergé'; break; }
                if (arret === 'saut') break;
                // Encadrement VÉRIFIÉ à l'état courant : G ne dépend pas que de T₂ — la glace, les colonnes et les calottes de l'itéré
                // précédent y entrent, et un bord de l'encadrement relevé plusieurs itérations plus tôt peut être PÉRIMÉ (l'état a relaxé
                // depuis : la racine de l'état courant est hors de l'encadrement). Le bord opposé au côté réévalué l'est donc aussi ;
                // s'il change de signe, l'encadrement était périmé : il est oublié (le point fixe repart du côté, sécante comprise) ;
                // sinon G saute bien entre deux T₂ à moins de TOLERANCE_K, à l'état courant : le côté de plus petit |G − x| est
                // réévalué une dernière fois, arrêt « saut ».
                if (arret === 'côté') { arret = 'autre'; sAutre = d > 0 ? -1 : 1; DATA['🧮']['🌡️🎱'] = d > 0 ? xNeg : xPos; k++; continue; }
                if (arret === 'autre') {
                    if ((d > 0 ? 1 : -1) === sAutre) { arret = 'saut'; DATA['🧮']['🌡️🎱'] = dPos < dNeg ? xPos : xNeg; k++; continue; }
                    arret = null;
                    if (d > 0) { xNeg = NaN; dNeg = NaN; } else { xPos = NaN; dPos = NaN; }
                    encadre = NaN;
                }
                if (encadre < TOLERANCE_K && arret === null) { arret = 'côté'; DATA['🧮']['🌡️🎱'] = dPos < dNeg ? xPos : xNeg; k++; continue; }
                k++;
                if (k >= ITERATIONS_MAX) {   // ≥ : les réévaluations (côté, autre, saut) avancent k par « continue », sans passer ici
                    throw new Error('[MERIDIEN] ' + DATA['📅']['📅'] + ' : point fixe glace ↔ gradient non convergé en ' + ITERATIONS_MAX
                        + ' itérations à T̄ = ' + DATA['🧮']['🧮🌡️'].toFixed(3) + ' K — T₂ = ' + x.toFixed(4) + ' K, G(T₂) − T₂ = ' + d.toExponential(3)
                        + ' K, pente estimée ĝ = ' + g.toFixed(3) + ', erreur estimée ' + (Math.abs(d) / (1 - Math.max(g, 0))).toExponential(3)
                        + ' K (tolérance ' + TOLERANCE_K + ' K ; ĝ ≥ 1 : pas de point fixe stable près de T₂)');
                }
                dAvant = d; xAvant = x;
                // Racine encadrée : dichotomie (elle converge même quand G saute d'une itération à l'autre — une calotte qui change de
                // branche ; la sécante y tourne en rond). Sinon : pente négative, pas de Wegstein ; pente ≥ 1, x ← G(x) se traîne loin d'un
                // point fixe instable (G − x garde son signe), le pas double dans le sens de la dérive jusqu'à encadrer la racine ; sinon
                // x ← G(x).
                pas = g >= 1 ? 2 * pas : 1;
                DATA['🧮']['🌡️🎱'] = encadre >= 0 ? (xPos + xNeg) / 2 : (g < 0 ? x + d / (1 - g) : x + pas * d);
            }
        };
        pointFixe();
        // Calottes d'un clic (physics/calottes.js, Heun) : chaque recherche de T₂ voit une calotte FIGÉE (G est une fonction de T₂
        // à l'état d'entrée ; intégrée à chaque itéré, elle sautait d'une branche à l'autre entre deux T₂ à moins de TOLERANCE_K).
        // Quand une intégration est demandée (prédicteur, correcteur), la calotte est intégrée sur le clic aux boîtes de l'état
        // résolu, le point fixe refait sous elle depuis cet état, et ainsi de suite jusqu'à ce que T₂ bouge de moins de
        // TOLERANCE_K : point fixe calotte ↔ T₂ par blocs (Gauss-Seidel), la calotte reste alors figée.
        // CYCLE : l'application calotte → T₂ n'est pas continue (la calotte intégrée sur un long clic s'arrête au bord d'une cellule
        // de son dôme ou la franchit selon le creux du bilan à ce bord, CALOTTES.equilibreDe) ; elle peut alors n'avoir AUCUN point fixe
        // et l'itération revient sur un T₂ déjà résolu, à TOLERANCE_K près (la précision du point fixe glace ↔ gradient : l'état
        // est le même à cette précision ; l'application est déterministe, il est revisité au bruit d'arrondi près) — cycle de période p (🦕 203,55 → 179,45 Ma, calotte S_pol 0,031 → 0,071 → 0,086 → 0,031, p = 3). La calotte gardée est alors celle
        // du pas du cycle le plus près d'être cohérent, le plus petit |ΔT₂| entre l'état où elle a été intégrée et l'état résolu sous
        // elle — le critère d'arrêt ci-dessus pris au mieux sur le cycle, comme l'arrêt « saut » du point fixe glace ↔ gradient ;
        // l'itération refait le cycle jusqu'à ce pas et l'y fige ; l'arrêt est signalé (diag.cycleCalotte = p, diag.sautCalotte =
        // ce |ΔT₂|). Sans convergence ni cycle en ITERATIONS_MAX intégrations : crash.
        const T2s = [DATA['🧮']['🌡️🎱']];   // T₂ résolu sous chaque calotte du bloc : T2s[0] sous la calotte de départ, T2s[i] sous la i-ième intégrée
        let cible = -1, cycleCalotte = 0, sautCalotte = 0;
        for (let m = 0; window.CALOTTES.avancer(saisons, absorbe); m++) {
            pointFixe();
            const n = T2s.length, dT2 = DATA['🧮']['🌡️🎱'] - T2s[n - 1];
            T2s.push(DATA['🧮']['🌡️🎱']);
            const j = T2s.findIndex((t) => Math.abs(t - T2s[n]) < TOLERANCE_K);
            if (cible < 0 && Math.abs(dT2) >= TOLERANCE_K && j < n - 1) {
                // Cycle T2s[j] … T2s[n − 1] (T2s[n] ≈ T2s[j]) : pas i → i + 1 de plus petit |ΔT₂|, gardé à l'état i + 1, atteint dans
                // (i + 1 − j) mod p intégrations.
                let i0 = j;
                for (let i = j + 1; i < n; i++) if (Math.abs(T2s[i + 1] - T2s[i]) < Math.abs(T2s[i0 + 1] - T2s[i0])) i0 = i;
                cycleCalotte = n - j; sautCalotte = Math.abs(T2s[i0 + 1] - T2s[i0]);
                cible = n + (i0 + 1 - j) % cycleCalotte;
            }
            if (Math.abs(dT2) < TOLERANCE_K || n === cible) window.CALOTTES.figer();
            else if (m + 1 >= ITERATIONS_MAX) {
                throw new Error('[MERIDIEN] ' + DATA['📅']['📅'] + ' : calotte ↔ T₂ sans point fixe en ' + ITERATIONS_MAX + ' intégrations à T̄ = '
                    + DATA['🧮']['🧮🌡️'].toFixed(3) + ' K — dernier écart de T₂ ' + dT2.toExponential(3) + ' K (tolérance ' + TOLERANCE_K + ' K)');
            }
        }
        // Albédo planétaire au sommet (avant voile) : la lumière réfléchie par chaque zone, pondérée par l'insolation qu'elle reçoit,
        // A = Σ_z w_z (1 − a_z) ; et l'albédo de surface vu par le Soleil, Σ_z w_z Rg_z.
        // A = Σ_i w_i (1 − a_i) sur les cellules (w_i = I_i Δx_i / Σ I Δx), le même co-albédo que celui du profil.
        const Ig = insolationGrille(DATA['📜']['⚾']);
        let A = 0, RgSoleil = 0, sI = 0;
        for (let i = 0; i < GRILLE.n; i++) { A += Ig[i] * GRILLE.dx[i] * (1 - coCellule[i]); sI += Ig[i] * GRILLE.dx[i]; }
        A /= sI;
        for (const z of ZONES) RgSoleil += w[z.cle] * Rg[z.cle];
        const diag = { coAlbedo: coAlbedo, coCellule: coCellule, Rg: Rg, A: A, RgSoleil: RgSoleil, poids: w, calottes: calottes, absorbe: absorbe, saisons: saisons,
            colonnes: colonnes, iterations: k + 1, pente: g, dr: dr, arret: arret, saut: Math.abs(d), cycleCalotte: cycleCalotte, sautCalotte: sautCalotte };
        // T₂ et écarts de zone : lus dans DATA (accesseurs non énumérables, pas des copies).
        Object.defineProperty(diag, 'T2', { get: function () { return DATA['🧮']['🌡️🎱']; } });
        Object.defineProperty(diag, 'dT', { get: function () { return ecarts(); } });
        return diag;
    }

    window.MERIDIEN = { TOLERANCE_K: TOLERANCE_K, NORTH1981: NORTH1981, P2: P2, P2_MOYEN: P2_MOYEN, GRILLE: GRILLE, ecart: ecart, pente: pente, penteSym: penteSym, transport: transport,
        oceanique: oceanique, versLePole: versLePole, diffusiviteT: diffusiviteT, profilHumide: profilHumide, integralesJ: integralesJ, quadratureMu: quadratureMu,
        poidsInsolation: poidsInsolation, tableColonne: tableColonne, colonnesZones: colonnesZones, fractionsZones: fractionsZones, ecarts: ecarts, ecartsBandes: ecartsBandes, surfacesBandes: surfacesBandes, surfacesZones: surfacesZones, moyenneBandes: moyenneBandes,
        etendueGlace: etendueGlace,
        depuisConfig: depuisConfig, figerGraine: figerGraine, libererGraine: libererGraine, poserGraine: poserGraine, resoudre: resoudre };
})();
