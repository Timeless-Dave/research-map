// GENERATED FILE — do not edit by hand.
// Source: assets/buildings/** via scripts/optimize-images.mjs
// Regenerate: pnpm run optimize:images

export interface BuildingImage {
  /** Basename shared by every derivative, e.g. "woodward-hall-01". */
  name: string;
  /** Widths available as .avif and .webp. */
  widths: number[];
  /** Width of the single .jpg fallback. */
  fallbackWidth: number;
  width: number;
  height: number;
  aspectRatio: number;
}

export const BUILDING_IMAGES: Record<string, BuildingImage[]> = {
  "caldwell-hall": [
    { name: "caldwell-hall-01", widths: [400, 800, 1600], fallbackWidth: 1600, width: 4928, height: 3264, aspectRatio: 1.5098 },
  ],
  "childress-hall": [
    { name: "childress-hall-01", widths: [400, 800, 1600], fallbackWidth: 1600, width: 4928, height: 3264, aspectRatio: 1.5098 },
  ],
  "dawson-hicks-hall": [
    { name: "dawson-hicks-hall-01", widths: [400], fallbackWidth: 400, width: 780, height: 1024, aspectRatio: 0.7617 },
  ],
  "human-sciences-building": [
    { name: "human-sciences-building-01", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "human-sciences-building-02", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "human-sciences-building-03", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "human-sciences-building-04", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "human-sciences-building-05", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "human-sciences-building-06", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "human-sciences-building-07", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "human-sciences-building-08", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "human-sciences-building-09", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
  ],
  "larrison-hall": [
    { name: "larrison-hall-01", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "larrison-hall-02", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "larrison-hall-03", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "larrison-hall-04", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "larrison-hall-05", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "larrison-hall-06", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
  ],
  "parker-1890-complex": [
    { name: "parker-1890-complex-01", widths: [400, 800, 1600], fallbackWidth: 1600, width: 4032, height: 3024, aspectRatio: 1.3333 },
    { name: "parker-1890-complex-02", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-1890-complex-03", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-1890-complex-04", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-1890-complex-05", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-1890-complex-06", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-1890-complex-07", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-1890-complex-08", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-1890-complex-09", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-1890-complex-10", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
  ],
  "parker-ag-research": [
    { name: "parker-ag-research-01", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-02", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-03", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-04", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-05", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-06", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-07", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-08", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-09", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-10", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-11", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-12", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-13", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-14", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-15", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-16", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "parker-ag-research-17", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
  ],
  "stem-building": [
    { name: "stem-building-01", widths: [400], fallbackWidth: 400, width: 408, height: 240, aspectRatio: 1.7 },
    { name: "stem-building-02", widths: [400], fallbackWidth: 400, width: 738, height: 414, aspectRatio: 1.7826 },
    { name: "stem-building-03", widths: [180], fallbackWidth: 180, width: 180, height: 180, aspectRatio: 1 },
  ],
  "woodward-hall": [
    { name: "woodward-hall-01", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "woodward-hall-02", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "woodward-hall-03", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "woodward-hall-04", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "woodward-hall-05", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "woodward-hall-06", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "woodward-hall-07", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "woodward-hall-08", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "woodward-hall-09", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "woodward-hall-10", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
    { name: "woodward-hall-11", widths: [400, 800, 1600], fallbackWidth: 1600, width: 5712, height: 4284, aspectRatio: 1.3333 },
  ],
};

export function getBuildingImages(buildingId: string): BuildingImage[] {
  return BUILDING_IMAGES[buildingId] ?? [];
}

/** Flat site chrome served from /site. */
export const SITE_IMAGES: Record<string, BuildingImage> = {
  "uapb-campus-illustrated": { name: "uapb-campus-illustrated", widths: [400, 800], fallbackWidth: 800, width: 1500, height: 2958, aspectRatio: 0.5071 },
};
