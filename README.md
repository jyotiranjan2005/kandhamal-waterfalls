# Kandhamal Waterfalls

A lightweight Astro site and carefully sourced catalog foundation for a field guide to Kandhamal's waterfalls. Its 30 names, five group labels, alternate spellings, and supplied notes come from the user's list and have not been independently verified. Putudi also has user-supplied height, season, difficulty, road, coordinate, description, and tip details; these have not been independently verified. Media examples that use placeholder IDs or the `media.yourdomain.com` host are not configured as catalog assets or rendered. Unsupported values for other entries remain empty rather than guessed.

## Run locally

Requires Node.js 18.17.1 or later.

```sh
npm install
npm run dev
npm run check
npm run build
npm run test:waterfalls
npm run preview
```

The static build is written to `dist/`. Cloudflare Pages can use `npm run build` and `dist` as its build command and output directory. This repository does not deploy or upload anything.
The focused catalog test uses Node's built-in TypeScript stripping and therefore needs Node.js 22.6 or later; the site build itself supports the Node.js version listed below.

## Add verified waterfall information

Edit the matching JSON file in `src/content/waterfalls/`. Those 30 files are the catalog source of truth; Astro loads and validates them with the strict schema in `src/content.config.ts`, and `src/data/waterfalls.ts` supplies them to the pages in catalog order. The file name must match the record's `slug`, and `catalogOrder` preserves the current listing order. Placeholder video and media examples use the canonical unknown values (`youtubeId: null`, `coverImage: null`, `gallery: []`) rather than fake asset URLs. Each record supports:

- `slug`, `name`, `aliases`, `areaGroup`, `block`, and `region`
- `heightFt`, `river`, `bestMonths`, `bestSeason`, `distanceFromHub`, `roadCondition`, `entryFee`, and `difficulty`
- `coordinates` (`lat`, `lng`), `youtubeId`, `coverImage`, `gallery`, `description`, `heroClipUrl`, `nearbyNotes`, and `tips`
- `sources`, an array of URLs documenting the information

Use `null` or an empty array while a value is unknown. All 30 records have the complete shape and the focused test validates required keys and placeholder filtering. Putudi's supplied coordinate values appear on the map with an explicit unverified warning; the Leaflet map plots only records with valid coordinate pairs and uses OpenStreetMap tiles. Do not turn a supplied group into a specific block assignment or treat user-provided details as verified facts. The five-day planner can copy user-provided area groups into editable day slots, but does not estimate road routes, proximity, or travel times. Video IDs and HTTPS media URLs are filtered for the supplied placeholder patterns before rendering. Images and clips load lazily or on their respective pages. Do not commit raw video or unoptimized camera files.

The homepage's slow-motion background clip is configured in `src/data/site-config.ts`. Leave it `null` until a verified, licensed, externally hosted clip and optional poster URL are available. Ambient clips respect the user's reduced-motion preference.

## Site URL and sitemap

`SITE_URL` sets Astro's canonical URL and the origin used by the sitemap and `robots.txt`. The build currently falls back to `https://kandhamal-waterfalls.pages.dev` as an assumed Cloudflare Pages hostname; no production domain has been confirmed. Set `SITE_URL` to the actual HTTPS site origin before deploying.
