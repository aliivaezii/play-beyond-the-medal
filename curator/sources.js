/* Record keys S3, S5 and S7–S9 continue the Story edition register. */
const brief = 'https://archive.org/details/briefnarrativeof01stab/page/';
const report = 'https://archive.org/details/reportsjurieson00grea/page/';
const rodgers =
  'https://upload.wikimedia.org/wikipedia/commons/f/fd/American_superiority_at_the_World%27s_fair_%28IA_americansuperior00rodg%29.pdf#page=';
const hussey =
  'https://tile.loc.gov/storage-services/public/gdcmassbookdig/briefnarrativeof01stab/briefnarrativeof01stab.pdf#page=';
const loc = 'https://www.loc.gov/item/45052393/';
const geog = 'https://www.geograph.org.uk/photo/2920156';
const ogl = 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/';
const osm = 'https://www.openstreetmap.org/copyright';
const ofm = 'https://openfreemap.org/';
const omt = 'https://openmaptiles.org/';
const sourceGroups = [
  'Printed evidence',
  'Images and collections',
  'Places and coordinates',
  'Maps, methods and production',
];
const records = {};
function source(group, id, title, owner, locator, reading, limit, rights, url, img = '', extra = []) {
  records[id] = { group, id, title, owner, locator, reading, limit, rights, url, img, extra };
}
const smith = 'Smithsonian Libraries and Archives · Internet Archive · Public domain';
const locBookRights = 'Library of Congress · LCCN 45052393 · Public domain';
const book = 'A Brief Narrative, 1854 collection, reprinted in 1897';
const rbook = 'Charles T. Rodgers, American Superiority at the World’s Fair (1852)';
const rcredit = 'Library of Congress · LCCN 05024733 · Public domain in the US';
const rurl =
  'https://commons.wikimedia.org/wiki/File:American_superiority_at_the_World%27s_fair_(IA_americansuperior00rodg).pdf';
source(
  0,
  'S3',
  'How the jury judged the reapers',
  'Philip Pusey, Reports by the Juries (1852)',
  'Class IX, p. 232, left column, from the first trial through the crop advice. Author on p. 225.',
  'Pusey names Tiptree Hall for the first trial. In the second, the jury considered each reaper for a Council Medal. McCormick received one. Hussey’s machine clogged.',
  'Pusey regrets Hussey’s exclusion and later recommends different machines for different crops. His advice about particular conditions does not rank the machines for the medal. He gives no second location on this page.',
  smith,
  report + 'n363/mode/1up',
  'jury232.jpg',
  [
    ['Author, p. 225', report + 'n356/mode/1up'],
    ['Previous page', report + 'n362/mode/1up'],
  ],
);
source(
  0,
  'S5',
  'Hussey’s account',
  'Obed Hussey in ' + book,
  'Printed p. 48, opening and final paragraphs. Scan n55.',
  'Hussey says unfamiliar operators adjusted the machine poorly. He also says he was outside England at the time.',
  'The inventor defends his own design. His explanation cannot establish the cause by itself.',
  locBookRights,
  brief + 'n55/mode/1up',
  'hussey_statement_p48.png',
  [
    ['Library record', loc],
    ['Book, p. 48', hussey + '56'],
  ],
);
source(
  0,
  'D1',
  'Date of the statement',
  'Obed Hussey in ' + book,
  'Printed p. 49, closing lines, scan n56.',
  'The printed name and date place the statement in Baltimore on 1 January 1852.',
  'A printed signature line cannot authenticate an autograph. This is a detail from a later edition.',
  locBookRights,
  brief + 'n56/mode/1up',
  'hussey-signature.webp',
  [['Full page', hussey + '57']],
);
source(
  0,
  'D2',
  'Date of this edition',
  book,
  'Title leaf, lower imprint, scan n8.',
  'The first imprint gives 1854. The line for W. B. Conkey dates the reprint to 1897.',
  'Neither publication year dates the trial. The local image shows the imprint only.',
  locBookRights,
  brief + 'n8/mode/1up',
  'hussey-reprint.webp',
  [['Full title leaf', hussey + '9']],
);
source(
  0,
  'J1',
  'A juror visits Mechi’s farm',
  'B. P. Johnson, letter of 29 July 1851, reprinted in ' + rbook,
  'Printed p. 15, first paragraph of the letter. PDF p. 21.',
  'Johnson places the jurors at Tiptree Hall in Essex on 24 July. He describes rain and green wheat.',
  'The letter dates the visit. It gives no boundary for the field. Read it alongside the report.',
  rcredit,
  rodgers + '21',
  'rodgers15.jpg',
  [['Edition and rights', rurl]],
);
source(
  0,
  'J2',
  'A correspondent ranks the machines',
  'Albany Journal correspondent, reprinted in ' + rbook,
  'Printed p. 16, section introduced by the 21 August date, final paragraph above India Rubber Fabrics. PDF p. 22.',
  'The correspondent describes another trial on Pusey’s farm and calls McCormick’s machine the best.',
  'This is a press interpretation. The passage gives no precise site. It differs from Pusey’s stated test.',
  rcredit,
  rodgers + '22',
  'rodgers16.jpg',
  [['Edition and rights', rurl]],
);
source(
  0,
  'W1',
  'A demonstration at Windsor',
  'London Daily News account in ' + book,
  'Printed pp. 64–66, especially p. 65, final paragraph. PDF p. 73.',
  'The newspaper places a trial of Hussey’s machine behind the statue at the end of the Long Walk. It describes cutting fern.',
  'A separate demonstration near a landmark supplies no coordinates for the jury’s second trial.',
  locBookRights,
  hussey + '73',
  'windsor-073.jpg',
  [
    ['Attribution, p. 64', hussey + '72'],
    ['Book record', loc],
  ],
);
source(
  0,
  'W2',
  'A limit on the comparison',
  'Grey, letter dated 13 November 1851, in ' + book,
  'Printed p. 66, certificate at the foot of the page. PDF p. 74.',
  'Grey writes that Prince Albert liked the performance at Windsor. The prince could not compare it with machines he had never seen at work.',
  'The date belongs to the letter. It does not date the demonstration.',
  locBookRights,
  hussey + '74',
  'windsor-074.jpg',
  [['Book record', loc]],
);
source(
  1,
  'I1',
  'General View of the Interior',
  'John Absolon and William Telbin, 1 September 1851',
  'The Met, 1976.664(3), object 384432, Artwork Details and overview. Day & Son, lithographer. Lloyd Brothers & Co., publisher.',
  'A hand-coloured lithograph shows the Crystal Palace as an exhibition space. The building stood in Hyde Park.',
  'The films and the first label crop this artist’s view. It shows the hall. The trials took place elsewhere.',
  'The Metropolitan Museum of Art · Purchase, Anne Stern Gift, 1976 · Public domain',
  'https://www.metmuseum.org/art/collection/search/384432',
  'interior.jpg',
);
source(
  1,
  'S7',
  'View of North-West Corner of Building',
  '1851 photograph, reproduced in the 1852 jury reports',
  'Mounted print, caption below image. Royal Collection Trust, RCIN 2800047, description and inscription.',
  'The view records the building’s exterior during the exhibition.',
  'The credits differ between catalogues. We leave the photographer open.',
  'Wikimedia Commons via Bonhams · Public domain in the US',
  'https://commons.wikimedia.org/wiki/File:Great_Exhibition,_NW_corner_of_building,_HF_Talbot,_1851.jpg',
  'palace-1851.jpg',
  [
    [
      'Royal Collection',
      'https://albert.rct.uk/collections/photographs-collection/exhibitions-and-records-of-works-of-art/crystal-palace-during-the-great-exhibition-1851-view-of-north-west-corner-of-the-building',
    ],
    ['The Met’s attribution', 'https://www.metmuseum.org/art/collection/search/263302'],
  ],
);
source(
  1,
  'S8',
  'View of Transept, Looking South',
  'Hugh Owen, artist, and Nicolaas Henneman, printer, as credited by The Met',
  'The Met, 1982.1010.3, object 263303, Artwork Details, 1851.',
  'The photograph shows the glass roof, tree and fountain inside the building.',
  'A photograph of the hall cannot document a field trial.',
  'The Metropolitan Museum of Art · Purchase, Emanuel Gerard Gift, 1982 · Public domain',
  'https://www.metmuseum.org/art/collection/search/263303',
  'transept-1851.jpg',
);
source(
  1,
  'S9',
  'Following the reaper',
  'Sydney Harold Smith or collaborators, 1900–1912',
  'Yorkshire Museum, YORYM S79. York Museums Trust contribution, Description, Date, Accession number and Permission.',
  'The glass plate negative shows people working with a horse-drawn reaper. Widening the crop restores people near the edge.',
  'The date rules out either 1851 trial. The record gives us no secure field location or machine attribution.',
  'York Museums Trust · Public Domain Mark 1.0',
  'https://commons.wikimedia.org/wiki/File:Following_the_reaper_YORYM-S79.jpg',
  'field-1900-1912.jpg',
);
source(
  2,
  'G1',
  'The original Crystal Palace',
  'The Royal Parks',
  'The Great Exhibition Augmented Reality Experience, introduction and The Legacy.',
  'The Great Exhibition occupied the south side of Hyde Park in 1851. Plaques mark the site.',
  'The later site at Sydenham would put this exhibition in the wrong place.',
  'Linked for context. No park imagery copied.',
  'https://www.royalparks.org.uk/visit/parks/hyde-park/things-to-do/great-exhibition-augmented-reality-experience',
);
source(
  2,
  'G2',
  'The south-east plaque',
  'David Hawgood, Geograph Britain and Ireland, 27 April 2012',
  'Geograph 2920156, Subject Location, TQ 2730 7975.',
  'We use the published position of a commemorative plaque.',
  'The source reports 10 m grid precision. The pin represents a corner, without reconstructing the building.',
  'Geograph · CC BY-SA 2.0 · Coordinate only',
  geog,
  '',
  [['Licence', 'https://creativecommons.org/licenses/by-sa/2.0/']],
);
for (const [id, title, n, grid, role, limit] of [
  [
    'G3',
    'Tiptree Hall',
    '1224973',
    'TL 89052 14776',
    'Historic England dates Mechi’s hall to 1843 and links it to his farming unit.',
    'The location is for the listed hall. Johnson’s letter supplies the farm visit.',
  ],
  [
    'G4',
    'Statue of George III',
    '1323671',
    'SU 96744 72706',
    'The listed statue in Windsor Great Park supplies a landmark for the newspaper account.',
    'The statue identifies a vicinity. We have no surveyed line of the reaper’s path.',
  ],
])
  source(
    2,
    id,
    title,
    'Historic England, National Heritage List for England',
    'List entry ' + n + ', Location and Details. National Grid reference ' + grid + '.',
    role,
    limit,
    'Contains public sector information licensed under the Open Government Licence v3.0. No map tiles copied.',
    'https://historicengland.org.uk/listing/the-list/list-entry/' + n,
    '',
    [['Open Government Licence', ogl]],
  );
source(
  2,
  'G5',
  'Archive of the Royal Commission for the Exhibition of 1851',
  'Royal Commission for the Exhibition of 1851',
  'History & Archive, Archive and Contact Us.',
  'The Commission gives 453 Sherfield Building, Imperial College London, SW7 2AZ as its contact address. Archive visits require an appointment.',
  'This is a modern research contact. The digitised books shown here come from other collections.',
  'Institutional record linked only.',
  'https://royalcommission1851.org/history-archive',
);
source(
  2,
  'G6',
  'Bowring’s set of jury reports',
  'Royal Collection Trust',
  'Reports to Parliament and Reports of the Juries, opening and final paragraphs.',
  'The selection from the Commission archive includes Edgar Bowring’s four presentation volumes of the 1852 jury reports.',
  'The game uses the Smithsonian copy for the scan of page 232.',
  'Institutional record linked only.',
  'https://www.rct.uk/group/381/content/collections/royal-commission-for-the-exhibition-of-1851/reports-to-parliament-and-reports-of-the-juries',
);
source(
  2,
  'G7',
  'Sherfield Building',
  'OpenStreetMap contributors',
  'Way 110085221, matched by building name and postcode via Nominatim.',
  'The building provides a map point for the Commission’s address.',
  'Building level only. We do not locate the archive room.',
  '© OpenStreetMap contributors · Open Database Licence 1.0',
  'https://www.openstreetmap.org/way/110085221',
  '',
  [
    ['Licence', osm],
    ['Lookup', 'https://nominatim.openstreetmap.org/search?q=Sherfield%20Building%2C%20London&format=jsonv2'],
  ],
);
source(
  3,
  'M1',
  'Modern basemaps',
  'OpenFreeMap © OpenMapTiles · Data © OpenStreetMap contributors',
  'Planet release 20261214_190122_pt, zooms 10, 13 and 14. See the GIS notes for extents and methods.',
  'Four north-up views use the same Web Mercator projection. We selected features, styled the cartography and added place labels.',
  'These roads, buildings and green spaces give modern context. They supply no evidence of an 1851 route.',
  'OpenStreetMap data under ODbL 1.0 · OpenMapTiles schema · Original display styling',
  osm,
  '',
  [
    ['OpenFreeMap', ofm],
    ['OpenMapTiles', omt],
    ['Tile metadata', 'https://tiles.openfreemap.org/planet'],
  ],
);
source(
  3,
  'M2',
  'Reference systems and filtering',
  'QGIS documentation 3.44, qgis-js 4.4.0 and the GeoJSON standard',
  'QGIS User Guide, Working with Projections and Vector selection, Select by expression. RFC 7946 §§3.1.1 and 4.',
  'The QGIS lab runs four supplied expressions on the project layer. Each query returns matching records. The project stores longitude before latitude in WGS 84.',
  'Keeping uncertain sites off the layer is our curatorial choice.',
  'Technical documentation linked only.',
  'https://docs.qgis.org/3.44/en/docs/user_manual/processing_algs/qgis/vectorselection.html',
  '',
  [
    [
      'Projections',
      'https://docs.qgis.org/3.44/en/docs/user_manual/working_with_projections/working_with_projections.html',
    ],
    ['GeoJSON', 'https://www.rfc-editor.org/rfc/rfc7946#section-4'],
    ['QGIS Core in the browser', 'https://github.com/qgis/qgis-js/tree/v4.4.0'],
    ['Engine credits and reproducibility', 'qgis/README.txt'],
  ],
);
source(
  1,
  'P0',
  'The Crystal Palace in Hyde Park for Grand International Exhibition of 1851',
  'Read & Co., London, 1851',
  'View from the Knightsbridge Road. Commons file 48718934, description and caption below the image.',
  'A view of the Hyde Park site and visitors outside the exhibition. The opening camera moves across this print.',
  'The lighting effects, title and camera move are contemporary additions. Open the full sheet below to see its edges and title.',
  'Public Domain Mark 1.0',
  'https://commons.wikimedia.org/?curid=48718934',
  'palace.jpg',
);
source(
  1,
  'X5',
  'Hussey’s Reaping Machine',
  'Original illustrator unidentified. Reproduced in a volume edited by Follett Lamberton Greeno.',
  'Commons, image description and source. Plate between pp. 12 and 13.',
  'The print shows the reaper with a driver, horses and another worker.',
  'The original date and place are unknown. This illustration cannot identify the 1851 crew. The linked file has different dates for the reproduction and book.',
  'Commons · Public domain in the US',
  'https://commons.wikimedia.org/wiki/File:Obed_Hussey_reaping_machine.jpg',
  'reaper.webp',
);
source(
  3,
  'A1',
  'Guide, music and films',
  'Beyond the Medal · English and Italian Curator edition',
  'Opening assignment, V5, J2 and I1. Historical film, P0, I1, X5, J1, S3, J2, D1, D2, S8, M1 and S9. The closing film covers source comparison, metadata, paradata, mapping, interaction design and tests. See the scene guide for all sources and exact timings.',
  'Mira is a fictional present-day guide. Her voice is synthetic (Kokoro bf_emma in English and if_sara in Italian). The project created the illustrated guide and desk with ImageGen. The animated portrait uses a WebGL relief with Rhubarb speech cues.',
  'The guide offers modern readings. The effects, music, stamps and highlighted words have no documentary status.',
  'Original score using VSCO 2 Community Edition samples, CC0. Gloock and DM Sans, SIL Open Font Licence.',
  'production.html',
  '',
  [
    ['Closing film · sources by scene', 'production.html#methods'],
    ['Course references', 'production.html#course'],
    ['Voice model', 'https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md'],
    ['Rhubarb', 'https://github.com/DanielSWolf/rhubarb-lip-sync'],
    ['Samples', 'https://github.com/sgossner/VSCO-2-CE/tree/440300901dfe9275fd84e0b7763af1f8443ae62e'],
    ['DM Sans', 'media/LICENSE-dm-sans.txt'],
    ['Gloock', 'media/LICENSE-gloock.txt'],
  ],
);

const newCollection = [
  {
    id: 'H1',
    title: 'Cyrus McCormick',
    owner: 'George Smillie, engraver · Library of Congress',
    locator: 'LC-USZ62-27710, catalogue 2004672068, digital image cph.3a28500.',
    reading:
      'The engraving identifies the inventor whose reaper received a Council Medal. The award appears in the report on p. 232.',
    limit: 'The date of the engraving is uncertain. This portrait does not place McCormick at the trial.',
    rights:
      'Public domain in the US · Library of Congress image, rights cross-checked against Wikimedia Commons',
    url: 'https://commons.wikimedia.org/wiki/File:Cyrus_McCormick_engraving.jpg',
    extra: [
      ['Library record', 'https://www.loc.gov/pictures/item/2004672068/'],
      [
        'Library image',
        'https://tile.loc.gov/storage-services/service/pnp/cph/3a20000/3a28000/3a28500/3a28500r.jpg',
      ],
      ['Award, p. 232', 'https://archive.org/details/reportsjurieson00grea/page/n363/mode/1up'],
    ],
    img: 'mccormick.jpg',
  },
  {
    id: 'H2',
    title: 'Obed Hussey',
    owner: 'Artist unconfirmed · Library of Congress, A Brief Narrative of the Invention of Reaping Machines',
    locator: 'LCCN 45052393, 1897 reprint, frontispiece. Scan n5, PDF p. 6.',
    reading:
      'The portrait and the reproduced name beneath it identify the inventor who defended his machine on pp. 48–49.',
    limit: 'This detail comes from a later edition. The date of the sitting is unknown.',
    rights: 'Public domain in the US · Library of Congress via Internet Archive',
    url: 'https://archive.org/details/briefnarrativeof01stab/page/n5/mode/1up',
    extra: [
      ['Reprint year', 'https://archive.org/details/briefnarrativeof01stab/page/n8/mode/1up'],
      ['Hussey’s account', 'https://archive.org/details/briefnarrativeof01stab/page/n55/mode/1up'],
      ['Library record', 'https://www.loc.gov/item/45052393/'],
    ],
    img: 'hussey.jpg',
  },
  {
    id: 'H3',
    title: 'Philip Pusey',
    owner: 'After a crayon drawing by George Richmond · Wellcome Collection',
    locator:
      'Sir Ernest Clarke, Philip Pusey (1900), frontispiece, canvas 2, b30474826. The credit appears beneath the drawing.',
    reading:
      'The catalogue identifies Philip Pusey (1799–1855). The jury list names him as chairman and reporter for Class IX on p. 225.',
    limit:
      'The publication date belongs to Clarke’s biography. This detail omits the printed caption and signature.',
    rights: 'Wellcome Collection · Public Domain Mark 1.0',
    url: 'https://wellcomecollection.org/works/bg9f3tp4',
    extra: [
      [
        'Full portrait and credit',
        'https://iiif.wellcomecollection.org/image/b30474826_0002.jp2/full/1200,/0/default.jpg',
      ],
      ['Report, p. 225', 'https://archive.org/details/reportsjurieson00grea/page/n356/mode/1up'],
      ['Image and rights metadata', 'https://iiif.wellcomecollection.org/presentation/b30474826'],
    ],
    img: 'pusey.jpg',
  },
  {
    id: 'H4',
    title: 'John Joseph Mechi',
    owner: 'Cundall, Downes & Co., London · Rijksmuseum',
    locator:
      'RP-F-F25419-B, albumen print opposite p. 9 in A Walk from London to John O’Groat’s, circa 1859 to 1864.',
    reading:
      'The museum identifies Mechi in the photograph. The facing page links him to Tiptree, where Johnson describes the farm trial.',
    limit: 'The photograph postdates the trial. The detail shows Mechi seated and omits the facing page.',
    rights: 'Rijksmuseum · Public Domain Mark 1.0',
    url: 'https://id.rijksmuseum.nl/200348912',
    extra: [
      ['Portrait and facing page', 'https://iiif.micr.io/EIWAb/full/2200,/0/default.jpg'],
      [
        'Museum catalogue',
        'https://www.rijksmuseum.nl/nl/collectie/object/Portret-van-de-zilversmid-uitvinder-en-bankier-John-Joseph-Mechi--e7495e3e5b97cfd61e679eb7fca3d6c6',
      ],
      ['Farm, Historic England', 'https://historicengland.org.uk/listing/the-list/list-entry/1224973'],
    ],
    img: 'mechi.jpg',
  },
  {
    id: 'H5',
    title: 'Benjamin P. Johnson’s letter',
    owner: 'B. P. Johnson, London, 29 July 1851 · Reprinted by Charles T. Rodgers in 1852',
    locator:
      'American Superiority at the World’s Fair, p. 15, introduction and first paragraph. M. R. Patrick’s memorial, pp. 73, 83–84, confirms his identity.',
    reading:
      'The editor identifies Johnson as secretary of the New York State Agricultural Society. Johnson names himself as one of the jurors who visited Mechi’s farm.',
    limit:
      'The page also appears as J1. We show his printed letter because we could not verify an openly reusable portrait.',
    rights: 'Library of Congress · LCCN 05024733 · Public domain in the US',
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/American_superiority_at_the_World%27s_fair_%28IA_americansuperior00rodg%29.pdf#page=21',
    extra: [
      ['Class IX jury, p. 225', 'https://archive.org/details/reportsjurieson00grea/page/n356/mode/1up'],
      ['Memorial, full name, p. 73', 'https://books.google.com/books?id=4c1FAAAAYAAJ&pg=PA73'],
      ['Initials and name, p. 83', 'https://books.google.com/books?id=4c1FAAAAYAAJ&pg=PA83'],
      ['Jury role, p. 84', 'https://books.google.com/books?id=4c1FAAAAYAAJ&pg=PA84'],
      [
        'Edition and rights',
        'https://commons.wikimedia.org/wiki/File:American_superiority_at_the_World%27s_fair_(IA_americansuperior00rodg).pdf',
      ],
    ],
    img: 'rodgers15.jpg',
  },
  {
    id: 'V1',
    title: 'Tiptree Hall and Farm, Essex',
    owner: 'William Brown, between 1850 and 1860',
    locator:
      'Yale Center for British Art, Paul Mellon Collection, B1994.18.1. See Date, Materials & Techniques and Copyright Status.',
    reading: 'Brown’s oil painting looks down on the house, farm buildings and surrounding fields.',
    limit:
      'The date range includes 1851. The painting cannot establish where the jurors stood or which strip of wheat they saw.',
    rights:
      'Yale Center for British Art, Paul Mellon Collection · Public domain · Google Art Project via Wikimedia Commons',
    url: 'https://collections.britishart.yale.edu/catalog/tms:1351',
    extra: [
      [
        'Image on Commons',
        'https://commons.wikimedia.org/wiki/File:William_Brown_-_Tiptree_Hall_and_Farm,_Essex_-_Google_Art_Project.jpg',
      ],
      ['Public Domain Mark', 'https://creativecommons.org/publicdomain/mark/1.0/'],
      ['Listed hall', 'https://historicengland.org.uk/listing/the-list/list-entry/1224973'],
    ],
    img: 'tiptree-hall.jpg',
  },
  {
    id: 'V2',
    title: 'Sherfield Building over Queen’s Lawn from Imperial College Road',
    owner: 'Shadowssettle, 17 April 2020',
    locator: 'Wikimedia Commons, Summary, Date, Author and Licensing.',
    reading: 'The photograph shows the Sherfield Building across Queen’s Lawn at Imperial College London.',
    limit:
      'The Royal Commission lists this building as its contact address. The photograph cannot identify an archive room or document the 1851 exhibition.',
    rights: '© Shadowssettle · Wikimedia Commons · CC BY-SA 4.0 · Downloadable original unchanged · preview resized',
    url: 'https://commons.wikimedia.org/wiki/File:Sherfield_Building_over_Queen%27s_Lawn_from_Imperial_College_Road.jpg',
    extra: [
      ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
      ['Commission contact', 'https://royalcommission1851.org/history-archive'],
    ],
    img: 'sherfield.jpg',
  },
  {
    id: 'V3',
    title: 'Copper Horse Statue, King George III, Windsor Great Park',
    owner: 'Colin Park, 21 December 1980',
    locator:
      'Geograph Britain and Ireland, photograph 6429941. See the date and author in the Commons summary.',
    reading: 'The photograph shows the statue of George III on horseback above its stone base.',
    limit:
      'The newspaper places a demonstration behind the statue. This later photograph gives no record of the reaper’s path.',
    rights: '© Colin Park · Geograph Britain and Ireland · CC BY-SA 2.0 · Downloadable original unchanged · preview resized',
    url: 'https://commons.wikimedia.org/wiki/File:Copper_Horse_Statue,_King_George_III,_Windsor_Great_Park_-_geograph.org.uk_-_6429941.jpg',
    extra: [
      ['CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/'],
      ['Geograph record', 'https://www.geograph.org.uk/photo/6429941'],
      ['Listed statue', 'https://historicengland.org.uk/listing/the-list/list-entry/1323671'],
    ],
    img: 'copper-horse.jpg',
  },
  {
    id: 'V4',
    title: 'Plaque showing S-E corner of 1851 Crystal Palace in Hyde Park',
    owner: 'David Hawgood, 27 April 2012',
    locator: 'Geograph Britain and Ireland, photograph 2920156. Subject location TQ 2730 7975.',
    reading:
      'The plaque marks the south-east corner of the Crystal Palace in Hyde Park. Look for the red right angle.',
    limit: 'This modern memorial marks a corner. It cannot locate a machine inside the exhibition building.',
    rights: '© David Hawgood · Geograph Britain and Ireland · CC BY-SA 2.0 · Downloadable original unchanged · preview resized',
    url: 'https://commons.wikimedia.org/wiki/File:Plaque_showing_S-E_corner_of_1851_Crystal_Palace_in_Hyde_Park_-_geograph.org.uk_-_2920156.jpg',
    extra: [
      ['CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/'],
      ['Geograph record', 'https://www.geograph.org.uk/photo/2920156'],
    ],
    img: 'palace-plaque.jpg',
  },
  {
    id: 'V5',
    title: 'McCormick Reaper, 1845',
    owner: 'Cyrus Hall McCormick, patent drawing reproduced by George Iles',
    locator: 'Leading American Inventors (1912), p. 300, as identified in the Commons summary.',
    reading: 'The drawing shows the reel, cutting teeth and platform of McCormick’s 1845 design.',
    limit:
      'The patent predates the Great Exhibition. This illustration cannot confirm the exact configuration of the machine tested in 1851.',
    rights: 'Wikimedia Commons · Public domain in the US',
    url: 'https://commons.wikimedia.org/wiki/File:McCormick_Reaper,_1845.jpg',
    extra: [['Iles, p. 300', 'https://books.google.com/books?id=UV0oAAAAYAAJ&pg=PA300']],
    img: 'mccormick-reaper.jpg',
  },
  {
    id: 'V7',
    title: 'McCormick’s 1845 patent',
    owner: 'Cyrus H. McCormick, 31 January 1845',
    locator:
      'United States Patent Office, patent 3,895. PDF p. 1, drawing sheet. Specification begins on p. 2.',
    reading:
      'The main drawing shows a reel above the cutting edge and platform. Compare the later reproduction in V5.',
    limit:
      'The drawing sheet calls the machine a mower. The specification covers improvements to reaping machines. This patent predates the 1851 trial.',
    rights:
      'Public domain in the US · United States Patent Office via Google Patents · Full sheet rendered in greyscale',
    url: 'https://patentimages.storage.googleapis.com/0d/37/05/ec4e63ec4140fb/US3895.pdf',
    extra: [['Patent record', 'https://patents.google.com/patent/US3895A/en']],
    img: 'mccormick-1845.png',
  },
  {
    id: 'V8',
    title: 'Hussey’s 1833 patent',
    owner: 'Obed Hussey, 31 December 1833',
    locator:
      'United States Patent Office, patent 7928X. PDF p. 1, drawing sheet. Specification begins on p. 2.',
    reading: 'The drawings show the cutting teeth, gears and wheel of an early reaper.',
    limit:
      'The patent predates the Great Exhibition by eighteen calendar years. It cannot identify the precise machine in the 1851 trials.',
    rights:
      'Public domain in the US · United States Patent Office via Google Patents · Full sheet rendered in greyscale',
    url: 'https://patentimages.storage.googleapis.com/54/76/d0/c1713b6c04152d/USX7928.pdf',
    extra: [['Patent record', 'https://patents.google.com/patent/USX7928I1/en']],
    img: 'hussey-1833.png',
  },
];
for (const r of newCollection) records[r.id] = { group: 1, ...r };

source(
  3,
  'L1',
  'The course and the five lessons',
  'Digital Heritage · 2026 course materials',
  'L2 Time Capsule, pp. 46, 51–56 and 70. L3 Data, Metadata, Paradata, pp. 24 and 30. L4, pp. 4–6. Metadata, 25 November, slide 52.',
  'The five short films connect the actions to provenance, spatial precision, source criticism, framing and interpretation.',
  'The learning checks give feedback during play. They do not measure lasting learning.',
  'Lecture sources cited by page. No slides reproduced.',
  'learning.html',
  '',
  [
    ['Visitor guide', 'learning.html'],
    ['QGIS practice', 'gis/guide.html'],
  ],
);
source(
  3,
  'L2',
  'Interactive exhibition precedents',
  'UNESCO and course examples',
  'Champion, 13 October, p. 19. Lesson 5, pp. 39–42.',
  'The guided route and independent collection draw on Dive into Heritage and the Virtual Museum of Stolen Cultural Objects.',
  'The virtual room is a modern display. It does not reconstruct the Crystal Palace floor plan.',
  'Independent classroom design. No UNESCO assets or affiliation.',
  'https://whc.unesco.org/en/dive-into-heritage/',
  '',
  [
    ['Virtual Museum', 'https://museum.unesco.org/'],
    [
      'Course example',
      'https://museum.unesco.org/stolen-objects/VM-BG-24-007_Statue_of_the_goddess_AphroditeVenus_bathing/',
    ],
    ['Reconstruction decisions', 'https://museum.unesco.org/legals/883873d6-1961-4b83-8801-d5447ea032b2/'],
  ],
);
source(
  3,
  'L3',
  'Editing and evidence activities',
  'Library of Congress, Mission US, Columbia University and Adobe',
  'Claim, evidence and reasoning. TimeSnap, About. Film Language Glossary, Wipe. Adobe guides to split edits and match cuts.',
  'The word match connects two records. In the lessons the narration leads the next image. Selecting a source requires a claim it can support.',
  'Editing and game design are modern interpretations. Classroom outcomes remain to be tested.',
  'External teaching and design references only.',
  'https://blogs.loc.gov/teachers/2022/05/using-claim-evidence-and-reasoning-cer-with-primary-source-analysis/',
  '',
  [
    ['TimeSnap', 'https://www.mission-us.org/timesnap/about/'],
    ['Wipe', 'https://filmglossary.ccnmtl.columbia.edu/term/wipe/'],
    [
      'J and L cuts',
      'https://www.adobe.com/creativecloud/video/post-production/cuts-in-film/l-and-j-cut.html',
    ],
    ['Match cut', 'https://www.adobe.com/uk/creativecloud/video/discover/match-cut.html'],
  ],
);

source(
  3,
  'M3',
  'Hyde Park in 1851',
  'The British Metropolis in 1851 · Arthur Hall, Virtue & Co., London, 1851 · University of Michigan copy digitised by Google',
  'Wikimedia Commons PDF p. 76, left panel of the West End map. The hatched Exhibition Building is near rows 4 and 5. Title leaf on PDF p. 9.',
  'The guide marks the Exhibition Building on the southern edge of Hyde Park. Compare its outline with the plaque marking one corner today.',
  'This is one panel of a visitor map. A single modern plaque is insufficient to register a historical plan reliably. We show the two maps independently and infer no machine positions.',
  'Wikimedia Commons · Public Domain Mark 1.0 · Internet Archive britishmetropol00unkngoog',
  'https://upload.wikimedia.org/wikipedia/commons/9/9c/The_British_Metropolis_in_1851-_A_Classified_Guide_to_London_-_So_Arranged_as_to_Show%2C_in_..._%28IA_britishmetropol00unkngoog%29.pdf#page=76',
  'hyde-1851.jpg',
  [
    [
      'Source and rights',
      'https://commons.wikimedia.org/wiki/File:The_British_Metropolis_in_1851-_A_Classified_Guide_to_London_-_So_Arranged_as_to_Show%2C_in_..._%28IA_britishmetropol00unkngoog%29.pdf',
    ],
    [
      'Title page',
      'https://upload.wikimedia.org/wikipedia/commons/9/9c/The_British_Metropolis_in_1851-_A_Classified_Guide_to_London_-_So_Arranged_as_to_Show%2C_in_..._%28IA_britishmetropol00unkngoog%29.pdf#page=9',
    ],
    ['Public Domain Mark', 'https://creativecommons.org/publicdomain/mark/1.0/'],
  ],
);
