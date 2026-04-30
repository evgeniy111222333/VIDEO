import * as THREE from 'three';
import { FORCES } from '../../data/forces';
import { getPlace } from '../../data/locations';
import type { MapRenderer } from '../map/MapRenderer';
import type { ActiveSceneState } from '../../scenes/sceneTypes';
import { cueProgress } from './math';

export class MarkerSystem {
  private readonly group = new THREE.Group();

  constructor(private readonly map: MapRenderer) {
    this.group.name = 'map-markers';
  }

  object(): THREE.Group {
    return this.group;
  }

  update(state: ActiveSceneState): void {
    this.group.clear();
    const localSeconds = state.absoluteTime - state.scene.start;

    for (const cue of state.scene.markers) {
      const progress = cueProgress(localSeconds, cue.at, cue.duration);
      if (progress === null) {
        continue;
      }

      const place = getPlace(cue.placeId);
      const force = FORCES[cue.force];
      const point = this.map.project(place.coord);
      const pulse = cue.pulse ? 1 + Math.sin((progress * Math.PI * 8) + state.absoluteTime * 0.8) * 0.18 : 1;
      const radius = (11 + place.importance * 2.6) * pulse;

      const fill = new THREE.Mesh(
        new THREE.CircleGeometry(radius, 32),
        new THREE.MeshBasicMaterial({ color: force.color, transparent: true, opacity: 0.92 })
      );
      fill.position.set(point.x, point.y, 18);
      this.group.add(fill);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(radius + 8, radius + 14, 48),
        new THREE.MeshBasicMaterial({ color: force.color, transparent: true, opacity: 0.46 })
      );
      ring.position.set(point.x, point.y, 17);
      this.group.add(ring);

      const crosshair = new THREE.Mesh(
        new THREE.RingGeometry(radius + 21, radius + 23, 48),
        new THREE.MeshBasicMaterial({ color: '#f0ddbd', transparent: true, opacity: cue.pulse ? 0.32 : 0.18 })
      );
      crosshair.position.set(point.x, point.y, 16);
      this.group.add(crosshair);
    }
  }
}
