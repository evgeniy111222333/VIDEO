import type { StyleSpecification } from 'maplibre-gl';
import { CINEMATIC_AREAS, CINEMATIC_LINES, CINEMATIC_POINTS } from '../../data/cinematicMap';
import type { ScenePalette } from '../../scenes/sceneTypes';

export function createOpsRoomStyle(palette: ScenePalette): StyleSpecification {
  return {
    version: 8,
    name: 'Kidal Offline Cinematic Ops Map',
    sources: {
      areas: {
        type: 'geojson',
        data: CINEMATIC_AREAS
      },
      lines: {
        type: 'geojson',
        data: CINEMATIC_LINES
      },
      places: {
        type: 'geojson',
        data: CINEMATIC_POINTS
      }
    },
    layers: [
      {
        id: 'background',
        type: 'background',
        paint: {
          'background-color': palette.background
        }
      },
      {
        id: 'sahara-fill',
        type: 'fill',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'sahara'],
        paint: {
          'fill-color': '#1e1710',
          'fill-opacity': 0.88
        }
      },
      {
        id: 'sahel-fill',
        type: 'fill',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'sahel'],
        paint: {
          'fill-color': '#26301f',
          'fill-opacity': 0.32
        }
      },
      {
        id: 'mali-fill',
        type: 'fill',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'mali'],
        paint: {
          'fill-color': '#2f2619',
          'fill-opacity': 0.58
        }
      },
      {
        id: 'tuareg-control-fill',
        type: 'fill',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'tuareg-control'],
        paint: {
          'fill-color': '#14384d',
          'fill-opacity': 0.38
        }
      },
      {
        id: 'ops-zone-fill',
        type: 'fill',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'ops-zone'],
        paint: {
          'fill-color': palette.accent,
          'fill-opacity': 0.1
        }
      },
      {
        id: 'battle-zone-fill',
        type: 'fill',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'battle-zone'],
        paint: {
          'fill-color': '#7d201f',
          'fill-opacity': 0.24
        }
      },
      {
        id: 'staging-zone-fill',
        type: 'fill',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'staging-zone'],
        paint: {
          'fill-color': '#2f7d51',
          'fill-opacity': 0.16
        }
      },
      {
        id: 'ambush-ridge-fill',
        type: 'fill',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'ambush-ridge'],
        paint: {
          'fill-color': '#2f8fd6',
          'fill-opacity': 0.18
        }
      },
      {
        id: 'city-block-fill',
        type: 'fill',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'city-block'],
        paint: {
          'fill-color': '#c9a66a',
          'fill-opacity': ['interpolate', ['linear'], ['zoom'], 8, 0.04, 11, 0.18, 13, 0.24]
        }
      },
      {
        id: 'minusma-base-fill',
        type: 'fill',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'base'],
        paint: {
          'fill-color': '#b7d8ff',
          'fill-opacity': ['interpolate', ['linear'], ['zoom'], 8, 0.04, 11, 0.15, 13, 0.23]
        }
      },
      {
        id: 'fort-fill',
        type: 'fill',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'fort'],
        paint: {
          'fill-color': '#d5c7a1',
          'fill-opacity': ['interpolate', ['linear'], ['zoom'], 8, 0.05, 11, 0.24, 13, 0.38]
        }
      },
      {
        id: 'strike-zone-fill',
        type: 'fill',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'strike-zone'],
        paint: {
          'fill-color': '#f3d6a2',
          'fill-opacity': ['interpolate', ['linear'], ['zoom'], 8, 0.06, 11, 0.2, 13, 0.34]
        }
      },
      {
        id: 'mali-outline',
        type: 'line',
        source: 'areas',
        filter: ['==', ['get', 'kind'], 'mali'],
        paint: {
          'line-color': '#b99a62',
          'line-opacity': 0.8,
          'line-width': 1.8
        }
      },
      {
        id: 'detail-area-outlines',
        type: 'line',
        source: 'areas',
        filter: ['in', ['get', 'kind'], ['literal', ['city-block', 'fort', 'base', 'strike-zone', 'ambush-ridge', 'staging-zone']]],
        paint: {
          'line-color': [
            'match',
            ['get', 'kind'],
            'fort',
            '#d5c7a1',
            'base',
            '#b7d8ff',
            'strike-zone',
            '#f3d6a2',
            'ambush-ridge',
            '#2f8fd6',
            'staging-zone',
            '#2f7d51',
            '#c9a66a'
          ],
          'line-opacity': ['interpolate', ['linear'], ['zoom'], 7, 0.18, 10, 0.48, 13, 0.78],
          'line-width': ['interpolate', ['linear'], ['zoom'], 7, 0.7, 11, 1.4, 13, 2.2],
          'line-dasharray': [2, 1.4]
        }
      },
      {
        id: 'tactical-grid',
        type: 'line',
        source: 'lines',
        filter: ['==', ['get', 'kind'], 'tactical-grid'],
        paint: {
          'line-color': '#7a694d',
          'line-opacity': 0.14,
          'line-width': 0.8
        }
      },
      {
        id: 'terrain-bands',
        type: 'line',
        source: 'lines',
        filter: ['==', ['get', 'kind'], 'terrain-band'],
        paint: {
          'line-color': '#a8794d',
          'line-opacity': 0.2,
          'line-width': 1.2,
          'line-blur': 1.1
        }
      },
      {
        id: 'ridge-bands',
        type: 'line',
        source: 'lines',
        filter: ['==', ['get', 'kind'], 'ridge-band'],
        paint: {
          'line-color': '#d19a60',
          'line-opacity': ['interpolate', ['linear'], ['zoom'], 6, 0.12, 10, 0.26, 13, 0.38],
          'line-width': ['interpolate', ['linear'], ['zoom'], 6, 0.8, 11, 1.8, 13, 2.8],
          'line-blur': 1.8
        }
      },
      {
        id: 'wadi-lines',
        type: 'line',
        source: 'lines',
        filter: ['==', ['get', 'kind'], 'wadi'],
        paint: {
          'line-color': '#6f8ca1',
          'line-opacity': 0.36,
          'line-width': 1.4,
          'line-dasharray': [1, 1.8]
        }
      },
      {
        id: 'desert-tracks',
        type: 'line',
        source: 'lines',
        filter: ['in', ['get', 'kind'], ['literal', ['desert-track', 'track']]],
        paint: {
          'line-color': '#8f7a52',
          'line-opacity': ['interpolate', ['linear'], ['zoom'], 5, 0.24, 9, 0.48, 12, 0.7],
          'line-width': ['interpolate', ['linear'], ['zoom'], 5, 1, 9, 1.8, 12, 3],
          'line-dasharray': [2.2, 2]
        }
      },
      {
        id: 'ambush-ridge-lines',
        type: 'line',
        source: 'lines',
        filter: ['==', ['get', 'kind'], 'ambush-ridge-line'],
        paint: {
          'line-color': '#2f8fd6',
          'line-opacity': 0.82,
          'line-width': ['interpolate', ['linear'], ['zoom'], 8, 2, 12, 4.5],
          'line-dasharray': [1, 0.6]
        }
      },
      {
        id: 'retreat-axis',
        type: 'line',
        source: 'lines',
        filter: ['==', ['get', 'kind'], 'retreat-axis'],
        paint: {
          'line-color': '#2f8fd6',
          'line-opacity': 0.72,
          'line-width': ['interpolate', ['linear'], ['zoom'], 8, 1.8, 12, 3.4],
          'line-dasharray': [0.5, 1.6]
        }
      },
      {
        id: 'city-grid',
        type: 'line',
        source: 'lines',
        filter: ['in', ['get', 'kind'], ['literal', ['city-grid', 'city-street', 'compound-axis']]],
        paint: {
          'line-color': '#ceb47c',
          'line-opacity': ['interpolate', ['linear'], ['zoom'], 8, 0.14, 11, 0.46, 13, 0.68],
          'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.6, 11, 1.2, 13, 2]
        }
      },
      {
        id: 'route-corridor-halo',
        type: 'line',
        source: 'lines',
        filter: ['==', ['get', 'kind'], 'route-corridor'],
        paint: {
          'line-color': '#0b0b0a',
          'line-opacity': 0.7,
          'line-width': 8,
          'line-blur': 1.5
        }
      },
      {
        id: 'route-corridors',
        type: 'line',
        source: 'lines',
        filter: ['==', ['get', 'kind'], 'route-corridor'],
        paint: {
          'line-color': [
            'match',
            ['get', 'side'],
            'fama',
            '#2f7d51',
            'wagner',
            '#9c1f2e',
            'csp',
            '#2f8fd6',
            '#d4bd7d'
          ],
          'line-opacity': 0.38,
          'line-width': ['interpolate', ['linear'], ['zoom'], 2, 1.6, 8, 3, 12, 6],
          'line-dasharray': [1.7, 1.2]
        }
      },
      {
        id: 'place-halos',
        type: 'circle',
        source: 'places',
        paint: {
          'circle-color': '#000000',
          'circle-opacity': 0.65,
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 3, 8, ['*', ['get', 'importance'], 1.4], 12, ['*', ['get', 'importance'], 2.8]]
        }
      },
      {
        id: 'place-cores',
        type: 'circle',
        source: 'places',
        paint: {
          'circle-color': [
            'match',
            ['get', 'side'],
            'fama',
            '#2f7d51',
            'wagner',
            '#9c1f2e',
            'csp',
            '#2f8fd6',
            'minusma',
            '#b7d8ff',
            'civilian',
            '#f3d6a2',
            '#d5c7a1'
          ],
          'circle-opacity': 0.82,
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 1.8, 8, ['get', 'importance'], 12, ['*', ['get', 'importance'], 1.6]],
          'circle-stroke-color': '#f0ddbd',
          'circle-stroke-opacity': 0.28,
          'circle-stroke-width': 1
        }
      }
    ]
  };
}
