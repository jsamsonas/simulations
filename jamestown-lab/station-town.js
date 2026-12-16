/* =====================================================================
   The Jamestown Lab · Station 3: A Powhatan Village
   A 360° viewer (the town/ folder) with an AI picture of a Powhatan
   village in late summer 1607. (The station's id and folder stay "town"
   so students' saved work still loads.) The viewer reports which markers a student
   has opened; this page saves that with the rest of the lab.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const TOTAL = 9;
const KEYS = ["tq1", "tq3"];

const CSS = `
.tw-frame{position:relative;height:clamp(420px,72vh,680px);border:1px solid var(--rule);border-radius:4px;overflow:hidden;background:#14213A;box-shadow:var(--shadow);margin-bottom:10px}
.tw-frame iframe{display:block;width:100%;height:100%;border:0}
.tw-under{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:space-between;align-items:center;margin-bottom:22px;font-size:.92rem;color:var(--ink-soft)}
.tw-under b{color:var(--ink)}
`;

function seen(){ return String(LAB.store.townSeen || "").split(",").filter(Boolean).length; }
function showSeen(){
  const el = document.getElementById("tw-seen");
  if (el) el.innerHTML = `Markers explored: <b>${seen()} of ${TOTAL}</b>`;
}

/* The viewer (same site, in the frame) tells us which markers were opened. */
window.addEventListener("message", e => {
  if (e.origin !== location.origin || !e.data || e.data.lab !== "town" || !Array.isArray(e.data.seen)) return;
  if (!LAB.store) return;
  const ids = e.data.seen.filter(x => typeof x === "string" && /^[a-z]+$/.test(x));
  LAB.store.townSeen = ids.join(",");
  LAB.save();
  showSeen();
  if (LAB.onChange) LAB.onChange();
});

function turn(key, label){
  return `<div class="turn"><label for="tw-${key}">${label}</label><textarea id="tw-${key}" data-key="${key}"></textarea></div>`;
}

function mount(el, ctx){
  mergeOld();
  if (!document.getElementById("tw-css")) {
    const s = document.createElement("style"); s.id = "tw-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The Jamestown Lab · Station ${ctx.number} · 360° view</div>
    <h1>A Powhatan Village</h1>
    <p class="lede">Stand in a Powhatan village on the river in late summer 1607, while the colonists at James Fort were starving. Drag to look around, and click the numbered markers to find out what you're looking at.</p>
    <p class="minidq">Lab question: <b>Why did the colony of Jamestown almost die? What eventually saved it?</b> This station helps with <b>both halves</b>.</p>
  </div>

  <div class="tw-frame">
    <iframe src="town/index.html" title="360° view of a Powhatan village in late summer 1607" allow="fullscreen" allowfullscreen></iframe>
  </div>
  <div class="tw-under">
    <span id="tw-seen"></span>
    <span>Too small? Use the <b>⛶</b> button in the viewer, or <a href="town/index.html" target="_blank" rel="noopener">open it in its own tab</a>.</span>
  </div>

  <div class="col">
  <section class="card">
    <header><span class="n">After you explore</span><h2>What did you find?</h2></header>
    ${turn("tq1", "In the summer of 1607, the colonists at James Fort were starving, but this village had plenty. First, list at least three ways the people here got their food, using what you saw in the picture. Then give at least two reasons why they had plenty and the colonists didn't, using evidence from this station and the others.")}
    ${turn("tq3", "Almost everything written about the Powhatan in 1607 was written by English colonists. Why should historians read those descriptions carefully? What else can help fill in the picture?")}
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>The picture is an AI-generated image (Google Gemini), made from a description based on the sources below.</li>
        <li>Houses, farming, women's and men's work, canoes, fish weirs, clothing, hair and tattoos: John Smith, <i>A Map of Virginia</i> (1612), Encyclopedia Virginia edition; Encyclopedia Virginia, “Virginia Indians.”</li>
        <li>Food for the fort in September 1607: George Percy, “Observations” (1607). Corn taken and traded: Encyclopedia Virginia, “Early Jamestown Settlement.”</li>
        <li>The Pamunkey and Mattaponi today: Encyclopedia Virginia, “Pamunkey Indian Tribe”; Native News Online, “Tribes Maintain Centuries-Old Treaty Obligation with Virginia” (2020); Virginia Places, “Federal Recognition of Native American Tribes in Virginia.”</li>
      </ul>
    </details>
  </section>

  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  showSeen();
}

/* Questions 1 and 2 used to be separate. Fold an old question 2 answer into the
   combined question once, so students who already answered don't lose it. */
function mergeOld(){
  const s = LAB.store;
  if (!s || s.tqMerged) return;
  const q2 = String(s.tq2 || "").trim();
  if (q2) { const q1 = String(s.tq1 || "").trim(); s.tq1 = q1 ? q1 + "\n\n" + q2 : q2; }
  s.tqMerged = true; LAB.save();
}

/* ---------- for the hub and the lab report ---------- */
function done(){ mergeOld(); return KEYS.every(k => LAB.filled(k)); }
function lines(){
  const a = LAB.ans;
  return [
    "Markers explored in the 360° view: " + seen() + " of " + TOTAL,
    "How the village got its food, and why it had plenty when the fort was starving:", a("tq1"),
    "Reading English descriptions of the Powhatan carefully:", a("tq3")
  ];
}

LAB.stations.town = {mount, done, lines};
})();
