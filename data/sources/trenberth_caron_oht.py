# File: API_BILAN/data/sources/trenberth_caron_oht.py
# Desc: Transport de chaleur OCÉANIQUE vers le pôle par latitude (data/trenberth_caron_oht.js) depuis Trenberth & Caron 2001
#       (J. Climate 14:3433, doi:10.1175/1520-0442(2001)014<3433:EOMAAO>2.0.CO;2 ; fichier mht_TrenberthCaron.NoAtm_20180710.nc,
#       observations E3SM / MPAS-Analysis) : océan = résidu du bilan de l'atmosphère (réanalyses NCEP–NCAR et ECMWF, février 1985 –
#       avril 1989, sommet de l'atmosphère ERBE), ajusté aux contraintes physiques. Table SYMÉTRIQUE : à chaque |φ| mesurée dans les
#       deux hémisphères, moyenne des quatre valeurs vers le pôle (NCEP et ECMWF, nord F(φ) et sud −F(−φ)) [PW], et l'erreur
#       déclarée du fichier (la même pour les deux réanalyses), moyenne des deux hémisphères.
#       Usage : python3 -I trenberth_caron_oht.py <mht_TrenberthCaron.NoAtm_20180710.nc> <sortie .js>  (ncdump)
# Version 1.0.0
# Date: [November 29, 2026]
# Copyright 2026 DNAvatar.org - Arnaud Maignan
import sys, subprocess, json

def lire(f, v):
    t = subprocess.run(['ncdump', '-v', v, '-p', '9', f], capture_output=True, text=True, check=True).stdout
    corps = t.split(v + ' =', 2)[-1].split(';')[0]
    return [None if x.strip() == '_' else float(x) for x in corps.replace('\n', ' ').split(',')]

nc, sortie = sys.argv[1], sys.argv[2]
lat = lire(nc, 'LATITUDE')
ncep, ecmwf, err = lire(nc, 'GLOBALNCEP_ADJUSTED'), lire(nc, 'GLOBALECMWF_ADJUSTED'), lire(nc, 'GLOBALNCEP_ERR')
assert lire(nc, 'GLOBALECMWF_ERR') == err, 'erreurs NCEP et ECMWF différentes'
indice = {round(l, 2): i for i, l in enumerate(lat)}
lignes = []
for l in sorted(set(abs(round(x, 2)) for x in lat)):
    n, s = indice[l], indice[-l]
    if None in (ncep[n], ecmwf[n], ncep[s], ecmwf[s]):
        continue                                        # pas mesurée dans les deux hémisphères
    F = (ncep[n] + ecmwf[n] - ncep[s] - ecmwf[s]) / 4
    lignes.append([l, round(F, 4), round((err[n] + err[s]) / 2, 4)])
    print('%6.2f  F %.3f PW  (N %.2f %.2f  S %.2f %.2f)  ± %.2f' % (l, F, ncep[n], ecmwf[n], -ncep[s], -ecmwf[s], lignes[-1][2]), file=sys.stderr)

js = """// File: API_BILAN/data/trenberth_caron_oht.js
// Desc: Transport de chaleur OCÉANIQUE vers le pôle MESURÉ, Trenberth & Caron 2001 (J. Climate 14:3433) : résidu du bilan de
//       l'atmosphère sous ERBE (réanalyses NCEP–NCAR et ECMWF, 1985–1989), table symétrique en |φ| [°] : moyenne des deux réanalyses
//       et des deux hémisphères [PW], erreur déclarée [PW]. Seules les latitudes mesurées dans les deux hémisphères (jusqu'à 65,6°).
//       Lue par physics/meridien.js (profilHumide : convergence océanique prescrite).
//       Engendré par data/sources/trenberth_caron_oht.py — ne pas éditer.
// Copyright 2026 DNAvatar.org - Arnaud Maignan
'use strict';
window.TRENBERTH_CARON_OHT = %s;
""" % json.dumps({'periode': '1985-02/1989-04', 'colonnes': ['lat', 'PW', 'erreur_PW'], 'lignes': lignes}, ensure_ascii=False)
open(sortie, 'w', encoding='utf-8').write(js)
