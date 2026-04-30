import { getPlace, type LonLat } from './locations';

export type RouteId =
  | 'gao-anefis-kidal'
  | 'anefis-alkit-kidal'
  | 'southern-flank'
  | 'csp-retreat-north'
  | 'wagner-night-entry'
  | 'tuareg-range';

export interface RouteDefinition {
  id: RouteId;
  label: string;
  side: 'fama' | 'wagner' | 'csp' | 'context';
  coordinates: LonLat[];
  narrative: string;
}

export const ROUTES: Record<RouteId, RouteDefinition> = {
  'gao-anefis-kidal': {
    id: 'gao-anefis-kidal',
    label: 'Марш колони: Гао - Анефіс - Кідаль',
    side: 'fama',
    coordinates: [
      getPlace('gao').coord,
      [-0.015, 16.76],
      [0.08, 17.23],
      getPlace('anefis').coord,
      [0.67, 18.16],
      getPlace('alkit').coord,
      getPlace('kidal').coord
    ],
    narrative: 'Колона з 115 машин рухається пустелею від Гао до Кідаля.'
  },
  'anefis-alkit-kidal': {
    id: 'anefis-alkit-kidal',
    label: 'Фінальний марш 10-14 листопада',
    side: 'fama',
    coordinates: [
      getPlace('anefis').coord,
      [0.76, 18.16],
      getPlace('alkit').coord,
      [1.36, 18.34],
      getPlace('kidal').coord
    ],
    narrative: 'Рух першого ешелону до долини Алкіт і міста.'
  },
  'southern-flank': {
    id: 'southern-flank',
    label: 'Фланговий маневр 13 листопада',
    side: 'fama',
    coordinates: [
      [0.82, 18.05],
      [1.05, 18.11],
      [1.22, 18.18],
      [1.45, 18.29],
      [1.51, 18.36]
    ],
    narrative: 'Обхід позицій CSP-PSD з півдня.'
  },
  'csp-retreat-north': {
    id: 'csp-retreat-north',
    label: 'Відступ CSP-PSD на північ',
    side: 'csp',
    coordinates: [
      getPlace('kidal').coord,
      [1.52, 18.72],
      getPlace('abeibara').coord,
      getPlace('aguelhok').coord
    ],
    narrative: 'Туарезькі сили виходять у пустелю після падіння міста.'
  },
  'wagner-night-entry': {
    id: 'wagner-night-entry',
    label: 'Нічні групи штурму',
    side: 'wagner',
    coordinates: [
      [1.321, 18.389],
      [1.366, 18.42],
      [1.4078, 18.4411],
      [1.4302, 18.4269]
    ],
    narrative: 'Одночасний вхід малих груп у Кідаль з різних напрямків.'
  },
  'tuareg-range': {
    id: 'tuareg-range',
    label: 'Ареал туарегів у Сахарі',
    side: 'context',
    coordinates: [
      [-6.1, 21.1],
      [-1.2, 23.5],
      [6.4, 23.2],
      [9.7, 19.8],
      [7.4, 16.4],
      [1.4, 15.1],
      [-3.3, 16.2],
      [-6.1, 21.1]
    ],
    narrative: 'Сценічний полігон для підсвічування туарезького ареалу.'
  }
};

export function getRoute(id: RouteId): RouteDefinition {
  return ROUTES[id];
}
