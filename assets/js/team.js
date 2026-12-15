/* Our team.
   To add a person: put their photo in assets/img/team/ (portrait, about 600x800)
   and copy one of the blocks below. Every field has Arabic and English.
   "rank" sets the order (1 first). "id" is what reviews.js uses to link a review to a person. */
var TEAM = [
  {
    id: 'ahmed',
    name: 'Ahmed',
    photo: 'assets/img/team/ahmed.jpg',
    role: { ar: 'مدير الورشة', en: 'Workshop manager' },
    note: { ar: 'يتابع كل سيارة من الاستلام إلى التسليم', en: 'Oversees every car from check-in to handover' },
    skills: [
      { ar: 'إدارة الورشة', en: 'Workshop management' }, { ar: 'خدمة العملاء', en: 'Customer care' },
      { ar: 'عقود الأساطيل', en: 'Fleet accounts' }, { ar: 'ضبط الجودة', en: 'Quality control' }
    ],
    rank: 1
  },
  {
    id: 'nazir',
    name: 'Nazir Saria',
    photo: 'assets/img/team/nazir-saria.jpg',
    role: { ar: 'المشرف الفني', en: 'Technical supervisor' },
    note: { ar: 'أكثر من 16 عاماً من الخبرة', en: '16+ years of experience' },
    skills: [
      { ar: 'ميكانيك', en: 'Mechanical' }, { ar: 'كهرباء', en: 'Electrical' },
      { ar: 'تكييف', en: 'A/C' }, { ar: 'برمجة', en: 'Programming' }, { ar: 'سمكرة وبوية', en: 'Body & paint' }
    ],
    rank: 2
  },
  {
    id: 'asad',
    name: 'Asad',
    photo: 'assets/img/team/asad.jpg',
    role: { ar: 'فني كهرباء وتكييف', en: 'Electrical & A/C technician' },
    note: { ar: 'خبرة متخصصة لأداء يتفوق', en: 'Specialist expertise' },
    skills: [
      { ar: 'كهرباء السيارات', en: 'Auto electrics' }, { ar: 'فحص وبرمجة الأعطال', en: 'Fault scanning & coding' },
      { ar: 'صيانة المكيف', en: 'A/C service' }, { ar: 'شحن فريون', en: 'Refrigerant recharge' }
    ]
  },
  {
    id: 'shabir',
    name: 'Shabir',
    photo: 'assets/img/team/shabir.jpg',
    role: { ar: 'فني صيانة', en: 'Maintenance technician' },
    note: { ar: 'خبرة. احترافية. ثقة تدوم', en: 'Experience. Professionalism. Trust.' },
    skills: [
      { ar: 'ميكانيك', en: 'Mechanical' }, { ar: 'كهرباء', en: 'Electrical' }, { ar: 'تكييف', en: 'A/C' }
    ]
  }
];

(function () {
  'use strict';
  var R = window.Riadah;
  var boxes = document.querySelectorAll('[data-team]');
  if (!boxes.length) return;

  var RV = window.RIADAH_REVIEWS || {};
  var REVIEWS = RV.REVIEWS || [];
  function mentions(id) { return REVIEWS.filter(function (r) { return (r.tech || []).indexOf(id) > -1; }).length; }

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function render() {
    var l = R.lang;
    var people = TEAM.slice().sort(function (a, b) { return (a.rank || 99) - (b.rank || 99); });
    var html = people.map(function (p, i) {
      return '<article class="member reveal in" style="--d:' + (i * 0.08) + 's" tabindex="0">' +
        '<img src="' + esc(p.photo) + '" alt="' + esc(p.name + ' - ' + p.role[l]) + '" loading="lazy">' +
        '<div class="info"><span class="role">' + esc(p.role[l]) + '</span>' +
        '<h3>' + esc(p.name) + '</h3><div class="exp">' + esc(p.note[l]) + '</div>' +
        '<div class="skills">' + p.skills.map(function (s) { return '<span>' + esc(s[l]) + '</span>'; }).join('') + '</div>' +
        (mentions(p.id) ? '<a class="m-reviews" href="#reviews-album" data-album-pick="' + p.id + '">★ ' + mentions(p.id) + ' ' + R.t('تقييم يذكره بالاسم', mentions(p.id) === 1 ? 'review names him' : 'reviews name him') + '</a>' : '') +
        '</div>' +
        '<i class="bar-accent"></i></article>';
    }).join('');
    boxes.forEach(function (b) { b.innerHTML = html; });
  }
  R.onLang(render);
  render();

  /* ---------- Reviews album: every real Google review, filterable by the team member it names ---------- */
  var album = document.querySelector('[data-review-album]');
  if (!album) return;
  var pick = 'all';
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
  function stars(n) { var s = ''; for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= Math.round(n) ? 'on' : '') + '">' + STAR + '</i>'; return '<span class="stars">' + s + '</span>'; }
  function person(id) { for (var i = 0; i < TEAM.length; i++) if (TEAM[i].id === id) return TEAM[i]; return null; }
  var ordered = TEAM.slice().sort(function (a, b) { return (a.rank || 99) - (b.rank || 99); });

  function renderAlbum() {
    var t = R.t, l = R.lang;
    var url = RV.REVIEW_URL || '#';
    var G = RV.GOOGLE || {};
    if (!REVIEWS.length) {
      // No real reviews yet: invite customers to write one and name their technician
      album.innerHTML = '<div class="ra-invite reveal in">' +
        '<div class="ra-faces">' + ordered.map(function (p) { return '<img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy">'; }).join('') + '</div>' +
        '<div><b>' + t('خدمك أحد فريقنا؟ اذكره بالاسم في تقييمك', 'Did one of our team look after you? Name them in your review') + '</b>' +
        '<p>' + t('كل تقييم على Google يذكر اسم الفني سيظهر هنا تحت اسمه، في ألبوم تقييمات الورشة.', 'Every Google review that names a technician will appear here under their name, in the workshop reviews album.') + '</p></div>' +
        '<a class="btn" href="' + esc(url) + '" target="_blank" rel="noopener">' + t('اكتب تقييمك على Google', 'Write your Google review') + ' <span class="arr">↗</span></a></div>';
      return;
    }
    var chips = '<button type="button" data-album-pick="all" class="' + (pick === 'all' ? 'on' : '') + '">' + t('الكل', 'All') + ' <small>' + REVIEWS.length + '</small></button>' +
      ordered.map(function (p) {
        var n = mentions(p.id);
        return '<button type="button" data-album-pick="' + p.id + '" class="' + (pick === p.id ? 'on' : '') + '"' + (n ? '' : ' disabled') + '><img src="' + esc(p.photo) + '" alt="">' + esc(p.name) + ' <small>' + n + '</small></button>';
      }).join('');
    var list = REVIEWS.filter(function (r) { return pick === 'all' || (r.tech || []).indexOf(pick) > -1; });
    var cards = list.map(function (r, i) {
      var tags = (r.tech || []).map(person).filter(Boolean).map(function (p) {
        return '<span class="ra-tag"><img src="' + esc(p.photo) + '" alt="">' + esc(p.name) + ' · ' + esc(p.role[l]) + '</span>';
      }).join('');
      return '<figure class="ra-card" style="--i:' + i + '">' + stars(r.stars || 5) +
        '<blockquote dir="auto">' + esc(r.text) + '</blockquote>' +
        '<figcaption><span class="rv-av">' + esc(r.name.charAt(0)) + '</span><span><b>' + esc(r.name) + '</b><small>' + esc(r.when || '') + ' · Google</small></span></figcaption>' +
        (tags ? '<div class="ra-tags">' + tags + '</div>' : '') + '</figure>';
    }).join('');
    var head = G.rating ? '<div class="ra-score"><b>' + Number(G.rating).toFixed(1) + '</b>' + stars(G.rating) + '<small>' + t('من ' + G.count + ' تقييم على Google', G.count + ' reviews on Google') + '</small></div>' : '';
    album.innerHTML = head + '<div class="ra-chips" role="group" aria-label="' + t('تصفية حسب الفني', 'Filter by technician') + '">' + chips + '</div>' +
      '<div class="ra-grid">' + cards + '</div>' +
      '<p class="ra-more"><a class="link" href="' + esc(url) + '" target="_blank" rel="noopener">' + t('أضف تقييمك على Google', 'Add your Google review') + ' ↗</a></p>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-album-pick]');
    if (!b || b.disabled) return;
    pick = b.getAttribute('data-album-pick');
    renderAlbum();
  });
  R.onLang(renderAlbum);
  renderAlbum();
})();
