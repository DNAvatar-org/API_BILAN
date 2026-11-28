// File: API_BILAN/doc/js/donnees_trace.js
// Desc: Socle des graphiques de doc/equation.html : chaque carte qui n'est pas de la physique de base reçoit une figure des données
//       qui la fondent ou la contrôlent (loi du moteur, mesures, contrôles 🎯, écart déclaré). SVG (net à toute taille, couleurs
//       par variables CSS : clair, sombre, téléphone), légende et tableau des valeurs en HTML. Les familles (donnees_*.js)
//       enregistrent leurs figures par TRACE.carte(id, fabrique) ; donnees_poser.js les pose, en dernier.
// Version 1.0.0
// Date: [November 28, 2026]
// Copyright 2026 DNAvatar.org - Arnaud Maignan
// Licensed under Apache License 2.0 with Commons Clause.

'use strict';

window.TRACE = (function () {
    const NS = 'http://www.w3.org/2000/svg';
    const L = 320;                                   // largeur du viewBox ; hauteur par panneau
    const FABRIQUES = [];

    /** Nombre en français, n chiffres significatifs au plus. */
    const fr = (v, n) => Number(v).toLocaleString('fr-FR', { maximumSignificantDigits: n || 4 });

    function el(nom, attrs, parent) {
        const e = document.createElementNS(NS, nom);
        for (const k in attrs) e.setAttribute(k, attrs[k]);
        if (parent) parent.appendChild(e);
        return e;
    }
    function titreSvg(e, t) { el('title', {}, e).textContent = t; }

    /** Échelle d'un axe : { min, max, log } → fonction valeur → pixel entre p0 et p1. */
    function echelle(ax, p0, p1) {
        if (ax.log) {
            const a = Math.log10(ax.min), b = Math.log10(ax.max);
            return (v) => p0 + (Math.log10(v) - a) / (b - a) * (p1 - p0);
        }
        return (v) => p0 + (v - ax.min) / (ax.max - ax.min) * (p1 - p0);
    }
    /** Graduations : décades en log, pas « rond » (1, 2, 5 × 10ⁿ) sinon ; ax.ticks les impose. */
    function graduations(ax, n) {
        if (ax.ticks) return ax.ticks;
        if (ax.log) {
            const t = [];
            for (let e = Math.ceil(Math.log10(ax.min) - 1e-9); e <= Math.floor(Math.log10(ax.max) + 1e-9); e++) t.push(Math.pow(10, e));
            return t;
        }
        const lo = Math.min(ax.min, ax.max), hi = Math.max(ax.min, ax.max);   // un axe peut être inversé (min > max)
        const brut = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log10(brut)));
        const pas = [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= brut);
        const t = [];
        for (let v = Math.ceil(lo / pas - 1e-9) * pas; v <= hi + pas * 1e-9; v += pas) t.push(Math.abs(v) < pas * 1e-9 ? 0 : v);
        return t;
    }
    function fmtGrad(ax, v) {
        if (ax.fmt) return ax.fmt(v);
        if (ax.log && (v >= 1e4 || v < 1e-2)) return '10' + exposant(Math.round(Math.log10(v)));
        const a = Math.abs(v);
        if (v !== 0 && (a >= 1e5 || a < 1e-3)) {                     // grands et petits nombres : m·10ⁿ, sinon les graduations se chevauchent
            const e = Math.floor(Math.log10(a)), mant = v / Math.pow(10, e);
            return (Math.abs(mant - 1) < 1e-9 ? '' : fr(mant, 2) + '·') + '10' + exposant(e);
        }
        return fr(v, 3);
    }
    function exposant(n) {
        const s = '⁰¹²³⁴⁵⁶⁷⁸⁹';
        return (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map((c) => s[+c]).join('');
    }

    /** Un panneau : { x, y, series, hauteur, titre }. Axe catégoriel : y.cats (liste de libellés, de haut en bas). */
    function panneau(p) {
        const H = p.hauteur || (p.y.cats ? 34 + 26 * p.y.cats.length : 210);
        const cats = p.y.cats;
        const mg = cats ? Math.min(150, 12 + 6.2 * Math.max.apply(null, cats.map((c) => c.length))) : 50;
        const m = { g: mg, d: 12, h: 10, b: 38 };
        const svg = el('svg', { viewBox: '0 0 ' + L + ' ' + H, role: 'img', class: 'trace' });
        titreSvg(svg, p.titre || p.x.titre);
        const X = echelle(p.x, m.g, L - m.d);
        const Y = cats ? ((i) => m.h + (i + 0.5) * (H - m.h - m.b) / cats.length) : echelle(p.y, H - m.b, m.h);
        // Grille et axes
        const g = el('g', { class: 'axes' }, svg);
        for (const v of graduations(p.x, 5)) {
            const x = X(v);
            el('line', { x1: x, x2: x, y1: m.h, y2: H - m.b, class: 'grille' }, g);
            el('text', { x: x, y: H - m.b + 14, 'text-anchor': 'middle', class: 'grad' }, g).textContent = fmtGrad(p.x, v);
        }
        if (cats) {
            cats.forEach((c, i) => {
                el('line', { x1: m.g, x2: L - m.d, y1: Y(i), y2: Y(i), class: 'grille' }, g);
                el('text', { x: m.g - 5, y: Y(i) + 4, 'text-anchor': 'end', class: 'grad' }, g).textContent = c;
            });
        } else {
            for (const v of graduations(p.y, 4)) {
                const y = Y(v);
                el('line', { x1: m.g, x2: L - m.d, y1: y, y2: y, class: 'grille' }, g);
                el('text', { x: m.g - 4, y: y + 4, 'text-anchor': 'end', class: 'grad' }, g).textContent = fmtGrad(p.y, v);
            }
            if (p.y.titre) el('text', { x: 10, y: (m.h + H - m.b) / 2, transform: 'rotate(-90 10 ' + (m.h + H - m.b) / 2 + ')',
                'text-anchor': 'middle', class: 'titre-axe' }, g).textContent = p.y.titre;
        }
        el('rect', { x: m.g, y: m.h, width: L - m.d - m.g, height: H - m.b - m.h, class: 'cadre' }, g);
        el('text', { x: (m.g + L - m.d) / 2, y: H - 6, 'text-anchor': 'middle', class: 'titre-axe' }, g).textContent = p.x.titre;
        // Séries, dans l'ordre (la dernière dessus)
        const clip = 'c' + Math.random().toString(36).slice(2);
        el('rect', { x: m.g, y: m.h, width: L - m.d - m.g, height: H - m.b - m.h }, el('clipPath', { id: clip }, svg));
        const zone = el('g', { 'clip-path': 'url(#' + clip + ')' }, svg);
        const marques = el('g', {}, svg);
        for (const s of p.series) dessiner(s, X, Y, zone, marques, m, H, cats);
        return svg;
    }

    const chemin = (pts, X, Y) => pts.filter((q) => isFinite(q[1])).map((q, i) => (i ? 'L' : 'M') + X(q[0]).toFixed(2) + ' ' + Y(q[1]).toFixed(2)).join('');

    function dessiner(s, X, Y, zone, marques, m, H, cats) {
        const c = 'c' + s.c;
        if (s.type === 'ligne') {
            el('path', { d: chemin(s.pts, X, Y), class: 'ligne ' + c + (s.tirets ? ' tirets' : '') }, zone);
        } else if (s.type === 'aire') {
            const d = chemin(s.haut, X, Y) + chemin(s.bas.slice().reverse(), X, Y).replace(/^M/, 'L') + 'Z';
            el('path', { d: d, class: 'aire ' + c }, zone);
        } else if (s.type === 'bandeX' || s.type === 'bandeY') {
            const r = s.type === 'bandeX'
                ? { x: X(s.de), y: m.h, width: X(s.a) - X(s.de), height: H - m.b - m.h }
                : { x: m.g, y: Y(s.a), width: L - m.d - m.g, height: Y(s.de) - Y(s.a) };
            titreSvg(el('rect', Object.assign(r, { class: 'aire ' + c }), zone), s.nom);
        } else if (s.type === 'vlignes' || s.type === 'hlignes') {
            for (const q of s.pts) {
                const a = s.type === 'vlignes'
                    ? { x1: X(q.v), x2: X(q.v), y1: m.h, y2: H - m.b } : { x1: m.g, x2: L - m.d, y1: Y(q.v), y2: Y(q.v) };
                titreSvg(el('line', Object.assign(a, { class: 'ligne ' + c + ' tirets' }), zone), q.t || s.nom);
            }
        } else if (s.type === 'points') {
            for (const q of s.pts) {
                const g = el('g', { class: 'marque ' + c }, marques);
                const x = X(q.x), y = cats ? Y(q.y) + (s.decal || 0) : Y(q.y);
                if (q.ex) el('line', { x1: X(q.ex[0]), x2: X(q.ex[1]), y1: y, y2: y, class: 'barre-err' }, g);
                if (q.ey) el('line', { x1: x, x2: x, y1: Y(q.ey[0]), y2: Y(q.ey[1]), class: 'barre-err' }, g);
                if (s.forme === 'carre') el('rect', { x: x - 3.5, y: y - 3.5, width: 7, height: 7, rx: 1 }, g);
                else if (s.forme === 'losange') el('path', { d: 'M' + x + ' ' + (y - 4.5) + 'l4.5 4.5l-4.5 4.5l-4.5-4.5z' }, g);
                else el('circle', { cx: x, cy: y, r: 3.6 }, g);
                el('circle', { cx: x, cy: y, r: 9, class: 'cible' }, g);
                titreSvg(g, (s.nom ? s.nom + ' — ' : '') + q.t);
                if (q.etiq) {                                         // étiquette directe : au-dessus à droite, ou q.cote 'g' (gauche) / 'b' (dessous)
                    const g = q.cote === 'g', b = q.cote === 'b';
                    el('text', { x: g ? x - 6 : x + 6, y: b ? y + 13 : y - 5, 'text-anchor': g ? 'end' : 'start', class: 'etiq' }, marques).textContent = q.etiq;
                }
            }
        } else if (s.type === 'intervalles') {
            for (const q of s.pts) {
                const y = Y(q.y) + (s.decal || 0);
                const g = el('g', { class: 'marque ' + c }, marques);
                el('rect', { x: X(q.de), y: y - 4, width: Math.max(2, X(q.a) - X(q.de)), height: 8, rx: 4, class: 'intervalle' }, g);
                el('rect', { x: X(q.de), y: y - 9, width: Math.max(2, X(q.a) - X(q.de)), height: 18, class: 'cible' }, g);
                titreSvg(g, (s.nom ? s.nom + ' — ' : '') + q.t);
            }
        } else if (s.type === 'barres') {
            for (const q of s.pts) {
                const y = Y(q.y) + (s.decal || 0), x0 = X(s.base || 0), x1 = X(q.x);
                const g = el('g', { class: 'marque ' + c }, marques);
                el('rect', { x: Math.min(x0, x1), y: y - 4, width: Math.abs(x1 - x0), height: 8, rx: 2, class: 'barre' }, g);
                titreSvg(g, (s.nom ? s.nom + ' — ' : '') + q.t);
            }
        } else if (s.type === 'textes') {
            for (const q of s.pts) el('text', { x: X(q.x), y: Y(q.y), 'text-anchor': q.ancre || 'start', class: 'etiq' }, marques).textContent = q.t;
        } else throw new Error('[TRACE] série inconnue : ' + s.type);
    }

    /** Légende HTML : nom + échantillon (trait, aplat ou marque) de chaque série nommée. */
    function legende(series) {
        const ul = document.createElement('ul');
        ul.className = 'legende-fig';
        const vus = {};
        for (const s of series) {
            if (!s.nom || vus[s.nom + s.c]) continue;
            vus[s.nom + s.c] = true;
            const li = document.createElement('li');
            const forme = { ligne: s.tirets ? 'trait tirets' : 'trait', vlignes: 'trait tirets', hlignes: 'trait tirets', aire: 'aplat',
                bandeX: 'aplat', bandeY: 'aplat', intervalles: 'aplat plein', barres: 'aplat plein' }[s.type] || ('marque ' + (s.forme || 'rond'));
            li.innerHTML = '<span class="ech ' + forme + ' c' + s.c + '"></span>';
            li.appendChild(document.createTextNode(s.nom));
            ul.appendChild(li);
        }
        return ul;
    }

    /** Tableau des valeurs ponctuelles (mesures, contrôles, modèle), replié : la lecture sans couleur. */
    function tableau(panneaux) {
        const lignes = [];
        for (const p of panneaux) for (const s of p.series) {
            if (s.type === 'points' || s.type === 'intervalles' || s.type === 'barres' || s.type === 'vlignes' || s.type === 'hlignes')
                for (const q of s.pts) if (q.t) lignes.push([s.nom || '', q.t]);
        }
        if (!lignes.length) return null;
        const d = document.createElement('details');
        d.innerHTML = '<summary>Valeurs</summary>';
        const t = document.createElement('table');
        for (const l of lignes) {
            const tr = t.insertRow();
            tr.insertCell().textContent = l[0];
            tr.insertCell().textContent = l[1];
        }
        d.appendChild(t);
        return d;
    }

    /** Pose la figure { titre, panneaux, legende } dans la carte : avant la ligne des sources, sinon avant celle du code. */
    function poser(id, f) {
        const carte = document.getElementById(id);
        const fig = document.createElement('figure');
        fig.className = 'donnees';
        const h = document.createElement('div');
        h.className = 'titre-fig';
        h.textContent = '📈 ' + f.titre;
        fig.appendChild(h);
        for (const p of f.panneaux) {
            if (p.titre) {
                const t = document.createElement('div');
                t.className = 'sous-titre-fig';
                t.textContent = p.titre;
                fig.appendChild(t);
            }
            fig.appendChild(panneau(p));
            fig.appendChild(legende(p.series));
        }
        const cap = document.createElement('figcaption');
        cap.innerHTML = f.legende;
        fig.appendChild(cap);
        const tab = tableau(f.panneaux);
        if (tab) fig.appendChild(tab);
        carte.insertBefore(fig, carte.querySelector('.src') || carte.querySelector('.code'));
    }

    /** Échantillonne fn sur [a, b] (n points, en log si log). */
    function courbe(fn, a, b, n, log) {
        const pts = [];
        for (let i = 0; i <= n; i++) {
            const x = log ? a * Math.pow(b / a, i / n) : a + (b - a) * i / n;
            pts.push([x, fn(x)]);
        }
        return pts;
    }

    return {
        fr: fr,
        courbe: courbe,
        /** Enregistre la fabrique de la figure d'une carte (appelée par poserTout, quand les données du moteur sont chargées). */
        carte: (id, fabrique) => FABRIQUES.push([id, fabrique]),
        poserTout: () => { for (const [id, fab] of FABRIQUES) poser(id, fab()); },
        nombre: () => FABRIQUES.length
    };
})();
