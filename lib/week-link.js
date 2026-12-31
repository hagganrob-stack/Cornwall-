// The whole plan as a link: #plan=2027-06-05~st-ives~dk~b.kynance-cove.1_t.eden-project.2
export const encodeWeek = (w) => `#plan=${[w.start, w.base, (w.dog ? 'd' : '') + (w.kids ? 'k' : ''), w.items.map((i) => `${i.k}.${i.s}.${i.d}`).join('_')].join('~')}`;
