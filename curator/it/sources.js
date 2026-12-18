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
  'Fonti a stampa',
  'Immagini e raccolte',
  'Luoghi e coordinate',
  'Mappe, metodi e produzione',
];
const records = {};
function source(group, id, title, owner, locator, reading, limit, rights, url, img = '', extra = []) {
  records[id] = { group, id, title, owner, locator, reading, limit, rights, url, img, extra };
}
const smith = 'Smithsonian Libraries and Archives · Internet Archive · Pubblico dominio';
const locBookRights = 'Library of Congress · LCCN 45052393 · Pubblico dominio';
const book = 'A Brief Narrative, raccolta del 1854, ristampa del 1897';
const rbook = 'Charles T. Rodgers, American Superiority at the World’s Fair (1852)';
const rcredit = 'Library of Congress · LCCN 05024733 · Pubblico dominio negli Stati Uniti';
const rurl =
  'https://commons.wikimedia.org/wiki/File:American_superiority_at_the_World%27s_fair_(IA_americansuperior00rodg).pdf';
source(
  0,
  'S3',
  'Come la giuria valutò le mietitrici',
  'Philip Pusey, Reports by the Juries (1852)',
  'Classe IX, p. 232, colonna sinistra, dalla prima prova ai consigli sulle colture. Autore a p. 225.',
  'Pusey indica Tiptree Hall come sede della prima prova. Nella seconda, la giuria valutò se ciascuna mietitrice meritasse una Council Medal. McCormick la ricevette. La macchina di Hussey si inceppò.',
  'Pusey si rammarica dell’esclusione di Hussey e poi consiglia macchine diverse per colture diverse. Questi consigli riguardano condizioni specifiche e non stabiliscono una graduatoria per la medaglia. La pagina non indica la sede della seconda prova.',
  smith,
  report + 'n363/mode/1up',
  'jury232.jpg',
  [
    ['Autore, p. 225', report + 'n356/mode/1up'],
    ['Pagina precedente', report + 'n362/mode/1up'],
  ],
);
source(
  0,
  'S5',
  'Il resoconto di Hussey',
  'Obed Hussey in ' + book,
  'Pagina a stampa 48, primo e ultimo paragrafo. Scansione n55.',
  'Secondo Hussey, chi regolò la macchina la conosceva poco e la regolò male. L’inventore dichiara anche che in quel periodo era fuori dall’Inghilterra.',
  'L’inventore difende il proprio progetto. Da sola, la sua spiegazione non basta a stabilire la causa.',
  locBookRights,
  brief + 'n55/mode/1up',
  'hussey_statement_p48.png',
  [
    ['Scheda della biblioteca', loc],
    ['Volume, p. 48', hussey + '56'],
  ],
);
source(
  0,
  'D1',
  'Data della dichiarazione',
  'Obed Hussey in ' + book,
  'Pagina a stampa 49, righe conclusive, scansione n56.',
  'Il nome e la data a stampa collocano la dichiarazione a Baltimora il 1º gennaio 1852.',
  'Un nome stampato in calce non autentica una firma autografa. Il dettaglio proviene da un’edizione successiva.',
  locBookRights,
  brief + 'n56/mode/1up',
  'hussey-signature.webp',
  [['Pagina intera', hussey + '57']],
);
source(
  0,
  'D2',
  'Data di questa edizione',
  book,
  'Frontespizio, note tipografiche in basso, scansione n8.',
  'La prima indicazione riporta il 1854. La riga relativa a W. B. Conkey data la ristampa al 1897.',
  'Nessuno dei due anni di pubblicazione indica la data della prova. L’immagine locale mostra solo le note tipografiche.',
  locBookRights,
  brief + 'n8/mode/1up',
  'hussey-reprint.webp',
  [['Frontespizio intero', hussey + '9']],
);
source(
  0,
  'J1',
  'Un giurato visita la fattoria di Mechi',
  'B. P. Johnson, lettera del 29 luglio 1851, riprodotta in ' + rbook,
  'Pagina a stampa 15, primo paragrafo della lettera. PDF p. 21.',
  'Johnson colloca i giurati a Tiptree Hall, nell’Essex, il 24 luglio. Descrive la pioggia e il grano ancora verde.',
  'La lettera indica la data della visita. Non indica i confini del campo. Leggila insieme alla relazione.',
  rcredit,
  rodgers + '21',
  'rodgers15.jpg',
  [['Edizione e diritti', rurl]],
);
source(
  0,
  'J2',
  'Un corrispondente mette le macchine in classifica',
  'Corrispondente dell’Albany Journal, testo riprodotto in ' + rbook,
  'Pagina a stampa 16, sezione datata 21 agosto, ultimo paragrafo sopra India Rubber Fabrics. PDF p. 22.',
  'Il corrispondente descrive un’altra prova nella fattoria di Pusey e definisce la macchina di McCormick la migliore.',
  'È una lettura giornalistica. Il brano non indica il luogo preciso. Il criterio differisce da quello dichiarato da Pusey.',
  rcredit,
  rodgers + '22',
  'rodgers16.jpg',
  [['Edizione e diritti', rurl]],
);
source(
  0,
  'W1',
  'Una dimostrazione a Windsor',
  'Resoconto del London Daily News in ' + book,
  'Pagine a stampa 64–66, in particolare l’ultimo paragrafo a p. 65. PDF p. 73.',
  'Il giornale colloca una prova della macchina di Hussey dietro la statua in fondo al Long Walk. Descrive il taglio delle felci.',
  'Questa dimostrazione vicino a un luogo riconoscibile è un evento distinto. Non fornisce le coordinate della seconda prova della giuria.',
  locBookRights,
  hussey + '73',
  'windsor-073.jpg',
  [
    ['Attribuzione, p. 64', hussey + '72'],
    ['Scheda del volume', loc],
  ],
);
source(
  0,
  'W2',
  'Un limite del confronto',
  'Grey, lettera del 13 novembre 1851, in ' + book,
  'Pagina a stampa 66, attestazione in fondo alla pagina. PDF p. 74.',
  'Grey scrive che il principe Alberto apprezzò la dimostrazione a Windsor. Il principe non poteva paragonare la macchina ad altre che non aveva mai visto in funzione.',
  'La data si riferisce alla lettera. Non permette di datare la dimostrazione.',
  locBookRights,
  hussey + '74',
  'windsor-074.jpg',
  [['Scheda del volume', loc]],
);
source(
  1,
  'I1',
  'General View of the Interior',
  'John Absolon e William Telbin, 1º settembre 1851',
  'The Met, 1976.664(3), oggetto 384432, Artwork Details e panoramica. Litografia di Day & Son. Editore Lloyd Brothers & Co.',
  'Una litografia colorata a mano mostra il Crystal Palace come spazio espositivo. L’edificio sorgeva a Hyde Park.',
  'I film e la prima didascalia ritagliano questa veduta artistica. Vi si vede il palazzo. Le prove si svolsero altrove.',
  'The Metropolitan Museum of Art · Acquisto, dono di Anne Stern, 1976 · Pubblico dominio',
  'https://www.metmuseum.org/art/collection/search/384432',
  'interior.jpg',
);
source(
  1,
  'S7',
  'View of North-West Corner of Building',
  'Fotografia del 1851, riprodotta nelle relazioni della giuria del 1852',
  'Stampa montata su supporto, didascalia sotto l’immagine. Royal Collection Trust, RCIN 2800047, descrizione e iscrizione.',
  'La veduta documenta l’esterno dell’edificio durante l’esposizione.',
  'Le attribuzioni dei cataloghi divergono. L’autore della fotografia resta incerto.',
  'Wikimedia Commons tramite Bonhams · Pubblico dominio negli Stati Uniti',
  'https://commons.wikimedia.org/wiki/File:Great_Exhibition,_NW_corner_of_building,_HF_Talbot,_1851.jpg',
  'palace-1851.jpg',
  [
    [
      'Royal Collection',
      'https://albert.rct.uk/collections/photographs-collection/exhibitions-and-records-of-works-of-art/crystal-palace-during-the-great-exhibition-1851-view-of-north-west-corner-of-the-building',
    ],
    ['L’attribuzione del Met', 'https://www.metmuseum.org/art/collection/search/263302'],
  ],
);
source(
  1,
  'S8',
  'View of Transept, Looking South',
  'Hugh Owen, autore, e Nicolaas Henneman, stampatore, secondo il Met',
  'The Met, 1982.1010.3, oggetto 263303, Artwork Details, 1851.',
  'La fotografia mostra il tetto di vetro, l’albero e la fontana all’interno dell’edificio.',
  'Una fotografia della sala non documenta una prova sul campo.',
  'The Metropolitan Museum of Art · Acquisto, dono di Emanuel Gerard, 1982 · Pubblico dominio',
  'https://www.metmuseum.org/art/collection/search/263303',
  'transept-1851.jpg',
);
source(
  1,
  'S9',
  'Following the reaper',
  'Sydney Harold Smith o collaboratori, 1900–1912',
  'Yorkshire Museum, YORYM S79. Contributo di York Museums Trust, campi Description, Date, Accession number e Permission.',
  'Il negativo su lastra di vetro mostra persone al lavoro con una mietitrice trainata da cavalli. Allargando l’inquadratura riappaiono le persone ai margini.',
  'La data esclude entrambe le prove del 1851. La scheda non permette di localizzare con certezza il campo né di identificare il costruttore della macchina.',
  'York Museums Trust · Public Domain Mark 1.0',
  'https://commons.wikimedia.org/wiki/File:Following_the_reaper_YORYM-S79.jpg',
  'field-1900-1912.jpg',
);
source(
  2,
  'G1',
  'Il Crystal Palace originario',
  'The Royal Parks',
  'The Great Exhibition Augmented Reality Experience, introduzione e sezione The Legacy.',
  'Nel 1851 la Grande Esposizione occupava la parte meridionale di Hyde Park. Alcune targhe ne indicano il sito.',
  'Usare la sede successiva di Sydenham collocherebbe questa esposizione nel luogo sbagliato.',
  'Collegamento di approfondimento. Non abbiamo riprodotto immagini del parco.',
  'https://www.royalparks.org.uk/visit/parks/hyde-park/things-to-do/great-exhibition-augmented-reality-experience',
);
source(
  2,
  'G2',
  'La targa dell’angolo sud-est',
  'David Hawgood, Geograph Britain and Ireland, 27 aprile 2012',
  'Geograph 2920156, Subject Location, TQ 2730 7975.',
  'Usiamo la posizione pubblicata di una targa commemorativa.',
  'La fonte indica una precisione di 10 m sulla griglia. Il segnaposto indica un angolo e non ricostruisce l’edificio.',
  'Geograph · CC BY-SA 2.0 · Solo la posizione',
  geog,
  '',
  [['Licenza', 'https://creativecommons.org/licenses/by-sa/2.0/']],
);
for (const [id, title, n, grid, role, limit] of [
  [
    'G3',
    'Tiptree Hall',
    '1224973',
    'TL 89052 14776',
    'Historic England data al 1843 la residenza di Mechi e la collega alla sua azienda agricola.',
    'La posizione indica l’edificio tutelato. La lettera di Johnson documenta la visita alla fattoria.',
  ],
  [
    'G4',
    'Statua di Giorgio III',
    '1323671',
    'SU 96744 72706',
    'La statua tutelata nel Windsor Great Park offre un punto di riferimento per il resoconto del giornale.',
    'La statua identifica una zona. Non disponiamo di un rilievo del percorso della mietitrice.',
  ],
])
  source(
    2,
    id,
    title,
    'Historic England, National Heritage List for England',
    'Scheda n. ' + n + ', sezioni Location e Details. Riferimento National Grid ' + grid + '.',
    role,
    limit,
    'Contiene informazioni del settore pubblico con licenza Open Government Licence v3.0. Nessuna tessera cartografica riprodotta.',
    'https://historicengland.org.uk/listing/the-list/list-entry/' + n,
    '',
    [['Open Government Licence', ogl]],
  );
source(
  2,
  'G5',
  'Archivio della Royal Commission for the Exhibition of 1851',
  'Royal Commission for the Exhibition of 1851',
  'History & Archive, sezioni Archive e Contact Us.',
  'La Commissione indica come recapito 453 Sherfield Building, Imperial College London, SW7 2AZ. L’archivio si visita su appuntamento.',
  'È il recapito attuale per le ricerche. I libri digitalizzati che vedi provengono da altre raccolte.',
  'Solo collegamento alla scheda dell’ente.',
  'https://royalcommission1851.org/history-archive',
);
source(
  2,
  'G6',
  'Le relazioni della giuria nella raccolta di Bowring',
  'Royal Collection Trust',
  'Reports to Parliament and Reports of the Juries, primo e ultimo paragrafo.',
  'La selezione dall’archivio della Commissione comprende i quattro volumi di pregio delle relazioni della giuria del 1852 appartenuti a Edgar Bowring.',
  'La scansione di pagina 232 usata nel gioco proviene dalla copia dello Smithsonian.',
  'Solo collegamento alla scheda dell’ente.',
  'https://www.rct.uk/group/381/content/collections/royal-commission-for-the-exhibition-of-1851/reports-to-parliament-and-reports-of-the-juries',
);
source(
  2,
  'G7',
  'Sherfield Building',
  'Collaboratori di OpenStreetMap',
  'Elemento way 110085221, individuato con Nominatim tramite nome dell’edificio e codice postale.',
  'L’edificio permette di collocare sulla mappa il recapito della Commissione.',
  'La posizione riguarda il solo edificio. Non individua la sala dell’archivio.',
  '© Collaboratori di OpenStreetMap · Open Database Licence 1.0',
  'https://www.openstreetmap.org/way/110085221',
  '',
  [
    ['Licenza', osm],
    ['Ricerca', 'https://nominatim.openstreetmap.org/search?q=Sherfield%20Building%2C%20London&format=jsonv2'],
  ],
);
source(
  3,
  'M1',
  'Carte di base moderne',
  'OpenFreeMap © OpenMapTiles · Dati © collaboratori di OpenStreetMap',
  'Versione Planet 20261214_190122_pt, livelli di zoom 10, 13 e 14. Per le estensioni e i metodi vedi le note GIS.',
  'Le quattro viste hanno il nord in alto e la stessa proiezione Web Mercator. Abbiamo selezionato gli elementi, definito lo stile cartografico e aggiunto i nomi dei luoghi.',
  'Queste strade, edifici e aree verdi descrivono il contesto attuale. Non documentano un percorso del 1851.',
  'Dati OpenStreetMap con licenza ODbL 1.0 · Schema OpenMapTiles · Stile cartografico originale',
  osm,
  '',
  [
    ['OpenFreeMap', ofm],
    ['OpenMapTiles', omt],
    ['Metadati delle tessere', 'https://tiles.openfreemap.org/planet'],
  ],
);
source(
  3,
  'M2',
  'Sistemi di riferimento e filtri',
  'Documentazione di QGIS 3.44, qgis-js 4.4.0 e standard GeoJSON',
  'QGIS User Guide, sezioni Working with Projections e Vector selection, Select by expression. RFC 7946 §§3.1.1 e 4.',
  'Il laboratorio QGIS applica quattro espressioni predefinite al livello del progetto. Ogni interrogazione restituisce le schede corrispondenti. Il progetto registra prima la longitudine e poi la latitudine in WGS 84.',
  'La scelta di escludere dal livello i luoghi incerti spetta ai curatori.',
  'Solo collegamento alla documentazione tecnica.',
  'https://docs.qgis.org/3.44/en/docs/user_manual/processing_algs/qgis/vectorselection.html',
  '',
  [
    [
      'Proiezioni',
      'https://docs.qgis.org/3.44/en/docs/user_manual/working_with_projections/working_with_projections.html',
    ],
    ['GeoJSON', 'https://www.rfc-editor.org/rfc/rfc7946#section-4'],
    ['QGIS Core nel browser', 'https://github.com/qgis/qgis-js/tree/v4.4.0'],
    ['Crediti del motore e riproducibilità', 'qgis/README.txt'],
  ],
);
source(
  1,
  'P0',
  'The Crystal Palace in Hyde Park for Grand International Exhibition of 1851',
  'Read & Co., Londra, 1851',
  'Veduta da Knightsbridge Road. File Commons 48718934, descrizione e didascalia sotto l’immagine.',
  'Veduta del sito di Hyde Park e dei visitatori all’esterno della mostra. La ripresa iniziale scorre su questa stampa.',
  'Gli effetti di luce, il titolo e il movimento della camera sono aggiunte moderne. Apri il foglio intero qui sotto per vederne i margini e il titolo.',
  'Public Domain Mark 1.0',
  'https://commons.wikimedia.org/?curid=48718934',
  'palace.jpg',
);
source(
  1,
  'X5',
  'Hussey’s Reaping Machine',
  'Illustratore originale non identificato. Riproduzione in un volume a cura di Follett Lamberton Greeno.',
  'Commons, descrizione e fonte dell’immagine. Tavola tra le pp. 12 e 13.',
  'La stampa mostra la mietitrice con un conducente, dei cavalli e un’altra persona al lavoro.',
  'Data e luogo originari sono ignoti. L’illustrazione non consente di identificare la squadra del 1851. Nel file collegato le date della riproduzione e del libro sono diverse.',
  'Commons · Pubblico dominio negli Stati Uniti',
  'https://commons.wikimedia.org/wiki/File:Obed_Hussey_reaping_machine.jpg',
  'reaper.webp',
);
source(
  3,
  'A1',
  'Guida, musica e film',
  'Oltre la medaglia · Edizione Curator, versione italiana',
  'Incarico iniziale, V5, J2 e I1. Film storico, P0, I1, X5, J1, S3, J2, D1, D2, S8, M1 e S9. Il film finale illustra il confronto tra fonti, i metadati, i paradati, la cartografia, la progettazione delle interazioni e i test. La guida alle scene riporta tutte le fonti e i tempi esatti.',
  'Mira è una guida immaginaria dei nostri giorni. La voce è sintetica. Per la versione italiana usiamo Kokoro if_sara a velocità 1,01, per l’originale inglese Kokoro bf_emma. Per illustrare la guida e la scrivania abbiamo usato ImageGen. Il ritratto animato combina un modello in rilievo WebGL con la sincronizzazione labiale di Rhubarb.',
  'La guida propone letture contemporanee. Gli effetti, la musica, i timbri e le parole evidenziate non hanno valore documentario.',
  'Colonna sonora originale con campioni VSCO 2 Community Edition, CC0. Gloock e DM Sans, licenza SIL Open Font Licence.',
  'production.html',
  '',
  [
    ['Film finale · fonti per scena', 'production.html#methods'],
    ['Riferimenti del corso', 'production.html#course'],
    ['Modello vocale', 'https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md'],
    ['Rhubarb', 'https://github.com/DanielSWolf/rhubarb-lip-sync'],
    ['Campioni audio', 'https://github.com/sgossner/VSCO-2-CE/tree/440300901dfe9275fd84e0b7763af1f8443ae62e'],
    ['DM Sans', 'media/LICENSE-dm-sans.txt'],
    ['Gloock', 'media/LICENSE-gloock.txt'],
  ],
);

const newCollection = [
  {
    id: 'H1',
    title: 'Cyrus McCormick',
    owner: 'George Smillie, incisore · Library of Congress',
    locator: 'LC-USZ62-27710, catalogo 2004672068, immagine digitale cph.3a28500.',
    reading:
      'L’incisione identifica l’inventore la cui mietitrice ricevette una Council Medal. La relazione menziona il premio a p. 232.',
    limit: 'La data dell’incisione è incerta. Il ritratto non attesta la presenza di McCormick alla prova.',
    rights:
      'Pubblico dominio negli Stati Uniti · Immagine della Library of Congress, diritti verificati anche su Wikimedia Commons',
    url: 'https://commons.wikimedia.org/wiki/File:Cyrus_McCormick_engraving.jpg',
    extra: [
      ['Scheda della biblioteca', 'https://www.loc.gov/pictures/item/2004672068/'],
      [
        'Immagine della biblioteca',
        'https://tile.loc.gov/storage-services/service/pnp/cph/3a20000/3a28000/3a28500/3a28500r.jpg',
      ],
      ['Premio, p. 232', 'https://archive.org/details/reportsjurieson00grea/page/n363/mode/1up'],
    ],
    img: 'mccormick.jpg',
  },
  {
    id: 'H2',
    title: 'Obed Hussey',
    owner: 'Autore non confermato · Library of Congress, A Brief Narrative of the Invention of Reaping Machines',
    locator: 'LCCN 45052393, ristampa del 1897, antiporta. Scansione n5, PDF p. 6.',
    reading:
      'Il ritratto e il nome riprodotto in basso identificano l’inventore che difese la propria macchina alle pp. 48–49.',
    limit: 'Il dettaglio proviene da un’edizione successiva. Non sappiamo quando Hussey posò per il ritratto.',
    rights: 'Pubblico dominio negli Stati Uniti · Library of Congress tramite Internet Archive',
    url: 'https://archive.org/details/briefnarrativeof01stab/page/n5/mode/1up',
    extra: [
      ['Anno della ristampa', 'https://archive.org/details/briefnarrativeof01stab/page/n8/mode/1up'],
      ['Il resoconto di Hussey', 'https://archive.org/details/briefnarrativeof01stab/page/n55/mode/1up'],
      ['Scheda della biblioteca', 'https://www.loc.gov/item/45052393/'],
    ],
    img: 'hussey.jpg',
  },
  {
    id: 'H3',
    title: 'Philip Pusey',
    owner: 'Da un disegno a pastello di George Richmond · Wellcome Collection',
    locator:
      'Sir Ernest Clarke, Philip Pusey (1900), antiporta, canvas 2, b30474826. Il credito compare sotto il disegno.',
    reading:
      'Il catalogo identifica Philip Pusey (1799–1855). A p. 225 l’elenco della giuria lo indica come presidente e relatore della Classe IX.',
    limit:
      'La data di pubblicazione riguarda la biografia di Clarke. Il ritaglio esclude la didascalia e la firma a stampa.',
    rights: 'Wellcome Collection · Public Domain Mark 1.0',
    url: 'https://wellcomecollection.org/works/bg9f3tp4',
    extra: [
      [
        'Ritratto intero e attribuzione',
        'https://iiif.wellcomecollection.org/image/b30474826_0002.jp2/full/1200,/0/default.jpg',
      ],
      ['Relazione, p. 225', 'https://archive.org/details/reportsjurieson00grea/page/n356/mode/1up'],
      ['Metadati dell’immagine e dei diritti', 'https://iiif.wellcomecollection.org/presentation/b30474826'],
    ],
    img: 'pusey.jpg',
  },
  {
    id: 'H4',
    title: 'John Joseph Mechi',
    owner: 'Cundall, Downes & Co., Londra · Rijksmuseum',
    locator:
      'RP-F-F25419-B, stampa all’albumina di fronte a p. 9 in A Walk from London to John O’Groat’s, circa 1859–1864.',
    reading:
      'Il museo identifica Mechi nella fotografia. La pagina a fronte lo collega a Tiptree, dove Johnson descrive la prova nella fattoria.',
    limit: 'La fotografia è successiva alla prova. Il ritaglio mostra Mechi seduto ed esclude la pagina a fronte.',
    rights: 'Rijksmuseum · Public Domain Mark 1.0',
    url: 'https://id.rijksmuseum.nl/200348912',
    extra: [
      ['Ritratto e pagina a fronte', 'https://iiif.micr.io/EIWAb/full/2200,/0/default.jpg'],
      [
        'Catalogo del museo',
        'https://www.rijksmuseum.nl/nl/collectie/object/Portret-van-de-zilversmid-uitvinder-en-bankier-John-Joseph-Mechi--e7495e3e5b97cfd61e679eb7fca3d6c6',
      ],
      ['Fattoria, Historic England', 'https://historicengland.org.uk/listing/the-list/list-entry/1224973'],
    ],
    img: 'mechi.jpg',
  },
  {
    id: 'H5',
    title: 'La lettera di Benjamin P. Johnson',
    owner: 'B. P. Johnson, Londra, 29 luglio 1851 · Ristampa di Charles T. Rodgers del 1852',
    locator:
      'American Superiority at the World’s Fair, p. 15, introduzione e primo paragrafo. Il testo commemorativo di M. R. Patrick, pp. 73 e 83–84, ne conferma l’identità.',
    reading:
      'Il curatore identifica Johnson come segretario della New York State Agricultural Society. Johnson si presenta come uno dei giurati che visitarono la fattoria di Mechi.',
    limit:
      'La stessa pagina compare come J1. Mostriamo la lettera a stampa perché non abbiamo potuto verificare la disponibilità di un ritratto liberamente riutilizzabile.',
    rights: 'Library of Congress · LCCN 05024733 · Pubblico dominio negli Stati Uniti',
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/American_superiority_at_the_World%27s_fair_%28IA_americansuperior00rodg%29.pdf#page=21',
    extra: [
      ['Giuria della Classe IX, p. 225', 'https://archive.org/details/reportsjurieson00grea/page/n356/mode/1up'],
      ['Commemorazione, nome completo, p. 73', 'https://books.google.com/books?id=4c1FAAAAYAAJ&pg=PA73'],
      ['Iniziali e nome, p. 83', 'https://books.google.com/books?id=4c1FAAAAYAAJ&pg=PA83'],
      ['Ruolo nella giuria, p. 84', 'https://books.google.com/books?id=4c1FAAAAYAAJ&pg=PA84'],
      [
        'Edizione e diritti',
        'https://commons.wikimedia.org/wiki/File:American_superiority_at_the_World%27s_fair_(IA_americansuperior00rodg).pdf',
      ],
    ],
    img: 'rodgers15.jpg',
  },
  {
    id: 'V1',
    title: 'Tiptree Hall and Farm, Essex',
    owner: 'William Brown, tra il 1850 e il 1860',
    locator:
      'Yale Center for British Art, Paul Mellon Collection, B1994.18.1. Vedi Date, Materials & Techniques e Copyright Status.',
    reading: 'Il dipinto a olio di Brown mostra dall’alto la casa, gli edifici rurali e i campi circostanti.',
    limit:
      'L’intervallo comprende il 1851. Il dipinto non permette di stabilire dove fossero i giurati o quale striscia di grano osservassero.',
    rights:
      'Yale Center for British Art, Paul Mellon Collection · Pubblico dominio · Google Art Project tramite Wikimedia Commons',
    url: 'https://collections.britishart.yale.edu/catalog/tms:1351',
    extra: [
      [
        'Immagine su Commons',
        'https://commons.wikimedia.org/wiki/File:William_Brown_-_Tiptree_Hall_and_Farm,_Essex_-_Google_Art_Project.jpg',
      ],
      ['Public Domain Mark', 'https://creativecommons.org/publicdomain/mark/1.0/'],
      ['Edificio tutelato', 'https://historicengland.org.uk/listing/the-list/list-entry/1224973'],
    ],
    img: 'tiptree-hall.jpg',
  },
  {
    id: 'V2',
    title: 'Sherfield Building over Queen’s Lawn from Imperial College Road',
    owner: 'Shadowssettle, 17 aprile 2020',
    locator: 'Wikimedia Commons, campi Summary, Date, Author e Licensing.',
    reading: 'Nella fotografia lo Sherfield Building si vede oltre il prato di Queen’s Lawn all’Imperial College London.',
    limit:
      'La Royal Commission indica questo edificio come recapito. La fotografia non identifica la sala dell’archivio e non documenta l’esposizione del 1851.',
    rights: '© Shadowssettle · Wikimedia Commons · CC BY-SA 4.0 · Fotografia scaricabile invariata. Anteprima web ridotta a 780 px di larghezza.',
    url: 'https://commons.wikimedia.org/wiki/File:Sherfield_Building_over_Queen%27s_Lawn_from_Imperial_College_Road.jpg',
    extra: [
      ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
      ['Recapito della Commissione', 'https://royalcommission1851.org/history-archive'],
    ],
    img: 'sherfield.jpg',
  },
  {
    id: 'V3',
    title: 'Copper Horse Statue, King George III, Windsor Great Park',
    owner: 'Colin Park, 21 dicembre 1980',
    locator:
      'Geograph Britain and Ireland, fotografia 6429941. Per data e autore vedi la scheda su Commons.',
    reading: 'La fotografia mostra la statua equestre di Giorgio III sul piedistallo di pietra.',
    limit:
      'Il giornale colloca una dimostrazione dietro la statua. Questa fotografia successiva non documenta il percorso della mietitrice.',
    rights: '© Colin Park · Geograph Britain and Ireland · CC BY-SA 2.0 · Fotografia scaricabile invariata. Anteprima web ridotta a 780 px di larghezza.',
    url: 'https://commons.wikimedia.org/wiki/File:Copper_Horse_Statue,_King_George_III,_Windsor_Great_Park_-_geograph.org.uk_-_6429941.jpg',
    extra: [
      ['CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/'],
      ['Scheda Geograph', 'https://www.geograph.org.uk/photo/6429941'],
      ['Statua tutelata', 'https://historicengland.org.uk/listing/the-list/list-entry/1323671'],
    ],
    img: 'copper-horse.jpg',
  },
  {
    id: 'V4',
    title: 'Plaque showing S-E corner of 1851 Crystal Palace in Hyde Park',
    owner: 'David Hawgood, 27 aprile 2012',
    locator: 'Geograph Britain and Ireland, fotografia 2920156. Posizione del soggetto TQ 2730 7975.',
    reading:
      'La targa indica l’angolo sud-est del Crystal Palace a Hyde Park. Cerca l’angolo retto rosso.',
    limit: 'Questa targa moderna indica un angolo dell’edificio. Non permette di localizzare una macchina al suo interno.',
    rights: '© David Hawgood · Geograph Britain and Ireland · CC BY-SA 2.0 · Fotografia scaricabile invariata. Anteprima web ridotta a 780 px di larghezza.',
    url: 'https://commons.wikimedia.org/wiki/File:Plaque_showing_S-E_corner_of_1851_Crystal_Palace_in_Hyde_Park_-_geograph.org.uk_-_2920156.jpg',
    extra: [
      ['CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/'],
      ['Scheda Geograph', 'https://www.geograph.org.uk/photo/2920156'],
    ],
    img: 'palace-plaque.jpg',
  },
  {
    id: 'V5',
    title: 'McCormick Reaper, 1845',
    owner: 'Cyrus Hall McCormick, disegno del brevetto riprodotto da George Iles',
    locator: 'Leading American Inventors (1912), p. 300, secondo la scheda su Commons.',
    reading: 'Il disegno mostra l’aspo, i denti della lama e la piattaforma del progetto di McCormick del 1845.',
    limit:
      'Il brevetto precede la Grande Esposizione. L’illustrazione non conferma la configurazione esatta della macchina provata nel 1851.',
    rights: 'Wikimedia Commons · Pubblico dominio negli Stati Uniti',
    url: 'https://commons.wikimedia.org/wiki/File:McCormick_Reaper,_1845.jpg',
    extra: [['Iles, p. 300', 'https://books.google.com/books?id=UV0oAAAAYAAJ&pg=PA300']],
    img: 'mccormick-reaper.jpg',
  },
  {
    id: 'V7',
    title: 'Il brevetto di McCormick del 1845',
    owner: 'Cyrus H. McCormick, 31 gennaio 1845',
    locator:
      'United States Patent Office, brevetto 3,895. PDF p. 1, tavola dei disegni. La descrizione tecnica inizia a p. 2.',
    reading:
      'Il disegno principale mostra un aspo sopra la lama e la piattaforma. Confrontalo con la riproduzione successiva in V5.',
    limit:
      'La tavola definisce la macchina “mower”, falciatrice. La descrizione riguarda migliorie alle mietitrici. Il brevetto precede la prova del 1851.',
    rights:
      'Pubblico dominio negli Stati Uniti · United States Patent Office tramite Google Patents · Tavola intera in scala di grigi',
    url: 'https://patentimages.storage.googleapis.com/0d/37/05/ec4e63ec4140fb/US3895.pdf',
    extra: [['Scheda del brevetto', 'https://patents.google.com/patent/US3895A/en']],
    img: 'mccormick-1845.png',
  },
  {
    id: 'V8',
    title: 'Il brevetto di Hussey del 1833',
    owner: 'Obed Hussey, 31 dicembre 1833',
    locator:
      'United States Patent Office, brevetto 7928X. PDF p. 1, tavola dei disegni. La descrizione tecnica inizia a p. 2.',
    reading: 'I disegni mostrano i denti della lama, gli ingranaggi e la ruota di una delle prime mietitrici.',
    limit:
      'Il brevetto precede la Grande Esposizione di diciotto anni di calendario. Non permette di identificare con precisione la macchina delle prove del 1851.',
    rights:
      'Pubblico dominio negli Stati Uniti · United States Patent Office tramite Google Patents · Tavola intera in scala di grigi',
    url: 'https://patentimages.storage.googleapis.com/54/76/d0/c1713b6c04152d/USX7928.pdf',
    extra: [['Scheda del brevetto', 'https://patents.google.com/patent/USX7928I1/en']],
    img: 'hussey-1833.png',
  },
];
for (const r of newCollection) records[r.id] = { group: 1, ...r };

source(
  3,
  'L1',
  'Il corso e le cinque lezioni',
  'Digital Heritage · Materiali del corso 2026',
  'L2 Time Capsule, pp. 46, 51–56 e 70. L3 Data, Metadata, Paradata, pp. 24 e 30. L4, pp. 4–6. Metadata, 25 novembre, diapositiva 52.',
  'I cinque cortometraggi collegano le attività a provenienza, precisione spaziale, critica delle fonti, inquadratura e interpretazione.',
  'Le domande offrono un riscontro durante il gioco. Non misurano quanto si ricorderà nel tempo.',
  'Lezioni citate per pagina. Nessuna diapositiva riprodotta.',
  'learning.html',
  '',
  [
    ['Guida alla visita', 'learning.html'],
    ['Esercizio QGIS', 'gis/guide.html'],
  ],
);
source(
  3,
  'L2',
  'Esempi di mostre interattive',
  'UNESCO ed esempi del corso',
  'Champion, 13 ottobre, p. 19. Lezione 5, pp. 39–42.',
  'Il percorso guidato e la raccolta da esplorare in autonomia si ispirano a Dive into Heritage e al Virtual Museum of Stolen Cultural Objects.',
  'La sala virtuale è un allestimento contemporaneo. Non ricostruisce la pianta del Crystal Palace.',
  'Progetto didattico indipendente, senza uso di materiali UNESCO né affiliazione all’ente.',
  'https://whc.unesco.org/en/dive-into-heritage/',
  '',
  [
    ['Museo virtuale', 'https://museum.unesco.org/'],
    [
      'Esempio del corso',
      'https://museum.unesco.org/stolen-objects/VM-BG-24-007_Statue_of_the_goddess_AphroditeVenus_bathing/',
    ],
    ['Scelte di ricostruzione', 'https://museum.unesco.org/legals/883873d6-1961-4b83-8801-d5447ea032b2/'],
  ],
);
source(
  3,
  'L3',
  'Montaggio e attività sulle fonti',
  'Library of Congress, Mission US, Columbia University e Adobe',
  'Affermazione, prove e ragionamento. TimeSnap, About. Film Language Glossary, Wipe. Guide Adobe ai tagli sfalsati e ai raccordi visivi.',
  'Una parola comune collega due documenti. Nelle lezioni la voce anticipa l’immagine successiva. Chi sceglie una fonte deve formulare un’affermazione che quella fonte possa sostenere.',
  'Montaggio e progettazione del gioco sono interpretazioni contemporanee. I risultati didattici restano da verificare.',
  'Solo riferimenti esterni per didattica e progettazione.',
  'https://blogs.loc.gov/teachers/2022/05/using-claim-evidence-and-reasoning-cer-with-primary-source-analysis/',
  '',
  [
    ['TimeSnap', 'https://www.mission-us.org/timesnap/about/'],
    ['Transizione a tendina', 'https://filmglossary.ccnmtl.columbia.edu/term/wipe/'],
    [
      'Tagli a J e a L',
      'https://www.adobe.com/creativecloud/video/post-production/cuts-in-film/l-and-j-cut.html',
    ],
    ['Raccordo visivo', 'https://www.adobe.com/uk/creativecloud/video/discover/match-cut.html'],
  ],
);

source(
  3,
  'M3',
  'Hyde Park nel 1851',
  'The British Metropolis in 1851 · Arthur Hall, Virtue & Co., Londra, 1851 · Copia dell’Università del Michigan digitalizzata da Google',
  'PDF su Wikimedia Commons, p. 76, riquadro sinistro della mappa del West End. L’Exhibition Building tratteggiato è vicino alle righe 4 e 5. Frontespizio a p. 9 del PDF.',
  'La guida indica l’Exhibition Building sul confine meridionale di Hyde Park. Confrontane il profilo con la targa che oggi ne segna un angolo.',
  'È un riquadro di una mappa per i visitatori. Una sola targa moderna non basta a georeferenziare con sicurezza una pianta storica. Mostriamo le due mappe separatamente senza dedurne la posizione delle macchine.',
  'Wikimedia Commons · Public Domain Mark 1.0 · Internet Archive britishmetropol00unkngoog',
  'https://upload.wikimedia.org/wikipedia/commons/9/9c/The_British_Metropolis_in_1851-_A_Classified_Guide_to_London_-_So_Arranged_as_to_Show%2C_in_..._%28IA_britishmetropol00unkngoog%29.pdf#page=76',
  'hyde-1851.jpg',
  [
    [
      'Fonte e diritti',
      'https://commons.wikimedia.org/wiki/File:The_British_Metropolis_in_1851-_A_Classified_Guide_to_London_-_So_Arranged_as_to_Show%2C_in_..._%28IA_britishmetropol00unkngoog%29.pdf',
    ],
    [
      'Frontespizio',
      'https://upload.wikimedia.org/wikipedia/commons/9/9c/The_British_Metropolis_in_1851-_A_Classified_Guide_to_London_-_So_Arranged_as_to_Show%2C_in_..._%28IA_britishmetropol00unkngoog%29.pdf#page=9',
    ],
    ['Public Domain Mark', 'https://creativecommons.org/publicdomain/mark/1.0/'],
  ],
);
