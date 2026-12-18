'use strict';
// These are authored museum options. Keep the player's selection distinct from the wording.
// Each interpretation and limit has two defensible alternatives and one overreach with a clue.
const labelStories = [
  {
    question: 'Did the medal mean “best”?',
    title: 'The medal',
    chapter: 2,
    art: 'I1',
    credit: 'Crystal Palace · 1851',
    lead: 'Whose words will open your exhibition?',
    choices: [
      {
        title: 'The newspaper',
        source: 'J2',
        clue: 'Who uses the word “best”?',
        lines: [
          'A London correspondent called McCormick’s reaper the best. That verdict travelled with news of the medal.',
          [
            'The jury ranked McCormick’s reaper first at the second trial.',
            'The word “best” is in the press account. Can the correspondent speak for the jury?',
          ],
          'The award became a contest in print. A correspondent presented McCormick as the winner.',
        ],
        limits: [
          [
            'The press account proves how every juror voted.',
            'A reporter can describe an award without recording individual votes.',
          ],
          'The correspondent’s verdict cannot tell us what the jury set out to decide.',
          'One published account cannot tell us how every visitor understood the award.',
        ],
        challenge: '“Why call it the writer’s verdict?”',
        reasons: [
          [
            'The medal was given to just one reaper, so a ranking was required.',
            'One recipient tells us the outcome. The jury report explains the rule.',
          ],
          'The correspondent says “best”. Pusey says the jury could consider either or both for a medal.',
          [
            'The newspaper appeared first, so it settles the jury’s intention.',
            'An earlier date does not give the writer authority over the jury’s instructions.',
          ],
        ],
      },
      {
        title: 'The jury report',
        source: 'S3',
        clue: 'Look for what the jury could award.',
        lines: [
          'McCormick received a Council Medal. Pusey says both reapers could have qualified.',
          'The jury asked whether each reaper deserved a medal. Pusey says it could recognise both.',
          [
            'The second trial gave the jury a single task, to choose the best machine.',
            'Read “not to decide” in Pusey’s report. Could a single-winner contest allow both to qualify?',
          ],
        ],
        limits: [
          'The award alone cannot tell a farmer which reaper would work best in every field.',
          [
            'The report proves that both machines won the medal.',
            'Both could qualify. Only McCormick received the medal for a reaper.',
          ],
          'Pusey’s personal support for Hussey cannot tell us what every juror thought.',
        ],
        challenge: '“But only one won. Wasn’t that a ranking?”',
        reasons: [
          [
            'Only McCormick received a medal, so the jury must have ranked him first.',
            'One award is the result. Find the rule in Pusey’s account.',
          ],
          [
            'The newspaper calls it the best, so that was the jury’s instruction.',
            'Which author actually describes the purpose of the trial?',
          ],
          'Pusey allows “either or both” to qualify. A single award can still follow that rule.',
        ],
      },
    ],
  },
  {
    question: 'Where did the reapers cut?',
    title: 'The missing field',
    chapter: 1,
    art: 'V1',
    credit: 'Tiptree Hall · 1850–1860',
    lead: 'Which trial will you investigate?',
    choices: [
      {
        title: 'The first visit',
        source: 'J1',
        clue: 'Distinguish a building from a strip of wheat.',
        lines: [
          [
            'Johnson’s letter tells us exactly where each reaper cut the wheat.',
            'The letter names a farm. Where is the survey of the cutting strip?',
          ],
          'On 24 July 1851 the jurors visited Mechi’s farm. Tiptree Hall gives us a landmark for that visit.',
          'One map pin stands for a farm visit. Johnson names Tiptree Hall, a building we can locate today.',
        ],
        limits: [
          'The hall’s grid reference cannot locate the strip where a machine cut the wheat.',
          'A point at the hall cannot recover the farm’s boundaries in 1851.',
          [
            'The same pin locates the second trial too.',
            'The second account names Pusey’s farm. Who owned the first one?',
          ],
        ],
        challenge: '“What does that pin actually mark?”',
        reasons: [
          'Johnson names Tiptree Hall. Historic England gives a grid reference for the building, not the cutting strip.',
          [
            'The grid reference gives an exact location for everything that happened on the farm.',
            'A precise coordinate can only locate the feature the record describes.',
          ],
          [
            'The painting measures each field from above.',
            'Brown gives a perspective view. It has no survey scale.',
          ],
        ],
      },
      {
        title: 'The second trial',
        source: 'J2',
        clue: 'The writer gives a name. What else would you need for a pin?',
        lines: [
          'A correspondent places the second trial on Pusey’s farm. The account stays in our table without a map pin.',
          [
            'The second trial was held at Cirencester College.',
            '“Since worked” places the college demonstration later in the sequence.',
          ],
          'The map leaves out an event from 1851. The second trial survives in writing, with Pusey named as host.',
        ],
        limits: [
          'A host’s name alone cannot locate the field on a modern map.',
          [
            'No pin means the trial never took place.',
            'The report discusses a second trial. Missing coordinates concern where it happened.',
          ],
          'The later mention of Cirencester College leaves the trial site unresolved.',
        ],
        challenge: '“Why keep an event with no pin?”',
        reasons: [
          [
            'All events in 1851 are outside the date filter.',
            'The 1851 filter includes events in that year. It only acts on records with points.',
          ],
          'The press names Pusey’s farm. Neither account gives us a location we can verify for that trial.',
          [
            'The first trial has a point, so both events belong on it.',
            'The two reports distinguish different hosts.',
          ],
        ],
      },
    ],
  },
  {
    question: 'Who was cropped out?',
    title: 'Outside the frame',
    chapter: 3,
    art: 'S9',
    credit: 'Following the reaper · 1900–1912',
    lead: 'What should visitors notice first?',
    choices: [
      {
        title: 'The whole photograph',
        source: 'S9',
        clue: 'Look at the edges as well as the cutter.',
        lines: [
          'Widening the frame brings three people back into view. The machine was only part of this later harvest.',
          'Three people work beside horses and machinery. Our first crop hid the human work at the edges.',
          [
            'This photograph shows the crew who tested the reapers in 1851.',
            'Read the catalogue date. This photograph records a different harvest decades later.',
          ],
        ],
        limits: [
          [
            'The picture tells us how much each worker earned.',
            'A photograph can show a task. It does not supply a payroll.',
          ],
          'We can count three people, but the photograph alone cannot tell us their names.',
          'The picture cannot tell us how the workers felt about the machine.',
        ],
        challenge: '“How did the crop change the story?”',
        reasons: [
          [
            'The catalogue date tells us the workers’ names.',
            'Dating and identifying people are different kinds of evidence.',
          ],
          'The full plate shows people beyond the cutter. Our narrower view removed them from the story.',
          [
            'The photographer left the people out of the original.',
            'The people are visible on the plate. The game created the narrower view.',
          ],
        ],
      },
      {
        title: 'The catalogue date',
        source: 'S9',
        clue: 'Match the date to the picture it describes.',
        lines: [
          [
            'The Yorkshire Museum plate was made at the 1851 trials.',
            'Check the years on the catalogue record against 1851.',
          ],
          'The museum dates this photograph to 1900–1912. It shows a later harvest, decades after the exhibition.',
          'This reaper looks familiar, but the catalogue places the scene in 1900–1912. It can only serve as a later comparison.',
        ],
        limits: [
          'The plate cannot identify anyone who worked at the 1851 trials.',
          'The date alone cannot tell us which field the photographer visited.',
          [
            'The museum’s address locates the field in the photograph.',
            'A collection address tells us who holds the plate. Where was the camera?',
          ],
        ],
        challenge: '“Why can’t this be the 1851 trial?”',
        reasons: [
          'The catalogue links 1900–1912 to this glass plate. Even its earliest date comes after 1851.',
          [
            'A photograph with horses must have been made after 1851.',
            'Horses do not supply a date. Which record identifies the plate?',
          ],
          [
            'The image is monochrome, so we know the exact year.',
            'Colour alone cannot date a photograph. Look at the catalogue entry.',
          ],
        ],
      },
    ],
  },
];

const studioPages = ['stories', 'source', 'line', 'limit', 'proof'];
function composition() {
  state.compositions ??= {};
  return (state.compositions[state.focus] ??= { attempts: [], seen: [] });
}
function labelNote(f) {
  return f?.guided ? 'Museum wording · Visitor selections' : 'Visitor draft · Pending human review';
}
function studioMenu() {
  if (!labelPreview) return menuBar();
  hud.hidden = false;
  hud.innerHTML = `<div class="topgroup"><a href="index.html" class="plain">${ic('back', 16)} Return to game</a></div>
    <div class="topgroup"><span class="rehearsal">Practice<span> · No progress saved</span></span>${tool('mute', 'sound', 'Mute sound') + tool('expand', 'fullscreen', 'Toggle fullscreen')}</div>`;
  drawAudio();
}
function studioStart() {
  return (
    !state.printed &&
    (studioPages.includes(state.studioPage) || (!state.studioPage && !validSource(state.focus)))
  );
}
function visitStudio(page) {
  if (state.printed || next() !== 4 || !studioPages.includes(page)) return;
  state.studioPage = page;
  state.pending = null;
  save();
  if (cur !== 4) return enter(4, true);
  host.hidden = true;
  hush();
  voiceName = '';
  phase = 'curate';
  const i = state.focus,
    d = composition(),
    topic = labelStories[i],
    lead = topic.choices[d.lead];
  if (page === 'stories') return showStories();
  if (page === 'source' || !lead) return showSources(topic);
  if (page === 'proof' && typeof lead.lines[d.line] === 'string' && typeof lead.limits[d.limit] === 'string')
    return showChallenge(topic, d, lead);
  const limiting = page === 'limit' && typeof lead.lines[d.line] === 'string';
  const sample = editorialChecks[i].evidence[d.lead];
  stage.innerHTML = `<section class="atelier editScene">
    ${studioNav(limiting ? 'line' : 'source', limiting ? 'Change opening' : 'Change record', limiting ? 3 : 2)}
    <div class="editingDesk">
      <div class="deskArt">
        <article class="proofSheet">
          <div class="slipCaption">${ic('book', 15)} ${sample.locator}</div>
          ${excerpt(sample)}
          <blockquote>${sample.quote}</blockquote>
          <div class="slipCaption">Label in progress</div>
          <h3>${exhibits[i].title}</h3>
          ${limiting ? `<p class="inkLine">${clean(lead.lines[d.line])}</p>` : '<div class="blankLine">Choose an opening line</div>'}
          <div class="blankLine">${limiting ? 'Next, add a limit' : 'What remains uncertain?'}</div>
        </article>
      </div>
      <div class="deskChoices">
        <div class="over">${limiting ? '03 &nbsp; / &nbsp; The limit' : '02 &nbsp; / &nbsp; The opening'}</div>
        <h2>${limiting ? 'What is still unknown?' : 'Which line belongs here?'}</h2>
        <p>${limiting ? 'Choose one caution for the next visitor. Two fit the evidence.' : 'Choose an opening the record supports. Two readings are possible.'}</p>
        ${studioOptions(limiting ? 'limit' : 'line', limiting ? lead.limits : lead.lines, d)}
        <div class="editorAside">${b('shelf:' + sample.id, ic('zoom', 17) + ' Inspect ' + sample.id, 'plain')}
        <details><summary>Hint</summary><p>${limiting ? sample.note : lead.clue}</p></details></div>
      </div>
    </div></section>`;
  studioFocus();
}
function studioFocus() {
  stage.focus({ preventScroll: true });
  const container = $('.atelier');
  if (!container) return;
  container.scrollTop = 0;
  // Make the action visible on small screens. Both passages stay within reach.
  if (!container.matches('.editScene') || container.scrollHeight <= container.clientHeight) return;
  const action = container.querySelector('.studioNext') || container.querySelector('.wordOptions');
  if (!action) return;
  const visibleTop = hud.getBoundingClientRect().bottom + 12;
  const delta = Math.min(
    action.getBoundingClientRect().bottom - innerHeight + 18,
    container.querySelector('.deskChoices').getBoundingClientRect().top - visibleTop,
  );
  if (delta > 0) container.scrollTop = delta;
}
function showStories() {
  for (const id of ['J2', 'J1', 'S3']) {
    const img = new Image();
    img.src = 'media/' + records[id].img;
  }
  stage.innerHTML = `<section class="atelier storyHall">
    <div class="hallHeading"><div class="over">V &nbsp; / &nbsp; The exhibition</div>
    <h2>Choose a story</h2><p>Build a museum label from the evidence. Choose the words, then answer a visitor’s question. No typing required.</p></div>
    <div class="storyTriptych">${labelStories
      .map((t, i) => {
        const progress = state.compositions[i];
        return b(
          'story:' + i,
          `<img src="small/${records[t.art].img}.webp" alt=""><span class="storyNo">0${i + 1}</span><span class="storyInside"><small>${t.credit}</small><strong>${t.question}</strong><span>${progress?.lead != null ? 'Continue' : 'Choose story'} ${ic('arrow', 18)}</span></span>`,
          'storyFrame',
        );
      })
      .join('')}</div>
    <div class="storyBottom">
    ${labelPreview ? '<span>Practice with real records. Your saved game stays separate.</span>' : b('wing', ic('fold') + ' My four findings', 'plain')}
    ${b('ownLabel', ic('file', 16) + ' Write my own', 'plain')}
    </div>
  </section>`;
  studioFocus();
}
function studioNav(back, label, n) {
  return `<div class="studioNav">
    ${b('backStudio:' + back, ic('back', 16) + ' ' + label, 'plain')}
    <ol aria-label="Label steps">${['Record', 'Opening', 'Limit', 'Defence']
      .map(
        (name, k) =>
          `<li ${k === n - 1 ? 'aria-current="step"' : ''} class="${k < n - 1 ? 'complete' : ''}">${k < n - 1 ? ic('check', 14) : k + 1} <span>${name}</span></li>`,
      )
      .join('')}</ol>
    ${b('ownLabel', ic('file', 16) + ' Write my own', 'plain')}
  </div>`;
}
function excerpt(x) {
  const media = 'media/' + records[x.id].img;
  if (x.catalogue)
    return `<div class="catalogueSlip"><span>Yorkshire Museum &nbsp; / &nbsp; YORYM S79</span><strong>1900–1912</strong><span>Following the reaper · Glass plate</span></div>`;
  return x.photo
    ? `<div class="frameComparison">
      <figure><div><img src="${media}" alt="A narrow view of the cutter."></div><figcaption>Game crop</figcaption></figure>
      <figure><div><img src="${media}" alt="Full plate with three people, horses and a reaper."></div><figcaption>Full plate</figcaption></figure>
     </div>`
    : `<svg class="leadScan" viewBox="${x.box}" aria-hidden="true"><image href="${media}" width="${x.id === 'S3' ? 1400 : 1243}" height="${x.id === 'S3' ? 2187 : 2100}"/></svg>`;
}
function showSources(topic) {
  const i = state.focus,
    recordsHere = editorialChecks[i].evidence;
  const previous = state.portfolio[topic.chapter];
  stage.innerHTML = `<section class="atelier chooseLead">
  ${studioNav('stories', 'All stories', 1)}
  <div class="sourceBody">
    <div class="sourceTitle"><div class="over">01 &nbsp; / &nbsp; ${topic.title}</div><h2>${topic.lead}</h2>
      <p>${previous ? 'You kept “' + clean(previous.topic) + '” in your gallery. ' : ''}Choose the view you want visitors to see first.</p></div>
    <div class="pairOfRecords">${recordsHere
      .map(
        (x, k) => `<article>
      <div class="slipCaption">${x.locator}</div>
      <h3>${topic.choices[k].title}</h3>
      ${b('shelf:' + x.id, excerpt(x), 'inspectCrop', 'aria-label="Inspect full record ' + x.id + '"')}
      <blockquote>${x.quote}</blockquote>
      <div class="recordFoot">${
        b(
          'lead:' + k,
          'Lead with ' + (i === 2 ? ['the image', 'the date'][k] : x.id) + ' ' + ic('arrow', 17),
          'inkbtn',
        ) + b('shelf:' + x.id, ic('zoom', 16) + ' Inspect', 'plain')
      }</div>
      </article>`,
      )
      .join('')}</div>
    </div></section>`;
  studioFocus();
}
function studioOptions(type, options, d) {
  return `<div class="wordOptions" aria-label="Choose one">${options
    .map((opt, n) =>
      b(
        'wording:' + n,
        `<i>${'ABC'[n]}</i><span>${clean(Array.isArray(opt) ? opt[0] : opt)}</span>${ic(n === d[type] ? 'check' : 'arrow', 16)}`,
        'wordOption',
        'data-part="' + type + '"',
      ),
    )
    .join('')}</div>
    <p class="studioFeedback" role="status"></p>`;
}

function showChallenge(topic, d, lead) {
  const i = state.focus,
    l = editorialChecks[i];
  const n = d.view ?? d.lead;
  if (!d.seen.includes(n)) d.seen.push(n);
  const ready = d.seen.length === 2,
    supported = typeof lead.reasons[d.reason] === 'string';
  save();
  stage.innerHTML = `<section class="atelier editScene evidenceChallenge">
    ${studioNav('limit', 'Change limit', 4)}
    <div class="editingDesk">
      <div class="deskArt">
        <article class="proofSheet readingLeaf">
          <div class="readingTabs">${l.tabs
            .map((name, v) =>
              b(
                'inspectLead:' + v,
                (d.seen.includes(v) ? ic('check', 16) : '0' + (v + 1)) + ' ' + name,
                '',
                'aria-pressed="' + (v === n) + '"',
              ),
            )
            .join('')}</div>
          ${readingPane(n)}
        </article>
      </div>
      <div class="deskChoices">
        <div class="over">04 &nbsp; / &nbsp; A visitor asks</div>
        <h2>${lead.challenge}</h2>
        <div class="finishedCopy"><strong>${clean(lead.lines[d.line])}</strong> ${clean(lead.limits[d.limit])}</div>
        ${
          !ready
            ? `<p>Check your label against the other view before you answer.</p>
         ${b('inspectLead:' + (1 - n), 'Compare with ' + l.tabs[1 - n].toLowerCase() + ' ' + ic('arrow', 18), 'brass studioNext')}`
            : supported
              ? `<p class="chosenReason">${ic('check', 18)}<span>${clean(lead.reasons[d.reason])}</span></p>
          <div class="readyActions">${b('strikeSeal', ic('award', 18) + ' Mark comparison complete', 'brass studioNext') + b('retryReason', 'Change answer', 'plain')}</div>
          <small>The stamp records your comparison. The museum supplied the wording.</small>`
              : '<p>Which answer can you support from these records?</p>' +
                studioOptions('reason', lead.reasons, d)
        }
      </div>
    </div></section>`;
  studioFocus();
}
function chooseWords(k) {
  const d = composition(),
    lead = labelStories[state.focus].choices[d.lead];
  const type = { line: 'line', limit: 'limit', proof: 'reason' }[state.studioPage];
  if (!lead || !type || (type === 'reason' && d.seen.length !== 2)) return;
  const item = lead[type + 's'][k];
  if (!item) return;
  d.attempts.push({ source: lead.source, view: d.lead, type, option: k, accepted: typeof item === 'string' });
  if (Array.isArray(item)) {
    const msg = $('.studioFeedback'),
      btn = $$('.wordOption')[k];
    msg.textContent = item[1];
    btn.classList.add('retryLine');
    if (btn.matches('button:last-of-type')) btn.before(msg);
    else btn.after(msg);
    msg.scrollIntoView({ block: 'nearest' });
    save();
    fx('miss');
    return;
  }
  if (type !== 'reason' && d[type] !== k) {
    delete d.reason;
    d.seen = [];
    delete d.view;
  }
  d[type] = k;

  fx('yes');
  visitStudio(type === 'line' ? 'limit' : 'proof');
}
function sealComposition() {
  if (state.printed || next() !== 4 || state.studioPage !== 'proof' || phase !== 'curate') return;
  const i = state.focus,
    d = composition(),
    lead = labelStories[i].choices[d.lead],
    l = editorialChecks[i];
  if (!lead || ![0, 1].every((n) => d.seen.includes(n))) return;
  const text = lead.lines[d.line],
    limit = lead.limits[d.limit],
    reason = lead.reasons[d.reason];
  if (
    ![text, limit, reason].every((t) => typeof t === 'string') ||
    editorialConcern(text) ||
    editorialConcern(limit)
  )
    return;
  state.finalLabel = {
    focus: i,
    guided: true,
    text,
    limit,
    reason,
    cite: lead.source,
    refs: [...l.refs],
    views: d.seen.map((n) => l.tabs[n]),
    lead: lead.title,
    attempts: [...d.attempts],
  };
  state.pending = null;
  state.printed = true;
  state.where = 4;
  save();
  revealSeal();
}
function studioAction(act, k) {
  if (act === 'guidedRoute' && (phase === 'write' || phase === 'defend' || phase === 'print')) {
    if (lib.open) lib.close();
    defenceSession = null;
    const d = composition();
    visitStudio(
      phase === 'print' ? 'stories' : d.lead == null ? 'source' : d.line == null ? 'line' : 'limit',
    );
    return true;
  }
  if (act === 'practiceAgain' && labelPreview && state.printed) {
    state = initial();
    state.where = 4;
    state.studioPage = 'stories';
    wall();
    return true;
  }
  if (phase !== 'curate' || state.printed) return false;
  switch (act) {
    case 'story': {
      state.focus = +k;
      const d = composition();
      visitStudio(d.lead == null ? 'source' : d.line == null ? 'line' : d.limit == null ? 'limit' : 'proof');
      break;
    }
    case 'backStudio':
      visitStudio(k);
      break;
    case 'ownLabel': {
      const fromChoices = state.studioPage !== 'stories';
      state.studioPage = 'own';
      save();
      wall();
      if (fromChoices && !validSource(state.focus)) citationTest();
      break;
    }
    case 'lead': {
      const d = composition();
      if (d.lead !== +k) state.compositions[state.focus] = { lead: +k, attempts: d.attempts, seen: [] };
      visitStudio('line');
      break;
    }
    case 'wording':
      chooseWords(+k);
      break;
    case 'inspectLead': {
      const d = composition();
      d.view = +k;
      visitStudio('proof');
      break;
    }
    case 'retryReason':
      delete composition().reason;
      visitStudio('proof');
      break;
    case 'strikeSeal':
      sealComposition();
      break;
    default:
      return false;
  }
  return true;
}
