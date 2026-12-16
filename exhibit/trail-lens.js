/* A crop changes who we see. Every frame refers to the same glass plate, YORYM S79. */
(() => {
  'use strict';
  const { line } = window.Trail;
  line(
    'lens-find',
    'I can only see the machine. Swipe the photo or tap the arrow. Who’s just outside the frame?',
    'Vedo solo la macchina. Scorri la foto o tocca la freccia. Chi è rimasto fuori?',
    'niko',
  );
  line(
    'lens-more',
    'One person by the horses! Can you find two more?',
    'Una persona accanto ai cavalli! Ne trovi altre due?',
    'niko',
  );
  line(
    'lens-found',
    'Three people! My little frame hid them all. Which view will you keep?',
    'Tre persone! La mia inquadratura le nascondeva tutte. Quale foto vuoi tenere?',
    'niko',
  );
  line(
    'lens-kept',
    'You kept the date and source with your picture. This harvest came long after the trials.',
    'Hai conservato la data e la fonte insieme alla foto. Questa mietitura avvenne molti anni dopo le prove.',
    'mira',
  );
  line(
    'lens-machine',
    'The people disappeared again! Who kept those wheels turning?',
    'Le persone sono sparite di nuovo! Chi faceva girare quelle ruote?',
    'niko',
  );
  line(
    'lens-driver',
    'What could the driver tell us about the horses?',
    'Cosa potrebbe raccontarci chi guidava i cavalli?',
    'niko',
  );
  line(
    'lens-group',
    'Three people in one photo. What would each of them tell us about that day?',
    'Tre persone in una foto. Cosa ci racconterebbe ciascuna di quel giorno?',
    'niko',
  );

  const ids = ['machine', 'driver', 'group'];
  // All three crops have a 3:2 aspect ratio. Keep source pixels for the print studio.
  const crops = [
    [538, 644, 321, 214],
    [545, 438, 627, 418],
    [153, 344, 1032, 688],
  ];
  const photo = 'art/history/field-1900-1912.jpg';
  const catalogue = 'Yorkshire Museum · YORYM S79';
  const date = '1900–1912';
  function lensPhoto(id, t) {
    const index = ids.indexOf(id);
    if (index < 0) return null;
    const voice = 'lens-' + id;
    const question = window.Trail.lines[voice];
    return {
      label: [t('Wheels', 'Ruote'), t('Driver', 'Conducente'), t('Everyone', 'Tutti')][index],
      question: t(question.en, question.it),
      voice,
      crop: crops[index],
      size: [1500, 1200],
      image: photo,
      url: 'https://commons.wikimedia.org/wiki/File:Following_the_reaper_YORYM-S79.jpg',
      ref: catalogue,
      date,
    };
  }
  window.Trail.lensPhoto = lensPhoto;

  // The image fills the window horizontally before scaling. Translation in CSS
  // uses percentages of that image's unscaled width and height, respectively.
  function framing([x, y, width]) {
    return `translate(${(-100 * x) / width}%, ${(-125 * y) / width}%) scale(${1500 / width})`;
  }
  window.Trail.lens = function (ctx) {
    const { state, root, t, say, icon, go, save, sfx, back, onLeave } = ctx;
    const inspect = window.Trail.pictureViewer(ctx);
    let index = Math.max(0, ids.indexOf(state.frame));
    const frames = ids.map((id) => lensPhoto(id, t));
    const descriptions = [
      t('Wheels and grain on a reaper.', 'Ruote e spighe su una mietitrice.'),
      t('One person with the horses.', 'Una persona con i cavalli.'),
      t('Two people riding and one following on foot.', 'Due persone a bordo e una che segue a piedi.'),
    ];
    const find = (selector) => root.querySelector(selector);
    root.innerHTML = `<section class="lens-room paper" aria-labelledby="lens-title">
      <header>
        <button type="button" class="secondary" id="lens-back">${icon('arrow')}${t('Back', 'Indietro')}</button>
        <h2 id="lens-title">${t('Who’s missing?', 'Chi manca?')}</h2>
        <button type="button" class="secondary" id="lens-source">${icon('book')}${t('Full photo', 'Foto intera')}</button>
      </header>
      <div class="lens-camera">
        <button type="button" id="lens-view" aria-describedby="lens-hint" aria-keyshortcuts="ArrowLeft ArrowRight">
          <img alt="" src="${photo}" draggable="false">
          <span class="lens-guides" aria-hidden="true"></span>
          <span class="lens-faces" aria-hidden="true"></span>
        </button>
        <button type="button" id="lens-zoom" aria-haspopup="dialog" aria-pressed="false"
          aria-label="${t('Enlarge this frame', 'Ingrandisci questa inquadratura')}">${icon('search')}</button>
        <div class="lens-credit"><strong>${date}</strong><span>${catalogue}</span></div>
      </div>
      <div class="lens-tools">
        <div class="lens-meter" aria-hidden="true">
          ${icon('person').repeat(3)}<b></b>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h3 id="lens-label"></h3>
          <p id="lens-hint"></p>
        </div>
        <div class="lens-strip" role="group" aria-label="${t('Frames', 'Inquadrature')}">
          ${frames
            .map(
              (frame, i) => `<button type="button" data-frame="${ids[i]}">
            <img src="${photo}" alt="" draggable="false" style="transform:${framing(frame.crop)}">
            <span aria-hidden="true">?</span><i aria-hidden="true">${icon('check')}</i></button>`,
            )
            .join('')}
        </div>
        <button type="button" class="primary" id="lens-action"></button>
      </div>
      <p class="lens-date">${t('A different harvest, long after the 1851 trials.', 'Un’altra mietitura, anni dopo le prove del 1851.')}</p>
    </section>`;
    const view = find('#lens-view');
    const image = find('#lens-view img');
    const action = find('#lens-action');
    const strip = [...root.querySelectorAll('.lens-strip button')];
    const currentKept = () => state.kept === ids[index];
    const advance = () => (index + 1) % ids.length;
    const previous = () => (index + ids.length - 1) % ids.length;

    function render(reveal = false, snapped = false) {
      const frame = frames[index];
      const kept = currentKept();
      const count = [0, 1, 3][index];
      const clue = state.found ? frame.voice : index ? 'lens-more' : 'case-lens-intro';
      image.style.transform = framing(frame.crop);
      view.setAttribute('aria-label', descriptions[index] + ' ' + (state.found
        ? t('Look closer', 'Guarda da vicino') : t('Next frame', 'Foto successiva')));
      view.classList.toggle('lens-explore', !!state.found);
      view.classList.toggle('lens-saved', snapped);
      find('.lens-meter b').textContent = count + ' / 3';
      root.querySelectorAll('.lens-meter .ico').forEach((el, i) => el.classList.toggle('in-shot', i < count));
      find('#lens-label').textContent = kept
        ? t('My photo', 'La mia foto') + ' · ' + frame.label
        : state.found
          ? t('Pick a frame', 'Scegli una foto')
          : index
            ? t('Find two more!', 'Trovane altre due!')
            : t('Find 3 people', 'Trova 3 persone');
      find('#lens-hint').textContent = state.found
        ? frame.question
        : t('Swipe the photo or tap the arrow.', 'Scorri la foto o tocca la freccia.');
      strip.forEach((button, i) => {
        const hidden = !state.found && i > index;
        const saved = state.kept === ids[i];
        button.disabled = !state.found && i > index + 1;
        button.setAttribute('aria-pressed', String(i === index));
        button.setAttribute(
          'aria-label',
          hidden
            ? t('Reveal frame ', 'Scopri la foto ') + (i + 1)
            : frames[i].label + (saved ? t(' · kept', ' · salvata') : ''),
        );
        button.querySelector('img').hidden = hidden;
        button.querySelector('span').hidden = !hidden;
        button.querySelector('i').hidden = !saved;
      });
      action.innerHTML = kept
        ? ctx.fromMap ? icon('home') + t('Map', 'Mappa') : icon('check') + t('Done', 'Fatto')
        : state.found
          ? icon('photo') + t('Keep this photo', 'Tieni questa foto')
          : t('Pull back', 'Allarga la vista') + icon('arrow');
      // Mark the heads only for a moment, then leave the photograph clear.
      const faces = find('.lens-faces');
      faces.replaceChildren();
      if (reveal && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const [left, top, width, height] = frame.crop;
        for (const [x, y] of [
          [796, 530],
          [480, 494],
          [380, 560],
        ].slice(0, count)) {
          const mark = document.createElement('i');
          mark.style.left = (100 * (x - left)) / width + '%';
          mark.style.top = (100 * (y - top)) / height + '%';
          faces.append(mark);
        }
      }
      if (snapped) say(['lens-kept', frame.voice]);
      else say(reveal && index === 2 ? 'case-lens-group' : clue);
    }

    function choose(next) {
      index = next;
      const reveal = !state.found;
      state.frame = ids[index];
      if (index === 2) state.found = true;
      save();
      sfx(reveal && state.found ? 'spark' : 'whoosh');
      render(reveal);
    }
    find('#lens-back').onclick = back;
    find('#lens-source').onclick = () => go('album', 'harvest');
    function inspectFrame(opener, event) {
      const { crop, image, size } = frames[index];
      inspect(opener, { title: date + ' · ' + catalogue, photoAlt: descriptions[index], image, size, crop }, view, event);
    }
    find('#lens-zoom').onclick = () => inspectFrame(find('#lens-zoom'));
    strip.forEach((button, i) => {
      button.onclick = () => choose(i);
    });
    action.onclick = () => {
      if (!state.found) return choose(advance());
      if (currentKept()) return back();
      const snap=ids[index];
      function keep(){
        state.kept=snap;state.dated=true;save();sfx('camera');render(false,true);
      }
      if(state.dated)return keep();
      const dlg=document.createElement('dialog');
      dlg.className='case-date';
      dlg.innerHTML=`<div class="stamp-top"><h2>${window.Trail.ui("Which caption fits?")}</h2><button id="leave-caption" aria-label="${window.Trail.ui("Close")}">×</button></div>
        <div class="stamp-image"><img src="${photo}" alt="${descriptions[index]}" style="transform:${framing(frames[index].crop)}"><span>${date}</span></div>
        <div class="actions"><button class="secondary" data-year="trial">${window.Trail.ui("1851 trial")}</button><button class="secondary" data-year="later">${window.Trail.ui("Later harvest")}</button></div>
        <p role="status" id="date-check">${catalogue}</p>`;
      root.append(dlg);dlg.showModal();sfx('camera');say('case-lens-trial');
      dlg.onclose=()=>dlg.remove();
      dlg.querySelector('#leave-caption').onclick=()=>dlg.close();
      dlg.querySelector('[data-year=trial]').onclick=()=>{
        sfx('jam');say('case-date-check');dlg.querySelector('#date-check').textContent=window.Trail.ui("1851 came before this photograph.");dlg.querySelector('.stamp-image span').classList.add('highlight-year')
      };
      dlg.querySelector('[data-year=later]').onclick=()=>{dlg.close();keep();say('case-date-right')};
    };
    function arrows(e) {
      if (e.altKey || e.ctrlKey || e.metaKey || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      choose(e.key === 'ArrowLeft' && state.found ? previous() : advance());
    }
    root.addEventListener('keydown', arrows);
    onLeave(() => root.removeEventListener('keydown', arrows));

    // Swipes always change frames. Taps uncover people first, then zoom into
    // the chosen point. The separate magnifier also works before the reveal.
    let drag;
    let swiped = false;
    view.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      drag = { start: e.clientX, id: e.pointerId };
      swiped = false;
      view.setPointerCapture(e.pointerId);
    };
    function direction(dx) {
      // Pull back with either hand. Once all frames are open, browse both ways.
      return dx > 0 && state.found ? previous() : advance();
    }
    view.onpointermove = (e) => {
      if (drag?.id !== e.pointerId) return;
      const dx = e.clientX - drag.start;
      if (Math.abs(dx) < 6) return;
      const progress = Math.min(1, Math.abs(dx) / (view.clientWidth * 0.4));
      const target = crops[direction(dx)];
      view.classList.add('lens-dragging');
      image.style.transform = framing(crops[index].map((n, i) => n + (target[i] - n) * progress));
    };
    view.onpointerup = view.onpointercancel = (e) => {
      if (drag?.id !== e.pointerId) return;
      const dx = e.clientX - drag.start;
      drag = null;
      view.classList.remove('lens-dragging');
      swiped = e.type === 'pointerup' && Math.abs(dx) > 24;
      if (swiped) choose(direction(dx));
      else image.style.transform = framing(crops[index]);
    };
    view.onclick = (e) => {
      if (!swiped || !e.detail) {
        if (state.found) inspectFrame(view, e);
        else choose(advance());
      }
      swiped = false;
    };
    render();
  };
})();
