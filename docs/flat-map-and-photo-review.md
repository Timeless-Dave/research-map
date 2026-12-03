# Flat map, hydration and photo review — September 13, 2026

## Hydration warning

The supplied traces show an extra `bis_skin_checked="1"` attribute on ordinary
app divs and Next's metadata wrapper. The attribute does not exist in app source.
This is consistent with browser/extension DOM injection before hydration, not
evidence that the app should render this attribute. React documents that the
server and initial client HTML must match:
https://react.dev/reference/react-dom/client/hydrateRoot

Do not add `suppressHydrationWarning` across the application or disable SSR to
hide this. Those measures conceal unrelated real mismatches and cannot fix a
Next-owned metadata element. Test in a new Chrome profile with no extensions;
disable site access for the extension injecting this attribute (including VPN or
web-protection extensions), then hard reload localhost. Incognito is useful only
if the relevant extensions are not allowed there. This repo cannot disable an
extension in the user's browser. The new browser regression checks the raw server
response and hydrated DOM for this attribute and listens for hydration errors.

## Flat map

Campus polygons had 0.01 fill opacity: essentially invisible hit targets. Flat
view now uses a translucent gold fill and brown outline, with a stronger selected
building color. A legend identifies these as UAPB footprints. Satellite keeps
the hit targets transparent; illustration still owns its model appearance. Flat
means a cartographic view, not aerial photography; satellite is the real imagery
option. Selection, route layers and zoom behavior remain in the same map.

Screenshot inspection also caught a raw `childress-hall` title on direct links:
secondary detail panels now fall back to the committed campus catalog for names
and Google Maps coordinates when no API record or click metadata exists.
Childress's incorrect Housing category is now Other with a museum description,
supported by UAPB's museum page below.

## Existing galleries

Visually inspected contact sheets of all 56 existing images. Curation is explicit
in `src/data/photo-curation.json`, not an automatic similarity score masquerading
as editorial review. No source originals or existing derivatives were deleted.

| Gallery | Before | Selected | Rationale |
| --- | ---: | ---: | --- |
| Human Sciences | 9 | 4 | Front, two substantially different oblique views, interior workspace |
| Larrison | 6 | 4 | Long facade, entrance, side courtyard, equipment room |
| Woodward | 11 | 4 | Corner, end facade, opposite oblique, classroom; omit repeated classroom frames |
| Parker 1890 | 10 | 4 | Laboratory overview, bench, tank aisle, tank end |
| Parker Agriculture | 17 | 5 | Bench, instruments, aquaculture overview, distinct tank-room views; omit repeated posed group photos |
| STEM | 3 | 3 | Existing exterior compositions retained; limited-resolution sources remain |

Parker images are interiors, not exterior references. Captions now say so. New
captions identify the actual view without inventing compass directions. The
curated first image is also used by the place-list thumbnail. Excluded similar
images remain recoverable in assets and public; they are not gallery entries.

## Internet additions and provenance

Three source-identified, visually inspected images were added. Their capture
dates are shown because these are historical photographs, not proof of today's
condition. Credits and rights links appear in inline and fullscreen galleries;
the structured record is `src/data/photo-credits.json`.

- Caldwell Hall: Valis55/Shane Vaughn, May 29, 2016, CC BY-SA 3.0.
  https://commons.wikimedia.org/wiki/File:Caldwell_Hall.jpg
  The source identifies the UAPB listed building and places the camera adjacent
  to its footprint; its architecture agrees with https://sah-archipedia.org/buildings/AR-01-JE10.1.
- Childress Hall: Valis55/Shane Vaughn, May 29, 2016, CC BY-SA 3.0.
  https://commons.wikimedia.org/wiki/File:John_Brown_Watson_Memorial_Library_Building.jpg
  **Not assigned to the current Watson Library.** UAPB identifies the old library
  as Childress Hall, now the museum:
  https://uapb.edu/administration/office-of-the-chancellor/university-museum-and-cultural-center/
  The state nomination confirms the renaming and 1968 replacement library:
  https://www.arkansasheritage.com/docs/default-source/national-registry/JE0202-pdf
  Commons camera GPS is inconsistent with the current catalog; it is not used as
  ground-position verification. This assignment is to the source-confirmed name.
- Dawson-Hicks Hall: Carol M. Highsmith, November 11, 2020, Library of Congress
  record LC-DIG-highsm-64924, no known restrictions on publication.
  https://www.loc.gov/pictures/item/2020741567/
  Both the source caption and the readable sign in the photo identify the building.

Commons derivatives retain CC BY-SA 3.0, with resize/re-encoding and display crop
disclosed. This licence applies to those images, not a blanket relicensing of
application code. Originals are archived under assets; responsive derivatives
are local AVIF/WebP/JPEG, not hotlinked originals.

## Remaining photo gaps

Photo coverage is now 9 of 31 catalog places. These searches did not establish
safe, identity-verified multi-angle coverage for the other 22. Do not mistake
this for an exhaustive search of every possible photo source.

Further checked leads: Harrold exterior on the performance-services project page
and Pine Bluff Commercial; no open reuse grant established, so not copied:
https://www.performanceservices.com/project/university-of-arkansas-at-pine-bluff/
https://www.pbcommercial.com/uapb-officials-respond-to-dormitory-complaints/
Bell Tower archives describe 1982 negatives, not an immediately reusable current
exterior set: https://uark.as.atlas-sys.com/repositories/2/archival_objects/857264
Alumni House searches also return Fayetteville's Alumni House: wrong campus,
rejected. UAPB department pages mostly returned faculty portraits, not verified
building exteriors. New views for the remaining places require identifiable
photographs with a reuse licence or campus-supplied permission. No crops or AI
variants were fabricated to inflate the number of camera angles.

## Reproducing the review

- `node scripts/photo-contact-sheets.mjs` creates labeled contact sheets in
  `artifacts/photo-review/` without altering gallery membership or source images.
- Edit `src/data/photo-curation.json` to change the selected existing views.
- `node scripts/optimize-images.mjs --missing-only` creates absent derivatives
  for new originals. It is not a freshness check: changed originals or encoder
  settings require the normal full `pnpm optimize:images` run.
- `PREVIEW_URL=http://127.0.0.1:3003 node scripts/capture-flat-photos.mjs` captures
  desktop/phone flat overview and the three added galleries against a running
  preview, with runtime errors recorded alongside the screenshots.

Clean Chrome against the development server at `http://localhost:3002` mounted
the flat map with zero injected attributes and zero console/page errors. An
initial test using `127.0.0.1:3002` timed out; the dev log reported a blocked
cross-origin HMR request. The production preview avoids that development-origin
ambiguity. No application-wide hydration suppression was added.

## Verification

`NEXT_PUBLIC_ILLUSTRATED_MAP=true pnpm verify` passed: type checking, lint,
81 unit tests, anchor validation, asset checks, illustrated checks, and production
build. `git diff --check` is clean. Public assets total 42.8 MB, within the
existing 60 MB ceiling. The three new buildings' complete responsive variant sets
add approximately 1.4 MB; a browser chooses appropriate variants, not all of them.

Final screenshot capture completed without page errors at 1440×1000 and 390×844:

- [Desktop flat overview](../artifacts/photo-review/desktop-flat-overview.png)
- [Desktop Dawson-Hicks detail](../artifacts/photo-review/desktop-dawson-hicks-hall.png)
- [Phone Childress detail](../artifacts/photo-review/phone-childress-hall.png)

These captures use headless Chrome/SwiftShader. Physical-phone GPU behavior and
touch testing are not established by viewport screenshots or emulation.

The final stable-build run of
`PLAYWRIGHT_PORT=3003 NEXT_PUBLIC_ILLUSTRATED_MAP=true pnpm test:e2e --workers=1`
passed **70 browser tests**, with eight intentional skips for mobile-only tests
in desktop projects. Projects: desktop Chromium, desktop WebKit, mobile Chrome
emulation. It includes hydration, attributed photos, secondary deep-link names,
view switching, routes, model failure fallback, zoom limits, and sheet behavior.
An earlier full run was invalidated by rebuilding while its server was running;
it is not counted as a passing verification run.
