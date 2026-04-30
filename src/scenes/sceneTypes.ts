import type { ForceId } from '../data/forces';
import type { LonLat } from '../data/locations';
import type { RouteId } from '../data/routes';

export type SceneTone =
  | 'intro'
  | 'tuareg'
  | 'junta'
  | 'vacuum'
  | 'escalation'
  | 'convoy'
  | 'drone'
  | 'battle'
  | 'night'
  | 'symbols'
  | 'epilogue';

export type SceneShader =
  | 'grain-vignette'
  | 'warm-lut'
  | 'desaturate'
  | 'haze'
  | 'nvg'
  | 'high-contrast'
  | 'night-lut'
  | 'fade-to-grey';

export interface ScenePalette {
  background: string;
  foreground: string;
  accent: string;
  secondary: string;
  danger: string;
  muted: string;
}

export interface CameraKeyframe {
  at: number;
  center: LonLat;
  zoom: number;
  pitch: number;
  bearing: number;
  label?: string;
}

export interface HudBlock {
  id: string;
  at: number;
  duration: number;
  kind: 'title' | 'fact' | 'quote' | 'casualties' | 'forces' | 'analysis';
  eyebrow?: string;
  title: string;
  lines: string[];
  force?: ForceId;
}

export interface MarkerCue {
  id: string;
  at: number;
  duration: number;
  placeId: string;
  force: ForceId;
  label?: string;
  pulse?: boolean;
}

export interface RouteCue {
  id: string;
  at: number;
  duration: number;
  routeId: RouteId;
  force: ForceId;
  label?: string;
}

export interface EffectCue {
  id: string;
  at: number;
  duration: number;
  type:
    | 'explosion'
    | 'drone'
    | 'dust'
    | 'flag'
    | 'signal-cut'
    | 'control-flood'
    | 'silence'
    | 'ambush'
    | 'airStrike'
    | 'droneOrbit'
    | 'commsCut'
    | 'frontlineClaim'
    | 'nightRaidGroup'
    | 'captureFlood'
    | 'flagRaise'
    | 'civilianSilence';
  force?: ForceId;
  placeId?: string;
  routeId?: RouteId;
  intensity?: number;
  label?: string;
}

export interface SceneDefinition {
  id: string;
  index: number;
  title: string;
  timeRange: string;
  start: number;
  duration: number;
  tone: SceneTone;
  shader: SceneShader;
  palette: ScenePalette;
  camera: CameraKeyframe[];
  hud: HudBlock[];
  markers: MarkerCue[];
  routes: RouteCue[];
  effects: EffectCue[];
  narration: string[];
  audioBed: string;
}

export interface ActiveSceneState {
  scene: SceneDefinition;
  sceneProgress: number;
  absoluteTime: number;
}
