Beyond the Medal • QGIS in the browser
Curator edition • 17 December 2026

What runs here

The exhibition loads QGIS Core 4.4.0 through qgis-js 4.4.0, a public beta.
QGIS reads files from this exhibition, evaluates the expressions and
renders the map on your device. The optional QGIS Desktop project
is in ../gis/Beyond_the_Medal.qgs.

Use a recent desktop Chrome or Edge and check the lab header. QGIS Core
4.4.0 identifies the live engine. Browser preview uses JavaScript to
filter the same records. No desktop installation is required.
The live engine needs cross-origin isolation, WebAssembly JavaScript
Promise Integration (JSPI), threads and SharedArrayBuffer. Mobile browsers
are unsupported for the live engine. Browser settings may prevent it
from loading. The guided exercise also works in Browser preview.

https://github.com/qgis/qgis-js/blob/v4.4.0/docs/compatibility.md

Guided exercise and practice

Open ../index.html#map. Choose Start guided QGIS or Resume guided QGIS.

1. All places returns four points. Choose Show 1851 events.
2. Compare the All and 1851 columns. Open the missing place, P4,
   Royal Commission Archive. Explain how its date affects the result.
3. Choose Open Unlocated. Inspect the 1851 entry, U1, Second jury trial.
   Explain why All places cannot show this record on the map.

Use the hints and feedback as needed. Review the reasons, then choose
Read Johnson’s letter. Identify the visit on 24 July and select Tiptree
Hall on the map. See ../gis/guide.html for the address (G5, G7), the
letter (J1) and the evidence for the second trial (J2, S3).

The guided exercise records the query results, inspected rows, chosen
explanations and attempts in local progress. Visitors interpret preset
queries. This exercise cannot show whether they can write their own.

For free practice, open ../index.html#qgis. Try any of the four presets,
use Run to repeat a query and Export matches to save the points. Choose
Start Field Trials to open the map for the guided exercise.

In Browser preview, JavaScript filters the bundled place records and
shows summaries of the two unlocated rows. The QGIS engine does not
run in this mode. The test notes below distinguish the two modes.

How to check a result

Open the same desktop project. Select Places, then Select by Expression.
Compare the identifiers in the resulting selection with the web result.

    Key            QGIS expression             Expected IDs
    all            TRUE                        P1, P2, P3, P4
    1851           "period" = '1851'           P1, P2, P3
    today          "period" = 'today'          P4
    first_trial    "role" = 'first_trial'      P2

qgis-worker.js accepts only the four keys above. Its selectPlaces function
uses QgsFeatureRequest.setFilterExpression and QgsVectorLayer.getFeatures.
It returns the matching rows, including geometry, from places.geojson
(EPSG:4326). It always reads both rows in unlocated.csv separately. U1
and U2 have no geometry and do not enter the count of map points.

The browser copy disables native labels. The interface positions place
names from the returned coordinates and groups the two London names
at regional scale. The desktop project retains its native labels.

The renderMap function temporarily filters the Places layer with a
provider subset, calls QGIS renderImage and clears the subset. The
resulting map shows only matches inside the view. A desktop selection
instead highlights matches while keeping the rest visible. Switch to
London for the two nearby city points. A count covers the entire layer
even when the displayed map shows a smaller area.

Map sources and reproducibility

QGIS reads the supplied project from memory. Its four raster file paths
are redirected to raster/*.tif because this build could not open the PNG
datasets directly. Rasterio copied the three colour bands, EPSG:3857
reference, affine transforms and credits from the four PNG and sidecar
datasets. The copies use tiled, lossless DEFLATE compression. All pixel
values, bounds and coordinate systems were checked against the originals.
No visitor data or source file is written back by the module.

Modern map cartography by Beyond the Medal using OpenFreeMap and
© OpenMapTiles. Data © OpenStreetMap contributors under ODbL 1.0.
https://www.openstreetmap.org/copyright
https://openfreemap.org/
https://openmaptiles.org/
The original tile inventory is ../gis/tiles.csv. For the individual
landmark references, uncertainties and rights, consult ../gis/guide.html,
../gis/places.geojson and ../evidence.csv.

Checks and limits

In desktop Chrome 159 on localhost, all six layers loaded and all four
requests returned the IDs above. Four map extents rendered with point
symbols and labels. The runtime warns that the project targets QGIS 3.44.
These checks cover the embedded runtime only. The WebKit 26 test engine
lacked JSPI. It reported the compatibility message before loading QGIS.

Runtime, licence and source

The runtime/ directory contains the unmodified qgis-js 4.4.0 npm package
(GPL-2.0-or-later). Read runtime/LICENSE and runtime/README.md for the
licence text, library inventory, credits and upstream sources.
qgis-worker.js is supplied as source under GPL-2.0-or-later. The MIT
notices for p-limit 7.3.3 and yocto-queue 1.2.2 are under notices/.

QGIS Core source
https://github.com/qgis/QGIS/tree/final-4_4_0
qgis-js v4.4.0 sources, dependency recipes and build instructions
https://github.com/qgis/qgis-js/tree/26a16cd73ad8e8118c3a2242316c22b284d7dd9a
https://github.com/qgis/qgis-js/blob/v4.4.0/README.md#how-to-build-qgis-js
https://github.com/sindresorhus/p-limit/tree/v7.3.3
https://github.com/sindresorhus/yocto-queue/tree/v1.2.2
Exact runtime archive
https://registry.npmjs.org/qgis-js/-/qgis-js-4.4.0.tgz
SHA-256 of archive
3fe89b07852b5ce3457814fb5e16e536e3ead5eb710dce7637fb82434d6dd346
The package was also verified against the npm SHA-512 integrity value.
