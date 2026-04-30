import type { Feature, FeatureCollection, LineString, Point, Polygon } from 'geojson';
import { FORCES, type ForceId } from './forces';
import { PLACES } from './locations';
import { ROUTES } from './routes';

type AreaProps = { id: string; kind: string; label: string; side?: ForceId };
type LineProps = { id: string; kind: string; label: string; side?: ForceId; weight?: number };
type PointProps = { id: string; kind: string; label: string; side?: ForceId; importance: number };

type AreaFeature = Feature<Polygon, AreaProps>;
type LineFeature = Feature<LineString, LineProps>;
export type MapDetailKind =
  | 'terrain'
  | 'wadi'
  | 'track'
  | 'compound'
  | 'cityBlock'
  | 'fort'
  | 'base'
  | 'strikeZone'
  | 'ambushRidge'
  | 'retreatAxis';
export type MapDetailFeature = AreaFeature | LineFeature;

export const CINEMATIC_AREAS: FeatureCollection<Polygon, AreaProps> = {
  type: 'FeatureCollection',
  features: [
    polygon('sahara-frame', 'sahara', 'Сахара', [
      [-12, 10],
      [15, 10],
      [15, 25],
      [-12, 25],
      [-12, 10]
    ]),
    polygon('sahel-band', 'sahel', 'Сахель', [
      [-11, 11.6],
      [13.5, 12.4],
      [12.5, 17.5],
      [-11, 16.4],
      [-11, 11.6]
    ]),
    polygon('mali-outline', 'mali', 'Малі', [
      [-12.25, 14.2],
      [-11.35, 12.25],
      [-8.3, 10.25],
      [-5.55, 10.45],
      [-4.55, 11.3],
      [-1.95, 14.05],
      [0.95, 14.38],
      [4.3, 16.8],
      [4.25, 21.1],
      [1.2, 22.1],
      [-3.4, 23.3],
      [-6.35, 22.0],
      [-7.9, 19.55],
      [-10.7, 18.65],
      [-12.25, 14.2]
    ]),
    polygon('azawad-control', 'tuareg-control', 'Азавад / Північ Малі', [
      [-5.8, 16.05],
      [-3.6, 15.55],
      [-0.7, 15.8],
      [2.95, 17.25],
      [3.1, 20.95],
      [0.75, 21.75],
      [-3.6, 22.78],
      [-5.8, 20.7],
      [-5.8, 16.05]
    ], 'csp'),
    polygon('kidal-ops-zone', 'ops-zone', 'Операційна зона Кідаля', [
      [0.0, 17.75],
      [0.95, 17.38],
      [2.05, 17.86],
      [2.22, 18.95],
      [1.42, 19.45],
      [0.55, 19.13],
      [0.0, 18.42],
      [0.0, 17.75]
    ], 'context'),
    polygon('alkit-valley-zone', 'battle-zone', 'Долина Алкіт', [
      [1.08, 18.12],
      [1.42, 18.13],
      [1.53, 18.31],
      [1.22, 18.39],
      [1.05, 18.27],
      [1.08, 18.12]
    ], 'wagner'),
    polygon('kidal-city-core', 'city-block', 'Старе ядро Кідаля', [
      [1.374, 18.418],
      [1.444, 18.426],
      [1.456, 18.462],
      [1.386, 18.474],
      [1.364, 18.448],
      [1.374, 18.418]
    ], 'context'),
    polygon('kidal-fort-compound', 'fort', 'Кідальський форт', [
      [1.4025, 18.4385],
      [1.4172, 18.4398],
      [1.4186, 18.4482],
      [1.4052, 18.451],
      [1.3987, 18.4452],
      [1.4025, 18.4385]
    ], 'context'),
    polygon('minusma-compound', 'base', 'Периметр бази MINUSMA', [
      [1.408, 18.404],
      [1.464, 18.411],
      [1.474, 18.444],
      [1.428, 18.456],
      [1.391, 18.438],
      [1.408, 18.404]
    ], 'minusma'),
    polygon('school-strike-zone', 'strike-zone', 'Зона удару 7 листопада', [
      [1.414, 18.421],
      [1.435, 18.423],
      [1.438, 18.435],
      [1.418, 18.438],
      [1.409, 18.431],
      [1.414, 18.421]
    ], 'civilian'),
    polygon('alkit-west-ridge', 'ambush-ridge', 'Західна гряда засідки', [
      [1.08, 18.202],
      [1.165, 18.224],
      [1.286, 18.242],
      [1.273, 18.283],
      [1.132, 18.264],
      [1.052, 18.231],
      [1.08, 18.202]
    ], 'csp'),
    polygon('alkit-east-ridge', 'ambush-ridge', 'Східна гряда засідки', [
      [1.318, 18.259],
      [1.45, 18.276],
      [1.55, 18.32],
      [1.514, 18.36],
      [1.383, 18.326],
      [1.292, 18.288],
      [1.318, 18.259]
    ], 'csp'),
    polygon('anephis-staging-box', 'staging-zone', 'Анефіс: район зосередження', [
      [0.25, 17.98],
      [0.47, 17.99],
      [0.52, 18.18],
      [0.31, 18.22],
      [0.2, 18.1],
      [0.25, 17.98]
    ], 'fama')
  ]
};

export const CINEMATIC_LINES: FeatureCollection<LineString, LineProps> = {
  type: 'FeatureCollection',
  features: [
    ...Object.values(ROUTES).map((route) =>
      line(`route-${route.id}`, 'route-corridor', route.label, route.coordinates, route.side, 3)
    ),
    line('north-track', 'desert-track', 'Північний пустельний трек', [
      [-1.2, 16.85],
      [-0.3, 17.25],
      [0.36, 18.08],
      [1.05, 18.23],
      [1.41, 18.44],
      [1.75, 19.12]
    ], 'context', 2),
    line('wadi-alkit', 'wadi', 'Ваді Алкіт', [
      [0.72, 18.02],
      [0.96, 18.14],
      [1.16, 18.2],
      [1.31, 18.257],
      [1.57, 18.31],
      [1.84, 18.42]
    ], 'context', 1),
    line('wadi-north-kidal', 'wadi', 'Північний ваді Кідаля', [
      [0.98, 18.56],
      [1.22, 18.52],
      [1.46, 18.49],
      [1.76, 18.54],
      [2.04, 18.64]
    ], 'context', 1),
    line('gao-anefis-track-south', 'track', 'Південний піщаний трек', [
      [-0.06, 16.27],
      [0.04, 16.74],
      [0.18, 17.15],
      [0.34, 17.62],
      [0.36, 18.08]
    ], 'fama', 2),
    line('anephis-kidal-track-main', 'track', 'Головний трек на Кідаль', [
      [0.36, 18.08],
      [0.66, 18.15],
      [1.0, 18.21],
      [1.31, 18.257],
      [1.41, 18.44]
    ], 'fama', 3),
    line('alkit-west-ridge-line', 'ambush-ridge-line', 'Лінія засідки CSP: захід', [
      [1.05, 18.227],
      [1.16, 18.246],
      [1.28, 18.268]
    ], 'csp', 2),
    line('alkit-east-ridge-line', 'ambush-ridge-line', 'Лінія засідки CSP: схід', [
      [1.32, 18.282],
      [1.43, 18.305],
      [1.54, 18.34]
    ], 'csp', 2),
    line('kidal-retreat-axis-east', 'retreat-axis', 'Вісь відступу на Абейбару', [
      [1.4078, 18.4411],
      [1.55, 18.66],
      [1.72, 18.92],
      [1.751, 19.117]
    ], 'csp', 2),
    line('kidal-fort-axis', 'compound-axis', 'Вісь форт - база', [
      [1.4105, 18.443],
      [1.4302, 18.4269]
    ], 'context', 1),
    line('kidal-grid-east-west-1', 'city-grid', 'Кідальська сітка', [
      [1.366, 18.416],
      [1.462, 18.432]
    ], 'context', 1),
    line('kidal-grid-east-west-2', 'city-grid', 'Кідальська сітка', [
      [1.36, 18.441],
      [1.47, 18.456]
    ], 'context', 1),
    line('kidal-grid-north-south-1', 'city-grid', 'Кідальська сітка', [
      [1.392, 18.398],
      [1.402, 18.474]
    ], 'context', 1),
    line('kidal-grid-north-south-2', 'city-grid', 'Кідальська сітка', [
      [1.426, 18.402],
      [1.436, 18.468]
    ], 'context', 1),
    ...kidalMicroGrid(),
    ...kidalPerimeterTicks(),
    ...desertTracks(),
    ...terrainBands(),
    ...adrarRidgeBands(),
    ...tacticalGrid()
  ]
};

export const CINEMATIC_POINTS: FeatureCollection<Point, PointProps> = {
  type: 'FeatureCollection',
  features: Object.values(PLACES).map((place) => ({
    type: 'Feature',
    properties: {
      id: place.id,
      kind: place.kind,
      label: place.label,
      side: place.side,
      importance: place.importance
    },
    geometry: {
      type: 'Point',
      coordinates: place.coord
    }
  }))
};

export function forceColor(side: ForceId | undefined, fallback = '#d4bd7d'): string {
  return side ? FORCES[side].color : fallback;
}

function polygon(id: string, kind: string, label: string, coordinates: [number, number][], side?: ForceId): AreaFeature {
  return {
    type: 'Feature',
    properties: { id, kind, label, side },
    geometry: { type: 'Polygon', coordinates: [coordinates] }
  };
}

function line(
  id: string,
  kind: string,
  label: string,
  coordinates: [number, number][],
  side?: ForceId,
  weight?: number
): LineFeature {
  return {
    type: 'Feature',
    properties: { id, kind, label, side, weight },
    geometry: { type: 'LineString', coordinates }
  };
}

function terrainBands(): LineFeature[] {
  const features: LineFeature[] = [];
  for (let index = 0; index < 10; index += 1) {
    const lat = 17.42 + index * 0.18;
    features.push(
      line(`terrain-band-${index}`, 'terrain-band', 'Adrar ridge band', [
        [0.14, lat],
        [0.7, lat + 0.08],
        [1.18, lat + 0.02],
        [1.76, lat + 0.14],
        [2.22, lat + 0.06]
      ], 'context', 1)
    );
  }
  return features;
}

function adrarRidgeBands(): LineFeature[] {
  const features: LineFeature[] = [];
  for (let index = 0; index < 14; index += 1) {
    const lat = 18.05 + index * 0.075;
    features.push(
      line(`adrar-ridge-${index}`, 'ridge-band', 'Adrar de Ifoghas relief', [
        [0.58, lat + Math.sin(index) * 0.025],
        [0.94, lat + 0.05],
        [1.27, lat - 0.02],
        [1.68, lat + 0.08],
        [2.03, lat + 0.02]
      ], 'context', 1)
    );
  }
  return features;
}

function kidalMicroGrid(): LineFeature[] {
  const features: LineFeature[] = [];
  for (let index = 0; index < 7; index += 1) {
    const lat = 18.412 + index * 0.009;
    features.push(line(`kidal-street-ew-${index}`, 'city-street', 'Kidal street east-west', [[1.366, lat], [1.47, lat + 0.011]], 'context', 1));
  }
  for (let index = 0; index < 6; index += 1) {
    const lon = 1.376 + index * 0.016;
    features.push(line(`kidal-street-ns-${index}`, 'city-street', 'Kidal street north-south', [[lon, 18.406], [lon + 0.01, 18.474]], 'context', 1));
  }
  return features;
}

function kidalPerimeterTicks(): LineFeature[] {
  return [
    line('kidal-north-tick', 'compound-axis', 'Northern approach tick', [[1.382, 18.48], [1.432, 18.49]], 'context', 1),
    line('kidal-south-tick', 'compound-axis', 'Southern approach tick', [[1.384, 18.397], [1.444, 18.405]], 'context', 1),
    line('kidal-east-tick', 'compound-axis', 'Eastern approach tick', [[1.469, 18.424], [1.482, 18.462]], 'context', 1),
    line('kidal-west-tick', 'compound-axis', 'Western approach tick', [[1.356, 18.42], [1.367, 18.458]], 'context', 1)
  ];
}

function desertTracks(): LineFeature[] {
  return [
    line('track-ber-gao', 'track', 'Бер - Гао трек', [[-0.857, 16.776], [-0.47, 16.55], [-0.0447, 16.2717]], 'context', 1),
    line('track-aguelhok-kidal', 'track', 'Агельхок - Кідаль трек', [[0.8567, 19.4653], [1.14, 19.0], [1.4078, 18.4411]], 'csp', 1),
    line('track-tessalit-aguelhok', 'track', 'Тессаліт - Агельхок трек', [[1.0114, 20.1987], [0.94, 19.83], [0.8567, 19.4653]], 'minusma', 1)
  ];
}

function tacticalGrid(): LineFeature[] {
  const features: LineFeature[] = [];
  for (let lon = -6; lon <= 6; lon += 1) {
    features.push(line(`grid-lon-${lon}`, 'tactical-grid', 'Tactical longitude', [[lon, 11], [lon, 24]], 'context', 1));
  }
  for (let lat = 12; lat <= 23; lat += 1) {
    features.push(line(`grid-lat-${lat}`, 'tactical-grid', 'Tactical latitude', [[-11, lat], [8, lat]], 'context', 1));
  }
  return features;
}
