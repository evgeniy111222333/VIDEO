import * as THREE from 'three';
import type { MapRenderer } from '../map/MapRenderer';
import type { LonLat } from '../../data/locations';

export function cueProgress(localSeconds: number, at: number, duration: number): number | null {
  if (localSeconds < at || localSeconds > at + duration) {
    return null;
  }

  return Math.min(1, Math.max(0, (localSeconds - at) / Math.max(0.0001, duration)));
}

export function projectRoute(map: MapRenderer, coordinates: LonLat[]): THREE.Vector3[] {
  return coordinates.map((coord) => {
    const point = map.project(coord);
    return new THREE.Vector3(point.x, point.y, 0);
  });
}

export function partialPolyline(points: THREE.Vector3[], progress: number): THREE.Vector3[] {
  if (points.length <= 1) {
    return points;
  }

  const clamped = Math.min(1, Math.max(0, progress));
  const segmentProgress = clamped * (points.length - 1);
  const lastFullIndex = Math.floor(segmentProgress);
  const localProgress = segmentProgress - lastFullIndex;
  const visible = points.slice(0, Math.min(points.length, lastFullIndex + 1));

  if (lastFullIndex < points.length - 1) {
    const a = points[lastFullIndex];
    const b = points[lastFullIndex + 1];
    visible.push(a.clone().lerp(b, localProgress));
  }

  return visible;
}

export function disposeGroup(group: THREE.Group): void {
  for (const child of [...group.children]) {
    child.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.geometry) {
        mesh.geometry.dispose();
      }

      const material = mesh.material;
      if (Array.isArray(material)) {
        for (const item of material) {
          item.dispose();
        }
      } else if (material) {
        material.dispose();
      }
    });
    group.remove(child);
  }
}

export function seededUnit(seed: string, index: number): number {
  let hash = 2166136261;
  const input = `${seed}:${index}`;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967295;
}
