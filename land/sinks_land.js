// ============================================================================
// File: API_BILAN/land/sinks_land.js - Puits terrestre du CO₂ injecté
// Desc: Trois mécanismes distincts, chacun chiffré par une publication différente :
//       fertilisation CO₂ pondérée par l'âge des peuplements, dépôt d'azote, repousse forestière.
//       Séparé du puits océan (ocean/sinks_ocean.js) : deux physiques sans rapport.
// Version 1.5.0 — syncLandStocks : remise à zéro pour un total NUL seulement ; fertilisation : ΔNPP ≥ −NPP0 (la loi en ln tend vers −∞ à 0 ppm de CO₂ ; ⚗ SSP0 en 2325).
// Version 1.4.0 — dépôt d'azote : sur la part positive de l'émission (un captage de CO₂ ne retire pas d'azote des sols).
// - v1.3.0 (2026-11-04): LAND_SINK.etat / poser — l'état d'un calcul gardé remis tel quel (progression au F5).
// Date: 2026-12-15
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.
// Logs:
// - v1.2.0: PAS DE GARDES (2026-10-10) : objets du module créés à leur chargement (plus de `x = x || {}`, plus d'état null à tester).
// ============================================================================

'use strict';

/**
 * Les trois stocks (kg CO₂) et le temps écoulé depuis le début de l'époque (années).
 * Hors DATA pour la même raison que les réservoirs océaniques : neuf endroits du modèle remettent
 * 📜🔺⚖️🌳🏭 à 0 sans connaître ce découpage. syncLandStocks() se recale sur ce total à chaque appel.
 */
var landStocksKg = { fert: 0, ndep: 0, regrow: 0 };
var landElapsedYears = 0;

/** Réaligne les stocks sur 📜🔺⚖️🌳🏭 (seule source de vérité du total stocké). */
function syncLandStocks(totalKg) {
    if (totalKg === 0) {   // total NUL seulement : un total négatif est une biosphère qui a rendu du CO₂
        landStocksKg = { fert: 0, ndep: 0, regrow: 0 };
        landElapsedYears = 0;          // nouvelle époque : la repousse héritée repart de son flux initial
        return;
    }
    var sum = landStocksKg.fert + landStocksKg.ndep + landStocksKg.regrow;
    if (sum === 0) { landStocksKg.fert = totalKg; return; }
    if (Math.abs(sum - totalKg) > 1e-9 * Math.abs(totalKg)) {
        var f = totalKg / sum;
        landStocksKg.fert *= f; landStocksKg.ndep *= f; landStocksKg.regrow *= f;
    }
}

/**
 * β effectif du couvert, pondéré par la structure d'âge.
 *
 * C'est le cœur du correctif. Les expériences FACE qui donnent β = 0,605 (Norby 2005) portaient sur
 * des peuplements de 10-20 ans, en pleine phase d'accumulation. Sur des forêts MATURES — EucFACE
 * (Jiang 2020) et Web-FACE (Körner 2005) — le CO₂ enrichi ne produit AUCUN gain de biomasse : le
 * carbone supplémentaire repart par la respiration du sol. Appliquer 0,605 à toute la forêt mondiale,
 * dont les deux tiers ne sont pas jeunes, sur-estime donc le puits. C'est le biais d'échelle connu
 * des FACE, et il disparaît dès qu'on sépare les deux populations.
 *
 * La fenêtre « jeune » est fixée à 30 ans : la NPP forestière culmine entre 10 et 40 ans puis
 * redescend (Tang 2014, généralisant Ryan 1997).
 */
function effectiveBeta() {
    var CS = window.CONFIG_COMPUTE.CARBON_SINKS;
    var f = CS.landYoungFraction0;
    return f * CS.landBetaYoung + (1 - f) * CS.landBetaMature;
}

/**
 * Un pas de stockage terrestre. Écrit 📜🔺⚖️🌳🏭 (total stocké), somme des trois mécanismes.
 *
 * @param {number} dtYears   durée du pas (années)
 * @param {number} C_mid     masse de CO₂ atmosphérique au milieu du pas (kg)
 * @param {number} C0        masse de CO₂ d'équilibre de l'époque (kg)
 * @param {number} emitStepKg CO₂ émis pendant ce pas (kg) — pilote le dépôt d'azote
 */
function advanceLandSinkStep(dtYears, C_mid, C0, emitStepKg) {
    var DATA = window.DATA;
    var CS = window.CONFIG_COMPUTE.CARBON_SINKS;
    var GTC_TO_KG_CO2 = 1e12 * window.CONST.M_CO2 / 0.012011;

    // 1. FERTILISATION CO₂ — ΔNPP = NPP0·β_eff·ln(C/C0), stock relaxant vers ΔNPP·τ.
    //    Seul des trois à dépendre du CO₂. ⚠️ DOMAINE : la loi en ln est mesurée autour du CO₂ d'aujourd'hui (FACE, 280–600 ppm) ;
    //    vers 0 ppm elle tend vers −∞. Une production nette ne descend pas sous zéro : ΔNPP ≥ −NPP0 (sans CO₂, plus de
    //    photosynthèse — sous le point de compensation des plantes en C₃, ≈ 40–50 ppm, Gerhart & Ward 2010, New Phytol. 188:674).
    var dNppKgPerYear = CS.landNpp0GtC * GTC_TO_KG_CO2 * Math.max(-1, effectiveBeta() * Math.log(C_mid / C0));
    var fertEq = dNppKgPerYear * CS.landTauYears;
    landStocksKg.fert = fertEq + (landStocksKg.fert - fertEq) * Math.exp(-dtYears / CS.landTauYears);

    // 2. DÉPÔT D'AZOTE — flux NET (il contient déjà ses pertes), donc on cumule sans relaxation.
    //    Indexé sur les émissions : l'azote réactif déposé est un co-produit de la combustion et de
    //    l'agriculture industrielle, il n'existe pas dans une époque sans activité humaine. Une
    //    injection volcanique de CO₂ ne dépose pas d'azote — d'où l'indexation plutôt qu'une constante.
    //    ⚠️ DOMAINE : la proportion vaut pour une émission POSITIVE (combustion, agriculture). Un scénario qui retire du CO₂ de
    //    l'air (émission négative) ne retire pas d'azote déposé : sans la part positive, le stock rendrait à l'air 6,6 % de ce
    //    qui est capté. Ce n'est pas un équilibre retiré (la règle n'a ni stock d'azote ni temps de retour) ; l'océan et la
    //    fertilisation, qui répondent à la concentration, jouent dans les deux sens.
    landStocksKg.ndep += CS.landNdepGtCPerGtCO2 * (Math.max(0, emitStepKg) / 1e12) * GTC_TO_KG_CO2;

    // 3. REPOUSSE FORESTIÈRE — flux hérité du XXᵉ siècle, décroissant à mesure que les peuplements
    //    se remplissent. Ne dépend ni du CO₂ ni de l'azote : c'est de la biomasse qui se reconstitue
    //    après des coupes passées. Indépendant par construction des deux termes ci-dessus.
    //    ⚠️ Ce terme est aujourd'hui une décroissance imposée. Quand le bouton 🪾 existera, il devra
    //    devenir la conséquence des coupes simulées : couper du mature remplit le pool jeune, qui
    //    reconstitue ensuite sa biomasse sur landRegrowthTauYears.
    landStocksKg.regrow += CS.landRegrowth0GtCPerYear * GTC_TO_KG_CO2
        * Math.exp(-landElapsedYears / CS.landRegrowthTauYears) * dtYears;

    landElapsedYears += dtYears;
    DATA['📜']['🔺⚖️🌳🏭'] = landStocksKg.fert + landStocksKg.ndep + landStocksKg.regrow;
}

/** Détail par mécanisme (kg CO₂) — diagnostic / affichage. */
function landStocks() {
    return { fert: landStocksKg.fert, ndep: landStocksKg.ndep, regrow: landStocksKg.regrow };
}

/** L'état du puits que garde la progression (CO2 static/ui/progression.js) : les trois stocks (kg CO₂) et les années
 *  écoulées, dont dépend la repousse. */
function etatLandSink() {
    return { stocks: landStocks(), ans: landElapsedYears };
}

/** L'état d'un calcul gardé remis tel quel : sans lui, syncLandStocks mettrait tout le total en fertilisation, et la
 *  repousse repartirait de son flux initial. */
function poserLandSink(e) {
    landStocksKg = { fert: e.stocks.fert, ndep: e.stocks.ndep, regrow: e.stocks.regrow };
    landElapsedYears = e.ans;
}

window.LAND_SINK = {};
window.LAND_SINK.etat = etatLandSink;
window.LAND_SINK.poser = poserLandSink;
window.LAND_SINK.syncLandStocks = syncLandStocks;
window.LAND_SINK.advanceLandSinkStep = advanceLandSinkStep;
window.LAND_SINK.effectiveBeta = effectiveBeta;
window.LAND_SINK.stocks = landStocks;
