#!/usr/bin/env node
// Builds public/map/coast.svg: simplified coastline shapes for the illustrated maps. Pages draw them with
// <use href="/map/coast.svg#cornwall">, so the file is downloaded once and coloured by each page's CSS.
// Source: ONS Counties and Unitary Authorities (May 2023) UK BGC, Open Government Licence v3.0.
// Usage: node scripts/coastline.mjs [path/to/downloaded.geojson]   (downloads it when no path is given)
import fs from 'node:fs/promises';
import { project, MAP } from '../lib/projection.js';

const API = "https://services1.arcgis.com/ESMARspQHYMw9BZ9/arcgis/rest/services/Counties_and_Unitary_Authorities_May_2023_UK_BGC/FeatureServer/0/query?where=CTYUA23CD%20IN%20('E06000052','E10000008','E06000026')&outFields=CTYUA23CD&outSR=4326&f=geojson";
const geo = process.argv[2] ? JSON.parse(await fs.readFile(process.argv[2], 'utf8')) : await (await fetch(API)).json();

// Douglas-Peucker in map units.
function simplify(pts, tol) {
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
    let best = 0, at = -1;
    for (let i = a + 1; i < b; i++) {
      const d = len ? Math.abs(dy * (pts[i][0] - ax) - dx * (pts[i][1] - ay)) / len : Math.hypot(pts[i][0] - ax, pts[i][1] - ay);
      if (d > best) { best = d; at = i; }
    }
    if (best > tol) { keep[at] = 1; stack.push([a, at], [at, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const area = (p) => Math.abs(p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0) / 2);

function toPath(feature, tol, minArea) {
  const polys = feature.geometry.type === 'Polygon' ? [feature.geometry.coordinates] : feature.geometry.coordinates;
  return polys
    .map((rings) => rings[0].map(([lng, lat]) => project(lat, lng)))
    .filter((r) => area(r) > minArea && r.some(([x, y]) => x > -60 && x < MAP.w + 60 && y > -60 && y < MAP.h + 60))
    .map((r) => {
      // Split the closed ring at its farthest point so the simplifier has two real end points.
      let far = 0, d = 0;
      r.forEach(([x, y], i) => { const k = Math.hypot(x - r[0][0], y - r[0][1]); if (k > d) { d = k; far = i; } });
      const s = [...simplify(r.slice(0, far + 1), tol), ...simplify(r.slice(far), tol).slice(1, -1)];
      return 'M' + s.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z';
    })
    .join('');
}
const by = (c) => geo.features.find((f) => f.properties.CTYUA23CD === c);
const cornwall = toPath(by('E06000052'), 0.55, 1.5);
const devon = toPath(by('E10000008'), 1.5, 20) + toPath(by('E06000026'), 1.5, 20);
await fs.mkdir('public/map', { recursive: true });
await fs.writeFile(
  'public/map/coast.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAP.w} ${MAP.h}"><!-- Source: Office for National Statistics licensed under the Open Government Licence v3.0. Contains OS data (c) Crown copyright and database right 2023. --><defs><path id="cornwall" stroke-linejoin="round" d="${cornwall}"/><path id="devon" stroke-linejoin="round" d="${devon}"/></defs></svg>\n`
);
console.log('cornwall', cornwall.length, 'devon', devon.length);
