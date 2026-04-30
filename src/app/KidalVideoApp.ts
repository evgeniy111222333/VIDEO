import { interpolateCamera } from '../animation/cameraPath';
import { MasterTimeline } from '../animation/MasterTimeline';
import { AudioDirector } from '../audio/AudioDirector';
import { VIDEO_CONFIG } from '../config/video';
import { QA_PRESETS } from '../data/qaPresets';
import type { KidalRenderApi } from '../export/renderApi';
import { HudController } from '../hud/HudController';
import { MapRenderer } from '../renderer/map/MapRenderer';
import { ThreeOverlay } from '../renderer/three/ThreeOverlay';
import { getSceneById, SCENES } from '../scenes/sceneManifest';
import type { ActiveSceneState } from '../scenes/sceneTypes';

interface AppElements {
  stage: HTMLElement;
  map: HTMLElement;
  overlay: HTMLElement;
  hud: HTMLElement;
}

export class KidalVideoApp {
  private readonly root: HTMLElement;
  private readonly audio = new AudioDirector();
  private elements?: AppElements;
  private map?: MapRenderer;
  private three?: ThreeOverlay;
  private hud?: HudController;
  private timeline?: MasterTimeline;
  private lastState?: ActiveSceneState;

  constructor(root: HTMLElement) {
    this.root = root;
  }

  async initialize(): Promise<KidalRenderApi> {
    this.elements = this.mountLayout();
    this.map = new MapRenderer(this.elements.map);
    await this.map.initialize(SCENES[0]);

    this.three = new ThreeOverlay(this.elements.overlay, this.map);
    this.hud = new HudController(this.elements.hud, {
      onTogglePlayback: () => this.togglePlayback(),
      onSeek: (seconds) => void this.seek(seconds)
    }, (coord) => this.map?.project(coord) ?? { x: 0, y: 0 });
    this.timeline = new MasterTimeline((state) => this.update(state));

    window.addEventListener('resize', () => this.resize());
    window.addEventListener('keydown', (event) => this.handleKeydown(event));

    await this.seek(0);

    return {
      ready: Promise.resolve(),
      play: () => this.play(),
      pause: () => this.pause(),
      seek: (seconds: number) => this.seek(seconds),
      seekScene: (sceneId: string, offsetSeconds = 0) => this.seekScene(sceneId, offsetSeconds),
      seekPreset: (presetId: string) => this.seekPreset(presetId),
      getPresets: () => Object.keys(QA_PRESETS),
      getTime: () => this.timeline?.currentTime() ?? 0,
      getDuration: () => VIDEO_CONFIG.durationSeconds,
      getState: () => this.lastState
    };
  }

  play(): void {
    this.timeline?.play();
    this.audio.resume();
  }

  pause(): void {
    this.timeline?.pause();
    this.audio.pause();
  }

  togglePlayback(): void {
    this.timeline?.toggle();
    if (this.timeline?.isPaused()) {
      this.audio.pause();
    } else {
      this.audio.resume();
    }
  }

  async seek(seconds: number): Promise<ActiveSceneState> {
    this.timeline?.seek(seconds);
    await nextFrame();
    if (!this.lastState) {
      throw new Error('Timeline state was not initialized.');
    }
    return this.lastState;
  }

  async seekScene(sceneId: string, offsetSeconds = 0): Promise<ActiveSceneState> {
    const scene = getSceneById(sceneId);
    return this.seek(scene.start + offsetSeconds);
  }

  async seekPreset(presetId: string): Promise<ActiveSceneState> {
    const preset = QA_PRESETS[presetId];
    if (!preset) {
      throw new Error(`Unknown QA preset: ${presetId}`);
    }
    return this.seekScene(preset.sceneId, preset.offsetSeconds);
  }

  private update(state: ActiveSceneState): void {
    this.lastState = state;
    const camera = interpolateCamera(state.scene.camera, state.sceneProgress);
    this.root.style.setProperty('--scene-bg', state.scene.palette.background);
    this.root.style.setProperty('--scene-fg', state.scene.palette.foreground);
    this.root.style.setProperty('--scene-accent', state.scene.palette.accent);
    this.root.dataset.scene = state.scene.id;

    this.map?.updatePalette(state.scene);
    this.map?.updateCamera(camera);
    this.three?.update(state);
    this.hud?.update(state, this.timeline?.isPaused() ?? true);
    this.audio.sync(state);
  }

  private resize(): void {
    this.map?.resize();
    this.three?.resize();
    if (this.lastState) {
      this.update(this.lastState);
    }
  }

  private handleKeydown(event: KeyboardEvent): void {
    if (event.code === 'Space') {
      event.preventDefault();
      this.togglePlayback();
      return;
    }

    if (event.code === 'ArrowRight') {
      void this.seek((this.timeline?.currentTime() ?? 0) + 5);
      return;
    }

    if (event.code === 'ArrowLeft') {
      void this.seek((this.timeline?.currentTime() ?? 0) - 5);
    }
  }

  private mountLayout(): AppElements {
    this.root.innerHTML = `
      <section class="video-stage">
        <div class="map-layer" data-role="map"></div>
        <div class="texture-layer" aria-hidden="true"></div>
        <div class="three-layer" data-role="three"></div>
        <div class="hud-layer" data-role="hud"></div>
      </section>
    `;

    const stage = requireElement(this.root, '.video-stage');
    const map = requireElement(this.root, '[data-role="map"]');
    const overlay = requireElement(this.root, '[data-role="three"]');
    const hud = requireElement(this.root, '[data-role="hud"]');
    return { stage, map, overlay, hud };
  }
}

function requireElement(root: ParentNode, selector: string): HTMLElement {
  const element = root.querySelector<HTMLElement>(selector);
  if (!element) {
    throw new Error(`Missing required element: ${selector}`);
  }
  return element;
}

function nextFrame(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}
