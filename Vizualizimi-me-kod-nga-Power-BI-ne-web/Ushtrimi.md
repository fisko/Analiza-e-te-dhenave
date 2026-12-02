# Ushtrimi 7 · Vizualizimi me kod (hap pas hapi)
 
Koha: rreth 60–65 minuta · [← Hyrja dhe teoria](README.md)
 
![Raporti përfundimtar](img/pjesa4_klik_filtri.png)
 
## Çfarë ju duhet
 
- Një shfletues (Chrome ose Edge) dhe një redaktor kodi (VS Code ose Notepad++).
- Dosja [`ushtrimi_fillestar`](ushtrimi_fillestar/): `index.html`, `style.css`, `data.js` dhe `lib/` janë gati; **punoni vetëm në `app.js`**, te vendet me `TODO`.
> **Rregull pune:** pas çdo ndryshimi ruaj `app.js` (Ctrl+S) dhe shtyp **F5** në shfletues. Nëse diçka nuk punon, hap **Console** me **F12** dhe lexo gabimin e kuq.
 
| Pjesa | Çfarë bëni | Koha |
|---|---|---|
| 0 | Hapni projektin dhe kontrolloni Console | 5 min |
| 1 | KPI: 3,727 · 83.20% · 626 | 12 min |
| 2 | Dy grafikë me Chart.js | 15 min |
| 3 | Filtri (dropdown) që përditëson gjithçka | 12 min |
| 4 | Treemap me D3 | 15 min |
| ★ | Bonus dhe detyrë e pavarur | e lirë |
 
### Harta e `app.js`
 
Para se të shkruani, shihni si është i organizuar skedari. Çdo funksion ka një punë të vetme:
 
| Funksioni | Çfarë bën | Pjesa |
|---|---|---|
| `kpi(rows)` | merr një listë rreshtash dhe kthen katër numra (provime, kaluar, nuk ka kaluar, kalueshmëri, mesatare) | 1 |
| `renderKpi(rows)` | i shkruan ata numra në kartat HTML | 1 |
| `grupo(rows, fushe)` | grupon rreshtat sipas një fushe dhe kthen `{ key, provime, kalueshmeria }` për çdo grup | 2 |
| `krijoGrafikët()` | krijon dy grafikët me Chart.js (një herë, bosh) | 2 |
| `përditësoGrafikët(rows)` | mbush grafikët me të dhëna dhe thërret `update()` | 2 |
| `krijoFiltrin()` | mbush dropdown-in dhe e lidh me `përditëso()` | 3 |
| `treemap(rows)` | ndërton hierarkinë dhe vizaton treemap-in me D3 | 4 |
| `përditëso()` | thërret `renderKpi`, `përditësoGrafikët` dhe `treemap` me rreshtat e filtruar | gati |
 
Në fund të skedarit ekzekutohen, me radhë: `krijoFiltrin()` → `krijoGrafikët()` → `përditëso()`. Pra faqja së pari përgatit filtrin dhe grafikët bosh, pastaj i mbush me të dhëna.
 
**Funksionet ndihmëse (gati):** `$("id")` është shkurtesë për `document.getElementById`; `fmtInt(3727)` jep `3,727`; `fmtPct(0.832)` jep `83.20%`; `TOTAL` është teksti "Të gjitha fakultetet".
 
> 💡 **Si të punoni më lehtë:** zgjidhni një pjesë, shkruani kodin, ruani, F5, krahasoni me pikën e kontrollit. Mos shkruani gjithçka para se ta provoni.
 
---
 
## Pjesa 0 · Hapni projektin (5 minuta)
 
**0.1** Shkarkoni dosjen `ushtrimi_fillestar` (ose klononi repo-n) në një **dosje të re e të zbrazët**, p.sh. `C:\UNT\Ora6`.
 
**0.2** Hapni dosjen në VS Code (File → Open Folder) dhe hapni `app.js`. Lexoni komentin në krye dhe shihni vendet `TODO`.
 
**0.3** Hapni `index.html` me dy klikime. Duhet të shihni kokën blu dhe katër karta me vlerën **–**, plus dy kuti të zbrazëta.
 
 
![Gjendja fillestare](img/pjesa0_fillestari.png)
 
**0.4** Shtypni **F12** → tab **Console**. Duhet të shihni: `Rreshta në DATA: 3727`.
 
### Çfarë ndodh kur hapet faqja
 
1. Shfletuesi lexon `index.html` dhe ngarkon, **me këtë radhë**: `lib/chart.umd.min.js` (Chart.js), `lib/d3.min.js` (D3), `data.js` (të dhënat) dhe në fund `app.js`. Radha ka rëndësi: `app.js` përdor `Chart`, `d3` dhe `DATA`, prandaj ato duhet të ekzistojnë para tij.
2. `data.js` krijon variablën globale `DATA`, një listë me 3,727 objekte.
3. `app.js` ekzekutohet. Në këtë moment funksionet kryesore janë bosh (`TODO`), prandaj kartat shfaqin "–" dhe kutitë e grafikëve janë të zbrazëta.
### Provoni të dhënat në Console
 
Console nuk është vetëm për gabime: është një vend ku mund të provoni JavaScript direkt mbi të dhënat. Në tab **Console** shkruani një nga rreshtat më poshtë dhe shtypni Enter:
 
```js
DATA[0]                                         // rreshti i parë (një provim)
DATA.length                                     // 3727
DATA.filter(r => r.nota === 5).length           // sa provime kanë notën 5 (duhet 626)
DATA.filter(r => r.fakulteti === "Fakulteti i Ekonomisë").length   // 1167
new Set(DATA.map(r => r.programi)).size         // 11 programe
```
 
Kjo është mënyra më e shpejtë për të kuptuar të dhënat para se t'i vizatoni. Nëse `DATA.filter(r => r.nota === 5).length` jep 626, e dini që 626 provimet që "nuk kanë kaluar" janë pikërisht ato me notën 5.
 
> ✅ **Pika e kontrollit 0:** Console tregon `Rreshta në DATA: 3727`. Nëse del `DATA is not defined`, kontrolloni që `data.js` është në të njëjtën dosje me `index.html`.
 
---
 
## Pjesa 1 · KPI nga të dhënat (12 minuta)
 
Në Power BI i bënim me matje DAX. Këtu i llogarisim me funksione JavaScript mbi listën e rreshtave.
 
**1.1** Gjeni funksionin `kpi(rows)`. Zëvendësoni `return {...}` (dhe komentet TODO) me:
 
```js
const provime = rows.length;
const kaluar = rows.filter(r => r.kaluar === 1).length;
const nukKaluar = provime - kaluar;
const mesatarja = provime ? d3.mean(rows, r => r.nota) : 0;
return { provime, kaluar, nukKaluar,
         kalueshmeria: provime ? kaluar / provime : 0, mesatarja };
```
 
**1.2** Në `renderKpi(rows)`, pas rreshtit `const k = kpi(rows);`, shtoni:
 
```js
$("kpi-provime").textContent = fmtInt(k.provime);
$("kpi-kalueshmeria").textContent = fmtPct(k.kalueshmeria);
$("kpi-nuk-kaluar").textContent = fmtInt(k.nukKaluar);
$("kpi-mesatarja").textContent = k.mesatarja.toFixed(2);
```
 
**1.3** Ruani dhe shtypni F5. Katër kartat duhet të plotësohen.
 
 
![Pas pjesës 1](img/pjesa1_kpi.png)
 
### Çfarë bën ky kod
 
| Rreshti | Çfarë bën | Si do ta bënit në DAX |
|---|---|---|
| `rows.length` | numri i rreshtave = numri i provimeve | `COUNTROWS(Notat)` |
| `rows.filter(r => r.kaluar === 1).length` | mban vetëm rreshtat ku `kaluar` është 1 dhe i numëron | `CALCULATE(COUNTROWS(Notat), Notat[Nota] >= 6)` |
| `provime - kaluar` | provimet që nuk kanë kaluar | `a - b` |
| `d3.mean(rows, r => r.nota)` | mesatarja e notave | `AVERAGE(Notat[Nota])` |
| `provime ? kaluar / provime : 0` | pjesëtimi, i mbrojtur nga pjesëtimi me zero (kur nuk ka rreshta) | `DIVIDE(kaluar, provime)` |
 
Pse `provime ? ... : 0`? Kur zgjedhim një filtër që nuk ka rreshta, `provime` është 0 dhe `kaluar / provime` do të jepte `NaN`. Kushti kthen 0 në atë rast, njësoj si e mbron `DIVIDE`.
 
`textContent` ndryshon tekstin e elementit HTML. Elementet kanë `id` në `index.html` (`kpi-provime`, `kpi-kalueshmeria`, ...), dhe `$("kpi-provime")` e gjen elementin me atë `id`. `fmtInt` dhe `fmtPct` vetëm e formatojnë numrin: pa to do të shihnit `3727` dhe `0.832`.
 
### Provoni vetë
 
- Në Console shkruani `kpi(DATA)` dhe shtypni Enter. Do të shihni objektin me katër vlerat.
- Provoni `kpi(DATA.filter(r => r.programi === "Marketing"))`: kalueshmëria duhet të jetë rreth `0.8714`.
- Ndryshoni pragun në kod nga `=== 1` në diçka tjetër dhe shikoni ç'ndryshon. (Kujdes: ktheni mbrapsht pas provës.)
> ✅ **Pika e kontrollit 1:** Provime **3,727** · Kalueshmëria **83.20%** · Nuk ka kaluar **626** · Nota mesatare **7.04**. Janë të njëjtat vlera si në Power BI.
 
> 💡 **Pyetje:** çfarë matjeje DAX i përgjigjet `rows.filter(r => r.kaluar === 1).length`? (Ndihmë: `CALCULATE` + `COUNTROWS`.)
 
---
 
## Pjesa 2 · Dy grafikë me Chart.js (15 minuta)
 
Chart.js e vizaton grafikun për ne. Ne i japim të dhënat dhe konfigurimin. Grafikun e krijojmë **një herë**, e përditësojmë **shumë herë** (kur ndryshon filtri).
 
**2.1** Në `grupo(rows, fushe)` zëvendësoni `return [];` me funksionin që grupon rreshtat:
 
```js
return Array.from(d3.group(rows, r => r[fushe]), ([key, g]) => ({
  key,
  provime: g.length,
  kalueshmeria: g.filter(r => r.kaluar === 1).length / g.length
}));
```
 
**2.2** Në `krijoGrafikët()` fshini komentet TODO dhe krijoni grafikun e parë (bar horizontal):
 
```js
chProgrami = new Chart($("chart-programi"), {
  type: "bar",
  data: { labels: [], datasets: [{ label: "Kalueshmëria (%)", data: [], backgroundColor: "#2f6fb0" }] },
  options: {
    indexAxis: "y", responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { x: { min: 60, max: 100, title: { display: true, text: "%" } } }
  }
});
```
 
**2.3** Në të njëjtin funksion shtoni grafikun e dytë: kolona (provime) + vijë (kalueshmëria) me dy boshte:
 
```js
chViti = new Chart($("chart-viti"), {
  data: {
    labels: [],
    datasets: [
      { type: "bar",  label: "Provime", data: [], backgroundColor: "#9db8d9", yAxisID: "y", order: 2 },
      { type: "line", label: "Kalueshmëria (%)", data: [], borderColor: "#e07a1f",
        backgroundColor: "#e07a1f", yAxisID: "y1", tension: .25, order: 1 }
    ]
  },
  options: {
    responsive: true, maintainAspectRatio: false,
    scales: {
      y:  { beginAtZero: true, title: { display: true, text: "Provime" } },
      y1: { position: "right", min: 70, max: 100, grid: { drawOnChartArea: false },
            title: { display: true, text: "%" } }
    }
  }
});
```
 
**2.4** Në `përditësoGrafikët(rows)` mbushni të dhënat dhe thirrni `update()`:
 
```js
const p = grupo(rows, "programi").sort((a, b) => b.kalueshmeria - a.kalueshmeria);
chProgrami.data.labels = p.map(d => d.key);
chProgrami.data.datasets[0].data = p.map(d => +(d.kalueshmeria * 100).toFixed(2));
chProgrami.update();
 
const v = grupo(rows, "viti").sort((a, b) => a.key.localeCompare(b.key));
chViti.data.labels = v.map(d => d.key);
chViti.data.datasets[0].data = v.map(d => d.provime);
chViti.data.datasets[1].data = v.map(d => +(d.kalueshmeria * 100).toFixed(2));
chViti.update();
```
 
![Pas pjesës 2](img/pjesa2_grafiket.png)
 
### Çfarë bën ky kod
 
**`grupo(rows, fushe)`.** `d3.group(rows, r => r[fushe])` kthen një `Map`: çelësi është vlera e fushës (p.sh. "Marketing") dhe vlera është lista e rreshtave të atij grupi. `Array.from(map, ([key, g]) => ({...}))` e kthen `Map`-in në një listë objektesh, ku për çdo grup llogarisim `provime` (sa rreshta ka grupi) dhe `kalueshmeria` (sa prej tyre kanë `kaluar === 1`, pjesëtuar me të gjithë). Është i njëjti funksion për programet dhe për vitet, vetëm fusha ndryshon: `grupo(rows, "programi")`, `grupo(rows, "viti")`. Kjo është e ngjashme me `SUMMARIZE` në DAX.
 
**Konfigurimi i grafikut të parë (`chProgrami`):**
 
| Opsioni | Roli |
|---|---|
| `type: "bar"` | grafik me shtylla |
| `indexAxis: "y"` | shtyllat bëhen horizontale (emrat e programeve në boshtin vertikal) |
| `maintainAspectRatio: false` | grafiku e merr lartësinë nga kontejneri (`.box`, 320px), jo nga një raport i fiksuar |
| `plugins.legend.display: false` | fshehim legjendën, sepse ka vetëm një seri |
| `scales.x.min: 60, max: 100` | boshti nis nga 60%, që dallimet midis programeve të duken (me 0 të gjitha shtyllat do të dukeshin pothuajse njësoj) |
 
**Grafiku i dytë (`chViti`)** kombinon dy lloje: seria "Provime" është `type: "bar"` dhe seria "Kalueshmëria (%)" është `type: "line"`. Ato kanë **dy boshte**: `y` (majtas) për numrin e provimeve dhe `y1` (djathtas, 70–100) për përqindjen, sepse numrat janë në shkallë shumë të ndryshme. `grid: { drawOnChartArea: false }` e heq rrjetën e dyfishtë të boshtit të djathtë. `order` tregon radhën e vizatimit: vija ka `order: 1`, kolonat `order: 2`, dhe numri më i vogël vizatohet sipër, ndaj vija duket mbi kolonat.
 
**Pse grafikët krijohen në `krijoGrafikët()` por mbushen te `përditësoGrafikët(rows)`?** Grafiku krijohet **një herë** (objekti `Chart` ekziston gjatë gjithë kohës), por të dhënat ndryshojnë çdo herë që filtri ndryshon. Prandaj te `përditësoGrafikët` vetëm ndryshojmë `labels` dhe `data` dhe thërrasim `update()`. Pa `update()` të dhënat ndryshojnë në memorie, por grafiku nuk rivizatohet.
 
**Dy detaje në kod:**
- `+(d.kalueshmeria * 100).toFixed(2)`: `toFixed(2)` e kthen numrin në tekst me dy shifra pas presjes (`"87.14"`), dhe `+` përpara e kthen përsëri në numër (`87.14`). Chart.js pret numra, jo tekst.
- `.sort((a, b) => b.kalueshmeria - a.kalueshmeria)`: rendit nga më e larta te më e ulëta, ndaj Marketing del i pari. Për vitet përdorim `a.key.localeCompare(b.key)` që të dalin sipas rendit kohor (tekstet "2022/23", "2023/24" renditen saktë si tekst).
### Provoni vetë
 
- Ndryshoni `min: 60` në `min: 0` te boshti `x` dhe shihni sa më pak dallohen programet. Pastaj ktheni 60.
- Ndryshoni `indexAxis: "y"` në `"x"` (ose fshijeni): shtyllat bëhen vertikale.
- Ndryshoni `backgroundColor: "#2f6fb0"` në një ngjyrë tjetër.
> ✅ **Pika e kontrollit 2:** grafiku i majtë ka **11 shtylla**, e para është **Marketing (87.14%)**; grafiku i djathtë ka kolonat **351 · 944 · 1,218 · 1,214** për 2022/23 … 2025/26, me vijën portokalli sipër kolonave.
 
> ⚠️ **Nëse grafiku nuk shfaqet:** kontrolloni që `.box` ka lartësi (në `style.css` është 320px) dhe që `maintainAspectRatio: false`. Nëse nuk ndryshon pas filtrit, mungon `update()`.
 
---
 
## Pjesa 3 · Filtri që përditëson gjithçka (12 minuta)
 
Në Power BI slicer-i filtronte automatikisht. Në kod e shkruajmë vetë. Ideja: **një variabël** (`fakultetiZgjedhur`) dhe një funksion (`përditëso`) që rillogarit dhe rivizaton gjithçka prej saj. Të dyja ekzistojnë tashmë në template.
 
**3.1** Në `krijoFiltrin()` shtoni:
 
```js
const fakultetet = [TOTAL, ...Array.from(new Set(DATA.map(r => r.fakulteti)))
                                  .sort((a, b) => a.localeCompare(b, "sq"))];
const sel = $("fakulteti");
sel.innerHTML = fakultetet.map(f => `<option>${f}</option>`).join("");
sel.addEventListener("change", () => {
  fakultetiZgjedhur = sel.value;
  përditëso();
});
```
 
**3.2** Ruani dhe provoni dropdown-in: zgjidhni **Fakulteti i Ekonomisë**.
 
 
![Pas pjesës 3, me filtrin Ekonomi](img/pjesa3_filtri.png)
 
### Çfarë bën ky kod
 
- `new Set(DATA.map(r => r.fakulteti))` merr listën e fakulteteve **pa përsëritje** (një `Set` ruan vetëm vlera unike). Pastaj `Array.from(...)` e kthen në listë dhe `.sort((a, b) => a.localeCompare(b, "sq"))` e rendit alfabetikisht sipas rregullave të gjuhës shqipe.
- `[TOTAL, ...lista]` vendos "Të gjitha fakultetet" **në fillim** të listës (`...` e shpalos listën).
- ``sel.innerHTML = fakultetet.map(f => `<option>${f}</option>`).join("")`` krijon një `<option>` për çdo fakultet. `${f}` fut vlerën brenda tekstit (template string).
- `sel.addEventListener("change", ...)` thotë: **kur përdoruesi zgjedh një opsion**, ruaj zgjedhjen në `fakultetiZgjedhur` dhe thirr `përditëso()`.
### Pse nuk përditësojmë çdo vizual me dorë
 
Dropdown-i **nuk di** asgjë për kartat, grafikët ose treemap-in. Ai vetëm ndryshon një variabël (`fakultetiZgjedhur`). Pastaj `përditëso()` bën të gjithë punën:
 
```
dropdown ndryshon  →  fakultetiZgjedhur  →  rreshtat() (DATA e filtruar)  →  përditëso()
                                                              ↓
                                       renderKpi(rows) + përditësoGrafikët(rows) + treemap(rows)
```
 
Nëse nesër shtoni një grafik të katërt, nuk prekni dropdown-in: shtoni vetëm një rresht te `përditëso()`. Kjo është ideja që e bën kodin të mirëmbajtshëm dhe është baza e framework-ëve si React.
 
Në Power BI këtë punë e bënte motori me cross-filtering. Këtu e shihni se si funksionon.
 
### Provoni vetë
 
- Shtoni `console.log(rows.length)` në fillim të `përditëso()` dhe ndryshoni dropdown-in: në Console do të shihni numrin e rreshtave për çdo fakultet (3727, 1167, 605, 824, 1131).
- Shtoni një opsion të ri: ç'ndodh nëse në `krijoFiltrin` nuk e vendosni `TOTAL` në fillim?
> ✅ **Pika e kontrollit 3:** dropdown-i ka **5 opsione**. Për **Fakulteti i Ekonomisë**: Provime **1,167** · Kalueshmëria **84.58%** · Nuk ka kaluar **180**; grafiku i majtë ka **3 shtylla** (Menaxhment, Financa dhe Kontabilitet, Marketing). Kthehuni te "Të gjitha fakultetet" dhe numrat kthehen në 3,727 / 83.20% / 626.
 
> 💡 **Pse funksionon:** `përditëso()` thërret `renderKpi`, `përditësoGrafikët` dhe `treemap` me të njëjtat rreshta. Ndryshojmë gjendjen dhe rivizatojmë gjithçka.
 
---
 
## Pjesa 4 · Treemap me D3 (15 minuta)
 
Chart.js nuk ka treemap. D3 na jep mjetet (hierarkinë, layout, shkallë), por vizatojmë vetë me SVG. Gjithçka shkon brenda funksionit `treemap(rows)`, pas rreshtit `const W = ..., H = ...;`.
 
**4.1** Ndërtoni hierarkinë fakultet → program:
 
```js
const fakultetet = d3.group(rows, r => r.fakulteti);
const rrënja = {
  name: "UNT",
  children: Array.from(fakultetet, ([fak, g]) => ({
    name: fak,
    children: Array.from(d3.group(g, r => r.programi), ([prog, pg]) => ({
      name: prog, fakulteti: fak, provime: pg.length,
      kalueshmeria: pg.filter(r => r.kaluar === 1).length / pg.length
    }))
  }))
};
```
 
**4.2** Llogaritni vendosjen e kutive (layout):
 
```js
const root = d3.hierarchy(rrënja).sum(d => d.provime || 0).sort((a, b) => b.value - a.value);
d3.treemap().size([W, H]).paddingOuter(2).paddingTop(18).paddingInner(2).round(true)(root);
```
 
> ⚠️ **Kujdes me rendin:** `paddingOuter` vendos edhe `paddingTop`, prandaj `paddingTop(18)` duhet të vijë **pas** tij. Përndryshe etiketat e fakulteteve nuk kanë vend.
 
**4.3** Shkalla e ngjyrave dhe elementi SVG:
 
```js
const ngjyra = d3.scaleSequential(d3.interpolateRdYlGn).domain([0.72, 0.92]);
const svg = d3.select(host).append("svg").attr("viewBox", `0 0 ${W} ${H}`);
```
 
**4.4** Etiketat e fakulteteve dhe kutitë e programeve:
 
```js
svg.selectAll("text.fak").data(root.children).join("text")
  .attr("class", "fak").attr("x", d => d.x0 + 4).attr("y", d => d.y0 + 13)
  .attr("font-size", 11).attr("font-weight", 700).attr("fill", "#1b2f5b")
  .text(d => d.data.name.replace("Fakulteti i ", ""));
 
const kuti = svg.selectAll("g.prog").data(root.leaves()).join("g").attr("class", "prog")
  .attr("transform", d => `translate(${d.x0},${d.y0})`).style("cursor", "pointer");
 
kuti.append("rect")
  .attr("width", d => Math.max(0, d.x1 - d.x0)).attr("height", d => Math.max(0, d.y1 - d.y0))
  .attr("rx", 3).attr("fill", d => ngjyra(d.data.kalueshmeria));
 
kuti.append("text").attr("x", 6).attr("y", 16).attr("font-size", 12).attr("font-weight", 600)
  .attr("fill", "#10202e").attr("pointer-events", "none")
  .text(d => (d.x1 - d.x0) > 70 ? d.data.name : "");
kuti.append("text").attr("x", 6).attr("y", 31).attr("font-size", 11).attr("fill", "#10202e")
  .attr("pointer-events", "none")
  .text(d => (d.x1 - d.x0) > 70 && (d.y1 - d.y0) > 38 ? fmtPct(d.data.kalueshmeria) : "");
```
 
![Pas pjesës 4](img/pjesa4_treemap.png)
 
### Çfarë bën ky kod
 
**4.1 Hierarkia.** Treemap-i pret të dhëna në formë peme: rrënja "UNT" → fakultetet → programet. Për këtë grupojmë dy herë (`d3.group` sipas fakultetit, pastaj sipas programit brenda tij). Çdo program është një **gjethe** që mban `provime` (madhësia) dhe `kalueshmeria` (ngjyra).
 
**4.2 Layout-i.**
- `d3.hierarchy(rrënja)` e kthen objektin në një pemë D3; `.sum(d => d.provime || 0)` llogarit vlerën e çdo nyjeje (gjethet marrin `provime`, prindërit marrin shumën e fëmijëve); `.sort(...)` i rendit nga më e madhja.
- `d3.treemap().size([W, H])` llogarit për çdo nyje një drejtkëndësh me koordinata `x0, y0, x1, y1`, ku sipërfaqja është proporcionale me vlerën. Ky është "layout-i": D3 nuk vizaton asgjë, vetëm llogarit pozicionet.
- `paddingInner(2)` është hapësira midis kutive, `paddingOuter(2)` rreth grupit dhe `paddingTop(18)` lë vend sipër çdo fakulteti për etiketën e tij. `round(true)` i rrumbullakos koordinatat në numra të plotë (vija më të pastra).
**4.3 Shkalla e ngjyrave.** `d3.scaleSequential(d3.interpolateRdYlGn).domain([0.72, 0.92])` është një funksion: i japësh një kalueshmëri dhe kthen një ngjyrë. 0.72 (ose më pak) është e kuqe, 0.82 e verdhë dhe 0.92 (ose më shumë) e gjelbër; vlerat jashtë intervalit marrin ngjyrën e skajit. Kalueshmëritë tona shkojnë nga 78.13% në 87.14%, ndaj të gjitha bien brenda.
 
**4.4 Vizatimi me SVG.**
- `d3.select(host).append("svg")` krijon elementin SVG brenda `#treemap`.
- `svg.selectAll("g.prog").data(root.leaves()).join("g")` është **data join**: për çdo gjethe (çdo program) krijon një grup `<g>`. Nuk shkruani `for`, D3 krijon aq elemente sa ka të dhëna.
- `translate(${d.x0},${d.y0})` e vendos grupin në pozicionin e llogaritur nga layout-i.
- Brenda grupit shtojmë një `<rect>` me gjerësi `x1 - x0` dhe lartësi `y1 - y0`, të mbushur me `ngjyra(d.data.kalueshmeria)`, pastaj dy `<text>`: emrin e programit dhe kalueshmërinë.
- Etiketat shfaqen **vetëm nëse kutia është mjaft e madhe** (`x1 - x0 > 70`, ose edhe `y1 - y0 > 38` për përqindjen), që teksti të mos dalë jashtë kutisë së vogël.
- `pointer-events: none` te tekstet e lejon mausin të kalojë "përmes" tyre te drejtkëndëshi, ndaj tooltip-i dhe klik-u punojnë mbi gjithë kutinë.
**Pse `host.innerHTML = ""` në fillim të funksionit?** Çdo herë që filtri ndryshon, thirret `treemap(rows)` përsëri. Pa pastrimin e kontejnerit, SVG i ri do të shtohej poshtë të vjetrit dhe treemap-i do të dyfishohej.
 
### Provoni vetë
 
- Ndryshoni `domain([0.72, 0.92])` në `domain([0.78, 0.88])`: ngjyrat bëhen më të kontrastuara.
- Ndryshoni `d3.interpolateRdYlGn` në `d3.interpolateBlues` për shkallë blu.
- Shtoni `console.log(root.leaves().length)` pas layout-it: duhet 11 pa filtër dhe 3 për Ekonominë.
- Si do ta ndryshonit që madhësia të jetë numri i studentëve në vend të provimeve?
> ✅ **Pika e kontrollit 4:** pa filtër shihni **11 kuti** të grupuara në 4 fakultete, me **Marketing** të gjelbër dhe **Siguri Kibernetike** e **Psikologji** në portokalli. Pas zgjedhjes së Ekonomisë mbeten **3 kuti**.
 
### Tooltip dhe klik (opsionale)
 
**4.5** Në rreshtin `kuti.append("rect")...` shtoni, para `;` të fundit, këto ngjarje (tooltip dhe klik):
 
```js
  .on("mousemove", (ev, d) => {
    tip.style.display = "block";
    tip.style.left = ev.clientX + 14 + "px"; tip.style.top = ev.clientY + 14 + "px";
    tip.innerHTML = `<b>${d.data.name}</b><br>${d.data.fakulteti}<br>Provime: ${fmtInt(d.data.provime)}<br>Kalueshmëria: ${fmtPct(d.data.kalueshmeria)}`;
  })
  .on("mouseleave", () => tip.style.display = "none")
  .on("click", (ev, d) => {
    fakultetiZgjedhur = fakultetiZgjedhur === d.data.fakulteti ? TOTAL : d.data.fakulteti;
    $("fakulteti").value = fakultetiZgjedhur; përditëso();
  })
```
 
![Tooltip](img/pjesa4_tooltip.png)
 
### Çfarë bën ky kod
 
- `.on("mousemove", ...)` ekzekutohet sa herë lëviz mausi mbi një kuti: e shfaq `#tip`, e vendos pranë kursorit (`ev.clientX`, `ev.clientY`; `#tip` është `position: fixed`, ndaj përdorim koordinatat e dritares) dhe e mbush me emrin, fakultetin, provimet dhe kalueshmërinë. `d` është e dhëna e kutisë mbi të cilën është mausi.
- `.on("mouseleave", ...)` e fsheh tooltip-in.
- `.on("click", ...)` zgjedh fakultetin e kutisë (`d.data.fakulteti`). Nëse ai fakultet është tashmë i zgjedhur, e kthen te `TOTAL` (klik i dytë shfaq të gjitha). Pastaj e përditëson dropdown-in (`$("fakulteti").value = ...`) dhe thërret `përditëso()`.
Vini re se klik-u përdor të njëjtën rrugë si dropdown-i: ndryshon `fakultetiZgjedhur` dhe thërret `përditëso()`. Ky është përfitimi i një gjendjeje të vetme.
 
> ✅ **Pika e kontrollit 5:** mausi mbi një kuti tregon emrin, fakultetin, provimet dhe kalueshmërinë. Klik mbi një kuti zgjedh fakultetin e saj; klik i dytë e kthen te "Të gjitha".
 
![Pas klikut në një kuti](img/pjesa4_klik_filtri.png)
 
---
 
## Çfarë ndërtuat
 
Katër pjesë dhe një faqe e plotë interaktive. Përmbledhje e asaj që bën çdo pjesë dhe ku e keni parë në Power BI:
 
| Pjesa | Në kod | Në Power BI |
|---|---|---|
| 1 | `kpi()` + `renderKpi()` | Matjet DAX dhe kartat |
| 2 | Chart.js (`grupo`, `Chart`, `update()`) | Vizualet bar, kolona dhe vijë |
| 3 | `fakultetiZgjedhur` + `përditëso()` | Slicer dhe cross-filtering |
| 4 | D3 (`hierarchy`, `treemap`, SVG) | Vizuali Treemap |
 
Dallimi kryesor që e provuat vetë: në Power BI motori përditëson raportin; në kod e përditësoni ju, prandaj mendoni për gjendjen (një variabël) dhe për një funksion që rivizaton gjithçka.
 
---
 
## Bonus dhe detyrë e pavarur
 
| Niveli | Detyra | Ndihmë |
|---|---|---|
| E lehtë | Shtoni grafik të tretë: kalueshmëria sipas afatit (Janar, Qershor, Shtator). | Kopjoni `chViti`, ndryshoni `grupo(rows, "afati")`. Shtoni `<canvas>` te `index.html`. |
| Mesatare | Shtoni "Nota mesatare" në tooltip-in e treemap-it. | Shtoni `mesatarja: d3.mean(pg, r => r.nota)` te programi. |
| E vështirë | Histogram i notave 5–10 me D3 (shtylla, boshte, etiketa; nota 5 me të kuqe). | `d3.rollup`, `d3.scaleBand`, `d3.scaleLinear`, `d3.axisBottom`. |
 
Shembull i rezultatit të bonuseve:
 
![Bonus](img/bonus.png)
 
### Reflektim (3–4 fjali)
 
- Cilat tri gjëra ishin më të lehta në Power BI dhe cilat tri më të lehta me kod?
- Në ç'rast do të zgjidhnit kodin për një raport të vërtetë të fakultetit dhe në ç'rast Power BI? Mos harroni çështjen e të dhënave personale.
---
 
## Gabimet më të zakonshme
 
| Simptoma | Shkaku më i shpeshtë | Zgjidhja |
|---|---|---|
| Faqe bosh; Console: `DATA is not defined` | `data.js` mungon ose është pas `app.js` | `data.js` para `app.js` në `index.html` |
| Grafiku ka lartësi zero | Kontejneri pa lartësi | `.box` me `height`, `maintainAspectRatio: false` |
| Grafiku nuk ndryshon me filtrin | Mungon `chart.update()` | Thirre pas çdo ndryshimi të të dhënave |
| Kalueshmëria del `0.832` | Mungon formatimi | Përdor `fmtPct(x)` |
| Treemap pa etiketa fakulteti | `paddingTop` para `paddingOuter` | `paddingOuter(2)` pastaj `paddingTop(18)` |
| Treemap dyfishohet pas filtrit | Kontejneri nuk pastrohet | `host.innerHTML = ""` në fillim (është tashmë në template) |
| `Uncaught SyntaxError` | Mungon `)`, `}` ose presje | Shiko numrin e rreshtit në Console |
 
## Tabela e kontrollit përfundimtar
 
| Filtri | Provime | Kalueshmëria | Nuk ka kaluar | Nota mesatare | Kuti në treemap |
|---|---|---|---|---|---|
| Të gjitha fakultetet | 3,727 | 83.20% | 626 | 7.04 | 11 |
| Fakulteti i Ekonomisë | 1,167 | 84.58% | 180 | 7.07 | 3 |
 
**Burime:** [chartjs.org](https://www.chartjs.org) · [d3js.org](https://d3js.org) · [galeria e D3](https://observablehq.com/@d3/gallery) · [vega.github.io/vega-lite](https://vega.github.io/vega-lite/)
 