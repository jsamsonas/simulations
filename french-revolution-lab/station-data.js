/* =====================================================================
   The French Revolution Lab · Station 3: The Data Lab
   Predict, then check. Four sets of numbers:
     1. The price of bread in Paris in 1789
     2. The Terror: how many were sentenced to death, and who they were
     3. Who could vote in France, 1791–1944
     4. Napoleon's invasion of Russia, 1812
   Every figure is listed with its source at the bottom of the station.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

/* ---------- the data ---------- */
// 1. A 4-pound loaf in Paris: normally 8–9 sous; 14½ sous from February to July 1789 (Rudé).
//    An unskilled worker in Paris earned about 20 sous a day.
const WAGE = 20, LOAF0 = 8.5, LOAF89 = 14.5;
// 2. Greer (1935): 16,594 official death sentences, March 1793 – August 1794.
//    Workers 31.25%, peasants 28%, upper middle class 14%, lower middle class 10.5%, nobles 8.25%, clergy 6.5%, unknown 1.5%.
//    Where: the West 52%, the Southeast 19%, Paris about 15%.
const TERROR = 16594;
// 3. Men who could vote (millions): 1791 about 4.3; 1792 about 7 (estimate); 1815–30 about 0.1; 1830–48 under 0.25; 1848 about 9. Women: 1944.
// 4. Russia, 1812: about 685,000 marched in; about 380,000 died; about 100,000 were captured.

const PRED = {
  bread: {q:"In the spring and summer of 1789, after a terrible harvest, how much of an unskilled worker's daily pay do you think one loaf cost?",
          opts:[["quarter","About a quarter of a day's pay"],["half","About half"],["three","About three-quarters"],["more","More than a whole day's pay"]], right:"three"},
  terror:{q:"During the Terror, how many people do you think French courts officially sentenced to death?",
          opts:[["1.7k","About 1,700"],["17k","About 17,000"],["170k","About 170,000"],["1.7m","About 1.7 million"]], right:"17k"},
  who:   {q:"Which group do you think made up the largest share of the people sentenced to death?",
          opts:[["nobles","Nobles"],["clergy","Priests and nuns"],["middle","Middle-class people"],["poor","Peasants and workers"]], right:"poor"},
  vote:  {q:"In what year do you think French women won the right to vote?",
          opts:[["1791","1791"],["1848","1848"],["1919","1919"],["1944","1944"]], right:"1944"},
  rus:   {q:"About how many of the 685,000 soldiers do you think died in the invasion of Russia?",
          opts:[["40k","About 40,000"],["150k","About 150,000"],["380k","About 380,000"],["all","Nearly all 685,000"]], right:"380k"}
};
const CHECKS = {
  d1: {q:"Why did the price of bread matter so much in 1789?",
       opts:[["food","Bread was most families' main food, so high prices meant hunger and anger"],
             ["tax","The king took the money from every loaf sold to pay for the palace of Versailles"],
             ["nobles","Only nobles were allowed to buy bread, so prices didn't affect anyone else"],
             ["export","France had stopped growing wheat and had to buy all its bread from England"]],
       right:"food",
       ok:"Right. Poor families in Paris spent much of their income on bread. When a loaf cost most of a day's pay, there was little left for rent, fuel, or anything else, and hungry crowds were quick to blame the government.",
       no:"Think about what it would mean if one loaf took most of your day's pay."},
  d2: {q:"What does Donald Greer's count of death sentences show about the Terror?",
       opts:[["ordinary","Most of the people sentenced to death were ordinary people, not nobles or priests"],
             ["nobles","Most of the people sentenced to death were nobles who had fled to other countries"],
             ["paris","Nearly all of the death sentences were carried out in Paris, at the guillotine"],
             ["few","Very few people died, because almost everyone arrested was later found innocent"]],
       right:"ordinary",
       ok:"Right. The Terror is often remembered as a war on nobles, but about 6 in 10 of those sentenced were peasants and workers. Most death sentences came in the West and the Southeast, where people had rebelled against the Republic.",
       no:"Look at the tallest bars, and at the facts about where the sentences happened."},
  d3: {q:"What does the voting chart show about the Revolution's promise of government by the people?",
       opts:[["mixed","It gave millions of men the vote, but the right was later taken away for decades"],
             ["steady","More and more people could vote every year from 1789 until the present day"],
             ["women","Women and men won the right to vote together, in the first months of 1789"],
             ["never","No one in France was allowed to vote until after the Second World War"]],
       right:"mixed",
       ok:"Right. In 1792 most adult men could vote. After 1815, only about 100,000 rich men could. All men won the vote back in 1848, and women finally won it in 1944.",
       no:"Follow the bars from left to right. Do they keep going up?"},
  d4: {q:"About half of the Grand Army that invaded Russia wasn't French. Where did the other soldiers come from?",
       opts:[["empire","From lands Napoleon had conquered or forced into alliances, like Poland, Italy, and the German states"],
             ["volunteers","From volunteers in Britain and Russia who supported the ideals of the French Revolution"],
             ["america","From the United States, which sent an army to repay France for its help in 1778"],
             ["prisoners","From prisoners of war who had been captured at Trafalgar and then freed by Napoleon"]],
       right:"empire",
       ok:"Right. Soldiers from across Napoleon's empire and its allies marched and died in Russia. Look at the 1812 layer of Map 2 in the Map Room to see how much of Europe Napoleon controlled.",
       no:"Look at the 1812 layer of Map 2 in the Map Room."}
};

/* ---------- styles ---------- */
const CSS = `
.dl-pred{margin-top:14px;border:1px solid var(--rule);border-left:4px solid var(--gold);border-radius:4px;padding:12px 14px;background:var(--paper)}
.dl-pred .qq{font-weight:700}
.dl-pred .lab{font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-ink);font-weight:700}
.dl-opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.dl-opt{appearance:none;border:1px solid var(--ink-soft);background:var(--panel);border-radius:99px;padding:6px 14px;cursor:pointer;font-weight:700;font-size:.92rem}
.dl-opt:hover{background:var(--sel)}
.dl-opt[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.dl-opt[disabled]{cursor:default}
.dl-opt.ans{box-shadow:0 0 0 3px var(--ok)}
.dl-res{margin-top:12px;font-size:.98rem}
.dl-res[hidden]{display:none}
.dl-res .big{font-family:var(--f-head);font-size:1.25rem;display:block;margin-bottom:4px}
.dl-res .you{color:var(--ink-soft)}
.plotbox{background:var(--paper);border:1px solid var(--rule);border-radius:4px;padding:8px 8px 4px;margin-top:12px}
svg.chart{width:100%;height:auto;display:block}
svg.chart text{font-family:var(--f-body);fill:var(--ink-soft);font-size:13px}
svg.chart .ttl{font-weight:700;fill:var(--ink)}
svg.chart .grid{stroke:var(--rule);stroke-width:1}
svg.chart .base{stroke:var(--ink-soft);stroke-width:1}
svg.chart .bar{fill:var(--eq)}
svg.chart .bar.fr{fill:var(--fr)}
svg.chart .bar.li{fill:var(--li)}
svg.chart .bar.emp{fill:var(--emp)}
svg.chart .bar.est{fill-opacity:.45;stroke:var(--li);stroke-width:2;stroke-dasharray:5 4}
svg.chart .bar.dim{fill-opacity:.55}
svg.chart .wage{fill:none;stroke:var(--ink);stroke-width:2;stroke-dasharray:6 4}
svg.chart .bv{fill:var(--ink);font-weight:700;font-size:14px;paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round}
svg.chart .gv{fill:var(--gold-ink);font-weight:700;font-size:13px;paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round}
svg.chart .note{font-size:12px;fill:var(--ink)}
.facts{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin-top:14px}
.fact{border:1px solid var(--rule);border-radius:4px;padding:12px 14px;background:var(--paper)}
.fact .n{font-family:var(--f-head);font-size:1.9rem;line-height:1.1;color:var(--ink);display:block}
.fact .w{font-size:.92rem;color:var(--ink-soft)}
.callout{margin-top:14px;border-left:4px solid var(--fr);background:var(--well);padding:10px 14px;border-radius:0 6px 6px 0;font-size:.95rem}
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
.later[hidden]{display:none}
`;

/* ---------- helpers ---------- */
const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };
const NS = "http://www.w3.org/2000/svg";
function sv(tag, attrs, text){
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  return e;
}

/* A simple bar chart: rows = [{lab, sub, v, cls, txt}] */
function bars(svg, rows, max, opts){
  opts = opts || {};
  const W = 600, H = opts.h || 300, L = 56, R = 16, T = 30, B = 46, pw = W - L - R, ph = H - T - B;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = "";
  const y = v => T + ph * (1 - v / max);
  const step = opts.step || max / 4;
  for (let v = 0; v <= max + 1e-9; v += step) {
    svg.appendChild(sv("line", {class:v ? "grid" : "base", x1:L, x2:W - R, y1:y(v), y2:y(v)}));
    svg.appendChild(sv("text", {x:L - 8, y:y(v) + 4, "text-anchor":"end"}, (opts.tick || (n => n))(v)));
  }
  if (opts.title) svg.appendChild(sv("text", {class:"ttl", x:4, y:16}, opts.title));
  const bw = Math.min(opts.bw || 110, pw / rows.length * 0.62);
  rows.forEach((r, i) => {
    const cx = L + pw * (i + 0.5) / rows.length;
    svg.appendChild(sv("rect", {class:"bar " + (r.cls || ""), x:cx - bw / 2, y:y(r.v), width:bw, height:Math.max(0, y(0) - y(r.v))}));
    svg.appendChild(sv("text", {class:"bv", x:cx, y:y(r.v) - 8 - (r.dy || 0), "text-anchor":"middle"}, r.txt));
    svg.appendChild(sv("text", {x:cx, y:H - B + 20, "text-anchor":"middle"}, r.lab));
    if (r.sub) svg.appendChild(sv("text", {x:cx, y:H - B + 36, "text-anchor":"middle", style:"font-size:12px"}, r.sub));
  });
  return {y, L, W, R, pw, rows, bw};
}

function wirePred(box, id, onReveal){
  const p = PRED[id], key = "dp_" + id;
  box.querySelector(".dl-opts").innerHTML = p.opts.map(o => `<button type="button" class="dl-opt" data-o="${o[0]}" aria-pressed="false">${o[1]}</button>`).join("");
  function paint(){
    const mine = st()[key];
    box.querySelectorAll(".dl-opt").forEach(b => {
      b.setAttribute("aria-pressed", b.dataset.o === mine ? "true" : "false");
      b.disabled = !!mine;
      b.classList.toggle("ans", !!mine && b.dataset.o === p.right);
    });
    if (mine) onReveal();
  }
  box.addEventListener("click", e => {
    const b = e.target.closest(".dl-opt"); if (!b || st()[key]) return;
    st()[key] = b.dataset.o; save(); changed(); paint();
  });
  paint();
}
const lc = t => t.charAt(0).toLowerCase() + t.slice(1);
const youSaid = id => { const g = st()["dp_" + id]; return g === PRED[id].right ? "Your prediction was right." : "You predicted: " + lc(PRED[id].opts.find(o => o[0] === g)[1]) + "."; };

/* =====================================================================
   1. Bread
   ===================================================================== */
function mountBread(root){
  const box = root.querySelector("#dl-bread"), res = root.querySelector("#dl-breadres"), svg = root.querySelector("#dl-breadchart"), later = root.querySelector("#dl-breadlater");
  wirePred(box, "bread", () => {
    const c = bars(svg, [
      {lab:"A normal year", sub:"8 or 9 sous", v:LOAF0, txt:"about 43% of a day's pay", cls:"dim"},
      {lab:"February–July 1789", sub:"14½ sous", v:LOAF89, txt:"about 73% of a day's pay"}
    ], 24, {step:4, tick:n => n + " sous", title:"The price of one 4-pound loaf in Paris"});
    svg.appendChild(sv("line", {class:"wage", x1:c.L, x2:c.W - c.R, y1:c.y(WAGE), y2:c.y(WAGE)}));
    svg.appendChild(sv("text", {class:"note", x:c.L + 6, y:c.y(WAGE) - 6}, "An unskilled worker's pay for one day: about 20 sous"));
    res.hidden = false; later.hidden = false;
    res.innerHTML = `<span class="big">One loaf cost about three-quarters of a day's pay, or even more.</span>
      <span class="you">${youSaid("bread")}</span>
      The harvest of 1788 was ruined by drought and then by a huge hailstorm. From February to the end of July 1789, the price of a 4-pound loaf in Paris was fixed at 14½ sous. With bread taking most of a worker's pay, many families couldn't afford enough to eat. Bread riots broke out across France in the spring of 1789, just as the Estates-General met at Versailles.`;
  });
}

/* =====================================================================
   2. The Terror
   ===================================================================== */
function mountTerror(root){
  const box1 = root.querySelector("#dl-terror"), res1 = root.querySelector("#dl-terrorres"), step2 = root.querySelector("#dl-whostep");
  const box2 = root.querySelector("#dl-who"), res2 = root.querySelector("#dl-whores"), svg = root.querySelector("#dl-whochart"), later = root.querySelector("#dl-terrorlater");
  wirePred(box1, "terror", () => {
    res1.hidden = false; step2.hidden = false;
    res1.innerHTML = `<span class="big">${TERROR.toLocaleString("en-US")} official death sentences: about 17,000.</span>
      <span class="you">${youSaid("terror")}</span>
      That's the historian Donald Greer's count of death sentences handed down by the Revolutionary Tribunal in Paris and by courts and commissions across France. Your notes give about 15,000; counts differ depending on which dates and courts are included. It doesn't include the roughly 10,000 people who died in prison, or the people killed without any trial, as at Nantes. At least 300,000 people were arrested as suspects.`;
  });
  wirePred(box2, "who", () => {
    bars(svg, [
      {lab:"Workers", sub:"in towns", v:31.25, txt:"31%", cls:"fr"},
      {lab:"Peasants", sub:"", v:28, txt:"28%", cls:"fr"},
      {lab:"Middle class", sub:"", v:24.5, txt:"24.5%", cls:"fr dim"},
      {lab:"Nobles", sub:"", v:8.25, txt:"8%", cls:"fr dim"},
      {lab:"Clergy", sub:"priests, nuns", v:6.5, txt:"6.5%", cls:"fr dim"}
    ], 40, {step:10, tick:n => n + "%", title:"Who was sentenced to death in the Terror (" + TERROR.toLocaleString("en-US") + " people)"});
    res2.hidden = false; later.hidden = false;
    res2.innerHTML = `<span class="big">About 6 in every 10 were peasants and workers.</span>
      <span class="you">${youSaid("who")}</span>
      Nobles and priests were a far larger share of the victims than of the population, and many were killed. But in sheer numbers, the Terror fell hardest on ordinary people, most of them accused of joining revolts against the Republic. (About 1.5 percent couldn't be identified.)`;
  });
}

/* =====================================================================
   3. Who could vote?
   ===================================================================== */
function mountVote(root){
  const box = root.querySelector("#dl-vote"), res = root.querySelector("#dl-voteres"), svg = root.querySelector("#dl-votechart"), later = root.querySelector("#dl-votelater");
  wirePred(box, "vote", () => {
    bars(svg, [
      {lab:"1791", sub:"taxpayers", v:4.3, txt:"4.3 million", cls:"li"},
      {lab:"1792", sub:"nearly all men", v:7, txt:"about 7 million", cls:"li est"},
      {lab:"1815–1830", sub:"the restored kings", v:0.1, txt:"about 100,000", cls:"li"},
      {lab:"1830–1848", sub:"", v:0.24, txt:"under 250,000", cls:"li", dy:20},
      {lab:"1848", sub:"all men", v:9, txt:"about 9 million", cls:"li"}
    ], 10, {step:2.5, tick:n => n + "M", title:"Men who could vote in France (women: none until 1944)", h:310, bw:84});
    res.hidden = false; later.hidden = false;
    res.innerHTML = `<span class="big">French women won the right to vote in 1944, and first voted in 1945.</span>
      <span class="you">${youSaid("vote")}</span>
      In 1791 only men who paid a certain amount of tax could vote, about 4.3 million; about 3 million poorer men were left out. In 1792 the new Republic let nearly all men vote (the dashed bar is an estimate). Napoleon held yes-or-no votes to approve his own power, but voters couldn't choose who governed them. After 1815 the restored kings allowed only the richest men, about 100,000, to vote. All men won the vote back in the revolution of 1848.`;
  });
}

/* =====================================================================
   4. Russia, 1812
   ===================================================================== */
function mountRus(root){
  const box = root.querySelector("#dl-rus"), res = root.querySelector("#dl-rusres"), svg = root.querySelector("#dl-ruschart"), later = root.querySelector("#dl-ruslater");
  wirePred(box, "rus", () => {
    bars(svg, [
      {lab:"Marched into Russia", sub:"June 1812", v:685, txt:"about 685,000", cls:"emp dim"},
      {lab:"Died", sub:"", v:380, txt:"about 380,000", cls:"emp"},
      {lab:"Captured", sub:"", v:100, txt:"about 100,000", cls:"emp"}
    ], 800, {step:200, tick:n => n ? n + "k" : "0", title:"Napoleon's Grand Army in Russia, 1812"});
    res.hidden = false; later.hidden = false;
    res.innerHTML = `<span class="big">About 380,000 died: more than half of the army.</span>
      <span class="you">${youSaid("rus")}</span>
      The Russians retreated, burning crops and villages as they went. Napoleon took Moscow in September, but the city was set on fire and the tsar refused to make peace. On the long retreat through the Russian winter, soldiers died of cold, hunger, disease, and Russian attacks. Only a small part of the army ever made it back.`;
  });
}

/* ---------- quick checks ---------- */
function order(id){
  const c = CHECKS[id], ids = c.opts.map(o => o[0]), key = "dlo_" + id;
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
    const tried = new Set((st()["dlt_" + id] || "").split(",").filter(Boolean));
    function paint(){
      const solved = st()["dl_" + id] === c.right;
      box.querySelectorAll(".dk-opt").forEach(b => {
        const o = b.dataset.o;
        b.classList.toggle("right", solved && o === c.right);
        b.classList.toggle("wrong", tried.has(o) && o !== c.right);
        b.querySelector(".mk").textContent = solved && o === c.right ? "✓" : "";
      });
      if (solved) { fb.className = "dk-fb good"; fb.innerHTML = "✓ <span>" + c.ok + "</span>"; }
    }
    box.addEventListener("click", e => {
      const b = e.target.closest(".dk-opt"); if (!b || st()["dl_" + id] === c.right) return;
      const o = b.dataset.o; tried.add(o); st()["dlt_" + id] = [...tried].join(",");
      if (o === c.right) st()["dl_" + id] = o;
      else { fb.className = "dk-fb"; fb.textContent = c.no; }
      save(); changed(); paint();
    });
    paint();
  });
}
function predBox(id){
  return `<div class="dl-pred" id="dl-${id}"><span class="lab">Predict first</span><p class="qq">${PRED[id].q}</p><div class="dl-opts" role="group" aria-label="Your prediction"></div></div>`;
}

/* ---------- the page ---------- */
function mount(el, ctx){
  if (!document.getElementById("dl-css")) {
    const s = document.createElement("style"); s.id = "dl-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The French Revolution Lab · Station ${ctx.number} · Data</div>
    <h1>The Data Lab</h1>
    <p class="lede">Numbers can show the size of a change in a way that stories can't. For each set of numbers, make a prediction first. Once you lock in your prediction, the real numbers appear. Being wrong is fine: the surprises are the point.</p>
    <p class="minidq">Lab question: <b>Was the French Revolution a success or a failure?</b> These numbers measure <b>what the Revolution cost</b>, and <b>who got a say</b>.</p>
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">Set 1 · 1789</span><h2>The price of bread</h2></header>
    <p class="intro">Bread was the main food of working families in Paris. In a normal year, a 4-pound loaf cost <b>8 or 9 sous</b>. An unskilled worker in Paris earned about <b>20 sous</b> a day.</p>
    ${predBox("bread")}
    <div class="dl-res" id="dl-breadres" hidden></div>
    <div class="later" id="dl-breadlater" hidden>
      <div class="plotbox"><svg class="chart" id="dl-breadchart" role="img" aria-label="Bar chart: a 4-pound loaf cost 8 or 9 sous in a normal year and 14 and a half sous from February to July 1789, compared with an unskilled worker's daily pay of about 20 sous"></svg></div>
      ${checkHTML("d1")}
    </div>
  </section>

  <section class="card">
    <header><span class="n">Set 2 · 1793–1794</span><h2>The Terror</h2></header>
    <p class="intro">From the fall of 1793 to the summer of 1794, the Committee of Public Safety used arrests, trials, and the guillotine against anyone it called an enemy of the Revolution.</p>
    ${predBox("terror")}
    <div class="dl-res" id="dl-terrorres" hidden></div>
    <div class="later" id="dl-whostep" hidden>
      ${predBox("who")}
      <div class="dl-res" id="dl-whores" hidden></div>
    </div>
    <div class="later" id="dl-terrorlater" hidden>
      <div class="plotbox"><svg class="chart" id="dl-whochart" role="img" aria-label="Bar chart of who was sentenced to death in the Terror: workers 31 percent, peasants 28 percent, middle class 24.5 percent, nobles 8 percent, clergy 6.5 percent"></svg></div>
      <div class="facts">
        <div class="fact"><span class="n">71%</span><span class="w">of the death sentences came in the West and the Southeast, where people had rebelled against the Republic (see the Vendée and Lyon steps of Map 1).</span></div>
        <div class="fact"><span class="n">About 15%</span><span class="w">came in Paris, from the Revolutionary Tribunal and its guillotine.</span></div>
        <div class="fact"><span class="n">About 170,000</span><span class="w">people of the Vendée region died in the civil war there, many times more than all the official death sentences.</span></div>
      </div>
      ${checkHTML("d2")}
    </div>
  </section>

  <section class="card">
    <header><span class="n">Set 3 · 1791–1944</span><h2>Who could vote?</h2></header>
    <p class="intro">The Declaration of the Rights of Man (1789) said that all citizens have the right to take part in making the law, in person or through their representatives. But who counted as a citizen?</p>
    ${predBox("vote")}
    <div class="dl-res" id="dl-voteres" hidden></div>
    <div class="later" id="dl-votelater" hidden>
      <div class="plotbox"><svg class="chart" id="dl-votechart" role="img" aria-label="Bar chart of men who could vote in France: about 4.3 million in 1791, about 7 million in 1792, about 100,000 from 1815 to 1830, under 250,000 from 1830 to 1848, and about 9 million in 1848. Women could not vote until 1944."></svg></div>
      ${checkHTML("d3")}
    </div>
  </section>

  <section class="card">
    <header><span class="n">Set 4 · 1812</span><h2>The invasion of Russia</h2></header>
    <p class="intro">In June 1812, Napoleon led about <b>685,000</b> soldiers, the largest army Europe had ever seen, across the border into Russia.</p>
    ${predBox("rus")}
    <div class="dl-res" id="dl-rusres" hidden></div>
    <div class="later" id="dl-ruslater" hidden>
      <div class="plotbox"><svg class="chart" id="dl-ruschart" role="img" aria-label="Bar chart: about 685,000 soldiers marched into Russia in 1812; about 380,000 died and about 100,000 were captured"></svg></div>
      ${checkHTML("d4")}
    </div>
  </section>

  <section class="card">
    <header><span class="n">After the numbers</span><h2>What do the numbers say?</h2></header>
    <div class="turn"><label for="dl-d5">Which number from the Data Lab tells you the most about whether the French Revolution succeeded or failed? Explain what it shows.</label><textarea id="dl-d5" data-key="d5" style="min-height:110px"></textarea></div>
    <details class="src">
      <summary>Where these numbers come from</summary>
      <ul>
        <li>Set 1: George Rudé, <i>The Crowd in the French Revolution</i> (1959), on the price of the 4-pound loaf in Paris (14½ sous from February to the end of July 1789, against 8 or 9 sous in normal times), as summarized by D. M. G. Sutherland in H-France's anniversary forum on Rudé's book (2019); Alpha History, “Harvest failures.” The wage of about 20 sous a day for an unskilled worker in Paris is an approximate figure. Wages varied by trade, and some estimates put the 1789 loaf at 70 to 90 percent of an unskilled worker's daily pay.</li>
        <li>Set 2: Donald Greer, <i>The Incidence of the Terror during the French Revolution: A Statistical Interpretation</i> (1935): 16,594 official death sentences, with the shares by social group and by region. The number arrested and the deaths in prison: “Reign of Terror,” Wikipedia, and the histories it cites. The Vendée: Jacques Hussenet, ed., <i>« Détruisez la Vendée ! »</i> (2007), as summarized in “War in the Vendée,” Wikipedia.</li>
        <li>Set 3: about 4.3 million “active citizens” under the Constitution of 1791 (“Active citizen,” Wikipedia, and the histories it cites); the electorate of 1792 is an estimate. Under the Restoration, only men aged 30 or older who paid at least 300 francs a year in direct taxes could vote, about 90,000 to 100,000 men; the July Monarchy lowered the tax to 200 francs, and the electorate grew to under 250,000 (“The Electoral System in France during the Bourbon Restoration, 1815–30,” <i>Journal of Modern History</i>; “July Monarchy,” Wikipedia). All men won the vote in March 1848. Women's suffrage: the ordinance of April 21, 1944; women first voted in the municipal elections of April 1945.</li>
        <li>Set 4: Richard K. Riehn, <i>1812: Napoleon's Russian Campaign</i> (1990), as cited in “French invasion of Russia,” Wikipedia: about 685,000 men crossed into Russia, about half of them French. The figure of about 380,000 dead and about 100,000 captured is the one in your notes.</li>
      </ul>
    </details>
  </section>

  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  wireChecks(el);
  mountBread(el);
  mountTerror(el);
  mountVote(el);
  mountRus(el);
}

/* ---------- for the hub and the lab report ---------- */
function done(){
  const s = st();
  return ["bread", "terror", "who", "vote", "rus"].every(id => !!s["dp_" + id]) &&
    Object.keys(CHECKS).every(id => s["dl_" + id] === CHECKS[id].right) && LAB.filled("d5");
}
function lines(){
  const s = st(), a = LAB.ans;
  const qc = id => { const tries = (s["dlt_" + id] || "").split(",").filter(Boolean).length; return s["dl_" + id] === CHECKS[id].right ? (tries <= 1 ? "correct on the first try" : "correct after " + tries + " tries") : "not answered yet"; };
  const pick = id => { const o = PRED[id].opts.find(x => x[0] === s["dp_" + id]); return o ? lc(o[1]) : "(no prediction yet)"; };
  return [
    "Set 1, the price of bread in 1789: I predicted " + pick("bread") + "; one loaf cost about three-quarters of a day's pay. Quick check, why bread mattered: " + qc("d1"),
    "Set 2, the Terror: I predicted " + pick("terror") + " death sentences; the count is 16,594. I predicted the largest group was " + pick("who") + "; it was peasants and workers. Quick check, what the count shows: " + qc("d2"),
    "Set 3, women's right to vote: I predicted " + pick("vote") + "; it was 1944. Quick check, government by the people: " + qc("d3"),
    "Set 4, Russia 1812: I predicted " + pick("rus") + " deaths; about 380,000 died. Quick check, where the soldiers came from: " + qc("d4"),
    "The number that tells the most about success or failure:", a("d5")
  ];
}

LAB.stations.data = {mount, done, lines};
})();
