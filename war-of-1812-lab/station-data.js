/* =====================================================================
   The War of 1812 Lab · Station 4: The Data Lab
   Predict, then check. Three sets of real numbers:
   1. U.S. exports, 1805–1816 (trade)
   2. The land the Creek Nation gave up in 1814 (land)
   3. The Federalist Party's share of electoral votes, 1808–1820 (politics)
   Predictions aren't graded. Every number is cited at the bottom of the page.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

/* Exports, fiscal years (Oct–Sept), millions of dollars.
   Douglass C. North, "The United States Balance of Payments, 1790–1860" (NBER, 1960), Table A-1 and Table A-4 (1814). */
const EXPORTS = [[1805,95.6],[1806,101.5],[1807,108.3],[1808,22.4],[1809,52.2],[1810,66.8],[1811,61.3],[1812,38.5],[1813,27.9],[1814,6.9],[1815,52.6],[1816,81.9]];
/* Square miles. Creek land: "more than 21 million acres" (Encyclopedia of Alabama) = about 32,800 square miles.
   State areas: U.S. Census Bureau, total area. */
const AREAS = [["Rhode Island",1545,"state"],["Land the Creeks gave up, 1814",32800,"ces"],["South Carolina",32020,"state"]];
/* Electoral votes for the candidate the Federalists backed (National Archives, Electoral College results).
   1812: DeWitt Clinton, a Republican the Federalists supported. 1820: no Federalist ran. */
const FED = [[1808,47,175,"Charles C. Pinckney"],[1812,89,217,"DeWitt Clinton"],[1816,34,217,"Rufus King"],[1820,0,232,"no Federalist ran"]];

const PREDICT = {
  p1: {q:"In 1807, the United States sold about $108 million worth of goods to other countries. What do you think happened to that number by 1814, in the middle of the war?",
       opts:[["up","It went up"],["same","It stayed about the same"],["half","It fell by about half"],["most","It fell by more than 90 percent"]], right:"most"},
  p2: {q:"In the Treaty of Fort Jackson (1814), Andrew Jackson made the Creek Nation give up land. How much land do you think it was?",
       opts:[["city","About the size of a big city"],["ri","About the size of Rhode Island"],["sc","About the size of South Carolina"],["tx","About the size of Texas"]], right:"sc"},
  p3: {q:"The Federalist Party opposed the war (remember the Hartford Convention). What do you think happened to the Federalists after the war ended in 1815?",
       opts:[["up","They grew stronger"],["same","They stayed about the same"],["down","They got weaker"],["gone","Within a few years, they were gone"]], right:"gone"}
};

const CSS = `
.dl-pred{border:1px solid var(--rule);border-radius:4px;background:var(--paper);padding:12px 14px;margin-top:12px}
.dl-pred .qq{font-weight:700}
.dl-opts{display:grid;gap:8px;margin-top:10px;grid-template-columns:repeat(auto-fit,minmax(210px,1fr))}
.dl-opt{appearance:none;text-align:left;border:1px solid var(--rule);background:var(--panel);border-radius:4px;padding:9px 12px;cursor:pointer;font-weight:700}
.dl-opt:hover{background:var(--sel)}
.dl-opt[aria-pressed="true"]{border-color:var(--gold);box-shadow:inset 0 0 0 2px var(--gold)}
.dl-opt[disabled]{cursor:default}
.dl-opt.ans{border-color:var(--ok);box-shadow:inset 0 0 0 2px var(--ok)}
.dl-fb{margin-top:10px;font-size:.95rem}
.dl-fb b{color:var(--gold-ink)}
.dl-reveal[hidden]{display:none}
.dl-chart{margin-top:14px;border:1px solid var(--rule);border-radius:4px;background:var(--paper);padding:10px 12px 6px}
.dl-chart h3{font-family:var(--f-body);font-size:1rem;font-weight:700}
.dl-chart .sub{font-size:.85rem;color:var(--ink-soft)}
.dl-chart svg{display:block;width:100%;height:auto;margin-top:6px}
.dl-chart text{font-family:var(--f-body);fill:var(--ink)}
.dl-chart .ax{stroke:var(--rule);stroke-width:1}
.dl-chart .tick{font-size:12px;fill:var(--ink-soft)}
.dl-chart .val{font-size:12px;font-weight:700;font-variant-numeric:tabular-nums}
.dl-chart .bar{fill:var(--us)}
.dl-chart .bar.war{fill:var(--br)}
.dl-chart .band{fill:var(--br);opacity:.08}
.dl-chart .note{font-size:12px;fill:var(--ink-soft);font-style:italic}
.dl-chart .fed{fill:var(--ink-soft)}
.dl-chart .fed.after{fill:var(--gold)}
.dl-chart .sq.state{fill:var(--ink-soft);opacity:.35}
.dl-chart .sq.ces{fill:var(--na);opacity:.8}
.dl-chart details{font-size:.88rem;margin:6px 0 4px}
.dl-chart table{border-collapse:collapse;margin-top:6px;font-variant-numeric:tabular-nums}
.dl-chart th,.dl-chart td{border:1px solid var(--rule);padding:2px 8px;text-align:right}
.dl-chart th:first-child,.dl-chart td:first-child{text-align:left}
`;

const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };
const NS = "http://www.w3.org/2000/svg";
function sv(tag, attrs, text){ const e = document.createElementNS(NS, tag); for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; }

/* ---------------- charts ---------------- */
function exportsChart(svg){
  const W = 760, H = 330, L = 44, R = 12, T = 30, B = 40, n = EXPORTS.length, bw = (W - L - R) / n, max = 120;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const y = v => T + (H - T - B) * (1 - v / max);
  // war years: June 1812 to February 1815
  const x0 = L + bw * (EXPORTS.findIndex(d => d[0] === 1812)), x1 = L + bw * (EXPORTS.findIndex(d => d[0] === 1815) + 1);
  svg.appendChild(sv("rect", {class:"band", x:x0, y:T - 18, width:x1 - x0, height:H - B - T + 18}));
  svg.appendChild(sv("text", {class:"note", x:(x0 + x1) / 2, y:T - 6, "text-anchor":"middle"}, "the war, 1812–1815"));
  [0, 40, 80, 120].forEach(v => {
    svg.appendChild(sv("line", {class:"ax", x1:L, x2:W - R, y1:y(v), y2:y(v)}));
    svg.appendChild(sv("text", {class:"tick", x:L - 6, y:y(v) + 4, "text-anchor":"end"}, "$" + v));
  });
  EXPORTS.forEach(([yr, v], i) => {
    const war = yr >= 1812 && yr <= 1815, bx = L + bw * i + bw * 0.16, w = bw * 0.68;
    svg.appendChild(sv("rect", {class:"bar" + (war ? " war" : ""), x:bx, y:y(v), width:w, height:y(0) - y(v), rx:2}));
    svg.appendChild(sv("text", {class:"val", x:bx + w / 2, y:y(v) - 5, "text-anchor":"middle"}, "$" + v));
    svg.appendChild(sv("text", {class:"tick", x:bx + w / 2, y:H - B + 16, "text-anchor":"middle"}, yr));
  });
  const ei = EXPORTS.findIndex(d => d[0] === 1808);
  svg.appendChild(sv("text", {class:"note", x:L + bw * ei + bw / 2, y:H - B + 32, "text-anchor":"middle"}, "Embargo"));
}
function areaChart(svg){
  const W = 760, H = 260, base = 214, k = 1.05;   // square side = k * sqrt(sq mi)
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  let x = 70;
  AREAS.forEach(([nm, a, cls]) => {
    const s = k * Math.sqrt(a);
    svg.appendChild(sv("rect", {class:"sq " + cls, x, y:base - s, width:s, height:s, rx:2}));
    svg.appendChild(sv("text", {class:"val", x:x + s / 2, y:base + 18, "text-anchor":"middle"}, nm));
    svg.appendChild(sv("text", {class:"tick", x:x + s / 2, y:base + 34, "text-anchor":"middle"}, a.toLocaleString("en-US") + " square miles"));
    x += Math.max(s, 120) + 90;
  });
}
function fedChart(svg){
  const W = 760, H = 300, L = 44, R = 12, T = 24, B = 54, n = FED.length, bw = (W - L - R) / n;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const y = v => T + (H - T - B) * (1 - v / 50);
  [0, 25, 50].forEach(v => {
    svg.appendChild(sv("line", {class:"ax", x1:L, x2:W - R, y1:y(v), y2:y(v)}));
    svg.appendChild(sv("text", {class:"tick", x:L - 6, y:y(v) + 4, "text-anchor":"end"}, v + "%"));
  });
  FED.forEach(([yr, ev, tot, who], i) => {
    const pct = Math.round(ev / tot * 100), bx = L + bw * i + bw * 0.25, w = bw * 0.5;
    svg.appendChild(sv("rect", {class:"fed" + (yr > 1815 ? " after" : ""), x:bx, y:y(pct), width:w, height:Math.max(0, y(0) - y(pct)), rx:2}));
    svg.appendChild(sv("text", {class:"val", x:bx + w / 2, y:y(pct) - 6, "text-anchor":"middle"}, pct + "%"));
    svg.appendChild(sv("text", {class:"tick", x:bx + w / 2, y:H - B + 16, "text-anchor":"middle"}, yr));
    svg.appendChild(sv("text", {class:"note", x:bx + w / 2, y:H - B + 32, "text-anchor":"middle"}, who));
  });
}

/* ---------------- predict, then reveal ---------------- */
const FEEDBACK = {
  p1: "U.S. exports fell from about <b>$108 million</b> in 1807 to just <b>$7 million</b> in 1814, a drop of more than 90 percent. First came Jefferson's Embargo in 1808. Then, during the war, the British navy blockaded American ports.",
  p2: "The Creeks gave up <b>more than 21 million acres</b>, about the size of South Carolina. Nearly 8 million of those acres were taken from Creeks who had <b>fought on the American side</b>. The Treaty of Ghent (Article 9) promised to give Native nations back what they had in 1811, but the United States ignored that promise.",
  p3: "In 1812, the Federalist candidate won <b>41 percent</b> of the electoral votes. In 1816, after the Hartford Convention and the celebrations over New Orleans, it fell to <b>16 percent</b>. By 1820, the Federalists didn't even run a candidate. James Monroe won every electoral vote but one."
};
function predHTML(id){
  const p = PREDICT[id];
  return `<div class="dl-pred" data-p="${id}"><p class="qq">Predict: ${p.q}</p><div class="dl-opts">${
    p.opts.map(o => `<button class="dl-opt" type="button" data-o="${o[0]}" aria-pressed="false">${o[1]}</button>`).join("")}</div>
    <p class="dl-fb" aria-live="polite"></p></div>`;
}
function wirePred(root, id, onReveal){
  const box = root.querySelector(`[data-p="${id}"]`), fb = box.querySelector(".dl-fb"), rev = root.querySelector(`[data-r="${id}"]`), p = PREDICT[id];
  function paint(){
    const pick = st()["dp_" + id];
    box.querySelectorAll(".dl-opt").forEach(b => {
      b.setAttribute("aria-pressed", b.dataset.o === pick ? "true" : "false");
      b.disabled = !!pick;
      b.classList.toggle("ans", !!pick && b.dataset.o === p.right);
    });
    if (pick) {
      const mine = p.opts.find(o => o[0] === pick)[1];
      fb.innerHTML = (pick === p.right ? "✓ Good prediction. " : `You predicted: “${mine}.” Here's what really happened. `) + FEEDBACK[id];
      rev.hidden = false; onReveal();
    }
  }
  box.addEventListener("click", e => {
    const b = e.target.closest(".dl-opt"); if (!b || st()["dp_" + id]) return;
    st()["dp_" + id] = b.dataset.o; save(); changed(); paint();
  });
  paint();
}

function turn(key, label){
  return `<div class="turn"><label for="dl-${key}">${label}</label><textarea id="dl-${key}" data-key="${key}"></textarea></div>`;
}
function table(head, rows){
  return `<details><summary>See the numbers as a table</summary><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${
    rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></details>`;
}

function mount(el, ctx){
  if (!document.getElementById("dl-css")) {
    const s = document.createElement("style"); s.id = "dl-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The War of 1812 Lab · Station ${ctx.number} · Data</div>
    <h1>The Data Lab</h1>
    <p class="lede">Battles make headlines, but numbers show who paid for a war. For each set of numbers, make a prediction first. Then check it against the real data.</p>
    <p class="minidq">Lab question: <b>Who won the War of 1812? Who lost?</b> These numbers show three groups that <b>lost something</b> because of the war.</p>
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">Data set 1 · Trade</span><h2>What happened to American trade?</h2></header>
    ${predHTML("p1")}
    <div class="dl-reveal" data-r="p1" hidden>
      <div class="dl-chart"><h3>Value of U.S. exports, 1805–1816</h3><p class="sub">Millions of dollars per year. Red bars are the war years.</p>
        <svg id="dl-exp" role="img" aria-label="Bar chart of U.S. exports: about 108 million dollars in 1807, 22 million in 1808 during the Embargo, and 7 million in 1814 during the war, recovering to 82 million by 1816"></svg>
        ${table(["Year", "Exports ($ millions)"], EXPORTS)}</div>
      ${turn("d1", "Describe what happened to American trade during the war. Who in the United States do you think was hurt the most? (Hint: where did the Hartford Convention meet, and why?)")}
    </div>
  </section>

  <section class="card">
    <header><span class="n">Data set 2 · Land</span><h2>What did the Creek Nation lose?</h2></header>
    ${predHTML("p2")}
    <div class="dl-reveal" data-r="p2" hidden>
      <div class="dl-chart"><h3>The land the Creek Nation gave up in 1814, compared to two states</h3><p class="sub">Each square's area is drawn to scale.</p>
        <svg id="dl-area" role="img" aria-label="Squares drawn to scale: Rhode Island is small; the Creek land given up in 1814 is about 32,800 square miles, about the same as South Carolina"></svg>
        ${table(["Area", "Square miles"], AREAS.map(a => [a[0], a[1].toLocaleString("en-US")]))}</div>
      ${turn("d2", "In the Treaty of Ghent, Britain and the United States gave back every bit of land they had taken from each other. Compare that with what happened to the Creeks. Who lost the most land in the War of 1812, and why?")}
    </div>
  </section>

  <section class="card">
    <header><span class="n">Data set 3 · Politics</span><h2>What happened to the party that opposed the war?</h2></header>
    ${predHTML("p3")}
    <div class="dl-reveal" data-r="p3" hidden>
      <div class="dl-chart"><h3>The Federalist candidate's share of electoral votes for president</h3><p class="sub">Gold bars are elections after the war.</p>
        <svg id="dl-fed" role="img" aria-label="Bar chart: the Federalist-backed candidate won 27 percent of electoral votes in 1808, 41 percent in 1812, 16 percent in 1816, and none in 1820"></svg>
        ${table(["Election", "Federalist-backed candidate", "Electoral votes", "Out of"], FED.map(f => [f[0], f[3], f[1], f[2]]))}</div>
      ${turn("d3", "Why do you think the Federalist Party fell apart after the war? Inside the United States, who “lost” the War of 1812?")}
    </div>
  </section>

  <section class="card foot">
    <div data-finish></div>
    <details class="src">
      <summary>Where these numbers come from</summary>
      <ul>
        <li>Exports: Douglass C. North, “The United States Balance of Payments, 1790–1860,” in <i>Trends in the American Economy in the Nineteenth Century</i> (National Bureau of Economic Research, 1960), Table A-1 (fiscal years ending September 30) and Table A-4 (1814).</li>
        <li>The Treaty of Fort Jackson, “more than 21 million acres,” and nearly 8 million acres taken from Creeks allied with the United States: Encyclopedia of Alabama, “Treaty of Fort Jackson.” 21 million acres is about 32,800 square miles (640 acres = 1 square mile).</li>
        <li>State areas: U.S. Census Bureau, total area of Rhode Island and South Carolina.</li>
        <li>Electoral votes: National Archives, “Electoral College Historical Election Results” (1808, 1812, 1816, 1820).</li>
      </ul>
    </details>
  </section>
  </div>`;
  let drawn = {};
  const draw = (id, fn, sel) => () => { if (!drawn[id]) { drawn[id] = 1; fn(el.querySelector(sel)); } };
  wirePred(el, "p1", draw("p1", exportsChart, "#dl-exp"));
  wirePred(el, "p2", draw("p2", areaChart, "#dl-area"));
  wirePred(el, "p3", draw("p3", fedChart, "#dl-fed"));
}

/* ---------- for the hub and the lab report ---------- */
function done(){ const s = st(); return ["p1","p2","p3"].every(id => s["dp_" + id]) && ["d1","d2","d3"].every(k => LAB.filled(k)); }
function lines(){
  const s = st(), a = LAB.ans;
  const pr = id => { const o = PREDICT[id].opts.find(x => x[0] === s["dp_" + id]); return o ? "“" + o[1] + "”" + (o[0] === PREDICT[id].right ? " (matched the data)" : "") : "(no prediction yet)"; };
  return [
    "Trade. My prediction: " + pr("p1"), "What happened to trade, and who was hurt most:", a("d1"), "",
    "Creek land. My prediction: " + pr("p2"), "Who lost the most land, and why:", a("d2"), "",
    "The Federalists. My prediction: " + pr("p3"), "Why the Federalists fell apart, and who lost inside the U.S.:", a("d3")
  ];
}

LAB.stations.data = {mount, done, lines};
})();
