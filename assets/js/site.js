/* Al-Riadah — shared site behaviour
   - Shared header, footer and WhatsApp button (one place to edit)
   - Arabic / English switch (Arabic text lives in the HTML, English in data-en)
   - Scroll reveals, counters, pointer spotlight on cards
*/
(function () {
  'use strict';

  var WHATSAPP = '966550435413';
  var PHONE = '+966 55 043 5413';
  var PORTAL_URL = 'https://client.wrshah.com/login';
  var NUQATI_URL = 'https://nuqati.al-riadah.sa/';
  var MAP_URL = 'https://maps.google.com/?q=%D9%88%D8%B1%D8%B4%D8%A9+%D8%AD%D9%84%D9%88%D9%84+%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%AF%D8%A9+%D9%84%D8%B5%D9%8A%D8%A7%D9%86%D8%A9+%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%B1%D8%A7%D8%AA';

  // Simpler menu: four items, with the three business programs grouped under "For companies"
  var NAV = [
    { href: './', ar: 'الرئيسية', en: 'Home' },
    { href: 'services.html', ar: 'الخدمات', en: 'Services' },
    { href: 'simulators.html', ar: 'خطط لإصلاحك', en: 'Plan your repair' },
    { ar: 'للشركات', en: 'For companies', group: [
      { href: 'fleet.html', ar: 'عقود الأساطيل', en: 'Fleet contracts', sar: 'خصومات حتى 30٪ ومدير حساب', sen: 'Up to 30% off and an account manager' },
      { href: 'nuqati.html', ar: 'نقاطي', en: 'Nuqati', sar: 'تتبع الأسطول وسلوك القيادة', sen: 'Fleet tracking and driver behaviour' },
      { href: 'platform.html', ar: 'منصة الصيانة', en: 'Maintenance platform', sar: 'سجل وصور وفواتير كل مركبة', sen: 'History, photos and invoices per vehicle' }
    ] },
    { href: 'team.html', ar: 'فريقنا', en: 'Our team' }
  ];

  var LOGO = '<span class="brand-mark"><img class="brand-logo" src="assets/img/logo-emblem.png" alt="" width="99" height="38"></span>';
  var WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z"/></svg>';

  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (page === '' || page === 'index.html') page = './';
  // The service pages sit under "Services" in the menu
  var SERVICE_PAGES = ['car-mechanic.html', 'engine-overhaul.html', 'car-ac-repair.html', 'car-electrical-repair.html', 'car-body-paint.html', 'gearbox-repair.html'];
  var navPage = SERVICE_PAGES.indexOf(page) > -1 ? 'services.html' : page;

  /* ---------- Shared chrome ---------- */
  function buildHeader() {
    var links = NAV.map(function (n) {
      if (n.group) {
        var inGroup = n.group.some(function (g) { return g.href === page; });
        return '<div class="nav-group' + (inGroup ? ' active' : '') + '"><button type="button" class="nav-group-btn" aria-expanded="false"><span data-en="' + n.en + '">' + n.ar + '</span> <i aria-hidden="true"></i></button>' +
          '<div class="nav-drop">' + n.group.map(function (g) {
            var a = g.href === page ? ' class="active" aria-current="page"' : '';
            return '<a href="' + g.href + '"' + a + '><b data-en="' + g.en + '">' + g.ar + '</b><small data-en="' + g.sen + '">' + g.sar + '</small></a>';
          }).join('') + '</div></div>';
      }
      var active = n.href === navPage ? ' class="active"' + (navPage === page ? ' aria-current="page"' : '') : '';
      return '<a href="' + n.href + '"' + active + ' data-en="' + n.en + '">' + n.ar + '</a>';
    }).join('');
    return '<a class="brand" href="./" aria-label="Al-Riadah">' + LOGO +
      '<span class="brand-copy"><strong data-en="Al-Riadah">حلول الريادة</strong><small>SOLUTIONS WORKSHOP</small></span></a>' +
      '<nav class="main-nav" aria-label="Main">' + links + '</nav>' +
      '<div class="header-actions">' +
      '<button class="lang-toggle" type="button" id="langToggle">EN</button>' +
      '<a class="btn btn-sm header-cta no-magnet" href="https://wa.me/' + WHATSAPP + '" data-book data-en="Book in 3 steps">احجز في 3 خطوات</a>' +
      '<button class="menu-toggle" type="button" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>' +
      '</div><div class="scroll-progress" aria-hidden="true"></div>';
  }

  function buildFooter() {
    var y = new Date().getFullYear();
    return '<div class="wm" aria-hidden="true"></div><div class="container">' +
      '<div class="footer-grid">' +
      '<div><a href="./" aria-label="Al-Riadah"><img class="footer-logo" src="assets/img/logo-full.png" alt="شعار حلول الريادة لصيانة السيارات" width="400" height="219" loading="lazy"></a>' +
      '<p data-en="An automotive service centre in Thuqbah Industrial Area, Al Khobar. Technician expertise, documented digitally.">مركز صيانة سيارات في صناعية الثقبة بالخبر. خبرة الفنيين، موثقة رقمياً.</p></div>' +
      '<div><h4 data-en="Services">الخدمات</h4><ul>' +
      '<li><a href="car-mechanic.html" data-en="Mechanical and tune-up">الميكانيكا والتصفية</a></li>' +
      '<li><a href="engine-overhaul.html" data-en="Engine overhaul">توضيب المكاين</a></li>' +
      '<li><a href="car-ac-repair.html" data-en="Car A/C">تكييف السيارات</a></li>' +
      '<li><a href="car-electrical-repair.html" data-en="Auto electrics">كهرباء السيارات</a></li>' +
      '<li><a href="car-body-paint.html" data-en="Body and paint">السمكرة والبوية</a></li>' +
      '<li><a href="gearbox-repair.html" data-en="Gearbox repair">إصلاح القير</a></li>' +
      '<li><a href="services.html" data-en="All services">كل الخدمات</a></li></ul></div>' +
      '<div><h4 data-en="Programs">البرامج</h4><ul>' +
      '<li><a href="nuqati.html" data-en="Nuqati">نقاطي</a></li>' +
      '<li><a href="platform.html" data-en="Maintenance platform">منصة الصيانة</a></li>' +
      '<li><a href="fleet.html" data-en="Fleet contracts">عقود الأساطيل</a></li>' +
      '<li><a href="team.html" data-en="Our team">فريقنا</a></li></ul></div>' +
      '<div><h4 data-en="Digital">الخدمات الرقمية</h4><ul>' +
      '<li><a href="simulators.html" data-en="Service &amp; bodywork simulators">محاكي الصيانة والسمكرة</a></li>' +
      '<li><a href="' + PORTAL_URL + '" target="_blank" rel="noopener" data-en="Client portal login ↗">دخول بوابة العملاء ↗</a></li>' +
      '<li><a href="' + NUQATI_URL + '" target="_blank" rel="noopener" data-en="Nuqati dashboard ↗">لوحة نقاطي ↗</a></li></ul></div>' +
      '<div><h4 data-en="Visit us">زورونا</h4><ul>' +
      '<li><a href="tel:+' + WHATSAPP + '" dir="ltr">' + PHONE + '</a></li>' +
      '<li><a href="https://wa.me/' + WHATSAPP + '" target="_blank" rel="noopener" data-en="WhatsApp">واتساب</a></li>' +
      '<li><a href="' + MAP_URL + '" target="_blank" rel="noopener" data-en="Thuqbah Industrial Area, Al Khobar ↗">صناعية الثقبة، الخبر ↗</a></li>' +
      '<li><a href="./#visit" data-en="Opening hours">أوقات العمل</a></li>' +
      '<li><a href="https://g.page/r/CZpqO-datVASEAE/review" target="_blank" rel="noopener" data-en="★ Review us on Google ↗">★ قيّمنا على Google ↗</a></li>' +
      '<li><a href="services.html#prices" data-en="Prices">الأسعار</a></li>' +
      '<li><a href="services.html#warranty" data-en="6-month warranty">ضمان 6 أشهر</a></li></ul></div>' +
      '</div>' +
      '<div class="footer-big" aria-hidden="true">SOLUTIONS</div>' +
      '<div class="footer-bottom"><span>© ' + y + ' <span data-en="Al-Riadah Automotive Care">حلول الريادة لصيانة السيارات</span></span>' +
      '<span data-en="Reliable service. Clearer oversight.">صيانة موثوقة. رؤية أوضح.</span>' +
      '<a href="privacy.html" data-en="Privacy policy">سياسة الخصوصية</a></div>' +
      '</div>';
  }

  var header = document.querySelector('.site-header');
  if (header) header.innerHTML = buildHeader();
  var footer = document.querySelector('.site-footer');
  if (footer) footer.innerHTML = buildFooter();

  var fab = document.createElement('a');
  fab.className = 'wa-fab';
  fab.href = 'https://wa.me/' + WHATSAPP;
  fab.target = '_blank';
  fab.rel = 'noopener';
  fab.setAttribute('aria-label', 'WhatsApp');
  fab.innerHTML = WA_ICON + '<span data-en="Chat on WhatsApp">تواصل عبر واتساب</span>';
  document.body.appendChild(fab);

  // Phone: one bar with the three things visitors come for
  var bar = document.createElement('nav');
  bar.className = 'action-bar';
  bar.setAttribute('aria-label', 'Quick actions');
  bar.innerHTML =
    '<a href="tel:+' + WHATSAPP + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg><span data-en="Call">اتصل</span></a>' +
    '<a href="https://wa.me/' + WHATSAPP + '" target="_blank" rel="noopener" class="ab-wa">' + WA_ICON + '<span data-en="WhatsApp">واتساب</span></a>' +
    '<a href="#book" data-book class="ab-book"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><span data-en="Book">احجز</span></a>';
  document.body.appendChild(bar);

  /* ---------- Language ---------- */
  var listeners = [];
  var lang = 'ar';
  try {
    var q = new URLSearchParams(location.search).get('lang');
    lang = q || localStorage.getItem('riadah-lang') || 'ar';
  } catch (e) { /* storage blocked */ }
  if (lang !== 'en') lang = 'ar';

  function setLang(next) {
    lang = next;
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (el.dataset.ar === undefined) el.dataset.ar = el.innerHTML;
      el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.ar;
    });
    document.querySelectorAll('[data-en-aria]').forEach(function (el) {
      if (el.dataset.arAria === undefined) el.dataset.arAria = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', lang === 'en' ? el.dataset.enAria : el.dataset.arAria);
    });
    var t = document.querySelector('title');
    if (t && t.dataset.en) { /* handled above */ }
    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.textContent = lang === 'ar' ? 'EN' : 'عربي';
      btn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    }
    splitWords();
    try { localStorage.setItem('riadah-lang', lang); } catch (e) { /* ignore */ }
    listeners.forEach(function (fn) { fn(lang); });
  }

  window.Riadah = {
    get lang() { return lang; },
    onLang: function (fn) { listeners.push(fn); },
    t: function (ar, en) { return lang === 'en' ? en : ar; },
    whatsapp: function (msg) { return 'https://wa.me/' + WHATSAPP + (msg ? '?text=' + encodeURIComponent(msg) : ''); },
    reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  };

  /* ---------- Word-by-word heading reveal ---------- */
  function splitWords() {
    document.querySelectorAll('.split-words').forEach(function (el) {
      var visible = el.classList.contains('in');
      var i = 0;
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (child) {
          if (child.nodeType === 3) {
            var frag = document.createDocumentFragment();
            child.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
              var s = document.createElement('span');
              s.className = 'w';
              s.style.setProperty('--i', i++);
              s.textContent = part;
              frag.appendChild(s);
            });
            node.replaceChild(frag, child);
          } else if (child.nodeType === 1 && !child.classList.contains('w')) {
            walk(child);
          }
        });
      })(el);
      if (visible) el.classList.add('in');
    });
  }

  setLang(lang);
  document.addEventListener('click', function (e) {
    if (e.target.closest('#langToggle')) setLang(lang === 'ar' ? 'en' : 'ar');
  });

  /* ---------- Header behaviour ---------- */
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', y > 20);
      var open = document.body.classList.contains('menu-open');
      header.classList.toggle('hide', !open && y > lastY && y > 400);
    }
    lastY = y;
    var heroImg = document.querySelector('.hero-media img');
    if (heroImg && !window.Riadah.reduced && y < window.innerHeight * 1.2) {
      heroImg.style.setProperty('--parallax', (y * 0.25) + 'px');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var menuBtn = document.querySelector('.menu-toggle');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.main-nav a').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('menu-open'); });
    });
  }

  /* ---------- Goals (home + Nuqati) ---------- */
  var GOALS = [
    { ar: 'توفير الوقود', en: 'Save fuel', par: 'قيادة أهدأ وصيانة في وقتها تعني استهلاكاً أقل.', pen: 'Calmer driving and on-time maintenance mean lower fuel use.', ic: '<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M15 9h2l2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3"/><path d="M7 7h5v4H7z"/>' },
    { ar: 'زيادة السلامة', en: 'Increase safety', par: 'مركبات سليمة وسائقون واعون على الطريق.', pen: 'Sound vehicles and aware drivers on the road.', ic: '<path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>' },
    { ar: 'تقليل المخالفات', en: 'Reduce violations', par: 'مؤشرات واضحة تكشف السرعة والسلوك الخاطئ مبكراً.', pen: 'Clear indicators catch speeding and bad habits early.', ic: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>' },
    { ar: 'تقليل التوتر', en: 'Reduce stress', par: 'كل شيء موثق ومتابع، فلا مفاجآت للسائق ولا للمدير.', pen: 'Everything tracked and documented, so no surprises for drivers or managers.', ic: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.3 2.3 2 4 2s3-.7 4-2M9 9.5h.01M15 9.5h.01"/>' },
    { ar: 'قيادة آمنة', en: 'Drive safe', par: 'عادات قيادة أفضل تُبنى يوماً بعد يوم.', pen: 'Better driving habits, built day after day.', ic: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M3.5 10h17M12 14v7"/>' }
  ];
  function renderGoals() {
    document.querySelectorAll('[data-goals]').forEach(function (box) {
      box.innerHTML = GOALS.map(function (g, i) {
        return '<div class="goal reveal" style="--d:' + (i * 0.08) + 's"><span class="n">0' + (i + 1) + '</span>' +
          '<div class="gi"><svg class="ring" viewBox="0 0 74 74"><circle class="track" cx="37" cy="37" r="34"/><circle class="fill" cx="37" cy="37" r="34"/></svg>' +
          '<svg class="ic" viewBox="0 0 24 24">' + g.ic + '</svg></div>' +
          '<div><h3>' + (lang === 'en' ? g.en : g.ar) + '</h3><p>' + (lang === 'en' ? g.pen : g.par) + '</p></div></div>';
      }).join('');
    });
  }
  renderGoals();
  listeners.push(function () {
    renderGoals();
    document.querySelectorAll('[data-goals] .goal').forEach(function (g) { g.classList.add('in'); });
  });

  /* ---------- Reveal + counters ---------- */
  function countUp(el) {
    var target = parseFloat(el.dataset.count);
    var dur = 1600, start = null;
    if (window.Riadah.reduced) { el.textContent = target; return; }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        if (en.target.dataset.count) countUp(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal, .split-words, [data-count]').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal, .split-words').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Pointer spotlight + magnetic buttons ---------- */
  document.addEventListener('pointermove', function (e) {
    var card = e.target.closest && e.target.closest('.card');
    if (card) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }
  }, { passive: true });

  if (!window.Riadah.reduced && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.btn:not(.no-magnet)').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.18;
        var y = (e.clientY - r.top - r.height / 2) * 0.3;
        b.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- "For companies" menu ---------- */
  document.addEventListener('click', function (e) {
    var gb = e.target.closest('.nav-group-btn');
    document.querySelectorAll('.nav-group.open').forEach(function (g) {
      if (!gb || g !== gb.parentNode) { g.classList.remove('open'); g.firstChild.setAttribute('aria-expanded', 'false'); }
    });
    if (gb) {
      var open = gb.parentNode.classList.toggle('open');
      gb.setAttribute('aria-expanded', String(open));
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('.nav-group.open').forEach(function (g) { g.classList.remove('open'); });
  });

  /* ---------- Tabs ([data-tabs] > .tabs button[data-tab] + [data-panel]) ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (box) {
    var btns = box.querySelectorAll('.tabs button');
    var ink = box.querySelector('.tabs .ink');
    function show(id) {
      btns.forEach(function (b) {
        var on = b.dataset.tab === id;
        b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on));
        if (on && ink) { ink.style.width = b.offsetWidth + 'px'; ink.style.transform = 'translateX(' + (b.offsetLeft) + 'px)'; }
      });
      box.querySelectorAll('[data-panel]').forEach(function (p) {
        var on = p.dataset.panel === id;
        p.hidden = !on;
        if (on) { p.classList.remove('in'); void p.offsetWidth; p.classList.add('in'); }
      });
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.tab); }); });
    var first = btns[0] && btns[0].dataset.tab;
    window.addEventListener('resize', function () { var on = box.querySelector('.tabs button.on'); if (on) show(on.dataset.tab); });
    listeners.push(function () { var on = box.querySelector('.tabs button.on'); setTimeout(function () { if (on) show(on.dataset.tab); }, 30); });
    if (first) show(first);
    var refresh = function () { var on = box.querySelector('.tabs button.on'); if (on) show(on.dataset.tab); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    var tabsEl = box.querySelector('.tabs');
    if (tabsEl && window.ResizeObserver) new ResizeObserver(function () { var on = box.querySelector('.tabs button.on'); var ink2 = box.querySelector('.tabs .ink'); if (on && ink2) { ink2.style.width = on.offsetWidth + 'px'; ink2.style.transform = 'translateX(' + on.offsetLeft + 'px)'; } }).observe(tabsEl);
  });

  /* ---------- Scroll progress (fallback where CSS scroll timelines are missing) ---------- */
  if (!(window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()'))) {
    var sp = document.querySelector('.scroll-progress');
    if (sp) window.addEventListener('scroll', function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      sp.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
    }, { passive: true });
  }

  /* ---------- Booking sheet + soundtrack ---------- */
  ['assets/js/trust.js', 'assets/js/clients.js', 'assets/js/book.js', 'assets/js/sound.js'].forEach(function (src) {
    var sc = document.createElement('script'); sc.src = src; sc.async = false; document.body.appendChild(sc);
  });

  /* ---------- Expandable package cards ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('.pkg .toggle');
    if (!t) return;
    var card = t.closest('.pkg');
    var open = card.classList.toggle('open');
    t.setAttribute('aria-expanded', String(open));
  });
})();
