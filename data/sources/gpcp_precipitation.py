# File: API_BILAN/data/sources/gpcp_precipitation.py
# Desc: Précipitation MESURÉE par latitude (data/gpcp_precipitation.js) depuis la climatologie mensuelle GPCP v2.3 1991–2020
#       (Adler et al. 2018, Atmosphere 9:138 ; NOAA PSL, precip.mon.ltm.1991-2020.nc, grille 2,5° × 2,5°) : somme de l'année
#       [mm/an = kg m⁻² an⁻¹] de chaque cellule, moyennée le long de chaque latitude sur la TERRE et sur la MER séparément.
#       Masque terre/mer : la carte de jour de l'onglet ISS (site/Pesquet/cartes/geoview.jpg, NASA GIBS Blue Marble Next
#       Generation, équirectangulaire −180…180°), lue à 0,5° : terre = pixel où le vert l'emporte sur le bleu, ou pixel clair
#       (glace posée) ; l'océan y est bleu nuit. Part de terre du globe obtenue : 0,299 (mesurée : 0,292). Part de terre d'une
#       cellule GPCP = moyenne de ses 25 pixels. Une latitude dont la terre (ou la mer) totalise moins de CELLULES_MIN cellule
#       n'a pas de mesure de cette surface : sa colonne y vaut la moyenne zonale.
#       Usage : python3 -I gpcp_precipitation.py <precip.mon.ltm.1991-2020.nc> <geoview.jpg> <sortie .js>  (ncdump, sips)
# Version 1.1.0
# Date: [November 28, 2026]
# Copyright 2026 DNAvatar.org - Arnaud Maignan
import sys, os, struct, subprocess, tempfile, json
import numpy as np

CELLULES_MIN = 1.0   # [cellules] terre (ou mer) minimale d'une latitude pour la mesurer : l'équivalent d'une cellule de 2,5° entière
T_MOYENNE_C = 14.4   # [°C] température moyenne de surface du globe sur la même période 1991–2020 (ERA5, Copernicus C3S) : le climat
                     # où la table est mesurée, lu par le moteur pour mettre P à l'échelle de la vapeur d'une autre époque
JOURS = np.array([31, 28.2425, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31])   # mois de l'année tropique (365,2425 j)

def lire(f, v):
    t = subprocess.run(['ncdump', '-v', v, '-p', '9', f], capture_output=True, text=True, check=True).stdout
    corps = t.split(v + ' =', 2)[-1].split(';')[0]
    return np.array([float(x) for x in corps.replace('\n', ' ').split(',')])

nc, carte, sortie = sys.argv[1], sys.argv[2], sys.argv[3]
lat, lon = lire(nc, 'lat'), lire(nc, 'lon')
P = lire(nc, 'precip').reshape(12, lat.size, lon.size)
assert lat.size == 72 and lon.size == 144 and np.all(np.diff(lat) > 0), 'grille GPCP 2,5° attendue, sud → nord'
an = np.tensordot(JOURS, P, axes=1)                                   # [mm/an] par cellule

# Carte → BMP 720 × 360 (0,5°), lignes de haut en bas.
with tempfile.TemporaryDirectory() as d:
    bmp = os.path.join(d, 'm.bmp')
    subprocess.run(['sips', '-s', 'format', 'bmp', '-z', '360', '720', carte, '--out', bmp], capture_output=True, check=True)
    b = open(bmp, 'rb').read()
off = struct.unpack('<I', b[10:14])[0]
w, h = struct.unpack('<ii', b[18:26])
assert (w, h) == (720, -360) and struct.unpack('<H', b[28:30])[0] == 24, (w, h)
ligne = (w * 3 + 3) // 4 * 4
px = np.frombuffer(b, dtype=np.uint8, offset=off, count=ligne * 360).reshape(360, ligne)[:, :w * 3].reshape(360, w, 3).astype(int)
bl, g, r = px[..., 0], px[..., 1], px[..., 2]
terre = (((g > bl + 2) & (r + g + bl > 45)) | (r + g + bl > 300)).astype(float)
cosl = np.cos(np.radians(90 - (np.arange(360) + 0.5) / 2))
print('part de terre du globe : %.3f' % ((terre.sum(axis=1) * cosl).sum() / (w * cosl.sum())), file=sys.stderr)

# Part de terre de chaque cellule GPCP (centre lat, lon ; 5 × 5 pixels).
f = np.zeros((lat.size, lon.size))
for j, la in enumerate(lat):
    y0 = int(round((90 - (la + 1.25)) * 2))
    for i, lo in enumerate(lon):
        x0 = int(round(((lo - 1.25 + 180) % 360) * 2))
        f[j, i] = terre[y0:y0 + 5, [(x0 + k) % w for k in range(5)]].mean()

lignes = []
for j, la in enumerate(lat):
    ft, zon = f[j].mean(), an[j].mean()
    pt = (an[j] * f[j]).sum() / f[j].sum() if f[j].sum() >= CELLULES_MIN else zon
    pm = (an[j] * (1 - f[j])).sum() / (1 - f[j]).sum() if (1 - f[j]).sum() >= CELLULES_MIN else zon
    lignes.append([round(float(la), 2), round(float(pt)), round(float(pm)), round(float(ft), 3)])
    print('%7.2f  terre %.2f  P_terre %5.0f  P_mer %5.0f  zonal %5.0f' % (la, ft, pt, pm, zon), file=sys.stderr)

js = """// File: API_BILAN/data/gpcp_precipitation.js
// Desc: Précipitation MESURÉE par latitude, GPCP v2.3, climatologie 1991–2020 (Adler et al. 2018, Atmosphere 9:138 ; NOAA PSL) :
//       par latitude φ [°] (centres de la grille de 2,5°, sud → nord), P sur la TERRE et P sur la MER [kg m⁻² an⁻¹], et la part
//       de terre de la latitude (masque : carte Blue Marble Next Generation de l'onglet ISS). Une latitude dont la terre (ou la mer)
//       totalise moins d'une cellule de 2,5° porte la moyenne zonale dans cette colonne. T_moyenne_C : température moyenne de
//       surface du globe sur la même période (ERA5, Copernicus C3S, 14,4 °C), le climat de la mesure. Lue par physics/calottes.js
//       (contexte.apport : neige des surfaces gelées).
//       Engendré par data/sources/gpcp_precipitation.py — ne pas éditer.
// Copyright 2026 DNAvatar.org - Arnaud Maignan
'use strict';
window.GPCP_PRECIPITATION = %s;
""" % (json.dumps({
    'periode': '1991-2020', 'T_moyenne_C': T_MOYENNE_C, 'colonnes': ['lat', 'terre', 'mer', 'partTerre'], 'lignes': lignes}, ensure_ascii=False))
open(sortie, 'w', encoding='utf-8').write(js)
