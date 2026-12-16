/* =====================================================================
   The Jamestown Lab · Station 2: James Fort in 3D
   A 3D model (the fort3d/ folder) built to Strachey's measurements.
   The model reports which parts a student has opened; this page saves
   that with the rest of the lab.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const TOTAL = 12;
const KEYS = ["fq1", "fq2", "fq3"];

const CSS = `
.ft-frame{position:relative;height:clamp(560px,82vh,800px);border:1px solid var(--rule);border-radius:4px;overflow:hidden;background:var(--panel);box-shadow:var(--shadow);margin-bottom:10px}
.ft-frame iframe{display:block;width:100%;height:100%;border:0}
.ft-under{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:space-between;align-items:center;margin-bottom:22px;font-size:.92rem;color:var(--ink-soft)}
.ft-under b{color:var(--ink)}
`;

function seen(){ return String(LAB.store.fort3dSeen || "").split(",").filter(Boolean).length; }
function showSeen(){
  const el = document.getElementById("ft-seen");
  if (el) el.innerHTML = `Parts explored: <b>${seen()} of ${TOTAL}</b>`;
}

/* The model (same site, in the frame) tells us which parts were opened. */
window.addEventListener("message", e => {
  if (e.origin !== location.origin || !e.data || e.data.lab !== "fort3d" || !Array.isArray(e.data.seen)) return;
  if (!LAB.store) return;
  const ids = e.data.seen.filter(x => typeof x === "string" && /^[a-z]+$/.test(x));
  LAB.store.fort3dSeen = ids.join(",");
  LAB.save();
  showSeen();
  if (LAB.onChange) LAB.onChange();
});

function turn(key, label){
  return `<div class="turn"><label for="ft-${key}">${label}</label><textarea id="ft-${key}" data-key="${key}"></textarea></div>`;
}

function mount(el, ctx){
  if (!document.getElementById("ft-css")) {
    const s = document.createElement("style"); s.id = "ft-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The Jamestown Lab · Station ${ctx.number} · 3D model</div>
    <h1>James Fort in 3D</h1>
    <p class="lede">This model of James Fort in the summer of 1607 is built to the colonists' own measurements, so everything is to scale. Turn it, zoom in, and open the parts in the list. Then stand in the middle of the fort at eye level.</p>
    <p class="minidq">Lab question: <b>Jamestown almost died. Why, and what saved it?</b> This station helps most with <b>why it almost died</b>.</p>
  </div>

  <div class="ft-frame">
    <iframe src="fort3d/index.html" title="3D model of James Fort, summer 1607" allow="fullscreen" allowfullscreen></iframe>
  </div>
  <div class="ft-under">
    <span id="ft-seen"></span>
    <span>Too small? <a href="fort3d/index.html" target="_blank" rel="noopener">Open the model in its own tab</a>.</span>
  </div>

  <div class="col">
  <section class="card">
    <header><span class="n">After you explore</span><h2>What did you find?</h2></header>
    ${turn("fq1", "Find two things in the fort that made it a dangerous place to live in the summer of 1607. For each one, explain why it was dangerous.")}
    ${turn("fq2", "Look at the fort's walls, its cannons, and which way its main gate faces. Who were the colonists afraid of, and how does the fort's design show it?")}
    ${turn("fq3", "How do historians know what James Fort looked like? Give one thing we know from a written account (like Percy's or Strachey's) and one thing we know from archaeology.")}
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Fort size and shape: William Strachey (1610), in Colonial Williamsburg, “James Fort, Lost and Found,” and Williamsburg Yorktown Daily, “Jamestown Dedicates Reconstructed Palisade” (2023). Wall height, depth and wood: National Park Service, “Summary of Documentary Information about James Fort, 1607–1610” (from John Smith and William Strachey).</li>
        <li>Bulwarks: George Percy, “Observations” (1607), and Historic Jamestowne, “East Bulwark.” The church under a sail: John Smith, <i>Advertisements for the Unexperienced Planters</i> (1631).</li>
        <li>The May 26 attack, the fort's completion, half the settlers dying, and the January 1608 fire: Historic Jamestowne, “Timeline.” The ships: National Park Service, “What Happened to the Three Ships?” The first settlers: National Park Service, “The First Residents of Jamestown.”</li>
        <li>Paspahegh land: Encyclopedia Virginia, “Early Jamestown Settlement.” Percy's words (adapted): see the Document Desk. Drought: Stahle and others, <i>Science</i> (1998). Water and disease: Carville Earle, “Environment, Disease, and Mortality in Early Virginia” (1979).</li>
        <li>Finding the fort: Historic Jamestowne, “Palisades” and “History of Jamestown Rediscovery.”</li>
      </ul>
    </details>
  </section>

  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  showSeen();
}

/* ---------- for the hub and the lab report ---------- */
function done(){ return KEYS.every(k => LAB.filled(k)); }
function lines(){
  const a = LAB.ans;
  return [
    "Parts of the 3D model explored: " + seen() + " of " + TOTAL,
    "Two things that made the fort dangerous in 1607:", a("fq1"),
    "Who the colonists feared, and how the fort's design shows it:", a("fq2"),
    "How historians know what the fort looked like:", a("fq3")
  ];
}

LAB.stations.fort = {mount, done, lines};
})();
