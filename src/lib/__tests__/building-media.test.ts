import { expect, test } from 'vitest';
import { BUILDING_MEDIA, getBuildingMedia } from '../building-media';
import curation from '../../data/photo-curation.json';

test('curated galleries contain every selected distinct view without duplicates', () => {
  for (const [id, selection] of Object.entries(curation)) {
    const gallery = getBuildingMedia(id)!.gallery;
    expect(gallery).toHaveLength(selection.keep.length);
    expect(selection.captions).toHaveLength(selection.keep.length);
    expect(new Set(gallery.map(p => p.src)).size).toBe(gallery.length);
    expect(gallery.every(p => p.alt && p.image)).toBe(true);
  }
});
test('internet additions have attribution and historic Watson is assigned to Childress', () => {
  for (const id of ['caldwell-hall', 'childress-hall', 'dawson-hicks-hall']) {
    const photo = getBuildingMedia(id)!.gallery[0];
    expect(photo.credit?.sourceUrl).toMatch(/^https:/);
    expect(photo.credit?.license).toBeTruthy();
    expect(photo.credit?.date).toBeTruthy();
    expect(photo.image).toBeTruthy();
  }
  expect(getBuildingMedia('john-b-watson-library')).toBeNull();
  for (const [id, media] of Object.entries(BUILDING_MEDIA)) {
    if (id.startsWith('parker-')) expect(media.heroAlt).toContain('interior');
  }
});
