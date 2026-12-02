# Vizualizimi me kod: nga Power BI në web
 
**Analiza e të dhënave** · Ora 6 · Universiteti "Nënë Tereza", Shkup · Doc. Dr. Fisnik Doko
 
Deri tani e ndërtuam raportin e provimeve në Power BI. Sot e ndërtojmë **të njëjtin raport me kod**: një faqe web me HTML, JavaScript, Chart.js dhe D3. Të dhënat janë të njëjta, ndaj numrat duhet të përputhen me ata të Power BI.
 
![Raporti përfundimtar](img/pjesa4_klik_filtri.png)
 
**Shkoni te:** [Ushtrimi hap pas hapi](Ushtrimi.md) · [Dataseti](../Dataset_UNT/) · [Kodi fillestar](ushtrimi_fillestar/)
 
## Përmbajtja
 
1. [Çfarë bëjmë këtë orë](#1-çfarë-bëjmë-këtë-orë)
2. [Power BI kundrejt kodit: si paraqiten të dhënat](#2-power-bi-kundrejt-kodit-si-paraqiten-të-dhënat)
3. [Pesë hapat e çdo vizualizimi](#3-pesë-hapat-e-çdo-vizualizimi)
4. [Bibliotekat JavaScript për vizualizim](#4-bibliotekat-javascript-për-vizualizim)
5. [Arkitektura e raportit tonë](#5-arkitektura-e-raportit-tonë)
6. [Të dhënat](#6-të-dhënat)
7. [Fjalori DAX në JavaScript](#7-fjalori-dax-në-javascript)
8. [Publikimi dhe etika e të dhënave](#8-publikimi-dhe-etika-e-të-dhënave)
## 1. Çfarë bëjmë këtë orë
 
### Ku jemi në lëndë
 
Në orët e kaluara e ndërtuam një rrugëtim të plotë në Power BI: pastrimin e të dhënave me Power Query, modelin me marrëdhënie, matjet DAX, raportet me vizuale, raportin me disa faqe dhe raportin inteligjent (vizualet AI, drillthrough, what-if). Gjithçka mbi të njëjtin dataset të universitetit.
 
Kjo orë e **ndryshon këndvështrimin**: në vend që të përdorim një mjet të gatshëm, ndërtojmë të njëjtin raport me **kod**. Ju jeni studentë të vitit të katërt të informatikës dhe i dini HTML, CSS dhe JavaScript, prandaj i përdorim këto aftësi për vizualizim të të dhënave. Qëllimi **nuk është të zëvendësojmë Power BI**, por të kuptoni çfarë ndodh nën kapuç dhe të dini të zgjidhni mjetin e duhur.
 
### Pyetja që po i përgjigjemi
 
> Si nga një skedar me 3,727 rreshta provimesh arrijmë te një faqe interaktive, me KPI, grafikë, filtër dhe treemap, vetëm me HTML dhe JavaScript?
 
### Çfarë do të mësoni
 
Në fund të orës do të jeni në gjendje:
 
1. **të shpjegoni dallimet** midis një raporti në Power BI dhe një raporti në web (kush e bën modelimin, kush përditëson vizualet, ku është siguria);
2. **të llogaritni** KPI-të nga një listë rreshtash me JavaScript, njësoj siç i llogaritnim me matje DAX (numrimi, kushti, mesatarja, pjesëtimi);
3. **të vizatoni** grafikë standard me **Chart.js** (bar, kolona dhe vijë në dy boshte) dhe të kuptoni ciklin "krijo një herë, përditëso me `update()`";
4. **të ndërtoni një filtër** që përditëson gjithçka, duke përdorur parimin "një gjendje, shumë pamje";
5. **të vizatoni një treemap** me **D3**: hierarki, layout, shkallë ngjyrash dhe elemente SVG;
6. **të zgjidhni mjetin e duhur** për një detyrë të re: Power BI, Chart.js, D3 ose Vega-Lite;
7. **të vlerësoni rrezikun e publikimit**: çfarë mund dhe çfarë nuk mund të vihet në një faqe publike.
### Çfarë ndërtoni, pjesë pas pjese
 
| Pjesa | Çfarë ndërtoni | Çfarë përdorni | Çfarë mësoni | Rezultati i pritur |
|---|---|---|---|---|
| 1 | Katër karta KPI | `filter`, `d3.mean`, `textContent` | Si përkthehen matjet DAX në JavaScript | 3,727 · 83.20% · 626 · 7.04 |
| 2 | Dy grafikë: bar sipas programit; kolona + vijë sipas vitit akademik | Chart.js, `d3.group` | Grupim i të dhënave, konfigurim grafiku, dy boshte, `update()` | 11 shtylla; 351 · 944 · 1,218 · 1,214 |
| 3 | Dropdown fakulteti që filtron gjithçka | `<select>`, ngjarja `change`, funksioni `përditëso()` | Një gjendje, shumë pamje; cross-filtering me dorë | Ekonomi: 1,167 · 84.58% · 180 |
| 4 | Treemap: madhësia = provime, ngjyra = kalueshmëria | D3 (`hierarchy`, `treemap`, `scaleSequential`), SVG | Hierarki, layout, shkallë ngjyrash, tooltip dhe klik | 11 kuti; 3 pas filtrit |
| ★ | Bonus: grafik sipas afatit, tooltip me notën mesatare, histogram i notave | Chart.js dhe D3 | Pavarësi: përdorni atë që mësuat në një detyrë të re | Detyrë e pavarur |
 
### Plani i orës (90 minuta)
 
| Koha | Aktiviteti |
|---|---|
| 0–25 min | **Teori:** Power BI kundrejt kodit, pesë hapat e vizualizimit, bibliotekat, arkitektura (seksionet 2–5 më poshtë) |
| 25–30 min | **Pjesa 0:** hapja e projektit dhe kontrolli i Console |
| 30–42 min | **Pjesa 1:** KPI |
| 42–57 min | **Pjesa 2:** grafikët me Chart.js |
| 57–69 min | **Pjesa 3:** filtri |
| 69–84 min | **Pjesa 4:** treemap me D3 |
| 84–90 min | Përmbledhje dhe pyetje kontrolli |
 
Çdo pjesë mbyllet me një **pikë kontrolli** (numra që i njihni nga Power BI). Nëse numrat përputhen, jeni në rrugë të mbarë; nëse jo, tabela "Gabimet më të zakonshme" në ushtrim ju tregon ku të kërkoni.
 
### Çfarë ju duhet
 
- **Aftësi:** HTML, CSS dhe JavaScript bazë (funksione, `map`, `filter`, arrow functions). Nuk duhet përvojë me D3 ose Chart.js.
- **Mjete:** shfletues (Chrome ose Edge) dhe redaktor kodi (VS Code ose Notepad++).
- **Nuk duhet:** server, internet ose Power BI. Chart.js dhe D3 janë brenda projektit (`lib/`), kështu që gjithçka hapet me dy klikime mbi `index.html`.
### Çfarë ju jepet dhe çfarë shkruani ju
 
| Skedari | Statusi | Roli |
|---|---|---|
| `index.html` | gati | skeleti i faqes |
| `style.css` | gati | pamja, që të mos humbisni kohë me dizajn |
| `data.js` | gati | të dhënat: 3,727 rreshta, një rresht = një provim |
| `lib/` | gati | Chart.js dhe D3 |
| `app.js` | **ju e plotësoni** | logjika: KPI, grafikët, filtri, treemap (vendet me `TODO`) |
 
### Lidhja me Power BI
 
Rezultati duhet të ketë **të njëjtat numra** si projekti juaj në Power BI (3,727 provime, 83.20% kalueshmëri, 626 që nuk kanë kaluar). Kjo është pika e ushtrimit: dy mjete të ndryshme, e njëjta e vërtetë. Gjatë punës do ta shihni se çfarë bën Power BI për ju pa e vënë re: shkallët, boshtet, cross-filtering, rillogaritjen e matjeve.
 
### Çfarë merrni me vete
 
- Një **faqe web të plotë dhe interaktive** që mund ta hapni kudo dhe ta zgjeroni me grafikë të tjerë.
- Një **model mendor** (të dhëna → transformim → shkallë → shenja → ndërveprim) që vlen në çdo mjet vizualizimi, edhe brenda Power BI (p.sh. visuali Deneb me Vega-Lite).
- Një **kriter zgjedhjeje**: Power BI për raporte të brendshme me të dhëna të ndjeshme; kod për historinë publike, integrim në aplikacion ose vizuale të veçanta.
## 2. Power BI kundrejt kodit: si paraqiten të dhënat
 
![Power BI kundrejt kodit](img/powerbi-vs-web.svg)
 
Rrugëtimi është i njëjtë: **të dhëna → model → vizual → publikim**. Ndryshon kush e bën punën.
 
| Kriteri | Power BI | Kod (HTML + JS) |
|---|---|---|
| Koha deri te rezultati | Orë | Ditë (por kodi ripërdoret) |
| Marrja dhe pastrimi i të dhënave | Power Query (pa kod ose M) | Vetë: JSON/CSV, funksione JavaScript |
| Modelimi | Relationships, matje DAX | Tabelë e sheshtë ose funksione grupimi |
| Vizualet | Galeri e gatshme, shumë opsione | Çdo vizual që mund ta vizatoni |
| Liria e dizajnit | E kufizuar nga vizualet | Pa kufi |
| Interaktiviteti | Cross-filtering automatik | Shkruhet nga ju (gjendje + rivizatim) |
| Përditësimi i të dhënave | Refresh, gateway | Ju ngarkoni skedarin ose API-n |
| Shpërndarja | Licenca, Power BI Service, workspace | Çdo hosting statik (GitHub Pages, Netlify) |
| Siguria | RLS, workspace, gateway | **Nuk ka**: çfarë ngarkohet është publike |
| Mirëmbajtja | E ulët | Më e lartë (kod që mirëmbahet) |
 
**Rregulli praktik**
- **Power BI** kur raporti është për brendësi, të dhënat janë të ndjeshme dhe duhet shpejt.
- **Kod** kur grafiku është pjesë e një faqeje apo aplikacioni, të dhënat janë publike ose të agreguara, ose duhet një vizual që nuk ekziston.
- Shpesh përdoren **së bashku**: modeli dhe numrat në Power BI, historia publike me kod. Vizuali **Deneb** në Power BI përdor Vega-Lite, kështu që kjo aftësi ju hyn në punë edhe brenda Power BI.
## 3. Pesë hapat e çdo vizualizimi
 
![Pesë hapat](img/pese-hapat.svg)
 
Në Power BI hapat 3 (shkallë) dhe 4 (shenja) janë të fshehur brenda vizualit. Me kod i shihni dhe i kontrolloni.
 
## 4. Bibliotekat JavaScript për vizualizim
 
| Biblioteka | Stili | Rreshta për një grafik | Përdoret kur | Lidhja |
|---|---|---|---|---|
| **Chart.js** | Konfigurim (objekt), vizaton në `<canvas>` | ~15 | Grafikë standard (bar, vijë, byrek), shpejt | [chartjs.org](https://www.chartjs.org) |
| **D3.js** | Imperativ (kod), vizaton SVG | 50+ | Vizual i veçantë, kontroll i plotë, hierarki, harta | [d3js.org](https://d3js.org) |
| **Plotly.js** | Konfigurim (objekt) | ~15 | Analizë, grafikë shkencorë, 3D, interaktivitet i gatshëm | [plotly.com/javascript](https://plotly.com/javascript/) |
| **Vega-Lite** | Deklarativ (JSON) | ~20 | Gramatikë grafikësh; baza e visualit **Deneb** në Power BI | [vega.github.io/vega-lite](https://vega.github.io/vega-lite/) |
| **Apache ECharts** | Konfigurim (objekt) | ~20 | Dashboard-e të pasura, shumë lloje grafikësh | [echarts.apache.org](https://echarts.apache.org) |
| **Observable Plot** | Deklarativ, i shkurtër (nga autorët e D3) | ~5 | Eksplorim i shpejtë i të dhënave | [observablehq.com/plot](https://observablehq.com/plot/) |
 
**Sot përdorim Chart.js** për bar, kolona dhe vijë, dhe **D3** për treemap (Chart.js nuk ka hierarki).
 
### Chart.js: një shembull
 
```html
<canvas id="g"></canvas>
<script>
  const grafiku = new Chart(document.getElementById("g"), {
    type: "bar",
    data: { labels: ["2022/23", "2023/24"],
            datasets: [{ label: "Provime", data: [351, 944] }] }
  });
  // pas ndryshimit të të dhënave:
  grafiku.data.datasets[0].data = [400, 900];
  grafiku.update();       // pa këtë grafiku nuk ndryshon
</script>
```
 
Dy ide: grafiku krijohet **një herë** dhe përditësohet me `update()` sa herë ndryshojnë të dhënat.
 
### D3: tre ide
 
- **Shkallët** (`d3.scaleLinear`, `d3.scaleBand`, `d3.scaleSequential`): kthejnë një vlerë (p.sh. kalueshmëria 0.80) në pozicion ose ngjyrë.
- **Layout-et** (`d3.hierarchy`, `d3.treemap`): llogarisin koordinatat për ne (`x0, y0, x1, y1` të çdo kutie).
- **Data join** (`selectAll(...).data(...).join(...)`): krijon një element SVG për çdo të dhënë.
```js
const ngjyra = d3.scaleSequential(d3.interpolateRdYlGn).domain([0.72, 0.92]);
d3.select("svg").selectAll("rect").data(lista).join("rect")
  .attr("width", d => d.vlera * 10)
  .attr("fill", d => ngjyra(d.kalueshmeria));
```
 
## 5. Arkitektura e raportit tonë
 
![Arkitektura](img/arkitektura.svg)
 
Struktura e projektit `ushtrimi_fillestar/`:
 
```
ushtrimi_fillestar/
├── index.html          ← skeleti (gati)
├── style.css           ← pamja (gati)
├── data.js             ← DATA, 3,727 rreshta (gati)
├── lib/
│   ├── chart.umd.min.js
│   └── d3.min.js
└── app.js              ← KËTU PUNONI (vendet me TODO)
```
 
**Një gjendje, shumë pamje.** Kemi një variabël (`fakultetiZgjedhur`) dhe një funksion (`përditëso`) që rillogarit gjithçka prej saj:
 
```js
let fakultetiZgjedhur = TOTAL;                 // gjendja
const rreshtat = () => filtro(DATA, fakultetiZgjedhur);
function përditëso() {                          // pamja
  const rows = rreshtat();
  renderKpi(rows); përditësoGrafikët(rows); treemap(rows);
}
dropdown.onchange = () => { fakultetiZgjedhur = dropdown.value; përditëso(); };
```
 
Në Power BI motori e bën përditësimin vetë. Në kod e thërrisni ju: nuk përditësoni vizualet një nga një, ndryshoni gjendjen dhe rivizatoni gjithçka.
 
## 6. Të dhënat
 
Përdorim të njëjtin dataset si në Power BI: [`Dataset_UNT`](../Dataset_UNT/). Për kodin i kemi bashkuar tabelat në **një tabelë të sheshtë** (`data.js`), ku **një rresht = një provim**:
 
```js
{ id: 1, studenti: "S0001", programi: "Psikologji",
  fakulteti: "Fakulteti i Shkencave Shoqërore", lenda: "...", ects: 6,
  profesori: "...", afati: "Afati i Qershorit", viti: "2025/26",
  nota: 8, kaluar: 1 }
```
 
`kaluar` është 1 nëse `nota >= 6`. Skedari nuk ka emra studentësh, vetëm ID. Si krijohet: [`krijo_data_js.py`](../Dataset_UNT/krijo_data_js.py).
 
## 7. Fjalori DAX në JavaScript
 
| Në Power BI | Në JavaScript |
|---|---|
| `COUNTROWS(Notat)` | `rows.length` |
| `CALCULATE(COUNTROWS(Notat), Notat[Nota] >= 6)` | `rows.filter(r => r.nota >= 6).length` |
| `AVERAGE(Notat[Nota])` | `d3.mean(rows, r => r.nota)` |
| `DIVIDE(a, b)` | `b ? a / b : 0` |
| Grupim sipas kolone (`SUMMARIZE`) | `d3.group(rows, r => r.programi)` |
| Slicer | `<select>` + `rows.filter(...)` |
| Cross-filtering | `përditëso()`: rillogarit dhe rivizato |
 
## 8. Publikimi dhe etika e të dhënave
 
Një faqe HTML + JS është thjesht skedarë; mund të vihet në GitHub Pages, Netlify ose në serverin e fakultetit. Por **çdo skedar që ngarkohet është i lexueshëm nga kushdo**. Në Power BI kishim workspace dhe RLS; këtu nuk ka.
 
- Publikoni vetëm të dhëna **të agreguara** ose **sintetike**.
- Asnjëherë emra studentësh me nota ose të dhëna të tjera personale.
- Asnjëherë çelësa API, fjalëkalime ose lidhje bazash të dhënash brenda kodit.
---
Vazhdoni me [**Ushtrimin hap pas hapi**](Ushtrimi.md).
 