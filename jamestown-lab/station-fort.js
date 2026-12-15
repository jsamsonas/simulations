/* =====================================================================
   The Jamestown Lab · Station 3: James Fort, Then and Now
   A 360° viewer (the fort/ folder) with two views of the same spot:
   an AI reconstruction of late summer 1607, and a real photo of the
   fort site today. The viewer reports which markers a student has
   opened; this page saves that with the rest of the lab.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const TOTAL = 12;
const KEYS = ["fq1", "fq2", "fq3"];

const CSS = `
.ft-frame{position:relative;height:clamp(420px,72vh,680px);border:1px solid var(--rule);border-radius:4px;overflow:hidden;background:#14213A;box-shadow:var(--shadow);margin-bottom:10px}
.ft-frame iframe{display:block;width:100%;height:100%;border:0}
.ft-under{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:space-between;align-items:center;margin-bottom:22px;font-size:.92rem;color:var(--ink-soft)}
.ft-under b{color:var(--ink)}
.ft-key{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.ft-key span{font-size:.85rem;border:1px solid var(--rule);border-radius:99px;padding:3px 10px;background:var(--panel)}
.ft-key i{font-style:normal;display:inline-block;width:.7em;height:.7em;border-radius:50%;margin-right:6px;vertical-align:baseline}
`;

function seen(){ return String(LAB.store.fortSeen || "").split(",").filter(Boolean).length; }
function showSeen(){
  const el = document.getElementById("ft-seen");
  if (el) el.innerHTML = `Markers explored: <b>${seen()} of ${TOTAL}</b>`;
}

/* The viewer (same site, in the frame) tells us which markers were opened. */
window.addEventListener("message", e => {
  if (e.origin !== location.origin || !e.data || e.data.lab !== "fort" || !Array.isArray(e.data.seen)) return;
  if (!LAB.store) return;
  const ids = e.data.seen.filter(x => typeof x === "string" && /^[a-z]+$/.test(x));
  LAB.store.fortSeen = ids.join(",");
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
    <div class="eyebrow">The Jamestown Lab · Station ${ctx.number} · 360° view</div>
    <h1>James Fort: Then and Now</h1>
    <p class="lede">Stand inside James Fort in the summer of 1607, then switch to the same spot today. Drag to look around, and click the numbered markers to find out what you're looking at.</p>
    <div class="ft-key" aria-label="Two kinds of views">
      <span><i style="background:#7B4E99"></i><b>1607</b>: an AI reconstruction, checked against the sources but not perfect</span>
      <span><i style="background:#2F6690"></i><b>Today</b>: a real 360° photo of the fort site</span>
    </div>
    <p class="minidq">Lab question: <b>Jamestown almost died. Why, and what saved it?</b> This station helps most with <b>why it almost died</b>.</p>
  </div>

  <div class="ft-frame">
    <iframe src="fort/index.html" title="360° viewer: James Fort in 1607 and the fort site today" allow="fullscreen" allowfullscreen></iframe>
  </div>
  <div class="ft-under">
    <span id="ft-seen"></span>
    <span>Too small? Use the <b>⛶</b> button in the viewer, or <a href="fort/index.html" target="_blank" rel="noopener">open it in its own tab</a>.</span>
  </div>

  <div class="col">
  <section class="card">
    <header><span class="n">After you explore</span><h2>What did you find?</h2></header>
    ${turn("fq1", "In the 1607 view, find two things that made James Fort a dangerous place to live in the summer of 1607. For each one, explain why it was dangerous.")}
    ${turn("fq2", "Historians know about James Fort from two kinds of evidence: written accounts (like Percy's and Strachey's) and archaeology. Give one thing we know from each kind. Why does it help to have both?")}
    ${turn("fq3", "The AI picture got some things wrong. Name one mistake you learned about. What should you do before you trust a picture like this one?")}
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>The 1607 view is an AI-generated image (Google Gemini), made from a description based on the sources below and then corrected: early versions showed a log cabin, stone-looking corner platforms, and a dock. Its wall is still too short. The Today view is a 360° photo from Google Maps.</li>
        <li>Wall height, depth and wood: National Park Service, “Summary of Documentary Information about James Fort, 1607–1610” (from John Smith and William Strachey). Bulwarks: George Percy, quoted there and in Historic Jamestowne, “East Bulwark.” Fort measurements: William Strachey (1610), in Colonial Williamsburg, “James Fort, Lost and Found.”</li>
        <li>The May 26 attack, the fort's completion, half the settlers dying, and the January 1608 fire: Historic Jamestowne, “Timeline.” The ships: National Park Service, “What Happened to the Three Ships?” The first settlers: National Park Service, “The First Residents of Jamestown.”</li>
        <li>Percy's words (adapted): see the Document Desk. Drought: Stahle and others, <i>Science</i> (1998). Water and disease: Carville Earle, “Environment, Disease, and Mortality in Early Virginia” (1979).</li>
        <li>Log cabins: Encyclopedia of Greater Philadelphia, “Log Cabins.”</li>
        <li>The site today: Historic Jamestowne, “Palisades,” “Reconstructing James Fort,” “History of Jamestown Rediscovery,” “John Smith Statue,” and “17th-Century Church Tower”; Williamsburg Yorktown Daily, “Jamestown Dedicates Reconstructed Palisade” (2023).</li>
      </ul>
    </details>
  </section>

  <section class="card foot">
    <header><span class="n">Save your work</span><h2>Copy your James Fort answers</h2></header>
    <p class="muted" style="font-size:.92rem">Your answers also go into your Lab Report automatically. Copy them here only if Mr. Sam asks you to turn in this station by itself.</p>
    <div class="idrow">
      <div class="turn" style="margin:0"><label for="ft-name">Your name</label><input type="text" id="ft-name" data-key="name" autocomplete="name"></div>
      <div class="turn" style="margin:0"><label for="ft-period">Class period</label><input type="text" id="ft-period" data-key="period" inputmode="numeric"></div>
    </div>
    <div class="row"><button class="btn primary" type="button" id="ft-copy">Copy my James Fort answers</button><a class="btn" href="#">Back to the lab</a><span class="status" id="ft-copystatus" aria-live="polite"></span></div>
    <textarea class="out" id="ft-out" readonly hidden aria-label="Your James Fort answers"></textarea>
  </section>
  </div>`;
  showSeen();
  el.querySelector("#ft-copy").addEventListener("click", () => {
    const out = el.querySelector("#ft-out"); out.hidden = false;
    const txt = LAB.header("THE JAMESTOWN LAB: James Fort, Then and Now").concat(lines()).join("\n");
    const blanks = KEYS.concat("name").filter(k => !LAB.filled(k)).length;
    LAB.copy(txt, el.querySelector("#ft-copystatus"), out,
      blanks ? `Copied. Heads up: ${blanks} answer${blanks > 1 ? "s are" : " is"} still blank.` : "Copied! Now paste it into Canvas.");
  });
}

/* ---------- for the hub and the lab report ---------- */
function done(){ return KEYS.every(k => LAB.filled(k)); }
function lines(){
  const a = LAB.ans;
  return [
    "Markers explored in the 360° viewer: " + seen() + " of " + TOTAL,
    "Two things that made the fort dangerous in 1607:", a("fq1"),
    "What we know from written accounts and from archaeology:", a("fq2"),
    "Checking the AI picture:", a("fq3")
  ];
}

LAB.stations.fort = {mount, done, lines};
})();
