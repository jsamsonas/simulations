/* =====================================================================
   The Galileo Lab · Station 2: Galileo's Telescope in 3D
   A 3D model (the sky3d/ folder): the Moon, Jupiter's moons, Venus in
   three systems of the universe, and the missing shift of the stars.
   Under it: Galileo's own observations of Jupiter, January 1610, from
   Sidereus Nuncius (distances in minutes of arc, as he measured them).
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const TOTAL = 17;
/* Galileo's nights, January 1610. Positions are minutes of arc from Jupiter; minus = east (left, as he drew it).
   January 7, 8, 10 and 11: he didn't measure distances yet, so these follow the order and spacing he describes. */
const NIGHTS = [
  {d:"Jan. 7",  p:[-3.0, -1.6, 2.0], sketch:true, n:"Three “little stars” in a line: two east of Jupiter, one west. He assumes they're fixed stars far behind it."},
  {d:"Jan. 8",  p:[1.0, 2.0, 3.0], sketch:true, n:"All three are now west of Jupiter, closer together and evenly spaced. How did Jupiter get past them?"},
  {d:"Jan. 9",  clouds:true, n:"Cloudy. Galileo writes that he waited “with the greatest eagerness.”"},
  {d:"Jan. 10", p:[-2.4, -1.2], sketch:true, n:"Only two, both east. He guesses the third is hidden behind Jupiter."},
  {d:"Jan. 11", p:[-4.0, -3.0], sketch:true, n:"Two, both east. Now he's sure: these “stars” wander around Jupiter."},
  {d:"Jan. 12", p:[-2, 2], n:"One east and one west, each 2 minutes away. Two hours later a third appears, almost touching Jupiter on the east."},
  {d:"Jan. 13", p:[-2, 1, 2, 3], n:"Four, for the first time: three west and one east."},
  {d:"Jan. 14", clouds:true, n:"Cloudy."},
  {d:"Jan. 15", p:[2, 4, 6, 10], n:"All four west of Jupiter, the nearest one the smallest."},
  {d:"Jan. 16", p:[-0.67, 0.67, 8], n:"Two hug Jupiter, one on each side; the third is far to the west."},
  {d:"Jan. 17", p:[-3, 11], n:"One east, one west. Four hours later a third appears to the east, very close to the first."},
  {d:"Jan. 18", p:[-8, 10], n:"One east and one west, both far out."},
  {d:"Jan. 19", p:[-6, 5, 9], n:"One east, two west. Three hours later he spots a fourth, halfway between Jupiter and the eastern one."}
];

const CHECKS = {
  qj: {q:"Galileo's notebook: What are the “little stars” near Jupiter?",
       opts:[["moons","Moons circling Jupiter"],["fixed","Stars far behind Jupiter"],["lens","Flaws in Galileo's lens"],["comets","Comets passing by"]],
       right:"moons",
       ok:"Right. Fixed stars wouldn't hop from one side of Jupiter to the other night after night. On January 11 Galileo wrote that there were “three stars in the heavens wandering around Jupiter, like Venus and Mercury around the Sun.”",
       no:"Watch how they move from night to night. Do far-off fixed stars do that? Try the 3D model's “View from Earth” too."},
  qv: {q:"Venus: In which systems can Venus ever look nearly full, the way Galileo saw it?",
       opts:[["ct","Copernicus's and Tycho's"],["c","Only in Copernicus's system"],["p","Only in Ptolemy's system"],["all","In all three systems"]],
       right:"ct",
       ok:"Right. In both systems Venus circles the Sun, so we sometimes see its whole lit side. In Ptolemy's, the Sun is always behind Venus. So the phases ruled out Ptolemy, but they couldn't decide between Copernicus and Tycho.",
       no:"Switch between the three systems in the 3D model and watch the “Venus through the telescope” box. When is it ever close to 100% lit?"},
  qs: {q:"The stars: Why couldn't Galileo show the shift in the stars that a moving Earth should cause?",
       opts:[["far","The stars are so far away that the shift is much too small to see"],["move","The stars all move along with the Earth, so nothing seems to shift"],["ban","The Church had banned the use of telescopes for astronomy"],["never","Galileo never pointed his telescope at the stars"]],
       right:"far",
       ok:"Right. The shift is real, but it wasn't measured until 1838. In Galileo's time, the missing shift was one of the strongest arguments that the Earth stands still.",
       no:"Turn on “Real distances” in the stars view of the 3D model, and read “Too small to see.”"}
};

const CSS = `
.sc-frame{position:relative;height:clamp(560px,82vh,800px);border:1px solid var(--rule);border-radius:4px;overflow:hidden;background:#070b16;box-shadow:var(--shadow);margin-bottom:10px}
.sc-frame iframe{display:block;width:100%;height:100%;border:0}
.sc-under{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:space-between;align-items:center;margin-bottom:22px;font-size:.92rem;color:var(--ink-soft)}
.sc-under b{color:var(--ink)}
.nb{margin-top:12px;border:1px solid var(--rule);border-radius:4px;background:var(--paper);padding:10px 12px}
.nb-row{display:grid;grid-template-columns:64px 1fr;gap:10px;align-items:center;padding:6px 0;border-bottom:1px dashed var(--rule)}
.nb-row:last-child{border-bottom:0}
.nb-row .dt{font-weight:700;font-variant-numeric:tabular-nums}
.nb-row svg{display:block;width:100%;height:34px}
.nb-row .nt{grid-column:2;font-size:.88rem;color:var(--ink-soft);margin-top:-2px}
.nb-row.cl svg{opacity:.35}
.nb-axis{display:flex;justify-content:space-between;font-size:.8rem;color:var(--ink-soft);margin:0 0 4px 74px;font-family:var(--f-head);font-style:italic}
.nb-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}
.nb-bar .k{font-size:.9rem;color:var(--ink-soft)}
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
`;

const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };

function seen(){ return String(st().skySeen || "").split(",").filter(Boolean).length; }
function showSeen(){
  const el = document.getElementById("sc-seen");
  if (el) el.innerHTML = `Topics explored: <b>${seen()} of ${TOTAL}</b>`;
}
/* The model (same site, in the frame) tells us which topics were opened. */
window.addEventListener("message", e => {
  if (e.origin !== location.origin || !e.data || e.data.lab !== "sky3d" || !Array.isArray(e.data.seen)) return;
  if (!LAB.store) return;
  const ids = e.data.seen.filter(x => typeof x === "string" && /^[A-Za-z0-9]+$/.test(x));
  LAB.store.skySeen = ids.join(",");
  LAB.save();
  showSeen();
  if (LAB.onChange) LAB.onChange();
});

/* ---------- Galileo's notebook ---------- */
function rowSVG(n){
  const W = 600, H = 34, cx = W / 2, k = W / 2 / 12.5;   // 12.5 minutes of arc to each side
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${n.clouds ? "Cloudy, no observation" : "Jupiter with " + n.p.length + " little stars"}">`;
  s += `<line x1="8" y1="${H/2}" x2="${W-8}" y2="${H/2}" stroke="var(--rule)" stroke-width="1"/>`;
  if (n.clouds) return s + `<text x="${cx}" y="${H/2+5}" text-anchor="middle" font-size="14" fill="var(--ink-soft)" font-style="italic">clouds</text></svg>`;
  s += `<circle cx="${cx}" cy="${H/2}" r="9" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  n.p.forEach(x => { s += `<text x="${(cx + x * k).toFixed(1)}" y="${H/2 + 6}" text-anchor="middle" font-size="18" fill="var(--ink)">*</text>`; });
  return s + `</svg>`;
}
function mountNotebook(root){
  const box = root.querySelector("#nb"), more = root.querySelector("#nb-more"), all = root.querySelector("#nb-all"), cnt = root.querySelector("#nb-cnt");
  let shown = Math.max(1, Math.min(NIGHTS.length, +st().nbShown || 1));
  function draw(){
    box.innerHTML = NIGHTS.slice(0, shown).map(n => `<div class="nb-row${n.clouds ? " cl" : ""}"><span class="dt">${n.d}</span>${rowSVG(n)}<span class="nt">${n.n}${n.sketch ? " <i>(Spacing from his description; he didn't measure it yet.)</i>" : ""}</span></div>`).join("");
    more.disabled = shown >= NIGHTS.length;
    cnt.textContent = `Night ${shown} of ${NIGHTS.length}`;
  }
  more.addEventListener("click", () => { shown = Math.min(NIGHTS.length, shown + 1); st().nbShown = shown; save(); draw(); });
  all.addEventListener("click", () => { shown = NIGHTS.length; st().nbShown = shown; save(); draw(); });
  draw();
}

/* ---------- checks (same pattern as the Document Desk) ---------- */
function order(id){
  const c = CHECKS[id], ids = c.opts.map(o => o[0]), key = "sco_" + id;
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
    const tried = new Set((st()["sct_" + id] || "").split(",").filter(Boolean));
    function paint(){
      const solved = st()["sc_" + id] === c.right;
      box.querySelectorAll(".dk-opt").forEach(b => {
        const o = b.dataset.o;
        b.classList.toggle("right", solved && o === c.right);
        b.classList.toggle("wrong", tried.has(o) && o !== c.right);
        b.querySelector(".mk").textContent = solved && o === c.right ? "✓" : "";
      });
      if (solved) { fb.className = "dk-fb good"; fb.innerHTML = "✓ <span>" + c.ok + "</span>"; }
    }
    box.addEventListener("click", e => {
      const b = e.target.closest(".dk-opt"); if (!b || st()["sc_" + id] === c.right) return;
      const o = b.dataset.o; tried.add(o); st()["sct_" + id] = [...tried].join(",");
      if (o === c.right) st()["sc_" + id] = o;
      else { fb.className = "dk-fb"; fb.textContent = c.no; }
      save(); changed(); paint();
    });
    paint();
  });
}
function turn(key, label){
  return `<div class="turn"><label for="sc-${key}">${label}</label><textarea id="sc-${key}" data-key="${key}" style="min-height:110px"></textarea></div>`;
}

function mount(el, ctx){
  if (!document.getElementById("sc-css")) {
    const s = document.createElement("style"); s.id = "sc-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The Galileo Lab · Station ${ctx.number} · 3D model</div>
    <h1>Galileo's Telescope in 3D</h1>
    <p class="lede">In 1609 Galileo built a telescope and pointed it at the night sky. Within two years he had seen mountains on the Moon, four moons circling Jupiter, and Venus changing shape like the Moon. Point the model at each target and open the topics in its side panel. Then test three different systems of the universe against what Galileo saw.</p>
    <p class="minidq">Lab question: <b>Why did Galileo get in so much trouble?</b> This station shows <b>what the evidence could prove in Galileo's time, and what it couldn't yet</b>.</p>
  </div>

  <div class="sc-frame">
    <iframe src="sky3d/index.html" title="3D model: the Moon, Jupiter's moons, Venus in three systems of the universe, and the shift of the stars" allow="fullscreen" allowfullscreen></iframe>
  </div>
  <div class="sc-under">
    <span id="sc-seen"></span>
    <span>Too small? <a href="sky3d/index.html" target="_blank" rel="noopener">Open the model in its own tab</a>.</span>
  </div>

  <div class="col">
  <section class="card">
    <header><span class="n">Data · January 1610</span><h2>Galileo's notebook: Jupiter</h2></header>
    <p class="intro">These are Galileo's own observations of Jupiter (the circle) and the “little stars” beside it, night by night, as he reported them in <i>The Starry Messenger</i>. He drew east on the left. From January 12 on, he measured how far each one was from Jupiter. Click <b>Next night</b> and watch what they do.</p>
    <div class="nb-axis" aria-hidden="true"><span>← East</span><span>West →</span></div>
    <div class="nb" id="nb" aria-live="polite"></div>
    <div class="nb-bar"><button class="btn primary" id="nb-more" type="button">Next night</button><button class="btn" id="nb-all" type="button">Show all nights</button><span class="k" id="nb-cnt"></span></div>
    ${checkHTML("qj")}
  </section>

  <section class="card">
    <header><span class="n">After you explore</span><h2>What could the telescope prove?</h2></header>
    ${checkHTML("qv")}
    ${checkHTML("qs")}
    ${turn("sq1", "What did Galileo's telescope show that Aristotle's and Ptolemy's universe couldn't explain? Use at least two discoveries.")}
    ${turn("sq2", "Cardinal Bellarmine said he would rethink the Bible passages only if someone showed him a “true demonstration” that the Earth moves (Station 3). Did Galileo's telescope give him one? Explain, using Tycho's system and the stars.")}
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Galileo's observations of Jupiter, January 7–19, 1610, and the Moon: Galileo, <i>Sidereus Nuncius</i> (Venice, 1610), Latin text in <i>Le opere di Galileo Galilei</i>, ed. Favaro, vol. III (Wikisource); English translation by Edward Stafford Carlos, <i>The Sidereal Messenger</i> (1880).</li>
        <li>The phases of Venus (1610–1611) and the Jesuits' confirmation: George V. Coyne, S.J., “Galileo and Bellarmine,” Vatican Observatory.</li>
        <li>Jupiter's moons (distances and orbit times) and Venus: NASA planetary fact sheets.</li>
        <li>Tycho's system and his objection about the stars, and the first measurements of star shifts (1838): Owen Gingerich, <i>The Book Nobody Read</i> (2004); Christopher M. Graney, <i>Setting Aside All Authority</i> (2015).</li>
      </ul>
    </details>
  </section>

  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  showSeen();
  mountNotebook(el);
  wireChecks(el);
}

/* ---------- for the hub and the lab report ---------- */
function done(){ return Object.keys(CHECKS).every(id => st()["sc_" + id] === CHECKS[id].right) && LAB.filled("sq1") && LAB.filled("sq2"); }
function lines(){
  const s = st(), a = LAB.ans;
  const qc = id => {
    const tries = (s["sct_" + id] || "").split(",").filter(Boolean).length;
    return s["sc_" + id] === CHECKS[id].right ? (tries <= 1 ? "correct on the first try" : "correct after " + tries + " tries") : "not answered yet";
  };
  return [
    "Topics explored in the 3D model: " + seen() + " of " + TOTAL,
    "Quick checks: Jupiter's “little stars” " + qc("qj") + "; Venus's phases " + qc("qv") + "; the stars' shift " + qc("qs"),
    "What the telescope showed that the old universe couldn't explain:", a("sq1"),
    "Did the telescope give Bellarmine a “true demonstration”?", a("sq2")
  ];
}

LAB.stations.scope = {mount, done, lines};
})();
