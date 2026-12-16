/* Every angle is a modern editorial decision. All four keep the same jury verdict. */
(() => {
  'use strict';
  const T = window.Trail,
    { line } = T;
  line(
    'photo-game',
    'Try the photo hunt! Can you spot who’s missing?',
    'Prova la caccia alla foto! Riesci a capire chi manca?',
    'niko',
  );
  line(
    'editor-choose',
    'You’re the editor! What should our readers notice first?',
    'Decidi tu! Che cosa devono notare per prima cosa i lettori?',
    'niko',
  );
  line(
    'angle-winner',
    'The winner. Who took home the medal?',
    'Il vincitore. Chi portò a casa la medaglia?',
    'niko',
  );
  line(
    'angle-inventor',
    'The inventor. Could Hussey explain the jam?',
    'L’inventore. Hussey riuscì a spiegare il blocco?',
    'niko',
  );
  line(
    'angle-workers',
    'The workers. Who actually drove the reaper?',
    'I lavoratori. Chi guidava la mietitrice?',
    'niko',
  );
  line(
    'angle-history',
    'The historian. Did the judges agree?',
    'Lo storico. I giudici erano tutti d’accordo?',
    'niko',
  );
  line(
    'final-winner',
    'McCormick won the medal. The judges tested whether each machine was good enough. They never crowned a world champion!',
    'McCormick vinse la medaglia. I giudici verificarono se ogni macchina fosse abbastanza buona. Non proclamarono un campione del mondo!',
    'niko',
  );
  line(
    'final-inventor',
    'Hussey blamed the setup. He fixed a similar problem later. That’s a clue, but the first jam is still a mystery.',
    'Per Hussey la macchina era regolata male. In seguito risolse un problema simile. È un indizio, ma il primo blocco resta un mistero.',
    'niko',
  );
  line(
    'final-workers',
    'I can see a driver in this print. But what would the people at the trial say? We still need their story.',
    'Vedo un uomo alla guida in questa stampa. Ma che cosa direbbero i lavoratori della prova? Ci manca il loro racconto.',
    'niko',
  );
  line(
    'final-history',
    'One page, two voices. The jury gave McCormick a medal. Pusey thought Hussey deserved one, too.',
    'Una pagina, due voci. La giuria premiò McCormick. Secondo Pusey anche Hussey meritava una medaglia.',
    'niko',
  );
  line(
    'editor-why',
    'What made you choose this story? Save your own words beside the source.',
    'Perché hai scelto questa storia? Salva le tue parole accanto alla fonte.',
    'mira',
  );
  line(
    'editor-record',
    'Open your collection to see how you made the story.',
    'Apri la tua raccolta per scoprire come hai creato la storia.',
    'mira',
  );
  line(
    'editor-credits',
    'I’m a fictional reporter. My job is to find clues. You can check my story against the scanned pages in your album.',
    'Sono un giornalista di fantasia. Cerco gli indizi. Puoi controllare la mia storia sulle pagine digitalizzate del tuo album.',
    'niko',
  );
  line('editor-change', 'Choose another point of view.', 'Scegli un altro punto di vista.', 'mira');
  line('editor-next', 'Read your very own newspaper!', 'Leggi il tuo giornale!', 'niko');
  const ids = ['winner', 'inventor', 'workers', 'history'];
  const themes = (t) => ({
    winner: {
      label: t('The winner', 'Il vincitore'),
      title: window.Trail.ui("One medal, two different jobs"),
      icon: 'medal',
      page: 'farm',
      id: 'S3-p232',
      image: 'art/mccormick.webp',
      credit: t('Cyrus McCormick · Portrait', 'Cyrus McCormick · Ritratto'),
      color: '#ffcb4d',
      sound: 'laurel',
    },
    inventor: {
      label: t('The inventor', 'L’inventore'),
      title: window.Trail.ui("Why did Hussey’s reaper jam?"),
      icon: 'later',
      page: 'defence',
      id: 'S5-p48',
      image: '../hussey-room/assets/source-portrait.webp',
      credit: t('Obed Hussey · Portrait', 'Obed Hussey · Ritratto'),
      color: '#ffc486',
      sound: 'clockwork',
    },
    workers: {
      label: t('The workers', 'I lavoratori'),
      title: window.Trail.ui("Who worked at the trial?"),
      icon: 'clog',
      page: 'harvest',
      id: 'S9',
      image: 'art/history/field-1900-1912.jpg',
      credit: 'Yorkshire Museum · YORYM S79 · 1900–1912',
      color: '#9ce3ce',
      sound: 'wind',
    },
    history: {
      label: t('The historian', 'Lo storico'),
      title: t('A judge speaks up', 'Un giudice prende la parola'),
      icon: 'opinion',
      page: 'opinion',
      id: 'S3-p232',
      image: 'art/pusey.webp',
      credit: t('Philip Pusey · Portrait', 'Philip Pusey · Ritratto'),
      color: '#aedcf3',
      sound: 'scribe',
    },
  });
  const angleOf = (r) =>
    ids.includes(r.angle)
      ? r.angle
      : { defence: 'inventor', later: 'inventor', clog: 'workers', opinion: 'history', clayton: 'winner' }[
          r.added
        ] || 'history';
  // A pair of editorial choices may point to the same facts, but never to facts
  // that left the page. These rules also drive the story picker and exports.
  const requires = { winner:['farm'], inventor:['clog','defence'], workers:['harvest'], history:['opinion'] };
  const missing = (angle, cards) => requires[angle].filter(k => !cards.includes(k));
  const finalKey = r => {
    const angle = angleOf(r);
    const cards = r.cards || [];
    if (!cards.includes('medal') || missing(angle,cards).length) return 'card-medal';
    if (angle === 'workers') return ['machine','driver','group'].includes(r.photo) ? 'paper-' + r.photo : 'card-harvest';
    if (angle === 'winner') return 'paper-farm';
    if (angle === 'inventor') return cards.includes('later') ? 'paper-repair' : 'paper-defence';
    return 'paper-history';
  };
  const theme = (r,t) => {
    const ed = themes(t)[angleOf(r)];
    if (r.cards && missing(angleOf(r),r.cards).length) return {...ed,title:window.Trail.ui("What the medal tells us"),page:'medal'};
    if (angleOf(r)==='inventor' && r.cards?.includes('later')) ed.title=window.Trail.ui("A later repair offers a clue");
    return ed;
  };
  const stamp = ({ icon }, label = '') => `<img src="art/prop-${icon}.webp" alt="${label}">`;
  function choices(ctx, selected) {
    const { t, run, state } = ctx,
      details = themes(t);
    return `<div class="edition-picks">${ids
      .map(
        (
          id,
        ) => `<button data-edition="${id}" data-voice="angle-${id}" style="--wash:${details[id].color}" aria-pressed="${selected === id}">
        ${stamp(details[id])}<span>${details[id].label}<small>${missing(id,state.cards).length ? ctx.icon('swap')+(" "+window.Trail.ui("Make room")) : ctx.icon('check')+(" "+window.Trail.ui("Ready"))}</small></span>${run.editions?.[id] ? '<i>★</i>' : ''}</button>`,
      )
      .join('')}</div>`;
  }
  const clipped = (item) =>
    item.crop
      ? `<svg role="img" aria-label="${item.title}" viewBox="${item.crop.join(' ')}"><image width="${item.size[0]}" height="${item.size[1]}" href="${item.image}"/></svg>`
      : `<img alt="${item.title}" src="${item.image}">`;
  const set = (s) => Array.from(new Set(s));
  const frame=(key,t)=>{
    const photo=T.lensPhoto?.(key,t);
    return photo ? clipped({...photo,title:photo.label+' · '+photo.date}) : '';
  };
  T.editions = { ids, angleOf, theme, stamp, choices, frame, missing, finalKey };
  T.coda = (ctx) => {
    const { root, run, t, icon, text, go, say, sfx, celebrate } = ctx,
      result = run.done.wall,
      angle = angleOf(result),
      ed = theme(result, t),
      source = T.records(ctx)[ed.page];
    root.innerHTML = `<section class="editor-scene ed-${angle}" style="--wash:${ed.color}">
      <div class="ed-stage"><div class="ed-subject">${angle === 'workers' ? frame(result.photo,t) : `<img alt="" src="${ed.image}">`}<b>${ed.credit}</b></div>
        <div class="ed-cut">${clipped(source)}</div><div class="ed-seal">${stamp(ed)}</div>
      </div>
      <div class="ed-result"><strong>${t('The end', 'Fine')} · ${ed.label}</strong><h2>${ed.title}</h2>
      <p>${text(finalKey(result))}</p>
      <section class="heritage-rule"><strong>${t('Digital heritage','Patrimonio digitale')}</strong>
      <span>${text('sources-rule')}</span></section>
      <div class="actions"><button id="edition-source" class="secondary">${icon('book')} ${t('Source', 'Fonte')}</button>
      <button id="edition-front" data-voice="editor-next" class="primary">${t('My newspaper', 'Il mio giornale')} ${icon('arrow')}</button></div></div></section>
      <footer class="edition-team">
        ${T.creators ? `<strong>${t('Created by', 'Un gioco di')}</strong><div>${T.creators.names}</div>` : '<strong>Digital Heritage</strong>'}
        <button id="edition-creators" aria-haspopup="dialog">
          ${T.creators ? icon('person') + t('Meet the team', 'Il team') : icon('book') + t('Behind the game', 'Dietro il gioco')}
        </button>
      </footer>`;
    root.querySelector('#edition-creators').onclick = event => T.openCredits(event.currentTarget);
    root.querySelector('#edition-front').onclick = () => {
      go('front');
      celebrate();
    };
    root.querySelector('#edition-source').onclick = () => go('album', ed.page);
    sfx(ed.sound);
    say([finalKey(result), 'editor-next']);
  };
  // Capture a snapshot. Later changes to the field, album or camera cannot change past editions.
  T.snapshot = (run, role, record) => {
    const date = new Date();
    return {
      ...record,
      role,
      printed: [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
      ].join('-'),
      jury: record.jury || run.done.jury?.lead,
      photo: record.photo || run.rooms.lens?.kept || null,
      noteText: record.noteText || '',
      serial: (run.issueNo = (run.issueNo || 0) + 1),
    };
  };
  T.recordData = (ctx, r) => {
    const { t, lang, text } = ctx,
      ed = theme(r, t),
      angle = angleOf(r),
      list = T.records(ctx);
    const photo = T.lensPhoto?.(r.photo, t);
    const catalogue = {
      medal: 'S3-p232',
      clog: 'S3-p232',
      defence: 'S5-p48',
      opinion: 'S3-p232',
      later: 'S3-p232',
      clayton: 'S3-p242',
      farm: 'S3-p232',
      tilt: 'S5-p48',
      harvest: 'S9-jpg',
      bronte: 'S6-p425',
      signature: 'S5-p49',
      fieldPrint: 'X5-jpg',
    };
    const references = set(
      [
        ed.page,
        'medal',
        ...r.cards,
        r.removed,
        r.jury,
        ...(r.note === 'note-field' ? ['tilt'] : []),
        ...(photo ? ['harvest'] : []),
        ...(r.note === 'note-designer' ? ['bronte'] : r.note === 'note-archivist' ? ['signature'] : []),
      ].filter((k) => list[k]),
    );
    const rid =
      'BTM-' + (r.role || ctx.role) + '-' + (r.printed || 'legacy') + '-' + (r.serial || 0) + '-' + angle;
    return {
      identifier: rid,
      title: ed.title,
      language: lang,
      recordCreated: r.printed || null,
      recordType: 'Visitor interpretation · Beyond the Medal',
      angle,
      source: references.map((k) => ({
        key: k,
        catalogueId: catalogue[k],
        citation: list[k].citation,
        reference: list[k].url,
        file: list[k].image,
        detailPixels: list[k].crop || null,
      })),
      evidence: {
        award: text('card-medal'),
        onThePage: r.cards.map(key=>({key, text:text('card-'+key)})),
      },
      decisions: {
        role: r.role || ctx.role,
        firstLead: r.jury || null,
        displayBefore: r.before,
        displayAfter: r.cards,
        removed: r.removed,
        added: r.added,
        swaps: r.swaps,
        before: r.before ? text(T.caption(r.before)) : null,
        after: text(r.caption),
        question: text('ask-' + r.added),
        selectedReading: text(finalKey(r)),
        roleNote: r.note ? text(r.note) : null,
        visitorNote: r.noteText || '',
      },
      photograph: photo
        ? {
            identifier: 'S9',
            title: photo.label,
            date: photo.date,
            museum: photo.ref,
            url: photo.url,
            originalSize: photo.size,
            cropXYWH: photo.crop,
            question: photo.question,
          }
        : null,
      method:
        window.Trail.ui("A visitor chose evidence and an editorial angle. The game pairs the clues with authored interpretations. The letters and dialogue are fictional."),
    };
  };
  T.record = (ctx) => {
    const { root, run, state: s, t, icon, say, back, save, sfx, text, go, onLeave } = ctx,
      $ = (q) => root.querySelector(q);
    const saved = run.editions || {},
      latest = run.done.wall,
      current = angleOf(latest);
    const available = { ...saved, [current]: latest },
      id = available[s.select] ? s.select : current;
    const r = available[id],
      ed = theme(r, t),
      data = T.recordData(ctx, r),
      proof = T.records(ctx)[ed.page],
      photo = T.lensPhoto?.(r.photo, t);
    root.innerHTML = `<section class="collection-case paper" style="--wash:${ed.color}">
      <header><button class="secondary" id="return-front">${icon('arrow')} ${t('Back', 'Indietro')}</button>
      <h2>${t('My editions', 'Le mie edizioni')} · ${Object.keys(available).length}/4</h2></header>
      <div class="editions-row">${ids.map((k) => `<button data-kept="${k}" aria-pressed="${k === id}" ${!available[k] ? 'disabled' : ''}>${stamp(themes(t)[k])} <b>${themes(t)[k].label}</b></button>`).join('')}</div>
      <div class="ed-desk">
        <article class="ed-original">
          <h3>${t('My source', 'La mia fonte')}</h3>
          <button data-item="${ed.page}" class="ed-scan">${clipped(proof)}<b>${icon('search')} ${t('Inspect', 'Esamina')}</b></button>
          <p>${proof.citation}</p>
          ${photo ? `<button data-item="harvest" class="ed-photo">${clipped({ ...photo, title: photo.label })}<span>${photo.label} · <bdi dir="ltr">${photo.date}</bdi><br><bdi dir="ltr">${photo.ref}</bdi></span></button>` : ''}
          ${run.rooms.lens?.kept && r.photo !== run.rooms.lens.kept ? `<button class="ed-attach">${icon('photo')} ${t('Add my new frame', 'Aggiungi la nuova foto')}</button>` : ''}
          <small>${data.source[0].catalogueId} · ${t('My record', 'La mia scheda')} · ${r.printed || '—'}</small>
        </article>
        <article class="ed-explain">
          <h3>${ed.title}</h3>
          <p>${text(finalKey(r))}</p>
          <button class="secondary" id="edit-copy">${icon('swap')} ${window.Trail.ui("Edit this edition")}</button>
          <div class="ed-history">${r.removed ? T.wallArt(r.removed,r.photo,t)+icon('arrow') : ''} ${T.wallArt(r.added,r.photo,t)} <b>${data.decisions.question}</b></div>
          <label for="visitor-note">${t('Why did you pick this story?', 'Perché hai scelto questa storia?')}</label>
          <textarea id="visitor-note" rows="2" maxlength="160" placeholder="${t('Optional · Leave out names', 'Facoltativo · Senza nomi')}"></textarea>
          <small id="editor-status" aria-live="polite">${t('Your words stay here and in the files you save.', 'Il testo resta qui e nei file che salvi.')}</small>
        </article>
      </div>
      <div class="actions"><button id="editor-info" class="secondary" data-voice="editor-credits">${icon('ear')} ${t('Who is Niko?', 'Chi è Niko?')}</button>
        <a id="editor-save" class="primary" download="${data.identifier}-${ctx.lang}.json">${icon('book')} ${t('Save record', 'Salva scheda')}</a></div>
        <p id="ed-disclosure" hidden>${text('editor-credits')}</p>
      <small>${t('Choose a different headline to collect another edition. You keep the latest copy of each.', 'Scegli un altro titolo per raccogliere un’altra edizione. Resta l’ultima copia di ciascuna.')}</small>
    </section>`;
    let url;
    function download() {
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(
        new Blob([JSON.stringify(T.recordData(ctx, r), null, 2)], { type: 'application/json' }),
      );
      $('#editor-save').href = url;
    }
    download();
    onLeave(() => URL.revokeObjectURL(url));
    $('#return-front').onclick = back;
    $('#edit-copy').onclick = () => {
      run.rooms.wall = T.editDraft(r);
      save();
      go('wall');
    };
    if ($('.ed-attach'))
      $('.ed-attach').onclick = () => {
        r.photo = run.rooms.lens.kept;
        if (id === current && run.editions?.[id]) run.editions[id].photo = r.photo;
        save();
        sfx('camera');
        go('record');
      };
    $('#visitor-note').value = r.noteText || '';
    $('#visitor-note').oninput = (e) => {
      r.noteText = e.target.value;
      if (id === current && run.editions?.[id]) run.editions[id].noteText = r.noteText;
      save();
      download();
      $('#editor-status').textContent = t(
        'Kept with this edition on this device.',
        'Salvato con questa edizione sul dispositivo.',
      );
    };
    $('#editor-info').onclick = () => {
      $('#ed-disclosure').hidden = false;
      say('editor-credits');
    };
    root.querySelectorAll('[data-kept]').forEach(
      (b) =>
        (b.onclick = () => {
          s.select = b.dataset.kept;
          sfx('paper');
          go('record');
        }),
    );
    root.querySelectorAll('[data-item]').forEach((b) => (b.onclick = () => go('album', b.dataset.item)));
    say([finalKey(r), 'editor-why']);
  };
})();
