/* Al-Riadah — prices, warranty, visit info and Google reviews
   Everything editable is in the four blocks at the top of this file.

   PRICES    Labour only, worked out as hours × the hourly rate for the car type. Parts are extra
             and quoted after inspection. h = labour hours.
   RATES     Hourly labour rate in SAR: sedans 125, SUVs and pickups 150.
   WARRANTY  One card per type of job.
   HOURS     Opening hours, Saudi time. day 0 = Sunday … 6 = Saturday. Empty list = closed.
   REVIEWS   Paste real Google reviews here (never invented). While the list is empty the section
             shows an invitation to review on Google instead.
*/
(function () {
  'use strict';
  var R = window.Riadah;
  if (!R) return;

  var RATES = { S: 125, L: 150 }; // SAR per labour hour: S = sedan, L = SUV / pickup

  var PRICES = [
    { cat: 'service', ar: 'تغيير زيت وفلتر', en: 'Oil & filter change', h: 0.4, top: 1 },
    { cat: 'service', ar: 'فحص كمبيوتر وتقرير الأعطال', en: 'Computer scan & fault report', h: 0.5, top: 1 },
    { cat: 'service', ar: 'فحص شامل للسيارة (قبل الشراء أو دوري)', en: 'Full inspection (pre-purchase or periodic)', h: 1, top: 1 },
    { cat: 'service', ar: 'فحص وتغيير البطارية', en: 'Battery test & replacement', h: 0.3 },
    { cat: 'service', ar: 'تغيير زيت القير', en: 'Gearbox fluid change', h: 1 },
    { cat: 'ac', ar: 'فحص التكييف وكشف التسريب وتعبئة الفريون', en: 'A/C check, leak test & recharge', h: 1.5, top: 1 },
    { cat: 'ac', ar: 'تغيير كمبروسر المكيف', en: 'A/C compressor replacement', h: 4 },
    { cat: 'brakes', ar: 'تغيير فحمات الفرامل (محور واحد)', en: 'Brake pads (one axle)', h: 1, top: 1 },
    { cat: 'brakes', ar: 'فحمات وهوبات (محور واحد)', en: 'Pads & discs (one axle)', h: 1.6 },
    { cat: 'brakes', ar: 'تغيير المساعدات (زوج)', en: 'Shock absorbers (pair)', h: 2.5 },
    { cat: 'brakes', ar: 'ترصيص الأذرعة (ميزان)', en: 'Wheel alignment', h: 0.8 },
    { cat: 'engine', ar: 'تون أب: بواجي وتنظيف الثروتل والبخاخات', en: 'Tune-up: plugs, throttle & injectors', h: 1.6, top: 1 },
    { cat: 'engine', ar: 'تغيير الكلتش', en: 'Clutch replacement', h: 5 },
    { cat: 'engine', ar: 'توضيب المحرك', en: 'Engine overhaul', h: 24 },
    { cat: 'body', ar: 'دهان قطعة واحدة', en: 'Paint one panel', h: 4.5 },
    { cat: 'body', ar: 'شفط طعجة بدون دهان', en: 'Paintless dent repair', h: 1.2 }
  ];
  var CATS = [
    { id: 'all', ar: 'الكل', en: 'All' },
    { id: 'service', ar: 'صيانة وفحص', en: 'Service & checks' },
    { id: 'ac', ar: 'التكييف', en: 'A/C' },
    { id: 'brakes', ar: 'فرامل وتعليق', en: 'Brakes & suspension' },
    { id: 'engine', ar: 'المحرك والقير', en: 'Engine & gearbox' },
    { id: 'body', ar: 'سمكرة ودهان', en: 'Body & paint' }
  ];

  // Proposed terms, awaiting Emad's confirmation (km limit, used-parts period)
  var WARRANTY = [
    { m: 12, ar: 'كل أعمال الصيانة والإصلاح', en: 'All service and repair work', par: 'ضمان على جودة العمل نفسه: إذا ظهر خلل بسبب عملنا نصلحه مجاناً.', pen: 'Covers the workmanship itself: if a fault comes from our work, we fix it free.' },
    { m: 12, ar: 'توضيب المحرك والقير', en: 'Engine and gearbox overhauls', par: 'يشمل العمل والقطع التي ركّبناها داخل المحرك أو القير.', pen: 'Covers the work and the internal parts we fitted.' },
    { m: 12, ar: 'الدهان والسمكرة', en: 'Paint and bodywork', par: 'ضد التقشر وتغير اللون والفقاعات في الدهان الذي قمنا به.', pen: 'Against peeling, fading and bubbling of the paint we applied.' },
    { m: 12, ar: 'قطع الغيار الجديدة', en: 'New spare parts', par: 'حسب ضمان الوكيل أو المصنّع، ونتولى المطالبة عنك.', pen: 'Per the dealer or manufacturer warranty, and we handle the claim for you.' },
    { m: 3, ar: 'قطع الغيار المستعملة', en: 'Used spare parts', par: 'مفحوصة قبل التركيب، مع ضمان تشغيل.', pen: 'Tested before fitting, with a working guarantee.' }
  ];
  var WARRANTY_NOTES = {
    yes: [['تحتفظ بالفاتورة وتصلنا خلال مدة الضمان', 'Keep your invoice and come back within the period'], ['نفحص السيارة خلال 24 ساعة ونقرر بشفافية', 'We inspect within 24 hours and decide openly'], ['الإصلاح المشمول بالضمان بدون أي تكلفة', 'Covered repairs cost you nothing']],
    no: [['الاستهلاك الطبيعي (فحمات، زيوت، إطارات)', 'Normal wear (pads, fluids, tyres)'], ['الحوادث أو سوء الاستخدام', 'Accidents or misuse'], ['أي عمل على نفس القطعة في ورشة أخرى', 'Work on the same part by another workshop']]
  };

  // Real hours from Emad (13 Dec 2026): Saturday to Thursday 9:30 am – 8:30 pm, closed Friday
  var HOURS_ARE_SAMPLE = false;
  var OPEN = [[9, 30, 20, 30]];
  var HOURS = [OPEN, OPEN, OPEN, OPEN, OPEN, [], OPEN]; // Sunday … Saturday
  var DAYS = [['الأحد', 'Sunday'], ['الإثنين', 'Monday'], ['الثلاثاء', 'Tuesday'], ['الأربعاء', 'Wednesday'], ['الخميس', 'Thursday'], ['الجمعة', 'Friday'], ['السبت', 'Saturday']];

  // Real Google data goes here
  var GOOGLE = { rating: null, count: null, url: '' }; // e.g. { rating: 4.9, count: 132, url: 'https://maps.app.goo.gl/…' }
  var REVIEWS = []; // e.g. { name: 'محمد', when: 'قبل شهر', stars: 5, text: '…', lang: 'ar' }

  // Companies we work with (Emad: about 15 so far). Add { name: 'Company', logo: 'assets/img/partners/file.png' }.
  var PARTNER_COUNT = 15;
  var PARTNERS = [];
  // Certificate of thanks. img = path to the scanned certificate, from = company name, text = its key words.
  var CERT = { img: '', from: '', text: '', textEn: '' };

  var MAP_Q = 'ورشة حلول الريادة لصيانة السيارات، صناعية الثقبة، الخبر';
  var MAP_LINK = GOOGLE.url || ('https://maps.google.com/?q=' + encodeURIComponent(MAP_Q));

  function sar(n) { return Math.ceil(n / 5) * 5; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return n.toLocaleString('en-US'); }
  var t = R.t;

  /* ---------- Prices ---------- */
  document.querySelectorAll('[data-prices]').forEach(function (box) {
    var compact = box.hasAttribute('data-compact');
    var st = { size: 'S', cat: 'all' };
    function render() {
      var list = PRICES.filter(function (p) { return compact ? p.top : (st.cat === 'all' || p.cat === st.cat); });
      box.innerHTML =
        '<div class="pr-controls">' +
        '<div class="pr-size" role="group" aria-label="' + t('حجم السيارة', 'Car size') + '">' +
        [['S', 'سيدان · ' + RATES.S + ' ر.س/ساعة', 'Sedan · ' + RATES.S + ' SAR/h'], ['L', 'جيب أو بيك أب · ' + RATES.L + ' ر.س/ساعة', 'SUV or pickup · ' + RATES.L + ' SAR/h']].map(function (s) {
          return '<button type="button" data-size="' + s[0] + '" class="' + (st.size === s[0] ? 'on' : '') + '" aria-pressed="' + (st.size === s[0]) + '">' + t(s[1], s[2]) + '</button>';
        }).join('') + '</div>' +
        (compact ? '' : '<div class="pr-cats">' + CATS.map(function (c) {
          return '<button type="button" data-cat="' + c.id + '" class="chip' + (st.cat === c.id ? ' on' : '') + '">' + t(c.ar, c.en) + '</button>';
        }).join('') + '</div>') + '</div>' +
        '<div class="pr-list">' + list.map(function (p, i) {
          var h = p.h, rate = RATES[st.size];
          return '<div class="pr-row" style="--i:' + i + '"><div><b>' + t(p.ar, p.en) + '</b><small>' + t('عمالة تقريبية ', 'Approx. labour ') + (Math.round(h * 10) / 10) + t(' ساعة', ' h') + '</small></div>' +
            '<div class="pr-price"><small>' + t('يبدأ من', 'From') + '</small><b><span data-to="' + sar(h * rate) + '">' + num(sar(h * rate)) + '</span> <i>' + t('ر.س', 'SAR') + '</i></b></div>' +
            '<button type="button" class="pr-book" data-book="' + bookId(p.cat) + '" aria-label="' + t('احجز', 'Book') + '">' + t('احجز', 'Book') + '</button></div>';
        }).join('') + '</div>' +
        '<p class="pr-note">' + t('الأسعار للعمالة فقط: ساعة العمل ' + RATES.S + ' ر.س للسيدان و' + RATES.L + ' ر.س للجيب والبيك أب، والقطع حسب اختيارك (أصلية أو مستعملة). السعر النهائي يُعتمد منك قبل بدء العمل، شامل ضريبة القيمة المضافة.',
          'Labour only: ' + RATES.S + ' SAR per hour for sedans and ' + RATES.L + ' SAR for SUVs and pickups. Parts depend on your choice (genuine or used). You approve the final price before any work starts, VAT included.') + '</p>';
    }
    box.addEventListener('click', function (e) {
      var s = e.target.closest('[data-size]'), c = e.target.closest('[data-cat]');
      if (s) { var old = st.size; st.size = s.dataset.size; animateTo(old); }
      if (c) { st.cat = c.dataset.cat; render(); box.querySelector('.pr-list').classList.add('in'); }
    });
    // Count the prices from the old size to the new one
    function animateTo(old) {
      var before = {};
      box.querySelectorAll('.pr-row').forEach(function (r, i) { before[i] = +r.querySelector('[data-to]').dataset.to; });
      render();
      if (R.reduced) return;
      box.querySelectorAll('[data-to]').forEach(function (el, i) {
        var a = before[i] || 0, b = +el.dataset.to, t0 = null;
        (function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min(1, (ts - t0) / 500), v = a + (b - a) * (1 - Math.pow(1 - p, 3));
          el.textContent = num(Math.round(v / 5) * 5);
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
      });
    }
    R.onLang(render);
    render();
  });
  function bookId(cat) { return { service: 'service', ac: 'ac', brakes: 'brakes', engine: 'engine', body: 'body' }[cat] || ''; }

  /* ---------- Warranty ---------- */
  document.querySelectorAll('[data-warranty]').forEach(function (box) {
    var compact = box.hasAttribute('data-compact');
    function render() {
      var cards = '<div class="wr-grid">' + WARRANTY.map(function (w, i) {
        var circ = 2 * Math.PI * 30;
        return '<div class="wr-card reveal in" style="--i:' + i + '">' +
          '<svg class="wr-ring" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="30" class="tr"/><circle cx="36" cy="36" r="30" class="fl" style="--len:' + circ + ';--off:' + (circ * (1 - w.m / 12)) + '"/></svg>' +
          '<div class="wr-m"><b>' + w.m + '</b><small>' + t(w.m > 10 ? 'شهراً' : 'أشهر', 'months') + '</small></div>' +
          '<h3>' + t(w.ar, w.en) + '</h3><p>' + t(w.par, w.pen) + '</p></div>';
      }).join('') + '</div>';
      var notes = compact ? '' : '<div class="wr-notes"><div><h4>' + t('كيف تستفيد من الضمان', 'How to claim') + '</h4><ul>' +
        WARRANTY_NOTES.yes.map(function (n) { return '<li class="y">' + t(n[0], n[1]) + '</li>'; }).join('') + '</ul></div>' +
        '<div><h4>' + t('ما لا يشمله الضمان', 'Not covered') + '</h4><ul>' +
        WARRANTY_NOTES.no.map(function (n) { return '<li class="n">' + t(n[0], n[1]) + '</li>'; }).join('') + '</ul></div></div>';
      box.innerHTML = cards + notes;
      if ('IntersectionObserver' in window) {
        var wio = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { box.classList.add('go'); wio.disconnect(); } }); }, { threshold: 0.2 });
        wio.observe(box);
      } else box.classList.add('go');
    }
    R.onLang(render);
    render();
  });

  /* ---------- Visit: hours, open-now, map ---------- */
  function riyadhNow() {
    var d = new Date(), utc = d.getTime() + d.getTimezoneOffset() * 60000;
    return new Date(utc + 3 * 3600000);
  }
  function fmt(h, m) {
    var pm = h >= 12, hh = h % 12 || 12;
    return hh + (m ? ':' + String(m).padStart(2, '0') : '') + ' ' + (pm ? t('م', 'pm') : t('ص', 'am'));
  }
  function status() {
    var now = riyadhNow(), d = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
    var open = HOURS[d].some(function (r) { return mins >= r[0] * 60 + r[1] && mins < r[2] * 60 + r[3]; });
    if (open) {
      var end = HOURS[d].filter(function (r) { return mins < r[2] * 60 + r[3]; })[0];
      return { open: true, text: t('مفتوح الآن · يغلق ', 'Open now · closes ') + fmt(end[2], end[3]) };
    }
    for (var k = 0; k < 8; k++) {
      var dd = (d + k) % 7, next = HOURS[dd].filter(function (r) { return k > 0 || mins < r[0] * 60 + r[1]; })[0];
      if (next) return { open: false, text: t('مغلق الآن · يفتح ', 'Closed now · opens ') + (k === 0 ? '' : k === 1 ? t('غداً ', 'tomorrow ') : t(DAYS[dd][0], DAYS[dd][1]) + ' ') + fmt(next[0], next[1]) };
    }
    return { open: false, text: '' };
  }
  document.querySelectorAll('[data-visit]').forEach(function (box) {
    function render() {
      var s = status(), today = riyadhNow().getDay();
      box.innerHTML =
        '<div class="vs-info">' +
        '<span class="vs-status ' + (s.open ? 'open' : 'closed') + '"><i></i>' + s.text + '</span>' +
        '<h3>' + t('ورشة حلول الريادة', 'Al-Riadah workshop') + '</h3>' +
        '<p class="vs-addr">' + t('صناعية الثقبة، الخبر، المملكة العربية السعودية', 'Thuqbah Industrial Area, Al Khobar, Saudi Arabia') + '</p>' +
        '<ul class="vs-hours">' + HOURS.map(function (r, d) {
          return '<li class="' + (d === today ? 'today' : '') + '"><span>' + t(DAYS[d][0], DAYS[d][1]) + '</span><span dir="' + (R.lang === 'en' ? 'ltr' : 'rtl') + '">' +
            (r.length ? r.map(function (x) { return fmt(x[0], x[1]) + ' – ' + fmt(x[2], x[3]); }).join('  ·  ') : t('مغلق', 'Closed')) + '</span></li>';
        }).join('') + '</ul>' +
        (HOURS_ARE_SAMPLE ? '<p class="vs-sample">' + t('أوقات تجريبية للمعاينة، ستُستبدل بأوقاتكم الفعلية.', 'Sample hours for the preview, to be replaced with your real ones.') + '</p>' : '') +
        '<div class="vs-actions"><a class="btn" href="' + MAP_LINK + '" target="_blank" rel="noopener">' + t('الاتجاهات', 'Directions') + ' <span class="arr">↗</span></a>' +
        '<a class="btn btn-ghost" href="tel:+966550435413" dir="ltr">+966 55 043 5413</a></div></div>' +
        '<div class="vs-map" data-mapbox>' +
        '<svg class="vs-mapart" viewBox="0 0 400 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><pattern id="vsg" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(160,190,220,.08)"/></pattern></defs><rect width="400" height="300" fill="url(#vsg)"/>' +
        '<path d="M0 210 C80 190 120 230 200 200 S330 150 400 170" stroke="rgba(160,190,220,.18)" stroke-width="10" fill="none"/><path d="M150 0 L170 300 M260 0 L240 300 M0 90 L400 110" stroke="rgba(160,190,220,.12)" stroke-width="6" fill="none"/>' +
        '<path d="M340 0 C320 80 360 160 330 300 L400 300 L400 0Z" fill="rgba(94,224,255,.06)"/></svg>' +
        '<div class="vs-pin"><span></span><b>' + t('حلول الريادة', 'Al-Riadah') + '</b></div>' +
        '<button type="button" class="btn btn-sm vs-load" data-loadmap>' + t('اعرض الخريطة التفاعلية', 'Show interactive map') + '</button></div>';
    }
    box.addEventListener('click', function (e) {
      if (!e.target.closest('[data-loadmap]')) return;
      var mb = box.querySelector('[data-mapbox]');
      mb.innerHTML = '<iframe title="' + t('خريطة الورشة', 'Workshop map') + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' + encodeURIComponent(MAP_Q) + '&z=15&output=embed"></iframe>' +
        '<a class="vs-fallback" href="' + MAP_LINK + '" target="_blank" rel="noopener">' + t('افتح في خرائط Google ↗', 'Open in Google Maps ↗') + '</a>';
    });
    R.onLang(render);
    render();
    setInterval(function () { var el = box.querySelector('.vs-status'); if (el) { var s = status(); el.className = 'vs-status ' + (s.open ? 'open' : 'closed'); el.lastChild.textContent = s.text; } }, 60000);
  });
  // A small open/closed badge anywhere: <span data-open-badge></span>
  document.querySelectorAll('[data-open-badge]').forEach(function (el) {
    function r() { var s = status(); el.className = 'vs-status ' + (s.open ? 'open' : 'closed'); el.innerHTML = '<i></i>' + s.text; }
    R.onLang(r); r();
  });

  /* ---------- Partners + certificate ---------- */
  document.querySelectorAll('[data-partners]').forEach(function (box) {
    function render() {
      var items = PARTNERS.length ? PARTNERS : Array.apply(null, Array(8)).map(function () { return null; });
      var logo = function (p) {
        return p ? '<li class="pt-logo" title="' + esc(p.name) + '">' + (p.logo ? '<img src="' + esc(p.logo) + '" alt="' + esc(p.name) + '" loading="lazy">' : '<span>' + esc(p.name) + '</span>') + '</li>'
          : '<li class="pt-logo pt-empty" aria-hidden="true"><span></span></li>';
      };
      var row = items.map(logo).join('');
      box.innerHTML =
        '<div class="pt-head"><div class="pt-count" dir="ltr"><b data-count="' + PARTNER_COUNT + '">' + PARTNER_COUNT + '</b><span>+</span></div>' +
        '<p>' + t('شركة ومؤسسة تثق بنا في صيانة مركباتها وأساطيلها.', 'companies trust us with their vehicles and fleets.') + '</p></div>' +
        '<div class="pt-marquee"' + (R.reduced ? ' data-still' : '') + '><ul class="pt-track">' + row + row + '</ul></div>' +
        (PARTNERS.length ? '' : '<p class="rv-wait">' + t('بانتظار أسماء وشعارات الشركات لعرضها هنا.', 'Waiting for the company names and logos to show here.') + '</p>');
      var c = box.querySelector('[data-count]');
      if (c && 'IntersectionObserver' in window && !R.reduced) {
        c.textContent = '0';
        var pio = new IntersectionObserver(function (en) {
          if (!en[0].isIntersecting) return; pio.disconnect();
          var t0 = null; (function step(ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 1400); c.textContent = Math.round(PARTNER_COUNT * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(performance.now());
        }, { threshold: 0.4 });
        pio.observe(c);
      }
    }
    R.onLang(render); render();
  });

  document.querySelectorAll('[data-cert]').forEach(function (box) {
    function render() {
      var has = !!CERT.img;
      box.innerHTML =
        '<button type="button" class="ct-frame' + (has ? '' : ' ct-empty') + '"' + (has ? ' data-zoom' : ' disabled') + ' aria-label="' + t('تكبير الشهادة', 'Enlarge the certificate') + '">' +
        (has ? '<img src="' + esc(CERT.img) + '" alt="' + t('شهادة شكر', 'Certificate of thanks') + (CERT.from ? ' · ' + esc(CERT.from) : '') + '" loading="lazy">'
          : '<span class="ct-ph"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="M8.5 13l-1.5 8 5-3 5 3-1.5-8"/></svg><b>' + t('شهادة شكر', 'Certificate of thanks') + '</b><small>' + t('صورة الشهادة تظهر هنا', 'The certificate image appears here') + '</small></span>') +
        '<i class="ct-shine" aria-hidden="true"></i></button>' +
        '<div class="ct-body"><span class="eyebrow">' + t('تقدير نعتز به', 'A recognition we are proud of') + '</span>' +
        '<h3>' + (CERT.from ? t('شهادة شكر من ', 'Certificate of thanks from ') + esc(CERT.from) : t('شهادة شكر من إحدى الشركات التي نخدمها', 'A certificate of thanks from one of the companies we serve')) + '</h3>' +
        (CERT.text ? '<blockquote dir="auto">' + esc(t(CERT.text, CERT.textEn || CERT.text)) + '</blockquote>' : '<p class="rv-wait">' + t('بانتظار صورة الشهادة ونصها.', 'Waiting for the certificate image and its wording.') + '</p>') + '</div>';
    }
    box.addEventListener('pointermove', function (e) {
      var f = e.target.closest('.ct-frame'); if (!f || R.reduced) return;
      var r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      f.style.transform = 'perspective(900px) rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 10) + 'deg)';
      f.style.setProperty('--sx', (x + 0.5) * 100 + '%'); f.style.setProperty('--sy', (y + 0.5) * 100 + '%');
    });
    box.addEventListener('pointerleave', function () { var f = box.querySelector('.ct-frame'); if (f) f.style.transform = ''; });
    box.addEventListener('click', function (e) {
      if (!e.target.closest('[data-zoom]')) return;
      var d = document.createElement('dialog'); d.className = 'ct-lightbox';
      d.innerHTML = '<img src="' + esc(CERT.img) + '" alt=""><button type="button" aria-label="' + t('إغلاق', 'Close') + '">×</button>';
      document.body.appendChild(d); d.showModal();
      d.addEventListener('click', function () { d.close(); d.remove(); });
    });
    R.onLang(render); render();
  });

  /* ---------- Google reviews ---------- */
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
  var G = '<svg class="g" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>';
  function stars(n) { var s = ''; for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= Math.round(n) ? 'on' : '') + '">' + STAR + '</i>'; return '<span class="stars">' + s + '</span>'; }
  document.querySelectorAll('[data-reviews]').forEach(function (box) {
    function render() {
      var has = REVIEWS.length && GOOGLE.rating;
      var summary = '<div class="rv-summary">' + G +
        (has
          ? '<div><b class="rv-score">' + GOOGLE.rating.toFixed(1) + '</b>' + stars(GOOGLE.rating) + '<small>' + t('من ' + GOOGLE.count + ' تقييم على Google', GOOGLE.count + ' reviews on Google') + '</small></div>'
          : '<div><b class="rv-score">' + t('قيّمنا', 'Rate us') + '</b>' + stars(5) + '<small>' + t('تقييمات Google الحقيقية تظهر هنا', 'Your real Google reviews appear here') + '</small></div>') +
        '<a class="btn btn-sm btn-ghost" href="' + MAP_LINK + '" target="_blank" rel="noopener">' + t(has ? 'كل التقييمات' : 'اكتب تقييماً', has ? 'All reviews' : 'Write a review') + ' <span class="arr">↗</span></a></div>';
      var track = has
        ? REVIEWS.map(function (r, i) {
          return '<figure class="rv-card" style="--i:' + i + '"><div class="rv-top"><span class="rv-av">' + esc(r.name.charAt(0)) + '</span><div><b>' + esc(r.name) + '</b><small>' + esc(r.when || '') + '</small></div>' + G + '</div>' +
            stars(r.stars || 5) + '<blockquote dir="auto">' + esc(r.text) + '</blockquote></figure>';
        }).join('')
        : [0, 1, 2].map(function (i) {
          return '<figure class="rv-card rv-empty" style="--i:' + i + '"><div class="rv-top"><span class="rv-av"></span><div><b class="sk"></b><small class="sk"></small></div>' + G + '</div>' + stars(5) +
            '<blockquote><span class="sk"></span><span class="sk"></span><span class="sk short"></span></blockquote></figure>';
        }).join('');
      box.innerHTML = summary + '<div class="rv-track" tabindex="0" aria-label="' + t('تقييمات العملاء', 'Customer reviews') + '">' + track + '</div>' +
        (has ? '' : '<p class="rv-wait">' + t('بانتظار تقييماتكم الحقيقية من Google لعرضها هنا.', 'Waiting for your real Google reviews to show here.') + '</p>');
    }
    R.onLang(render);
    render();
  });
})();
