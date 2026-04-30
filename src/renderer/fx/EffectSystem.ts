import * as THREE from 'three';
import { FORCES } from '../../data/forces';
import { getPlace } from '../../data/locations';
import { getRoute } from '../../data/routes';
import type { MapRenderer } from '../map/MapRenderer';
import type { ActiveSceneState, EffectCue } from '../../scenes/sceneTypes';
import { cueProgress, projectRoute, seededUnit } from './math';
import { flagFragmentShader, flagVertexShader } from '../shaders/flagShader';

export class EffectSystem {
  private readonly group = new THREE.Group();

  constructor(private readonly map: MapRenderer) {
    this.group.name = 'scene-effects';
  }

  object(): THREE.Group {
    return this.group;
  }

  update(state: ActiveSceneState): void {
    this.group.clear();
    const localSeconds = state.absoluteTime - state.scene.start;

    for (const cue of state.scene.effects) {
      const progress = cueProgress(localSeconds, cue.at, cue.duration);
      if (progress === null) {
        continue;
      }

      if (cue.type === 'explosion') {
        this.addExplosion(cue, progress);
      } else if (cue.type === 'airStrike') {
        this.addAirStrike(cue, progress);
      } else if (cue.type === 'dust') {
        this.addDust(cue, progress);
      } else if (cue.type === 'drone') {
        this.addDrone(cue, progress);
      } else if (cue.type === 'droneOrbit') {
        this.addDroneOrbit(cue, progress);
      } else if (cue.type === 'flag' || cue.type === 'flagRaise') {
        this.addFlag(cue, progress, state.absoluteTime);
      } else if (cue.type === 'signal-cut' || cue.type === 'commsCut') {
        this.addSignalCut(cue, progress);
      } else if (cue.type === 'control-flood' || cue.type === 'captureFlood') {
        this.addControlFlood(cue, progress);
      } else if (cue.type === 'ambush') {
        this.addAmbush(cue, progress);
      } else if (cue.type === 'nightRaidGroup') {
        this.addNightRaidGroup(cue, progress);
      } else if (cue.type === 'frontlineClaim') {
        this.addFrontlineClaim(cue, progress);
      } else if (cue.type === 'civilianSilence' || cue.type === 'silence') {
        this.addCivilianSilence(cue, progress);
      }
    }
  }

  private addAirStrike(cue: EffectCue, progress: number): void {
    const point = this.resolveCuePoint(cue, progress);
    const opacity = Math.sin(progress * Math.PI);
    const color = cue.force === 'civilian' ? '#f3d6a2' : '#9df89a';

    const reticle = new THREE.Group();
    reticle.position.set(point.x, point.y, 32);
    for (let i = 0; i < 3; i += 1) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(26 + i * 18, 28 + i * 18, 72),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: opacity * (0.52 - i * 0.11) })
      );
      reticle.add(ring);
    }
    const cross = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-80, 0, 0),
        new THREE.Vector3(-34, 0, 0),
        new THREE.Vector3(34, 0, 0),
        new THREE.Vector3(80, 0, 0),
        new THREE.Vector3(0, -80, 0),
        new THREE.Vector3(0, -34, 0),
        new THREE.Vector3(0, 34, 0),
        new THREE.Vector3(0, 80, 0)
      ]),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: opacity * 0.62 })
    );
    reticle.add(cross);
    this.group.add(reticle);

    if (progress > 0.62) {
      this.addExplosion(cue, Math.min(1, (progress - 0.62) / 0.38));
    }
  }

  private addExplosion(cue: EffectCue, progress: number): void {
    const point = this.resolveCuePoint(cue, progress);
    const intensity = cue.intensity ?? 0.6;
    const radius = 30 + progress * 110 * intensity;
    const opacity = Math.max(0, 1 - progress);

    const fire = new THREE.Mesh(
      new THREE.CircleGeometry(radius, 48),
      new THREE.MeshBasicMaterial({ color: '#e85d2a', transparent: true, opacity: opacity * 0.78 })
    );
    fire.position.set(point.x, point.y, 20);
    this.group.add(fire);

    const shockwave = new THREE.Mesh(
      new THREE.RingGeometry(radius + 8, radius + 14, 56),
      new THREE.MeshBasicMaterial({ color: '#f3d08a', transparent: true, opacity: opacity * 0.68 })
    );
    shockwave.position.set(point.x, point.y, 19);
    this.group.add(shockwave);
  }

  private addDust(cue: EffectCue, progress: number): void {
    if (!cue.routeId) {
      return;
    }

    const route = getRoute(cue.routeId);
    const points = projectRoute(this.map, route.coordinates);
    const count = 140;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const routeIndex = Math.min(points.length - 2, Math.floor(seededUnit(cue.id, index) * (points.length - 1)));
      const a = points[routeIndex];
      const b = points[routeIndex + 1] ?? a;
      const t = seededUnit(cue.id, index + 100);
      const current = a.clone().lerp(b, t * progress);
      const spread = 46 * (cue.intensity ?? 0.5);
      current.x += (seededUnit(cue.id, index + 200) - 0.5) * spread;
      current.y += (seededUnit(cue.id, index + 300) - 0.5) * spread;
      positions[index * 3] = current.x;
      positions[index * 3 + 1] = current.y;
      positions[index * 3 + 2] = 12;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const dust = new THREE.Points(
      geometry,
      new THREE.PointsMaterial({ color: '#d7a96c', size: 7, transparent: true, opacity: 0.5 })
    );
    this.group.add(dust);
  }

  private addDrone(cue: EffectCue, progress: number): void {
    const point = this.resolveCuePoint(cue, progress);
    const orbit = 90 - progress * 58;
    const x = point.x + Math.cos(progress * Math.PI * 2.4) * orbit;
    const y = point.y + Math.sin(progress * Math.PI * 2.4) * orbit * 0.45;
    const drone = new THREE.Mesh(
      new THREE.ConeGeometry(14, 34, 3),
      new THREE.MeshBasicMaterial({ color: '#9df89a', transparent: true, opacity: 0.86 })
    );
    drone.position.set(x, y, 24);
    drone.rotation.z = progress * Math.PI * 2;
    this.group.add(drone);

    const trail = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(point.x, point.y, 18),
        new THREE.Vector3(x, y, 24)
      ]),
      new THREE.LineBasicMaterial({ color: '#9df89a', transparent: true, opacity: 0.42 })
    );
    this.group.add(trail);

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(26, 24),
      new THREE.MeshBasicMaterial({ color: '#07110c', transparent: true, opacity: 0.44 })
    );
    shadow.position.set(point.x, point.y, 8);
    this.group.add(shadow);
  }

  private addDroneOrbit(cue: EffectCue, progress: number): void {
    const point = this.resolveCuePoint(cue, progress);
    const orbit = new THREE.Mesh(
      new THREE.RingGeometry(74, 78, 80),
      new THREE.MeshBasicMaterial({ color: '#9df89a', transparent: true, opacity: 0.22 })
    );
    orbit.position.set(point.x, point.y, 16);
    this.group.add(orbit);
    this.addDrone(cue, progress);
  }

  private addFlag(cue: EffectCue, progress: number, time: number): void {
    const point = this.resolveCuePoint(cue, progress);
    const force = cue.force ? FORCES[cue.force] : FORCES.context;
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: time },
        uAmplitude: { value: 6 },
        uPrimary: { value: new THREE.Color(force.color) },
        uSecondary: { value: new THREE.Color(cue.force === 'fama' ? '#f2d146' : '#121212') },
        uAccent: { value: new THREE.Color(cue.force === 'fama' ? '#c83c32' : '#ffffff') }
      },
      vertexShader: flagVertexShader,
      fragmentShader: flagFragmentShader,
      transparent: true
    });
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(76, 44, 16, 4), material);
    flag.position.set(point.x + 40, point.y - 56 * progress, 30);
    this.group.add(flag);

    const pole = new THREE.Mesh(
      new THREE.PlaneGeometry(4, 88),
      new THREE.MeshBasicMaterial({ color: '#d7c28c', transparent: true, opacity: 0.86 })
    );
    pole.position.set(point.x, point.y - 22, 29);
    this.group.add(pole);
  }

  private addSignalCut(cue: EffectCue, progress: number): void {
    const point = this.resolveCuePoint(cue, progress);
    const material = new THREE.LineBasicMaterial({ color: '#d8f2dc', transparent: true, opacity: 0.8 });
    for (let i = 0; i < 5; i += 1) {
      const radius = 34 + i * 18;
      const x = point.x + Math.cos(i * 1.2) * radius;
      const y = point.y + Math.sin(i * 1.2) * radius;
      const geometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x - 10, y - 10, 26),
        new THREE.Vector3(x + 10, y + 10, 26),
        new THREE.Vector3(x + 10, y - 10, 26),
        new THREE.Vector3(x - 10, y + 10, 26)
      ]);
      const slash = new THREE.Line(geometry, material.clone());
      slash.visible = progress > i * 0.12;
      this.group.add(slash);
    }
  }

  private addAmbush(cue: EffectCue, progress: number): void {
    const point = this.resolveCuePoint(cue, progress);
    const color = cue.force ? FORCES[cue.force].color : FORCES.csp.color;
    const opacity = 0.24 + Math.sin(progress * Math.PI) * 0.52;
    for (let index = 0; index < 8; index += 1) {
      const offset = (index - 3.5) * 24;
      const marker = new THREE.Mesh(
        new THREE.ConeGeometry(9, 24, 3),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
      );
      marker.position.set(point.x + offset, point.y - 36 - Math.sin(index) * 10, 28);
      marker.rotation.z = Math.PI;
      this.group.add(marker);
    }

    const arc = new THREE.Mesh(
      new THREE.RingGeometry(88, 92, 72, 1, Math.PI * 0.12, Math.PI * 0.76),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: opacity * 0.7 })
    );
    arc.position.set(point.x, point.y, 20);
    arc.rotation.z = -0.34;
    this.group.add(arc);
  }

  private addNightRaidGroup(cue: EffectCue, progress: number): void {
    if (!cue.routeId) {
      return;
    }

    const route = getRoute(cue.routeId);
    const points = projectRoute(this.map, route.coordinates);
    const force = cue.force ? FORCES[cue.force] : FORCES.wagner;
    const count = 6;
    for (let index = 0; index < count; index += 1) {
      const p = Math.min(1, Math.max(0, progress - index * 0.07));
      const routeProgress = p * (points.length - 1);
      const baseIndex = Math.min(points.length - 2, Math.floor(routeProgress));
      const local = routeProgress - baseIndex;
      const a = points[baseIndex];
      const b = points[baseIndex + 1] ?? a;
      const current = a.clone().lerp(b, local);
      const glyph = new THREE.Mesh(
        new THREE.ConeGeometry(7, 22, 3),
        new THREE.MeshBasicMaterial({ color: force.color, transparent: true, opacity: 0.82 })
      );
      glyph.position.set(current.x, current.y, 30 + index);
      glyph.rotation.z = Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2;
      this.group.add(glyph);
    }
  }

  private addFrontlineClaim(cue: EffectCue, progress: number): void {
    const point = this.resolveCuePoint(cue, progress);
    const width = 220;
    const line = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(point.x - width / 2, point.y - 18, 25),
        new THREE.Vector3(point.x + width / 2, point.y - 18, 25),
        new THREE.Vector3(point.x - width / 2, point.y + 18, 25),
        new THREE.Vector3(point.x + width / 2, point.y + 18, 25)
      ]),
      new THREE.LineBasicMaterial({ color: '#f3d08a', transparent: true, opacity: Math.sin(progress * Math.PI) * 0.65 })
    );
    this.group.add(line);
  }

  private addCivilianSilence(cue: EffectCue, progress: number): void {
    const point = this.resolveCuePoint(cue, progress);
    const opacity = Math.sin(progress * Math.PI);
    const dim = new THREE.Mesh(
      new THREE.CircleGeometry(260, 96),
      new THREE.MeshBasicMaterial({ color: '#050403', transparent: true, opacity: opacity * 0.42 })
    );
    dim.position.set(point.x, point.y, 38);
    this.group.add(dim);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(54 + progress * 38, 58 + progress * 38, 72),
      new THREE.MeshBasicMaterial({ color: '#f3d6a2', transparent: true, opacity: opacity * 0.58 })
    );
    ring.position.set(point.x, point.y, 39);
    this.group.add(ring);
  }

  private addControlFlood(cue: EffectCue, progress: number): void {
    const point = this.resolveCuePoint(cue, progress);
    const force = cue.force ? FORCES[cue.force] : FORCES.context;
    const intensity = cue.intensity ?? 0.4;
    const flood = new THREE.Mesh(
      new THREE.CircleGeometry(150 + progress * 560 * intensity, 96),
      new THREE.MeshBasicMaterial({
        color: force.color,
        transparent: true,
        opacity: (1 - progress * 0.68) * 0.32 * intensity
      })
    );
    flood.position.set(point.x, point.y, 2);
    this.group.add(flood);
  }

  private resolveCuePoint(cue: EffectCue, progress: number): { x: number; y: number } {
    if (cue.placeId) {
      return this.map.project(getPlace(cue.placeId).coord);
    }

    if (cue.routeId) {
      const route = getRoute(cue.routeId);
      const points = projectRoute(this.map, route.coordinates);
      const index = Math.min(points.length - 1, Math.floor(progress * (points.length - 1)));
      return { x: points[index].x, y: points[index].y };
    }

    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  }
}
