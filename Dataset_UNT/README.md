# Dataset_UNT · të dhëna sintetike

Dataseti i universitetit që përdoret në lëndë (Power BI dhe në vizualizimin me kod). Të gjitha të dhënat janë të shpikura.

| Skedari | Rreshta | Përshkrimi |
|---|---|---|
| `CSV/Notat.csv` | 3,727 | Një rresht = një provim: student, lëndë, profesor, afat, tentativë, notë |
| `CSV/Studentet.csv` | 600 | Studentët: emri, gjinia, qyteti, programi, viti i regjistrimit, statusi |
| `CSV/Programet.csv` | 11 | Programet e studimit dhe fakulteti |
| `CSV/Lendet.csv` | 32 | Lëndët: fakulteti, semestri, ECTS, lloji |
| `CSV/Profesoret.csv` | 24 | Profesorët dhe titulli |
| `CSV/Kalendari.csv` | 1,461 | Tabela e datave (2022–2026) |
| `CSV/Objektivat.csv` | 16 | Objektivat e kalueshmërisë dhe mesatares sipas fakultetit dhe vitit akademik |
| `UNT_Notat_Model.xlsx` | | Të gjitha tabelat në një skedar Excel |

## Çelësat

`Notat.StudentID → Studentet.StudentID` · `Studentet.ProgramID → Programet.ProgramID` · `Notat.LendaID → Lendet.LendaID` · `Notat.ProfesorID → Profesoret.ProfesorID`

## Rregulli i kalimit
Një provim konsiderohet i kaluar nëse `Nota >= 6` (nota 5 = nuk ka kaluar).

## Vlerat e kontrollit
3,727 provime · 3,101 të kaluar · **83.20%** kalueshmëri · **626** nuk kanë kaluar.

## Si krijohet `data.js` për ushtrimin me kod
`krijo_data_js.py` bashkon Notat, Studentët, Programet, Lëndët dhe Profesorët në një tabelë të sheshtë (një rresht = një provim) dhe shkruan `data.js`. Skedari `data.js` **nuk përmban emra studentësh**, vetëm ID.

```
pip install pandas
python krijo_data_js.py
```
