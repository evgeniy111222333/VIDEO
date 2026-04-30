# Architecture

The project follows the concept document as three production layers.

## Data Layer

`src/data` contains typed runtime data for scenes. `data/source` contains editable geospatial source tables. `tools/data/prepare_geo.py` converts source rows to generated GeoJSON in `data/geojson`.

The next hardening step is connecting Natural Earth, GADM, Overpass, and DEM downloads behind the same script so the render layer never owns raw data cleanup.

## Render Layer

`MapRenderer` owns MapLibre setup and camera projection. `ThreeOverlay` owns the transparent WebGL layer above MapLibre. FX are split into:

- `RouteTrailSystem`
- `MarkerSystem`
- `EffectSystem`

Scenes never instantiate renderer objects directly. They declare cue data; systems interpret cue data at the current timeline second.

## Animation Layer

`MasterTimeline` is the single GSAP timeline. It drives absolute video time and emits `ActiveSceneState`. Camera movement is deterministic and derived from typed keyframes in each scene.

## HUD Layer

`HudController` renders the documentary overlay: scene title, timecode, cards, legend, scene rail, and scrubber. The HUD is driven by the same scene manifest, so preview and export stay in sync.

## Export Layer

`window.kidalRenderApi` exposes:

- `ready`
- `play`
- `pause`
- `seek(seconds)`
- `getTime()`
- `getDuration()`
- `getState()`

`scripts/export-frames.mjs` uses Puppeteer to seek deterministically and capture PNG frames. `scripts/encode-video.mjs` wraps FFmpeg.
