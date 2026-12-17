'use strict';
const lessons = [
  {
    theme: 'Provenance',
    object: 'D2',
    refs: ['D1', 'D2', 'S5'],
    course: 'Time Capsule · p. 52',
    purpose: 'Tell the date of an account from the date of the copy you have.',
    task: 'Find three years in Hussey’s pages. Match them to the timeline, then choose a passage that reveals his point of view.',
    challenge: 'Your scan shows 1897. What happened that year?',
    options: ['Hussey dated his statement.', 'The collection was reprinted.'],
    correct: 1,
    hint: 'Check the line beneath the first imprint. What does “Reprinted” refer to?',
    result:
      'Hussey dated his statement in 1852. The collection appeared in 1854. This scan preserves an 1897 reprint. Provenance traces the history of the record we use.',
  },
  {
    theme: 'Spatial precision',
    object: 'J2',
    refs: ['J2', 'S3', 'J1', 'G3', 'V1'],
    course: 'Spatial metadata · slide 52',
    purpose: 'Distinguish a documented landmark from an exact site.',
    task: 'Start guided QGIS. Filter four places by year, then explain two gaps on the map. Read Johnson’s letter to find the first trial.',
    challenge: 'How should we map the second trial?',
    options: ['Keep the account without coordinates.', 'Reuse the first trial’s point.'],
    correct: 0,
    hint: 'J2 names Pusey’s farm. S3 mentions later work at Cirencester. Does either passage locate the second trial?',
    result:
      'A point can identify Tiptree Hall without locating the cutting strip. The date filter excludes the archive’s modern contact address. The second trial has no verified location, so its record stays in a table without coordinates.',
  },
  {
    theme: 'Source criticism',
    object: 'S3',
    refs: ['J2', 'S3'],
    course: 'Time Capsule · p. 54',
    purpose: 'Distinguish a press ranking, the jury’s rule and advice about crops.',
    task: 'Find “best” in the press account. Follow it into the report and tap the word that changes the meaning. Stamp the rule. Compare it with Pusey’s advice on crops and choose a voice to feature.',
    challenge: 'Which claim can carry the jury report as its source?',
    options: ['The jury set out to rank the reapers.', 'The jury could award two medals.'],
    correct: 1,
    hint: 'Pusey explains that the jury had permission to give a medal to each reaper. Look for “not to decide”.',
    result:
      'Only McCormick received a Council Medal for a reaper. Both could have qualified. The reporter’s ranking and the jury’s stated question are different claims.',
  },
  {
    theme: 'Metadata and paradata',
    object: 'S9',
    refs: ['S9'],
    course: 'Data, Metadata, Paradata · pp. 24, 30',
    purpose: 'Explain how an editor’s crop changes the people you can see.',
    task: 'Widen the picture. Mark three people, check the date and write or choose a question for a worker.',
    challenge: 'Which entry describes a decision made for this game?',
    options: ['We cropped the photograph to hide the workers.', 'The museum dates the plate to 1900–1912.'],
    correct: 0,
    hint: 'The date is catalogue metadata. Paradata explains how we chose to present the photograph.',
    result:
      'The museum date describes the image. Our reason for cropping it documents an editorial decision. The photograph shows a different harvest decades after the trials.',
  },
  {
    theme: 'Interpretation',
    object: 'J2',
    refs: ['J2', 'S3'],
    course: 'Time Capsule · pp. 53–54, 70',
    purpose: 'Create an exhibition label another visitor can check.',
    task: 'Choose a story and a lead record. Select a caption and a limit. Compare two views and answer a visitor. You can also write a draft for human review.',
    result:
      'Every label makes a selection. Citing the page or museum number lets a visitor follow your interpretation back to the evidence.',
  },
];
const evidenceAt = [
  ['V5', 'J2', 'I1'],
  ['D1', 'D2', 'D2'],
  ['G3', 'M1', 'V1'],
  ['J2', 'S3', 'S3'],
  ['S9', 'S9', 'S9'],
  ['I1', 'S9', 'P0'],
];
let lessonNow = -1,
  practice = false,
  checking = -1,
  trialReady = false,
  overviewStep = 0;
function orientation() {
  lib.close();
  cleanup();
  music.pause();
  cur = -3;
  phase = 'orientation';
  document.body.dataset.scene = 'orientation';
  stage.innerHTML = `<section class="briefing"><div class="briefArt"></div>
 <div class="briefBar"><div>${palace}<span>London &nbsp; · &nbsp; 1851</span></div><div>${b('shelf', ic('fold') + ' Collection', 'plain')}${tool('replayHistory', 'play', 'Replay opening film')}${tool('mute', 'sound', 'Mute sound')}${tool('expand', 'fullscreen', 'Toggle fullscreen')}</div></div>
 <div class="briefGrid"><div class="premise"><div class="over">Your role &nbsp; / &nbsp; Museum curator</div><h2>What did the<br>medal prove?</h2>
 <p>In 1851 London exhibited two American reapers, machines that cut grain. Cyrus McCormick won a Council Medal. Obed Hussey did not. A newspaper called one machine the best. Can our museum say that too?</p>
 <p>Collect four pieces of evidence. Build a label for a first-time visitor. Select museum wording or write your own. Show what the records leave open.</p>
 <div class="castIntro">${portraits(['H1', 'H2', 'H3', 'H4', 'H5'])}</div>
 <div class="prediction"><span>What do you think the jury was judging?</span>
 <div>${['Best machine', 'Medal standard', 'Unsure'].map((t, i) => b('guess:' + i, t, 'gTab', 'aria-pressed="' + (state.guess === t) + '"')).join('')}</div></div></div>
 <div class="itinerary"><div class="over">Your route &nbsp; / &nbsp; Four findings and a label</div>
 ${lessons.map((l, i) => `<button class="stop" data-act="route:${i}" aria-expanded="${i === 0}"><em>${numerals[i]}</em><span><strong>${chapters[i]}</strong><small>${l.task}</small><i>${l.purpose}</i></span>${ic('arrow', 17)}</button>`).join('')}
 <p>Open a step for instructions. Each investigation ends with a short lesson. The guided exhibition ends with a visitor’s question. Find your selections in Collection → My gallery.</p>
 <div class="briefDo">${b('chapter:0', 'Enter the archive ' + ic('arrow'), 'brass')}${b('instructions', ic('help', 17) + ' Controls', 'plain') + b('gisLab', ic('map', 17) + ' QGIS lab', 'plain')}</div></div></div></section>`;
  drawAudio();
  window.AdventureCast?.select('mira');
  narrate('brief');
}
function controls() {
  panel(`<h2>Your investigation</h2><p>You are preparing a museum label about the two reapers. Test what the medal means and what the records leave open. No time limit or lost lives.</p>
 ${lessons.map((l, i) => `<h3>${numerals[i]} · ${chapters[i]}</h3><p>${l.task}</p><p><b>${l.purpose}</b></p>`).join('')}
 <h3>Reading the evidence</h3><p>Select a source code such as S3 to inspect its record. In Collection, select an exhibit, zoom with + and − and drag to pan. Use Look closer on selected records to centre a detail. Select the percentage to fit the image again. Choose Compare to see two records side by side. Save an object or type a note, then use Notebook to export the records.</p>
 <p>Tap Mira to repeat a clue. Each lesson film leads to a question. Pause the film, use the transcript to jump to a line or go straight to the question. You can retry. Press F for fullscreen or M for sound when the stage has focus.</p>
 <p>Use the menu to replay a chapter or restart. ${temporaryVisit ? 'Progress lasts only until you reload or close this tab.' : 'The browser keeps progress and notes on this device when local storage is available.'} Choose Start guided QGIS in Field trials. The separate QGIS lab in the menu is for free exploration. No desktop app is required.</p>${aLink('learning.html', 'Learning guide')}`);
}
function startLesson(i, solo = false) {
  if (!lessons[i]) return;
  if (
    i === 4 &&
    !solo &&
    (next() !== 4 || !validSource(state.focus) || labelProblem(draft()) || state.printed)
  ) {
    state.pending = null;
    save();
    enter(next(), true);
    return;
  }
  practice = solo;
  checking = i;
  if (!solo) {
    state.pending = i;
    save();
  }
  if (!solo && reduce.matches) {
    lessonNow = i;
    review(i);
    return;
  }
  movie(false, solo ? 0 : -1, i);
}
function review(i) {
  cleanup();
  music.pause();
  lessonNow = -1;
  cur = -4;
  checking = i;
  phase = 'review';
  const l = currentLesson(i),
    id = l.object;
  document.body.dataset.scene = 'review';
  stage.innerHTML = `<section class="reflection${i === 1 ? ' fieldReview' : ''}"><div class="rArt" style="background-image:url('media/${records[id].img}')"></div>
 <div class="briefBar"><div>${palace}<span>Field note &nbsp; / &nbsp; ${numerals[i]}</span></div><div>${b('shelf:' + id, ic('eye') + ' Inspect', 'plain')}${b('againLesson', ic('play', 18) + ' Replay', 'plain')}${tool('expand', 'fullscreen', 'Toggle fullscreen')}</div></div>
 <div class="recall"><div class="over">${chapters[i]} &nbsp; / &nbsp; ${l.theme}</div><h2>${l.challenge}</h2>
 <div class="responses">${l.options.map((s, k) => b('answer:' + k, '<i>' + String.fromCharCode(65 + k) + '</i><span>' + s + '</span>' + ic('arrow'), 'reply')).join('')}</div>
 <p role="status" id="advice"></p><footer>${l.course} &nbsp; · &nbsp; ${ref(...l.refs)}</footer></div></section>`;
  stage.focus({ preventScroll: true });
}
function answer(k) {
  if (phase !== 'review') return;
  const i = checking,
    l = currentLesson(i);
  if (k !== l.correct) {
    fx('miss');
    $('#advice').textContent = l.hint + ' Try again.';
    $('.responses').children[k].classList.add('retry');
    return;
  }
  if (!practice && i === 4) {
    draft().checked = true;
    save();
    fx('yes');
    openDefence();
    return;
  }
  if (!practice) {
    if (i < 4) state.done = [...new Set([...state.done, i])];
    state.where = next();
    state.pending = null;
    save();
  }
  phase = 'verified';
  fx('yes');
  $('.recall').innerHTML =
    `<div class="over">${ic('check')} ${practice ? 'Lesson reviewed' : i < 4 ? state.done.length + ' of 4 findings saved' : 'Interpretation complete'}</div><h2>${l.theme}</h2>
 <p>${l.result}</p>${i === 2 && state.guess ? '<p class="returning">Your starting view was “' + clean(state.guess) + '”. Would you keep it?</p>' : ''}
 ${!practice && i < 4 ? evidenceStrip() : ''}<footer>${l.course} &nbsp; · &nbsp; ${ref(...l.refs)}</footer>
 <div class="briefDo">${b('after', (practice ? 'Return to the game' : i === 4 ? 'My exhibition' : next() === 4 ? 'Create exhibition' : chapters[next()]) + ' ' + ic('arrow'), 'brass')}${b('notebook', ic('book') + ' Notebook', 'plain')}</div>`;
}
function afterLesson() {
  if (practice) {
    try {
      history.replaceState(null, '', location.href.split('#')[0]);
    } catch {}
    title();
    return;
  }
  enter(next());
}
function lessonRecord(n) {
  let l = currentLesson(n);
  panel(`<div class="over">Practice film &nbsp; / &nbsp; ${chapters[n]}</div><h2>${l.theme}</h2><p>${l.result}</p><p>${l.course}</p>
 ${[...new Set([...l.refs, ...evidenceAt[n + 1]])].map((k) => b('src:' + k, '<b>' + k + '</b><span>' + records[k].title + '</span>' + ic('arrow', 17), 'entry')).join('')}
 <div class="stack">${aLink('learning.html', 'Visitor guide and practice')}${aLink('media/lesson' + (n + 1) + '.mp4', 'Film file')}${aLink('media/lesson' + (n + 1) + '.vtt', 'Caption file')}</div>`);
}

function queryLine() {
  if (!$('.cartographer')) return;
  const exp = $('#expr') || document.createElement('button');
  exp.id = 'expr';
  exp.dataset.act = 'geoInfo';
  exp.title = 'Read the QGIS expression and inspect the records';
  const n = sites.features.filter((f) => mapPeriod === 'all' || f.properties.period === mapPeriod).length;
  exp.innerHTML =
    ic('info', 15) +
    `<span>QGIS &nbsp; · &nbsp; ${mapPeriod === 'all' ? 'All records' : '"period" = \'' + mapPeriod + "'"}</span><b>${n} / 4</b>`;
  $('.filters').after(exp);
}
function extraAction(act, k) {
  if (collectionCommand(act, k)) return true;
  switch (act) {
    case 'replayHistory':
      filmPrev = -1;
      movie();
      break;
    case 'guess': {
      const btn = $('[data-act="guess:' + k + '"]');
      state.guess = btn.textContent;
      save();
      $$('.prediction button').forEach((el) => el.setAttribute('aria-pressed', el === btn));
      break;
    }
    case 'route':
      $$('.stop').forEach((el, i) => el.setAttribute('aria-expanded', i === +k));
      break;
    case 'exportMap':
      exportMap();
      break;
    case 'instructions':
      controls();
      break;
    case 'after':
      afterLesson();
      break;
    case 'answer':
      answer(+k);
      break;
    case 'againLesson':
      movie(false, -1, checking);
      break;
    case 'lessonNotes':
      lessonRecord(+k);
      break;
    case 'reviewFilm':
      startLesson(+k, true);
      break;
    case 'chooseRef':
      chooseCitation(k);
      break;
    case 'resumeReview':
      startLesson(+k);
      break;
    default:
      return false;
  }
  return true;
}

function portraits(ids) {
  return ids
    .map((id) =>
      b(
        'shelf:' + id,
        `<img src="media/${records[id].img}" alt=""><span>${{ H1: 'McCormick', H2: 'Hussey', H3: 'Pusey', H4: 'Mechi', H5: 'Johnson’s letter', V1: 'Tiptree Hall', V5: 'McCormick', X5: 'Hussey', D2: 'The imprint', S3: 'Jury report' }[id] || titleOf(id)}</span>`,
        'likeness',
        'aria-label="Inspect ' + clean(titleOf(id)) + '"',
      ),
    )
    .join('');
}
function castAt(t) {
  const slot = document.getElementById('filmPeople');
  if (!slot || lessonNow >= 0 || filmEnd) return;
  const pair =
    t < 7
      ? ['H1', 'H2']
      : t < 21
        ? []
        : t < 35
          ? []
          : t < 41
            ? ['H1', 'H2']
            : t < 47.7
              ? ['H4', 'H5']
              : t < 53
                ? ['H3']
                : t < 63.4
                  ? []
                  : t < 71.3
                    ? ['H2']
                    : t > 80.4 && t < 85.7
                      ? ['V1']
                      : [];
  if (slot.dataset.who !== pair.join(',')) {
    slot.dataset.who = pair.join(',');
    slot.innerHTML = portraits(pair);
  }
}
function exportMap() {
  const features = sites.features.filter((f) => mapPeriod === 'all' || f.properties.period === mapPeriod);
  const data = { type: 'FeatureCollection', name: 'places_' + mapPeriod, features };
  const a = document.createElement('a');
  a.download = 'Beyond-the-Medal-' + mapPeriod + '.geojson';
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/geo+json' }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function mapMethod() {
  const list = sites.features.filter((f) => mapPeriod === 'all' || f.properties.period === mapPeriod);
  const exp = mapPeriod === 'all' ? 'All places' : '"period" = \'' + mapPeriod + "'";
  return `<p>The investigation map uses Leaflet. The QGIS lab runs the filter in QGIS Core on supported browsers, with a labelled preview elsewhere. Only the Places layer has coordinates. Compare these results with the Unlocated table.</p>
 <blockquote><code>${exp}</code><br>${list.length} of 4 records · ${list.map((f) => f.id).join(' / ')}</blockquote>
 ${b('exportMap', ic('download') + ' Export these points for QGIS', 'inkbtn')}
 <p>The period filter removes the archive’s current contact address from the 1851 results. A separate table holds the second trial. It has no point for the filter to select.</p>`;
}
