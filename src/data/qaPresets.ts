export interface QAPreset {
  id: string;
  sceneId: string;
  offsetSeconds: number;
  label: string;
}

export const QA_PRESETS: Record<string, QAPreset> = {
  convoy: {
    id: 'convoy',
    sceneId: 'convoy-marches',
    offsetSeconds: 42,
    label: 'Convoy crossing Gao-Anefis corridor'
  },
  schoolStrike: {
    id: 'schoolStrike',
    sceneId: 'drone-strikes',
    offsetSeconds: 82,
    label: '7 November civilian silence beat'
  },
  alkitContact: {
    id: 'alkitContact',
    sceneId: 'alkit-battle',
    offsetSeconds: 60,
    label: 'Alkit ambush contact'
  },
  l39Crash: {
    id: 'l39Crash',
    sceneId: 'alkit-battle',
    offsetSeconds: 80,
    label: 'L-39 crash beat'
  },
  flankManeuver: {
    id: 'flankManeuver',
    sceneId: 'alkit-battle',
    offsetSeconds: 198,
    label: '13 November southern flank maneuver'
  },
  nightCapture: {
    id: 'nightCapture',
    sceneId: 'wagner-night',
    offsetSeconds: 95,
    label: 'Kidal capture flood at dawn'
  }
};
