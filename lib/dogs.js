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

// One plain sentence: can the dog come? Used at the top of beach pages and in the town dog tables.
const dm = (mmdd) => `${+mmdd.slice(3)} ${'January February March April May June July August September October November December'.split(' ')[+mmdd.slice(0, 2) - 1]}`;
export function dogAnswer(d) {
  const r = dogRule(d);
  if (!r) return ['Yes, all year', 'There’s no Council dog restriction here in any month. Private landowners can set their own rules, so check the signs.'];
  const allYear = r.from === '01-01' && r.to === '12-31';
  if (r.type === 'leads') return ['Yes, on a lead', allYear ? 'Dogs should be on a lead all year.' : `Dogs must be on a lead from ${dm(r.from)} to ${dm(r.to)}${r.hf ? `, ${hour(r.hf)} to ${hour(r.ht)}` : ''}. The rest of the year there’s no Council restriction.`];
  if (allYear) return ['No', r.local ? 'Dogs are reported as banned all year, though the beach isn’t on the Council’s list.' : 'The Council bans dogs here all year.'];
  return [r.hf ? 'Yes, but not on summer days' : 'Yes, but not in summer', `Dogs are banned from ${dm(r.from)} to ${dm(r.to)}${r.hf ? `, ${hour(r.hf)} to ${hour(r.ht)}. Outside those hours is fine, and so is the rest of the year` : ', all day. The rest of the year is fine'}.`];
}
