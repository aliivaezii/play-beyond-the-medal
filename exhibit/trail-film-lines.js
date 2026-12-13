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
  T.filmReader = (id, lang) => {
    const speaker = T.lines[id].speaker;
    if (speaker === 'niko') return 'Niko';
    if (speaker === 'mira') return 'Mira';
    return cast[speaker].name + (lang === 'it' ? ' · lettura tradotta' : ' · modern reading');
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
    'London, 1851. See that glass palace in the photo? Our mystery starts here!',
    'Londra, 1851. Vedi il palazzo di vetro? Qui inizia il mistero!',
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
    'At the Great Exhibition, judges tested two American reapers. Horses pulled these machines to cut grain.',
    'Alla Grande Esposizione i giudici provarono due mietitrici americane. Trainate da cavalli, tagliavano il grano.',
    'mira',
  );
  line(
    'film-medal',
    'Both reapers could earn a medal. McCormick’s did. Hussey’s sometimes jammed.',
    'Entrambe potevano vincere una medaglia. Vinse quella di McCormick. Quella di Hussey a volte si bloccava.',
    'mira',
  );
  line(
    'film-view',
    'Wait! On this very page, the jury chairman, Pusey, thought Hussey deserved a medal too!',
    'Aspetta! Qui Pusey, presidente della giuria, scrisse che anche Hussey meritava una medaglia!',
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
    'A clue! We still can’t be sure. These pages leave out the workers’ voices.',
    'Un indizio! Ci resta un dubbio. Qui manca la voce di chi guidava la macchina.',
    'niko',
  );
  line(
    'film-dates',
    'Hussey signed his account in 1852. The publishers printed this copy in 1897.',
    'Hussey firmò nel 1852. Gli editori ristamparono il racconto nel 1897.',
    'mira',
  );
  line(
    'film-archive',
    'Someone scanned this page. Now I can zoom in and read Hussey’s words from home!',
    'Qualcuno ha scansionato la pagina. Da casa posso ingrandire le parole di Hussey!',
    'niko',
  );
  line(
    'film-use',
    'The museum dates this photo to 1851. Details like the date and place are called metadata.',
    'Il museo data la foto al 1851. Informazioni come la data e il luogo si chiamano metadati.',
    'mira',
  );
  line(
    'film-change',
    'Your swap changed my story! A medal tells me who won. It can’t explain a jam.',
    'Con il tuo scambio hai cambiato la mia storia! La medaglia dice chi ha vinto. Non spiega il blocco.',
    'niko',
  );
  line(
    'film-harvest',
    'Is this our trial? Look at the date! This harvest happened about fifty years later.',
    'È la nostra prova? Guarda la data! Questa mietitura avvenne circa cinquant’anni dopo.',
    'niko',
  );
  line(
    'film-crop',
    'I can only see the machine. Let’s widen the frame. Oh! Who’s working beside it?',
    'Vedo solo la macchina. Allarghiamo l’inquadratura. Oh! Chi ci lavora accanto?',
    'niko',
  );
  line(
    'film-choices',
    'I widened the frame to show the workers. A note explaining that choice is called paradata.',
    'Ho allargato la foto per mostrare chi lavora. Le note che spiegano queste scelte si chiamano paradati.',
    'mira',
  );
  line(
    'film-voices',
    'Hussey built this reaper. Why might he defend it? Compare his words with the jury report.',
    'Hussey costruì la mietitrice. Perché la difendeva? Confronta le sue parole con il rapporto della giuria.',
    'mira',
  );
  line(
    'film-keep',
    'Keep the whole photo, its museum record and your note together. That’s how digital heritage helps the next detective check your story.',
    'Conserva la foto intera, la scheda del museo e la tua nota. Così il patrimonio digitale aiuta il prossimo detective a verificare la storia.',
    'mira',
  );
  line(
    'film-close',
    'What would you ask the people who drove those reapers?',
    'Che cosa chiederesti a chi guidava quelle mietitrici?',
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
  [101.5, 'voices', 'defence', 'His words · p. 48', 'Le parole · p. 48'],
  [109, 'keep', 'harvest', 'Yorkshire Museum', 'Yorkshire Museum'],
  [119, 'close', 'fieldPrint', 'Reaper print', 'Stampa'],
];
window.Trail.reelLength = 125;
