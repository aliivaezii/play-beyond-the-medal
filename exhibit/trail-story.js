/* Niko and Mira are fictional. Source locators for the museum cards are in trail-collection.js.
   Each trio has its own reading. The last inserted card determines the follow-up question. */
(() => {
  'use strict';
  const lines = {};
  function line(id, en, it, speaker = 'mira') {
    lines[id] = { en, it, speaker };
  }
  window.Trail = { line, lines };
  line(
    'hello-niko',
    'Oh, hello! I’m Niko. Welcome to London! I’ve got a rather curious case for you.',
    'Oh, ciao! Sono Niko. Ti do il benvenuto a Londra! Ho un caso davvero curioso per te.',
    'niko',
  );
  line(
    'scoop',
    'Best reaper in the world! That’s my headline. What do you reckon?',
    'La mietitrice migliore del mondo! È il mio titolo. Che ne dici?',
    'niko',
  );
  line(
    'story',
    'A reaper cuts grain. McCormick’s reaper won a medal. Hussey’s machine got stuck. Can you find out why?',
    'Una mietitrice taglia il grano. Quella di McCormick vinse una medaglia. Quella di Hussey si bloccò. Scopriamo perché?',
  );
  line('choose', 'Pick a detective power!', 'Scegli un potere da detective!');
  line(
    'archivist',
    'Archivist. Use a magic lens to find hidden words.',
    'Archivista. Trova le parole nascoste con una lente magica.',
  );
  line(
    'investigator',
    'Investigator. Spot trouble before your wheel jams.',
    'Investigatore. Scopri dove si bloccherà la ruota.',
  );
  line(
    'designer',
    'Designer. See the secret path in the printing press.',
    'Progettista. Vedi il percorso segreto nella tipografia.',
  );
  line('begin', 'Find four clues to open the palace. Where should we look first?', 'Trova quattro indizi per aprire il palazzo. Da dove iniziamo?', 'niko');
  line('map-lens', 'Find three people in a harvest photo. Keep one view.', 'Trova tre persone nella foto della mietitura. Salva un’inquadratura.');
  line('map-film', 'The cinema is open! Watch the real story behind the medal.', 'Il cinema è aperto! Guarda la storia vera dietro la medaglia.', 'niko');
  line('lock-film', 'Save your front page at the palace to open the cinema.', 'Salva la prima pagina al palazzo per aprire il cinema.');
  line('map-choice', 'Choose your next stop. Green means you’ve been there.', 'Scegli la prossima tappa. Il verde indica le tappe già fatte.', 'niko');
  line('map-photo-kept', 'You saved a picture. The people you see depend on how you frame it!', 'Hai salvato una foto. Chi si vede dipende dall’inquadratura!', 'niko');
  line('map-saved', 'Your newspaper is ready. One last stop. Meet me at the cinema!', 'Il tuo giornale è pronto. Ultima tappa. Ci vediamo al cinema!', 'niko');
  line('map-end', 'Case closed! Play again or try a different headline.', 'Caso risolto! Gioca ancora o prova un altro titolo.', 'niko');
  line('press-tiles', 'My words fell out of the press! Tap the missing words in order, then print your sentence.', 'Le parole sono cadute dalla pressa! Tocca quelle mancanti in ordine e stampa la frase.', 'niko');
  line('tiles-dates', 'One date belongs to Hussey’s account. The other belongs to this copy.', 'Una data riguarda il racconto di Hussey. L’altra riguarda questa copia.');
  line('tiles-opinion', 'Who gave the medal? Who thought someone else deserved one too?', 'Chi assegnò la medaglia? E chi pensava che la meritasse anche un altro?');
  line('tiles-later', 'Who passed the news to the judge? Who fixed the machine?', 'Chi riferì la notizia al giudice? Chi sistemò la macchina?');
  line('tiles-try', 'Some pieces are mixed up. Check the clues and try the empty spaces again.', 'Alcuni pezzi sono fuori posto. Controlla gli indizi e riprova negli spazi vuoti.');
  line('tiles-help', 'I’ll set one piece for you. Can you finish the rest?', 'Metto un pezzo al posto giusto. Riesci a finire tu?', 'niko');
  line('tiles-proof-dates', 'Hussey signed his account in 1852. This copy was printed in 1897.', 'Hussey firmò il suo racconto nel 1852. Questa copia fu stampata nel 1897.');
  line('tiles-proof-opinion', 'The jury awarded McCormick a medal. Pusey thought Hussey deserved one too.', 'La giuria assegnò una medaglia a McCormick. Pusey pensava che anche Hussey la meritasse.');
  line('tiles-proof-later', 'Thompson told Pusey that Hussey fixed the machine at a later test.', 'Thompson raccontò a Pusey che Hussey sistemò la macchina in una prova successiva.');
  line('tiles-print', 'Print', 'Stampa');
  line('sources-rule', 'Keep the original, record its date, and show what you changed. Now someone else can check your story.', 'Conserva l’originale, annota la data e mostra cosa hai cambiato. Così gli altri possono verificare il tuo racconto.');
  line('voices-rule', 'These are modern voices telling the story from old pages.', 'Sono voci di oggi che raccontano la storia delle pagine antiche.');
  line('map-archive', 'Look for clues on the old pages.', 'Cerca gli indizi nelle vecchie pagine.');
  line('map-field', 'Race through the wheat field.', 'Corri nel campo di grano.');
  line(
    'map-jury',
    'Fix the press in the jury room.',
    'Ripara la macchina da stampa nella sala della giuria.',
  );
  line('map-wall', 'Build the show at the palace.', 'Crea la mostra al palazzo.');
  line(
    'lock-jury',
    'Find clues in the archive or the field first!',
    'Prima cerca indizi in archivio o nel campo!',
    'niko',
  );
  line(
    'lock-wall',
    'Visit the archive, the field, the photo hunt and the jury. Tap Hint to see what’s left.',
    'Visita l’archivio, il campo, la caccia alla foto e la giuria. Tocca Aiuto per vedere cosa manca.',
    'niko',
  );
  line(
    'lead-archive',
    'Hussey blamed the setup. Did anyone else see it happen?',
    'Hussey diede la colpa alla regolazione. Qualcun altro lo ha visto succedere?',
    'niko',
  );
  line(
    'lead-field',
    'That was our model. Can we find a clue from a real trial?',
    'Quello era il nostro modellino. Troviamo un indizio su una prova vera?',
    'niko',
  );
  line(
    'lead-jury',
    'A bad setup could explain the jam. We still don’t have the workers’ side.',
    'Una regolazione sbagliata potrebbe spiegare il blocco. Ci manca ancora la versione di chi era alla guida.',
    'niko',
  );
  line('open-jury', 'The jury room is open!', 'La sala della giuria è aperta!');
  line(
    'open-wall',
    'The palace is open! Let’s fix my headline.',
    'Il palazzo è aperto! Sistemiamo il mio titolo.',
    'niko',
  );
  line(
    'press',
    'Turn the tracks to carry the news from the farmer to the printing press.',
    'Gira i binari per portare la notizia dall’agricoltore alla macchina da stampa.',
  );
  line(
    'press-guide',
    'Follow the little dots. Your designer can see the whole path!',
    'Segui i puntini. Con il tuo potere vedi tutto il percorso!',
  );
  line('press-help', 'Tap the star to fix one track.', 'Tocca la stella per sistemare un binario.');
  line(
    'farmer',
    'A farmer used Hussey’s reaper for a week.',
    'Un agricoltore usò la mietitrice di Hussey per una settimana.',
  );
  line('thompson', 'Thompson passed the news to Pusey.', 'Thompson riferì la notizia a Pusey.');
  line(
    'pusey',
    'Pusey wrote that the farmer was pleased. He also printed a second clue!',
    'Pusey scrisse che l’agricoltore era soddisfatto. Stampò anche un secondo indizio!',
  );
  line('print-page', 'Pull the lever to reveal the clue.', 'Tira la leva per scoprire l’indizio.');
  line(
    'later',
    'Thompson told Pusey that at a later test, a bad adjustment held up the reaper until Hussey fixed it.',
    'Thompson raccontò a Pusey che in una prova successiva una regolazione sbagliata fermò la mietitrice finché Hussey la sistemò.',
  );
  line(
    'theory',
    'Aha! Hussey said the setup was wrong at the jury trial too. Could that be why it jammed?',
    'Ah! Hussey disse che anche alla prova della giuria la regolazione era sbagliata. Si sarà bloccata per quello?',
    'niko',
  );
  line(
    'choose-lead',
    'Which clue should I put on the front page?',
    'Quale indizio metto in prima pagina?',
    'niko',
  );
  line(
    'card-medal',
    'McCormick’s reaper earned the Council Medal.',
    'La mietitrice di McCormick ottenne la medaglia del Consiglio.',
  );
  line(
    'card-clog',
    'Hussey’s reaper sometimes jammed in the medal trial.',
    'Alla prova per la medaglia la mietitrice di Hussey a volte si bloccava.',
  );
  line(
    'card-opinion',
    'Pusey thought Hussey deserved a medal too.',
    'Secondo Pusey anche Hussey meritava una medaglia.',
  );
  line(
    'card-defence',
    'Hussey said his machine was badly adjusted while he was away.',
    'Hussey disse che in sua assenza la macchina era regolata male.',
  );
  line(
    'card-later',
    'At another test Hussey fixed a similar problem, according to Thompson.',
    'Secondo Thompson, in un’altra prova Hussey risolse un problema simile.',
  );
  line(
    'card-clayton',
    'Clayton’s prize was for a machine that made tiles.',
    'Clayton fu premiato per una macchina che faceva tegole.',
  );
  line(
    'build',
    'Pick two more clues for my photo. The medal stays!',
    'Scegli altri due indizi per la foto. La medaglia resta!',
    'niko',
  );
  line('last', 'One more clue!', 'Manca un indizio!', 'niko');
  line('swap', 'Choose a clue on the wall to take down.', 'Scegli un indizio da togliere dalla parete.');
  line('replace', 'What goes in its place?', 'Che cosa metti al suo posto?');
  line(
    'predict',
    'Before I look, what do you think I’ll ask about?',
    'Prima che guardi, secondo te cosa chiederò?',
    'niko',
  );
  line(
    'compare',
    'What changed my mind? Try another swap, or save this front page.',
    'Cosa mi ha fatto cambiare idea? Fai un altro scambio o salva la prima pagina.',
    'niko',
  );
  line('ask-clog', 'What made it jam?', 'Perché si è bloccata?', 'niko');
  line(
    'ask-defence',
    'If Hussey was away, what did the workers see?',
    'Se Hussey era assente, cosa vide chi era alla guida?',
    'niko',
  );
  line(
    'ask-later',
    'Could it work better on a different day?',
    'In un altro giorno poteva funzionare meglio?',
    'niko',
  );
  line(
    'ask-opinion',
    'Could a judge disagree with the result?',
    'Un giudice poteva essere in disaccordo con il risultato?',
    'niko',
  );
  line(
    'ask-clayton',
    'Wait, what’s a roof tile doing in a field?',
    'Un momento, che ci fa una tegola in un campo?',
    'niko',
  );
  // Sorted by initial. The tile is always identified independently of the reapers.
  line(
    'read-cdl',
    'Hussey blamed the setup for the jam. A later fix fits his story. What did the workers see?',
    'Hussey attribuì il blocco alla regolazione. Una riparazione successiva è un indizio a suo favore. Cosa videro i lavoratori?',
    'niko',
  );
  line(
    'read-cdo',
    'Hussey blamed a bad setup for the jam. Even so, Pusey thought his reaper deserved a medal.',
    'Hussey attribuì il blocco alla regolazione. Eppure Pusey pensava che la sua mietitrice meritasse una medaglia.',
    'niko',
  );
  line(
    'read-cdt',
    'Hussey blamed the setup for the jam. That other prize? Clayton got it for a tile machine!',
    'Hussey attribuì il blocco alla regolazione. E l’altro premio? Clayton lo vinse per una macchina per tegole!',
    'niko',
  );
  line(
    'read-clo',
    'A jam at the medal trial. A fix at a later test. Pusey thought Hussey deserved a medal too!',
    'Un blocco alla prova per la medaglia. Una riparazione in una prova successiva. Per Pusey anche Hussey meritava una medaglia!',
    'niko',
  );
  line(
    'read-clt',
    'Hussey’s reaper jammed. Later he fixed a similar problem. The other prize went to a tile machine!',
    'La mietitrice di Hussey si bloccò. Poi Hussey risolse un problema simile. L’altro premio andò a una macchina per tegole!',
    'niko',
  );
  line(
    'read-cot',
    'Hussey’s reaper jammed. Pusey wanted a medal for it. Clayton’s tile machine won a separate prize!',
    'La mietitrice di Hussey si bloccò. Pusey voleva premiarla. La macchina per tegole di Clayton vinse un premio a parte!',
    'niko',
  );
  line(
    'read-dlo',
    'A later repair backs up Hussey’s story about a bad setup. Pusey thought he deserved a medal.',
    'Una riparazione successiva sostiene il racconto di Hussey sulla regolazione sbagliata. Per Pusey meritava una medaglia.',
    'niko',
  );
  line(
    'read-dlt',
    'A later fix fits Hussey’s story about a bad setup. Clayton’s medal belongs in the tile display!',
    'Una riparazione successiva sostiene il racconto di Hussey sulla regolazione sbagliata. La medaglia di Clayton va tra le tegole!',
    'niko',
  );
  line(
    'read-dot',
    'Hussey blamed the setup. Pusey wanted him to get a medal. Clayton’s prize was for tiles!',
    'Hussey diede la colpa alla regolazione. Pusey voleva premiarlo. Il premio di Clayton era per le tegole!',
    'niko',
  );
  line(
    'read-lot',
    'Hussey fixed his reaper at a later test. Pusey wanted it to win too. That extra prize was for tiles!',
    'Hussey sistemò la mietitrice in una prova successiva. Pusey voleva premiarla. Quel premio in più era per le tegole!',
    'niko',
  );
  line('power-archivist', 'Stamp the date on the story.', 'Metti la data sulla storia.');
  line('power-investigator', 'Pin a field note.', 'Aggiungi una nota dal campo.');
  line('power-designer', 'Add a visitor’s voice.', 'Aggiungi la voce di una visitatrice.');
  line(
    'note-archivist',
    'Hussey signed his account in 1852, after the trials.',
    'Hussey firmò il suo racconto nel 1852, dopo le prove.',
    'niko',
  );
  line(
    'note-blade',
    'In our toy model, lowering the blade cut the stops from three to one.',
    'Nel nostro modellino, abbassando la lama i blocchi sono scesi da tre a uno.',
    'niko',
  );
  line(
    'note-crop',
    'In our toy model, drying the grain cut the stops from three to two.',
    'Nel nostro modellino, asciugando il grano i blocchi sono scesi da tre a due.',
    'niko',
  );
  line(
    'note-investigator',
    'A farmer tried the reaper for a week. Thompson told Pusey the farmer was happy with it.',
    'Un agricoltore provò la mietitrice per una settimana. Thompson riferì a Pusey che ne era soddisfatto.',
    'niko',
  );
  line(
    'note-designer',
    'Charlotte Brontë described the palace in a letter. Listen to the palace through her ears!',
    'Charlotte Brontë descrisse il palazzo in una lettera. Ascoltiamo le sue parole!',
    'niko',
  );
  line('swap-more', 'Swap again.', 'Fai un altro scambio.');
  line('seal', 'Save my front page.', 'Salva la prima pagina.');
  line(
    'saved',
    'Hot off the press! My medal photo has a whole new story.',
    'Fresca di stampa! La foto della medaglia ora racconta una storia tutta nuova.',
    'niko',
  );
  line('prints', 'Take a print home.', 'Porta a casa una stampa.');
  line('bonus', 'Try the school camera.', 'Prova la fotocamera a scuola.');
  line(
    'school',
    'One photo for the school paper. What will you put in the frame?',
    'Una foto per il giornale della scuola. Cosa metti nell’inquadratura?',
    'niko',
  );
  line('cup', 'The trophy.', 'La coppa.');
  line('team', 'The team.', 'La squadra.');
  line('see-cup', 'I can see the prize! Who earned it?', 'Vedo il premio! Chi l’ha vinto?', 'niko');
  line('see-team', 'I can see the teammates! What did they win?', 'Vedo la squadra! Cosa ha vinto?', 'niko');
  line(
    'print-home',
    'Each stamp gives you a print token. Pick a picture to keep.',
    'Ogni timbro ti dà un gettone. Scegli una stampa da conservare.',
  );
  line('map', 'Back to the map.', 'Torna alla mappa.');
})();
