import type { ForceId } from './forces';

export interface FactionDossier {
  id: ForceId;
  name: string;
  role: string;
  status: string;
  asset: string;
  tone: string;
}

export const FACTION_DOSSIERS: Record<ForceId, FactionDossier> = {
  fama: {
    id: 'fama',
    name: 'FAMa',
    role: 'урядові сили',
    status: 'колона / авангард / контроль',
    asset: '/assets/insignia/fama-patch.svg',
    tone: 'state force'
  },
  wagner: {
    id: 'wagner',
    name: 'Wagner',
    role: 'російські найманці',
    status: 'авангард / нічні групи',
    asset: '/assets/insignia/wagner-documentary.svg',
    tone: 'pmc presence'
  },
  csp: {
    id: 'csp',
    name: 'CSP-PSD',
    role: 'туарезька коаліція',
    status: 'оборона / фланги / відступ',
    asset: '/assets/insignia/azawad-colors.svg',
    tone: 'local control'
  },
  minusma: {
    id: 'minusma',
    name: 'MINUSMA',
    role: 'місія ООН',
    status: 'евакуація / вакуум баз',
    asset: '/assets/insignia/minusma-neutral.svg',
    tone: 'withdrawn'
  },
  civilian: {
    id: 'civilian',
    name: 'CIV',
    role: 'цивільні',
    status: 'жертви / переміщення',
    asset: '/assets/insignia/civilian-marker.svg',
    tone: 'human cost'
  },
  context: {
    id: 'context',
    name: 'MAP',
    role: 'контекст',
    status: 'місцевість / хронологія',
    asset: '/assets/insignia/archive-map.svg',
    tone: 'geography'
  }
};

export const SCENE_METADATA: Record<string, { date: string; place: string; status: string; forces: ForceId[] }> = {
  'intro-identity': {
    date: 'ЛИСТОПАД 2023',
    place: 'САХАРА / МАЛІ / КІДАЛЬ',
    status: 'географія конфлікту',
    forces: ['context', 'csp', 'fama']
  },
  'tuareg-history': {
    date: '1963-2012',
    place: 'ПІВНІЧ МАЛІ / АЗАВАД',
    status: 'цикл повстань',
    forces: ['csp', 'context']
  },
  'junta-wagner': {
    date: '2020-2023',
    place: 'БАМАКО - ПІВНІЧ МАЛІ',
    status: 'нова військова вертикаль',
    forces: ['fama', 'wagner', 'context']
  },
  'minusma-vacuum': {
    date: '31 ЖОВТНЯ 2023',
    place: 'БАЗА MINUSMA, КІДАЛЬ',
    status: 'вакуум контролю',
    forces: ['minusma', 'csp', 'fama']
  },
  'road-to-war': {
    date: 'СЕРПЕНЬ - ВЕРЕСЕНЬ 2023',
    place: 'БЕР / БУРЕМ / ЛЕРЕ',
    status: 'відкрита ескалація',
    forces: ['csp', 'fama', 'wagner']
  },
  'convoy-marches': {
    date: '2-7 ЖОВТНЯ 2023',
    place: 'ГАО - АНEФІС',
    status: 'колона йде пустелею',
    forces: ['fama', 'wagner', 'csp']
  },
  'drone-strikes': {
    date: '3-10 ЛИСТОПАДА 2023',
    place: 'КІДАЛЬ / БАЗА MINUSMA',
    status: 'удари TB2 та ізоляція міста',
    forces: ['fama', 'civilian', 'csp']
  },
  'alkit-battle': {
    date: '10-13 ЛИСТОПАДА 2023',
    place: 'ДОЛИНА АЛКІТ',
    status: 'засідка, аварія L-39, фланг',
    forces: ['wagner', 'fama', 'csp']
  },
  'wagner-night': {
    date: '14 ЛИСТОПАДА 2023',
    place: 'КІДАЛЬ',
    status: 'нічний штурм і зміна контролю',
    forces: ['wagner', 'fama', 'csp']
  },
  'flags-symbols': {
    date: '22-26 ЛИСТОПАДА 2023',
    place: 'КІДАЛЬСЬКИЙ ФОРТ',
    status: 'війна символів',
    forces: ['wagner', 'fama', 'context']
  },
  'epilogue-meaning': {
    date: 'ПІСЛЯМОВА',
    place: 'САХЕЛЬ',
    status: 'наслідки й ціна',
    forces: ['civilian', 'fama', 'csp']
  }
};
