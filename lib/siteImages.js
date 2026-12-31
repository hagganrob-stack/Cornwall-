import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Header photos (files in public/images/). They came from Unsplash, whose licence allows this use.
// The photographers aren't recorded yet. Once known, give each photo its own credit:
// { photographer: 'Name', licence: 'Unsplash', sourceUrl: 'https://unsplash.com/photos/...' }
const UNSPLASH = { photographer: 'Unsplash', licence: null, sourceUrl: 'https://unsplash.com/' };

export const CATEGORY_HEROES = {
  home: {
    src: '/images/home-hero.jpg',
    alt: 'Families paddling in clear turquoise water on a sandy Cornish beach under a blue sky',
    position: 'object-[50%_60%]',
    credit: UNSPLASH,
  },
  towns: {
    src: '/images/towns-hero.jpg',
    alt: 'Fishing boats moored in a calm Cornish harbour, with houses climbing the hillside behind',
    position: 'object-[50%_55%]',
    credit: UNSPLASH,
  },
  beaches: {
    src: '/images/beaches-hero.jpg',
    alt: 'Aerial view of turquoise water and pale sandy beaches curving round to a harbour town and headland',
    position: 'object-[50%_45%]',
    credit: UNSPLASH,
  },
  dogs: {
    src: '/images/dogs-hero.jpg',
    alt: 'A happy golden-brown dog lying on a pebble beach with the sea behind',
    position: 'object-[50%_40%]',
    credit: UNSPLASH,
  },
  thingsToDo: {
    src: '/images/things-to-do-hero.jpg',
    alt: 'Two surfers in wetsuits running along the wet sand with their boards, waves breaking behind them',
    position: 'object-[50%_55%]',
    credit: UNSPLASH,
  },
  food: {
    src: '/images/food-hero.jpg',
    alt: 'A plate of seafood linguine with mussels, clams and prawns',
    position: 'object-[50%_50%]',
    credit: UNSPLASH,
  },
};

// True when the photo file is in public/images/ (lets a page fall back to its plain header until then).
export function heroAvailable(hero) {
  return Boolean(hero) && existsSync(join(process.cwd(), 'public', hero.src));
}
