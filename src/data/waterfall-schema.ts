import type { WaterfallContent } from '../content.config';

export type Waterfall = WaterfallContent;
export type WaterfallCoordinates = NonNullable<Waterfall['coordinates']>;

export function hasValidCoordinates(
  coordinates: WaterfallCoordinates | null,
): coordinates is WaterfallCoordinates {
  return Boolean(
    coordinates
      && Number.isFinite(coordinates.lat)
      && Number.isFinite(coordinates.lng)
      && coordinates.lat >= -90
      && coordinates.lat <= 90
      && coordinates.lng >= -180
      && coordinates.lng <= 180,
  );
}

export function isConfiguredYouTubeId(youtubeId: string | null): youtubeId is string {
  return Boolean(youtubeId?.trim() && !/\bYOUR_[A-Z0-9_]+\b/i.test(youtubeId));
}

export function isConfiguredMediaUrl(url: string | null): url is string {
  if (!url?.trim() || /\bYOUR_[A-Z0-9_]+\b/i.test(url)) return false;
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.toLowerCase();
    return parsedUrl.protocol === 'https:'
      && hostname !== 'yourdomain.com'
      && !hostname.endsWith('.yourdomain.com');
  } catch {
    return false;
  }
}

export function getWaterfallGallery(waterfall: Pick<Waterfall, 'coverImage' | 'gallery'>): string[] {
  return [waterfall.coverImage, ...waterfall.gallery].filter(isConfiguredMediaUrl);
}
