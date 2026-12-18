/* =====================================================================
   The War of 1812 Lab · Station 1: The Map Room
   Map 1: the war battle by battle, year by year, with a running count of wins.
   Map 2: before and after. The U.S.-Canada border didn't move, but Native
   lands did.
   Map shapes come from maps-data.js (Natural Earth and OpenStreetMap).
   Native lands and the Creek cession are approximate and labeled that way.
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

/* ---------------- the battles ---------------- */
const SIDES = {
  us: {nm:"United States", cls:"us"},
  br: {nm:"Britain and its allies", cls:"br"},
  na: {nm:"Red Stick Creeks", cls:"na"}
};
const BATTLES = [
  {id:"tip", nm:"Tippecanoe", y:1811, date:"November 7, 1811", w:"us", lon:-86.84, lat:40.51, lx:-9, ly:-8, a:"end", pre:true,
   txt:"Before the war began, Governor William Henry Harrison's army fought warriors from Prophetstown, the town of Tecumseh and his brother, the Prophet. Harrison burned the town. Americans said they found British-made weapons there: a “smoking gun” that Britain was arming Native nations."},
  {id:"det", nm:"Detroit", y:1812, date:"August 16, 1812", w:"br", lon:-83.05, lat:42.33, lx:-9, ly:-7, a:"end",
   txt:"American General William Hull surrendered Fort Detroit and his whole army to British General Isaac Brock and Tecumseh, almost without a fight. The U.S. plan to march into Canada fell apart."},
  {id:"que", nm:"Queenston Heights", y:1812, date:"October 13, 1812", w:"br", lon:-79.05, lat:43.16, lx:8, ly:14,
   txt:"An American army crossed the Niagara River to invade Canada. Many New York militiamen refused to cross the border to help, and the Americans trapped on the Canadian side had to surrender. British General Brock was killed."},
  {id:"rai", nm:"River Raisin", y:1813, date:"January 22, 1813", w:"br", lon:-83.38, lat:41.92, lx:-9, ly:12, a:"end",
   txt:"British soldiers and Native warriors defeated an American army in Michigan Territory. The next day, warriors killed many of the wounded American prisoners. “Remember the Raisin!” became an American battle cry."},
  {id:"yrk", nm:"York", y:1813, date:"April 27, 1813", w:"us", lon:-79.38, lat:43.65, lx:-8, ly:-7, a:"end",
   txt:"Americans captured York (today's Toronto), the capital of Upper Canada, and burned its government buildings. Then they left. A year later, the British pointed to York when they burned Washington."},
  {id:"eri", nm:"Lake Erie", y:1813, date:"September 10, 1813", w:"us", lon:-82.75, lat:41.68, lx:8, ly:12,
   txt:"Oliver Hazard Perry's ships beat the British fleet. When his flagship was wrecked, he rowed to another ship and kept fighting. He reported: “We have met the enemy and they are ours.” Without control of the lake, the British had to leave Detroit."},
  {id:"tha", nm:"The Thames", y:1813, date:"October 5, 1813", w:"us", lon:-81.88, lat:42.57, lx:8, ly:-6,
   txt:"Harrison's army caught the retreating British and their Native allies in Upper Canada. Tecumseh was killed, and his alliance of Native nations fell apart."},
  {id:"mim", nm:"Fort Mims", y:1813, date:"August 30, 1813", w:"na", lon:-87.84, lat:31.18, lx:-9, ly:4, a:"end",
   txt:"In the South, a civil war split the Creek Nation. Red Stick Creeks, who wanted to drive out American settlers and their ways, attacked Fort Mims in Mississippi Territory and killed hundreds of people inside. Americans called for revenge."},
  {id:"cry", nm:"Crysler's Farm", y:1813, date:"November 11, 1813", w:"br", lon:-75.07, lat:44.93, lx:-8, ly:14, a:"end",
   txt:"A smaller British and Canadian force beat an American army that was heading for Montreal. The Americans gave up their attack on Canada for the year."},
  {id:"hob", nm:"Horseshoe Bend", y:1814, date:"March 27, 1814", w:"us", lon:-85.74, lat:32.97, lx:8, ly:4,
   txt:"Andrew Jackson's army, with Cherokee and Creek allies, crushed the Red Stick Creeks in Mississippi Territory (today's Alabama). About 800 Red Stick warriors were killed. That August, Jackson made the whole Creek Nation give up its land in the Treaty of Fort Jackson. Look for it on Map 2."},
  {id:"was", nm:"Washington", y:1814, date:"August 24, 1814", w:"br", lon:-77.03, lat:38.89, lx:-9, ly:8, a:"end",
   txt:"British troops beat American militia at Bladensburg, marched into Washington, D.C., and burned the Capitol and the White House. President Madison had to flee the city."},
  {id:"pla", nm:"Plattsburgh", y:1814, date:"September 11, 1814", w:"us", lon:-73.45, lat:44.70, lx:8, ly:4,
   txt:"American ships beat a British fleet on Lake Champlain, and a big British army that had marched down from Canada turned back. News of this win helped convince Britain to make peace without demanding any American land."},
  {id:"bal", nm:"Baltimore", y:1814, date:"September 13–14, 1814", w:"us", lon:-76.58, lat:39.26, lx:9, ly:4,
   txt:"The British bombarded Fort McHenry for 25 hours, but the fort didn't surrender, and the British gave up their attack on Baltimore. Francis Scott Key wrote the poem that became the national anthem. Explore the fort at Station 3."},
  {id:"nor", nm:"New Orleans", y:1815, date:"January 8, 1815", w:"us", lon:-89.99, lat:29.94, lx:9, ly:4,
   txt:"Andrew Jackson's army crushed a British attack: about 2,000 British soldiers were killed, wounded, or captured, against about 70 Americans. But the peace treaty had been signed two weeks earlier, on December 24, 1814. News crossed the ocean by ship, so no one at New Orleans knew."}
];
const YEARS = [
  {y:1811, cap:"<b>Before the war.</b> The Shawnee leader Tecumseh is building an alliance of Native nations to stop American settlers from taking more land. After the fight at Tippecanoe, Americans blame Britain for arming them."},
  {y:1812, cap:"<b>June 1812: the United States declares war on Britain.</b> Britain is already fighting a much bigger war in Europe against Napoleon's France, so it has few soldiers to spare for America. The U.S. plan is to invade Canada, which belongs to Britain. It goes badly: Detroit surrenders, and the invasion at Queenston Heights fails."},
  {y:1813, cap:"<b>1813.</b> Both sides trade wins around the Great Lakes. Perry wins on Lake Erie, and Tecumseh is killed at the Thames. In the South, war breaks out with the Red Stick Creeks."},
  {y:1814, cap:"<b>1814.</b> Britain defeats Napoleon in Europe and sends more soldiers. The British burn Washington, but they're stopped at Plattsburgh and Baltimore. On December 24, both sides sign the Treaty of Ghent."},
  {y:1815, cap:"<b>January 1815.</b> Jackson wins at New Orleans, two weeks after the peace treaty was signed. The news hadn't arrived yet. This is the whole war."}
];
const REGION_LABELS = [
  {t:"UNITED STATES", lon:-84.6, lat:36.2, cls:"big"},
  {t:"BRITISH NORTH AMERICA", lon:-76.2, lat:47.9, cls:"big"},
  {t:"(Canada)", lon:-76.2, lat:47.0, cls:"rsub"},
  {t:"SPANISH FLORIDA", lon:-81.9, lat:28.4, cls:"rlab"},
  {t:"SPAIN", lon:-95.7, lat:31.0, cls:"rlab"}
];
const PLACE_LABELS = [
  {t:"Lake Superior", lon:-87.6, lat:47.6, cls:"wlab"}, {t:"Lake Michigan", lon:-87.0, lat:43.7, cls:"wlab", rot:-80},
  {t:"Lake Huron", lon:-82.4, lat:44.9, cls:"wlab", rot:-60}, {t:"Lake Erie", lon:-80.9, lat:42.35, cls:"wlab", rot:-25}, {t:"Lake Ontario", lon:-77.9, lat:43.68, cls:"wlab"},
  {t:"Montreal", lon:-73.57, lat:45.5, dot:true, lx:7, ly:-5}, {t:"Quebec", lon:-71.21, lat:46.81, dot:true, lx:7, ly:4},
  {t:"Atlantic Ocean", lon:-68.5, lat:35.5, cls:"wlab big2"}, {t:"Gulf of Mexico", lon:-89.5, lat:26.6, cls:"wlab big2"}
];

/* ---------------- Map 2: before and after ----------------
   Native lands are approximate: these lines are a sketch, not surveyed borders. */
const TECUMSEH = [[-91.2,40.4],[-91.0,43.6],[-88.0,45.4],[-85.3,45.9],[-84.4,43.6],[-83.6,41.8],[-84.8,40.8],[-85.4,39.2],[-87.6,38.0],[-89.5,37.9],[-90.6,39.2]];
const CREEK = [[-88.1,31.0],[-87.9,32.6],[-87.2,33.9],[-86.2,34.2],[-85.3,34.0],[-84.3,33.3],[-83.6,32.5],[-83.1,31.6],[-82.3,31.0],[-82.1,30.6],[-84.9,30.7],[-85.0,31.0]];
const CESSION = [[-88.1,31.0],[-87.9,32.6],[-87.1,33.9],[-86.25,34.05],[-86.2,32.5],[-85.05,31.95],[-84.0,31.8],[-83.1,31.6],[-82.3,31.0],[-82.1,30.6],[-84.9,30.7],[-85.0,31.0]];
const INVADE = [   // American invasion routes into Canada, 1812
  [[-83.05,42.2],[-82.2,42.45],[-81.5,42.6]],
  [[-78.95,42.75],[-79.05,43.15],[-79.6,43.55]],
  [[-73.45,44.45],[-73.5,45.0],[-73.57,45.42]]
];
const AFTER = [
  {y:1812, cap:"<b>June 1812.</b> The United States declares war. Its armies plan to march into Canada from three places (the dashed arrows). Thomas Jefferson predicted that taking Canada would be “a mere matter of marching.” Native nations still hold large parts of the West and South (approximate areas shown)."},
  {y:1815, cap:"<b>After the war.</b> The Treaty of Ghent gave back every fort and town either side had captured. The border between the United States and Canada did not move at all. Now look at the Native lands."}
];

const CSS = `
.mp-wrap{position:relative;margin-top:14px;border:1px solid var(--rule);border-radius:4px;overflow:hidden;background:var(--water)}
svg.map{display:block;width:100%;height:auto}
svg.map .land{fill:var(--land);stroke:var(--coast);stroke-width:.7}
svg.map .lake{fill:var(--water);stroke:var(--coast);stroke-width:.6}
svg.map .riv{fill:none;stroke:var(--river);stroke-width:1.3;stroke-linejoin:round;stroke-linecap:round}
svg.map .riv.na{stroke-width:1}
svg.map .riv.tr{stroke-width:1.2}
svg.map .twedge{fill:none;stroke:var(--coast);stroke-width:1.4}
svg.map .twfill{fill:var(--water);fill-rule:evenodd;stroke:none}
svg.map .stl{fill:none;stroke:var(--ink-soft);stroke-width:.7;stroke-dasharray:3 3;opacity:.7}
svg.map .stlab{font:italic 12px var(--f-body);fill:var(--ink-soft);paint-order:stroke;stroke:var(--land);stroke-width:4px;stroke-linejoin:round}
svg.map .wlab{font-family:var(--f-head);font-style:italic;fill:var(--river-ink)}
svg.map .lab{font:700 13px var(--f-body);fill:var(--ink);paint-order:stroke;stroke:var(--land);stroke-width:4px;stroke-linejoin:round}
svg.map .lab.sm{font-size:12px;font-weight:400}
svg.map .lab.dim{fill:var(--ink-soft);font-weight:400}
svg.map .fleet{fill:none;stroke:var(--sp);stroke-width:2;stroke-dasharray:7 5;opacity:.85}
svg.map .fleetlab{font:italic 12px var(--f-body);fill:var(--ink-soft)}
svg.map .mk{cursor:pointer}
svg.map .mk:focus{outline:none}
svg.map .mk:focus-visible .dot,svg.map .mk:hover .dot{stroke:var(--ink);stroke-width:2.5}
svg.map .mk.sel .dot{stroke:var(--gold);stroke-width:3}
svg.map .dot{stroke:var(--panel);stroke-width:2}
svg.map .sp .dot{fill:var(--sp)} svg.map .fr .dot{fill:var(--fr)} svg.map .en .dot{fill:var(--en)} svg.map .nl .dot{fill:var(--nl)}
svg.map .pw .dot{fill:var(--pw)} svg.map .pw.indep .dot{fill:var(--land);stroke:var(--pw);stroke-width:2.5}
svg.map .gone .dot{opacity:.5}
svg.map .xmark{stroke:var(--ink);stroke-width:2.2;stroke-linecap:round}
svg.map .star{fill:none;stroke:var(--gold);stroke-width:2.5}
svg.map .fall{fill:none;stroke:var(--ink-soft);stroke-width:1.5;stroke-dasharray:2 4;stroke-linecap:round}
svg.map .big{font-family:var(--f-head);font-style:italic;font-size:30px;fill:var(--ink);opacity:.16;letter-spacing:.2em}
svg.map .pin circle{fill:var(--gold);stroke:var(--ink);stroke-width:2}
svg.map .pin .pl{font:700 13px var(--f-body);fill:#1B2A4A;text-anchor:middle;pointer-events:none}
svg.map .pin.sel circle{fill:var(--ink);stroke:var(--gold);stroke-width:3}
svg.map .pin.sel .pl{fill:#FBF8EF}
svg.map .pin.real circle{stroke:var(--en);stroke-width:4}
svg.map .boom{fill:var(--ink);stroke:var(--panel);stroke-width:1.5}
svg.map .scale line{stroke:var(--ink);stroke-width:2}
svg.map .scale text{font:12px var(--f-body);fill:var(--ink)}
.mp-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}
.yr{appearance:none;border:1px solid var(--rule);background:var(--paper);border-radius:4px;padding:6px 12px;font-weight:700;cursor:pointer;font-variant-numeric:tabular-nums}
.yr:hover{background:var(--sel)}
.yr[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.yr.arrow{padding:6px 10px}
.tog{appearance:none;display:inline-flex;align-items:center;gap:8px;border:1px solid var(--ink-soft);background:transparent;border-radius:99px;padding:6px 14px;cursor:pointer;font-weight:700}
.tog:hover{background:var(--sel)}
.tog .bx{width:16px;height:16px;border:2px solid var(--ink-soft);border-radius:3px;display:grid;place-items:center;font-size:12px;line-height:1}
.tog[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.tog[aria-pressed="true"] .bx{border-color:var(--panel)}
.tog[aria-pressed="true"] .bx::after{content:"✓"}
.cap{margin-top:10px;background:var(--well);border-radius:6px;padding:10px 14px;min-height:3.2em}
.cap b{font-variant-numeric:tabular-nums}
.legend{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px;font-size:.9rem;list-style:none;padding:0}
.legend li{display:flex;align-items:center;gap:6px}
.legend .k{width:14px;height:14px;border-radius:50%;border:2px solid var(--panel);box-shadow:0 0 0 1px var(--rule)}
.legend .k.sq{border-radius:2px}
.legend .k.sp{background:var(--sp)} .legend .k.fr{background:var(--fr)} .legend .k.en{background:var(--en)} .legend .k.nl{background:var(--nl)} .legend .k.pw{background:var(--pw)}
.legend .k.ind{background:var(--land);border:2.5px solid var(--pw);box-shadow:none}
.legend .k.x{background:none;border:none;box-shadow:none;font-weight:700;color:var(--ink);display:grid;place-items:center}
.legend .k.boom{background:var(--ink)}
.legend .k.line{width:22px;height:0;border:none;border-top:2px dashed var(--sp);border-radius:0;box-shadow:none}
.legend .k.fall{width:22px;height:0;border:none;border-top:2px dotted var(--ink-soft);border-radius:0;box-shadow:none}
.mp-pop{position:absolute;z-index:2;width:min(300px,calc(100% - 16px));background:var(--panel);border:1px solid var(--rule);border-left:4px solid var(--gold);border-radius:4px;box-shadow:var(--shadow);padding:10px 34px 10px 14px;font-size:.95rem;line-height:1.45}
.mp-pop[hidden]{display:none}
.mp-pop h3{font-family:var(--f-body);font-size:1rem;font-weight:700}
.mp-pop .sub{font-size:.85rem;color:var(--ink-soft)}
.mp-pop p + p{margin-top:4px}
.mp-pop .btn{margin-top:8px}
.mp-pop .x{position:absolute;top:4px;right:4px;appearance:none;border:0;background:transparent;color:var(--ink-soft);font-size:1.3rem;line-height:1;width:28px;height:28px;border-radius:4px;cursor:pointer}
.mp-pop .x:hover{background:var(--sel);color:var(--ink)}
.mp-hint{margin-top:8px;font-size:.88rem;color:var(--ink-soft)}
@media (max-width:620px){ .mp-pop{position:relative;width:auto;box-shadow:none;border-width:1px 0 0 4px;border-radius:0} }
.info{margin-top:10px;border-left:4px solid var(--gold);padding:8px 14px;background:var(--paper);border-radius:0 6px 6px 0;min-height:3em}
.info h3{font-family:var(--f-body);font-size:1rem;font-weight:700}
.info .sub{font-size:.85rem;color:var(--ink-soft)}
.rules{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));margin-top:12px}
.rule{border:1px solid var(--rule);border-top:3px solid var(--gold);border-radius:4px;background:var(--paper);padding:10px 12px}
.rule .t{font-weight:700}
.rule .q{font-family:var(--f-head);font-style:italic;font-size:.95rem;margin:4px 0}
.rule .m{font-size:.88rem;color:var(--ink-soft)}
.sites{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-top:12px}
.site{appearance:none;text-align:left;border:1px solid var(--rule);background:var(--paper);border-radius:4px;padding:8px 12px;cursor:pointer;font-weight:700}
.site:hover{background:var(--sel)}
.site[aria-pressed="true"]{border-color:var(--gold);box-shadow:inset 0 0 0 2px var(--gold)}
.site .mine{display:block;font-size:.8rem;color:var(--gold-ink)}
.scorecard{display:grid;gap:8px;margin-top:12px}
.sc{display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:start;border:1px solid var(--rule);border-radius:4px;padding:10px 12px;background:var(--paper)}
.sc .ic{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:1.05rem}
.sc .ic.ok{background:var(--ok);color:var(--panel)}
.sc .ic.no{background:transparent;border:2.5px solid var(--en);color:var(--en)}
.sc .t{font-weight:700}
.realist{margin:12px 0 0;padding-left:1.2rem}
.realist li{margin:.35rem 0}
`;
const NS = "http://www.w3.org/2000/svg";
function sv(tag, attrs, text){
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  return e;
}
function projector(m){ return (lon, lat) => [(lon - m.lon0) * m.cos * m.k, (m.lat1 - lat) * m.k]; }
function scaleBar(svg, m, miles, x, y){
  const px = miles / 69.0 * m.k;
  const g = sv("g", {class:"scale"});
  g.appendChild(sv("line", {x1:x, y1:y, x2:x + px, y2:y}));
  g.appendChild(sv("line", {x1:x, y1:y - 5, x2:x, y2:y + 5}));
  g.appendChild(sv("line", {x1:x + px, y1:y - 5, x2:x + px, y2:y + 5}));
  g.appendChild(sv("text", {x:x, y:y - 9}, "0"));
  g.appendChild(sv("text", {x:x + px, y:y - 9, "text-anchor":"end"}, miles + " miles"));
  svg.appendChild(g);
}
function marker(P, p, cls, shape){
  const [x, y] = P(p.lon, p.lat);
  const g = sv("g", {class:"mk " + cls, tabindex:"0", role:"button", "aria-label":p.nm});
  g.appendChild(sv("circle", {cx:x, cy:y, r:16, fill:"transparent"}));       // bigger hit area
  if (shape === "sq") g.appendChild(sv("rect", {class:"dot", x:x - 6, y:y - 6, width:12, height:12, rx:2}));
  else g.appendChild(sv("circle", {class:"dot", cx:x, cy:y, r:p.capital ? 8 : 6.5}));
  return {g, x, y};
}
function label(g, x, y, p, text, cls){
  g.appendChild(sv("text", {class:"lab " + (cls || ""), x:x + (p.lx || 8), y:y + (p.ly || 4), "text-anchor":p.a || "start"}, text));
}
function onPick(g, fn){
  g.addEventListener("click", fn);
  g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
}

/* The description of a clicked place pops up on the map, next to the place,
   so students see it without scrolling. On phones it sits right under the map. */
function popper(svg){
  const wrap = svg.parentNode;
  const pop = document.createElement("div");
  pop.className = "mp-pop"; pop.hidden = true; pop.setAttribute("aria-live", "polite");
  wrap.appendChild(pop);
  let at = null, onClose = null;
  function place(){
    if (pop.hidden || !at) return;
    if (getComputedStyle(pop).position !== "absolute") { pop.style.left = pop.style.top = ""; return; }
    const vb = svg.viewBox.baseVal, r = svg.getBoundingClientRect(), k = r.width / vb.width;
    const px = at[0] * k, py = at[1] * k, W = r.width, H = r.height, pw = pop.offsetWidth, ph = pop.offsetHeight, gap = 20;
    let left = px + gap;
    if (left + pw > W - 8) left = px - gap - pw;
    if (left < 8) left = Math.max(8, Math.min(W - pw - 8, px - pw / 2));
    const top = Math.max(8, Math.min(H - ph - 8, py - ph / 2));
    pop.style.left = left + "px"; pop.style.top = top + "px";
  }
  function show(x, y, html, closeFn){
    if (onClose) onClose();          // un-highlight the place shown before; callers highlight the new one after
    at = [x, y]; onClose = closeFn;
    pop.innerHTML = `<button class="x" type="button" aria-label="Close">×</button>` + html;
    pop.hidden = false; place();
    if (pop.scrollIntoView) pop.scrollIntoView({block:"nearest", behavior:"smooth"});
  }
  function hide(){
    if (pop.hidden) return;
    pop.hidden = true; at = null;
    if (onClose) { const f = onClose; onClose = null; f(); }
  }
  pop.addEventListener("click", e => { if (e.target.closest(".x")) hide(); });
  pop.addEventListener("keydown", e => { if (e.key === "Escape") hide(); });
  svg.addEventListener("click", e => { if (!e.target.closest(".mk")) hide(); });
  window.addEventListener("resize", place);
  return {show, hide, el: pop};
}


const CSS_EXTRA = `
svg.map .r-us{fill:color-mix(in srgb, var(--us) 20%, var(--land));stroke:none}
svg.map .r-br{fill:color-mix(in srgb, var(--br) 14%, var(--land));stroke:none}
svg.map .r-sp{fill:color-mix(in srgb, var(--sp) 16%, var(--land));stroke:none}
svg.map .border{fill:none;stroke:var(--ink-soft);stroke-width:1.1;opacity:.7}
svg.map .big{font-family:var(--f-head);font-style:italic;font-size:22px;fill:var(--ink);opacity:.28;letter-spacing:.14em;text-anchor:middle}
svg.map .rsub{font:italic 14px var(--f-body);fill:var(--ink);opacity:.45;text-anchor:middle}
svg.map .rlab{font:italic 13px var(--f-body);fill:var(--ink-soft);letter-spacing:.08em;text-anchor:middle}
svg.map .wlab{font:italic 12px var(--f-head);fill:var(--river-ink);text-anchor:middle}
svg.map .wlab.big2{font-size:15px;opacity:.8}
svg.map .pdot{fill:var(--ink-soft)}
svg.map .plab{font:12px var(--f-body);fill:var(--ink-soft);paint-order:stroke;stroke:var(--land);stroke-width:3px;stroke-linejoin:round}
svg.map .us .dot{fill:var(--us)} svg.map .br .dot{fill:var(--br)} svg.map .na .dot{fill:var(--na)}
svg.map .mk.seen .dot{stroke:var(--ink)}
svg.map .pre .dot{opacity:.8}
svg.map .old{opacity:.45}
svg.map .nat{fill:var(--na);fill-opacity:.14;stroke:var(--na);stroke-width:1.6;stroke-dasharray:5 4}
svg.map .ces{fill:url(#mp-hatch);stroke:var(--na);stroke-width:2}
svg.map .natlab{font:700 12.5px var(--f-body);fill:var(--na);paint-order:stroke;stroke:var(--land);stroke-width:4px;stroke-linejoin:round;text-anchor:middle}
svg.map .inv{fill:none;stroke:var(--us);stroke-width:2.6;stroke-dasharray:7 5;marker-end:url(#mp-arrow)}
svg.map .invlab{font:700 12.5px var(--f-body);fill:var(--us);paint-order:stroke;stroke:var(--land);stroke-width:4px;stroke-linejoin:round}
svg.map .same{font:700 15px var(--f-body);fill:var(--ink);paint-order:stroke;stroke:var(--land);stroke-width:5px;stroke-linejoin:round;text-anchor:middle}
.legend .k.us{background:var(--us)} .legend .k.br{background:var(--br)} .legend .k.na{background:var(--na)}
.legend .k.rus{background:color-mix(in srgb, var(--us) 20%, var(--land));border-radius:2px}
.legend .k.rbr{background:color-mix(in srgb, var(--br) 14%, var(--land));border-radius:2px}
.legend .k.rsp{background:color-mix(in srgb, var(--sp) 16%, var(--land));border-radius:2px}
.legend .k.nat{background:color-mix(in srgb, var(--na) 18%, var(--land));border:2px dashed var(--na);border-radius:2px;box-shadow:none}
.legend .k.ces{background:repeating-linear-gradient(45deg,var(--na) 0 2px,transparent 2px 5px);border:2px solid var(--na);border-radius:2px;box-shadow:none}
.legend .k.inv{width:22px;height:0;border:none;border-top:3px dashed var(--us);border-radius:0;box-shadow:none}
.tally{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:10px;font-weight:700}
.tally span{display:inline-flex;align-items:center;gap:6px}
.tally .k{width:14px;height:14px;border-radius:50%}
.tally .k.us{background:var(--us)} .tally .k.br{background:var(--br)} .tally .k.na{background:var(--na)}
.mp-count{font-size:.92rem;color:var(--ink-soft);margin-top:6px}
.mp-count b{color:var(--ink)}
`;

const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };
const MIN_SEEN = 8;

function seenSet(){ return new Set(String(st().mSeen || "").split(",").filter(Boolean)); }
function ring(P, pts){ return "M" + pts.map(([lon, lat]) => P(lon, lat).map(v => v.toFixed(1)).join(",")).join("L") + "Z"; }
function line(P, pts){ return "M" + pts.map(([lon, lat]) => P(lon, lat).map(v => v.toFixed(1)).join(",")).join("L"); }

/* the shared base: land, the three powers' lands, lakes */
function base1812(svg, m){
  svg.setAttribute("viewBox", `0 0 ${m.w} ${m.h}`);
  const defs = sv("defs", {});
  const hatch = sv("pattern", {id:"mp-hatch", width:7, height:7, patternUnits:"userSpaceOnUse", patternTransform:"rotate(45)"});
  hatch.appendChild(sv("rect", {width:7, height:7, fill:"var(--na)", "fill-opacity":".12"}));
  hatch.appendChild(sv("line", {x1:0, y1:0, x2:0, y2:7, stroke:"var(--na)", "stroke-width":2.6}));
  defs.appendChild(hatch);
  const mk = sv("marker", {id:"mp-arrow", viewBox:"0 0 10 10", refX:6, refY:5, markerWidth:5, markerHeight:5, orient:"auto-start-reverse"});
  mk.appendChild(sv("path", {d:"M0,0L10,5L0,10Z", fill:"var(--us)"}));
  defs.appendChild(mk);
  svg.appendChild(defs);
  svg.appendChild(sv("path", {class:"land", d:m.land}));
  svg.appendChild(sv("path", {class:"r-us", d:m.us}));
  svg.appendChild(sv("path", {class:"r-br", d:m.ca}));
  svg.appendChild(sv("path", {class:"r-sp", d:m.fl}));
  svg.appendChild(sv("path", {class:"r-sp", d:m.tx}));
  svg.appendChild(sv("path", {class:"lake", d:m.lakes}));
}
function regionLabels(svg, P){
  REGION_LABELS.forEach(r => { const [x, y] = P(r.lon, r.lat); svg.appendChild(sv("text", {class:r.cls, x, y, "text-anchor":r.a || null}, r.t)); });
  PLACE_LABELS.forEach(p => {
    const [x, y] = P(p.lon, p.lat);
    if (p.dot) { svg.appendChild(sv("circle", {class:"pdot", cx:x, cy:y, r:2.6})); svg.appendChild(sv("text", {class:"plab", x:x + p.lx, y:y + p.ly}, p.t)); }
    else svg.appendChild(sv("text", {class:p.cls, x, y, transform:p.rot ? `rotate(${p.rot} ${x} ${y})` : null}, p.t));
  });
}

/* =====================================================================
   Map 1: the war, battle by battle
   ===================================================================== */
function mountBattles(root){
  const m = window.LAB_MAPS.w1812, P = projector(m);
  const svg = root.querySelector("#mp-war"), cap = root.querySelector("#mp-war-cap"), yrs = root.querySelector("#mp-years");
  const tally = root.querySelector("#mp-tally"), count = root.querySelector("#mp-count");
  base1812(svg, m);
  regionLabels(svg, P);
  scaleBar(svg, m, 200, 640, 640);
  const gMarks = sv("g", {}); svg.appendChild(gMarks);
  const pop = popper(svg);
  const seen = seenSet();
  const marks = BATTLES.map(b => {
    const k = marker(P, b, SIDES[b.w].cls + (b.pre ? " pre" : "") + (seen.has(b.id) ? " seen" : ""));
    label(k.g, k.x, k.y, b, b.nm, "sm");
    onPick(k.g, () => open(b.id));
    gMarks.appendChild(k.g);
    return {b, ...k};
  });
  function open(id){
    const k = marks.find(q => q.b.id === id), b = k.b;
    pop.show(k.x, k.y, `<h3>${b.nm}</h3><p class="sub">${b.date} · <b>Won by: ${b.pre ? "the United States (before the war began)" : SIDES[b.w].nm}</b></p><p>${b.txt}</p>`,
      () => k.g.classList.remove("sel"));
    k.g.classList.add("sel");
    const s = seenSet(); if (!s.has(id)) { s.add(id); st().mSeen = [...s].join(","); save(); changed(); k.g.classList.add("seen"); showCount(); }
  }
  function showCount(){
    const n = seenSet().size;
    count.innerHTML = `Battles opened: <b>${n} of ${BATTLES.length}</b>${n < MIN_SEEN ? ` (open at least ${MIN_SEEN})` : ""}`;
  }
  let cur = YEARS.length - 1;
  YEARS.forEach((Y, i) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "yr"; b.dataset.i = i; b.textContent = Y.y;
    b.addEventListener("click", () => draw(i)); yrs.appendChild(b);
  });
  function draw(i){
    cur = i; const y = YEARS[i].y;
    yrs.querySelectorAll(".yr").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === i ? "true" : "false"));
    marks.forEach(k => { k.g.style.display = k.b.y > y ? "none" : ""; k.g.classList.toggle("old", k.b.y < y && i < YEARS.length - 1); });
    if (marks.some(k => k.g.classList.contains("sel") && k.b.y > y)) pop.hide();
    cap.innerHTML = YEARS[i].cap;
    const t = {us:0, br:0, na:0};
    BATTLES.filter(b => !b.pre && b.y <= y).forEach(b => t[b.w]++);
    tally.innerHTML = `<span>Wins so far:</span><span><i class="k us"></i>United States: ${t.us}</span><span><i class="k br"></i>Britain and its allies: ${t.br}</span><span><i class="k na"></i>Red Stick Creeks: ${t.na}</span>`;
  }
  draw(0);
  showCount();
}

/* =====================================================================
   Map 2: before and after
   ===================================================================== */
function mountAfter(root){
  const m = window.LAB_MAPS.w1812, P = projector(m);
  const svg = root.querySelector("#mp-after"), cap = root.querySelector("#mp-after-cap"), yrs = root.querySelector("#mp-when");
  base1812(svg, m);
  const gNat = sv("g", {}); svg.appendChild(gNat);
  const tec = sv("path", {class:"nat", d:ring(P, TECUMSEH)}), cre = sv("path", {class:"nat", d:ring(P, CREEK)}), ces = sv("path", {class:"ces", d:ring(P, CESSION)});
  gNat.append(tec, cre, ces);
  const [tx, ty] = P(-87.9, 41.7), [cx, cy] = P(-85.4, 33.1);
  const tLab = sv("text", {class:"natlab", x:tx, y:ty}), cLab = sv("text", {class:"natlab", x:cx, y:cy});
  gNat.append(tLab, cLab);
  const gInv = sv("g", {}); svg.appendChild(gInv);
  INVADE.forEach(r => gInv.appendChild(sv("path", {class:"inv", d:line(P, r)})));
  const [ix, iy] = P(-80.2, 41.6); gInv.appendChild(sv("text", {class:"invlab", x:ix, y:iy}, "U.S. invasion plans"));
  regionLabels(svg, P);
  const [sx, sy] = P(-78.4, 46.1); const same = sv("text", {class:"same", x:sx, y:sy}, "Border: no change"); svg.appendChild(same);
  AFTER.forEach((Y, i) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "yr"; b.dataset.i = i; b.textContent = i ? "After the war (1815)" : "June 1812";
    b.addEventListener("click", () => draw(i)); yrs.appendChild(b);
  });
  function draw(i){
    yrs.querySelectorAll(".yr").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === i ? "true" : "false"));
    const after = i === 1;
    gInv.style.display = after ? "none" : "";
    same.style.display = after ? "" : "none";
    ces.style.display = after ? "" : "none";
    cre.style.display = after ? "" : "";
    tLab.textContent = after ? "Tecumseh's alliance: broken" : "Tecumseh's alliance (approx.)";
    cLab.textContent = after ? "Taken from the Creeks, 1814" : "Creek Nation (approx.)";
    tec.style.fillOpacity = after ? ".05" : "";
    cap.innerHTML = AFTER[i].cap + (after ? " The striped area is the land Andrew Jackson forced the Creek Nation to give up in the Treaty of Fort Jackson (August 1814): more than 21 million acres, about the size of South Carolina. Creeks who had fought <i>on the American side</i> lost land too. With Tecumseh dead and his alliance broken, settlers poured into the Northwest as well." : "");
  }
  draw(0);
}

/* ---------------- the page ---------------- */
function turn(key, label){
  return `<div class="turn"><label for="mp-${key}">${label}</label><textarea id="mp-${key}" data-key="${key}"></textarea></div>`;
}
function mount(el, ctx){
  if (!document.getElementById("mp-css")) {
    const s = document.createElement("style"); s.id = "mp-css"; s.textContent = CSS + CSS_EXTRA; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The War of 1812 Lab · Station ${ctx.number} · Maps</div>
    <h1>The Map Room</h1>
    <p class="lede">A war can be won on the battlefield, or at the peace table, or not at all. Follow the War of 1812 one year at a time, then compare the map before and after.</p>
    <p class="minidq">Lab question: <b>Who won the War of 1812? Who lost?</b> Map 1 shows who won the battles. Map 2 shows who gained or lost land.</p>
  </div>
  <div class="col">
  <section class="card">
    <header><span class="n">Map 1</span><h2>The war, battle by battle</h2></header>
    <p class="intro">Click a year to watch the war unfold. Each dot is a battle, colored by who won it. Click a dot to find out what happened.</p>
    <div class="mp-bar" id="mp-years" aria-label="Choose a year"></div>
    <p class="cap" id="mp-war-cap" aria-live="polite"></p>
    <div class="tally" id="mp-tally" aria-live="polite"></div>
    <p class="mp-hint">Click or tap a battle on the map to read about it.</p>
    <div class="mp-wrap"><svg class="map" id="mp-war" role="img" aria-label="Map of the War of 1812 in eastern North America, with battles marked"></svg></div>
    <ul class="legend" aria-label="Legend">
      <li><span class="k us"></span>United States won</li>
      <li><span class="k br"></span>Britain and its Native allies won</li>
      <li><span class="k na"></span>Red Stick Creeks won</li>
      <li><span class="k rus"></span>United States</li>
      <li><span class="k rbr"></span>British North America</li>
      <li><span class="k rsp"></span>Spain</li>
    </ul>
    <p class="mp-count" id="mp-count"></p>
    ${turn("m1", "Click 1815 to see the whole war. Count the wins for each side. Did either side win most of the battles? Did either side conquer the other's land? Use the map to explain.")}
  </section>

  <section class="card">
    <header><span class="n">Map 2</span><h2>Before and after</h2></header>
    <p class="intro">Switch between the map in June 1812 and the map after the war. Look carefully at the border with Canada, and then at the Native lands.</p>
    <div class="mp-bar" id="mp-when" aria-label="Choose before or after"></div>
    <p class="cap" id="mp-after-cap" aria-live="polite"></p>
    <div class="mp-wrap"><svg class="map" id="mp-after" role="img" aria-label="Map of eastern North America before and after the War of 1812, with Native lands"></svg></div>
    <ul class="legend" aria-label="Legend">
      <li><span class="k nat"></span>Native lands (approximate)</li>
      <li><span class="k ces"></span>Land taken from the Creeks, 1814 (approximate)</li>
      <li><span class="k inv"></span>U.S. invasion plans, 1812</li>
    </ul>
    ${turn("m2", "Compare the map before and after the war. Whose land changed the most? Explain what happened to it, and who gained it.")}
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Battles: National Park Service, “War of 1812” battle pages (Fort McHenry, River Raisin, Horseshoe Bend); American Battlefield Trust, War of 1812 battle summaries; Encyclopedia of Alabama, “Creek War of 1813–14” and “Battle of Horseshoe Bend”; Library of Congress, “War of 1812.”</li>
        <li>Casualties at New Orleans: National Park Service, Chalmette Battlefield (Jean Lafitte National Historical Park).</li>
        <li>The Treaty of Ghent (December 24, 1814), Article 1: Avalon Project, Yale Law School.</li>
        <li>Treaty of Fort Jackson (August 9, 1814), “more than 21 million acres,” and the Creeks who had fought for the United States losing land: Encyclopedia of Alabama, “Treaty of Fort Jackson.”</li>
        <li>“A mere matter of marching”: Thomas Jefferson to William Duane, August 4, 1812, Founders Online.</li>
        <li>Map shapes: Natural Earth (public domain); lakes © OpenStreetMap contributors. Native lands, the Creek land taken in 1814, and the invasion routes are approximate and drawn for this lab.</li>
      </ul>
    </details>
  </section>

  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  mountBattles(el);
  mountAfter(el);
}

/* ---------- for the hub and the lab report ---------- */
function done(){ return seenSet().size >= MIN_SEEN && LAB.filled("m1") && LAB.filled("m2"); }
function lines(){
  const a = LAB.ans;
  return [
    "Battles opened on Map 1: " + seenSet().size + " of " + BATTLES.length,
    "Map 1, who won the battles and whether anyone conquered land:", a("m1"),
    "Map 2, whose land changed the most:", a("m2")
  ];
}

LAB.stations.maps = {mount, done, lines};
})();
