// Sun position and sunrise/sunset, worked out from astronomy (no API). Runs in the browser and on the server.
// Accurate to about a minute, which is plenty for "is this beach in the sun?".
const RAD = Math.PI / 180;
export const CORNWALL = { lat: 50.3, lng: -5.0 };

export function sunPosition(ms, lat = CORNWALL.lat, lng = CORNWALL.lng) {
  const d = ms / 86400000 - 10957.5; // days since J2000
  const M = RAD * (357.5291 + 0.98560028 * d);
  const L = M + RAD * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) + RAD * 102.9372 + Math.PI;
  const e = RAD * 23.4397;
  const dec = Math.asin(Math.sin(e) * Math.sin(L));
  const ra = Math.atan2(Math.sin(L) * Math.cos(e), Math.cos(L));
  const H = RAD * (280.16 + 360.9856235 * d) + RAD * lng - ra;
  const phi = RAD * lat;
  const alt = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi));
  return { alt: alt / RAD, az: ((az / RAD + 180) % 360 + 360) % 360 };
}

export const dayStart = (iso) => Date.parse(`${iso}T00:00:00Z`);
export const at = (iso, minutes) => dayStart(iso) + minutes * 60000;

// Sunrise and sunset as UTC minutes of the day.
export function sunTimes(iso, lat, lng) {
  let rise = null, set = null, prev = sunPosition(at(iso, 0), lat, lng).alt + 0.833;
  for (let m = 5; m <= 1440; m += 5) {
    const a = sunPosition(at(iso, m), lat, lng).alt + 0.833;
    if (prev < 0 && a >= 0) rise = m - 5 + (5 * -prev) / (a - prev);
    if (prev >= 0 && a < 0) set = m - 5 + (5 * prev) / (prev - a);
    prev = a;
  }
  return { rise: Math.round(rise), set: Math.round(set) };
}

const TIME = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Europe/London' });
export const clock = (ms) => TIME.format(ms).replace(/\s?([ap])\.?m\.?/i, (_, x) => `${x.toLowerCase()}m`).replace(':', '.');
const DAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' });
export const todayISO = () => DAY.format(Date.now());
export const addDays = (iso, n) => new Date(dayStart(iso) + n * 86400000).toISOString().slice(0, 10);
export const niceDate = (iso, opts = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { ...opts, timeZone: 'UTC' });

// Smallest angle between two compass bearings, 0 to 180.
export const angle = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
export const FACING = 60; // a beach "faces the sun" when it is within this many degrees of straight ahead
export const facesSun = (bearing, sun) => bearing != null && sun.alt > 2 && angle(bearing, sun.az) <= FACING;
// Sheltered: the wind blows from behind the beach, off the land.
export const sheltered = (bearing, windFrom) => bearing != null && angle(bearing, windFrom) >= 120;

export const COMPASS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
export const compassName = (deg) => COMPASS[Math.round(deg / 45) % 8];
