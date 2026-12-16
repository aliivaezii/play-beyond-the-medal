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
    const speaker = (T.lines[id] || window.ExpeditionLines[id] || window.ExpeditionSourceLines[id]).speaker;
    if (speaker === 'niko' || speaker === 'mira')
      return T.language.translate(lang, speaker === 'niko' ? 'Niko' : 'Mira', speaker === 'niko' ? 'Niko' : 'Mira');
    const names = {fa:{hussey:'اوبد هاسی',pusey:'فیلیپ پیوزی'},zh:{hussey:'奥贝德·哈西',pusey:'菲利普·皮尤西'}};
    return (names[lang]?.[speaker] || cast[speaker].name) + ' · ' + T.language.translate(lang, 'modern reading', 'lettura tradotta');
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
  // The Archive and Jury keep their own short reward lines.
  line(
    'film-repair',
    'Thompson told Pusey that Hussey fixed a similar fault at a later test.',
    'Thompson riferì a Pusey che Hussey risolse un problema simile in una prova successiva.',
    'mira',
  );
  line(
    'film-dates',
    'You found two dates. Hussey signed his account in 1852. In 1897, a publisher printed it again.',
    'Hai due date. Hussey firmò nel 1852. Il testo fu ristampato nel 1897.',
    'mira',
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
