/* Al-Riadah — 3-step booking sheet
   Opens from any element with [data-book] (optionally data-book="ac" to preselect a service).
   Step 1: what the car needs · Step 2: the car (+ tow truck pickup) · Step 3: when.
   It then writes a ready WhatsApp message, so there is no server or form to maintain.
   Edit SERVICES to change the options. */
(function () {
  'use strict';
  var R = window.Riadah;
  if (!R) return;

  var SERVICES = [
    { id: 'service', ar: 'صيانة دورية وزيت', en: 'Routine service & oil' },
    { id: 'ac', ar: 'التكييف', en: 'A/C' },
    { id: 'engine', ar: 'المحرك أو القير', en: 'Engine or gearbox' },
    { id: 'electrical', ar: 'كهرباء', en: 'Electrical' },
    { id: 'brakes', ar: 'مكابح وتعليق', en: 'Brakes & suspension' },
    { id: 'body', ar: 'سمكرة ودهان', en: 'Body & paint' },
    { id: 'scan', ar: 'فحص كمبيوتر', en: 'Computer scan' },
    { id: 'unsure', ar: 'لست متأكداً، أحتاج فحص', en: "Not sure, I need a check" }
  ];
  var DAYS = [
    { id: 'today', ar: 'اليوم', en: 'Today' },
    { id: 'tomorrow', ar: 'غداً', en: 'Tomorrow' },
    { id: 'week', ar: 'هذا الأسبوع', en: 'This week' }
  ];
  var TIMES = [
    { id: 'am', ar: 'صباحاً', en: 'Morning' },
    { id: 'pm', ar: 'مساءً', en: 'Evening' }
  ];

  var state = { svc: [], car: '', year: '', pickup: false, day: 'tomorrow', time: 'am', name: '' };
  var stepN = 0;

  var dlg = document.createElement('dialog');
  dlg.className = 'book';
  dlg.setAttribute('aria-labelledby', 'bkTitle');
  document.body.appendChild(dlg);

  function chips(list, sel, group, multi) {
    return '<div class="bk-chips" role="group">' + list.map(function (o) {
      var on = multi ? sel.indexOf(o.id) > -1 : sel === o.id;
      return '<button type="button" class="bk-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-g="' + group + '" data-v="' + o.id + '">' + R.t(o.ar, o.en) + '</button>';
    }).join('') + '</div>';
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function label(list, id) { var o = list.filter(function (x) { return x.id === id; })[0]; return o ? R.t(o.ar, o.en) : ''; }

  function message() {
    var svc = state.svc.map(function (id) { return label(SERVICES, id); }).join(R.t('، ', ', ')) || R.t('فحص', 'a check');
    var lines = [
      R.t('السلام عليكم، أرغب بحجز موعد في حلول الريادة.', 'Hello, I would like to book at Al-Riadah.'),
      R.t('الخدمة: ', 'Service: ') + svc,
      R.t('السيارة: ', 'Car: ') + ((state.car || R.t('غير محدد', 'not given')) + (state.year ? ' ' + state.year : '')),
      R.t('الموعد المفضل: ', 'Preferred time: ') + label(DAYS, state.day) + ' · ' + label(TIMES, state.time),
      state.pickup ? R.t('أحتاج السطحة لنقل السيارة.', 'Please collect the car with your tow truck.') : '',
      state.name ? R.t('الاسم: ', 'Name: ') + state.name : ''
    ];
    return lines.filter(Boolean).join('\n');
  }

  var TITLES = [
    ['ماذا تحتاج سيارتك؟', 'What does your car need?'],
    ['أخبرنا عن سيارتك', 'Tell us about your car'],
    ['متى يناسبك؟', 'When suits you?']
  ];

  function render() {
    var body;
    if (stepN === 0) {
      body = '<p class="bk-sub">' + R.t('اختر واحدة أو أكثر.', 'Pick one or more.') + '</p>' + chips(SERVICES, state.svc, 'svc', true);
    } else if (stepN === 1) {
      body = '<div class="bk-fields"><label><span>' + R.t('نوع السيارة والطراز', 'Make and model') + '</span>' +
        '<input id="bkCar" type="text" autocomplete="off" placeholder="' + R.t('مثال: تويوتا لاندكروزر', 'e.g. Toyota Land Cruiser') + '" value="' + esc(state.car) + '"></label>' +
        '<label><span>' + R.t('سنة الصنع', 'Year') + '</span><input id="bkYear" type="text" inputmode="numeric" maxlength="4" placeholder="2021" value="' + esc(state.year) + '"></label></div>' +
        '<button type="button" class="bk-switch' + (state.pickup ? ' on' : '') + '" aria-pressed="' + state.pickup + '" data-g="pickup">' +
        '<span class="knob" aria-hidden="true"></span><span><b>' + R.t('انقلوا سيارتي بالسطحة', 'Collect my car with the tow truck') + '</b>' +
        '<small>' + R.t('تُضاف كبند نقل في فاتورة الإصلاح.', 'Added to the repair invoice as a transport line.') + '</small></span></button>';
    } else {
      body = chips(DAYS, state.day, 'day') + chips(TIMES, state.time, 'time') +
        '<div class="bk-fields one"><label><span>' + R.t('اسمك (اختياري)', 'Your name (optional)') + '</span><input id="bkName" type="text" autocomplete="name" value="' + esc(state.name) + '"></label></div>' +
        '<div class="bk-preview"><small>' + R.t('الرسالة التي ستُرسل', 'The message we will send') + '</small><pre>' + esc(message()) + '</pre></div>';
    }
    var last = stepN === 2;
    dlg.innerHTML =
      '<form method="dialog" class="bk-card">' +
      '<div class="bk-head"><div class="bk-steps" aria-hidden="true">' + [0, 1, 2].map(function (i) { return '<i class="' + (i <= stepN ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<button type="button" class="bk-x" aria-label="' + R.t('إغلاق', 'Close') + '">×</button></div>' +
      '<small class="bk-count">' + R.t('الخطوة ', 'Step ') + (stepN + 1) + R.t(' من 3', ' of 3') + '</small>' +
      '<h2 id="bkTitle">' + R.t(TITLES[stepN][0], TITLES[stepN][1]) + '</h2>' +
      '<div class="bk-body" data-step="' + stepN + '">' + body + '</div>' +
      '<div class="bk-foot">' +
      (stepN > 0 ? '<button type="button" class="btn btn-ghost bk-back">' + R.t('رجوع', 'Back') + '</button>' : '<span></span>') +
      (last
        ? '<a class="btn bk-send" target="_blank" rel="noopener" href="' + R.whatsapp(message()) + '">' + R.t('أرسل عبر واتساب', 'Send on WhatsApp') + ' <span class="arr">↗</span></a>'
        : '<button type="button" class="btn bk-next"' + (stepN === 0 && !state.svc.length ? ' disabled' : '') + '>' + R.t('التالي', 'Next') + ' <span class="arr">' + (document.documentElement.dir === 'rtl' ? '←' : '→') + '</span></button>') +
      '</div></form>';
  }

  function readFields() {
    var c = dlg.querySelector('#bkCar'), y = dlg.querySelector('#bkYear'), n = dlg.querySelector('#bkName');
    if (c) state.car = c.value.trim();
    if (y) state.year = y.value.replace(/\D/g, '').slice(0, 4);
    if (n) state.name = n.value.trim();
  }

  function open(pre) {
    stepN = 0;
    if (pre) {
      var ids = SERVICES.map(function (s) { return s.id; });
      if (ids.indexOf(pre) > -1 && state.svc.indexOf(pre) < 0) state.svc = [pre];
    }
    render();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    document.documentElement.classList.add('bk-open');
  }
  function close() {
    dlg.classList.add('closing');
    setTimeout(function () {
      dlg.classList.remove('closing');
      if (dlg.close) dlg.close(); else dlg.removeAttribute('open');
      document.documentElement.classList.remove('bk-open');
    }, 220);
  }

  dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) { close(); return; }
    var t = e.target.closest('button, a');
    if (!t) return;
    if (t.classList.contains('bk-x')) return close();
    if (t.classList.contains('bk-send')) { setTimeout(close, 300); return; }
    if (t.classList.contains('bk-next')) { readFields(); stepN++; render(); focusFirst(); return; }
    if (t.classList.contains('bk-back')) { readFields(); stepN--; render(); focusFirst(); return; }
    var g = t.dataset.g, v = t.dataset.v;
    if (g === 'svc') {
      if (v === 'unsure') state.svc = state.svc.indexOf('unsure') > -1 ? [] : ['unsure'];
      else {
        state.svc = state.svc.filter(function (x) { return x !== 'unsure'; });
        var i = state.svc.indexOf(v);
        if (i > -1) state.svc.splice(i, 1); else state.svc.push(v);
      }
    } else if (g === 'day') state.day = v;
    else if (g === 'time') state.time = v;
    else if (g === 'pickup') { readFields(); state.pickup = !state.pickup; }
    else return;
    readFields(); render();
    var same = dlg.querySelector('[data-g="' + g + '"]' + (v ? '[data-v="' + v + '"]' : ''));
    if (same) same.focus();
  });
  dlg.addEventListener('input', function () {
    readFields();
    var pre = dlg.querySelector('.bk-preview pre');
    if (pre) { pre.textContent = message(); dlg.querySelector('.bk-send').href = R.whatsapp(message()); }
  });
  function focusFirst() { var f = dlg.querySelector('.bk-body input, .bk-body button'); if (f) f.focus(); }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-book]');
    if (!t) return;
    e.preventDefault();
    open(t.dataset.book);
  });

  R.onLang(function () { if (dlg.open) render(); });
  window.RiadahBook = { open: open };
})();
