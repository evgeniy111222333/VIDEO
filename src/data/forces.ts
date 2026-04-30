export type ForceId = 'fama' | 'wagner' | 'csp' | 'minusma' | 'civilian' | 'context';

export interface ForceProfile {
  id: ForceId;
  label: string;
  shortLabel: string;
  color: string;
  glow: string;
  description: string;
}

export const FORCES: Record<ForceId, ForceProfile> = {
  fama: {
    id: 'fama',
    label: 'Forces Armees du Mali',
    shortLabel: 'FAMa',
    color: '#2f7d51',
    glow: 'rgba(65, 178, 115, 0.48)',
    description: 'Малійська армія та сили безпеки хунти Ассімі Гоїти.'
  },
  wagner: {
    id: 'wagner',
    label: 'Група Вагнера',
    shortLabel: 'Wagner',
    color: '#9c1f2e',
    glow: 'rgba(196, 39, 59, 0.55)',
    description: 'Російські найманці, що діяли на чолі конвою та в нічному штурмі.'
  },
  csp: {
    id: 'csp',
    label: 'CSP-PSD / Туарезькі сили',
    shortLabel: 'CSP-PSD',
    color: '#2f8fd6',
    glow: 'rgba(47, 143, 214, 0.52)',
    description: 'Коаліція туарезьких та арабських рухів, що контролювала Кідаль.'
  },
  minusma: {
    id: 'minusma',
    label: 'MINUSMA',
    shortLabel: 'UN',
    color: '#b7d8ff',
    glow: 'rgba(183, 216, 255, 0.45)',
    description: 'Миротворча місія ООН, вихід якої створив вакуум у Кідалі.'
  },
  civilian: {
    id: 'civilian',
    label: 'Цивільне населення',
    shortLabel: 'CIV',
    color: '#f3d6a2',
    glow: 'rgba(243, 214, 162, 0.4)',
    description: 'Мешканці Кідаля та регіону, які опинились між сторонами.'
  },
  context: {
    id: 'context',
    label: 'Контекст',
    shortLabel: 'CTX',
    color: '#d5c7a1',
    glow: 'rgba(213, 199, 161, 0.34)',
    description: 'Історичні та геополітичні події, що підводять до битви.'
  }
};
