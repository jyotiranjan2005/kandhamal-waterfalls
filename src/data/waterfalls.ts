export type WaterfallCoordinates = {
  latitude: number;
  longitude: number;
};

export type Waterfall = {
  slug: string;
  name: string;
  aliases: string[];
  areaGroup: string | null;
  block: string | null;
  region: string | null;
  height: string | null;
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
  galleryUrls: string[];
  tips: string[];
  sources: string[];
};

export function hasValidCoordinates(
  coordinates: WaterfallCoordinates | null,
): coordinates is WaterfallCoordinates {
  return Boolean(
    coordinates
      && Number.isFinite(coordinates.latitude)
      && Number.isFinite(coordinates.longitude)
      && coordinates.latitude >= -90
      && coordinates.latitude <= 90
      && coordinates.longitude >= -180
      && coordinates.longitude <= 180,
  );
}

type SuppliedNotes = Partial<Pick<Waterfall, 'aliases' | 'distanceFromHub' | 'nearbyNotes' | 'river'>>;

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
    height: null,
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
    galleryUrls: [],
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
  namedLocation('putudi', 'Putudi', phulbaniGroup, {
    distanceFromHub: '~18 km from Phulbani',
    river: 'Salunki River',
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
