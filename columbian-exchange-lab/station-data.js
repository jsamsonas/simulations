/* =====================================================================
   The Columbian Exchange Lab · Station 3: The Data Lab
   Predict, then check. Four sets of numbers:
     1. How far the Native population of the Americas fell
     2. American silver arriving in Seville vs. prices in Spain
     3. What American crops did for the Old World (Ireland; potato and maize studies)
     4. One number from the Atlantic slave trade (the DBQ covers the rest)
   Every figure is listed with its source at the bottom of the station.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

/* ---------- the data ---------- */
// 1. Koch, Brierley, Maslin and Lewis (2019): 60.5 million before 1492 (middle half of estimates 44.8–78.2 million),
//    reduced by about 90 percent (87–92) in the next century: about 56 million deaths by 1600.
const POP0 = 60.5, POP1 = 6.0;
// 2. Hamilton (1934), via Munro: registered silver arriving in Seville (kg of fine silver per year, 5-year averages),
//    shown here in metric tons per year; and the composite price index for Castile (1501–1510 = 100).
const PERIODS = ["1501–05","1506–10","1511–15","1516–20","1521–25","1526–30","1531–35","1536–40","1541–45","1546–50",
                 "1551–55","1556–60","1561–65","1566–70","1571–75","1576–80","1581–85","1586–90","1591–95","1596–1600"];
const SILVER = [0,0,0,0,0.003,0.026,5.09,12.15,16.82,18.70,33.48,27.15,83.37,105.20,91.35,132.37,232.21,188.40,273.70,267.82];
const PRICE = [92.43,107.57,98.98,104.28,122.14,131.57,132.44,138.73,147.90,165.89,176.02,194.00,223.43,227.73,246.76,247.81,269.07,274.97,284.42,320.97];
// 3. Ireland: fewer than 3 million around 1700 (estimate); census of 1841: 8,175,124; census of 1851: 6,552,385.
// 4. SlaveVoyages: about 12.5 million embarked, about 10.7 million disembarked, 1501–1866.

const PRED = {
  price: {q:"What do you think happened to prices in Spain as the silver poured in?",
          opts:[["fell","Prices fell"],["same","Prices stayed about the same"],["double","Prices roughly doubled"],["triple","Prices roughly tripled"]], right:"triple"},
  ire:   {q:"How many people do you think Ireland's census of 1841 counted?",
          opts:[["3.5","About 3.5 million"],["5","About 5 million"],["8","About 8 million"],["15","About 15 million"]], right:"8"},
  slave: {q:"How many of the 12.5 million do you think survived the voyage across the Atlantic?",
          opts:[["4","About 4 million"],["7","About 7 million"],["10.7","About 10.7 million"],["12.5","All 12.5 million"]], right:"10.7"}
};
const CHECKS = {
  d1: {q:"What caused most of these deaths?",
       opts:[["disease","Diseases like smallpox and measles, made worse by war, forced labor, and hunger"],
             ["war","Battles between Spanish armies and the Aztec and Inca Empires, and nothing else"],
             ["crops","Famines that began when Native farmers gave up maize to grow European wheat"],
             ["quake","Earthquakes, floods, and volcanic eruptions that struck the Americas in the 1500s"]],
       right:"disease",
       ok:"Right. Native Americans had no immunity to Old World diseases, and epidemics came again and again. War, forced labor, and hunger killed many more and made it harder for communities to recover.",
       no:"Think about what the Document Desk and the Map Room say about smallpox."},
  d2: {q:"When prices roughly tripled but wages didn't keep up, who was hurt the most?",
       opts:[["workers","Ordinary workers, whose pay bought less and less food"],["merchants","Merchants, who could sell their goods at the new, higher prices"],
             ["owners","The owners of the silver mines in Potosí and Mexico"],["china","Chinese merchants, who sold silk for silver in Manila"]],
       right:"workers",
       ok:"Right. Inflation hurts people whose income doesn't rise as fast as prices. Historians have found that in the 1500s, wages in Spain often lagged behind prices.",
       no:"Who in this list was earning more money as prices rose? Who wasn't?"},
  d3: {q:"What do the potato and maize studies suggest?",
       opts:[["grow","New crops from the Americas helped the populations of Europe and China grow"],
             ["replace","American crops completely replaced wheat and rice in Europe and Asia"],
             ["shrink","The potato made Europe's population shrink by about one quarter"],
             ["late","Maize didn't reach China until the 1900s, too late to matter"]],
       right:"grow",
       ok:"Right. American crops weren't the only reason, but they fed millions of extra people in the Old World.",
       no:"Reread the two study results above the question."}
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
.dl-guess{display:grid;gap:6px;margin-top:10px;max-width:560px}
.dl-guess output{font-weight:700;font-size:1.3rem;font-variant-numeric:tabular-nums}
.dl-guess input[type=range]{width:100%;accent-color:var(--gold)}
.dl-ticks{display:flex;justify-content:space-between;font-size:.8rem;color:var(--ink-soft)}
.dl-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:10px}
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
svg.chart .bar{fill:var(--am)}
svg.chart .bar.eu{fill:var(--eu)}
svg.chart .bar.est{fill-opacity:.45;stroke:var(--eu);stroke-width:2;stroke-dasharray:5 4}
svg.chart .bar.sv{fill:var(--silver)}
svg.chart .bar.gh{fill:none;stroke:var(--gold-ink);stroke-width:2;stroke-dasharray:5 4}
svg.chart .rng{stroke:var(--ink);stroke-width:1.6}
svg.chart .bv{fill:var(--ink);font-weight:700;font-size:14px;paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round}
svg.chart .gv{fill:var(--gold-ink);font-weight:700;font-size:13px;paint-order:stroke;stroke:var(--paper);stroke-width:5px;stroke-linejoin:round}
svg.chart .pline{fill:none;stroke:var(--am);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
svg.chart .pdot{fill:var(--am);stroke:var(--paper);stroke-width:1.5}
svg.chart .ax-r text{fill:var(--am)}
svg.chart .ax-l text{fill:var(--silver)}
.key{list-style:none;margin:8px 4px 4px;padding:0;display:flex;flex-wrap:wrap;gap:6px 18px;font-size:.9rem}
.key li{display:flex;gap:8px;align-items:center}
.sw{width:16px;height:12px;border-radius:2px;display:inline-block}
.sw.sv{background:var(--silver)} .sw.ln{height:0;border-top:3px solid var(--am);border-radius:0}
.facts{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));margin-top:14px}
.fact{border:1px solid var(--rule);border-radius:4px;padding:12px 14px;background:var(--paper)}
.fact .n{font-family:var(--f-head);font-size:1.9rem;line-height:1.1;color:var(--ink);display:block}
.fact .w{font-size:.92rem;color:var(--ink-soft)}
.callout{margin-top:14px;border-left:4px solid var(--am);background:var(--well);padding:10px 14px;border-radius:0 6px 6px 0;font-size:.95rem}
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
const fmtM = n => (Math.round(n * 10) / 10).toLocaleString("en-US") + " million";

/* A simple bar chart: rows = [{lab, v, cls, lo, hi, txt}] */
function bars(svg, rows, max, opts){
  opts = opts || {};
  const W = 600, H = 300, L = 56, R = 16, T = 30, B = 46, pw = W - L - R, ph = H - T - B;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = "";
  const y = v => T + ph * (1 - v / max);
  const step = opts.step || max / 4;
  for (let v = 0; v <= max + 1e-9; v += step) {
    svg.appendChild(sv("line", {class:v ? "grid" : "base", x1:L, x2:W - R, y1:y(v), y2:y(v)}));
    svg.appendChild(sv("text", {x:L - 8, y:y(v) + 4, "text-anchor":"end"}, (opts.tick || (n => n))(v)));
  }
  if (opts.title) svg.appendChild(sv("text", {class:"ttl", x:4, y:16}, opts.title));
  const bw = Math.min(110, pw / rows.length * 0.55);
  rows.forEach((r, i) => {
    const cx = L + pw * (i + 0.5) / rows.length;
    svg.appendChild(sv("rect", {class:"bar " + (r.cls || ""), x:cx - bw / 2, y:y(r.v), width:bw, height:Math.max(0, y(0) - y(r.v))}));
    if (r.lo != null) {
      svg.appendChild(sv("line", {class:"rng", x1:cx, x2:cx, y1:y(r.lo), y2:y(r.hi)}));
      [r.lo, r.hi].forEach(v => svg.appendChild(sv("line", {class:"rng", x1:cx - 8, x2:cx + 8, y1:y(v), y2:y(v)})));
    }
    svg.appendChild(sv("text", {class:"bv", x:cx + (r.lo != null ? 14 : 0), y:y(r.v) - 8, "text-anchor":r.lo != null ? "start" : "middle"}, r.txt));
    svg.appendChild(sv("text", {x:cx, y:H - B + 20, "text-anchor":"middle"}, r.lab));
    if (r.sub) svg.appendChild(sv("text", {x:cx, y:H - B + 36, "text-anchor":"middle", style:"font-size:12px"}, r.sub));
  });
  return {y, L, W, R, pw, rows, bw};
}

/* =====================================================================
   1. The Native population
   ===================================================================== */
function mountPop(root){
  const rg = root.querySelector("#dl-pop"), out = root.querySelector("#dl-popout"), go = root.querySelector("#dl-popgo");
  const res = root.querySelector("#dl-popres"), svg = root.querySelector("#dl-popchart"), later = root.querySelector("#dl-poplater");
  rg.value = st().dp_pop != null ? st().dp_pop : 30;
  const show = () => { out.textContent = fmtM(+rg.value); };
  rg.addEventListener("input", () => { if (st().dp_popr) return; show(); });
  function reveal(){
    rg.disabled = true; go.disabled = true; go.textContent = "Locked in ✓";
    const g = +st().dp_pop;
    const c = bars(svg, [
      {lab:"1492", sub:"(middle of the estimates)", v:POP0, lo:44.8, hi:78.2, txt:"about 60 million"},
      {lab:"About 1600", sub:"", v:POP1, txt:"about 6 million"}
    ], 80, {step:20, tick:n => n + "M", title:"Native population of the Americas"});
    const cx = c.L + c.pw * 1.5 / 2;
    svg.appendChild(sv("rect", {class:"bar gh", x:cx - c.bw / 2, y:c.y(g), width:c.bw, height:Math.max(0, c.y(0) - c.y(g))}));
    svg.appendChild(sv("text", {class:"gv", x:cx + c.bw / 2 + 6, y:c.y(g) + 4}, "your guess"));
    const pct = Math.round((1 - POP1 / POP0) * 100);
    res.hidden = false;
    res.innerHTML = `<span class="big">About 6 million were left: a fall of about ${pct} percent.</span>
      <span class="you">You guessed ${fmtM(g)}. ${g <= 12 ? "That's close." : g <= 25 ? "The real fall was even worse than you thought." : "The real fall was far worse than you thought."}</span>
      The best recent estimate, from a team of scientists at University College London, combines 119 regional estimates. Some scholars' estimates for 1492 are much lower or higher (the black line shows the middle half of them), but all agree on a catastrophe: roughly 9 of every 10 Native people died in the century after Columbus arrived.`;
    later.hidden = false;
  }
  go.addEventListener("click", () => { st().dp_pop = +rg.value; st().dp_popr = "1"; save(); changed(); reveal(); });
  show();
  if (st().dp_popr) reveal();
}

/* =====================================================================
   2. Silver and prices
   ===================================================================== */
function drawSilver(svg){
  const W = 640, H = 330, L = 50, R = 50, T = 34, B = 52, pw = W - L - R, ph = H - T - B;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = "";
  const yS = v => T + ph * (1 - v / 300), yP = v => T + ph * (1 - v / 360);
  const gl = sv("g", {class:"ax-l"}), gr = sv("g", {class:"ax-r"});
  for (let v = 0; v <= 300; v += 100) {
    svg.appendChild(sv("line", {class:v ? "grid" : "base", x1:L, x2:W - R, y1:yS(v), y2:yS(v)}));
    gl.appendChild(sv("text", {x:L - 8, y:yS(v) + 4, "text-anchor":"end"}, v));
  }
  for (let v = 0; v <= 360; v += 120) gr.appendChild(sv("text", {x:W - R + 8, y:yP(v) + 4}, v));
  svg.appendChild(gl); svg.appendChild(gr);
  svg.appendChild(sv("text", {class:"ttl", x:4, y:16}, "Silver arriving in Seville (tons a year), and prices in Spain"));
  const x = i => L + pw * (i + 0.5) / PERIODS.length, bw = pw / PERIODS.length * 0.7;
  SILVER.forEach((v, i) => svg.appendChild(sv("rect", {class:"bar sv", x:x(i) - bw / 2, y:yS(v), width:bw, height:Math.max(0, yS(0) - yS(v))})));
  svg.appendChild(sv("polyline", {class:"pline", points:PRICE.map((v, i) => x(i).toFixed(1) + "," + yP(v).toFixed(1)).join(" ")}));
  PRICE.forEach((v, i) => svg.appendChild(sv("circle", {class:"pdot", cx:x(i), cy:yP(v), r:3.2})));
  [0, 4, 8, 12, 16, 19].forEach(i => svg.appendChild(sv("text", {x:x(i), y:H - B + 18, "text-anchor":"middle", style:"font-size:12px"}, PERIODS[i])));
  svg.appendChild(sv("text", {x:W / 2, y:H - 8, "text-anchor":"middle", style:"font-size:12px"}, "Five-year periods (each bar and dot is the average for five years)"));
  svg.appendChild(sv("text", {class:"bv", x:x(19) - 6, y:yP(PRICE[19]) - 10, "text-anchor":"end"}, "321"));
  svg.appendChild(sv("text", {class:"bv", x:x(0), y:yP(PRICE[0]) - 10, "text-anchor":"middle"}, "92"));
}
function mountPrice(root){
  const box = root.querySelector("#dl-price"), res = root.querySelector("#dl-priceres"), svg = root.querySelector("#dl-pricechart"), later = root.querySelector("#dl-pricelater");
  wirePred(box, "price", () => {
    drawSilver(svg); res.hidden = false; later.hidden = false;
    const g = st().dp_price;
    res.innerHTML = `<span class="big">By the late 1590s, prices in Spain had more than tripled.</span>
      <span class="you">${g === "triple" ? "Your prediction was right." : "You predicted: " + PRED.price.opts.find(o => o[0] === g)[1].toLowerCase() + "."}</span>
      The gray bars show the silver; the red line shows prices, where 100 stands for prices in 1501–1510. Before the 1530s, most American treasure was gold, from the Caribbean islands and the conquest of Mexico. After the great mines of Potosí and Mexico opened in the 1540s, and mercury came into use in the 1570s, the flow of silver became a flood. When there's much more money but not many more goods to buy, prices go up. That's <b>inflation</b>.`;
  });
}

/* =====================================================================
   3. Crops (Ireland) and 4. the slave trade: multiple-choice predictions
   ===================================================================== */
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
function mountIre(root){
  const box = root.querySelector("#dl-ire"), res = root.querySelector("#dl-ireres"), svg = root.querySelector("#dl-irechart"), later = root.querySelector("#dl-irelater");
  wirePred(box, "ire", () => {
    bars(svg, [
      {lab:"About 1700", sub:"(estimate)", v:2.8, txt:"under 3 million", cls:"eu est"},
      {lab:"1841 census", sub:"", v:8.18, txt:"8.2 million", cls:"eu"},
      {lab:"1851 census", sub:"after the famine", v:6.55, txt:"6.6 million", cls:"eu"}
    ], 10, {step:2.5, tick:n => n + "M", title:"Population of Ireland"});
    res.hidden = false; later.hidden = false;
    const g = st().dp_ire;
    res.innerHTML = `<span class="big">Ireland's census of 1841 counted 8,175,124 people.</span>
      <span class="you">${g === "8" ? "Your prediction was right." : "You predicted: " + PRED.ire.opts.find(o => o[0] === g)[1].toLowerCase() + "."}</span>
      Potatoes fed more people from a small field than grain could, and poor Irish families came to live on them. But depending on one crop was dangerous. In 1845 a disease called potato blight began destroying the crop. In the Great Famine that followed, about a million people died and about a million more left Ireland. By 1851 the population had fallen by more than 1.6 million.`;
  });
}
function mountSlave(root){
  const box = root.querySelector("#dl-slave"), res = root.querySelector("#dl-slaveres"), svg = root.querySelector("#dl-slavechart");
  wirePred(box, "slave", () => {
    root.querySelector("#dl-slavebox").hidden = false;
    bars(svg, [
      {lab:"Forced onto ships", sub:"in Africa", v:12.5, txt:"12.5 million", cls:""},
      {lab:"Arrived alive", sub:"in the Americas", v:10.7, txt:"10.7 million", cls:""}
    ], 15, {step:5, tick:n => n + "M", title:"The Atlantic slave trade, 1501–1866"});
    res.hidden = false;
    const g = st().dp_slave;
    res.innerHTML = `<span class="big">About 10.7 million survived the voyage. About 1.8 million died at sea.</span>
      <span class="you">${g === "10.7" ? "Your prediction was right." : "You predicted: " + PRED.slave.opts.find(o => o[0] === g)[1].toLowerCase() + "."}</span>
      Many more died in Africa, after being captured and before the ships sailed, and in their first years of slavery in the Americas. Most of the survivors were taken to Brazil and the Caribbean to grow sugar. Your Atlantic Slave Trade DBQ looks at this story closely.`;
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
    <div class="eyebrow">The Columbian Exchange Lab · Station ${ctx.number} · Data</div>
    <h1>The Data Lab</h1>
    <p class="lede">Numbers can show the size of a change in a way that stories can't. For each set of numbers, make a prediction first. Once you lock in your prediction, the real numbers appear. Being wrong is fine: the surprises are the point.</p>
    <p class="minidq">Lab question: <b>Who gained the most from the Columbian Exchange?</b> These numbers measure <b>how much</b> people gained or lost.</p>
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">Set 1 · Native Americans</span><h2>How far did the Native population fall?</h2></header>
    <p class="intro">In 1492, around <b>60 million</b> people lived in North and South America. Scholars' estimates range from about 45 million to almost 80 million.</p>
    <div class="dl-pred"><span class="lab">Predict first</span><p class="qq"><label for="dl-pop">How many Native people do you think were still alive around 1600, about a century after Columbus arrived?</label></p>
      <div class="dl-guess"><output id="dl-popout" for="dl-pop"></output><input type="range" id="dl-pop" min="0" max="60" step="1"><div class="dl-ticks"><span>0</span><span>30 million</span><span>60 million</span></div></div>
      <div class="dl-row"><button type="button" class="btn primary" id="dl-popgo">Lock in my prediction</button></div>
    </div>
    <div class="dl-res" id="dl-popres" hidden></div>
    <div class="later" id="dl-poplater" hidden>
      <div class="plotbox"><svg class="chart" id="dl-popchart" role="img" aria-label="Bar chart: about 60 million Native people in the Americas in 1492, about 6 million around 1600"></svg></div>
      ${checkHTML("d1")}
    </div>
  </section>

  <section class="card">
    <header><span class="n">Set 2 · Spain</span><h2>Silver in, prices up?</h2></header>
    <p class="intro">Royal officials in Seville recorded every load of American treasure that arrived legally. In the early 1500s almost no silver came. By the 1590s, more than <b>250 tons</b> a year arrived.</p>
    ${predBox("price")}
    <div class="dl-res" id="dl-priceres" hidden></div>
    <div class="later" id="dl-pricelater" hidden>
      <div class="plotbox"><svg class="chart" id="dl-pricechart" role="img" aria-label="Chart of silver arriving in Seville by five-year period, 1501 to 1600, rising from almost nothing to about 270 tons a year, with prices in Spain rising from an index of 92 to 321"></svg>
        <ul class="key"><li><span class="sw sv"></span>Silver arriving in Seville, tons a year (left scale)</li><li><span class="sw ln"></span>Prices in Spain, 1501–1510 = 100 (right scale)</li></ul></div>
      <p class="callout"><b>Look closely:</b> prices were already creeping up in the 1520s and 1530s, before most of the silver arrived. Historians think Europe's growing population pushed prices up too. But the flood of American silver made the rise much bigger, and it spread from Spain across Europe. Smuggled silver isn't counted here, so the real flow was even larger.</p>
      ${checkHTML("d2")}
    </div>
  </section>

  <section class="card">
    <header><span class="n">Set 3 · Europe and Asia</span><h2>What did American crops do for the Old World?</h2></header>
    <p class="intro">Around 1700, <b>fewer than 3 million</b> people lived in Ireland. Over the next century, poor Irish farmers came to depend on one American crop: the potato.</p>
    ${predBox("ire")}
    <div class="dl-res" id="dl-ireres" hidden></div>
    <div class="later" id="dl-irelater" hidden>
      <div class="plotbox"><svg class="chart" id="dl-irechart" role="img" aria-label="Bar chart: Ireland's population was under 3 million around 1700, 8.2 million in 1841, and 6.6 million in 1851 after the Great Famine"></svg></div>
      <div class="facts">
        <div class="fact"><span class="n">About ¼</span><span class="w">of all the population growth in Europe, Asia, and Africa from 1700 to 1900 came from the potato, according to a study by economists Nathan Nunn and Nancy Qian.</span></div>
        <div class="fact"><span class="n">Nearly 19%</span><span class="w">of the growth in China's population from 1776 to 1910 came from maize (corn), according to a study by economists Shuo Chen and James Kung.</span></div>
      </div>
      ${checkHTML("d3")}
    </div>
  </section>

  <section class="card">
    <header><span class="n">Set 4 · Africa</span><h2>One number from the Atlantic slave trade</h2></header>
    <p class="intro">Between 1501 and 1866, slave ships carried about <b>12.5 million</b> Africans from Africa toward the Americas.</p>
    ${predBox("slave")}
    <div class="dl-res" id="dl-slaveres" hidden></div>
    <div class="later" id="dl-slavelater"><div class="plotbox" id="dl-slavebox" hidden><svg class="chart" id="dl-slavechart" role="img" aria-label="Bar chart: 12.5 million Africans forced onto slave ships, 10.7 million arrived alive in the Americas"></svg></div></div>
  </section>

  <section class="card">
    <header><span class="n">After the numbers</span><h2>What do the numbers say?</h2></header>
    <div class="turn"><label for="dl-d4">Which number from the Data Lab tells you the most about who gained and who lost from the Columbian Exchange? Explain what it shows.</label><textarea id="dl-d4" data-key="d4" style="min-height:110px"></textarea></div>
    <details class="src">
      <summary>Where these numbers come from</summary>
      <ul>
        <li>Set 1: Alexander Koch, Chris Brierley, Mark Maslin, and Simon Lewis, “Earth System Impacts of the European Arrival and Great Dying in the Americas after 1492,” <i>Quaternary Science Reviews</i> 207 (2019): about 60.5 million people before 1492 (middle half of estimates 44.8–78.2 million), reduced by about 90 percent, or 56 million deaths, by 1600.</li>
        <li>Set 2: Earl J. Hamilton, <i>American Treasure and the Price Revolution in Spain, 1501–1650</i> (1934), registered silver imports into Seville and the composite price index for Castile, as tabulated by John H. Munro, University of Toronto, “The 16th-Century Price Revolution.”</li>
        <li>Set 3: Ireland's censuses of 1841 (8,175,124) and 1851 (6,552,385). Historians' estimates for about 1700 vary, but all are under 3 million. The famine's toll of about a million deaths and a million emigrants: Cormac Ó Gráda, <i>Black '47 and Beyond: The Great Irish Famine</i> (1999). Nathan Nunn and Nancy Qian, “The Potato's Contribution to Population and Urbanization,” <i>Quarterly Journal of Economics</i> 126 (2011). Shuo Chen and James Kai-sing Kung, “Of Maize and Men,” <i>Journal of Economic Growth</i> 21 (2016).</li>
        <li>Set 4: SlaveVoyages, Trans-Atlantic Slave Trade Database, estimates for 1501–1866.</li>
      </ul>
    </details>
  </section>

  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  wireChecks(el);
  mountPop(el);
  mountPrice(el);
  mountIre(el);
  mountSlave(el);
}

/* ---------- for the hub and the lab report ---------- */
function done(){
  const s = st();
  return !!s.dp_popr && !!s.dp_price && !!s.dp_ire && !!s.dp_slave &&
    Object.keys(CHECKS).every(id => s["dl_" + id] === CHECKS[id].right) && LAB.filled("d4");
}
function lines(){
  const s = st(), a = LAB.ans;
  const qc = id => { const tries = (s["dlt_" + id] || "").split(",").filter(Boolean).length; return s["dl_" + id] === CHECKS[id].right ? (tries <= 1 ? "correct on the first try" : "correct after " + tries + " tries") : "not answered yet"; };
  const pick = id => { const o = PRED[id].opts.find(x => x[0] === s["dp_" + id]); return o ? o[1].toLowerCase() : "(no prediction yet)"; };
  return [
    "Set 1, Native population around 1600: I predicted " + (s.dp_popr ? fmtM(+s.dp_pop) : "(no prediction yet)") + "; the estimate is about 6 million (a 90 percent fall). Quick check, the main cause: " + qc("d1"),
    "Set 2, prices in Spain: I predicted " + pick("price") + "; prices more than tripled. Quick check, who inflation hurt: " + qc("d2"),
    "Set 3, Ireland in 1841: I predicted " + pick("ire") + "; the census counted 8.2 million. Quick check, the crop studies: " + qc("d3"),
    "Set 4, survivors of the Atlantic crossing: I predicted " + pick("slave") + "; about 10.7 million of 12.5 million survived.",
    "The number that tells the most about who gained and who lost:", a("d4")
  ];
}

LAB.stations.data = {mount, done, lines};
})();
