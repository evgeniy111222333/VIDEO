export const VIDEO_CONFIG = {
  title: 'КІДАЛЬ - ОСТАННЯ ФОРТЕЦЯ САХАРИ',
  subtitle: 'Битва за Кідаль 2023',
  fps: 60,
  width: 3840,
  height: 2160,
  aspectRatio: 16 / 9,
  durationSeconds: 26 * 60,
  language: 'uk',
  exportFramePattern: 'frame_%05d.png'
} as const;

export const RENDER_MODES = ['interactive', 'export'] as const;

export type RenderMode = (typeof RENDER_MODES)[number];

export function secondsToTimecode(seconds: number): string {
  const clamped = Math.max(0, seconds);
  const minutes = Math.floor(clamped / 60);
  const wholeSeconds = Math.floor(clamped % 60);
  return `${String(minutes).padStart(2, '0')}:${String(wholeSeconds).padStart(2, '0')}`;
}
