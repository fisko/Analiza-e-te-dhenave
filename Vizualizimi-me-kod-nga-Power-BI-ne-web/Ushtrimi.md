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

---

## Pjesa 0 · Hapni projektin (5 minuta)

**0.1** Shkarkoni dosjen `ushtrimi_fillestar` (ose klononi repo-n) në një **dosje të re e të zbrazët**, p.sh. `C:\UNT\Ora6`.

**0.2** Hapni dosjen në VS Code (File → Open Folder) dhe hapni `app.js`. Lexoni komentin në krye dhe shihni vendet `TODO`.

**0.3** Hapni `index.html` me dy klikime. Duhet të shihni kokën blu dhe katër karta me vlerën **–**, plus dy kuti të zbrazëta.


![Gjendja fillestare](img/pjesa0_fillestari.png)

**0.4** Shtypni **F12** → tab **Console**. Duhet të shihni: `Rreshta në DATA: 3727`.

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

> ✅ **Pika e kontrollit 5:** mausi mbi një kuti tregon emrin, fakultetin, provimet dhe kalueshmërinë. Klik mbi një kuti zgjedh fakultetin e saj; klik i dytë e kthen te "Të gjitha".

![Pas klikut në një kuti](img/pjesa4_klik_filtri.png)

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
