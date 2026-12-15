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
  function about(r, id) { return id === 'workshop' ? !(r.tech || []).length : (r.tech || []).indexOf(id) > -1; }
  function mentions(id) { return REVIEWS.filter(function (r) { return about(r, id); }).length; }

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
        (mentions(p.id) ? '<a class="m-reviews" href="#reviews-album" data-album-pick="' + p.id + '">★ ' + mentions(p.id) + ' ' + R.t('تقييمات تذكره بالاسم', mentions(p.id) === 1 ? 'review names him' : 'reviews name him') + '</a>' : '') +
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
  var pick = 'all', starPick = 0;
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
  function stars(n) { var s = ''; for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= Math.round(n) ? 'on' : '') + '">' + STAR + '</i>'; return '<span class="stars">' + s + '</span>'; }
  function person(id) { for (var i = 0; i < TEAM.length; i++) if (TEAM[i].id === id) return TEAM[i]; return null; }
  var ordered = TEAM.slice().sort(function (a, b) { return (a.rank || 99) - (b.rank || 99); });

  var MONTHS = { ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  function month(d) { if (!d) return ''; var p = String(d).split('-'); return MONTHS[R.lang][+p[1] - 1] + ' ' + p[0]; }
  try { var q = new URLSearchParams(location.search).get('tech'); if (q && (person(q) || q === 'workshop')) pick = q; } catch (e) { /* ignore */ }
  function pageUrl(extra) { return location.origin + location.pathname + extra; }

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
    // Per-member board: photo, name, how many reviews mention him
    var board = '<div class="ra-board" role="group" aria-label="' + t('تصفية حسب الفريق', 'Filter by team member') + '">' +
      '<button type="button" data-album-pick="all" class="ra-all' + (pick === 'all' ? ' on' : '') + '"><b>' + REVIEWS.length + '</b><span>' + t('كل التقييمات', 'All reviews') + '</span></button>' +
      '<button type="button" data-album-pick="workshop" class="ra-ws' + (pick === 'workshop' ? ' on' : '') + '"><img src="assets/img/logo-emblem.png" alt=""><span><b>' + t('عن الورشة', 'The workshop') + '</b><small>' + t('تقييمات عامة', 'Overall reviews') + '</small></span><em>' + mentions('workshop') + '<small>' + t('تقييم', 'reviews') + '</small></em></button>' +
      ordered.map(function (p) {
        var n = mentions(p.id);
        return '<button type="button" data-album-pick="' + p.id + '" class="' + (pick === p.id ? 'on' : '') + '"' + (n ? '' : ' disabled') + '>' +
          '<img src="' + esc(p.photo) + '" alt="" loading="lazy"><span><b>' + esc(p.name) + '</b><small>' + esc(p.role[l]) + '</small></span>' +
          '<em>' + n + '<small>' + t(n === 1 ? 'ذِكر' : 'مرة', n === 1 ? 'mention' : 'mentions') + '</small></em></button>';
      }).join('') +
      '</div>';
    var list = REVIEWS.map(function (r, i) { r._i = i; return r; }).filter(function (r) { return (pick === 'all' || about(r, pick)) && (!starPick || (r.stars || 5) === starPick); });
    var cards = list.map(function (r, k) {
      var tags = (r.tech || []).map(person).filter(Boolean).map(function (p) {
        return '<button type="button" class="ra-tag" data-album-pick="' + p.id + '"><img src="' + esc(p.photo) + '" alt="">' + esc(p.name) + '</button>';
      }).join('');
      var long = r.text.length > 320;
      return '<figure class="ra-card' + (long ? ' is-long' : '') + '" id="review-' + (r._i + 1) + '" style="--i:' + Math.min(k, 12) + '">' +
        '<div class="ra-head">' + stars(r.stars || 5) + '<button type="button" class="ra-share" data-share="' + (r._i + 1) + '" aria-label="' + t('مشاركة التقييم', 'Share this review') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg></button></div>' +
        '<blockquote dir="auto">' + esc(r.text).replace(/\n/g, '<br>') + '</blockquote>' +
        (long ? '<button type="button" class="ra-more-btn" data-expand>' + t('اقرأ المزيد', 'Read more') + '</button>' : '') +
        '<figcaption><span class="rv-av">' + esc(r.name.charAt(0)) + '</span><span><b dir="auto">' + esc(r.name) + '</b><small>' + month(r.date) + ' · Google</small></span></figcaption>' +
        (tags ? '<div class="ra-tags">' + tags + '</div>' : '') + '</figure>';
    }).join('');
    var addBtn = '<a class="btn btn-sm btn-ghost" href="' + esc(url) + '" target="_blank" rel="noopener">' + t('أضف تقييمك', 'Add your review') + ' <span class="arr">↗</span></a>';
    var head = (window.RiadahRating && G.rating)
      ? window.RiadahRating.html(t, { clickable: true, activeStars: starPick, actions: addBtn })
      : '<div class="ra-score"><b>' + (G.count || REVIEWS.length) + '</b><small>' + t('تقييماً حقيقياً من Google', 'real Google reviews') + '</small>' + addBtn + '</div>';
    album.innerHTML = head + board + '<div class="ra-grid">' + (cards || '<p class="ra-none">' + t('لا توجد تقييمات بهذا التصفية.', 'No reviews match this filter.') + '</p>') + '</div>';
    if (window.RiadahRating) window.RiadahRating.watch(album);
  }
  function share(n) {
    var r = REVIEWS[n - 1]; if (!r) return;
    var link = pageUrl('#review-' + n);
    var text = '★★★★★ ' + r.name + ': "' + (r.text.length > 140 ? r.text.slice(0, 140) + '…' : r.text) + '" — ' + R.t('حلول الريادة لصيانة السيارات', 'Al-Riadah Automotive Care');
    if (navigator.share) { navigator.share({ title: R.t('تقييم عميل', 'Customer review'), text: text, url: link }).catch(function () {}); return; }
    window.open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + link), '_blank', 'noopener');
  }
  document.addEventListener('click', function (e) {
    var st = e.target.closest('[data-rw-stars]');
    if (st && album.contains(st) && !st.disabled) { var v = +st.getAttribute('data-rw-stars'); starPick = starPick === v ? 0 : v; renderAlbum(); return; }
    var s = e.target.closest('[data-share]'); if (s) { share(+s.getAttribute('data-share')); return; }
    var x = e.target.closest('[data-expand]'); if (x) { var c = x.closest('.ra-card'); c.classList.toggle('open'); x.textContent = c.classList.contains('open') ? R.t('عرض أقل', 'Show less') : R.t('اقرأ المزيد', 'Read more'); return; }
  });
  if (/^#review-\d+$/.test(location.hash)) setTimeout(function () { var el = document.querySelector(location.hash); if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); } }, 600);
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-album-pick]');
    if (!b || b.disabled) return;
    pick = b.getAttribute('data-album-pick');
    renderAlbum();
    try { history.replaceState(null, '', pick === 'all' ? location.pathname + '#reviews-album' : location.pathname + '?tech=' + pick + '#reviews-album'); } catch (err) { /* ignore */ }
    if (b.classList.contains('ra-tag') || b.classList.contains('m-reviews')) { var top = document.getElementById('reviews-album'); if (top) top.scrollIntoView({ behavior: 'smooth' }); }
  });
  R.onLang(renderAlbum);
  renderAlbum();
})();
