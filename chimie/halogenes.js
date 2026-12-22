// File: API_BILAN/chimie/halogenes.js
// Desc: GAZ HALOGÉNÉS dans le transfert infrarouge. Fractions molaires de l'année du calcul et table d'absorption du mélange
//       Σ x_gaz·σ̄_gaz sur la grille spectrale du moteur. Fractions : jusqu'en 2025 les MESURES (data/halogenes.js) ; après, le
//       bilan de masse de chaque gaz sous l'émission que pose le bouton de 📱 (EMISSIONS), dρ/dt = E / k − ρ / τ, parti de la
//       mesure de 2025 — l'écart à cette mesure est porté par les clics (📜🔺🍰🧯), comme le N₂O. τ : durée de vie publiée,
//       tenue constante (⚠️ déclaré : celle des HFC et des HCFC dépend de OH, comme celle du CH₄). L'émission de 2025 n'a pas
//       d'inventaire : c'est celle qu'exige l'air mesuré, E = k (dρ/dt + ρ/τ) — le bouton en part et rejoint son scénario
//       publié (EMISSIONS.posee). Chaque gaz est optiquement mince
//       (τ < 0,1 au sommet de bande pour la colonne entière) et ses bandes sont des quasi-continus larges de 30 à 100 cm⁻¹ :
//       la section efficace MOYENNE sur la cellule de chaque point de grille rend l'absorption de bande exactement au premier
//       ordre, sans échantillonner les branches Q étroites.
// Version 1.3.0 — eescParGaz (part de chaque gaz dans l'EESC) ; tableMelange lit les fractions de DATA (🫧🍰🫧🧯).
// Version 1.2.0 — gaz de l'EESC absents du transfert (data/eesc.js) dans les mêmes bilans de masse ; eesc : chlore
//                 stratosphérique équivalent de la date, dont l'ozone stratosphérique des scénarios remonte.
// Version 1.1.0 — bilan de masse après 2025 sous les émissions des boutons de 📱.
// Date: [December 16, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan

'use strict';

window.HALOGENES = (function () {
    const G = window.HALOGENES_DATA.GAZ, C = window.EARTH.HALOGENES_BOITE, S = window.SCENARIOS_FUTUR, E = window.EESC_DATA;
    // Gaz des bilans de masse : ceux du transfert (G, sections efficaces) et ceux de l'EESC seul (E.GAZ, halons et halogénures de
    // méthyle, mesurés de 2018 à 2025 ; ils ne servent qu'à l'EESC, donc après 2025). Même forme { M, tau, an, ppt }.
    const T = Object.assign({}, G, E.GAZ);

    /** Fraction molaire [ppt] d'un gaz à l'année `an` : mesures interpolées en temps. Avant sa première année (posée à 0
     *  par le générateur) : 0, à toute époque du passé. Après sa dernière mesure : la dernière mesure (ce qui change ensuite
     *  est l'écart que portent les clics, `fractions`). */
    function pptEn(g, an) {
        const A = g.an, n = A.length;
        if (an <= A[0]) return g.ppt[0];
        if (an >= A[n - 1]) return g.ppt[n - 1];
        let i = 0;
        while (A[i + 1] < an) i++;
        return g.ppt[i] + (an - A[i]) / (A[i + 1] - A[i]) * (g.ppt[i + 1] - g.ppt[i]);
    }

    /** Fractions molaires [mol/mol d'air sec] des gaz du TRANSFERT à la date du calcul : { gaz: x }. Année du calendrier = AN_PRESENT − âge courant
     *  (INTERIEUR.ageCourant, depuis 📜⏳), comme l'ozone de la date (SOLAIRE.ozoneDeLaDate). */
    // Réf : NOAA GML (Hofmann et al. 2006, Tellus B 58:614) ; Meinshausen et al. 2017, Geosci. Model Dev. 10:2057 — doc/equation.html#eq-gaz-halogenes
    function fractionsDeLaDate() {
        const tous = fractions(window.AN_PRESENT - window.INTERIEUR.ageCourant(), window.DATA['📜']['🔺🍰🧯']), x = {};
        for (const nom in G) x[nom] = tous[nom];
        return x;
    }
    /** Fractions molaires MESURÉES [mol/mol d'air sec] des gaz du TRANSFERT à l'année `an` : { gaz: x } (les gaz de l'EESC seul
     *  ne sont mesurés que depuis 2018 : ni affichés, ni comptés avant 2025). */
    function fractionsEn(an) {
        const x = {};
        for (const nom in G) x[nom] = pptEn(G[nom], an) * 1e-12;
        return x;
    }
    /** Fractions molaires [mol/mol] de TOUS les gaz des bilans de masse à l'année `an` d'un état : la mesure + l'écart porté par
     *  les clics (📜🔺🍰🧯). Les gaz de l'EESC seul n'y servent qu'à partir de 2025 (départ des boîtes, convergence/clics.js). */
    function fractions(an, ecart) {
        const x = {};
        for (const nom in T) x[nom] = pptEn(T[nom], an) * 1e-12;
        for (const nom in T) {
            if (!(nom in ecart)) throw new Error('[HALOGENES] écart de ' + nom + ' absent de l\'état (état d\'avant ce gaz : ETAT_VERSION)');
            x[nom] += ecart[nom];
        }
        return x;
    }

    /** Écart nul : l'état d'entrée dans une époque, et ce que pose un clic mesuré (la mesure est lue par date). */
    function ecartNul() {
        const e = {};
        for (const nom in T) e[nom] = 0;
        return e;
    }
    /** a + b, gaz par gaz (un objet neuf : un état n'est jamais modifié en place). */
    function somme(a, b) {
        const s = {};
        for (const nom in T) s[nom] = a[nom] + b[nom];
        return s;
    }

    /** k [kt par ppt de surface] : masse du gaz par unité de fraction molaire de surface. */
    // Réf : Velders & Daniel 2014, Atmos. Chem. Phys. 14:2757, éq. 2 — doc/equation.html#eq-boite-halogenes
    function ktParPpt(g) {
        return g.M / (C.F_SURF * C.PPT_PAR_MOL) / 1e6;
    }

    /** Émission de S.AN qu'exige l'air mesuré [kt/an] : E = k (dρ/dt + ρ/τ), dρ/dt = (ρ(AN) − ρ(AN − 2)) / 2 (la pente mesurée
     *  au départ des scénarios, comme EARTH.N2O_BOITE.TENDANCE_2025_PPB_AN). ⚠️ Une émission négative n'existe pas : bornée à
     *  0, pour tout gaz. Aujourd'hui le seul CFC-113 (−1,3 kt/an : sa baisse mesurée dépasse de 0,04 ppt/an ce que permet
     *  τ = 93 ans). ⚠️ La pente sur deux ans de fractions données à 0,1 ppt pèse ± 1,5 kt/an sur ce gaz, et l'émission du CFC-12
     *  va de 5,5 à 17 kt/an selon la fenêtre (1 à 10 ans) : ≈ 1 % de sa fraction de 2050. */
    function emissionMesuree(nom) {
        const g = T[nom];
        return Math.max(0, ktParPpt(g) * ((pptEn(g, S.AN) - pptEn(g, S.AN - 2)) / 2 + pptEn(g, S.AN) / g.tau));
    }

    /** Écart posé par un clic de scénario [mol/mol] : { gaz: x(an1) − x(an0) }, x parti de `x0` à l'année an0 (entières) sous
     *  les émissions de `bouton`. */
    function ecartDeLaTranche(x0, an0, an1, bouton) {
        const e = {};
        for (const nom in T) {
            const g = T[nom];
            const ppt = window.BOITE.avancer(x0[nom] * 1e12, an0, an1, function (an) { return window.EMISSIONS.posee(bouton, nom, an); }, function () { return g.tau; }, ktParPpt(g));
            e[nom] = ppt * 1e-12 - x0[nom];
        }
        return e;
    }

    // Au chargement : chaque gaz est mesuré l'année de départ des scénarios et deux ans avant (emissionMesuree, fractions).
    for (const nom in T) {
        const A = T[nom].an;
        if (A[A.length - 1] !== S.AN || !A.includes(S.AN - 2)) throw new Error('[HALOGENES] ' + nom + ' : mesures de ' + (S.AN - 2) + ' et ' + S.AN + ' attendues (dernière : ' + A[A.length - 1] + ')');
    }

    /** Chlore stratosphérique équivalent [ppt] à l'année `an` d'un état (écart `ecart`, bouton `bouton` de 📱) :
     *  EESC = Σ (nCl + ALPHA_BR nBr) f ρ(an − AGE), les fractions de surface lues AGE ans plus tôt (retard pur : ❔ le spectre des
     *  âges de Newman est remplacé par son âge moyen). Jusqu'à S.AN + AGE : les mesures de l'année an − AGE. Après : ρ(an − AGE) ≈
     *  ρ(an) − AGE dρ/dt, dρ/dt = E / k − ρ / τ le bilan de masse sous l'émission que pose le bouton (EMISSIONS) : la pente de la
     *  boîte à la date, pas son histoire, que l'état ne garde pas (❔ linéaire sur AGE ans) ; nulle hors d'un bouton de scénario. */
    // Réf : Newman et al. 2007, Atmos. Chem. Phys. 7:4537, éq. 1 et table 1 — doc/equation.html#eq-ozone-date
    function eesc(an, ecart, bouton) {
        const parts = eescParGaz(an, ecart, bouton);
        let somme = 0;
        for (const nom in parts) somme += parts[nom];
        return somme;
    }
    /** Part de chaque gaz dans l'EESC de l'année `an` [ppt de chlore équivalent] : { gaz: (nCl + ALPHA_BR nBr) f ρ } (eesc). */
    function eescParGaz(an, ecart, bouton) {
        const parts = {};
        for (const nom in E.FACTEURS) {
            const F = E.FACTEURS[nom], g = T[nom];
            let rho;
            if (an <= S.AN + E.AGE) rho = pptEn(g, an - E.AGE);
            else {
                const r = pptEn(g, an) + ecart[nom] * 1e12;
                // Après une émission libre de CO₂ (🔘🕰 = 🏭, CLICS.emettre) les gaz halogénés restent ceux du départ : pente nulle.
                rho = bouton in S.BOUTONS ? r - E.AGE * (window.EMISSIONS.posee(bouton, nom, an) / ktParPpt(g) - r / g.tau) : r;
            }
            parts[nom] = (F.nCl + E.ALPHA_BR * F.nBr) * F.f * rho;
        }
        return parts;
    }

    /** Moyenne de la table s (pas de 1 cm⁻¹ depuis nu0) sur [a, b] cm⁻¹ ; hors de la table : 0. */
    function moyenneSurCellule(s, nu0, a, b) {
        const lo = Math.max(a, nu0), hi = Math.min(b, nu0 + s.length);
        if (hi <= lo) return 0;
        let somme = 0;
        for (let k = Math.floor(lo - nu0); k < hi - nu0; k++) somme += s[k] * (Math.min(hi, nu0 + k + 1) - Math.max(lo, nu0 + k));
        return somme / (b - a);
    }

    /** Section efficace du gaz à la température T, moyenne sur chaque cellule : mesures interpolées en T, la plus proche hors
     *  de l'intervalle mesuré (⚠️ extrapolation à T constante, déclarée — comme l'absorption induite du CO₂, tablesCIA). */
    function sectionsCellules(g, cellules, T) {
        const Tm = g.T, n = Tm.length;
        let r = 0, w = 0;
        if (T >= Tm[n - 1]) r = n - 1;
        else if (T > Tm[0]) { while (Tm[r + 1] < T) r++; w = (T - Tm[r]) / (Tm[r + 1] - Tm[r]); }
        const s0 = g.s[r], s1 = w > 0 ? g.s[r + 1] : s0;
        return cellules.map((c) => moyenneSurCellule(s0, g.nu0, c[0], c[1]) + w * (moyenneSurCellule(s1, g.nu0, c[0], c[1]) - moyenneSurCellule(s0, g.nu0, c[0], c[1])));
    }

    const _parGaz = {};
    /** σ̄ [m²/molécule] par gaz, par température de la grille du transfert et par point : t[gaz][iT][j]. Une fois par grille.
     *  bornes[j] = [λ_bas, λ_haut] [m] de la cellule du point j (calculations.js, grille spectrale). */
    function tablesParGaz(lambda_range, bornes, T_grille) {
        const cle = lambda_range.length + ':' + lambda_range[0] + ':' + lambda_range[lambda_range.length - 1];
        if (cle in _parGaz) return _parGaz[cle];
        const enM2 = window.HALOGENES_DATA.UNITE * 1e-4;
        const cellules = bornes.map((b) => [0.01 / b[1], 0.01 / b[0]]);   // [cm⁻¹]
        const t = {};
        for (const nom in G) t[nom] = T_grille.map((T) => sectionsCellules(G[nom], cellules, T).map((s) => s * enM2));
        _parGaz[cle] = t;
        return t;
    }

    /** Absorption du mélange à la date, par molécule d'air sec : Σ x_gaz·σ̄_gaz [m²], [iT][j] ; κ [m⁻¹] = table × n_air_sec.
     *  Gaz tenus pour bien mélangés à toute altitude (⚠️ déclaré : leur fraction baisse dans la stratosphère, où ils sont
     *  détruits ; Hodnebrog et al. 2020 calculent pour ce profil un facteur 0,927 sur le forçage du CFC-11 et 0,970 sur celui du
     *  CFC-12, non appliqués ici). */
    // Réf : Massie et al. 1991, NCAR/TN-358+STR ; HITRAN 2012 (Rothman et al. 2013, J. Quant. Spectrosc. Radiat. Transfer 130:4) ;
    //       Hodnebrog et al. 2020, Rev. Geophys. 58:e2019RG000691 — doc/equation.html#eq-gaz-halogenes
    function tableMelange(lambda_range, bornes, T_grille) {
        const t = tablesParGaz(lambda_range, bornes, T_grille), x = window.DATA['🫧']['🍰🫧🧯'];   // posées par la composition de l'air (fractionsDeLaDate)
        return T_grille.map((_, iT) => {
            const ligne = new Float64Array(lambda_range.length);
            for (const nom in t) {
                const xg = x[nom], s = t[nom][iT];
                if (xg > 0) for (let j = 0; j < ligne.length; j++) ligne[j] += xg * s[j];
            }
            return ligne;
        });
    }

    return { noms: Object.keys(T), nomsTransfert: Object.keys(G), nomsEesc: Object.keys(E.GAZ), eesc: eesc, eescParGaz: eescParGaz, fractionsDeLaDate: fractionsDeLaDate, fractionsEn: fractionsEn, fractions: fractions, ecartNul: ecartNul, somme: somme,
        ktParPpt: ktParPpt, emissionMesuree: emissionMesuree, ecartDeLaTranche: ecartDeLaTranche, tableMelange: tableMelange, tablesParGaz: tablesParGaz };
})();
