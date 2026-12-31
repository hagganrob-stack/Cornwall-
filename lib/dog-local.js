// Local dog rules that aren't in the Council's order but are reported by Visit Cornwall. We show them as reported.
const V = (s) => `https://www.visitcornwall.com/things-to-do/beaches/${s}`;
export const LOCAL_DOGS = {
  'east-looe-beach': { type: 'ban', from: '01-01', to: '12-31', text: 'Visit Cornwall says dogs are banned all year, although the beach isn’t on the Council’s list.', url: V('east-looe-beach') },
  'mother-ivys-bay': { type: 'leads', from: '01-01', to: '12-31', hf: '10:00', ht: '18:00', text: 'There’s no Council restriction. Visit Cornwall says dogs must be on a lead from 10am to 6pm.', url: V('mother-ivey-s-bay') },
  'porthluney-beach': { type: 'leads', from: '04-01', to: '10-31', text: 'There’s no Council restriction. Visit Cornwall says visitors are asked to keep dogs on leads from April to October.', url: V('porthluney-cove-beach-caerhays') },
};
