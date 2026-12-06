/* Nuqati "control room" — a playable demo of fleet monitoring.
   Everything here is simulated demo data, drawn on a stylised map (not real streets).
   Usage: <div class="ctrl" data-control-room></div> */
(function () {
  'use strict';
  var R = window.Riadah || { t: function (a) { return a; }, onLang: function () {}, reduced: false };

  var DRIVERS = [
    { ar: 'أحمد', en: 'Ahmed', plate: '1427 ر ي د' },
    { ar: 'فهد', en: 'Fahad', plate: '3381 ط ل ب' },
    { ar: 'سلمان', en: 'Salman', plate: '9056 ك م ن' },
    { ar: 'خالد', en: 'Khalid', plate: '2714 س ع د' },
    { ar: 'ماجد', en: 'Majed', plate: '6630 ح ر ف' },
    { ar: 'يوسف', en: 'Yousef', plate: '4419 ب ن ي' },
    { ar: 'عبدالله', en: 'Abdullah', plate: '7802 ا ل ق' },
    { ar: 'نواف', en: 'Nawaf', plate: '5148 و ج ه' }
  ];

  var EVENTS = [
    { key: 'brake', ar: 'فرملة مفاجئة', en: 'Harsh braking', delta: -2, color: '#ffb547', w: 3 },
    { key: 'speed', ar: 'تجاوز السرعة', en: 'Speeding', delta: -3, color: '#ff5d5d', w: 2 },
    { key: 'corner', ar: 'انعطاف حاد', en: 'Sharp cornering', delta: -1, color: '#ffb547', w: 2 },
    { key: 'smooth', ar: 'رحلة سلسة مكتملة', en: 'Smooth trip completed', delta: 1, color: '#c7e44a', w: 4 },
    { key: 'service', ar: 'موعد صيانة قريب', en: 'Service due soon', delta: 0, color: '#5ee0ff', w: 1 }
  ];

  function scoreColor(s) { return s >= 85 ? '#c7e44a' : s >= 72 ? '#ffb547' : '#ff5d5d'; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) {
    var total = arr.reduce(function (s, e) { return s + (e.w || 1); }, 0);
    var r = Math.random() * total;
    for (var i = 0; i < arr.length; i++) { r -= arr[i].w || 1; if (r <= 0) return arr[i]; }
    return arr[0];
  }

  function ControlRoom(root) {
    this.root = root;
    this.build();
    this.makeCity();
    this.makeFleet();
    this.kpi = { trips: 118, alerts: 3 };
    this.selected = null;
    this.running = false;
    this.last = 0;
    this.nextEvent = 1200;
    this.bind();
    this.resize();
    this.renderSide();
    var self = this;
    R.onLang(function () { self.renderSide(); self.renderCard(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        en.forEach(function (e) { e.isIntersecting ? self.start() : self.stop(); });
      }, { threshold: 0.05 }).observe(root);
    } else { this.start(); }
  }

  ControlRoom.prototype.build = function () {
    this.root.innerHTML =
      '<div class="ctrl-top"><div class="ctrl-title"><span data-en="Nuqati · Fleet control room">نقاطي · غرفة متابعة الأسطول</span><span class="live" data-en="LIVE">مباشر</span></div>' +
      '<span class="demo-tag" data-en="Interactive demo · sample data">عرض تفاعلي · بيانات تجريبية</span></div>' +
      '<div class="ctrl-kpis">' +
      '<div><small data-en="Active vehicles">مركبات نشطة</small><b data-k="active">0</b></div>' +
      '<div><small data-en="Fleet average score">متوسط نقاط الأسطول</small><b data-k="avg">0</b></div>' +
      '<div><small data-en="Trips today">رحلات اليوم</small><b data-k="trips">0</b></div>' +
      '<div><small data-en="Open alerts">تنبيهات مفتوحة</small><b class="warn" data-k="alerts">0</b></div></div>' +
      '<div class="ctrl-body"><div class="ctrl-map"><div class="wm" aria-hidden="true"></div><canvas aria-label="Fleet map demo" role="img"></canvas>' +
      '<div class="driver-card" aria-live="polite"></div>' +
      '<div class="map-hint" data-en="Live and historical tracking · tap any vehicle">تتبع مباشر وتاريخي · اضغط على أي مركبة</div></div>' +
      '<div class="ctrl-side"><div class="ctrl-panel"><h4><span data-en="Driver leaderboard">ترتيب السائقين</span><span data-en="Score">النقاط</span></h4><div class="leader"></div></div>' +
      '<div><div class="ctrl-panel" style="border:0;padding-bottom:0"><h4><span data-en="Live events">الأحداث المباشرة</span></h4></div><div class="feed"></div></div></div></div>';
    // translate the freshly built nodes
    var lang = R.lang;
    this.root.querySelectorAll('[data-en]').forEach(function (el) {
      el.dataset.ar = el.innerHTML;
      if (lang === 'en') el.innerHTML = el.dataset.en;
    });
    this.canvas = this.root.querySelector('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.card = this.root.querySelector('.driver-card');
    this.leader = this.root.querySelector('.leader');
    this.feed = this.root.querySelector('.feed');
  };

  /* A stylised city: a road grid with a coastline on one side */
  ControlRoom.prototype.makeCity = function () {
    var cols = 9, rows = 6, nodes = [], edges = {};
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        nodes.push({ id: r * cols + c, gx: (c + 0.5) / cols + rand(-0.018, 0.018), gy: (r + 0.6) / (rows + 0.2) + rand(-0.02, 0.02), c: c, r: r });
      }
    }
    function link(a, b) { (edges[a] = edges[a] || []).push(b); (edges[b] = edges[b] || []).push(a); }
    nodes.forEach(function (n) {
      if (n.c < cols - 1 && Math.random() > 0.08) link(n.id, n.id + 1);
      if (n.r < rows - 1 && Math.random() > 0.12) link(n.id, n.id + cols);
      if (n.c < cols - 1 && n.r < rows - 1 && Math.random() > 0.9) link(n.id, n.id + cols + 1);
    });
    // make sure every node has a connection
    nodes.forEach(function (n) {
      if (!edges[n.id] || !edges[n.id].length) link(n.id, n.c < cols - 1 ? n.id + 1 : n.id - 1);
    });
    this.nodes = nodes;
    this.edges = edges;
    this.cols = cols;
    this.workshop = nodes[2 * cols + 2];
  };

  ControlRoom.prototype.makeFleet = function () {
    var self = this;
    var scores = [94, 91, 88, 86, 81, 77, 73, 68];
    this.fleet = DRIVERS.map(function (d, i) {
      var start = self.nodes[Math.floor(Math.random() * self.nodes.length)];
      var v = {
        i: i, d: d, score: scores[i], from: start, to: null, t: 0,
        speed: rand(0.22, 0.38), trips: Math.round(rand(8, 22)), km: Math.round(rand(180, 640)),
        brakes: Math.round(rand(0, 6)), speeding: Math.round(rand(0, 4)), nextService: Math.round(rand(3, 80)) * 50, trail: [], route: null, status: 'drive'
      };
      v.to = self.nextNode(v);
      return v;
    });
  };

  ControlRoom.prototype.nextNode = function (v) {
    if (v.route && v.route.length) return v.route.shift();
    var opts = this.edges[v.from.id].filter(function (id) { return !v.prev || id !== v.prev.id; });
    if (!opts.length) opts = this.edges[v.from.id];
    return this.nodes[opts[Math.floor(Math.random() * opts.length)]];
  };

  ControlRoom.prototype.routeTo = function (v, target) {
    var prev = {}, q = [v.to.id], seen = {};
    seen[v.to.id] = true;
    while (q.length) {
      var cur = q.shift();
      if (cur === target.id) break;
      (this.edges[cur] || []).forEach(function (n) { if (!seen[n]) { seen[n] = true; prev[n] = cur; q.push(n); } });
    }
    var path = [], at = target.id;
    while (at !== undefined && at !== v.to.id) { path.unshift(this.nodes[at]); at = prev[at]; }
    v.route = path;
  };

  ControlRoom.prototype.resize = function () {
    var r = this.canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = r.width; this.h = r.height;
    this.canvas.width = r.width * dpr; this.canvas.height = r.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.draw();
  };

  ControlRoom.prototype.px = function (n) {
    // the coast takes the last ~12% of the width
    var usable = this.w * 0.86;
    return { x: 16 + n.gx * (usable - 16), y: n.gy * this.h };
  };

  ControlRoom.prototype.pos = function (v) {
    var a = this.px(v.from), b = this.px(v.to);
    return { x: a.x + (b.x - a.x) * v.t, y: a.y + (b.y - a.y) * v.t };
  };

  ControlRoom.prototype.bind = function () {
    var self = this;
    window.addEventListener('resize', function () { self.resize(); });
    this.canvas.addEventListener('click', function (e) {
      var r = self.canvas.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top, best = null, bd = 28;
      self.fleet.forEach(function (v) {
        var p = self.pos(v), d = Math.hypot(p.x - x, p.y - y);
        if (d < bd) { bd = d; best = v; }
      });
      self.select(best);
    });
    this.leader.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) self.select(self.fleet[+b.dataset.i]);
    });
    this.card.addEventListener('click', function (e) {
      if (e.target.closest('.close')) self.select(null);
      if (e.target.closest('[data-send]') && self.selected) {
        var v = self.selected;
        v.status = 'toShop';
        self.routeTo(v, self.workshop);
        self.log(v, { ar: 'توجيه إلى ورشة الريادة', en: 'Routed to Al-Riadah workshop', color: '#5ee0ff' });
        self.renderCard();
      }
    });
  };

  ControlRoom.prototype.select = function (v) {
    this.selected = v;
    this.renderSide();
    this.renderCard();
    this.draw();
  };

  ControlRoom.prototype.renderCard = function () {
    var v = this.selected, t = R.t;
    if (!v) { this.card.classList.remove('on'); return; }
    var c = scoreColor(v.score), circ = 2 * Math.PI * 27;
    var status = v.status === 'toShop' ? t('في الطريق إلى الورشة', 'On the way to the workshop')
      : v.status === 'shop' ? t('داخل الورشة للصيانة', 'In the workshop for service')
      : t('في رحلة', 'On a trip');
    this.card.innerHTML =
      '<button class="close" aria-label="' + t('إغلاق', 'Close') + '">×</button>' +
      '<header><div><b style="font-size:18px">' + t(v.d.ar, v.d.en) + '</b><br><small class="muted" dir="ltr">' + v.d.plate + '</small><br><small style="color:' + c + '">● ' + status + '</small></div>' +
      '<svg class="ring" viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" stroke="rgba(255,255,255,.1)"/>' +
      '<circle cx="32" cy="32" r="27" stroke="' + c + '" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + (circ * (1 - v.score / 100)) + '" transform="rotate(-90 32 32)"/>' +
      '<text x="32" y="39" text-anchor="middle">' + v.score + '</text></svg></header>' +
      '<dl><div><dt>' + t('رحلات هذا الأسبوع', 'Trips this week') + '</dt><dd>' + v.trips + '</dd></div>' +
      '<div><dt>' + t('المسافة', 'Distance') + '</dt><dd>' + v.km + ' km</dd></div>' +
      '<div><dt>' + t('فرملة مفاجئة', 'Harsh braking') + '</dt><dd>' + v.brakes + '</dd></div>' +
      '<div><dt>' + t('تجاوز السرعة', 'Speeding') + '</dt><dd>' + v.speeding + '</dd></div>' +
      '<div><dt>' + t('الصيانة القادمة بعد', 'Next service in') + '</dt><dd style="color:' + (v.nextService < 800 ? '#ffb547' : 'inherit') + '">' + v.nextService.toLocaleString('en-US') + ' km</dd></div>' +
      '<div><dt>' + t('تسليم المركبة', 'Vehicle handover') + '</dt><dd>' + t('موثق ✓', 'Signed ✓') + '</dd></div></dl>' +
      (v.status === 'drive'
        ? '<button class="btn btn-sm no-magnet" data-send>' + t('أرسلها إلى الورشة', 'Send to the workshop') + ' <span class="arr">↗</span></button>'
        : '<a class="btn btn-sm btn-ghost no-magnet" href="platform.html">' + t('تابعها في منصة الصيانة', 'Track it in the maintenance platform') + '</a>');
    this.card.classList.add('on');
  };

  ControlRoom.prototype.renderSide = function () {
    var self = this, t = R.t;
    var sorted = this.fleet.slice().sort(function (a, b) { return b.score - a.score; });
    this.leader.innerHTML = sorted.map(function (v, k) {
      return '<button data-i="' + v.i + '"' + (v === self.selected ? ' class="sel"' : '') + '><span class="rk">' + (k + 1) + '</span>' +
        '<span>' + t(v.d.ar, v.d.en) + '</span>' +
        '<span class="bar" style="width:60px"><i style="width:' + v.score + '%;background:' + scoreColor(v.score) + '"></i></span>' +
        '<span class="sc" style="color:' + scoreColor(v.score) + '">' + v.score + '</span></button>';
    }).join('');
    var avg = Math.round(this.fleet.reduce(function (s, v) { return s + v.score; }, 0) / this.fleet.length);
    var set = function (k, val) { var el = self.root.querySelector('[data-k="' + k + '"]'); if (el) el.textContent = val; };
    set('active', this.fleet.filter(function (v) { return v.status !== 'shop'; }).length + '/' + this.fleet.length);
    set('avg', avg);
    set('trips', this.kpi.trips);
    set('alerts', this.kpi.alerts);
  };

  ControlRoom.prototype.log = function (v, ev) {
    var t = R.t;
    var now = new Date();
    var time = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2) + ':' + ('0' + now.getSeconds()).slice(-2);
    var row = document.createElement('div');
    row.innerHTML = '<i style="background:' + ev.color + '"></i><span><b>' + t(v.d.ar, v.d.en) + '</b> · ' + t(ev.ar, ev.en) + '</span><time>' + time + '</time>';
    this.feed.insertBefore(row, this.feed.firstChild);
    while (this.feed.children.length > 7) this.feed.removeChild(this.feed.lastChild);
    v.flash = { color: ev.color, until: performance.now() + 1400 };
  };

  ControlRoom.prototype.randomEvent = function () {
    var cands = this.fleet.filter(function (v) { return v.status === 'drive'; });
    if (!cands.length) return;
    var v = cands[Math.floor(Math.random() * cands.length)];
    var ev = pick(EVENTS);
    v.score = Math.max(40, Math.min(100, v.score + ev.delta));
    if (ev.key === 'brake') { v.brakes++; this.kpi.alerts++; }
    if (ev.key === 'speed') { v.speeding++; this.kpi.alerts++; }
    if (ev.key === 'smooth') { v.trips++; this.kpi.trips++; v.km += Math.round(rand(6, 30)); }
    if (ev.key === 'service') { this.kpi.alerts++; v.nextService = Math.min(v.nextService, 500); }
    if (this.kpi.alerts > 9) this.kpi.alerts -= 3;
    this.log(v, ev);
    this.renderSide();
    if (v === this.selected) this.renderCard();
  };

  ControlRoom.prototype.step = function (dt) {
    var self = this;
    this.fleet.forEach(function (v) {
      if (v.status === 'shop') {
        v.shopTime -= dt;
        if (v.shopTime <= 0) {
          v.status = 'drive';
          v.score = Math.min(100, v.score + 2);
          v.nextService = 5000;
          self.log(v, { ar: 'خرجت من الورشة جاهزة', en: 'Left the workshop, ready to go', color: '#c7e44a' });
          self.renderSide();
          if (v === self.selected) self.renderCard();
        }
        return;
      }
      var a = self.px(v.from), b = self.px(v.to);
      var len = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
      v.t += (v.speed * 120 * dt) / len * (v.status === 'toShop' ? 1.5 : 1);
      if (v.t >= 1) {
        v.prev = v.from; v.from = v.to; v.t = 0;
        if (v.status === 'toShop' && v.from === self.workshop) {
          v.status = 'shop'; v.shopTime = 6; v.route = null; v.to = self.nextNode(v);
          self.log(v, { ar: 'وصلت إلى الورشة', en: 'Arrived at the workshop', color: '#5ee0ff' });
          self.renderSide();
          if (v === self.selected) self.renderCard();
          return;
        }
        v.to = self.nextNode(v);
      }
      var p = self.pos(v);
      v.trail.push(p);
      if (v.trail.length > 26) v.trail.shift();
    });
  };

  ControlRoom.prototype.draw = function () {
    var ctx = this.ctx, w = this.w, h = this.h, self = this;
    if (!w) return;
    ctx.clearRect(0, 0, w, h);

    // sea + coastline
    var coast = w * 0.88;
    ctx.fillStyle = 'rgba(94,224,255,.045)';
    ctx.beginPath();
    ctx.moveTo(coast, 0);
    for (var y = 0; y <= h; y += 20) ctx.lineTo(coast + Math.sin(y / 60) * 10 + (y / h) * 16, y);
    ctx.lineTo(w, h); ctx.lineTo(w, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(94,224,255,.25)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = 'rgba(94,224,255,.35)';
    ctx.font = '600 10px DM Sans, sans-serif';
    ctx.save(); ctx.translate(w - 18, h / 2); ctx.rotate(Math.PI / 2); ctx.textAlign = 'center';
    ctx.fillText('ARABIAN GULF', 0, 0); ctx.restore();

    // blocks grid glow
    ctx.fillStyle = 'rgba(255,255,255,.015)';
    for (var gx = 0; gx < coast; gx += 34) for (var gy = 0; gy < h; gy += 34) ctx.fillRect(gx + 1, gy + 1, 1, 1);

    // roads
    ctx.lineCap = 'round';
    Object.keys(this.edges).forEach(function (id) {
      var a = self.px(self.nodes[id]);
      self.edges[id].forEach(function (nid) {
        if (+nid < +id) return;
        var b = self.px(self.nodes[nid]);
        ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1; ctx.setLineDash([4, 8]);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.setLineDash([]);
      });
    });

    // workshop pin
    var ws = this.px(this.workshop);
    var pulse = (performance.now() / 1000) % 2 / 2;
    ctx.strokeStyle = 'rgba(94,224,255,' + (0.5 - pulse * 0.5) + ')'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(ws.x, ws.y, 10 + pulse * 22, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#5ee0ff';
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(ws.x - 9, ws.y - 9, 18, 18, 5) : ctx.rect(ws.x - 9, ws.y - 9, 18, 18); ctx.fill();
    ctx.fillStyle = '#05080b'; ctx.font = '700 10px DM Sans, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('R', ws.x, ws.y + 0.5);
    ctx.fillStyle = 'rgba(94,224,255,.9)'; ctx.font = '600 12px IBM Plex Sans Arabic, DM Sans, sans-serif';
    ctx.fillText(R.t('ورشة الريادة', 'Al-Riadah workshop'), ws.x, ws.y + 24);

    // vehicles
    var now = performance.now();
    this.fleet.forEach(function (v) {
      if (v.status === 'shop') return;
      var p = self.pos(v), col = scoreColor(v.score), sel = v === self.selected;
      if (v.trail.length > 1) {
        for (var i = 1; i < v.trail.length; i++) {
          ctx.strokeStyle = col; ctx.globalAlpha = (i / v.trail.length) * (sel ? 0.8 : 0.35); ctx.lineWidth = sel ? 3 : 2;
          ctx.beginPath(); ctx.moveTo(v.trail[i - 1].x, v.trail[i - 1].y); ctx.lineTo(v.trail[i].x, v.trail[i].y); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      if (v.flash && v.flash.until > now) {
        var k = 1 - (v.flash.until - now) / 1400;
        ctx.strokeStyle = v.flash.color; ctx.globalAlpha = 1 - k; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(p.x, p.y, 8 + k * 26, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
      }
      ctx.shadowColor = col; ctx.shadowBlur = sel ? 22 : 12;
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(p.x, p.y, sel ? 8 : 6, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      if (sel) {
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(p.x, p.y, 13, 0, Math.PI * 2); ctx.stroke();
      }
      if (sel || v.status === 'toShop') {
        ctx.fillStyle = 'rgba(8,11,16,.85)';
        var label = R.t(v.d.ar, v.d.en) + ' · ' + v.score;
        ctx.font = '600 12px IBM Plex Sans Arabic, DM Sans, sans-serif';
        var tw = ctx.measureText(label).width + 16;
        ctx.fillRect(p.x - tw / 2, p.y - 36, tw, 20);
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(label, p.x, p.y - 26);
      }
    });
  };

  ControlRoom.prototype.loop = function (ts) {
    if (!this.running) return;
    var dt = this.last ? Math.min((ts - this.last) / 1000, 0.05) : 0;
    this.last = ts;
    this.step(dt);
    this.nextEvent -= dt * 1000;
    if (this.nextEvent <= 0) { this.randomEvent(); this.nextEvent = rand(1600, 3200); }
    this.draw();
    var self = this;
    requestAnimationFrame(function (t) { self.loop(t); });
  };

  ControlRoom.prototype.start = function () {
    if (this.running) return;
    this.running = true; this.last = 0;
    if (R.reduced) { this.step(0); this.draw(); this.running = false; return; }
    var self = this;
    requestAnimationFrame(function (t) { self.loop(t); });
  };
  ControlRoom.prototype.stop = function () { this.running = false; };

  document.querySelectorAll('[data-control-room]').forEach(function (el) { new ControlRoom(el); });
})();
