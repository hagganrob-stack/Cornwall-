// Drive times at build time, read straight from the table (see lib/drive.js for the browser version).
import fs from 'node:fs';
import path from 'node:path';
import ORDER from '../data/drive-index.json';
import { mins } from './minutes';

export const DRIVE_SIZE = ORDER.length;
const at = new Map(ORDER.map((k, i) => [k, i]));
let bin = null;
const table = () => (bin ||= fs.readFileSync(path.join(process.cwd(), 'public', 'drive.bin')));
export const driveIndex = (k, slug) => at.get(`${k}/${slug}`);
// Minutes by road between two places, or null. Keys look like 'b/fistral-beach'.
export function drive(from, to) {
  const a = at.get(from), b = at.get(to);
  if (a == null || b == null) return null;
  const m = table()[a * DRIVE_SIZE + b];
  return m === 255 ? null : m;
}

// "10 min drive from St Ives", or a short distance when you'd walk it.
export const away = (from, to, km) => { const m = km < 1 ? null : drive(from, to); return km < 0.1 ? 'right here' : km < 1 ? `${Math.round((km * 1000) / 50) * 50} m away` : m == null ? `${km} km away` : `${mins(m)} drive`; };
