/* Bodywork simulator: choose the car, click each damaged piece, pick repair / paint / replace.
   Builds an indicative job plan with times. Edit ACTIONS and PART_INFO to change hours. */
(function () {
  'use strict';
  var root = document.getElementById('bodySim');
  if (!root || !window.RiadahSim) return;
  var S = window.RiadahSim, R = window.Riadah, t = S.t;
  function L(ar, en) { return { ar: ar, en: en }; }

  var ACTIONS = {
    pdr: { n: L('شفط بدون دهان', 'Paintless dent repair'), d: L('للطعجات الخفيفة والدهان سليم', 'Light dents, paint intact'), c: '#5ee0ff' },
    rep: { n: L('سمكرة ودهان', 'Repair & paint'), d: L('عدل الصاج ومعجون ودهان', 'Straighten, fill and paint'), c: '#c7e44a', paint: 1 },
    brep: { n: L('لحام بلاستيك ودهان', 'Plastic repair & paint'), d: L('لحام الشقوق ودهان', 'Weld cracks and paint'), c: '#c7e44a', paint: 1 },
    pnt: { n: L('دهان فقط', 'Paint only'), d: L('خدوش بدون طعجة', 'Scratches, no dent'), c: '#b98cff', paint: 1 },
    rpl: { n: L('تغيير ودهان', 'Replace & paint'), d: L('قطعة جديدة بلون السيارة', 'New part painted to match'), c: '#ffb547', paint: 1, part: 1 },
    rpl0: { n: L('تغيير', 'Replace'), d: L('قطعة جديدة', 'New part'), c: '#ff7a59', part: 1 },
    pol: { n: L('تلميع وحماية', 'Polish & restore'), d: L('إزالة الاصفرار والغباش', 'Remove yellowing and haze'), c: '#7ee0a6' },
    chip: { n: L('إصلاح كسر صغير', 'Chip repair'), d: L('نقرة أصغر من العملة', 'Chip smaller than a coin'), c: '#7ee0a6' },
    rim: { n: L('إصلاح ودهان الجنط', 'Rim repair & refinish'), d: L('خدوش وحواف الجنط', 'Kerb rash and scuffs'), c: '#7ee0a6' }
  };

  /* type -> allowed actions; sf = size factor for repair/paint; rh = hours to replace; sh = strip/refit hours */
  var TYPES = {
    metal: ['pdr', 'rep', 'pnt', 'rpl'],
    bumper: ['brep', 'pnt', 'rpl'],
    head: ['pol', 'rpl0'],
    lamp: ['rpl0'],
    ws: ['chip', 'rpl0'],
    glass: ['rpl0'],
    mirror: ['pnt', 'rpl0'],
    wheel: ['rim', 'rpl0'],
    grille: ['rpl0']
  };

  var PART_INFO = {
    fb: { n: L('الصدام الأمامي', 'Front bumper'), ty: 'bumper', sf: 1.1, rh: 1.5, sh: 0.6, zone: 'front' },
    grille: { n: L('الشبك الأمامي', 'Front grille'), ty: 'grille', rh: 0.6, sh: 0.2, zone: 'front' },
    hl_l: { n: L('الشمعة الأمامية اليسرى', 'Left headlight'), ty: 'head', rh: 1, sh: 0.2, zone: 'front' },
    hl_r: { n: L('الشمعة الأمامية اليمنى', 'Right headlight'), ty: 'head', rh: 1, sh: 0.2, zone: 'front' },
    hood: { n: L('الكبوت', 'Hood'), ty: 'metal', sf: 1.3, rh: 0.8, sh: 0.3, zone: 'front' },
    fender_l: { n: L('الرفرف الأمامي الأيسر', 'Left front fender'), ty: 'metal', sf: 0.8, rh: 1.2, sh: 0.4, zone: 'front left' },
    fender_r: { n: L('الرفرف الأمامي الأيمن', 'Right front fender'), ty: 'metal', sf: 0.8, rh: 1.2, sh: 0.4, zone: 'front right' },
    ws: { n: L('الزجاج الأمامي', 'Windshield'), ty: 'ws', rh: 1.5, sh: 0, zone: '' },
    mir_l: { n: L('المراية اليسرى', 'Left mirror'), ty: 'mirror', sf: 0.3, rh: 0.6, sh: 0.2, zone: 'left' },
    mir_r: { n: L('المراية اليمنى', 'Right mirror'), ty: 'mirror', sf: 0.3, rh: 0.6, sh: 0.2, zone: 'right' },
    door_fl: { n: L('الباب الأمامي الأيسر', 'Front left door'), ty: 'metal', sf: 1, rh: 2, sh: 0.8, zone: 'left' },
    door_fr: { n: L('الباب الأمامي الأيمن', 'Front right door'), ty: 'metal', sf: 1, rh: 2, sh: 0.8, zone: 'right' },
    door_rl: { n: L('الباب الخلفي الأيسر', 'Rear left door'), ty: 'metal', sf: 1, rh: 2, sh: 0.8, zone: 'left' },
    door_rr: { n: L('الباب الخلفي الأيمن', 'Rear right door'), ty: 'metal', sf: 1, rh: 2, sh: 0.8, zone: 'right' },
    roof: { n: L('السقف', 'Roof'), ty: 'metal', sf: 1.6, rh: 9, sh: 0.6, zone: '' },
    rg: { n: L('الزجاج الخلفي', 'Rear glass'), ty: 'glass', rh: 1.2, sh: 0, zone: 'rear' },
    q_l: { n: L('الرفرف الخلفي الأيسر', 'Left rear quarter panel'), ty: 'metal', sf: 1.2, rh: 7, sh: 0.5, zone: 'rear left' },
    q_r: { n: L('الرفرف الخلفي الأيمن', 'Right rear quarter panel'), ty: 'metal', sf: 1.2, rh: 7, sh: 0.5, zone: 'rear right' },
    trunk: { n: L('غطاء الشنطة', 'Trunk lid'), ty: 'metal', sf: 1, rh: 1, sh: 0.4, zone: 'rear' },
    tailgate: { n: L('الباب الخلفي (الشنطة)', 'Tailgate'), ty: 'metal', sf: 0.9, rh: 1, sh: 0.4, zone: 'rear' },
    tl_l: { n: L('الشمعة الخلفية اليسرى', 'Left taillight'), ty: 'lamp', rh: 0.4, sh: 0.1, zone: 'rear' },
    tl_r: { n: L('الشمعة الخلفية اليمنى', 'Right taillight'), ty: 'lamp', rh: 0.4, sh: 0.1, zone: 'rear' },
    rb: { n: L('الصدام الخلفي', 'Rear bumper'), ty: 'bumper', sf: 1.1, rh: 1.5, sh: 0.6, zone: 'rear' },
    w_fl: { n: L('الجنط الأمامي الأيسر', 'Front left wheel'), ty: 'wheel', rh: 0.3, sh: 0.2, zone: '' },
    w_fr: { n: L('الجنط الأمامي الأيمن', 'Front right wheel'), ty: 'wheel', rh: 0.3, sh: 0.2, zone: '' },
    w_rl: { n: L('الجنط الخلفي الأيسر', 'Rear left wheel'), ty: 'wheel', rh: 0.3, sh: 0.2, zone: '' },
    w_rr: { n: L('الجنط الخلفي الأيمن', 'Rear right wheel'), ty: 'wheel', rh: 0.3, sh: 0.2, zone: '' }
  };

  /* Names that change with the body style */
  var RENAME = {
    suv: { trunk: null, tailgate: L('الباب الخلفي (الشنطة)', 'Tailgate') },
    pickup: { trunk: L('صندوق الحوض (الأرضية)', 'Cargo bed floor'), tailgate: L('باب الحوض الخلفي', 'Bed tailgate'), q_l: L('جانب الحوض الأيسر', 'Left bed side'), q_r: L('جانب الحوض الأيمن', 'Right bed side'), rg: L('زجاج الغمارة الخلفي', 'Cab rear glass') },
    van: { door_rl: L('الجانب الأيسر الأوسط', 'Left middle side panel'), door_rr: L('الباب الجانبي المنزلق', 'Sliding side door'), tailgate: L('الأبواب الخلفية', 'Rear doors'), q_l: L('الجانب الخلفي الأيسر', 'Left rear side panel'), q_r: L('الجانب الخلفي الأيمن', 'Right rear side panel') }
  };

  function name(id) {
    var r = RENAME[state.body];
    if (r && r[id]) return t(r[id]);
    return t(PART_INFO[id].n);
  }

  /* ---------- Drawing (top view, front at the top, driver side on the left) ---------- */
  var GEO = {
    sedan: { ha: 230, wb: 290, rb: 424, rgb: 478, tb: 582, end: 626, fd: 358, rd: 478, wf: 108, wr: 500, trunk: 'trunk' },
    suv: { ha: 206, wb: 258, rb: 540, rgb: 568, tb: 604, end: 642, fd: 350, rd: 478, wf: 98, wr: 512, trunk: 'tailgate' },
    pickup: { ha: 216, wb: 268, rb: 366, rgb: 386, tb: 618, end: 652, fd: 330, rd: 386, wf: 98, wr: 520, trunk: 'trunk', bed: true },
    van: { ha: 128, wb: 186, rb: 610, rgb: 610, tb: 636, end: 668, fd: 296, rd: 452, wf: 80, wr: 534, trunk: 'tailgate', van: true }
  };

  function rr(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    return 'M' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + 'V' + (y + h - r) +
      'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - r) + ' ' + (y + h) + 'H' + (x + r) + 'Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - r) +
      'V' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Z';
  }

  function shapes(body) {
    var g = GEO[body], P = [];
    function add(id, d, cls) { P.push({ id: id, d: d, cls: cls || '' }); }
    var X0 = 80, X1 = 280, C0 = 114, C1 = 246;
    // front bumper
    add('fb', 'M80 72V56Q80 30 122 30H238Q280 30 280 56V72Z', 'bumper');
    add('hood', 'M118 76H242L246 ' + g.ha + 'H114Z');
    add('fender_l', rr(X0, 76, 30, g.ha - 76, 8));
    add('fender_r', rr(X1 - 30, 76, 30, g.ha - 76, 8));
    add('ws', 'M114 ' + (g.ha + 4) + 'H246L236 ' + g.wb + 'H124Z', 'glass');
    add('roof', rr(124, g.wb + 4, 112, g.rb - g.wb - 4, 10));
    if (g.rgb > g.rb) add('rg', 'M124 ' + (g.rb + 4) + 'H236L246 ' + g.rgb + 'H114Z', 'glass');
    add('door_fl', rr(X0, g.ha + 4, 30, g.fd - g.ha - 4, 6));
    add('door_fr', rr(X1 - 30, g.ha + 4, 30, g.fd - g.ha - 4, 6));
    add('door_rl', rr(X0, g.fd + 4, 30, g.rd - g.fd - 4, 6));
    add('door_rr', rr(X1 - 30, g.fd + 4, 30, g.rd - g.fd - 4, 6));
    add('q_l', rr(X0, g.rd + 4, 30, g.tb - g.rd - 4, 8));
    add('q_r', rr(X1 - 30, g.rd + 4, 30, g.tb - g.rd - 4, 8));
    if (g.bed) {
      add('trunk', rr(C0 + 6, g.rgb + 6, C1 - C0 - 12, g.tb - g.rgb - 40, 4), 'bed');
      add('tailgate', rr(C0, g.tb - 28, C1 - C0, 26, 4));
    } else if (body === 'sedan') {
      add('trunk', rr(C0, g.rgb + 4, C1 - C0, g.tb - g.rgb - 4, 10));
    } else {
      add('tailgate', rr(C0, (g.van ? g.rb : g.rgb) + 4, C1 - C0, g.tb - (g.van ? g.rb : g.rgb) - 4, 6));
    }
    add('rb', 'M80 ' + (g.tb + 4) + 'H280V' + (g.end - 24) + 'Q280 ' + g.end + ' 238 ' + g.end + 'H122Q80 ' + g.end + ' 80 ' + (g.end - 24) + 'Z', 'bumper');
    // on top: lights, grille, mirrors, wheels
    add('grille', rr(146, 40, 68, 22, 7), 'grille');
    add('hl_l', rr(88, 62, 46, 20, 7), 'light');
    add('hl_r', rr(226, 62, 46, 20, 7), 'light');
    add('tl_l', rr(88, g.tb - 16, 38, 16, 5), 'light tail');
    add('tl_r', rr(234, g.tb - 16, 38, 16, 5), 'light tail');
    add('mir_l', rr(56, g.ha + 14, 22, 18, 6), 'mirror');
    add('mir_r', rr(282, g.ha + 14, 22, 18, 6), 'mirror');
    add('w_fl', rr(62, g.wf, 16, 62, 6), 'wheel');
    add('w_fr', rr(282, g.wf, 16, 62, 6), 'wheel');
    add('w_rl', rr(62, g.wr, 16, 62, 6), 'wheel');
    add('w_rr', rr(282, g.wr, 16, 62, 6), 'wheel');
    return { parts: P, end: g.end };
  }

  /* ---------- State + UI ---------- */
  var state = { body: 'sedan', car: null, sel: {}, active: null };
  var svgBox = root.querySelector('[data-svg]');
  var editor = root.querySelector('[data-editor]');
  var list = root.querySelector('[data-list]');
  var hover = root.querySelector('[data-hover]');
  var plan = root.querySelector('[data-plan]');
  var bodyChips = root.querySelectorAll('[data-body] button');

  function drawCar() {
    var sh = shapes(state.body);
    var valid = {};
    sh.parts.forEach(function (p) { valid[p.id] = 1; });
    Object.keys(state.sel).forEach(function (k) { if (!valid[k]) delete state.sel[k]; });
    if (state.active && !valid[state.active]) state.active = null;
    var H = sh.end + 30;
    svgBox.innerHTML =
      '<svg viewBox="30 0 300 ' + H + '" class="body-svg" role="group" aria-label="' + t(L('مخطط السيارة من الأعلى', 'Top view of the car')) + '">' +
      '<defs><pattern id="bedLines" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 5H10" stroke="rgba(160,190,220,.15)"/></pattern></defs>' +
      '<rect x="76" y="26" width="208" height="' + (sh.end - 22) + '" rx="40" class="body-base"/>' +
      sh.parts.map(function (p) {
        var a = state.sel[p.id];
        var fill = a ? ACTIONS[a].c : '';
        return '<path class="bp ' + p.cls + (a ? ' sel' : '') + (state.active === p.id ? ' active' : '') + '" data-id="' + p.id + '" d="' + p.d + '"' +
          (a ? ' style="--sel:' + fill + '"' : '') + ' tabindex="0" role="button" aria-pressed="' + (a ? 'true' : 'false') + '" aria-label="' + name(p.id) + '"><title>' + name(p.id) + '</title></path>';
      }).join('') +
      '<text x="180" y="18" class="svg-cap">' + t(L('▲ الأمام', '▲ FRONT')) + '</text>' +
      '<text x="44" y="' + (H / 2) + '" class="svg-cap side" transform="rotate(-90 44 ' + (H / 2) + ')">' + t(L('الجهة اليسرى (السائق)', 'LEFT (driver side)')) + '</text>' +
      '<text x="316" y="' + (H / 2) + '" class="svg-cap side" transform="rotate(90 316 ' + (H / 2) + ')">' + t(L('الجهة اليمنى', 'RIGHT')) + '</text>' +
      '</svg>';
  }

  function renderEditor() {
    if (!state.active) {
      editor.innerHTML = '<div class="be-empty"><b>' + t(L('اضغط على أي قطعة في السيارة', 'Click any piece of the car')) + '</b><span>' +
        t(L('الكبوت، كل باب على حدة، الصدامات، الشمعات، الرفارف، المرايات، الزجاج والجنوط.', 'Hood, each door on its own, bumpers, lights, fenders, mirrors, glass and wheels.')) + '</span></div>';
      return;
    }
    var id = state.active, info = PART_INFO[id];
    var acts = TYPES[info.ty].slice();
    if (info.ty === 'head') acts = ['pol', 'rpl0'];
    var cur = state.sel[id];
    editor.innerHTML =
      '<div class="be-head"><span class="eyebrow">' + t(L('القطعة المختارة', 'Selected piece')) + '</span><h4>' + name(id) + '</h4></div>' +
      '<div class="be-acts">' + acts.map(function (a) {
        var A = ACTIONS[a];
        return '<button type="button" data-act="' + a + '" class="' + (cur === a ? 'on' : '') + '" style="--ac:' + A.c + '"><i></i><span><b>' + t(A.n) + '</b><small>' + t(A.d) + '</small></span><em>' + S.fmtMin(hoursFor(id, a) * 60) + '</em></button>';
      }).join('') + '</div>' +
      (cur ? '<button type="button" class="be-remove" data-remove>' + t(L('إزالة هذه القطعة من الطلب', 'Remove this piece')) + '</button>' : '');
  }

  function hoursFor(id, a) {
    var p = PART_INFO[id], sf = p.sf || 1;
    var h = p.sh || 0;
    if (a === 'pdr') h += 1.2 * sf;
    else if (a === 'rep') h += 2.5 * sf + 2.2 * sf;
    else if (a === 'brep') h += 2 * sf + 2 * sf;
    else if (a === 'pnt') h += 0.4 + 2 * sf;
    else if (a === 'rpl') h += p.rh + 2 * sf;
    else if (a === 'rpl0') h += p.rh;
    else if (a === 'pol') h = 0.75;
    else if (a === 'chip') h = 0.5;
    else if (a === 'rim') h += 2;
    return h;
  }

  function renderList() {
    var ids = Object.keys(state.sel);
    if (!ids.length) {
      list.innerHTML = '<p class="muted small">' + t(L('لم تختر أي قطعة بعد. يمكنك أيضاً اختيار جهة الحادث بسرعة من الأزرار أعلاه.', 'No pieces yet. You can also pick the impact side with the quick buttons above.')) + '</p>';
      return;
    }
    list.innerHTML = '<ul class="be-list">' + ids.map(function (id) {
      var a = state.sel[id];
      return '<li data-id="' + id + '" style="--ac:' + ACTIONS[a].c + '"><i></i><span><b>' + name(id) + '</b><small>' + t(ACTIONS[a].n) + '</small></span><em>' + S.fmtMin(hoursFor(id, a) * 60) + '</em></li>';
    }).join('') + '</ul>';
  }

  function buildSteps() {
    var ids = Object.keys(state.sel);
    if (!ids.length) return null;
    var strip = 0, metal = 0, prep = 0, booth = 0, painted = 0, parts = false, calib = false, align = false;
    ids.forEach(function (id) {
      var a = state.sel[id], p = PART_INFO[id], sf = p.sf || 1;
      if (a !== 'pol' && a !== 'chip') strip += p.sh || 0;
      if (a === 'pdr') metal += 1.2 * sf;
      if (a === 'rep') metal += 2.5 * sf;
      if (a === 'brep') metal += 2 * sf;
      if (a === 'rpl' || a === 'rpl0') { metal += p.rh; parts = true; }
      if (a === 'pol') metal += 0.75;
      if (a === 'chip') metal += 0.5;
      if (a === 'rim') metal += 2;
      if (ACTIONS[a].paint) { painted++; prep += 1.4 * sf; booth += 0.6 * sf; }
      if ((id === 'ws' && a === 'rpl0') || (id === 'fb' && (a === 'rpl' || a === 'brep'))) calib = true;
      if (/^w_/.test(id) && a === 'rpl0') align = true;
    });
    var m = function (h) { return Math.max(5, Math.round(h * 60 / 5) * 5); };
    var st = [];
    function add(ph, min, ar, en, extra) { var o = { ph: ph, min: min, ar: ar, en: en }; if (extra) for (var k in extra) o[k] = extra[k]; st.push(o); }
    add('rec', 20, 'استلام وتصوير الأضرار من كل الزوايا', 'Check-in and damage photos from every angle');
    add('dia', 30 + ids.length * 5, 'تقدير مفصل وفحص الأضرار المخفية وانتظار موافقتك', 'Detailed estimate, hidden-damage check and your approval');
    if (strip) add('dis', m(strip), 'فك الكسوات والشمعات والمقابض من القطع المختارة', 'Strip trims, lights and handles from the selected pieces');
    if (parts) add('wait', 960, 'طلب القطع الجديدة ووصولها', 'Order and receive the new parts', { wait: 1, note: L('يعتمد على التوفر، غالباً يوم إلى ثلاثة أيام', 'Depends on availability, usually one to three days') });
    if (metal) add('rep', m(metal), 'السمكرة: عدل الصاج، لحام البلاستيك، تركيب القطع', 'Body repair: straighten metal, weld plastic, fit new parts');
    if (painted) {
      add('pnt', m(prep), 'معجون وصنفرة وبرايمر', 'Filler, sanding and primer');
      add('pnt', m(1 + booth), 'مطابقة اللون بكود السيارة، دهان أساس وورنيش في الفرن', 'Colour-matched by paint code, base and clear coat in the booth', { note: L('قد ندمج اللون على القطع المجاورة لتطابق مثالي', 'We may blend into neighbouring panels for a perfect match') });
      add('wait', 180, 'تجفيف وتصليب الدهان', 'Bake and cure the paint', { wait: 1 });
    }
    if (strip) add('asm', m(strip * 0.9), 'إعادة تركيب الكسوات والشمعات والمقابض', 'Refit trims, lights and handles');
    if (calib) add('tst', 60, 'معايرة الكاميرا والحساسات (إن وجدت)', 'Camera and sensor calibration (if fitted)');
    if (align) add('tst', 45, 'ترصيص العجلات', 'Wheel alignment');
    add('tst', m(0.3 + painted * 0.4), 'تلميع وفحص الجودة تحت إضاءة الفحص', 'Polish and quality check under inspection lights');
    add('del', 20, 'غسيل وتسليم مع صور قبل وبعد', 'Wash and handover with before / after photos');
    return st;
  }

  function renderPlan() {
    var st = buildSteps();
    if (!st) {
      plan.innerHTML = '<div class="sim-empty">' + t(L('اختر القطع المتضررة لتظهر خطة العمل والوقت المتوقع.', 'Choose the damaged pieces to see the job plan and expected time.')) + '</div>';
      return;
    }
    plan.innerHTML = '<div class="sim-card wide"><div class="sim-card-h"><span class="eyebrow">' + t(L('خطة الإصلاح خطوة بخطوة', 'Repair plan, step by step')) + '</span><span class="draft-note">' + t(L('تقديري', 'Indicative')) + '</span></div><div data-tl></div></div>' +
      '<div class="sim-cta"><p>' + t(L('الأوقات تقديرية لتوضيح العمل. نرسل لك التقدير الدقيق بعد معاينة الصور أو السيارة، ولا نبدأ قبل موافقتك.', 'Times are indicative, to show how the job works. We send an exact estimate after seeing photos or the car, and start only after you approve.')) + '</p>' +
      '<a class="btn no-magnet" target="_blank" rel="noopener" data-wa><span>' + t(L('أرسل الطلب مع صور الضرر عبر واتساب', 'Send this with damage photos on WhatsApp')) + '</span> <span class="arr">↗</span></a></div>';
    var tl = S.timeline(plan.querySelector('[data-tl]'), st);
    var car = state.car ? (state.car.generic ? state.car.label : state.car.make.mar + ' ' + state.car.nar) : '';
    var msg = 'طلب تقدير سمكرة ودهان' + (car ? '\nالسيارة: ' + car : '') + '\nالقطع:\n' +
      Object.keys(state.sel).map(function (id) {
        var r = RENAME[state.body], nm = (r && r[id]) ? r[id].ar : PART_INFO[id].n.ar;
        return '- ' + nm + ': ' + ACTIONS[state.sel[id]].n.ar;
      }).join('\n') +
      '\n(من محاكي السمكرة في الموقع، وقت العمل التقديري ' + Math.round(tl.work / 60) + ' ساعة)\nسأرسل صور الضرر.';
    plan.querySelector('[data-wa]').href = R.whatsapp(msg);
  }

  function renderAll() {
    drawCar(); renderEditor(); renderList(); renderPlan();
    bodyChips.forEach(function (b) { b.classList.toggle('on', b.dataset.v === state.body); });
  }

  function choose(id) {
    state.active = id;
    drawCar(); renderEditor();
    if (window.matchMedia('(max-width: 900px)').matches) editor.scrollIntoView({ behavior: R.reduced ? 'auto' : 'smooth', block: 'nearest' });
  }

  svgBox.addEventListener('click', function (e) {
    var p = e.target.closest('.bp'); if (p) choose(p.dataset.id);
  });
  svgBox.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('bp')) { e.preventDefault(); choose(e.target.dataset.id); }
  });
  function showHover(e) {
    var p = e.target.closest && e.target.closest('.bp');
    hover.textContent = p ? name(p.dataset.id) + (state.sel[p.dataset.id] ? ' · ' + t(ACTIONS[state.sel[p.dataset.id]].n) : '') : t(L('مرّر أو اضغط على قطعة', 'Hover or tap a piece'));
  }
  svgBox.addEventListener('pointerover', showHover);
  svgBox.addEventListener('focusin', showHover);

  editor.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (b) { state.sel[state.active] = b.dataset.act; renderAll(); return; }
    if (e.target.closest('[data-remove]')) { delete state.sel[state.active]; renderAll(); }
  });
  list.addEventListener('click', function (e) {
    var li = e.target.closest('li[data-id]'); if (li) choose(li.dataset.id);
  });
  bodyChips.forEach(function (b) {
    b.addEventListener('click', function () { state.body = b.dataset.v; renderAll(); });
  });

  var PRESETS = {
    front: { fb: 'rpl', hood: 'rep', hl_l: 'rpl0', hl_r: 'rpl0', grille: 'rpl0', fender_l: 'rep', fender_r: 'rep' },
    rear: { rb: 'rpl', trunk: 'rep', tailgate: 'rep', tl_l: 'rpl0', tl_r: 'rpl0' },
    left: { fender_l: 'rep', door_fl: 'rep', door_rl: 'rpl', q_l: 'rep', mir_l: 'rpl0' },
    right: { fender_r: 'rep', door_fr: 'rep', door_rr: 'rpl', q_r: 'rep', mir_r: 'rpl0' },
    scratch: { door_fl: 'pnt', door_rl: 'pnt', fb: 'pnt' }
  };
  root.querySelectorAll('[data-preset]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.preset;
      if (k === 'clear') { state.sel = {}; state.active = null; renderAll(); return; }
      var pr = PRESETS[k];
      var valid = {}; shapes(state.body).parts.forEach(function (p) { valid[p.id] = 1; });
      Object.keys(pr).forEach(function (id) { if (valid[id]) state.sel[id] = pr[id]; });
      state.active = null;
      renderAll();
    });
  });

  var picker = S.carPicker(root.querySelector('[data-car]'), function (car) {
    state.car = car;
    if (car && !car.generic) state.body = car.body;
    renderAll();
  });

  renderAll();
  hover.textContent = t(L('مرّر أو اضغط على قطعة', 'Hover or tap a piece'));
  R.onLang(function () { picker.relabel(); state.car = picker.current(); renderAll(); hover.textContent = t(L('مرّر أو اضغط على قطعة', 'Hover or tap a piece')); });
})();
