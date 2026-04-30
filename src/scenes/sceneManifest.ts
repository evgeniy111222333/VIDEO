import { getPlace } from '../data/locations';
import type { SceneDefinition } from './sceneTypes';
import { PALETTES } from './palettes';

export const SCENES: SceneDefinition[] = [
  {
    id: 'intro-identity',
    index: 0,
    title: 'INTRO - ІДЕНТИЧНІСТЬ',
    timeRange: '0:00-1:30',
    start: 0,
    duration: 90,
    tone: 'intro',
    shader: 'grain-vignette',
    palette: PALETTES.intro,
    camera: [
      { at: 0, center: [17.5, 2.5], zoom: 2.3, pitch: 18, bearing: -8, label: 'Африка' },
      { at: 0.44, center: [-3.5, 17.2], zoom: 4.2, pitch: 34, bearing: -14, label: 'Малі' },
      { at: 1, center: getPlace('kidal').coord, zoom: 8.4, pitch: 48, bearing: -21, label: 'Кідаль' }
    ],
    hud: [
      {
        id: 'intro-title',
        at: 8,
        duration: 42,
        kind: 'title',
        eyebrow: 'САХАРА. ЛИСТОПАД 2023.',
        title: 'КІДАЛЬ',
        lines: ['ОСТАННЯ ФОРТЕЦЯ САХАРИ', 'Місто, яке ніхто не чув. Битва, яка змінила Африку.']
      }
    ],
    markers: [{ id: 'kidal-pulse', at: 42, duration: 40, placeId: 'kidal', force: 'context', pulse: true }],
    routes: [],
    effects: [{ id: 'intro-grain', at: 0, duration: 90, type: 'control-flood', intensity: 0.35 }],
    narration: ['Камера входить із чорного екрана, знаходить Малі, потім точку в Сахарі - Кідаль.'],
    audioBed: 'wind_tinde_intro'
  },
  {
    id: 'tuareg-history',
    index: 1,
    title: 'ХТО ТАКІ ТУАРЕГИ',
    timeRange: '1:30-4:30',
    start: 90,
    duration: 180,
    tone: 'tuareg',
    shader: 'warm-lut',
    palette: PALETTES.tuareg,
    camera: [
      { at: 0, center: [3.4, 19.2], zoom: 4.1, pitch: 38, bearing: 8, label: 'Сахара' },
      { at: 0.55, center: [1.0, 18.4], zoom: 5.8, pitch: 45, bearing: 3, label: 'Азавад' },
      { at: 1, center: getPlace('kidal').coord, zoom: 8.1, pitch: 52, bearing: 0, label: 'Кідаль' }
    ],
    hud: [
      {
        id: 'blue-people',
        at: 6,
        duration: 54,
        kind: 'fact',
        eyebrow: 'ТУАРЕГИ',
        title: 'Сині люди пустелі',
        lines: ['Берберське походження', 'Тіфінаг - давнє письмо', 'Повстання: 1963, 1990, 2006, 2012'],
        force: 'csp'
      },
      {
        id: 'azawad-years',
        at: 118,
        duration: 42,
        kind: 'analysis',
        title: '9 років',
        lines: ['Після 2014 року Кідаль залишався поза повним контролем Бамако.'],
        force: 'csp'
      }
    ],
    markers: [
      { id: 'kidal-tuareg', at: 44, duration: 120, placeId: 'kidal', force: 'csp', pulse: true },
      { id: 'azawad-range', at: 20, duration: 135, placeId: 'mali', force: 'context' }
    ],
    routes: [{ id: 'tuareg-range-route', at: 18, duration: 120, routeId: 'tuareg-range', force: 'context' }],
    effects: [{ id: 'tuareg-fill', at: 16, duration: 145, type: 'control-flood', force: 'csp', intensity: 0.5 }],
    narration: ['Історичний блок пояснює, чому Кідаль став символічним центром туарезького спротиву.'],
    audioBed: 'warm_tuareg_motif'
  },
  {
    id: 'junta-wagner',
    index: 2,
    title: 'НОВА МАЛІ - ХУНТА ТА ВАГНЕР',
    timeRange: '4:30-7:00',
    start: 270,
    duration: 150,
    tone: 'junta',
    shader: 'desaturate',
    palette: PALETTES.junta,
    camera: [
      { at: 0, center: getPlace('bamako').coord, zoom: 5.6, pitch: 32, bearing: -4, label: 'Бамако' },
      { at: 0.58, center: [-3.2, 16.2], zoom: 5.1, pitch: 40, bearing: -12, label: 'Північ Малі' },
      { at: 1, center: getPlace('kidal').coord, zoom: 7.2, pitch: 48, bearing: -18, label: 'Кідаль' }
    ],
    hud: [
      {
        id: 'junta-block',
        at: 4,
        duration: 52,
        kind: 'fact',
        eyebrow: '2020-2021',
        title: 'Переворот. Гоїта. Розрив із Францією.',
        lines: ['Франція виходить', 'ООН виходить', 'Вагнер входить'],
        force: 'fama'
      },
      {
        id: 'prigozhin-context',
        at: 72,
        duration: 48,
        kind: 'quote',
        eyebrow: '23 СЕРПНЯ 2023',
        title: 'Пригожин мертвий. Африка продовжується.',
        lines: ['Структура в Малі зберігає операційну здатність.'],
        force: 'wagner'
      }
    ],
    markers: [
      { id: 'bamako-junta', at: 0, duration: 70, placeId: 'bamako', force: 'fama', pulse: true },
      { id: 'gao-wagner', at: 66, duration: 70, placeId: 'gao', force: 'wagner', pulse: true },
      { id: 'kidal-target', at: 98, duration: 45, placeId: 'kidal', force: 'csp', pulse: true }
    ],
    routes: [],
    effects: [{ id: 'wagner-glow', at: 58, duration: 76, type: 'control-flood', force: 'wagner', intensity: 0.35 }],
    narration: ['Політичний контекст: влада хунти, розрив із Заходом, російський силовий вплив.'],
    audioBed: 'cold_military_drone'
  },
  {
    id: 'minusma-vacuum',
    index: 3,
    title: 'MINUSMA ІДЕ - ВАКУУМ',
    timeRange: '7:00-9:00',
    start: 420,
    duration: 120,
    tone: 'vacuum',
    shader: 'desaturate',
    palette: PALETTES.vacuum,
    camera: [
      { at: 0, center: [-1.8, 18.1], zoom: 5.8, pitch: 40, bearing: 0, label: 'Бази MINUSMA' },
      { at: 0.62, center: getPlace('kidalMinusma').coord, zoom: 10.6, pitch: 56, bearing: 18, label: 'База Кідаль' },
      { at: 1, center: getPlace('kidal').coord, zoom: 11.4, pitch: 60, bearing: 23, label: 'Вакуум' }
    ],
    hud: [
      {
        id: 'minusma-leaves',
        at: 6,
        duration: 50,
        kind: 'fact',
        eyebrow: '31 ЖОВТНЯ 2023',
        title: 'ООН залишає базу в Кідалі',
        lines: ['13 000 миротворців ішли з Малі шість місяців.', 'CSP-PSD займає порожній периметр.'],
        force: 'minusma'
      }
    ],
    markers: [
      { id: 'tessalit-base', at: 12, duration: 80, placeId: 'tessalit', force: 'minusma' },
      { id: 'aguelhok-base', at: 22, duration: 72, placeId: 'aguelhok', force: 'minusma' },
      { id: 'kidal-base', at: 32, duration: 80, placeId: 'kidalMinusma', force: 'minusma', pulse: true }
    ],
    routes: [],
    effects: [{ id: 'base-switch', at: 62, duration: 42, type: 'control-flood', force: 'csp', placeId: 'kidalMinusma', intensity: 0.7 }],
    narration: ['Вихід MINUSMA перетворює бази на головний приз для уряду і CSP-PSD.'],
    audioBed: 'low_un_vacuum'
  },
  {
    id: 'road-to-war',
    index: 4,
    title: 'ШЛЯХ ДО ВІЙНИ',
    timeRange: '9:00-11:00',
    start: 540,
    duration: 120,
    tone: 'escalation',
    shader: 'haze',
    palette: PALETTES.escalation,
    camera: [
      { at: 0, center: [-1.55, 16.4], zoom: 5.9, pitch: 38, bearing: -8, label: 'Північ Малі' },
      { at: 0.55, center: getPlace('ber').coord, zoom: 6.8, pitch: 44, bearing: -12, label: 'Бер' },
      { at: 1, center: [0.3, 17.55], zoom: 6.6, pitch: 42, bearing: -4, label: 'Рейди' }
    ],
    hud: [
      {
        id: 'war-declared',
        at: 36,
        duration: 36,
        kind: 'title',
        eyebrow: '12 ВЕРЕСНЯ 2023',
        title: 'CSP-PSD ОГОЛОШУЄ ВІЙНУ',
        lines: ['Бурем. Лере. Діура. Бамба. Тауса.'],
        force: 'csp'
      }
    ],
    markers: [
      { id: 'ber-clash', at: 6, duration: 42, placeId: 'ber', force: 'fama', pulse: true },
      { id: 'bourem-raid', at: 56, duration: 40, placeId: 'bourem', force: 'csp', pulse: true },
      { id: 'lere-raid', at: 62, duration: 34, placeId: 'lere', force: 'csp', pulse: true },
      { id: 'dioura-raid', at: 68, duration: 30, placeId: 'dioura', force: 'csp', pulse: true },
      { id: 'bamba-raid', at: 74, duration: 28, placeId: 'bamba', force: 'csp', pulse: true },
      { id: 'taoussa-raid', at: 80, duration: 26, placeId: 'taoussa', force: 'csp', pulse: true }
    ],
    routes: [],
    effects: [
      { id: 'ber-burst', at: 10, duration: 6, type: 'explosion', placeId: 'ber', intensity: 0.5 },
      { id: 'raid-bursts', at: 56, duration: 36, type: 'explosion', force: 'csp', intensity: 0.65 }
    ],
    narration: ['Серпень-вересень показують, що зіткнення вже не локальні: усі дивляться на Кідаль.'],
    audioBed: 'pressure_rises'
  },
  {
    id: 'convoy-marches',
    index: 5,
    title: 'КОЛОНА ВИХОДИТЬ',
    timeRange: '11:00-13:00',
    start: 660,
    duration: 120,
    tone: 'convoy',
    shader: 'haze',
    palette: PALETTES.convoy,
    camera: [
      { at: 0, center: getPlace('gao').coord, zoom: 8.1, pitch: 52, bearing: -22, label: 'Гао' },
      { at: 0.45, center: [0.23, 17.22], zoom: 7.0, pitch: 56, bearing: -18, label: 'Пустельний марш' },
      { at: 1, center: getPlace('anefis').coord, zoom: 8.3, pitch: 58, bearing: -12, label: 'Анефіс' }
    ],
    hud: [
      {
        id: 'convoy-composition',
        at: 8,
        duration: 78,
        kind: 'forces',
        eyebrow: '2 ЖОВТНЯ 2023',
        title: 'Склад колони',
        lines: ['115 транспортних засобів', '600 солдатів FAMa', '150-200 бійців Вагнера в авангарді', 'Підтримка: Bayraktar TB2'],
        force: 'fama'
      },
      {
        id: 'anefis-captured',
        at: 88,
        duration: 26,
        kind: 'fact',
        eyebrow: '7 ЖОВТНЯ',
        title: 'Анефіс під контролем FAMa',
        lines: ['110 км до Кідаля. Перший опорний пункт узятий.'],
        force: 'fama'
      }
    ],
    markers: [
      { id: 'gao-start', at: 0, duration: 48, placeId: 'gao', force: 'fama', pulse: true },
      { id: 'anefis-stop', at: 76, duration: 42, placeId: 'anefis', force: 'fama', pulse: true },
      { id: 'kidal-bombed', at: 16, duration: 32, placeId: 'kidal', force: 'civilian', pulse: true }
    ],
    routes: [{ id: 'convoy-route', at: 12, duration: 92, routeId: 'gao-anefis-kidal', force: 'fama', label: '115 машин' }],
    effects: [
      { id: 'convoy-dust', at: 12, duration: 92, type: 'dust', routeId: 'gao-anefis-kidal', force: 'fama', intensity: 0.65 },
      { id: 'convoy-tb2-orbit-kidal', at: 14, duration: 34, type: 'droneOrbit', placeId: 'kidal', force: 'fama', intensity: 0.6 },
      { id: 'oct-2-strike', at: 18, duration: 8, type: 'airStrike', placeId: 'kidal', force: 'fama', intensity: 0.7 }
    ],
    narration: ['Операція починається одночасно з ударом по Кідалю і виходом конвою з Гао.'],
    audioBed: 'diesel_sand_march'
  },
  {
    id: 'drone-strikes',
    index: 6,
    title: 'ДРОНИ НАД ПУСТЕЛЕЮ',
    timeRange: '13:00-15:30',
    start: 780,
    duration: 150,
    tone: 'drone',
    shader: 'nvg',
    palette: PALETTES.drone,
    camera: [
      { at: 0, center: getPlace('kidal').coord, zoom: 10.3, pitch: 58, bearing: 16, label: 'Кідаль' },
      { at: 0.45, center: getPlace('kidalMinusma').coord, zoom: 12.2, pitch: 63, bearing: 22, label: 'База MINUSMA' },
      { at: 0.72, center: getPlace('kidalSchool').coord, zoom: 12.8, pitch: 64, bearing: 24, label: 'Школа' },
      { at: 1, center: getPlace('kidal').coord, zoom: 10.6, pitch: 58, bearing: 16, label: 'Ізоляція' }
    ],
    hud: [
      {
        id: 'first-tb2',
        at: 8,
        duration: 36,
        kind: 'fact',
        eyebrow: '3-4 ЛИСТОПАДА',
        title: 'Bayraktar TB2 над Кідалем',
        lines: ['Удар по колишній базі MINUSMA.', 'Жертв не зафіксовано.'],
        force: 'fama'
      },
      {
        id: 'civilian-tragedy',
        at: 58,
        duration: 48,
        kind: 'casualties',
        eyebrow: '7 ЛИСТОПАДА',
        title: '14 загиблих цивільних',
        lines: ['У тому числі 8 дітей', 'Вчитель. Громадський лідер. Бізнесмен.', 'Вони були не солдатами.'],
        force: 'civilian'
      },
      {
        id: 'signal-cut',
        at: 116,
        duration: 24,
        kind: 'analysis',
        title: 'Телефонні лінії перерізані',
        lines: ['Місто входить в інформаційну ізоляцію.'],
        force: 'csp'
      }
    ],
    markers: [
      { id: 'minusma-target', at: 8, duration: 56, placeId: 'kidalMinusma', force: 'fama', pulse: true },
      { id: 'school-target', at: 58, duration: 58, placeId: 'kidalSchool', force: 'civilian', pulse: true }
    ],
    routes: [],
    effects: [
      { id: 'tb2-pass-one', at: 12, duration: 34, type: 'droneOrbit', placeId: 'kidalMinusma', force: 'fama', intensity: 0.6 },
      { id: 'tb2-strike-one', at: 36, duration: 8, type: 'airStrike', placeId: 'kidalMinusma', force: 'fama', intensity: 0.7 },
      { id: 'tb2-pass-two', at: 58, duration: 30, type: 'droneOrbit', placeId: 'kidalSchool', force: 'fama', intensity: 0.7 },
      { id: 'school-strike-reticle', at: 76, duration: 10, type: 'airStrike', placeId: 'kidalSchool', force: 'civilian', intensity: 0.72 },
      { id: 'school-silence', at: 82, duration: 22, type: 'civilianSilence', placeId: 'kidalSchool', force: 'civilian', intensity: 1 },
      { id: 'phone-lines-cut', at: 116, duration: 28, type: 'commsCut', placeId: 'kidal', force: 'csp', intensity: 0.8 }
    ],
    narration: ['Повітряна перевага стає головною асиметрією операції, але 7 листопада фокус переходить на цивільні втрати.'],
    audioBed: 'tb2_night_hum'
  },
  {
    id: 'alkit-battle',
    index: 7,
    title: 'ДОЛИНА АЛКІТ - БІЙ',
    timeRange: '15:30-19:30',
    start: 930,
    duration: 240,
    tone: 'battle',
    shader: 'high-contrast',
    palette: PALETTES.battle,
    camera: [
      { at: 0, center: getPlace('anefis').coord, zoom: 8.3, pitch: 56, bearing: -14, label: '10 листопада' },
      { at: 0.25, center: getPlace('alkit').coord, zoom: 11.5, pitch: 65, bearing: -10, label: 'Алкіт' },
      { at: 0.54, center: [1.31, 18.255], zoom: 12.1, pitch: 68, bearing: -6, label: 'Фланги' },
      { at: 0.78, center: [1.43, 18.34], zoom: 10.3, pitch: 60, bearing: 5, label: 'Маневр' },
      { at: 1, center: getPlace('kidal').coord, zoom: 9.7, pitch: 58, bearing: 10, label: '15 км' }
    ],
    hud: [
      {
        id: 'alkit-contact',
        at: 28,
        duration: 50,
        kind: 'fact',
        eyebrow: '11 ЛИСТОПАДА, ~14:00',
        title: 'Авангард входить у долину',
        lines: ['Вагнер + 33-й парашутний полк', 'CSP-PSD на флангах, RPG і кулемети на пікапах'],
        force: 'wagner'
      },
      {
        id: 'l39-crash',
        at: 74,
        duration: 36,
        kind: 'fact',
        eyebrow: '~14:30',
        title: 'L-39 Albatros розбивається',
        lines: ['Причина: аварія або помилка пілота.', 'Не збиття.'],
        force: 'fama'
      },
      {
        id: 'frontline-static',
        at: 122,
        duration: 42,
        kind: 'quote',
        eyebrow: '16:30',
        title: 'Лінія фронту не змінилась',
        lines: ['Хунта: прорив', 'CSP-PSD: атака відбита', 'RFI: без змін'],
        force: 'context'
      },
      {
        id: 'flank-maneuver',
        at: 178,
        duration: 44,
        kind: 'analysis',
        eyebrow: '13 ЛИСТОПАДА',
        title: 'Фланговий маневр',
        lines: ['FAMa обходить позиції з півдня.', 'До Кідаля лишається 15 км.'],
        force: 'fama'
      }
    ],
    markers: [
      { id: 'alkit-point', at: 20, duration: 150, placeId: 'alkit', force: 'context', pulse: true },
      { id: 'csp-flank-left', at: 30, duration: 90, placeId: 'alkit', force: 'csp', pulse: true },
      { id: 'kidal-near', at: 178, duration: 54, placeId: 'kidal', force: 'fama', pulse: true }
    ],
    routes: [
      { id: 'final-march-route', at: 8, duration: 94, routeId: 'anefis-alkit-kidal', force: 'fama' },
      { id: 'flank-route', at: 178, duration: 50, routeId: 'southern-flank', force: 'fama' }
    ],
    effects: [
      { id: 'battle-dust', at: 8, duration: 94, type: 'dust', routeId: 'anefis-alkit-kidal', intensity: 0.7 },
      { id: 'alkit-ridge-ambush', at: 28, duration: 78, type: 'ambush', placeId: 'alkit', force: 'csp', intensity: 0.9 },
      { id: 'first-shots', at: 44, duration: 42, type: 'airStrike', placeId: 'alkit', force: 'wagner', intensity: 0.9 },
      { id: 'l39-impact', at: 78, duration: 5, type: 'explosion', placeId: 'alkit', intensity: 0.6 },
      { id: 'frontline-claims', at: 122, duration: 42, type: 'frontlineClaim', placeId: 'alkit', force: 'context', intensity: 0.64 },
      { id: 'flank-dust', at: 178, duration: 50, type: 'dust', routeId: 'southern-flank', force: 'fama', intensity: 0.46 },
      { id: 'ten-vehicles', at: 196, duration: 22, type: 'explosion', routeId: 'southern-flank', intensity: 0.72 }
    ],
    narration: ['Найінтенсивніша сцена: контактний бій, аварія L-39, патова ситуація та фланговий обхід.'],
    audioBed: 'alkit_battlefield'
  },
  {
    id: 'wagner-night',
    index: 8,
    title: 'НІЧ ВАГНЕРА',
    timeRange: '19:30-22:00',
    start: 1170,
    duration: 150,
    tone: 'night',
    shader: 'night-lut',
    palette: PALETTES.night,
    camera: [
      { at: 0, center: [1.36, 18.38], zoom: 10.8, pitch: 62, bearing: 20, label: 'Ніч' },
      { at: 0.48, center: getPlace('kidal').coord, zoom: 12.1, pitch: 66, bearing: 32, label: 'Вхід у місто' },
      { at: 0.82, center: getPlace('kidal').coord, zoom: 11.0, pitch: 54, bearing: 12, label: 'Світанок' },
      { at: 1, center: getPlace('kidal').coord, zoom: 9.5, pitch: 44, bearing: 4, label: 'Контроль' }
    ],
    hud: [
      {
        id: 'night-entry',
        at: 12,
        duration: 46,
        kind: 'quote',
        eyebrow: '03:00-05:00',
        title: 'Вони приходять вночі',
        lines: ['Малі штурмові групи входять із кількох напрямків.'],
        force: 'wagner'
      },
      {
        id: 'kidal-falls',
        at: 92,
        duration: 44,
        kind: 'title',
        eyebrow: '14 ЛИСТОПАДА 2023. СВІТАНОК.',
        title: 'Кідаль у руках Малі',
        lines: ['Вперше за 9 років.'],
        force: 'fama'
      }
    ],
    markers: [
      { id: 'night-kidal', at: 0, duration: 140, placeId: 'kidal', force: 'wagner', pulse: true },
      { id: 'minusma-secured', at: 70, duration: 54, placeId: 'kidalMinusma', force: 'fama' },
      { id: 'fort-secured', at: 78, duration: 56, placeId: 'kidalFort', force: 'fama' }
    ],
    routes: [
      { id: 'night-entry-route', at: 10, duration: 76, routeId: 'wagner-night-entry', force: 'wagner' },
      { id: 'csp-retreat-route', at: 92, duration: 50, routeId: 'csp-retreat-north', force: 'csp' }
    ],
    effects: [
      { id: 'night-entry-groups', at: 10, duration: 76, type: 'nightRaidGroup', routeId: 'wagner-night-entry', force: 'wagner', intensity: 0.8 },
      { id: 'csp-markers-fade', at: 68, duration: 40, type: 'civilianSilence', placeId: 'kidal', force: 'csp', intensity: 0.7 },
      { id: 'night-control-flood', at: 86, duration: 42, type: 'captureFlood', force: 'fama', placeId: 'kidal', intensity: 0.9 }
    ],
    narration: ['Кульмінація: нічний штурм, зникнення маркерів CSP-PSD і світанковий перехід контролю.'],
    audioBed: 'quiet_steps_night'
  },
  {
    id: 'flags-symbols',
    index: 9,
    title: 'ПРАПОРИ І СИМВОЛИ',
    timeRange: '22:00-24:00',
    start: 1320,
    duration: 120,
    tone: 'symbols',
    shader: 'grain-vignette',
    palette: PALETTES.symbols,
    camera: [
      { at: 0, center: getPlace('kidalFort').coord, zoom: 13.0, pitch: 66, bearing: 34, label: 'Форт' },
      { at: 0.55, center: getPlace('kidalFort').coord, zoom: 13.6, pitch: 68, bearing: 40, label: 'Прапор Вагнера' },
      { at: 1, center: getPlace('kidalFort').coord, zoom: 12.2, pitch: 56, bearing: 12, label: 'Прапор Малі' }
    ],
    hud: [
      {
        id: 'wagner-flag',
        at: 10,
        duration: 48,
        kind: 'fact',
        eyebrow: '22 ЛИСТОПАДА',
        title: 'Прапор Вагнера над фортом',
        lines: ['Роками вони заперечували існування в Африці.', 'Тепер демонструють себе відкрито.'],
        force: 'wagner'
      },
      {
        id: 'mali-flag',
        at: 70,
        duration: 32,
        kind: 'fact',
        eyebrow: '26 ЛИСТОПАДА',
        title: 'Малійський прапор замінює Вагнера',
        lines: ['Символічне повернення суверенітету.'],
        force: 'fama'
      }
    ],
    markers: [{ id: 'fort-symbol', at: 0, duration: 118, placeId: 'kidalFort', force: 'wagner', pulse: true }],
    routes: [],
    effects: [
      { id: 'wagner-flag-rise', at: 12, duration: 42, type: 'flagRaise', placeId: 'kidalFort', force: 'wagner', intensity: 1 },
      { id: 'mali-flag-rise', at: 70, duration: 36, type: 'flagRaise', placeId: 'kidalFort', force: 'fama', intensity: 1 }
    ],
    narration: ['Після бою починається війна символів: форт, прапори, губернатор регіону.'],
    audioBed: 'symbolic_drone'
  },
  {
    id: 'epilogue-meaning',
    index: 10,
    title: 'ЕПІЛОГ - ЩО ЦЕ ОЗНАЧАЛО',
    timeRange: '24:00-26:00',
    start: 1440,
    duration: 120,
    tone: 'epilogue',
    shader: 'fade-to-grey',
    palette: PALETTES.epilogue,
    camera: [
      { at: 0, center: getPlace('kidal').coord, zoom: 8.8, pitch: 42, bearing: 0, label: 'Кідаль' },
      { at: 0.44, center: [-1.8, 17.2], zoom: 5.5, pitch: 30, bearing: -8, label: 'Малі' },
      { at: 1, center: [2.3, 16.3], zoom: 3.3, pitch: 18, bearing: -12, label: 'Сахель' }
    ],
    hud: [
      {
        id: 'epilogue-nine-years',
        at: 8,
        duration: 28,
        kind: 'analysis',
        title: 'За 9 років до цього',
        lines: ['Туареги відстояли Кідаль.'],
        force: 'csp'
      },
      {
        id: 'epilogue-price',
        at: 40,
        duration: 34,
        kind: 'casualties',
        title: 'Ціна',
        lines: ['14 цивільних загиблих 7 листопада', 'Тисячі переміщених', 'Угода Алжиру - знищена'],
        force: 'civilian'
      },
      {
        id: 'epilogue-final',
        at: 82,
        duration: 30,
        kind: 'quote',
        title: 'У Сахарі немає перемог',
        lines: ['Є лише те, хто зараз тримає форт.'],
        force: 'context'
      }
    ],
    markers: [
      { id: 'kidal-last', at: 0, duration: 60, placeId: 'kidal', force: 'fama', pulse: true },
      { id: 'sahel-context', at: 70, duration: 42, placeId: 'mali', force: 'context' }
    ],
    routes: [{ id: 'retreat-memory', at: 10, duration: 42, routeId: 'csp-retreat-north', force: 'csp' }],
    effects: [{ id: 'fade-grey', at: 0, duration: 120, type: 'control-flood', force: 'context', intensity: 0.4 }],
    narration: ['Фінальний відліт пояснює політичний результат і людську ціну.'],
    audioBed: 'ash_epilogue'
  }
];

export function getSceneAt(seconds: number): SceneDefinition {
  return SCENES.find((scene) => seconds >= scene.start && seconds < scene.start + scene.duration) ?? SCENES[SCENES.length - 1];
}

export function getSceneById(sceneId: string): SceneDefinition {
  const scene = SCENES.find((item) => item.id === sceneId);
  if (!scene) {
    throw new Error(`Unknown scene id: ${sceneId}`);
  }
  return scene;
}

export function getSceneProgress(seconds: number, scene = getSceneAt(seconds)): number {
  return Math.min(1, Math.max(0, (seconds - scene.start) / scene.duration));
}
