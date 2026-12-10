// File: API_BILAN/demo/scie_demo.js - Ce que la page API a de plus que celle de CO2
// Desc: Deux choses, et rien d'autre : le PRECHARGEMENT de la configuration quand on clique une
//       epoque dans la frise, et la MISE EN CHAMPS de cette configuration pour qu'elle soit
//       modifiable. Cote CO2 la page est une iframe : le parent lui pousse un DATA deja calcule
//       et elle l'affiche. Ici la page est seule, donc c'est elle qui charge et elle qui edite.
// Version 1.1.1
// Date: 2026-12-10
// logs :
//   - v1.1.1: la graine 🌡️🧮 (accesseur : l'arrivée de la chaîne de clics) n'est plus un champ éditable, ni réécrite par ↺.
//   - v1.1.0: prechargerConfigEpoque ne remet plus l'époque à zéro (c'est selectEpoch → CLICS.frise) ;
//     « retour visuel après un événement » retiré : un clic lance maintenant le vrai calcul (jouerScie).
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.
// See https://commonsclause.com/ for full terms.

'use strict';

// Charge la configuration de l'epoque courante SANS lancer le transfert radiatif.
//
// api.prepare = tout ce que fait api.run AVANT la convergence (API_BILAN/api.js) : cliquer une epoque
// doit montrer d'ou on part, pas faire converger — c'est le bouton ▶️ qui fait converger.
function prechargerConfigEpoque() {
    if (!window.getBilanRadiatifAPI(window.SCIE_ENGINE_EVENT)
        .prepare({ epochId: window.DATA['📜']['🗿'], animEnabled: window.DATA['🔘']['🔘🎞'], precisionK: window.DATA['🔘']['🔘🔬'] })) return false;   // interrompu
    displayResults(null);
    // selectEpoch a deja rafraichi l'affichage, mais AVANT la preparation : la date courante y etait encore
    // celle de l'epoque precedente. On repasse une fois la config chargee.
    updateTimelineDisplay();
    afficherConfigEditable();
    return true;
}
window.prechargerConfigEpoque = prechargerConfigEpoque;


// ============================================================================
// CONFIGURATION MODIFIABLE
// ============================================================================
//
// Ce qu'on edite ici, c'est la LIGNE D'EPOQUE de TIMELINE — les masses, l'orbite (pas la graine
// 🌡️🧮 : un accesseur, l'arrivee de la chaine de clics). C'est la seule chose qui merite un champ : les six categories que la page affiche
// plus bas (🔘 📜 🕰 ⚖️ 🌕 ☀️) sont de l'etat derive, recalcule a chaque convergence, et un
// champ pose dessus serait efface au calcul suivant.
//
// Les bornes ▶ et ◀ sont volontairement absentes : elles ne reglent pas l'epoque, elles la
// definissent, et les bouger desynchroniserait la frise de ce qu'elle annonce.

var CLES_NON_EDITABLES = ['📅', '▶', '◀', '🔒', '🕰', '🌡️🧮'];   // 🌡️🧮 : accesseur (l'arrivée de la chaîne de clics), pas un réglage de la ligne

// Copie de reference, prise avant toute edition : c'est elle que rend le bouton ↺.
var TIMELINE_ORIGINE = null;
function memoriserTimelineOrigine() {
    if (TIMELINE_ORIGINE || !window.TIMELINE) return;
    try {
        TIMELINE_ORIGINE = window.TIMELINE.map(function (row) { return JSON.parse(JSON.stringify(row)); });
    } catch (e) {
        console.warn('Copie de référence de TIMELINE impossible :', e.message);
    }
}

function ligneEpoqueCourante() {
    const D = window.DATA;
    if (!D || !D['📜'] || !window.TIMELINE) return null;
    const idx = D['📜']['👉'];
    return (idx != null && window.TIMELINE[idx]) ? window.TIMELINE[idx] : null;
}

// DESC est range par categorie de DATA (📜, ⚖️, ☀️…), et parfois sur deux niveaux. Une ligne
// d'epoque, elle, melange des cles de plusieurs categories : on cherche donc la premiere
// description qui porte cette cle, ou qu'elle soit.
function libelleCle(cle) {
    let trouve = '';
    (function chercher(noeud, profondeur) {
        if (trouve || !noeud || typeof noeud !== 'object' || profondeur > 3) return;
        if (typeof noeud[cle] === 'string') { trouve = noeud[cle]; return; }
        Object.keys(noeud).forEach(function (k) { chercher(noeud[k], profondeur + 1); });
    })(window.DESC, 0);
    if (!trouve && window.CHARS_DESC && typeof window.CHARS_DESC[cle] === 'string') {
        trouve = window.CHARS_DESC[cle];
    }
    // Les descriptions prefixees de « ! » sont marquees internes dans le dico : on garde le texte,
    // sans le « ! », plutot que de laisser la cle nue.
    return trouve.charAt(0) === '!' ? trouve.slice(1) : trouve;
}

function afficherConfigEditable() {
    const hote = document.getElementById('config-edit-content');
    if (!hote) return;
    const ligne = ligneEpoqueCourante();
    if (!ligne) { hote.innerHTML = '<div class="error">Aucune époque chargée.</div>'; return; }
    memoriserTimelineOrigine();

    const champs = Object.keys(ligne).filter(function (cle) {
        return CLES_NON_EDITABLES.indexOf(cle) === -1 && typeof ligne[cle] === 'number';
    });

    hote.innerHTML = champs.map(function (cle) {
        const desc = libelleCle(cle);
        const titre = desc ? (cle + ' — ' + desc) : cle;
        return '<label class="config-edit-field" title="' + titre.replace(/"/g, '&quot;') + '">'
             + '<span class="config-edit-key">' + cle + '</span>'
             + '<input type="number" step="any" class="config-edit-input" data-cle="' + cle + '" value="' + ligne[cle] + '">'
             + '</label>';
    }).join('');

    hote.querySelectorAll('.config-edit-input').forEach(function (input) {
        input.addEventListener('change', function () {
            const cle = input.getAttribute('data-cle');
            const v = parseFloat(input.value);
            if (!Number.isFinite(v)) { input.value = ligne[cle]; return; }
            ligne[cle] = v;
            // La configuration affichee plus bas derive de cette ligne : on repart de l'epoque modifiee,
            // sans lancer le transfert radiatif pour autant.
            selectEpoch(window.DATA['📜']['🗿']);
        });
    });
}
window.afficherConfigEditable = afficherConfigEditable;

// Rend a l'epoque courante les valeurs de configTimeline.js, puis recharge.
function reinitialiserEpoque() {
    const D = window.DATA;
    if (!TIMELINE_ORIGINE || !D || !D['📜']) return;
    const idx = D['📜']['👉'];
    const origine = TIMELINE_ORIGINE[idx];
    const ligne = window.TIMELINE[idx];
    if (!origine || !ligne) return;
    Object.keys(origine).forEach(function (cle) {
        if (CLES_NON_EDITABLES.indexOf(cle) === -1 && typeof origine[cle] === 'number') ligne[cle] = origine[cle];
    });
    selectEpoch(D['📜']['🗿']);
}
window.reinitialiserEpoque = reinitialiserEpoque;
