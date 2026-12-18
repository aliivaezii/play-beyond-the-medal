const makingOf = [
  {
    "key": "wall",
    "start": 0,
    "frames": 159,
    "text": "La tua didascalia è in mostra. Come abbiamo deciso cosa si poteva affermare nel gioco?",
    "title": "Dietro la didascalia",
    "ids": [
      "I1",
      "J1",
      "S9",
      "J2",
      "S3",
      "G3"
    ],
    "method": "Nella modalità guidata il museo propone le frasi. Chi gioca sceglie una fonte, una lettura e un limite, confronta due interpretazioni e risponde a una domanda. Il timbro attesta il confronto. Chi scrive liberamente spiega la propria scelta e salva una bozza per la revisione umana. L’apprendimento richiede una verifica separata.",
    "links": [
      [
        "Tutte le fonti e le modifiche",
        "evidence.csv"
      ],
      [
        "Metadati tecnici",
        "metadata/index.html"
      ]
    ]
  },
  {
    "key": "question",
    "start": 159,
    "frames": 182,
    "text": "Un cronista dell’Albany Journal definì la mietitrice di McCormick la migliore. La giuria era d’accordo?",
    "title": "La domanda storica",
    "ids": [
      "J2",
      "S3"
    ],
    "method": "Abbiamo confrontato la cronaca ristampata da Rodgers con la relazione della giuria. Le due fonti usano “best” in modi diversi. Nella lezione 2, Time Capsule, p. 54, il confronto interattivo nasce dai contrasti tra fonti.",
    "links": []
  },
  {
    "key": "standard",
    "start": 341,
    "frames": 220,
    "text": "A pagina 232 Philip Pusey spiega che entrambe potevano meritare la medaglia. Da qui nasce il gioco sulle parole.",
    "title": "Il criterio della giuria",
    "ids": [
      "S3",
      "J2"
    ],
    "method": "Leggi la colonna sinistra a p. 232. La giuria valutò ciascuna macchina. Pusey espresse anche un parere personale su Hussey. Abbiamo evidenziato le parole decisive e confrontato la regola con i consigli per diverse colture in fondo alla colonna.",
    "links": []
  },
  {
    "key": "trail",
    "start": 561,
    "frames": 120,
    "text": "Per ogni fonte abbiamo indicato autore, riferimento e cosa poteva provare.",
    "title": "La provenienza",
    "ids": [
      "J1",
      "G3"
    ],
    "method": "Johnson scrisse il 29 luglio 1851 di una visita del 24 luglio. Nel registro trovi autore, edizione, pagina, interpretazione, limiti, diritti e modifiche. Un codice di controllo identifica ogni immagine locale.",
    "links": [
      [
        "Registro delle fonti · CSV",
        "evidence.csv"
      ]
    ]
  },
  {
    "key": "edition",
    "start": 681,
    "frames": 197,
    "text": "Hussey datò la dichiarazione nel 1852. Il frontespizio rivela una ristampa successiva. Da qui nasce la cronologia.",
    "title": "Le date del documento",
    "ids": [
      "D1",
      "D2",
      "S5"
    ],
    "method": "La data sotto il nome dell’inventore si riferisce alla dichiarazione. Il frontespizio distingue la raccolta del 1854 dalla ristampa del 1897. Ricostruisci questa storia sulla linea del tempo.",
    "links": []
  },
  {
    "key": "metadata",
    "start": 878,
    "frames": 188,
    "text": "Nel corso abbiamo distinto dati e metadati. L’immagine è il dato. Il numero d’inventario e la data la descrivono.",
    "title": "La scheda del museo",
    "ids": [
      "S9"
    ],
    "method": "Lezione 3, Data, Metadata, Paradata for Heritage, pp. 3 e 24–25. Il catalogo identifica il negativo su vetro YORYM S79 e lo data al 1900–1912. La foto non può documentare la squadra del 1851.",
    "links": []
  },
  {
    "key": "paradata",
    "start": 1066,
    "frames": 194,
    "text": "Perché ritagliare la foto? Per mostrare come le macchine possano nascondere le persone. Documentare la scelta produce paradati.",
    "title": "Il ritaglio",
    "ids": [
      "S9"
    ],
    "method": "La lezione 3, p. 30, mostra come documentare le scelte di ricostruzione. Abbiamo applicato lo stesso criterio al ritaglio. Il dettaglio iniziale nasconde alcune persone. Allargando l’inquadratura scopri cosa abbiamo escluso. Vedi anche Time Capsule, pp. 52–53.",
    "links": []
  },
  {
    "key": "locate",
    "start": 1260,
    "frames": 185,
    "text": "Per la prima prova abbiamo confrontato la lettera di Johnson con la scheda di Historic England. Il punto indica Tiptree Hall.",
    "title": "Il punto di riferimento",
    "ids": [
      "J1",
      "S3",
      "G3"
    ],
    "method": "Abbiamo collegato il nome della tenuta nei testi a Tiptree Hall, scheda 1224973 del National Heritage List di Historic England. Possiamo localizzare l’edificio. Resta incerta la striscia di campo in cui tagliarono il grano.",
    "links": [
      [
        "Guida alla mappa",
        "guida.html#qgis"
      ]
    ]
  },
  {
    "key": "project",
    "start": 1445,
    "frames": 213,
    "text": "Abbiamo convertito le coordinate britanniche in longitudine e latitudine. La mappa online e il progetto QGIS usano gli stessi punti.",
    "title": "La conversione delle coordinate",
    "ids": [
      "G3",
      "M2"
    ],
    "method": "Il riferimento TL 89052 14776 equivale a 589052 m est e 214776 m nord in EPSG:27700. Python e pyproj restituiscono il punto WGS 84 [0.740371, 51.799666], con la longitudine per prima. Il browser e QGIS usano queste coordinate. Vedi Metadata, 25 novembre 2026, diapositiva 52.",
    "links": [
      [
        "Luoghi · GeoJSON",
        "gis/places.geojson"
      ],
      [
        "Istruzioni del progetto QGIS",
        "gis/QGIS_README.txt"
      ],
      [
        "pyproj · Transformer",
        "https://pyproj4.github.io/pyproj/stable/api/transformer.html"
      ]
    ]
  },
  {
    "key": "filter",
    "start": 1658,
    "frames": 196,
    "text": "Il filtro per anno distingue tre luoghi storici dalla sede attuale dell’archivio. La mappa di sfondo mostra il territorio di oggi.",
    "title": "Il filtro per periodo",
    "ids": [
      "M1",
      "M2",
      "G1",
      "G4",
      "G5"
    ],
    "method": "Abbiamo realizzato quattro mappe moderne in Web Mercator con dati vettoriali OpenFreeMap e Python. Leaflet mostra i punti. In QGIS l’espressione \"period\" = '1851' seleziona tre schede. P4 è attuale. U1 non ha geometria. QGIS Core tramite qgis-js mostra solo i risultati. I browser incompatibili usano un’anteprima JavaScript. Lezione 4, pp. 4–6.",
    "links": [
      [
        "Guida e progetto",
        "guida.html#qgis"
      ],
      [
        "Dati cartografici e codici di controllo",
        "gis/tiles.csv"
      ],
      [
        "Motore e licenze",
        "qgis/README.txt"
      ],
      [
        "Apri il laboratorio QGIS",
        "index.html?lang=it#qgis"
      ],
      [
        "Licenza di Leaflet",
        "leaflet/LICENSE"
      ]
    ]
  },
  {
    "key": "gap",
    "start": 1854,
    "frames": 239,
    "text": "Per la seconda prova il giornale cita la fattoria di Pusey. Senza un luogo preciso, abbiamo conservato il testo e lasciato vuote le coordinate.",
    "title": "Un luogo incerto",
    "ids": [
      "J2",
      "S3"
    ],
    "method": "Il giornale cita la tenuta di Pusey senza precisare il campo. Abbiamo conservato la prova U1 in tabella senza coordinate. Anche la località della fotografia U2 resta ignota. Nessuna delle due schede diventa un punto sulla mappa.",
    "links": [
      [
        "Luoghi senza coordinate · CSV",
        "gis/unlocated.csv"
      ]
    ]
  },
  {
    "key": "controls",
    "start": 2093,
    "frames": 207,
    "text": "Abbiamo studiato giochi open source per ordinare date e cambiare inquadratura. Poi abbiamo creato attività su questi documenti.",
    "title": "Dalle fonti alle attività",
    "ids": [
      "D1",
      "D2",
      "S9"
    ],
    "method": "Time Capsule, p. 54, e la lezione di Erik Champion del 13 ottobre 2026, pp. 53 e 56, hanno orientato il lavoro. Abbiamo scritto le attività in JavaScript. I progetti citati ci hanno dato idee per spostare e ordinare gli oggetti, cambiare inquadratura e riesaminare una scelta.",
    "links": [
      [
        "Wikitrivia · carte mobili",
        "https://github.com/tom-james-watson/wikitrivia/blob/dcf2c721c0dcc39ffa90d78e71145382f94a6d4b/components/draggable-deck-card.tsx#L35-L59"
      ],
      [
        "GCompris · aree di rilascio",
        "https://github.com/KDE/gcompris/blob/a725644c67e662a5588f26ac8e232b491d455e78/src/activities/categorization/categorization.js#L273-L291"
      ],
      [
        "Nicky Case · inquadratura",
        "https://github.com/ncase/wbwwb/blob/7c68c7e44e66b5be95ebd07d22391de707090397/js/game/Camera.js#L117-L151"
      ],
      [
        "The Intercept · salvare un indizio",
        "https://github.com/inkle/the-intercept/blob/2a816b56e61ce4bf02bec1c638074645bdd871e3/Assets/Ink/TheIntercept.ink#L1337"
      ]
    ]
  },
  {
    "key": "guide",
    "start": 2300,
    "frames": 205,
    "text": "Il mio volto e la mia voce sono sintetici. Il ritmo del parlato ha guidato l’animazione del viso. Ti guido dal presente.",
    "title": "Una guida di oggi",
    "ids": [
      "A1"
    ],
    "method": "Mira è immaginaria. ImageGen ha prodotto il ritratto. Il modello WebGL usa i movimenti della bocca sincronizzati da Rhubarb con la voce sintetica di Kokoro, if_sara in italiano. Abbiamo usato Canvas e FFmpeg per le versioni orizzontali e verticali.",
    "links": [
      [
        "FFmpeg",
        "https://ffmpeg.org/"
      ],
      [
        "Canvas",
        "https://github.com/Brooooooklyn/canvas"
      ]
    ]
  },
  {
    "key": "check",
    "start": 2505,
    "frames": 177,
    "text": "Abbiamo testato il gioco su due browser e controllato i livelli della mappa. Resta da chiedervi cosa avete imparato.",
    "title": "Le verifiche",
    "ids": [
      "M1",
      "M2"
    ],
    "method": "Con Playwright abbiamo verificato le indagini e l’esportazione della didascalia in Chrome e WebKit. Abbiamo controllato i livelli con GDAL e letto il file XML del progetto. Restano da verificare la resa in QGIS Desktop e l’apprendimento dei visitatori.",
    "links": [
      [
        "Playwright",
        "https://playwright.dev/"
      ],
      [
        "Verifiche di QGIS",
        "gis/QGIS_README.txt"
      ]
    ]
  },
  {
    "key": "finish",
    "start": 2682,
    "frames": 198,
    "text": "McCormick vinse la medaglia. Quali altre voci cambierebbero la storia? Porta con te la didascalia e segui le fonti.",
    "title": "Ritorno alle prove",
    "ids": [
      "S3",
      "J2",
      "S5",
      "S9"
    ],
    "method": "La relazione registra la medaglia di McCormick. Altre fonti ne cambiano l’interpretazione. Confronta la tua lettura con i resoconti e chiediti quali voci mancano. Nell’epilogo ritrovi la voce e la domanda che hai scelto.",
    "links": [
      [
        "Registro delle fonti",
        "evidence.csv"
      ],
      [
        "Bibliografia e crediti",
        "guida.html#course"
      ]
    ]
  }
];
