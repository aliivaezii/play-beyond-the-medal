/* Offline speech, the continuous chamber score and action effects. */
(() => {
  'use strict';
  const T = window.Trail;
  const $ = (id) => document.getElementById(id);
  const clips = { ...window.ExpeditionLines, ...window.ExpeditionSourceLines };
  let ac,
    current,
    index = 0,
    queue = [],
    ticket = 0,
    timer = 0,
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
    held = false;
  function prepareScore() {
    score = new Audio('audio/score/exploration.mp3');
    score.id = 'trail-score';
    score.loop = score.hidden = true;
    score.playsInline = true;
    document.body.append(score);
    // Web Audio can adjust the music even on devices with hardware-only
    // element volume. Local file URLs can become silent if routed through it.
    if (ac && location.protocol !== 'file:') {
      try {
        const gain = ac.createGain();
        gain.gain.value = 0;
        ac.createMediaElementSource(score).connect(gain).connect(ac.destination);
        musicGain = gain.gain;
      } catch {
        /* Use the element's own volume when media routing is unsupported. */
      }
    }
    if (!musicGain) score.volume = 0;
  }
  function silenceScore() {
    cancelAnimationFrame(ramp);
    if (!score) return;
    score.pause();
    if (musicGain) {
      musicGain.cancelScheduledValues(ac.currentTime);
      musicGain.value = 0;
    } else score.volume = 0;
  }
  function mixScore() {
    if (!requested || muted || held || document.hidden) return silenceScore();
    if (!score) prepareScore();
    const level = current && !current.error ? 0.23 : 0.42;
    const seconds = level < 0.3 ? 0.1 : 0.48;
    if (musicGain) {
      const now = ac.currentTime;
      musicGain.cancelScheduledValues(now);
      musicGain.setTargetAtTime(level, now, seconds / 3);
    } else {
      // If the device ignores volume, never let a full-volume bed cover the words.
      if (score.volume > 0.5) return;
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
    if (score.paused) score.play().catch(() => {}); // Retry on a user gesture.
  }
  function music(enabled) {
    requested = Boolean(enabled);
    mixScore();
  }
  function unlock() {
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state !== 'running') ac.resume().catch(() => {});
    } catch {
      /* captions and recordings still work */
    }
    if (requested && score?.paused) mixScore();
  }
  document.addEventListener('pointerdown', unlock);
  document.addEventListener('keydown', unlock);
  document.addEventListener('click', unlock, true);
  document.addEventListener('visibilitychange', mixScore);
  window.addEventListener('pagehide', silenceScore);
  window.addEventListener('pageshow', mixScore);
  function sfx(name) {
    if (muted || !ac || ac.state !== 'running') return;
    const at = ac.currentTime;
    if (['camera', 'paper', 'sweep', 'whoosh', 'click'].includes(name)) {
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
      n.connect(f).connect(g).connect(ac.destination);
      g.gain.value = 0.001;
      g.gain.linearRampToValueAtTime(0.14, at + len * 0.22);
      if (name === 'camera') {
        g.gain.linearRampToValueAtTime(0.001, at + 0.06);
        g.gain.linearRampToValueAtTime(0.35, at + 0.09);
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
      o.connect(g).connect(ac.destination);
      g.gain.value = 0.0001;
      g.gain.linearRampToValueAtTime(short ? 0.047 : 0.079, start + 0.009);
      g.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      o.start(start);
      o.stop(start + duration + 0.01);
    });
  }
  function stop() {
    ++ticket;
    clearTimeout(timer);
    if (current) {
      current.onended = current.onerror = current.onplaying = null;
      current.pause();
      current.remove();
      current = null;
    }
    document.querySelectorAll('.voicing').forEach((el) => el.classList.remove('voicing'));
    $('face').classList.remove('speaking');
  }
  const text = (key) => (T.lines[key] || clips[key])?.[config.lang] || '';
  function buttons() {
    const { icon, t } = config;
    const control = (id, symbol, label, attr = '') =>
      `<button type="button" id="${id}" aria-label="${label}" title="${label}" ${attr}>${icon(symbol)}</button>`;
    $('sound-controls').innerHTML =
      control('cc', 'captions', t('Captions', 'Sottotitoli'), `aria-pressed="${captions || muted}"`) +
      control('repeat', 'replay', t('Listen again', 'Riascolta')) +
      control('pause', paused ? 'play' : 'pause', paused ? t('Continue', 'Continua') : t('Pause', 'Pausa'));
    $('words').hidden = !captions && !muted;
    $('repeat').onclick = () => say(queue);
    $('cc').onclick = () => {
      captions = !captions;
      buttons();
    };
    $('pause').onclick = () => {
      if (paused) {
        paused = false;
        if (current) {
          const id = ticket;
          current.play().catch(() => {
            if (id === ticket) fallback();
          });
        } else play();
      } else {
        paused = true;
        current?.pause();
        clearTimeout(timer);
        $('face').classList.remove('speaking');
      }
      held = paused;
      mixScore();
      buttons();
    };
  }
  function fallback() {
    clearTimeout(timer);
    mixScore();
    $('words').hidden = false;
    const id = ticket;
    timer = setTimeout(
      () => {
        if (ticket === id) next();
      },
      Math.max(1800, text(queue[index]).length * 48),
    );
  }
  function next() {
    stop();
    if (index + 1 < queue.length) {
      index++;
      play();
    } else {
      paused = true;
      index = 0;
      mixScore();
      buttons();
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
      ? historical.name + ' · ' + config.t('modern reading', 'lettura moderna')
      : speaker === 'niko'
        ? 'Niko'
        : 'Mira';
    $('words').textContent = text(key);
    buttons();
    document.querySelectorAll('[data-voice="' + key + '"]').forEach((el) => el.classList.add('voicing'));
    const src = T.lines[key] ? window.TrailVoice?.[lang]?.[key] : window.AdventureClips?.[lang]?.[key]?.[0];
    if (muted || !src) {
      fallback();
      return;
    }
    current = new Audio(T.lines[key] ? 'audio/trail/' + src : src);
    mixScore();
    current.hidden = true;
    $('dock').append(current);
    current.onplaying = () => {
      if (id === ticket) $('face').classList.add('speaking');
    };
    current.onended = () => {
      if (id === ticket) next();
    };
    current.onerror = () => {
      if (id === ticket && !paused) fallback();
    };
    current.play().catch(() => {
      if (id === ticket && !paused) fallback();
    });
  }
  function say(keys) {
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
      config = options;
      muted = options.muted;
    },
    say,
    text,
    sfx,
    music,
    mute(value) {
      muted = value;
      say(queue);
    },
  };
})();
