/* Offline speech, the continuous chamber score and action effects. */
(() => {
  'use strict';
  const T = window.Trail;
  const $ = (id) => document.getElementById(id);
  const clips = { ...window.ExpeditionLines, ...window.ExpeditionSourceLines };
  // Keep the element the player started. WebKit may require a new gesture for
  // a new <audio>, even when the previous sentence ended normally.
  const voice = document.createElement('audio');
  voice.id = 'trail-voice';
  voice.hidden = true;
  voice.preload = 'auto';
  $('dock').append(voice);
  let ac,
    effects,
    current,
    index = 0,
    queue = [],
    ticket = 0,
    timer = 0,
    retry = false,
    config,
    muted = false,
    paused = false,
    captions = true;
  const notes = {
    tap: [460],
    tick: [380],
    click: [294, 392],
    pop: [494, 659],
    spark: [784, 988, 1319],
    win: [523, 659, 784, 1047, 1319],
    laurel: [392, 523, 659, 784, 1047],
    clockwork: [329, 494, 392, 587, 659],
    wind: [262, 294, 392, 330],
    scribe: [440, 659, 587, 523],
    jam: [220, 165, 123],
    camera: [940, 310],
    paper: [],
    sweep: [],
    whoosh: [],
  };
  let score,
    musicGain,
    ramp,
    requested = false,
    opening = false,
    playing = false,
    held = false;
  // The same tempo does not suit every cast. These are small corrections to
  // the measured delivery in this edition, relative to each recording.
  const pace = {
    en:[.96,.93,.97,.97], it:[.98,.99,.98,.98], fa:[1,1,1,1],
    fr:[.92,.93,.95,.96], de:[.91,1,.96,.96], es:[.96,.95,.97,.97],
    nl:[1,1,.99,.99], zh:[.98,.98,.98,.98], tr:[.99,.99,.99,.99]
  };
  let preference = 1;
  try {
    const saved=Number(localStorage.getItem('btm.trail.v1.pace'));
    if([.85,1,1.1].includes(saved)) preference=saved;
  } catch {}
  function setRate(element,channel) {
    // The new cinema mix already includes its final pacing.
    const speed=(channel===3 ? 1 : (pace[config.lang]||pace.en)[channel])*preference;
    element.preservesPitch=true;
    element.defaultPlaybackRate=element.playbackRate=Math.max(.78,Math.min(1.1,+speed.toFixed(3)));
  }
  function paceVoice(key) {
    const part=(T.lines[key]||clips[key])?.speaker||'mira';
    const channel=part==='niko'?0:part==='mira'?1:2;
    setRate(voice,key.startsWith('film-cut-')?3:channel);
  }
  function musicState() {
    playing = !!score && !score.paused && !score.error && score.readyState >= 2;
    config?.onMusic?.(playing);
  }
  function prepareScore() {
    score = new Audio('audio/score/exploration.mp3');
    score.id = 'trail-score';
    score.loop = score.hidden = true;
    score.playsInline = true;
    document.body.append(score);
    for (const type of ['playing', 'pause', 'waiting', 'error']) score.addEventListener(type, musicState);
    score.volume = 0.12;
    routeScore();
  }
  function routeScore() {
    // Web Audio can adjust the music even on devices with hardware-only
    // element volume. On the cover the element may predate the first gesture.
    // Local file URLs can become silent if routed through Web Audio.
    if (ac && score && !musicGain && location.protocol !== 'file:') {
      try {
        const gain = ac.createGain();
        gain.gain.value = score.paused ? 0 : score.volume;
        ac.createMediaElementSource(score).connect(gain).connect(ac.destination);
        cancelAnimationFrame(ramp);
        score.volume = 1;
        musicGain = gain.gain;
      } catch {
        /* Use the element's own volume when media routing is unsupported. */
      }
    }
  }
  function silenceScore() {
    cancelAnimationFrame(ramp);
    if (!score) return;
    score.pause();
    musicState();
    if (musicGain) {
      musicGain.cancelScheduledValues(ac.currentTime);
      musicGain.value = 0;
    } else score.volume = 0;
  }
  function mixScore() {
    if (!requested || muted || held || document.hidden) return silenceScore();
    if (!score) prepareScore();
    const speaking = current && !current.error;
    const level = speaking ? (config.lang==='fa' ? .035 : .07) : opening ? 0.7 : 0.42;
    const seconds = level < 0.3 ? 0.045 : 0.48;
    if (musicGain) {
      const now = ac.currentTime;
      musicGain.cancelScheduledValues(now);
      musicGain.setTargetAtTime(level, now, seconds / 3);
    } else {
      // If the device ignores volume, never let a full-volume bed cover the words.
      if (score.volume === 1 && current) return silenceScore();
      cancelAnimationFrame(ramp);
      const start = performance.now(),
        old = score.volume;
      function step(now) {
        const progress = Math.max(0, Math.min(1, (now - start) / (1000 * seconds)));
        score.volume = old + (level - old) * progress;
        if (progress < 1) ramp = requestAnimationFrame(step);
      }
      ramp = requestAnimationFrame(step);
    }
    // A denied music request must never prevent narration. A later real
    // gesture retries the same score element without losing the loop position.
    if (score.paused) score.play().catch(musicState);
  }
  function music(enabled, onCover = false) {
    requested = Boolean(enabled);
    opening = onCover;
    mixScore();
  }
  function resumeContext() {
    if (!ac || document.hidden || muted) return;
    if (ac.state === 'suspended' || ac.state === 'interrupted') ac.resume().catch(() => {});
  }
  function unlock(event) {
    const activatingMusic = event?.target?.closest?.('#title-music');
    let created = false;
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        effects = ac.createGain();
        effects.connect(ac.destination);
        effects.gain.value = muted ? 0 : 1;
        routeScore();
        created = true;
        ac.onstatechange = () => {
          if (ac.state === 'interrupted' && !document.hidden) resumeContext();
        };
      }
      resumeContext();
    } catch {
      /* Media elements and captions work independently of Web Audio. */
    }
    if (!activatingMusic && requested && (created || score?.paused)) mixScore();
  }
  // An iPhone tap activates media on release. The click handler still invokes
  // play synchronously, including on the very first Play and on unmute.
  document.addEventListener('touchend', unlock, { capture: true, passive: true });
  document.addEventListener('keydown', unlock, true);
  document.addEventListener('click', unlock, true);
  function hide() {
    silenceScore();
    if (ac?.state === 'running') ac.suspend().catch(() => {});
    if (queue.length && !paused) {
      if (current) askToListen();
      else pause();
    }
  }
  function show() {
    if (document.hidden) return;
    resumeContext();
    mixScore();
  }
  document.addEventListener('visibilitychange', () => document.hidden ? hide() : show());
  window.addEventListener('pagehide', hide);
  window.addEventListener('pageshow', show);
  function sfx(name) {
    if (muted || !effects || document.hidden) return;
    const at = ac.currentTime;
    // The Persian mix omits broadband rustles, which sound like static
    // under short replies. Keep the pitched feedback for taps and jams.
    if (config?.lang!=='fa' && !current && ['camera', 'paper', 'sweep', 'whoosh', 'click'].includes(name)) {
      const len = { camera: 0.13, paper: 0.21, sweep: 0.31, whoosh: 0.34, click: 0.045 }[name];
      const b = ac.createBuffer(1, Math.floor(ac.sampleRate * len), ac.sampleRate),
        data = b.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const n = ac.createBufferSource(),
        g = ac.createGain(),
        f = ac.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = name === 'paper' ? 3500 : 1700;
      f.frequency.exponentialRampToValueAtTime(name === 'camera' ? 3000 : 430, at + len);
      n.buffer = b;
      n.connect(f).connect(g).connect(effects);
      g.gain.value = 0.001;
      g.gain.linearRampToValueAtTime(0.065, at + len * 0.22);
      if (name === 'camera') {
        g.gain.linearRampToValueAtTime(0.001, at + 0.06);
        g.gain.linearRampToValueAtTime(0.12, at + 0.09);
      }
      g.gain.exponentialRampToValueAtTime(0.001, at + len);
      n.start();
    }
    (notes[name] || notes.tap).forEach((freq, i) => {
      const o = ac.createOscillator(),
        g = ac.createGain(),
        start =
          at +
          i *
            (['laurel', 'wind', 'scribe', 'clockwork'].includes(name)
              ? 0.145
              : name === 'win'
                ? 0.092
                : 0.058);
      const short = ['tick', 'tap', 'camera', 'click'].includes(name),
        duration = short ? 0.07 : name === 'win' ? 0.44 : 0.2;
      o.type = name === 'jam' ? 'triangle' : 'sine';
      o.frequency.value = freq;
      if (short || name === 'pop')
        o.frequency.exponentialRampToValueAtTime(freq * (short ? 0.61 : 1.12), start + duration);
      o.connect(g).connect(effects);
      g.gain.value = 0.0001;
      g.gain.linearRampToValueAtTime((short ? 0.036 : 0.06) * (current ? .23 : 1), start + 0.009);
      g.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      o.start(start);
      o.stop(start + duration + 0.01);
    });
  }
  function stop() {
    ++ticket;
    clearTimeout(timer);
    retry = false;
    $('listen-now')?.remove();
    if (current) {
      voice.onended = voice.onerror = voice.onplaying = voice.onpause = voice.onwaiting = null;
      voice.pause();
      current = null;
    }
    document.querySelectorAll('.voicing').forEach((el) => el.classList.remove('voicing'));
    $('face').classList.remove('speaking');
  }
  const text = (key) => {
    const entry = T.lines[key] || clips[key];
    return entry?.localized?.[config.lang] ?? (entry ? config.t(entry.en, entry.it) : '');
  };
  function buttons() {
    const { icon, t } = config;
    const control = (id, symbol, label, attr = '') =>
      `<button type="button" id="${id}" aria-label="${label}" title="${label}" ${attr}>${icon(symbol)}</button>`;
    $('sound-controls').innerHTML =
      control('cc', 'captions', t('Captions', 'Sottotitoli'), `aria-pressed="${captions || muted || retry}"`) +
      control('repeat', 'replay', t('Listen again', 'Riascolta')) +
      control('pause', paused ? 'play' : 'pause', paused ? t('Continue', 'Continua') : t('Pause', 'Pausa'));
    $('words').hidden = !captions && !muted && !retry;
    $('repeat').onclick = () => say(queue);
    $('cc').onclick = () => {
      captions = !captions;
      buttons();
    };
    $('pause').onclick = () => paused ? resume() : pause();
    $('listen-now')?.remove();
    if (retry) {
      const listen = document.createElement('button');
      listen.id = 'listen-now';
      listen.innerHTML = icon('play') + t('Tap to listen', 'Tocca per ascoltare');
      listen.onclick = resume;
      listen.setAttribute('aria-describedby', 'words');
      // The speaker dock can sit below the fold on a short phone.
      $('hud').after(listen);
    }
  }
  function pause() {
    clearTimeout(timer);
    held = paused = true;
    current?.pause();
    $('face').classList.remove('speaking');
    mixScore();
    buttons();
  }
  function resume() {
    retry = held = paused = false;
    if (!current || voice.error) play();
    else {
      buttons();
      startVoice();
    }
  }
  function askToListen() {
    // Never consume an unheard cue because of a playback policy, interruption
    // or stalled connection. Keep its words and its position for the next tap.
    if (!current || paused || muted) return;
    retry = true;
    pause();
  }
  function watchStart() {
    clearTimeout(timer);
    const id = ticket;
    timer = setTimeout(() => {
      if (id === ticket && current && !voice.ended && (voice.paused || voice.readyState < 3 || !voice.currentTime))
        askToListen();
    }, 5000);
  }
  function startVoice() {
    const id = ticket;
    const blocked = () => {
      if (id === ticket && !paused) askToListen();
    };
    watchStart();
    try {
      voice.play().catch(blocked);
    } catch {
      blocked();
    }
    mixScore();
  }
  function readCaptions() {
    clearTimeout(timer);
    mixScore();
    $('words').hidden = false;
    const id = ticket;
    timer = setTimeout(() => {
      if (id === ticket && !paused) next();
    }, Math.max(2100, text(queue[index]).length * (config.lang==='zh'?245:68))/preference);
  }
  function next() {
    stop();
    if (index + 1 < queue.length) {
      const before = queue[index++];
      const ticketAtPause = ticket;
      const who = key=>(T.lines[key]||clips[key])?.speaker||'mira';
      // Make space for a reply. Cancel the gap on any new action.
      const beat = who(before)!==who(queue[index]) ? 310 : /[?؟？]$/.test(text(before)) ? 270 : 180;
      timer=setTimeout(()=>{if(ticket===ticketAtPause&&!paused)play()},beat/preference);
    } else {
      paused = true;
      index = 0;
      mixScore();
      buttons();
      const completed = afterQueue;
      afterQueue = undefined;
      if (typeof completed === 'function') completed();
    }
  }
  function play() {
    stop();
    const id = ticket,
      key = queue[index],
      entry = T.lines[key] || clips[key];
    if (!entry) {
      $('dock').hidden = true;
      mixScore();
      return;
    }
    const { lang } = config,
      speaker = entry.speaker || 'mira',
      historical = window.ExpeditionCast[speaker];
    $('dock').hidden = false;
    $('actor').src =
      historical?.portrait ||
      (speaker === 'niko'
        ? ['scoop', 'saved', 'open-wall', 'field-blade', 'field-crop'].includes(key)
          ? 'art/trail-niko.webp'
          : key.startsWith('read-') || key.startsWith('final-')
            ? 'art/trail-pose-1.webp'
            : 'art/trail-pose-0.webp'
        : 'art/mira.webp');
    $('name').textContent = historical
      ? (entry.localized ? T.filmReader(key, lang) : historical.name + ' · ' + config.t('modern reading', 'lettura tradotta'))
      : speaker === 'niko'
        ? T.ui('Niko')
        : T.ui('Mira');
    $('words').textContent = text(key);
    buttons();
    document.querySelectorAll('[data-voice="' + key + '"]').forEach((el) => el.classList.add('voicing'));
    const audio = T.language.audio(lang);
    const recording = window.TrailVoice?.[audio]?.[key];
    const src = recording ? 'audio/trail/' + recording : window.AdventureClips?.[audio]?.[key]?.[0];
    if (muted || !src) {
      readCaptions();
      return;
    }
    current = voice;
    if (voice.getAttribute('src') !== src || voice.error) voice.src = src;
    else voice.currentTime = 0;
    paceVoice(key);
    voice.onplaying = () => {
      if (id !== ticket || paused || voice.paused) return;
      clearTimeout(timer);
      $('face').classList.add('speaking');
    };
    voice.onended = () => {
      if (id === ticket && voice.ended && !paused) next();
    };
    voice.onerror = () => {
      if (id === ticket && voice.error) askToListen();
    };
    voice.onwaiting = watchStart;
    voice.onpause = () => {
      if (id === ticket && voice.paused && !voice.ended) askToListen();
    };
    startVoice();
  }
  let afterQueue;
  function say(keys, onComplete) {
    afterQueue = onComplete;
    stop();
    index = 0;
    held = paused = false;
    queue = Array.isArray(keys) ? keys.slice() : [keys];
    if (queue.length) play();
    else {
      $('dock').hidden = true;
      mixScore();
    }
  }
  T.sound = {
    init(options) {
      if (config?.lang !== options.lang) captions = true;
      config = options;
      muted = options.muted;
    },
    say,
    text,
    sfx,
    music,
    speed: () => preference,
    paceFilm: film => setRate(film,3),
    speedSelect(value) {
      if(![.85,1,1.1].includes(value))return;
      preference=value;
      try{localStorage.setItem('btm.trail.v1.pace',String(value))}catch{}
      if(current)paceVoice(queue[index]);
      const film=document.querySelector('.cinema video');
      if(film)setRate(film,3);
    },
    isMusicPlaying: () => playing,
    mute(value) {
      muted = value;
      if (effects) effects.gain.value = muted ? 0 : 1;
      if (!muted) unlock();
      if (queue.length && (!paused || retry)) {
        held = paused = false;
        play();
      } else {
        if (queue.length) buttons();
        mixScore();
      }
    },
  };
})();
