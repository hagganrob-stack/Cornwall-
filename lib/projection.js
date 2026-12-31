// The one projection used by every illustrated map: equirectangular at Cornwall's latitude,
// fitted to a 1200 x 1120 canvas. Kept tiny because it also runs in the browser.
export const MAP = { w: 1200, h: 1120, west: -5.86, north: 51.0, lat0: 50.4 };
const KX = 1200 / (5.86 - 4.06);
const KY = KX / Math.cos((MAP.lat0 * Math.PI) / 180);
export const project = (lat, lng) => [(lng - MAP.west) * KX, (MAP.north - lat) * KY];
