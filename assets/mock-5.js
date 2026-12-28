/* Sample content + renderers for design-5-v2 ("Ledger", second version).
   Started as a copy of mock.js; same illustrative figures, extended with the finance lines a
   daily fuel-station ledger carries (VAT, net sales, fuel cost, margin, average ticket, totals).
   Every derived figure is computed from the same base numbers so the page always adds up. */
(function () {
  'use strict';

  /* Arabic is the default on every fresh visit; a switch to English lasts for the browser tab only. */
  var lang = 'ar';
  try { lang = sessionStorage.getItem('arean.mock.lang') || 'ar'; } catch (e) { /* file:// may block storage */ }
  var forced = (location.search.match(/[?&]lang=(ar|en)\b/) || [])[1];
  if (forced) lang = forced;
  else if (/[?&]embed=1/.test(location.search)) lang = 'ar'; /* index previews are always Arabic */

  var T = {
    product: ['أرين للمحطات', 'AREAN Stations'],
    productLong: ['منصة أرين لإدارة محطات الوقود', 'AREAN fuel-station management platform'],
    skip: ['انتقل إلى المحتوى', 'Skip to content'], mainNav: ['التنقل الرئيسي', 'Main navigation'],
    overview: ['نظرة عامة', 'Overview'], live: ['العمليات المباشرة', 'Live operations'],
    analytics: ['التحليلات', 'Analytics'], operations: ['العمليات', 'Operations'],
    assets: ['الأصول', 'Assets'], users: ['المستخدمون', 'Users'], reports: ['التقارير', 'Reports'],
    audit: ['سجل التدقيق', 'Audit log'], preferences: ['التفضيلات', 'Preferences'],
    configurations: ['الإعدادات', 'Configurations'],
    grpMonitor: ['المتابعة', 'Monitor'], grpOperate: ['التشغيل', 'Operate'], grpControl: ['الرقابة', 'Control'], grpSystem: ['النظام', 'System'],
    search: ['ابحث عن محطة، معاملة، عامل…', 'Search stations, transactions, attendants…'],
    otherLang: ['English', 'العربية'], notifications: ['التنبيهات', 'Notifications'],
    userName: ['سارة العتيبي', 'Sara Alotaibi'], userRole: ['مدير الحساب', 'Account admin'], userInit: ['س', 'S'],
    eyebrow: ['الدفتر اليومي', 'Daily ledger'], weekday: ['الجمعة 25 ديسمبر 2026', 'Friday, 25 December 2026'],
    todayChip: ['اليوم · 25 ديسمبر 2026', 'Today · 25 Dec 2026'], exportBtn: ['تصدير', 'Export'],
    openLive: ['فتح العمليات المباشرة', 'Open live operations'],
    bizDay: ['يوم العمل', 'Business day'], bizOpen: ['مفتوح', 'Open'], bizSince: ['منذ 00:00', 'since 00:00'],
    asOf: ['البيانات حتى', 'Data as of'], asOfV: ['اليوم', 'today'],
    scopeL: ['النطاق', 'Scope'], scopeV: ['جميع المحطات المصرّح لك بها', 'All stations you have access to'], scopeN: ['محطة', 'stations'],
    currencyL: ['المبالغ', 'Amounts'], currencyV: ['ريال سعودي · شاملة ضريبة القيمة المضافة', 'SAR · VAT inclusive'],
    attnTitle: ['أمر واحد يتطلب انتباهك', '1 thing needs your attention'],
    attnBody: ['محطة الخرج غير متصلة بالسحابة منذ 13:42. ما زالت تبيع الوقود بشكل طبيعي، وستتم المزامنة تلقائيًا عند عودة الاتصال.',
      'Al Kharj station has not reached the cloud since 13:42. It is still selling normally and will sync when connectivity returns.'],
    viewStations: ['عرض حالة المحطات', 'View station status'],
    salesToday: ['مبيعات اليوم', 'Sales today'], litres: ['اللترات المباعة', 'Litres sold'],
    txns: ['المعاملات', 'Transactions'], grossProfit: ['إجمالي الربح', 'Gross profit'],
    stationsOnline: ['المحطات المتصلة', 'Stations online'],
    vsYesterday: ['عن نفس الوقت أمس', 'vs. same time yesterday'], vsLastWeek: ['عن الجمعة الماضية', 'vs. last Friday'],
    oneOffline: ['محطة واحدة غير متصلة', '1 station offline'], kharjSince: ['الخرج · منذ 13:42', 'Al Kharj · since 13:42'],
    margin: ['الهامش', 'Margin'], marginOnNet: ['الهامش من الصافي', 'Margin on net'], txnsShort: ['المعاملات', 'Txns'], perLitre: ['للّتر', 'per litre'],
    sar: ['ر.س', 'SAR'], L: ['لتر', 'L'], perL: ['ر.س / لتر', 'SAR / L'],
    salesByHour: ['المبيعات حسب الساعة', 'Sales by hour'], unitK: ['ألف ر.س', 'SAR thousand'], kShort: ['ألف', 'k'],
    today: ['اليوم', 'Today'], yesterday: ['أمس', 'Yesterday'], now: ['الآن', 'Now'],
    peakHour: ['ساعة الذروة اليوم', 'Peak hour today'], sameTimeY: ['نفس الوقت أمس', 'Same time yesterday'],
    fullDayY: ['إجمالي يوم أمس', 'Yesterday, full day'], reached: ['تحقق منه حتى الآن', 'reached so far'],
    statement: ['قائمة اليوم', 'Daily statement'], stmtSub: ['جميع المحطات · ر.س', 'All stations · SAR'],
    salesIncl: ['المبيعات شاملة الضريبة', 'Sales, VAT inclusive'], vat: ['ضريبة القيمة المضافة', 'VAT'],
    netSales: ['صافي المبيعات', 'Net sales'], fuelCost: ['تكلفة الوقود', 'Fuel cost'],
    formula: ['إجمالي الربح = المبيعات − الضريبة − تكلفة الوقود', 'Gross profit = sales − VAT − fuel cost'],
    marginNet: ['الهامش من صافي المبيعات', 'Margin on net sales'], marginL: ['الهامش لكل لتر', 'Margin per litre'],
    avgTicket: ['متوسط الفاتورة', 'Average ticket'], avgTicketShort: ['متوسط الفاتورة', 'Avg. ticket'], avgFill: ['متوسط التعبئة', 'Average fill'],
    byGrade: ['مبيعات الوقود حسب النوع', 'Fuel sales by grade'], paymentTypes: ['طرق الدفع', 'Payment types'],
    stationsTitle: ['أداء المحطات', 'Station performance'], pumps: ['المضخات', 'Pumps'], tanks: ['الخزانات', 'Tanks'],
    prices: ['أسعار البيع', 'Pump prices'], alerts: ['سجل التنبيهات', 'Alerts log'], seeAll: ['عرض الكل', 'See all'],
    seeAnalytics: ['عرض التحليلات الكاملة', 'See full analytics'],
    liveStation: ['محطة العليا · الرياض', 'Al Olaya station · Riyadh'], liveLabel: ['مباشر', 'Live'],
    station: ['المحطة', 'Station'], sales: ['المبيعات', 'Sales'], share: ['الحصة', 'Share'],
    litresShort: ['اللترات', 'Litres'], change: ['التغيّر', 'Change'], sortBy: ['فرز حسب', 'Sort by'],
    online: ['متصلة', 'Online'], offline: ['غير متصلة', 'Offline'], lastSync: ['آخر مزامنة 13:42', 'last synced 13:42'],
    others: ['7 محطات أخرى', '7 other stations'], othersSub: ['جميعها متصلة', 'all online'],
    total: ['الإجمالي', 'Total'], totalStations: ['12 محطة', '12 stations'],
    pump: ['المضخة', 'Pump'], tank: ['الخزان', 'Tank'], lowLevel: ['مستوى منخفض', 'Low level'],
    preset: ['مبلغ محدد', 'preset'], ready: ['جاهزة للتزويد', 'Ready to fuel'], outOfService: ['خارج الخدمة منذ 09:10', 'Out of service since 09:10'],
    ofCap: ['من', 'of'], room: ['المتاح للتوريد', 'Room for delivery'], reorder: ['حد إعادة الطلب 25%', 'Reorder point 25%'],
    g91: ['بنزين 91', 'Gasoline 91'], g95: ['بنزين 95', 'Gasoline 95'], g98: ['بنزين 98', 'Gasoline 98'], gdiesel: ['ديزل', 'Diesel'],
    diesel: ['ديزل', 'DSL'],
    mada: ['مدى', 'Mada'], cash: ['نقدًا', 'Cash'], credit: ['بطاقة ائتمان', 'Credit card'], fleet: ['بطاقات الأسطول', 'Fleet cards'],
    IDLE: ['خامل', 'Idle'], AUTHORIZED: ['مصرّح', 'Authorised'], DISPENSING: ['جارٍ التزويد', 'Dispensing'],
    COMPLETED: ['بانتظار الدفع', 'Awaiting payment'], PAID: ['مدفوع', 'Paid'], MAINTENANCE: ['صيانة', 'Maintenance'],
    a1: ['محطة الخرج غير متصلة', 'Al Kharj station is offline'], a1s: ['منذ 13:42 · المبيعات تُحفظ محليًا', 'Since 13:42 · sales are stored locally'],
    a2: ['الخزان 3 (ديزل) عند 18٪', 'Tank 3 (diesel) is at 18%'], a2s: ['محطة العليا · اطلب توريدًا', 'Al Olaya station · order a delivery'],
    a3: ['تحديث أسعار مجدول', 'Price update scheduled'], a3s: ['غدًا 00:00 · 12 محطة', 'Tomorrow 00:00 · 12 stations'],
    crit: ['حرج', 'Critical'], warn: ['تحذير', 'Warning'], info: ['إشعار', 'Notice'],
    actReview: ['مراجعة', 'Review'], actOrder: ['طلب توريد', 'Order delivery'], actPlan: ['عرض الخطة', 'View plan'],
    priceNote: ['شاملة الضريبة · سارية منذ 1 ديسمبر 2026', 'VAT inclusive · in effect since 1 Dec 2026'],
    priceNext: ['التحديث القادم: غدًا 00:00', 'Next update: tomorrow 00:00'],
    footNote: ['بيانات توضيحية لأغراض العرض. المبالغ بالريال السعودي وتشمل ضريبة القيمة المضافة 15٪ ما لم يُذكر غير ذلك.',
      'Sample data for illustration. Amounts are in SAR and include 15% VAT unless stated otherwise.']
  };
  /* Second layer: what international forecourt systems do badly and this overview does on purpose —
     a ranked attention queue (incidents, not raw alarms), data freshness on every live block,
     day close and shifts, price-rollout confirmation, wetstock variance with a cause hypothesis.
     Strings with signed or symbol-carrying numbers hold their own .num span so bidi cannot reorder them. */
  var T2 = {
    search: ['ابحث: محطة، مضخة، خزان، رقم معاملة…', 'Search: station, pump, tank, transaction no.…'],
    queueTitle: ['يتطلب انتباهك الآن', 'Needs attention now'],
    queueSub: ['23 إنذارًا خامًا دُمجت في 3 حالات · مرتبة حسب الأثر المالي والسلامة', '23 raw alarms merged into 3 incidents · ranked by money and safety impact'],
    allIncidents: ['كل الحالات', 'All incidents'],
    openFor: ['مفتوحة منذ', 'Open for'], merged: ['إنذارات مدمجة', 'alarms merged'], owner: ['المسؤول', 'Owner'],
    unassigned: ['غير مُسندة', 'Unassigned'], assign: ['إسناد', 'Assign'],
    q1t: ['خزان الديزل 3 في محطة العليا سينفد قبل وصول التوريد', 'Diesel tank 3 at Al Olaya will run dry before its delivery'],
    q1d: ['المتبقي 5,400 لتر (18٪) يكفي نحو 13 ساعة بمعدل السحب الحالي 420 لترًا في الساعة، أي حتى 06:00 تقريبًا. التوريد المحجوز (20,000 لتر) يصل 09:00.',
      '5,400 L left (18%) lasts about 13 h at the current 420 L/h, to roughly 06:00. The booked delivery (20,000 L) arrives at 09:00.'],
    q1c: ['إنذار حقيقي · أكدته قراءتان متتاليتان للمجس', 'Real alarm · confirmed by two consecutive gauge readings'],
    q1u: ['ر.س / ساعة', 'SAR / h'], q1i: ['مبيعات ديزل مهددة عند النفاد', 'diesel sales at risk once empty'],
    q1age: ['ساعة و50 دقيقة', '1 h 50 min'], q1a: ['تقديم موعد التوريد', 'Bring delivery forward'],
    q2t: ['محطة الخرج غير متصلة بالسحابة منذ 13:42', 'Al Kharj station has been offline since 13:42'],
    q2d: ['المحطة ما زالت تبيع وتحفظ مبيعاتها محليًا، وستتم المزامنة تلقائيًا عند عودة الاتصال. أرقامها في هذه الصفحة هي آخر ما وصل.',
      'The station is still selling and storing its sales locally; it will sync on its own when the link returns. Its figures on this page are last-known.'],
    q2c: ['السبب المرجح: انقطاع الاتصال، وليس عطلًا في المحطة', 'Likely cause: connectivity, not a station fault'],
    q2i: ['مبيعات لم تدخل الإجمالي بعد (تقدير)', 'sales not yet in the totals (estimate)'],
    q2o: ['خالد الحربي · مشرف المنطقة', 'Khalid Alharbi · Regional supervisor'],
    q2age: ['3 ساعات و18 دقيقة', '3 h 18 min'], q2a: ['اتصل بالمحطة', 'Call station'], q2b: ['إقرار مع ذكر السبب', 'Acknowledge with reason'],
    q3t: ['نقص 184 لترًا من بنزين 95 في محطة الملز', 'Gasoline 95 is 184 L short at Al Malaz'],
    q3d: ['الفرق بين الدفتري والمقاس <span class="num">−1.3%</span>، خارج حد التسامح <span class="num">±0.5%</span>. توريد الساعة 08:20 فُوتر 20,000 لتر وقيس 19,816 لترًا.',
      'Book vs. measured is <span class="num">−1.3%</span>, outside the <span class="num">±0.5%</span> tolerance. The 08:20 delivery was billed 20,000 L and measured 19,816 L.'],
    q3c: ['السبب المرجح: توريد ناقص، وليس تسربًا أو انحراف عداد', 'Likely cause: short delivery, not a leak or meter drift'],
    q3i: ['قيمة النقص بسعر البيع', 'value of the shortfall at pump price'],
    q3age: ['8 ساعات و40 دقيقة', '8 h 40 min'], q3a: ['فتح التسوية', 'Open reconciliation'],
    calm: ['9 من 12 محطة تعمل بشكل طبيعي · لا إنذارات سلامة', '9 of 12 stations are running normally · no safety alarms'],
    oneOffline: ['محطة واحدة غير متصلة', '1 station offline'], kharjSince: ['الخرج · آخر مزامنة 13:42', 'Al Kharj · last synced 13:42'],
    frNet: ['حتى 17:00 · 11 من 12 محطة', 'To 17:00 · 11 of 12 stations'],
    frPumps: ['مباشر · قبل ثانيتين', 'Live · 2 s ago'], frTanks: ['قراءة المجس قبل 4 دقائق', 'Gauge read 4 min ago'],
    lastKnown: ['آخر قيمة معروفة 13:42', 'last known 13:42'],
    staleNote: ['الإجمالي يشمل محطة الخرج حتى 13:42 فقط. القيم الباهتة هي آخر ما وصل، وليست قيمًا حالية.', 'Totals include Al Kharj only up to 13:42. Muted values are last-known, not current.'],
    lastFriday: ['الجمعة الماضية، نفس الوقت', 'Last Friday, same time'],
    closeTitle: ['إقفال اليوم والورديات', 'Day close & shifts'],
    cOk: ['أُقفلت في موعدها بلا فروقات', 'closed on time, no variance'], cVar: ['إقفال بفروقات', 'closed with a variance'],
    cLate: ['وردية تأخر إقفالها', 'shift close overdue'], cUnk: ['غير معروفة · غير متصلة', 'unknown · offline'],
    item: ['البند', 'Item'], status: ['الحالة', 'Status'], cashVar: ['فرق النقد', 'Cash variance'], volVar: ['فرق الكميات', 'Volume variance'],
    dayClose24: ['إقفال يوم 24 ديسمبر', 'Day close, 24 Dec'], morningShift: ['الوردية الصباحية', 'Morning shift'],
    dc1: ['أُقفل 00:12 بفروقات', 'Closed 00:12 with a variance'], dc1a: ['فتح الفروقات', 'Open discrepancy'], short: ['عجز', 'short'],
    dc2: ['تأخر الإقفال 3 ساعات', 'Close overdue by 3 h'], dc2a: ['تذكير المدير', 'Remind manager'],
    dc3: ['غير معروفة · آخر مزامنة 13:42', 'Unknown · last synced 13:42'],
    rollTitle: ['تعميم الأسعار', 'Price rollout'], rollSub: ['يسري غدًا 00:00 · بعد 7 ساعات', 'Effective tomorrow 00:00 · in 7 h'],
    rollState: ['الخطة معتمدة ومجدولة', 'Plan approved and scheduled'],
    rollConf: ['محطات أكدت استلام القائمة الجديدة', 'stations have confirmed the new price list'],
    newPrices: ['القائمة الجديدة', 'New price list'], noChange: ['بلا تغيير', 'no change'],
    lagging: ['المحطات المتأخرة', 'Lagging stations'],
    rk1: ['غير متصلة · ستستلم القائمة فور عودة الاتصال', 'Offline · receives the list as soon as it reconnects'],
    rk2: ['أُرسلت 16:20 · بلا تأكيد منذ 40 دقيقة', 'Sent 16:20 · unconfirmed for 40 min'], resend: ['إعادة الإرسال', 'Resend'],
    rawdah: ['محطة الروضة', 'Al Rawdah'], yarmouk: ['محطة اليرموك', 'Al Yarmouk'], kharj: ['محطة الخرج', 'Al Kharj'],
    lgConf: ['أكدت', 'Confirmed'], lgPend: ['بانتظار التأكيد', 'Awaiting confirmation'], lgOff: ['غير متصلة', 'Offline'],
    wetTitle: ['فروقات المخزون', 'Wetstock variance'], wetSub: ['الدفتري مقابل المقاس · اليوم', 'Book vs. measured · today'],
    within: ['ضمن الحد', 'Within tolerance'], investigate: ['للتحقق', 'Investigate'], net: ['الصافي', 'Net'],
    wetTol: ['حد التسامح <span class="num">±0.5%</span> من الكميات المباعة.', 'Tolerance is <span class="num">±0.5%</span> of litres sold.'],
    wetCause: ['بنزين 95: السبب المرجح توريد ناقص في محطة الملز (08:20). لا مؤشرات على تسرب، فالفرق ثابت منذ التوريد.',
      'Gasoline 95: likely a short delivery at Al Malaz (08:20). No sign of a leak; the gap has been flat since the delivery.'],
    hStock: ['ساعة من المخزون', 'h of stock'], days7: ['أكثر من 7 أيام', 'more than 7 days'], about: ['نحو', 'about'],
    ullage: ['الفراغ', 'Ullage'], water: ['الماء', 'Water'], mm: ['مم', 'mm'], temp: ['الحرارة', 'Temp.'],
    tk3: ['التوريد المحجوز 20,000 لتر يتسع له الخزان، لكنه يصل 09:00، أي بعد النفاد بنحو 3 ساعات.', 'The booked 20,000 L delivery fits the free space, but lands at 09:00, about 3 h after empty.'],
    reorder: ['حد إعادة الطلب 25%', 'Reorder point 25%'],
    nozzle: ['الفوهة', 'Nozzle'], unpaid: ['غير مدفوعة منذ', 'Unpaid for']
  };
  Object.keys(T2).forEach(function (k) { T[k] = T2[k]; });

  function t(k) { var v = T[k]; return v ? v[lang === 'ar' ? 0 : 1] : k; }
  function n(x, d) { return x.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function num(s) { return '<span class="num">' + s + '</span>'; }
  function mmss(x) { var m = Math.floor(x / 60), c = x % 60; return (m < 10 ? '0' : '') + m + ':' + (c < 10 ? '0' : '') + c; }
  function hh(h) { return (h < 10 ? '0' : '') + h + ':00'; }

  var I = {
    overview: 'M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z',
    analytics: 'M4 20V10M10 20V4M16 20v-8M2 20h20',
    operations: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
    assets: 'M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M8 7h6v4H8zM15 10l3 2v6a1.5 1.5 0 0 0 3 0V9l-3-3',
    users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3.5a4 4 0 0 1 0 7.5M19 14.5a6 6 0 0 1 3 6.5',
    reports: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',
    audit: 'M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3 9M3 4v5h5M12 7.5V12l3 2',
    preferences: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4',
    configurations: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12a7 7 0 0 0-.1-1.3l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2.2-1.3L14 3h-4l-.4 2.4a7 7 0 0 0-2.2 1.3l-2.3-.9-2 3.4 2 1.5a7 7 0 0 0 0 2.6l-2 1.5 2 3.4 2.3-.9a7 7 0 0 0 2.2 1.3L10 21h4l.4-2.4a7 7 0 0 0 2.2-1.3l2.3.9 2-3.4-2-1.5c.1-.4.1-.9.1-1.3z',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
    globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.6 5.6 3.6 9s-1.1 6.4-3.6 9c-2.5-2.6-3.6-5.6-3.6-9S9.5 5.6 12 3z',
    bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
    warn: 'M12 4l9 16H3zM12 10v5M12 17.5v.5',
    drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
    download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    circle: 'M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14z',
    key: 'M9 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12.5 11H21M18 11v3',
    card: 'M3 6h18v12H3zM3 10h18M7 15h4',
    check: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l3 3 5-6',
    wrench: 'M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-2-2z',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5v.5',
    signal: 'M4 20v-4M9 20v-8M14 20V8M19 20V4', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    scale: 'M12 4v16M7 20h10M5 8h14M5 8l-3 6a3 3 0 0 0 6 0zM19 8l-3 6a3 3 0 0 0 6 0z',
    sort: 'M8 10l4-4 4 4M8 14l4 4 4-4', sortDown: 'M7 9l5 6 5-6', sortUp: 'M7 15l5-6 5 6'
  };
  function ico(name, cls) {
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + I[name] + '"/></svg>';
  }

  /* ---- base figures (same as the first version) ---- */
  var HOURS = [2.1, 1.4, 0.9, 0.7, 1.2, 3.8, 7.9, 11.2, 10.4, 9.1, 8.6, 9.8, 12.4, 11.1, 9.6, 10.9, 12.8];
  /* yesterday, hour 15 trimmed 9.9 -> 9.7 so the 17-hour sum is 114.3k = 123.9k / 1.084, i.e. the +8.4% of the KPI */
  var PREV = [1.8, 1.2, 1.0, 0.6, 1.0, 3.2, 7.1, 10.3, 9.9, 8.8, 8.1, 9.0, 11.2, 10.6, 9.2, 9.7, 11.6, 13.4, 14.1, 12.2, 9.4, 6.8, 4.3, 2.9];
  var SALES = 123900, LITRES = 58400, TXNS = 1980, GP = 14650, VAT_RATE = 0.15;
  var NET = SALES / (1 + VAT_RATE), VAT = SALES - NET, COST = NET - GP;
  var Y_SAME = 114300, Y_FULL = 177400;

  var NAV = [['grpMonitor', ['overview', 'analytics']], ['grpOperate', ['operations', 'assets']], ['grpControl', ['users', 'reports', 'audit']], ['grpSystem', ['preferences', 'configurations']]];
  var GRADES = [['91', 52, 30368], ['95', 24, 14016], ['diesel', 21, 12264], ['98', 3, 1752]];
  var PAYS = [['mada', 46, 56994], ['cash', 27, 33453], ['credit', 15, 18585], ['fleet', 12, 14868]];
  /* name, city, online, sales, litres, txns, change vs same time yesterday (%) */
  var STATIONS = [
    [['محطة العليا', 'Al Olaya'], ['الرياض', 'Riyadh'], 1, 21480, 10130, 342, 12.4],
    [['محطة النخيل', 'Al Nakheel'], ['جدة', 'Jeddah'], 1, 18910, 8920, 301, 10.8],
    [['محطة الملز', 'Al Malaz'], ['الرياض', 'Riyadh'], 1, 16240, 7660, 263, 9.9],
    [['محطة الشاطئ', 'Al Shati'], ['الدمام', 'Dammam'], 1, 14070, 6640, 228, 8.7],
    [['محطة الخرج', 'Al Kharj'], ['الخرج', 'Al Kharj'], 0, 6120, 2890, 97, -27.1]
  ];
  var OTHERS = [47080, 22160, 749, 12.1];           /* the remaining 7 stations: total minus the five above */
  /* pump, state, grade, amount, litres, nozzle in use */
  var PUMPS = [
    [1, 'DISPENSING', '91', 31.40, 14.4, 1], [2, 'IDLE', '91'], [3, 'COMPLETED', '95', 46.60, 20.0, 2], [4, 'PAID', '91', 87.20, 40.0, 1],
    [5, 'AUTHORIZED', 'diesel', 100.00, null, 1], [6, 'DISPENSING', 'diesel', 58.10, 35.0, 2], [7, 'IDLE', '95'], [8, 'MAINTENANCE', '98']
  ];
  var unpaidSecs = 134;                                /* pump 3 has been waiting for payment 02:14 */
  var STATE_ICO = { IDLE: 'circle', AUTHORIZED: 'key', DISPENSING: 'drop', COMPLETED: 'card', PAID: 'check', MAINTENANCE: 'wrench' };
  var STATE_ORDER = ['DISPENSING', 'AUTHORIZED', 'COMPLETED', 'PAID', 'IDLE', 'MAINTENANCE'];
  /* number, grade, % full, litres, capacity */
  /* ..., hours of stock at the current draw (null = more than a week), water mm, temperature C */
  var TANKS = [[1, '91', 72, 21600, 30000, 70, 0, 21.8], [2, '95', 48, 14400, 30000, 96, 0, 22.1], [3, 'diesel', 18, 5400, 30000, 13, 4, 21.6], [4, '98', 64, 9600, 15000, null, 0, 22.0]];
  var NEWP = [['91', 2.18, 2.18], ['95', 2.33, 2.36], ['diesel', 1.66, 1.69], ['98', 4.03, 4.03]];   /* current -> tomorrow 00:00 */
  var WET = [['91', -38], ['95', -184], ['diesel', 21], ['98', -4]];                                  /* book vs measured litres, same order as GRADES */
  var LF_SAME = 120175;                                                                               /* last Friday to 17:00 = 123,900 / 1.031 */
  var PRICES = [['91', 2.18], ['95', 2.33], ['diesel', 1.66], ['98', 4.03]];
  var sort = { key: 'sales', dir: -1 };

  function grade(g) {
    return '<span class="grade g-' + g + (g === 'diesel' ? ' txt">' + t('diesel') : '">' + g) + '</span>';
  }
  function delta(d) {
    return '<span class="delta ' + (d > 0 ? 'up' : 'down') + '"><i aria-hidden="true">' + (d > 0 ? '▲' : '▼') + '</i>' + num(Math.abs(d).toFixed(1) + '%') + '</span>';
  }
  function sep() { return '<i class="sep" aria-hidden="true">·</i>'; }

  var R = {
    nav: function (el) {
      el.setAttribute('aria-label', t('mainNav'));
      return NAV.map(function (g, gi) {
        return '<div class="nav-group"><h3>' + t(g[0]) + '</h3>' + g[1].map(function (k, i) {
          var on = !gi && !i;
          return '<a href="#" class="nav-item' + (on ? ' is-active' : '') + '"' + (on ? ' aria-current="page"' : '') + '>' + ico(k) + '<span>' + t(k) + '</span></a>';
        }).join('') + '</div>';
      }).join('');
    },
    mnav: function (el) {
      el.setAttribute('aria-label', t('mainNav'));
      var out = '';
      NAV.forEach(function (g, gi) { g[1].forEach(function (k, i) { out += '<a href="#"' + (!gi && !i ? ' class="is-active" aria-current="page"' : '') + '>' + t(k) + '</a>'; }); });
      return out;
    },
    sidefoot: function () {
      return '<div class="biz"><span class="live-dot"></span><div><b>' + t('bizDay') + ' · ' + t('bizOpen') + '</b><small>' + t('weekday') + '</small></div></div>' +
        '<p>' + t('productLong') + '</p>';
    },
    tools: function () {
      return '<label class="search" for="q">' + ico('search') + '<input id="q" type="search" placeholder="' + t('search') + '"><kbd aria-hidden="true">/</kbd></label><span class="spacer"></span>' +
        '<button class="tool" type="button" data-act="lang">' + ico('globe') + '<span>' + t('otherLang') + '</span></button>' +
        '<button class="tool" type="button" aria-label="' + t('notifications') + '">' + ico('bell') + '<i class="badge">3</i></button>' +
        '<div class="user"><span class="avatar">' + t('userInit') + '</span><span class="user-t"><b>' + t('userName') + '</b><small>' + t('userRole') + '</small></span></div>';
    },
    pagehead: function () {
      return '<div class="ph-title"><p class="eyebrow"><span>' + t('eyebrow') + '</span>' + sep() + '<span>' + t('weekday') + '</span></p><h1>' + t('overview') + '</h1></div>' +
        '<div class="actions">' +
        '<button class="btn ghost" type="button">' + ico('calendar') + t('todayChip') + '</button>' +
        '<button class="btn" type="button">' + ico('download') + t('exportBtn') + '</button>' +
        '<button class="btn primary" type="button"><span class="live-dot"></span>' + t('openLive') + '</button></div>';
    },
    meta: function () {
      return '<dl class="meta">' +
        '<div><dt>' + t('bizDay') + '</dt><dd><span class="state-ok"><i></i>' + t('bizOpen') + '</span> ' + t('bizSince') + '</dd></div>' +
        '<div><dt>' + t('asOf') + '</dt><dd>' + num('17:00') + sep() + num('11 / 12') + ' ' + t('scopeN') + '</dd></div>' +
        '<div><dt>' + t('scopeL') + '</dt><dd>' + t('scopeV') + '</dd></div>' +
        '<div><dt>' + t('currencyL') + '</dt><dd>' + t('currencyV') + '</dd></div></dl>';
    },
    /* incidents, not alarms: ranked by impact, each with cause, owner, age and a next action */
    queue: function () {
      var Q = [
        { sev: 'crit', ic: 'drop', k: 'q1', n: 6, v: '≈ 700', u: t('q1u'), owner: null, second: 'assign' },
        { sev: 'warn', ic: 'signal', k: 'q2', n: 14, v: '≈ 2,280', u: t('sar'), owner: t('q2o'), second: 'q2b' },
        { sev: 'warn', ic: 'scale', k: 'q3', n: 3, v: '429', u: t('sar'), owner: null, second: 'assign' }
      ];
      return '<ol class="queue">' + Q.map(function (q, i) {
        return '<li class="' + q.sev + '"><span class="q-rank num" aria-hidden="true">' + (i + 1) + '</span>' +
          '<div class="q-body"><p class="q-meta"><span class="sev">' + ico(q.sev === 'crit' ? 'warn' : q.ic) + t(q.sev) + '</span>' +
          '<span>' + t('openFor') + ' ' + t(q.k + 'age') + '</span><span>' + num(q.n) + ' ' + t('merged') + '</span></p>' +
          '<h3>' + t(q.k + 't') + '</h3><p class="q-detail">' + t(q.k + 'd') + '</p><p class="q-cause">' + t(q.k + 'c') + '</p></div>' +
          '<div class="q-impact"><b><span class="num">' + q.v + '</span><small>' + q.u + '</small></b><span>' + t(q.k + 'i') + '</span></div>' +
          '<div class="q-act"><p class="q-owner"><span>' + t('owner') + '</span>' + (q.owner ? '<b>' + q.owner + '</b>' : '<b class="none">' + t('unassigned') + '</b>') + '</p>' +
          '<div><button class="btn sm' + (i ? '' : ' primary') + '" type="button">' + t(q.k + 'a') + '</button><a class="lnk" href="#">' + t(q.second) + '</a></div></div></li>';
      }).join('') + '</ol><p class="calm">' + ico('check') + t('calm') + '</p>';
    },
    dayclose: function () {
      var li = lang === 'ar' ? 0 : 1;
      function row(st, item, cls, status, cash, vol, act, stale) {
        return '<tr' + (stale ? ' class="stale"' : '') + '><th scope="row"><span class="st-name"><b>' + STATIONS[st][0][li] + '</b></span><small>' + item + '</small></th>' +
          '<td><span class="state-' + cls + '"><i></i>' + status + '</span></td><td class="r" data-l="' + t('cashVar') + '">' + cash + '</td><td class="r c-opt">' + vol + '</td>' +
          '<td class="r"><a class="lnk" href="#">' + act + '</a></td></tr>';
      }
      var dash = '<span class="num dash">—</span>';
      return '<ul class="tally"><li class="ok"><b class="num">9</b><span>' + ico('check') + t('cOk') + '</span></li>' +
        '<li><b class="num">1</b><span>' + t('cVar') + '</span></li><li><b class="num">1</b><span>' + t('cLate') + '</span></li><li><b class="num">1</b><span>' + t('cUnk') + '</span></li></ul>' +
        '<div class="tbl-wrap"><table class="compact"><thead><tr><th scope="col">' + t('station') + '</th><th scope="col">' + t('status') + '</th>' +
        '<th scope="col" class="r">' + t('cashVar') + ' <small>' + t('sar') + '</small></th><th scope="col" class="r c-opt">' + t('volVar') + '</th><th scope="col"></th></tr></thead><tbody>' +
        row(1, t('dayClose24'), 'warn', t('dc1'), '<span class="num neg">(180.00)</span> <small>' + t('short') + '</small>', num('+12') + ' <small>' + t('L') + '</small>', t('dc1a')) +
        row(3, t('morningShift') + sep() + num('06:00–14:00'), 'warn', t('dc2'), dash, dash, t('dc2a')) +
        row(4, t('morningShift') + sep() + num('06:00–14:00'), 'stale', t('dc3'), dash, dash, t('q2a'), 1) +
        '</tbody></table></div>';
    },
    rollout: function () {
      var cells = '';
      for (var i = 0; i < 12; i++) cells += '<i class="' + (i < 9 ? 'ok' : i < 11 ? 'pend' : 'off') + '"></i>';
      function lag(name, city, note, act, off) {
        return '<li' + (off ? ' class="stale"' : '') + '><div><b>' + name + '</b><small>' + city + sep() + note + '</small></div>' + (act ? '<a class="lnk" href="#">' + act + '</a>' : '') + '</li>';
      }
      return '<div class="roll"><div class="roll-new"><h3>' + t('newPrices') + '</h3>' + NEWP.map(function (p) {
        var d = p[2] - p[1];
        return '<div class="np">' + grade(p[0]) + '<span class="num old">' + n(p[1], 2) + '</span><span class="arr" aria-hidden="true">→</span><b class="num">' + n(p[2], 2) + '</b>' +
          (d ? '<span class="num chg">+' + d.toFixed(2) + '</span>' : '<span class="same">' + t('noChange') + '</span>') + '</div>';
      }).join('') + '<p class="note">' + t('rollState') + '</p></div>' +
        '<div class="roll-conf"><p class="roll-fig"><b class="num">9<span> / 12</span></b><span>' + t('rollConf') + '</span></p>' +
        '<div class="roll-bar" aria-hidden="true">' + cells + '</div>' +
        '<p class="roll-key"><span><i class="ok"></i>' + t('lgConf') + ' ' + num(9) + '</span><span><i class="pend"></i>' + t('lgPend') + ' ' + num(2) + '</span><span><i class="off"></i>' + t('lgOff') + ' ' + num(1) + '</span></p>' +
        '<h3>' + t('lagging') + '</h3><ul class="lag">' +
        lag(t('rawdah'), lang === 'ar' ? 'جدة' : 'Jeddah', t('rk2'), t('resend')) +
        lag(t('yarmouk'), lang === 'ar' ? 'الرياض' : 'Riyadh', t('rk2'), t('resend')) +
        lag(t('kharj'), lang === 'ar' ? 'الخرج' : 'Al Kharj', t('rk1'), '', 1) + '</ul></div></div>';
    },
    wetstock: function () {
      var tot = 0;
      function line(chip, v, base, sum) {
        var pct = v / base * 100, out = Math.abs(pct) > 0.5;
        return '<div class="wet-row' + (sum ? ' sum' : '') + (out ? ' out' : '') + '">' + chip + '<span class="v">' + num((v > 0 ? '+' : v < 0 ? '−' : '') + n(Math.abs(v))) + ' ' + t('L') + '</span>' +
          '<span class="p num">' + (pct > 0 ? '+' : '−') + Math.abs(pct).toFixed(2) + '%</span>' +
          '<span class="s">' + (out ? ico('warn') + t('investigate') : t('within')) + '</span></div>';
      }
      return '<div class="wet">' + WET.map(function (w, i) { tot += w[1]; return line(grade(w[0]), w[1], GRADES[i][2]); }).join('') +
        line('<b>' + t('net') + '</b>', tot, LITRES, 1) + '</div>' +
        '<p class="cause">' + t('wetCause') + '</p><p class="note">' + t('wetTol') + '</p>';
    },
    kpis: function () {
      var sarU = t('sar');
      var K = [
        { k: 'salesToday', v: n(SALES), u: sarU, d: 8.4, hero: 1,
          sub: t('yesterday') + ' ' + num(n(Y_SAME)) + sep() + delta(3.1) + ' ' + t('vsLastWeek') },
        { k: 'grossProfit', v: n(GP), u: sarU, d: 6.2,
          sub: t('marginOnNet') + ' ' + num((GP / NET * 100).toFixed(1) + '%') },
        { k: 'litres', v: n(LITRES), u: t('L'), d: 5.1,
          sub: t('avgFill') + ' ' + num((LITRES / TXNS).toFixed(1)) + ' ' + t('L') },
        { k: 'txns', v: n(TXNS), u: '', d: -1.8,
          sub: t('avgTicket') + ' ' + num(n(SALES / TXNS, 2)) + ' ' + sarU },
        { k: 'stationsOnline', v: '11', of: '12', note: 1, sub: t('kharjSince') }
      ];
      return K.map(function (k) {
        var l1 = k.note ? '<span class="state-warn"><i></i>' + t('oneOffline') + '</span>' : delta(k.d) + '<span>' + t('vsYesterday') + '</span>';
        return '<div class="kpi' + (k.hero ? ' hero' : '') + '"><div class="kpi-label">' + t(k.k) + '</div>' +
          '<div class="kpi-value"><b class="num">' + k.v + (k.of ? '<span class="of"> / ' + k.of + '</span>' : '') + '</b>' + (k.u ? '<small>' + k.u + '</small>' : '') + '</div>' +
          '<div class="kpi-foot">' + l1 + '</div><div class="kpi-sub">' + k.sub + '</div></div>';
      }).join('');
    },
    chart: function () {
      var peak = HOURS.indexOf(Math.max.apply(null, HOURS));
      var pct = Math.round(SALES / Y_FULL * 100);
      return '<div class="chart-wrap" data-chart></div>' +
        '<dl class="facts">' +
        '<div><dt>' + t('peakHour') + '</dt><dd>' + num(hh(peak)) + '<small>' + num(n(HOURS[peak] * 1000)) + ' ' + t('sar') + '</small></dd></div>' +
        '<div><dt>' + t('lastFriday') + '</dt><dd>' + num(n(LF_SAME)) + '<small>' + t('sar') + '</small>' + delta(3.1) + '</dd></div>' +
        '<div><dt>' + t('fullDayY') + '</dt><dd>' + num(n(Y_FULL)) + '<small>' + t('sar') + '</small></dd>' +
        '<div class="pace"><span class="pace-bar"><i style="--pct:' + pct + '%"></i></span><span>' + num(pct + '%') + ' ' + t('reached') + '</span></div></div></dl>';
    },
    statement: function () {
      function row(cls, label, v, neg, note) {
        return '<div class="st-row ' + cls + '"><dt>' + label + (note ? ' <small>' + note + '</small>' : '') + '</dt><dd class="num">' + (neg ? '(' : '') + n(v, 2) + '<i' + (neg ? '' : ' class="ph"') + '>)</i></dd></div>';
      }
      return '<dl class="stmt">' +
        row('', t('salesIncl'), SALES) +
        row('minus', t('vat'), VAT, 1, num('15%')) +
        row('subtotal', t('netSales'), NET) +
        row('minus', t('fuelCost'), COST, 1) +
        row('total', t('grossProfit'), GP) + '</dl>' +
        '<p class="formula">' + t('formula') + '</p>' +
        '<dl class="ratios">' +
        '<div><dt>' + t('marginNet') + '</dt><dd>' + num((GP / NET * 100).toFixed(1) + '%') + '</dd></div>' +
        '<div><dt>' + t('marginL') + '</dt><dd>' + num((GP / LITRES).toFixed(3)) + '<small>' + t('sar') + '</small></dd></div>' +
        '<div><dt>' + t('avgTicket') + '</dt><dd>' + num(n(SALES / TXNS, 2)) + '<small>' + t('sar') + '</small></dd></div>' +
        '<div><dt>' + t('avgFill') + '</dt><dd>' + num((LITRES / TXNS).toFixed(1)) + '<small>' + t('L') + '</small></dd></div></dl>';
    },
    grades: function () {
      return '<div class="grades">' + GRADES.map(function (g) {
        return '<div class="grade-row">' + grade(g[0]) + '<span class="nm">' + t('g' + g[0]) + '</span><span class="v">' + num(n(g[2])) + ' ' + t('L') + '</span><b class="num">' + g[1] + '%</b>' +
          '<span class="bar g-' + g[0] + '"><i style="--pct:' + g[1] + '%"></i></span></div>';
      }).join('') +
        '<div class="grade-row sum"><span class="nm">' + t('total') + '</span><span class="v">' + num(n(LITRES)) + ' ' + t('L') + '</span><b class="num">100%</b></div></div>';
    },
    payments: function () {
      return '<div class="pays"><div class="pay-bar" aria-hidden="true">' + PAYS.map(function (p, i) { return '<i class="p' + (i + 1) + '" style="--w:' + p[1] + '"></i>'; }).join('') + '</div>' +
        PAYS.map(function (p, i) {
          return '<div class="pay-row p' + (i + 1) + '"><span class="dot"></span><span class="nm">' + t(p[0]) + '</span><span class="v">' + num(n(p[2])) + '</span><b class="num">' + p[1] + '%</b></div>';
        }).join('') +
        '<div class="pay-row sum"><span class="nm">' + t('total') + ' <small>' + t('sar') + '</small></span><span class="v">' + num(n(SALES)) + '</span><b class="num">100%</b></div></div>';
    },
    stations: function () {
      var li = lang === 'ar' ? 0 : 1;
      var val = { name: function (s) { return s[0][li]; }, sales: function (s) { return s[3]; }, share: function (s) { return s[3]; }, litres: function (s) { return s[4]; },
        txns: function (s) { return s[5]; }, avg: function (s) { return s[3] / s[5]; }, change: function (s) { return s[6]; } };
      var rows = STATIONS.slice().sort(function (a, b) {
        var x = val[sort.key](a), y = val[sort.key](b);
        return (typeof x === 'string' ? x.localeCompare(y, lang) : x - y) * sort.dir;
      });
      function th(key, label, cls) {
        var on = sort.key === key;
        return '<th scope="col" class="' + (cls || '') + '"' + (on ? ' aria-sort="' + (sort.dir > 0 ? 'ascending' : 'descending') + '"' : '') + '>' +
          '<button type="button" data-sort="' + key + '" title="' + t('sortBy') + ' ' + label + '"><span>' + label + '</span>' + ico(on ? (sort.dir > 0 ? 'sortUp' : 'sortDown') : 'sort') + '</button></th>';
      }
      function cells(sales, litres, txns, d, bar) {
        var share = sales / SALES * 100;
        return '<td class="r"><b class="num fig">' + n(sales) + '</b></td>' +
          '<td class="r c-opt"><span class="share">' + num(share.toFixed(1) + '%') + (bar ? '<i style="--pct:' + Math.min(100, share * 5).toFixed(0) + '%"></i>' : '<i class="none"></i>') + '</span></td>' +
          '<td class="r c-opt">' + num(n(litres)) + '</td><td class="r c-opt2">' + num(n(txns)) + '</td>' +
          '<td class="r c-opt">' + num(n(sales / txns, 2)) + '</td><td class="r">' + delta(d) + '</td>';
      }
      return '<div class="tbl-wrap"><table><thead><tr><th scope="col" class="c-rank c-opt">#</th>' + th('name', t('station')) +
        th('sales', t('sales') + ' <small>' + t('sar') + '</small>', 'r') + th('share', t('share'), 'r c-opt') + th('litres', t('litresShort'), 'r c-opt') +
        th('txns', t('txnsShort'), 'r c-opt2') + th('avg', t('avgTicketShort'), 'r c-opt') + th('change', t('change'), 'r') + '</tr></thead><tbody>' +
        rows.map(function (s, i) {
          return '<tr' + (s[2] ? '' : ' class="stale"') + '><td class="c-rank c-opt">' + num(i + 1) + '</td><th scope="row"><a href="#" class="st-name"><i class="dot ' + (s[2] ? 'ok' : 'off') + '"></i><b>' + s[0][li] + '</b></a>' +
            '<small>' + s[1][li] + sep() + '<span class="' + (s[2] ? 'txt-ok' : 'txt-warn') + '">' + t(s[2] ? 'online' : 'offline') + '</span>' + (s[2] ? '' : sep() + t('lastKnown')) + '</small></th>' +
            cells(s[3], s[4], s[5], s[6], 1) + '</tr>';
        }).join('') +
        '<tr class="rest"><td class="c-rank c-opt"></td><th scope="row"><span class="st-name"><b>' + t('others') + '</b></span><small>' + t('othersSub') + '</small></th>' + cells(OTHERS[0], OTHERS[1], OTHERS[2], OTHERS[3], 0) + '</tr>' +
        '</tbody><tfoot><tr><td class="c-rank c-opt"></td><th scope="row"><span class="st-name"><b>' + t('total') + '</b></span><small>' + t('totalStations') + '</small></th>' + cells(SALES, LITRES, TXNS, 8.4, 0) + '</tr></tfoot></table></div><p class="note stale-note">' + ico('clock') + t('staleNote') + '</p>';
    },
    pumps: function () {
      var count = {};
      PUMPS.forEach(function (p) { count[p[1]] = (count[p[1]] || 0) + 1; });
      return '<ul class="pump-key">' + STATE_ORDER.filter(function (s) { return count[s]; }).map(function (s) {
        return '<li class="s-' + s + '"><span class="pump-state">' + ico(STATE_ICO[s]) + t(s) + '</span>' + num(count[s]) + '</li>';
      }).join('') + '</ul><div class="pumps">' + PUMPS.map(function (p) {
        var amt = p[3] == null
          ? '<div class="pump-amt idle">' + t(p[1] === 'MAINTENANCE' ? 'outOfService' : 'ready') + '</div>'
          : '<div class="pump-amt"><b class="num">' + n(p[3], 2) + '</b><small>' + t('sar') + '</small><span>' + (p[4] == null ? t('preset') : num(n(p[4], 1)) + ' ' + t('L')) + sep() + t('nozzle') + ' ' + num(p[5]) + '</span></div>' +
            (p[1] === 'COMPLETED' ? '<div class="pump-timer">' + ico('clock') + t('unpaid') + ' <span class="num" data-timer>' + mmss(unpaidSecs) + '</span></div>' : '');
        return '<div class="pump s-' + p[1] + '"><div class="pump-head"><span>' + t('pump') + ' ' + num(p[0]) + '</span>' + grade(p[2]) + '</div>' +
          '<div class="pump-state">' + ico(STATE_ICO[p[1]]) + t(p[1]) + '</div>' + amt + '</div>';
      }).join('') + '</div>';
    },
    tanks: function () {
      return '<div class="tanks">' + TANKS.map(function (k) {
        var low = k[2] < 25;
        return '<div class="tank' + (low ? ' low' : '') + '"><div class="tank-head"><b>' + t('tank') + ' ' + num(k[0]) + '</b>' + grade(k[1]) + '<span class="tank-pct num">' + k[2] + '%</span></div>' +
          '<div class="tank-bar"><i style="--pct:' + k[2] + '%"></i><em></em></div>' +
          '<div class="tank-meta"><span>' + num(n(k[3])) + ' ' + t('ofCap') + ' ' + num(n(k[4])) + ' ' + t('L') + '</span>' +
          '<span class="' + (low ? 'low' : 'left') + '">' + (low ? ico('warn') : '') + (k[5] == null ? t('days7') : t('about') + ' ' + num(k[5]) + ' ' + t('hStock')) + '</span></div>' +
          '<dl class="tank-facts"><div><dt>' + t('ullage') + '</dt><dd>' + num(n(k[4] - k[3])) + ' ' + t('L') + '</dd></div>' +
          '<div><dt>' + t('water') + '</dt><dd>' + num(k[6]) + ' ' + t('mm') + '</dd></div>' +
          '<div><dt>' + t('temp') + '</dt><dd>' + num(k[7].toFixed(1) + ' \u00B0C') + '</dd></div></dl>' +
          (low ? '<p class="tank-note">' + t('tk3') + '</p>' : '') + '</div>';
      }).join('') + '<p class="note"><em class="tick"></em>' + t('reorder') + '</p></div>';
    },
    prices: function () {
      return '<div class="prices">' + PRICES.map(function (p) {
        return '<div class="price">' + grade(p[0]) + '<b class="num">' + n(p[1], 2) + '</b><small>' + t('perL') + '</small></div>';
      }).join('') + '</div><p class="note">' + t('priceNote') + '<br>' + t('priceNext') + '</p>';
    },
    foot: function () {
      return '<p>' + t('footNote') + '</p><p class="num">AREAN · ' + t('product') + '</p>';
    }
  };

  /* A [data-p] panel = ruled section header (title + a small extra) + the matching renderer. */
  function fresh(key, cls, ic) { return '<span class="fresh ' + cls + '">' + (cls === 'live' ? '<span class="live-dot"></span>' : ico(ic || 'clock')) + t(key) + '</span>'; }
  var PANEL = {
    queue: ['queueTitle', function () { return '<span>' + t('queueSub') + '</span><a class="lnk" href="#">' + t('allIncidents') + '</a>'; }],
    chart: ['salesByHour', function () { return '<span class="unit">' + t('unitK') + '</span><span class="legend"><span><i class="lg-1"></i>' + t('today') + '</span><span><i class="lg-2"></i>' + t('yesterday') + '</span></span>'; }],
    statement: ['statement', function () { return '<span>' + t('stmtSub') + '</span>'; }],
    grades: ['byGrade'], payments: ['paymentTypes'],
    wetstock: ['wetTitle', function () { return '<span>' + t('wetSub') + '</span>'; }],
    pumps: ['pumps', function () { return '<span>' + t('liveStation') + '</span>' + fresh('frPumps', 'live'); }],
    tanks: ['tanks', function () { return fresh('frTanks', ''); }],
    stations: ['stationsTitle', function () { return fresh('frNet', '') + '<a class="lnk" href="#">' + t('seeAnalytics') + '</a>'; }],
    dayclose: ['closeTitle', function () { return fresh('frNet', ''); }],
    rollout: ['rollTitle', function () { return '<span>' + t('rollSub') + '</span>'; }],
    prices: ['prices', function () { return '<span>' + t('perL') + '</span>'; }]
  };

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  /* ---- chart: drawn at the real pixel width so labels never scale down ---- */
  var chartGeo = null;
  function drawChart() {
    var box = document.querySelector('[data-chart]');
    if (!box) return;
    var W = Math.max(280, Math.floor(box.clientWidth)), small = W < 520;
    var H = small ? 236 : 304, l = 30, r = 12, tp = 14, b = 28, max = 18, pw = W - l - r, ph = H - tp - b;
    function x(i) { return l + pw * i / 23; }
    function y(v) { return tp + ph * (1 - v / max); }
    function f(v) { return v.toFixed(1); }
    function path(a) { return a.map(function (v, i) { return (i ? 'L' : 'M') + f(x(i)) + ' ' + f(y(v)); }).join(''); }
    var last = HOURS.length - 1, lx = x(last), ly = y(HOURS[last]);
    var s = '<svg class="chart" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + t('salesByHour') + ' (' + t('unitK') + ')">' +
      '<defs><linearGradient id="ch-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ch-g0"/><stop offset="1" class="ch-g1"/></linearGradient></defs>' +
      '<rect class="ch-rest" x="' + f(lx) + '" y="' + tp + '" width="' + f(W - r - lx) + '" height="' + ph + '"/>';
    (small ? [0, 6, 12, 18] : [0, 3, 6, 9, 12, 15, 18]).forEach(function (v) {
      s += '<line class="' + (v ? 'ch-grid' : 'ch-base') + '" x1="' + l + '" x2="' + (W - r) + '" y1="' + f(y(v)) + '" y2="' + f(y(v)) + '"/><text class="ch-lbl" x="' + (l - 8) + '" y="' + f(y(v) + 4) + '" text-anchor="end">' + v + '</text>';
    });
    for (var h = 0; h < 24; h++) {
      var major = h % (small ? 6 : 2) === 0;
      s += '<line class="ch-tick" x1="' + f(x(h)) + '" x2="' + f(x(h)) + '" y1="' + f(y(0)) + '" y2="' + f(y(0) + (major ? 5 : 3)) + '"/>';
      if (major) s += '<text class="ch-lbl" x="' + f(x(h)) + '" y="' + (H - 6) + '" text-anchor="' + (h ? 'middle' : 'start') + '">' + hh(h) + '</text>';
    }
    var d = (HOURS[last] / PREV[last] - 1) * 100, bw = 140, bh = 48, bx = lx - bw, by = tp;
    s += '<path class="ch-prev" d="' + path(PREV) + '"/>' +
      '<path class="ch-area" d="' + path(HOURS) + 'L' + f(lx) + ' ' + f(y(0)) + 'L' + f(x(0)) + ' ' + f(y(0)) + 'Z"/>' +
      '<path class="ch-line" d="' + path(HOURS) + '"/>' +
      '<line class="ch-now" x1="' + f(lx) + '" x2="' + f(lx) + '" y1="' + tp + '" y2="' + f(y(0)) + '"/>' +
      '<circle class="ch-pdot" cx="' + f(lx) + '" cy="' + f(y(PREV[last])) + '" r="3"/>' +
      '<circle class="ch-dot" cx="' + f(lx) + '" cy="' + f(ly) + '" r="4.5"/>' +
      '<g class="ch-flag"><rect x="' + f(bx) + '" y="' + by + '" width="' + bw + '" height="' + bh + '"/>' +
      '<text class="ch-flag-k num" x="' + f(bx + 10) + '" y="' + (by + 18) + '">' + hh(last) + '</text>' +
      '<text class="ch-flag-k" x="' + f(bx + bw - 10) + '" y="' + (by + 18) + '" text-anchor="end">' + t('now') + '</text>' +
      '<text class="ch-flag-v" x="' + f(bx + 10) + '" y="' + (by + 39) + '">' + n(HOURS[last] * 1000) + '</text>' +
      '<text class="ch-flag-d ' + (d > 0 ? 'up' : 'down') + '" x="' + f(bx + bw - 10) + '" y="' + (by + 38) + '" text-anchor="end">' + (d > 0 ? '▲ ' : '▼ ') + Math.abs(d).toFixed(1) + '%</text></g>' +
      '<g class="ch-hover" style="display:none"><line class="ch-cross" y1="' + tp + '" y2="' + f(y(0)) + '"/><circle class="ch-hp" r="3"/><circle class="ch-ht" r="4"/></g></svg>' +
      '<div class="ch-tip" hidden></div>';
    box.innerHTML = s;
    chartGeo = { l: l, pw: pw, x: x, y: y, W: W };
  }
  function chartHover(e) {
    var box = e.target.closest && e.target.closest('[data-chart]');
    var all = document.querySelector('[data-chart]');
    if (!all || !chartGeo) return;
    var g = all.querySelector('.ch-hover'), tip = all.querySelector('.ch-tip');
    if (!box) { g.style.display = 'none'; tip.hidden = true; return; }
    var rc = all.getBoundingClientRect();
    var i = Math.max(0, Math.min(23, Math.round((e.clientX - rc.left - chartGeo.l) / chartGeo.pw * 23)));
    var cx = chartGeo.x(i), hasT = i < HOURS.length;
    g.style.display = '';
    var line = g.querySelector('.ch-cross'); line.setAttribute('x1', cx); line.setAttribute('x2', cx);
    var hp = g.querySelector('.ch-hp'); hp.setAttribute('cx', cx); hp.setAttribute('cy', chartGeo.y(PREV[i]));
    var ht = g.querySelector('.ch-ht'); ht.setAttribute('cx', cx); ht.setAttribute('cy', chartGeo.y(hasT ? HOURS[i] : 0)); ht.style.display = hasT ? '' : 'none';
    tip.hidden = false;
    tip.innerHTML = '<b class="num">' + hh(i) + '</b>' +
      (hasT ? '<span><i class="lg-1"></i>' + t('today') + '<em class="num">' + n(HOURS[i] * 1000) + '</em></span>' : '') +
      '<span><i class="lg-2"></i>' + t('yesterday') + '<em class="num">' + n(PREV[i] * 1000) + '</em></span>';
    var left = cx + 12;
    if (left + 168 > chartGeo.W) left = cx - 12 - 168;
    tip.style.left = left + 'px';
    tip.style.top = Math.max(0, e.clientY - rc.top - 30) + 'px';
  }

  function panel(el) {
    var keys = el.getAttribute('data-p').split(' ');
    el.innerHTML = keys.map(function (key) {
      var p = PANEL[key];
      return '<div class="sec-h"><h2>' + t(p[0]) + '</h2><div class="sec-x">' + (p[1] ? p[1]() : '') + '</div></div><div class="sec-b">' + R[key](el) + '</div>';
    }).join('');
  }

  function render() {
    var root = document.documentElement;
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    each('[data-p]', panel);
    each('[data-c]', function (el) { el.innerHTML = R[el.getAttribute('data-c')](el); });
    each('[data-t]', function (el) { el.textContent = t(el.getAttribute('data-t')); });
    each('[data-i]', function (el) { el.innerHTML = ico(el.getAttribute('data-i')); });
    drawChart();
  }

  function switcher() {
    var here = (location.pathname.match(/design-(\db?)-v2\.html/) || [])[1];
    var bar = document.createElement('nav');
    bar.className = 'mock-sw'; bar.setAttribute('aria-label', 'Designs');
    var h = '<a href="index.html" title="All designs">⌂</a><span>Design</span>';
    ['1', '2', '3', '3b', '4', '5'].forEach(function (d) { h += '<a href="design-' + d + '-v2.html"' + (d === here ? ' class="on" aria-current="page"' : '') + '>' + d.replace('b', '.b') + '</a>'; });
    bar.innerHTML = h + '<button type="button" data-act="lang">AR / EN</button>';
    document.body.appendChild(bar);
  }

  document.addEventListener('click', function (e) {
    var act = e.target.closest('[data-act="lang"]');
    if (act) {
      lang = lang === 'ar' ? 'en' : 'ar';
      try { sessionStorage.setItem('arean.mock.lang', lang); } catch (err) { /* ignore */ }
      render();
      return;
    }
    var sb = e.target.closest('[data-sort]');
    if (sb) {
      var key = sb.getAttribute('data-sort');
      sort = { key: key, dir: sort.key === key ? -sort.dir : (key === 'name' ? 1 : -1) };
      var sec = sb.closest('[data-p]');
      panel(sec);
      var again = sec.querySelector('[data-sort="' + key + '"]');
      if (again) again.focus();
      return;
    }
    var a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) {
      var q = document.getElementById('q');
      if (q && q.offsetParent) { e.preventDefault(); q.focus(); }
    }
  });
  document.addEventListener('mousemove', chartHover);
  /* the chart section persists across re-renders; its inner box does not, so watch the section */
  var lastW = 0;
  function watchChart() {
    var sec = document.querySelector('[data-p~="chart"]');
    if (!sec) return;
    if (window.ResizeObserver) {
      new ResizeObserver(function () {
        var box = sec.querySelector('[data-chart]'), w = box ? Math.floor(box.clientWidth) : 0;
        if (w && w !== lastW) { lastW = w; drawChart(); }
      }).observe(sec);
    } else window.addEventListener('resize', drawChart);
  }

  render();
  watchChart();
  setInterval(function () {
    unpaidSecs++;
    each('[data-timer]', function (el) { el.textContent = mmss(unpaidSecs); });
  }, 1000);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawChart);
  if (!/[?&]embed=1/.test(location.search)) switcher();
  else document.body.classList.add('is-embed');
})();
