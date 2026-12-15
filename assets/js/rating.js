/* Al-Riadah — interactive Google rating card (used on the home page and in the reviews album).
   Reads the real numbers from assets/js/reviews.js. Animates once when it scrolls into view:
   the score counts up, the stars fill to the exact rating, the review count ticks up and the
   bars for the written reviews grow. Bars are clickable where a page passes onBar. */
(function () {
  'use strict';
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
  var GLOGO = '<svg class="rw-g" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>';
  var done = false; // animate only the first time; later renders show final values
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function html(t, opts) {
    opts = opts || {};
    var D = window.RIADAH_REVIEWS || {}, G = D.GOOGLE || {}, R = D.REVIEWS || [];
    if (!G.rating) return '';
    var five = ''; for (var i = 0; i < 5; i++) five += STAR;
    var fin = done || reduce;
    var pct = (G.rating / 5 * 100).toFixed(1);
    var by = [0, 0, 0, 0, 0, 0]; R.forEach(function (r) { by[r.stars || 5]++; });
    var max = Math.max.apply(null, by) || 1;
    var bars = [5, 4, 3, 2, 1].map(function (s) {
      var w = (by[s] / max * 100).toFixed(1);
      var on = opts.activeStars === s ? ' on' : '';
      return '<button type="button" class="rw-bar' + on + '" data-rw-stars="' + s + '"' + (by[s] && opts.clickable ? '' : ' disabled') + ' aria-label="' + t(s + ' نجوم: ' + by[s], s + ' stars: ' + by[s]) + '">' +
        '<span class="rw-bl" dir="ltr">' + s + ' ★</span><span class="rw-track"><i style="--w:' + (fin ? w : 0) + '%" data-w="' + w + '"></i></span><span class="rw-bn">' + by[s] + '</span></button>';
    }).join('');
    return '<div class="rw' + (fin ? ' rw-done' : '') + '" data-rw>' +
      '<div class="rw-main">' + GLOGO +
        '<b class="rw-score" dir="ltr" data-to="' + G.rating + '" data-dec="1">' + (fin ? G.rating.toFixed(1) : '0.0') + '</b>' +
        '<div class="rw-meta"><span class="rw-stars" title="' + G.rating + ' / 5"><span class="rw-s0">' + five + '</span><span class="rw-s1" style="--fill:' + (fin ? pct : 0) + '%" data-fill="' + pct + '">' + five + '</span></span>' +
        '<small>' + t('من <b data-to="' + G.count + '" data-dec="0">' + (fin ? G.count : 0) + '</b> تقييم على Google', '<b data-to="' + G.count + '" data-dec="0">' + (fin ? G.count : 0) + '</b> reviews on Google') + '</small></div>' +
      '</div>' +
      (R.length ? '<div class="rw-bars"><span class="rw-cap">' + t('توزيع ' + R.length + ' تقييماً مكتوباً' + (opts.clickable ? ' · اضغط للتصفية' : ''), R.length + ' written reviews' + (opts.clickable ? ' · tap to filter' : '')) + '</span>' + bars + '</div>' : '') +
      (opts.actions ? '<div class="rw-actions">' + opts.actions + '</div>' : '') +
      '</div>';
  }

  function count(el, to, dec, ms) {
    var t0 = performance.now();
    (function step(now) {
      var k = Math.min(1, (now - t0) / ms); k = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * k).toFixed(dec);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  function play(box) {
    if (done || reduce) return;
    done = true;
    box.classList.add('rw-play');
    box.querySelectorAll('[data-to]').forEach(function (el) { count(el, parseFloat(el.dataset.to), +el.dataset.dec, 1400); });
    requestAnimationFrame(function () {
      box.querySelectorAll('[data-fill]').forEach(function (el) { el.style.setProperty('--fill', el.dataset.fill + '%'); });
      box.querySelectorAll('[data-w]').forEach(function (el, i) { setTimeout(function () { el.style.setProperty('--w', el.dataset.w + '%'); }, 250 + i * 90); });
    });
    setTimeout(function () { box.classList.add('rw-done'); }, 1600);
  }
  function watch(root) {
    var box = (root || document).querySelector('[data-rw]');
    if (!box || done || reduce) return;
    if (!('IntersectionObserver' in window)) { play(box); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); play(box); } }); }, { threshold: 0.4 });
    io.observe(box);
  }
  window.RiadahRating = { html: html, watch: watch };
})();
