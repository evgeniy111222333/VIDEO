import * as THREE from 'three';
import { FORCES } from '../../data/forces';
import { getRoute } from '../../data/routes';
import type { MapRenderer } from '../map/MapRenderer';
import type { ActiveSceneState } from '../../scenes/sceneTypes';
import { cueProgress, partialPolyline, projectRoute } from './math';

export class RouteTrailSystem {
  private readonly group = new THREE.Group();

  constructor(private readonly map: MapRenderer) {
    this.group.name = 'route-trails';
  }

  object(): THREE.Group {
    return this.group;
  }

  update(state: ActiveSceneState): void {
    this.group.clear();
    const localSeconds = state.absoluteTime - state.scene.start;

    for (const cue of state.scene.routes) {
      const progress = cueProgress(localSeconds, cue.at, cue.duration);
      if (progress === null) {
        continue;
      }

      const route = getRoute(cue.routeId);
      const points = partialPolyline(projectRoute(this.map, route.coordinates), progress);
      if (points.length < 2) {
        continue;
      }

      const force = FORCES[cue.force];
      for (let index = 0; index < points.length - 1; index += 1) {
        this.addThickSegment(points[index], points[index + 1], 12, '#050505', 0.62, 3);
        this.addThickSegment(points[index], points[index + 1], 5.5, force.color, 0.95, 7);
        this.addThickSegment(points[index], points[index + 1], 22, force.color, 0.12, 2);
      }

      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({
        color: new THREE.Color('#f4d188'),
        transparent: true,
        opacity: 0.42
      });
      const line = new THREE.Line(geometry, material);
      line.position.z = 8;
      this.group.add(line);

      const head = points[points.length - 1];
      const headMesh = new THREE.Mesh(
        new THREE.CircleGeometry(13 + progress * 8, 32),
        new THREE.MeshBasicMaterial({ color: force.color, transparent: true, opacity: 0.9 })
      );
      headMesh.position.set(head.x, head.y, 12);
      this.group.add(headMesh);

      const headHalo = new THREE.Mesh(
        new THREE.RingGeometry(24 + progress * 4, 31 + progress * 4, 40),
        new THREE.MeshBasicMaterial({ color: force.color, transparent: true, opacity: 0.24 })
      );
      headHalo.position.set(head.x, head.y, 11);
      this.group.add(headHalo);
      this.addRouteHeadGlyph(cue.routeId, points, force.color);
    }
  }

  private addRouteHeadGlyph(routeId: string, points: THREE.Vector3[], color: string): void {
    const head = points[points.length - 1];
    const tail = points[Math.max(0, points.length - 2)];
    const angle = Math.atan2(head.y - tail.y, head.x - tail.x);
    const convoyRoute = routeId === 'gao-anefis-kidal' || routeId === 'anefis-alkit-kidal';

    const group = new THREE.Group();
    group.position.set(head.x, head.y, 24);
    group.rotation.z = angle;

    if (convoyRoute) {
      for (let index = 0; index < 4; index += 1) {
        const offset = -index * 24;
        const body = new THREE.Mesh(
          new THREE.PlaneGeometry(26, 13),
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false })
        );
        body.position.set(offset, 0, index * 0.2);
        group.add(body);

        const cab = new THREE.Mesh(
          new THREE.PlaneGeometry(8, 11),
          new THREE.MeshBasicMaterial({ color: '#f0ddbd', transparent: true, opacity: 0.72, depthWrite: false })
        );
        cab.position.set(offset + 8, 0, index * 0.2 + 0.1);
        group.add(cab);

        const shadow = new THREE.Mesh(
          new THREE.PlaneGeometry(30, 17),
          new THREE.MeshBasicMaterial({ color: '#040403', transparent: true, opacity: 0.48, depthWrite: false })
        );
        shadow.position.set(offset - 2, 0, -0.2);
        group.add(shadow);
      }
    } else {
      const arrow = new THREE.Mesh(
        new THREE.ConeGeometry(13, 36, 3),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.86, depthWrite: false })
      );
      arrow.rotation.z = -Math.PI / 2;
      group.add(arrow);
    }

    this.group.add(group);
  }

  private addThickSegment(from: THREE.Vector3, to: THREE.Vector3, width: number, color: string, opacity: number, z: number): void {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const length = Math.hypot(dx, dy);
    if (length < 0.1) {
      return;
    }

    const nx = (-dy / length) * width * 0.5;
    const ny = (dx / length) * width * 0.5;
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [
          from.x + nx,
          from.y + ny,
          z,
          from.x - nx,
          from.y - ny,
          z,
          to.x + nx,
          to.y + ny,
          z,
          to.x + nx,
          to.y + ny,
          z,
          from.x - nx,
          from.y - ny,
          z,
          to.x - nx,
          to.y - ny,
          z
        ],
        3
      )
    );
    this.group.add(
      new THREE.Mesh(
        geometry,
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity,
          depthWrite: false
        })
      )
    );
  }
}
