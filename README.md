# Kidal 2023 - History on the Map

Модульний програмний пайплайн для відео `КІДАЛЬ - ОСТАННЯ ФОРТЕЦЯ САХАРИ`.

## Структура

- `src/scenes` - повний scene manifest: 11 сцен, час, камера, HUD, маркери, маршрути, FX.
- `src/data` - координати, сили сторін, маршрути, історичні події.
- `src/renderer/map` - MapLibre GL base renderer.
- `src/renderer/three` - Three.js overlay canvas.
- `src/renderer/fx` - маршрути, маркери, пил, вибухи, дрони, прапори.
- `src/renderer/shaders` - GLSL для прапора й пост-ефектів.
- `src/animation` - GSAP master timeline і camera path interpolation.
- `src/hud` - HTML/CSS інфографіка поверх карти.
- `src/audio` - Howler.js audio director.
- `src/export` та `scripts` - браузерний render API, Puppeteer frame export, FFmpeg encode.
- `tools/data` - Python підготовка геоданих.
- `data` - raw/processed geospatial artifacts.

## Запуск

```bash
npm.cmd install
npm.cmd run data:geo
npm.cmd run dev
```

Відкрити: `http://127.0.0.1:5173`

## Експорт

Smoke QA у браузері:

```bash
npm.cmd run smoke:render
```

Короткий production slice з бою Алкіт:

```bash
npm.cmd run export:slice
```

Preview-послідовність вручну:

```bash
$env:KIDAL_EXPORT_SECONDS="10"; npm.cmd run export:frames
npm.cmd run export:mp4
```

Повний 4K/60 експорт використовує ті самі скрипти, але без `KIDAL_EXPORT_SECONDS`. Кадри пишуться в `renders/frames`, фінальний файл - у `renders/kidal_2023_preview.mp4`.

## Browser QA helpers

У devtools/runtime доступний `window.kidalRenderApi`:

```js
await window.kidalRenderApi.ready;
await window.kidalRenderApi.seekScene("alkit-battle", 58);
await window.kidalRenderApi.seekScene("wagner-night", 94);
await window.kidalRenderApi.seekPreset("alkitContact");
await window.kidalRenderApi.seekPreset("nightCapture");
```

URL-presets для швидкої QA без devtools:

```text
http://127.0.0.1:5173/?preset=convoy
http://127.0.0.1:5173/?preset=schoolStrike
http://127.0.0.1:5173/?preset=alkitContact
http://127.0.0.1:5173/?preset=l39Crash
http://127.0.0.1:5173/?preset=flankManeuver
http://127.0.0.1:5173/?preset=nightCapture
```

Поточний map style самодостатній: він використовує локальні TS/GeoJSON features для Сахари, Малі, Азаваду, маршрутів, tactical grid, terrain bands, Kidal city grid і ключових точок. Реальні PMTiles/DEM можна підключити пізніше без блокування рендера.

## Documentary visual slice

- `src/data/cinematicMap.ts` містить offline map-detail features: relief bands, wadi, tracks, Kidal city grid, MINUSMA base, fort, school strike zone, Alkit ambush ridges and retreat axis.
- `src/data/factionDossiers.ts` і `public/assets/insignia` замінюють game-like bottom UI на документальні dossier/patch/flag markers.
- `src/data/qaPresets.ts` тримає production QA beats: convoy, schoolStrike, alkitContact, l39Crash, flankManeuver, nightCapture.
- SVG assets are local simplified documentary marks, not copied third-party flag files; Wikimedia/Natural Earth/OSM sources remain optional future hardening references.
