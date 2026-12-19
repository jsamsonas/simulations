/* =====================================================================
   The Columbian Exchange Lab · Station 2: The Silver Mountain
   A 3D model (the potosi3d/ folder) of Potosí about 1600: Cerro Rico,
   its shafts, the mita, the mills and lakes, the mercury yards, the
   mint, and the llama road to the coast. The model reports which parts
   a student has opened; this page saves them.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const TOTAL = 10, MIN_SEEN = 8;
const CHECKS = {
  p1: {q:"The 3D model: What was the mita?",
       opts:[["draft","A draft that forced one of every seven Andean men to work in the mines each year"],
             ["tax","A tax that Spanish mine owners paid to the king on every bar of silver they made"],
             ["mill","A machine, turned by a water wheel, that pounded silver ore into a fine powder"],
             ["coin","A silver coin worth eight reales that was used by traders all around the world"]],
       right:"draft",
       ok:"Right. Viceroy Toledo turned an old Inca labor tax into a forced draft for the mines in 1573.",
       no:"Open “The mita: forced labor” in the model's side panel."},
  p2: {q:"The 3D model: Why did Potosí's silver output soar after the 1570s?",
       opts:[["merc","Mercury could pull silver out of poorer ore that the furnaces couldn't use"],
             ["vein","Miners found a brand-new mountain of silver ore a few miles from the city"],
             ["europe","Spain stopped using Native workers and brought in miners from Europe"],
             ["wind","Larger wind furnaces were built that could burn twice as much charcoal"]],
       right:"merc",
       ok:"Right. The new mercury process, and the forced labor of the mita, made Potosí boom again.",
       no:"Open “Wind furnaces” and “Mercury” in the model's side panel."},
  p3: {q:"The 3D model: Who took a fifth of all the silver mined at Potosí?",
       opts:[["king","The king of Spain, through a tax called the royal fifth"],["pope","The pope in Rome, as a gift from the Spanish Church"],
             ["inca","The last Inca rulers, under a treaty with Spain"],["mitayos","The draft workers, as their share of the silver they dug"]],
       right:"king",
       ok:"Right. The royal fifth helped pay for Spain's armies and wars in Europe.",
       no:"Open “The royal mint” in the model's side panel."}
};

const CSS = `
.pm-frame{position:relative;height:clamp(560px,82vh,800px);border:1px solid var(--rule);border-radius:4px;overflow:hidden;background:var(--panel);box-shadow:var(--shadow);margin-bottom:10px}
.pm-frame iframe{display:block;width:100%;height:100%;border:0}
.pm-under{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:space-between;align-items:center;margin-bottom:22px;font-size:.92rem;color:var(--ink-soft)}
.pm-under b{color:var(--ink)}
.dk-q{margin-top:16px;border:1px solid var(--rule);border-radius:4px;padding:12px 14px;background:var(--panel)}
.dk-q .qq{font-weight:700}
.dk-opts{display:grid;gap:8px;margin-top:10px}
.dk-opt{appearance:none;text-align:left;border:1px solid var(--rule);background:var(--paper);border-radius:4px;padding:9px 12px;cursor:pointer;display:flex;gap:10px;align-items:flex-start}
.dk-opt:hover{background:var(--sel)}
.dk-opt .mk{width:20px;height:20px;border-radius:50%;border:2px solid var(--ink-soft);flex:none;margin-top:1px;display:grid;place-items:center;font-size:.75rem;font-weight:700}
.dk-opt.right{border-color:var(--ok);box-shadow:inset 0 0 0 1px var(--ok)}
.dk-opt.right .mk{background:var(--ok);border-color:var(--ok);color:var(--panel)}
.dk-opt.wrong{opacity:.65}
.dk-opt.wrong .mk{border-color:var(--en)}
.dk-fb{margin-top:8px;font-size:.95rem;min-height:1.3em}
.dk-fb.good{color:var(--ok);font-weight:700}
.dk-fb.good span{color:var(--ink);font-weight:400}
.pm-two{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));margin-top:16px}
`;

const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };

function seen(){ return String(st().mineSeen || "").split(",").filter(Boolean).length; }
function showSeen(){ const el = document.getElementById("pm-seen"); if (el) el.innerHTML = `Places explored: <b>${seen()} of ${TOTAL}</b>${seen() < MIN_SEEN ? ` (explore at least ${MIN_SEEN})` : ""}`; }
window.addEventListener("message", e => {
  if (e.origin !== location.origin || !e.data || e.data.lab !== "potosi3d" || !Array.isArray(e.data.seen)) return;
  if (!LAB.store) return;
  const ids = e.data.seen.filter(x => typeof x === "string" && /^[a-z]+$/.test(x));
  LAB.store.mineSeen = ids.join(",");
  LAB.save(); showSeen();
  if (LAB.onChange) LAB.onChange();
});

function order(id){
  const c = CHECKS[id], ids = c.opts.map(o => o[0]), key = "pmo_" + id;
  let saved = String(st()[key] || "").split(",");
  if (saved.length !== ids.length || !ids.every(i => saved.includes(i))) {
    saved = ids.slice();
    for (let i = saved.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [saved[i], saved[j]] = [saved[j], saved[i]]; }
    st()[key] = saved.join(","); save();
  }
  return saved.map(i => c.opts.find(o => o[0] === i));
}
function checkHTML(id){
  const c = CHECKS[id];
  return `<div class="dk-q" data-q="${id}"><p class="qq">${c.q}</p><div class="dk-opts">${
    order(id).map(o => `<button class="dk-opt" type="button" data-o="${o[0]}"><span class="mk" aria-hidden="true"></span><span>${o[1]}</span></button>`).join("")
  }</div><p class="dk-fb" aria-live="polite"></p></div>`;
}
function wireChecks(root){
  root.querySelectorAll(".dk-q").forEach(box => {
    const id = box.dataset.q, c = CHECKS[id], fb = box.querySelector(".dk-fb");
    const tried = new Set((st()["pmt_" + id] || "").split(",").filter(Boolean));
    function paint(){
      const solved = st()["pm_" + id] === c.right;
      box.querySelectorAll(".dk-opt").forEach(b => {
        const o = b.dataset.o;
        b.classList.toggle("right", solved && o === c.right);
        b.classList.toggle("wrong", tried.has(o) && o !== c.right);
        b.querySelector(".mk").textContent = solved && o === c.right ? "✓" : "";
      });
      if (solved) { fb.className = "dk-fb good"; fb.innerHTML = "✓ <span>" + c.ok + "</span>"; }
    }
    box.addEventListener("click", e => {
      const b = e.target.closest(".dk-opt"); if (!b || st()["pm_" + id] === c.right) return;
      const o = b.dataset.o; tried.add(o); st()["pmt_" + id] = [...tried].join(",");
      if (o === c.right) st()["pm_" + id] = o;
      else { fb.className = "dk-fb"; fb.textContent = c.no; }
      save(); changed(); paint();
    });
    paint();
  });
}

function mount(el, ctx){
  if (!document.getElementById("pm-css")) {
    const s = document.createElement("style"); s.id = "pm-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The Columbian Exchange Lab · Station ${ctx.number} · 3D model</div>
    <h1>The Silver Mountain</h1>
    <p class="lede">The richest prize Spain took from the Americas came out of one mountain in the Andes. Explore Potosí: go inside the mountain, meet the people who did the work, and follow the ore as it becomes silver coins. Open at least ${MIN_SEEN} of the ${TOTAL} places in the side panel.</p>
    <p class="minidq">Lab question: <b>Who gained the most from the Columbian Exchange?</b> This station shows <b>who got rich from American silver, and who paid for it</b>.</p>
  </div>

  <div class="pm-frame">
    <iframe src="potosi3d/index.html" title="3D model of the silver mountain of Potosí and the city at its foot, about 1600" allow="fullscreen" allowfullscreen></iframe>
  </div>
  <div class="pm-under">
    <span id="pm-seen"></span>
    <span>Too small? <a href="potosi3d/index.html" target="_blank" rel="noopener">Open the model in its own tab</a>.</span>
  </div>

  <div class="col">
  <section class="card">
    <header><span class="n">Quick checks</span><h2>What did you find?</h2></header>
    ${checkHTML("p1")}
    ${checkHTML("p2")}
    ${checkHTML("p3")}
    <p class="tip"><b>Where did all this silver go?</b> Map 2 in the Map Room follows it to Spain, Europe's bankers, and China. The Data Lab shows what it did to prices in Spain.</p>
  </section>
  <section class="card">
    <header><span class="n">After you explore</span><h2>Who gained? Who paid?</h2></header>
    <div class="pm-two">
      <div class="turn" style="margin:0"><label for="pm-pw1">Who got rich, or got something they wanted, from Potosí's silver? List at least three people or groups.</label><textarea id="pm-pw1" data-key="pw1" style="min-height:110px"></textarea></div>
      <div class="turn" style="margin:0"><label for="pm-pw2">Who paid for it, with their work, their health, or their lives? List at least three people or groups.</label><textarea id="pm-pw2" data-key="pw2" style="min-height:110px"></textarea></div>
    </div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Potosí's history, the mita, coca, mercury, the mint, and the city: Kris Lane, <i>Potosí: The Silver City That Changed the World</i> (2019); Peter Bakewell, <i>Miners of the Red Mountain: Indian Labor in Potosí, 1545–1650</i> (1984).</li>
        <li>The 13,500 mita workers, the 140 mills, the 22 artificial lakes, and the patio process: UNESCO World Heritage Centre, “City of Potosí.”</li>
        <li>The “mouth of hell” letter: Domingo de Santo Tomás to the Council of the Indies, Chuquisaca (La Plata), July 1, 1550.</li>
        <li>Enslaved Africans in the mint: Kris Lane, “Potosí,” in <i>New World Objects of Knowledge</i> (University of London Press, 2021).</li>
        <li>“Vale un Potosí”: Real Academia Española, <i>Diccionario de la lengua española</i>, “potosí.” The Spanish dollar as legal money in the United States until 1857: the Coinage Act of February 21, 1857.</li>
      </ul>
    </details>
  </section>
  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  showSeen();
  wireChecks(el);
}

function done(){ return seen() >= MIN_SEEN && Object.keys(CHECKS).every(id => st()["pm_" + id] === CHECKS[id].right) && LAB.filled("pw1") && LAB.filled("pw2"); }
function lines(){
  const s = st(), a = LAB.ans;
  const qc = id => { const tries = (s["pmt_" + id] || "").split(",").filter(Boolean).length; return s["pm_" + id] === CHECKS[id].right ? (tries <= 1 ? "correct on the first try" : "correct after " + tries + " tries") : "not answered yet"; };
  return [
    "Places explored in the 3D model: " + seen() + " of " + TOTAL,
    "Quick checks: the mita " + qc("p1") + "; why output soared " + qc("p2") + "; the royal fifth " + qc("p3"),
    "Who got rich, or got something they wanted, from Potosí's silver:", a("pw1"),
    "Who paid for it:", a("pw2")
  ];
}

LAB.stations.mine = {mount, done, lines};
})();
