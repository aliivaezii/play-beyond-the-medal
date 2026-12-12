/* Niko and Mira are present-day narrators. The film pairs every excerpt with
   a source and never gives the machine operators invented testimony. */
(() => {
  const { line } = window.Trail;
  line(
    'photo-harvest',
    'Look at the people beside this reaper. This photo shows a different harvest, many years later.',
    'Guarda le persone accanto alla mietitrice. Questa foto mostra un altro raccolto, molti anni dopo.',
    'mira',
  );
  line(
    'film-palace',
    'London, 1851. This is a real photograph of the Crystal Palace.',
    'Londra, 1851. Questa è una vera fotografia del Palazzo di Cristallo.',
    'niko',
  );
  line(
    'film-hall',
    'At the Great Exhibition, people came to see inventions from around the world.',
    'Alla Grande Esposizione si potevano vedere invenzioni da tutto il mondo.',
    'mira',
  );
  line(
    'film-horses',
    'Out in the fields, judges tested two American reapers. Horses pulled these machines to cut grain.',
    'Nei campi, la giuria provò due mietitrici americane. I cavalli trainavano queste macchine per tagliare il grano.',
    'mira',
  );
  line(
    'film-medal',
    'McCormick’s reaper earned a medal. Hussey’s sometimes jammed, so it went home without one.',
    'La mietitrice di McCormick vinse una medaglia. Quella di Hussey a volte si bloccava e rimase senza premio.',
    'mira',
  );
  line(
    'film-view',
    'Wait! On that very page, Pusey, the jury chairman, thought Hussey deserved one too.',
    'Aspetta! Su quella stessa pagina Pusey, il presidente della giuria, scrisse che anche Hussey ne meritava una.',
    'niko',
  );
  line(
    'film-defence',
    'Hussey wrote that he was away. He blamed the way the machine was set up.',
    'Hussey scrisse che era assente. Secondo lui la macchina era regolata male.',
    'mira',
  );
  line(
    'film-repair',
    'Thompson told Pusey about a later test. Hussey fixed a similar problem there.',
    'Thompson raccontò a Pusey di una prova successiva. Lì Hussey risolse un problema simile.',
    'mira',
  );
  line(
    'film-missing',
    'That could explain the jam. But what did the workers see? Their words are missing from these pages.',
    'Forse fu quello il motivo del blocco. Ma cosa videro i lavoratori? Qui mancano le loro parole.',
    'niko',
  );
  line(
    'film-dates',
    'Hussey’s account is dated 1852. This copy was printed in 1897.',
    'Il racconto di Hussey è del 1852. Questa copia fu stampata nel 1897.',
    'mira',
  );
  line(
    'film-archive',
    'Someone scanned these pages. Now we can read them together, wherever we are.',
    'Qualcuno ha digitalizzato queste pagine. Ora possiamo leggerle insieme, ovunque siamo.',
    'niko',
  );
  line(
    'film-use',
    'That’s digital heritage. Keep the picture, its date and a link to the original, so others can check.',
    'Questo è il patrimonio digitale. Conserva l’immagine, la data e il collegamento alla fonte. Così tutti possono verificare.',
    'mira',
  );
  line(
    'film-change',
    'I nearly called it the best reaper in the world. You changed one clue, and I changed my story!',
    'Stavo per chiamarla la migliore mietitrice del mondo. Hai cambiato un indizio e io ho cambiato il mio racconto!',
    'niko',
  );
  line(
    'film-close',
    'One medal, many stories. Whose voice would you look for next?',
    'Una medaglia, tante storie. Quale voce cercherai adesso?',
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
  [6.5, 'hall', 'interior', 'Inside the palace', 'Dentro il palazzo'],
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
  [79, 'close', 'hall', 'Palace print', 'Litografia'],
];
window.Trail.reelLength = 85;
