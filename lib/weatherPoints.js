// Ten spots that stand in for the whole county. Every page uses the nearest one.
export const WEATHER_POINTS = [
  ['Bude', 50.83, -4.55], ['Padstow', 50.54, -4.96], ['Newquay', 50.41, -5.1], ['St Ives', 50.21, -5.48], ['Land’s End', 50.08, -5.69],
  ['The Lizard', 49.97, -5.2], ['Falmouth', 50.15, -5.06], ['Fowey', 50.33, -4.65], ['Looe', 50.35, -4.45], ['Bodmin', 50.47, -4.72],
].map(([n, lat, lng]) => ({ n, lat, lng }));
export const nearestPoint = (lat, lng) => WEATHER_POINTS.reduce((best, p, i) => { const d = (p.lat - lat) ** 2 + ((p.lng - lng) * 0.64) ** 2; return d < best.d ? { d, i } : best; }, { d: Infinity, i: 0 }).i;
