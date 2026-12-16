/* =====================================================================
   The Jamestown Lab · Station 3: A Powhatan Town
   A 360° viewer (the town/ folder) with an AI picture of a Powhatan
   town in late summer 1607. The viewer reports which markers a student
   has opened; this page saves that with the rest of the lab.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const TOTAL = 9;
const KEYS = ["tq1", "tq2", "tq3"];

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
  if (!document.getElementById("tw-css")) {
    const s = document.createElement("style"); s.id = "tw-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The Jamestown Lab · Station ${ctx.number} · 360° view</div>
    <h1>A Powhatan Town</h1>
    <p class="lede">Stand in a Powhatan town on the river in late summer 1607, while the colonists at James Fort were starving. Drag to look around, and click the numbered markers to find out what you're looking at.</p>
    <p class="minidq">Lab question: <b>Jamestown almost died. Why, and what saved it?</b> This station helps with <b>both halves</b>.</p>
  </div>

  <div class="tw-frame">
    <iframe src="town/index.html" title="360° view of a Powhatan town in late summer 1607" allow="fullscreen" allowfullscreen></iframe>
  </div>
  <div class="tw-under">
    <span id="tw-seen"></span>
    <span>Too small? Use the <b>⛶</b> button in the viewer, or <a href="town/index.html" target="_blank" rel="noopener">open it in its own tab</a>.</span>
  </div>

  <div class="col">
  <section class="card">
    <header><span class="n">After you explore</span><h2>What did you find?</h2></header>
    ${turn("tq1", "List at least three ways the people of this town got their food. Use what you saw in the picture.")}
    ${turn("tq2", "In the summer of 1607, the colonists at James Fort were starving, but this town had plenty. Give at least two reasons why, using evidence from this station and the others.")}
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
    <header><span class="n">Save your work</span><h2>Copy your Powhatan Town answers</h2></header>
    <p class="muted" style="font-size:.92rem">Your answers also go into your Lab Report automatically. Copy them here only if Mr. Sam asks you to turn in this station by itself.</p>
    <div class="idrow">
      <div class="turn" style="margin:0"><label for="tw-name">Your name</label><input type="text" id="tw-name" data-key="name" autocomplete="name"></div>
      <div class="turn" style="margin:0"><label for="tw-period">Class period</label><input type="text" id="tw-period" data-key="period" inputmode="numeric"></div>
    </div>
    <div class="row"><button class="btn primary" type="button" id="tw-copy">Copy my Powhatan Town answers</button><a class="btn" href="#">Back to the lab</a><span class="status" id="tw-copystatus" aria-live="polite"></span></div>
    <textarea class="out" id="tw-out" readonly hidden aria-label="Your Powhatan Town answers"></textarea>
  </section>
  </div>`;
  showSeen();
  el.querySelector("#tw-copy").addEventListener("click", () => {
    const out = el.querySelector("#tw-out"); out.hidden = false;
    const txt = LAB.header("THE JAMESTOWN LAB: A Powhatan Town").concat(lines()).join("\n");
    const blanks = KEYS.concat("name").filter(k => !LAB.filled(k)).length;
    LAB.copy(txt, el.querySelector("#tw-copystatus"), out,
      blanks ? `Copied. Heads up: ${blanks} answer${blanks > 1 ? "s are" : " is"} still blank.` : "Copied! Now paste it into Canvas.");
  });
}

/* ---------- for the hub and the lab report ---------- */
function done(){ return KEYS.every(k => LAB.filled(k)); }
function lines(){
  const a = LAB.ans;
  return [
    "Markers explored in the 360° view: " + seen() + " of " + TOTAL,
    "How the town got its food:", a("tq1"),
    "Why the town had plenty when the fort was starving:", a("tq2"),
    "Reading English descriptions of the Powhatan carefully:", a("tq3")
  ];
}

LAB.stations.town = {mount, done, lines};
})();
