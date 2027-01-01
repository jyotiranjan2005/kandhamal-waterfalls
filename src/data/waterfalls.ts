export type WaterfallCoordinates = {
  lat: number;
  lng: number;
};

export type Waterfall = {
  slug: string;
  name: string;
  aliases: string[];
  areaGroup: string | null;
  block: string | null;
  region: string | null;
  heightFt: number | null;
  river: string | null;
  bestMonths: string | null;
  bestSeason: string | null;
  distanceFromHub: string | null;
  nearbyNotes: string[];
  entryFee: string | null;
  roadCondition: string | null;
  difficulty: string | null;
  coordinates: WaterfallCoordinates | null;
  youtubeId: string | null;
  heroClipUrl: string | null;
  coverImage: string | null;
  gallery: string[];
  description: string | null;
  tips: string[];
  sources: string[];
};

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

type SuppliedNotes = Partial<Pick<
  Waterfall,
  | 'aliases'
  | 'nearbyNotes'
  | 'region'
  | 'heightFt'
  | 'distanceFromHub'
  | 'river'
  | 'bestSeason'
  | 'difficulty'
  | 'roadCondition'
  | 'coordinates'
  | 'youtubeId'
  | 'coverImage'
  | 'gallery'
  | 'description'
  | 'tips'
>>;

function namedLocation(
  slug: string,
  name: string,
  areaGroup: string,
  suppliedNotes: SuppliedNotes = {},
): Waterfall {
  return {
    slug,
    name,
    aliases: [],
    areaGroup,
    block: null,
    region: null,
    heightFt: null,
    river: null,
    bestMonths: null,
    bestSeason: null,
    distanceFromHub: null,
    nearbyNotes: [],
    entryFee: null,
    roadCondition: null,
    difficulty: null,
    coordinates: null,
    youtubeId: null,
    heroClipUrl: null,
    coverImage: null,
    gallery: [],
    description: null,
    tips: [],
    sources: [],
    ...suppliedNotes,
  };
}

export const waterfallAreaGroups = [
  'Phulbani & Chakapad',
  'Daringbadi & Mandasaru',
  'G. Udayagiri, Raikia & Kalinga Ghati',
  'Baliguda, Kotagarh, Tumudibandha & Belghar',
  'Other Interior & Lesser-Known Falls',
] as const;

const [
  phulbaniGroup,
  daringbadiGroup,
  udayagiriGroup,
  baligudaGroup,
  interiorGroup,
] = waterfallAreaGroups;

// Names, groupings, and notes below were supplied by the user; they are not independently verified.
export const waterfalls: Waterfall[] = [
  namedLocation('putudi', 'Putudi Waterfall', phulbaniGroup, {
    region: 'Phulbani',
    heightFt: 60,
    distanceFromHub: '~18 km from Phulbani town',
    river: 'Salunki River',
    bestSeason: 'October – March',
    difficulty: 'Moderate',
    roadCondition: 'Paved road initially, followed by an off-road forest stretch',
    coordinates: { lat: 20.419, lng: 84.178 },
    description: 'Set along the Salunki River inside dense forest, Putudi is one of the best-known waterfalls near Phulbani, featuring a wide rocky basin and scenic viewpoint.',
    tips: [
      'Carry drinking water and snacks; shops are limited near the falls.',
      'Wear footwear with good grip when descending wet rocks.',
    ],
  }),
  namedLocation('pakdajhar', 'Pakdajhar', phulbaniGroup, {
    distanceFromHub: '~21 km from Phulbani / 7 km from Sudrukumpa',
  }),
  namedLocation('katramal', 'Katramal', phulbaniGroup, {
    aliases: ['Katramala'],
    distanceFromHub: '~30 km from Phulbani, via Katringia',
  }),
  namedLocation('urmagarh', 'Urmagarh', phulbaniGroup),
  namedLocation('salunki-river', 'Salunki River', phulbaniGroup),
  namedLocation('pillasalunki', 'Pillasalunki', phulbaniGroup, {
    nearbyNotes: ['Near Pillasalunki Dam'],
  }),
  namedLocation('midubanda', 'Midubanda', daringbadiGroup, {
    aliases: ['Midhubandha'],
    distanceFromHub: '~15–16 km from Daringbadi',
  }),
  namedLocation('dasingbadi', 'Dasingbadi', daringbadiGroup, {
    aliases: ['Daringbadi'],
    distanceFromHub: '~15–25 km from Daringbadi',
  }),
  namedLocation('pisogrundu', 'Pisogrundu', daringbadiGroup, {
    aliases: ['Pisu Glundu'],
    distanceFromHub: '~33 km from Daringbadi',
    nearbyNotes: ['Inside Mandasaru Valley'],
  }),
  namedLocation('mandasaru', 'Mandasaru', daringbadiGroup),
  namedLocation('darbadi', 'Darbadi', daringbadiGroup),
  namedLocation('lovers-point', "Lovers' Point", daringbadiGroup),
  namedLocation('sukedi', 'Sukedi', udayagiriGroup, {
    distanceFromHub: '~21 km from G. Udayagiri / 40 km from Phulbani',
  }),
  namedLocation('andharakoti', 'Andharakoti', udayagiriGroup, {
    nearbyNotes: ['Near Kalinga Ghati'],
  }),
  namedLocation('pangali', 'Pangali', udayagiriGroup),
  namedLocation('kurmingia', 'Kurmingia', udayagiriGroup),
  namedLocation('mukulingia', 'Mukulingia', udayagiriGroup),
  namedLocation('ludu', 'Ludu', baligudaGroup, {
    nearbyNotes: ['Near Subarnagiri / Kotagarh'],
  }),
  namedLocation('belghar', 'Belghar', baligudaGroup),
  namedLocation('kotagarh-sanctuary', 'Kotagarh Sanctuary', baligudaGroup),
  namedLocation('tumudibandha', 'Tumudibandha', baligudaGroup),
  namedLocation('rumadei-salunki', 'Rumadei Salunki', baligudaGroup),
  namedLocation('rainbow', 'Rainbow', baligudaGroup),
  namedLocation('lataa-jharan', 'Lataa Jharan', interiorGroup),
  namedLocation('gudgudi', 'Gudgudi', interiorGroup, {
    aliases: ['Gadgadi'],
  }),
  namedLocation('kurudua', 'Kurudua', interiorGroup),
  namedLocation('kakalbaki', 'Kakalbaki', interiorGroup),
  namedLocation('phisla', 'Phisla', interiorGroup),
  namedLocation('ko-kadra', 'Ko-Kadra', interiorGroup),
  namedLocation('bdahabadi', 'Bdahabadi', interiorGroup),
];

export const catalogTargetCount = 30;
