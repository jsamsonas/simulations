/* =====================================================================
   The Jamestown Lab · Station 4: The Data Lab
   Goal: the numbers lead students to conclude that Virginia was deadly
   mainly because of disease, and also because of conflict.
   Every figure is listed with its source at the bottom of the station.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

/* ---------- the data ---------- */
// Population, 1607-1610 (Hatch, The First Seventeen Years, NPS 1957).
// lo/hi = how close a student's click must be to count.
const POP = [
  {t:"May 1607",    v:104, lo:104, hi:104, show:"104",            what:"The first settlers land.", given:true},
  {t:"Fall 1607",   v:45,  lo:15,  hi:55,  show:"fewer than 50",  what:"No new ships have come yet."},
  {t:"Oct. 1608",   v:120, lo:95,  hi:145, show:"about 120",      what:"Two supply ships have brought new settlers."},
  {t:"Fall 1609",   v:500, lo:470, hi:530, show:"about 500",      what:"About 400 new settlers arrived in August."},
  {t:"Spring 1610", v:60,  lo:35,  hi:85,  show:"about 60",       what:"The next ships finally arrive in May."}
];
const YMAX = 600;

// The Company's own count (Samuel Wrote, via Encyclopedia Virginia).
const CALC = [
  {k:"c1", q:"In 1619, about <b>700</b> colonists lived in Virginia. Over the next three years, <b>3,570</b> more arrived. If nobody had died, how many people would Virginia have had?",
   lo:4270, hi:4270, hint:"Add the two numbers."},
  {k:"c2", q:"After the attack in March 1622, only <b>1,240</b> colonists were left. How many people were missing?",
   lo:3030, hi:3030, hint:"Subtract the people still alive from your first answer."},
  {k:"c3", q:"The 1622 attack killed as many as <b>347</b> colonists. How many of the missing people were <i>not</i> killed in the attack?",
   lo:2683, hi:2683, hint:"Subtract 347 from the number of people missing."},
  {k:"c4", q:"What percent of the missing people died in the attack? Round to the nearest whole number.",
   lo:11, hi:12, unit:"%", hint:"Divide 347 by the number of people missing. Then multiply by 100."}
];

const RANK = {
  conflict:  {nm:"Conflict with the Powhatan", sub:"attacks and war with the people who already lived here"},
  disease:   {nm:"Disease",                    sub:"sickness that spread through the colony"},
  starvation:{nm:"Starvation",                 sub:"not having enough food"}
};

/* ---------- station styles ---------- */
const CSS = `
.dl-plot{display:grid;grid-template-columns:minmax(0,250px) minmax(0,1fr);gap:18px;align-items:start;margin-top:14px}
@media (max-width:780px){.dl-plot{grid-template-columns:1fr}}
.ptable{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.ptable li{display:grid;grid-template-columns:1fr auto;column-gap:10px;padding:7px 10px;border:1px solid var(--rule);border-radius:4px;background:var(--paper)}
.ptable li.on{border-color:var(--gold);background:var(--sel);box-shadow:inset 3px 0 0 var(--gold)}
.ptable .d{font-weight:700}
.ptable .v{font-weight:700;text-align:right;font-variant-numeric:tabular-nums}
.ptable li.ok .v::after{content:" ✓";color:var(--ok)}
.ptable .w{grid-column:1/-1;font-size:.84rem;color:var(--ink-soft);line-height:1.35}
.plotbox{background:var(--paper);border:1px solid var(--rule);border-radius:4px;padding:8px 8px 4px}
svg.chart{width:100%;height:auto;display:block;touch-action:manipulation;cursor:crosshair}
svg.chart:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
svg.chart text{font-family:var(--f-body);fill:var(--ink-soft);font-size:13px}
svg.chart .ttl{font-weight:700;fill:var(--ink)}
svg.chart .grid{stroke:var(--rule);stroke-width:1}
svg.chart .base{stroke:var(--ink-soft);stroke-width:1}
svg.chart .band{fill:var(--sel)}
svg.chart .pt{fill:var(--va);stroke:var(--paper);stroke-width:2}
svg.chart .pv{fill:var(--ink);font-weight:700;paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round}
svg.chart .ghost{fill:none;stroke:var(--gold-ink);stroke-width:2}
svg.chart .gline{stroke:var(--gold-ink);stroke-width:1;stroke-dasharray:4 4}
svg.chart .gtxt{fill:var(--gold-ink);font-weight:700;paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round}
svg.chart .line{fill:none;stroke:var(--va);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.msg{min-height:2.6em;font-size:.95rem;margin:6px 4px 4px}
.msg .good{color:var(--ok);font-weight:700}
.calc{display:grid;gap:12px;margin-top:14px}
.step{border:1px solid var(--rule);border-radius:4px;padding:12px 14px;background:var(--paper)}
.step.ok{border-color:var(--ok)}
.step .ask{max-width:62ch}
.step .ans{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}
.step input{width:9.5em}
.step .fb{font-size:.92rem}
.step .fb.good{color:var(--ok);font-weight:700}
.waffle-wrap{display:grid;grid-template-columns:minmax(0,230px) minmax(0,1fr);gap:20px;align-items:center;margin-top:16px}
@media (max-width:620px){.waffle-wrap{grid-template-columns:1fr}}
.waffle{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;max-width:230px}
.waffle i{display:block;aspect-ratio:1/1;border-radius:2px;background:var(--va)}
.waffle i.a{background:var(--atk)}
.key{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.key li{display:grid;grid-template-columns:18px 1fr;gap:10px;align-items:start}
.sw{width:18px;height:18px;border-radius:3px;margin-top:3px}
.sw.va{background:var(--va)} .sw.ne{background:var(--ne)} .sw.atk{background:var(--atk)}
.key b{font-variant-numeric:tabular-nums}
.guess{display:grid;gap:8px;margin-top:12px;max-width:520px}
.guess output{font-weight:700;font-size:1.3rem;font-variant-numeric:tabular-nums}
.guess input[type=range]{width:100%;accent-color:var(--gold)}
.people{display:grid;gap:12px;margin-top:14px}
.prow{display:grid;grid-template-columns:minmax(0,170px) auto minmax(0,1fr);gap:12px;align-items:center}
@media (max-width:620px){.prow{grid-template-columns:1fr}}
.prow .who{font-weight:700}
.prow .figs{display:flex;gap:3px;flex-wrap:wrap}
.prow .figs svg{width:20px;height:30px}
.prow .val{font-size:.92rem;color:var(--ink-soft)}
.fig-dead{fill:var(--va)}
.fig-ne-dead{fill:var(--ne)}
.fig-lived{fill:none;stroke:var(--ink-soft);stroke-width:1.5}
.fig-man{fill:var(--ne)}
.fig-maybe{fill:none;stroke:var(--ne);stroke-width:1.5;stroke-dasharray:3 2}
.fig-woman{fill:var(--atk)}
.rb{display:grid;gap:6px;margin-top:16px}
.rb h3{font-family:var(--f-body);font-weight:700;font-size:1rem;margin-top:8px}
.rb-g{font-size:.85rem;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-soft);font-weight:700;margin-top:6px}
.rb-r{display:grid;grid-template-columns:minmax(0,110px) minmax(0,1fr) minmax(0,120px);gap:10px;align-items:center}
.rb-r .l{font-size:.92rem}
.rb-t{position:relative;height:16px;background:var(--well);border-radius:3px}
.rb-b{position:absolute;top:0;bottom:0;border-radius:4px;min-width:6px}
.rb-b.va{background:var(--va)} .rb-b.ne{background:var(--ne)}
.rb-r .v{font-weight:700;font-size:.92rem;font-variant-numeric:tabular-nums}
.rb-ax{display:grid;grid-template-columns:minmax(0,110px) minmax(0,1fr) minmax(0,120px);gap:10px}
.rb-ax .ticks{position:relative;height:18px;font-size:.78rem;color:var(--ink-soft)}
.rb-ax .ticks span{position:absolute;transform:translateX(-50%)}
.rb-ax .ticks span:first-child{transform:none}
.rb-ax .ticks span:last-child{transform:translateX(-100%)}
@media (max-width:560px){.rb-r{grid-template-columns:minmax(0,1fr) 84px;row-gap:2px;column-gap:8px}.rb-r .l{grid-column:1/-1}.rb-ax{grid-template-columns:minmax(0,1fr) 84px;gap:8px}.rb-ax > span:first-child{display:none}.rb-ax .ticks .mid{display:none}}
.callout{margin-top:16px;border-left:4px solid var(--va);background:var(--well);padding:10px 14px;border-radius:0 6px 6px 0}
.rank{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px;max-width:620px}
.rank li{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;border:1px solid var(--rule);border-left:4px solid var(--gold);border-radius:4px;padding:10px 12px;background:var(--paper)}
.rank .num{width:34px;height:34px;border-radius:50%;background:var(--ink);color:var(--panel);display:grid;place-items:center;font-weight:700;font-family:var(--f-head)}
.rank .nm{font-weight:700}
.rank .sub{display:block;font-size:.88rem;color:var(--ink-soft);font-weight:400}
.rank .mv{display:flex;gap:6px}
.rank .mv button{width:38px;height:34px;border:1px solid var(--ink-soft);background:transparent;border-radius:4px;cursor:pointer;font-weight:700}
.rank .mv button:hover{background:var(--sel)}
.rank .mv button[disabled]{opacity:.3;cursor:default}
.dl-done{display:flex;gap:10px;align-items:center;font-weight:700;color:var(--ok);margin-top:12px}
`;

/* ---------- helpers ---------- */
const st = () => LAB.store;
const save = () => LAB.save();
const num = s => { const n = parseFloat(String(s).replace(/[, %]/g, "")); return isNaN(n) ? null : n; };
const fmt = n => n.toLocaleString("en-US");
const NS = "http://www.w3.org/2000/svg";
function sv(tag, attrs, text){
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  return e;
}
function person(cls){
  return `<svg viewBox="0 0 20 30" aria-hidden="true"><circle class="${cls}" cx="10" cy="6" r="4.6"/><path class="${cls}" d="M4 28 V16 a6 6 0 0 1 12 0 V28 Z"/></svg>`;
}
function changed(){ if (LAB.onChange) LAB.onChange(); }

/* =====================================================================
   Card 1: plot the population
   ===================================================================== */
function mountPlot(root){
  const W = 560, H = 330, L = 50, R = 12, T = 34, B = 44;
  const pw = W - L - R, ph = H - T - B;
  const x = i => L + pw * (i + 0.5) / POP.length;
  const y = v => T + ph * (1 - v / YMAX);
  const svg = root.querySelector("#dl-plot");
  const table = root.querySelector("#dl-ptable");
  const msg = root.querySelector("#dl-plotmsg");
  const turn = root.querySelector("#dl-c1turn");

  if (st().plot == null) st().plot = 1;      // the first point is plotted for them
  let cur = st().plot, ghostV = 300, misses = 0;

  // static frame
  for (let v = 0; v <= YMAX; v += 100) {
    svg.appendChild(sv("line", {class: v ? "grid" : "base", x1: L, x2: W - R, y1: y(v), y2: y(v)}));
    svg.appendChild(sv("text", {x: L - 8, y: y(v) + 4, "text-anchor": "end"}, fmt(v)));
  }
  svg.appendChild(sv("text", {class: "ttl", x: 4, y: 14}, "Colonists alive"));
  const band = sv("rect", {class: "band", y: T, height: ph, width: pw / POP.length - 8});
  svg.insertBefore(band, svg.firstChild);
  POP.forEach((p, i) => svg.appendChild(sv("text", {x: x(i), y: H - B + 22, "text-anchor": "middle"}, p.t)));
  const line = sv("polyline", {class: "line", points: ""});
  svg.appendChild(line);
  const pts = sv("g", {});
  svg.appendChild(pts);
  const gl = sv("line", {class: "gline", x1: L, x2: L, y1: 0, y2: 0});
  const gc = sv("circle", {class: "ghost", r: 7, cx: 0, cy: 0});
  const gt = sv("text", {class: "gtxt", x: 0, y: 0});
  [gl, gc, gt].forEach(e => svg.appendChild(e));

  function rowsHTML(){
    table.innerHTML = POP.map((p, i) =>
      `<li class="${i === cur ? "on" : ""} ${i < cur ? "ok" : ""}"><span class="d">${p.t}</span><span class="v">${p.show}</span><span class="w">${p.what}</span></li>`).join("");
  }
  function drawPoints(){
    pts.innerHTML = "";
    const done = POP.slice(0, cur);
    done.forEach((p, i) => {
      pts.appendChild(sv("circle", {class: "pt", cx: x(i), cy: y(p.v), r: 6}));
      pts.appendChild(sv("text", {class: "pv", x: x(i), y: y(p.v) - 12, "text-anchor": "middle"}, i === 1 ? "under 50" : fmt(p.v)));
    });
    line.setAttribute("points", cur >= POP.length ? POP.map((p, i) => x(i) + "," + y(p.v)).join(" ") : "");
  }
  function drawGhost(){
    const on = cur < POP.length;
    [gl, gc, gt, band].forEach(e => e.style.display = on ? "" : "none");
    if (!on) return;
    band.setAttribute("x", x(cur) - (pw / POP.length - 8) / 2);
    gl.setAttribute("y1", y(ghostV)); gl.setAttribute("y2", y(ghostV)); gl.setAttribute("x2", x(cur));
    gc.setAttribute("cx", x(cur)); gc.setAttribute("cy", y(ghostV));
    gt.setAttribute("x", x(cur) + 12); gt.setAttribute("y", y(ghostV) + 4); gt.textContent = "≈ " + fmt(ghostV);
  }
  function prompt(){
    if (cur >= POP.length) {
      msg.innerHTML = `<span class="good">✓ Graph finished.</span> Now look at the shape of your line.`;
      turn.hidden = false;
      svg.setAttribute("aria-label", "Finished line graph of Jamestown's population, 1607 to 1610: " + POP.map(p => p.t + ", " + p.show).join("; "));
      svg.style.cursor = "default";
      svg.removeAttribute("tabindex");
      return;
    }
    const p = POP[cur];
    msg.innerHTML = `Point ${cur + 1} of ${POP.length}: <b>${p.t}</b>, ${p.show} colonists. Click the highlighted column at that height.` +
      (misses >= 2 ? `<br><span class="muted">Tip: find the number on the left side first, then click straight across from it.</span>` : "");
  }
  function refresh(){ rowsHTML(); drawPoints(); drawGhost(); prompt(); }

  function place(v){
    const p = POP[cur];
    if (v >= p.lo && v <= p.hi) {
      cur++; misses = 0; st().plot = cur; save(); changed();
      refresh();
      if (cur < POP.length) msg.innerHTML = `<span class="good">✓ Good.</span> ` + msg.innerHTML;
    } else {
      misses++;
      msg.innerHTML = `${v > p.hi ? "Too high" : "Too low"}: you picked about <b>${fmt(v)}</b>, but the number for ${p.t} is <b>${p.show}</b>. Check the scale on the left and try again.` +
        (misses >= 2 ? `<br><span class="muted">Tip: find ${p.show.replace("about ", "")} on the left side first, then click straight across from it.</span>` : "");
    }
  }
  function toV(evt){
    const pt = svg.createSVGPoint(); pt.x = evt.clientX; pt.y = evt.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    const v = Math.round(((1 - (p.y - T) / ph) * YMAX) / 10) * 10;
    return Math.max(0, Math.min(YMAX, v));
  }
  svg.addEventListener("pointermove", e => { if (cur < POP.length) { ghostV = toV(e); drawGhost(); } });
  svg.addEventListener("click", e => { if (cur < POP.length) { ghostV = toV(e); drawGhost(); place(ghostV); } });
  svg.addEventListener("keydown", e => {
    if (cur >= POP.length) return;
    const step = e.shiftKey ? 50 : 10;
    if (e.key === "ArrowUp")   { ghostV = Math.min(YMAX, ghostV + step); drawGhost(); e.preventDefault(); }
    if (e.key === "ArrowDown") { ghostV = Math.max(0, ghostV - step); drawGhost(); e.preventDefault(); }
    if (e.key === "Enter" || e.key === " ") { place(ghostV); e.preventDefault(); }
  });
  refresh();
}

/* =====================================================================
   Card 2: the Company's own count
   ===================================================================== */
function mountCalc(root){
  const box = root.querySelector("#dl-calc");
  const after = root.querySelector("#dl-c2after");
  box.innerHTML = CALC.map((c, i) => `
    <div class="step" id="dl-${c.k}">
      <p class="ask"><b>${i + 1}.</b> ${c.q}</p>
      <div class="ans">
        <input type="text" inputmode="decimal" id="dl-in-${c.k}" autocomplete="off" aria-label="Answer to step ${i + 1}">${c.unit ? "<span>" + c.unit + "</span>" : ""}
        <button class="btn" type="button" data-check="${i}">Check</button>
        <span class="fb" aria-live="polite"></span>
      </div>
    </div>`).join("");

  function show(){
    let open = true;
    CALC.forEach((c, i) => {
      const el = box.querySelector("#dl-" + c.k);
      const solved = st()[c.k] != null;
      el.hidden = !open;
      el.classList.toggle("ok", solved);
      const inp = el.querySelector("input"), btn = el.querySelector("button"), fb = el.querySelector(".fb");
      if (solved) { inp.value = st()[c.k]; inp.disabled = true; btn.hidden = true; fb.className = "fb good"; fb.textContent = "✓ Correct"; }
      open = open && solved;
    });
    after.hidden = st().c4 == null;
  }
  box.addEventListener("click", e => {
    const b = e.target.closest("[data-check]"); if (!b) return;
    check(+b.dataset.check);
  });
  box.addEventListener("keydown", e => {
    if (e.key !== "Enter" || e.target.tagName !== "INPUT") return;
    check(CALC.findIndex(c => "dl-in-" + c.k === e.target.id));
  });
  function check(i){
    const c = CALC[i], el = box.querySelector("#dl-" + c.k);
    const v = num(el.querySelector("input").value), fb = el.querySelector(".fb");
    if (v != null && v >= c.lo && v <= c.hi) {
      st()[c.k] = c.unit ? String(v) : fmt(v); save(); changed(); show();
      const nxt = CALC[i + 1] && box.querySelector("#dl-in-" + CALC[i + 1].k);
      if (nxt) nxt.focus();
    } else {
      fb.className = "fb";
      fb.innerHTML = (v == null ? "Type a number first. " : "Not quite. ") + `<span class="muted">Hint: ${c.hint}</span>`;
    }
  }
  // the 100-square chart: 11 attack, 89 everything else
  const w = root.querySelector("#dl-waffle");
  w.innerHTML = Array.from({length: 100}, (_, i) => `<i class="${i < 11 ? "a" : ""}"></i>`).join("");
  show();
}

/* =====================================================================
   Card 3: predict, then dying at every age
   ===================================================================== */
function mountAges(root){
  const rng = root.querySelector("#dl-guess"), out = root.querySelector("#dl-guessout");
  const lock = root.querySelector("#dl-lock"), reveal = root.querySelector("#dl-reveal");
  const mine = root.querySelector("#dl-mine");
  rng.addEventListener("input", () => { out.textContent = rng.value + " out of 10"; });
  function figs(n, dead){ let s = ""; for (let i = 0; i < 10; i++) s += person(i < n ? dead : "fig-lived"); return s; }
  root.querySelector("#dl-figs-va").innerHTML = figs(5, "fig-dead");
  root.querySelector("#dl-figs-ne").innerHTML = figs(4, "fig-ne-dead");
  function show(){
    const g = st().guess;
    if (g == null) { reveal.hidden = true; return; }
    rng.value = g; rng.disabled = true; lock.hidden = true;
    out.textContent = g + " out of 10";
    reveal.hidden = false;
    const diff = g - 5;
    mine.innerHTML = `You guessed <b>${g}</b>. ` + (Math.abs(diff) <= 1 ? "That's close to what historians found." :
      diff < 0 ? "Historians found it was even worse than you guessed." : "It was a little better than you guessed, but still terrible.");
  }
  lock.addEventListener("click", () => { st().guess = +rng.value; save(); changed(); show(); });
  show();
}

/* =====================================================================
   Card 4: who replaces the dead?
   ===================================================================== */
function mountRatio(root){
  const inp = root.querySelector("#dl-ratio"), btn = root.querySelector("#dl-ratiobtn"), fb = root.querySelector("#dl-ratiofb");
  const after = root.querySelector("#dl-c4after");
  const row = (men, maybe) => { let s = ""; for (let i = 0; i < men; i++) s += person(i >= men - maybe ? "fig-maybe" : "fig-man"); return s + person("fig-woman"); };
  root.querySelector("#dl-figs-arrive").innerHTML = row(6, 0);
  root.querySelector("#dl-figs-va17").innerHTML = row(4, 1);
  function show(){
    const r = st().ratio;
    after.hidden = r == null;
    if (r != null) { inp.value = r; inp.disabled = true; btn.hidden = true; fb.className = "fb good"; fb.textContent = "✓ Correct: about 2.3 males for every female."; }
  }
  function check(){
    const v = num(inp.value);
    if (v != null && v >= 2.2 && v <= 2.4) { st().ratio = String(v); save(); changed(); show(); }
    else { fb.className = "fb"; fb.innerHTML = (v == null ? "Type a number first. " : "Not quite. ") + '<span class="muted">Hint: divide 122 by 53, then round to one decimal place.</span>'; }
  }
  btn.addEventListener("click", check);
  inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
  show();
}

/* =====================================================================
   Wrap-up: rank the dangers
   ===================================================================== */
function mountRank(root){
  const ol = root.querySelector("#dl-rank"), live = root.querySelector("#dl-ranklive");
  if (!Array.isArray(st().rank)) st().rank = ["conflict", "disease", "starvation"];
  function draw(){
    const r = st().rank;
    ol.innerHTML = r.map((k, i) => `<li><span class="num" aria-hidden="true">${i + 1}</span>
      <span class="nm">${RANK[k].nm}<span class="sub">${RANK[k].sub}</span></span>
      <span class="mv"><button type="button" data-k="${k}" data-d="-1" aria-label="Move ${RANK[k].nm} up" ${i === 0 ? "disabled" : ""}>↑</button><button type="button" data-k="${k}" data-d="1" aria-label="Move ${RANK[k].nm} down" ${i === r.length - 1 ? "disabled" : ""}>↓</button></span></li>`).join("");
  }
  ol.addEventListener("click", e => {
    const b = e.target.closest("button[data-k]"); if (!b) return;
    const r = st().rank, i = r.indexOf(b.dataset.k), j = i + (+b.dataset.d);
    if (j < 0 || j >= r.length) return;
    [r[i], r[j]] = [r[j], r[i]];
    st().rankTouched = true; save(); changed(); draw();
    live.textContent = RANK[b.dataset.k].nm + " is now number " + (j + 1) + ".";
    const again = ol.querySelector(`button[data-k="${b.dataset.k}"][data-d="${b.dataset.d}"]`);
    (again && !again.disabled ? again : ol.querySelector(`button[data-k="${b.dataset.k}"]:not([disabled])`))?.focus();
  });
  draw();
}

/* =====================================================================
   The station page
   ===================================================================== */
function mount(el, ctx){
  if (!document.getElementById("dl-css")) {
    const s = document.createElement("style"); s.id = "dl-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The Jamestown Lab · Station ${ctx.number} · Data</div>
    <h1>The Data Lab</h1>
    <p class="lede">Historians can't interview the people of early Jamestown, but they can count them. Work through the four data cards in order. At the end, you'll decide what the numbers say was the biggest danger.</p>
    <p class="minidq">Lab question: <b>Jamestown almost died. Why, and what saved it?</b> This station is about the first half: <b>why it almost died.</b></p>
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">Card 1 of 4 · 1607–1610</span><h2>The population roller coaster</h2></header>
    <p class="intro">Ships kept bringing new colonists to Jamestown, and the colony kept losing them. Plot the five numbers to see what happened. The first point is done for you.</p>
    <div class="dl-plot">
      <ol class="ptable" id="dl-ptable" aria-label="Population of Jamestown, 1607 to 1610"></ol>
      <div class="plotbox">
        <svg class="chart" id="dl-plot" viewBox="0 0 560 330" tabindex="0" role="img"
          aria-label="Graph for plotting Jamestown's population. Use the up and down arrow keys to choose a number, then press Enter to plot it."></svg>
        <p class="msg" id="dl-plotmsg" aria-live="polite"></p>
      </div>
    </div>
    <div class="turn" id="dl-c1turn" hidden>
      <label for="dl-d1">Your line crashed twice. Look at the dates. Using your notes, what caused each crash?</label>
      <textarea id="dl-d1" data-key="d1"></textarea>
    </div>
  </section>

  <section class="card">
    <header><span class="n">Card 2 of 4 · 1619–1622</span><h2>Where did 3,000 people go?</h2></header>
    <p class="intro">In the early 1620s, a Virginia Company member named Samuel Wrote went through the Company's records to find out what had happened to everyone who came to Virginia. Do his math.</p>
    <div class="calc" id="dl-calc"></div>
    <div id="dl-c2after" hidden>
      <div class="waffle-wrap">
        <div class="waffle" id="dl-waffle" role="img" aria-label="100 squares standing for the missing colonists: 11 killed in the 1622 attack, 89 lost to other causes, mostly disease"></div>
        <ul class="key">
          <li><span class="sw atk"></span><span><b>11 out of 100</b> missing colonists were killed in the 1622 attack.</span></li>
          <li><span class="sw va"></span><span><b>89 out of 100</b> were lost some other way. A few may have sailed home to England, but most died of disease.</span></li>
        </ul>
      </div>
      <p class="tip"><b>HIPP the numbers.</b> Numbers have authors too. Wrote's count comes from the Company's own records, and other counts from the time are a little different. Historians treat numbers like these as close estimates, not exact facts.</p>
      <div class="turn">
        <label for="dl-d2">From 1619 to 1622, which killed more colonists: the attack, or disease? Use at least one number from your math.</label>
        <textarea id="dl-d2" data-key="d2"></textarea>
      </div>
    </div>
  </section>

  <section class="card">
    <header><span class="n">Card 3 of 4 · the 1600s</span><h2>Dying at every age</h2></header>
    <p class="intro">Was Virginia more dangerous than New England, where the Pilgrims and Puritans settled? Make a prediction first.</p>
    <div class="guess">
      <label for="dl-guess"><b>Before you look:</b> out of 10 children born in early Virginia or Maryland, how many do you think died before they turned 20?</label>
      <input type="range" id="dl-guess" min="0" max="10" step="1" value="3">
      <div class="row"><output id="dl-guessout" for="dl-guess">3 out of 10</output><button class="btn primary" type="button" id="dl-lock">Lock in my guess</button></div>
    </div>
    <div id="dl-reveal" hidden>
      <p style="margin-top:14px" id="dl-mine"></p>
      <div class="people" aria-label="Children who died before age 20, out of 10">
        <div class="prow"><span class="who">Virginia &amp; Maryland</span><span class="figs" id="dl-figs-va"></span><span class="val">about 5 out of 10 (45–55%)</span></div>
        <div class="prow"><span class="who">New England</span><span class="figs" id="dl-figs-ne"></span><span class="val">about 4 out of 10 (35–40%)</span></div>
      </div>

      <div class="rb" role="group" aria-label="Share of children who died young">
        <h3>Children who died young</h3>
        <p class="rb-g">Before their 1st birthday</p>
        <div class="rb-r"><span class="l">Virginia &amp; Maryland</span><span class="rb-t"><span class="rb-b va" style="left:25%;width:8%" title="Virginia &amp; Maryland: 1 in 4 to 1 in 3 (25–33%)"></span></span><span class="v">25–33%</span></div>
        <div class="rb-r"><span class="l">New England</span><span class="rb-t"><span class="rb-b ne" style="left:18%;width:2%" title="New England: 18–20%"></span></span><span class="v">18–20%</span></div>
        <p class="rb-g">Before age 20</p>
        <div class="rb-r"><span class="l">Virginia &amp; Maryland</span><span class="rb-t"><span class="rb-b va" style="left:45%;width:10%" title="Virginia &amp; Maryland: 45–55%"></span></span><span class="v">45–55%</span></div>
        <div class="rb-r"><span class="l">New England</span><span class="rb-t"><span class="rb-b ne" style="left:35%;width:5%" title="New England: 35–40%"></span></span><span class="v">35–40%</span></div>
        <div class="rb-ax"><span></span><span class="ticks"><span style="left:0">0%</span><span class="mid" style="left:25%">25%</span><span style="left:50%">50%</span><span class="mid" style="left:75%">75%</span><span style="left:100%">100%</span></span><span></span></div>
        <p class="muted" style="font-size:.85rem">Each bar shows the range historians estimate.</p>

        <h3>Men who made it to about age 20 died, on average, at age...</h3>
        <div class="rb-r"><span class="l">Maryland</span><span class="rb-t"><span class="rb-b va" style="left:25%;width:28.75%" title="Maryland: lived from about 20 to about 43"></span></span><span class="v">about 43</span></div>
        <div class="rb-r"><span class="l">Plymouth</span><span class="rb-t"><span class="rb-b ne" style="left:25%;width:61.25%" title="Plymouth: lived from about 20 to about 69"></span></span><span class="v">about 69</span></div>
        <div class="rb-ax"><span></span><span class="ticks"><span style="left:0">age 0</span><span style="left:25%">20</span><span class="mid" style="left:50%">40</span><span class="mid" style="left:75%">60</span><span style="left:100%">80</span></span><span></span></div>
        <p class="muted" style="font-size:.85rem">The Maryland figure is for men who came over at about 20 and survived their first year or two in the colony.</p>
      </div>

      <p class="callout"><b>The first year was the most dangerous.</b> Colonists called it their "seasoning." In the earliest years, historians estimate that 20 to 30 out of every 100 newcomers died during it.</p>
      <span class="when">When and where: mostly Virginia and Maryland in the mid-to-late 1600s. Early Jamestown had almost no children to count.</span>

      <div class="turn">
        <label for="dl-d3">Compare the two places at one age, using a number from each. Then use your notes: why was the Chesapeake (Virginia &amp; Maryland) so much deadlier?</label>
        <textarea id="dl-d3" data-key="d3"></textarea>
      </div>
    </div>
  </section>

  <section class="card">
    <header><span class="n">Card 4 of 4 · 1620–1625</span><h2>Who replaces the dead?</h2></header>
    <p class="intro">A population grows in two ways: babies are born, or new people arrive. Babies need families. So who lived in Virginia?</p>
    <div class="step" style="margin-top:12px">
      <p class="ask">In early 1625, Jamestown had <b>122 males</b> and <b>53 females</b>. About how many males were there for every female? Round to one decimal place.</p>
      <div class="ans"><input type="text" inputmode="decimal" id="dl-ratio" autocomplete="off" aria-label="Males for every female"><button class="btn" type="button" id="dl-ratiobtn">Check</button><span class="fb" id="dl-ratiofb" aria-live="polite"></span></div>
    </div>
    <div id="dl-c4after" hidden>
      <p style="margin-top:14px">Jamestown was the colony's main town. The rest of Virginia was even more lopsided.</p>
      <div class="people">
        <div class="prow"><span class="who">People arriving in Virginia</span><span class="figs" id="dl-figs-arrive"></span><span class="val">about 6 men for every 1 woman</span></div>
        <div class="prow"><span class="who">Virginia, most of the 1600s</span><span class="figs" id="dl-figs-va17"></span><span class="val">3 to 4 men for every 1 woman</span></div>
      </div>
      <ul class="key" style="margin-top:12px"><li><span class="sw ne"></span><span>men (dashed outline: "or 3")</span></li><li><span class="sw atk"></span><span>women</span></li></ul>
      <p style="margin-top:14px">The Virginia Company knew this was a problem. In 1620 it shipped about <b>90</b> young women to the colony to marry colonists, and <b>57</b> more in 1621.</p>
      <div class="turn">
        <label for="dl-d4">Most colonists died young, and few babies were born. So how did Virginia's population keep going? What would have happened if the ships had stopped coming?</label>
        <textarea id="dl-d4" data-key="d4"></textarea>
      </div>
    </div>
  </section>

  <section class="card">
    <header><span class="n">Put it together</span><h2>Rank the dangers</h2></header>
    <p class="intro">Based on the data, put these in order from <b>most deadly (1)</b> to <b>least deadly (3)</b>. Use the arrows to move them.</p>
    <ol class="rank" id="dl-rank"></ol>
    <p class="sr" id="dl-ranklive" aria-live="polite" style="position:absolute;left:-9999px"></p>
    <div class="turn">
      <label for="dl-why">Defend your ranking. Use at least two numbers from the Data Lab.</label>
      <textarea id="dl-why" data-key="rankWhy"></textarea>
    </div>
  </section>

  <section class="card">
    <header><span class="n">Hold on to this</span><h2>So why did they keep coming?</h2></header>
    <p class="intro">You've seen the odds. Still, thousands of people kept sailing to Virginia.</p>
    <div class="turn">
      <label for="dl-bridge">Why do you think people kept coming anyway? Make your best guess. You'll test it at the next station, the Document Desk.</label>
      <textarea id="dl-bridge" data-key="bridge"></textarea>
    </div>
  </section>

  <section class="card foot">
    <header><span class="n">Save your work</span><h2>Copy your Data Lab answers</h2></header>
    <p class="muted" style="font-size:.92rem">Your answers also go into your Lab Report automatically. Copy them here only if Mr. Sam asks you to turn in this station by itself.</p>
    <div class="idrow">
      <div class="turn" style="margin:0"><label for="dl-name">Your name</label><input type="text" id="dl-name" data-key="name" autocomplete="name"></div>
      <div class="turn" style="margin:0"><label for="dl-period">Class period</label><input type="text" id="dl-period" data-key="period" inputmode="numeric"></div>
    </div>
    <div class="row"><button class="btn primary" type="button" id="dl-copy">Copy my Data Lab answers</button><a class="btn" href="#">Back to the lab</a><span class="status" id="dl-copystatus" aria-live="polite"></span></div>
    <textarea id="dl-out" class="out" readonly aria-label="Your Data Lab answers, ready to paste" hidden></textarea>
    <details class="src">
      <summary>Where these numbers come from</summary>
      <ul>
        <li>Population, 1607–1610, and Jamestown's males and females in 1625: Charles E. Hatch Jr., <i>The First Seventeen Years: Virginia, 1607–1624</i> (National Park Service, 1957).</li>
        <li>Samuel Wrote's count, 1619–1622, and the 1622 attack: Encyclopedia Virginia, "Virginia Company of London."</li>
        <li>Children who died young in Virginia and Maryland: Mary Ann Mason, <i>From Father's Property to Children's Rights</i> (1994).</li>
        <li>Children who died young in New England, and how long Plymouth men lived: Digital History (University of Houston), "The Peopling of America."</li>
        <li>How long Maryland men lived, and deaths during "seasoning": Lois Green Carr, "From Servant to Freeholder," <i>Maryland Historical Magazine</i>, using a study by Lorena Walsh and Russell Menard.</li>
        <li>Men for every woman, and the women sent in 1620 and 1621: Encyclopedia Virginia, "Women in Colonial Virginia."</li>
      </ul>
    </details>
  </section>
  </div>`;

  mountPlot(el); mountCalc(el); mountAges(el); mountRatio(el); mountRank(el);

  el.querySelector("#dl-copy").addEventListener("click", () => {
    const out = el.querySelector("#dl-out"); out.hidden = false;
    const txt = LAB.header("THE JAMESTOWN LAB: Data Lab").concat(lines()).join("\n");
    const blanks = ["d1","d2","d3","d4","rankWhy","bridge","name"].filter(k => !LAB.filled(k)).length;
    LAB.copy(txt, el.querySelector("#dl-copystatus"), out,
      blanks ? `Copied. Heads up: ${blanks} answer${blanks > 1 ? "s are" : " is"} still blank.` : "Copied! Now paste it into Canvas.");
  });
}

/* ---------- for the hub and the lab report ---------- */
function done(){
  const s = st();
  return (s.plot || 0) >= POP.length && s.c4 != null && s.guess != null && s.ratio != null && !!s.rankTouched &&
    ["d1","d2","d3","d4","rankWhy","bridge"].every(k => LAB.filled(k));
}
function lines(){
  const s = st(), a = LAB.ans;
  const r = Array.isArray(s.rank) ? s.rank : ["conflict","disease","starvation"];
  return [
    "CARD 1. Population, 1607-1610 (graph " + ((s.plot || 0) >= POP.length ? "finished" : "not finished") + ")",
    "What caused each crash?", a("d1"), "",
    "CARD 2. Samuel Wrote's count, 1619-1622",
    "Expected: " + (s.c1 || "?") + "   Missing: " + (s.c2 || "?") + "   Not killed in the attack: " + (s.c3 || "?") + "   Percent killed in the attack: " + (s.c4 != null ? String(s.c4).replace("%", "") + "%" : "?"),
    "Attack or disease?", a("d2"), "",
    "CARD 3. Dying at every age",
    "My guess (children out of 10 who died before 20): " + (s.guess != null ? s.guess : "?") + "   Historians: about 5",
    "Comparison:", a("d3"), "",
    "CARD 4. Who replaces the dead?",
    "Males for every female, Jamestown 1625: " + (s.ratio || "?"),
    "How did Virginia keep going?", a("d4"), "",
    "RANKING (most deadly first): " + (s.rankTouched ? r.map((k, i) => (i + 1) + ". " + RANK[k].nm).join("  ") : "(not ranked yet)"),
    "Why:", a("rankWhy"), "",
    "WHY DID PEOPLE KEEP COMING? (my guess)", a("bridge")
  ];
}

LAB.stations.data = {mount, done, lines};
})();
