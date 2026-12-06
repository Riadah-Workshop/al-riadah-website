/* Oil change calculator on the packages page */
(function () {
  'use strict';
  var km = document.getElementById('km');
  if (!km) return;
  var last = document.getElementById('last');
  var chips = document.querySelectorAll('#interval button');
  var interval = 5000;
  var R = window.Riadah;
  function fmt(n) { return n.toLocaleString('en-US'); }

  function update() {
    var cur = +km.value, prev = +last.value;
    if (prev > cur) { prev = cur; last.value = cur; }
    var next = prev + interval;
    var left = next - cur;
    var used = Math.min(1, (cur - prev) / interval);
    document.getElementById('eKm').textContent = fmt(cur);
    document.getElementById('eLast').textContent = fmt(prev);
    document.getElementById('eNext').textContent = fmt(next);
    document.getElementById('eBar').style.width = (used * 100) + '%';
    var msg = left === 0
      ? R.t('حان موعد التغيير الآن. احجز اليوم.', 'Your oil change is due now. Book today.')
      : left < 0
      ? R.t('موعد التغيير فات بـ ' + fmt(-left) + ' كم. احجز الآن.', 'Overdue by ' + fmt(-left) + ' km. Book now.')
      : left <= 1000
        ? R.t('باقي ' + fmt(left) + ' كم فقط. حان وقت الحجز.', 'Only ' + fmt(left) + ' km left. Time to book.')
        : R.t('باقي ' + fmt(left) + ' كم على التغيير القادم.', fmt(left) + ' km until your next change.');
    document.getElementById('eMsg').textContent = msg;
    document.getElementById('eBook').href = R.whatsapp(
      'أرغب بحجز تغيير زيت. العداد الحالي ' + fmt(cur) + ' كم، وآخر تغيير عند ' + fmt(prev) + ' كم.');
  }

  km.addEventListener('input', update);
  last.addEventListener('input', update);
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.remove('on'); });
      c.classList.add('on');
      interval = +c.dataset.v;
      update();
    });
  });
  R.onLang(update);
  update();
})();
