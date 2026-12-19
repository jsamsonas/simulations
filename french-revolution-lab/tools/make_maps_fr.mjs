// Builds maps-data.js for the French Revolution Lab Map Room. No npm packages needed.
// Run with Node from anywhere, pointing at the Natural Earth GeoJSON folder (public domain),
// from github.com/nvkelso/natural-earth-vector (folder geojson/). It needs:
//   ne_10m_land, ne_50m_land, ne_10m_lakes, ne_10m_rivers_lake_centerlines,
//   ne_10m_admin_1_states_provinces, ne_50m_admin_0_countries,
//   ne_10m_admin_0_boundary_lines_land, ne_50m_admin_0_boundary_lines_land
//   node make_maps_fr.mjs /path/to/natural-earth-vector/geojson
// Then copy maps-data.js into the french-revolution-lab folder.
//
// Three maps: "france" (France 1789-1799, with today's departments, most of which date from 1790),
// "inset" (Saint-Domingue / Hispaniola), and "europe" (Napoleon's Europe in 1812 and the
// settlement of 1815). The 1812 and 1815 shading is built from TODAY's countries and regions,
// so its borders are approximate.
import fs from "fs";
import path from "path";
const DIR = process.argv[2] || ".";
const read = f => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
const f1 = v => (Math.round(v * 10) / 10).toString();

function frame(lon0, lon1, lat0, lat1, W, cos){
  const k = W / ((lon1 - lon0) * cos);
  const H = Math.round((lat1 - lat0) * k);
  return {lon0, lon1, lat0, lat1, W, H, cos, k, P: ([lon, lat]) => [(lon - lon0) * k * cos, (lat1 - lat) * k]};
}
// Sutherland-Hodgman: clip one ring (already projected to pixels) to a padded box
function clipRing(pts, x0, y0, x1, y1){
  const edges = [
    [p => p[0] >= x0, (a, b) => { const t = (x0 - a[0]) / (b[0] - a[0]); return [x0, a[1] + t * (b[1] - a[1])]; }],
    [p => p[0] <= x1, (a, b) => { const t = (x1 - a[0]) / (b[0] - a[0]); return [x1, a[1] + t * (b[1] - a[1])]; }],
    [p => p[1] >= y0, (a, b) => { const t = (y0 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), y0]; }],
    [p => p[1] <= y1, (a, b) => { const t = (y1 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), y1]; }]
  ];
  let out = pts;
  for (const [inside, cross] of edges){
    const inp = out; out = [];
    if (!inp.length) break;
    for (let i = 0; i < inp.length; i++){
      const cur = inp[i], prev = inp[(i + inp.length - 1) % inp.length];
      const ci = inside(cur), pi = inside(prev);
      if (ci){ if (!pi) out.push(cross(prev, cur)); out.push(cur); }
      else if (pi) out.push(cross(prev, cur));
    }
  }
  return out;
}
// Douglas-Peucker on pixel points
function dp(pts, eps){
  if (pts.length < 4) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length){
    const [a, b] = stack.pop(); let md = 0, mi = -1;
    const [ax, ay] = pts[a], [bx, by] = pts[b], dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1e-9;
    for (let i = a + 1; i < b; i++){ const d = Math.abs(dy * (pts[i][0] - ax) - dx * (pts[i][1] - ay)) / L; if (d > md){ md = d; mi = i; } }
    if (md > eps){ keep[mi] = 1; stack.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
function dpRing(r, eps){
  if (r.length < 5) return r;
  let far = 1, fd = -1;
  for (let i = 1; i < r.length - 1; i++){ const d = Math.hypot(r[i][0] - r[0][0], r[i][1] - r[0][1]); if (d > fd){ fd = d; far = i; } }
  const a = dp(r.slice(0, far + 1), eps), b = dp(r.slice(far), eps);
  return a.concat(b.slice(1));
}
function area(r){ let s = 0; for (let i = 0; i < r.length; i++){ const [x1, y1] = r[i], [x2, y2] = r[(i + 1) % r.length]; s += x1 * y2 - x2 * y1; } return Math.abs(s / 2); }
function ringPath(r){ return "M" + r.map(p => f1(p[0]) + "," + f1(p[1])).join("L") + "Z"; }
function polys(g){ if (!g) return []; if (g.type === "Polygon") return [g.coordinates]; if (g.type === "MultiPolygon") return g.coordinates; return []; }
function lines(g){ if (!g) return []; if (g.type === "LineString") return [g.coordinates]; if (g.type === "MultiLineString") return g.coordinates; return []; }
function polyPath(F, geoms, {eps = 0.6, minArea = 2, pad = 8} = {}){
  const out = [];
  for (const g of geoms) for (const poly of polys(g)) for (const ring of poly){
    const bb = ring.reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [1e9, 1e9, -1e9, -1e9]);
    if (bb[2] < F.lon0 - 1 || bb[0] > F.lon1 + 1 || bb[3] < F.lat0 - 1 || bb[1] > F.lat1 + 1) continue;
    let r = clipRing(ring.map(F.P), -pad, -pad, F.W + pad, F.H + pad);
    if (r.length < 3) continue;
    r = dpRing(r, eps);
    if (r.length < 3 || area(r) < minArea) continue;
    out.push(ringPath(r));
  }
  return out.join("");
}
function linePath(F, geoms, eps = 0.6){
  const out = [];
  for (const g of geoms) for (const ln of lines(g)){
    let seg = [];
    const flush = () => { if (seg.length > 1){ const s = dp(seg, eps); out.push("M" + s.map(p => f1(p[0]) + "," + f1(p[1])).join("L")); } seg = []; };
    for (const pt of ln){
      const p = F.P(pt);
      if (p[0] < -20 || p[0] > F.W + 20 || p[1] < -20 || p[1] > F.H + 20) flush(); else seg.push(p);
    }
    flush();
  }
  return out.join("");
}
// polygon outlines as lines (for department borders)
function outlinePath(F, geoms, eps){
  const out = [];
  for (const g of geoms) for (const poly of polys(g)) for (const ring of poly){
    const r = dpRing(ring.map(F.P), eps);
    if (r.length > 2 && area(r) > 1) out.push(ringPath(r));
  }
  return out.join("");
}

/* ---------- data ---------- */
const land10 = read("ne_10m_land.geojson").features.map(f => f.geometry);
const land50 = read("ne_50m_land.geojson").features.map(f => f.geometry);
const lakes10 = read("ne_10m_lakes.geojson").features.filter(f => (f.properties.scalerank ?? 9) <= 4).map(f => f.geometry);
const rivers = read("ne_10m_rivers_lake_centerlines.geojson").features;
const adm1 = read("ne_10m_admin_1_states_provinces.geojson").features;
const adm0 = read("ne_50m_admin_0_countries.geojson").features;
const bl10 = read("ne_10m_admin_0_boundary_lines_land.geojson").features.map(f => f.geometry);
const bl50 = read("ne_50m_admin_0_boundary_lines_land.geojson").features.map(f => f.geometry);

/* ---------- France, 1789-1799 ---------- */
const FR = frame(-5.6, 9.9, 41.0, 51.4, 1000, 0.70);
const frDepts = adm1.filter(f => f.properties.admin === "France" && /Metropolitan/.test(f.properties.type_en || ""));
const VENDEE = ["Vendée", "Maine-et-Loire", "Loire-Atlantique", "Deux-Sèvres"];
const riverNames = ["Seine", "Loire", "Rhône", "Rhine", "Garonne"];
const frRivers = rivers.filter(f => riverNames.some(n => (f.properties.name || "").startsWith(n))).map(f => f.geometry);
const france = {
  w:FR.W, h:FR.H, lon0:FR.lon0, lat1:FR.lat1, cos:FR.cos, k:+FR.k.toFixed(5),
  land: polyPath(FR, land10, {eps:0.5, minArea:1}),
  depts: outlinePath(FR, frDepts.map(f => f.geometry), 1.4),
  vendee: polyPath(FR, frDepts.filter(f => VENDEE.includes(f.properties.name)).map(f => f.geometry), {eps:0.5, minArea:1}),
  borders: linePath(FR, bl10, 0.5),
  rivers: linePath(FR, frRivers, 0.5),
  lakes: polyPath(FR, lakes10, {eps:0.5, minArea:1})
};
console.error("vendee depts found:", frDepts.filter(f => VENDEE.includes(f.properties.name)).length, "of", VENDEE.length, "; metro depts:", frDepts.length);

/* ---------- Saint-Domingue (inset) ---------- */
const IN = frame(-75.2, -67.8, 17.2, 20.4, 240, 0.95);
const inset = {w:IN.W, h:IN.H, lon0:IN.lon0, lat1:IN.lat1, cos:IN.cos, k:+IN.k.toFixed(5), land: polyPath(IN, land10, {eps:0.4, minArea:0.5})};

/* ---------- Europe: 1812 and 1815 ---------- */
const EU = frame(-11, 46, 28.5, 60.5, 1000, 0.72);
// default category for each country (by ADM0_A3)
const C1812 = {FRA:"empire", BEL:"empire", LUX:"empire", NLD:"empire", SVN:"empire", HRV:"empire",
  ESP:"dependent", CHE:"dependent", ITA:"dependent", DEU:"dependent", POL:"dependent",
  AUT:"ally", CZE:"ally", HUN:"ally", SVK:"ally", DNK:"ally", NOR:"ally",
  GBR:"enemy", IRL:"enemy", PRT:"enemy", RUS:"enemy", BLR:"enemy", UKR:"enemy", LTU:"enemy", LVA:"enemy", EST:"enemy", FIN:"enemy", SWE:"enemy", MDA:"enemy"};
const C1815 = {FRA:"france", GBR:"britain", IRL:"britain", RUS:"russia", BLR:"russia", UKR:"russia", LTU:"russia", LVA:"russia", EST:"russia", FIN:"russia",
  AUT:"austria", CZE:"austria", HUN:"austria", SVK:"austria", SVN:"austria", HRV:"austria"};
// regions that differ from their country's default (today's regions; approximate)
const R1812 = {
  Germany:{"Saarland":"empire","Rheinland-Pfalz":"empire","Nordrhein-Westfalen":"empire","Bremen":"empire","Hamburg":"empire","Niedersachsen":"empire",
           "Brandenburg":"ally","Berlin":"ally","Schleswig-Holstein":"ally"},
  ItalyRegion:{"Piemonte":"empire","Valle d'Aosta":"empire","Liguria":"empire","Toscana":"empire","Lazio":"empire","Umbria":"empire","Sicily":"enemy","Sardegna":"enemy"},
  SpainRegion:{"Cataluña":"empire"},
  Poland:{"West Pomeranian":"ally","Pomeranian":"ally","Warmian-Masurian":"ally","Lower Silesian":"ally","Opole":"ally","Lubusz":"ally","Silesian":"ally","Subcarpathian":"ally"},
  Russia:{"Kaliningrad":"ally"}
};
const R1815 = {
  Germany:{"Brandenburg":"prussia","Berlin":"prussia","Sachsen-Anhalt":"prussia","Nordrhein-Westfalen":"prussia","Rheinland-Pfalz":"prussia","Saarland":"prussia"},
  ItalyRegion:{"Lombardia":"austria","Veneto":"austria","Friuli-Venezia Giulia":"austria","Trentino-Alto Adige":"austria"},
  SpainRegion:{},
  Poland:{"West Pomeranian":"prussia","Pomeranian":"prussia","Warmian-Masurian":"prussia","Lower Silesian":"prussia","Opole":"prussia","Lubusz":"prussia","Silesian":"prussia",
          "Greater Poland":"prussia","Kuyavian-Pomeranian":"prussia","Masovian":"russia","Łódź":"russia","Lódz":"russia","Lodz":"russia","Świętokrzyskie":"russia","Swietokrzyskie":"russia","Lublin":"russia","Podlachian":"russia",
          "Lesser Poland":"austria","Subcarpathian":"austria"},
  Russia:{"Kaliningrad":"prussia"}
};
const SPLIT = {DEU:"Germany", ITA:"Italy", ESP:"Spain", POL:"Poland", RUS:"Russia"};
function shade(defaults, regions){
  const groups = {};
  const add = (cat, g) => { if (!cat) return; (groups[cat] = groups[cat] || []).push(g); };
  for (const f of adm0) {
    const a3 = f.properties.ADM0_A3;
    if (SPLIT[a3]) continue;
    add(defaults[a3], f.geometry);
  }
  for (const f of adm1) {
    const p = f.properties, a3 = p.adm0_a3; if (!SPLIT[a3]) continue;
    let cat = defaults[a3];
    if (a3 === "DEU" && regions.Germany[p.name]) cat = regions.Germany[p.name];
    if (a3 === "ITA" && regions.ItalyRegion[p.region]) cat = regions.ItalyRegion[p.region];
    if (a3 === "ESP" && regions.SpainRegion[p.region]) cat = regions.SpainRegion[p.region];
    if (a3 === "POL" && regions.Poland[p.name]) cat = regions.Poland[p.name];
    if (a3 === "RUS") cat = regions.Russia[p.name] || defaults.RUS;
    add(cat, f.geometry);
  }
  const out = {};
  for (const [cat, gs] of Object.entries(groups)) out[cat] = polyPath(EU, gs, {eps:0.9, minArea:2.5});
  return out;
}
console.error("Poland names:", adm1.filter(f => f.properties.adm0_a3 === "POL").map(f => f.properties.name).join(", "));
const europe = {
  w:EU.W, h:EU.H, lon0:EU.lon0, lat1:EU.lat1, cos:EU.cos, k:+EU.k.toFixed(5),
  land: polyPath(EU, land50, {eps:0.5, minArea:1.5}),
  borders: linePath(EU, bl50, 0.5),
  lakes: polyPath(EU, lakes10, {eps:0.6, minArea:2}),
  y1812: shade(C1812, R1812),
  y1815: shade(C1815, R1815)
};

const hdr = `/* Map shapes for the French Revolution Lab Map Room.
   Coastlines, borders, departments, rivers, and lakes: Natural Earth (public domain), simplified.
   The 1812 and 1815 shading is built from today's countries and regions, so it is approximate.
   Generated file: rebuild it with tools/make_maps_fr.mjs rather than editing it by hand. */\n`;
fs.writeFileSync("maps-data.js", hdr + "window.LAB_MAPS = " + JSON.stringify({france, inset, europe}) + ";\n");
const sz = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "string" ? v.length : (typeof v === "object" ? sz(v) : v)]));
console.error("size", fs.statSync("maps-data.js").size, JSON.stringify(sz({france, inset, europe})));
