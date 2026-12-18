/* =====================================================================
   The War of 1812 Lab · Station 5: The Scorecard
   Each side went to war wanting something. Students rate every goal
   (got it / partly / didn't get it), then see what historians say,
   with a pointer back to the station that holds the evidence.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const SIDES = [
  {id:"us", nm:"The United States", cls:"us", goals:[
    {id:"us1", g:"Stop Britain from taking sailors off American ships (impressment)", v:"no",
     why:"The Treaty of Ghent never mentions impressment (Document 4). Britain stopped taking sailors only because its long war with Napoleon ended in 1815 and its navy no longer needed so many men."},
    {id:"us2", g:"Stop Britain's rules that blocked American trade with Europe", v:"part",
     why:"On June 16, 1812, Britain agreed to drop those rules, the orders in council Madison complained about (Document 1), two days before Madison signed the declaration of war. News crossed the ocean so slowly that Americans didn't find out until August, and by then the war had begun. The war itself then crushed American trade (Data Lab)."},
    {id:"us3", g:"Conquer Canada", v:"no",
     why:"Every American invasion of Canada failed, and the treaty gave back anything captured. The border didn't move at all (Map Room)."},
    {id:"us4", g:"End British help for Native nations fighting settlers in the West", v:"got",
     why:"Tecumseh was killed in 1813 and his alliance fell apart (Map Room). After the war, Britain no longer backed Native resistance inside the United States."},
    {id:"us5", g:"Prove to the world that the young country could stand up to Britain", v:"got",
     why:"Victories at Baltimore, Plattsburgh, and New Orleans made Americans proud. Gallatin wrote that Americans now “feel and act more as a nation” (Document 5), and the war gave the country its national anthem (Fort McHenry)."}
  ]},
  {id:"br", nm:"Britain", cls:"br", goals:[
    {id:"br1", g:"Keep Canada", v:"got",
     why:"Britain kept every bit of Canada (Map Room)."},
    {id:"br2", g:"Keep the right to stop ships and take sailors", v:"got",
     why:"The treaty said nothing about impressment, so Britain gave up nothing on paper (Document 4)."},
    {id:"br3", g:"Make the United States give up land, and create a Native homeland between the U.S. and Canada", v:"no",
     why:"British diplomats demanded both at the start of the peace talks, then dropped them (see the note under Document 4). Britain's top general, the Duke of Wellington, advised that Britain had “no right, from the state of the war, to demand any concession of territory from America.”"},
    {id:"br4", g:"Defeat Napoleon in Europe, its biggest war", v:"got",
     why:"Napoleon gave up his throne in April 1814 and was beaten for good at Waterloo in June 1815 (Map Room, 1812 and 1814). For Britain, the war in America was always a sideshow."}
  ]},
  {id:"ca", nm:"The Canadians", cls:"br", goals:[
    {id:"ca1", g:"Keep from being conquered by the United States", v:"got",
     why:"American invasions in 1812, 1813, and 1814 all failed. Canadian militia, British soldiers, and Native allies held them off (Map Room). Many Canadians still remember the war as the time they stood up to an invasion."},
    {id:"ca2", g:"Stay part of the British Empire", v:"got",
     why:"Canada stayed British. It became an independent country much later, in steps beginning in 1867."}
  ]},
  {id:"na", nm:"Native nations", cls:"na", goals:[
    {id:"na1", g:"Stop American settlers from taking more of their land", v:"no",
     why:"The opposite happened. The Creeks gave up more than 21 million acres in 1814 (Data Lab), and settlers poured into the Northwest once Tecumseh's alliance was broken."},
    {id:"na2", g:"Unite many nations into one strong alliance (Tecumseh's plan)", v:"no",
     why:"Tecumseh was killed at the Thames in 1813, and his alliance fell apart. Britain, his ally, had retreated without him (Document 2)."},
    {id:"na3", g:"Get back the lands lost since 1811, as the Treaty of Ghent promised", v:"no",
     why:"Article 9 promised it (Document 4), but the United States ignored the promise, and Britain did nothing to enforce it."}
  ]}
];
const RATES = [["got","Got it"],["part","Partly"],["no","Didn't get it"]];
const RATE_NM = {got:"got it", part:"partly", no:"didn't get it"};
const ALL = SIDES.flatMap(s => s.goals);

const CSS = `
.sc-side{border:1px solid var(--rule);border-top:5px solid var(--ink-soft);border-radius:4px;background:var(--paper);padding:14px 16px;margin-top:14px}
.sc-side.us{border-top-color:var(--us)} .sc-side.br{border-top-color:var(--br)} .sc-side.na{border-top-color:var(--na)}
.sc-side h3{font-family:var(--f-head);font-size:1.25rem}
.sc-side .lead{font-size:.92rem;color:var(--ink-soft);margin-top:2px}
.sc-goal{border-top:1px solid var(--rule);padding:10px 0 8px;margin-top:8px}
.sc-goal .gt{font-weight:700}
.sc-rate{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.sc-rate button{appearance:none;border:1px solid var(--ink-soft);background:var(--panel);border-radius:99px;padding:5px 14px;cursor:pointer;font-weight:700;font-size:.9rem}
.sc-rate button:hover{background:var(--sel)}
.sc-rate button[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.sc-why{margin-top:8px;font-size:.93rem;background:var(--well);border-radius:6px;padding:8px 12px}
.sc-why[hidden]{display:none}
.sc-why .vd{font-weight:700}
.sc-why .vd.got{color:var(--ok)} .sc-why .vd.no{color:var(--br)} .sc-why .vd.part{color:var(--gold-ink)}
.sc-why .same{font-size:.85rem;color:var(--ink-soft)}
.sc-tot{margin-top:10px;font-weight:700}
.sc-tot[hidden]{display:none}
.sc-meter{display:flex;gap:4px;margin-top:6px}
.sc-meter i{width:26px;height:12px;border-radius:2px;background:var(--rule)}
.sc-meter i.got{background:var(--ok)} .sc-meter i.part{background:var(--gold)}
.sc-wait{font-size:.88rem;color:var(--ink-soft);margin-top:8px}
`;

const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };
const rated = s => s.goals.every(g => st()["sc_" + g.id]);

function sideHTML(s){
  return `<div class="sc-side ${s.cls}" data-side="${s.id}">
    <h3>${s.nm}</h3><p class="lead">Rate each goal using what you found at the other stations.</p>
    ${s.goals.map(g => `<div class="sc-goal" data-g="${g.id}"><p class="gt">${g.g}</p>
      <div class="sc-rate" role="group" aria-label="Your rating">${RATES.map(r => `<button type="button" data-r="${r[0]}" aria-pressed="false">${r[1]}</button>`).join("")}</div>
      <div class="sc-why" hidden></div></div>`).join("")}
    <p class="sc-wait">Rate every goal to see what historians say.</p>
    <div class="sc-tot" hidden></div>
  </div>`;
}
function wire(root){
  SIDES.forEach(s => {
    const box = root.querySelector(`[data-side="${s.id}"]`);
    function paint(){
      const all = rated(s);
      s.goals.forEach(g => {
        const gb = box.querySelector(`[data-g="${g.id}"]`), mine = st()["sc_" + g.id];
        gb.querySelectorAll("[data-r]").forEach(b => b.setAttribute("aria-pressed", b.dataset.r === mine ? "true" : "false"));
        const why = gb.querySelector(".sc-why");
        why.hidden = !all;
        if (all) why.innerHTML = `<span class="vd ${g.v}">Historians: ${RATE_NM[g.v]}.</span> ${g.why}${mine === g.v ? ` <span class="same">(Same as your rating.)</span>` : ` <span class="same">(You said “${RATE_NM[mine]}.” Do you agree with the historians, or can you defend your rating?)</span>`}`;
      });
      box.querySelector(".sc-wait").hidden = all;
      const tot = box.querySelector(".sc-tot"); tot.hidden = !all;
      if (all) {
        const got = s.goals.filter(g => g.v === "got").length, part = s.goals.filter(g => g.v === "part").length;
        tot.innerHTML = `Historians' score for ${s.nm.replace(/^The /, "the ")}: ${got} of ${s.goals.length} goals reached${part ? `, ${part} partly` : ""}.
          <div class="sc-meter" aria-hidden="true">${s.goals.map(g => `<i class="${g.v}"></i>`).join("")}</div>`;
      }
    }
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-r]"); if (!b) return;
      const g = b.closest("[data-g]").dataset.g;
      st()["sc_" + g] = b.dataset.r; save(); changed(); paint();
    });
    paint();
  });
}

function mount(el, ctx){
  if (!document.getElementById("sc-css")) {
    const s = document.createElement("style"); s.id = "sc-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The War of 1812 Lab · Station ${ctx.number} · Scorecard</div>
    <h1>The Scorecard</h1>
    <p class="lede">One way historians decide who won a war: look at what each side wanted when it started, and check what it actually got. Do this station last, after you've gathered evidence at the other four.</p>
    <p class="minidq">Lab question: <b>Who won the War of 1812? Who lost?</b> Your scorecard will be your best evidence for your two claims.</p>
  </div>
  <div class="col">
  <section class="card">
    <header><span class="n">Four sides</span><h2>Did they get what they wanted?</h2></header>
    <p class="intro">For each goal, choose <b>Got it</b>, <b>Partly</b>, or <b>Didn't get it</b>. When you've rated every goal for a side, you'll see how historians rate it and where the evidence is. You can change your ratings at any time.</p>
    ${SIDES.map(sideHTML).join("")}
    <div class="turn"><label for="sc-s1">Look at your whole scorecard. Which side came closest to getting what it wanted? Which side lost the most? Use at least two goals from the scorecard as evidence.</label><textarea id="sc-s1" data-key="s1" style="min-height:120px"></textarea></div>
  </section>

  <section class="card foot">
    <div data-finish></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>War aims and the peace talks: Library of Congress, “War of 1812”; Avalon Project, Treaty of Ghent (1814). Britain's demand for a Native buffer state at Ghent, and the end of the war with Napoleon (1814–1815): Francis F. Beirne, <i>The War of 1812</i> (1949).</li>
        <li>Britain dropping the Orders in Council (June 16, 1812) and the news reaching Washington in August: Council on Foreign Relations, “The United States Declares War on Britain in 1812.”</li>
        <li>The Duke of Wellington to Lord Liverpool, November 9, 1814, quoted in Francis F. Beirne, <i>The War of 1812</i> (1949), chapter 28.</li>
        <li>The Creek land: Encyclopedia of Alabama, “Treaty of Fort Jackson.” Tecumseh: see the Document Desk and the Map Room.</li>
      </ul>
    </details>
  </section>
  </div>`;
  wire(el);
}

/* ---------- for the hub and the lab report ---------- */
function done(){ return ALL.every(g => st()["sc_" + g.id]) && LAB.filled("s1"); }
function lines(){
  const a = LAB.ans, out = [];
  SIDES.forEach(s => {
    out.push(s.nm.toUpperCase());
    s.goals.forEach(g => { const m = st()["sc_" + g.id]; out.push("- " + g.g + ": my rating " + (m ? RATE_NM[m] : "(not rated)") + "; historians: " + RATE_NM[g.v]); });
    out.push("");
  });
  out.push("Which side came closest, and which lost the most:", a("s1"));
  return out;
}

LAB.stations.score = {mount, done, lines};
})();
