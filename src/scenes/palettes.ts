import type { ScenePalette } from './sceneTypes';

export const PALETTES = {
  intro: {
    background: '#060606',
    foreground: '#eee6d5',
    accent: '#c9a66a',
    secondary: '#3e4f5f',
    danger: '#a9342f',
    muted: '#6f695e'
  },
  tuareg: {
    background: '#1f211c',
    foreground: '#f2dec0',
    accent: '#d2a64a',
    secondary: '#185f83',
    danger: '#a95337',
    muted: '#80715e'
  },
  junta: {
    background: '#141817',
    foreground: '#d8ded9',
    accent: '#7aa66b',
    secondary: '#8e1f2e',
    danger: '#b33a40',
    muted: '#65706a'
  },
  vacuum: {
    background: '#0d1419',
    foreground: '#d6e8ef',
    accent: '#9bc7e6',
    secondary: '#2f8fd6',
    danger: '#bd493d',
    muted: '#5b7180'
  },
  escalation: {
    background: '#181512',
    foreground: '#ead9ba',
    accent: '#d8853d',
    secondary: '#2f8fd6',
    danger: '#c44b35',
    muted: '#7c6856'
  },
  convoy: {
    background: '#21170f',
    foreground: '#f0d8af',
    accent: '#e29d50',
    secondary: '#2f7d51',
    danger: '#9c1f2e',
    muted: '#7f6a4f'
  },
  drone: {
    background: '#07110c',
    foreground: '#d8f2dc',
    accent: '#7be28a',
    secondary: '#2f8fd6',
    danger: '#db4f3d',
    muted: '#4e7458'
  },
  battle: {
    background: '#140f0e',
    foreground: '#f2d6c7',
    accent: '#c95432',
    secondary: '#2f8fd6',
    danger: '#e63d35',
    muted: '#75554c'
  },
  night: {
    background: '#050a12',
    foreground: '#d4e0ec',
    accent: '#6e8fb7',
    secondary: '#9c1f2e',
    danger: '#db4f3d',
    muted: '#3d5068'
  },
  symbols: {
    background: '#101112',
    foreground: '#efe5cf',
    accent: '#d4bd7d',
    secondary: '#9c1f2e',
    danger: '#c43a3d',
    muted: '#6f6b62'
  },
  epilogue: {
    background: '#111111',
    foreground: '#e3ded4',
    accent: '#b8aa8a',
    secondary: '#667784',
    danger: '#9f3c37',
    muted: '#707070'
  }
} satisfies Record<string, ScenePalette>;
