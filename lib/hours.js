// Opening hours as minutes, Monday first: [[540,1020]] is 9am to 5pm, [] is closed, null is not listed.
// Closing after midnight runs past 1440.
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
function one(text) {
  const t = text.replace(/[\u202f\u00a0]/g, ' ').trim();
  if (/closed/i.test(t)) return [];
  if (/24 hours/i.test(t)) return [[0, 1440]];
  const out = [];
  for (const part of t.split(',')) {
    const m = part.trim().match(/^(\d{1,2})(?::(\d\d))? ?(am|pm)?\s*[–-]\s*(\d{1,2})(?::(\d\d))? ?(am|pm)$/i);
    if (!m) return null;
    const mer = (m[3] || m[6]).toLowerCase(); // "5–9 pm" means 5pm
    const min = (h, mm, x) => ((+h % 12) + (x === 'pm' ? 12 : 0)) * 60 + +(mm || 0);
    const a = min(m[1], m[2], mer);
    let b = min(m[4], m[5], m[6].toLowerCase());
    if (b <= a) b += 1440;
    out.push([a, b]);
  }
  return out;
}
export function openHours(h) {
  if (h?.value !== 'listed') return undefined;
  const by = new Map(h.days);
  const week = DAYS.map((d) => (by.has(d) ? one(by.get(d)) : null));
  return week.some(Boolean) ? week : undefined;
}
// Is it open at this day (0 = Monday) and minute? → { open, until, next } with minutes of the day.
export function openAt(week, day, min) {
  if (!week) return null;
  for (const [a, b] of week[(day + 6) % 7] || []) if (min + 1440 < b) return { open: true, until: b - 1440 };
  const today = week[day];
  if (!today) return null;
  for (const [a, b] of today) if (min >= a && min < b) return { open: true, until: b };
  const next = today.find(([a]) => a > min);
  return { open: false, next: next ? next[0] : null };
}
export const hm = (m) => { const x = ((m % 1440) + 1440) % 1440, h = Math.floor(x / 60), n = x % 60; return x === 0 ? 'midnight' : x === 720 ? 'noon' : `${h % 12 || 12}${n ? `.${String(n).padStart(2, '0')}` : ''}${h < 12 ? 'am' : 'pm'}`; };
