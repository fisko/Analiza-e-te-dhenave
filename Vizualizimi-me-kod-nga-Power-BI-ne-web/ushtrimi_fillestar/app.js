// ============================================================
//  UNT – Pasqyra e Provimeve  |  TEMPLATE PËR STUDENTËT
//  DATA vjen nga data.js: një rresht = një provim, p.sh.
//  { id, studenti, programi, fakulteti, lenda, ects, profesori,
//    afati, viti, nota, kaluar }      (kaluar = 1 nëse nota >= 6)
//  Plotëso vendet me  TODO  sipas Word-it. Provo shpesh në shfletues (F5).
// ============================================================

// ---------- Ndihmës (gati, mos i ndrysho) ----------
const $ = id => document.getElementById(id);
const fmtInt = n => n.toLocaleString("en-US");
const fmtPct = x => (x * 100).toFixed(2) + "%";
const TOTAL = "Të gjitha fakultetet";

// Kontrollo se të dhënat u ngarkuan: hap Console (F12) dhe shiko numrin
console.log("Rreshta në DATA:", DATA.length);

// ---------- PJESA 1: KPI nga të dhënat ----------
function kpi(rows) {
  // TODO 1.1: llogarit provime (numri i rreshtave)
  // TODO 1.2: llogarit kaluar (rreshtat me kaluar === 1) dhe nukKaluar
  // TODO 1.3: llogarit kalueshmeria (kaluar / provime) dhe mesatarja e notës (d3.mean)
  return { provime: 0, kaluar: 0, nukKaluar: 0, kalueshmeria: 0, mesatarja: 0 };
}

function renderKpi(rows) {
  const k = kpi(rows);
  // TODO 1.4: shkruaj vlerat në elementet me id: kpi-provime, kpi-kalueshmeria, kpi-nuk-kaluar, kpi-mesatarja
  //           (përdor fmtInt dhe fmtPct; mesatarja me .toFixed(2))
}

// ---------- PJESA 2: grafikët me Chart.js ----------
// grupo(rows, "programi") -> [{ key, provime, kalueshmeria }]
function grupo(rows, fushe) {
  // TODO 2.1: grupo rreshtat sipas fushës (d3.group ose një objekt) dhe për çdo grup kthe
  //           { key, provime, kalueshmeria }
  return [];
}

let chProgrami, chViti;

function krijoGrafikët() {
  // TODO 2.2: krijo chProgrami = new Chart($("chart-programi"), {...})  -> bar horizontal (indexAxis: "y")
  // TODO 2.3: krijo chViti = new Chart($("chart-viti"), {...})  -> kolona (provime) + vijë (kalueshmëria, boshti i dytë y1)
  //           Mund të nisësh me të dhëna boshe: labels: [], data: []
}

function përditësoGrafikët(rows) {
  // TODO 2.4: llogarit grupo(rows, "programi"), rendit nga kalueshmëria më e lartë,
  //           vendos chProgrami.data.labels / datasets[0].data dhe thirr chProgrami.update()
  // TODO 2.5: njëlloj për "viti" (rendit sipas vitit) me chViti
}

// ---------- PJESA 3: filtri (dropdown) ----------
let fakultetiZgjedhur = TOTAL;
const rreshtat = () => fakultetiZgjedhur === TOTAL ? DATA : DATA.filter(r => r.fakulteti === fakultetiZgjedhur);

function krijoFiltrin() {
  // TODO 3.1: nxirr listën unike të fakulteteve nga DATA (new Set) dhe shto TOTAL në fillim
  // TODO 3.2: mbushe <select id="fakulteti"> me <option>
  // TODO 3.3: në ngjarjen "change" ruaj fakultetiZgjedhur = sel.value dhe thirr përditëso()
}

// ---------- PJESA 4: treemap me D3 ----------
const tip = $("tip");
function treemap(rows) {
  const host = $("treemap");
  host.innerHTML = "";
  const W = host.clientWidth, H = host.clientHeight;
  // TODO 4.1: ndërto hierarkinë { name:"UNT", children:[ fakultet -> programe ] }
  //           ku çdo program ka { name, fakulteti, provime, kalueshmeria }
  // TODO 4.2: d3.hierarchy(...).sum(d => d.provime || 0)  pastaj d3.treemap().size([W, H]).paddingOuter(2).paddingTop(18).paddingInner(2)(root)
  //           (rendi i paddingOuter/paddingTop ka rëndësi!)
  // TODO 4.3: shkallë ngjyrash d3.scaleSequential(d3.interpolateRdYlGn).domain([0.72, 0.92])
  // TODO 4.4: vizato <svg>, <rect> për çdo root.leaves() me ngjyrë sipas kalueshmërisë, plus emrin e programit
  // TODO 4.5 (opsionale): tooltip me mousemove / mouseleave (elementi #tip)
  // TODO 4.6 (bonus): click në një kuti zgjedh fakultetin e saj (si dropdown-i)
}

// ---------- Orkestrimi ----------
function përditëso() {
  const rows = rreshtat();
  renderKpi(rows);
  përditësoGrafikët(rows);
  treemap(rows);
}

krijoFiltrin();
krijoGrafikët();
përditëso();
window.addEventListener("resize", () => treemap(rreshtat()));
