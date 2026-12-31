'use client';
// Drive times in the browser. /drive.bin is a square table of minutes, one byte per pair (255 = no route).
// We fetch only the rows we need; if the server ignores ranges and sends the whole file, we keep it.
import { useEffect, useState } from 'react';

let whole = null;
const rows = new Map();
function loadRow(i, size) {
  if (whole) return Promise.resolve(whole.subarray(i * size, (i + 1) * size));
  if (!rows.has(i)) {
    rows.set(i, fetch('/drive.bin', { headers: { Range: `bytes=${i * size}-${(i + 1) * size - 1}` } }).then(async (r) => {
      if (!r.ok) throw new Error(`drive.bin ${r.status}`);
      const b = new Uint8Array(await r.arrayBuffer());
      if (b.length === size) return b;
      whole = b;
      return b.subarray(i * size, (i + 1) * size);
    }).catch((e) => { rows.delete(i); throw e; }));
  }
  return rows.get(i);
}

// useDrive(list of row numbers, table size) → (from, to) => minutes or null. Null until loaded, or if there's no road.
export function useDrive(ids, size) {
  const [got, setGot] = useState({});
  const key = [...new Set(ids.filter((i) => i != null))].sort((a, b) => a - b).join(',');
  useEffect(() => {
    if (!key || !size) return;
    let live = true;
    const want = key.split(',').map(Number);
    Promise.all(want.map((i) => loadRow(i, size).then((r) => [i, r], () => null))).then((all) => live && setGot((g) => ({ ...g, ...Object.fromEntries(all.filter(Boolean)) })));
    return () => { live = false; };
  }, [key, size]);
  return (a, b) => { const m = got[a]?.[b]; return m == null || m === 255 ? null : m; };
}
export async function driveRow(i, size) {
  const r = await loadRow(i, size);
  return (to) => (r[to] === 255 ? null : r[to]);
}
