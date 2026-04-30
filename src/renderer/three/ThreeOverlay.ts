import * as THREE from 'three';
import type { ActiveSceneState } from '../../scenes/sceneTypes';
import type { MapRenderer } from '../map/MapRenderer';
import { EffectSystem } from '../fx/EffectSystem';
import { MarkerSystem } from '../fx/MarkerSystem';
import { RouteTrailSystem } from '../fx/RouteTrailSystem';
import { cinematicShaderFragments } from '../shaders/postShaders';

export class ThreeOverlay {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.OrthographicCamera();
  private readonly routeTrails: RouteTrailSystem;
  private readonly markers: MarkerSystem;
  private readonly effects: EffectSystem;
  private shaderMode = 'grain-vignette';

  constructor(
    container: HTMLElement,
    map: MapRenderer
  ) {
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.domElement.className = 'three-overlay';
    container.appendChild(this.renderer.domElement);

    this.routeTrails = new RouteTrailSystem(map);
    this.markers = new MarkerSystem(map);
    this.effects = new EffectSystem(map);
    this.scene.add(this.routeTrails.object(), this.markers.object(), this.effects.object());
    this.resize();
  }

  update(state: ActiveSceneState): void {
    this.shaderMode = state.scene.shader;
    this.routeTrails.update(state);
    this.markers.update(state);
    this.effects.update(state);
    this.render();
  }

  resize(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.renderer.setSize(width, height, false);
    this.camera.left = 0;
    this.camera.right = width;
    this.camera.top = 0;
    this.camera.bottom = height;
    this.camera.near = -1000;
    this.camera.far = 1000;
    this.camera.updateProjectionMatrix();
  }

  render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  activeShaderFragment(): string {
    if (this.shaderMode === 'nvg') {
      return cinematicShaderFragments.nightVision;
    }

    if (this.shaderMode === 'haze') {
      return cinematicShaderFragments.desertHaze;
    }

    return cinematicShaderFragments.grainVignette;
  }
}
