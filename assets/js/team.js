/* Our team.
   To add a person: put their photo in assets/img/team/ (portrait, about 600x800)
   and copy one of the blocks below. Every field has Arabic and English.
   "lead: true" puts the person first. */
var TEAM = [
  {
    name: 'Nazir Saria',
    photo: 'assets/img/team/nazir-saria.jpg',
    role: { ar: 'المشرف الفني', en: 'Technical supervisor' },
    note: { ar: 'أكثر من 16 عاماً من الخبرة', en: '16+ years of experience' },
    skills: [
      { ar: 'ميكانيك', en: 'Mechanical' }, { ar: 'كهرباء', en: 'Electrical' },
      { ar: 'تكييف', en: 'A/C' }, { ar: 'برمجة', en: 'Programming' }, { ar: 'سمكرة وبوية', en: 'Body & paint' }
    ],
    lead: true
  },
  {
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

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function render() {
    var l = R.lang;
    var people = TEAM.slice().sort(function (a, b) { return (b.lead ? 1 : 0) - (a.lead ? 1 : 0); });
    var html = people.map(function (p, i) {
      return '<article class="member reveal in" style="--d:' + (i * 0.08) + 's" tabindex="0">' +
        '<img src="' + esc(p.photo) + '" alt="' + esc(p.name + ' - ' + p.role[l]) + '" loading="lazy">' +
        '<div class="info"><span class="role">' + esc(p.role[l]) + '</span>' +
        '<h3>' + esc(p.name) + '</h3><div class="exp">' + esc(p.note[l]) + '</div>' +
        '<div class="skills">' + p.skills.map(function (s) { return '<span>' + esc(s[l]) + '</span>'; }).join('') + '</div></div>' +
        '<i class="bar-accent"></i></article>';
    }).join('');
    boxes.forEach(function (b) { b.innerHTML = html; });
  }
  R.onLang(render);
  render();
})();
