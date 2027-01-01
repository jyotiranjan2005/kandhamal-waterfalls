import { getCollection } from 'astro:content';
import type { WaterfallContent } from '../content.config';

export {
  getWaterfallGallery,
  hasValidCoordinates,
  isConfiguredMediaUrl,
  isConfiguredYouTubeId,
  type WaterfallCoordinates,
} from './waterfall-schema';

export type Waterfall = WaterfallContent;

export const waterfallAreaGroups = [
  'Phulbani & Chakapad',
  'Daringbadi & Mandasaru',
  'G. Udayagiri, Raikia & Kalinga Ghati',
  'Baliguda, Kotagarh, Tumudibandha & Belghar',
  'Other Interior & Lesser-Known Falls',
] as const;

export const catalogTargetCount = 30;

export async function getWaterfalls(): Promise<Waterfall[]> {
  const entries = await getCollection('waterfalls');
  if (entries.length !== catalogTargetCount) {
    throw new Error(`Expected ${catalogTargetCount} waterfall JSON records, found ${entries.length}`);
  }

  const records = entries.map(({ data }) => data).sort((left, right) => left.catalogOrder - right.catalogOrder);
  const slugs = new Set(records.map(({ slug }) => slug));
  const catalogOrders = new Set(records.map(({ catalogOrder }) => catalogOrder));
  if (slugs.size !== records.length || catalogOrders.size !== records.length) {
    throw new Error('Waterfall JSON records must have unique slugs and catalogOrder values');
  }
  if (records.some(({ catalogOrder }, index) => catalogOrder !== index)) {
    throw new Error('Waterfall JSON catalogOrder values must be sequential starting at zero');
  }
  return records;
}
