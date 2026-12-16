/* Niko and Mira narrate. The historical voices read identified extracts
   in modern performances. Italian lines are translations. No words have
   been invented for the people who operated the reapers. */
(() => {
  const T = window.Trail;
  const { line } = T;
  const cast = window.ExpeditionCast ??= {};
  cast.hussey ??= {
    name: 'Obed Hussey',
    portrait: '../hussey-room/assets/source-portrait.webp',
    statementImage: '../assets/hussey_statement_p48.png',
    statementUrl: 'https://archive.org/details/briefnarrativeof01stab/page/n55/mode/1up',
    source: { en: 'Account, p. 48', it: 'Racconto, p. 48' },
    label: { en: 'Inventor · reading of his words', it: 'Inventore · lettura tradotta' },
  };
  T.filmReader = (id, lang, time) => {
    if (lang === 'fa') {
      if (id === 'film-harvest') return 'Mira';
      if (id === 'film-palace') {
        if (time == null) return 'Mira & Niko';
        return time < T.subtitleTimes.fa[0][0] ? 'Mira' : 'Niko';
      }
    }
    const speaker = T.lines[id].speaker;
    if (speaker === 'niko') return 'Niko';
    if (speaker === 'mira') return 'Mira';
    return cast[speaker].name + ' · ' + T.language.translate(lang, 'modern reading', 'lettura tradotta');
  };

  // S5, printed p. 48, opening paragraph. Hussey's explanation, not a finding.
  line(
    'witness-hussey',
    'My machine was very improperly adjusted for the work and wrongly put together…',
    'La mia macchina era regolata molto male per quel lavoro e montata male…',
    'hussey',
  );
  line(
    'witness-rain',
    'The trial was made in unripe wheat on a rainy day.',
    'La prova si svolse tra il grano ancora verde, in una giornata di pioggia.',
    'hussey',
  );
  // S3, p. 231, quoted statement. McCormick is recalling his early work.
  line(
    'witness-mccormick',
    'Up to this period nothing but loss of time and money resulted from my efforts.',
    'Fino a quel momento, i miei sforzi mi erano costati soltanto tempo e denaro.',
    'mccormick',
  );
  // S3, p. 232, left column, following Pusey's personal assessment.
  line(
    'witness-pusey',
    'We have, then, two good American reaping-machines.',
    'Abbiamo dunque due buone mietitrici americane.',
    'pusey',
  );
  // S6, p. 425. Brontë to her father on 7 June 1851, describing the building.
  line(
    'witness-bronte',
    'It is a wonderful place—vast, strange, new, and impossible to describe.',
    'È un luogo meraviglioso, immenso, strano, nuovo, impossibile da descrivere.',
    'bronte',
  );
  line(
    'photo-harvest',
    'Look at the people beside this reaper. This photo shows a different harvest, many years later.',
    'Guarda le persone accanto alla mietitrice. Questa foto mostra un altro raccolto, molti anni dopo.',
    'mira',
  );
  line(
    'film-palace',
    'London, 1851. My headline says “Best reaper in the world!” Can I prove it?',
    'Londra, 1851. Ho scritto «La miglior mietitrice del mondo!» Posso provarlo?',
    'niko',
  );
  line(
    'film-hall',
    'It is a wonderful place—vast, strange, new, and impossible to describe.',
    'È un luogo meraviglioso, immenso, strano, nuovo, impossibile da descrivere.',
    'bronte',
  );
  line(
    'film-horses',
    'Visitors admired the Crystal Palace. Out in the wheat, judges tested two American machines that cut grain.',
    'Il pubblico ammirava il Palazzo di Cristallo. Nei campi i giudici provarono due mietitrici americane.',
    'mira',
  );
  line(
    'film-medal',
    'The judges could reward both. McCormick earned a Council Medal. Hussey’s reaper sometimes jammed.',
    'Potevano vincere entrambe. McCormick ebbe la medaglia del Consiglio. La macchina di Hussey a volte si bloccava.',
    'mira',
  );
  line(
    'film-view',
    'But look! Pusey, the jury chairman, thought Hussey deserved a medal too. That was his opinion.',
    'Ma guarda! Per Pusey, presidente della giuria, anche Hussey meritava una medaglia. Era la sua opinione.',
    'niko',
  );
  line(
    'film-defence',
    'My machine was very improperly adjusted for the work…',
    'La mia macchina era regolata molto male per quel lavoro…',
    'hussey',
  );
  line(
    'film-repair',
    'Thompson told Pusey that Hussey fixed a similar fault at a later test.',
    'Thompson riferì a Pusey che Hussey risolse un problema simile in una prova successiva.',
    'mira',
  );
  line(
    'film-missing',
    'So it might be the setup. But we can’t ask the drivers what went wrong that first day.',
    'Forse era regolata male. Ma non possiamo chiedere a chi la guidava cosa andò storto.',
    'niko',
  );
  line(
    'film-dates',
    'You found two dates. Hussey signed his account in 1852. In 1897, a publisher printed it again.',
    'Hai due date. Hussey firmò nel 1852. Il testo fu ristampato nel 1897.',
    'mira',
  );
  line(
    'film-archive',
    'Someone scanned the book. Now I can zoom in from home and check Hussey’s exact words!',
    'Hanno scansionato il libro. Da casa posso ingrandire e controllare le parole di Hussey!',
    'niko',
  );
  line(
    'film-use',
    'This museum record names the place and date. Those details are metadata. They help us check a photo.',
    'La scheda del museo indica il luogo e la data. Questi dettagli sono metadati. Ci aiutano a verificare una foto.',
    'mira',
  );
  line(
    'film-change',
    'Your swap fixed my headline! The medal tells us who won. It can’t prove which machine was best.',
    'Lo scambio ha corretto il titolo! La medaglia dice chi ha vinto. Non prova quale macchina fosse migliore.',
    'niko',
  );
  line(
    'film-harvest',
    'Can this photo show the trial? Its date says nineteen hundred to nineteen twelve. That’s decades too late!',
    'È la foto della prova? Leggo la data, dal 1900 al 1912. Decenni dopo!',
    'niko',
  );
  line(
    'film-crop',
    'Just a wheel? Pull back. There’s the driver. Wider still… Three people! The crop hid their work.',
    'Solo una ruota? Allarghiamo. Ecco chi guida. Ancora un po’… Tre persone! Il ritaglio nascondeva il loro lavoro.',
    'niko',
  );
  line(
    'film-choices',
    'I wrote down why I widened the frame. That note is paradata. It explains a choice I made.',
    'Ho scritto perché ho allargato l’inquadratura. Note così si chiamano paradati. Spiegano una mia scelta.',
    'mira',
  );
  line(
    'film-copies',
    'What if a file gets damaged? Save a second copy. Compare their digital fingerprints to spot a change.',
    'E se il file si rovina? Salva una copia. Confronta le due impronte digitali per scoprire se cambia qualcosa.',
    'niko',
  );
  line(
    'film-keep',
    'Keep the whole photograph, its museum record and your note together. That’s how digital heritage lets another detective check your story.',
    'Conserva la foto intera, la scheda del museo e la tua nota. Così il patrimonio digitale aiuta il prossimo detective a verificare la storia.',
    'mira',
  );
  line(
    'film-close',
    'We have the report. What would you ask the people who drove those reapers?',
    'Abbiamo il rapporto. Cosa chiederesti a chi guidava quelle mietitrici?',
    'niko',
  );
  line('film-replay', 'Watch the film again.', 'Riguarda il film.', 'mira');
  line('film-source', 'Open the original in your album.', 'Apri la fonte nel tuo album.', 'mira');
  line('film-page', 'See your front page.', 'Guarda la tua prima pagina.', 'mira');
  line(
    'film-real',
    'See the real palace in this old photograph.',
    'Guarda il vero palazzo in questa fotografia d’epoca.',
    'niko',
  );
  line(
    'film-click',
    'Tap a picture to see where it came from.',
    'Tocca un’immagine per scoprire da dove viene.',
    'mira',
  );
  line(
    'film-ending',
    'Here’s what your swap made me ask.',
    'Ecco la domanda che mi ha fatto venire il tuo scambio.',
    'niko',
  );
})();

// Shot boundaries in seconds are shared by the rendered films, live player and transcript.
// Each source opens a specific album leaf instead of dropping the reader at the first page.
window.Trail.reel = [
  [0, 'palace', 'exterior', 'Photo · 1851', 'Foto · 1851'],
  [6.5, 'hall', 'bronte', 'Letter · p. 425', 'Lettera · p. 425'],
  [11.5, 'horses', 'fieldPrint', 'Reaper print', 'Stampa'],
  [18.875, 'medal', 'medal', 'Jury · p. 232', 'Giuria · p. 232'],
  [25.75, 'view', 'opinion', 'Pusey · p. 232', 'Pusey · p. 232'],
  [32.625, 'defence', 'defence', 'Hussey · p. 48', 'Hussey · p. 48'],
  [37.5, 'repair', 'later', 'Later test', 'Altra prova'],
  [43.375, 'missing', 'fieldPrint', 'Driver in the print', 'Conducente nella stampa'],
  [49.5, 'dates', 'signature', 'Signature · p. 49', 'Firma · p. 49'],
  [57.75, 'archive', 'defence', 'Scan · p. 48', 'Scansione · p. 48'],
  [63.875, 'use', 'interior', 'Photo record', 'Scheda della foto'],
  [72, 'change', 'both', 'Your clue', 'Il tuo indizio'],
  [79, 'harvest', 'harvest', 'Date of the photo', 'Data della foto'],
  [86.5, 'crop', 'harvest', 'Full photograph', 'Foto intera'],
  [94, 'choices', 'harvest', 'Check the frame', 'Controlla il taglio'],
  [101.5, 'copies', 'harvest', 'File check', 'Controllo file'],
  [109, 'keep', 'harvest', 'Yorkshire Museum', 'Yorkshire Museum'],
  [119, 'close', 'fieldPrint', 'Reaper print', 'Stampa'],
];
// In this cut the editor can keep the first layout or make a swap.
window.Trail.reel = window.Trail.reel.filter(row=>row[1]!=='change').map(([at,...v])=>[at>=79?at-7:at,...v]);
window.Trail.reelLength = 118;
