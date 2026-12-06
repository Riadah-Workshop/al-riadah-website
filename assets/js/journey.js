/* Homepage signature: a car drives through the five workshop bays as you scroll,
   while the phone beside it shows the client platform updating at each step. */
(function () {
  'use strict';
  var section = document.querySelector('.journey');
  if (!section) return;

  var STAGES = 5;
  var shop = section.querySelector('.workshop');
  var car = section.querySelector('.car-wrap');
  var wheels = section.querySelectorAll('.car .wheel');
  var labels = section.querySelectorAll('.bay-label');
  var dividers = section.querySelectorAll('.bay-divider');
  var screens = section.querySelectorAll('.app-screen');
  var bars = section.querySelectorAll('.app-status i');
  var captions = section.querySelectorAll('.caption-text > div');
  var steps = section.querySelectorAll('.journey-steps button');
  var hotspots = section.querySelectorAll('.hotspot');
  var progress = section.querySelector('.journey-progress');

  var current = -1;
  var ticking = false;

  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rtl() { return document.documentElement.dir === 'rtl'; }

  function sectionProgress() {
    var r = section.getBoundingClientRect();
    var total = section.offsetHeight - window.innerHeight;
    return clamp(-r.top / total, 0, 1);
  }

  function layout() {
    var W = shop.clientWidth;
    var C = car.offsetWidth;
    var span = W - C;
    labels.forEach(function (l, i) {
      var x = (i / (STAGES - 1)) * span + C / 2;
      if (rtl()) x = W - x;
      l.style.left = x + 'px';
    });
    dividers.forEach(function (d, i) {
      var x = ((i + 0.5) / (STAGES - 1)) * span + C / 2;
      if (rtl()) x = W - x;
      d.style.left = x + 'px';
    });
    hotspots.forEach(function (h) {
      var x = parseFloat(h.dataset.x);
      h.style.left = (rtl() ? 100 - x : x) + '%';
      h.style.top = h.dataset.y + '%';
    });
  }

  function setStage(i) {
    if (i === current) return;
    current = i;
    shop.dataset.stage = i;
    labels.forEach(function (l, k) { l.classList.toggle('on', k === i); l.classList.toggle('done', k < i); });
    screens.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    captions.forEach(function (c, k) { c.classList.toggle('on', k === i); });
    steps.forEach(function (b, k) { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); });
    bars.forEach(function (b, k) { b.classList.toggle('on', k < i); b.classList.toggle('now', k === i); });
  }

  function render() {
    ticking = false;
    var p = sectionProgress();
    var s = p * (STAGES - 0.001);
    var stage = Math.floor(s);
    var t = s - stage;
    // Hold in each bay, then drive to the next one during the last 35% of the stage
    var pos = stage + (stage < STAGES - 1 ? ease(clamp((t - 0.65) / 0.35, 0, 1)) : 0);
    var W = shop.clientWidth;
    var C = car.offsetWidth;
    var x = (pos / (STAGES - 1)) * (W - C);
    if (rtl()) x = W - C - x;
    car.style.setProperty('--car-x', x + 'px');
    var rot = (pos / (STAGES - 1)) * (W - C) / (C * 0.13) * (180 / Math.PI) * 0.5;
    wheels.forEach(function (w) { w.style.setProperty('--wheel', rot + 'deg'); });
    if (progress) progress.style.setProperty('--p', p);
    var r = section.getBoundingClientRect();
    document.body.classList.toggle('in-journey', r.top < 0 && r.bottom > window.innerHeight * 0.6);
    setStage(stage);
  }

  function request() {
    if (!ticking) { ticking = true; requestAnimationFrame(render); }
  }

  steps.forEach(function (b, i) {
    b.addEventListener('click', function () {
      var total = section.offsetHeight - window.innerHeight;
      var top = section.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + total * ((i + 0.3) / STAGES), behavior: window.Riadah && window.Riadah.reduced ? 'auto' : 'smooth' });
    });
  });

  // Sparks for the repair bay
  var sparks = section.querySelector('.fx-sparks');
  if (sparks) {
    for (var k = 0; k < 14; k++) {
      var sp = document.createElement('i');
      var a = Math.random() * Math.PI - Math.PI;
      var d = 30 + Math.random() * 50;
      sp.style.setProperty('--sx', Math.cos(a) * d + 'px');
      sp.style.setProperty('--sy', Math.sin(a) * d + 'px');
      sp.style.animationDelay = (Math.random()).toFixed(2) + 's';
      sparks.appendChild(sp);
    }
  }

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', function () { layout(); request(); });
  if (window.Riadah) window.Riadah.onLang(function () { layout(); request(); });
  layout();
  render();
})();
