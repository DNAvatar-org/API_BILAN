// File: API_BILAN/radiative/solaire.js - Rayonnement solaire dans l'atmosphère (Lacis & Hansen 1974 ; vapeur : Chou & Suarez 1999)
// Desc: Je calcule l'albédo au SOMMET de l'atmosphère (🍰🪩📿 avant voile) et le flux absorbé au sol à partir de l'albédo de la
//       surface, de la vapeur, de l'ozone, de la diffusion de Rayleigh et des nuages. Ozone et Rayleigh : le schéma de
//       Lacis & Hansen (1974, J. Atmos. Sci. 31:118), ajusté sur des calculs de diffusion multiple (doubling-adding) ; nuages :
//       δ-Eddington (Joseph, Wiscombe & Weinman 1976, J. Atmos. Sci. 33:2452), faisceau direct et diffus portés séparément.
//       Vapeur : la k-distribution de Chou & Suarez (1999, NASA TM-104606 vol. 15, CLIRAD-SW), calée raie par raie (HITRAN 1996)
//       et validée à moins de 1 % sur les flux (leur table 8) ; O₂ du même document. Aérosol de fond : climatologie MACv2.
// Version 1.21.0 — ozoneDeLaDate : après 2025, la stratosphère remonte avec la baisse de l'EESC du moteur.
// Version 1.20.0 — ozoneDeLaDate : après la dernière ancre mesurée, l'ozone troposphérique suit le CH₄ calculé.
// Version 1.19.0 — ozoneDeLaDate : écarts à l'état naturel (la forme), par année du calendrier, à toute époque ; exposant de
//                  la colonne d'ozone en pO₂ : constante déclarée OZONE.EXPOSANT, séparée de la jauge du sulfate.
// Version 1.16.1 — partMoyenAuDela retiré (fractions GOCCP sans inversion).
// - v1.15.1 (2026-12-02): colonne d'ozone depuis les masses ⚖️, posée dans DATA['🫧']['🛡'] (référence unique).
// - v1.15.0 (2026-12-01): part des nuages moyens opaques au lidar intégrée sur la loi continue (partMoyenAuDela), non plus sur 5 nœuds.
// - v1.14.0 (2026-12-01): au-delà du seuil de coalescence, l'eau nuageuse en excès pleut (Kessler 1969) : gouttes au rayon du sommet.
// - v1.13.0 (2026-12-01): nuages moyens : le condensat se partage en masse entre gouttes et cristaux (etatMoyen) ; la glace reste.
// Date: [December 15, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.
// See https://commonsclause.com/ for full terms.
//
// Partage du spectre (Chou & Suarez 1999, table 3) : ultraviolet et visible (0,175–0,70 µm, bandes 1–8) 47,074 % du flux,
// proche infrarouge (0,70–10 µm, bandes 9–11) 52,926 %.
// Vapeur (Chou & Suarez 1999) :
//   · proche IR : transmission T(w) = Σ h_i e^(−k_i w), 10 coefficients k_i (table 2) ; sous nuage, les bandes 9, 10 et 11
//     séparément (les gouttes et les cristaux n'y absorbent pas pareil) ; en ciel clair, leurs poids h_i additionnés ;
//   · visible (bande 8, 0,40–0,70 µm, 39,081 % du flux) : faible, T = e^(−k̄w), k̄ = 0,00075 g⁻¹ cm² (éq. 3.12–3.13), ajoutée
//     en perturbation du transfert visible (écart au même trajet sans vapeur), sur le seul PAR qui fait ce trajet : sa part
//     du visible qui descend au sol et que le sol renvoie au sommet, une fois retirés Rayleigh, l'ozone et l'aérosol ;
//   · w = eau à l'échelle (p/300 hPa)^0,8 [1 + 0,00135 (T − 240 K)] (éq. 3.3, 3.5), calculée par le profil
//     (RADIATIVE.profilAtmosphere) ; trajet direct M, remontée diffuse 5/3 (Lacis & Hansen 25–27).
//   ⚠️ Absents, déclarés : Rayleigh du proche IR (−3,1 W/m² au sol à 60°, leur table 7), CO₂ (−3,3), continuum de la vapeur.
// Ozone, Rayleigh et surface (Lacis & Hansen 1974, numéros d'équations entre parenthèses) :
//   · ozone : A_oz(x) = A_vis(x) + A_uv(x) (8, 9), chemin direct x = u·M, M = 35/√(1224 μ₀² + 1) (11, 12),
//     remontée diffuse M̄ = 1,9 (13) ; absorption totale A_oz(uM) + R̄·[A_oz(uM + M̄u) − A_oz(uM)] (14, 15) ;
//   · Rayleigh : albédo du ciel clair R̄_r(μ₀) = 0,28/(1 + 6,43 μ₀), sphérique R̄*_r = 0,0685 (41) ; albédo effectif
//     pour l'ozone R̄_a = 0,219/(1 + 0,816 μ₀), R̄*_a = 0,144 (18) ; colonne de l'époque par les sections efficaces (RAYLEIGH) ;
//     autre colonne : couche conservative en deux flux, R = aτ/(1 + aτ) rapporté au flux qu'elle diffuse (Sagan & Pollack
//     1967, la loi des nuages conservatifs de Lacis & Hansen), τ × s. R̄_r est une part du flux TOTAL (retranchée de la part
//     visible V en 40) : rapporté à V, il en sature ; R̄*_r, R̄_a et R̄*_a sont des rapports au flux qui les éclaire, saturés à 1.
//     ⚠️ DÉCLARÉ : une seule épaisseur pour tout le visible (σ ∝ ν⁴ y varie d’un facteur 256 de 0,70 à 0,175 µm) ;
//   · surface : partie visible (40) en ciel clair, (42) sous nuage.
// Nuages : chaque couche (τ, ω, g) en δ-Eddington, pour le faisceau direct de cosinus μ₀ (réfléchi R(μ₀), transmis diffus,
//   transmis direct e^(−τ'/μ₀)) et pour le diffus, R̄ = ∫ R(μ) 2μ dμ et T̄ = ∫ T(μ) 2μ dμ du même schéma ; couches additionnées
//   de bas en haut, le direct et le diffus séparément (33 étendue au faisceau direct) ; gouttes et cristaux : co-albédo et
//   facteur d'asymétrie de Chou & Suarez (§4.2, tables 5 et 6) par bande et selon le rayon effectif ; la vapeur du nuage entre
//   dans ω. ⚠️ DÉCLARÉ : le sol est lambertien (même albédo pour le direct et le diffus).
// Moyenne GLOBALE : l'hémisphère éclairé d'une sphère est uniformément réparti en μ₀ ∈ [0,1] ; le flux absorbé moyen
// est donc ∫ A(μ₀)·2μ₀ dμ₀ — de la géométrie, pas un angle « effectif » choisi (quadrature de Gauss-Legendre).

(function () {
    'use strict';

    const LH = {
        M_DIFFUS_OZONE: 1.9,        // [-] (13)
        M_DIFFUS: 5 / 3             // [-] (25–27)
    };
    // Vapeur : Chou & Suarez 1999, table 2 (coefficients k à p_r = 300 hPa et θ_r = 240 K ; poids h de chaque bande du proche IR,
    // en fraction du flux solaire total — leurs sommes sont les S/S₀ des bandes 9, 10 et 11 de la table 3) et table 3.
    const CS99 = {
        K: [0.0010, 0.0133, 0.0422, 0.1334, 0.4217, 1.3340, 5.6230, 31.620, 177.80, 1000.0],                // [g⁻¹cm²]
        H_BANDE_9: [0.20673, 0.03497, 0.03011, 0.02260, 0.01336, 0.00696, 0.00441, 0.00115, 0.00026, 0.00000],   // [-] 0,70–1,22 µm
        H_BANDE_10: [0.08236, 0.01157, 0.01133, 0.01143, 0.01240, 0.01258, 0.01381, 0.00650, 0.00244, 0.00094],  // [-] 1,22–2,27 µm
        H_BANDE_11: [0.01074, 0.00360, 0.00411, 0.00421, 0.00389, 0.00326, 0.00499, 0.00465, 0.00245, 0.00145],  // [-] 2,27–10 µm
        PART_VISIBLE: 0.47074,      // [-] bandes 1–8, 0,175–0,70 µm (table 3)
        PART_PAR: 0.39081,          // [-] bande 8, 0,40–0,70 µm (table 3)
        K_PAR: 0.00075              // [g⁻¹cm²] vapeur dans la bande 8 (éq. 3.12–3.13)
    };
    /** Poids h de chaque coefficient k sur tout le proche IR (bandes 9 + 10 + 11 ; Σ = 0,52926). */
    const H_PROCHE_IR = CS99.K.map((_, i) => CS99.H_BANDE_9[i] + CS99.H_BANDE_10[i] + CS99.H_BANDE_11[i]);
    const H_BANDES = [CS99.H_BANDE_9, CS99.H_BANDE_10, CS99.H_BANDE_11];
    // Gouttes et cristaux (Chou & Suarez 1999 §4.2 ; spectres de Tsay et al. 1989 pour l'eau, de Fu 1996 pour la glace, moyennés
    // sur chaque bande) : co-albédo de diffusion simple 1 − ω = b₀ + b₁r + b₂r² (table 5) et facteur d'asymétrie
    // g = c₀ + c₁r + c₂r² (table 6), r = taille effective [µm], pour les bandes 1–8 (co-albédo < 10⁻⁵, nul), 9, 10 et 11.
    // Ajustés sur des gouttes de 4 à 20 µm et des cristaux de 20 à 130 µm.
    const OPTIQUE = {
        EAU: { B: [[0, 0, 0], [7.15e-8, 8.45e-6, -4.15e-8], [-1.99e-4, 8.88e-4, -6.50e-6], [1.21e-2, 1.79e-2, -3.69e-4]],
               C: [[0.826, 5.29e-3, -1.49e-4], [0.794, 8.32e-3, -2.33e-4], [0.745, 1.37e-2, -3.82e-4], [0.835, 2.57e-3, 5.52e-5]] },
        GLACE: { B: [[0, 0, 0], [-2.60e-6, 7.46e-6, 0], [2.15e-3, 7.37e-4, -1.34e-6], [8.94e-2, 2.99e-3, -1.04e-5]],
                 C: [[0.746, 1.05e-3, -2.64e-6], [0.749, 1.20e-3, -3.67e-6], [0.761, 1.42e-3, -3.96e-6], [0.841, 1.26e-3, -3.85e-6]] }
    };
    const poly = (a, r) => a[0] + a[1] * r + a[2] * r * r;
    /** Taille effective des cristaux au sens de Fu 1996 [µm] : même extinction que le profil (Q_ext = 2), 3/(2ρr_e) = 4√3/(3ρr_i),
     *  donc r_i = (8√3/9)·r_e (r_e : EARTH.NUAGES.R_EFF_GLACE). */
    const rayonGlace = () => 8 * Math.sqrt(3) / 9 * window.EARTH.NUAGES.R_EFF_GLACE * 1e6;
    /** Optique d'un nuage d'épaisseur τ, dont τ_l en gouttes de rayon effectif moyen r_l [µm] et le reste en cristaux : pour les
     *  bandes 1–8, 9, 10, 11, { a : co-albédo, g } du mélange (Chou & Suarez éq. 6.3–6.4). */
    function optiqueNuage(tau, tauLiq, rLiq) {
        const rG = rayonGlace(), tauGlace = tau - tauLiq;
        return [0, 1, 2, 3].map((b) => {
            const aL = poly(OPTIQUE.EAU.B[b], rLiq), aG = poly(OPTIQUE.GLACE.B[b], rG);
            const dL = tauLiq * (1 - aL), dG = tauGlace * (1 - aG);   // diffusion
            return { a: tau > 0 ? (tauLiq * aL + tauGlace * aG) / tau : 0,
                g: dL + dG > 0 ? (dL * poly(OPTIQUE.EAU.C[b], rLiq) + dG * poly(OPTIQUE.GLACE.C[b], rG)) / (dL + dG) : 0 };
        });
    }
    /** NUAGE MOYEN tiré d'un état de nuage bas e (HYPOTHÈSE M1 : le condensat des bas), à la part liquide fLiq de SA température
     *  (Hu et al. 2010) : le condensat se partage, en MASSE, entre gouttes et cristaux — il ne disparaît pas en se glaçant.
     *  τ = 3W/(2ρr) (Stephens 1978) : W_l = ρ_w·Σ(τ_l r_l)/1,5 (tauRLiq, µm), W_g = ρ_g r_g τ_g/1,5 (r_g = R_EFF_GLACE) ; le nuage
     *  moyen garde W = W_l + W_g, f_liq·W en gouttes au rayon moyen de celles de e, (1 − f_liq)·W en cristaux ; τ_IR/τ celui de e.
     *  Un nuage qui se glace s'amincit de ρ_w r_l/(ρ_g r_g) ≈ 0,47 (cristaux plus gros : la rétroaction de phase, McCoy et al.
     *  2015, JGR 120:9539) sans perdre sa glace : ISCCP-H 2010 (Young et al. 2018) mesure τ ≈ 9–12 aux nuages moyens de glace à
     *  sommet de 230–250 K. (Avant : la glace précipitait toute, τ × f_liq — τ ≈ 0 sous −30 °C, réfuté par cette mesure.) */
    function etatMoyen(e, fLiq) {
        const C = window.CONST, rG = window.EARTH.NUAGES.R_EFF_GLACE;
        const W = C.RHO_WATER * e.tauRLiq * 1e-6 / 1.5 + C.RHO_GLACE * rG * (e.tauSW - e.tauLiq) / 1.5;   // [kg/m²]
        const wL = fLiq * W, wG = (1 - fLiq) * W;
        if (wL > 0 && !(e.tauRLiq > 0)) throw new Error('[SOLAIRE.etatMoyen] gouttes au niveau moyen (f_liq ' + fLiq + ') sous un nuage bas sans eau liquide (Στr ' + e.tauRLiq + ')');
        // rayon moyen des gouttes de e, r = Σ(τ_l r_l)/τ_l, écrit sans le diviser : sans goutte (N = 0) r → ∞ et τ_l → 0.
        const tauLiq = wL > 0 ? 1.5 * wL * e.tauLiq / (C.RHO_WATER * e.tauRLiq * 1e-6) : 0;
        const tauSW = tauLiq + 1.5 * wG / (C.RHO_GLACE * rG);
        return Object.assign({}, e, { tauSW: tauSW, tauIR: e.tauSW > 0 ? e.tauIR * tauSW / e.tauSW : 0, tauLiq: tauLiq, tauRLiq: 1.5 * wL / C.RHO_WATER * 1e6 });
    }
    /** Optique d'un état de nuage (etatNuage) : rayon effectif des gouttes moyenné sur leur épaisseur optique. */
    const optiqueEtat = (c) => optiqueNuage(c.tauSW, c.tauLiq, c.tauLiq > 0 ? c.tauRLiq / c.tauLiq : 0);
    // AÉROSOL DE FOND troposphérique, Terre actuelle : climatologie MACv2 (Kinne 2019, ACP 19:10919), moyennes globales au
    // milieu du visible : épaisseur optique 0,12, albédo de diffusion simple 0,94, facteur d'asymétrie 0,70 (✅ mesure, AERONET
    // + modèles). ⚠️ DÉCLARÉ : appliqué à l'ultraviolet et au visible seuls (bandes 1–8, 47,074 % du flux ; plus mince dans le
    // proche IR), en couche sous les nuages (couche limite), même valeur pour toutes les époques qui ont une atmosphère (pas de
    // chimie des aérosols).
    const AEROSOL = { TAU: 0.12, OMEGA: 0.94, G: 0.70 };   // [-], [-], [-]
    // EFFET DIRECT des aérosols industriels : la part anthropique de cette épaisseur optique, Terre actuelle, mode fin — Kinne 2019,
    // table 1 (550 nm) : τ = 0,032 (0,030–0,038 par rapport à 1850), ω = 0,919, g = 0,639. Elle suit l'excès industriel de sulfate
    // de l'époque (ALBEDO.excesSulfateIndustriel) rapporté à celui de 2000 (CONV.CCN_SULFATE_REF_KG − fond) ; ⚠️ le sulfate tient
    // lieu de tout l'aérosol industriel (suie, organiques, nitrates suivent les mêmes émissions), déclaré. Le reste (naturel : sel
    // de mer, poussière, sulfate naturel) garde sa part de MACv2 ; en 2000 le mélange redonne exactement τ, ω, g ci-dessus.
    const AEROSOL_ANTH = { TAU: 0.032, OMEGA: 0.919, G: 0.639 };   // [-], [-], [-]
    const AEROSOL_NAT = (() => {
        const tau = AEROSOL.TAU - AEROSOL_ANTH.TAU, diff = AEROSOL.OMEGA * AEROSOL.TAU - AEROSOL_ANTH.OMEGA * AEROSOL_ANTH.TAU;
        return { TAU: tau, OMEGA: diff / tau, G: (AEROSOL.G * AEROSOL.OMEGA * AEROSOL.TAU - AEROSOL_ANTH.G * AEROSOL_ANTH.OMEGA * AEROSOL_ANTH.TAU) / diff };
    })();
    /** Aérosol de fond de l'époque { tau, omega, g } : la part naturelle plus la part industrielle à sa charge. */
    function aerosolEpoque() {
        const ref = window.CONV.CCN_SULFATE_REF_KG - window.CONV.SULFATE_FOND_NATUREL_KG;
        const n = AEROSOL_NAT, a = AEROSOL_ANTH, tauA = a.TAU * window.ALBEDO.excesSulfateIndustriel() / ref;
        const tau = n.TAU + tauA, diff = n.OMEGA * n.TAU + a.OMEGA * tauA;
        return { tau: tau, omega: diff / tau, g: (n.G * n.OMEGA * n.TAU + a.G * a.OMEGA * tauA) / diff };
    }
    // O₂ : bandes A, B et faibles (7600–8050, 12850–13190, 14310–14590, 15730–15930 cm⁻¹), 6,33 % du flux solaire ; transmission
    // moyenne e^(−k√w), k = 0,000145 (cm-atm STP)^(−1/2), w = quantité d'O₂ ramenée à p_r = 300 hPa par (p/p_r)^0,8, ajustée
    // sur des calculs raie par raie (Chou & Suarez 1999, éq. 3.5, 3.16–3.18). Sous nuages : réduction du flux au sol
    // × F_net nuageux / F_net clair (leur éq. 6.18) ; sur un sol lambertien F_net = (1 − Rg) F↓, le rapport est celui des flux
    // DESCENDANTS au sol, défini pour tout Rg, 1 compris (neige propre).
    const O2 = { PART_SPECTRE: 0.0633, K: 0.000145, P_REF_PA: 30000, M: 0.8 };   // [-], [(cm-atm)^(−1/2)], [Pa], [-]
    // Ozone : colonne NATURELLE (sans chimie anthropique) à l'O₂ actuel et dépendance à l'O₂. ⚠️ MESURE + LOI DÉCLARÉE : ~300 DU
    // (0,30 cm STP ; mesuré avant les halocarbures, troposphère historique comprise : 295,8 DU, EARTH.OZONE_DATE) ; les écarts
    // anthropiques de la date s'y ajoutent (ozoneDeLaDate) ; loi de puissance (pO₂/PAL)^k. 💻 Aucune mesure du passé : k ne
    // vient que de modèles photochimiques, qui ne s'accordent pas. Colonnes [DU] à 1 / 0,1 / 0,01 / 0,001 PAL (Ji et al. 2023,
    // R. Soc. Open Sci. 10:230056, table 1) : 1D de Kasting 298 / 248 / 142 / 33 (avec chlore 296 / 236 / 120 / 24) ; Segura et
    // al. 2003, même lignée, 311 / 266 / 124 / 25,3 ; ROCKE-3D (Way et al.) 298 / 247 / 123 / 30 ; WACCM6 (Cooke et al. 2022)
    // 279 / 169 / 66 / 18. L'article ne tranche pas (transport absent du 1D ; photolyse de l'O₂ des bandes de Schumann–Runge sans
    // diffusion dans WACCM6). La pente des modèles se creuse quand l'O₂ baisse : corde depuis 1 PAL 0,07–0,22 à 0,1 PAL,
    // 0,16–0,31 à 0,01, 0,32–0,40 à 0,001.
    // EXPOSANT : la loi reste dans l'enveloppe des cinq calculs aux deux niveaux d'O₂ où le moteur s'en sert, 0,26 PAL (🪼) et
    // 0,012 PAL (Protérozoïque : 🪸, ⛄, 🏂), pour k de 0,16 à 0,22 ; ❔ 0,19 en est le milieu, DÉCLARÉ : ni réglé sur un
    // climat, ni lié à une jauge. DOMAINE : 1 à 0,01 PAL (au-dessus de 1 PAL, jusqu'à 1,2 : extrapolé ❔, 2 % de colonne entre modèles).
    // ⚠️ Hors domaine sous 0,01 PAL : à 0,0017 PAL (🦠) la loi donne 89 DU quand les cinq calculs donnent 26 à 46 DU.
    const OZONE = {
        COLONNE_ACTUELLE_CM: 0.30,  // [cm STP] à l'O₂ actuel, état naturel
        P_O2_ACTUELLE_ATM: 0.2095,  // [atm]
        EXPOSANT: 0.19              // [-] k de (pO₂/PAL)^k, de 1 à 0,01 PAL
    };
    // Gauss-Legendre 4 points sur [0,1].
    const GL_X = [0.0694318442, 0.3300094782, 0.6699905218, 0.9305681558];
    const GL_W = [0.1739274226, 0.3260725774, 0.3260725774, 0.1739274226];
    // Gauss-Legendre 8 points sur [0,1] : diffus d'une couche, ∫ f(μ) 2μ dμ sur l'hémisphère (8 angles, comme Briegleb &
    // Light 2007, NCAR/TN-472). Écart à 64 points < 7·10⁻⁵ sur R̄ et T̄ de τ = 0,01 à 100 (4 points : 9·10⁻⁴).
    const GL8_X = [0.0198550718, 0.1016667613, 0.2372337950, 0.4082826788, 0.5917173212, 0.7627662050, 0.8983332387, 0.9801449282];
    const GL8_W = [0.0506142681, 0.1111905172, 0.1568533229, 0.1813418917, 0.1813418917, 0.1568533229, 0.1111905172, 0.0506142681];
    // DIFFUSION DE RAYLEIGH par molécule (théorie de Rayleigh) : σ = 24π³ν⁴/N² · ((n² − 1)/(n² + 2))² · F_K, avec l'indice n
    // de chaque gaz MESURÉ au laboratoire (à 532 nm, 288,15 K, 1013,25 hPa) et son facteur de King F_K = (6 + 3ρ)/(6 − 7ρ),
    // ρ = dépolarisation mesurée. Seul le rapport à l'air sert : 24π³ν⁴/N² s'y simplifie. Dispersion et F_K : N₂ Peck &
    // Khanna 1966 et Bates 1984 ; O₂ Bates 1984 (formule à 273,15 K, ramenée à 288,15 K par la densité) ; CO₂ Bideau-Mehu et
    // al. 1973 et Alms et al. 1975 ; CH₄ Sneep & Ubachs 2005 ; H₂O Ciddor 1996 (vapeur pure à 293,15 K et 1 333 Pa, ramenée par
    // la densité), ρ = 3,0·10⁻⁴ (Murphy 1977) ; air Peck & Reeder 1972, F_K de Bates 1984 (Bodhaine et al. 1999, éq. 23). Formules
    // réunies par He et al. 2021 (Atmos. Chem. Phys. 21:14927, table 1) ; leurs sections MESURÉES à 532 nm (table 2 : CO₂ 13,3,
    // O₂ 4,55, CH₄ 11,3 ·10⁻²⁷ cm²) sont à 2 % de celles-ci (13,34, 4,64, 11,36). Rapports à l'air : N₂ 1,029, O₂ 0,900,
    // CO₂ 2,585, CH₄ 2,201, H₂O 0,714. ⚠️ DÉCLARÉ : une seule longueur d'onde pour ces rapports (ils varient de quelques %
    // dans le visible).
    // État de référence de la paramétrisation (Lacis & Hansen 1974, éq. 41 : atmosphère standard, 1 atm) : g₀ et masse
    // molaire M₀ de l'air (CONV.RAYLEIGH_G_REF, CONV.RAYLEIGH_M_AIR_REF), d'où sa colonne de N₀ = (1 atm)/(g₀ M₀) moles par m².
    const RAYLEIGH = {
        N_MOINS_1: { N2: 2.8385e-4, O2: 2.5788e-4, CO2: 4.2780e-4, CH4: 4.2243e-4, H2O: 2.4053e-4, AIR: 2.7819e-4 },   // [-]
        F_KING: { N2: 1.0351, O2: 1.0967, CO2: 1.1453, CH4: 1.0000, H2O: 1.0005, AIR: 1.0477 }                       // [-]
    };
    /** Section efficace de Rayleigh du gaz, au facteur 24π³ν⁴/N² près. */
    // Réf : He et al. 2021, Atmos. Chem. Phys. 21:14927 (table 1) — doc/equation.html#eq-diffusion-rayleigh
    const sectionRayleigh = (gaz) => {
        const n2 = (1 + RAYLEIGH.N_MOINS_1[gaz]) * (1 + RAYLEIGH.N_MOINS_1[gaz]), q = (n2 - 1) / (n2 + 2);
        return q * q * RAYLEIGH.F_KING[gaz];
    };
    /** σ_gaz / σ_air. */
    const SIGMA_RELATIVE = {};
    for (const gaz of ['N2', 'O2', 'CO2', 'CH4', 'H2O']) SIGMA_RELATIVE[gaz] = sectionRayleigh(gaz) / sectionRayleigh('AIR');
    // Population de nuages : profondeurs relatives u au milieu de N intervalles égaux de [0,1] (par population : océan,
    // continent). 5 suffisent : banc 21 époques à 0,1 °C près de 10 (2026-10-15), 2,5 fois plus vite.
    const N_POPULATION = 5;
    // Nuages moyens : mêmes populations, échantillonnées plus grossièrement (résolution du calcul, pas un réglage) — ils
    // entrent dans 4 des 8 sous-colonnes, dont l'empilement bas + moyen + haut.
    const N_POPULATION_MOYENS = 3;

    /** Fraction du flux solaire total absorbée par une colonne d'ozone x [cm STP] (8, 9). */
    // Réf : Lacis & Hansen 1974, J. Atmos. Sci. 31:118 — doc/equation.html#eq-ozone-chemin-optique
    function aOz(x) {
        const vis = 0.02118 * x / (1 + 0.042 * x + 0.000323 * x * x);
        const uv = 1.082 * x / Math.pow(1 + 138.6 * x, 0.805) + 0.0658 * x / (1 + Math.pow(103.6 * x, 3));
        return vis + uv;
    }

    /** Réflexion et transmission diffuses d'une couche (τ, ω, g) — deux-flux de Sagan & Pollack 1967 (31) : l'aérosol de fond. */
    function couche(tau, omega, g) {
        if (tau === 0) return { R: 0, T: 1 };                         // couche vide
        if (1 - omega < 1e-9) {                                      // diffusion conservative : limite de (31) = (19)
            const b = Math.sqrt(3) * (1 - g) * tau;
            const R = b / (2 + b);
            return { R: R, T: 1 - R };
        }
        const u = Math.sqrt((1 - g * omega) / (1 - omega));
        const t = Math.sqrt(3 * (1 - omega) * (1 - g * omega)) * tau;
        const e2 = Math.exp(-2 * t);                                 // forme divisée par e^t : stable pour t grand
        const D = (u + 1) * (u + 1) - (u - 1) * (u - 1) * e2;
        return { R: (u * u - 1) * (1 - e2) / D, T: 4 * u * Math.exp(-t) / D };
    }

    /**
     * Couche (τ, ω, g) sous un faisceau direct de cosinus μ — δ-Eddington (Joseph, Wiscombe & Weinman 1976) : le pic avant
     * de la fonction de phase (fraction f = g²) reste dans le faisceau direct, τ' = (1 − ωf)τ, ω' = (1 − f)ω/(1 − ωf),
     * g' = g/(1 + g) ; puis la solution d'Eddington à source directe (forme de Briegleb & Light 2007) :
     *   λ = √(3(1 − ω')(1 − ω'g')), u = (3/2)(1 − ω'g')/λ, x = e^(−λτ'), N = (u + 1)² − (u − 1)² x²,
     *   R₁ = (u² − 1)(1 − x²)/N, T₁ = 4u x/N (diffus à deux flux, qui ne servent qu'ici),
     *   α = ¾ ω' μ (1 + g'(1 − ω'))/(1 − λ²μ²), γ = ½ ω' (1 + 3g'(1 − ω')μ²)/(1 − λ²μ²), e = e^(−τ'/μ),
     *   R(μ) = (α + γ) R₁ + (α − γ)(T₁ e − 1),  T(μ) = (α + γ) T₁ + ((α − γ) R₁ − (α + γ) + 1) e  (direct compris).
     * Diffusion conservative (ω' = 1) : R(μ) = [(1 − g')τ' + (⅔ − μ)(1 − e)] / [4/3 + (1 − g')τ'], T = 1 − R (JWW 1976).
     * Renvoie [R(μ), T(μ) − e (transmis diffus), e (transmis direct)].
     */
    function deltaEddington(tau, omega, g, mu) {
        const f = g * g;
        const t = (1 - omega * f) * tau, w = (1 - f) * omega / (1 - omega * f), gp = g / (1 + g);
        if (1 - w < 1e-9) {                                          // diffusion conservative
            const e = Math.exp(-t / mu), a = (1 - gp) * t;
            const R = (a + (2 / 3 - mu) * (1 - e)) / (4 / 3 + a);
            return [R, 1 - R - e, e];
        }
        const lam = Math.sqrt(3 * (1 - w) * (1 - w * gp)), u = 1.5 * (1 - w * gp) / lam;
        const x = Math.exp(-lam * t), x2 = x * x;                    // forme divisée par e^(λτ') : stable pour λτ' grand
        const N = (u + 1) * (u + 1) - (u - 1) * (u - 1) * x2;
        const R1 = (u * u - 1) * (1 - x2) / N, T1 = 4 * u * x / N;
        // μ = 1/λ : singularité levable de la solution particulière (numérateurs et dénominateur s'annulent) ; μ décalé de 10⁻⁵.
        const m = Math.abs(1 - lam * lam * mu * mu) < 1e-6 ? mu * (1 + 1e-5) : mu;
        const e = Math.exp(-t / m), d = 1 - lam * lam * m * m;
        const al = 0.75 * w * m * (1 + gp * (1 - w)) / d, ga = 0.5 * w * (1 + 3 * gp * (1 - w) * m * m) / d;
        const R = (al + ga) * R1 + (al - ga) * (T1 * e - 1);
        const T = (al + ga) * T1 + ((al - ga) * R1 - (al + ga) + 1) * e;
        return [R, T - e, e];
    }

    /** État cumulé du nuage à la profondeur relative u (interpolation dans les tranches du profil). Au-delà du sommet (u > 1 :
     *  nuage marin qui bruine, profondeurs) le nuage continue, mais ses GOUTTES ne grossissent plus : le sommet u = 1 est le
     *  seuil de coalescence (r_eff = R_EFF_PLUIE, calculations.js), au-delà duquel une goutte balaie les autres par collision
     *  (efficacité de collision nulle sous ~18 µm de rayon du collecteur, rapide au-dessus : Langmuir 1948, J. Meteor. 5:175 ;
     *  Hocking 1959, Q. J. R. Meteorol. Soc. 85:44) et tombe. Conversion de Kessler 1969 (Meteor. Monogr. 32) à seuil : l'eau
     *  nuageuse au-delà du seuil q_c0 devient pluie, q_c ≤ q_c0 ; ⚠️ limite de conversion instantanée déclarée (la pluie quitte
     *  la colonne, son optique est négligée : τ_pluie/τ_nuage = r_nuage/r_pluie à eau égale, ≲ 0,1 à r_pluie ≳ 150 µm, Q_ext → 2
     *  de van de Hulst 1957). Au-dessus du sommet, LWC et r_eff restent ceux du sommet : τ, τ·r_eff, eau et vapeur traversée
     *  croissent comme la profondeur, aux pentes du nuage adiabatique au sommet (LWC ∝ z, r ∝ z^⅓ : dτ/du = 5/3 τ_s,
     *  d(τr)/du = 2 (τr)_s, dW/du = 2 W_s), soit τ = τ_s (1 + 5/3 (u − 1)), τr = (τr)_s (1 + 2 (u − 1)) ; rayon des gouttes
     *  au-delà du sommet = celui du sommet, 6/5 du rayon moyen du nuage adiabatique. (Avant : le nuage adiabatique continuait,
     *  r_eff ∝ u^⅓ sans borne ; dans l'atmosphère de vapeur de 🦠, nuage au seuil épais de 1,5 mm et eau LWP_MER, u ~ 500 et
     *  r_eff 101 µm, hors des tables de Chou & Suarez — NaN au SW.) Phase et densité de la tranche du sommet gardées (⚠️). */
    function etatNuage(tranches, u) {
        const P = tranches.profondeur;
        if (P.length === 1) return { tauSW: 0, tauIR: 0, wMoyen: 0, wSature: 0, tauLiq: 0, tauRLiq: 0 };   // pas de nuage : épaisseur nulle
        if (u > 1) {
            const k = P.length - 1, e = 1 + 5 / 3 * (u - 1);
            return { tauSW: tranches.tauSW[k] * e, tauIR: tranches.tauIR[k] * e, tauLiq: tranches.tauLiq[k] * e,
                tauRLiq: tranches.tauRLiq[k] * (1 + 2 * (u - 1)), wMoyen: tranches.wMoyen[k] * u, wSature: tranches.wSature[k] * u };
        }
        const d = u * P[P.length - 1];
        let i = 1;
        while (i < P.length - 1 && P[i] < d) i++;
        const a = (P[i] - P[i - 1]) > 0 ? (d - P[i - 1]) / (P[i] - P[i - 1]) : 0;
        const v = (cle) => tranches[cle][i - 1] + a * (tranches[cle][i] - tranches[cle][i - 1]);
        return { tauSW: v('tauSW'), tauIR: v('tauIR'), wMoyen: v('wMoyen'), wSature: v('wSature'), tauLiq: v('tauLiq'), tauRLiq: v('tauRLiq') };
    }

    /** Profondeurs relatives u des n nœuds d'une population de nuages bas (u = 1 : sommet, seuil de pluie), chaque nœud de poids 1/n.
     *  · Continent : toutes les profondeurs de 0 au sommet également représentées (cycle de vie, ⚠️ déclaré) : u = (j + ½)/n.
     *  · Mer : FORME de l'eau liquide mesurée (MODIS, Wood & Hartmann 2006, J. Climate 19:1748) — dans une scène, LWP de loi Gamma
     *    de paramètre de forme ν ≈ 1 (fig. 11 : mode 0,6–1), donc exponentielle ; moyennes des scènes entre 25 et 150 g/m², rarement
     *    hors de là (les nuages minces s'épaississent ou se dissipent vite, la bruine borne le haut). Moyenne W̄ ❔ SANS mesure
     *    climatologique (jauge LWP_MER, 58–72 g/m², ⚠️ déclarée) : leur table 2 ne décrit que 4 scènes d'exemple de 256 km, LWP 59,
     *    64, 85 et 92 g/m² moyennés sur les pixels nuageux, Pacifique NE et SE, août–octobre 2000. Le seuil de pluie marque le
     *    début de la bruine, un stratocumulus qui bruine monte jusqu'à l'inversion, son eau ne suit donc pas le seuil. Seule la part liquide reste (règle de Wegener–Bergeron–Findeisen
     *    des nuages bas, calculations.js) : W̄ × τ_liq/τ au sommet du nuage adiabatique. Nuage adiabatique W ∝ u² : q au milieu de
     *    n quantiles égaux, W = −W̄ ln(1 − q), W_s l'eau au seuil de pluie : u = √(W/W_s) jusqu'au sommet, au-delà l'eau croît
     *    comme la profondeur à LWC du seuil (conversion de Kessler, etatNuage) : W = W_s (1 + 2 (u − 1)), u = (1 + W/W_s)/2. */
    // Réf : Wood & Hartmann 2006, J. Climate 19:1748 — doc/equation.html#eq-population-nuages-bas
    function profondeurs(pop, n) {
        const u = [];
        for (let j = 0; j < n; j++) u.push(profondeur(pop, (j + 0.5) / n));
        return u;
    }
    /** Profondeur relative u du quantile q ∈ [0, 1[ d'une population de nuages bas (même loi que profondeurs). */
    function profondeur(pop, q) {
        if (!pop.marin) return q;
        const w = -Math.log(1 - q) * eauMer(pop);                    // W/W_s du quantile
        return w <= 1 ? Math.sqrt(w) : (1 + w) / 2;
    }
    /** W̄/W_s d'une population marine : eau moyenne de la jauge LWP_MER (part liquide) rapportée à l'eau du nuage adiabatique au seuil de pluie.
     *  Sans gouttes (pas de tranche, ou condensat sans noyau de condensation : τ nul au sommet) : 0, etatNuage rend une épaisseur
     *  nulle. */
    function eauMer(pop) {
        const t = pop.tranches, k = t.profondeur.length - 1;
        if (t.tauSW[k] === 0) return 0;
        return window.DATA['🎚️'].CLOUD_SW.LWP_MER * (t.tauLiq[k] / t.tauSW[k]) / pop.W;
    }

    /** Moyenne d'une grandeur sur les populations de nuages bas (RADIATIVE : océan et continent, chacune de poids p) ; dans
     *  chacune, n nœuds de profondeur (profondeurs). */
    function moyennePopulation(populations, fn, n = N_POPULATION) {
        let s = 0;
        for (const pop of populations) {
            let m = 0;
            for (const u of profondeurs(pop, n)) m += fn(etatNuage(pop.tranches, u));
            s += pop.poids * m / n;
        }
        return s;
    }

    /** Facteur de colonne de Rayleigh : épaisseur optique de la colonne rapportée à celle de l'état de référence,
     *  s = Σ_i N_i σ_i / (N₀ σ_air), N_i = (p_s/g)·w_i/M_i moles de chaque gaz par m² (fractions MASSIQUES w_i de l'air
     *  humide, vapeur comprise, comme 🎈 et 🧪). Sans atmosphère (⚫) : p_s = 0, rien ne diffuse. */
    // Réf : Lacis & Hansen 1974, J. Atmos. Sci. 31:118 (éq. 41) — doc/equation.html#eq-diffusion-rayleigh
    function facteurRayleigh() {
        const DATA = window.DATA, CONST = window.CONST, f = DATA['🫧'];
        const r = SIGMA_RELATIVE;
        const molesRelatives = f['🍰🫧💨'] / CONST.M_N2 * r.N2 + f['🍰🫧🫁'] / CONST.M_O2 * r.O2 + f['🍰🫧🏭'] / CONST.M_CO2 * r.CO2
            + f['🍰🫧🐄'] / CONST.M_CH4 * r.CH4 + DATA['💧']['🍰🫧💧'] / CONST.M_H2O * r.H2O;   // [mol/kg] pondérées par σ_i/σ_air
        return f['🎈'] * (window.CONV.RAYLEIGH_G_REF / DATA['📅']['🍎']) * window.CONV.RAYLEIGH_M_AIR_REF * molesRelatives;
    }
    /** Albédo d'une couche conservative en deux flux, R = aτ/(1 + aτ), rapporté au flux qui l'éclaire : épaisseur multipliée
     *  par s à partir de R₁ (valeur à s = 1). */
    // Réf : Sagan & Pollack 1967, J. Geophys. Res. 72:469 ; Lacis & Hansen 1974, J. Atmos. Sci. 31:118 — doc/equation.html#eq-diffusion-rayleigh
    function rayleigh(R1, s) {
        const t1 = R1 / (1 - R1);
        return s * t1 / (1 + s * t1);
    }

    /** Quantité d'O₂ de la colonne verticale [cm-atm STP], ramenée à p_r (Chou & Suarez 1999 éq. 3.5) : (x_O₂ · colonne d'air
     *  STP) · (p_s/p_r)^m / (1 + m), intégrale de (p/p_r)^m sur la colonne. Sans atmosphère : 0. */
    function colonneO2() {
        const DATA = window.DATA, CONST = window.CONST, f = DATA['🫧'];
        if (DATA['🫧']['🎈'] === 0) return 0;                       // sans atmosphère (⚫) : pas d'O₂
        const Ps = DATA['🫧']['🎈'] * window.CONV.STANDARD_ATMOSPHERE_PA;
        const nAir = f['🍰🫧🏭'] / CONST.M_CO2 + f['🍰🫧🐄'] / CONST.M_CH4 + f['🍰🫧🫁'] / CONST.M_O2 + f['🍰🫧💨'] / CONST.M_N2;   // [mol/kg]
        const xO2 = (f['🍰🫧🫁'] / CONST.M_O2) / nAir;
        const colonneSTP = Ps / DATA['📅']['🍎'] * nAir * 0.0224140 * 100;   // [cm] mol/m² × volume molaire STP
        return xO2 * colonneSTP * Math.pow(Ps / O2.P_REF_PA, O2.M) / (1 + O2.M);
    }

    /** Sol d'albédo Rg sous la couche d'aérosol de fond (visible) : réflexion R du système et flux Db qui descend jusqu'au sol,
     *  par unité de ce qui y entre (réflexions multiples comprises) ; le sol en absorbe (1 − Rg) Db, l'aérosol le reste
     *  1 − R − (1 − Rg) Db. Sans atmosphère : le sol nu. */
    // Réf : Kinne 2019, Atmos. Chem. Phys. 19:10919 — doc/equation.html#eq-aerosol-de-fond
    function solAerosol(Rg) {
        const ae = aerosolEpoque();
        const a = couche(window.DATA['🫧']['🎈'] === 0 ? 0 : ae.tau, ae.omega, ae.g);
        const d = 1 - a.R * Rg;
        return { R: a.R + a.T * a.T * Rg / d, Db: a.T / d };
    }

    /** Colonne d'ozone NATURELLE [cm STP] (OZONE ci-dessus), depuis les MASSES de l'air sec (⚖️) et la pression 🎈 : posée dans
     *  DATA['🫧']['🛡'] avec les écarts de la date par ATM.calculatePressureAtm, seule écriture ; tous les lecteurs lisent DATA. */
    // Réf : Ji et al. 2023, Royal Society Open Science 10:230056 (table 1) ; Segura et al. 2003, Astrobiology 3:689 ; Cooke et al. 2022, Royal Society Open Science 9:211165 — doc/equation.html#eq-colonne-ozone-selon-oxygene
    function colonneOzone() {
        const DATA = window.DATA;
        const CONST = window.CONST;
        const m = DATA['⚖️'];
        if (DATA['🫧']['🎈'] === 0) return 0;                       // sans atmosphère (⚫) : pas d'ozone
        const n = m['⚖️🏭'] / CONST.M_CO2 + m['⚖️🐄'] / CONST.M_CH4 + m['⚖️🫁'] / CONST.M_O2 + m['⚖️💨'] / CONST.M_N2;
        const pO2 = (m['⚖️🫁'] / CONST.M_O2) / n * DATA['🫧']['🎈'];
        return OZONE.COLONNE_ACTUELLE_CM * Math.pow(pO2 / OZONE.P_O2_ACTUELLE_ATM, OZONE.EXPOSANT);
    }

    /** Écarts de l'ozone de la date à l'état naturel, celui de la forme (EARTH.OZONE_DATE) [cm STP] : { tropo, strato }.
     *  Année du calendrier = AN_PRESENT − âge courant (INTERIEUR.ageCourant, depuis 📜⏳). Jusqu'à la dernière ancre de la
     *  troposphère : écarts MESURÉS, ancres interpolées en temps, la plus proche hors des ancres — la première est l'état
     *  naturel, l'écart est nul à toute date qui la précède. Au-delà (scénarios d'émissions de 📱) : la troposphère garde l'écart
     *  de sa dernière ancre et suit le CH₄ du moteur, CH4_DU_PAR_PPM × (CH₄ − CH₄ mesuré de l'ancre) ; la stratosphère remonte
     *  avec la baisse de l'EESC du moteur (STRATO_REMONTEE_DU, EARTH.OZONE_DATE). */
    // Réf : Tarasick et al. 2019, Elementa 7:39 ; Ziemke et al. 2006, J. Geophys. Res. 111:D19303 ; Fioletov et al. 2002, J. Geophys. Res. 107:4647 ;
    //       Holmes et al. 2013, Atmos. Chem. Phys. 13:285 (table 5) ; Newman et al. 2007, Atmos. Chem. Phys. 7:4537 — doc/equation.html#eq-ozone-date
    function ozoneDeLaDate() {
        const O = window.EARTH.OZONE_DATE;
        const an = window.AN_PRESENT - window.INTERIEUR.ageCourant();
        const ecart = (A) => {
            if (an <= A[0][0]) return 0;
            if (an >= A[A.length - 1][0]) return A[A.length - 1][1] - A[0][1];
            let i = 0;
            while (A[i + 1][0] < an) i++;
            return A[i][1] + (an - A[i][0]) / (A[i + 1][0] - A[i][0]) * (A[i + 1][1] - A[i][1]) - A[0][1];
        };
        if (an > O.TROPO_DU[O.TROPO_DU.length - 1][0]) {
            const M = window.MESURES_2025;   // l'état mesuré de la dernière ancre (égalité des années contrôlée par convergence/clics.js)
            const ppmCH4 = (window.DATA['⚖️']['⚖️🐄'] - M.CH4_KG) / M.CH4_KG_PAR_PPB / 1000;
            // Stratosphère : sa dernière ancre, plus ce que les halogènes rendent à la colonne totale quand leur EESC redescend vers
            // son niveau de 1964–1980 : REMONTEE_DU × (1 − x), x = (EESC − zéro) / (EESC de S.AN − zéro), borné à 0 (EESC du moteur,
            // gaz des bilans de masse sous les émissions du bouton, HALOGENES.eesc).
            const H = window.HALOGENES, Z = window.EESC_DATA.ZERO_PPT, AN = window.SCENARIOS_FUTUR.AN;
            const x = Math.max(0, (H.eesc(an, window.DATA['📜']['🔺🍰🧯'], window.DATA['📜']['🔘🕰']) - Z) / (H.eesc(AN, H.ecartNul(), null) - Z));
            return { tropo: (ecart(O.TROPO_DU) + O.CH4_DU_PAR_PPM * ppmCH4) / 1000, strato: (ecart(O.STRATO_DU) + O.STRATO_REMONTEE_DU * (1 - x)) / 1000 };
        }
        return { tropo: ecart(O.TROPO_DU) / 1000, strato: ecart(O.STRATO_DU) / 1000 };
    }

    /** Population MESURÉE des nuages hauts [{ tau, poids }], poids de somme 1 (physics.js, EARTH.NUAGES.HAUTS_GLACE) : une classe
     *  de τ de CloudSat + CALIPSO par nœud, ln τ uniforme dans la classe, nœud au milieu géométrique de ses bornes. */
    // Réf : Hong & Liu 2015, J. Climate 28:3880 (table 1)
    function populationHauts() {
        const G = window.EARTH.NUAGES.HAUTS_GLACE;
        return G.PARTS.map((p, i) => ({ tau: Math.sqrt(G.BORNES[i] * G.BORNES[i + 1]), poids: p }));
    }
    // Réf : Stubenrauch et al. 2024, Surv. Geophys. 45:1999 — doc/equation.html#eq-nuages-hauts-altitude-epaisseurs
    function moyenneHauts(fn) {
        return populationHauts().reduce((s, p) => s + p.poids * fn(p.tau), 0);
    }

    /** Couche nuageuse conservative dans le visible (19), facteur d'asymétrie g : { R, T = 1 − R } — réflectance diffuse de
     *  Lacis & Hansen, celle qu'inverse le simulateur ISCCP (nuages_isccp.js). Le transfert prend le δ-Eddington. */
    function nuageVisible(tau, g) {
        const b = Math.sqrt(3) * (1 - g) * tau;
        const R = b / (2 + b);
        return { R: R, T: 1 - R };
    }

    // Combinaisons (bande b, coefficient de vapeur k) du transfert sous nuages : 0 = visible sans vapeur (bandes 1–8),
    // 1 = vapeur du visible (bande 8, K_PAR), puis les bandes 9, 10 et 11 × leurs 10 coefficients k, de poids h.
    const COMBOS = [{ b: 0, k: 0, h: 0 }, { b: 0, k: CS99.K_PAR, h: 0 }];
    for (let b = 1; b <= 3; b++) CS99.K.forEach((k, n) => COMBOS.push({ b: b, k: k, h: H_BANDES[b - 1][n] }));
    const N_COMBOS = COMBOS.length;

    /** Couche nuageuse de poids p (état c du profil, null pour un nuage haut) : optique par combinaison (optique(q) → [τ, ω, g])
     *  et son diffus [R̄, T̄] = [∫ R(μ) 2μ dμ, ∫ T(μ) 2μ dμ] du δ-Eddington (GL8) ; dir : le faisceau direct (eclairer). */
    // Réf : Joseph, Wiscombe & Weinman 1976, J. Atmos. Sci. 33:2452 ; Briegleb & Light 2007, NCAR/TN-472+STR — doc/equation.html#eq-delta-eddington
    function nuageDeColonne(poids, c, optique) {
        const opt = new Float64Array(3 * N_COMBOS), dif = new Float64Array(2 * N_COMBOS);
        for (let q = 0; q < N_COMBOS; q++) {
            const o = optique(COMBOS[q]);
            opt[3 * q] = o[0]; opt[3 * q + 1] = o[1]; opt[3 * q + 2] = o[2];
            let R = 0, T = 0;
            for (let i = 0; i < GL8_X.length; i++) {
                const d = deltaEddington(o[0], o[1], o[2], GL8_X[i]), p = GL8_W[i] * 2 * GL8_X[i];
                R += p * d[0];
                T += p * (d[1] + d[2]);
            }
            dif[2 * q] = R; dif[2 * q + 1] = T;
        }
        return { poids: poids, c: c, opt: opt, dif: dif, dir: new Float64Array(3 * N_COMBOS) };
    }
    /** Faisceau direct de cosinus μ sur la couche, par combinaison : [R(μ), transmis diffus, transmis direct]. */
    // Réf : Joseph, Wiscombe & Weinman 1976, J. Atmos. Sci. 33:2452 — doc/equation.html#eq-delta-eddington
    function eclairer(n, mu) {
        for (let q = 0; q < N_COMBOS; q++) {
            const d = deltaEddington(n.opt[3 * q], n.opt[3 * q + 1], n.opt[3 * q + 2], mu);
            n.dir[3 * q] = d[0]; n.dir[3 * q + 1] = d[1]; n.dir[3 * q + 2] = d[2];
        }
    }

    const _nuages = new WeakMap();
    /**
     * Nuages d'une colonne du profil (RADIATIVE.colonneNuageuse), une fois par colonne : états des populations de nuages bas
     * (N_POPULATION profondeurs par population) et moyens (N_POPULATION_MOYENS), nuages hauts (populationHauts) ; leur diffus ne
     * dépend pas de μ₀ et sert à tous les angles solaires de la colonne. Bas : extinction τ_c + k·w_saturé (l'air saturé du nuage
     * remplace la vapeur moyenne de sa tranche, colonneNuageuse), diffusion τ_c(1 − a_b), asymétrie g_b ; moyens : τ_c seul, leur
     * vapeur est celle de la colonne ; hauts : cristaux seuls, quasi pas de vapeur au-dessus de l'enclume.
     * Réf : Joseph, Wiscombe & Weinman 1976, J. Atmos. Sci. 33:2452 ; Chou & Suarez 1999, NASA TM-104606 vol. 15 — doc/equation.html#eq-delta-eddington ; doc/equation.html#eq-schema
     */
    function nuagesColonne(colonne) {
        if (_nuages.has(colonne)) return _nuages.get(colonne);
        // fLiq : nuages moyens, la part liquide de leur température (colonne.fLiqMoyen) : même condensat que les bas, partagé en
        // masse entre gouttes et cristaux (etatMoyen) ; null = les tranches du nuage bas telles quelles.
        // Vapeur des moyens : w_saturé = 0. Le niveau σ_MOYEN n'a pas d'épaisseur dans le partage de la vapeur (wSousMoyen + wDessus
        // = W, colonneNuageuse) : la vapeur de l'air du nuage y est déjà comptée. Le w_saturé des tranches est celui de la parcelle
        // BASSE (sa température, sa pression) : 0,53 g/cm² à 📱, 14 % de W en plus. ⚠️ Négligé : l'excès de saturation (sur l'eau
        // liquide) de l'air du nuage moyen sur la vapeur moyenne de son niveau, (1 − R̄)·w_sat·d sur sa profondeur d héritée —
        // 0,04 g/cm² à 📱 (535 hPa, 258,7 K, R̄ 0,43, d 263 m), 0,06 W/m² de réfléchi.
        const populations = (n, fLiq) => {
            const out = [];
            for (const pop of colonne.populations) {
                for (const u of profondeurs(pop, n)) {
                    const e = etatNuage(pop.tranches, u);
                    const c = fLiq === null ? e : etatMoyen(e, fLiq);
                    const o = optiqueEtat(c);
                    out.push(nuageDeColonne(pop.poids / n, c, (q) => {
                        const tau = c.tauSW + q.k * c.wSature;
                        return [tau, tau > 0 ? c.tauSW * (1 - o[q.b].a) / tau : 0, o[q.b].g];
                    }));
                }
            }
            return out;
        };
        const hauts = populationHauts().map((h) => {
            const o = optiqueNuage(h.tau, 0, 0);
            return nuageDeColonne(h.poids, null, (q) => [h.tau, 1 - o[q.b].a, o[q.b].g]);
        });
        const N = { bas: populations(N_POPULATION, null), moyens: populations(N_POPULATION_MOYENS, colonne.fLiqMoyen), hauts: hauts };
        N.tous = N.bas.concat(N.moyens, N.hauts);
        _nuages.set(colonne, N);
        return N;
    }

    /**
     * Albédo d'une sous-colonne nuageuse : nuage haut H au-dessus, nuage moyen Mo, nuage bas B (null = absent ; couches de
     * nuagesColonne, éclairées au μ₀ courant), vapeur entre eux et dessous, sol Rg (visible : sous l'aérosol de fond, SA).
     * Addition de bas en haut, bande par bande : le faisceau direct (réfléchi au sommet Rm, descendant au sol Dm) et le diffus
     * (Rd, Dd) séparément. Couche (R(μ₀), t_d, e ; R̄, T̄) posée sur le dessous : montant diffus U = e·Rm + t_d·Rd, puis
     * Rm = R(μ₀) + U·T̄/(1 − R̄·Rd), Dm = e·Dm + (t_d + U·R̄/(1 − R̄·Rd))·Dd, Rd = R̄ + T̄²·Rd/(1 − R̄·Rd), Dd = T̄·Dd/(1 − R̄·Rd) ;
     * vapeur pure : faisceau direct sur le chemin M, diffus 5/3. Renvoie [albédo, flux descendant au sol] (le sol en absorbe
     * (1 − Rg) : il est lambertien).
     * Réf : Lacis & Hansen 1974, J. Atmos. Sci. 31:118 (éq. 33) ; Chou & Suarez 1999, NASA TM-104606 vol. 15 — doc/equation.html#eq-addition-couches-moyenne-sur ; doc/equation.html#eq-vapeur-chou-suarez
     */
    function colonneNuageuse(M, ozDescente, ozRemontee, Rg, SA, colonne, H, B, Mo, mu, s) {
        const W = colonne.wTotal;
        // Diffusion de Rayleigh du visible DANS les colonnes nuageuses, en couches d'air entre les nuages : la loi du ciel clair
        // (Lacis & Hansen 1974 éq. 40–41, épaisseur ∝ masse d'air) appliquée à la masse d'air sous la base des bas (sigmaBase),
        // jusqu'aux moyens (SIGMA_MOYEN), aux hauts (sigmaHaut), puis au-dessus ; couche conservative d'épaisseur x = s·Δσ.
        //   · réflexion du direct R(μ₀) : éq. 40 rapportée au visible ;
        //   · part directe e^(−τ_v x/μ₀), τ_v = 2 R_v(μ₀ = 1) de la MÊME loi (couche mince à fonction de phase symétrique : le
        //     diffusé se partage à parts égales vers le haut et vers le bas ; τ_v ≈ 0,16, moyenne de τ(λ) sur 0,175–0,70 µm pondérée
        //     par le Soleil, pas τ₅₅₀) ; diffus transmis 1 − R − e ;
        //   · réflexion du diffus R̄* = 0,0685 (éq. 41), la convention du ciel clair de ce fichier (même loi dans les deux ciels).
        // Couches dans l'ordre des pressions ; la masse d'air totale est s. ⚠️ la loi de Lacis & Hansen n'est pas exactement additive
        // (≈ 0,2 W/m² entre 1 et 4 couches).
        // Réf : Lacis & Hansen 1974, J. Atmos. Sci. 31:118 (éq. 40, 41) — doc/equation.html#eq-diffusion-rayleigh
        const sigmas = [];
        if (B) sigmas.push(colonne.sigmaBase);
        if (Mo) sigmas.push(window.EARTH.NUAGES.SIGMA_MOYEN);
        if (H) sigmas.push(colonne.sigmaHaut);
        sigmas.push(0);
        sigmas.sort((a, b) => b - a);
        const rDirect = 0.28 / (1 + 6.43 * mu) / CS99.PART_VISIBLE;
        const tauV = 2 * rayleigh(0.28 / (1 + 6.43) / CS99.PART_VISIBLE, 1);
        const couchesRayleigh = [];
        let sigma = 1;
        for (const sg of sigmas) {
            const x = s * (sigma - sg), R = rayleigh(rDirect, x), e = Math.exp(-tauV * x / mu), Rb = rayleigh(0.0685, x);
            couchesRayleigh.push([R, 1 - R - e, e, Rb, 1 - Rb]);
            sigma = sg;
        }
        const c = B ? B.c : null, cM = Mo ? Mo.c : null;
        // Vapeur effective : sous la base du nuage bas (wSousBase), sous le niveau des nuages moyens (wSousMoyen), colonne
        // entière (W) ; dans les nuages (air saturé), elle est dans leur extinction (nuagesColonne).
        const wSous = c ? colonne.wSousBase : (cM ? colonne.wSousMoyen : W);
        const wBasMoyen = c && cM ? Math.max(0, colonne.wSousMoyen - colonne.wSousBase - c.wMoyen) : 0;
        const wDessus = cM ? Math.max(0, W - colonne.wSousMoyen) : (c ? Math.max(0, W - colonne.wSousBase - c.wMoyen) : 0);
        const transfert = (q, Rs, Ds) => {
            const k = COMBOS[q].k;
            let Rm = Rs, Dm = Ds, Rd = Rs, Dd = Ds;
            const vapeur = (w) => {
                const tm = Math.exp(-M * k * w), td = Math.exp(-LH.M_DIFFUS * k * w);
                Rm *= tm * td; Dm *= tm; Rd *= td * td; Dd *= td;
            };
            // Une couche (r, t_diffus, e_direct ; R̄, T̄ diffus) posée sur ce qui est dessous (addition de Lacis & Hansen éq. 33).
            const poser = (r, td, e, Rb, Tb) => {
                const d = 1 - Rb * Rd, U = e * Rm + td * Rd;
                Rm = r + U * Tb / d;
                Dm = e * Dm + (td + U * Rb / d) * Dd;
                Rd = Rb + Tb * Tb * Rd / d;
                Dd = Tb * Dd / d;
            };
            const nuage = (n) => poser(n.dir[3 * q], n.dir[3 * q + 1], n.dir[3 * q + 2], n.dif[2 * q], n.dif[2 * q + 1]);
            // Couche d'air de Rayleigh suivante : visible seulement (bandes 1–8 : COMBOS de b = 0).
            let iR = 0;
            const air = () => { const c = couchesRayleigh[iR++]; if (COMBOS[q].b === 0) poser(c[0], c[1], c[2], c[3], c[4]); };
            vapeur(wSous);
            if (B) { air(); nuage(B); }
            if (B && Mo) vapeur(wBasMoyen);
            if (Mo) { air(); nuage(Mo); }
            vapeur(wDessus);
            if (H) { air(); nuage(H); }
            air();
            return [Rm, Dm];
        };
        // ── Visible (bandes 1–8) : nuages conservatifs sur l'aérosol de fond et le sol, ozone à l'aller et au retour (14, 15).
        const v = transfert(0, SA.R, SA.Db);
        const vis = v[0] * (CS99.PART_VISIBLE - ozDescente - ozRemontee);
        const solVis = (CS99.PART_VISIBLE - ozDescente) * v[1];
        // ── Proche IR : bandes 9, 10 et 11, 10 coefficients chacune.
        let nir = 0, solNir = 0;
        for (let q = 2; q < N_COMBOS; q++) {
            const t = transfert(q, Rg, 1);
            nir += COMBOS[q].h * t[0];
            solNir += COMBOS[q].h * t[1];
        }
        // ── Vapeur du visible (bande 8) : écart au même empilement sans vapeur ni aérosol.
        const par = transfert(1, Rg, 1), ref = transfert(0, Rg, 1);
        return [vis + nir + CS99.PART_PAR * (par[0] - ref[0]), solVis + solNir + CS99.PART_PAR * (par[1] - ref[1])];
    }

    /**
     * Albédo planétaire (sommet de l'atmosphère, avant voile) : surface d'albédo Rg, colonne du profil
     * (RADIATIVE.colonneNuageuse : vapeur, populations de nuages bas, fractions fBas / fMoyen / fHaut). Sous-colonnes en
     * recouvrement aléatoire : clair, bas, moyen, haut et leurs combinaisons. Renvoie aussi les ciels pour le diagnostic.
     */
    /**
     * Albédo au sommet pour UN cosinus d'angle solaire μ₀ : ciels clair, bas, haut, bas + haut (populations), et leur
     * mélange en recouvrement aléatoire. s, u : facteur de Rayleigh et colonne d'ozone (calculés une fois par l'appelant).
     * Réf : Lacis & Hansen 1974, J. Atmos. Sci. 31:118 ; Chou & Suarez 1999, NASA TM-104606 vol. 15 — doc/equation.html#eq-schema ; doc/equation.html#eq-absorption-o2
     */
    function albedoMu(mu, Rg, colonne, s, u) {
        const W = colonne.wTotal;
        const fB = colonne.fBas, fM = colonne.fMoyen, fH = colonne.fHaut;
        const Rr_s = rayleigh(0.0685, s), Ra_s = rayleigh(0.144, s);
        const M = 35 / Math.sqrt(1224 * mu * mu + 1);
        const ozDescente = aOz(M * u);
        const ozRemontee = aOz(M * u + LH.M_DIFFUS_OZONE * u) - ozDescente;
        // ── Ciel clair : visible (Rayleigh + ozone + sol, 14, 15, 40) ; bandes de la vapeur (sol vu à travers W).
        const Rr = CS99.PART_VISIBLE * rayleigh(0.28 / (1 + 6.43 * mu) / CS99.PART_VISIBLE, s);   // part du flux total (40)
        const Ra = rayleigh(0.219 / (1 + 0.816 * mu), s);
        const SA = solAerosol(Rg);                                                 // sol vu à travers l'aérosol de fond
        const RbarOz = Ra + (1 - Ra) * (1 - Ra_s) * SA.R / (1 - Ra_s * SA.R);
        const entreClair = (CS99.PART_VISIBLE - Rr - ozDescente) / (1 - Rr_s * SA.R);   // entre sous la diffusion de Rayleigh (40)
        const solVisClair = entreClair * SA.Db;                                    // descend jusqu'au sol
        const visClair = CS99.PART_VISIBLE - (ozDescente + RbarOz * ozRemontee) - entreClair * (1 - SA.R);
        // Vapeur pour un coefficient k : faisceau direct jusqu'au sol, remontée diffuse — [réfléchi au sommet, descendant au sol].
        const vapeurClair = (k) => {
            const tDirect = Math.exp(-M * k * W);
            return [Rg * tDirect * Math.exp(-LH.M_DIFFUS * k * W), tDirect];
        };
        let nirClair = 0, solNirClair = 0;
        for (let n = 0; n < CS99.K.length; n++) {
            const v = vapeurClair(CS99.K[n]);
            nirClair += H_PROCHE_IR[n] * v[0];
            solNirClair += H_PROCHE_IR[n] * v[1];
        }
        // Vapeur du visible (bande 8) : écart au même trajet sans vapeur, sur la part PAR/V du visible qui le fait — celui qui
        // descend au sol (solVisClair) et celui que le sol renvoie au sommet (entreClair·R(1 − R̄*_r)) ; répartition spectrale
        // uniforme dans le visible, comme pour Rayleigh.
        const tPar = Math.exp(-M * CS99.K_PAR * W), tParRemontee = Math.exp(-LH.M_DIFFUS * CS99.K_PAR * W);
        const partPar = CS99.PART_PAR / CS99.PART_VISIBLE;
        const clair = [visClair + nirClair + partPar * entreClair * SA.R * (1 - Rr_s) * (tPar * tParRemontee - 1),
            solVisClair + solNirClair + partPar * solVisClair * (tPar - 1)];
        // ── Ciels nuageux : populations (bas et moyens : profondeur ; hauts : ln τ), 8 sous-colonnes en recouvrement aléatoire.
        //    Chaque colonne rend [albédo, flux descendant au sol] ; moyennes vectorielles sur les populations.
        const N = nuagesColonne(colonne);
        for (const n of N.tous) eclairer(n, mu);
        const col = (H, B, Mo) => colonneNuageuse(M, ozDescente, ozRemontee, Rg, SA, colonne, H, B, Mo, mu, s);
        const ajoute = (r, v, w) => { r[0] += w * v[0]; r[1] += w * v[1]; return r; };
        const sur = (liste, fn) => liste.reduce((r, n) => ajoute(r, fn(n), n.poids), [0, 0]);
        const aBas = sur(N.bas, (B) => col(null, B, null));
        const aHaut = sur(N.hauts, (H) => col(H, null, null));
        const aDeux = sur(N.hauts, (H) => sur(N.bas, (B) => col(H, B, null)));
        const zero = [0, 0];
        const aMoyen = fM > 0 ? sur(N.moyens, (Mo) => col(null, null, Mo)) : zero;
        const aBasMoyen = fM > 0 ? sur(N.moyens, (Mo) => sur(N.bas, (B) => col(null, B, Mo))) : zero;
        const aMoyenHaut = fM > 0 ? sur(N.hauts, (H) => sur(N.moyens, (Mo) => col(H, null, Mo))) : zero;
        const aTrois = fM > 0 ? sur(N.hauts, (H) => sur(N.moyens, (Mo) => sur(N.bas, (B) => col(H, B, Mo)))) : zero;
        // O₂ (Chou & Suarez 1999) : réduction du flux descendant en ciel clair, ΔF = 6,33 % · (1 − e^(−k√(w/μ₀))) ; le sol en
        // aurait absorbé (1 − Rg) et renvoyé Rg. Sous nuages, × F_net nuageux / clair (leur éq. 6.18) = rapport des flux
        // descendants au sol (F_net = (1 − Rg) F↓), défini jusqu'à Rg = 1.
        const dO2 = O2.PART_SPECTRE * (1 - Math.exp(-O2.K * Math.sqrt(colonneO2() / mu)));
        const o2 = (v) => { const f = v[1] / clair[1]; return [v[0] - dO2 * Rg * f, v[1] - dO2 * f]; };
        [aBas, aHaut, aDeux, aMoyen, aBasMoyen, aMoyenHaut, aTrois].forEach((v) => { const r = o2(v); v[0] = r[0]; v[1] = r[1]; });
        clair[0] -= dO2 * Rg; clair[1] -= dO2;
        const melange = (i) => (1 - fM) * ((1 - fB) * (1 - fH) * clair[i] + fB * (1 - fH) * aBas[i] + (1 - fB) * fH * aHaut[i] + fB * fH * aDeux[i])
            + fM * ((1 - fB) * (1 - fH) * aMoyen[i] + fB * (1 - fH) * aBasMoyen[i] + (1 - fB) * fH * aMoyenHaut[i] + fB * fH * aTrois[i]);
        // Absorbé au sol = (1 − Rg) × descendant (sol lambertien).
        // Ozone (au-dessus de tout, Lacis & Hansen 1974 éq. 14) : faisceau direct, puis la part renvoyée vers le haut par ce qui est
        // dessous (l'albédo du mélange) qui le retraverse en diffus. C'est le chauffage solaire de la stratosphère.
        return { A: melange(0), S: (1 - Rg) * melange(1), Aclair: clair[0], Sclair: (1 - Rg) * clair[1], Abas: aBas[0], Ahaut: aHaut[0], Amoyen: aMoyen[0],
            ozone: ozDescente + melange(0) * ozRemontee };
    }

    /**
     * Albédo planétaire (sommet de l'atmosphère, avant voile) : surface d'albédo Rg, colonne du profil
     * (RADIATIVE.colonneNuageuse : vapeur, populations de nuages bas, fractions fBas / fMoyen / fHaut). Sous-colonnes en
     * recouvrement aléatoire : clair, bas, moyen, haut et leurs combinaisons. Moyenne GLOBALE : ∫ A(μ₀)·2μ₀ dμ₀ (Gauss-Legendre).
     * Renvoie aussi les ciels pour le diagnostic.
     * Réf : Lacis & Hansen 1974, J. Atmos. Sci. 31:118 ; Joseph, Wiscombe & Weinman 1976, J. Atmos. Sci. 33:2452 ; Chou & Suarez 1999, NASA TM-104606 vol. 15 — doc/equation.html#eq-schema
     */
    function albedo(Rg, colonne) {
        const s = facteurRayleigh();
        const u = window.DATA['🫧']['🛡'];
        let A = 0, Aclair = 0, Abas = 0, Ahaut = 0, S = 0, Sclair = 0, ozone = 0;
        // Par angle de Gauss : M(μ₀) (12), poids 2μ₀w et poids × R̄(μ₀) du mélange — de quoi répartir absOzone couche par couche
        // selon Lacis & Hansen 1974 éq. 14 (equilibreStratosphere).
        const ozoneMu = [];
        for (let q = 0; q < GL_X.length; q++) {
            const r = albedoMu(GL_X[q], Rg, colonne, s, u);
            const poids = GL_W[q] * 2 * GL_X[q];
            A += poids * r.A;
            Aclair += poids * r.Aclair;
            Abas += poids * r.Abas;
            Ahaut += poids * r.Ahaut;
            S += poids * r.S;
            Sclair += poids * r.Sclair;
            ozone += poids * r.ozone;
            ozoneMu.push({ M: 35 / Math.sqrt(1224 * GL_X[q] * GL_X[q] + 1), P: poids, PR: poids * r.A });
        }
        // S : part du flux solaire au sommet absorbée par le SOL ; l'atmosphère absorbe 1 − A − S, dont absOzone par l'ozone.
        return { A: A, Aclair: Aclair, Abas: Abas, Ahaut: Ahaut, S: S, Sclair: Sclair, absOzone: ozone, ozoneMu: ozoneMu, couverture: 1 - (1 - colonne.fBas) * (1 - colonne.fMoyen) * (1 - colonne.fHaut), ozone: u, rayleigh: s };
    }

    window.SOLAIRE = {
        aOz: aOz,              // absorption de l'ozone (Lacis & Hansen 1974) : chauffage des couches de stratosphère (calculations.js)
        M_DIFFUS_OZONE: LH.M_DIFFUS_OZONE,   // M̄ = 1,9 (13) : remontée diffuse vers l'ozone (equilibreStratosphere, éq. 14)
        albedo: albedo,
        albedoMu: albedoMu,
        facteurRayleigh: facteurRayleigh,
        colonneOzone: colonneOzone,
        ozoneDeLaDate: ozoneDeLaDate,
        moyennePopulation: moyennePopulation,
        etatMoyen: etatMoyen,  // nuage moyen tiré d'un état de nuage bas (calculations.js : son émissivité IR)
        moyenneHauts: moyenneHauts,
        populationHauts: populationHauts,
        nuageVisible: nuageVisible,
        etatNuage: etatNuage,
        profondeurs: profondeurs,
        // Tables et constantes du schéma, lues aussi par les graphiques de doc/equation.html (doc/js/donnees_solaire.js) :
        // la même référence, aucune copie.
        deltaEddington: deltaEddington,
        CS99: CS99, OPTIQUE: OPTIQUE, AEROSOL: AEROSOL, AEROSOL_ANTH: AEROSOL_ANTH, O2: O2, OZONE: OZONE,
        RAYLEIGH: RAYLEIGH, SIGMA_RELATIVE: SIGMA_RELATIVE
    };
})();
