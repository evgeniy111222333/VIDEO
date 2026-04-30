# Production Pipeline

## Local Preview

1. Install Node dependencies.
2. Generate GeoJSON from `data/source`.
3. Run Vite.
4. Scrub scenes in the browser.

## Offline Map Hardening

1. Download Natural Earth country/admin boundaries.
2. Fetch Kidal/Gao/Anefis roads and buildings from Overpass.
3. Normalize CRS to WGS84.
4. Build MBTiles/PMTiles with tippecanoe.
5. Point `VITE_TILE_URL` at the local tile artifact.

## Video Export

1. Start or let `export-frames.mjs` start Vite.
2. Puppeteer opens the app at a fixed viewport.
3. For each frame, Puppeteer calls `window.kidalRenderApi.seek(frame / fps)`.
4. PNG frames are written to `renders/frames`.
5. FFmpeg encodes MP4 with CRF 15 and `yuv420p`.

## Production Slice Preset

`npm.cmd run export:slice` renders a short Alkit-focused QA slice from `KIDAL_SLICE_START` for `KIDAL_SLICE_SECONDS` seconds. Defaults:

- start: `930`
- duration: `20`
- frames: `renders/slice-frames`
- output: `renders/kidal_2023_slice.mp4`

## Audio

Audio is optional during render preview. Put final beds and SFX in `public/assets/audio` and set `VITE_ENABLE_AUDIO=true` for browser playback. Final narration/music mixing should still happen in FFmpeg for frame-accurate delivery.
