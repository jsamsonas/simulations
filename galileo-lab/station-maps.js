/* =====================================================================
   The Galileo Lab · Station 1: The Map Room
   Map 1: Galileo's Italy, step by step through his life, with the states
   of about 1632 shaded (approximate borders, pieced together from modern
   provinces). Map 2: Europe, 1610–1638: where the new astronomy was
   happening, and the war that was going on when the Dialogue came out.
   Map shapes come from maps-data.js (Natural Earth, public domain).
   ===================================================================== */
window.LAB = window.LAB || {};
LAB.stations = LAB.stations || {};
(function(){
"use strict";

/* ---------------- Map 1: Galileo's Italy ---------------- */
const STATES = {
  venice:  {nm:"The Republic of Venice", cls:"ve", lon:12.35, lat:46.12,
    txt:"Venice was a rich trading republic, ruled by its own nobles, not by a king or the pope. It was proud of its independence. In 1606, when Pope Paul V placed Venice under an interdict (a ban on church services) in a quarrel over the Church's rights, Venice refused to give in and threw out the Jesuits. Its government also kept a close watch on the Inquisition inside its lands. Galileo taught at its university in Padua for 18 years.",
    sub:"Ruled by: an elected Doge and a council of nobles"},
  tuscany: {nm:"The Grand Duchy of Tuscany", cls:"tu", lon:10.95, lat:42.98,
    txt:"Tuscany was ruled by the Medici family, the Grand Dukes, from their capital, Florence. The Medici had given the Church two popes in the 1500s, and they stayed close allies of Rome. In 1610 Galileo became Chief Mathematician and Philosopher to Grand Duke Cosimo II. In 1632–1633, the Grand Duke's government could ask the pope for mercy, but it couldn't refuse when the Inquisition ordered Galileo to Rome.",
    sub:"Ruled by: the Medici Grand Dukes"},
  papal:   {nm:"The Papal States", cls:"pa", lon:12.95, lat:42.95,
    txt:"The pope wasn't only the head of the Catholic Church. He was also a king, ruling these lands across the middle of Italy. Rome was his capital and the home of the Roman Inquisition, the Church court that judged heresy. In 1631 the pope took over the Duchy of Urbino too (it's included here).",
    sub:"Ruled by: the pope. Urban VIII was pope from 1623 to 1644"},
  spain:   {nm:"Lands of the King of Spain", cls:"es", lon:16.05, lat:41.5,
    txt:"The King of Spain ruled the Duchy of Milan in the north and the Kingdom of Naples in the south (and the islands of Sicily and Sardinia, off this map). Spain was the strongest Catholic power in Europe and the pope's biggest neighbor. In the 1630s, Spain was pressing the pope hard to do more for the Catholic side in Europe's great war (see Map 2).",
    sub:"Ruled by: King Philip IV of Spain"}
};
const PLACES = [
  {id:"pisa", nm:"Pisa", lon:10.40, lat:43.72, lx:-9, ly:4, a:"end",
   sub:"1564–1592", txt:"Galileo was born in Pisa on February 15, 1564. He studied at the University of Pisa and later taught mathematics there. A famous story says he dropped two balls from the Leaning Tower to show that heavy and light objects fall at the same speed. The story comes from his student Viviani, written years later, and historians aren't sure it happened."},
  {id:"padua", nm:"Padua", lon:11.88, lat:45.41, lx:-9, ly:13, a:"end",
   sub:"1592–1610", txt:"For 18 years Galileo was a professor of mathematics at the University of Padua, which belonged to the Republic of Venice. Here, in 1609, he built a telescope much stronger than the toys sold in Europe, turned it to the night sky, and saw things no one had ever seen."},
  {id:"venice", nm:"Venice", lon:12.34, lat:45.44, lx:9, ly:4,
   sub:"August 1609 and March 1610", txt:"In August 1609 Galileo climbed the bell tower of St. Mark's with Venice's leaders to show them his telescope: they could see ships at sea hours before they reached port. Venice raised his salary. In March 1610 he published his discoveries in Venice in a short book, The Starry Messenger (Sidereus Nuncius)."},
  {id:"florence", nm:"Florence and Arcetri", lon:11.25, lat:43.77, lx:9, ly:-6,
   sub:"1610–1633, and 1633–1642", txt:"In 1610 Galileo moved to Florence to work for the Grand Duke of Tuscany. He named Jupiter's moons the “Medicean Stars” after the Medici. In February 1632 his Dialogue Concerning the Two Chief World Systems was printed here, with permission from Church censors in both Rome and Florence. From December 1633 until he died in 1642, he lived under house arrest at his villa in Arcetri, on a hill just outside Florence (Station 4)."},
  {id:"rome", nm:"Rome", lon:12.48, lat:41.90, lx:9, ly:4,
   sub:"1611, 1616, 1624, 1633", txt:"Galileo visited Rome four times. In 1611 the Jesuit astronomers of the Roman College honored him for his discoveries. In 1616 Cardinal Bellarmine warned him to give up the idea that the Earth moves (Station 3). In 1624 the new pope, Urban VIII, an old admirer, met with him six times. In 1633 he came back to stand trial before the Inquisition."},
  {id:"siena", nm:"Siena", lon:11.33, lat:43.32, lx:9, ly:10,
   sub:"July–December 1633", txt:"Right after his trial, Galileo was allowed to serve his house arrest with a friend, Ascanio Piccolomini, the Archbishop of Siena. Then he was sent home to Arcetri."}
];
const LIFE = [
  {at:"pisa",  y:"1564", cap:"<b>1564–1592: Pisa.</b> Galileo grows up and starts teaching in Tuscany. Like almost everyone in Europe, the astronomers he learns from teach that the Earth stands still at the center of the universe."},
  {at:"padua", y:"1592", from:"pisa", cap:"<b>1592–1610: Padua, in the Republic of Venice.</b> Galileo teaches at the University of Padua. In 1609 he points his new telescope at the sky."},
  {at:"florence", y:"1610", from:"padua", cap:"<b>1610: Florence.</b> Now famous, Galileo leaves Venice's university for a job at the Grand Duke's court in Florence. The pay is better and he no longer has to teach. But Tuscany's rulers are close allies of the pope, and the Venetian Republic had stood up to the pope only four years earlier. A Venetian friend, Giovanfrancesco Sagredo, worried in a letter that Galileo was giving up Venice's freedom."},
  {at:"rome",  y:"1611–1624", from:"florence", cap:"<b>1611–1624: trips to Rome.</b> In 1611 Rome's Jesuit astronomers celebrate his discoveries. In 1616 Church leaders condemn the idea that the Earth moves, and Galileo is warned to give it up. In 1624 he meets six times with the new pope, Urban VIII."},
  {at:"florence", y:"1632", from:"rome", cap:"<b>1632: Florence.</b> Galileo's Dialogue, a book comparing the old view of the universe with Copernicus's, is printed in Florence. Within months, sales are stopped and Galileo is ordered to Rome."},
  {at:"rome",  y:"1633", from:"florence", cap:"<b>1633: Rome.</b> Galileo, 69 years old, travels to Rome for trial by the Inquisition. On June 22 he is sentenced (Station 3)."},
  {at:"florence", y:"1633–1642", from:"rome", via:"siena", cap:"<b>1633–1642: Siena, then Arcetri.</b> After six months in Siena with the archbishop, Galileo is confined to his villa at Arcetri, near Florence, until he dies in January 1642 (Station 4)."}
];
const IT_LABELS = [
  {t:"Adriatic Sea", lon:14.6, lat:43.3, cls:"wlab big2", rot:-38}, {t:"Tyrrhenian Sea", lon:10.9, lat:41.2, cls:"wlab big2"},
  {t:"Corsica", lon:9.1, lat:42.15, cls:"rlab"}, {t:"Savoy", lon:7.75, lat:45.2, cls:"rlab"}, {t:"Genoa", lon:8.93, lat:44.41, dot:true, lx:-6, ly:12, a:"end"},
  {t:"Mantua", lon:10.79, lat:45.16, dot:true, lx:6, ly:12}, {t:"Bologna", lon:11.34, lat:44.49, dot:true, lx:7, ly:4},
  {t:"Naples", lon:14.25, lat:40.85, dot:true, lx:7, ly:-4}, {t:"Milan", lon:9.19, lat:45.46, dot:true, lx:-7, ly:-6, a:"end"},
  {t:"Holy Roman Empire", lon:11.4, lat:46.55, cls:"rlab"}
];

/* ---------------- Map 2: Europe, 1610–1638 ---------------- */
const KINDS = {
  sci: {nm:"The new astronomy", cls:"sci"},
  cat: {nm:"A Catholic power in the war", cls:"cat"},
  pro: {nm:"A Protestant power in the war", cls:"pro"}
};
const EU_PLACES = [
  {id:"frombork", k:"sci", nm:"Frombork", lon:19.68, lat:54.36, lx:8, ly:13,
   sub:"Nicolaus Copernicus, 1543", txt:"Copernicus was a canon (an official) of the Catholic cathedral at Frombork, in what is now Poland. In 1543 he published On the Revolutions of the Heavenly Spheres, arguing that the Sun, not the Earth, is at the center, and that the Earth spins and circles the Sun. He dedicated the book to Pope Paul III. For decades, very few astronomers believed the Earth really moves."},
  {id:"hven", k:"sci", nm:"Hven (Uraniborg)", lon:12.70, lat:55.91, lx:9, ly:-4,
   sub:"Tycho Brahe, 1576–1597", txt:"On this Danish island, the astronomer Tycho Brahe, a Lutheran, built the best observatory in Europe and measured the planets more precisely than anyone before the telescope. He rejected the idea that the Earth moves. One of his reasons: if the Earth circled the Sun, the stars should seem to shift a little over the year, and he could find no shift at all. In 1588 he proposed his own model: the Earth stands still, the Sun circles the Earth, and the other planets circle the Sun."},
  {id:"prague", k:"sci", nm:"Prague", lon:14.42, lat:50.09, lx:9, ly:4,
   sub:"Johannes Kepler, 1600–1612", txt:"Johannes Kepler, a Lutheran, worked for the Holy Roman Emperor in Prague, using Tycho's measurements. In 1609 he showed that the planets move around the Sun in ellipses (stretched circles), not perfect circles. In 1610 he published a short book cheering on Galileo's telescope discoveries. Galileo never accepted Kepler's ellipses."},
  {id:"strasbourg", k:"sci", nm:"Strasbourg", lon:7.75, lat:48.58, lx:-9, ly:4, a:"end",
   sub:"1635", txt:"After the Church banned Galileo's Dialogue in 1633, a Protestant professor in Strasbourg, Matthias Bernegger, translated it into Latin, the language scholars all over Europe could read. It came out in 1635. The ban made the book harder to get in Catholic lands, but not in Protestant ones."},
  {id:"leiden", k:"sci", nm:"Leiden", lon:4.49, lat:52.16, lx:-9, ly:4, a:"end",
   sub:"1638", txt:"Galileo wasn't allowed to publish anything new in Italy. So the book he wrote under house arrest, Two New Sciences, about the physics of motion and the strength of materials, was printed in 1638 in Leiden, in the Protestant Dutch Republic."},
  {id:"breitenfeld", k:"pro", nm:"Breitenfeld", lon:12.39, lat:51.40, lx:9, ly:-5,
   sub:"September 1631", txt:"Since 1618, the Thirty Years' War had been tearing apart the Holy Roman Empire, Catholic against Protestant. In 1631 the Protestant King of Sweden, Gustavus Adolphus, smashed the Catholic army here, near Leipzig. The Catholic side, which had been winning, suddenly looked like it might lose. (Gustavus was killed a year later at Lützen, just nearby, but the war went on until 1648.)"},
  {id:"munich", k:"pro", nm:"Munich", lon:11.58, lat:48.14, lx:9, ly:4,
   sub:"May 1632", txt:"By May 1632, three months after Galileo's Dialogue came out, the Swedish army had marched all the way to Munich, the capital of Catholic Bavaria, and taken it. A Protestant army was now just across the Alps from Italy."},
  {id:"paris", k:"cat", nm:"Paris", lon:2.35, lat:48.86, lx:-9, ly:-4, a:"end",
   sub:"1631", txt:"Catholic France, led by Cardinal Richelieu, feared the Habsburg rulers of Spain and Austria more than it feared the Protestants. In January 1631 France agreed to pay the Protestant King of Sweden to keep fighting them. Pope Urban VIII was widely seen as friendly to France."},
  {id:"madrid", k:"cat", nm:"Madrid", lon:-3.70, lat:40.42, lx:9, ly:4,
   sub:"March 1632", txt:"Spain, ruled by King Philip IV, was fighting on the Catholic side. In March 1632, Cardinal Gaspar Borgia, Spain's ambassador to the pope, stood up at a meeting of cardinals and accused Urban VIII, to his face, of failing to defend the Catholic faith. Historians think pressure like this made Urban eager, that spring and summer, to show he was tough on anything that looked like heresy."},
  {id:"eurome", k:"cat", nm:"Rome", lon:12.48, lat:41.90, lx:9, ly:4,
   sub:"Pope Urban VIII", txt:"Urban VIII had been Galileo's friend and admirer. As a cardinal he had even written a Latin poem praising him. But by 1632 he was under attack from Spain, worried about Protestant armies, and angry about Galileo's book (see Station 3). In the fall of 1632, the Inquisition summoned Galileo to Rome."}
];
const EU_LABELS = [
  {t:"SPAIN", lon:-4.0, lat:39.4, cls:"big"}, {t:"FRANCE", lon:2.2, lat:46.6, cls:"big"}, {t:"HOLY ROMAN EMPIRE", lon:9.4, lat:50.25, cls:"big sm"},
  {t:"ENGLAND", lon:-1.6, lat:52.6, cls:"rlab"}, {t:"DUTCH REPUBLIC", lon:5.6, lat:53.25, cls:"rlab"}, {t:"DENMARK", lon:9.2, lat:56.3, cls:"rlab"},
  {t:"SWEDEN", lon:15.0, lat:57.6, cls:"rlab"}, {t:"POLAND–LITHUANIA", lon:23.6, lat:52.3, cls:"rlab"}, {t:"OTTOMAN EMPIRE", lon:23.5, lat:42.2, cls:"rlab"},
  {t:"ITALIAN STATES", lon:13.2, lat:43.7, cls:"rlab", rot:-40}, {t:"Mediterranean Sea", lon:5.2, lat:38.6, cls:"wlab big2"}, {t:"Atlantic Ocean", lon:-7.8, lat:46.5, cls:"wlab big2"},
  {t:"North Sea", lon:3.3, lat:55.8, cls:"wlab"}, {t:"Baltic Sea", lon:18.6, lat:56.4, cls:"wlab"}
];

const CSS = `
.mp-wrap{position:relative;margin-top:14px;border:1px solid var(--rule);border-radius:4px;overflow:hidden;background:var(--water)}
svg.map{display:block;width:100%;height:auto}
svg.map .land{fill:var(--land);stroke:var(--coast);stroke-width:.7}
svg.map .lake{fill:var(--water);stroke:var(--coast);stroke-width:.6}
svg.map .riv{fill:none;stroke:var(--river);stroke-width:1.3;stroke-linejoin:round;stroke-linecap:round}
svg.map .st{stroke-width:.6;stroke-linejoin:round}
svg.map .st.ve{fill:color-mix(in srgb, var(--ve) 30%, var(--land));stroke:color-mix(in srgb, var(--ve) 30%, var(--land))}
svg.map .st.tu{fill:color-mix(in srgb, var(--tu) 26%, var(--land));stroke:color-mix(in srgb, var(--tu) 26%, var(--land))}
svg.map .st.pa{fill:color-mix(in srgb, var(--pa) 24%, var(--land));stroke:color-mix(in srgb, var(--pa) 24%, var(--land))}
svg.map .st.es{fill:color-mix(in srgb, var(--es) 22%, var(--land));stroke:color-mix(in srgb, var(--es) 22%, var(--land))}
svg.map .st.dim{opacity:.35}
svg.map .slab{font:700 13px var(--f-body);letter-spacing:.06em;text-transform:uppercase;paint-order:stroke;stroke:var(--land);stroke-width:4px;stroke-linejoin:round;text-anchor:middle;cursor:pointer}
svg.map .slab.ve{fill:color-mix(in srgb, var(--ve) 70%, var(--ink))} svg.map .slab.tu{fill:color-mix(in srgb, var(--tu) 70%, var(--ink))}
svg.map .slab.pa{fill:color-mix(in srgb, var(--pa) 70%, var(--ink))} svg.map .slab.es{fill:color-mix(in srgb, var(--es) 70%, var(--ink))}
svg.map .slab:hover,svg.map .slab:focus-visible{text-decoration:underline;outline:none}
svg.map .slab.sel{text-decoration:underline}
svg.map .slab .i{font-weight:400;text-transform:none;letter-spacing:0}
svg.map .wlab{font:italic 12px var(--f-head);fill:var(--river-ink);text-anchor:middle}
svg.map .wlab.big2{font-size:15px;opacity:.8}
svg.map .big{font-family:var(--f-head);font-style:italic;font-size:22px;fill:var(--ink);opacity:.28;letter-spacing:.14em;text-anchor:middle}
svg.map .big.sm{font-size:16px}
svg.map .rlab{font:italic 13px var(--f-body);fill:var(--ink-soft);letter-spacing:.06em;text-anchor:middle}
svg.map .pdot{fill:var(--ink-soft)}
svg.map .plab{font:12px var(--f-body);fill:var(--ink-soft);paint-order:stroke;stroke:var(--land);stroke-width:3px;stroke-linejoin:round}
svg.map .lab{font:700 13px var(--f-body);fill:var(--ink);paint-order:stroke;stroke:var(--land);stroke-width:4px;stroke-linejoin:round}
svg.map .mk{cursor:pointer}
svg.map .mk:focus{outline:none}
svg.map .mk:focus-visible .dot,svg.map .mk:hover .dot{stroke:var(--ink);stroke-width:2.5}
svg.map .mk.sel .dot{stroke:var(--gold);stroke-width:3}
svg.map .dot{stroke:var(--panel);stroke-width:2;fill:var(--ink)}
svg.map .gal .dot{fill:var(--ink)}
svg.map .mk.here .dot{fill:var(--gold)}
svg.map .mk.seen .dot{stroke:var(--ink)}
svg.map .sci .dot{fill:var(--gold)} svg.map .cat .dot{fill:var(--pa)} svg.map .pro .dot{fill:var(--pr)}
svg.map .ring{fill:none;stroke:var(--gold);stroke-width:2.5}
svg.map .route{fill:none;stroke:var(--ink);stroke-width:2.4;stroke-dasharray:6 5;marker-end:url(#mp-arrow);opacity:.85}
svg.map .scale line{stroke:var(--ink);stroke-width:2}
svg.map .scale text{font:12px var(--f-body);fill:var(--ink)}
.mp-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}
.yr{appearance:none;border:1px solid var(--rule);background:var(--paper);border-radius:4px;padding:6px 12px;font-weight:700;cursor:pointer;font-variant-numeric:tabular-nums}
.yr:hover{background:var(--sel)}
.yr[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--panel)}
.cap{margin-top:10px;background:var(--well);border-radius:6px;padding:10px 14px;min-height:3.2em}
.legend{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px;font-size:.9rem;list-style:none;padding:0}
.legend li{display:flex;align-items:center;gap:6px}
.legend .k{width:14px;height:14px;border-radius:50%;border:2px solid var(--panel);box-shadow:0 0 0 1px var(--rule)}
.legend .k.sq{border-radius:2px;border:0}
.legend .k.ve{background:color-mix(in srgb, var(--ve) 30%, var(--land))} .legend .k.tu{background:color-mix(in srgb, var(--tu) 26%, var(--land))}
.legend .k.pa{background:color-mix(in srgb, var(--pa) 24%, var(--land))} .legend .k.es{background:color-mix(in srgb, var(--es) 22%, var(--land))}
.legend .k.gal{background:var(--ink)} .legend .k.here{background:var(--gold)}
.legend .k.sci{background:var(--gold)} .legend .k.cat{background:var(--pa)} .legend .k.pro{background:var(--pr)}
.legend .k.route{width:22px;height:0;border:none;border-top:2px dashed var(--ink);border-radius:0;box-shadow:none}
.mp-pop{position:absolute;z-index:2;width:min(320px,calc(100% - 16px));background:var(--panel);border:1px solid var(--rule);border-left:4px solid var(--gold);border-radius:4px;box-shadow:var(--shadow);padding:10px 34px 10px 14px;font-size:.95rem;line-height:1.45}
.mp-pop[hidden]{display:none}
.mp-pop h3{font-family:var(--f-body);font-size:1rem;font-weight:700}
.mp-pop .sub{font-size:.85rem;color:var(--ink-soft)}
.mp-pop p + p{margin-top:4px}
.mp-pop .x{position:absolute;top:4px;right:4px;appearance:none;border:0;background:transparent;color:var(--ink-soft);font-size:1.3rem;line-height:1;width:28px;height:28px;border-radius:4px;cursor:pointer}
.mp-pop .x:hover{background:var(--sel);color:var(--ink)}
.mp-hint{margin-top:8px;font-size:.88rem;color:var(--ink-soft)}
.mp-count{font-size:.92rem;color:var(--ink-soft);margin-top:6px}
.mp-count b{color:var(--ink)}
@media (max-width:620px){ .mp-pop{position:relative;width:auto;box-shadow:none;border-width:1px 0 0 4px;border-radius:0} }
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
function marker(P, p, cls){
  const [x, y] = P(p.lon, p.lat);
  const g = sv("g", {class:"mk " + cls, tabindex:"0", role:"button", "aria-label":p.nm});
  g.appendChild(sv("circle", {cx:x, cy:y, r:16, fill:"transparent"}));
  g.appendChild(sv("circle", {class:"dot", cx:x, cy:y, r:7}));
  return {g, x, y};
}
function label(g, x, y, p, text){
  g.appendChild(sv("text", {class:"lab", x:x + (p.lx || 8), y:y + (p.ly || 4), "text-anchor":p.a || "start"}, text));
}
function onPick(g, fn){
  g.addEventListener("click", e => { e.stopPropagation(); fn(); });
  g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
}
function labels(svg, P, list){
  list.forEach(p => {
    const [x, y] = P(p.lon, p.lat);
    if (p.dot) { svg.appendChild(sv("circle", {class:"pdot", cx:x, cy:y, r:2.6})); svg.appendChild(sv("text", {class:"plab", x:x + p.lx, y:y + p.ly, "text-anchor":p.a || null}, p.t)); }
    else svg.appendChild(sv("text", {class:p.cls, x, y, transform:p.rot ? `rotate(${p.rot} ${x} ${y})` : null}, p.t));
  });
}
/* The description of a clicked place pops up on the map, next to the place.
   On phones it sits right under the map. */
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
    if (onClose) onClose();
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
  svg.addEventListener("click", e => { if (!e.target.closest(".mk") && !e.target.closest(".slab")) hide(); });
  window.addEventListener("resize", place);
  return {show, hide};
}

const st = () => LAB.store;
const save = () => LAB.save();
const changed = () => { if (LAB.onChange) LAB.onChange(); };
const TOTAL = Object.keys(STATES).length + PLACES.length + EU_PLACES.length;
const MIN_SEEN = 13;
function seenSet(){ return new Set(String(st().mSeen || "").split(",").filter(Boolean)); }
function markSeen(id){
  const s = seenSet(); if (s.has(id)) return false;
  s.add(id); st().mSeen = [...s].join(","); save(); changed(); showCount(); return true;
}
let countEls = [];
function showCount(){
  const n = seenSet().size;
  countEls.forEach(el => { el.innerHTML = `Places opened on both maps: <b>${n} of ${TOTAL}</b>${n < MIN_SEEN ? ` (open at least ${MIN_SEEN})` : ""}`; });
}
function defs(svg){
  const d = sv("defs", {});
  const mk = sv("marker", {id:"mp-arrow", viewBox:"0 0 10 10", refX:6, refY:5, markerWidth:5, markerHeight:5, orient:"auto-start-reverse"});
  mk.appendChild(sv("path", {d:"M0,0L10,5L0,10Z", fill:"var(--ink)"}));
  d.appendChild(mk); svg.appendChild(d);
}

/* =====================================================================
   Map 1: Galileo's Italy
   ===================================================================== */
function mountItaly(root){
  const m = window.LAB_MAPS.italy, P = projector(m);
  const svg = root.querySelector("#mp-italy"), cap = root.querySelector("#mp-italy-cap"), yrs = root.querySelector("#mp-life");
  svg.setAttribute("viewBox", `0 0 ${m.w} ${m.h}`);
  defs(svg);
  svg.appendChild(sv("path", {class:"land", d:m.land}));
  const gSt = sv("g", {}); svg.appendChild(gSt);
  Object.entries(STATES).forEach(([id, s]) => gSt.appendChild(sv("path", {class:"st " + s.cls, d:m[id]})));
  svg.appendChild(sv("path", {class:"lake", d:m.lakes}));
  svg.appendChild(sv("path", {class:"riv", d:m.rivers}));
  labels(svg, P, IT_LABELS);
  scaleBar(svg, m, 100, 690, 640);
  const pop = popper(svg);
  const seen = seenSet();
  // state names you can click
  const stLabs = {};
  Object.entries(STATES).forEach(([id, s]) => {
    const [x, y] = P(s.lon, s.lat);
    const t = sv("text", {class:"slab " + s.cls + (seen.has("s-" + id) ? " seen" : ""), x, y, tabindex:"0", role:"button", "aria-label":s.nm + " (about the state)"});
    const words = s.nm.replace(/^The /, "").replace("Lands of the King of Spain", "King of Spain");
    t.textContent = words;
    t.appendChild(sv("tspan", {class:"i", x, dy:"1.15em"}, "ⓘ tap to read"));
    onPick(t, () => openState(id));
    svg.appendChild(t); stLabs[id] = t;
  });
  function openState(id){
    const s = STATES[id], t = stLabs[id], [x, y] = P(s.lon, s.lat);
    pop.show(x, y, `<h3>${s.nm}</h3><p class="sub">${s.sub}</p><p>${s.txt}</p>`, () => t.classList.remove("sel"));
    t.classList.add("sel"); markSeen("s-" + id);
  }
  const gRoute = sv("g", {}); svg.appendChild(gRoute);
  const gMarks = sv("g", {}); svg.appendChild(gMarks);
  const marks = {};
  PLACES.forEach(p => {
    const k = marker(P, p, "gal" + (seen.has(p.id) ? " seen" : ""));
    label(k.g, k.x, k.y, p, p.nm);
    onPick(k.g, () => open(p.id));
    gMarks.appendChild(k.g); marks[p.id] = {p, ...k};
  });
  function open(id){
    const k = marks[id], p = k.p;
    pop.show(k.x, k.y, `<h3>${p.nm}</h3><p class="sub">${p.sub}</p><p>${p.txt}</p>`, () => k.g.classList.remove("sel"));
    k.g.classList.add("sel");
    if (markSeen(id)) k.g.classList.add("seen");
  }
  LIFE.forEach((L, i) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "yr"; b.dataset.i = i; b.textContent = L.y;
    b.addEventListener("click", () => draw(i)); yrs.appendChild(b);
  });
  function arrow(a, b){
    const A = marks[a], B = marks[b]; if (!A || !B) return;
    const dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const bend = 0.18 * L, cx = (A.x + B.x) / 2 - uy * bend, cy = (A.y + B.y) / 2 + ux * bend;
    gRoute.appendChild(sv("path", {class:"route", d:`M${(A.x + ux * 11).toFixed(1)},${(A.y + uy * 11).toFixed(1)}Q${cx.toFixed(1)},${cy.toFixed(1)} ${(B.x - ux * 13).toFixed(1)},${(B.y - uy * 13).toFixed(1)}`}));
  }
  function draw(i){
    const L = LIFE[i];
    yrs.querySelectorAll(".yr").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === i ? "true" : "false"));
    Object.values(marks).forEach(k => k.g.classList.toggle("here", k.p.id === L.at || k.p.id === L.via));
    gRoute.innerHTML = "";
    if (L.via) { arrow(L.from, L.via); arrow(L.via, L.at); } else if (L.from) arrow(L.from, L.at);
    cap.innerHTML = L.cap;
  }
  draw(0);
}

/* =====================================================================
   Map 2: Europe, 1610–1638
   ===================================================================== */
function mountEurope(root){
  const m = window.LAB_MAPS.europe, P = projector(m);
  const svg = root.querySelector("#mp-europe");
  svg.setAttribute("viewBox", `0 0 ${m.w} ${m.h}`);
  svg.appendChild(sv("path", {class:"land", d:m.land}));
  svg.appendChild(sv("path", {class:"lake", d:m.lakes}));
  labels(svg, P, EU_LABELS);
  scaleBar(svg, m, 300, 700, 660);
  const pop = popper(svg);
  const seen = seenSet();
  const gMarks = sv("g", {}); svg.appendChild(gMarks);
  const marks = {};
  EU_PLACES.forEach(p => {
    const k = marker(P, p, KINDS[p.k].cls + (seen.has(p.id) ? " seen" : ""));
    label(k.g, k.x, k.y, p, p.nm);
    onPick(k.g, () => open(p.id));
    gMarks.appendChild(k.g); marks[p.id] = {p, ...k};
  });
  function open(id){
    const k = marks[id], p = k.p;
    pop.show(k.x, k.y, `<h3>${p.nm}</h3><p class="sub">${p.sub} · <b>${KINDS[p.k].nm}</b></p><p>${p.txt}</p>`, () => k.g.classList.remove("sel"));
    k.g.classList.add("sel");
    if (markSeen(id)) k.g.classList.add("seen");
  }
}

/* ---------------- the page ---------------- */
function turn(key, label){
  return `<div class="turn"><label for="mp-${key}">${label}</label><textarea id="mp-${key}" data-key="${key}"></textarea></div>`;
}
function mount(el, ctx){
  if (!document.getElementById("mp-css")) {
    const s = document.createElement("style"); s.id = "mp-css"; s.textContent = CSS; document.head.appendChild(s);
  }
  el.innerHTML = `
  <div class="shead">
    <div class="eyebrow">The Galileo Lab · Station ${ctx.number} · Maps</div>
    <h1>The Map Room</h1>
    <p class="lede">Where you lived in the 1600s decided who could protect you, and who could reach you. Follow Galileo through Italy, then step back and look at the war raging across Europe in the year his famous book came out.</p>
    <p class="minidq">Lab question: <b>Why did Galileo get in so much trouble?</b> Map 1 shows <b>who ruled the places Galileo lived</b>. Map 2 shows <b>what else was going on</b> when the Church put him on trial.</p>
  </div>
  <div class="col">
  <section class="card">
    <header><span class="n">Map 1</span><h2>Galileo's Italy</h2></header>
    <p class="intro">Italy wasn't one country in Galileo's time. It was a patchwork of states with different rulers. Click the years to follow Galileo's life. Click each dot to read about the place, and click each state's name to find out who ruled it.</p>
    <div class="mp-bar" id="mp-life" aria-label="Choose a stage of Galileo's life"></div>
    <p class="cap" id="mp-italy-cap" aria-live="polite"></p>
    <p class="mp-hint">Click or tap a dot or a state's name on the map to read about it.</p>
    <div class="mp-wrap"><svg class="map" id="mp-italy" role="img" aria-label="Map of Italy about 1632, showing the Republic of Venice, Tuscany, the Papal States, the lands of the King of Spain, and the places Galileo lived"></svg></div>
    <ul class="legend" aria-label="Legend">
      <li><span class="k sq ve"></span>Republic of Venice</li>
      <li><span class="k sq tu"></span>Grand Duchy of Tuscany</li>
      <li><span class="k sq pa"></span>Papal States</li>
      <li><span class="k sq es"></span>Ruled by the King of Spain</li>
      <li><span class="k gal"></span>Places in Galileo's life</li>
      <li><span class="k here"></span>Where Galileo is now</li>
      <li><span class="k route"></span>His move</li>
    </ul>
    <p class="mp-hint">Borders are approximate, about 1632. Smaller states (Savoy, Genoa, Mantua, Modena, Parma, Lucca) are left unshaded.</p>
    <p class="mp-count" data-count></p>
    ${turn("m1", "In 1610 Galileo left Padua, in the Republic of Venice, for Florence, in Tuscany. Use the map and what you read about the two states to explain how that move put him closer to the pope's power.")}
  </section>

  <section class="card">
    <header><span class="n">Map 2</span><h2>Europe, 1610–1638</h2></header>
    <p class="intro">Galileo wasn't the only one rethinking the universe. Gold dots show where the new astronomy was happening. Red and blue dots show the Catholic and Protestant sides of the Thirty Years' War in 1631–1632, the years Galileo's Dialogue was being printed and read. Click every dot.</p>
    <div class="mp-wrap"><svg class="map" id="mp-europe" role="img" aria-label="Map of Europe, with places connected to the new astronomy and to the Thirty Years' War, 1610 to 1638"></svg></div>
    <ul class="legend" aria-label="Legend">
      <li><span class="k sci"></span>The new astronomy</li>
      <li><span class="k cat"></span>A Catholic power in the war</li>
      <li><span class="k pro"></span>A Protestant power in the war</li>
    </ul>
    <p class="mp-count" data-count></p>
    ${turn("m2", "What was happening in Europe in 1631–1632, when Galileo's Dialogue came out? Why might a pope in that situation be quick to punish anyone who seemed to challenge the Church's authority?")}
    <details class="src">
      <summary>Where this information comes from</summary>
      <ul>
        <li>Galileo's life, his trips to Rome, and the trial: Maurice A. Finocchiaro, <i>The Galileo Affair: A Documentary History</i> (University of California Press, 1989); J. L. Heilbron, <i>Galileo</i> (Oxford University Press, 2010); Museo Galileo, Florence, biography and chronology pages.</li>
        <li>The Jesuits' confirmation of Galileo's discoveries (1611): George V. Coyne, S.J., “Galileo and Bellarmine,” Vatican Observatory.</li>
        <li>Six meetings with Urban VIII in 1624: Galileo to Federico Cesi, June 1624, discussed in <i>Annals of Science</i> (2025), “Galileo and his ‘six long meetings’ with Urban VIII in 1624.”</li>
        <li>The war, Cardinal Borgia's protest (March 1632), and France's payments to Sweden: David Marshall Miller, “The Thirty Years War and the Galileo Affair,” <i>History of Science</i> 46 (2008); University of Navarra, Science, Reason and Faith group, “New light on the Galileo case.”</li>
        <li>Copernicus, Tycho, and Kepler: Owen Gingerich, <i>The Book Nobody Read</i> (2004); Museo Galileo. The Latin Dialogue (Strasbourg, 1635) and <i>Two New Sciences</i> (Leiden, 1638): Heilbron, <i>Galileo</i>.</li>
        <li>Map shapes: Natural Earth (public domain). The Italian states are pieced together from modern provinces, so their borders are approximate.</li>
      </ul>
    </details>
  </section>

  <section class="card foot">
    <div data-finish></div>
  </section>
  </div>`;
  countEls = [...el.querySelectorAll("[data-count]")];
  mountItaly(el);
  mountEurope(el);
  showCount();
}

/* ---------- for the hub and the lab report ---------- */
function done(){ return seenSet().size >= MIN_SEEN && LAB.filled("m1") && LAB.filled("m2"); }
function lines(){
  const a = LAB.ans;
  return [
    "Places opened on the two maps: " + seenSet().size + " of " + TOTAL,
    "Map 1, how moving from Padua to Florence put Galileo closer to the pope's power:", a("m1"),
    "Map 2, what was happening in Europe in 1631–1632, and why it mattered:", a("m2")
  ];
}

LAB.stations.maps = {mount, done, lines};
})();
