// File: API_BILAN/convergence/journal.js
// Desc: JOURNAL D'UN CALCUL — l'arbre de ses étapes, nommées par ce qu'elles calculent, chacune avec son résultat et sa durée.
//       Le moteur l'écrit (debuter / ouvrir / fermer / noter / finir) ; une page l'écoute (ecouter) et le montre. Le journal ne
//       lit que ce qu'on lui donne et ne pose rien dans DATA : aucun calcul n'en dépend. Sans page à l'écoute (bancs), il se
//       remplit et personne ne le lit.
// Version 1.0.0
// Date: [December 16, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
'use strict';

window.JOURNAL = (function () {
    let racine = null;                // le calcul en cours, ou le dernier fini
    let pile = [];                    // étapes ouvertes, de la racine à la plus profonde
    let ecouteur = function () {};    // la page : (evenement, etape) — 'debut' | 'ouvre' | 'ferme'
    let numero = 0;                   // calculs depuis le chargement

    /** Une étape. niveau : 0 pour le calcul, 1 pour ses phases, etc. etat : 'en cours' | 'fait' | 'echec' | 'interrompu'. */
    function etape(titre, niveau) {
        return { titre: titre, niveau: niveau, resume: '', etat: 'en cours', debut: performance.now(), ms: 0, enfants: [] };
    }
    function clore(e, resume, etat) {
        e.resume = resume;
        e.etat = etat;
        e.ms = performance.now() - e.debut;
        ecouteur('ferme', e);
    }

    return {
        /** La page à l'écoute : f(evenement, etape), appelée à chaque étape ouverte ou fermée. Une seule : la dernière donnée. */
        ecouter: function (f) { ecouteur = f; },

        /** Début d'un calcul. Un calcul resté ouvert (erreur du précédent hors d'api.run) est d'abord fermé en échec. */
        debuter: function (titre) {
            if (pile.length > 0) this.finir('calcul abandonné', 'echec');
            numero++;
            racine = etape(titre, 0);
            racine.numero = numero;
            pile = [racine];
            ecouteur('debut', racine);
        },

        /** Ouvre une étape sous l'étape ouverte. Hors d'un calcul (une sonde qui appelle une pièce du solveur) : sous un calcul
         *  « direct », ouvert ici. */
        ouvrir: function (titre) {
            if (pile.length === 0) this.debuter('Appel direct du solveur');
            const e = etape(titre, pile.length);
            pile[pile.length - 1].enfants.push(e);
            pile.push(e);
            ecouteur('ouvre', e);
        },

        /** Ferme l'étape ouverte la plus profonde, avec son résultat en clair. */
        fermer: function (resume) { clore(pile.pop(), resume, 'fait'); },

        /** Une étape sans durée propre : un fait du calcul (une valeur posée, une décision). */
        noter: function (titre, resume) { this.ouvrir(titre); this.fermer(resume); },

        /** Fin du calcul : etat 'fait' | 'echec' | 'interrompu'. Les étapes encore ouvertes (erreur, interruption) prennent
         *  cet état, sans résultat ; le calcul prend `resume`. */
        finir: function (resume, etat) {
            while (pile.length > 1) clore(pile.pop(), '', etat);
            clore(pile.pop(), resume, etat);
        },

        /** Le calcul en cours ou le dernier fini (l'arbre entier), null avant le premier. */
        calcul: function () { return racine; },

        /** Nombre écrit à la française : n décimales, virgule, vrai signe moins. */
        nb: function (x, n) { return x.toFixed(n).replace('.', ',').replace('-', '−'); },

        /** Nombre signé (« +0,42 », « −0,31 »). */
        signe: function (x, n) { return (x >= 0 ? '+' : '') + this.nb(x, n); },

        /** Date d'un âge [années avant AN_PRESENT] : « −4 510 Ma », « −19,6 ka », « an 2025 ». */
        date: function (age) {
            if (age >= 1e6) return '−' + (age / 1e6).toLocaleString('fr-FR', { maximumFractionDigits: 3 }) + ' Ma';
            if (age >= window.AN_PRESENT) return '−' + (age / 1e3).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' ka';
            return 'an ' + Math.round(window.AN_PRESENT - age);
        },

        /** Durée d'un clic [Ma] : « 25 ans », « 5 ka », « 100 Ma ». */
        duree: function (ma) {
            const ans = ma * 1e6;
            if (ans >= 1e6) return (ans / 1e6).toLocaleString('fr-FR', { maximumFractionDigits: 3 }) + ' Ma';
            if (ans >= 1e3) return (ans / 1e3).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' ka';
            return Math.round(ans) + ' ans';
        }
    };
})();
