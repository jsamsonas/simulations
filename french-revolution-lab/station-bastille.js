/* =====================================================================
   The French Revolution Lab · Station 2: The Bastille
   A 3D model (the bastille3d/ folder) of the Bastille on the afternoon
   of July 14, 1789: the fortress, its seven prisoners, the defenders,
   the attack, and what came after. The model reports which parts a
   student has opened; this page saves them.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const TOTAL = 11, MIN_SEEN = 9;
const CHECKS = {
  b1: {q:"The 3D model: Why did the crowd march on the Bastille on July 14?",
       opts:[["powder","To seize the gunpowder stored there, so Paris could defend itself"],
             ["free","To free the hundreds of writers the king had locked up inside"],
             ["king","To capture King Louis XVI, who was hiding in one of the towers"],
             ["gold","To take the royal treasury of gold that was kept in its cellars"]],
       right:"powder",
       ok:"Right. The crowd had just taken thousands of muskets from the Invalides but had no gunpowder. The Bastille had 250 barrels of it, and the king's troops were camped around Paris.",
       no:"Open “250 barrels of gunpowder” in the model's side panel."},
  b2: {q:"The 3D model: How many prisoners did the crowd find inside?",
       opts:[["seven","Seven: four forgers, two men judged insane, and one nobleman"],
             ["hundreds","Hundreds, most of them writers who had criticized the king"],
             ["none","None at all, because the old prison had been empty for years"],
             ["seventy","About seventy, all arrested in the first weeks of the Revolution"]],
       right:"seven",
       ok:"Right. Only seven. The Bastille mattered for what it stood for: the king's power to lock people up without a trial.",
       no:"Open the three cards under “The seven prisoners” in the side panel."},
  b3: {q:"The 3D model: What happened to the Bastille after July 14?",
       opts:[["torn","Within months it was torn down, and pieces of it were sold as souvenirs"],
             ["museum","It became a museum of royal tyranny, and it still stands in Paris today"],
             ["prison","The revolutionaries kept it as a prison for nobles until Napoleon fell"],
             ["guard","It became the headquarters of the new National Guard of Paris"]],
       right:"torn",
       ok:"Right. Palloy's workers tore it down, and he sold models carved from its stones. July 14 is still France's national holiday.",
       no:"Open “Tearing it down” in the side panel."}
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

function seen(){ return String(st().bastSeen || "").split(",").filter(Boolean).length; }
function showSeen(){ const el = document.getElementById("bq-seen"); if (el) el.innerHTML = `Parts explored: <b>${seen()} of ${TOTAL}</b>${seen() < MIN_SEEN ? ` (explore at least ${MIN_SEEN})` : ""}`; }
window.addEventListener("message", e => {
  if (e.origin !== location.origin || !e.data || e.data.lab !== "bastille3d" || !Array.isArray(e.data.seen)) return;
  if (!LAB.store) return;
  const ids = e.data.seen.filter(x => typeof x === "string" && /^[a-z]+$/.test(x));
  LAB.store.bastSeen = ids.join(",");
  LAB.save(); showSeen();
  if (LAB.onChange) LAB.onChange();
});

function order(id){
  const c = CHECKS[id], ids = c.opts.map(o => o[0]), key = "bqo_" + id;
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
    const tried = new Set((st()["bqt_" + id] || "").split(",").filter(Boolean));
    function paint(){
      const solved = st()["bq_" + id] === c.right;
      box.querySelectorAll(".dk-opt").forEach(b => {
        const o = b.dataset.o;
        b.classList.toggle("right", solved && o === c.right);
        b.classList.toggle("wrong", tried.has(o) && o !== c.right);
        b.querySelector(".mk").textContent = solved && o === c.right ? "✓" : "";
      });
      if (solved) { fb.className = "dk-fb good"; fb.innerHTML = "✓ <span>" + c.ok + "</span>"; }
    }
    box.addEventListener("click", e => {
      const b = e.target.closest(".dk-opt"); if (!b || st()["bq_" + id] === c.right) return;
      const o = b.dataset.o; tried.add(o); st()["bqt_" + id] = [...tried].join(",");
      if (o === c.right) st()["bq_" + id] = o;
      else { fb.className = "dk-fb"; fb.textContent = c.no; }
      save(); changed(); paint();
    });
    paint();
  });
}

function mount(el, ctx){
  if (!document.getElementById("bq-css")) {
    const s = document.createElement("style"); s.id = "bq-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The French Revolution Lab · Station ${ctx.number} · 3D model</div>
    <h1>The Bastille</h1>
    <p class="lede">July 14, 1789, is the day most people think of when they think of the French Revolution. Explore the fortress the crowd attacked that afternoon: what it was, who was really locked inside, what happened in the fighting, and what became of it. Open at least ${MIN_SEEN} of the ${TOTAL} parts in the side panel. Tap <b>See inside the towers</b> to find the prisoners.</p>
    <p class="minidq">Lab question: <b>Was the French Revolution a success or a failure?</b> This station shows <b>how the Revolution began</b>, and how its first great victory already mixed liberty with violence.</p>
  </div>

  <div class="pm-frame">
    <iframe src="bastille3d/index.html" title="3D model of the Bastille in Paris on the afternoon of July 14, 1789" allow="fullscreen" allowfullscreen></iframe>
  </div>
  <div class="pm-under">
    <span id="bq-seen"></span>
    <span>Too small? <a href="bastille3d/index.html" target="_blank" rel="noopener">Open the model in its own tab</a>.</span>
  </div>

  <div class="col">
  <section class="card">
    <header><span class="n">Quick checks</span><h2>What did you find?</h2></header>
    ${checkHTML("b1")}
    ${checkHTML("b2")}
    ${checkHTML("b3")}
    <p class="tip"><b>Where does this fit?</b> Step 2 of Map 1 in the Map Room shows where the Bastille stood, and what happened across France in the weeks after.</p>
  </section>
  <section class="card">
    <header><span class="n">After you explore</span><h2>A symbol, and a warning</h2></header>
    <div class="pm-two">
      <div class="turn" style="margin:0"><label for="bq-bw1">The Bastille held only seven prisoners. Why did taking it still matter so much to the people of Paris, and to France?</label><textarea id="bq-bw1" data-key="bw1" style="min-height:110px"></textarea></div>
      <div class="turn" style="margin:0"><label for="bq-bw2">Look at what happened to de Launay and his men after they surrendered. Does that fit the Revolution's ideals of liberty and the rule of law? Why or why not?</label><textarea id="bq-bw2" data-key="bw2" style="min-height:110px"></textarea></div>
    </div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>The fortress, its towers and walls, its use as a state prison, the lettres de cachet, and the number of prisoners under Louis XVI: “Bastille,” Wikipedia, and the histories it cites; Frantz Funck-Brentano, <i>Legends of the Bastille</i> (1899).</li>
        <li>July 14, 1789 (the muskets at the Invalides, the gunpowder, the garrison of 82 invalides and 32 Swiss soldiers, the seven prisoners, the attack, the casualties, and the deaths of de Launay and Flesselles): “Storming of the Bastille,” Wikipedia, and the histories it cites.</li>
        <li>Palloy and the demolition: “Bastille” and “Storming of the Bastille,” Wikipedia.</li>
        <li>The key: George Washington's Mount Vernon, “Bastille Key.”</li>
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

function done(){ return seen() >= MIN_SEEN && Object.keys(CHECKS).every(id => st()["bq_" + id] === CHECKS[id].right) && LAB.filled("bw1") && LAB.filled("bw2"); }
function lines(){
  const s = st(), a = LAB.ans;
  const qc = id => { const tries = (s["bqt_" + id] || "").split(",").filter(Boolean).length; return s["bq_" + id] === CHECKS[id].right ? (tries <= 1 ? "correct on the first try" : "correct after " + tries + " tries") : "not answered yet"; };
  return [
    "Parts explored in the 3D model: " + seen() + " of " + TOTAL,
    "Quick checks: why the crowd came " + qc("b1") + "; the seven prisoners " + qc("b2") + "; what happened to the fortress " + qc("b3"),
    "Why taking the Bastille mattered:", a("bw1"),
    "Did the killings after the surrender fit the Revolution's ideals?", a("bw2")
  ];
}

LAB.stations.bastille = {mount, done, lines};
})();
