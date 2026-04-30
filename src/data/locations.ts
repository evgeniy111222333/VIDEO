import type { ForceId } from './forces';

export type LonLat = [longitude: number, latitude: number];

export type PlaceKind =
  | 'city'
  | 'town'
  | 'base'
  | 'battlefield'
  | 'capital'
  | 'fort'
  | 'border'
  | 'region';

export interface Place {
  id: string;
  label: string;
  coord: LonLat;
  kind: PlaceKind;
  side?: ForceId;
  importance: 1 | 2 | 3 | 4 | 5;
  note?: string;
}

export const PLACES: Record<string, Place> = {
  africa: {
    id: 'africa',
    label: 'Африка',
    coord: [17.5, 2.5],
    kind: 'region',
    importance: 1
  },
  mali: {
    id: 'mali',
    label: 'Малі',
    coord: [-3.5, 17.2],
    kind: 'region',
    importance: 2
  },
  bamako: {
    id: 'bamako',
    label: 'Бамако',
    coord: [-8.0029, 12.6392],
    kind: 'capital',
    side: 'fama',
    importance: 4
  },
  gao: {
    id: 'gao',
    label: 'Гао',
    coord: [-0.0447, 16.2717],
    kind: 'city',
    side: 'fama',
    importance: 5,
    note: 'Старт колони 2 жовтня 2023.'
  },
  kidal: {
    id: 'kidal',
    label: 'Кідаль',
    coord: [1.4078, 18.4411],
    kind: 'city',
    side: 'csp',
    importance: 5,
    note: 'Символічна столиця туарегів і ціль операції.'
  },
  kidalFort: {
    id: 'kidalFort',
    label: 'Кідальський форт',
    coord: [1.4105, 18.443],
    kind: 'fort',
    side: 'context',
    importance: 5
  },
  kidalMinusma: {
    id: 'kidalMinusma',
    label: 'База MINUSMA, Кідаль',
    coord: [1.4302, 18.4269],
    kind: 'base',
    side: 'minusma',
    importance: 5
  },
  kidalSchool: {
    id: 'kidalSchool',
    label: 'Школа біля бази',
    coord: [1.4247, 18.4297],
    kind: 'base',
    side: 'civilian',
    importance: 5,
    note: 'Місце удару 7 листопада, за сценарною реконструкцією.'
  },
  anefis: {
    id: 'anefis',
    label: 'Анефіс',
    coord: [0.364, 18.0807],
    kind: 'town',
    side: 'fama',
    importance: 5,
    note: 'Опорний пункт за приблизно 110 км до Кідаля.'
  },
  alkit: {
    id: 'alkit',
    label: 'Долина Алкіт',
    coord: [1.301, 18.257],
    kind: 'battlefield',
    side: 'context',
    importance: 5,
    note: 'Реконструйована точка бою за 20 км на південь від Кідаля.'
  },
  tessalit: {
    id: 'tessalit',
    label: 'Тессаліт',
    coord: [1.0114, 20.1987],
    kind: 'town',
    side: 'minusma',
    importance: 3
  },
  aguelhok: {
    id: 'aguelhok',
    label: 'Агельхок',
    coord: [0.8567, 19.4653],
    kind: 'town',
    side: 'csp',
    importance: 3
  },
  abeibara: {
    id: 'abeibara',
    label: 'Абейбара',
    coord: [1.751, 19.117],
    kind: 'town',
    side: 'csp',
    importance: 3
  },
  ber: {
    id: 'ber',
    label: 'Бер',
    coord: [-0.857, 16.776],
    kind: 'town',
    side: 'context',
    importance: 4
  },
  bourem: {
    id: 'bourem',
    label: 'Бурем',
    coord: [-0.349, 16.955],
    kind: 'town',
    side: 'context',
    importance: 3
  },
  lere: {
    id: 'lere',
    label: 'Лере',
    coord: [-4.916, 15.716],
    kind: 'town',
    side: 'context',
    importance: 3
  },
  dioura: {
    id: 'dioura',
    label: 'Діура',
    coord: [-5.82, 14.0],
    kind: 'town',
    side: 'context',
    importance: 3
  },
  bamba: {
    id: 'bamba',
    label: 'Бамба',
    coord: [-1.396, 17.034],
    kind: 'town',
    side: 'context',
    importance: 3
  },
  taoussa: {
    id: 'taoussa',
    label: 'Тауса',
    coord: [-0.65, 16.31],
    kind: 'town',
    side: 'context',
    importance: 3
  }
};

export function getPlace(id: string): Place {
  const place = PLACES[id];
  if (!place) {
    throw new Error(`Unknown place id: ${id}`);
  }
  return place;
}

export function placesByIds(ids: string[]): Place[] {
  return ids.map(getPlace);
}
