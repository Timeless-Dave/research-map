import { expect, it } from 'vitest';
import { cameraForView, resolveMapView } from '../map-view';
it('defaults to illustrated when enabled and normalizes invalid URL views', () => {
  expect(resolveMapView(null, true)).toBe('illustrated');
  expect(resolveMapView(null, false)).toBe('flat');
  expect(resolveMapView('illustrated', false)).toBe('flat');
  expect(resolveMapView('illustrated', true)).toBe('illustrated');
  expect(resolveMapView('satellite', false)).toBe('satellite');
  expect(resolveMapView('flat', true)).toBe('flat');
  expect(resolveMapView('bogus', true)).toBe('illustrated');
  expect(resolveMapView('bogus', false)).toBe('flat');
});
it('locks a tilted camera only for the illustrated view', () => {
  expect(cameraForView('illustrated').pitch).toBeGreaterThan(0);
  expect(cameraForView('flat')).toEqual({ pitch: 0, bearing: 0 });
  expect(cameraForView(undefined)).toEqual({ pitch: 0, bearing: 0 });
});
