import { placeIndex } from '../../lib/places';

export const dynamic = 'force-static';
export const GET = () => Response.json(placeIndex());
