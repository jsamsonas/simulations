// Builds maps-data.js for the Galileo Lab Map Room. No npm packages needed.
// Run with Node from a folder that holds these Natural Earth GeoJSON files (public domain),
// from github.com/nvkelso/natural-earth-vector (folder geojson/):
//   ne_10m_land.geojson, ne_50m_land.geojson, ne_10m_lakes.geojson, ne_50m_lakes.geojson,
//   ne_10m_rivers_lake_centerlines.geojson, ne_10m_admin_1_states_provinces.geojson
// Then copy the maps-data.js it writes into the galileo-lab folder.
//   node make_maps_galileo.mjs /path/to/natural-earth-vector/geojson
//
// The Italian states of 1632 are built from modern provinces, so their borders are APPROXIMATE
// (the lab labels them that way). Venice's lands across the Adriatic (Istria, Dalmatia) are left out.
import fs from "fs";
import path from "path";
const DIR = process.argv[2] || ".";
const read = f => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));

/* ---------- geometry helpers ---------- */
function frame(lon0, lon1, lat0, lat1, W){
  const cos = Math.cos(((lat0 + lat1) / 2) * Math.PI / 180);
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
const f1 = v => (Math.round(v * 10) / 10).toString();
function ringPath(r){ return "M" + r.map(p => f1(p[0]) + "," + f1(p[1])).join("L") + "Z"; }
function polys(g){ if (!g) return []; if (g.type === "Polygon") return [g.coordinates]; if (g.type === "MultiPolygon") return g.coordinates; return []; }
function lines(g){ if (!g) return []; if (g.type === "LineString") return [g.coordinates]; if (g.type === "MultiLineString") return g.coordinates; return []; }

// polygons (features or geometries) -> one SVG path string, clipped and simplified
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
// lines -> path, keeping only the parts inside the box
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

/* ---------- data ---------- */
const land10 = read("ne_10m_land.geojson").features.map(f => f.geometry);
const land50 = read("ne_50m_land.geojson").features.map(f => f.geometry);
const lakes10 = read("ne_10m_lakes.geojson").features;
const lakes50 = read("ne_50m_lakes.geojson").features;
const rivers = read("ne_10m_rivers_lake_centerlines.geojson").features;
const prov = read("ne_10m_admin_1_states_provinces.geojson").features.filter(f => f.properties.adm0_a3 === "ITA");
const byName = n => { const f = prov.find(p => p.properties.name === n); if (!f) throw new Error("no province " + n); return f.geometry; };

// Italian states about 1632, from modern provinces (approximate)
const STATES = {
  venice: ["Venezia", "Padova", "Rovigo", "Vicenza", "Verona", "Treviso", "Belluno", "Udine", "Pordenone", "Bergamo", "Brescia"],
  tuscany: ["Firenze", "Prato", "Pistoia", "Pisa", "Livorno", "Arezzo", "Siena", "Grosseto"],
  papal: ["Roma", "Viterbo", "Rieti", "Latina", "Frosinone", "Perugia", "Terni", "Ancona", "Macerata", "Fermo", "Ascoli Piceno",
          "Pesaro e Urbino", "Bologna", "Ferrara", "Ravenna", "Forlì-Cesena", "Rimini", "Benevento"],
  spain: ["Milano", "Monza e Brianza", "Lodi", "Pavia", "Como", "Lecco", "Varese", "Cremona", "Novara", "Alessandria",
          "Napoli", "Caserta", "Salerno", "Avellino", "L'Aquila", "Teramo", "Pescara", "Chieti", "Campobasso", "Isernia",
          "Foggia", "Barletta-Andria Trani", "Bari", "Brindisi", "Lecce", "Taranto", "Matera", "Potenza",
          "Cosenza", "Crotene", "Catanzaro", "Reggio Calabria", "Vibo Valentia"]
};

const IT = frame(7.3, 18.6, 40.55, 46.75, 900);
const EU = frame(-10.5, 30.5, 37.0, 58.4, 900);

const italy = {
  w: IT.W, h: IT.H, lon0: IT.lon0, lat1: IT.lat1, cos: +IT.cos.toFixed(6), k: +IT.k.toFixed(5),
  land: polyPath(IT, land10, {eps: 0.5, minArea: 3}),
  lakes: polyPath(IT, lakes10.filter(f => ["Lago di Garda", "Lago di Como", "Lago di Bracciano", "Lake Geneva"].includes(f.properties.name)).map(f => f.geometry), {eps: 0.5, minArea: 1}),
  rivers: linePath(IT, rivers.filter(f => ["Po", "Tevere", "Adige"].includes(f.properties.name)).map(f => f.geometry), 0.6)
};
for (const [k, names] of Object.entries(STATES)) italy[k] = polyPath(IT, names.map(byName), {eps: 0.5, minArea: 1, pad: 8});

const europe = {
  w: EU.W, h: EU.H, lon0: EU.lon0, lat1: EU.lat1, cos: +EU.cos.toFixed(6), k: +EU.k.toFixed(5),
  land: polyPath(EU, land50, {eps: 0.55, minArea: 4}),
  lakes: polyPath(EU, lakes50.map(f => f.geometry), {eps: 0.55, minArea: 6})
};

const hdr = `/* Map shapes for the Galileo Lab Map Room.
   Coastlines, lakes and rivers: Natural Earth (public domain), simplified.
   The Italian states of about 1632 are pieced together from modern provinces (Natural Earth admin-1),
   so their borders are approximate.
   Generated file: rebuild it with tools/make_maps_galileo.mjs rather than editing it by hand. */\n`;
fs.writeFileSync("maps-data.js", hdr + "window.LAB_MAPS = " + JSON.stringify({italy, europe}) + ";\n");
const sz = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "string" ? v.length : v]));
console.error("size", fs.statSync("maps-data.js").size, "italy", sz(italy), "europe", sz(europe));
