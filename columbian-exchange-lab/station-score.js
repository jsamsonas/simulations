/* =====================================================================
   The Columbian Exchange Lab · Station 5: The Scorecard
   For each group (Europeans, Native Americans, Africans, Asians),
   students sort what the exchange brought them: a gain, a loss, or both.
   Then they see how historians sort it, with a pointer back to the
   station that holds the evidence, and decide whether the group came
   out ahead. Do this station last.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const GROUPS = [
  {id:"eu", nm:"Europeans", cls:"eu", items:[
    {id:"e1", g:"New crops, especially potatoes and maize", v:"gain",
     why:"Potatoes and maize fed millions. The potato alone accounts for about a quarter of the population growth in the Old World from 1700 to 1900 (Data Lab)."},
    {id:"e2", g:"Silver from Potosí and Mexico", v:"both",
     why:"It made Spain's kings rich and paid for their armies (Silver Mountain). But much of it flowed out to bankers and on to Asia (Map Room), and prices in Spain more than tripled, which hurt ordinary workers (Data Lab)."},
    {id:"e3", g:"Land and colonies in the Americas", v:"gain",
     why:"Columbus promised land for farms, livestock, and towns (Document 1). Spain and Portugal, and later England, France, and the Netherlands, built empires there."},
    {id:"e4", g:"Profits from sugar, tobacco, and cacao", v:"gain",
     why:"Planters and merchants grew rich (Map Room). The work was done by enslaved Africans and forced Native laborers."},
    {id:"e5", g:"Depending on one crop: Ireland and the potato", v:"loss",
     why:"When blight destroyed the potato crop in 1845, about a million Irish people died and about a million more left Ireland (Data Lab)."}
  ], verdict:"Most historians say Europeans gained the most, especially Spain's rulers and Europe's merchants, bankers, and planters. But the gains weren't shared equally. Ordinary Spaniards faced soaring prices, and Spain spent much of its silver on wars and debts."},
  {id:"am", nm:"Native Americans", cls:"am", items:[
    {id:"n1", g:"Smallpox, measles, and other new diseases", v:"loss",
     why:"About 9 of every 10 Native people died in the century after 1492 (Data Lab; Documents 2 and 3)."},
    {id:"n2", g:"Forced labor in the mines and fields", v:"loss",
     why:"The mita sent one of every seven Andean men to Potosí each year (Silver Mountain). Other Native people were forced to work on Spanish lands."},
    {id:"n6", g:"The loss of their lands", v:"loss",
     why:"Europeans took Native land for farms, ranches, towns, and mines (Document 1; Map Room)."},
    {id:"n3", g:"Horses", v:"gain",
     why:"Horses gave peoples of the Great Plains, like the Comanche and the Lakota, a powerful new way of life (Map Room)."},
    {id:"n4", g:"Cattle, sheep, pigs, and wheat", v:"both",
     why:"They were new sources of food, wool, and leather. But roaming herds trampled and ate Native farmers' crops (Map Room)."},
    {id:"n5", g:"Missionaries and the Christian faith", v:"both",
     why:"Millions of Native people became Christians, and some of their strongest defenders were friars like Las Casas (Document 4). But conversion often came with conquest, and missionaries destroyed temples and sacred books (Map Room)."}
  ], verdict:"Native Americans paid by far the highest price. Their population fell by about 90 percent, and they lost much of their land and freedom. Some new things, like horses, were real gains, but historians agree that nothing made up for the losses."},
  {id:"af", nm:"Africans", cls:"af", items:[
    {id:"a1", g:"Maize and cassava from the Americas", v:"gain",
     why:"They became main foods across much of Africa (Map Room)."},
    {id:"a2", g:"The Atlantic slave trade", v:"loss",
     why:"About 12.5 million Africans were forced onto slave ships, and about 1.8 million of them died at sea (Data Lab)."},
    {id:"a3", g:"Guns and cloth traded for captives", v:"both",
     why:"Some African rulers and merchants grew rich and powerful by trading captives. But the trade fed wars and raids that drained people from whole regions (your notes and the Atlantic Slave Trade DBQ)."}
  ], verdict:"Africans paid a terrible price in the slave trade, the largest forced migration in history up to that time. American crops later fed millions of Africans, but historians don't see that as making up for the trade."},
  {id:"as", nm:"Asians", cls:"as", items:[
    {id:"s1", g:"American silver", v:"gain",
     why:"Silver was worth about twice as much in China as in Europe, so Chinese merchants sold silk and porcelain for it, and the Ming government collected its taxes in silver (Map Room)."},
    {id:"s2", g:"Sweet potatoes and maize", v:"gain",
     why:"They grew where rice couldn't. Maize alone accounts for nearly a fifth of China's population growth from 1776 to 1910 (Data Lab)."},
    {id:"s3", g:"Chili peppers", v:"gain",
     why:"Chilies changed cooking across India and the rest of Asia (Map Room)."}
  ], verdict:"Asia gained a great deal and lost little. China and India took in American silver and crops without suffering the epidemics and conquest that struck the Americas (though Spain did conquer the Philippines). Some historians argue Asia came out surprisingly far ahead."}
];
const RATES = [["gain","Gain"],["loss","Loss"],["both","Both"]];
const RATE_NM = {gain:"a gain", loss:"a loss", both:"both a gain and a loss"};
const OVER = [["far","Came out far ahead"],["little","Came out a little ahead"],["behind","Came out a little behind"],["farbehind","Came out far behind"]];
const ALL = GROUPS.flatMap(g => g.items);

const CSS = `
.sc-side{border:1px solid var(--rule);border-top:5px solid var(--ink-soft);border-radius:4px;background:var(--paper);padding:14px 16px;margin-top:14px}
.sc-side.eu{border-top-color:var(--eu)} .sc-side.am{border-top-color:var(--am)} .sc-side.af{border-top-color:var(--af)} .sc-side.as{border-top-color:var(--as)}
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
.sc-why .vd.gain{color:var(--ok)} .sc-why .vd.loss{color:var(--en)} .sc-why .vd.both{color:var(--gold-ink)}
.sc-why .same{font-size:.85rem;color:var(--ink-soft)}
.sc-tot{margin-top:12px;border-top:2px solid var(--rule);padding-top:10px}
.sc-tot[hidden]{display:none}
.sc-tot .tl{font-weight:700}
.sc-meter{display:flex;gap:4px;margin-top:6px;flex-wrap:wrap}
.sc-meter i{display:inline-block;width:26px;height:12px;border-radius:2px;background:var(--rule)}
.sc-meter i.gain{background:var(--ok)} .sc-meter i.loss{background:var(--en)} .sc-meter i.both{background:var(--gold)}
.sc-over{margin-top:10px}
.sc-over .q{font-weight:700}
.sc-hist{margin-top:8px;font-size:.93rem;border-left:4px solid var(--gold);background:var(--well);padding:8px 12px;border-radius:0 6px 6px 0}
.sc-hist[hidden]{display:none}
.sc-wait{font-size:.88rem;color:var(--ink-soft);margin-top:8px}
.sc-legend{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:.88rem;color:var(--ink-soft);margin-top:10px;list-style:none;padding:0}
.sc-legend li{display:flex;gap:6px;align-items:center}
.sc-legend i{display:inline-block;width:20px;height:10px;border-radius:2px}
`;

const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };
const rated = g => g.items.every(it => st()["sc_" + it.id]);

function groupHTML(g){
  return `<div class="sc-side ${g.cls}" data-group="${g.id}">
    <h3>${g.nm}</h3><p class="lead">For each thing the exchange brought, choose <b>Gain</b>, <b>Loss</b>, or <b>Both</b>.</p>
    ${g.items.map(it => `<div class="sc-goal" data-i="${it.id}"><p class="gt">${it.g}</p>
      <div class="sc-rate" role="group" aria-label="Your rating">${RATES.map(r => `<button type="button" data-r="${r[0]}" aria-pressed="false">${r[1]}</button>`).join("")}</div>
      <div class="sc-why" hidden></div></div>`).join("")}
    <p class="sc-wait">Rate every item to see how historians sort them.</p>
    <div class="sc-tot" hidden>
      <p class="tl"></p>
      <div class="sc-meter" aria-hidden="true"></div>
      <div class="sc-over"><p class="q">Overall, did ${g.nm} come out ahead or behind?</p>
        <div class="sc-rate" role="group" aria-label="Your overall judgment">${OVER.map(o => `<button type="button" data-ov="${o[0]}" aria-pressed="false">${o[1]}</button>`).join("")}</div></div>
      <p class="sc-hist" hidden></p>
    </div>
  </div>`;
}
function wire(root){
  GROUPS.forEach(g => {
    const box = root.querySelector(`[data-group="${g.id}"]`);
    function paint(){
      const all = rated(g);
      g.items.forEach(it => {
        const gb = box.querySelector(`[data-i="${it.id}"]`), mine = st()["sc_" + it.id];
        gb.querySelectorAll("[data-r]").forEach(b => b.setAttribute("aria-pressed", b.dataset.r === mine ? "true" : "false"));
        const why = gb.querySelector(".sc-why");
        why.hidden = !all;
        if (all) why.innerHTML = `<span class="vd ${it.v}">Historians: ${RATE_NM[it.v]}.</span> ${it.why}${mine === it.v ? ` <span class="same">(Same as your rating.)</span>` : ` <span class="same">(You said ${RATE_NM[mine]}. Do you agree with the historians, or can you defend your rating?)</span>`}`;
      });
      box.querySelector(".sc-wait").hidden = all;
      const tot = box.querySelector(".sc-tot"); tot.hidden = !all;
      if (all) {
        const n = v => g.items.filter(it => it.v === v).length;
        tot.querySelector(".tl").textContent = `How historians sort it: ${n("gain")} gain${n("gain") === 1 ? "" : "s"}, ${n("loss")} loss${n("loss") === 1 ? "" : "es"}, ${n("both")} both.`;
        tot.querySelector(".sc-meter").innerHTML = g.items.map(it => `<i class="${it.v}"></i>`).join("");
        const ov = st()["scv_" + g.id];
        tot.querySelectorAll("[data-ov]").forEach(b => b.setAttribute("aria-pressed", b.dataset.ov === ov ? "true" : "false"));
        const h = tot.querySelector(".sc-hist"); h.hidden = !ov;
        if (ov) h.innerHTML = `<b>What historians say:</b> ${g.verdict}`;
      }
    }
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-r]");
      if (b) { st()["sc_" + b.closest("[data-i]").dataset.i] = b.dataset.r; save(); changed(); paint(); return; }
      const o = e.target.closest("[data-ov]");
      if (o) { st()["scv_" + g.id] = o.dataset.ov; save(); changed(); paint(); }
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
    <div class="eyebrow">The Columbian Exchange Lab · Station ${ctx.number} · Scorecard</div>
    <h1>The Scorecard</h1>
    <p class="lede">The Columbian Exchange brought every part of the world some gains and some losses. Add them up for four groups of people. Do this station last, after you've gathered evidence at the other four.</p>
    <p class="minidq">Lab question: <b>Who gained the most from the Columbian Exchange? And who paid the highest price?</b> Your scorecard will be your best evidence for both claims.</p>
  </div>
  <div class="col">
  <section class="card">
    <header><span class="n">Four groups</span><h2>Gains and losses</h2></header>
    <p class="intro">When you've rated every item for a group, you'll see how historians sort them and which station holds the evidence. Then decide whether that group came out ahead. You can change your ratings at any time.</p>
    <ul class="sc-legend" aria-hidden="true"><li><i style="background:var(--ok)"></i>Gain</li><li><i style="background:var(--en)"></i>Loss</li><li><i style="background:var(--gold)"></i>Both</li></ul>
    ${GROUPS.map(groupHTML).join("")}
    <div class="turn"><label for="sc-s1">Look at your whole scorecard. Which group came out furthest ahead, and which paid the highest price? Use at least two items from the scorecard as evidence.</label><textarea id="sc-s1" data-key="s1" style="min-height:120px"></textarea></div>
  </section>

  <section class="card foot">
    <div data-finish></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>The evidence for each item is at the station named in parentheses; the sources are listed at the bottom of each station.</li>
        <li>How historians weigh the exchange: Alfred W. Crosby, <i>The Columbian Exchange</i> (1972); Nathan Nunn and Nancy Qian, “The Columbian Exchange: A History of Disease, Food, and Ideas,” <i>Journal of Economic Perspectives</i> 24 (2010); Charles C. Mann, <i>1493</i> (2011).</li>
      </ul>
    </details>
  </section>
  </div>`;
  wire(el);
}

/* ---------- for the hub and the lab report ---------- */
function done(){ return ALL.every(it => st()["sc_" + it.id]) && GROUPS.every(g => st()["scv_" + g.id]) && LAB.filled("s1"); }
function lines(){
  const a = LAB.ans, out = [];
  GROUPS.forEach(g => {
    out.push(g.nm.toUpperCase());
    g.items.forEach(it => { const m = st()["sc_" + it.id]; out.push("- " + it.g + ": my rating " + (m ? RATE_NM[m] : "(not rated)") + "; historians: " + RATE_NM[it.v]); });
    const ov = OVER.find(o => o[0] === st()["scv_" + g.id]);
    out.push("Overall, my judgment: " + (ov ? ov[1].toLowerCase() : "(not decided)"), "");
  });
  out.push("Which group came out furthest ahead, and which paid the highest price:", a("s1"));
  return out;
}

LAB.stations.score = {mount, done, lines};
})();
