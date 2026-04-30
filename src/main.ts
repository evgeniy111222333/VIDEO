import 'maplibre-gl/dist/maplibre-gl.css';
import './styles/base.css';
import './styles/hud.css';

import { KidalVideoApp } from './app/KidalVideoApp';
import type { KidalRenderApi } from './export/renderApi';

const root = document.querySelector<HTMLElement>('#app');

if (!root) {
  throw new Error('Missing #app root element.');
}

const app = new KidalVideoApp(root);
const ready = app.initialize();

window.kidalRenderApi = {
  ready: ready.then(() => undefined),
  play: () => app.play(),
  pause: () => app.pause(),
  seek: async (seconds) => {
    await ready;
    return app.seek(seconds);
  },
  seekScene: async (sceneId, offsetSeconds = 0) => {
    const api = await ready;
    return api.seekScene(sceneId, offsetSeconds);
  },
  seekPreset: async (presetId) => {
    const api = await ready;
    return api.seekPreset(presetId);
  },
  getPresets: () => [],
  getTime: () => 0,
  getDuration: () => 0,
  getState: () => undefined
};

ready.then((api) => {
  window.kidalRenderApi = api;
  void applyInitialUrlSeek(api);
});

async function applyInitialUrlSeek(api: KidalRenderApi): Promise<void> {
  const params = new URLSearchParams(window.location.search);
  const preset = params.get('preset');
  const scene = params.get('scene');
  const time = Number(params.get('t') ?? params.get('time') ?? NaN);

  if (preset) {
    await api.seekPreset(preset);
    return;
  }

  if (scene) {
    await api.seekScene(scene, Number.isFinite(time) ? time : 0);
    return;
  }

  if (Number.isFinite(time)) {
    await api.seek(time);
  }
}
