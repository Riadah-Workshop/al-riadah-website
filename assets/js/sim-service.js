/* Maintenance simulator: service -> car -> gearbox, common issues, parts, step-by-step job with times.
   All content is indicative. Edit SERVICES below to change steps, minutes or parts. */
(function () {
  'use strict';
  var root = document.getElementById('svcSim');
  if (!root || !window.RiadahSim) return;
  var S = window.RiadahSim, R = window.Riadah, t = S.t;

  var CYL_F = { 3: 0.9, 4: 1, 6: 1.3, 8: 1.45 };
  function L(ar, en) { return { ar: ar, en: en }; }
  function st(ph, min, ar, en, extra) { var o = { ph: ph, min: min, ar: ar, en: en }; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
  function oilL(c) { return { 3: '3.5', 4: '4.5', 6: '6', 8: '7.5' }[c.cyl] || '5'; }
  function atfL(c) { return { S: '6–7', M: '8–9', L: '11–13' }[c.size]; }

  var SERVICES = {
    ac: {
      name: L('التكييف', 'A/C system'),
      sub: L('فحص التسريب، الكمبروسر، الشحن بالوزن', 'Leak test, compressor, recharge by weight'),
      icon: '<path d="M12 2v20M4.9 6.5l14.2 11M4.9 17.5l14.2-11"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>',
      build: function (c) {
        var f = S.SIZE_F[c.size];
        var rear = c.size === 'L' && (c.body === 'suv' || c.body === 'van');
        return {
          issues: [
            { s: 3, x: L('تبريد ضعيف وقت الوقوف في الصيف بسبب انسداد المكثف (الرديتر الأمامي) أو ضعف المروحة.', 'Weak cooling at idle in summer from a blocked condenser or a weak fan.') },
            { s: 3, x: L('تسريب فريون من المكثف أو وصلات الأنابيب، غالباً بسبب الحصى والحرارة.', 'Refrigerant leaks at the condenser or pipe joints, often from stone hits and heat.') },
            { s: 2, x: L('تآكل الكمبروسر أو تعطل الكلتش المغناطيسي.', 'Compressor wear or a failed magnetic clutch.') },
            { s: 2, x: L('فلتر المكيف وثلاجة التبريد (الإيفابوريتر) مسدودة بالغبار.', 'Cabin filter and evaporator clogged with dust.') },
            rear
              ? { s: 2, x: L('تسريب في أنابيب المكيف الخلفي الطويلة، شائع في السيارات الكبيرة.', 'Leaks in the long rear A/C lines, common on large SUVs and vans.') }
              : { s: 1, x: L('تعطل مروحة المكيف الداخلية أو المقاومة.', 'Blower motor or resistor failure.') }
          ],
          parts: [
            { a: 1, x: L('فريون R-134a أو R-1234yf حسب الملصق تحت الكبوت (بالوزن)', 'R-134a or R-1234yf refrigerant as on the under-hood label (by weight)') },
            { a: 1, x: L('زيت كمبروسر PAG / POE بالكمية المحددة', 'PAG / POE compressor oil, measured') },
            { a: 1, x: L('طقم جلود (O-rings) للوصلات المفتوحة', 'O-ring kit for every opened joint') },
            { a: 1, x: L('مجفف (رسيفر درايير) عند فتح الدائرة', 'Receiver-drier / desiccant when the system is opened') },
            { a: 1, x: L('فلتر هواء المقصورة', 'Cabin air filter') },
            { a: 0, x: L('كمبروسر', 'Compressor') },
            { a: 0, x: L('مكثف (كوندنسر)', 'Condenser') },
            { a: 0, x: L('صمام التمدد (البلف)', 'Expansion valve') },
            { a: 0, x: L(rear ? 'ثلاجة أمامية أو خلفية' : 'ثلاجة التبريد (إيفابوريتر)', rear ? 'Front or rear evaporator' : 'Evaporator') }
          ],
          steps: [
            st('rec', 15, 'استلام السيارة وسماع الملاحظة وتصويرها', 'Check-in, hear the complaint, photos'),
            st('dia', 20, 'قياس حرارة الفتحات وضغط الخط العالي والمنخفض', 'Vent temperature and high / low side pressure readings', { hl: 'all' }),
            st('dia', 30, 'فحص التسريب بالصبغة فوق البنفسجية أو ضغط النيتروجين', 'Leak test with UV dye or nitrogen pressure', { hl: 'cond' }),
            st('dis', 25, 'سحب الفريون بجهاز الاسترجاع ووزن الكمية', 'Recover the refrigerant with a recovery machine and weigh it', { hl: 'comp' }),
            st('dis', Math.round(70 * f), 'فك القطعة المتضررة (كمبروسر / مكثف / بلف)', 'Remove the faulty part (compressor / condenser / valve)', { hl: 'comp' }),
            st('rep', Math.round(50 * f), 'غسيل الأنابيب وتركيب القطع الجديدة والجلود والمجفف', 'Flush lines, fit new parts, O-rings and drier', { hl: 'drier' }),
            st('asm', Math.round(30 * f), 'إعادة التركيب وإضافة زيت الكمبروسر وشد الوصلات', 'Refit, add compressor oil, torque fittings', { hl: 'comp' }),
            st('tst', 40, 'تفريغ الدائرة (فاكيوم) لإزالة الرطوبة واختبار الثبات', 'Vacuum the system to remove moisture, then a hold test', { hl: 'all' }),
            st('tst', 20, 'الشحن بالوزن الدقيق المكتوب على ملصق السيارة', 'Recharge to the exact weight on the label', { hl: 'valve' }),
            st('tst', 25, 'اختبار الأداء وتغيير فلتر المقصورة وتجربة الطريق', 'Performance test, cabin filter, road test', { hl: 'evap' }),
            st('del', 15, 'تنظيف وتقرير مصور وتسليم', 'Clean, photo report and handover')
          ]
        };
      }
    },

    susp: {
      name: L('الميكانيكا السفلية والتعليق', 'Underbody & suspension'),
      sub: L('مساعدات، مقصات، جلود، ترصيص', 'Shocks, arms, bushings, alignment'),
      icon: '<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M6 15V9l3-2M18 15V9l-3-2M9 7h6M12 7V3"/><path d="M10 10l4 2-4 2 4 2"/>',
      build: function (c) {
        var f = S.SIZE_F[c.size];
        var pick = c.body === 'pickup';
        var issues = [
          { s: 3, x: L('طقطقة فوق المطبات من مساعدات الميزان (العمود الموازن).', 'Knocking over bumps from worn stabilizer links.') },
          { s: 3, x: L('جلود المقصات تتشقق من الحرارة، فتسبب اهتزازاً وعدم ثبات.', 'Control-arm bushings crack in the heat, causing vibration and wander.') },
          { s: 2, x: L('تسريب زيت المساعدات وضعف التماسك.', 'Leaking shock absorbers and poor damping.') },
          { s: 2, x: L('تآكل غير منتظم في الإطارات بسبب الترصيص.', 'Uneven tyre wear from misalignment.') },
          { s: 1, x: L('بوش المقص (الكرسي) أو أطراف الدركسون فيها لعب.', 'Play in ball joints or tie-rod ends.') }
        ];
        if (pick) issues.push({ s: 2, x: L('جلود اليايات الخلفية (الريش) والشاكل مع الحمولة.', 'Rear leaf-spring bushings and shackles from heavy loads.') });
        if (c.size === 'L') issues.push({ s: 2, x: L('وزن السيارة يسرّع تآكل المساعدات وبيل العجلات.', 'Vehicle weight speeds up wear on shocks and wheel bearings.') });
        return {
          issues: issues,
          parts: [
            { a: 1, x: L('مساعدات أمامية وخلفية (زوج لكل محور)', 'Front and rear shock absorbers (pair per axle)') },
            { a: 1, x: L('كراسي المساعدات والصدادات', 'Strut mounts and bump stops') },
            { a: 1, x: L('مساعدات الميزان وجلودها', 'Stabilizer links and bushings') },
            { a: 1, x: L('جلود المقصات العلوية والسفلية أو المقص كامل', 'Upper / lower arm bushings or complete arms') },
            { a: 0, x: L('بوش المقص (Ball joint)', 'Ball joints') },
            { a: 0, x: L('أطراف الدركسون', 'Tie-rod ends') },
            { a: 0, x: L('بيل العجلات', 'Wheel bearings') },
            { a: 0, x: L('جلد العكس / العكس كامل', 'CV boots or axles') },
            pick ? { a: 0, x: L('جلود الريش والشاكل', 'Leaf-spring bushings and shackles') } : { a: 0, x: L('اليايات (كويل)', 'Coil springs') }
          ],
          steps: [
            st('rec', 25, 'استلام وتجربة طريق لسماع الأصوات', 'Check-in and a road test to hear the noises'),
            st('dia', 30, 'رفع السيارة وفحص المفاصل والجلود بعتلة، وفحص التسريب', 'On the lift: pry-bar check of joints and bushings, look for leaks'),
            st('dis', Math.round(15 * f), 'فك العجلات وترقيم أماكنها', 'Remove the wheels and mark their positions'),
            st('dis', Math.round(110 * f), 'فك المساعدات بضاغط اليايات، والمقصات ومساعدات الميزان', 'Remove struts with a spring compressor, arms and links'),
            st('rep', Math.round(60 * f), 'كبس الجلود والبوشات القديمة وتركيب الجديدة بالمكبس', 'Press out old bushings and ball joints, press in new ones'),
            st('asm', Math.round(90 * f), 'تركيب القطع الجديدة', 'Fit the new parts'),
            st('asm', 20, 'شد الجلود والسيارة على ارتفاعها الطبيعي حسب العزم المحدد', 'Torque bushings at ride height to spec'),
            st('asm', 15, 'تركيب العجلات وشد الصواميل بالعزم', 'Refit wheels and torque the nuts'),
            st('tst', 45, 'ترصيص رباعي (Alignment) على الجهاز', 'Four-wheel alignment on the rig'),
            st('tst', 20, 'تجربة طريق وإعادة فحص', 'Road test and re-check'),
            st('del', 15, 'غسيل وتسليم مع الصور والقطع القديمة', 'Wash, handover with photos and the old parts')
          ]
        };
      }
    },

    engine: {
      name: L('توضيب المحرك', 'Engine overhaul'),
      sub: L('فك كامل، مكينة، قياس، تجميع، ضمان 12 شهراً', 'Full teardown, machining, rebuild, 12-month warranty'),
      icon: '<path d="M4 10h2V8h4V6h4v2h3l2 3v5h-2v2h-4l-2-2H8v-2H6v-4H4z"/>',
      build: function (c) {
        var f = S.SIZE_F[c.size] * (CYL_F[c.cyl] || 1);
        var chain = c.cyl >= 6;
        return {
          issues: [
            { s: 3, x: L('دخان أزرق واستهلاك زيت بسبب تآكل الشنابر وجلود البلوف.', 'Blue smoke and oil use from worn rings and valve-stem seals.') },
            { s: 3, x: L('ارتفاع الحرارة وتلف وجه الرأس (الكلاس).', 'Overheating and a failed head gasket.') },
            { s: 2, x: L('طقطقة من السبايك (الكراسي) بسبب نقص الزيت أو تأخير تغييره.', 'Bearing knock from low or overdue oil.') },
            { s: 2, x: L('ضغط منخفض في سلندر أو أكثر.', 'Low compression on one or more cylinders.') },
            { s: 1, x: chain ? L('تمدد جنزير التوقيت (صوت عند التشغيل البارد).', 'Timing-chain stretch (rattle on cold start).') : L('تآكل سير أو جنزير التوقيت.', 'Worn timing belt or chain.') }
          ],
          parts: [
            { a: 1, x: L('طقم وجه كامل (رأس وكرتير وجلود)', 'Full gasket set (head, sump, seals)') },
            { a: 1, x: L('شنابر (رنجات) لكل البساتم', 'Piston rings for every piston') },
            { a: 1, x: L('سبايك عمود الكرنك والأذرع', 'Main and con-rod bearings') },
            { a: 1, x: L('طقم توقيت (جنزير أو سير وشدادات)', 'Timing kit (chain or belt, tensioners)') },
            { a: 1, x: L('جلود البلوف', 'Valve-stem seals') },
            { a: 1, x: L('طرمبة زيت وطرمبة ماء', 'Oil pump and water pump') },
            { a: 1, x: L('زيت محرك ≈ ' + oilL(c) + ' لتر وفلتر، وماء رديتر', 'Engine oil ≈ ' + oilL(c) + ' L, filter and coolant') },
            { a: 1, x: L(c.cyl + ' بواجي', c.cyl + ' spark plugs') },
            { a: 0, x: L('بساتم أو بلوف', 'Pistons or valves') },
            { a: 0, x: L('مسامير الرأس (إلزامية في المحركات ذات المسامير المطاطة)', 'Head bolts (always on stretch-bolt engines)') },
            { a: 0, x: L('خراطة عمود الكرنك', 'Crankshaft regrind') }
          ],
          steps: [
            st('rec', 30, 'استلام وتصوير وسماع تاريخ السيارة', 'Check-in, photos and the car\'s history'),
            st('dia', 60, 'اختبار الضغط وتسريب السلندرات وتحليل الزيت', 'Compression, leak-down and oil analysis'),
            st('dia', 30, 'تقرير التشخيص وعرض السعر وانتظار موافقتك', 'Diagnosis report, quote and your approval'),
            st('dis', Math.round(150 * f), 'تفريغ السوائل وفك الملحقات والمنفولد والعادم', 'Drain fluids, remove accessories, intake and exhaust'),
            st('dis', Math.round(200 * f), 'إنزال المحرك من السيارة', 'Lift the engine out of the car'),
            st('dis', Math.round(200 * f), 'فك كامل وترقيم كل قطعة', 'Full teardown, every part labelled'),
            st('dia', Math.round(150 * f), 'تنظيف وقياس السلندرات والعمود والخلوصات', 'Clean and measure bores, crank and clearances'),
            st('wait', 960, 'المخرطة: تسطيح الرأس وتجليخ البلوف وهونة السلندرات', 'Machine shop: head skim, valve seats, bore hone', { wait: 1, note: L('مع وصول القطع غالباً يومان عمل', 'With parts arriving, usually two working days') }),
            st('asm', Math.round(300 * f), 'تجميع بالقطع الجديدة وشد كل مسمار بالعزم المحدد', 'Rebuild with new parts, every bolt torqued to spec'),
            st('asm', Math.round(240 * f), 'تركيب المحرك وتوصيل كل الأنظمة', 'Install the engine and reconnect everything'),
            st('tst', 60, 'تعبئة السوائل وتحضير الزيت وأول تشغيل وفحص التسريب', 'Fill fluids, prime oil, first start, leak check'),
            st('tst', 90, 'تشغيل تمهيدي، مسح بالكمبيوتر، تجربة طريق', 'Run-in, scan-tool checks, road test'),
            st('del', 20, 'تسليم مع بطاقة ضمان 12 شهراً وإرشادات الرنّة الأولى', 'Handover with a 12-month warranty card and run-in advice')
          ]
        };
      }
    },

    gear: {
      name: L('توضيب القير', 'Gearbox overhaul'),
      sub: L('أوتوماتيك، CVT أو عادي', 'Automatic, CVT or manual'),
      icon: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
      build: function (c, gbKey) {
        var f = S.SIZE_F[c.size];
        var kind = S.GEARBOXES[gbKey].kind;
        var common = [
          st('rec', 20, 'استلام وتصوير وسماع وصف المشكلة', 'Check-in, photos, describe the problem'),
          st('dia', 45, 'قراءة الأعطال بالكمبيوتر وتجربة طريق', 'Scan for fault codes and a road test'),
          st('dia', 25, 'فحص لون الزيت ورائحته وبرادة الكرتير', 'Check fluid colour, smell and pan debris')
        ];
        if (kind === 'mt') {
          return {
            issues: [
              { s: 3, x: L('انزلاق الكلتش (الدبرياج) مع الحمولة والطلعات.', 'Clutch slip under load and on climbs.') },
              { s: 2, x: L('صعوبة التعشيق أو طحن عند تبديل السرعات (سينكرو).', 'Hard shifts or grinding (worn synchros).') },
              { s: 2, x: L('صوت من بيلية الدفرنس (الكلتش بيرنق).', 'Release-bearing noise.') },
              { s: 1, x: L('تسريب زيت من الصدادات.', 'Oil leaks from the seals.') }
            ],
            parts: [
              { a: 1, x: L('طقم كلتش (ديسك، صحن، بيلية)', 'Clutch kit (disc, pressure plate, release bearing)') },
              { a: 1, x: L('صدادات وجلود القير', 'Gearbox seals and gaskets') },
              { a: 1, x: L('زيت قير عادي حسب المواصفة', 'Manual gear oil to spec') },
              { a: 0, x: L('حلقات التزامن (سينكرو) والبيل الداخلي', 'Synchro rings and internal bearings') },
              { a: 0, x: L('خراطة أو تغيير الفلايويل', 'Resurface or replace the flywheel') },
              { a: 0, x: L('سلندر الكلتش السفلي', 'Clutch slave cylinder') }
            ],
            steps: common.concat([
              st('dis', Math.round(180 * f), 'فك عمود الكردان والقير من السيارة', 'Remove the driveshaft and the gearbox'),
              st('dis', Math.round(120 * f), 'فتح القير وفحص التروس والسينكرو والبيل', 'Open the case, inspect gears, synchros and bearings'),
              st('rep', Math.round(150 * f), 'تغيير القطع التالفة والكلتش وخراطة الفلايويل', 'Replace worn parts, the clutch, resurface the flywheel'),
              st('asm', Math.round(180 * f), 'تجميع وتركيب القير', 'Reassemble and refit the gearbox'),
              st('tst', 30, 'تعبئة الزيت وضبط الكلتش', 'Fill oil and adjust the clutch'),
              st('tst', 30, 'تجربة طريق بكل السرعات', 'Road test through every gear'),
              st('del', 15, 'تسليم مع الصور والقطع القديمة', 'Handover with photos and the old parts')
            ])
          };
        }
        if (kind === 'cvt') {
          return {
            issues: [
              { s: 3, x: L('رجفة عند الانطلاق من السرعات المنخفضة.', 'Judder when pulling away at low speed.') },
              { s: 3, x: L('ارتفاع حرارة القير في الزحمة وحر الصيف.', 'Overheating in traffic and summer heat.') },
              { s: 2, x: L('صوت صفير من السير أو البكرات.', 'Whine from the belt or pulleys.') },
              { s: 2, x: L('ضعف في العزم أو انزلاق.', 'Loss of power or slipping.') },
              { s: 1, x: L('استخدام زيت غير مخصص لـ CVT.', 'The wrong fluid used instead of the specific CVT fluid.') }
            ],
            parts: [
              { a: 1, x: L('طقم جلود وصدادات CVT', 'CVT gasket and seal kit') },
              { a: 1, x: L('زيت CVT المخصص ≈ ' + atfL(c) + ' لتر', 'Dedicated CVT fluid ≈ ' + atfL(c) + ' L') },
              { a: 1, x: L('فلتر القير', 'Transmission filter') },
              { a: 0, x: L('السير الفولاذي', 'Steel belt') },
              { a: 0, x: L('طقم البكرات', 'Pulley set') },
              { a: 0, x: L('بلف بودي (جسم الصمامات) أو طرمبة الزيت', 'Valve body or oil pump') }
            ],
            steps: common.concat([
              st('dis', Math.round(210 * f), 'فك العكوس والحمالات وإنزال القير', 'Remove axles and mounts, drop the transmission'),
              st('dis', Math.round(180 * f), 'فتح جسم CVT وفحص السير والبكرات وطرمبة الزيت', 'Open the CVT case: inspect belt, pulleys and oil pump'),
              st('rep', Math.round(120 * f), 'تنظيف وفحص البلف بودي والحساسات', 'Clean and test the valve body and sensors'),
              st('wait', 480, 'انتظار السير أو البكرات إن لزم', 'Wait for a belt or pulley set if needed', { wait: 1 }),
              st('asm', Math.round(240 * f), 'تجميع بالقطع الجديدة', 'Rebuild with the new parts'),
              st('asm', Math.round(200 * f), 'تركيب القير وغسيل مبرد الزيت', 'Refit the transmission and flush the cooler'),
              st('tst', 30, 'تعبئة زيت CVT وضبط المستوى على الحرارة الصحيحة', 'Fill CVT fluid, set the level at temperature'),
              st('tst', 30, 'برمجة وتعليم القير (Relearn) بالكمبيوتر', 'Programme and relearn with the scan tool'),
              st('tst', 40, 'تجربة طريق', 'Road test'),
              st('del', 15, 'تسليم مع الصور والقطع القديمة', 'Handover with photos and the old parts')
            ])
          };
        }
        return {
          issues: [
            { s: 3, x: L('تبديل قوي أو متأخر بسبب زيت قديم.', 'Harsh or delayed shifts from old fluid.') },
            { s: 3, x: L('أعطال سولونويدات البلف بودي.', 'Valve-body solenoid faults.') },
            { s: 2, x: L('انزلاق بسبب تآكل الكلتشات (الأقراص).', 'Slipping from worn clutch packs.') },
            { s: 2, x: L('رجفة التورك كونفرتر على السرعات الثابتة.', 'Torque-converter shudder at steady speed.') },
            { s: 1, x: L('ارتفاع الحرارة مع السحب أو الحمولة الثقيلة.', 'Overheating when towing or carrying heavy loads.') }
          ],
          parts: [
            { a: 1, x: L('طقم توضيب (جلود وصدادات)', 'Overhaul master kit (gaskets and seals)') },
            { a: 1, x: L('أقراص الكلتش والحديد (Friction & steel)', 'Friction and steel clutch plates') },
            { a: 1, x: L('فلتر القير', 'Transmission filter') },
            { a: 1, x: L('زيت ATF حسب المواصفة ≈ ' + atfL(c) + ' لتر', 'ATF to spec ≈ ' + atfL(c) + ' L') },
            { a: 0, x: L('سولونويدات أو بلف بودي', 'Solenoids or valve body') },
            { a: 0, x: L('تورك كونفرتر', 'Torque converter') },
            { a: 0, x: L('جلب وبوشات داخلية', 'Internal bushings') }
          ],
          steps: common.concat([
            st('dis', Math.round(220 * f), 'فك الكردان والعارضة وإنزال القير', 'Remove the driveshaft and crossmember, drop the transmission'),
            st('dis', Math.round(220 * f), 'فك كامل: مجموعات الكلتش والأحزمة والتروس الكوكبية', 'Full teardown: clutch packs, bands, planetary sets'),
            st('rep', Math.round(120 * f), 'تنظيف وفحص البلف بودي والسولونويدات', 'Clean and test the valve body and solenoids'),
            st('rep', 60, 'فحص أو تجديد التورك كونفرتر', 'Test or recondition the torque converter'),
            st('asm', Math.round(280 * f), 'تجميع بالأقراص والجلود الجديدة وقياس الخلوصات', 'Rebuild with new plates and seals, set clearances'),
            st('asm', Math.round(220 * f), 'تركيب القير وغسيل مبرد الزيت', 'Refit the transmission and flush the cooler'),
            st('tst', 30, 'تعبئة ATF وضبط المستوى على الحرارة الصحيحة', 'Fill ATF, set the level at temperature'),
            st('tst', 30, 'مسح التعلّم وإعادة التعليم بالكمبيوتر', 'Reset adaptations and relearn with the scan tool'),
            st('tst', 40, 'تجربة طريق بكل السرعات', 'Road test through every gear'),
            st('del', 15, 'تسليم مع الصور والقطع القديمة', 'Handover with photos and the old parts')
          ])
        };
      }
    },

    tune: {
      name: L('تون أب المحرك', 'Engine tune-up'),
      sub: L('بواجي، ثروتل، بخاخات، فلاتر', 'Plugs, throttle, injectors, filters'),
      icon: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
      build: function (c) {
        var plugMin = { 3: 25, 4: 30, 6: 75, 8: 90 }[c.cyl] || 40;
        var vEngine = c.cyl >= 6;
        return {
          issues: [
            { s: 3, x: L('ثروتل متسخ من الغبار يسبب رجفة في السلانسيه.', 'A dusty throttle body causing a rough idle.') },
            { s: 3, x: L('فلتر هواء مسدود من الغبار يرفع الاستهلاك.', 'A clogged air filter raising fuel use.') },
            { s: 2, x: L('بواجي منتهية أو كويلات ضعيفة تسبب تقطيع (Misfire).', 'Worn plugs or weak coils causing misfires.') },
            { s: 2, x: L('بخاخات متسخة تسبب تردد في التسارع.', 'Dirty injectors causing hesitation.') },
            { s: 1, x: L('صمام PCV أو تسريب هواء.', 'PCV valve or vacuum leaks.') }
          ],
          parts: [
            { a: 1, x: L(c.cyl + ' بواجي حسب المواصفة', c.cyl + ' spark plugs to spec') },
            { a: 1, x: L('فلتر هواء المحرك', 'Engine air filter') },
            { a: 1, x: L('زيت محرك ≈ ' + oilL(c) + ' لتر وفلتر', 'Engine oil ≈ ' + oilL(c) + ' L and filter') },
            { a: 1, x: L('منظف ثروتل ومنظف بخاخات', 'Throttle-body and injector cleaner') },
            { a: 0, x: L('كويلات الإشعال', 'Ignition coils') },
            { a: 0, x: L('صمام PCV', 'PCV valve') },
            { a: 0, x: L('سير المحرك', 'Drive belt') },
            vEngine ? { a: 0, x: L('جلدة المنفولد (عند فكه للبواجي الخلفية)', 'Intake gasket (when removed for rear plugs)') } : { a: 0, x: L('فلتر بنزين', 'Fuel filter') }
          ],
          steps: [
            st('rec', 15, 'استلام وسماع الملاحظة', 'Check-in and hear the complaint'),
            st('dia', 20, 'قراءة الأعطال بالكمبيوتر', 'Scan for fault codes'),
            st('dia', 20, 'قراءة البيانات الحية: تريم الوقود وعداد التقطيع', 'Live data: fuel trims and misfire counters'),
            st('dis', plugMin, vEngine ? 'فك المنفولد للوصول للبواجي الخلفية وتغييرها' : 'تغيير البواجي', vEngine ? 'Remove the intake plenum for the rear bank, change the plugs' : 'Change the spark plugs'),
            st('rep', 15, 'فحص الكويلات وتغيير الضعيف', 'Test coils, replace any weak ones'),
            st('rep', 30, 'تنظيف الثروتل وإعادة تعليم السلانسيه', 'Clean the throttle body and relearn idle'),
            st('rep', 45, 'تنظيف البخاخات على السيارة', 'On-car injector cleaning'),
            st('asm', 15, 'تغيير فلتر الهواء وفحص PCV', 'Replace the air filter, check the PCV'),
            st('asm', 30, 'تغيير الزيت والفلتر', 'Oil and filter change'),
            st('tst', 15, 'فحص السيور واللَّيّات والبطارية', 'Check belts, hoses and battery'),
            st('tst', 20, 'مسح الأعطال وتجربة طريق', 'Clear codes and road test'),
            st('del', 10, 'تسليم مع تقرير القراءات قبل وبعد', 'Handover with before / after readings')
          ]
        };
      }
    }
  };

  /* ---------- UI ---------- */
  var state = { svc: null, car: null, gb: null };
  var grid = root.querySelector('[data-svc-grid]');
  var carBox = root.querySelector('[data-car]');
  var out = root.querySelector('[data-out]');
  var steps = root.querySelectorAll('.sim-steps li');

  function renderGrid() {
    grid.innerHTML = Object.keys(SERVICES).map(function (k, i) {
      var s = SERVICES[k];
      return '<button type="button" class="svc-pick' + (state.svc === k ? ' on' : '') + '" data-k="' + k + '">' +
        '<span class="sp-num">0' + (i + 1) + '</span>' +
        '<span class="icon"><svg viewBox="0 0 24 24">' + s.icon + '</svg></span>' +
        '<strong>' + t(s.name) + '</strong><small>' + t(s.sub) + '</small></button>';
    }).join('');
  }
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.svc-pick'); if (!b) return;
    state.svc = b.dataset.k;
    renderGrid();
    carBox.classList.add('open');
    render();
    if (!state.car) carBox.scrollIntoView({ behavior: R.reduced ? 'auto' : 'smooth', block: 'center' });
  });

  var picker = S.carPicker(carBox, function (car) {
    state.car = car;
    state.gb = car ? car.gb[0] : null;
    render();
  });

  function stage(n) { steps.forEach(function (li, i) { li.classList.toggle('on', i < n); li.classList.toggle('cur', i === n - 1); }); }

  var AC_SVG =
    '<svg class="ac-svg" viewBox="0 0 520 250" aria-hidden="true">' +
    '<path class="ac-line hi" d="M120 70 H260 V40 H400"/>' +
    '<path class="ac-line hi" d="M440 70 V140"/>' +
    '<path class="ac-line lo" d="M440 180 V210 H90 V110"/>' +
    '<path class="ac-line hi" d="M440 140 V150"/>' +
    '<g class="ac-part" data-p="comp"><circle cx="90" cy="80" r="32"/><path d="M75 80h30M90 65v30" /><text x="90" y="36">{comp}</text></g>' +
    '<g class="ac-part" data-p="cond"><rect x="380" y="22" width="90" height="48" rx="6"/><path d="M392 34h66M392 46h66M392 58h66"/><text x="425" y="15">{cond}</text></g>' +
    '<g class="ac-part" data-p="drier"><rect x="424" y="88" width="32" height="44" rx="14"/><text x="380" y="114" class="r">{drier}</text></g>' +
    '<g class="ac-part" data-p="valve"><path d="M425 145 l15 10 l15 -10 v20 l-15 -10 l-15 10z"/><text x="380" y="166" class="r">{valve}</text></g>' +
    '<g class="ac-part" data-p="evap"><rect x="230" y="180" width="110" height="44" rx="6"/><path d="M242 190h86M242 202h86M242 214h86"/><text x="285" y="245">{evap}</text></g>' +
    '<text class="ac-tag hi" x="180" y="60">{hi}</text><text class="ac-tag lo" x="160" y="200">{lo}</text>' +
    '</svg>';

  function acDiagram() {
    var map = {
      comp: t(L('الكمبروسر', 'Compressor')), cond: t(L('المكثف', 'Condenser')), drier: t(L('المجفف', 'Drier')),
      valve: t(L('صمام التمدد', 'Expansion valve')), evap: t(L('الثلاجة (داخل المقصورة)', 'Evaporator (in the cabin)')),
      hi: t(L('ضغط عالٍ · حار', 'High pressure · hot')), lo: t(L('ضغط منخفض · بارد', 'Low pressure · cold'))
    };
    return '<div class="sim-card ac-card"><div class="sim-card-h"><span class="eyebrow">' + t(L('كيف تعمل دائرة التكييف', 'How the A/C circuit works')) + '</span></div>' +
      AC_SVG.replace(/\{(\w+)\}/g, function (_, k) { return map[k]; }) +
      '<p class="muted small">' + t(L('الكمبروسر يضغط الفريون، المكثف يطرد الحرارة، الصمام يخفض الضغط، والثلاجة تبرد هواء المقصورة. أثناء المحاكاة تضيء القطعة التي نعمل عليها.', 'The compressor squeezes the refrigerant, the condenser sheds heat, the valve drops the pressure and the evaporator chills the cabin air. While the job plays, the part being worked on lights up.')) + '</p></div>';
  }

  function sevLabel(s) {
    return s === 3 ? t(L('شائع جداً', 'Very common')) : s === 2 ? t(L('شائع', 'Common')) : t(L('أحياناً', 'Occasional'));
  }

  function render() {
    if (!state.svc) { stage(1); out.innerHTML = ''; return; }
    if (!state.car) {
      stage(2);
      out.innerHTML = '<div class="sim-empty">' + t(L('اختر سيارتك لنعرض لك ناقل الحركة والمشاكل الشائعة والقطع وخطوات العمل.', 'Choose your car to see its gearbox, common issues, parts and every step of the job.')) + '</div>';
      return;
    }
    stage(3);
    var svc = SERVICES[state.svc], c = state.car;
    var job = svc.build(c, state.gb);
    var gbChips = c.gb.map(function (g) {
      return '<button type="button" data-gb="' + g + '" class="' + (g === state.gb ? 'on' : '') + '">' + t(S.GEARBOXES[g]) + '</button>';
    }).join('');
    var kind = S.GEARBOXES[state.gb].kind;

    var html =
      '<div class="sim-result">' +
      '<div class="sim-card car-card' + (state.svc === 'ac' ? '' : ' wide') + '">' +
        '<div class="sim-card-h"><span class="eyebrow">' + t(L('سيارتك', 'Your car')) + '</span><span class="draft-note">' + t(L('تقديري', 'Indicative')) + '</span></div>' +
        '<h3 class="h3">' + (c.generic ? c.label : c.label) + '</h3>' +
        '<dl class="spec">' +
          '<div><dt>' + t(L('المحرك', 'Engine')) + '</dt><dd>' + t(c.eng) + '</dd></div>' +
          '<div><dt>' + t(L('ناقل الحركة', 'Gearbox')) + '</dt><dd><div class="chips gb-chips">' + gbChips + '</div></dd></div>' +
          '<div><dt>' + t(L('نوع القير', 'Gearbox type')) + '</dt><dd>' + t(S.GB_KIND[kind]) + '</dd></div>' +
          '<div><dt>' + t(L('الخدمة', 'Service')) + '</dt><dd>' + t(svc.name) + '</dd></div>' +
        '</dl>' +
        (c.generic ? '<p class="muted small">' + t(L('طرازك غير موجود في القائمة، فنعرض عملاً نموذجياً لسيارة متوسطة. نؤكد التفاصيل عند الفحص.', 'Your model isn\'t in the list, so this shows a typical mid-size car. We confirm the details at inspection.')) + '</p>' : '') +
        (c.gb.length > 1 ? '<p class="muted small">' + t(L('هذا الطراز يأتي بأكثر من ناقل حركة. اختر ما في سيارتك.', 'This model comes with more than one gearbox. Pick the one in your car.')) + '</p>' : '') +
      '</div>' +
      (state.svc === 'ac' ? acDiagram() : '') +
      '<div class="sim-card"><div class="sim-card-h"><span class="eyebrow">' + t(L('المشاكل الأكثر شيوعاً', 'Most common issues')) + '</span></div><ul class="issues">' +
        job.issues.map(function (i) { return '<li class="sev' + i.s + '"><i></i><span>' + t(i.x) + '</span><em>' + sevLabel(i.s) + '</em></li>'; }).join('') +
      '</ul></div>' +
      '<div class="sim-card"><div class="sim-card-h"><span class="eyebrow">' + t(L('قطع الغيار المطلوبة', 'Spare parts required')) + '</span></div>' +
        '<h4 class="parts-h">' + t(L('تُغيّر دائماً', 'Always replaced')) + '</h4><ul class="parts">' +
        job.parts.filter(function (p) { return p.a; }).map(function (p) { return '<li><b>✓</b>' + t(p.x) + '</li>'; }).join('') + '</ul>' +
        '<h4 class="parts-h">' + t(L('حسب نتيجة الفحص', 'Only if the inspection finds wear')) + '</h4><ul class="parts maybe">' +
        job.parts.filter(function (p) { return !p.a; }).map(function (p) { return '<li><b>?</b>' + t(p.x) + '</li>'; }).join('') + '</ul>' +
        '<p class="muted small">' + t(L('نوفر القطع أصلية جديدة أو مستعملة بجودة موثوقة، حسب ميزانيتك.', 'We source parts new genuine or quality used, to suit your budget.')) + '</p>' +
      '</div>' +
      '<div class="sim-card wide"><div class="sim-card-h"><span class="eyebrow">' + t(L('رحلة العمل خطوة بخطوة', 'The job, step by step')) + '</span></div><div data-tl></div></div>' +
      '<div class="sim-cta"><p>' + t(L('الأوقات والقطع تقديرية لتوضيح العمل، وتُحدَّد بدقة بعد الفحص. لا يبدأ أي عمل قبل موافقتك.', 'Times and parts are indicative, to show how the job works. Exact figures come after inspection, and nothing starts until you approve.')) + '</p>' +
        '<a class="btn no-magnet" target="_blank" rel="noopener" data-wa><span>' + t(L('احجز هذه الخدمة عبر واتساب', 'Book this on WhatsApp')) + '</span> <span class="arr">↗</span></a></div>' +
      '</div>';
    out.innerHTML = html;

    out.querySelectorAll('[data-gb]').forEach(function (b) {
      b.addEventListener('click', function () { state.gb = b.dataset.gb; render(); });
    });

    var parts = out.querySelectorAll('.ac-part');
    var tl = S.timeline(out.querySelector('[data-tl]'), job.steps, {
      onStep: function (i) {
        if (!parts.length) return;
        var hl = i >= 0 && job.steps[i].hl;
        parts.forEach(function (p) { p.classList.toggle('lit', hl === 'all' || hl === p.dataset.p); });
        var svg = out.querySelector('.ac-svg');
        if (svg) svg.classList.toggle('running', i >= 0);
      }
    });

    var msg = 'أرغب بحجز خدمة: ' + SERVICES[state.svc].name.ar + '\nالسيارة: ' + (c.generic ? c.label : (c.make.mar + ' ' + c.nar)) +
      '\nناقل الحركة: ' + S.GEARBOXES[state.gb].ar + '\n(من محاكي الصيانة في الموقع، الوقت التقديري للعمل ' + Math.round(tl.work / 60) + ' ساعة)';
    out.querySelector('[data-wa]').href = R.whatsapp(msg);
  }

  renderGrid();
  render();
  R.onLang(function () { renderGrid(); picker.relabel(); state.car = picker.current(); if (state.car && state.car.gb.indexOf(state.gb) < 0) state.gb = state.car.gb[0]; render(); });

  // Deep link: simulators.html?svc=ac#service
  try {
    var q = new URLSearchParams(location.search).get('svc');
    if (q && SERVICES[q]) { state.svc = q; renderGrid(); carBox.classList.add('open'); render(); }
  } catch (e) { /* ignore */ }
})();
