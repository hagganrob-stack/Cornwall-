import STAYS from '../../data/stays.json';
export const dynamic = 'force-static';
export const GET = () => Response.json(STAYS.map((s) => ({ n: s.name, k: s.kind, t: s.town, km: s.km, web: s.web || undefined, osm: s.osm })));
