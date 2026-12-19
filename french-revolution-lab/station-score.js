/* =====================================================================
   The French Revolution Lab · Station 5: The Scorecard
   The Revolution's own motto was Liberty, Equality, Fraternity. For each
   ideal, students rate what the Revolution did: a success, a failure, or
   mixed. Then they see how historians rate it, with a pointer back to the
   station that holds the evidence, and decide how well the Revolution
   lived up to that ideal. A fourth card looks at the long run, after 1815.
   Do this station last.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

const GROUPS = [
  {id:"li", nm:"Liberty", cls:"li", q:"Overall, how well did the Revolution live up to Liberty?", items:[
    {id:"l1", g:"Freedom of speech and the press", v:"mixed",
     why:"The Declaration promised it (Document 1, Article 11), and more than 1,300 new newspapers appeared in the 1790s (Map Room, Map 1). But the Terror silenced critics like Olympe de Gouges (Document 2), and Napoleon cut the political newspapers of Paris from 13 to 4 (Map Room, Map 2)."},
    {id:"l2", g:"No arrest or punishment without a fair trial", v:"failure",
     why:"Taking the Bastille ended the king's arrests by lettre de cachet (The Bastille), and the Declaration banned arrests outside the law (Document 1, Article 7). But in the Terror at least 300,000 people were arrested as suspects (Data Lab), and the Law of 22 Prairial took away the right to a lawyer (Document 3)."},
    {id:"l3", g:"Freedom of religion", v:"mixed",
     why:"Protestants and Jews became full citizens (the note under Document 1). But the Civil Constitution of the Clergy split the Church and helped set off revolts (Map Room, Map 1), and priests and nuns were 6.5 percent of those sentenced to death in the Terror (Data Lab). Napoleon's Concordat made peace with the pope (Map Room, Map 2)."},
    {id:"l4", g:"Government by the people", v:"mixed",
     why:"The Declaration said the power to rule comes from the nation (Document 1, Article 3), and in 1792 nearly all men could vote (Data Lab). But Napoleon seized power in 1799 and crowned himself emperor (Map Room, Map 2), and after 1815 only about 100,000 rich men could vote (Data Lab)."}
  ], verdict:"Liberty is the Revolution's most uneven record. It swept away the king's power to lock people up at will, and it spread new freedoms. But in the 1790s the Revolution took many of those freedoms away again, and Napoleon ruled as a dictator. Many of the liberties promised in 1789 only became a lasting part of French life later in the 1800s."},
  {id:"eq", nm:"Equality", cls:"eq", q:"Overall, how well did the Revolution live up to Equality?", items:[
    {id:"e1", g:"The end of privileges for nobles and the clergy, and of peasants' feudal dues", v:"success",
     why:"The Assembly abolished privileges and feudal dues in August 1789 (Map Room, Map 1). They never came back, even when the kings returned in 1815 (Map Room, Map 2)."},
    {id:"e2", g:"Equality before the law", v:"success",
     why:"The Declaration said the law must be the same for all, with jobs open to anyone with talent (Document 1, Article 6). Napoleon's Civil Code made that the law of France (Document 6), spread it across his empire (Map Room, Map 2), and the restored king kept it."},
    {id:"e3", g:"Rights for women", v:"failure",
     why:"Olympe de Gouges demanded equal rights for women (Document 2). Instead, women got no vote until 1944 (Data Lab), their political clubs were banned in 1793 (the note under Document 2), and the Civil Code ordered wives to obey their husbands (Document 6)."},
    {id:"e4", g:"Freedom for enslaved people in the colonies", v:"mixed",
     why:"The Convention abolished slavery in 1794 (Document 4), after enslaved people in Saint-Domingue rose up (Map Room, Map 1). But Napoleon's law of 1802 kept slavery alive, and he brought it back in Guadeloupe (Document 5). The people of Haiti won their freedom by fighting France."}
  ], verdict:"Historians agree that the end of privilege and equality before the law were the Revolution's most lasting gains. They survived Napoleon and the return of the kings, and they spread across Europe. But equality stopped short of women, and freedom for enslaved people, won in 1794, was taken back in 1802 everywhere except Haiti."},
  {id:"fr", nm:"Fraternity", cls:"fr", q:"Overall, how well did the Revolution live up to Fraternity?", items:[
    {id:"f1", g:"One nation of citizens instead of subjects of a king", v:"success",
     why:"People came to see themselves as citizens of one nation: new departments replaced the old provinces, volunteers sang the Marseillaise, and the levée en masse called on everyone to defend the Republic (Map Room, Map 1)."},
    {id:"f2", g:"Peace among French citizens", v:"failure",
     why:"The Terror sentenced about 17,000 people to death, most of them peasants and workers (Data Lab), and about 170,000 people died in the war in the Vendée (Map Room, Map 1). Even on the first great day, defenders of the Bastille were killed after they surrendered (The Bastille)."},
    {id:"f3", g:"Brotherhood with the other peoples of Europe", v:"mixed",
     why:"Where French rule went, the Napoleonic Code went too, and in many places feudal dues and noble privileges ended (Map Room, Map 2). But French rule also brought heavy taxes, drafts, and looted art, Spaniards rose up against it in 1808 (Map Room, Map 2), and about half of the army that died in Russia came from outside France (Data Lab)."}
  ], verdict:"The Revolution created something new and powerful: modern nationalism, the feeling that all citizens belong to one nation. But it also turned French citizens against each other in civil war and terror. And French armies carried “brotherhood” to the rest of Europe at the point of a bayonet, which stirred up nationalism against France."},
  {id:"lr", nm:"The long run: after 1815", cls:"lr", q:"Overall, did the Revolution's ideas win in the long run?", items:[
    {id:"r1", g:"The return of the kings in 1815", v:"mixed",
     why:"The Congress of Vienna put Louis XVI's brother on the throne and redrew Europe's map to hold back revolution (Map Room, Map 2). But Louis XVIII's Charter of 1814 limited his power and kept equality before the law and the Napoleonic Code (Map Room, Map 2)."},
    {id:"r2", g:"New constitutions and reforms across Europe", v:"success",
     why:"Within a generation, the Netherlands and Belgium had constitutions, Portugal had a liberal revolution, and Britain reformed its Parliament. Rulers learned they had to reform or risk revolution (Map Room, Map 2)."}
  ], verdict:"This is why many historians call the Revolution a failure in the short run but a success in the long run. The kings came back, but they couldn't bring back the old regime. The Revolution's ideas, like rights, constitutions, equality before the law, and the nation, kept spreading across Europe and the world."}
];
const RATES = [["success","Success"],["failure","Failure"],["mixed","Mixed"]];
const RATE_NM = {success:"a success", failure:"a failure", mixed:"mixed"};
const OVER = [["s","Mostly a success"],["ms","More success than failure"],["mf","More failure than success"],["f","Mostly a failure"]];
const ALL = GROUPS.flatMap(g => g.items);

const CSS = `
.sc-side{border:1px solid var(--rule);border-top:5px solid var(--ink-soft);border-radius:4px;background:var(--paper);padding:14px 16px;margin-top:14px}
.sc-side.li{border-top-color:var(--li)} .sc-side.eq{border-top-color:var(--eq)} .sc-side.fr{border-top-color:var(--fr)} .sc-side.lr{border-top-color:var(--ink)}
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
.sc-why .vd.success{color:var(--ok)} .sc-why .vd.failure{color:var(--en)} .sc-why .vd.mixed{color:var(--gold-ink)}
.sc-why .same{font-size:.85rem;color:var(--ink-soft)}
.sc-tot{margin-top:12px;border-top:2px solid var(--rule);padding-top:10px}
.sc-tot[hidden]{display:none}
.sc-tot .tl{font-weight:700}
.sc-meter{display:flex;gap:4px;margin-top:6px;flex-wrap:wrap}
.sc-meter i{display:inline-block;width:26px;height:12px;border-radius:2px;background:var(--rule)}
.sc-meter i.success{background:var(--ok)} .sc-meter i.failure{background:var(--en)} .sc-meter i.mixed{background:var(--gold)}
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
    <h3>${g.nm}</h3><p class="lead">For each item, choose <b>Success</b>, <b>Failure</b>, or <b>Mixed</b>.</p>
    ${g.items.map(it => `<div class="sc-goal" data-i="${it.id}"><p class="gt">${it.g}</p>
      <div class="sc-rate" role="group" aria-label="Your rating">${RATES.map(r => `<button type="button" data-r="${r[0]}" aria-pressed="false">${r[1]}</button>`).join("")}</div>
      <div class="sc-why" hidden></div></div>`).join("")}
    <p class="sc-wait">Rate every item to see how historians rate them.</p>
    <div class="sc-tot" hidden>
      <p class="tl"></p>
      <div class="sc-meter" aria-hidden="true"></div>
      <div class="sc-over"><p class="q">${g.q}</p>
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
        tot.querySelector(".tl").textContent = `How historians rate it: ${n("success")} success${n("success") === 1 ? "" : "es"}, ${n("failure")} failure${n("failure") === 1 ? "" : "s"}, ${n("mixed")} mixed.`;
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
    <div class="eyebrow">The French Revolution Lab · Station ${ctx.number} · Scorecard</div>
    <h1>The Scorecard</h1>
    <p class="lede">The Revolution gave itself a motto: <b>Liberty, Equality, Fraternity</b>. Grade the Revolution on its own three ideals, then look at the long run. Do this station last, after you've gathered evidence at the other four.</p>
    <p class="minidq">Lab question: <b>Was the French Revolution a success or a failure? And where did it betray its own ideals?</b> Your scorecard will be your best evidence for both claims.</p>
  </div>
  <div class="col">
  <section class="card">
    <header><span class="n">Three ideals and the long run</span><h2>Success or failure?</h2></header>
    <p class="intro">When you've rated every item on a card, you'll see how historians rate them and which station holds the evidence. Then decide how well the Revolution lived up to that ideal. You can change your ratings at any time.</p>
    <ul class="sc-legend" aria-hidden="true"><li><i style="background:var(--ok)"></i>Success</li><li><i style="background:var(--en)"></i>Failure</li><li><i style="background:var(--gold)"></i>Mixed</li></ul>
    ${GROUPS.map(groupHTML).join("")}
    <div class="turn"><label for="sc-s1">Look at your whole scorecard. Which ideal did the Revolution come closest to achieving, and which did it betray the most? Use at least two items from the scorecard as evidence.</label><textarea id="sc-s1" data-key="s1" style="min-height:120px"></textarea></div>
  </section>

  <section class="card foot">
    <div data-finish></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>The evidence for each item is at the station named in parentheses; the sources are listed at the bottom of each station.</li>
        <li>How historians weigh the Revolution: William Doyle, <i>The Oxford History of the French Revolution</i> (2nd ed., 2002); Peter McPhee, <i>The French Revolution, 1789–1799</i> (2002); Andrew Roberts, <i>Napoleon: A Life</i> (2014).</li>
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
  out.push("The ideal the Revolution came closest to, and the one it betrayed the most:", a("s1"));
  return out;
}

LAB.stations.score = {mount, done, lines};
})();
