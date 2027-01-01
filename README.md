# Kandhamal Waterfalls

A lightweight Astro site and carefully sourced catalog foundation for a field guide to Kandhamal's waterfalls. Its 30 names, five group labels, alternate spellings, and supplied distance/river/nearby notes come from the user's list and have not been independently verified. Coordinates, heights, access, video, and photo data were not supplied; those fields remain empty rather than being guessed.

## Run locally

Requires Node.js 18.17.1 or later.

```sh
npm install
npm run dev
npm run check
npm run build
npm run preview
```

The static build is written to `dist/`. Cloudflare Pages can use `npm run build` and `dist` as its build command and output directory. This repository does not deploy or upload anything.

## Add verified waterfall information

Edit `src/data/waterfalls.ts`. Each record supports:

- `slug`, `name`, `aliases`, `areaGroup`, `block`, and `region`
- `height`, `river`, `bestMonths`, `bestSeason`, `distanceFromHub`, `roadCondition`, `entryFee`, and `difficulty`
- `coordinates` (`latitude`, `longitude`), `youtubeId`, `heroClipUrl`, `galleryUrls`, `nearbyNotes`, and `tips`
- `sources`, an array of URLs documenting the information

Use `null` or an empty array while a value is unknown. The current 30 names, five group labels, aliases, distance notes, and the Putudi river note were provided by the user and have not been independently verified. Do not turn a supplied group into a specific block assignment; keep `block` and other unsupported facts blank. Detail pages, area filters, and map pins are generated from these records. The Leaflet map plots only records with coordinates and uses OpenStreetMap tiles. The five-day planner can copy user-supplied area groups into editable day slots, but does not estimate road routes, proximity, or travel times. Video embeds use YouTube's privacy-enhanced domain and load only when a record has a video ID. Images and clips are external URLs and load lazily or on their respective pages. Do not commit raw video or unoptimized camera files.

The homepage's slow-motion background clip is configured in `src/data/site-config.ts`. Leave it `null` until a verified, licensed, externally hosted clip and optional poster URL are available. Ambient clips respect the user's reduced-motion preference.

## Site URL and sitemap

`SITE_URL` sets Astro's canonical URL and the origin used by the sitemap and `robots.txt`. The build currently falls back to `https://kandhamal-waterfalls.pages.dev` as an assumed Cloudflare Pages hostname; no production domain has been confirmed. Set `SITE_URL` to the actual HTTPS site origin before deploying.
