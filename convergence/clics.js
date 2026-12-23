// File: API_BILAN/convergence/clics.js
// Desc: LA mécanique des clics, une seule fois. Ce qu'un clic fait à l'état (DATA['📜']) — temps écoulé, compteurs,
//       voile, émissions, curseur 🕰.order, passage d'époque — indépendamment de qui clique : l'interface
//       (events.js), la page scie, le banc époques (mode Tictimes), les scripts headless. Chacun en avait sa copie,
//       et elles ne s'accordaient pas (☄️ comptait 📿💫 dans la scie, 📿☄️ ailleurs ; 🗻/⛰ n'avançaient pas la
//       date du calcul alors qu'ils avançaient celle de l'interface).
//       Le CHOIX des boutons proposés reste à chaque interface (présentation) ; leur EFFET est ici.
//       Ne lance aucun calcul : l'appelant enchaîne avec api.run({ epochId, animEnabled: true }).
//
//       Temps : DATA['📜']['⏳'] = Ma écoulés dans l'époque courante, somme des 🔺⏳ des clics joués. C'est la
//       seule horloge : getEpochDateConfig en tire la date (▶ ∓ ⏳), l'interface en fait window.infoTimeMa.
//       📜⏳🌊 = Ma joués depuis la fin du dernier calcul abouti (l'océan ne les a pas encore intégrés) ; 📜🔺⏳ en est la
//       valeur au dernier clic, le temps que le calcul intègre : la durée du clic, ou la somme de celles des clics joués sans
//       calcul entre eux.
// Version 1.16.0 — ⚗ seul de 2300 à 2325 (TIMELINE_FUTUR ◀⚗), qui laisse l'air à 0 ppm de CO₂ (EMISSIONS.airAZero) ; dernierClic par bouton.
// Version 1.15.0 — 📜🔺⚖️🏭🕰 : le CO₂ du dernier clic, lu par EMISSIONS.co2Clic (science de ⚗ SSP0 qui double).
// Version 1.14.0 — gaz halogénés : écart par gaz porté par les clics de scénario (📜🔺🍰🧯, chimie/halogenes.js).
// Version 1.13.0 — 📱 après 2025 : une tranche de scénario ne porte que des émissions, ses écarts d'état sont calculés au clic (chimie/).
// Date: [December 16, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan

'use strict';

window.CLICS = (function () {

    /** État propre à une époque : remis à zéro à chaque changement d'époque (frise ou passage). */
    const COMPTEURS_EPOQUE = ['⏳', '📿💫', '📿☄️', '📿🕰', '🔺⚖️💧', '🔺⚖️🏭', '🔺⚖️🐄', '🔺⚖️🫁', '🔺🧫', '🔺🍰🧪🍳', '🔺⚖️✈', '🔺⚖️🌊🏭', '🔺⚖️🌳🏭'];
    /** Ce qu'une entrée de 🕰.order peut changer en son clic, cumulé dans 📜 depuis l'entrée dans l'époque (getMasses, getEpochDateConfig) :
     *  écarts de CO₂, de CH₄, d'O₂ et de sulfate [kg], de N₂O [mol/mol] et de biosphère marine. Une entrée qui n'en porte pas ne les change pas. */
    const DELTAS_CLIC = ['🔺⚖️🏭', '🔺⚖️🐄', '🔺⚖️🫁', '🔺🍰🧪🍳', '🔺⚖️✈', '🔺🧫'];

    /** Tics de temps géologique : même effet (📿💫, voile de la racine 🍰⚽), boutons différents selon l'époque — dont les deux
     *  chemins du Quaternaire (🐾 pas à pas, 🦘 le saut). */
    const TICS = ['💫', '🏔', '⛰', '🐾', '🦘'];

    function epoque() {
        return window.DATA['📅'];
    }

    /** L'époque courante est 📜👉 (DATA['📅'] = TIMELINE[👉], accesseur de data/initDATA.js) ; 🗿, son nom, est écrit pour
     *  l'interface, que le moteur ne lit pas. */
    function poserEpoque(H, epochId) {
        H['👉'] = window.TIMELINE.findIndex(function (e) { return e['📅'] === epochId; });
        if (H['👉'] < 0) throw new Error('[CLICS] époque inconnue : ' + epochId);
        H['🗿'] = epochId;
        COMPTEURS_EPOQUE.forEach(function (k) { H[k] = 0; });
        H['🔺🍰🧯'] = window.HALOGENES.ecartNul();
        H['🔘🕰'] = '';
        H['🔺⚖️🏭🕰'] = 0;   // [kg] CO₂ du dernier clic de 📱 (EMISSIONS.co2Clic : la science de ⚗ le double)
        H['🔺⏳'] = 0;
    }

    /** La séquence que joue `key` : celle de son chemin quand l'époque en offre (🕰.🛤, 🦣), sinon 🕰 lui-même (sa séquence
     *  order). Au premier clic d'une époque à chemins, chaque bouton annonce ainsi la durée et l'état de SON chemin. */
    function sequence(W, key) {
        return ('🛤' in W && key in W['🛤']) ? W['🛤'][key] : W;
    }

    /** 🕰 indexé par année (📱) : le choix est offert par tranche, il n'y a pas de séquence imposée. */
    function parTranche(W) {
        return Object.keys(W).some(function (k) { return !isNaN(Number(k)); });
    }

    /** Années des blocs d'une 🕰 indexée par année, croissantes. */
    function anneesDesTranches(W) {
        return Object.keys(W).filter(function (k) { return !isNaN(Number(k)); }).map(Number).sort(function (a, b) { return a - b; });
    }

    /** 📱 : 🕰 indexé par année. Tranche active = celle du dernier bloc dont l'année est atteinte ; null à la borne de la frise
     *  (window.TIMELINE_FUTUR ◀⚗, 2325 ; ⚗ seul après ◀, 2300) : les clics continuent après ◀ de 📱 (2100).
     *  Une action par bouton : { 🔺⏳ durée (Ma), 📝 récit, et les écarts d'état du clic : 🔺⚖️🏭 CO₂ ÉMIS (kg, signé), 🔺⚖️🐄 CH₄
     *  (kg), 🔺🍰🧪🍳 N₂O (mol/mol), 🔺⚖️✈ sulfate (kg de SO₄), 🔺🍰🧯 gaz halogénés (mol/mol, par gaz) }.
     *  · Tranche MESURÉE (son action porte ses écarts : 2000 → 2025) : ils sont lus tels quels.
     *  · Tranche de SCÉNARIO (son action ne porte que 📝) : le bouton pose les ÉMISSIONS de son scénario (EMISSIONS), et les
     *    écarts sont CALCULÉS d'ici, depuis l'état du moteur (racine + cumul des clics joués, pas une copie) : CO₂ émis = intégrale de l'émission posée ; CH₄ et N₂O = leur
     *    bilan de masse (CH4_PUITS, N2O_PUITS) ; gaz halogénés = le leur (HALOGENES.ecartDeLaTranche ; nul sur la tranche
     *    mesurée, où la mesure est lue par date) ; sulfate = la charge de l'émission de SO₂ à l'arrivée (chargeSulfate). Aucune
     *    concentration n'est posée. Sert aussi aux libellés des boutons : aucun état écrit. */
    function trancheActive(EP) {
        const W = EP['🕰'], P = window.DATA['📜'];
        const an = Math.round(EP['▶'] + P['⏳'] * 1e6);
        if (an >= window.TIMELINE_FUTUR['◀⚗']) return null;
        let active;
        anneesDesTranches(W).forEach(function (a) { if (an >= a) active = a; });
        const tranche = {};
        Object.keys(W[active]).forEach(function (key) {
            const a = W[active][key];
            if ('🔺⚖️🏭' in a) {
                tranche[key] = { '🔺⏳': W['🔺⏳'], '📝': a['📝'], '🔺⚖️🏭': a['🔺⚖️🏭'], '🔺⚖️🐄': a['🔺⚖️🐄'], '🔺🍰🧪🍳': a['🔺🍰🧪🍳'], '🔺⚖️✈': a['🔺⚖️✈'], '🔺🍰🧯': window.HALOGENES.ecartNul() };
                return;
            }
            const M = window.MESURES_2025, fin = an + Math.round(W['🔺⏳'] * 1e6);
            const ch4 = EP['⚖️🐄'] + P['🔺⚖️🐄'], n2o = EP['🍰🧪🍳'] + P['🔺🍰🧪🍳'], sulfate = EP['⚖️✈'] + P['🔺⚖️✈'];
            const halo = window.HALOGENES.fractions(an, P['🔺🍰🧯']);
            tranche[key] = { '🔺⏳': W['🔺⏳'], '📝': a['📝'],
                '🔺⚖️🏭': window.EMISSIONS.co2Clic(key, an, fin, P['🔘🕰'], P['🔺⚖️🏭🕰'] / 1e12, window.DATA['⚖️']['⚖️🏭'] / 1e12) * 1e12,   // [GtCO₂] → [kg] ; selon le clic d'avant et l'air (⚗)
                '🔺⚖️🐄': window.CH4_PUITS.arrivee(ch4 / M.CH4_KG_PAR_PPB, an, fin, key) * M.CH4_KG_PAR_PPB - ch4,               // [ppb] → [kg]
                '🔺🍰🧪🍳': window.N2O_PUITS.arrivee(n2o * 1e9, an, fin, key) * 1e-9 - n2o,                                         // [ppb] → [mol/mol]
                '🔺⚖️✈': window.chargeSulfate(window.EMISSIONS.posee(key, 'SO2_MT', fin) * 1000) - sulfate,                    // [Mt] → [kt SO₂] → [kg SO₄]
                '🔺🍰🧯': window.HALOGENES.ecartDeLaTranche(halo, an, fin, key) };
        });
        return tranche;
    }

    /**
     * Au chargement, époque par tranches (📱) : un bloc par pas de 🔺⏳ de ▶ à la borne de la frise ; la tranche mesurée porte
     * ses quatre écarts, finis ; les tranches de scénario, les boutons des scénarios publiés et rien que leur récit ; toute
     * action a son récit 📝. Les scénarios partent de l'année de l'inventaire, qui est aussi la dernière ancre de l'ozone
     * troposphérique (SOLAIRE.ozoneDeLaDate) ; le fond de sulfate de la config est celui du moteur. Sinon : crash.
     */
    function controlerTranches(EP) {
        const W = EP['🕰'], S = window.SCENARIOS_FUTUR, pas = Math.round(W['🔺⏳'] * 1e6);
        const attendues = [];
        for (let a = EP['▶']; a < window.TIMELINE_FUTUR['◀⚗']; a += pas) attendues.push(a);
        if (anneesDesTranches(W).join() !== attendues.join()) throw new Error('[CLICS] ' + EP['📅'] + ' : tranches ' + anneesDesTranches(W).join() + ', attendues ' + attendues.join());
        const boutons = Object.keys(S.BOUTONS).join();
        let scenario = false;   // les tranches mesurées d'abord, puis les scénarios : pas de retour
        attendues.forEach(function (a) {
            Object.keys(W[a]).forEach(function (key) {
                const act = W[a][key], mesuree = '🔺⚖️🏭' in act;
                if (!('📝' in act)) throw new Error('[CLICS] ' + EP['📅'] + ' tranche ' + a + ' ' + key + ' : récit 📝 absent');
                if (mesuree && (scenario || !['🔺⚖️🏭', '🔺⚖️🐄', '🔺🍰🧪🍳', '🔺⚖️✈'].every(function (k) { return Number.isFinite(act[k]); }))) {
                    throw new Error('[CLICS] ' + EP['📅'] + ' tranche ' + a + ' ' + key + ' : tranche mesurée après un scénario, ou écart non fini');
                }
                const ici = a < window.TIMELINE_FUTUR['◀'] ? boutons : '⚗';   // après ◀, la science ⚗ seule (jusqu'à ◀⚗)
                if (!mesuree && (Object.keys(act).join() !== '📝' || Object.keys(W[a]).join() !== ici)) {
                    throw new Error('[CLICS] ' + EP['📅'] + ' tranche ' + a + ' ' + key + ' : une tranche de scénario porte les boutons ' + ici + ' et leur seul récit');
                }
                if (!mesuree && !scenario) {
                    scenario = true;
                    if (a !== S.AN) throw new Error('[CLICS] ' + EP['📅'] + ' : premier scénario en ' + a + ', inventaire de ' + S.AN);
                }
            });
        });
        const T = window.EARTH.OZONE_DATE.TROPO_DU;
        if (T[T.length - 1][0] !== S.AN) throw new Error('[CLICS] dernière ancre d\'ozone troposphérique ' + T[T.length - 1][0] + ', scénarios depuis ' + S.AN);
        if (window.chargeSulfate(0) !== window.CONV.SULFATE_FOND_NATUREL_KG) throw new Error('[CLICS] fond de sulfate : config ' + window.chargeSulfate(0) + ', moteur ' + window.CONV.SULFATE_FOND_NATUREL_KG);
    }

    /**
     * Au chargement : chaque séquence 🕰.order — des entrées { '🕰': action, '🔺⏳': durée du clic en Ma } — doit
     * traverser son époque exactement : le dernier clic, et lui seul, atteint la fin (⏳ ≥ durée) ; ou bien elle finit
     * par un 🎇 qui passe (⏩) avant. Sinon la config ment : crash, avec l'époque en cause.
     */
    window.TIMELINE.forEach(function (EP) {
        const W = EP['🕰'];
        if (parTranche(W)) { controlerTranches(EP); return; }
        const duree = Math.abs(EP['◀'] - EP['▶']) / 1e6;
        const sequences = ('🛤' in W) ? Object.values(W['🛤']) : [W];   // chaque chemin traverse l'époque
        sequences.forEach(function (S) {
            let t = 0;
            S.order.forEach(function (e, i) {
                const k = e['🕰'];
                if (!(k in W)) throw new Error('[CLICS] ' + EP['📅'] + ' : 🕰.order[' + i + '] = ' + k + ', action non définie');
                const dernier = i === S.order.length - 1;
                if (k === '🎇' && ('⏩' in W[k])) {
                    if (!dernier) throw new Error('[CLICS] ' + EP['📅'] + ' : 🎇 ⏩ doit clore la séquence');
                    return;
                }
                t += e['🔺⏳'];
                if ((t >= duree - 1e-9) !== dernier) {
                    throw new Error('[CLICS] ' + EP['📅'] + ' : le clic ' + (i + 1) + '/' + S.order.length + ' (' + k + ') porte ⏳ à ' + t + ' Ma pour une durée de ' + duree + ' Ma');
                }
            });
        });
    });

    return {
        TICS: TICS,
        /** L'époque courante offre-t-elle ses actions par tranches d'années (📱) plutôt qu'en séquence ? */
        parTranche: function () { return parTranche(epoque()['🕰']); },
        trancheActive: function () { return trancheActive(epoque()); },

        /**
         * L'action suivante de l'époque : 🕰.order au curseur 📿🕰 (undefined une fois la séquence jouée) ;
         * 📱 : la première action de la tranche active (null passé ◀). Interface, scie et bancs lisent la même.
         */
        prochaineAction: function () {
            const W = epoque()['🕰'];
            if (parTranche(W)) {
                const tranche = trancheActive(epoque());
                return tranche === null ? null : Object.keys(tranche)[0];
            }
            const c = window.DATA['📜']['📿🕰'];
            return c === W.order.length ? undefined : W.order[c]['🕰'];
        },

        /** Durée (Ma) qu'ajouterait un clic sur `key` maintenant : celle de l'entrée de séquence au curseur, ou, sur 📱,
         *  celle de l'action dans la tranche active. Pour les libellés (« +100 ka par clic »). */
        pas: function (key) {
            const W = epoque()['🕰'];
            if (parTranche(W)) return trancheActive(epoque())[key]['🔺⏳'];
            return sequence(W, key).order[window.DATA['📜']['📿🕰']]['🔺⏳'];
        },

        /** Ce clic sur `key` est-il le dernier de l'époque ? Séquence : il atteint sa durée ; tranches (📱) : il atteint la borne
         *  de la frise (window.TIMELINE_FUTUR ◀). Pour les infobulles. */
        dernierClic: function (key) {
            const EP = epoque(), P = window.DATA['📜'];
            if (parTranche(EP['🕰'])) {
                const W = EP['🕰'], an = Math.round(EP['▶'] + (P['⏳'] + this.pas(key)) * 1e6);
                return !anneesDesTranches(W).some(function (a) { return a >= an && key in W[a]; });
            }
            return P['⏳'] + this.pas(key) >= this.duree() - 1e-9;
        },

        /** Date courante [an] de l'époque, tirée de la seule horloge 📜⏳ : ▶ − ⏳ (géologique, âge) ou ▶ + ⏳ (calendaire).
         *  Plus de copie 📜📅 : posée par getEpochDateConfig, elle restait périmée entre un clic frise et le calcul. */
        date: function () {
            const EP = epoque(), dt = window.DATA['📜']['⏳'] * 1e6;
            return EP['▶'] < EP['◀'] ? EP['▶'] + dt : EP['▶'] - dt;
        },

        /** Masse d'eau [kg] qu'apporterait le ☄️ au curseur de la séquence (portée par son entrée de 🕰.order). */
        eauDuClic: function () {
            return epoque()['🕰'].order[window.DATA['📜']['📿🕰']]['🔺⚖️💧☄️'];
        },

        /** Durée de l'époque courante (Ma). */
        duree: function () {
            const EP = epoque();
            return Math.abs(EP['◀'] - EP['▶']) / 1e6;
        },

        /** Clic sur la frise : on (re)part de l'époque, sa graine, sans rien hériter du clic précédent (voile, eau des
         *  météorites, ni le gradient méridien : T₂ à sa condition initiale). L'état initial est celui de la CONFIG de l'époque :
         *  EPOCH.🚩, l'état où la chaîne de clics arrive à ▶ (config/etats_chaine.js) — calottes portées, intérieur (🌕 : la
         *  chaîne l'a intégré depuis l'océan de magma de 🔥, le clic n'a pas à le refaire), et océan profond là où il n'a pas
         *  rejoint la surface (📱) : le clic frise rend le point de la chaîne, les clics suivants la continuent. */
        frise: function (epochId) {
            // L'état d'où part un clic frise ne dépend que de l'époque : chaque groupe de DATA est remis à son état VIERGE
            // (window.DONNEES_VIERGES, data/initDATA.js), en place : les objets des
            // groupes restent ceux que tiennent les pages. Seuls restent la page et ses réglages : les jauges (🎚️) et les
            // drapeaux de page (🔘). Avant : la stratosphère, l'albédo, la
            // glace saisonnière, les nuages, l'océan profond, le profil méridien du clic précédent servaient de graine
            // (📱 frise après 📱 frise : 14,3335 au lieu de 14,3595 °C).
            const D = window.DATA, V = window.DONNEES_VIERGES();
            for (const g of Object.keys(D)) {
                if (g === '🎚️' || g === '🔘') continue;
                if (!(g in V)) { delete D[g]; continue; }   // groupe posé par un calcul (📊…) : absent d'une page neuve
                for (const k of Object.keys(D[g])) delete D[g][k];
                Object.assign(D[g], V[g]);
            }
            for (const g of Object.keys(V)) if (!(g in D)) D[g] = V[g];
            const H = D['📜'];
            poserEpoque(H, epochId);
            H['🔺🌡️💫'] = 0;
            H['🔺🍰⚽'] = 0;
            H['_veilTimelinePulseActive'] = false;
            window.CALOTTES.depuisConfig();
            window.MERIDIEN.depuisConfig();
            const E0 = window.DATA['📅']['🚩'];   // par groupe de DATA ; toute époque porte 🧮.🌡️🌊 (lu par oceanProfondActif) ; ⚫ : null, sans 🗻 ni 🌕
            for (const g of Object.keys(E0)) Object.assign(D[g], structuredClone(E0[g]));
        },

        /**
         * Émission libre de CO₂ sur 📱 : kg émis, sur `ans` années — masse injectée, puits (océan, forêts) sur la durée,
         * horloge avancée ; sans tranche ni scénario : le CH₄, le N₂O, le sulfate et les gaz halogénés restent ceux du départ. Une page hôte y
         * met ce qu'elle mesure (CO2 embarqué : les déplacements du joueur). Ne lance aucun calcul.
         * ⚠️ Un bouton de scénario joué ensuite part de l'année atteinte, arrondie : elle doit rester dans les années publiées
         * (EMISSIONS plante au-delà). Le seul appelant (CO2 scenario_hote.js) va d'un coup à la borne de la frise.
         */
        emettre: function (kg, ans) {
            const H = window.DATA['📜'];
            if (!this.parTranche()) throw new Error('[CLICS] emettre sur ' + epoque()['📅'] + ' : réservé à 📱 (🕰 par année)');
            H['🔺⚖️🏭'] += kg;
            window.CO2.advanceCarbonSinks(ans, kg);
            H['📿💫'] += 1;
            H['🔘🕰'] = '🏭';             // une émission de CO₂, aucun scénario : le signe du CO₂
            H['⏳🌊'] += ans / 1e6;
            H['🔺⏳'] = H['⏳🌊'];        // depuis le dernier calcul abouti (une action jouée juste avant, sans calcul, comprise)
            H['📿🕰'] += 1;
            H['⏳'] += ans / 1e6;
            return { passage: null };
        },

        /** Passage à l'époque suivante au fil des clics : l'état (T°, glace, voile) est conservé, et la durée du clic qui a fait
         *  passer (🔺⏳, comme ⏳🌊 que poserEpoque ne touche pas) — le calcul qui suit est la fin de ce clic (l'océan profond,
         *  convergence/calculations_flux.js, l'intègre). */
        passer: function (nextId) {
            const H = window.DATA['📜'], duree = H['🔺⏳'];
            poserEpoque(H, nextId);
            H['🔺⏳'] = duree;
        },

        /**
         * Un clic d'action sur l'époque courante.
         * @param {string} key  action de 🕰 (💫 🏔 ⛰ 🐾 🦘 ☄️ 🗻 🌋 🎇) ou, sur 📱, bouton de la tranche active (⛽ mesuré ; 🌐 🌈 🏡 ⛽ 🛢 scénarios)
         * @returns {{passage: string|null}} époque où le clic fait arriver (fin d'époque atteinte, ou ⏩ de 🎇)
         */
        jouer: function (key) {
            const H = window.DATA['📜'];
            const EP = epoque();
            const W = EP['🕰'];
            const tranche = parTranche(W) ? trancheActive(EP) : null;
            // Durée du clic : portée par l'entrée de séquence (le même 💫 peut durer 1 ka ou 379 Ma), ou par l'action
            // de la tranche sur 📱.
            // Époque à chemins : le premier clic choisit le chemin, les suivants le continuent (un autre chemin en cours de
            // route mêlerait deux séquences).
            if ('🛤' in W && H['📿🕰'] > 0 && key !== H['🔘🕰']) {
                throw new Error('[CLICS] ' + key + ' joué sur ' + EP['📅'] + ' alors que le chemin ' + H['🔘🕰'] + ' est en cours');
            }
            const entree = (tranche === null) ? sequence(W, key).order[H['📿🕰']] : tranche[key];
            if (tranche === null && entree['🕰'] !== key) {
                throw new Error('[CLICS] ' + key + ' joué sur ' + EP['📅'] + ' alors que 🕰.order attend ' + entree['🕰'] + ' (clic n° ' + H['📿🕰'] + ')');
            }
            const cfg = (tranche !== null) ? tranche[key] : W[key];

            if (tranche !== null) {
                // 📱 : écarts de la tranche (mesurés, ou calculés des émissions du bouton) + puits de carbone sur la durée du
                // clic (une fois par événement), 📿💫 compte les clics.
                H['🔺⚖️🏭'] += cfg['🔺⚖️🏭'];
                H['🔺⚖️🐄'] += cfg['🔺⚖️🐄'];
                H['🔺🍰🧪🍳'] += cfg['🔺🍰🧪🍳'];
                H['🔺⚖️✈'] += cfg['🔺⚖️✈'];
                H['🔺🍰🧯'] = window.HALOGENES.somme(H['🔺🍰🧯'], cfg['🔺🍰🧯']);
                window.CO2.advanceCarbonSinks(cfg['🔺⏳'] * 1e6, cfg['🔺⚖️🏭']);
                // ⚗ après 2300 : ce que l'océan a rendu pendant le clic est retiré aussi — air = ⚖️🏭 de l'époque + E − O − L = 0
                if (window.EMISSIONS.airAZero(key, Math.round(EP['▶'] + H['⏳'] * 1e6))) {
                    H['🔺⚖️🏭'] -= EP['⚖️🏭'] + H['🔺⚖️🏭'] - H['🔺⚖️🌊🏭'] - H['🔺⚖️🌳🏭'];
                }
                H['📿💫'] += 1;
            } else if (key === '☄️') {
                H['📿☄️'] += 1;
                H['🔺⚖️💧'] += entree['🔺⚖️💧☄️'];   // eau des météorites, cumulée : getMasses l'ajoute à ⚖️💧
            } else if (key !== '🎇') {
                H['📿💫'] += 1;
                if (TICS.includes(key)) {
                    // Voile de la racine de l'époque : posé par le tic (la salve de l'entrée est retirée).
                    const racine = W[TICS.find(function (k) { return k in W; })];
                    if ('🍰⚽' in racine) {
                        H['🔺🍰⚽'] = racine['🍰⚽'];
                        H['_veilTimelinePulseActive'] = false;
                    }
                } else if ('🔺🍰⚽' in cfg) {
                    // 🗻 / 🌋 : voile SW porté par l'action elle-même, cumulé.
                    H['🔺🍰⚽'] = Math.min(0.95, H['🔺🍰⚽'] + cfg['🔺🍰⚽']);
                }
            }
            if (tranche === null) DELTAS_CLIC.forEach(function (k) { if (k in entree) H[k] += entree[k]; });
            H['🔘🕰'] = key;
            H['🔺⚖️🏭🕰'] = tranche !== null ? cfg['🔺⚖️🏭'] : 0;
            H['⏳🌊'] += entree['🔺⏳'];
            H['🔺⏳'] = H['⏳🌊'];        // temps que le calcul intègre (Ma) : la durée de ce clic, plus celle des clics joués sans calcul avant lui
            H['📿🕰'] += 1;               // clics joués dans l'époque (curseur de la séquence ; compte aussi ceux de 📱)
            H['⏳'] += entree['🔺⏳'];

            if (key === '🎇' && ('⏩' in cfg)) return { passage: cfg['⏩'] };
            const derniere = H['👉'] + 1 >= window.TIMELINE.length;
            if (!derniere && H['⏳'] >= this.duree() - 1e-9) return { passage: window.TIMELINE[H['👉'] + 1]['📅'] };
            return { passage: null };
        }
    };
})();

// Alias historique de l'interface : window.infoTimeMa EST 📜⏳ (accesseur, pas une copie). Les ~100 lectures et
// écritures de CO2 (frise, curseur de temps, passage d'époque) tombent ainsi sur la seule horloge.
Object.defineProperty(window, 'infoTimeMa', {
    get: function () { return window.DATA['📜']['⏳']; },
    set: function (v) { window.DATA['📜']['⏳'] = v; }
});
