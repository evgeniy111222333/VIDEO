import maplibregl, { type Map as MapLibreMap } from 'maplibre-gl';
import type { CameraView } from '../../animation/cameraPath';
import { createOpsRoomStyle } from './mapStyle';
import type { SceneDefinition, ScenePalette } from '../../scenes/sceneTypes';

export class MapRenderer {
  private map?: MapLibreMap;
  private readonly container: HTMLElement;
  private currentPalette?: ScenePalette;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  async initialize(initialScene: SceneDefinition): Promise<void> {
    this.currentPalette = initialScene.palette;
    this.map = new maplibregl.Map({
      container: this.container,
      style: createOpsRoomStyle(initialScene.palette),
      center: initialScene.camera[0]?.center ?? [0, 0],
      zoom: initialScene.camera[0]?.zoom ?? 2,
      pitch: initialScene.camera[0]?.pitch ?? 0,
      bearing: initialScene.camera[0]?.bearing ?? 0,
      attributionControl: false,
      interactive: true,
      fadeDuration: 0,
      canvasContextAttributes: {
        preserveDrawingBuffer: true
      }
    });

    this.map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
    await new Promise<void>((resolve) => this.map?.once('load', () => resolve()));
  }

  updateCamera(view: CameraView): void {
    this.map?.jumpTo({
      center: view.center,
      zoom: view.zoom,
      pitch: view.pitch,
      bearing: view.bearing
    });
  }

  updatePalette(scene: SceneDefinition): void {
    if (!this.map || this.currentPalette === scene.palette) {
      return;
    }

    this.currentPalette = scene.palette;
    this.map.setPaintProperty('background', 'background-color', scene.palette.background);
    this.map.setPaintProperty('ops-zone-fill', 'fill-color', scene.palette.accent);
    this.map.setPaintProperty('tactical-grid', 'line-color', scene.palette.muted);
    this.map.setPaintProperty('terrain-bands', 'line-color', scene.palette.accent);
  }

  project(coord: [number, number]): { x: number; y: number } {
    if (!this.map) {
      return { x: 0, y: 0 };
    }

    const point = this.map.project(coord);
    return { x: point.x, y: point.y };
  }

  resize(): void {
    this.map?.resize();
  }

  getCanvas(): HTMLCanvasElement | undefined {
    return this.map?.getCanvas();
  }
}
