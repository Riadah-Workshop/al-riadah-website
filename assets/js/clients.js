/* Al-Riadah — companies we serve + certificate of appreciation
   CLIENTS: company names only (never contact details). Add or remove a name and everything updates:
   the orbit, the sector filter, the moving bands and the counter.
   FEATURED: names that sit on the orbit when "All" is selected.
   Sectors are worked out from words in each name (see SECTORS). */
(function () {
  'use strict';
  var R = window.Riadah;
  if (!R) return;
  var t = R.t;

  var CLIENTS = [
    'Forma Industry Company', 'Gulf Power Marine Company', 'Manto Roze', 'MIA Arabia Contracting Company', 'Oil Pipe Company', 'SDG', 'TriStar Company', 'Zindco Company',
    'الشرق لتأجير السيارات', 'الشركة المتحدة للصناعات التعدينية', 'سفر للخدمات الصناعية', 'شركة أجاسكو غلوبال', 'شركة أعالي الشموخ للمقاولات', 'شركة اتجاهات معمارية للاستشارات الهندسية',
    'شركة أجياد للمصاعد', 'شركة التصميم الفني للاستشارات الهندسية', 'شركة التنظيم الهندسي الأهلية', 'شركة الخطوط الراسية للمقاولات', 'شركة الدانة الدولية للتجارة والمقاولات والنقليات',
    'شركة الركن الأمثل للمقاولات', 'شركة الزامل للتشغيل والصيانة (زومكو)', 'شركة العنابي التجارية', 'شركة العناية بالراحة الرياضية', 'شركة الميدان للدراسات الأمنية',
    'شركة أنظمة النيزك الهندسية العالمية للتجارة', 'شركة أنفاق الحفير للمقاولات', 'شركة تقنية تتبع المركبات', 'شركة حمود حمد الحماد للتجارة والمقاولات', 'شركة خالد أحمد القصيبي للصناعة',
    'شركة خدمات وإمدادات الطاقة', 'شركة دراجر العربية', 'شركة ديار التنمية للمقاولات', 'شركة رمال الشرقية للمقاولات', 'شركة رمز الإطفاء لأجهزة السلامة',
    'شركة رواد تنفيذ المشاريع للمقاولات العامة', 'شركة سهول الجزيرة للمقاولات', 'شركة شالي لتأجير السيارات', 'شركة صديقي إنفراتيك العربية', 'شركة عالم التميز العقارية',
    'شركة عباجة للمقاولات', 'شركة عماد للمقاولات', 'شركة فوج العالمية',
    'شركة مختبر تركي بن مانع آل نصيب لمواد البناء', 'مستشفى دار السلامة الطبية', 'شركة مشكاة للمقاولات العامة', 'شركة مصانع الجزيرة للمنتجات الفولاذية', 'شركة مصعد القمة للمصاعد',
    'شركة نخبة الجودة للترفيه', 'شركة نرجس الجزيرة', 'شركة هدف الأمز للصناعة', 'شركة يماس للمقاولات', 'مؤسسة ابتكار الإنماء للمقاولات والتجارة', 'مؤسسة النجوم',
    'مؤسسة بستان الجوري الزراعية', 'مؤسسة بوابة الخير للتجارة الدولية', 'مؤسسة سندان المتخصصين للمقاولات', 'مؤسسة شريف أبوالرجي للمقاولات العامة', 'مؤسسة طلال حمد البنعلي',
    'مدرسة التربية للتعليم الابتدائي', 'ماي كار لتأجير السيارات', 'مجموعة ديار الرفعة للمقاولات', 'مجموعة ساس للتطوير', 'مستشفى المواساة', 'مصنع التاج الشرقي للصناعة',
    'مصنع لوزان للصناعة', 'مصنع نيزك الشرق للصناعة', 'هالكو'
  ];

  var FEATURED = [
    'مجموعة مشكاة القابضة', 'شركة الزامل للتشغيل والصيانة (زومكو)', 'Gulf Power Marine Company', 'شركة دراجر العربية', 'مستشفى المواساة', 'شركة خالد أحمد القصيبي للصناعة',
    'MIA Arabia Contracting Company', 'شركة مصانع الجزيرة للمنتجات الفولاذية', 'مستشفى دار السلامة الطبية', 'شركة أجاسكو غلوبال', 'شركة رمز الإطفاء لأجهزة السلامة', 'Oil Pipe Company',
    'شركة شالي لتأجير السيارات', 'شركة تقنية تتبع المركبات', 'مجموعة ديار الرفعة للمقاولات', 'TriStar Company', 'شركة صديقي إنفراتيك العربية', 'شركة الدانة الدولية للتجارة والمقاولات والنقليات'
  ];

  var SECTORS = [
    { id: 'all', ar: 'الكل', en: 'All' },
    { id: 'con', ar: 'المقاولات', en: 'Contracting', re: /مقاولات|Contracting|إنفراتيك|أنفاق|التنمية|تطوير|العقارية/i },
    { id: 'ind', ar: 'المصانع والصناعة', en: 'Industry', re: /صناع|مصنع|مصانع|Industry|Pipe|Power|Marine|فولاذ|مصاعد|مصعد|مواد البناء|الطاقة|زومكو|Zindco|هالكو/i },
    { id: 'car', ar: 'تأجير السيارات والنقل', en: 'Car rental & transport', re: /تأجير|كار|نقليات|تتبع المركبات/i },
    { id: 'hea', ar: 'الصحة والتعليم', en: 'Health & education', re: /مستشفى|طبية|مدرسة|تعليم|الرياضية/i },
    { id: 'eng', ar: 'الهندسة والسلامة', en: 'Engineering & safety', re: /هندس|استشارات|السلامة|الإطفاء|الأمنية|دراجر|أنظمة/i }
  ];
  function sectorOf(n) {
    for (var i = 1; i < SECTORS.length; i++) if (SECTORS[i].re.test(n)) return SECTORS[i].id;
    return 'oth';
  }
  var COUNT = CLIENTS.length;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function isLatin(n) { return /^[A-Za-z]/.test(n); }

  /* ---------- Orbit ---------- */
  document.querySelectorAll('[data-orbit]').forEach(function (box) {
    var sector = 'all', chips = [], rings = [], raf = null, last = 0, spin = 0, vel = 0, drag = null, hover = false, visible = false;
    var still = R.reduced;

    function pool() {
      var max = window.innerWidth < 640 ? 9 : 18;
      if (sector === 'all') return FEATURED.slice(0, max);
      return CLIENTS.filter(function (n) { return sectorOf(n) === sector; }).slice(0, max);
    }

    function build() {
      var names = pool();
      box.innerHTML =
        '<div class="ob-filters" role="group" aria-label="' + t('اختر القطاع', 'Choose a sector') + '">' + SECTORS.map(function (s) {
          var n = s.id === 'all' ? COUNT : CLIENTS.filter(function (c) { return sectorOf(c) === s.id; }).length;
          return '<button type="button" data-sector="' + s.id + '" class="' + (sector === s.id ? 'on' : '') + '" aria-pressed="' + (sector === s.id) + '">' + t(s.ar, s.en) + ' <i>' + n + '</i></button>';
        }).join('') + '</div>' +
        '<div class="ob-stage" aria-hidden="false">' +
        '<div class="ob-ring r1"></div><div class="ob-ring r2"></div><div class="ob-ring r3"></div>' +
        '<div class="ob-core"><img src="assets/img/logo-emblem.png" alt="" width="120" height="46"><b dir="ltr"><span data-ob-count>' + COUNT + '</span>+</b><small>' + t('شركة ومؤسسة نخدمها', 'companies we serve') + '</small></div>' +
        '<ul class="ob-chips">' + names.map(function (n, i) {
          return '<li class="ob-chip' + (n.indexOf('مشكاة') > -1 ? ' gold' : '') + '" style="--d:' + (i * 40) + 'ms" dir="' + (isLatin(n) ? 'ltr' : 'rtl') + '"><span class="dot"></span>' + esc(n) + '</li>';
        }).join('') + '</ul>' +
        '<p class="ob-hint">' + t('اسحب لتدوير المدار', 'Drag to spin the orbit') + '</p></div>';
      chips = Array.prototype.slice.call(box.querySelectorAll('.ob-chip'));
      // spread chips over three rings
      rings = chips.map(function (c, i) { return { ring: i % 3, phase: (i / chips.length) * Math.PI * 2 + (i % 3) * 0.6 }; });
      place(0);
    }

    function dims() {
      var w = box.querySelector('.ob-stage').clientWidth, h = box.querySelector('.ob-stage').clientHeight;
      if (w < 640) return { cx: w / 2, cy: h / 2, R: [[w * 0.27, h * 0.25], [w * 0.29, h * 0.35], [w * 0.31, h * 0.44]] };
      return { cx: w / 2, cy: h / 2, R: [[w * 0.24, h * 0.25], [w * 0.32, h * 0.34], [w * 0.39, h * 0.43]] };
    }

    function place(dt) {
      if (!chips.length) return;
      if (!drag) { vel += ((hover ? 0 : 0.12) - vel) * Math.min(1, dt * 2.5); }
      spin += vel * dt;
      var D = dims();
      chips.forEach(function (c, i) {
        var r = rings[i], dir = r.ring === 1 ? -1 : 1;
        var a = r.phase + spin * dir * (1 - r.ring * 0.18);
        var rx = D.R[r.ring][0], ry = D.R[r.ring][1];
        var x = D.cx + Math.cos(a) * rx, y = D.cy + Math.sin(a) * ry;
        var depth = (Math.sin(a) + 1) / 2; // 0 back … 1 front
        var s = 0.72 + depth * 0.38;
        c.style.transform = 'translate(-50%,-50%) translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
        c.style.opacity = (0.2 + depth * 0.8).toFixed(2);
        c.style.zIndex = Math.round(depth * 100);
        c.style.filter = depth < 0.35 ? 'blur(' + ((0.35 - depth) * 4).toFixed(1) + 'px)' : 'none';
      });
    }

    function loop(ts) {
      if (!visible || still) { raf = null; return; }
      var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0;
      last = ts; place(dt);
      raf = requestAnimationFrame(loop);
    }
    function run() { if (!raf && !still) { last = 0; raf = requestAnimationFrame(loop); } }

    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sector]');
      if (!b) return;
      sector = b.dataset.sector; build(); vel = 1.6; // a little burst when switching
      box.classList.remove('swap'); void box.offsetWidth; box.classList.add('swap');
      run();
    });
    box.addEventListener('pointerover', function (e) { if (e.target.closest('.ob-chip')) hover = true; });
    box.addEventListener('pointerout', function (e) { if (e.target.closest('.ob-chip')) hover = false; });
    box.addEventListener('pointerdown', function (e) {
      if (!e.target.closest('.ob-stage') || e.target.closest('button')) return;
      drag = { x: e.clientX, t: performance.now() };
      box.querySelector('.ob-stage').setPointerCapture(e.pointerId);
      box.classList.add('dragging');
    });
    box.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var now = performance.now(), dx = e.clientX - drag.x, dtt = Math.max(1, now - drag.t);
      var d = (document.documentElement.dir === 'rtl' ? -1 : 1) * dx;
      spin += d * 0.006; vel = d * 0.006 / (dtt / 1000);
      vel = Math.max(-4, Math.min(4, vel));
      drag.x = e.clientX; drag.t = now;
      if (still) place(0);
    });
    function endDrag() { drag = null; box.classList.remove('dragging'); }
    box.addEventListener('pointerup', endDrag);
    box.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', function () { place(0); });

    if ('IntersectionObserver' in window) {
      var oio = new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) { run(); countUp(); } }, { threshold: 0.05 });
      oio.observe(box);
    } else { visible = true; run(); }

    var counted = false;
    function countUp() {
      if (counted || still) return; counted = true;
      var el = box.querySelector('[data-ob-count]'), t0 = null;
      (function step(ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 1600); el.textContent = Math.round(COUNT * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); })(performance.now());
    }

    R.onLang(function () { build(); });
    build();
  });

  /* ---------- Kinetic name bands (speed up with scrolling) ---------- */
  document.querySelectorAll('[data-bands]').forEach(function (box) {
    var half = Math.ceil(CLIENTS.length / 2);
    var rows = [CLIENTS.slice(0, half), CLIENTS.slice(half)];
    box.innerHTML = rows.map(function (r, i) {
      var items = r.map(function (n) { return '<span dir="' + (isLatin(n) ? 'ltr' : 'rtl') + '">' + esc(n) + '</span><i aria-hidden="true">✦</i>'; }).join('');
      return '<div class="bd-row b' + i + '" dir="ltr"><div class="bd-track">' + items + items + '</div></div>';
    }).join('');
    if (R.reduced) return;
    var tracks = box.querySelectorAll('.bd-track'), off = [0, 0], w = [0, 0], lastY = scrollY, boost = 0, on = false;
    function measure() { tracks.forEach(function (tr, i) { w[i] = tr.scrollWidth / 2; }); }
    measure(); window.addEventListener('resize', measure);
    window.addEventListener('scroll', function () { boost = Math.min(30, boost + Math.abs(scrollY - lastY) * 0.15); lastY = scrollY; }, { passive: true });
    (function frame() {
      if (on) {
        boost *= 0.94;
        var sp = 0.5 + boost;
        off[0] = (off[0] + sp) % w[0]; off[1] = (off[1] + sp) % w[1];
        tracks[0].style.transform = 'translateX(' + (-off[0]) + 'px)';
        tracks[1].style.transform = 'translateX(' + (off[1] - w[1]) + 'px)';
      }
      requestAnimationFrame(frame);
    })();
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { on = en[0].isIntersecting; }).observe(box); else on = true;
  });

  /* ---------- Certificate of appreciation ---------- */
  var CERT = {
    img: 'assets/img/recognition/mishkat-certificate.png',
    fromAr: 'مجموعة مشكاة القابضة', fromEn: 'Mishkat Holding Group', date: '22-07-2026',
    quoteAr: 'نتقدم إليكم بخالص الشكر والتقدير على ما لمسناه من تعاونٍ صادق، واحترافية عالية، وسرعة في إنجاز أعمال الصيانة.',
    quoteEn: 'We extend our sincere thanks and appreciation for the genuine cooperation, high professionalism and speed we experienced in completing the maintenance work.',
    values: [['الالتزام بالمواعيد', 'Punctuality'], ['جودة العمل', 'Quality of work'], ['أفضل الحلول الفنية', 'The best technical solutions'], ['جاهزية أسطول المركبات', 'A fleet kept ready']]
  };
  document.querySelectorAll('[data-cert]').forEach(function (box) {
    function render() {
      box.innerHTML =
        '<div class="ct-stage"><button type="button" class="ct-paper" data-zoom aria-label="' + t('تكبير شهادة الشكر', 'Enlarge the certificate') + '">' +
        '<img src="' + CERT.img + '" alt="' + t('شهادة شكر وتقدير من ' + CERT.fromAr, 'Certificate of appreciation from ' + CERT.fromEn) + '" loading="lazy" width="478" height="632">' +
        '<i class="ct-sweep" aria-hidden="true"></i><i class="ct-glare" aria-hidden="true"></i></button>' +
        '<span class="ct-seal" aria-hidden="true"><i class="ct-ring"></i><b>★</b><small>' + t('شكر وتقدير', 'APPRECIATION') + '</small></span></div>' +
        '<div class="ct-body"><span class="eyebrow">' + t('شهادة شكر وتقدير', 'Certificate of appreciation') + '</span>' +
        '<h3>' + t('تقدير نعتز به من ', 'A recognition we are proud of, from ') + '<span class="hl">' + t(CERT.fromAr, CERT.fromEn) + '</span></h3>' +
        '<blockquote dir="auto"><span class="q" aria-hidden="true">“</span>' + esc(t(CERT.quoteAr, CERT.quoteEn)) + '</blockquote>' +
        '<ul class="ct-values">' + CERT.values.map(function (v, i) { return '<li style="--i:' + i + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>' + t(v[0], v[1]) + '</li>'; }).join('') + '</ul>' +
        '<small class="ct-meta">' + t(CERT.fromAr, CERT.fromEn) + ' · <span dir="ltr">' + CERT.date + '</span></small></div>';
      if ('IntersectionObserver' in window) {
        var cio = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { box.classList.add('go'); cio.disconnect(); } }, { threshold: 0.3 });
        cio.observe(box);
      } else box.classList.add('go');
    }
    box.addEventListener('pointermove', function (e) {
      var f = e.target.closest('.ct-paper'); if (!f || R.reduced) return;
      var r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      f.style.transform = 'rotateY(' + (x * 18) + 'deg) rotateX(' + (-y * 14) + 'deg) translateZ(20px)';
      f.style.setProperty('--gx', (x + 0.5) * 100 + '%'); f.style.setProperty('--gy', (y + 0.5) * 100 + '%');
    });
    box.addEventListener('pointerleave', function () { var f = box.querySelector('.ct-paper'); if (f) f.style.transform = ''; });
    box.addEventListener('click', function (e) {
      if (!e.target.closest('[data-zoom]')) return;
      var d = document.createElement('dialog'); d.className = 'ct-lightbox';
      d.innerHTML = '<img src="' + CERT.img + '" alt=""><button type="button" aria-label="' + t('إغلاق', 'Close') + '">×</button>';
      document.body.appendChild(d); d.showModal();
      d.addEventListener('click', function () { d.close(); d.remove(); });
    });
    R.onLang(render); render();
  });
})();
