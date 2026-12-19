// Builds maps-data.js for the Columbian Exchange Lab Map Room. No npm packages needed.
// Run with Node from a folder that holds these Natural Earth GeoJSON files (public domain),
// from github.com/nvkelso/natural-earth-vector (folder geojson/):
//   ne_50m_land.geojson, ne_50m_lakes.geojson
// Then copy the maps-data.js it writes into the columbian-exchange-lab folder.
//   node make_maps_columbian.mjs /path/to/natural-earth-vector/geojson
//
// Two maps: "atlantic" (the Americas, Europe and Africa) and "world" (centered on the Pacific so
// the Manila galleon route fits; it starts at 90°E and wraps all the way around).
import fs from "fs";
import path from "path";
const DIR = process.argv[2] || ".";
const read = f => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));

// An equirectangular frame. cos sets the standard parallel (how wide the map is drawn).
// lon1 may be more than 180: the world map runs from 90°E eastward past 180° to 450 (= 90°E again).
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
const f1 = v => (Math.round(v * 10) / 10).toString();
function ringPath(r){ return "M" + r.map(p => f1(p[0]) + "," + f1(p[1])).join("L") + "Z"; }
function polys(g){ if (!g) return []; if (g.type === "Polygon") return [g.coordinates]; if (g.type === "MultiPolygon") return g.coordinates; return []; }

// polygons -> one SVG path string, clipped and simplified. Each ring is also tried shifted by
// +360° so that a frame running past 180° (the world map) gets everything.
function polyPath(F, geoms, {eps = 0.6, minArea = 2, pad = 6} = {}){
  const out = [];
  for (const g of geoms) for (const poly of polys(g)) for (const ring0 of poly) for (const off of [0, 360]){
    const ring = off ? ring0.map(([x, y]) => [x + off, y]) : ring0;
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

/* ---------- data ---------- */
const land50 = read("ne_50m_land.geojson").features.map(f => f.geometry);
const LAKES = ["Lake Superior", "Lake Michigan", "Lake Huron", "Lake Erie", "Lake Ontario", "Great Slave Lake", "Great Bear Lake", "Lake Winnipeg",
  "Lago Titicaca", "Lago de Nicaragua", "Lake Victoria", "Lake Tanganyika", "Lake Malawi", "Lake Chad", "Lake Ladoga", "Lake Onega", "Lake Baikal", "Lake Balkhash"];
const lakes = read("ne_50m_lakes.geojson").features.filter(f => LAKES.includes(f.properties.name)).map(f => f.geometry);

const ATL = frame(-125, 80, -45, 62, 1000, 0.86);
const WOR = frame(90, 450, -42, 64, 1000, 0.88);
const pack = (F, eps, minArea) => ({
  w: F.W, h: F.H, lon0: F.lon0, lat1: F.lat1, cos: F.cos, k: +F.k.toFixed(5),
  land: polyPath(F, land50, {eps, minArea}),
  lakes: polyPath(F, lakes, {eps, minArea: 0.8})
});
const atlantic = pack(ATL, 0.4, 1.5);
const world = pack(WOR, 0.3, 0.6);
world.wrap = 360;   // longitudes west of 90°E are drawn at lon + 360

const hdr = `/* Map shapes for the Columbian Exchange Lab Map Room.
   Coastlines and lakes: Natural Earth (public domain), simplified.
   Generated file: rebuild it with tools/make_maps_columbian.mjs rather than editing it by hand. */\n`;
fs.writeFileSync("maps-data.js", hdr + "window.LAB_MAPS = " + JSON.stringify({atlantic, world}) + ";\n");
const sz = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "string" ? v.length : v]));
console.error("size", fs.statSync("maps-data.js").size, "atlantic", sz(atlantic), "world", sz(world));
