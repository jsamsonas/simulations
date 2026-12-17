// Builds maps-data.js for the War of 1812 Lab Map Room.
// Run with Node from a folder where world-atlas@2.0.2, us-atlas@3.0.1, @geo-maps/earth-lakes-1km@0.6.0,
// topojson-client@3 and d3-geo@3 are installed (npm i), then copy the maps-data.js it writes into this lab.
// Sources: Natural Earth via world-atlas (countries, land) and us-atlas (states), public domain;
// lakes: @geo-maps/earth-lakes-1km (© OpenStreetMap contributors, ODbL).
import fs from "fs";
import * as topo from "topojson-client";
import * as d3 from "d3-geo";
const read = p => JSON.parse(fs.readFileSync(p, "utf8"));
const LON0 = -97.5, LON1 = -59.5, LAT0 = 24.3, LAT1 = 49.8, W = 900;
const COS = Math.cos(((LAT0 + LAT1) / 2) * Math.PI / 180), K = W / ((LON1 - LON0) * COS), H = Math.round((LAT1 - LAT0) * K);
const P = ([lon, lat]) => [(lon - LON0) * K * COS, (LAT1 - lat) * K];
function proj(geom){
  const f = c => typeof c[0] === "number" ? P(c) : c.map(f);
  if (geom.type === "GeometryCollection") return {type:"GeometryCollection", geometries: geom.geometries.map(proj)};
  if (geom.type === "Feature") return {...geom, geometry: proj(geom.geometry)};
  if (geom.type === "FeatureCollection") return {...geom, features: geom.features.map(proj)};
  return {type: geom.type, coordinates: f(geom.coordinates)};
}
const id = d3.geoIdentity().clipExtent([[-6, -6], [W + 6, H + 6]]);
const path = d3.geoPath(id).digits(1);
const P1 = g => (path(proj(g)) || "").replace(/(\.\d)\d+/g, "$1");
// drop tiny rings to keep the file small
function bigOnly(g, min){
  const keep = poly => Math.abs(d3.geoArea({type:"Polygon", coordinates: poly})) > min;
  if (g.type === "Polygon") return keep(g.coordinates) ? g : null;
  if (g.type === "MultiPolygon") { const c = g.coordinates.filter(keep); return c.length ? {type:"MultiPolygon", coordinates:c} : null; }
  return g;
}
const world = read("node_modules/world-atlas/countries-50m.json");
const countries = topo.feature(world, world.objects.countries).features;
const byName = n => countries.find(c => c.properties.name === n).geometry;
const land = topo.feature(read("node_modules/world-atlas/land-50m.json"), read("node_modules/world-atlas/land-50m.json").objects.land);
const us = read("node_modules/us-atlas/states-10m.json");
const states = topo.feature(us, us.objects.states).features;
const st = n => states.find(s => s.properties.name === n).geometry;
const stateMesh = topo.mesh(us, us.objects.states, (a, b) => a !== b);
const lakes = read("node_modules/@geo-maps/earth-lakes-1km/map.geo.json");
const inBox = poly => { const [[x0,y0],[x1,y1]] = d3.geoBounds({type:"Polygon", coordinates: poly}); return x1 > LON0 && x0 < LON1 && y1 > LAT0 && y0 < LAT1; };
// lakes come as one MultiPolygon; keep the ones in the map area that are big enough to see (Lake Champlain and up)
const notLagoon = p => { const [[x0,y0],[x1,y1]] = d3.geoBounds({type:"Polygon", coordinates:p}); return !(x0 < -96.5 && y1 < 29.5); };
function dp(pts, eps){            // Douglas-Peucker on [lon,lat] points, tolerance in map pixels
  if (pts.length < 4) return pts;
  const q = pts.map(P); const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length-1] = 1;
  const stack = [[0, pts.length-1]];
  while (stack.length){ const [a,b] = stack.pop(); let md = 0, mi = -1;
    const [ax,ay] = q[a], [bx,by] = q[b], dx = bx-ax, dy = by-ay, L = Math.hypot(dx,dy) || 1e-9;
    for (let i=a+1;i<b;i++){ const d = Math.abs(dy*(q[i][0]-ax) - dx*(q[i][1]-ay)) / L; if (d > md){ md = d; mi = i; } }
    if (md > eps){ keep[mi] = 1; stack.push([a,mi],[mi,b]); } }
  return pts.filter((_,i) => keep[i]);
}
// a closed ring starts and ends on the same point, so split it at the point farthest from the start first
function dpRing(r, eps){
  const q = r.map(P); let far = 1, fd = -1;
  for (let i=1;i<r.length-1;i++){ const d = Math.hypot(q[i][0]-q[0][0], q[i][1]-q[0][1]); if (d > fd){ fd = d; far = i; } }
  const a = dp(r.slice(0, far+1), eps), b = dp(r.slice(far), eps);
  return a.concat(b.slice(1));
}
const lakePolys = lakes.geometries[0].coordinates.filter(inBox).filter(notLagoon)
  .filter(p => Math.abs(d3.geoArea({type:"Polygon", coordinates:p})) > 2.0e-5)
  .map(p => [dpRing(p[0], 0.6)]).filter(p => p[0].length >= 4);
console.error("lakes kept:", lakePolys.length);
const lakeF = [{type:"Feature", properties:{}, geometry:{type:"MultiPolygon", coordinates: lakePolys}}];
const minLand = 4e-6;
const out = {
  w: W, h: H, lon0: LON0, lat1: LAT1, cos: +COS.toFixed(6), k: +K.toFixed(5),
  land: P1(bigOnly(land.geometry || land.features?.[0]?.geometry || land, minLand) || land),
  us: P1(bigOnly(byName("United States of America"), minLand)),
  ca: P1(bigOnly(byName("Canada"), minLand)),
  fl: P1(st("Florida")),
  tx: P1(st("Texas")),
  states: P1(stateMesh),
  lakes: P1({type:"FeatureCollection", features: lakeF}),
};
const hdr = `/* Map shapes for the War of 1812 Lab Map Room.
   Countries, coastlines and state lines: Natural Earth (public domain) via world-atlas and us-atlas, simplified.
   Lakes: @geo-maps/earth-lakes-1km (simplified), © OpenStreetMap contributors (ODbL).
   Generated file: rebuild it with make_maps_1812.mjs rather than editing it by hand. */\n`;
fs.writeFileSync("maps-data.js", hdr + "window.LAB_MAPS = " + JSON.stringify({w1812: out}) + ";\n");
console.error("size", fs.statSync("maps-data.js").size, "W", W, "H", H, Object.fromEntries(Object.entries(out).map(([k,v]) => [k, typeof v === "string" ? v.length : v])));
