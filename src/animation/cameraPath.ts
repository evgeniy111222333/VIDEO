import type { CameraKeyframe } from '../scenes/sceneTypes';

export interface CameraView {
  center: [number, number];
  zoom: number;
  pitch: number;
  bearing: number;
}

export function interpolateCamera(keyframes: CameraKeyframe[], progress: number): CameraView {
  if (keyframes.length === 0) {
    return { center: [0, 0], zoom: 2, pitch: 0, bearing: 0 };
  }

  const clamped = Math.min(1, Math.max(0, progress));
  const sorted = [...keyframes].sort((a, b) => a.at - b.at);
  const nextIndex = sorted.findIndex((frame) => frame.at >= clamped);

  if (nextIndex <= 0) {
    return toView(sorted[0]);
  }

  const next = sorted[nextIndex] ?? sorted[sorted.length - 1];
  const previous = sorted[nextIndex - 1] ?? sorted[0];
  const span = Math.max(0.0001, next.at - previous.at);
  const localProgress = smoothstep((clamped - previous.at) / span);

  return {
    center: [
      lerp(previous.center[0], next.center[0], localProgress),
      lerp(previous.center[1], next.center[1], localProgress)
    ],
    zoom: lerp(previous.zoom, next.zoom, localProgress),
    pitch: lerp(previous.pitch, next.pitch, localProgress),
    bearing: lerp(previous.bearing, next.bearing, localProgress)
  };
}

function toView(keyframe: CameraKeyframe): CameraView {
  return {
    center: keyframe.center,
    zoom: keyframe.zoom,
    pitch: keyframe.pitch,
    bearing: keyframe.bearing
  };
}

function lerp(from: number, to: number, progress: number): number {
  return from + (to - from) * progress;
}

function smoothstep(value: number): number {
  const x = Math.min(1, Math.max(0, value));
  return x * x * (3 - 2 * x);
}
