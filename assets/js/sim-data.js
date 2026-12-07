/* Shared data and helpers for the service and bodywork simulators.
   Every time, part and issue here is an indicative estimate for illustration.
   The real job is always confirmed after inspection.

   To add a car: copy a line inside the right make and edit it.
   eng   engine text (ar / en)
   cyl   cylinders (3, 4, 6, 8) — scales tune-up and overhaul times
   gb    gearbox keys from GEARBOXES (first is the most common)
   body  sedan | suv | pickup | van — sets the bodywork drawing
   size  S | M | L — scales labour times
*/
(function () {
  'use strict';

  var GEARBOXES = {
    at4: { kind: 'at', ar: 'أوتوماتيك 4 سرعات', en: '4-speed automatic' },
    at5: { kind: 'at', ar: 'أوتوماتيك 5 سرعات', en: '5-speed automatic' },
    at6: { kind: 'at', ar: 'أوتوماتيك 6 سرعات', en: '6-speed automatic' },
    at7: { kind: 'at', ar: 'أوتوماتيك 7 سرعات', en: '7-speed automatic' },
    at8: { kind: 'at', ar: 'أوتوماتيك 8 سرعات', en: '8-speed automatic' },
    at9: { kind: 'at', ar: 'أوتوماتيك 9 سرعات', en: '9-speed automatic' },
    at10: { kind: 'at', ar: 'أوتوماتيك 10 سرعات', en: '10-speed automatic' },
    cvt: { kind: 'cvt', ar: 'CVT متغير مستمر', en: 'CVT (continuously variable)' },
    mt5: { kind: 'mt', ar: 'عادي (مانيوال) 5 سرعات', en: '5-speed manual' },
    mt6: { kind: 'mt', ar: 'عادي (مانيوال) 6 سرعات', en: '6-speed manual' }
  };

  var GB_KIND = {
    at: { ar: 'ناقل أوتوماتيك بمحول عزم (تورك كونفرتر) ومجموعات كلتشات وصمامات هيدروليكية.', en: 'Torque-converter automatic with clutch packs and a hydraulic valve body.' },
    cvt: { ar: 'ناقل CVT بسير فولاذي وبكرتين متغيرتين، حساس لنوع الزيت والحرارة.', en: 'CVT with a steel belt between two variable pulleys; sensitive to fluid type and heat.' },
    mt: { ar: 'ناقل عادي بكلتش وأسنان تزامن (سينكرو).', en: 'Manual gearbox with a clutch and synchro rings.' }
  };

  function m(n, nar, engAr, engEn, cyl, gb, body, size) {
    return { n: n, nar: nar, eng: { ar: engAr, en: engEn }, cyl: cyl, gb: gb, body: body, size: size };
  }

  var VEHICLES = [
    { mk: 'Toyota', mar: 'تويوتا', models: [
      m('Land Cruiser (2022+)', 'لاندكروزر (2022+)', '3.5 لتر V6 تيربو مزدوج', '3.5L twin-turbo V6', 6, ['at10'], 'suv', 'L'),
      m('Land Cruiser (2008–2021)', 'لاندكروزر (2008–2021)', '4.6 / 5.7 لتر V8', '4.6L / 5.7L V8', 8, ['at6', 'at8'], 'suv', 'L'),
      m('Land Cruiser 70 pickup', 'لاندكروزر شاص', '4.0 لتر V6', '4.0L V6', 6, ['mt5'], 'pickup', 'L'),
      m('Prado (2010–2023)', 'برادو (2010–2023)', '2.7 لتر 4 سلندر / 4.0 لتر V6', '2.7L I4 / 4.0L V6', 4, ['at6'], 'suv', 'M'),
      m('Fortuner (2016+)', 'فورتشنر (2016+)', '2.7 لتر 4 سلندر / 4.0 لتر V6', '2.7L I4 / 4.0L V6', 4, ['at6'], 'suv', 'M'),
      m('Hilux (2016+)', 'هايلكس (2016+)', '2.7 لتر بنزين / 2.4 لتر ديزل', '2.7L petrol / 2.4L diesel', 4, ['at6', 'mt5'], 'pickup', 'M'),
      m('Camry (2018+)', 'كامري (2018+)', '2.5 لتر 4 سلندر / 3.5 لتر V6', '2.5L I4 / 3.5L V6', 4, ['at8'], 'sedan', 'M'),
      m('Corolla (2019+)', 'كورولا (2019+)', '1.6 / 2.0 لتر 4 سلندر', '1.6L / 2.0L I4', 4, ['cvt'], 'sedan', 'S'),
      m('Yaris (2018+)', 'يارس (2018+)', '1.3 / 1.5 لتر 4 سلندر', '1.3L / 1.5L I4', 4, ['cvt'], 'sedan', 'S'),
      m('Hiace (2019+)', 'هايس (2019+)', '3.5 لتر V6 / 2.8 لتر ديزل', '3.5L V6 / 2.8L diesel', 6, ['at6', 'mt6'], 'van', 'L')
    ] },
    { mk: 'Lexus', mar: 'لكزس', models: [
      m('LX 600 (2022+)', 'LX 600 (2022+)', '3.5 لتر V6 تيربو مزدوج', '3.5L twin-turbo V6', 6, ['at10'], 'suv', 'L'),
      m('ES (2019+)', 'ES (2019+)', '2.5 لتر 4 سلندر / 3.5 لتر V6', '2.5L I4 / 3.5L V6', 4, ['at8'], 'sedan', 'M')
    ] },
    { mk: 'Nissan', mar: 'نيسان', models: [
      m('Patrol (2010+)', 'باترول (2010+)', '4.0 لتر V6 / 5.6 لتر V8', '4.0L V6 / 5.6L V8', 8, ['at7'], 'suv', 'L'),
      m('Sunny (2020+)', 'صني (2020+)', '1.6 لتر 4 سلندر', '1.6L I4', 4, ['cvt'], 'sedan', 'S'),
      m('Altima (2019+)', 'ألتيما (2019+)', '2.5 لتر 4 سلندر', '2.5L I4', 4, ['cvt'], 'sedan', 'M'),
      m('X-Trail (2014–2021)', 'إكس تريل (2014–2021)', '2.5 لتر 4 سلندر', '2.5L I4', 4, ['cvt'], 'suv', 'M'),
      m('Navara (2015+)', 'نافارا (2015+)', '2.5 لتر 4 سلندر', '2.5L I4', 4, ['at7', 'mt6'], 'pickup', 'M')
    ] },
    { mk: 'Hyundai', mar: 'هيونداي', models: [
      m('Accent (2018–2023)', 'أكسنت (2018–2023)', '1.4 / 1.6 لتر 4 سلندر', '1.4L / 1.6L I4', 4, ['at6', 'cvt'], 'sedan', 'S'),
      m('Elantra (2021+)', 'إلنترا (2021+)', '1.6 / 2.0 لتر 4 سلندر', '1.6L / 2.0L I4', 4, ['cvt'], 'sedan', 'S'),
      m('Sonata (2020+)', 'سوناتا (2020+)', '2.5 لتر 4 سلندر', '2.5L I4', 4, ['at8'], 'sedan', 'M'),
      m('Tucson (2022+)', 'توسان (2022+)', '2.0 / 2.5 لتر 4 سلندر', '2.0L / 2.5L I4', 4, ['at6', 'at8'], 'suv', 'M'),
      m('Santa Fe (2019+)', 'سنتافي (2019+)', '2.5 لتر 4 سلندر / 3.5 لتر V6', '2.5L I4 / 3.5L V6', 4, ['at8'], 'suv', 'M')
    ] },
    { mk: 'Kia', mar: 'كيا', models: [
      m('Pegas (2019+)', 'بيجاس (2019+)', '1.4 لتر 4 سلندر', '1.4L I4', 4, ['at4'], 'sedan', 'S'),
      m('Cerato (2019+)', 'سيراتو (2019+)', '1.6 / 2.0 لتر 4 سلندر', '1.6L / 2.0L I4', 4, ['at6', 'cvt'], 'sedan', 'S'),
      m('Sportage (2023+)', 'سبورتاج (2023+)', '2.0 / 2.5 لتر 4 سلندر', '2.0L / 2.5L I4', 4, ['at6', 'at8'], 'suv', 'M'),
      m('Sorento (2021+)', 'سورينتو (2021+)', '2.5 لتر 4 سلندر / 3.5 لتر V6', '2.5L I4 / 3.5L V6', 4, ['at8'], 'suv', 'M')
    ] },
    { mk: 'Chevrolet', mar: 'شفروليه', models: [
      m('Tahoe (2021+)', 'تاهو (2021+)', '5.3 لتر V8', '5.3L V8', 8, ['at10'], 'suv', 'L'),
      m('Silverado (2019+)', 'سلفرادو (2019+)', '5.3 لتر V8', '5.3L V8', 8, ['at8', 'at10'], 'pickup', 'L'),
      m('Malibu (2019+)', 'ماليبو (2019+)', '1.5 لتر تيربو', '1.5L turbo', 4, ['cvt'], 'sedan', 'M'),
      m('Captiva (2021+)', 'كابتيفا (2021+)', '1.5 لتر تيربو', '1.5L turbo', 4, ['cvt'], 'suv', 'M')
    ] },
    { mk: 'GMC', mar: 'جي إم سي', models: [
      m('Yukon (2021+)', 'يوكن (2021+)', '5.3 / 6.2 لتر V8', '5.3L / 6.2L V8', 8, ['at10'], 'suv', 'L'),
      m('Sierra (2019+)', 'سييرا (2019+)', '5.3 / 6.2 لتر V8', '5.3L / 6.2L V8', 8, ['at8', 'at10'], 'pickup', 'L')
    ] },
    { mk: 'Ford', mar: 'فورد', models: [
      m('F-150 (2021+)', 'F-150 (2021+)', '3.5 لتر V6 تيربو / 5.0 لتر V8', '3.5L turbo V6 / 5.0L V8', 6, ['at10'], 'pickup', 'L'),
      m('Explorer (2020+)', 'إكسبلورر (2020+)', '2.3 لتر تيربو / 3.0 لتر V6 تيربو', '2.3L turbo / 3.0L turbo V6', 4, ['at10'], 'suv', 'M'),
      m('Expedition (2018+)', 'إكسبديشن (2018+)', '3.5 لتر V6 تيربو', '3.5L turbo V6', 6, ['at10'], 'suv', 'L'),
      m('Taurus (2019+)', 'تورس (2019+)', '2.0 لتر تيربو', '2.0L turbo', 4, ['at8', 'at6'], 'sedan', 'M')
    ] },
    { mk: 'Honda', mar: 'هوندا', models: [
      m('Accord (2018+)', 'أكورد (2018+)', '1.5 / 2.0 لتر تيربو', '1.5L / 2.0L turbo', 4, ['cvt', 'at10'], 'sedan', 'M'),
      m('Civic (2016+)', 'سيفيك (2016+)', '1.6 / 2.0 لتر / 1.5 تيربو', '1.6L / 2.0L / 1.5L turbo', 4, ['cvt'], 'sedan', 'S'),
      m('Pilot (2016+)', 'بايلوت (2016+)', '3.5 لتر V6', '3.5L V6', 6, ['at9'], 'suv', 'M')
    ] },
    { mk: 'Mitsubishi', mar: 'ميتسوبيشي', models: [
      m('Attrage (2014+)', 'أتراج (2014+)', '1.2 لتر 3 سلندر', '1.2L 3-cylinder', 3, ['cvt'], 'sedan', 'S'),
      m('Pajero (2007–2021)', 'باجيرو (2007–2021)', '3.0 / 3.8 لتر V6', '3.0L / 3.8L V6', 6, ['at5'], 'suv', 'L'),
      m('L200 (2016+)', 'L200 (2016+)', '2.4 لتر 4 سلندر', '2.4L I4', 4, ['mt5', 'at6'], 'pickup', 'M')
    ] },
    { mk: 'Isuzu', mar: 'إيسوزو', models: [
      m('D-Max (2021+)', 'دي ماكس (2021+)', '3.0 لتر ديزل', '3.0L diesel', 4, ['mt6', 'at6'], 'pickup', 'M')
    ] },
    { mk: 'Mercedes-Benz', mar: 'مرسيدس-بنز', models: [
      m('E-Class (2017+)', 'الفئة E (2017+)', '2.0 لتر تيربو / 3.0 لتر', '2.0L turbo / 3.0L', 4, ['at9'], 'sedan', 'M'),
      m('G-Class (2019+)', 'الفئة G (2019+)', '4.0 لتر V8 تيربو مزدوج', '4.0L twin-turbo V8', 8, ['at9'], 'suv', 'L')
    ] },
    { mk: 'BMW', mar: 'بي إم دبليو', models: [
      m('5 Series (2017+)', 'الفئة الخامسة (2017+)', '2.0 / 3.0 لتر تيربو', '2.0L / 3.0L turbo', 4, ['at8'], 'sedan', 'M'),
      m('X5 (2019+)', 'X5 (2019+)', '3.0 لتر 6 سلندر تيربو / 4.4 لتر V8', '3.0L turbo I6 / 4.4L V8', 6, ['at8'], 'suv', 'L')
    ] }
  ];

  var GENERIC = { n: 'Other', nar: 'أخرى', eng: { ar: 'نؤكده عند الفحص', en: 'Confirmed at inspection' }, cyl: 4, gb: ['at6'], body: 'sedan', size: 'M', generic: true };

  var PHASES = {
    rec: { ar: 'الاستقبال', en: 'Reception', c: '#8c9aab' },
    dia: { ar: 'التشخيص', en: 'Diagnosis', c: '#5ee0ff' },
    dis: { ar: 'الفك', en: 'Disassembly', c: '#ffb547' },
    rep: { ar: 'الإصلاح', en: 'Repair', c: '#ff7a59' },
    wait: { ar: 'انتظار (قطع / تشغيل)', en: 'Waiting (parts / machining)', c: '#56657a' },
    pnt: { ar: 'الدهان', en: 'Paint', c: '#b98cff' },
    asm: { ar: 'التركيب', en: 'Assembly', c: '#c7e44a' },
    tst: { ar: 'الاختبار', en: 'Testing', c: '#7ee0a6' },
    del: { ar: 'التسليم', en: 'Handover', c: '#eef1ec' }
  };

  var SIZE_F = { S: 0.9, M: 1, L: 1.25 };

  function t(o) { return window.Riadah.lang === 'en' ? o.en : o.ar; }

  function fmtMin(min) {
    min = Math.round(min / 5) * 5;
    var h = Math.floor(min / 60), mm = min % 60;
    var en = window.Riadah.lang === 'en';
    if (h === 0) return mm + (en ? ' min' : ' د');
    if (mm === 0) return h + (en ? ' h' : ' س');
    return h + (en ? ' h ' : ' س ') + mm + (en ? ' min' : ' د');
  }

  /* Calendar turnaround from workshop minutes, 8 working hours a day */
  function turnaround(workMin, waitMin) {
    var total = workMin + (waitMin || 0);
    var en = window.Riadah.lang === 'en';
    if (total <= 300) return en ? 'Same day, a few hours' : 'نفس اليوم، خلال ساعات';
    if (total <= 480) return en ? 'Same day or next morning' : 'نفس اليوم أو صباح اليوم التالي';
    var lo = Math.max(1, Math.ceil(total / 480));
    var hi = Math.ceil(lo * 1.3) + (waitMin ? 1 : 0);
    if (hi <= lo) hi = lo + 1;
    return en ? lo + '–' + hi + ' working days' : lo + '–' + hi + ' أيام عمل';
  }

  function fillMakes(sel) {
    sel.innerHTML = '<option value="">' + t({ ar: 'اختر الشركة المصنعة', en: 'Choose the make' }) + '</option>' +
      VEHICLES.map(function (v, i) { return '<option value="' + i + '">' + t({ ar: v.mar, en: v.mk }) + '</option>'; }).join('') +
      '<option value="other">' + t({ ar: 'أخرى / غير موجودة', en: 'Other / not listed' }) + '</option>';
  }
  function fillModels(sel, makeVal) {
    if (makeVal === '' || makeVal === 'other') {
      sel.innerHTML = '<option value="">' + t({ ar: makeVal === 'other' ? 'اكتب الطراز في الخانة' : 'اختر الطراز', en: makeVal === 'other' ? 'Type your model below' : 'Choose the model' }) + '</option>';
      sel.disabled = true;
      return;
    }
    sel.disabled = false;
    sel.innerHTML = '<option value="">' + t({ ar: 'اختر الطراز', en: 'Choose the model' }) + '</option>' +
      VEHICLES[+makeVal].models.map(function (md, i) { return '<option value="' + i + '">' + t({ ar: md.nar, en: md.n }) + '</option>'; }).join('');
  }

  /* Wires a make + model + "other" text input. onChange(car|null) */
  function carPicker(root, onChange) {
    var mk = root.querySelector('[data-make]');
    var md = root.querySelector('[data-model]');
    var other = root.querySelector('[data-other]');
    function current() {
      if (mk.value === 'other') {
        var txt = (other.value || '').trim();
        if (!txt) return null;
        var g = Object.assign({}, GENERIC, { label: txt });
        var b = root.querySelector('[data-body-other]');
        if (b) g.body = b.value;
        return g;
      }
      if (mk.value === '' || md.value === '') return null;
      var v = VEHICLES[+mk.value], car = v.models[+md.value];
      return Object.assign({}, car, { label: t({ ar: v.mar, en: v.mk }) + ' ' + t({ ar: car.nar, en: car.n }), make: v });
    }
    function sync() {
      root.classList.toggle('is-other', mk.value === 'other');
      onChange(current());
    }
    mk.addEventListener('change', function () { fillModels(md, mk.value); sync(); });
    md.addEventListener('change', sync);
    if (other) other.addEventListener('input', sync);
    var bo = root.querySelector('[data-body-other]');
    if (bo) bo.addEventListener('change', sync);
    function relabel() {
      var a = mk.value, b = md.value;
      fillMakes(mk); mk.value = a;
      fillModels(md, a); md.value = b;
    }
    fillMakes(mk); fillModels(md, '');
    return { current: current, relabel: relabel };
  }

  /* Renders a phase-coloured process timeline with a play button.
     steps: [{ph, ar, en, min, wait?}] */
  function timeline(box, steps, opts) {
    opts = opts || {};
    var work = 0, wait = 0;
    steps.forEach(function (s) { if (s.wait) wait += s.min; else work += s.min; });
    var total = work + wait;
    var bar = steps.map(function (s, i) {
      return '<i data-i="' + i + '" style="flex:' + Math.max(s.min, 8) + ';background:' + PHASES[s.ph].c + '" title="' + t(PHASES[s.ph]) + '"></i>';
    }).join('');
    var used = {};
    steps.forEach(function (s) { used[s.ph] = 1; });
    var legend = Object.keys(PHASES).filter(function (k) { return used[k]; }).map(function (k) {
      return '<span><b style="background:' + PHASES[k].c + '"></b>' + t(PHASES[k]) + '</span>';
    }).join('');
    var acc = 0;
    var rows = steps.map(function (s, i) {
      var start = acc; acc += s.min;
      return '<li class="tl-step' + (s.wait ? ' is-wait' : '') + '" data-i="' + i + '" style="--pc:' + PHASES[s.ph].c + '">' +
        '<span class="tl-n" dir="ltr">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<div class="tl-body"><span class="tl-ph">' + t(PHASES[s.ph]) + '</span><strong>' + t(s) + '</strong>' +
        (s.note ? '<small>' + t(s.note) + '</small>' : '') + '</div>' +
        '<span class="tl-time"><b>' + fmtMin(s.min) + '</b><small>' + t({ ar: 'يبدأ بعد ', en: 'starts at +' }) + fmtMin(start) + '</small></span></li>';
    }).join('');
    box.innerHTML =
      '<div class="tl-head">' +
        '<div class="tl-clock"><small>' + t({ ar: 'الوقت المنقضي', en: 'Elapsed' }) + '</small><b data-clock dir="ltr">0:00</b></div>' +
        '<div class="tl-sum"><div><small>' + t({ ar: 'وقت العمل الفعلي', en: 'Hands-on time' }) + '</small><b>' + fmtMin(work) + '</b></div>' +
        (wait ? '<div><small>' + t({ ar: 'انتظار القطع / التشغيل', en: 'Waiting for parts / machining' }) + '</small><b>' + fmtMin(wait) + '</b></div>' : '') +
        '<div><small>' + t({ ar: 'التسليم المتوقع', en: 'Expected handover' }) + '</small><b>' + turnaround(work, wait) + '</b></div></div>' +
        '<button type="button" class="btn btn-sm no-magnet" data-play><span>' + t({ ar: '▶ شغّل المحاكاة', en: '▶ Play the job' }) + '</span></button>' +
      '</div>' +
      '<div class="tl-bar" aria-hidden="true">' + bar + '<span class="tl-cursor" data-cursor></span></div>' +
      '<div class="tl-legend">' + legend + '</div>' +
      '<ol class="tl-list">' + rows + '</ol>';

    var playBtn = box.querySelector('[data-play]');
    var clock = box.querySelector('[data-clock]');
    var cursor = box.querySelector('[data-cursor]');
    var items = box.querySelectorAll('.tl-step');
    var raf = null;
    function setAt(minutes) {
      var a = 0, idx = steps.length - 1;
      for (var i = 0; i < steps.length; i++) { if (minutes < a + steps[i].min) { idx = i; break; } a += steps[i].min; }
      items.forEach(function (el, i) { el.classList.toggle('done', i < idx || minutes >= total); el.classList.toggle('now', i === idx && minutes < total); });
      var h = Math.floor(minutes / 60), mm = Math.floor(minutes % 60);
      clock.textContent = h + ':' + String(mm).padStart(2, '0');
      cursor.style.insetInlineStart = (minutes / total * 100) + '%';
      if (opts.onStep) opts.onStep(minutes >= total ? -1 : idx);
    }
    function play() {
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      var dur = window.Riadah.reduced ? 1 : Math.min(14000, 5000 + steps.length * 700);
      var t0 = null;
      box.classList.add('playing');
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur);
        // linear in step index so short steps are still visible
        var fi = p * steps.length, i = Math.min(steps.length - 1, Math.floor(fi));
        var before = 0; for (var k = 0; k < i; k++) before += steps[k].min;
        setAt(p >= 1 ? total : before + steps[i].min * (fi - i));
        var cur = items[i];
        if (cur && opts.follow && p < 1) {
          var r = cur.getBoundingClientRect();
          if (r.bottom > window.innerHeight - 40 || r.top < 90) cur.scrollIntoView({ block: 'center', behavior: 'smooth' });
        }
        if (p < 1) raf = requestAnimationFrame(step); else { raf = null; box.classList.remove('playing'); }
      }
      raf = requestAnimationFrame(step);
    }
    playBtn.addEventListener('click', play);
    setAt(0);
    items.forEach(function (el, i) {
      el.addEventListener('click', function () {
        var a = 0; for (var k = 0; k < i; k++) a += steps[k].min;
        if (raf) { cancelAnimationFrame(raf); raf = null; }
        setAt(a + 0.01);
      });
    });
    return { work: work, wait: wait, total: total, play: play };
  }

  window.RiadahSim = {
    GEARBOXES: GEARBOXES, GB_KIND: GB_KIND, VEHICLES: VEHICLES, PHASES: PHASES, SIZE_F: SIZE_F,
    t: t, fmtMin: fmtMin, turnaround: turnaround, carPicker: carPicker, timeline: timeline
  };
})();
