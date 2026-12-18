/* =====================================================================
   The War of 1812 Lab · Station 3: Fort McHenry in 3D
   A 3D model (the mchenry3d/ folder) of the fort during the British
   bombardment of September 13–14, 1814.
   The model reports which parts a student has opened; this page saves
   that with the rest of the lab.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const TOTAL = 13;
const KEYS = ["fq1", "fq2"];

const CSS = `
.ft-frame{position:relative;height:clamp(560px,82vh,800px);border:1px solid var(--rule);border-radius:4px;overflow:hidden;background:var(--panel);box-shadow:var(--shadow);margin-bottom:10px}
.ft-frame iframe{display:block;width:100%;height:100%;border:0}
.ft-under{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:space-between;align-items:center;margin-bottom:22px;font-size:.92rem;color:var(--ink-soft)}
.ft-under b{color:var(--ink)}
`;

function seen(){ return String(LAB.store.mc3dSeen || "").split(",").filter(Boolean).length; }
function showSeen(){
  const el = document.getElementById("ft-seen");
  if (el) el.innerHTML = `Parts explored: <b>${seen()} of ${TOTAL}</b>`;
}

/* The model (same site, in the frame) tells us which parts were opened. */
window.addEventListener("message", e => {
  if (e.origin !== location.origin || !e.data || e.data.lab !== "mchenry3d" || !Array.isArray(e.data.seen)) return;
  if (!LAB.store) return;
  const ids = e.data.seen.filter(x => typeof x === "string" && /^[a-z]+$/.test(x));
  LAB.store.mc3dSeen = ids.join(",");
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
    <div class="eyebrow">The War of 1812 Lab · Station ${ctx.number} · 3D model</div>
    <h1>Fort McHenry in 3D</h1>
    <p class="lede">In September 1814, the British navy bombarded Fort McHenry in Baltimore harbor for 25 hours. Turn the model, zoom in, and open the parts in the list. Then stand on the bastion facing the British fleet. Finally, watch the night bombardment from Francis Scott Key's ship, and wait for the dawn.</p>
    <p class="minidq">Lab question: <b>Who won the War of 1812? Who lost?</b> This station shows a battle the United States <b>didn't lose</b>, and why it mattered so much to Americans.</p>
  </div>

  <div class="ft-frame">
    <iframe src="mchenry3d/index.html" title="3D model of Fort McHenry during the British bombardment of September 1814" allow="fullscreen" allowfullscreen></iframe>
  </div>
  <div class="ft-under">
    <span id="ft-seen"></span>
    <span>Too small? <a href="mchenry3d/index.html" target="_blank" rel="noopener">Open the model in its own tab</a>.</span>
  </div>

  <div class="col">
  <section class="card">
    <header><span class="n">After you explore</span><h2>What did you find?</h2></header>
    ${turn("fq1", "The British couldn't make the fort surrender, and the fort couldn't sink the British ships. Use at least two things from the model to explain why neither side could beat the other.")}
    ${turn("fq2", "After 25 hours of bombs, only four defenders were killed, and the British sailed away. Why did Americans treat this battle as a victory worth writing a song about? What did the United States “win” at Baltimore, and what didn't it win?")}
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>The fort, the bombardment, the bomb ships and their range, the water batteries, the garrison, and the flag: National Park Service, Fort McHenry National Monument and Historic Shrine, “Bombardment of Fort McHenry.”</li>
        <li>Francis Scott Key, Dr. Beanes, the magazine, the night landing, North Point, and about 400 bombs landing inside the works: National Park Service, “The Rockets' Red Glare: Francis Scott Key and the Bombardment of Fort McHenry” (Teaching with Historic Places).</li>
        <li>Armistead's report (25 hours, 1,500 to 1,800 shells, shot falling short, 4 killed and 24 wounded): Major George Armistead to James Monroe, September 24, 1814, American Battlefield Trust.</li>
        <li>The flag's maker, its stars and stripes, and the flag today: Smithsonian National Museum of American History, “The Star-Spangled Banner.” The national anthem: an act of Congress, March 3, 1931.</li>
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
    "Why neither side could beat the other at Fort McHenry:", a("fq1"),
    "What the United States won (and didn't win) at Baltimore:", a("fq2")
  ];
}

LAB.stations.fort = {mount, done, lines};
})();
