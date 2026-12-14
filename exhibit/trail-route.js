/* A compositor's desk. The sentences are modern summaries, separate from the
   extracts that the player can listen to or open in the source album. */
(() => {
  'use strict';
  const T = window.Trail;
  const motion = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shuffle = values => {
    const order = values.slice();
    for (let k = order.length - 1; k > 0; --k) {
      const j = Math.floor(Math.random() * (k + 1));
      [order[k], order[j]] = [order[j], order[k]];
    }
    if (order.every((v,i) => v === values[i])) order.push(order.shift());
    return order;
  };
  // The slot IDs stay in the same order, even when the language is changed
  // mid-puzzle. The fixed text around them is authored for each language.
  const sentences = {
    zh: {
      dates: ['哈西在自述上','，那是','年。这本书再次','时，已是','年。'],
      opinion: ['评委会把奖牌颁给了','。','认为','也该获奖。'],
      later: ['','告诉','，','在后来的试验中修好了机器。'],
    },
    tr: {
      dates: ['Hussey’nin metnini ', ' yıl ', '. Bu nüshanın ', ' yıl ', '.'],
      opinion: ['Jüri ', '’e madalya verdi. ', ', ', '’nin de madalyayı hak ettiğini düşündü.'],
      later: ['', ', ', '’ye ', '’nin sonraki denemede makineyi onardığını söyledi.'],
    },
    fa: {
      dates: ['تاریخ ', ' بیانیهٔ هاسی ', ' است. تاریخ ', ' این نسخه ', ' است.'],
      opinion: ['داوران به ', ' مدال دادند. ', ' فکر می‌کرد ', ' هم شایستهٔ مدال بود.'],
      later: ['', ' به ', ' گفت که ', ' در آزمایش بعدی دستگاه را تعمیر کرد.'],
    },
    fr: {
      dates: ['Hussey ', ' son récit en ', '. Cet exemplaire a été ', ' en ', '.'],
      opinion: ['Le jury a décerné une médaille à ', '. ', ' pensait que ', ' en méritait une aussi.'],
      later: ['', ' a dit à ', ' que ', ' avait réparé la machine lors d’un autre essai.'],
    },
    de: {
      dates: ['Hussey ', ' seinen Bericht im Jahr ', '. Man ', ' dieses Exemplar im Jahr ', '.'],
      opinion: ['Die Jury verlieh ', ' eine Medaille. ', ' fand, auch ', ' hätte eine verdient.'],
      later: ['', ' berichtete ', ', dass ', ' die Maschine bei einem späteren Test reparierte.'],
    },
    es: {
      dates: ['Hussey ', ' su relato en ', '. Este ejemplar se ', ' en ', '.'],
      opinion: ['El jurado dio una medalla a ', '. ', ' pensaba que ', ' también merecía una.'],
      later: ['', ' le contó a ', ' que ', ' arregló la máquina en otra prueba.'],
    },
    nl: {
      dates: ['Hussey ', ' zijn verslag in ', '. Men ', ' dit exemplaar in ', '.'],
      opinion: ['De jury gaf ', ' een medaille. ', ' vond dat ', ' er ook een verdiende.'],
      later: ['', ' vertelde ', ' dat ', ' de machine bij een latere proef repareerde.'],
    },
  };
  T.typeset = ({root, state, lang, t, text, say, sfx, finish, icon, go, save}) => {
    const task = state.composing, kind = task.data.lead || 'dates';
    const layouts = {
      dates: {
        parts: t(['Hussey ', ' his account in ', '. This copy was ', ' in ', '.'],
          ['Hussey ', ' il suo racconto nel ', '. Questa copia fu ', ' nel ', '.']),
        words: [['signed', t('signed','firmò')], ['1852','1852'], ['printed',t('printed','stampata')], ['1897','1897']],
        source: [['signature',t('Signature','Firma')],['reprint',t('Book cover','Frontespizio')]],
        voices: ['hussey'],
        label: t('Two dates, one story', 'Due date, una storia'),
      },
      opinion: {
        parts: t(['The jury awarded ', ' a medal. ', ' thought ', ' deserved one too.'],
          ['La giuria assegnò una medaglia a ', '. ', ' pensava che anche ', ' la meritasse.']),
        words: [['mccormick','McCormick'],['pusey','Pusey'],['hussey','Hussey']],
        source: [['medal',t('Decision','Verdetto')], ['opinion',t('Opinion','Parere')]],
        voices: ['pusey','hussey'],
        label: t('The medal and the judge','La medaglia e il giudice'),
      },
      later: {
        parts: t(['', ' told ', ' that ', ' fixed the machine at a later test.'],
          ['', ' raccontò a ', ' che ', ' sistemò la macchina in una prova successiva.']),
        words: [['thompson','Thompson'],['pusey','Pusey'],['hussey','Hussey']],
        source: [['later',t('Later test','Altra prova')], ['defence',t('First trial','Prima prova')]],
        voices: ['pusey','hussey'],
        label: t('Who told whom?', 'Chi lo disse a chi?'),
      },
    };
    const puzzle = layouts[kind], values = puzzle.words.map(([id]) => id), words = Object.fromEntries(puzzle.words);
    if (sentences[lang]) puzzle.parts = sentences[lang][kind];
    if (lang === 'zh') Object.assign(words, {mccormick:'麦考密克', pusey:'皮尤西', hussey:'哈西', thompson:'汤普森'});
    if (lang === 'fa') Object.assign(words, {
      1852:'۱۸۵۲', 1897:'۱۸۹۷', mccormick:'مک‌کورمیک', pusey:'پیوزی', hussey:'هاسی', thompson:'تامپسون',
    });
    const $ = sel => root.querySelector(sel);
    if (!task.order) {
      task.order = shuffle(values);
      task.tiles = values.map(() => null);
      task.locked = values.map(() => false);
      task.slot = 0;
      save();
    }
    const portraits = {
      hussey:['../hussey-room/assets/source-portrait.webp','Hussey',t('My machine','La mia macchina'),'p. 48'],
      pusey:['art/pusey.webp','Pusey',t('Two reapers','Due mietitrici'),'p. 232'],
      mccormick:['art/mccormick.webp','McCormick',t('My first attempts','I primi tentativi'),'p. 231']
    };
    root.innerHTML = `<section class="press-desk" data-puzzle="${kind}">
      <header><span>${icon('quill')} ${t('Museum Times','Giornale del museo')}</span><h2>${puzzle.label}</h2>
      <p>${t('Tap the pieces in order. Tap a word to move it.','Tocca i pezzi in ordine. Tocca una parola per spostarla.')}</p></header>
      <div class="type-paper"><div id="type-line"></div>
        <div class="type-tools"><span id="type-status" role="status"></span>
          <button type="button" id="type-help">${icon('lamp')} ${t('Hint', 'Aiuto')}</button>
        </div></div>
      <div class="type-case">${task.order.map(id => `<button data-type="${id}">${words[id]}</button>`).join('')}
        <button id="type-print" class="primary">${icon('check')}${text('tiles-print')}</button></div>
      <aside class="type-voices">
        <div><strong>${t('Check the pages','Controlla le pagine')}</strong><div>${puzzle.source.map(([id,desc]) =>
          `<button data-paper="${id}">${icon('book')}${desc}</button>`).join('')}</div></div>
        <div><strong>${t('Hear a modern reading','Ascolta una lettura tradotta')}</strong><div>${puzzle.voices.map(id => {
          const [image, name, about, page] = portraits[id];
          return `<button data-reading="${id}" data-voice="witness-${id}"><img src="${image}" alt=""><span>${name} <small>${about} · ${page}</small></span>${icon('speak')}</button>`;
        }).join('')}</div></div>
      </aside>
    </section>`;
    const next = () => task.tiles.indexOf(null);
    const update = (announcement = '', highlight = -1) => {
      $('#type-line').innerHTML = puzzle.parts.map((phrase,i) => {
        if (i === values.length) return phrase;
        const placed = task.tiles[i], focus = i === task.slot;
        if (kind === 'dates' && i === 2) phrase = phrase.replace('. ', '. <br class="type-break">');
        return phrase + `<button data-gap="${i}" aria-label="${t('Space', 'Spazio')} ${i+1} · ${words[placed] || t('Empty','Vuoto')}"
          aria-pressed="${focus}" ${task.locked[i]?'disabled':''} class="${placed ? 'placed' : ''} ${highlight===i?'landed':''}">
          ${task.locked[i] ? icon('check') : ''}${words[placed] || i+1}</button>`;
      }).join('');
      for (const piece of root.querySelectorAll('[data-type]')) piece.disabled = task.tiles.includes(piece.dataset.type);
      for (const slot of root.querySelectorAll('[data-gap]')) slot.onclick = () => {
        const i = Number(slot.dataset.gap);
        task.tiles[i] = null;
        task.slot = i;
        update();
        $('#type-line [data-gap="'+i+'"]').focus({preventScroll:true});
      };
      $('#type-print').disabled = next() !== -1;
      $('#type-help').disabled = task.locked.every(Boolean);
      $('#type-status').textContent = announcement || (next() !== -1
        ? text('tiles-'+kind) : t('Ready? Try the press!', 'Ci siamo? Prova a stampare!'));
      save();
    };
    for (const btn of root.querySelectorAll('[data-type]')) btn.onclick = () => {
      if (task.slot < 0 || task.tiles[task.slot] || task.tiles.includes(btn.dataset.type)) return;
      const i = task.slot;
      task.tiles[i] = btn.dataset.type;
      task.slot = next();
      sfx('click');
      update('',i);
      if (next() < 0) $('#type-print').focus({preventScroll:true});
    };
    for (const btn of root.querySelectorAll('[data-paper]')) btn.onclick = () => go('album',btn.dataset.paper);
    for (const btn of root.querySelectorAll('[data-reading]')) btn.onclick = () => say('witness-'+btn.dataset.reading);
    $('#type-help').onclick = () => {
      const i = values.findIndex((v,j) => task.tiles[j] !== v);
      if (i < 0) {
        $('#type-print').focus();
        return;
      }
      const wrong = task.tiles.indexOf(values[i]);
      if (wrong !== -1) task.tiles[wrong] = null;
      task.tiles[i] = values[i];
      task.locked[i] = true;
      task.slot = next();
      update(t('One piece in place!', 'Un pezzo al suo posto!'),i);
      sfx('spark');
      say(task.slot < 0 ? 'tiles-print' : 'tiles-help');
    };
    $('#type-print').onclick = () => {
      if (next() !== -1) return;
      task.locked = values.map((v,i) => task.tiles[i] === v);
      if (task.locked.every(Boolean)) {
        sfx('paper');
        finish({...task.data, sentence:kind});
        return;
      }
      task.tiles = task.tiles.map((v,i) => task.locked[i] ? v : null);
      task.slot = next();
      update(t('Keep the green pieces. Try the gaps again!', 'Tieni i pezzi verdi. Riprova negli spazi vuoti!'));
      say('tiles-try');
      sfx('pop');
      $('#type-line').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
    };
    update();
    say(['press-tiles','tiles-'+kind,'voices-rule',...puzzle.voices.map(who=>'witness-'+who)]);
  };

  // Each room opens under a two-leaf paper shutter. Use compositor transforms,
  // never delay sound or wait for an animation before activating the next room.
  T.transition = ({root,view,departure,focus,cleanups,icon,composing}) => {
    if (!motion() || !root.animate || view === 'title') return;
    const ease = 'cubic-bezier(.18,.75,.22,1)';
    const zoomOut = view === 'map', film = view === 'film', travel = !!focus || composing;
    const d = travel ? 520 : zoomOut ? 480 : 285;
    const entry = zoomOut ? 'scale(1.055)' : film ? 'scale(.98)' : 'translate3d(0,12px,0)';
    root.animate([{opacity:travel ? .35 : .66,transform:entry},{opacity:1,transform:'none'}], {duration:d,easing:ease});
    if (zoomOut) {
      const pin = root.querySelector('.just-earned');
      if (pin) pin.animate([{transform:'scale(.64) rotate(-12deg)'},{transform:'scale(1.16) rotate(4deg)',offset:.7},
        {transform:'none'}],{duration:500,delay:125,easing:ease});
    }
    if (!travel || departure === 'album') return;
    const shutter = document.createElement('div');
    shutter.className = 'route-cut ' + (film ? 'route-cinema' : '');
    shutter.setAttribute('aria-hidden','true');
    const glyphs = {archive:'search',field:'wheat',lens:'photo',jury:'quill',wall:'gallery',film:'play'};
    shutter.innerHTML = '<i></i><i></i><span>'+icon(composing?'quill':glyphs[view] || 'book')+'</span>';
    document.body.append(shutter);
    const stamp = shutter.lastElementChild;
    const [x,y] = focus || [innerWidth/2,innerHeight/2];
    stamp.animate([
      {transform:`translate3d(${x-innerWidth/2}px,${y-innerHeight/2}px,0) scale(.8) rotate(-15deg)`},
      {transform:'scale(1.12) rotate(5deg)',offset:.45,opacity:1},
      {transform:'scale(.76)',opacity:0}
    ],{duration:430,easing:ease,fill:'forwards'});
    [...shutter.querySelectorAll('i')].forEach((leaf,i) => {
      const side = i ? 1 : -1;
      const move = n => film ? 'translateY('+side*n+'%)' : 'translateX('+side*n+'%)';
      leaf.animate([{transform:move(102)}, {transform:move(0),offset:.19},{transform:move(0),offset:.31},{transform:move(102)}],
        {duration:film?670:555,easing:'ease-in-out',fill:'both'});
    });
    const timer = setTimeout(()=>shutter.remove(),760);
    cleanups.push(()=>{clearTimeout(timer);shutter.remove();});
  };
})();
