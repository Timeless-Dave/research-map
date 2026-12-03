import type { Map } from 'maplibre-gl';
import { WORLD_RING, getCachedMaskZones } from './campus-mask';

/** Illustrated-map palette: bright, flat colors in the style of isometric campus illustrations. */
export const ILLUSTRATED_PALETTE = {
  lawn: '#bfe08f',
  outsideFade: '#f7f6f1',
  roadCasing: '#c7cbc1',
  road: '#fdfdfb',
  path: '#f6ecd2',
  parking: '#dfe2dc',
  parkingOutline: '#bec3ba',
  steps: '#9a704b',
  cycleway: '#7fa89b',
} as const;

const IDS = ['illustrated-parking', 'illustrated-road-casing', 'illustrated-roads', 'illustrated-paths', 'illustrated-steps', 'illustrated-cycleways'];
const FADE = 'illustrated-outside-fade';

/**
 * Only committed OSM geometry: no invented lawns, trees, or entrance paths.
 * The green campus tone is a visual field for the illustration, not a survey of
 * actual lawn; the fade quiets the basemap outside campus so the campus reads first.
 */
export function setIllustratedGround(map: Map, visible: boolean, before: string) {
  if (!visible && !map.getSource('illustrated-ground')) return;
  const P = ILLUSTRATED_PALETTE;
  const zones = getCachedMaskZones();
  if (!map.getSource(FADE) && zones) {
    map.addSource(FADE, { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [WORLD_RING, ...zones.holeRings] } } });
    map.addLayer({ id: FADE, type: 'fill', source: FADE, paint: { 'fill-color': P.outsideFade, 'fill-opacity': 0.62 } }, 'satellite-zones-outline');
  }
  if (!map.getLayer('illustrated-campus-tone')) {
    map.addLayer({ id: 'illustrated-campus-tone', type: 'fill', source: 'satellite-zones', paint: { 'fill-color': P.lawn, 'fill-opacity': 0.92 } }, 'satellite-zones-outline');
  }
  if (map.getLayer(FADE)) map.setLayoutProperty(FADE, 'visibility', visible ? 'visible' : 'none');
  map.setLayoutProperty('illustrated-campus-tone', 'visibility', visible ? 'visible' : 'none');
  if (!map.getSource('illustrated-ground')) {
    map.addSource('illustrated-ground', { type: 'geojson', data: '/illustrated/ground.geojson' });
    const width = (min: number, max: number) => ['interpolate', ['exponential', 2], ['zoom'], 12, min, 20, max] as unknown as number;
    const round = { 'line-cap': 'round', 'line-join': 'round' } as const;
    map.addLayer({ id: IDS[0], type: 'fill', source: 'illustrated-ground', filter: ['==', ['get', 'kind'], 'parking'], paint: { 'fill-color': P.parking, 'fill-outline-color': P.parkingOutline } }, before);
    map.addLayer({ id: IDS[1], type: 'line', source: 'illustrated-ground', filter: ['==', ['get', 'kind'], 'road'], paint: { 'line-color': P.roadCasing, 'line-width': width(1.6, 44) }, layout: round }, before);
    map.addLayer({ id: IDS[2], type: 'line', source: 'illustrated-ground', filter: ['==', ['get', 'kind'], 'road'], paint: { 'line-color': P.road, 'line-width': width(1, 36) }, layout: round }, before);
    map.addLayer({ id: IDS[3], type: 'line', source: 'illustrated-ground', filter: ['==', ['get', 'kind'], 'path'], paint: { 'line-color': P.path, 'line-width': width(0.5, 14) }, layout: round }, before);
    map.addLayer({ id: IDS[4], type: 'line', source: 'illustrated-ground', filter: ['==', ['get', 'kind'], 'steps'], paint: { 'line-color': P.steps, 'line-width': 3, 'line-dasharray': [1, 1] } }, before);
    map.addLayer({ id: IDS[5], type: 'line', source: 'illustrated-ground', filter: ['==', ['get', 'kind'], 'cycleway'], paint: { 'line-color': P.cycleway, 'line-width': 2, 'line-dasharray': [3, 2] } }, before);
  }
  for (const id of IDS) map.setLayoutProperty(id, 'visibility', visible ? 'visible' : 'none');
}
