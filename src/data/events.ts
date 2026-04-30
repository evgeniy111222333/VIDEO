export interface HistoricalEvent {
  id: string;
  date: string;
  label: string;
  placeIds: string[];
  summary: string;
}

export const HISTORICAL_EVENTS: HistoricalEvent[] = [
  {
    id: 'tuareg-revolts',
    date: '1963-2012',
    label: 'Цикл туарезьких повстань',
    placeIds: ['kidal'],
    summary: 'Повстання 1963, 1990, 2006 і 2012 років формують політичний контекст.'
  },
  {
    id: 'minusma-exit',
    date: '2023-10-31',
    label: 'MINUSMA залишає Кідаль',
    placeIds: ['kidalMinusma'],
    summary: 'Вихід ООН відкриває боротьбу за контроль над базами на півночі.'
  },
  {
    id: 'first-drone-strike',
    date: '2023-11-03',
    label: 'Перший удар TB2',
    placeIds: ['kidalMinusma'],
    summary: 'Удар по колишній базі MINUSMA, зайнятій CSP-PSD.'
  },
  {
    id: 'school-strike',
    date: '2023-11-07',
    label: 'Удар по школі',
    placeIds: ['kidalSchool'],
    summary: 'За даними RFI, 10-14 цивільних загиблих, серед них 8 дітей.'
  },
  {
    id: 'alkit-battle',
    date: '2023-11-11',
    label: 'Бій у долині Алкіт',
    placeIds: ['alkit'],
    summary: 'Головний контактний бій на підступах до міста.'
  },
  {
    id: 'kidal-falls',
    date: '2023-11-14',
    label: 'Падіння Кідаля',
    placeIds: ['kidal'],
    summary: 'FAMa і Вагнер входять у місто на світанку.'
  },
  {
    id: 'wagner-flag',
    date: '2023-11-22',
    label: 'Прапор Вагнера над фортом',
    placeIds: ['kidalFort'],
    summary: 'Публічна демонстрація присутності Вагнера в Африці.'
  }
];
