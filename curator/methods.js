const makingOf = [
  {
    key: 'wall',
    start: 0,
    frames: 159,
    text: 'Your label is part of the exhibition. Now look behind it. How did we decide what players could claim?',
    title: 'Behind the label',
    ids: ['I1', 'J1', 'S9', 'J2', 'S3', 'G3'],
    method:
      'Visitors select a record, a caption and a limit, compare two views, then answer a visitor. The guided path credits the museum for the wording. Independent writers select a source detail and explain it. Their words stay an unsealed draft for human review. The guided stamp records a comparison. Assess learning separately.',
    links: [
      ['All sources and edits', 'evidence.csv'],
      ['Technical metadata', 'metadata/index.html'],
    ],
  },
  {
    key: 'question',
    start: 159,
    frames: 182,
    text: 'We started with a conflict. An Albany Journal correspondent called McCormick’s reaper the best. Did the jury agree?',
    title: 'Ask a historical question',
    ids: ['J2', 'S3'],
    method:
      'We compared the newspaper account reprinted by Rodgers with the jury report. The two texts use “best” in different ways. Lesson 2, Time Capsule, p. 54 links conflicting accounts to interactive comparison.',
    links: [],
  },
  {
    key: 'standard',
    start: 341,
    frames: 220,
    text: 'On page 232, Philip Pusey explains that both machines could have qualified. We built the word puzzle around that distinction.',
    title: 'Compare the decision rules',
    ids: ['S3', 'J2'],
    method:
      'Read the left column of p. 232. The jury assessed eligibility for each machine. Pusey also gave his own view about Hussey. We separated the formal award from that personal judgment. The animated underline is ours. We paired the rule with Pusey’s advice on crops in the last paragraph. A recommendation for a particular job is a different judgement.',
    links: [],
  },
  {
    key: 'trail',
    start: 561,
    frames: 120,
    text: 'For every source, we recorded who made it, where to look, and what it could support.',
    title: 'Track provenance',
    ids: ['J1', 'G3'],
    method:
      'Johnson wrote the letter on 29 July 1851. He dates the visit to 24 July. Our register gives the creator, edition, page, interpretation, limits, rights and edits. It also includes a checksum for each local source image.',
    links: [['Evidence register · CSV', 'evidence.csv']],
  },
  {
    key: 'edition',
    start: 681,
    frames: 197,
    text: 'Hussey dated his statement in 1852. The title leaf reveals a later reprint. That difference became the timeline.',
    title: 'Separate the dates',
    ids: ['D1', 'D2', 'S5'],
    method:
      'The date under the inventor’s name applies to his statement. The title leaf distinguishes the 1854 collection and the 1897 reprint. Players reconstruct that publication history.',
    links: [],
  },
  {
    key: 'metadata',
    start: 878,
    frames: 188,
    text: 'Our course distinguished data from metadata. Here, the image is the data. Its museum number and date describe it.',
    title: 'Describe the object',
    ids: ['S9'],
    method:
      'Lesson 3, Data, Metadata, Paradata for Heritage, pp. 3 and 24–25. The catalogue identifies a glass plate negative as YORYM S79 and assigns a date range of 1900–1912. The photograph cannot document the 1851 crew.',
    links: [],
  },
  {
    key: 'paradata',
    start: 1066,
    frames: 194,
    text: 'Why crop the picture? We wanted you to see how easily machinery can hide people. Recording that decision gives us paradata.',
    title: 'Explain an editorial choice',
    ids: ['S9'],
    method:
      'Lesson 3, p. 30 illustrates how to record choices during reconstruction. We applied the same principle to cropping. Our opening detail hides people so the player can discover what the editor excluded. See also Time Capsule, pp. 52–53.',
    links: [],
  },
  {
    key: 'locate',
    start: 1260,
    frames: 185,
    text: 'To map the first trial, we matched Johnson’s letter to Historic England’s record for Tiptree Hall. The point marks the hall.',
    title: 'Locate the landmark',
    ids: ['J1', 'S3', 'G3'],
    method:
      'We matched the farm name in the printed accounts to Tiptree Hall in Historic England’s National Heritage List, entry 1224973. That match supports a farm landmark. The accounts leave the exact cutting strip unresolved.',
    links: [['Field guide', 'gis/guide.html']],
  },
  {
    key: 'project',
    start: 1445,
    frames: 213,
    text: 'We converted the British grid reference to longitude and latitude. The same points feed the browser map and our QGIS project.',
    title: 'Convert and document coordinates',
    ids: ['G3', 'M2'],
    method:
      'We converted TL 89052 14776 to 589052 m east and 214776 m north in EPSG:27700. Python and pyproj gave the WGS 84 point [0.740371, 51.799666], longitude first. The browser and QGIS share these coordinates. See Metadata, 25 November 2026, slide 52.',
    links: [
      ['Places · GeoJSON', 'gis/places.geojson'],
      ['QGIS project instructions', 'gis/QGIS_README.txt'],
      ['pyproj · Transformer', 'https://pyproj4.github.io/pyproj/stable/api/transformer.html'],
    ],
  },
  {
    key: 'filter',
    start: 1658,
    frames: 196,
    text: 'Filtering by year separates three historical landmarks from the archive’s modern address. The background map shows the present day.',
    title: 'Select by period',
    ids: ['M1', 'M2', 'G1', 'G4', 'G5'],
    method:
      'We styled modern OpenFreeMap vector tiles in Python and rendered four offline maps in Web Mercator. Leaflet shows the maps and points. In QGIS, select by expression with "period" = \'1851\'. The desktop selection highlights three matching records. The filter excludes P4 by date. U1 has no geometry and never enters the point layer. Here QGIS Core runs the expression through qgis-js and renders only the matches. Unsupported browsers use a labelled JavaScript preview. Lesson 4, pp. 4–6 introduces QGIS.',
    links: [
      ['Field guide and project', 'gis/guide.html'],
      ['Map tile sources and checksums', 'gis/tiles.csv'],
      ['Browser engine and licences', 'qgis/README.txt'],
      ['Open QGIS lab', 'index.html#qgis'],
      ['Leaflet licence', 'leaflet/LICENSE'],
    ],
  },
  {
    key: 'gap',
    start: 1854,
    frames: 239,
    text: 'The second trial posed a harder problem. The newspaper mentions Pusey’s farm. Without a precise site, we kept the text and left the coordinates empty.',
    title: 'Retain a location gap',
    ids: ['J2', 'S3'],
    method:
      'The newspaper mentions Pusey’s farm but gives no precise site. We kept U1 in a table without coordinates. U2 records the photograph’s unresolved location. Neither row becomes a point on the map.',
    links: [['Unlocated records · CSV', 'gis/unlocated.csv']],
  },
  {
    key: 'controls',
    start: 2093,
    frames: 207,
    text: 'We studied open-source games for ways to sort dates and change a camera frame. Then we wrote our own activities around these records.',
    title: 'Design actions around evidence',
    ids: ['D1', 'D2', 'S9'],
    method:
      'Time Capsule, p. 54 and Erik Champion’s lecture of 13 October 2026, pp. 53 and 56 informed the approach. Our JavaScript implements the interactions. The linked examples informed dragging, sorting, framing and returning to an earlier decision.',
    links: [
      [
        'Wikitrivia · draggable cards',
        'https://github.com/tom-james-watson/wikitrivia/blob/dcf2c721c0dcc39ffa90d78e71145382f94a6d4b/components/draggable-deck-card.tsx#L35-L59',
      ],
      [
        'GCompris · drop zones',
        'https://github.com/KDE/gcompris/blob/a725644c67e662a5588f26ac8e232b491d455e78/src/activities/categorization/categorization.js#L273-L291',
      ],
      [
        'Nicky Case · camera feedback',
        'https://github.com/ncase/wbwwb/blob/7c68c7e44e66b5be95ebd07d22391de707090397/js/game/Camera.js#L117-L151',
      ],
      [
        'The Intercept · stored clue',
        'https://github.com/inkle/the-intercept/blob/2a816b56e61ce4bf02bec1c638074645bdd871e3/Assets/Ink/TheIntercept.ink#L1337',
      ],
    ],
  },
  {
    key: 'guide',
    start: 2300,
    frames: 205,
    text: 'My portrait and voice are synthetic. We used speech timings to animate my face. I guide the investigation from the present.',
    title: 'Build a present-day guide',
    ids: ['A1'],
    method:
      'ImageGen supplied the illustrated portrait. A WebGL model uses mouth positions timed by Rhubarb to the Kokoro voice. We rendered both film layouts with Canvas and encoded them with FFmpeg. Mira is fictional. Her words are modern narration.',
    links: [
      ['FFmpeg', 'https://ffmpeg.org/'],
      ['Canvas renderer', 'https://github.com/Brooooooklyn/canvas'],
    ],
  },
  {
    key: 'check',
    start: 2505,
    frames: 177,
    text: 'We tested the game in two browser engines and checked the map layers. We still need visitors to tell us what they learned.',
    title: 'Test the implementation',
    ids: ['M1', 'M2'],
    method:
      'Playwright runs covered the four investigations and label export in Chrome and WebKit. We checked the GIS layers with GDAL and read the project XML. QGIS Desktop rendering and visitor learning remain unverified.',
    links: [
      ['Playwright', 'https://playwright.dev/'],
      ['QGIS verification notes', 'gis/QGIS_README.txt'],
    ],
  },
  {
    key: 'finish',
    start: 2682,
    frames: 198,
    text: 'The medal went to McCormick. Which other voices would change the story? Take your label, and follow its sources.',
    title: 'Return to the evidence',
    ids: ['S3', 'J2', 'S5', 'S9'],
    method:
      'The printed report records McCormick’s award. The other readings change how we interpret the result. Compare your interpretation with the published accounts. Ask whose work they leave out. Your chosen voice and question appear in the afterword.',
    links: [
      ['Evidence register', 'evidence.csv'],
      ['Course references and credits', 'production.html#course'],
    ],
  },
];
