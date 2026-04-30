import type { ActiveSceneState } from '../scenes/sceneTypes';

export interface KidalRenderApi {
  ready: Promise<void>;
  play: () => void;
  pause: () => void;
  seek: (seconds: number) => Promise<ActiveSceneState>;
  seekScene: (sceneId: string, offsetSeconds?: number) => Promise<ActiveSceneState>;
  seekPreset: (presetId: string) => Promise<ActiveSceneState>;
  getPresets: () => string[];
  getTime: () => number;
  getDuration: () => number;
  getState: () => ActiveSceneState | undefined;
}
