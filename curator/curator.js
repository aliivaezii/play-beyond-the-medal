'use strict';
let caseIndex = -1;
function rememberEvidence(i, refs, observation, choice = '', art = refs[0]) {
  state.portfolio[i] = { refs: [...new Set(refs)], observation, choice, art };
  save();
}

// The gallery holds the same objects as the source catalogue, plus a visitor's own reading.
const studies = {
  0: {
    id: 'S5',
    pair: null,
    refs: ['S5', 'D1', 'D2'],
    title: 'Who explains the jam?',
    source: 'Obed Hussey · printed statement, p. 48',
    cards: [
      {
        ask: 'Which words show whether Hussey saw the trial himself?',
        choices: [
          [
            '“My machine was very improperly adjusted”',
            'This is his explanation. The end of the paragraph tells us where he was.',
            0.45,
            0.444,
            3.8,
          ],
          ['“myself not being in England”', '', 0.58, 0.505, 3.4],
          [
            '“in unripe wheat on a rainy day”',
            'He can report weather he learned about later. Find a line about his whereabouts.',
            0.55,
            0.427,
            3.6,
          ],
        ],
      },
      {
        ask: 'How should the museum introduce his account?',
        reading: 1,
        context:
          'Hussey blames the adjustment and describes the operators as “English laborers of the lower class”. Whose account of the work is missing?',
        choices: [
          ['The inventor’s defence, written without the workers’ side of the story', ''],
          [
            'An eyewitness diagnosis of how the machine failed',
            'He was away and had a stake in the outcome. How could a museum preserve his view without treating it as proof?',
          ],
        ],
      },
    ],
    result:
      'Hussey’s language reveals his view of class. The workers never speak on this page. His defence alone cannot establish what caused the jam.',
    invitation: 'Which detail would you put on display?',
    options: [
      [
        'S5',
        'His absence',
        '“myself not being in England” · p. 48',
        'Hussey was absent. Who told him what happened?',
      ],
      [
        'D1',
        'The date of his reply',
        '“Jan. 1, 1852.” · p. 49',
        'Hussey dated his reply after the trials. The copy on display came later.',
      ],
      [
        'S5',
        'The workers’ missing account',
        '“English laborers of the lower class” · p. 48',
        'Hussey describes the operators by class. What would they say about the adjustment?',
      ],
    ],
  },
  2: {
    id: 'S3',
    pair: 'J2',
    refs: ['S3', 'J2', 'H3'],
    title: 'Who gets the last word?',
    source: 'Pusey, p. 232 · Correspondent in Rodgers, p. 16',
    cards: [
      {
        ask: 'Find Pusey’s personal assessment of Hussey, separate from the award decision.',
        choices: [
          [
            '“not to decide which was the best implement”',
            'This is the jury’s rule. Look lower in the left column for Pusey speaking in his own name.',
            0.272,
            0.498,
            5,
          ],
          [
            '“as being the best Reaper”',
            'That phrase comes from the correspondent. Find Pusey’s assessment on the other page.',
            0.252,
            0.651,
            5.4,
            1,
          ],
          ['“my own individual opinion”', '', 0.265, 0.693, 5.75],
        ],
      },
      {
        ask: 'What can the title tell us about the reprint?',
        reading: 2,
        context:
          'The correspondent called both machines satisfactory in 1851. Pusey reported occasional clogging. In 1852 Rodgers reprinted the newspaper account in <i>American Superiority at the World’s Fair</i>.',
        choices: [
          [
            'The correspondent wrote the article to promote Rodgers’s book.',
            'The article came first. A later editor’s title cannot establish the writer’s motive.',
          ],
          ['Rodgers may have chosen the story because it celebrated an American winner.', ''],
        ],
      },
      {
        ask: 'Does “best for barley and oats” explain the medal?',
        reading: 1,
        context:
          '<span class="fieldSheet">S3 · p. 232, middle left' +
          spatialScan(
            'S3',
            '97 1057 620 96',
            'The second trial asked whether either or both machines were good enough for a Council Medal.',
          ) +
          'Same column, near the foot' +
          spatialScan(
            'S3',
            '97 1844 620 120',
            'Pusey favours McCormick for barley and oats left unbound, and Hussey for grain flattened by weather or growing on steep ridges.',
          ) +
          '</span>',
        choices: [
          ['No. Pusey recommends different machines for different harvests.', ''],
          [
            'Yes. The jury ranked the machines by how well they cut those crops.',
            'Read the rule higher up. Either or both could earn a medal. Which machine does Pusey favour for grain flattened by weather?',
            0.287,
            0.506,
            2.45,
          ],
        ],
      },
    ],
    result:
      'The jury could reward both machines. Pusey regretted Hussey’s exclusion and favoured his reaper for flattened grain. The correspondent called McCormick’s the best.',
    invitation: 'Which voice should visitors hear first?',
    options: [
      [
        'J2',
        'The correspondent',
        '“as being the best Reaper” · p. 16',
        'A newspaper celebrates a winner. I would test that ranking against the jury’s rule.',
      ],
      [
        'S3',
        'The jury’s rule',
        '“either or both” · p. 232',
        'The jury could reward either machine or both. Its task was to judge merit.',
      ],
      [
        'S3',
        'Pusey’s personal view',
        '“my own individual opinion” · p. 232',
        'Pusey believed Hussey merited a medal even though the jury did not award him one.',
      ],
    ],
  },
  3: {
    id: 'S9',
    pair: 'X5',
    refs: ['S9', 'X5'],
    title: 'Who gets remembered?',
    source: 'Yorkshire Museum · YORYM S79 and a later illustration',
    cards: [
      {
        ask: 'Which observation can you defend from both images?',
        context:
          'One is a harvest photograph dated 1900–1912. The other is an illustration of Hussey’s machine. We cannot securely date the scene it depicts.',
        choices: [
          [
            'The same people worked at both harvests.',
            'We cannot identify the people from these two images. Compare what is visible around the machinery.',
          ],
          ['People and horses appear alongside the machines.', ''],
          [
            'The crew at Tiptree used this exact arrangement.',
            'Neither source documents the 1851 crew at Tiptree.',
          ],
        ],
      },
    ],
    result:
      'The full frame restores people to the picture. Their experiences remain unrecorded in these images.',
    invitation: 'Which question would you put to a worker?',
    options: [
      [
        'S9',
        'Skill',
        'Who taught you to work beside the cutter?',
        'I would ask a worker how they learned to work beside the cutter.',
      ],
      [
        'X5',
        'Responsibility',
        'Who stopped the machine when something went wrong?',
        'I would ask who decided when it was safe to continue.',
      ],
      [
        'S9',
        'Pay',
        'How did the machine affect what you earned?',
        'I would ask how mechanised harvesting changed a worker’s pay.',
      ],
    ],
  },
};
let caseStep = 0;
function startStudy(i) {
  caseIndex = i;
  caseStep = 0;
  phase = 'investigate';
  hush();
  host.hidden = true;
  const study = studies[i];
  call.innerHTML = `<div class="success"><span class="over">Collection · ${numerals[i]}</span><strong>${study.title}</strong>${b('resumeStudy', 'Examine evidence ' + ic('arrow'), 'brass')}</div>`;
  showStudy();
}
function showStudy() {
  const item = studies[caseIndex];
  if (!item) return;
  openMuseum();
  const m = museum(),
    curr = item.cards[caseStep];
  const ids = [item.id, ...(item.pair ? [item.pair] : [])];
  m.innerHTML = `<header class="gTop fieldTop"><div>${ic('book')} <span>Collection</span> <small>${chapters[caseIndex]}</small></div>
 <div><span class="over">${curr ? 'Reading ' + (caseStep + 1) + ' / ' + item.cards.length : 'Your choice'}</span>${tool('leave', 'close', 'Return to the investigation')}</div></header>
 <section class="studyRoom"><div class="studyField"><div class="artBay">${ids.map((id) => exhibitFigure(id)).join('')}</div>
 <div class="plainTextStudy" tabindex="0" hidden>${readingGuide(caseIndex)}</div><div class="studyBar">${b('readText', caseIndex === 3 ? 'Image descriptions' : 'Read text', 'gTab', 'aria-pressed="false"')}${ids.map((id) => b('shelf:' + id, 'Inspect ' + id + ' ' + ic('zoom', 17), 'gTab')).join('')}
 <span>${item.source}</span></div></div>
 <section class="studyCopy"><div class="over">Evidence &nbsp; / &nbsp; ${numerals[caseIndex]}</div>
 <h2>${item.title}</h2>
 ${
   curr
     ? `${curr.context ? '<p>' + curr.context + '</p>' : ''}<h3>${curr.ask}</h3>
 <div class="studyPicks">${curr.choices.map(([text], idx) => b('readChoice:' + idx, `<em>${String.fromCharCode(65 + idx)}</em><span>${text}</span>`, 'studyPick')).join('')}</div>
 <p id="studyHint" role="status">Choose a reading. You can zoom and drag each image.</p>`
     : `<p>${item.result}</p><h3>${item.invitation}</h3>${caseIndex === 3 ? workerEditor() : ''}<div class="studyPicks">${item.options.map(([id, text, desc], idx) => b('keepTrace:' + idx, `<img src="media/${records[id].img}" alt=""><span>${text}<small>${desc}</small></span>${ic('arrow', 17)}`, 'studyPick')).join('')}</div><p class="studyFoot">Your choice places an object in your gallery and saves its context in the notebook.</p>`
 }
 </section></section>`;
  m.querySelectorAll('.specimen').forEach(mountZoom);
  m.querySelector('.studyCopy').setAttribute('tabindex', '-1');
  m.querySelector('.studyCopy').focus({ preventScroll: true });
  if (caseIndex === 2) {
    m.querySelector('.specimen').goTo(0.285, 0.592, 2.1);
    m.querySelectorAll('.specimen')[1].goTo(0.251, 0.65, 2.9);
  }
  if (caseIndex === 0) m.querySelector('.specimen').goTo(0.48, 0.417, 2.4);
}
function choosePassage(n) {
  const curr = studies[caseIndex].cards[caseStep],
    [_, hint, u, v, level, which = 0] = curr.choices[n],
    m = museum();
  if (level) m.querySelectorAll('.specimen')[which].goTo(u, v, level);
  if (hint) {
    const msg = m.querySelector('#studyHint');
    msg.textContent = hint;
    msg.classList.add('retry');
    m.querySelectorAll('.studyPick')[n].classList.add('missed');
    msg.scrollIntoView({ block: 'nearest' });
    fx('miss');
    return;
  }
  caseStep++;
  fx('yes');
  showStudy();
}
function workerEditor() {
  const prior = state.portfolio[3];
  return `<details class="ownPrompt">
    <summary>Write my own question</summary>
    <label for="workerQuery">What would you ask a person in the later photograph?</label>
    <textarea id="workerQuery" rows="3" maxlength="160" placeholder="I’d like to know…">${clean(prior?.authored ? prior.choice : '')}</textarea>
    ${b('recordWorker', 'Hang S9 with my question ' + ic('arrow', 16), 'brass')}
    <small role="status">A question for a worker, without inventing their answer.</small>
  </details>`;
}
function recordWorkerQuestion() {
  if (caseIndex !== 3 || caseStep !== studies[3].cards.length || !$('#workerQuery')) return;
  const question = tidyLabel($('#workerQuery').value);
  if ((question.match(/[\p{L}\p{N}]+/gu) || []).length < 3) {
    $('.ownPrompt small').textContent = 'Write a short question about the work you see.';
    $('#workerQuery').focus();
    return;
  }
  putOnWall(-1, question);
}
function putOnWall(n, question = '') {
  const i = caseIndex,
    item = studies[i],
    [art, topic, desc, choice] = question
      ? ['S9', 'My question', 'Later harvest · 1900–1912', question]
      : item.options[n];
  rememberEvidence(i, item.refs, item.result, choice, art);
  Object.assign(state.portfolio[i], { topic, desc, authored: !!question });
  if (!state.kept.includes(art)) state.kept.push(art);
  save();
  caseIndex = -1;
  museum().close();
  earned(i, 'saved', topic + ' · ' + art);
}
function showTextRecord(id) {
  const r = records[id];
  if (!r) return;
  museum().innerHTML =
    rail(-1) +
    `<article class="plainRecord"><div>${b('notebook', ic('back', 15) + ' Notebook', 'gTab')}
 <div class="over">${id} &nbsp; / &nbsp; Source record</div><h2>${r.title}</h2>
 <p>${r.owner}</p><p>${r.locator}</p><p>${r.reading}</p><blockquote>${r.limit}</blockquote><small>${r.rights}</small>
 <div class="gLinks">${aLink(r.url, 'Source') + aLink('metadata/index.html#' + id, 'Item metadata') + r.extra.map(([l, u]) => aLink(u, l)).join('')}</div></div></article>`;
}

function palaceMap() {
  const returnToLab = !!$('.labScene') && museum().open;
  openMuseum();
  const m = museum();
  const now = exhibitFigure('M1', 'gis/london.png');
  m.innerHTML =
    rail(-5) +
    `<section class="studyRoom compareTime"><div class="studyField">
 <div class="artBay">${exhibitFigure('M3')}${now}</div>
 <div class="studyBar">${(returnToLab ? b('gisLab', ic('back', 15) + ' QGIS lab', 'gTab') : '') + b('mapZoom', 'Centre on the site ' + ic('zoom', 17), 'gTab')}<span>© OpenStreetMap contributors · OpenFreeMap · © OpenMapTiles</span></div></div>
 <div class="studyCopy"><div class="over">London &nbsp; / &nbsp; Two maps</div><h2>Where did the Palace stand?</h2>
 <p>Find the striped Exhibition Building at the bottom of the 1851 plan. Then look for the southern edge of Hyde Park above Knightsbridge on today’s map.</p>
 <p>The red mark on the modern map shows the site of a corner plaque. Compare the spaces the maps show. The plans have different scales. A single landmark cannot align them reliably.</p>
 <h3>What would you mark on a map?</h3>
 <div class="studyPicks">${['The reaper’s exact stand', 'The plaque at the south-east corner'].map((t, i) => b('testMap:' + i, t, 'studyPick')).join('')}</div>
 <p role="status" id="mapTest"></p>
 <div class="gLinks">${b('shelf:V4', '2012 plaque · V4', 'gTab') + b('shelf:M3', '1851 guide · M3', 'gTab') + aLink('gis/guide.html', 'Map credits') + aLink('metadata/index.html#M1', 'M1')}</div></div></section>`;
  m.querySelectorAll('.specimen').forEach(mountZoom);
  mapDetail();
}
function mapDetail() {
  const [old, now] = museum().querySelectorAll('.specimen');
  old.goTo(0.382, 0.695, 2.25);
  const longitude = sites.features.find((t) => t.id === 'P1').geometry.coordinates;
  const [cx, cy] = projection('london', longitude);
  now.goTo(cx, cy, 2.1);
  const p = now.querySelector('img'),
    reposition = () => {
      const parent = now.getBoundingClientRect(),
        r = p.getBoundingClientRect(),
        fit = Math.min(r.width / p.naturalWidth, r.height / p.naturalHeight);
      const marker = now.querySelector('.siteMark');
      if (!marker || !p.naturalWidth) return;
      marker.style.left = r.x - parent.x + r.width / 2 + (cx - 0.5) * fit * p.naturalWidth + 'px';
      marker.style.top = r.y - parent.y + r.height / 2 + (cy - 0.5) * fit * p.naturalHeight + 'px';
    };
  if (!now.querySelector('.siteMark')) {
    now.insertAdjacentHTML('beforeend', '<i class="siteMark" title="P1 · South-east corner plaque"></i>');
    p.addEventListener('load', reposition);
    p.addEventListener('transitionend', reposition);
    let moving = false;
    const observer = new MutationObserver(() => {
      reposition();
      if (!moving && !reduce.matches) {
        moving = true;
        let start = performance.now();
        const tick = () => {
          reposition();
          if (performance.now() - start < 400 && now.isConnected) requestAnimationFrame(tick);
          else moving = false;
        };
        requestAnimationFrame(tick);
      }
    });
    observer.observe(p, { attributes: true, attributeFilter: ['style'] });
    const resize = new ResizeObserver(() => {
      if (now.isConnected) reposition();
      else resize.disconnect();
    });
    resize.observe(now);
  }
  reposition();
}
function evidenceStrip() {
  return `<div class="miniWall">${[0, 1, 2, 3]
    .map((i) => {
      const f = state.portfolio[i];
      return f
        ? b(
            'wing:' + i,
            `<img src="small/${records[f.art].img}.webp" alt=""><span>${numerals[i]}</span>`,
            'miniPiece',
            'aria-label="Open ' + chapters[i] + ' in my gallery"',
          )
        : b(
            'chapter:' + i,
            numerals[i],
            'emptyPiece',
            'aria-label="Start ' + chapters[i] + '" title="Start ' + chapters[i] + '"',
          );
    })
    .join('')}${b('wing', 'My gallery ' + ic('arrow', 15), 'plain')}</div>`;
}
function myRoom(focus) {
  const items = state.portfolio;
  const k = items[focus] ? +focus : Number(Object.keys(items).pop() || 0),
    sel = items[k];
  openMuseum();
  const m = museum();
  m.innerHTML =
    rail(-3) +
    `<div class="mine"><div class="over">Your exhibition &nbsp; / &nbsp; London 1851</div><h2>${labelPreview ? 'Practice collection' : state.printed ? 'Four records, one label' : 'My gallery'}</h2>
 <div class="ownGrid">${[0, 1, 2, 3]
   .map((i) => {
     const item = items[i];
     return b(
       'wing:' + i,
       `<span class="hung">${item ? '<img src="small/' + records[item.art].img + '.webp" alt="' + clean(titleOf(item.art)) + '">' : numerals[i]}</span><span class="ticket">${chapters[i]}${item ? ' · ' + item.art : ''}</span>`,
       'framePiece',
       item ? 'aria-pressed="' + (k === i) + '"' : 'disabled',
     );
   })
   .join('')}</div>
 <div class="wingTextBox">${
   sel
     ? `<div><div class="over">${numerals[k]} &nbsp; / &nbsp; ${sel.topic || 'Spatial precision'}</div><h3>${clean(sel.choice || sel.observation)}</h3>
 ${sel.choice ? '<p>' + clean(sel.observation) + '</p>' : ''}</div>
 <div class="wingLinks">${b('shelf:' + sel.art, ic('zoom', 16) + ' Inspect ' + sel.art, 'plain') + b('notebook', ic('book', 16) + ' Notebook', 'plain')}</div>`
     : '<p>Finish one investigation to hang your first object. Select any filled frame to see what you kept and why.</p>'
 }
 </div><div class="roomEnd">${state.printed ? '<p><b>' + labelNote(state.finalLabel) + '</b> &nbsp; ' + clean(state.finalLabel.text) + '<br>' + clean(state.finalLabel.limit) + '</p>' : ''}
 ${cur === -1 ? b('beginVisit', state.done.length ? 'Continue investigation' : 'Start the visit', 'brass') : b('leave', 'Return ' + ic('arrow', 16), 'brass')}
 ${b('palaceMap', 'Hyde Park · Two maps', 'plain')}</div></div>`;
}
function epilogue() {
  cleanup();
  cur = -5;
  music.pause();
  phase = 'afterword';
  const f = state.finalLabel,
    view = state.portfolio[2],
    ask = state.portfolio[3] || { art: 'S9' };
  document.body.dataset.scene = 'afterword';
  stage.innerHTML = `<section class="endStory"><div class="endArt"><img src="small/${records[ask.art].img}.webp" alt="${clean(titleOf(ask.art))}"><small>${ask.art} &nbsp; · &nbsp; ${titleOf(ask.art)}<br>${ask.art === 'S9' ? '1900–1912 · A different harvest' : 'Later illustration · Scene date unknown'}</small></div>
 <div class="endCopy"><div class="over">Afterword &nbsp; / &nbsp; ${f.guided ? 'Your exhibition' : 'Visitor draft · Pending human review'}</div>
 <h2>${exhibits[f.focus].title}</h2><p class="endClaim">${clean(f.text)}</p><p>${clean(f.limit)} &nbsp; ${ref(f.cite)}</p>
 <div class="endLine"><b>${f.guided ? 'Selected reasoning · Museum wording' : 'My reasoning'}</b><p>${clean(f.reason)}</p>
 ${state.guess ? '<b>At the entrance you chose</b><p>' + clean(state.guess) + ' · What would you say now?</p>' : ''}
 ${view ? '<b>You chose to foreground</b><p>' + clean(view.topic) + ' · ' + clean(view.choice) + '</p>' : ''}
 ${ask.choice ? '<b>' + (ask.authored ? 'My question for a worker' : 'Question I chose for a worker') + '</b><p>' + clean(ask.choice) + '</p>' : ''}</div>
 <div class="briefDo">${b('chapter:4', 'My label ' + ic('arrow'), 'brass') + (labelPreview ? '' : b('wing', 'My gallery', 'plain')) + b('export', ic('download', 16) + ' Notebook', 'plain')}</div>
 ${labelPreview ? '<a class="studyInvite" href="index.html">Return to the game</a>' : ''}</div></section>`;
  stage.focus({ preventScroll: true });
}

const labelPrompts = [
  [
    'What does your source say about the award?',
    'What does the source leave open about the award?',
    2,
    'Jury rule',
  ],
  [
    'What does your record allow us to map?',
    'How precisely can the surviving accounts locate the work?',
    1,
    'First visit',
  ],
  ['What did the wider view reveal?', 'Whose identity or experience remains unknown?', 3, 'Image date'],
];
function draft() {
  return (state.drafts[state.focus] ??= { text: '', limit: '' });
}
function displayWall() {
  const x = state.focus,
    d = draft(),
    f = state.finalLabel,
    info = labelPrompts[x];
  const editing = validSource(x);
  phase = state.printed ? 'sealed' : editing ? 'write' : 'print';
  const copy = $('.exhibitCopy');
  copy.innerHTML = state.printed
    ? `<div class="over">V &nbsp; / &nbsp; ${f.guided ? 'Comparison complete' : 'Visitor draft'}</div><h2>${labelPreview ? 'Your practice label' : 'Your exhibition'}</h2>
 <small class="supplied">${f.guided ? 'Your choices · Museum wording' : 'Independent interpretation · Pending human review'}</small>
 ${!f.guided && draftWarning(f) ? '<p class="editorFlag">' + draftWarning(f) + '</p>' : ''}
 <p>${clean(f.text)}</p><p class="signedLimit">${clean(f.limit)} &nbsp; ${ref(f.cite)}</p>
 <div class="wallBtns">${b('cinema', ic('play', 20) + ' How we made it · 2:00', 'brass') + b('save', ic('download') + (f.guided ? ' Save label' : ' Save draft'), 'plain') + (labelPreview ? b('practiceAgain', ic('back', 16) + ' Try another story', 'plain') : b('wing', ic('award') + ' My gallery', 'plain')) + b('notebook', ic('book') + ' Notebook', 'plain') + b('revise', 'Edit label', 'plain')}</div>`
    : editing
      ? `<div class="over">V &nbsp; / &nbsp; Write for the visitor</div><h2>${exhibits[x].title}</h2>
 <div class="creditTools">${b('refocus', ic('back', 15) + ' Focus', 'plain') + b('switchSource', 'Change source', 'plain') + b('shelf:' + state.cites[x], ic('eye', 15) + ' Inspect ' + state.cites[x], 'plain') + b('guidedRoute', ic('help', 15) + ' Build with choices', 'plain')}</div>
 <label>${info[0]}<textarea rows="2" id="claim" maxlength="150" placeholder="Write your interpretation in one sentence.">${clean(d.text)}</textarea></label>
 <label>${info[1]}<textarea rows="2" id="caution" maxlength="110" placeholder="Name one limit of the evidence.">${clean(d.limit)}</textarea></label>
 <div class="editorBottom">${b('sign', ic('book', 19) + ' Review label', 'brass')}${state.notes[state.cites[x]]?.trim() ? b('pasteNote', 'Use my note', 'plain') : ''}<span id="charCount"></span></div>
 <small id="editorMsg" role="status">${temporaryVisit ? 'This draft lasts until you reload or close this tab.' : 'Your draft stays on this device when storage is available.'}</small>`
      : `<div class="over">V &nbsp; / &nbsp; The exhibition</div><h2>Choose your focus</h2>
 <p>Pick a story, check a source and write a label for a visitor. Switch to guided choices at any time.</p>
 <div class="angles">${exhibits.map((ex, i) => b('focus:' + i, `<em>0${i + 1}</em> ${ex.title} ${ic(i === x ? 'check' : 'arrow')}`, 'angle', 'aria-pressed="' + (x === i) + '"')).join('')}</div>
 <div class="editorBottom">${b('seal', ic('file', 20) + ' Choose a source', 'brass') + b('guidedRoute', ic('help', 17) + ' Build with choices', 'plain')}</div>`;
  copy.scrollTop = 0;
  copy.classList.toggle('editing', phase === 'write');
  $('.hanging').classList.toggle('sealed', state.printed);
  const buttons = $$('.hanging button,.wallBtns [data-act="save"]');
  buttons.forEach((t) => (t.disabled = true));
  let latest = 0;
  const refresh = () => {
    const revision = ++latest;
    buttons.forEach((t) => (t.disabled = true));
    const text = state.printed ? f.text : d.text,
      limit = state.printed ? f.limit : d.limit;
    $('#plate').setAttribute('aria-label', [state.printed ? labelNote(f) : 'Visitor draft', exhibits[x].title, text, limit, exhibits[x].credit, exhibits[x].refs].join('. '));
    if ($('#charCount')) $('#charCount').textContent = text.length + '/150 · ' + limit.length + '/110';
    paintPlate(x)
      .then(() => {
        if (revision === latest) buttons.forEach((t) => (t.disabled = false));
      })
      .catch(() => notify('Image unavailable. Check your connection and try again.'));
  };
  if (phase === 'write') {
    $('#claim').oninput = $('#caution').oninput = () => {
      // Earlier reasoning remains available for comparison but cannot approve a different label.
      if (d.text !== $('#claim').value || d.limit !== $('#caution').value) archiveReason(d);
      d.text = $('#claim').value;
      d.limit = $('#caution').value;
      save();
      refresh();
      $('#editorMsg').textContent = 'Your draft will be marked for human review.';
    };
  }
  refresh();
}
function labelWriting(g, i, label, ink, brass) {
  const d = state.printed ? state.finalLabel : draft(),
    ask = labelPrompts[i];
  const blocks = [
    [d.guided ? 'Curated interpretation' : 'Visitor draft   /   Pending human review', d.text.trim() || ask[0]],
    ['What remains open', d.limit.trim() || ask[1]],
  ];
  function linesFor(text, size) {
    g.font = size + 'px DM';
    let line = '',
      list = [];
    for (const word of text.split(/\s+/)) {
      const combined = (line ? line + ' ' : '') + word;
      if (g.measureText(combined).width <= 1100) {
        line = combined;
        continue;
      }
      if (line) list.push(line);
      line = '';
      for (const letter of word) {
        if (g.measureText(line + letter).width > 1100) {
          list.push(line);
          line = '';
        }
        line += letter;
      }
    }
    if (line) list.push(line);
    return list;
  }
  let size = 37,
    all;
  do {
    all = blocks.map(([_, s]) => linesFor(s, size));
    if ((all[0].length + all[1].length) * size * 1.17 <= 254 || size <= 18) break;
    size--;
  } while (size > 0);
  let y = 759;
  all.forEach((lines, x) => {
    if (x === 0 && !d.guided) {
      g.fillStyle = '#733b22';
      g.fillRect(84, y - 25, 545, 34);
      label(blocks[x][0].toUpperCase(), 97, y, 22, '#fff8e6');
    } else label(blocks[x][0].toUpperCase(), 84, y, 22, brass);
    y += size + 5;
    for (const line of lines) {
      label(line, 84, y, size, ink);
      y += size * 1.17;
    }
    y += 7;
  });
}
function curatorAction(act, k) {
  if (labAction(act, k)) return true;
  switch (act) {
    case 'readText': {
      const box = $('.plainTextStudy'),
        btn = $('[data-act=readText]');
      box.hidden = !box.hidden;
      $('.studyField .artBay').hidden = !box.hidden;
      btn.setAttribute('aria-pressed', String(!box.hidden));
      btn.textContent = box.hidden
        ? caseIndex === 3
          ? 'Image descriptions'
          : 'Read text'
        : 'View originals';
      if (!box.hidden) box.focus({ preventScroll: true });
      break;
    }
    case 'resumeStudy':
      showStudy();
      break;
    case 'readChoice':
      choosePassage(+k);
      break;
    case 'recordWorker':
      recordWorkerQuestion();
      break;
    case 'keepTrace':
      putOnWall(+k);
      break;
    case 'wing':
      myRoom(k);
      break;
    case 'beginVisit':
      museum().close();
      if (state.pending != null) startLesson(state.pending);
      else if (state.done.length) enter(next());
      else {
        filmPrev = -1;
        movie();
      }
      break;
    case 'palaceMap':
      palaceMap();
      break;
    case 'mapZoom':
      mapDetail();
      break;
    case 'testMap':
      $('#mapTest').textContent =
        k === '1'
          ? 'Yes. The location record describes one corner. The guide does not place the machines inside.'
          : 'The hatched area shows a building. Can you identify a specific machine from it?';
      fx(k === '1' ? 'yes' : 'miss');
      break;
    case 'sign':
      proofLabel();
      break;
    case 'approve':
      approveLabel();
      break;
    case 'refocus':
      visitStudio('stories');
      break;
    case 'pasteNote':
      $('#claim').value = state.notes[state.cites[state.focus]].trim().slice(0, 150);
      $('#claim').dispatchEvent(new Event('input'));
      break;
    case 'gisLab':
      openLab($('.compareTime') && currentLab ? currentLab.key : undefined);
      break;
    default:
      return false;
  }
  return true;
}

function readingGuide(i) {
  const sections = {
    0: [
      [
        'S5 · Hussey, p. 48',
        'Hussey describes a trial “in unripe wheat on a rainy day”. He writes, “My machine was very improperly adjusted” and ends the paragraph with “myself not being in England”.',
      ],
      [
        'S5 · Hussey, p. 48, opening paragraph',
        'Hussey calls McCormick’s operator “an experienced hand” and describes his own crew as “English laborers of the lower class”. We hear the inventor’s judgement of their skill. The page gives no account from the operators themselves.',
      ],
    ],
    2: [
      [
        'S3 · Pusey, p. 232',
        'Halfway down the left column, Pusey says the jury’s object was “not to decide which was the best implement”. The jury could reward “either or both”. He reports occasional clogging, then gives “my own individual opinion”. He thought Hussey deserved a medal.',
      ],
      [
        'S3 · Pusey, p. 232, bottom left',
        'Pusey calls McCormick’s machine “best for barley and oats” when the cut grain would stay loose. He favours Hussey’s for “corn laid by the weather”, meaning grain flattened by weather, or grain on steep ridges. His recommendation depends on the harvest.',
      ],
      [
        'J2 · Correspondent, p. 16',
        'In August 1851 the correspondent says both reapers worked satisfactorily and calls McCormick’s the “best Reaper”. In 1852 Rodgers reprinted the account in a collection celebrating American achievement. The collection’s title tells us how Rodgers presented the story. The writer’s motives remain open.',
      ],
    ],
    3: [
      [
        'S9 · Following the reaper',
        'Three people surround a reaper in a field. One stands with their back to the camera. Another figure appears beside the horses. The catalogue dates the plate to 1900–1912.',
      ],
      [
        'X5 · Hussey’s reaper',
        'A figure sits beside a large wheel. Another rides a horse in front of the machine. The image does not identify either person. The date and place of the scene remain uncertain.',
      ],
    ],
  };
  const notes = sections[i],
    current = studies[i].cards[caseStep]?.reading;
  if (current) notes.unshift(...notes.splice(current, 1));
  return (
    '<div class="over">' +
    (i === 3 ? 'Image descriptions' : 'Reading notes · selected words in quotation marks') +
    '</div>' +
    notes.map(([title, t]) => '<h3>' + title + '</h3><p>' + t + '</p>').join('')
  );
}
