/* =====================================================================
   The Jamestown Lab · Station 1: The Map Room
   Three maps: who else was in North America, where to build (using the
   Virginia Company's own instructions), and whose land it was.
   Map shapes come from maps-data.js (Natural Earth, public domain).
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

/* ---------------- Map 1: North America ---------------- */
const EMPIRES = {
  sp: {nm:"Spain",           cls:"sp"},
  fr: {nm:"France",          cls:"fr"},
  en: {nm:"England",         cls:"en"},
  nl: {nm:"The Netherlands", cls:"nl"}
};
// end = year it was destroyed or abandoned
const NA_PLACES = [
  {id:"mex", nm:"Mexico City", e:"sp", lon:-99.13, lat:19.43, from:1521, lx:8, ly:4,
   txt:"Capital of New Spain. Spain conquered the Aztec Empire here in 1521."},
  {id:"hav", nm:"Havana", e:"sp", lon:-82.38, lat:23.13, from:1519, lx:-8, ly:-7, a:"end",
   txt:"Spain's main port in the Caribbean. Treasure fleets loaded with silver gathered here before sailing home to Spain."},
  {id:"nm", nm:"New Mexico", e:"sp", lon:-105.94, lat:35.69, from:1598, lx:8, ly:4,
   txt:"Spanish settlements along the Rio Grande began in 1598. Santa Fe became the capital in 1610."},
  {id:"sta", nm:"St. Augustine", e:"sp", lon:-81.31, lat:29.89, from:1565, lx:8, ly:10,
   txt:"Spain built this fort town in 1565 to guard the route its treasure fleets sailed home. It's the oldest city in the United States today."},
  {id:"car", nm:"Fort Caroline", e:"fr", lon:-81.50, lat:30.39, from:1564, end:1565, endWord:"destroyed", lx:8, ly:-8,
   txt:"French Protestants built Fort Caroline in 1564. In 1565 Spanish soldiers from St. Augustine destroyed it and killed most of the French."},
  {id:"roa", nm:"Roanoke", e:"en", lon:-75.70, lat:35.93, from:1585, end:1590, endWord:"abandoned", lx:8, ly:10,
   txt:"England's first try, sent by Sir Walter Raleigh. When supply ships finally returned in 1590, the colony was empty."},
  {id:"pr", nm:"Port Royal", e:"fr", lon:-65.52, lat:44.72, from:1605, lx:8, ly:4,
   txt:"A small French settlement in Acadia, on the Atlantic coast of today's Canada."},
  {id:"jam", nm:"Jamestown", e:"en", lon:-76.78, lat:37.21, from:1607, lx:-9, ly:-6, a:"end", star:true,
   txt:"England's second try in Virginia, founded in May 1607 by the Virginia Company."},
  {id:"pop", nm:"Popham", e:"en", lon:-69.79, lat:43.75, from:1607, end:1608, endWord:"abandoned", lx:8, ly:16,
   txt:"Another English colony started in 1607, in today's Maine. The colonists gave up and sailed home after one winter."},
  {id:"que", nm:"Quebec", e:"fr", lon:-71.21, lat:46.81, from:1608, lx:-8, ly:-6, a:"end",
   txt:"Samuel de Champlain founded Quebec in 1608 as a base for the fur trade."},
  {id:"ply", nm:"Plymouth", e:"en", lon:-70.67, lat:41.96, from:1620, lx:8, ly:4,
   txt:"The Pilgrims landed here in 1620."},
  {id:"nam", nm:"New Amsterdam", e:"nl", lon:-74.01, lat:40.70, from:1624, lx:8, ly:12,
   txt:"Dutch settlers arrived in New Netherland in 1624. New Amsterdam, on Manhattan Island, became its capital."}
];
const YEARS = [
  {y:1565, cap:"Spain has ruled Mexico and the Caribbean for decades. In 1565 it builds St. Augustine and wipes out the French at Fort Caroline."},
  {y:1585, cap:"England's first try: Roanoke. By 1590 it is empty."},
  {y:1607, cap:"England tries again with Jamestown. A second English colony, in Maine, gives up after one winter. Spain has been in the Americas for more than 100 years."},
  {y:1608, cap:"France founds Quebec, far to the north."},
  {y:1620, cap:"The Pilgrims land at Plymouth."},
  {y:1624, cap:"The Dutch settle New Netherland. Now Spain, France, England, and the Netherlands all have colonies in North America."}
];
// approximate route of the Spanish treasure fleets heading home
const FLEET = [[-82.38,23.13],[-81.0,23.85],[-80.1,25.0],[-79.9,26.8],[-80.0,28.6],[-79.4,30.6],[-77.3,32.8],[-73.5,34.6],[-66,36.2],[-54,37.6]];
const STATE_LABELS = [
  {nm:"Michigan", lon:-84.9, lat:43.4}, {nm:"Louisiana", lon:-92.4, lat:31.0}, {nm:"New Jersey", lon:-74.75, lat:39.7, a:"end"},
  {nm:"Delaware", lon:-75.45, lat:38.95, lx:14, ly:6}, {nm:"New York", lon:-75.6, lat:42.85}, {nm:"Virginia", lon:-78.7, lat:37.6}
];

/* ---------------- Map 2: pick the site ---------------- */
const RULES = [
  {id:"far",  t:"Far up the river",  q:"“a hundred miles from the river’s mouth”", m:"Far enough inland that Spanish ships can't take you by surprise."},
  {id:"deep", t:"Deep water",        q:"“as a bark of fifty tons will float”", m:"Deep enough that a ship can come close and unload supplies with ease."},
  {id:"def",  t:"Easy to defend",    q:"“some island that is strong by nature”", m:"A place that is naturally hard for an enemy to attack."},
  {id:"dry",  t:"Healthy ground",    q:"“Neither must you plant in a low or moist place, because it will prove unhealthful.”", m:"Not low, wet, or swampy."}
];
const SITES = [
  {id:"A", lon:-76.008, lat:36.927, lx:-12, ly:4, a:"end", real:"Cape Henry",
   txt:"On the ocean, right at the mouth of the Chesapeake Bay. Any ship can find it easily, including a Spanish one. Native warriors attacked the English landing party here.",
   who:"Where the English first landed, on April 26, 1607. They stayed only a few days."},
  {id:"B", lon:-76.715, lat:37.226, lx:8, ly:-14, real:"Archer's Hope",
   txt:"A point of land on the north bank of the James, a few miles downriver from Site C. It would be easy to defend, but the water near the shore is shallow.",
   who:"The English looked at Archer's Hope and almost built here. George Percy wrote: “If it had not been disliked, because the ship could not ride near the shore, we had settled there.”"},
  {id:"C", lon:-76.778, lat:37.209, lx:-12, ly:18, a:"end", real:"Jamestown Island",
   txt:"Almost an island, joined to the mainland by a narrow strip of land. The water right next to shore is deep. The ground is low, with marshes. No one lives on it, but it's in Paspahegh land.",
   who:"Where the English built James Fort, starting May 14, 1607."},
  {id:"D", lon:-77.433, lat:37.531, lx:12, ly:4, real:"The falls of the James",
   txt:"Where waterfalls block the river, about 74 miles farther upstream than Site C. High ground. Ships can't sail past the falls. A Powhatan town sits right here.",
   who:"The English didn't explore this far until a week after they started building at Jamestown."}
];
// how the real site (C) did on each rule
const SCORE = [
  {id:"far",  ok:false, why:"Broke it. Jamestown is about 60 miles up from the mouth of the Chesapeake Bay, well short of 100."},
  {id:"deep", ok:true,  why:"Followed it. George Percy wrote that the ships could be “moored to the Trees in six fathom water.” (Six fathoms is 36 feet deep.)"},
  {id:"def",  ok:true,  why:"Followed it. Jamestown was almost an island, with only a narrow neck of land to guard."},
  {id:"dry",  ok:false, why:"Broke it. The island was low and marshy, and the river water next to it was salty."}
];

/* ---------------- Map 3: whose land? ---------------- */
// Powhatan towns: approximate locations. Most appear on John Smith's 1612 map of Virginia.
const TOWNS = [
  {nm:"Werowocomoco", lon:-76.649, lat:37.412, lx:8, ly:-6, capital:true,
   txt:"Powhatan's capital in 1607. John Smith was brought here as a prisoner in the winter of 1607–1608."},
  {nm:"Powhatan", lon:-77.40, lat:37.515, lx:8, ly:12,
   txt:"The town at the falls of the James, near today's Richmond. The paramount chief was known by this town's name."},
  {nm:"Paspahegh", lon:-76.86, lat:37.255, lx:8, ly:-7,
   txt:"Jamestown's nearest neighbors: the fort was built on their land. After years of fighting with the English, the Paspahegh had left their towns along the river by 1611."},
  {nm:"Kecoughtan", lon:-76.345, lat:37.03, lx:-8, ly:-6, a:"end",
   txt:"At the mouth of the James. In 1610 the English drove the Kecoughtan out and took over their town and cornfields."},
  {nm:"Quiyoughcohannock", lon:-76.74, lat:37.148, lx:8, ly:12,
   txt:"Across the river from Jamestown. Their leader welcomed the English, though others in the tribe stayed wary."},
  {nm:"Weyanoke", lon:-77.06, lat:37.302, lx:8, ly:5,
   txt:"A Powhatan town along the upper James."},
  {nm:"Appamattuck", lon:-77.30, lat:37.30, lx:-8, ly:12, a:"end",
   txt:"At the mouth of the Appomattox River. One of the six groups Powhatan inherited before he built his larger chiefdom."},
  {nm:"Arrohateck", lon:-77.33, lat:37.425, lx:8, ly:4,
   txt:"On the James below the falls. One of the six groups Powhatan inherited."},
  {nm:"Pamunkey", lon:-76.93, lat:37.585, lx:8, ly:-5,
   txt:"The largest group, led by Powhatan's brother Opechancanough. One of the six groups Powhatan inherited."},
  {nm:"Mattaponi", lon:-76.99, lat:37.69, lx:8, ly:4,
   txt:"Along the Mattaponi River. One of the six groups Powhatan inherited."},
  {nm:"Youghtanund", lon:-77.16, lat:37.705, lx:-8, ly:-6, a:"end",
   txt:"On the upper Pamunkey River. One of the six groups Powhatan inherited."},
  {nm:"Chiskiack", lon:-76.59, lat:37.275, lx:8, ly:4,
   txt:"On the south shore of the York River."},
  {nm:"Warraskoyack", lon:-76.63, lat:36.985, lx:8, ly:4,
   txt:"John Smith traded with them for corn. In 1610 the English attacked them, burning homes and fields."},
  {nm:"Nansemond", lon:-76.50, lat:36.865, lx:8, ly:4,
   txt:"A Powhatan group south of the James."},
  {nm:"Chickahominy", lon:-77.00, lat:37.41, lx:8, ly:4, indep:true,
   txt:"Not part of Powhatan's chiefdom. The Chickahominy governed themselves, and they traded corn to the English."}
];
const ENGLISH = [
  {nm:"Jamestown", yr:"1607", lon:-76.778, lat:37.209, lx:-9, ly:14, a:"end",
   txt:"The first settlement and the capital."},
  {nm:"Elizabeth City", yr:"1610", lon:-76.33, lat:37.018, lx:8, ly:12,
   txt:"Built on the Kecoughtan town and fields after the English drove the Kecoughtan out."},
  {nm:"Henricus", yr:"1611", lon:-77.362, lat:37.374, lx:-9, ly:-6, a:"end",
   txt:"A fortified town far up the James, near the falls."},
  {nm:"Bermuda Hundred", yr:"1613", lon:-77.276, lat:37.341, lx:-9, ly:4, a:"end",
   txt:"Where the Appomattox River meets the James."},
  {nm:"Berkeley Hundred", yr:"1619", lon:-77.179, lat:37.322, lx:4, ly:-10,
   txt:"A plantation whose settlers arrived in December 1619."},
  {nm:"Flowerdew Hundred", yr:"by 1620", lon:-77.12, lat:37.281, lx:0, ly:16, a:"middle",
   txt:"A plantation on the south side of the James."},
  {nm:"Smith's Hundred", yr:"by 1620", lon:-76.92, lat:37.262, lx:0, ly:16, a:"middle",
   txt:"A large plantation near where the Chickahominy River meets the James."},
  {nm:"Martin's Hundred", yr:"by 1620", lon:-76.645, lat:37.207, lx:8, ly:14,
   txt:"A large plantation downriver from Jamestown, with a small town called Wolstenholme Towne."},
  {nm:"Falling Creek", yr:"by 1620", lon:-77.432, lat:37.437, lx:-9, ly:4, a:"end",
   txt:"Where the colony was building its first ironworks."}
];
const ATTACK = {
  "Martin's Hundred": "About 73 people were killed here, and Wolstenholme Towne was left with only two houses and part of a church.",
  "Henricus":         "Attacked. The English abandoned it afterward.",
  "Falling Creek":    "Attacked. The ironworks was abandoned afterward.",
  "Smith's Hundred":  "Attacked. The English abandoned it afterward.",
  "Jamestown":        "Warned the night before. A Powhatan youth living with colonist Richard Pace told him about the attack, and Pace rowed across the river to Jamestown so it could get ready."
};
const FALL_LINE = [[-77.40,37.10],[-77.402,37.23],[-77.42,37.40],[-77.44,37.54],[-77.45,37.75],[-77.46,38.12]];
const WATER = [
  {t:"Chesapeake Bay", lon:-76.17, lat:37.47, s:15},
  {t:"Atlantic Ocean", lon:-75.83, lat:36.80, s:15},
  {t:"James River", lon:-76.60, lat:37.095, s:12},
  {t:"York River", lon:-76.60, lat:37.345, s:12},
  {t:"Pamunkey R.", lon:-77.28, lat:37.79, s:11},
  {t:"Mattaponi R.", lon:-77.07, lat:37.86, s:11},
  {t:"Chickahominy R.", lon:-77.17, lat:37.555, s:11},
  {t:"Appomattox R.", lon:-77.49, lat:37.185, s:11},
  {t:"Rappahannock River", lon:-76.62, lat:37.78, s:12},
  {t:"Potomac River", lon:-76.55, lat:38.07, s:12}
];

/* ---------------- station styles ---------------- */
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

/* ---------------- helpers ---------------- */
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
function projector(m){ return (lon, lat) => [(lon - m.lon0) * m.cos * m.k, (m.lat1 - lat) * m.k]; }
function base(svg, m, opts){
  svg.setAttribute("viewBox", `0 0 ${m.w} ${m.h}`);
  svg.appendChild(sv("path", {class:"land", d:m.land}));
  if (m.lakes) svg.appendChild(sv("path", {class:"lake", d:m.lakes}));
  if (m.tracedWater) {
    // rivers traced from the Army Corps map: draw their banks only over land, then fill them,
    // so they join the coastline without stray lines across the river mouths
    const id = "clip-" + svg.id, defs = sv("defs", {}), cp = sv("clipPath", {id});
    cp.appendChild(sv("path", {d:m.land})); defs.appendChild(cp); svg.appendChild(defs);
    svg.appendChild(sv("path", {class:"twedge", d:m.tracedWater, "clip-path":"url(#" + id + ")"}));
    svg.appendChild(sv("path", {class:"twfill", d:m.tracedWater}));
  }
  if (opts && opts.states) { const g = sv("path", {class:"stl", d:m.states}); svg.appendChild(g); opts.states.el = g; }
  svg.appendChild(sv("path", {class:"riv" + (opts && opts.na ? " na" : ""), d:m.rivers}));
  if (m.approx) svg.appendChild(sv("path", {class:"riv", d:m.approx}));
  if (m.traced) svg.appendChild(sv("path", {class:"riv tr", d:m.traced}));
}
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

/* =====================================================================
   Map 1: who else was here?
   ===================================================================== */
function mountNA(root){
  const m = window.LAB_MAPS.na, P = projector(m);
  const svg = root.querySelector("#mp-na"), cap = root.querySelector("#mp-na-cap");
  const yrs = root.querySelector("#mp-years"), stBtn = root.querySelector("#mp-states");
  const states = {};
  base(svg, m, {states, na:true});
  // today's states (off by default)
  const stl = sv("g", {});
  STATE_LABELS.forEach(s => { const [x, y] = P(s.lon, s.lat); stl.appendChild(sv("text", {class:"stlab", x:x + (s.lx || 0), y:y + (s.ly || 0), "text-anchor":s.a || "middle"}, s.nm)); });
  svg.appendChild(stl);
  // treasure fleet route
  svg.appendChild(sv("polyline", {class:"fleet", points:FLEET.map(c => P(c[0], c[1]).join(",")).join(" ")}));
  const [fx, fy] = P(-71.5, 33.6);
  svg.appendChild(sv("text", {class:"fleetlab", x:fx, y:fy}, "Spanish treasure fleets sailed home this way"));
  scaleBar(svg, m, 500, 24, m.h - 24);
  // places
  const marks = NA_PLACES.map(p => {
    const mk = marker(P, p, EMPIRES[p.e].cls);
    if (p.star) mk.g.appendChild(sv("circle", {class:"star", cx:mk.x, cy:mk.y, r:12}));
    const x1 = sv("g", {});
    x1.appendChild(sv("line", {class:"xmark", x1:mk.x - 7, y1:mk.y - 7, x2:mk.x + 7, y2:mk.y + 7}));
    x1.appendChild(sv("line", {class:"xmark", x1:mk.x - 7, y1:mk.y + 7, x2:mk.x + 7, y2:mk.y - 7}));
    mk.g.appendChild(x1);
    const lab = sv("text", {class:"lab", x:mk.x + (p.lx || 8), y:mk.y + (p.ly || 4), "text-anchor":p.a || "start"}, p.nm);
    mk.g.appendChild(lab);
    svg.appendChild(mk.g);
    onPick(mk.g, () => select(p.id));
    return {p, ...mk, x1, lab};
  });
  const pop = popper(svg);
  let sel = null;
  function select(id){
    const p = NA_PLACES.find(q => q.id === id), k = marks.find(q => q.p.id === id);
    pop.show(k.x, k.y, `<h3>${p.nm}</h3><p class="sub">${EMPIRES[p.e].nm} · founded ${p.from}${p.end ? " · " + p.endWord + " " + p.end : ""}</p><p>${p.txt}</p>`,
      () => { sel = null; marks.forEach(q => q.g.classList.remove("sel")); });
    sel = id;
    marks.forEach(q => q.g.classList.toggle("sel", q.p.id === id));
  }
  let cur = st().mYear != null ? st().mYear : 0;
  yrs.innerHTML = `<button class="yr arrow" type="button" data-step="-1" aria-label="Earlier year">◂</button>` +
    YEARS.map((Y, i) => `<button class="yr" type="button" data-i="${i}" aria-pressed="false">${Y.y}</button>`).join("") +
    `<button class="yr arrow" type="button" data-step="1" aria-label="Later year">▸</button>`;
  yrs.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.i != null) cur = +b.dataset.i;
    else cur = Math.max(0, Math.min(YEARS.length - 1, cur + (+b.dataset.step)));
    st().mYear = cur; save(); draw();
  });
  function draw(){
    const y = YEARS[cur].y;
    yrs.querySelectorAll("[data-i]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === cur ? "true" : "false"));
    yrs.querySelector('[data-step="-1"]').disabled = cur === 0;
    yrs.querySelector('[data-step="1"]').disabled = cur === YEARS.length - 1;
    marks.forEach(k => {
      const show = k.p.from <= y, gone = k.p.end && y > k.p.end;
      k.g.style.display = show ? "" : "none";
      k.g.classList.toggle("gone", !!gone);
      k.x1.style.display = gone ? "" : "none";
      k.lab.textContent = k.p.nm + (gone ? ` (${k.p.endWord} ${k.p.end})` : "");
    });
    cap.innerHTML = `<b>${y}.</b> ${YEARS[cur].cap}`;
    if (sel && NA_PLACES.find(q => q.id === sel).from > y) pop.hide();
  }
  function setStates(on){
    stBtn.setAttribute("aria-pressed", on ? "true" : "false");
    states.el.style.display = on ? "" : "none"; stl.style.display = on ? "" : "none";
  }
  stBtn.addEventListener("click", () => { const on = stBtn.getAttribute("aria-pressed") !== "true"; st().mStates = on; save(); setStates(on); });
  setStates(!!st().mStates);
  draw();
}

/* =====================================================================
   Virginia base (shared by maps 2 and 3)
   ===================================================================== */
function vaBase(svg, withFall){
  const m = window.LAB_MAPS.va, P = projector(m);
  base(svg, m);
  WATER.forEach(w => { const [x, y] = P(w.lon, w.lat); svg.appendChild(sv("text", {class:"wlab", x, y, "font-size":w.s, "text-anchor":"middle"}, w.t)); });
  if (withFall) {
    svg.appendChild(sv("polyline", {class:"fall", points:FALL_LINE.map(c => P(c[0], c[1]).join(",")).join(" ")}));
    const [x, y] = P(-77.445, 38.085);
    const t = sv("text", {class:"lab sm dim", x:x + 6, y, "text-anchor":"start"}); t.textContent = "Fall line: waterfalls stop ships";
    svg.appendChild(t);
  }
  scaleBar(svg, m, 20, 24, m.h - 24);
  return {m, P};
}

/* =====================================================================
   Map 2: pick the site
   ===================================================================== */
function mountPick(root){
  const svg = root.querySelector("#mp-va1");
  const {P} = vaBase(svg, true);
  const today = [["Richmond today", -77.43, 37.60, "middle"], ["Norfolk today", -76.28, 36.82, "start"]];
  today.forEach(t => { const [x, y] = P(t[1], t[2]); svg.appendChild(sv("text", {class:"lab sm dim", x, y, "text-anchor":t[3], "font-style":"italic"}, t[0])); });
  const btns = root.querySelector("#mp-sites");
  const after = root.querySelector("#mp-after"), revealBtn = root.querySelector("#mp-reveal");
  const pop = popper(svg);
  const reveal = root.querySelector("#mp-revealed");
  root.querySelector("#mp-rules").innerHTML = RULES.map((r, i) =>
    `<div class="rule"><div class="t">Rule ${i + 1}: ${r.t}</div><div class="q">${r.q}</div><div class="m">${r.m}</div></div>`).join("");
  const pins = SITES.map(s => {
    const [x, y] = P(s.lon, s.lat);
    const g = sv("g", {class:"pin mk", tabindex:"0", role:"button", "aria-label":"Site " + s.id});
    g.appendChild(sv("circle", {cx:x, cy:y, r:11}));
    g.appendChild(sv("text", {class:"pl", x, y:y + 4.5}, s.id));
    const real = sv("text", {class:"lab", x:x + s.lx, y:y + s.ly, "text-anchor":s.a || "start"}, s.real);
    real.style.display = "none";
    g.appendChild(real);
    svg.appendChild(g);
    onPick(g, () => look(s.id));
    return {s, g, real, x, y};
  });
  btns.innerHTML = SITES.map(s => `<button class="site" type="button" data-s="${s.id}" aria-pressed="false">Site ${s.id}<span class="mine"></span></button>`).join("");
  btns.addEventListener("click", e => { const b = e.target.closest("[data-s]"); if (b) look(b.dataset.s); });
  let viewing = null;
  function look(id){
    const s = SITES.find(q => q.id === id), k = pins.find(q => q.s.id === id), shown = !!st().mRevealed, pick = st().mPick;
    const action = !pick ? `<button class="btn primary" type="button" data-pick="${id}">I'd build at Site ${id}</button>`
      : pick === id && !shown ? `<p class="sub" style="margin-top:6px"><b>Your pick.</b> Answer the question below the map.</p>` : "";
    pop.show(k.x, k.y, `<h3>Site ${s.id}${shown ? ": " + s.real : ""}</h3><p>${s.txt}</p>${shown ? `<p class="sub" style="margin-top:6px">${s.who}</p>` : ""}${action}`,
      () => { viewing = null; pins.forEach(q => q.g.classList.remove("sel")); btns.querySelectorAll("[data-s]").forEach(b => b.setAttribute("aria-pressed", "false")); });
    viewing = id;
    pins.forEach(q => q.g.classList.toggle("sel", q.s.id === id));
    btns.querySelectorAll("[data-s]").forEach(b => b.setAttribute("aria-pressed", b.dataset.s === id ? "true" : "false"));
  }
  pop.el.addEventListener("click", e => {
    const b = e.target.closest("[data-pick]"); if (!b) return;
    st().mPick = b.dataset.pick; save(); changed(); sync(); look(b.dataset.pick);
  });
  revealBtn.addEventListener("click", () => { st().mRevealed = true; save(); changed(); pop.hide(); sync(); });
  function sync(){
    const pick = st().mPick, shown = !!st().mRevealed;
    btns.querySelectorAll("[data-s]").forEach(b => { b.querySelector(".mine").textContent = b.dataset.s === pick ? "your pick" : ""; });
    after.hidden = !pick;
    revealBtn.hidden = shown;
    reveal.hidden = !shown;
    pins.forEach(k => { k.real.style.display = shown ? "" : "none"; k.g.classList.toggle("real", shown && k.s.id === "C"); });
    if (shown) {
      root.querySelector("#mp-score").innerHTML = SCORE.map((r, i) => {
        const rule = RULES.find(q => q.id === r.id);
        return `<div class="sc"><span class="ic ${r.ok ? "ok" : "no"}" aria-hidden="true">${r.ok ? "✓" : "✗"}</span><div><span class="t">Rule ${i + 1}: ${rule.t}</span><br>${r.why}</div></div>`;
      }).join("");
      root.querySelector("#mp-yourpick").innerHTML = pick === "C" ? "You picked the same site the English did." :
        `You picked Site ${pick}, ${SITES.find(s => s.id === pick).real}. The English built at Site C.`;
    }
  }
  sync();
}

/* =====================================================================
   Map 3: whose land?
   ===================================================================== */
function mountLand(root){
  const svg = root.querySelector("#mp-va2");
  const {m, P} = vaBase(svg, true);
  // Tsenacomoco and Monacan labels
  let [x, y] = P(-76.98, 37.985); svg.appendChild(sv("text", {class:"big", x, y, "text-anchor":"middle"}, "TSENACOMOCO"));
  [x, y] = P(-77.62, 37.86);
  svg.appendChild(sv("text", {class:"lab sm dim", x:x + 6, y, "font-style":"italic"}, "Monacan"));
  svg.appendChild(sv("text", {class:"lab sm dim", x:x + 6, y:y + 15, "font-style":"italic"}, "land"));
  const layers = {pw: sv("g", {}), en: sv("g", {}), at: sv("g", {})};
  TOWNS.forEach(t => {
    const mk = marker(P, t, "pw" + (t.indep ? " indep" : ""));
    label(mk.g, mk.x, mk.y, t, t.nm, "sm");
    layers.pw.appendChild(mk.g);
    onPick(mk.g, () => show(t.nm, (t.indep ? "Independent Algonquian people" : t.capital ? "Powhatan's capital" : "Powhatan town") + " · location approximate", t.txt, mk));
  });
  ENGLISH.forEach(e => {
    const mk = marker(P, e, "en", "sq");
    label(mk.g, mk.x, mk.y, e, e.nm, "sm");
    layers.en.appendChild(mk.g);
    onPick(mk.g, () => show(e.nm, "English settlement · " + e.yr + (layers.at.style.display !== "none" && ATTACK[e.nm] ? " · 1622: " + (e.nm === "Jamestown" ? "warned in time" : "attacked") : ""),
      e.txt + (layers.at.style.display !== "none" && ATTACK[e.nm] ? " <b>March 22, 1622:</b> " + ATTACK[e.nm] : ""), mk));
  });
  Object.keys(ATTACK).forEach(nm => {
    if (nm === "Jamestown") return;
    const e = ENGLISH.find(q => q.nm === nm); const [x, y] = P(e.lon, e.lat);
    const pts = []; for (let i = 0; i < 16; i++) { const r = i % 2 ? 6 : 14, a = Math.PI * i / 8; pts.push((x + r * Math.cos(a)).toFixed(1) + "," + (y + r * Math.sin(a)).toFixed(1)); }
    const b = sv("polygon", {class:"boom", points:pts.join(" ")});
    b.style.pointerEvents = "none";
    layers.at.appendChild(b);
  });
  // attack layer sits under the English markers so those stay clickable
  svg.appendChild(layers.pw); svg.appendChild(layers.at); svg.appendChild(layers.en);
  const bar = root.querySelector("#mp-layers"), note = root.querySelector("#mp-atnote");
  const L = st().mLayers || (st().mLayers = {pw:true, en:false, at:false});
  function apply(){
    ["pw", "en", "at"].forEach(k => {
      layers[k].style.display = L[k] ? "" : "none";
      bar.querySelector(`[data-l="${k}"]`).setAttribute("aria-pressed", L[k] ? "true" : "false");
    });
    note.hidden = !L.at;
  }
  bar.addEventListener("click", e => {
    const b = e.target.closest("[data-l]"); if (!b) return;
    const k = b.dataset.l; L[k] = !L[k];
    if (k === "at" && L.at) { L.en = true; st().mSawAttack = true; }
    if (L.en) st().mSawEnglish = true;
    save(); changed(); apply(); pop.hide();
  });
  const pop = popper(svg);
  function show(title, sub, text, mk){
    pop.show(mk.x, mk.y, `<h3>${title}</h3><p class="sub">${sub}</p><p>${text}</p>`, () => mk.g.classList.remove("sel"));
    mk.g.classList.add("sel");
  }
  apply();
}

/* =====================================================================
   The station page
   ===================================================================== */
function mount(el, ctx){
  if (!document.getElementById("mp-css")) {
    const s = document.createElement("style"); s.id = "mp-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The Jamestown Lab · Station ${ctx.number} · Maps</div>
    <h1>The Map Room</h1>
    <p class="lede">Maps show where things happened. Read closely, and they can also show <i>why</i>. Work through the three maps in order. Click or tap anything on a map to learn more about it.</p>
    <p class="minidq">Lab question: <b>Jamestown almost died. Why, and what saved it?</b> This station is mostly about <b>why it almost died</b>: where the English built, and whose land they built on.</p>
  </div>
  <div class="col">

  <section class="card">
    <header><span class="n">Map 1 of 3 · 1565–1624</span><h2>Who else was here?</h2></header>
    <p class="intro">England was late to North America. Step through the years to see who was already here, and who came next.</p>
    <div class="mp-bar" id="mp-years" role="group" aria-label="Choose a year"></div>
    <div class="cap" id="mp-na-cap" aria-live="polite"></div>
    <p class="mp-hint">Click or tap a place on the map to read about it.</p>
    <div class="mp-wrap"><svg class="map" id="mp-na" role="img" aria-label="Map of North America showing European settlements by year"></svg></div>
    <ul class="legend">
      <li><span class="k sp"></span>Spain</li><li><span class="k fr"></span>France</li><li><span class="k en"></span>England</li><li><span class="k nl"></span>The Netherlands</li>
      <li><span class="k x">✕</span>destroyed or abandoned</li><li><span class="k line"></span>Spanish treasure fleet route (approximate)</li>
    </ul>
    <div class="mp-bar"><button class="tog" type="button" id="mp-states" aria-pressed="false"><span class="bx"></span>Show today's states</button></div>
    <div class="turn">
      <label for="mp-m1">Why did the English have good reason to fear a Spanish attack? Use two things you see on the map.</label>
      <textarea id="mp-m1" data-key="m1"></textarea>
    </div>
  </section>

  <section class="card">
    <header><span class="n">Map 2 of 3 · May 1607</span><h2>Pick the site</h2></header>
    <p class="intro">The English landed at the mouth of the Chesapeake Bay in late April 1607 and spent about two weeks exploring the James River. Before they left England, the Virginia Company had given them written instructions about where to build. Here are four of the rules.</p>
    <div class="rules" id="mp-rules"></div>
    <p style="margin-top:14px">Now look at four places along the river. Click each one to read about it, then choose where <i>you</i> would build.</p>
    <div class="mp-wrap"><svg class="map" id="mp-va1" role="img" aria-label="Map of the Chesapeake Bay and James River with four possible sites, A through D"></svg></div>
    <div class="sites" id="mp-sites" role="group" aria-label="Sites"></div>
    <div id="mp-after" hidden>
      <div class="turn">
        <label for="mp-m2">Which rules does your site follow? Which does it break?</label>
        <textarea id="mp-m2" data-key="m2"></textarea>
      </div>
      <div class="row" style="margin-top:12px"><button class="btn primary" type="button" id="mp-reveal">See where the English built</button></div>
      <div id="mp-revealed" hidden>
        <p style="margin-top:14px"><b id="mp-yourpick"></b> Here's how Jamestown did on the Company's rules:</p>
        <div class="scorecard" id="mp-score"></div>
        <p class="tip">The names of all four sites are now on the map. Click each one again to find out what happened there.</p>
        <div class="turn">
          <label for="mp-m3">The English followed two rules and broke two. Which broken rule do you think cost the most lives? Explain. (If you've done the Data Lab, use it.)</label>
          <textarea id="mp-m3" data-key="m3"></textarea>
        </div>
      </div>
    </div>
  </section>

  <section class="card">
    <header><span class="n">Map 3 of 3 · 1607–1622</span><h2>Whose land?</h2></header>
    <p class="intro">Jamestown was built in the middle of <b>Tsenacomoco</b>, the land of about 30 Algonquian-speaking groups led by the paramount chief Powhatan. Turn the layers on one at a time.</p>
    <div class="mp-bar" id="mp-layers" role="group" aria-label="Map layers">
      <button class="tog" type="button" data-l="pw" aria-pressed="true"><span class="bx"></span>Powhatan towns, 1607</button>
      <button class="tog" type="button" data-l="en" aria-pressed="false"><span class="bx"></span>English settlements by 1620</button>
      <button class="tog" type="button" data-l="at" aria-pressed="false"><span class="bx"></span>The attack of March 22, 1622</button>
    </div>
    <p class="mp-hint">Click or tap a town or settlement on the map to read about it.</p>
    <div class="mp-wrap"><svg class="map" id="mp-va2" role="img" aria-label="Map of Tsenacomoco showing Powhatan towns, English settlements, and the 1622 attack"></svg></div>
    <ul class="legend">
      <li><span class="k pw"></span>Powhatan town</li><li><span class="k ind"></span>independent people</li>
      <li><span class="k en sq"></span>English settlement</li><li><span class="k boom"></span>attacked in 1622</li><li><span class="k fall"></span>fall line</li>
    </ul>
    <p class="cap" id="mp-atnote" hidden><b>March 22, 1622.</b> Powhatan died in 1618. His brother Opechancanough, the new paramount chief, led attacks on at least 31 English settlements along the James in a single morning. About 347 colonists were killed, between a quarter and a third of everyone in the colony.</p>
    <span class="when">Powhatan town locations are approximate. Most appear on John Smith's 1612 map of Virginia.</span>
    <div class="turn">
      <label for="mp-m4">Turn on the first two layers. Where did the English build by 1620, and whose land was it? By then tobacco was booming. Why would tobacco make the English want more land?</label>
      <textarea id="mp-m4" data-key="m4"></textarea>
    </div>
    <div class="turn">
      <label for="mp-m5">Now turn on the 1622 layer. Use the map to explain one reason the English and the Powhatans struggled to get along.</label>
      <textarea id="mp-m5" data-key="m5"></textarea>
    </div>
  </section>

  <section class="card foot">
    <header><span class="n">Save your work</span><h2>Copy your Map Room answers</h2></header>
    <p class="muted" style="font-size:.92rem">Your answers also go into your Lab Report automatically. Copy them here only if Mr. Sam asks you to turn in this station by itself.</p>
    <div class="idrow">
      <div class="turn" style="margin:0"><label for="mp-name">Your name</label><input type="text" id="mp-name" data-key="name" autocomplete="name"></div>
      <div class="turn" style="margin:0"><label for="mp-period">Class period</label><input type="text" id="mp-period" data-key="period" inputmode="numeric"></div>
    </div>
    <div class="row"><button class="btn primary" type="button" id="mp-copy">Copy my Map Room answers</button><a class="btn" href="#">Back to the lab</a><span class="status" id="mp-copystatus" aria-live="polite"></span></div>
    <textarea id="mp-out" class="out" readonly aria-label="Your Map Room answers, ready to paste" hidden></textarea>
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Coastlines, lakes, and today's state lines: Natural Earth (public domain), simplified.</li>
        <li>Rivers along the James and lower York, including the upper James, Appomattox, and lower Chickahominy: traced from the U.S. Army Corps of Engineers (Norfolk District) map "James River Middle Reach" (2004). Other rivers are from Natural Earth, except the upper Chickahominy and upper Mattaponi, which are drawn by hand and simplified.</li>
        <li>The Company's rules: "Instructions given by way of advice," Virginia Company of London, 1606 (National Humanities Center text).</li>
        <li>George Percy on Archer's Hope and on the ships "moored to the Trees": Percy, "Observations" (1607), in the National Park Service's Jamestown source book. Spelling modernized in the Archer's Hope quote.</li>
        <li>Distances up the James; the Paspahegh, Quiyoughcohannock, and Warraskoyack; the salty water at Jamestown: National Park Service, Captain John Smith Chesapeake Trail, Lower James River guide.</li>
        <li>Tsenacomoco and the six groups Powhatan inherited: Encyclopedia Virginia, using Helen C. Rountree's map of the Powhatan paramount chiefdom.</li>
        <li>Werowocomoco and Henricus locations, and the 1622 attack: Wikipedia, "Werowocomoco," "Henricus," and "Indian massacre of 1622."</li>
      </ul>
    </details>
  </section>
  </div>`;

  mountNA(el); mountPick(el); mountLand(el);

  el.querySelector("#mp-copy").addEventListener("click", () => {
    const out = el.querySelector("#mp-out"); out.hidden = false;
    const txt = LAB.header("THE JAMESTOWN LAB: Map Room").concat(lines()).join("\n");
    const blanks = ["m1","m2","m3","m4","m5","name"].filter(k => !LAB.filled(k)).length;
    LAB.copy(txt, el.querySelector("#mp-copystatus"), out,
      blanks ? `Copied. Heads up: ${blanks} answer${blanks > 1 ? "s are" : " is"} still blank.` : "Copied! Now paste it into Canvas.");
  });
}

/* ---------- for the hub and the lab report ---------- */
function done(){
  const s = st();
  return !!s.mPick && !!s.mRevealed && ["m1","m2","m3","m4","m5"].every(k => LAB.filled(k));
}
function lines(){
  const s = st(), a = LAB.ans;
  const pick = s.mPick ? "Site " + s.mPick + " (" + SITES.find(q => q.id === s.mPick).real + ")" : "(not picked yet)";
  return [
    "MAP 1. Who else was here?",
    "Why fear a Spanish attack?", a("m1"), "",
    "MAP 2. Pick the site",
    "My site: " + pick,
    "Rules it follows and breaks:", a("m2"),
    "Which broken rule cost the most lives?", a("m3"), "",
    "MAP 3. Whose land?",
    "Where the English built by 1620, and why tobacco pushed them:", a("m4"),
    "Why the English and Powhatans struggled to get along:", a("m5")
  ];
}

LAB.stations.maps = {mount, done, lines};
})();
