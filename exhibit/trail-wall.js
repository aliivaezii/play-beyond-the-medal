/* Four displayed objects. The medal cannot be removed. The other three form
   an unordered caption key, while the newest clue prompts a specific question. */
(() => {
  'use strict';
  const T = window.Trail;
  const pool = ['clog', 'defence', 'later', 'opinion', 'clayton'];
  function caption(cards) {
    const code = cards
      .filter((k) => k !== 'medal')
      .map((k) => (k === 'clayton' ? 't' : k[0]))
      .sort()
      .join('');
    return 'read-' + code;
  }
  T.caption = caption;
  function cardArt(k) {
    return 'art/prop-' + k + '.webp';
  }
  function kit({ t, icon, text, root, go }) {
    const titles = {
      medal: t('Medal', 'Medaglia'),
      defence: t('Hussey', 'Hussey'),
      clog: t('Jam', 'Blocco'),
      opinion: t('Opinion', 'Parere'),
      clayton: t('Tile prize', 'Tegole'),
      later: t('Later fix', 'Rimedio'),
    };
    const art = (k) => `<img draggable="false" class="art-${k}" src="${cardArt(k)}" alt="">`;
    const clue = (k, action = '', style = '') => `<div class="clue ${style}">
      <button ${action ? 'data-' + action + '="' + k + '"' : 'data-record="' + k + '"'} data-voice="card-${k}" aria-label="${titles[k]} · ${text('card-' + k)}">
        ${art(k)}<span>${titles[k]}</span></button>
      ${action === 'slot' ? `<button class="record" data-record="${k}" aria-label="${t('Source', 'Fonte')} · ${titles[k]}">${icon('book')}</button>` : ''}
      </div>`;
    const records = () =>
      root
        .querySelectorAll('[data-record]')
        .forEach((b) => (b.onclick = () => go('album', b.dataset.record)));
    const action = (id, key, label, symbol, style = 'secondary') =>
      `<button id="${id}" class="${style}" data-voice="${key}">${icon(symbol)} ${label}</button>`;
    return { titles, art, clue, records, action };
  }
  T.wall = (ctx) => {
    const { root, role, state: s, t, save, say, sfx, finish, icon, text, run, go } = ctx;
    const { art, clue, records, action } = kit(ctx);
    const $ = (q) => root.querySelector(q);
    const lead = run.done.jury.lead;
    if (!s.cards || s.lead !== lead) {
      Object.assign(s, {
        lead,
        cards: ['medal', lead],
        before: null,
        slot: null,
        pending: null,
        compare: false,
        power: false,
        swaps: 0,
      });
      save();
    }
    const record = () =>
      role === 'archivist'
        ? 'signature'
        : role === 'designer'
          ? 'bronte'
          : run.done.field
            ? 'model'
            : 'farmer';
    const note = () =>
      role === 'investigator' && run.done.field ? 'note-' + run.done.field.variable : 'note-' + role;
    function draw(keys) {
      const full = s.cards.length === 4;
      const preview = s.cards.map((k) => (s.pending && k === s.slot ? s.pending : k));
      const shelf =
        preview
          .map((k, i) =>
            clue(
              k,
              i && full && !s.pending && !s.compare ? 'slot' : '',
              i === 0
                ? 'golden'
                : k === (s.pending || s.slot)
                  ? 'taken'
                  : s.compare && k === s.added
                    ? 'inserted'
                    : '',
            ),
          )
          .join('') + '<div class="empty-case">+</div>'.repeat(4 - s.cards.length);
      const spare = pool.filter((k) => !s.cards.includes(k));
      const phase = !full
        ? s.cards.length === 2
          ? 'build'
          : 'last'
        : s.pending
          ? 'predict'
          : s.compare
            ? 'compare'
            : s.slot
              ? 'replace'
              : 'swap';
      const page = caption(s.cards);
      const prompt = {
        build: t('Pick two clues', 'Scegli due indizi'),
        last: t('Pick one more', 'Ancora un indizio'),
        swap: t('Tap a clue to swap it', 'Tocca un indizio da cambiare'),
        replace: t('Pick a replacement', 'Scegli cosa mettere al suo posto'),
        predict: t('Which story will you tell?', 'Quale storia vuoi raccontare?'),
        compare: t('Spot the difference', 'Trova la differenza'),
      };
      let panel = '',
        voices = [];
      if (!full || (s.slot && !s.pending)) {
        panel = `<div class="tray">${spare.map((k) => clue(k, 'pick')).join('')}</div>`;
        voices = [phase, ...(phase === 'build' ? ['witness-mccormick'] : []), ...spare.map((k) => 'card-' + k)];
      } else if (s.pending) {
        panel = T.editions.choices(ctx, s.angle);
        voices = ['editor-choose', ...T.editions.ids.map((k) => 'angle-' + k)];
      } else if (!s.compare) {
        panel = `<div class="first-look"><img src="art/trail-pose-0.webp" alt="Niko">
          <div><small>${t('Niko’s draft', 'La bozza di Niko')}</small>
          <p>${text(page)}</p><b>${text('ask-' + s.cards[3])}</b></div></div>`;
        voices = [page, 'ask-' + s.cards[3], 'swap'];
      } else {
        const newPage = caption(s.cards),
          old = caption(s.before);
        const label = {
          archivist: t('Add date', 'Aggiungi data'),
          investigator: t('Field note', 'Nota dal campo'),
          designer: t('Add voice', 'Aggiungi voce'),
        };
        panel = `<div class="readings">
          <button data-read="${old}"><b>${art(s.removed)} ${t('Before', 'Prima')} ${icon('speak')}</b>${text(old)}</button>
          <button data-read="${newPage}"><b>${art(s.added)} ${t('Now', 'Adesso')} ${icon('speak')}</b>${text(newPage)}</button>
        </div><div class="feedback"><button id="switch-angle" aria-expanded="${!!s.choosing}" data-voice="editor-change">${icon('quill')} ${T.editions.theme(s, t).title} ${icon('swap')}</button> “${text('ask-' + s.added)}”</div>
        ${s.choosing ? T.editions.choices(ctx, s.angle) : ''}
        ${s.power ? `<button class="power-note" data-record="${record()}">${icon('book')} ${text(note())}</button>` : ''}
        <div class="actions wall-actions">
          ${action('again', 'swap-more', t('Swap again', 'Cambia ancora'), 'swap')}
          ${action('power', 'power-' + role, (s.power ? '✓ ' : '') + label[role], { archivist: 'quill', investigator: 'wheat', designer: 'ear' }[role])}
          ${action('seal', 'seal', t('Save story', 'Salva storia'), 'check', 'primary')}
        </div>`;
        voices = s.choosing
          ? ['editor-choose', ...T.editions.ids.map((k) => 'angle-' + k)]
          : [newPage, 'ask-' + s.added, 'compare', 'editor-change', 'swap-more', 'power-' + role, 'seal'];
      }
      root.innerHTML = `<section class="wall">
        <h2>${prompt[phase]}${s.slot ? `<button id="cancel" aria-label="${t('Cancel swap', 'Annulla scambio')}">${icon('close')}</button>` : ''}</h2>
        <div class="shelf">${shelf}</div>
        <div class="wall-caption">${icon('medal')} ${text('card-medal')}
        <button id="medal-voice" data-voice="witness-mccormick"><img src="art/mccormick.webp" alt="">
          ${icon('speak')} ${t('McCormick’s early attempts','I primi tentativi di McCormick')} · p. 231</button></div>
        ${panel}</section>`;
      records();
      $('#medal-voice').onclick = () => say('witness-mccormick');
      if ($('[data-record="model"]'))
        $('[data-record="model"]').onclick = () => {
          run.rooms.studio = { choice: 'field' };
          go('studio');
        };
      if ($('#cancel'))
        $('#cancel').onclick = () => {
          s.slot = null;
          s.pending = null;
          save();
          draw();
        };
      root.querySelectorAll('[data-slot]').forEach(
        (b) =>
          (b.onclick = () => {
            s.slot = b.dataset.slot;
            sfx('paper');
            save();
            draw();
          }),
      );
      root.querySelectorAll('[data-pick]').forEach(
        (b) =>
          (b.onclick = () => {
            const k = b.dataset.pick;
            if (!spare.includes(k)) return;
            if (!full) s.cards.push(k);
            else if (s.slot) s.pending = k;
            sfx(s.cards.length === 4 && !s.slot ? 'camera' : 'pop');
            save();
            draw(s.cards.length === 4 && !s.slot ? [] : ['card-' + k]);
          }),
      );
      root.querySelectorAll('[data-edition]').forEach(
        (b) =>
          (b.onclick = () => {
            s.angle = b.dataset.edition;
            if (s.compare && s.choosing) {
              s.choosing = false;
              save();
              draw();
              say('angle-' + s.angle);
              return;
            }
            if (!s.pending || !s.slot) return;
            s.before = s.cards.slice();
            s.removed = s.slot;
            s.added = s.pending;
            s.cards[s.cards.indexOf(s.slot)] = s.pending;
            s.pending = null;
            s.slot = null;
            s.compare = true;
            s.swaps++;
            sfx('camera');
            save();
            draw();
          }),
      );
      root.querySelectorAll('[data-read]').forEach((b) => (b.onclick = () => say(b.dataset.read)));
      if (s.compare) {
        $('#switch-angle').onclick = () => {
          s.choosing = !s.choosing;
          draw();
        };
        $('#again').onclick = () => {
          s.choosing = false;
          s.compare = false;
          s.slot = null;
          save();
          draw();
        };
        $('#power').onclick = () => {
          s.power = true;
          sfx('spark');
          save();
          draw();
          say([note(), ...(role === 'designer' ? ['heritage-bronte'] : [])]);
        };
        $('#seal').onclick = () => {
          if (!s.swaps || s.cards[0] !== 'medal' || new Set(s.cards).size !== 4) return;
          s.choosing = false;
          finish(
            T.snapshot(run, role, {
              cards: s.cards.slice(),
              caption: page,
              before: s.before.slice(),
              angle: T.editions.angleOf(s),
              added: s.added,
              removed: s.removed,
              swaps: s.swaps,
              note: s.power ? note() : '',
            }),
          );
        };
      }
      say([...(keys || []), ...voices]);
    }
    draw();
  };
  T.front = (ctx) => {
    const { root, run, t, text, go, say, save, icon } = ctx,
      { art, action, records, titles } = kit(ctx),
      result = run.done.wall,
      edition = T.editions.theme(result, t);
    root.innerHTML = `<section class="front paper">
      <small>${t('London · Great Exhibition', 'Londra · Grande Esposizione')} · 1851</small>
      <h2>${t('The Museum Times', 'Il giornale del museo')}</h2>
      <div class="headline"><img src="art/trail-pose-1.webp" alt="Niko"><div>
        <s>${t('Best reaper in the world!', 'La mietitrice migliore del mondo!')}</s>
        <h3><button id="my-ending" title="${t('Watch my ending', 'Guarda il mio finale')}">${edition.title} ${icon('play')}</button></h3>
        <b>${text('card-medal')}</b>
        <p>${text('final-' + T.editions.angleOf(result))}</p>
        <p>${text(result.caption)}</p>
        ${result.note ? `<p class="postnote">${text(result.note)}</p>` : ''}</div></div>
      <div class="front-swap"><div>${art(result.removed)} ${icon('arrow')} ${art(result.added)}</div><p><strong>${titles[result.removed]} → ${titles[result.added]}</strong> ${text('ask-' + result.added)}</p></div>
      <div class="front-cards">${result.cards.map((k) => `<button data-record="${k}" aria-label="${text('card-' + k)}">${art(k)}</button>`).join('')}
        <p>${t('Digital heritage keeps a picture with its story and its source. Tap a clue to check it.', 'Il patrimonio digitale conserva un’immagine con la sua storia e la sua fonte. Tocca un indizio per verificarlo.')}</p>
      </div>
      <div class="actions">
        ${action('my-collection', 'editor-record', t('My editions', 'Edizioni') + ' ' + Math.max(1, Object.keys(run.editions || {}).length) + '/4', 'book')}
        ${action('lens', 'photo-game', t('Photo hunt', 'Caccia alla foto'), 'photo')}
        ${run.finale ? action('replay-film', 'film-replay', t('Replay film', 'Rivedi il film'), 'play') :
          action('replay-film', 'map', t('Back to map', 'Torna alla mappa'), 'home')}
        ${action('return-wall', 'swap-more', t('Edit', 'Modifica'), 'swap')}
        ${action('bonus', 'bonus', t('School camera', 'Foto a scuola'), 'school')}
        ${action('prints', 'prints', t('Print story', 'Stampa storia'), 'photo', 'primary')}
      </div>
      <small>${t('Saved on this device only', 'Salvato solo su questo dispositivo')}</small></section>`;
    records();
    const reporter = root.querySelector('.headline img');
    if (reporter.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reporter.src = 'art/trail-pose-0.webp';
      const snap = setTimeout(() => {
        reporter.src = 'art/trail-pose-1.webp';
        ctx.sfx('camera');
        reporter.animate(
          [
            { transform: 'translateY(3%) rotate(-5deg)' },
            { transform: 'translateY(-7%) rotate(3deg)', filter: 'brightness(1.3)', offset: 0.3 },
            { transform: 'translateY(0) rotate(0)' },
          ],
          { duration: 570, easing: 'ease-out' },
        );
      }, 680);
      ctx.onLeave(() => clearTimeout(snap));
    }
    root.querySelector('#my-ending').onclick = () => go(run.finale ? 'coda' : 'map');
    if (!run.finale) root.querySelector('#my-ending').title = t('Find the cinema on the map','Trova il cinema sulla mappa');
    root.querySelector('#my-collection').onclick = () => {
      run.rooms.record = { select: T.editions.angleOf(result) };
      go('record');
    };
    root.querySelector('#lens').onclick = () => {
      run.rooms.record = { select: T.editions.angleOf(result) };
      go('lens', 'record');
    };
    root.querySelector('#replay-film').onclick = () => {
      if (!run.finale) return go('map');
      run.rooms.film = {};
      go('film');
    };
    root.querySelector('#bonus').onclick = () => go('school');
    root.querySelector('#return-wall').onclick = () => {
      run.rooms.wall.sealed = false;
      save();
      go('wall');
    };
    root.querySelector('#prints').onclick = () => {
      run.rooms.studio = { choice: 'wall' };
      go('studio');
    };
    say([
      'saved',
      'card-medal',
      result.caption,
      'film-ending',
      'ask-' + result.added,
      'film-click',
      'editor-record',
      'photo-game',
      ...(result.note ? [result.note] : []),
      ...(result.note === 'note-designer' ? ['heritage-bronte'] : []),
      run.finale ? 'film-replay' : 'map',
      'swap-more',
      'bonus',
      'prints',
    ]);
  };
  T.school = ({ root, say, state: s, t, text, sfx, icon, save, go }) => {
    const draw = () => {
      root.innerHTML = `<section class="school"><h2>${text('school')}</h2>
        <div class="viewfinder ${s.photo || ''}"><img src="art/school.webp" alt="${t('A cup beside a team photo', 'Una coppa accanto alla foto della squadra')}">
        <button data-photo="cup" data-voice="cup">${icon('trophy')} ${t('Trophy', 'Coppa')}</button>
        <button data-photo="team" data-voice="team">${icon('photo')} ${t('Team', 'Squadra')}</button></div>
        <h3>${s.photo ? text('see-' + s.photo) : ''}</h3>
        <button id="home-map" class="primary" data-voice="map">${icon('home')} ${t('Map', 'Mappa')}</button></section>`;
      root.querySelectorAll('[data-photo]').forEach(
        (b) =>
          (b.onclick = () => {
            s.photo = b.dataset.photo;
            save();
            sfx('camera');
            draw();
          }),
      );
      root.querySelector('#home-map').onclick = () => go('map');
      say(
        s.photo
          ? ['see-' + s.photo, s.photo === 'cup' ? 'team' : 'cup', 'map']
          : ['school', 'cup', 'team', 'map'],
      );
    };
    draw();
  };
})();
