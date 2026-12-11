# File: API_BILAN/data/sources/isccp_h_2010_zonal.py
# Desc: Nuages ISCCP-H 2010 par bande de 10° (data/isccp_h_2010_zonal.js), conventions de isccp_h_2010.py (types 0–5 / 6–11 / 12–17,
#       classes τ 3,55 / 22,63, τ radiatif par réflectance deux-flux g = 0,85, liquide + glace), depuis les HGM « Basic » à angles
#       égaux (EA1, 1°, valeurs empaquetées scale_factor/add_offset), cellules pondérées par cos(lat).
#       v3 : types bas NaN d'une cellule mesurée (sol au-dessus de 680 hPa) comptés 0 (convention ISCCP) ; couples A > 0 & τ NaN
#       retirés de A et A·R ; échantillonnage déclaré (jour, mois à poids égaux) ; wp par niveau en DIAGNOSTIC (τ × r supposé, g/m²)
#       et rapport wp/τ calculé ici (plus de script de scratchpad) ; cldamt_irmarg = indicateur de détection, pas un σ ;
#       zones du moteur (opérateur de projection : hémisphères repliés, 0–30 / 30–60 / 60–90°, pondération par l'aire).
#       v4 : wp par niveau aussi dans zones_moteur (DIAGNOSTIC) ; année en 3e argument (2007 = jeu de choix, 2005–2015 = σ
#       interannuel de NUAGES_FIGES.md §4.3), 2010 par défaut ; sorties de 2010 inchangées sauf l'ajout de wp_diag aux zones.
#       Usage : python3 -I isccp_h_2010_zonal.py <dossier des 12 fichiers HGM EA1> <sortie .js> [année]  (lit avec ncdump)
# Copyright 2026 DNAvatar.org - Arnaud Maignan
# Date: [November 30, 2026] v4
import sys, os, glob, math, subprocess, json, re
import numpy as np

def attr(entete, v, a):
    return float(re.search(r'\b' + v + ':' + a + r' = (-?[0-9.eE+-]+)[sfb]? ;', entete).group(1))

def lire(f, v, entete):
    t = subprocess.run(['ncdump', '-v', v, f], capture_output=True, text=True, check=True).stdout
    corps = t.split(v + ' =', 2)[-1].split(';')[0]
    brut = np.array([np.nan if x.strip() == '_' else float(x) for x in corps.replace('\n', ' ').split(',')])
    return brut * attr(entete, v, 'scale_factor') + attr(entete, v, 'add_offset')

def lire_simple(f, v):
    t = subprocess.run(['ncdump', '-v', v, f], capture_output=True, text=True, check=True).stdout
    corps = t.split(v + ' =', 2)[-1].split(';')[0]
    return np.array([np.nan if x.strip() == '_' else float(x) for x in corps.replace('\n', ' ').split(',')])

G = 0.85
B = math.sqrt(3) * (1 - G)
R = lambda t: B * t / (2 + B * t)
inv = lambda r: 2 * r / (1 - r) / B

AN = sys.argv[3] if len(sys.argv) > 3 else '2010'
fichiers = sorted(glob.glob(os.path.join(sys.argv[1], '*.GLOBAL.' + AN + '.*.nc')))
assert len(fichiers) == 12, fichiers
lat = lire_simple(fichiers[0], 'lat')
assert lat.size == 180
W = np.repeat(np.cos(np.radians(lat))[:, None], 360, axis=1)    # poids des cellules (lat, lon)
BANDE = ((lat + 90) // 10).astype(int)                          # 0 = −90..−80 … 17 = 80..90
NB = 18
NIV = {'L': 0, 'M': 6, 'H': 12}
somA = np.full((12, NB, 18), np.nan); somAR = np.full((12, NB, 18), np.nan); somAW = np.full((12, NB, 18), np.nan)
somAWmer = np.full((12, NB, 18), np.nan); somAmer = np.full((12, NB, 18), np.nan)
somAWter = np.full((12, NB, 18), np.nan); somAter = np.full((12, NB, 18), np.nan)
marg = np.full((12, NB), np.nan)
couv = np.zeros((12, NB))                                         # part de la bande (en aire) mesurée de jour ce mois
gA = np.zeros(18); gAR = np.zeros(18); gAT60 = np.zeros(18); gAW60 = np.zeros(18)   # gAT60/gAW60 : Σ A·τ et Σ A·wp, |lat| ≤ 60°
DOM60 = (np.abs(lat) <= 60)[:, None] * np.ones((1, 360), bool)
                            # contrôle : moyenne globale mensuelle des cellules mesurées
comptes = {'bas_NaN_releve_0': [], 'A_pos_tau_NaN': [], 'cellules_mesurees': []}
for m, f in enumerate(fichiers):
    entete = subprocess.run(['ncdump', '-h', f], capture_output=True, text=True, check=True).stdout
    A = lire(f, 'cldamt_types', entete).reshape(18, 180, 360) * 0.01      # pourcent → fraction
    T = lire(f, 'tau_types', entete).reshape(18, 180, 360)
    WPt = lire(f, 'wp_types', entete).reshape(18, 180, 360)               # attribut « cm », valeurs en g/m² (τ × r supposé)
    MG = lire(f, 'cldamt_irmarg', entete).reshape(180, 360) * 0.01
    TERRE = lire_simple(f, 'eqland').reshape(180, 360)                    # % de terre de la cellule
    mes = ~np.isnan(A).all(0)                                             # cellule mesurée de jour (au moins un type VIS/IR)
    comptes['cellules_mesurees'].append(int(mes.sum()))
    # Sol au-dessus de 680 hPa (Tibet, Antarctique) : aucun sommet bas possible → quantité 0 (convention ISCCP), pas « absent ».
    comptes['bas_NaN_releve_0'].append(int((np.isnan(A[0:6]).all(0) & mes).sum()))
    A = np.where(np.isnan(A) & mes[None], 0.0, A)
    sansTau = (A > 0) & np.isnan(T)                                       # quantité sans τ : retirée de A et de A·R
    comptes['A_pos_tau_NaN'].append(int(sansTau.sum()))
    A = np.where(sansTau, 0.0, A)
    Wok = W * mes
    for b in range(NB):
        sel = BANDE == b
        couv[m, b] = Wok[sel].sum() / W[sel].sum()
        mg = MG[sel]; wg = W[sel]; okm = ~np.isnan(mg)
        if okm.any(): marg[m, b] = (wg[okm] * mg[okm]).sum() / wg[okm].sum()
    mer = mes & (TERRE == 0); ter = mes & (TERRE == 100)
    for k in range(18):
        a = np.where(mes, A[k], 0)
        ra = np.where(a > 0, a * R(np.where(a > 0, T[k], 0)), 0)
        wa = np.where(a > 0, a * np.where(np.isnan(WPt[k]), 0, WPt[k]), 0)
        WA = W * a; WR = W * ra; WW = W * wa
        gAT60[k] += (W * np.where(a > 0, a * np.where(np.isnan(T[k]), 0, T[k]), 0))[DOM60].sum()
        gAW60[k] += WW[DOM60].sum()
        gA[k] += WA.sum() / Wok.sum(); gAR[k] += WR.sum() / Wok.sum()
        for b in range(NB):
            sel = BANDE == b
            wok = Wok[sel].sum()
            if wok > 0:                                           # nuit polaire : aucune cellule mesurée → mois absent
                somA[m, b, k] = WA[sel].sum() / wok
                somAR[m, b, k] = WR[sel].sum() / wok
                somAW[m, b, k] = WW[sel].sum() / wok
                for msk, sa, sw in ((mer, somAmer, somAWmer), (ter, somAter, somAWter)):
                    d = (W * msk)[sel].sum()
                    if d > 0:
                        sa[m, b, k] = (WA * msk)[sel].sum() / d
                        sw[m, b, k] = (WW * msk)[sel].sum() / d

def wp_niveau(sA, sW, k0):
    """wp moyen (g/m²) pondéré par la quantité : liquide (k0..k0+2), glace (k0+3..k0+5), tout."""
    liq = slice(k0, k0 + 3); gla = slice(k0 + 3, k0 + 6); tout = slice(k0, k0 + 6)
    q = lambda s: round(float(np.sum(sW[s]) / np.sum(sA[s])), 1) if np.sum(sA[s]) > 0 else None
    return {'liq': q(liq), 'glace': q(gla), 'tout': q(tout)}

def bloc(sA, sR, sW=None):
    sortie = {'niveaux': {}}
    aT = rT = 0
    for niv, k0 in NIV.items():
        classes = []; aN = rN = 0
        for c in range(3):
            a = sA[k0 + c] + sA[k0 + 3 + c]
            r = sR[k0 + c] + sR[k0 + 3 + c]
            classes.append({'a': round(a, 4), 'tau': round(inv(r / a), 2) if a > 0 else None})
            aN += a; rN += r
        sortie['niveaux'][niv] = {'a': round(aN, 4), 'tau': round(inv(rN / aN), 2) if aN > 0 else None, 'classes': classes}
        if sW is not None: sortie['niveaux'][niv]['wp_diag'] = wp_niveau(sA, sW, k0)
        aT += aN; rT += rN
    sortie['total'] = {'a': round(aT, 4), 'tau': round(inv(rT / aT), 2)}
    return sortie, aT

bandes = []
moyA = np.nanmean(somA, axis=0); moyR = np.nanmean(somAR, axis=0); moyW = np.nanmean(somAW, axis=0)   # moyenne des mois MESURÉS
moyAmer = np.nanmean(somAmer, axis=0); moyWmer = np.nanmean(somAWmer, axis=0)
moyAter = np.nanmean(somAter, axis=0); moyWter = np.nanmean(somAWter, axis=0)
for b in range(NB):
    s, _ = bloc(moyA[b], moyR[b], moyW[b])
    s['lat'] = [-90 + 10 * b, -80 + 10 * b]
    s['mois_mesures'] = int((couv[:, b] > 0).sum())
    s['couverture'] = [round(float(c), 3) for c in couv[:, b]]
    s['irmarg'] = round(float(np.nanmean(marg[:, b])), 4)
    s['wp_bas_liq_diag'] = {'mer': wp_niveau(moyAmer[b], moyWmer[b], 0)['liq'] if not np.isnan(moyAmer[b]).all() else None,
                            'terre': wp_niveau(moyAter[b], moyWter[b], 0)['liq'] if not np.isnan(moyAter[b]).all() else None}
    s['mois'] = {niv: [None if np.isnan(somA[m, b, k0]) else round(float(somA[m, b, k0:k0 + 6].sum()), 4) for m in range(12)] for niv, k0 in NIV.items()}
    bandes.append(s)
# Contrôle : moyenne globale pondérée par l'aire des bandes (sin φ2 − sin φ1), moyenne des mois mesurés de chaque bande
aire = np.array([math.sin(math.radians(-80 + 10 * b)) - math.sin(math.radians(-90 + 10 * b)) for b in range(NB)]) / 2
glob_s, _ = bloc(np.tensordot(aire, moyA, 1), np.tensordot(aire, moyR, 1), np.tensordot(aire, moyW, 1))
# Même chose à la façon de isccp_h_2010.py (cellules mesurées chaque mois, puis moyenne des 12 mois) : diffère par la nuit polaire
glob_m, _ = bloc(gA / 12, gAR / 12)
# |lat| ≤ 60° seulement (12 mois mesurés partout) : domaine des tests par bande
dom = [b for b in range(NB) if -60 <= -90 + 10 * b and -80 + 10 * b <= 60]
ad = aire[dom] / aire[dom].sum()
glob_60, _ = bloc(np.tensordot(ad, moyA[dom], 1), np.tensordot(ad, moyR[dom], 1), np.tensordot(ad, moyW[dom], 1))
irmarg_g = float(np.dot(aire, [bandes[b]['irmarg'] for b in range(NB)]))
# Rapport wp/τ (g/m² par unité de τ linéaire), |lat| ≤ 60°, 12 mois : montre que wp = τ × r supposé (≈ (2/3) ρ_w r_e).
wp_tau = {}
for niv, k0 in NIV.items():
    for ph, sl in (('liq', slice(k0, k0 + 3)), ('glace', slice(k0 + 3, k0 + 6))):
        wp_tau[niv + '_' + ph] = [round(float(gAW60[k] / gAT60[k]), 2) if gAT60[k] > 0 else None for k in range(18)[sl]]
# Opérateur de projection observation → moteur : le moteur a 3 zones (tropiques 0–30°, moyennes latitudes 30–60°, pôles 60–90°),
# une atmosphère par zone pour les deux hémisphères (physics/meridien.js) : on replie les hémisphères et on agrège les bandes de la
# zone par leur aire. pol : jour seulement (nuit polaire absente), DIAGNOSTIC.
ZONES_M = {'trop': (0, 30), 'mid': (30, 60), 'pol': (60, 90)}
zones = {}
for cle, (z0, z1) in ZONES_M.items():
    sel = [b for b in range(NB) if z0 <= abs(-85 + 10 * b) <= z1]
    az = aire[sel] / aire[sel].sum()
    zs, _ = bloc(np.tensordot(az, moyA[sel], 1), np.tensordot(az, moyR[sel], 1), np.tensordot(az, moyW[sel], 1))
    zs['HM'] = round(zs['niveaux']['H']['a'] + zs['niveaux']['M']['a'], 4)
    for h, cond in (('N', lambda b: -85 + 10 * b > 0), ('S', lambda b: -85 + 10 * b < 0)):
        sh = [b for b in sel if cond(b)]; ah = aire[sh] / aire[sh].sum()
        zs['hemi_' + h] = {niv: round(float(np.dot(ah, [moyA[b][k0:k0 + 6].sum() for b in sh])), 4) for niv, k0 in NIV.items()}
    zs['lat'] = [z0, z1]
    zones[cle] = zs
sortie = {'classes_tau': [3.55, 22.63], 'bandes': bandes, 'controle_global': glob_s, 'controle_global_mensuel': glob_m,
          'moyenne_60S_60N': glob_60, 'irmarg_global': round(irmarg_g, 4), 'zones_moteur': zones,
          'wp_sur_tau_diag': wp_tau, 'comptes_par_mois': comptes}

entete = """// File: API_BILAN/data/isccp_h_""" + AN + """_zonal.js
// Desc: Nuages VUS D'EN HAUT, Terre """ + AN + """, ISCCP-H : quantité DÉTECTÉE par seuil de radiance, τ INVERSÉ (plan-parallèle,
//       rayon supposé), pas mesuré (moyennes mensuelles HGM « Basic » EA1, NOAA NCEI ; Young et al.
//       2018, ESSD 10:583), PAR BANDE DE 10° (bandes[0] = −90..−80 … bandes[17] = 80..90, cellules pondérées par cos(lat)) :
//       par niveau de sommet L (> 680 hPa), M (440–680), H (< 440) et classe de τ visible (≤ 3,55 ; ≤ 22,63 ; > 22,63),
//       quantité vue d'en haut `a` (moyenne annuelle) et τ moyen RADIATIF `tau` (liquide + glace) ; `mois` = quantité par niveau,
//       janvier → décembre (null = nuit polaire, aucune mesure VIS).
//       ÉCHANTILLONNAGE : jour seulement (types VIS/IR) ; cellule « mesurée » = au moins un des 18 types renseigné ; moyenne
//       annuelle = moyenne à poids égaux des mois mesurés (sans pondération par l'insolation ni par la couverture du mois) ;
//       `couverture` = part de l'aire de la bande mesurée chaque mois. |lat| ≤ 60° : 12 mois mesurés partout.
//       CONVENTIONS : types bas NaN dans une cellule mesurée (sol au-dessus de 680 hPa : Tibet, Antarctique) = 0 ; couples
//       quantité > 0 et τ absent (~1e-4 des couples) retirés de la quantité et de A·R.
//       `wp_diag` (g/m², liquide / glace / tout, pondéré par la quantité) : DIAGNOSTIC SEUL. ISCCP-H le définit comme « linear
//       average of optical thickness times particle radius » : τ × rayon SUPPOSÉ par ISCCP, pas une mesure d'eau ; l'attribut
//       d'unité dit « cm », les valeurs sont des g/m². Interdit comme source d'eau du moteur (NUAGES_FIGES.md §1.3).
//       `wp_bas_liq_diag` : même grandeur, bas liquides, cellules 100 % mer / 100 % terre (eqland). `wp_sur_tau_diag` : Σ A·wp / Σ A·τ
//       par type (|lat| ≤ 60°, 12 mois), g/m² par unité de τ : ≈ constant par phase, donc wp = τ × rayon supposé.
//       `irmarg` = cldamt_irmarg, fraction : « Average cloud amount for clouds marginally detected by IR threshold regardless of
//       VIS threshold » (long_name « Cloud amount uncertainty (using IR data) ») — quantité de nuages À LA LIMITE du seuil IR, un
//       INDICATEUR de l'incertitude de détection, pas un σ ; décompressée (×0,1 + 50) elle est ≥ 0 (valid_min −500 brut = 0 %).
//       `zones_moteur` : OPÉRATEUR DE PROJECTION vers les zones du moteur (tropiques 0–30°, moyennes latitudes 30–60°, pôles 60–90°,
//       hémisphères repliés, bandes pondérées par l'aire), avec `wp_diag` par niveau (diagnostic, comme ci-dessus) ; `HM` = H + M ; `hemi_N` / `hemi_S` = quantités par hémisphère (diagnostic
//       de l'asymétrie que le moteur ne représente pas) ; pol = jour seulement, diagnostic.
//       `controle_global` = moyenne des bandes pondérée par leur aire ; `controle_global_mensuel` = cellules mesurées de chaque
//       mois puis moyenne des 12 mois, comme isccp_h_2010.js : l'écart entre les deux = l'échantillonnage de la nuit polaire.
//       `moyenne_60S_60N` = domaine des tests par bande.
//       Engendré par data/sources/isccp_h_2010_zonal.py — ne pas éditer.
//       ⚠️ ISCCP : la correction de transmission (TAUCOR, ATBD éq. 17) REMONTE les nuages minces ; un cirrus mince sur un nuage
//       plus épais reçoit le τ de toute la colonne et est placé trop bas (multicouche, ATBD p. 95) ; τ passif biaisé aux grands angles.
// Copyright 2026 DNAvatar.org - Arnaud Maignan
'use strict';
window.ISCCP_H_""" + AN + """_ZONAL = """
open(sys.argv[2], 'w', encoding='utf-8').write(entete + json.dumps(sortie, ensure_ascii=False) + ';\n')
print('bande      a     aL     aM     aH    tL    tM    tH   wpL_liq wpM_liq wpH_gla  mer  terre irmarg')
for s in bandes:
    n = s['niveaux']
    print('%4d..%-4d %.4f %.4f %.4f %.4f %5s %5s %5s %7s %7s %7s %5s %5s %.3f' % (s['lat'][0], s['lat'][1], s['total']['a'], n['L']['a'], n['M']['a'], n['H']['a'],
          n['L']['tau'], n['M']['tau'], n['H']['tau'], n['L']['wp_diag']['liq'], n['M']['wp_diag']['liq'], n['H']['wp_diag']['glace'],
          s['wp_bas_liq_diag']['mer'], s['wp_bas_liq_diag']['terre'], s['irmarg']))
print('GLOBAL bandes x aire', json.dumps(glob_s, ensure_ascii=False))
print('GLOBAL mensuel       ', json.dumps(glob_m, ensure_ascii=False))
print('60S-60N              ', json.dumps(glob_60, ensure_ascii=False))
print('irmarg global', irmarg_g)
print('comptes', comptes)
print('wp/tau', json.dumps(wp_tau))
for c, z in zones.items(): print(c, {n: z['niveaux'][n]['a'] for n in 'LMH'}, 'HM', z['HM'], 'tau', {n: z['niveaux'][n]['tau'] for n in 'LMH'}, z['hemi_N'], z['hemi_S'])
