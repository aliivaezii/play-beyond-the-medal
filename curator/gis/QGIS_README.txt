Beyond the Medal • Places of evidence
English curator edition • 17 December 2026

QGIS inside the exhibition

The lab uses qgis-js 4.4.0, a public beta.
Use a recent desktop Chrome or Edge and check the lab header. QGIS Core
4.4.0 identifies the live engine. Browser preview uses JavaScript to
filter the same records. No desktop installation is required.
The live engine needs cross-origin isolation, WebAssembly JavaScript
Promise Integration (JSPI), threads and SharedArrayBuffer. Mobile browsers
are unsupported for the live engine. Browser settings may prevent it
from loading. The guided exercise also works in Browser preview.

See ../qgis/README.txt for setup, runtime checks, licence and source.
https://github.com/qgis/qgis-js/blob/v4.4.0/docs/compatibility.md

How to continue the Field trials investigation

On the Field trials map (../index.html#map), choose Start guided QGIS
or Resume guided QGIS.

1. Check the four rows in All places. Choose Show 1851 events.
2. Compare the All and 1851 columns. Open P4, Royal Commission Archive,
   the place missing from 1851. Use its date to explain the change.
3. Choose Open Unlocated. Find the 1851 entry, U1, Second jury trial.
   Explain why this row has no point even under All places.

Use the hints and feedback if needed. Review both reasons, then choose
Read Johnson’s letter. Select the visit on 24 July 1851 and locate
Tiptree Hall on the map. Johnson wrote the letter on 29 July (J1, p. 15).

Evidence for the two explanations

P4 is a point for the modern archive contact. G5 documents the address
and G7 identifies the building. A period filter can hide this point.
U1 is an 1851 record without coordinates. J2, p. 16, names a farm
owner. S3, p. 232, supplies no landmark for the second trial. U1 lives
in the separate table. Removing the filter cannot give it geometry.
See ../metadata/index.html for the source records and guide.html for
the map evidence and limits.

Free practice and export

Open ../index.html#qgis. Choose a preset and use Run to repeat it.
The count covers all matching points. The map shows only those inside
the current view. Export matches saves the points as GeoJSON. Unlocated
keeps two records separately. Start Field Trials opens the guided map.

    Expression                  Expected IDs
    TRUE                        P1, P2, P3, P4
    "period" = '1851'           P1, P2, P3
    "period" = 'today'          P4
    "role" = 'first_trial'      P2

The Field trials map uses Leaflet. To compare period results, return
to that map, open Places and choose Export these points for QGIS.

Optional QGIS Desktop project

For Desktop, download the repository. Keep the gis folder together and open
Beyond_the_Medal.qgs in QGIS Desktop. The project uses relative paths.
No online basemap or external plugin is needed.

Open the Places attribute table and choose Select by Expression.
Replace the previous selection each time. Desktop selection highlights
matching features and leaves other points visible. Compare selected
IDs with the lab. You can also load a GeoJSON export as a separate layer.
https://docs.qgis.org/3.44/en/docs/user_manual/processing_algs/qgis/vectorselection.html#select-by-expression

Explore the desktop layers

• Start with the regional view. Red circles mark landmarks linked to
  events in 1851. A green square marks the archive contact today.
• The two London points are close together. Tick the London layer and
  right-click its name, then choose Zoom to Layer(s). Try Essex or
  Windsor the same way. To return, turn off the local layers and zoom
  to Regional overview.
• Use Identify Features on the Places layer. Read precision, evidence,
  method and limit. The hall marks the farm. The cutting strip is unknown.
• Open the attribute table for Unlocated records. Read why U1 and U2
  have no coordinates. Keep both records in the table.
• See guide.html for the manual loading exercise, filter expressions,
  point references and map credits. Those loading steps are also a
  fallback if your QGIS version interprets the project differently.

Verification

In desktop Chrome 159 on localhost, QGIS Core loaded all six layers.
All four requests returned the expected IDs and four map views rendered.
The lab reads the same project in memory. It uses lossless GeoTIFF
copies of the four maps because this build could not read the PNG
datasets directly. Their pixels, bounds and coordinate systems match.
See Map sources and reproducibility in ../qgis/README.txt.

The desktop project targets QGIS 3.44. The embedded runtime reports
this version difference. QGIS Desktop rendering and label placement
remain untested. XML checks confirmed six relative data references
and the regional extent.
GDAL through Rasterio read the four RGB maps and their EPSG:3857 bounds.
OGR through Pyogrio read four EPSG:4326 points and two records without
geometry. Each point falls within its local and regional images.

Credits

The maps depict modern geography. Cartography by Beyond the Medal
using OpenFreeMap and © OpenMapTiles. Data © OpenStreetMap contributors
under ODbL 1.0. See tiles.csv and https://www.openstreetmap.org/copyright
Historical landmarks include public sector information from Historic
England licensed under the Open Government Licence v3.0 and a plaque
location by David Hawgood, Geograph Britain and Ireland, CC BY-SA 2.0.
See guide.html and the rights and source_url fields for individual credits.

Project format and relative path settings
https://docs.qgis.org/3.44/en/docs/user_manual/introduction/project_files.html
https://docs.qgis.org/3.44/en/docs/user_manual/introduction/qgis_configuration.html
https://github.com/qgis/QGIS/blob/release-3_44/tests/testdata/qgis_server/test_project.qgs
