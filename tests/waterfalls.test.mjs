import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import {
  getWaterfallGallery,
  isConfiguredMediaUrl,
  isConfiguredYouTubeId,
} from '../src/data/waterfall-schema.ts';

const waterfallDirectory = new URL('../src/content/waterfalls/', import.meta.url);
const waterfallFiles = (await readdir(waterfallDirectory))
  .filter((fileName) => fileName.endsWith('.json'))
  .sort();
const waterfalls = (await Promise.all(waterfallFiles.map(async (fileName) => {
  const contents = await readFile(new URL(fileName, waterfallDirectory), 'utf8');
  return JSON.parse(contents);
}))).sort((left, right) => left.catalogOrder - right.catalogOrder);

const requiredFields = [
  'slug',
  'catalogOrder',
  'name',
  'aliases',
  'areaGroup',
  'block',
  'region',
  'heightFt',
  'river',
  'bestMonths',
  'bestSeason',
  'distanceFromHub',
  'nearbyNotes',
  'entryFee',
  'roadCondition',
  'difficulty',
  'coordinates',
  'youtubeId',
  'heroClipUrl',
  'coverImage',
  'gallery',
  'description',
  'tips',
  'sources',
];
const nullableStringFields = [
  'areaGroup',
  'block',
  'region',
  'river',
  'bestMonths',
  'bestSeason',
  'distanceFromHub',
  'entryFee',
  'roadCondition',
  'difficulty',
  'youtubeId',
  'heroClipUrl',
  'coverImage',
  'description',
];
const requiredArrayFields = ['aliases', 'nearbyNotes', 'gallery', 'tips', 'sources'];

test('all catalog records have the complete waterfall shape', () => {
  assert.equal(waterfalls.length, 30);
  assert.equal(new Set(waterfalls.map(({ slug }) => slug)).size, 30);
  assert.deepEqual(waterfalls.map(({ catalogOrder }) => catalogOrder), Array.from({ length: 30 }, (_, index) => index));

  for (const waterfall of waterfalls) {
    assert.deepEqual(Object.keys(waterfall).sort(), [...requiredFields].sort(), `${waterfall.slug} must only contain schema fields`);
    for (const field of requiredFields) {
      assert.ok(Object.hasOwn(waterfall, field), `${waterfall.slug} is missing ${field}`);
    }
    const fileName = `${waterfall.slug}.json`;
    assert.ok(waterfallFiles.includes(fileName), `${fileName} must be the record file`);
    assert.ok(typeof waterfall.slug === 'string' && waterfall.slug.length > 0);
    assert.ok(typeof waterfall.name === 'string' && waterfall.name.length > 0);
    for (const field of nullableStringFields) {
      assert.ok(waterfall[field] === null || typeof waterfall[field] === 'string', `${waterfall.slug}.${field} must be a string or null`);
    }
    assert.ok(Object.hasOwn(waterfall, 'heightFt'));
    assert.ok(waterfall.heightFt === null || (Number.isFinite(waterfall.heightFt) && waterfall.heightFt >= 0));
    for (const field of requiredArrayFields) {
      assert.ok(Array.isArray(waterfall[field]), `${waterfall.slug}.${field} must be an array`);
    }
    assert.ok(Object.hasOwn(waterfall, 'coordinates'));
    if (waterfall.coordinates !== null) {
      assert.deepEqual(Object.keys(waterfall.coordinates).sort(), ['lat', 'lng']);
      assert.ok(Number.isFinite(waterfall.coordinates.lat));
      assert.ok(Number.isFinite(waterfall.coordinates.lng));
    }
  }
});

test('Putudi contains the supplied details but not example media placeholders', () => {
  const putudi = waterfalls.find(({ slug }) => slug === 'putudi');
  assert.ok(putudi);
  assert.equal(putudi.name, 'Putudi Waterfall');
  assert.equal(putudi.region, 'Phulbani');
  assert.equal(putudi.heightFt, 60);
  assert.equal(putudi.river, 'Salunki River');
  assert.equal(putudi.distanceFromHub, '~18 km from Phulbani town');
  assert.equal(putudi.bestSeason, 'October – March');
  assert.equal(putudi.difficulty, 'Moderate');
  assert.equal(putudi.roadCondition, 'Paved road initially, followed by an off-road forest stretch');
  assert.deepEqual(putudi.coordinates, { lat: 20.419, lng: 84.178 });
  assert.match(putudi.description, /wide rocky basin and scenic viewpoint/);
  assert.equal(putudi.youtubeId, null);
  assert.equal(putudi.coverImage, null);
  assert.deepEqual(putudi.gallery, []);
});

test('example YouTube and media placeholders cannot become configured assets', async () => {
  assert.equal(isConfiguredYouTubeId('YOUR_PUTUDI_VIDEO_ID'), false);
  assert.equal(isConfiguredMediaUrl('https://media.yourdomain.com/putudi/cover.webp'), false);
  assert.deepEqual(getWaterfallGallery({
    coverImage: 'https://media.yourdomain.com/putudi/cover.webp',
    gallery: ['https://media.yourdomain.com/putudi/01.webp'],
  }), []);
  assert.equal(isConfiguredYouTubeId('dQw4w9WgXcQ'), true);
  assert.equal(isConfiguredMediaUrl('https://media.kandhamal.org/putudi/cover.webp'), true);

  const renderedPutudi = await readFile(new URL('../dist/waterfalls/putudi/index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(renderedPutudi, /YOUR_PUTUDI_VIDEO_ID|media\.yourdomain\.com/i);
  assert.match(renderedPutudi, /Putudi Waterfall/);
  assert.match(renderedPutudi, /20\.419, 84\.178/);
  const renderedPakdajhar = await readFile(new URL('../dist/waterfalls/pakdajhar/index.html', import.meta.url), 'utf8');
  assert.match(renderedPakdajhar, /Not yet verified/);
  assert.match(renderedPakdajhar, /No video linked yet/);
});
