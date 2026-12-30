/* Al-Riadah — prices, warranty, visit info and Google reviews
   Everything editable is in the four blocks at the top of this file.

   PRICES    "From" prices, labour only: hours × RATE, less START_OFF. Parts are extra and quoted
             after inspection. h = labour hours (never shown on the site). free = no charge.
             page = the service page that also shows the job.
             quote = no price shown, "after assessment" instead (body and paint).
             gram = refrigerant price in SAR per gram, shown as it is.
             sar = a "from" price set by Emad, shown as it is.
   RATE      Labour hour in SAR used to work out the prices, the same for every car.
   START_OFF The "from" price starts this share below the worked-out price (0.15 = 15%).
   WARRANTY  One card per type of job.
   HOURS     Opening hours, Saudi time. day 0 = Sunday … 6 = Saturday. Empty list = closed.
   REVIEWS   Real Google reviews and the rating are in assets/js/reviews.js (never invented).
*/
(function () {
  'use strict';
  var R = window.Riadah;
  if (!R) return;

  // Set by Emad 30 Dec 2026: 120 SAR per hour, "from" prices 15% lower, every check free
  var RATE = 120, START_OFF = 0.15;

  var PRICES = [
    { cat: 'service', ar: 'تغيير زيت وفلتر', en: 'Oil & filter change', page: 'mech', h: 0.4, top: 1 },
    { cat: 'service', ar: 'فحص كمبيوتر وتقرير الأعطال', en: 'Computer scan & fault report', page: 'el', free: 1, top: 1 },
    { cat: 'service', ar: 'فحص شامل للسيارة (قبل الشراء أو دوري)', en: 'Full inspection (pre-purchase or periodic)', free: 1, top: 1 },
    { cat: 'service', ar: 'فحص البطارية', en: 'Battery test', page: 'el', free: 1 },
    { cat: 'service', ar: 'تغيير البطارية (أجرة التركيب)', en: 'Battery replacement (fitting)', page: 'el', free: 1 },
    { cat: 'service', ar: 'تغيير زيت القير', en: 'Gearbox fluid change', page: 'gear', h: 1 },
    { cat: 'ac', ar: 'فحص التكييف وكشف التسريب', en: 'A/C check & leak test', page: 'ac', free: 1, top: 1 },
    { cat: 'ac', ar: 'تعبئة فريون هنويل الأصلي (R-134a)', en: 'Original Honeywell refrigerant recharge (R-134a)', page: 'ac', h: 1.5 },
    { cat: 'ac', ar: 'الغاز الجديد R-1234yf للسيارات الفارهة والحديثة', en: 'New R-1234yf refrigerant for luxury and newer cars', page: 'ac', gram: 0.95 },
    { cat: 'ac', ar: 'تغيير كمبروسر المكيف', en: 'A/C compressor replacement', page: 'ac', h: 4 },
    { cat: 'brakes', ar: 'تغيير فحمات الفرامل (محور واحد)', en: 'Brake pads (one axle)', page: 'mech', h: 1, top: 1 },
    { cat: 'brakes', ar: 'فحمات وهوبات (محور واحد)', en: 'Pads & discs (one axle)', h: 1.6 },
    { cat: 'brakes', ar: 'تغيير المساعدات (زوج)', en: 'Shock absorbers (pair)', page: 'mech', h: 2.5 },
    { cat: 'brakes', ar: 'ترصيص الأذرعة (ميزان)', en: 'Wheel alignment', h: 0.8 },
    { cat: 'engine', ar: 'نصف تصفية المكينة', en: 'Half engine tune-up', page: 'mech', sar: 200 },
    { cat: 'engine', ar: 'تصفية المكينة الكاملة', en: 'Full engine tune-up', page: 'mech', sar: 500, top: 1 },
    { cat: 'engine', ar: 'تغيير الكلتش', en: 'Clutch replacement', page: 'gear', h: 5 },
    { cat: 'engine', ar: 'توضيب مكينة 4 سلندر', en: 'Engine overhaul, 4 cylinders', page: 'eng', sar: 1950 },
    { cat: 'engine', ar: 'توضيب مكينة 6 سلندر', en: 'Engine overhaul, 6 cylinders', page: 'eng', sar: 2680 },
    { cat: 'engine', ar: 'توضيب مكينة 8 سلندر', en: 'Engine overhaul, 8 cylinders', page: 'eng', sar: 3050 },
    { cat: 'body', ar: 'دهان قطعة واحدة', en: 'Paint one panel', page: 'body', quote: 1 },
    { cat: 'body', ar: 'شفط طعجة بدون دهان', en: 'Paintless dent repair', page: 'body', quote: 1 }
  ];
  var CATS = [
    { id: 'all', ar: 'الكل', en: 'All' },
    { id: 'service', ar: 'صيانة وفحص', en: 'Service & checks' },
    { id: 'ac', ar: 'التكييف', en: 'A/C' },
    { id: 'brakes', ar: 'فرامل وتعليق', en: 'Brakes & suspension' },
    { id: 'engine', ar: 'المحرك والقير', en: 'Engine & gearbox' },
    { id: 'body', ar: 'سمكرة ودهان', en: 'Body & paint' }
  ];

  // Confirmed by Emad 13 Dec 2026: 6 months on our work. m = months (null = per manufacturer / per invoice)
  var WARRANTY_MONTHS = 6;
  var WARRANTY = [
    { m: 6, ar: 'كل أعمال الصيانة والإصلاح', en: 'All service and repair work', par: 'ضمان على جودة العمل نفسه: إذا ظهر خلل بسبب عملنا نصلحه مجاناً.', pen: 'Covers the workmanship itself: if a fault comes from our work, we fix it free.' },
    { m: 6, ar: 'توضيب المحرك والقير', en: 'Engine and gearbox overhauls', par: 'يشمل العمل والقطع التي ركّبناها داخل المحرك أو القير.', pen: 'Covers the work and the internal parts we fitted.' },
    { m: 6, ar: 'الدهان والسمكرة', en: 'Paint and bodywork', par: 'ضد التقشر وتغير اللون والفقاعات في الدهان الذي قمنا به.', pen: 'Against peeling, fading and bubbling of the paint we applied.' },
    { m: null, ar: 'قطع الغيار الجديدة', en: 'New spare parts', par: 'حسب ضمان الوكيل أو المصنّع، ونتولى المطالبة عنك.', pen: 'Per the dealer or manufacturer warranty, and we handle the claim for you.' },
    { m: null, ar: 'قطع الغيار المستعملة', en: 'Used spare parts', par: 'مفحوصة قبل التركيب، ومدة ضمانها مكتوبة في الفاتورة.', pen: 'Tested before fitting, with the warranty period written on the invoice.' }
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
  // Rating, review link and reviews live in assets/js/reviews.js
  var RV = window.RIADAH_REVIEWS || {};
  var GOOGLE = { rating: (RV.GOOGLE || {}).rating || null, count: (RV.GOOGLE || {}).count || null, url: '' };
  // Google "write a review" link from Emad (15 Dec 2026). Opens the review box on the Google Business Profile.
  var REVIEW_URL = RV.REVIEW_URL || 'https://g.page/r/CZpqO-datVASEAE/review';
  var REVIEWS = RV.REVIEWS || []; // e.g. { name: 'محمد', when: 'قبل شهر', stars: 5, text: '…', lang: 'ar' }

  var MAP_Q = 'ورشة حلول الريادة لصيانة السيارات، صناعية الثقبة، الخبر';
  var MAP_LINK = GOOGLE.url || ('https://maps.google.com/?q=' + encodeURIComponent(MAP_Q));

  function from(p) { return p.sar || Math.round(p.h * RATE * (1 - START_OFF) / 5) * 5; } // nearest 5 SAR
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return n.toLocaleString('en-US'); }
  var t = R.t;

  /* ---------- Prices ---------- */
  document.querySelectorAll('[data-prices]').forEach(function (box) {
    var compact = box.hasAttribute('data-compact'), only = box.dataset.only; // only = one service page's jobs
    var st = { cat: 'all' };
    function render() {
      var list = PRICES.filter(function (p) { return only ? p.page === only : compact ? p.top : (st.cat === 'all' || p.cat === st.cat); });
      box.innerHTML =
        (compact || only ? '' : '<div class="pr-controls"><div class="pr-cats">' + CATS.map(function (c) {
          return '<button type="button" data-cat="' + c.id + '" class="chip' + (st.cat === c.id ? ' on' : '') + '">' + t(c.ar, c.en) + '</button>';
        }).join('') + '</div></div>') +
        '<div class="pr-list">' + list.map(function (p, i) {
          return '<div class="pr-row" style="--i:' + i + '"><div><b>' + t(p.ar, p.en) + '</b></div>' +
            '<div class="pr-price">' + (p.free ? '<b class="pr-free">' + t('مجاناً', 'Free') + '</b>' :
              p.quote ? '<b class="pr-free pr-quote">' + t('حسب التقييم', 'After assessment') + '</b>' :
              p.gram ? '<small>' + t('سعر الغرام', 'Per gram') + '</small><b>' + p.gram + ' <i>' + t('ر.س', 'SAR') + '</i></b>' :
              '<small>' + t('يبدأ من', 'From') + '</small><b>' + num(from(p)) + ' <i>' + t('ر.س', 'SAR') + '</i></b>') + '</div>' +
            '<button type="button" class="pr-book" data-book="' + bookId(p.cat) + '" aria-label="' + t('احجز', 'Book') + '">' + t('احجز', 'Book') + '</button></div>';
        }).join('') + '</div>' +
        '<p class="pr-note">' + t('كل الفحوصات وتركيب البطارية مجاناً. الأسعار تبدأ من المبلغ الظاهر وهي للعمالة فقط، وتختلف حسب السيارة. سعر الغاز الجديد بالغرام حسب الكمية التي تحتاجها سيارتك. السمكرة والدهان يُحدد سعرهما بعد التقييم. القطع حسب اختيارك (أصلية أو مستعملة). السعر النهائي يُعتمد منك قبل بدء العمل، شامل ضريبة القيمة المضافة.',
          'All checks and battery fitting are free. Prices start from the amount shown, cover labour only and vary by car. The new refrigerant is priced per gram, by the amount your car needs. Body and paint are priced after assessment. Parts depend on your choice (genuine or used). You approve the final price before any work starts, VAT included.') + '</p>';
    }
    box.addEventListener('click', function (e) {
      var c = e.target.closest('[data-cat]');
      if (c) { st.cat = c.dataset.cat; render(); box.querySelector('.pr-list').classList.add('in'); }
    });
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
          '<svg class="wr-ring" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="30" class="tr"/><circle cx="36" cy="36" r="30" class="fl" style="--len:' + circ + ';--off:' + (w.m ? circ * (1 - Math.min(1, w.m / WARRANTY_MONTHS)) : 0) + '"/></svg>' +
          '<div class="wr-m">' + (w.m ? '<b>' + w.m + '</b><small>' + t(w.m > 10 ? 'شهراً' : 'أشهر', 'months') + '</small>' : '<b class="wr-check">✓</b>') + '</div>' +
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
        '<a class="btn btn-ghost" href="tel:+966550435413" dir="ltr">+966 55 043 5413</a></div>' +
        '<a class="vs-review" href="' + REVIEW_URL + '" target="_blank" rel="noopener"><span class="vs-stars" aria-hidden="true">★★★★★</span>' +
        '<span><b>' + t('قيّمنا على Google', 'Review us on Google') + '</b><small>' + t('رأيك يساعد غيرك على اختيار ورشة يثق بها', 'Your review helps others find a workshop they can trust') + '</small></span><span class="arr" aria-hidden="true">↗</span></a></div>' +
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

  /* ---------- Google reviews ---------- */
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
  var G = '<svg class="g" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>';
  function stars(n) { var s = ''; for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= Math.round(n) ? 'on' : '') + '">' + STAR + '</i>'; return '<span class="stars">' + s + '</span>'; }
  document.querySelectorAll('[data-reviews]').forEach(function (box) {
    // No real reviews yet: hide the whole section rather than show placeholders on the live site
    if (!REVIEWS.length) { var sec = box.closest('section'); if (sec) sec.hidden = true; return; }
    function render() {
      var has = REVIEWS.length;
      var MON = R.lang === 'en' ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] : ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
      function when(r) { if (r.when) return r.when; if (!r.date) return ''; var p = r.date.split('-'); return MON[+p[1] - 1] + ' ' + p[0]; }
      // Home shows the newest reviews with some substance; the full album is on the team page
      var picks = REVIEWS.filter(function (r) { return r.text.length >= 60 && r.text.length <= 420; }).slice(0, 8);
      var acts = (has ? '<a class="btn btn-sm" href="team.html#reviews-album">' + t('ألبوم التقييمات', 'Reviews album') + ' <span class="arr">↗</span></a>' : '') +
        '<a class="btn btn-sm btn-ghost" href="' + REVIEW_URL + '" target="_blank" rel="noopener">' + t('اكتب تقييماً', 'Write a review') + ' <span class="arr">↗</span></a>';
      var summary = (window.RiadahRating && GOOGLE.rating) ? window.RiadahRating.html(t, { actions: acts }) :
        '<div class="rv-summary">' + G + '<div><b class="rv-score" dir="ltr">' + (GOOGLE.count || REVIEWS.length) + '</b><small style="grid-column:auto">' + t('تقييماً من عملائنا على Google', 'reviews from our customers on Google') + '</small></div>' + acts + '</div>';
      var track = has
        ? picks.map(function (r, i) {
          return '<figure class="rv-card" style="--i:' + i + '"><div class="rv-top"><span class="rv-av">' + esc(r.name.charAt(0)) + '</span><div><b dir="auto">' + esc(r.name) + '</b><small>' + esc(when(r)) + '</small></div>' + G + '</div>' +
            stars(r.stars || 5) + '<blockquote dir="auto">' + esc(r.text) + '</blockquote></figure>';
        }).join('')
        : [0, 1, 2].map(function (i) {
          return '<figure class="rv-card rv-empty" style="--i:' + i + '"><div class="rv-top"><span class="rv-av"></span><div><b class="sk"></b><small class="sk"></small></div>' + G + '</div>' + stars(5) +
            '<blockquote><span class="sk"></span><span class="sk"></span><span class="sk short"></span></blockquote></figure>';
        }).join('');
      box.innerHTML = summary + '<div class="rv-track" tabindex="0" aria-label="' + t('تقييمات العملاء', 'Customer reviews') + '">' + track + '</div>' +
        (has ? '' : '<p class="rv-wait">' + t('بانتظار تقييماتكم الحقيقية من Google لعرضها هنا.', 'Waiting for your real Google reviews to show here.') + '</p>');
      if (window.RiadahRating) window.RiadahRating.watch(box);
    }
    R.onLang(render);
    render();
  });
})();
