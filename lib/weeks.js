import { WEEKS } from '../data/weeks';
import { beachBySlug, attractionBySlug, foodBySlug, townBySlug, displayName, heroImage, imgSrc, isLifeguarded, has, featureYes } from './data';
import { drive } from './driveServer';
import { encodeWeek } from './week-link';

const GET = { b: beachBySlug, t: attractionBySlug, f: foodBySlug };
const BASE = { b: '/beaches/', t: '/things-to-do/', f: '/food-and-drink/' };
export const placeOf = ([k, s]) => {
  const p = GET[k](s);
  if (!p) throw new Error(`Ready-made week points at a place we don't have: ${k}/${s}`);
  return { k, s, p, name: k === 'b' ? displayName(p) : p.customTitle || p.name, href: `${BASE[k]}${s}/` };
};
export const weeks = WEEKS.map((w) => {
  const town = townBySlug(w.base);
  const days = w.days.map(([title, text, items]) => ({ title, text, items: items.map(placeOf).map((x) => ({ ...x, drive: drive(`w/${w.base}`, `${x.k}/${x.s}`) })) }));
  const lead = placeOf(w.photo);
  return { ...w, town, days, img: heroImage(lead.p), imgName: lead.name, plan: `/my-week/${encodeWeek({ start: '', base: w.base, dog: w.dog, kids: w.kids, items: days.flatMap((d, i) => d.items.map((x) => ({ k: x.k, s: x.s, d: i + 1 }))) })}` };
});
// Longest first on the page a visitor picks from; the short trips have their own section.
export const fullWeeks = weeks.filter((w) => w.days.length === 7);
export const shortTrips = weeks.filter((w) => w.days.length < 7);
const COUNT = ['', '', '', 'Three', 'Four', 'Five', 'Six', 'Seven'];
export const dayCount = (w) => COUNT[w.days.length];
export const weekBySlug = (s) => weeks.find((w) => w.slug === s);
export const facts = ({ k, p }) => (k === 'b' ? [isLifeguarded(p) && 'Lifeguards in season', p.dogs.councilListed ? 'Summer dog rules' : 'No Council dog rule'] : k === 't' ? [has(p.rainyDay) && 'Under cover', p.entry.value === 'free' && 'Free'] : [featureYes(p, 'dogFriendly') && 'Dogs welcome', featureYes(p, 'familyFriendly') && 'Good with children']).filter(Boolean);
export { imgSrc };
