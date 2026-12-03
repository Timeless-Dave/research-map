export type MapView = 'illustrated' | 'satellite' | 'flat';
/** Illustrated is the default view. Set NEXT_PUBLIC_ILLUSTRATED_MAP=false to hide it. */
export const ILLUSTRATED_ENABLED = process.env.NEXT_PUBLIC_ILLUSTRATED_MAP !== 'false';
export function resolveMapView(value: string | null, enabled = ILLUSTRATED_ENABLED): MapView {
  if (value === 'satellite' || value === 'flat') return value;
  return enabled ? 'illustrated' : 'flat';
}
/**
 * Fixed camera per view. Illustrated uses a locked isometric-style angle
 * (tilted and turned) so building sides read like an illustrated campus map;
 * flat and satellite stay north-up and top-down. Users cannot rotate or tilt.
 */
export const VIEW_CAMERA: Record<MapView, { pitch: number; bearing: number }> = {
  illustrated: { pitch: 55, bearing: 30 },
  satellite: { pitch: 0, bearing: 0 },
  flat: { pitch: 0, bearing: 0 },
};
export const MAX_VIEW_PITCH = Math.max(...Object.values(VIEW_CAMERA).map(c => c.pitch));
export function cameraForView(view: string | undefined): { pitch: number; bearing: number } {
  return VIEW_CAMERA[(view as MapView)] ?? VIEW_CAMERA.flat;
}
