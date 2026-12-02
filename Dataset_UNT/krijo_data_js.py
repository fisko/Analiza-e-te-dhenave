"""Bashkon tabelat CSV në një tabelë të sheshtë (një rresht = një provim) dhe shkruan data.js.
Përdorim:  python krijo_data_js.py   (nga dosja Dataset_UNT; kërkon pandas)"""
import pandas as pd, json
d = 'CSV/'
rd = lambda f: pd.read_csv(d + f, encoding='utf-8-sig')
n, s, p, l, pr = rd('Notat.csv'), rd('Studentet.csv'), rd('Programet.csv'), rd('Lendet.csv'), rd('Profesoret.csv')
m = (n.merge(s, on='StudentID').merge(p[['ProgramID', 'Programi', 'Fakulteti']], on='ProgramID')
      .merge(l[['LendaID', 'Lenda', 'ECTS']], on='LendaID').merge(pr[['ProfesorID', 'Profesori']], on='ProfesorID'))
dt = pd.to_datetime(m.DataProvimit)
m['VitiAkademik'] = [f"{y}/{str(y+1)[2:]}" if mo >= 10 else f"{y-1}/{str(y)[2:]}" for y, mo in zip(dt.dt.year, dt.dt.month)]
m['Kaluar'] = (m.Nota >= 6).astype(int)
o = m[['NotaID', 'StudentID', 'Programi', 'Fakulteti', 'Lenda', 'ECTS', 'Profesori', 'Afati', 'VitiAkademik', 'Nota', 'Kaluar']]
o.columns = ['id', 'studenti', 'programi', 'fakulteti', 'lenda', 'ects', 'profesori', 'afati', 'viti', 'nota', 'kaluar']
open('data.js', 'w', encoding='utf-8').write('const DATA = ' + json.dumps(o.to_dict('records'), ensure_ascii=False) + ';\n')
print(len(o), 'rreshta; kaluar =', int(o.kaluar.sum()))
