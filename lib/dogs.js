// Council dog rules in a compact form shared by the map, planner and dog calendar.
// rule: null (no Council restriction) or { type: 'ban' | 'leads', from: 'MM-DD', to: 'MM-DD', hf, ht }
export const dogRule = (d) => (d.local ? { type: d.local.type, from: d.local.from, to: d.local.to, hf: d.local.hf, ht: d.local.ht, local: 1 } : d.councilListed ? { type: d.restriction === 'leads' ? 'leads' : 'ban', from: d.allYear ? '01-01' : d.from, to: d.allYear ? '12-31' : d.to, hf: d.hoursFrom, ht: d.hoursTo } : null);
export const inForce = (rule, mmdd) => !!rule && (rule.from <= rule.to ? mmdd >= rule.from && mmdd <= rule.to : mmdd >= rule.from || mmdd <= rule.to);
export const inMonth = (rule, m) => {
  if (!rule) return false;
  const f = +rule.from.slice(0, 2), t = +rule.to.slice(0, 2);
  return f <= t ? m >= f && m <= t : m >= f || m <= t;
};
// ", 10am to 6pm", or ", all day" when a rule has no hours.
export const hours = (r) => (r.hf ? `, ${hour(r.hf)} to ${hour(r.ht)}` : ', all day');
export const hour = (hhmm) => (hhmm ? `${+hhmm.slice(0, 2) % 12 || 12}${hhmm.endsWith(':00') ? '' : `.${hhmm.slice(3)}`}${+hhmm.slice(0, 2) < 12 ? 'am' : 'pm'}` : '');
