'use strict';
// A field note is about the topic of the visitor's label. Practice uses the medal case.
const editorialChecks = [
  {
    object: 'J2',
    refs: ['J2', 'S3'],
    challenge: 'Who described the award as a ranking?',
    options: [
      'The jury ranked the machines in its report.',
      'The correspondent ranked them in the press account.',
    ],
    correct: 1,
    hint: 'Open J2 at the end of the letter. Then look for “not to decide” in S3.',
    result: 'The correspondent ranks the machines. Pusey says the jury could consider both for medals.',
    prompt: 'Which words support your reading, and whose words are they?',
    tabs: ['Press account', 'Jury report'],
    evidence: [
      {
        id: 'J2',
        heading: 'The correspondent’s verdict',
        locator: 'J2 · Rodgers, 1852, p. 16',
        box: '74 1310 1105 105',
        quote: '“as being the best Reaper”',
        note: 'A correspondent writing from London on 21 August 1851. Rodgers reprinted this account the following year.',
      },
      {
        id: 'S3',
        heading: 'A different question',
        locator: 'S3 · Pusey, Class IX, p. 232',
        box: '90 1050 624 128',
        quote: '“not to decide which was the best implement”',
        note: 'The sentence allows either or both to qualify. The same column ends with advice about particular crops. Which question does your sentence answer?',
      },
    ],
  },
  {
    object: 'J1',
    refs: ['J1', 'G3', 'J2', 'S3'],
    challenge: 'Which point can the museum defend?',
    options: [
      'Tiptree Hall as a landmark for the first visit.',
      'Tiptree Hall as the cutting site for both trials.',
    ],
    correct: 0,
    hint: 'Match Johnson’s place name with G3. J2 names a different host for a later trial.',
    result:
      'A named hall and a listed location support a landmark. The accounts leave the exact strips unresolved.',
    prompt: 'Which record supports a point or a blank, and how precise is it?',
    tabs: ['First visit', 'Later trial'],
    evidence: [
      {
        id: 'J1',
        other: 'G3',
        heading: 'A name and a grid reference',
        locator: 'J1 · Johnson in Rodgers, p. 15',
        box: '40 503 1124 135',
        quote: '“Mr. Mechi’s farm, in Essex, (Tiptree Hall,)”',
        note: 'Johnson dates the visit to 24 July. Historic England entry 1224973 gives TL 89052 14776 for the hall. It supplies no field boundary.',
      },
      {
        id: 'J2',
        other: 'S3',
        heading: 'A farm without a point',
        locator: 'J2 · Rodgers, 1852, p. 16',
        box: '71 1209 1109 112',
        quote: '“upon the farm of the Hon. Mr. Pusey”',
        note: 'The description gives no surveyed position. Pusey mentions later work at Cirencester College on p. 232. That reference cannot locate this trial.',
      },
    ],
  },
  {
    object: 'S9',
    refs: ['S9'],
    challenge: 'What can this photograph establish?',
    options: [
      'It identifies the people who worked at the 1851 trials.',
      'It shows people at a different, later harvest.',
    ],
    correct: 1,
    hint: 'Inspect the glass plate and its catalogue date. Could the camera have recorded the trial in 1851?',
    result: 'The full image shows workers. Its date rules out both 1851 trials.',
    prompt: 'Which visible detail or catalogue fact supports your sentence?',
    tabs: ['Full frame', 'Catalogue'],
    evidence: [
      {
        id: 'S9',
        heading: 'Beyond the cutter',
        locator: 'S9 · Following the reaper',
        photo: true,
        quote: 'What did the narrow view leave out?',
        note: 'The full frame includes three people and horses. Which of their tasks can you see? Which parts of their experience remain beyond the photograph?',
      },
      {
        id: 'S9',
        heading: 'Another harvest',
        locator: 'S9 · Yorkshire Museum',
        catalogue: true,
        quote: '1900–1912 · YORYM S79',
        note: 'York Museums Trust dates the glass plate to 1900–1912. The catalogue attributes it to Sydney Harold Smith or collaborators. We cannot identify a worker or place the camera at Tiptree.',
      },
    ],
  },
];
function currentLesson(i) {
  return i === 4 ? { ...lessons[i], ...editorialChecks[practice ? 0 : state.focus] } : lessons[i];
}
const sourceChoices = [
  [
    ['S3', 'Jury rule and individual opinion'],
    ['J2', 'The correspondent’s ranking'],
  ],
  [
    ['J1', 'The first visit'],
    ['G3', 'The listed hall and grid reference'],
    ['J2', 'The host of the later trial'],
    ['S3', 'Pusey’s account of the sequence'],
  ],
  [['S9', 'Full frame and museum catalogue']],
];
function validSource(i) {
  return sourceChoices[i].some(([id]) => id === state.cites[i]);
}
function citationTest() {
  const i = state.focus;
  panel(`<div class="over">Exhibition &nbsp; / &nbsp; Select evidence</div>
    <h2>${exhibits[i].title}</h2><p>Choose the main record for your claim. Use the eye to check it first. Compare both views and pick the detail that supports your reading. Your writing stays a draft for human review.</p>
    ${sourceChoices[i].map(([id, why]) => `<div class="citationRow">${b('chooseRef:' + id, '<b>' + id + '</b><span>' + why + '</span>', 'entry') + tool('shelf:' + id, 'eye', 'Inspect ' + id)}</div>`).join('')}
    ${b('guidedRoute', ic('help', 16) + ' Build with choices instead', 'plain')}
    <p class="citeFoot">${['An award and a ranking are different claims.', 'We will credit the first visit, the hall listing and both accounts of the later trial.', 'The plate and its catalogue describe different things.'][i]}</p>`);
}
function archiveReason(d) {
  if (tidyLabel(d.reason)) d.previousReason = d.reason;
  delete d.reason;
}
function chooseCitation(id) {
  const i = state.focus;
  if (!sourceChoices[i].some(([k]) => k === id)) return;
  if (state.cites[i] !== id) archiveReason(draft());
  state.cites[i] = id;
  lib.close();
  save();
  displayWall();
  $('#claim').focus({ preventScroll: true });
}
const tidyLabel = (t) =>
  String(t || '')
    .trim()
    .replace(/\s+/gu, ' ');
function labelProblem(d) {
  const text = tidyLabel(d.text),
    limit = tidyLabel(d.limit);
  if (!/\p{L}/u.test(text) || !/\p{L}/u.test(limit) || text.toLowerCase() === limit.toLowerCase())
    return 'Give the visitor both an interpretation and a distinct limit in your own words.';
  if ([text, limit].some((t) => (t.match(/[\p{L}\p{N}]+/gu) || []).length < 3))
    return 'Use a short phrase or sentence for each part. What can we claim, and what remains uncertain?';
  return '';
}
// Narrow, local prompts for recurring misattributions. These do not attempt to grade prose.
function editorialConcern(text) {
  const t = tidyLabel(text)
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/m['’]cormick/g, 'mccormick');
  const claims = t.split(/[.!?;]+/);
  for (const s of claims) {
    // Avoid treating common explicit denials of a claim as assertions.
    if (
      /\b(?:no (?:evidence|proof|reason)|cannot (?:say|show|conclude|claim)|does not (?:say|show|establish|mean)|wrong to (?:claim|say)|cannot tell|never said)\b.{0,30}\b(?:jury|photo|trial)\b/.test(
        s,
      ) ||
      /\b(?:ranked neither|ranked no|did not rank|ranked nobody|rather than ranking|no (?:official )?ranking|no (?:first place|first prize)|did not (?:win|take|come|give|award|place)|does not prove|cannot infer)\b/.test(s)
    )
      continue;
    if (
      /\b(?:jury|jurors|judges)\s+(?:officially\s+)?(?:rank(?:ed|s)?|declar(?:ed|es)|judg(?:ed|es)|nam(?:ed|es)|chose|selected|voted|called|found)\b[^,]{0,62}\b(?:best|first|superior|number one)\b/.test(
        s,
      ) ||
      /\b(?:best|first)\b.{0,18}\bby the (?:jury|judges|jurors)\b/.test(s) ||
      /\b(?:first (?:place|position|prize)|came first|ranked first|number one|winner|won first|topped)\b.{0,42}\b(?:jury|judges|jurors)(?:'s|')?(?: official)? (?:ranking|verdict|standings|contest|decision)\b/.test(s) ||
      /\b(?:jury|judges|jurors)(?:'s|')? (?:official )?(?:ranking|standings|decision|verdict)\b.{0,52}\b(?:first|best|winner|number one)\b/.test(s) ||
      /\b(?:jury|jurors|judges)\s+(?:gave|awarded|granted|placed|put)\b.{0,55}\b(?:first place|first prize|first position|first overall|in first|in the lead)\b/.test(s) ||
      /\bjury(?:'s)? (?:task|job|aim|purpose) was to (?:rank|choose|decide|select)\b/.test(s)
    )
      return 'Check the attribution. J2 ranks the machines. In S3 the jury could award either or both. Give the ranking to its author or qualify the wording.';
    if (
      /\b(?:second|later) trial (?:was |took place |occurred |happened |was held )?(?:at|in|on) (?:the )?(?:tiptree|cirencester|mechi)/.test(
        s,
      )
    )
      return 'Check the two visits. J2 names Pusey’s farm for a later trial. S3 does not place that trial at Tiptree or Cirencester College.';
    if (
      /\b(?:photo(?:graph)?|plate|image|picture)\s+(?:was (?:taken|made|shot) in 1851|(?:shows|captures|depicts|records|documents)\s+(?:the )?(?:crew at tiptree|(?:first|second) trial|1851))\b/.test(
        s,
      )
    )
      return 'Check S9. The catalogue dates the plate to 1900–1912. Please distinguish that harvest from the 1851 trials.';
  }
  return '';
}
// The comparison is machine-checkable. Independent prose always remains a draft.
const detailChecks = [
  {
    question: 'Which words describe who could qualify?',
    options: ['J2 · “the best Reaper”', 'S3 · “either or both”', 'S3 · “barley and oats”'],
    key: 1,
    hint: 'Look for the award rule in S3. One phrase is a press judgement, another is crop advice.',
    note: 'S3 allows two awards. J2 gives the correspondent’s view.',
  },
  {
    question: 'Which detail places the later trial on a different farm?',
    options: ['J1 · “Tiptree Hall”', 'G3 · TL 89052 14776', 'J2 · “upon the farm of the Hon. Mr. Pusey”'],
    key: 2,
    hint: 'The grid reference locates the hall. Check the name in the later account.',
    note: 'J2 names a host. It gives no precise field location.',
  },
  {
    question: 'What rules out an 1851 trial scene?',
    options: ['S9 · The catalogue dates it to 1900–1912', 'S9 · Three people are visible', 'S9 · There is a horse-drawn reaper'],
    key: 0,
    hint: 'The equipment and people cannot date the image. Compare the catalogue entry.',
    note: 'The catalogue places the harvest decades later. It does not identify the workers.',
  },
];
let defenceSession = null;
function detailSelection() {
  const session = defenceSession, question = detailChecks[state.focus], control = $('#sourceDetail');
  if (!session || session.seen.size !== 2 || !control) return;
  const value = control.value;
  const right = value === String(question.key);
  session.detail = right ? question.options[question.key] : '';
  if (value) session.selections.push(question.options[Number(value)]);
  $('#detailResponse').textContent = right ? question.note : value ? question.hint : 'Select one detail to continue.';
  control.setAttribute('aria-invalid', String(Boolean(value) && !right));
  $('#approveReason').disabled = !right;
}
function draftWarning(f) {
  return [f.text, f.limit, f.reason].map(editorialConcern).find(Boolean) || '';
}
function syncDraftWarning(d) {
  const message = draftWarning(d);
  const flag = $('#draftFlag');
  flag.hidden = !message;
  flag.textContent = message;
  const button = $('#approveReason');
  button.innerHTML = ic(message ? 'download' : 'book', 19) + (message ? 'Keep for discussion' : 'Finish comparison');
  const hint = $('.defendHint');
  hint.classList.remove('retry');
  hint.textContent = message
    ? 'Revise the claim or keep an unsealed copy for discussion.'
    : 'Your wording stays a visitor draft for human review. Use at least four different words.';
}

function proofLabel() {
  const i = state.focus,
    d = draft();
  const issue = labelProblem(d);
  if (issue) {
    $('#editorMsg').textContent = issue;
    $('#editorMsg').scrollIntoView({ block: 'nearest' });
    fx('miss');
    return;
  }
  if (!validSource(i)) return citationTest();
  if (next() !== 4 || state.printed) return;
  if (d.checked) return openDefence();
  startLesson(4);
}
function readingPane(n) {
  const i = state.focus,
    x = editorialChecks[i].evidence[n],
    r = records[x.id];
  const art =
    x.photo || x.catalogue
      ? `<img src="media/${r.img}" alt="Three people with horses and a reaper at a later harvest." class="proofPhoto">`
      : `<svg viewBox="${x.box}" aria-hidden="true"><image href="media/${r.img}" width="${x.id === 'S3' ? 1400 : 1243}" height="${x.id === 'S3' ? 2187 : 2100}"/></svg>`;
  return `<div class="witnessEntry${x.catalogue ? ' fromCatalogue' : ''}">
    <div class="witnessLocator">${x.locator}</div>
    <h2>${x.heading}</h2>
    ${b('shelf:' + x.id, art, 'pageFacsimile', 'aria-label="Open full record ' + x.id + '"')}
    <blockquote>${x.quote}</blockquote><p>${x.note}</p>
    <div class="openRecords">${b('shelf:' + x.id, ic('zoom', 17) + ' Inspect ' + x.id, 'plain')}
      ${x.other ? b('shelf:' + x.other, ic('book', 17) + ' Check ' + x.other, 'plain') : ''}
      ${x.catalogue ? b('src:S9', ic('file', 17) + ' Record S9', 'plain') : ''}
    </div></div>`;
}
function readEvidence(n) {
  const session = defenceSession;
  if (!session || phase !== 'defend' || ![0, 1].includes(n)) return;
  session.seen.add(n);
  const el = $('#witness');
  el.innerHTML = readingPane(n);
  $$('.readingTabs button').forEach((btn, idx) => {
    btn.setAttribute('aria-pressed', idx === n);
    btn.querySelector('.readMark').textContent = session.seen.has(idx) ? '✓' : '0' + (idx + 1);
  });
  const ready = session.seen.size === 2;
  $('#compareHint').textContent = ready
    ? 'You’ve opened both views. Now defend your words.'
    : 'Open “' + editorialChecks[state.focus].tabs[1 - n] + '” to compare.';
  $('#sourceDetail').disabled = !ready;
  $('#approveReason').disabled = !ready || !session.detail;
  if (ready && !session.detail) $('#detailResponse').textContent = 'Select one detail to continue.';
}
function openDefence() {
  if (
    (practice && cur === -4) ||
    next() !== 4 ||
    state.printed ||
    !validSource(state.focus) ||
    !draft().checked
  )
    return;
  const i = state.focus,
    d = draft(),
    l = editorialChecks[i];
  cleanup();
  music.pause();
  lessonNow = -1;
  cur = -4;
  phase = 'defend';
  document.body.dataset.scene = 'defence';
  const detail = detailChecks[i];
  const first =
    (i === 0 && state.cites[i] === 'S3') || (i === 1 && ['J2', 'S3'].includes(state.cites[i])) ? 1 : 0;
  defenceSession = { i, seen: new Set(), detail: '', selections: [] };
  state.pending = 4;
  save();
  stage.innerHTML = `<section class="defenceDesk">
    <div class="defenceTop"><div>${palace}<span>Exhibition &nbsp; / &nbsp; Final reading</span></div>
      <div>${b('amend', ic('back', 15) + ' Edit label', 'plain') + tool('expand', 'fullscreen', 'Toggle fullscreen')}</div></div>
    <div class="readingSpread">
      <section class="witnessPane" aria-label="Compare the evidence">
        <div class="readingTabs">${l.tabs.map((t, n) => b('readEvidence:' + n, '<i class="readMark" aria-hidden="true"></i>' + t, '', 'aria-controls="witness"')).join('')}</div>
        <div id="witness" aria-live="polite"></div><small id="compareHint" role="status"></small>
      </section>
      <section class="draftPane" aria-label="Your interpretation">
        <div class="over">Your words &nbsp; / &nbsp; ${state.cites[i]} &nbsp; · &nbsp; ${exhibits[i].title}</div>
        <h2>Can you defend it?</h2>
        <p class="claimQuote">${clean(tidyLabel(d.text))}</p><p class="draftLimit">${clean(tidyLabel(d.limit))}</p>
        <p id="draftFlag" class="editorFlag" role="status" hidden></p>
        <label for="sourceDetail">${detail.question}</label>
        <select id="sourceDetail" aria-describedby="detailResponse" disabled>
          <option value="">Choose a source detail</option>
          ${detail.options.map((answer, k) => `<option value="${k}">${answer}</option>`).join('')}
        </select>
        <p id="detailResponse" role="status">Open both views to unlock this question.</p>
        ${d.previousReason ? '<details class="earlierReason"><summary>Read my earlier explanation</summary><p>' + clean(d.previousReason) + '</p></details>' : ''}
        <label for="reason">${l.prompt}</label>
        <textarea id="reason" rows="3" maxlength="240" placeholder="Name a detail and explain how it supports your claim.">${clean(d.reason)}</textarea>
        <div class="defendActions">
          ${b('approve', 'Finish comparison', 'brass', 'id="approveReason" disabled')}
          ${b('amend', 'Revise my words', 'plain')}
          ${b('guidedRoute', 'Build with choices', 'plain')}
        </div>
        <p class="defendHint" role="status"></p>
      </section>
    </div></section>`;
  $('#sourceDetail').onchange = detailSelection;
  syncDraftWarning(d);
  $('#reason').oninput = (e) => {
    d.reason = e.target.value;
    syncDraftWarning(d);
    save();
  };
  readEvidence(first);
  stage.focus({ preventScroll: true });
}
function amendLabel() {
  if (phase !== 'defend') return;
  state.pending = null;
  defenceSession = null;
  save();
  enter(4, true);
}
function approveLabel() {
  const s = defenceSession,
    i = state.focus,
    d = draft();
  if (
    !s ||
    s.i !== i ||
    s.seen.size !== 2 ||
    s.detail !== detailChecks[i].options[detailChecks[i].key] ||
    next() !== 4 ||
    !validSource(i) ||
    !d.checked ||
    state.printed ||
    phase !== 'defend' ||
    labelProblem(d)
  )
    return;
  const text = tidyLabel(d.text),
    limit = tidyLabel(d.limit),
    reason = tidyLabel(d.reason);
  const warn = draftWarning(d);
  const msg = $('.defendHint');
  if (
    new Set(reason.toLowerCase().match(/[\p{L}\p{N}]+/gu)).size < 4 ||
    [text, limit].some((t) => t.toLowerCase() === reason.toLowerCase())
  ) {
    msg.textContent =
      'Explain one link between your wording and a detail in the record. Use at least four different words, distinct from your label.';
    msg.classList.add('retry');
    msg.scrollIntoView({ block: 'nearest' });
    fx('miss');
    return;
  }
  const f = {
    focus: i,
    text,
    limit,
    reason,
    cite: state.cites[i],
    refs: [...editorialChecks[i].refs],
    detail: s.detail,
    selections: [...s.selections],
    review: 'Visitor draft · Pending human review',
    views: [...s.seen].map((n) => editorialChecks[i].tabs[n]),
  };
  if (warn) {
    const data = [
      'BEYOND THE MEDAL',
      'Discussion draft · UNSEALED',
      'Claim — ' + text,
      'Limit — ' + limit,
      'My defence — ' + reason,
      'Supporting detail selected — ' + s.detail,
      'Editorial question — ' + warn,
      'Selected record — ' + f.cite,
      ...new Set(
        [...f.refs, 'J2', 'S3', 'S9']
          .filter((id) => f.refs.includes(id) || warn.includes(id))
          .map((id) => [id, records[id].locator, records[id].url].join(' · ')),
      ),
    ];
    saveNotesFile(data, 'Beyond-the-Medal-discussion-draft.txt');
    msg.textContent = 'Discussion draft prepared. Revise your words or switch to guided choices to continue.';
    return;
  }
  state.finalLabel = f;
  state.pending = null;
  state.printed = true;
  state.where = 4;
  defenceSession = null;
  save();
  revealSeal();
}
