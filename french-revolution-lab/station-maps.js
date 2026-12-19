/* =====================================================================
   The French Revolution Lab · Station 1: The Map Room
   Map 1: France, 1789–1799, step by step (with an inset of Saint-Domingue).
   Map 2: Napoleon's Europe, 1796–1815, step by step, with shading for
          his empire in 1812 and the settlement of 1815.
   Map shapes come from maps-data.js (Natural Earth, public domain).
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

/* ---------------- places (longitude, latitude) ---------------- */
const P = {
  versailles:[2.12,48.80], paris:[2.35,48.857], stcloud:[2.22,48.84], chalons:[4.36,48.96], stemenehould:[4.90,49.09], varennes:[5.03,49.23],
  valmy:[4.77,49.08], marseille:[5.37,43.30], lyon:[4.835,45.76], toulon:[5.93,43.12], nantes:[-1.55,47.22], cholet:[-0.88,47.06],
  besancon:[6.02,47.24], macon:[4.83,46.31], grenoble:[5.72,45.19], caen:[-0.37,49.18], bordeaux:[-0.58,44.84],
  // Europe
  lodi:[9.50,45.31], arcole:[11.28,45.36], rivoli:[10.81,45.57], cairo:[31.24,30.04], aboukir:[30.06,31.32], toulonE:[5.93,43.12],
  trafalgar:[-6.03,36.18], austerlitz:[16.76,49.13], jena:[11.59,50.93], berlin:[13.40,52.52], madrid:[-3.70,40.42],
  kovno:[23.90,54.90], vilnius:[25.28,54.69], smolensk:[32.05,54.78], borodino:[35.82,55.52], moscow:[37.62,55.75], berezina:[28.37,54.33],
  leipzig:[12.37,51.34], elba:[10.30,42.78], waterloo:[4.41,50.68], vienna:[16.37,48.21], pparis:[2.35,48.857]
};
const p = k => P[k];

/* ---------------- Map 1: France, 1789–1799 ---------------- */
// marks: [place, label, label side]; routes: lists of places; vendee / depts / inset: what to highlight
const FR_STEPS = [
  {t:"May–June 1789 · Versailles", marks:[["versailles","Versailles","w"],["paris","Paris","e"]],
   cap:"On May 5, 1789, the Estates-General met at Versailles for the first time since 1614. When the First and Second Estates refused to let the delegates vote by head, the Third Estate declared itself the <b>National Assembly</b> (June 17). Locked out of their hall, its members swore the <b>Tennis Court Oath</b> (June 20): they would not break up until France had a written constitution."},
  {t:"July 14, 1789 · Paris", marks:[["paris","Paris: the Bastille","e"]],
   cap:"Crowds stormed the <b>Bastille</b>, the royal fortress-prison, looking for gunpowder (Station 2). Paris was soon full of new newspapers and pamphlets: more than 1,300 new newspapers appeared in France between 1789 and 1799."},
  {t:"Summer 1789 · the countryside", marks:[["besancon","","e"],["macon","","e"],["grenoble","","e"],["caen","","e"],["paris","Paris","e"]], fear:true,
   cap:"In the <b>Great Fear</b>, rumors swept the countryside, and peasants attacked manor houses and burned the records of the dues they owed their lords. (The gold areas show some of the regions it hit.) On the night of <b>August 4</b>, the National Assembly abolished nobles' special privileges and feudal dues. On August 26 it adopted the <b>Declaration of the Rights of Man and of the Citizen</b> (Document 1)."},
  {t:"October 5–6, 1789 · Paris to Versailles", marks:[["paris","Paris","e"],["versailles","Versailles","w"]], routes:[[ "paris",[2.25,48.88],"versailles" ],["versailles",[2.2,48.8],"paris"]],
   cap:"Thousands of Paris women, angry about the price of bread (Data Lab), marched to Versailles. The next day the crowd forced the king and queen to move to Paris, where the people could watch them."},
  {t:"1790–1791 · all of France", marks:[["paris","Paris","e"]], depts:true,
   cap:"The Assembly replaced the old provinces with 83 <b>departments</b>, each run the same way. (Most of today's departments, outlined here, date from 1790.) It took over the Church's lands and sold them to pay the debt, and the <b>Civil Constitution of the Clergy</b> (1790) made priests take an oath to the state. The oath split the Church: priests who refused were treated as enemies of the Revolution."},
  {t:"June 20–21, 1791 · Varennes", marks:[["paris","Paris","w"],["varennes","Varennes","e"]], routes:[["paris","chalons","stemenehould","varennes"]],
   cap:"The king and his family slipped out of Paris in disguise, heading for the border and the Austrian army. At Varennes they were recognized, stopped, and brought back to Paris. After the flight to Varennes, many French people no longer trusted their king."},
  {t:"1792 · Valmy and the Republic", marks:[["valmy","Valmy","e"],["marseille","Marseille","e"],["paris","Paris","w"]], routes:[["marseille","lyon",[4.3,47.5],"paris"]],
   cap:"France went to war with Austria and Prussia in April 1792. Volunteers from Marseille marched to Paris singing a new war song, <b>“La Marseillaise”</b>. On September 20, a French army of volunteers and regulars stopped the Prussians at <b>Valmy</b>. The next day the new National Convention abolished the monarchy, and on September 22 France became a <b>republic</b>."},
  {t:"1793 · War against Europe", marks:[["paris","Paris","e"]],
   cap:"The Convention put Louis XVI on trial, and he was guillotined in Paris on <b>January 21, 1793</b>. Britain, the Netherlands, Spain, and other powers joined the war against France. In August the Convention ordered the <b>levée en masse</b>: every French citizen was called to serve the war, young men in the army and everyone else at home."},
  {t:"March 1793 · the Vendée", marks:[["cholet","Vendée","w"],["nantes","Nantes","n"]], vendee:true,
   cap:"In the Vendée, in the west, peasants rose up against the draft for the army and the attacks on their Catholic priests. The civil war that followed was the bloodiest in the Revolution: about 170,000 of the region's people died. At Nantes, between 1,800 and 4,800 prisoners were drowned in the Loire River on the orders of a representative from Paris."},
  {t:"1793 · Lyon, Marseille, Toulon", marks:[["lyon","Lyon","e"],["marseille","Marseille","w"],["toulon","Toulon","e"],["bordeaux","Bordeaux","w"],["caen","Caen","e"]],
   cap:"Cities including Lyon, Marseille, Bordeaux, and Caen rebelled against the radicals in Paris. Lyon was besieged and retaken; between 1,600 and 2,000 people were executed there. Toulon handed its harbor to the British fleet. It was recaptured in December 1793 with help from a young artillery officer named <b>Napoleon Bonaparte</b>."},
  {t:"September 1793 – July 1794 · the Terror", marks:[["paris","Paris","e"]],
   cap:"Robespierre and the Committee of Public Safety ruled through the <b>Terror</b>. Under the Law of Suspects, at least 300,000 people were arrested (Data Lab). Marie Antoinette was guillotined in October 1793 and Olympe de Gouges in November (Document 2). On July 27, 1794, the Convention turned on Robespierre, and he was guillotined the next day."},
  {t:"1791–1804 · Saint-Domingue", marks:[["paris","Paris","e"]], inset:true,
   cap:"In August 1791, enslaved people in Saint-Domingue, France's richest colony, rose up. In 1794 the Convention abolished slavery in all French colonies (Document 4). In 1802 Napoleon sent an army to retake Saint-Domingue and restored slavery in other French colonies (Document 5). The army was defeated, and on January 1, 1804, Saint-Domingue became <b>Haiti</b>, the first nation founded by people who had freed themselves from slavery."},
  {t:"1795–1799 · the Directory", marks:[["stcloud","Saint-Cloud","w"],["paris","Paris","e"]],
   cap:"A new constitution in 1795 created the <b>Directory</b>, a government of five directors. It was weak and corrupt, while the army won victories abroad. On November 9, 1799, General Napoleon Bonaparte seized power in a coup, finished at Saint-Cloud, just outside Paris. Map 2 follows him."}
];
// The Great Fear: rough areas where it spread (circles), drawn on step 3
const FEAR = [[6.0,47.2,70],[4.8,46.4,55],[5.6,45.3,60],[-0.5,49.0,60],[0.3,46.0,55],[3.2,49.4,45]];

/* ---------------- Map 2: Napoleon's Europe ---------------- */
const EU_STEPS = [
  {t:"1796–1797 · Italy", layer:null, marks:[["lodi","Lodi","w"],["arcole","Arcole","s"],["rivoli","Rivoli","n"]], routes:[["toulonE",[7.5,43.8],"lodi","rivoli"]],
   cap:"Sent to fight the Austrians in Italy, the 26-year-old General Bonaparte won battle after battle, including Lodi, Arcole, and Rivoli. His victories made him a hero in France."},
  {t:"1798–1799 · Egypt", layer:null, marks:[["cairo","Pyramids","e"],["aboukir","Battle of the Nile","w"]], routes:[["toulonE",[9,41],[14,37],[22,34],"aboukir","cairo"]],
   cap:"Napoleon invaded Egypt to strike at Britain's route to India. He won the Battle of the Pyramids (July 1798), but the British navy destroyed his fleet at the Battle of the Nile. In 1799 he slipped back to France, leaving his army behind."},
  {t:"1799–1804 · Paris", layer:null, marks:[["pparis","Paris","e"]],
   cap:"Napoleon seized power in November 1799 and soon ruled as First Consul. He made peace with the Catholic Church in the Concordat of 1801 and issued the <b>Civil Code</b>, or Napoleonic Code, in March 1804 (Document 6). He also shut down all but 13 of Paris's political newspapers in 1800, and all but 4 by 1811. On December 2, 1804, he crowned himself emperor in the cathedral of Notre-Dame."},
  {t:"1805 · Trafalgar and Austerlitz", layer:null, marks:[["trafalgar","Trafalgar","s"],["austerlitz","Austerlitz","e"]],
   cap:"At sea, Britain's Admiral Nelson destroyed the French and Spanish fleets at <b>Trafalgar</b> (October 21). Britain would rule the seas for the rest of the war. On land, Napoleon crushed the Austrian and Russian armies at <b>Austerlitz</b> (December 2), his greatest victory."},
  {t:"1806 · Jena and the end of the Holy Roman Empire", layer:null, marks:[["jena","Jena","w"],["berlin","Berlin","e"]],
   cap:"Napoleon defeated Prussia at <b>Jena</b> and marched into Berlin. He dissolved the thousand-year-old <b>Holy Roman Empire</b> (August 1806) and joined many German states into a Confederation of the Rhine under his protection, which helped open the way to German unification. From Berlin he ordered the <b>Continental System</b>: no country under his control could trade with Britain."},
  {t:"1808 · Spain", layer:null, marks:[["madrid","Madrid","e"]],
   cap:"Napoleon forced the Spanish king off his throne and made his own brother, Joseph, king of Spain. Spaniards fought back in a long guerrilla war. With Spain's king gone, its colonies in Latin America began to break away (your Unit 3 notes)."},
  {t:"1812 · Napoleon's Europe", layer:"y1812", marks:[["pparis","Paris","w"]],
   cap:"At its height, Napoleon's empire reached from Spain to Poland. Wherever French rule went, the Napoleonic Code went too: in many places feudal dues and noble privileges ended, and laws treated men as equals. But French rule also brought heavy taxes, drafts of young men for Napoleon's armies, and looted art and treasure. Shading uses today's borders, so it is approximate."},
  {t:"1812 · Russia", layer:"y1812", marks:[["kovno","Niemen River","w"],["borodino","Borodino","s"],["moscow","Moscow","e"],["berezina","Berezina","s"]],
   routes:[["kovno","vilnius","smolensk","borodino","moscow"],["moscow",[35.5,55.0],"smolensk",[30.4,54.5],"berezina","vilnius","kovno"]],
   cap:"To force Russia back into the Continental System, Napoleon invaded with about 685,000 men in June 1812. The Russians retreated, burning crops and villages. Napoleon won a bloody battle at Borodino and entered Moscow in September, but the city burned and the tsar would not negotiate. The retreat through the Russian winter destroyed his army (Data Lab)."},
  {t:"1813–1814 · Leipzig, Paris, Elba", layer:"y1812", marks:[["leipzig","Leipzig","e"],["pparis","Paris","w"],["elba","Elba","e"]],
   cap:"Napoleon's enemies united against him and beat him at <b>Leipzig</b>, the “Battle of the Nations” (October 1813). The allies invaded France and entered Paris on March 31, 1814. Napoleon gave up his throne and was sent to rule the little island of <b>Elba</b>."},
  {t:"1815 · Waterloo and St. Helena", layer:null, marks:[["waterloo","Waterloo","e"],["pparis","Paris","w"]], helena:true,
   cap:"In 1815 Napoleon escaped from Elba and returned to power for a hundred days. British and Prussian armies defeated him for the last time at <b>Waterloo</b>, in what is now Belgium (June 18, 1815). He was exiled to <b>St. Helena</b>, a tiny island far out in the South Atlantic, where he died in 1821."},
  {t:"1815 · The Congress of Vienna", layer:"y1815", marks:[["vienna","Vienna","e"],["pparis","Paris","w"]],
   cap:"At the <b>Congress of Vienna</b>, the winners redrew the map to keep a balance of power and bring back the old monarchs. France got back about its old borders, and Louis XVI's brother became King <b>Louis XVIII</b>. But his Charter of 1814 made him a limited monarch, and it kept equality before the law, the Napoleonic Code, and the sales of Church lands. Only men who paid heavy taxes could vote: about 100,000 (Data Lab). Still, the ideas of 1789 lived on. Within a generation, the Netherlands (1815) and Belgium (1831) had new constitutions, Portugal had a liberal revolution (1820), and Britain passed the Reform Act of 1832. Rulers learned they had to <b>reform or risk revolution</b>. Shading uses today's borders, so it is approximate."}
];
const LAYERS = {
  y1812:{nm:"Napoleon's Europe, 1812", keys:[["empire","emp","The French Empire"],["dependent","dep","Ruled by Napoleon's family or under his control"],["ally","ally","Forced allies"],["enemy","enemy","Against Napoleon"]]},
  y1815:{nm:"After the Congress of Vienna, 1815", keys:[["france","fra","France"],["britain","bri","Britain"],["russia","rus","Russia"],["austria","aut","Austria"],["prussia","pru","Prussia"]]}
};

const CHECKS = {
  m1q: {q:"Map 1: Why did the Vendée rebel in 1793?",
        opts:[["draft","Against the draft for the army and the attacks on their priests"],["bread","Because Paris had raised the price of bread in their region"],
              ["king","Because they wanted the National Assembly to have more power"],["slavery","Against the abolition of slavery in the French colonies"]],
        right:"draft", ok:"Right. The Vendée shows that many ordinary French people, not just nobles, fought against the Revolution.",
        no:"Go back to step 9 of Map 1, “the Vendée.”"},
  m2q: {q:"Map 2: What did the Congress of Vienna do with France in 1815?",
        opts:[["borders","Gave it back about its old borders and its old royal family"],["split","Split it into small states so it could never threaten Europe"],
              ["republic","Made it a republic and banned its kings forever"],["austria","Put it under the rule of the emperor of Austria"]],
        right:"borders", ok:"Right. France was not crushed, and Louis XVIII ruled as a limited monarch.",
        no:"Go back to the last step of Map 2, “The Congress of Vienna.”"}
};

const CSS = `
.mp-wrap{position:relative;margin-top:12px;border:1px solid var(--rule);border-radius:4px;overflow:hidden;background:var(--water)}
svg.map{display:block;width:100%;height:auto}
svg.map .land{fill:var(--land);stroke:var(--coast);stroke-width:.7}
svg.map .lake{fill:var(--water);stroke:var(--coast);stroke-width:.5}
svg.map .river{fill:none;stroke:var(--river);stroke-width:1.3;opacity:.8}
svg.map .border{fill:none;stroke:var(--ink-soft);stroke-width:1;stroke-dasharray:4 3;opacity:.7}
svg.map .dept{fill:none;stroke:var(--ink-soft);stroke-width:.5;opacity:.22;transition:opacity .3s}
svg.map .dept.on{opacity:.75;stroke:var(--li);stroke-width:.9}
svg.map .vend{fill:var(--vend);opacity:.35;transition:opacity .3s}
svg.map .vend.on{opacity:.9}
svg.map .fear{fill:var(--eq);opacity:0;transition:opacity .3s}
svg.map .fear.on{opacity:.28}
svg.map .rt{fill:none;stroke:var(--fr);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;marker-end:url(#fr-arrow)}
svg.map .rt.old{stroke:var(--ink-soft);stroke-width:1.6;opacity:.35;marker-end:none}
svg.map .mk{fill:var(--fr);stroke:var(--panel);stroke-width:2}
svg.map .mk.old{fill:var(--ink-soft);opacity:.55;stroke-width:1}
svg.map .ml{font:700 15px var(--f-body);fill:var(--ink);paint-order:stroke;stroke:var(--land);stroke-width:4px;stroke-linejoin:round}
svg.map .big{font-family:var(--f-head);font-style:italic;font-size:22px;fill:var(--ink);opacity:.28;letter-spacing:.14em;text-anchor:middle}
svg.map .wlab{font:italic 15px var(--f-head);fill:var(--river-ink);text-anchor:middle}
svg.map .inbox{fill:var(--water);stroke:var(--ink-soft);stroke-width:1.2}
svg.map .inbox.on{stroke:var(--fr);stroke-width:3}
svg.map .intext{font:700 13px var(--f-body);fill:var(--ink)}
svg.map .insub{font:12px var(--f-body);fill:var(--ink-soft)}
svg.map .shade{opacity:0;transition:opacity .35s}
svg.map .shade.on{opacity:.85}
svg.map .emp{fill:var(--emp)} svg.map .dep{fill:var(--dep)} svg.map .ally{fill:var(--ally)} svg.map .enemy{fill:var(--enemy)}
svg.map .fra{fill:var(--fra)} svg.map .bri{fill:var(--bri)} svg.map .rus{fill:var(--rus)} svg.map .aut{fill:var(--aut)} svg.map .pru{fill:var(--pru)}
svg.map .coast2{fill:none;stroke:var(--coast);stroke-width:.6}
svg.map .helena{font:700 14px var(--f-body);fill:var(--fr);paint-order:stroke;stroke:var(--water);stroke-width:4px}
.steps{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.stepb{appearance:none;border:1px solid var(--rule);background:var(--paper);border-radius:4px;min-width:36px;height:34px;padding:0 6px;font-weight:700;cursor:pointer;font-variant-numeric:tabular-nums}
.stepb:hover{background:var(--sel)}
.stepb.seen{border-color:var(--ok);color:var(--ok)}
.stepb[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.cap{margin-top:10px;background:var(--well);border-radius:6px;padding:10px 14px;min-height:6.5em}
.cap b.t{display:block;font-family:var(--f-head);font-weight:400;font-size:1.12rem;margin-bottom:2px}
.navrow{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:center}
.navrow .sp{flex:1}
.lchips{display:flex;flex-wrap:wrap;gap:6px}
.lchip{appearance:none;border:1px solid var(--rule);background:var(--paper);border-radius:99px;padding:5px 12px;font-weight:700;font-size:.88rem;cursor:pointer}
.lchip:hover{background:var(--sel)}
.lchip[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.legend{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px;font-size:.88rem;list-style:none;padding:0;min-height:1.4em}
.legend li{display:flex;align-items:center;gap:6px}
.legend .sw{width:16px;height:12px;border-radius:2px;display:inline-block}
.sw.emp{background:var(--emp)} .sw.dep{background:var(--dep)} .sw.ally{background:var(--ally)} .sw.enemy{background:var(--enemy)}
.sw.fra{background:var(--fra)} .sw.bri{background:var(--bri)} .sw.rus{background:var(--rus)} .sw.aut{background:var(--aut)} .sw.pru{background:var(--pru)}
.mp-count{font-size:.92rem;color:var(--ink-soft);margin-top:8px}
.mp-count b{color:var(--ink)}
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
@media (max-width:620px){ svg.map .ml{font-size:20px} .cap{min-height:0} }
`;

/* ---------------- helpers ---------------- */
const NS = "http://www.w3.org/2000/svg";
function sv(tag, attrs, text){
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  return e;
}
const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };
function setOf(key){ return new Set(String(st()[key] || "").split(",").filter(Boolean)); }
function addTo(key, id){ const s = setOf(key); if (s.has(id)) return false; s.add(id); st()[key] = [...s].join(","); save(); changed(); return true; }
function projector(m){ return (lon, lat) => [(lon - m.lon0) * m.cos * m.k, (m.lat1 - lat) * m.k]; }
function smooth(pts){
  if (pts.length < 2) return "";
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}
const pt = x => typeof x === "string" ? p(x) : x;
function arrowDefs(svg){
  const d = sv("defs", {});
  const mk = sv("marker", {id:"fr-arrow", viewBox:"0 0 10 10", refX:"8", refY:"5", markerWidth:"5", markerHeight:"5", orient:"auto-start-reverse"});
  mk.appendChild(sv("path", {d:"M0,0L10,5L0,10z", fill:"var(--fr)"}));
  d.appendChild(mk); svg.appendChild(d);
}
function labelAt(g, x, y, text, side){
  if (!text) return;
  const off = {e:[9, 5, "start"], w:[-9, 5, "end"], n:[0, -11, "middle"], s:[0, 20, "middle"]}[side || "e"];
  g.appendChild(sv("text", {class:"ml", x:x + off[0], y:y + off[1], "text-anchor":off[2]}, text));
}
// A stepper: draws the current step's marks and routes, keeps earlier steps faint
function stepper(root, ids, steps, key, draw){
  const stepsEl = root.querySelector(ids.steps), cap = root.querySelector(ids.cap);
  stepsEl.innerHTML = steps.map((s, i) => `<button type="button" class="stepb" data-i="${i}" aria-pressed="false" aria-label="Step ${i + 1}: ${s.t}">${i + 1}</button>`).join("");
  let cur = 0;
  function show(i){
    cur = i; const s = steps[i];
    addTo(key, String(i));
    const seen = setOf(key);
    stepsEl.querySelectorAll(".stepb").forEach(b => { b.setAttribute("aria-pressed", +b.dataset.i === i ? "true" : "false"); b.classList.toggle("seen", seen.has(b.dataset.i)); });
    cap.innerHTML = `<b class="t">${i + 1}. ${s.t}</b>${s.cap}`;
    root.querySelector(ids.prev).disabled = i === 0;
    root.querySelector(ids.next).disabled = i === steps.length - 1;
    draw(i);
    const c = root.querySelector(ids.count); if (c) c.innerHTML = `Steps viewed: <b>${seen.size} of ${steps.length}</b>`;
  }
  stepsEl.addEventListener("click", e => { const b = e.target.closest(".stepb"); if (b) show(+b.dataset.i); });
  root.querySelector(ids.prev).addEventListener("click", () => { if (cur > 0) show(cur - 1); });
  root.querySelector(ids.next).addEventListener("click", () => { if (cur < steps.length - 1) show(cur + 1); });
  show(0);
}

/* =====================================================================
   Map 1: France
   ===================================================================== */
function mountFrance(root){
  const m = window.LAB_MAPS.france, P = projector(m), svg = root.querySelector("#mp-fr");
  svg.setAttribute("viewBox", `0 0 ${m.w} ${m.h}`);
  arrowDefs(svg);
  svg.appendChild(sv("path", {class:"land", d:m.land}));
  const fear = sv("g", {class:"fear"}); FEAR.forEach(([lon, lat, r]) => { const [x, y] = P(lon, lat); fear.appendChild(sv("circle", {cx:x, cy:y, r})); }); svg.appendChild(fear);
  const vend = sv("path", {class:"vend", d:m.vendee}); svg.appendChild(vend);
  const depts = sv("path", {class:"dept", d:m.depts}); svg.appendChild(depts);
  svg.appendChild(sv("path", {class:"lake", d:m.lakes}));
  svg.appendChild(sv("path", {class:"river", d:m.rivers}));
  svg.appendChild(sv("path", {class:"border", d:m.borders}));
  [["FRANCE", 2.6, 46.9, "big"], ["Atlantic Ocean", -4.2, 47.4, "wlab"], ["English Channel", -2.2, 50.0, "wlab"], ["Mediterranean Sea", 5.6, 42.4, "wlab"], ["SPAIN", -2.5, 41.6, "big"]].forEach(([t, lon, lat, c]) => {
    const [x, y] = P(lon, lat); svg.appendChild(sv("text", {class:c, x, y}, t));
  });
  // inset: Saint-Domingue
  const im = window.LAB_MAPS.inset, ix = 14, iy = Math.round(P(0, 45.75)[1]);
  const ig = sv("g", {transform:`translate(${ix},${iy})`});
  const ibox = sv("rect", {class:"inbox", x:-4, y:-26, width:im.w + 8, height:im.h + 34, rx:3}); ig.appendChild(ibox);
  ig.appendChild(sv("text", {class:"intext", x:2, y:-12}, "Saint-Domingue (Haiti)"));
  ig.appendChild(sv("text", {class:"insub", x:2, y:2}, "in the Caribbean, not to scale"));
  const ip = sv("path", {class:"land", d:im.land}); ig.appendChild(ip);
  const ip2 = (lon, lat) => [(lon - im.lon0) * im.cos * im.k, (im.lat1 - lat) * im.k];
  const [cx, cy] = ip2(-72.34, 18.54); ig.appendChild(sv("circle", {class:"mk old", cx, cy, r:4}));
  svg.appendChild(ig);
  const gR = sv("g", {}), gM = sv("g", {});
  svg.appendChild(gR); svg.appendChild(gM);
  stepper(root, {steps:"#mp-frsteps", cap:"#mp-frcap", prev:"#mp-frprev", next:"#mp-frnext", count:"#mp-frcount"}, FR_STEPS, "mFr", i => {
    const s = FR_STEPS[i];
    gR.innerHTML = ""; gM.innerHTML = "";
    // faint traces of earlier steps' routes
    FR_STEPS.slice(0, i).forEach(q => (q.routes || []).forEach(rt => gR.appendChild(sv("path", {class:"rt old", d:smooth(rt.map(pt).map(c => P(c[0], c[1])))}))));
    (s.routes || []).forEach(rt => gR.appendChild(sv("path", {class:"rt", d:smooth(rt.map(pt).map(c => P(c[0], c[1])))})));
    s.marks.forEach(([k, lab, side]) => { const [x, y] = P(...p(k)); gM.appendChild(sv("circle", {class:"mk", cx:x, cy:y, r:7})); labelAt(gM, x, y, lab, side); });
    fear.classList.toggle("on", !!s.fear);
    vend.classList.toggle("on", !!s.vendee);
    depts.classList.toggle("on", !!s.depts);
    ibox.classList.toggle("on", !!s.inset);
    ig.querySelector(".mk").setAttribute("class", s.inset ? "mk" : "mk old");
  });
}

/* =====================================================================
   Map 2: Europe
   ===================================================================== */
function mountEurope(root){
  const m = window.LAB_MAPS.europe, P = projector(m), svg = root.querySelector("#mp-eu");
  svg.setAttribute("viewBox", `0 0 ${m.w} ${m.h}`);
  arrowDefs(svg);
  svg.appendChild(sv("path", {class:"land", d:m.land}));
  const shades = {};
  Object.entries(LAYERS).forEach(([yr, L]) => {
    const g = sv("g", {class:"shade"});
    L.keys.forEach(([cat, cls]) => { if (m[yr][cat]) g.appendChild(sv("path", {class:cls, d:m[yr][cat]})); });
    svg.appendChild(g); shades[yr] = g;
  });
  svg.appendChild(sv("path", {class:"border", d:m.borders, style:"stroke-dasharray:none;stroke-width:.6;opacity:.5"}));
  svg.appendChild(sv("path", {class:"coast2", d:m.land}));
  svg.appendChild(sv("path", {class:"lake", d:m.lakes}));
  [["Atlantic Ocean", -8, 46], ["Mediterranean Sea", 17, 35.5], ["North Sea", 3.5, 56.3], ["Baltic Sea", 18.8, 56.2], ["Black Sea", 34.5, 43.2]].forEach(([t, lon, lat]) => {
    const [x, y] = P(lon, lat); svg.appendChild(sv("text", {class:"wlab", x, y}, t));
  });
  const gR = sv("g", {}), gM = sv("g", {}), gH = sv("g", {});
  svg.appendChild(gR); svg.appendChild(gM); svg.appendChild(gH);
  const chips = root.querySelector("#mp-layers"), legend = root.querySelector("#mp-legend");
  let layer = null;
  chips.innerHTML = `<button type="button" class="lchip" data-l="">No shading</button>` + Object.entries(LAYERS).map(([k, L]) => `<button type="button" class="lchip" data-l="${k}">${L.nm}</button>`).join("");
  function setLayer(l){
    layer = l || null;
    Object.entries(shades).forEach(([k, g]) => g.classList.toggle("on", k === layer));
    chips.querySelectorAll("[data-l]").forEach(b => b.setAttribute("aria-pressed", (b.dataset.l || null) === layer ? "true" : "false"));
    legend.innerHTML = layer ? LAYERS[layer].keys.map(([, cls, nm]) => `<li><span class="sw ${cls}"></span>${nm}</li>`).join("") : "";
  }
  chips.addEventListener("click", e => { const b = e.target.closest("[data-l]"); if (b) setLayer(b.dataset.l); });
  stepper(root, {steps:"#mp-eusteps", cap:"#mp-eucap", prev:"#mp-euprev", next:"#mp-eunext", count:"#mp-eucount"}, EU_STEPS, "mEu", i => {
    const s = EU_STEPS[i];
    gR.innerHTML = ""; gM.innerHTML = ""; gH.innerHTML = "";
    EU_STEPS.slice(0, i).forEach(q => q.marks.forEach(([k]) => { const [x, y] = P(...p(k)); gM.appendChild(sv("circle", {class:"mk old", cx:x, cy:y, r:4})); }));
    (s.routes || []).forEach(rt => gR.appendChild(sv("path", {class:"rt", d:smooth(rt.map(pt).map(c => P(c[0], c[1])))})));
    s.marks.forEach(([k, lab, side]) => { const [x, y] = P(...p(k)); gM.appendChild(sv("circle", {class:"mk", cx:x, cy:y, r:7})); labelAt(gM, x, y, lab, side); });
    if (s.helena) {
      const [x, y] = P(-9.5, 29.4);
      gH.appendChild(sv("text", {class:"helena", x, y}, "↓ to St. Helena, in the South Atlantic"));
    }
    setLayer(s.layer);
  });
}

/* ---------------- quick checks ---------------- */
function order(id){
  const c = CHECKS[id], ids = c.opts.map(o => o[0]), key = "mpo_" + id;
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
    const tried = new Set((st()["mpt_" + id] || "").split(",").filter(Boolean));
    function paint(){
      const solved = st()["mp_" + id] === c.right;
      box.querySelectorAll(".dk-opt").forEach(b => {
        const o = b.dataset.o;
        b.classList.toggle("right", solved && o === c.right);
        b.classList.toggle("wrong", tried.has(o) && o !== c.right);
        b.querySelector(".mk").textContent = solved && o === c.right ? "✓" : "";
      });
      if (solved) { fb.className = "dk-fb good"; fb.innerHTML = "✓ <span>" + c.ok + "</span>"; }
    }
    box.addEventListener("click", e => {
      const b = e.target.closest(".dk-opt"); if (!b || st()["mp_" + id] === c.right) return;
      const o = b.dataset.o; tried.add(o); st()["mpt_" + id] = [...tried].join(",");
      if (o === c.right) st()["mp_" + id] = o;
      else { fb.className = "dk-fb"; fb.textContent = c.no; }
      save(); changed(); paint();
    });
    paint();
  });
}

/* ---------------- the page ---------------- */
function mount(el, ctx){
  if (!document.getElementById("mp-css")) {
    const s = document.createElement("style"); s.id = "mp-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The French Revolution Lab · Station ${ctx.number} · Maps</div>
    <h1>The Map Room</h1>
    <p class="lede">In ten years, France went from an absolute monarchy to a constitutional monarchy, a republic, a Reign of Terror, and a military coup. Then Napoleon carried the Revolution across Europe, until Europe's kings put the old order back together in 1815. Step through both maps.</p>
    <p class="minidq">Lab question: <b>Was the French Revolution a success or a failure?</b> At each step, ask: <b>is this evidence of success, or of failure?</b></p>
  </div>
  <div class="col">
  <section class="card">
    <header><span class="n">Map 1</span><h2>France in revolution, 1789–1799</h2></header>
    <p class="intro">Click through all ${FR_STEPS.length} steps. The red dot marks where each step happened; red arrows show journeys.</p>
    <div class="steps" id="mp-frsteps" aria-label="Steps"></div>
    <p class="cap" id="mp-frcap" aria-live="polite"></p>
    <div class="navrow"><button type="button" class="btn" id="mp-frprev">← Back</button><button type="button" class="btn primary" id="mp-frnext">Next →</button></div>
    <div class="mp-wrap"><svg class="map" id="mp-fr" role="img" aria-label="Map of France showing the events of the Revolution from 1789 to 1799, with an inset of Saint-Domingue"></svg></div>
    <p class="mp-count" id="mp-frcount"></p>
    ${checkHTML("m1q")}
  </section>

  <section class="card">
    <header><span class="n">Map 2</span><h2>Napoleon's Europe, 1796–1815</h2></header>
    <p class="intro">Click through all ${EU_STEPS.length} steps. Some steps turn on shading for Napoleon's empire in 1812 or for Europe after 1815; you can switch the shading yourself too.</p>
    <div class="steps" id="mp-eusteps" aria-label="Steps"></div>
    <p class="cap" id="mp-eucap" aria-live="polite"></p>
    <div class="navrow"><button type="button" class="btn" id="mp-euprev">← Back</button><button type="button" class="btn primary" id="mp-eunext">Next →</button><span class="sp"></span><span class="lchips" id="mp-layers" role="group" aria-label="Shading"></span></div>
    <div class="mp-wrap"><svg class="map" id="mp-eu" role="img" aria-label="Map of Europe showing Napoleon's campaigns from 1796 to 1815, his empire in 1812, and the great powers after the Congress of Vienna"></svg></div>
    <ul class="legend" id="mp-legend" aria-label="Legend"></ul>
    <p class="mp-count" id="mp-eucount"></p>
    ${checkHTML("m2q")}
    <div class="turn"><label for="mp-m1">Pick one step from either map. Is what happened there evidence that the Revolution succeeded, or that it failed? Explain.</label><textarea id="mp-m1" data-key="m1"></textarea></div>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Events and dates: William Doyle, <i>The Oxford History of the French Revolution</i> (2nd ed., 2002); Peter McPhee, <i>The French Revolution, 1789–1799</i> (2002); Andrew Roberts, <i>Napoleon: A Life</i> (2014).</li>
        <li>Newspapers: more than 1,300 new titles, 1789–1799; Napoleon's limits of 13 political papers in Paris (1800) and 4 (1811): “History of French journalism,” Wikipedia, and History.com, “How Napoleon Tried to Silence the Press.”</li>
        <li>The Vendée (about 170,000 of the region's people dead) and the drownings at Nantes (1,800 to 4,800): estimates of Jacques Hussenet, ed., <i>« Détruisez la Vendée ! »</i> (2007), as reported in “War in the Vendée” and “Drownings at Nantes,” Wikipedia. Lyon (1,600 to 2,000 executed): “Soulèvement de Lyon contre la Convention nationale,” Wikipédia.</li>
        <li>Saint-Domingue and Haiti: Laurent Dubois, <i>Avengers of the New World</i> (2004).</li>
        <li>The 1812 invasion of Russia (about 685,000 men): Richard K. Riehn, <i>1812: Napoleon's Russian Campaign</i> (1990).</li>
        <li>Map shapes: Natural Earth (public domain). The 1812 and 1815 shading uses today's countries and regions, so its borders are approximate.</li>
      </ul>
    </details>
  </section>

  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  mountFrance(el);
  mountEurope(el);
  wireChecks(el);
}

/* ---------- for the hub and the lab report ---------- */
function done(){
  return setOf("mFr").size >= FR_STEPS.length && setOf("mEu").size >= EU_STEPS.length &&
    Object.keys(CHECKS).every(id => st()["mp_" + id] === CHECKS[id].right) && LAB.filled("m1");
}
function lines(){
  const s = st(), a = LAB.ans;
  const qc = id => { const tries = String(s["mpt_" + id] || "").split(",").filter(Boolean).length; return s["mp_" + id] === CHECKS[id].right ? (tries <= 1 ? "correct on the first try" : "correct after " + tries + " tries") : "not answered yet"; };
  return [
    "Map 1, France 1789–1799: " + setOf("mFr").size + " of " + FR_STEPS.length + " steps viewed. Quick check, why the Vendée rebelled: " + qc("m1q"),
    "Map 2, Napoleon's Europe: " + setOf("mEu").size + " of " + EU_STEPS.length + " steps viewed. Quick check, the Congress of Vienna: " + qc("m2q"),
    "One step, and whether it shows success or failure:", a("m1")
  ];
}

LAB.stations.maps = {mount, done, lines};
})();
