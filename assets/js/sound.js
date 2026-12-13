/* Al-Riadah — section soundtrack
   Generative background music made live with the Web Audio API: no audio files to download,
   no licences, about 10 KB. Each page (and each part of the home page) has its own mood, and the
   music crossfades as the visitor moves between them.

   Rules it follows:
   - Never starts by itself. The visitor turns it on with the speaker button in the header.
   - The choice is remembered. On the next page it resumes on the visitor's first tap or key press
     (browsers do not allow sound before a gesture).
   - Pauses when the tab is hidden. Volume is kept low.

   To change a mood, edit MOODS below: tempo, chords (MIDI note numbers), and which layers play.
   Add data-mood="name" to any <section> to switch moods while it is on screen. A page's default mood
   is <body data-mood="..."> or the PAGE_MOOD map.
*/
(function () {
  'use strict';
  var R = window.Riadah || { t: function (a) { return a; }, onLang: function () {} };
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;

  var KEY = 'riadah-sound';
  var STYLE_KEY = 'riadah-sound-style';

  /* Two styles to evaluate: "modern" (ambient electronic) and "maqam" (Arabic scales, Hijaz/Kurd/Bayati colours).
     Preview with ?music=maqam or the switch in the sound menu. */
  var style = 'modern';
  try {
    var qs = new URLSearchParams(location.search).get('music');
    style = qs || localStorage.getItem(STYLE_KEY) || 'modern';
  } catch (e) { /* storage blocked */ }
  if (style !== 'maqam') style = 'modern';

  // chords: arrays of MIDI notes; scale: notes the melody may use (semitones from root); root: MIDI root
  var MOODS = {
    home: {
      ar: 'صباح الورشة', en: 'Workshop morning', bpm: 72,
      modern: { root: 50, chords: [[50, 57, 61, 64], [47, 54, 57, 62], [43, 50, 54, 57], [45, 52, 57, 61]], scale: [0, 2, 4, 7, 9, 11] },
      maqam: { root: 50, chords: [[38, 50, 57], [38, 50, 55], [38, 50, 57], [36, 48, 55]], scale: [0, 1, 4, 5, 7, 8, 10] },
      layers: { pad: 0.55, bell: 0.22, bass: 0.18 }
    },
    journey: {
      ar: 'أرضية الورشة', en: 'Workshop floor', bpm: 96,
      modern: { root: 45, chords: [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]], scale: [0, 3, 5, 7, 10] },
      maqam: { root: 45, chords: [[33, 45, 52], [33, 45, 53], [31, 43, 50], [33, 45, 52]], scale: [0, 1, 3, 5, 7, 8, 10] },
      layers: { pad: 0.32, pulse: 0.32, tick: 0.16, arp: 0.12 }
    },
    services: {
      ar: 'إيقاع ثابت', en: 'Steady hands', bpm: 88,
      modern: { root: 53, chords: [[53, 57, 60, 64], [48, 55, 60, 64], [50, 57, 62, 65], [46, 53, 58, 62]], scale: [0, 2, 4, 7, 9] },
      maqam: { root: 50, chords: [[38, 50, 57], [38, 50, 55], [36, 48, 55], [38, 50, 57]], scale: [0, 1.5, 3, 5, 7, 8, 10] },
      layers: { pad: 0.38, pluck: 0.26, kick: 0.2, bass: 0.18 }
    },
    sim: {
      ar: 'المختبر', en: 'The lab', bpm: 112,
      modern: { root: 52, chords: [[52, 59, 64, 67], [48, 55, 60, 64], [43, 50, 55, 59], [50, 57, 62, 66]], scale: [0, 2, 3, 7, 10] },
      maqam: { root: 52, chords: [[40, 52, 59], [40, 52, 57], [38, 50, 57], [40, 52, 59]], scale: [0, 1, 4, 5, 7, 8, 10] },
      layers: { pad: 0.26, arp: 0.24, tick: 0.12, bass: 0.16 }
    },
    control: {
      ar: 'غرفة المتابعة', en: 'Control room', bpm: 80,
      modern: { root: 48, chords: [[48, 55, 60, 63], [44, 51, 56, 60], [51, 58, 63, 67], [46, 53, 58, 62]], scale: [0, 3, 7, 10] },
      maqam: { root: 48, chords: [[36, 48, 55], [36, 48, 56], [34, 46, 53], [36, 48, 55]], scale: [0, 1, 3, 5, 7, 8, 10] },
      layers: { pad: 0.45, sonar: 0.3, pulse: 0.16, bass: 0.14 }
    },
    team: {
      ar: 'روح الفريق', en: 'Team spirit', bpm: 76,
      modern: { root: 55, chords: [[55, 59, 62, 66], [50, 57, 62, 66], [52, 59, 64, 67], [48, 55, 60, 64]], scale: [0, 2, 4, 7, 9] },
      maqam: { root: 55, chords: [[43, 55, 62], [43, 55, 60], [41, 53, 60], [43, 55, 62]], scale: [0, 1.5, 3, 5, 7, 8, 10] },
      layers: { pad: 0.5, pluck: 0.24, bell: 0.12, bass: 0.16 }
    }
  };

  var PAGE_MOOD = {
    'index.html': 'home', 'services.html': 'services', 'simulators.html': 'sim',
    'nuqati.html': 'control', 'fleet.html': 'control', 'platform.html': 'control', 'team.html': 'team'
  };
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase() || 'index.html';
  var pageMood = document.body.dataset.mood || PAGE_MOOD[page] || 'home';

  /* ---------- Audio graph ---------- */
  var ctx = null, master, music, verb, verbIn, comp, noiseBuf;
  var mood = pageMood, moodNext = null;
  var on = false, step = 0, nextTime = 0, timer = null, bar = 0;

  function midi(n) { return 440 * Math.pow(2, (n - 69) / 12); }

  function build() {
    ctx = new AC();
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.ratio.value = 3;
    master = ctx.createGain(); master.gain.value = 0;
    music = ctx.createGain(); music.gain.value = 1;
    // simple generated reverb
    verb = ctx.createConvolver();
    var len = ctx.sampleRate * 3.2, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var c = 0; c < 2; c++) {
      var d = ir.getChannelData(c);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    verb.buffer = ir;
    verbIn = ctx.createGain(); verbIn.gain.value = 0.55;
    verbIn.connect(verb); verb.connect(music);
    music.connect(comp); comp.connect(master); master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
    var nd = noiseBuf.getChannelData(0);
    for (var k = 0; k < nd.length; k++) nd[k] = Math.random() * 2 - 1;
  }

  function out(node, wet) {
    node.connect(music);
    if (wet) { var g = ctx.createGain(); g.gain.value = wet; node.connect(g); g.connect(verbIn); }
  }

  function env(g, t, a, peak, hold, rel) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.setValueAtTime(peak, t + a + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel);
  }

  function voice(type, freq, t, a, peak, hold, rel, opts) {
    opts = opts || {};
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    if (opts.detune) o.detune.value = opts.detune;
    var last = o;
    if (opts.lp) {
      var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = opts.lp; f.Q.value = opts.q || 0.7;
      if (opts.sweep) { f.frequency.setValueAtTime(opts.lp, t); f.frequency.exponentialRampToValueAtTime(opts.sweep, t + a + hold + rel); }
      o.connect(f); last = f;
    }
    last.connect(g); env(g, t, a, peak, hold, rel);
    out(g, opts.wet || 0);
    o.start(t); o.stop(t + a + hold + rel + 0.05);
  }

  function noise(t, dur, peak, hp, wet) {
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = 'highpass'; f.frequency.value = hp;
    s.connect(f); f.connect(g); env(g, t, 0.002, peak, 0, dur);
    out(g, wet || 0); s.start(t); s.stop(t + dur + 0.05);
  }

  function kick(t, peak) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    o.connect(g); env(g, t, 0.004, peak, 0.02, 0.28); out(g, 0); o.start(t); o.stop(t + 0.4);
  }

  /* ---------- Sequencer (16th-note steps, 4 bars per chord cycle) ---------- */
  function schedule(t) {
    var M = MOODS[mood], S = M[style], L = M.layers;
    var spb = 60 / M.bpm, s16 = spb / 4;
    var chord = S.chords[bar % S.chords.length];
    var root = S.root, scale = S.scale;
    var st = step % 16;

    if (L.pad && st === 0) {
      chord.forEach(function (n, i) {
        var f = midi(n);
        voice('sawtooth', f, t, 1.2, 0.035 * L.pad, spb * 4 - 1.2, 2.4, { lp: 900, detune: (i % 2 ? 7 : -7), wet: 0.8 });
        voice('triangle', f, t, 1.4, 0.05 * L.pad, spb * 4 - 1.4, 2.4, { wet: 0.6 });
      });
    }
    if (L.bass && (st === 0 || st === 10)) {
      voice('sine', midi(chord[0] - 12), t, 0.02, 0.22 * L.bass, spb * 1.2, 0.6, {});
    }
    if (L.pulse && st % 2 === 0) {
      voice('square', midi(chord[0] - 12), t, 0.005, 0.07 * L.pulse, s16 * 0.6, 0.12, { lp: 520, q: 4, wet: 0.1 });
    }
    if (L.kick && (st === 0 || st === 8 || (st === 11 && bar % 2))) kick(t, 0.5 * L.kick);
    if (L.tick && (st % 4 === 2 || (st === 15 && Math.random() < 0.5))) noise(t, 0.04, 0.35 * L.tick, 6500, 0.2);
    if (L.arp && st % 2 === 0) {
      var ai = [0, 1, 2, 3, 2, 1, 3, 2][(st / 2) % 8];
      var note = chord[ai % chord.length] + 12;
      if (style === 'maqam') note = root + 12 + scale[(st / 2 + bar) % scale.length];
      voice('triangle', midi(note), t, 0.004, 0.16 * L.arp, 0.04, 0.32, { lp: 2600, sweep: 900, wet: 0.35 });
    }
    if (L.pluck && (st === 0 || st === 3 || st === 6 || st === 10 || st === 12)) {
      var pn = root + 12 + scale[(st + bar * 3) % scale.length];
      voice('triangle', midi(pn), t, 0.003, 0.2 * L.pluck, 0.02, 0.5, { lp: 3200, sweep: 600, wet: 0.4 });
    }
    if (L.bell && (st === 4 || (st === 12 && bar % 2 === 1)) && Math.random() < 0.8) {
      var bn = root + 24 + scale[Math.floor(Math.random() * scale.length)];
      voice('sine', midi(bn), t, 0.004, 0.16 * L.bell, 0.05, 2.2, { wet: 1 });
      voice('sine', midi(bn) * 2.76, t, 0.004, 0.03 * L.bell, 0.02, 0.8, { wet: 1 });
    }
    if (L.sonar && st === 0 && bar % 2 === 0) {
      voice('sine', midi(root + 31), t, 0.006, 0.18 * L.sonar, 0.04, 3, { wet: 1.2 });
    }
    step++;
    if (step % 16 === 0) {
      bar++;
      if (moodNext) { mood = moodNext; moodNext = null; bar = 0; }
    }
    return s16;
  }

  function tick() {
    while (nextTime < ctx.currentTime + 0.25) nextTime += schedule(nextTime);
  }

  /* ---------- Start / stop ---------- */
  function fadeTo(v, s) {
    var t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(v, t + s);
  }

  function start() {
    if (!ctx) build();
    var p = ctx.resume ? ctx.resume() : null;
    on = true;
    if (!timer) {
      nextTime = ctx.currentTime + 0.08; step = 0; bar = 0;
      timer = setInterval(tick, 60);
    }
    fadeTo(0.5, 1.6);
    save('on'); render();
    return p;
  }

  function stop(remember) {
    on = false;
    if (ctx) {
      fadeTo(0, 0.5);
      setTimeout(function () { if (!on && timer) { clearInterval(timer); timer = null; } }, 600);
    }
    if (remember) save('off');
    render();
  }

  // Crossfade into a new mood at the next bar line
  function setMood(m) {
    if (!MOODS[m] || m === (moodNext || mood)) return;
    if (!on || !ctx) { mood = m; render(); return; }
    moodNext = m;
    var t = ctx.currentTime;
    music.gain.cancelScheduledValues(t);
    music.gain.setValueAtTime(music.gain.value, t);
    music.gain.linearRampToValueAtTime(0.35, t + 0.6);
    music.gain.linearRampToValueAtTime(1, t + 2.4);
    render(m);
  }

  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* ignore */ } }
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  /* ---------- UI: header button + first-visit hint ---------- */
  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="w1" d="M16.5 8.5a5 5 0 0 1 0 7"/><path class="w2" d="M19 6a8.5 8.5 0 0 1 0 12"/><path class="x" d="M16 9l5 6M21 9l-5 6"/></svg>' +
    '<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
  var actions = document.querySelector('.header-actions');
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'sound-toggle'; btn.innerHTML = ICON;
  if (actions) actions.insertBefore(btn, actions.firstChild);

  var panel = document.createElement('div');
  panel.className = 'sound-panel'; panel.setAttribute('role', 'status');
  document.body.appendChild(panel);

  function name(m) { var M = MOODS[m || moodNext || mood]; return R.t(M.ar, M.en); }

  function render(m) {
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? R.t('إيقاف الموسيقى', 'Turn music off') : R.t('تشغيل الموسيقى', 'Turn music on'));
    btn.title = on ? R.t('الآن: ', 'Now playing: ') + name(m) : R.t('تشغيل موسيقى الموقع', 'Play the site soundtrack');
    if (panel.classList.contains('show')) fillPanel(m);
  }

  function fillPanel(m) {
    panel.innerHTML =
      '<div class="sp-row"><span class="sp-eq" aria-hidden="true"><i></i><i></i><i></i></span><div><small>' +
      R.t('الآن يعزف', 'Now playing') + '</small><b>' + name(m) + '</b></div></div>' +
      '<div class="sp-style" role="group" aria-label="' + R.t('نمط الموسيقى', 'Music style') + '">' +
      '<button type="button" data-style="modern" class="' + (style === 'modern' ? 'on' : '') + '">' + R.t('حديث', 'Modern') + '</button>' +
      '<button type="button" data-style="maqam" class="' + (style === 'maqam' ? 'on' : '') + '">' + R.t('مقامات عربية', 'Arabic maqam') + '</button></div>';
  }

  var panelTimer;
  function showPanel(ms) {
    fillPanel();
    panel.classList.add('show');
    clearTimeout(panelTimer);
    panelTimer = setTimeout(function () { panel.classList.remove('show'); }, ms || 3800);
  }
  panel.addEventListener('pointerenter', function () { clearTimeout(panelTimer); });
  panel.addEventListener('pointerleave', function () { panelTimer = setTimeout(function () { panel.classList.remove('show'); }, 1800); });
  panel.addEventListener('click', function (e) {
    var b = e.target.closest('[data-style]');
    if (!b) return;
    style = b.dataset.style;
    try { localStorage.setItem(STYLE_KEY, style); } catch (er) { /* ignore */ }
    if (on && ctx) { bar = 0; step = 0; }
    fillPanel();
  });

  btn.addEventListener('click', function () {
    if (hint) hideHint();
    if (on) { stop(true); panel.classList.remove('show'); }
    else {
      var p = start();
      showPanel(4200);
      if (p && p.catch) p.catch(function () { stop(false); });
    }
  });

  // First visit: a gentle invitation, never autoplay
  var hint = null;
  function hideHint() { if (hint) { hint.classList.remove('show'); var h = hint; hint = null; setTimeout(function () { h.remove(); }, 400); } }
  function showHint() {
    hint = document.createElement('div');
    hint.className = 'sound-hint';
    hint.innerHTML = '<span>' + R.t('هذا الموقع له موسيقى تتغير مع كل قسم.', 'This site has music that changes with each section.') + '</span>' +
      '<button type="button" class="sh-yes">' + R.t('شغّل الموسيقى', 'Play music') + '</button>' +
      '<button type="button" class="sh-no" aria-label="' + R.t('إغلاق', 'Close') + '">×</button>';
    document.body.appendChild(hint);
    requestAnimationFrame(function () { hint && hint.classList.add('show'); });
    hint.querySelector('.sh-yes').addEventListener('click', function () { hideHint(); start(); showPanel(4200); });
    hint.querySelector('.sh-no').addEventListener('click', function () { hideHint(); save('off'); });
  }

  var pref = saved();
  if (pref === 'on') {
    // Resume on the first gesture on this page
    btn.classList.add('armed');
    var resume = function (e) {
      if (e.target.closest && e.target.closest('.sound-toggle, .sound-panel')) return;
      window.removeEventListener('pointerdown', resume, true);
      window.removeEventListener('keydown', resume, true);
      btn.classList.remove('armed');
      if (saved() === 'on' && !on) start();
    };
    window.addEventListener('pointerdown', resume, true);
    window.addEventListener('keydown', resume, true);
  } else if (pref !== 'off') {
    setTimeout(function () { if (!on && saved() !== 'off') showHint(); }, 3500);
  }

  document.addEventListener('visibilitychange', function () {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else if (on) ctx.resume();
  });

  /* ---------- Mood follows the section on screen ---------- */
  var zones = document.querySelectorAll('[data-mood]:not(body)');
  if (zones.length && 'IntersectionObserver' in window) {
    var vis = new Map();
    var zio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { vis.set(en.target, en.isIntersecting ? en.intersectionRatio : 0); });
      var best = null, bestR = 0;
      vis.forEach(function (r, el) { if (r > bestR) { bestR = r; best = el; } });
      setMood(best ? best.dataset.mood : pageMood);
    }, { threshold: [0, 0.15, 0.3, 0.5, 0.75, 1], rootMargin: '-35% 0px -35% 0px' });
    zones.forEach(function (z) { zio.observe(z); });
  }

  /* ---------- Small UI sounds on buttons, only while music is on ---------- */
  document.addEventListener('click', function (e) {
    if (!on || !ctx) return;
    if (e.target.closest('.btn, .chip, .tabs button, .intent, .bk-chip')) {
      var t = ctx.currentTime;
      voice('sine', 1320, t, 0.002, 0.05, 0.01, 0.09, { wet: 0.2 });
      voice('sine', 1980, t + 0.03, 0.002, 0.03, 0.01, 0.08, { wet: 0.2 });
    }
  });

  R.onLang(function () { render(); });
  render();
  window.RiadahSound = { start: start, stop: stop, setMood: setMood, get on() { return on; } };
})();
