/* Sample content + behaviour for design-4-v2.html ("Horizon", second version).
   Started from assets/mock.js: same headline figures, same slot mechanism ([data-c], [data-p],
   [data-t]), same AR/EN toggle and storage key. Added for v2:
   - ?lang=en|ar override, priority+ navigation ("More" menu), condensed sticky header
   - a ranked "needs attention now" queue (repeated alarms collapsed into incidents with cause,
     impact, owner, age and a next action; acknowledge + category filter work)
   - data freshness on every live block; the offline station's figures are shown as last-known
   - chart drawn to its container, hover read-out, compare with yesterday or the same weekday
   - pumps as tiles or table, nozzle shown, running timer on the unpaid sale
   - tanks with ullage, water, temperature, hours of stock left and delivery fit
   - network health strip, price-rollout tracker, day-close board, sortable worst-first stations
   Every added number is derived from, or coherent with, the original sample data. */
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
    skip: ['تخطَّ إلى المحتوى', 'Skip to content'],
    mainNav: ['التنقل الرئيسي', 'Main navigation'],
    overview: ['نظرة عامة', 'Overview'], live: ['العمليات المباشرة', 'Live operations'],
    analytics: ['التحليلات', 'Analytics'], operations: ['العمليات', 'Operations'],
    assets: ['الأصول', 'Assets'], users: ['المستخدمون', 'Users'], reports: ['التقارير', 'Reports'],
    audit: ['سجل التدقيق', 'Audit log'], preferences: ['التفضيلات', 'Preferences'],
    configurations: ['الإعدادات', 'Configurations'], more: ['المزيد', 'More'],
    search: ['ابحث عن محطة، مضخة، خزان أو رقم معاملة…', 'Search station, pump, tank or transaction no.…'],
    searchLabel: ['بحث', 'Search'],
    otherLang: ['English', 'العربية'], notifications: ['التنبيهات', 'Notifications'],
    userName: ['سارة العتيبي', 'Sara Alotaibi'], userRole: ['مدير الحساب', 'Account admin'], userInit: ['س', 'S'],
    allStations: ['جميع المحطات', 'All stations'], scopeLabel: ['نطاق المحطات', 'Station scope'],
    dateLong: ['الجمعة 25 ديسمبر 2026', 'Friday, 25 Dec 2026'], stations12: ['12 محطة', '12 stations'],
    bizDay: ['يوم العمل مفتوح منذ 06:00', 'Business day open since 06:00'],
    shift: ['الوردية المسائية حتى 22:00', 'Evening shift until 22:00'],
    updated: ['آخر تحديث 16:58', 'Updated 16:58'],
    period: ['الفترة', 'Period'],
    rToday: ['اليوم', 'Today'], rYest: ['أمس', 'Yesterday'], r7: ['7 أيام', '7 days'], r30: ['30 يومًا', '30 days'],
    exportBtn: ['تصدير', 'Export'],
    openLive: ['فتح العمليات المباشرة', 'Open live operations'],
    freshNote: ['الأرقام حتى 16:58 · لا تشمل مبيعات محطة الخرج بعد 13:42', 'Figures as of 16:58 · exclude Al Kharj sales after 13:42'],
    liveNow: ['مباشر', 'Live'], ago3s: ['قبل 3 ث', '3 s ago'], ago3m: ['قبل 3 د', '3 min ago'], asOf: ['حتى 16:58', 'as of 16:58'],

    salesToday: ['مبيعات اليوم', 'Sales today'], litres: ['اللترات المباعة', 'Litres sold'],
    txns: ['المعاملات', 'Transactions'], grossProfit: ['إجمالي الربح', 'Gross profit'],
    stationsOnline: ['المحطات المتصلة', 'Stations online'],
    vsYesterday: ['عن نفس الوقت أمس', 'vs. same time yesterday'],
    oneOffline: ['1 غير متصلة', '1 offline'], kharjSince: ['الخرج · منذ 13:42', 'Al Kharj · since 13:42'],
    subSales: ['ألف ر.س في الساعة', 'k SAR per hour'], subLitres: ['لتر لكل معاملة', 'L per transaction'],
    subTxns: ['متوسط الفاتورة', 'Average ticket'], subProfit: ['هامش الربح', 'Margin'],
    sar: ['ر.س', 'SAR'], L: ['لتر', 'L'], perL: ['ر.س / لتر', 'SAR / L'],

    /* attention queue */
    queueTitle: ['يتطلب الانتباه الآن', 'Needs attention now'],
    queueSub: ['3 حوادث مرتبة حسب الأثر · 26 تنبيهًا خامًا مدمجة', '3 incidents ranked by impact · 26 raw alarms collapsed'],
    cat_all: ['الكل', 'All'], cat_conn: ['الاتصال', 'Connectivity'], cat_tank: ['الخزانات', 'Tanks'], cat_pump: ['المضخات', 'Pumps'],
    filterBy: ['تصفية حسب الفئة', 'Filter by category'],
    urgent: ['عاجل', 'Urgent'], warning: ['تحذير', 'Warning'],
    since: ['منذ', 'since'], merged: ['تنبيهًا مدمجًا', 'alarms merged'],
    cause: ['السبب المرجّح', 'Likely cause'], impact: ['الأثر', 'Impact'], owner: ['المسؤول', 'Owner'],
    unassigned: ['غير مُسند', 'Unassigned'], assign: ['إسناد', 'Assign'],
    ack: ['إقرار', 'Acknowledge'], acked: ['أُقرّ 16:58 · سارة العتيبي', 'Acknowledged 16:58 · Sara Alotaibi'],
    i1: ['محطة الخرج غير متصلة بالسحابة', 'Al Kharj station is not reaching the cloud'],
    i1w: ['محطة الخرج', 'Al Kharj station'], i1d: ['3 س 16 د', '3 h 16 min'],
    i1c: ['اتصال الإنترنت في المحطة. المتحكم ونقاط البيع تعمل محليًا والمبيعات تُحفظ في المحطة.', 'Station internet link. Controller and POS are working locally; sales are stored on site.'],
    i1i: ['≈ 1,460 ر.س لم تُزامَن بعد', '≈ 1,460 SAR not yet synced'], i1n: ['تقدير بمعدل بيع المحطة', 'Estimate at the station’s sales rate'],
    i1a: ['اتصل بالمحطة', 'Call station'],
    i2: ['الخزان 3 (ديزل) عند 18٪', 'Tank 3 (diesel) is at 18%'],
    i2w: ['محطة العليا', 'Al Olaya station'], i2d: ['1 س 48 د', '1 h 48 min'],
    i2c: ['انخفاض فعلي: القراءة مطابقة لمعدل البيع، وليست خللًا في المجس.', 'Real: the reading follows the sales rate; not a sensor fault.'],
    i2i: ['ينفد خلال ≈ 43 ساعة', 'Runs out in ≈ 43 hours'], i2n: ['بمعدل 125 لتر / ساعة', 'At 125 L per hour'],
    i2a: ['اطلب توريدًا', 'Order delivery'], i2o: ['خالد الحربي', 'Khalid Alharbi'],
    i3: ['المضخة 8 متوقفة للصيانة', 'Pump 8 is out for maintenance'],
    i3w: ['محطة العليا', 'Al Olaya station'], i3d: ['7 س 43 د', '7 h 43 min'],
    i3c: ['عطل في الفوهة · بلاغ صيانة مفتوح رقم 4821.', 'Nozzle fault · maintenance ticket 4821 is open.'],
    i3i: ['بنزين 98 غير متاح في المحطة', 'Gasoline 98 unavailable at the station'], i3n: ['المضخة الوحيدة لهذا النوع', 'The only pump for this grade'],
    i3a: ['عرض البلاغ', 'View ticket'], i3o: ['فريق الصيانة', 'Maintenance team'],
    queueCalm: ['لا حوادث أخرى · 11 محطة تعمل طبيعيًا', 'No other incidents · 11 stations are running normally'],
    alarmLog: ['سجل التنبيهات الخام (26)', 'Raw alarm log (26)'],
    noneInCat: ['لا توجد حوادث في هذه الفئة.', 'No incidents in this category.'],

    /* network */
    network: ['حالة الشبكة', 'Network health'],
    netCalm: ['11 من 12 محطة تعمل طبيعيًا', '11 of 12 stations are running normally'],
    netCalmSub: ['محطة واحدة تحتاج متابعة: الخرج', '1 station needs follow-up: Al Kharj'],
    hCtrl: ['متحكمات المضخات', 'Pump controllers'], hAtg: ['مجسات الخزانات', 'Tank gauges'], hPos: ['نقاط البيع', 'POS terminals'], hUp: ['الاتصال بالسحابة', 'Cloud uplink'],
    lgOk: ['يعمل', 'Working'], lgUnk: ['آخر حالة معروفة', 'Last known'], lgDown: ['متوقف', 'Down'],
    uptime: ['نسبة التشغيل · 7 أيام', 'Uptime · 7 days'],

    /* chart */
    salesByHour: ['المبيعات حسب الساعة', 'Sales by hour'], chartUnit: ['ألف ر.س · جميع المحطات', 'SAR thousand · all stations'],
    today: ['اليوم', 'Today'], yesterday: ['أمس', 'Yesterday'], lastFri: ['الجمعة الماضية', 'Last Friday'],
    compareWith: ['المقارنة مع', 'Compare with'],
    peak: ['ذروة اليوم', 'Peak hour today'], avgHour: ['متوسط الساعة', 'Hourly average'],
    yFull: ['إجمالي أمس (يوم كامل)', 'Yesterday, full day'], wFull: ['إجمالي الجمعة الماضية', 'Last Friday, full day'],
    kSar: ['ألف ر.س', 'k SAR'], at: ['عند', 'at'],
    byGrade: ['مبيعات الوقود حسب النوع', 'Fuel sales by grade'], paymentTypes: ['طرق الدفع', 'Payment types'],
    total: ['الإجمالي', 'Total'],

    /* pumps */
    pumps: ['المضخات', 'Pumps'], pump: ['المضخة', 'Pump'], noz: ['ف', 'N'], nozzle: ['الفوهة', 'Nozzle'],
    liveStation: ['محطة العليا · الرياض', 'Al Olaya station · Riyadh'],
    vTiles: ['عرض البطاقات', 'Tile view'], vTable: ['عرض الجدول', 'Table view'],
    preset: ['مبلغ محدد مسبقًا', 'Preset amount'], lastSale: ['آخر تعبئة', 'Last sale'], outSince: ['متوقفة منذ', 'Out since'],
    waiting: ['مدة الانتظار', 'Waiting'], amount: ['المبلغ', 'Amount'], volume: ['الكمية', 'Volume'], timeCol: ['الوقت', 'Time'],
    IDLE: ['خامل', 'Idle'], AUTHORIZED: ['مصرّح', 'Authorised'], DISPENSING: ['جارٍ التزويد', 'Dispensing'],
    COMPLETED: ['بانتظار الدفع', 'Awaiting payment'], PAID: ['مدفوع', 'Paid'], MAINTENANCE: ['صيانة', 'Maintenance'],

    /* stations */
    stationPerf: ['المحطات', 'Stations'], worstFirst: ['الأسوأ أولًا', 'Worst first'],
    perfSub: ['اليوم حتى الآن · المحطات التي تحتاج متابعة أولًا', 'Today so far · stations needing follow-up first'],
    seeAnalytics: ['عرض التحليلات الكاملة', 'See full analytics'],
    station: ['المحطة', 'Station'], status: ['الحالة', 'Status'], sales: ['المبيعات', 'Sales'], systems: ['الأنظمة', 'Systems'],
    online: ['متصل', 'Online'], offline: ['غير متصل', 'Offline'],
    lastKnown: ['آخر قيمة 13:42', 'Last known 13:42'], minAgo: ['قبل {n} د', '{n} min ago'],
    showing: ['يعرض 5 من 12 محطة', 'Showing 5 of 12 stations'], allStationsLink: ['عرض كل المحطات', 'View all stations'],
    others7: ['7 محطات أخرى', '7 other stations'], others7s: ['جميعها متصلة', 'All online'],
    sortHint: ['فرز حسب', 'Sort by'], open: ['فتح', 'Open'],

    /* tanks */
    tanks: ['الخزانات', 'Tanks'], tank: ['الخزان', 'Tank'], lowLevel: ['مستوى منخفض', 'Low level'],
    of: ['من', 'of'], ullage: ['الفراغ', 'Ullage'], water: ['الماء', 'Water'], temp: ['الحرارة', 'Temp.'], mm: ['مم', 'mm'],
    cover: ['يكفي', 'Stock left'], hrs: ['ساعة', 'h'], over7d: ['أكثر من 7 أيام', 'over 7 days'],
    fits: ['توريد 20,000 لتر يتّسع في الفراغ المتاح', 'A 20,000 L delivery fits the free space'],
    reorder: ['حد إعادة الطلب 25%', 'Reorder level 25%'], gauge: ['آخر قراءة 16:55', 'Last reading 16:55'],
    noDelivery: ['لا توريد جارٍ', 'No delivery in progress'],
    g91: ['بنزين 91', 'Gasoline 91'], g95: ['بنزين 95', 'Gasoline 95'], g98: ['بنزين 98', 'Gasoline 98'], gdiesel: ['ديزل', 'Diesel'],
    diesel: ['ديزل', 'DSL'],
    mada: ['مدى', 'Mada'], cash: ['نقدًا', 'Cash'], credit: ['بطاقة ائتمان', 'Credit card'], fleet: ['بطاقات الأسطول', 'Fleet cards'],

    /* prices + rollout */
    prices: ['الأسعار', 'Prices'], effective: ['الأسعار السارية منذ 1 ديسمبر 2026', 'Current prices, in effect since 1 Dec 2026'],
    pricePlans: ['خطط الأسعار', 'Price plans'],
    rollout: ['تحديث الأسعار القادم', 'Next price update'], rolloutWhen: ['يُفعَّل غدًا 00:00', 'Activates tomorrow 00:00'],
    st1: ['اعتماد ثنائي', 'Two-person approval'], st2: ['أُرسل إلى المحطات', 'Sent to stations'], st3: ['تأكيد الاستلام', 'Receipt confirmed'], st4: ['التفعيل', 'Activation'],
    st1v: ['مكتمل', 'Done'], st4v: ['غدًا 00:00', 'Tomorrow 00:00'],
    lagging: ['لم تؤكد بعد', 'Not confirmed yet'],
    lag1: ['الخرج · غير متصلة منذ 13:42', 'Al Kharj · offline since 13:42'], lag2: ['الشاطئ · أُرسل 16:20', 'Al Shati · sent 16:20'],
    resend: ['إعادة الإرسال', 'Resend'],

    /* day close */
    dayBoard: ['إقفال اليوم والورديات', 'Day close and shifts'], dayBoardSub: ['يوم العمل 24 ديسمبر والوردية الحالية', 'Business day 24 Dec and the current shift'],
    dcToday: ['يوم العمل الحالي', 'Current business day'], dcTodayV: ['12 مفتوح', '12 open'],
    dcShift: ['الوردية المسائية', 'Evening shift'], dcShiftV: ['11 مفتوحة · 1 غير مؤكدة', '11 open · 1 unconfirmed'],
    dcClose: ['إقفال أمس', 'Yesterday’s close'], dcCloseV: ['11 في الوقت · 1 متأخر', '11 on time · 1 late'],
    dcVar: ['فرق الإقفال', 'Close variance'],
    late: ['متأخر 40 د', '40 min late'], onTime: ['في الوقت', 'On time'], variance: ['الفرق', 'Variance'],
    dc1: ['محطة الشاطئ', 'Al Shati'], dc1s: ['أُقفل 06:40 بدل 06:00', 'Closed 06:40 instead of 06:00'],
    dc2: ['محطة الخرج', 'Al Kharj'], dc2s: ['أُقفل 06:00 · الوردية الحالية غير مؤكدة', 'Closed 06:00 · current shift unconfirmed'],
    dcCalm: ['10 محطات أخرى أُقفلت في الوقت بلا فروق', '10 other stations closed on time with no variance'],
    shiftsLink: ['الورديات وأيام العمل', 'Shifts and business days'],

    foot: ['© 2026 أرين · جميع الأرقام وأسماء المحطات بيانات توضيحية', '© 2026 AREAN · All figures and station names are sample data'],
    footR: ['أرين للمحطات · نسخة تجريبية', 'AREAN Stations · preview build']
  };
  function t(k) { var v = T[k]; return v ? v[lang === 'ar' ? 0 : 1] : k; }
  function n(x, d) { return x.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function num(s) { return '<span class="num">' + s + '</span>'; }
  function neg(x) { return '\u2212' + n(Math.abs(x), 2); }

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
    cash: 'M3 7h18v10H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6 10v4M18 10v4',
    drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
    trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
    signal: 'M4 20v-4M9 20v-8M14 20V8M19 20V4',
    nosignal: 'M4 20v-4M9 20v-8M14 20v-5M15 5l6 6M21 5l-6 6',
    download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
    circle: 'M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14z',
    key: 'M9 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12.5 11H21M18 11v3',
    card: 'M3 6h18v12H3zM3 10h18M7 15h4',
    check: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l3 3 5-6',
    tick: 'M5 12.5l4.5 4.5L19 7',
    wrench: 'M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-2-2z',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5v.5',
    chev: 'M6 9l6 6 6-6',
    next: 'M9 6l6 6-6 6',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    pin: 'M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    sortNone: 'M8 10l4-4 4 4M8 14l4 4 4-4',
    sortDown: 'M12 5v14M6 13l6 6 6-6',
    sortUp: 'M12 19V5M6 11l6-6 6 6',
    swap: 'M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
    truck: 'M3 6h11v10H3zM14 9h4l3 3v4h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    rows: 'M4 6h16M4 12h16M4 18h16',
    cpu: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
    send: 'M4 12l16-8-6 16-3-7z'
  };
  function ico(name, cls) {
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + I[name] + '"/></svg>';
  }

  /* ---- data (headline figures identical to the shared mock) ---- */
  var HOURS = [2.1, 1.4, 0.9, 0.7, 1.2, 3.8, 7.9, 11.2, 10.4, 9.1, 8.6, 9.8, 12.4, 11.1, 9.6, 10.9, 12.8];
  var PREV = [1.8, 1.2, 1.0, 0.6, 1.0, 3.2, 7.1, 10.3, 9.9, 8.8, 8.1, 9.0, 11.2, 10.6, 9.2, 9.9, 11.6, 13.4, 14.1, 12.2, 9.4, 6.8, 4.3, 2.9];
  var LASTW = [2.4, 1.7, 1.1, 0.8, 0.9, 2.6, 5.2, 7.4, 8.3, 8.9, 9.4, 8.2, 6.9, 9.7, 10.8, 11.9, 12.9, 13.8, 14.6, 13.1, 10.2, 7.4, 4.9, 3.3];
  var KPIS = [
    { k: 'salesToday', v: n(123900), u: 'sar', d: 8.4, i: 'cash', sp: HOURS, sub: function () { return num('7.3') + ' ' + t('subSales'); } },
    { k: 'litres', v: n(58400), u: 'L', d: 5.1, i: 'drop', sp: [3, 2, 2, 1, 2, 5, 8, 11, 10, 9, 9, 10, 12, 11, 10, 11, 12], sub: function () { return num('29.5') + ' ' + t('subLitres'); } },
    { k: 'txns', v: n(1980), u: '', d: -1.8, i: 'operations', sp: [9, 8, 8, 7, 8, 10, 12, 13, 12, 11, 10, 10, 11, 10, 9, 9, 9], sub: function () { return t('subTxns') + ' ' + num('62.58') + ' ' + t('sar'); } },
    { k: 'grossProfit', v: n(14650), u: 'sar', d: 6.2, i: 'trend', sp: [2, 2, 1, 1, 2, 4, 7, 9, 9, 8, 8, 9, 11, 10, 9, 10, 12], sub: function () { return t('subProfit') + ' ' + num('11.8%'); } },
    { k: 'stationsOnline', v: '11 / 12', u: '', note: 'oneOffline', i: 'signal' }
  ];
  var NAV = ['overview', 'analytics', 'operations', 'assets', 'users', 'reports', 'audit', 'preferences', 'configurations'];
  var GRADES = [['91', 52, 30368], ['95', 24, 14016], ['diesel', 21, 12264], ['98', 3, 1752]];
  var PAYS = [['mada', 46, 56994], ['cash', 27, 33453], ['credit', 15, 18585], ['fleet', 12, 14868]];
  var TOTAL_SALES = 123900;
  /* [names, city, online, sales, litres, txns, minutes since last data, uptime 7d %] */
  var STATIONS = [
    [['محطة العليا', 'Al Olaya'], ['الرياض', 'Riyadh'], 1, 21480, 10130, 342, 1, 99.9],
    [['محطة النخيل', 'Al Nakheel'], ['جدة', 'Jeddah'], 1, 18910, 8920, 301, 2, 99.8],
    [['محطة الملز', 'Al Malaz'], ['الرياض', 'Riyadh'], 1, 16240, 7660, 263, 1, 100],
    [['محطة الشاطئ', 'Al Shati'], ['الدمام', 'Dammam'], 1, 14070, 6640, 228, 4, 99.6],
    [['محطة الخرج', 'Al Kharj'], ['الخرج', 'Al Kharj'], 0, 6120, 2890, 97, 196, 97.1]
  ];
  /* [no, state, grade, SAR, litres, time (last sale / out since), nozzle] */
  var PUMPS = [
    [1, 'DISPENSING', '91', 31.40, 14.4, null, 1], [2, 'IDLE', '91', null, null, '16:41', 2], [3, 'COMPLETED', '95', 46.60, 20.0, null, 1], [4, 'PAID', '91', 87.20, 40.0, null, 2],
    [5, 'AUTHORIZED', 'diesel', 100.00, null, null, 1], [6, 'DISPENSING', 'diesel', 58.10, 35.0, null, 1], [7, 'IDLE', '95', null, null, '16:52', 2], [8, 'MAINTENANCE', '98', null, null, '09:15', 1]
  ];
  var UNPAID_SECS = 252;           /* pump 3 has been waiting for payment for 04:12 at load */
  var STATE_ICO = { IDLE: 'circle', AUTHORIZED: 'key', DISPENSING: 'drop', COMPLETED: 'card', PAID: 'check', MAINTENANCE: 'wrench' };
  var STATE_ORDER = ['DISPENSING', 'AUTHORIZED', 'COMPLETED', 'PAID', 'IDLE', 'MAINTENANCE'];
  /* [no, grade, % full, litres, capacity, water mm, temp C, hours of stock left (null = over 7 days)] */
  var TANKS = [[1, '91', 72, 21600, 30000, 0, 24.1, 70], [2, '95', 48, 14400, 30000, 0, 24.3, 101], [3, 'diesel', 18, 5400, 30000, 4, 23.8, 43], [4, '98', 64, 9600, 15000, 0, 24.0, null]];
  var PRICES = [['91', 2.18], ['95', 2.33], ['diesel', 1.66], ['98', 4.03]];
  var INC = [
    { id: 'i1', sev: 'crit', cat: 'conn', i: 'nosignal', since: '13:42', n: 14, own: null, ai: 'phone' },
    { id: 'i2', sev: 'warn', cat: 'tank', i: 'drop', since: '15:10', n: 6, own: 'i2o', ai: 'truck' },
    { id: 'i3', sev: 'warn', cat: 'pump', i: 'wrench', since: '09:15', n: 6, own: 'i3o', ai: 'reports' }
  ];

  var sort = { k: 'worst', d: -1 };  /* stations table */
  var incCat = 'all', acked = {};
  var cmp = 'y';                     /* chart comparison: y = yesterday, w = same weekday last week */
  var pumpView = 'tiles';
  var chartActive = null;            /* hovered hour, null = latest */
  var secs = 0;

  function grade(g) {
    return '<span class="grade g-' + g + (g === 'diesel' ? ' txt">' + t('diesel') : '">' + g) + '</span>';
  }
  function pts(arr, w, h, max) {
    return arr.map(function (v, i) { return (w * i / (arr.length - 1)).toFixed(1) + ',' + (h - 2 - (h - 4) * v / max).toFixed(1); }).join(' ');
  }
  function delta(d) {
    return '<span class="delta ' + (d > 0 ? 'up' : 'down') + ' num">' + (d > 0 ? '▲' : '▼') + ' ' + Math.abs(d).toFixed(1) + '%</span>';
  }
  function fresh(kind, text) {   /* kind: live | recent | stale */
    return '<span class="fresh ' + kind + '">' + (kind === 'live' ? '<i class="live-dot"></i>' : ico('clock')) + '<span>' + text + '</span></span>';
  }
  function head(title, sub, extra) {
    return '<div class="card-h"><div class="card-t"><h2>' + title + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' +
      (extra ? '<div class="card-x">' + extra + '</div>' : '') + '</div>';
  }
  function mmss(s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; }
  function timer() { return '<span class="timer num">' + mmss(UNPAID_SECS + secs) + '</span>'; }
  function segBtns(group, opts, cur) {
    return opts.map(function (o) {
      return '<button type="button" class="seg-b' + (o[0] === cur ? ' is-on' : '') + '" data-' + group + '="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '"' + (o[2] ? ' aria-label="' + o[2] + '" title="' + o[2] + '"' : '') + '>' + o[1] + '</button>';
    }).join('');
  }

  var R = {
    nav: function () {
      return '<img class="nav-mark" src="assets/arean-mark.png" alt="" width="26" height="23">' +
        '<div class="nav-list">' + NAV.map(function (k, i) {
          return '<a href="#" class="nav-item' + (i ? '' : ' is-active') + '"' + (i ? '' : ' aria-current="page"') + '>' + ico(k) + '<span>' + t(k) + '</span></a>';
        }).join('') + '</div>' +
        '<div class="nav-more" hidden><button type="button" class="nav-item nav-more-btn" data-act="more" aria-haspopup="true" aria-expanded="false">' +
        '<span>' + t('more') + '</span><i class="nav-count num"></i>' + ico('chev') + '</button><div class="nav-menu" role="menu"></div></div>';
    },
    tools: function () {
      return '<label class="search" for="q">' + ico('search') + '<input id="q" type="search" placeholder="' + t('search') + '" aria-label="' + t('searchLabel') + '"><kbd>/</kbd></label><span class="spacer"></span>' +
        '<button class="tool scope" type="button" aria-label="' + t('scopeLabel') + '">' + ico('pin') + '<span>' + t('allStations') + '</span><i class="count num">12</i>' + ico('chev', 'sm') + '</button>' +
        '<span class="tool-sep" aria-hidden="true"></span>' +
        '<button class="tool lang" type="button" data-act="lang" aria-label="' + t('otherLang') + '">' + ico('globe') + '<span class="lang-l">' + t('otherLang') + '</span></button>' +
        '<button class="tool icon" type="button" aria-label="' + t('notifications') + '">' + ico('bell') + '<i class="badge">3</i></button>' +
        '<button class="user" type="button"><span class="avatar">' + t('userInit') + '</span><span class="user-t"><b>' + t('userName') + '</b><small>' + t('userRole') + '</small></span>' + ico('chev', 'sm') + '</button>';
    },
    pagehead: function () {
      var ranges = ['rToday', 'rYest', 'r7', 'r30'];
      return '<div class="ph-main"><h1>' + t('overview') + '</h1><ul class="ph-meta">' +
        '<li>' + ico('calendar') + '<span>' + t('dateLong') + ' · ' + t('stations12') + '</span></li>' +
        '<li class="ph-open"><i class="live-dot"></i><span>' + t('bizDay') + '</span></li>' +
        '<li>' + ico('swap') + '<span>' + t('shift') + '</span></li></ul></div>' +
        '<div class="actions"><div class="seg" role="group" aria-label="' + t('period') + '">' + ranges.map(function (r, i) {
          return '<button type="button" class="seg-b' + (i ? '' : ' is-on') + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + t(r) + '</button>';
        }).join('') + '</div>' +
        '<button class="btn ghost" type="button">' + ico('download') + '<span>' + t('exportBtn') + '</span></button>' +
        '<button class="btn primary" type="button"><span>' + t('openLive') + '</span>' + ico('arrow', 'flip') + '</button></div>';
    },
    tabs: function () {
      return '<div class="tabs" role="tablist"><a href="#" class="tab is-active" role="tab" aria-selected="true">' + t('overview') + '</a>' +
        '<a href="#" class="tab" role="tab" aria-selected="false">' + t('live') + '<span class="live-dot"></span></a></div>' +
        fresh('recent', t('freshNote'));
    },
    kpis: function (el) {
      var limit = +(el.getAttribute('data-n') || 5);
      return KPIS.slice(0, limit).map(function (k) {
        var mid, foot, side;
        if (k.note) {
          side = '';
          mid = '<span class="pill bad"><i></i>' + t(k.note) + '</span><span class="kpi-vs">' + t('kharjSince') + '</span>';
          foot = '<div class="segs" aria-hidden="true">' + new Array(12).join('<i></i>') + '<i class="down"></i></div>';
        } else {
          side = '<svg class="spark" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,28 ' + pts(k.sp, 100, 28, 14) + ' 100,28"/><polyline vector-effect="non-scaling-stroke" points="' + pts(k.sp, 100, 28, 14) + '"/></svg>';
          mid = delta(k.d) + '<span class="kpi-vs">' + t('vsYesterday') + '</span>';
          foot = '<span>' + k.sub() + '</span>';
        }
        return '<article class="kpi"><div class="kpi-top"><span class="kpi-ico">' + ico(k.i) + '</span><h3 class="kpi-label">' + t(k.k) + '</h3>' + side + '</div>' +
          '<div class="kpi-value"><b class="num">' + k.v + '</b>' + (k.u ? '<small>' + t(k.u) + '</small>' : '') + '</div>' +
          '<div class="kpi-mid">' + mid + '</div><div class="kpi-foot">' + foot + '</div></article>';
      }).join('');
    },
    foot: function () {
      return '<span>' + t('foot') + '</span><span>' + t('footR') + '</span>';
    }
  };

  /* ---- panels: each returns the whole inside of a card ---- */
  var P = {
    queue: function () {
      var chips = ['all', 'conn', 'tank', 'pump'].map(function (c) {
        var cnt = c === 'all' ? INC.length : INC.filter(function (x) { return x.cat === c; }).length;
        return '<button type="button" class="fchip' + (c === incCat ? ' is-on' : '') + '" data-cat="' + c + '" aria-pressed="' + (c === incCat) + '">' + t('cat_' + c) + '<b class="num">' + cnt + '</b></button>';
      }).join('');
      var list = INC.filter(function (x) { return incCat === 'all' || x.cat === incCat; });
      var rows = list.map(function (x) {
        var k = x.id, done = acked[k];
        return '<li class="inc ' + x.sev + (done ? ' is-ack' : '') + '"><span class="inc-ico">' + ico(x.i) + '</span>' +
          '<div class="inc-main"><div class="inc-title"><span class="sev">' + t(x.sev === 'crit' ? 'urgent' : 'warning') + '</span><b>' + t(k) + '</b></div>' +
          '<p class="inc-meta"><span>' + t(k + 'w') + '</span><span>' + t('since') + ' ' + num(x.since) + ' · ' + t(k + 'd') + '</span><span class="inc-n">' + num(x.n) + ' ' + t('merged') + '</span></p>' +
          '<p class="inc-cause"><b>' + t('cause') + ':</b> ' + t(k + 'c') + '</p></div>' +
          '<div class="inc-cell"><small>' + t('impact') + '</small><b>' + t(k + 'i') + '</b><span>' + t(k + 'n') + '</span></div>' +
          '<div class="inc-cell"><small>' + t('owner') + '</small>' + (x.own ? '<b>' + t(x.own) + '</b>' : '<b class="none">' + t('unassigned') + '</b><a href="#">' + t('assign') + '</a>') + '</div>' +
          '<div class="inc-act">' + (done ? '<span class="ackd">' + ico('tick') + t('acked') + '</span>'
            : '<button type="button" class="btn sm solid">' + ico(x.ai) + '<span>' + t(k + 'a') + '</span></button><button type="button" class="btn sm" data-ack="' + k + '">' + t('ack') + '</button>') + '</div></li>';
      }).join('');
      return head(t('queueTitle'), t('queueSub'), '<div class="fchips" role="group" aria-label="' + t('filterBy') + '">' + chips + '</div>') +
        '<div class="queue-b">' + (rows ? '<ol class="incs">' + rows + '</ol>' : '<p class="empty">' + t('noneInCat') + '</p>') + '</div>' +
        '<div class="card-f"><span class="calm">' + ico('check') + t('queueCalm') + '</span><a href="#">' + t('alarmLog') + ico('next', 'flip sm') + '</a></div>';
    },
    network: function () {
      function row(ic, label, down, up) {
        return '<div class="h-row"><span class="h-l">' + ico(ic) + label + '</span><span class="segs" aria-hidden="true">' + new Array(12).join('<i></i>') + '<i class="' + (down ? 'down' : 'unk') + '"></i></span>' +
          '<b class="num">11/12</b><span class="h-u num">' + up + '%</span></div>';
      }
      return head(t('network'), null, fresh('live', t('liveNow'))) + '<div class="card-b net-b">' +
        '<div class="calm-box"><span class="calm-ico">' + ico('tick') + '</span><div><b>' + t('netCalm') + '</b><p>' + t('netCalmSub') + '</p></div></div>' +
        '<div class="h-head"><span></span><span></span><span></span><span>' + t('uptime') + '</span></div>' +
        '<div class="h-rows">' + row('cpu', t('hCtrl'), 0, '99.9') + row('drop', t('hAtg'), 0, '99.8') + row('card', t('hPos'), 0, '99.9') + row('signal', t('hUp'), 1, '99.6') +
        '</div></div><div class="card-f lg-f"><span class="k"><i class="sq"></i>' + t('lgOk') + '</span><span class="k"><i class="sq unk"></i>' + t('lgUnk') + '</span><span class="k"><i class="sq down"></i>' + t('lgDown') + '</span></div>';
    },
    chart: function () {
      var c = cmp === 'y' ? 'yesterday' : 'lastFri';
      var x = '<span class="legend"><span><i class="lg lg-1"></i>' + t('today') + '</span><span><i class="lg lg-2"></i>' + t(c) + '</span></span>' +
        '<div class="seg light" role="group" aria-label="' + t('compareWith') + '">' + segBtns('cmp', [['y', t('yesterday')], ['w', t('lastFri')]], cmp) + '</div>';
      function stat(label, val, extra) {
        return '<div class="stat"><span>' + label + '</span><b>' + num(val) + ' <small>' + t('kSar') + '</small>' + (extra || '') + '</b></div>';
      }
      return head(t('salesByHour'), t('chartUnit') + ' · ' + t('asOf'), x) +
        '<div class="card-b chart-b"><div class="chart-box" role="img" aria-label="' + t('salesByHour') + '"></div></div>' +
        '<div class="stats">' + stat(t('peak'), '12.8', '<em>' + t('at') + ' ' + num('16:00') + '</em>') + stat(t('avgHour'), '7.3') +
        (cmp === 'y' ? stat(t('yFull'), '177.6') : stat(t('wFull'), '176.4')) + '</div>';
    },
    grades: function () {
      return head(t('byGrade'), null, '<span>' + t('total') + ' <b class="num">' + n(58400) + '</b> ' + t('L') + '</span>') + '<div class="card-b"><div class="grades">' + GRADES.map(function (g) {
        return '<div class="grade-row">' + grade(g[0]) + '<span class="gl">' + t('g' + g[0]) + '</span><span class="v">' + num(n(g[2])) + ' ' + t('L') + '</span><b class="num">' + g[1] + '%</b>' +
          '<span class="bar g-' + g[0] + '"><i style="--pct:' + g[1] + '%"></i></span></div>';
      }).join('') + '</div></div>';
    },
    payments: function () {
      return head(t('paymentTypes'), null, '<span>' + t('total') + ' <b class="num">' + n(TOTAL_SALES) + '</b> ' + t('sar') + '</span>') + '<div class="card-b"><div class="pays"><div class="pay-bar" aria-hidden="true">' +
        PAYS.map(function (p, i) { return '<i class="p' + (i + 1) + '" style="--w:' + p[1] + '"></i>'; }).join('') + '</div>' +
        PAYS.map(function (p, i) {
          return '<div class="pay-row p' + (i + 1) + '"><span class="dot"></span><span class="gl">' + t(p[0]) + '</span><span class="v">' + num(n(p[2])) + ' ' + t('sar') + '</span><b class="num">' + p[1] + '%</b></div>';
        }).join('') + '</div></div>';
    },
    pumps: function () {
      var counts = {};
      PUMPS.forEach(function (p) { counts[p[1]] = (counts[p[1]] || 0) + 1; });
      var summary = '<div class="st-row">' + STATE_ORDER.map(function (s) {
        return '<span class="st-chip s-' + s + '">' + ico(STATE_ICO[s]) + '<span>' + t(s) + '</span><b class="num">' + (counts[s] || 0) + '</b></span>';
      }).join('') + '</div>';
      var x = fresh('live', t('liveNow') + ' · ' + t('ago3s')) +
        '<button type="button" class="pick">' + ico('pin') + '<span>' + t('liveStation') + '</span>' + ico('chev', 'sm') + '</button>' +
        '<div class="seg light icon" role="group">' + segBtns('pv', [['tiles', ico('overview'), t('vTiles')], ['table', ico('rows'), t('vTable')]], pumpView) + '</div>';
      function nozzle(p) { return '<span class="noz"><small>' + t('noz') + num(p[6]) + '</small>' + grade(p[2]) + '</span>'; }
      function state(p) { return '<div class="pump-state">' + ico(STATE_ICO[p[1]]) + '<span>' + t(p[1]) + '</span></div>'; }
      var body;
      if (pumpView === 'tiles') {
        body = '<div class="pumps">' + PUMPS.map(function (p) {
          var b;
          if (p[3] != null) {
            b = '<div class="pump-amt"><b class="num">' + n(p[3], 2) + '</b><small>' + t('sar') + '</small></div>' +
              '<div class="pump-sub"><span>' + (p[4] == null ? t('preset') : num(n(p[4], 1)) + ' ' + t('L')) + '</span>' + (p[1] === 'COMPLETED' ? '<span title="' + t('waiting') + '">' + timer() + '</span>' : '') + '</div>';
          } else {
            b = '<div class="pump-sub last">' + t(p[1] === 'MAINTENANCE' ? 'outSince' : 'lastSale') + ' ' + num(p[5]) + '</div>';
          }
          return '<a href="#" class="pump s-' + p[1] + '"><div class="pump-head"><span>' + t('pump') + ' ' + num(p[0]) + '</span>' + nozzle(p) + '</div>' + state(p) + b + '</a>';
        }).join('') + '</div>';
      } else {
        body = '<div class="tbl-wrap"><table class="ptbl"><thead><tr><th>' + t('pump') + '</th><th>' + t('nozzle') + '</th><th>' + t('status') + '</th><th class="r">' + t('amount') + ' (' + t('sar') + ')</th><th class="r">' + t('volume') + ' (' + t('L') + ')</th><th class="r">' + t('timeCol') + '</th></tr></thead><tbody>' +
          PUMPS.map(function (p) {
            var tm = p[1] === 'COMPLETED' ? t('waiting') + ' ' + timer() : p[5] ? t(p[1] === 'MAINTENANCE' ? 'outSince' : 'lastSale') + ' ' + num(p[5]) : fresh('live', t('liveNow'));
            return '<tr class="s-' + p[1] + '"><td><b>' + t('pump') + ' ' + num(p[0]) + '</b></td><td>' + nozzle(p) + '</td><td><div class="pump-state">' + ico(STATE_ICO[p[1]]) + '<span>' + t(p[1]) + '</span></div></td>' +
              '<td class="r">' + (p[3] == null ? '<span class="dash">—</span>' : '<b class="num">' + n(p[3], 2) + '</b>') + '</td><td class="r">' + (p[4] == null ? '<span class="dash">—</span>' : num(n(p[4], 1))) + '</td><td class="r tm">' + tm + '</td></tr>';
          }).join('') + '</tbody></table></div>';
      }
      return head(t('pumps'), null, x) + '<div class="card-b">' + summary + body + '</div>';
    },
    stations: function () {
      var li = lang === 'ar' ? 0 : 1;
      var rows = STATIONS.slice().sort(function (a, b) {
        if (sort.k === 'worst') return (a[2] - b[2]) || (b[3] - a[3]);
        var x = sort.k === 0 ? a[0][li] : a[sort.k], y = sort.k === 0 ? b[0][li] : b[sort.k];
        return (x < y ? -1 : x > y ? 1 : 0) * sort.d;
      });
      function th(label, k, r, cls) {
        var on = sort.k === k;
        return '<th class="' + (r ? 'r ' : '') + (cls || '') + '"' + (on ? ' aria-sort="' + (sort.d > 0 ? 'ascending' : 'descending') + '"' : '') + '>' +
          '<button type="button" class="th-b' + (on ? ' is-on' : '') + '" data-sort="' + k + '" title="' + t('sortHint') + ' ' + label + '"><span>' + label + '</span>' + ico(on ? (sort.d > 0 ? 'sortUp' : 'sortDown') : 'sortNone') + '</button></th>';
      }
      function sys(s) {
        var names = ['hCtrl', 'hAtg', 'hPos', 'hUp'], icons = ['cpu', 'drop', 'card', 'signal'];
        return '<span class="sys-set">' + names.map(function (nm, i) {
          var st = s[2] ? 'ok' : (i === 3 ? 'down' : 'unk');
          return '<span class="sys ' + st + '" title="' + t(nm) + ': ' + t(st === 'ok' ? 'lgOk' : st === 'down' ? 'lgDown' : 'lgUnk') + '">' + ico(st === 'down' ? 'nosignal' : icons[i]) + '</span>';
        }).join('') + '</span><small class="num">' + s[7].toFixed(1) + '%</small>';
      }
      var x = '<button type="button" class="fchip' + (sort.k === 'worst' ? ' is-on' : '') + '" data-sort="worst" aria-pressed="' + (sort.k === 'worst') + '">' + ico('warn') + t('worstFirst') + '</button>' +
        '<a href="#">' + t('seeAnalytics') + ico('next', 'flip sm') + '</a>';
      return head(t('stationPerf'), t('perfSub'), x) +
        '<div class="card-b tbl-b"><div class="tbl-wrap"><table><thead><tr>' + th(t('station'), 0) + th(t('status'), 2) + '<th class="c-sys">' + t('systems') + '</th>' +
        th(t('sales') + ' (' + t('sar') + ')', 3, 1) + th(t('litres'), 4, 1, 'c-l') + th(t('txns'), 5, 1, 'c-t') + '<th class="c-go"></th></tr></thead><tbody>' +
        rows.map(function (s) {
          return '<tr class="' + (s[2] ? '' : 'stale') + '"><td><b>' + s[0][li] + '</b><small>' + s[1][li] + '</small></td>' +
            '<td><span class="chip ' + (s[2] ? 'ok' : 'bad') + '"><i></i>' + t(s[2] ? 'online' : 'offline') + '</span><small>' + (s[2] ? t('minAgo').replace('{n}', '<span class="num">' + s[6] + '</span>') : t('lastKnown')) + '</small></td>' +
            '<td class="c-sys">' + sys(s) + '</td>' +
            '<td class="r v"><b class="num">' + n(s[3]) + '</b></td><td class="r v c-l">' + num(n(s[4])) + '</td><td class="r v c-t">' + num(n(s[5])) + '</td>' +
            '<td class="c-go"><a href="#" class="go" aria-label="' + t('open') + ' ' + s[0][li] + '">' + ico('next', 'flip') + '</a></td></tr>';
        }).join('') + '</tbody><tfoot><tr><td><b>' + t('others7') + '</b></td><td><span class="calm">' + ico('check') + t('others7s') + '</span></td><td class="c-sys"></td>' +
        '<td class="r"><b class="num">' + n(47080) + '</b></td><td class="r c-l">' + num(n(22160)) + '</td><td class="r c-t">' + num(n(749)) + '</td><td class="c-go"></td></tr></tfoot></table></div></div>' +
        '<div class="card-f"><span>' + t('showing') + '</span><a href="#">' + t('allStationsLink') + ico('next', 'flip sm') + '</a></div>';
    },
    tanks: function () {
      return head(t('tanks'), t('liveStation'), fresh('recent', t('ago3m'))) + '<div class="card-b"><div class="tanks">' + TANKS.map(function (k) {
        var low = k[2] < 25;
        return '<div class="tank' + (low ? ' low' : '') + '"><div class="tank-head">' + grade(k[1]) + '<b>' + t('tank') + ' ' + num(k[0]) + '</b>' +
          (low ? '<span class="pill warn">' + ico('warn') + t('lowLevel') + '</span>' : '') + '<span class="tank-pct num">' + k[2] + '%</span></div>' +
          '<div class="tank-bar"><i style="--pct:' + k[2] + '%"></i><em></em></div>' +
          '<div class="tank-meta"><span><b class="num">' + n(k[3]) + '</b> ' + t('of') + ' ' + num(n(k[4])) + ' ' + t('L') + '</span><span>' + t('cover') + ' ' + (k[7] == null ? t('over7d') : '≈ ' + num(k[7]) + ' ' + t('hrs')) + '</span></div>' +
          '<div class="tank-x"><span>' + t('ullage') + ' ' + num(n(k[4] - k[3])) + ' ' + t('L') + '</span><span>' + t('water') + ' ' + num(k[5]) + ' ' + t('mm') + '</span><span>' + t('temp') + ' ' + num(k[6].toFixed(1) + '°C') + '</span></div>' +
          (low ? '<div class="tank-fit">' + ico('truck') + t('fits') + '</div>' : '') + '</div>';
      }).join('') + '</div></div><div class="card-f"><span class="mk"><em></em>' + t('reorder') + '</span><span>' + t('noDelivery') + ' · ' + t('gauge') + '</span></div>';
    },
    prices: function () {
      function step(cls, label, val) {
        return '<li class="' + cls + '"><i>' + (cls === 'done' ? ico('tick') : '') + '</i><span>' + label + '</span><b>' + val + '</b></li>';
      }
      return head(t('prices'), t('effective'), '<a href="#">' + t('pricePlans') + ico('next', 'flip sm') + '</a>') + '<div class="card-b"><div class="prices">' + PRICES.map(function (p) {
        return '<div class="price"><div class="price-h">' + grade(p[0]) + '<span>' + t('g' + p[0]) + '</span></div><b class="num">' + n(p[1], 2) + '</b><small>' + t('perL') + '</small></div>';
      }).join('') + '</div>' +
        '<div class="roll"><div class="roll-h"><b>' + t('rollout') + '</b><span>' + ico('clock') + t('rolloutWhen') + '</span></div>' +
        '<ol class="steps">' + step('done', t('st1'), t('st1v')) + step('done', t('st2'), num('12/12')) + step('now', t('st3'), num('10/12')) + step('', t('st4'), t('st4v')) + '</ol>' +
        '<div class="roll-bar" aria-hidden="true">' + new Array(11).join('<i></i>') + '<i class="unk"></i><i class="unk"></i></div>' +
        '<div class="roll-lag"><span class="lag-l">' + t('lagging') + ':</span><span class="lag">' + t('lag1') + '</span><span class="lag">' + t('lag2') + '</span>' +
        '<button type="button" class="btn sm">' + ico('send', 'flip') + '<span>' + t('resend') + '</span></button></div></div></div>';
    },
    dayboard: function () {
      function fig(label, val, cls) { return '<div class="fig"><span>' + label + '</span><b' + (cls ? ' class="' + cls + '"' : '') + '>' + val + '</b></div>'; }
      function row(cls, ic, name, sub, tag, v) {
        return '<li class="dc ' + cls + '"><span class="dc-ico">' + ico(ic) + '</span><div class="dc-t"><b>' + t(name) + '</b><small>' + t(sub) + '</small></div>' +
          '<span class="pill ' + (cls === 'late' ? 'warn' : 'ok') + '">' + t(tag) + '</span><div class="dc-v"><small>' + t('variance') + '</small><b class="num">' + neg(v) + '</b></div></li>';
      }
      return head(t('dayBoard'), t('dayBoardSub'), '<a href="#">' + t('shiftsLink') + ico('next', 'flip sm') + '</a>') + '<div class="card-b">' +
        '<div class="figs">' + fig(t('dcToday'), t('dcTodayV')) + fig(t('dcShift'), t('dcShiftV')) + fig(t('dcClose'), t('dcCloseV')) +
        fig(t('dcVar'), num(neg(47.5)) + ' <small>' + t('sar') + '</small>') + '</div>' +
        '<ul class="dcs">' + row('late', 'clock', 'dc1', 'dc1s', 'late', 35) + row('', 'nosignal', 'dc2', 'dc2s', 'onTime', 12.5) + '</ul></div>' +
        '<div class="card-f"><span class="calm">' + ico('check') + t('dcCalm') + '</span></div>';
    }
  };

  /* ---- chart: drawn to the size of its box, so type stays crisp at every width.
     The time axis is deliberately left-to-right in both languages. ---- */
  function drawChart() {
    var box = document.querySelector('.chart-box');
    if (!box) return;
    var W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    var REF = cmp === 'y' ? PREV : LASTW;
    var l = 30, r = 14, tp = 70, b = 28, max = 16, pw = W - l - r, ph = H - tp - b;
    var last = HOURS.length - 1, a = chartActive == null ? last : chartActive;
    function x(i) { return l + pw * i / 23; }
    function y(v) { return tp + ph * (1 - v / max); }
    function f(v) { return v.toFixed(1); }
    function path(arr) { return arr.map(function (v, i) { return (i ? 'L' : 'M') + f(x(i)) + ' ' + f(y(v)); }).join(''); }
    var s = '<svg class="chart" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><defs><linearGradient id="ch-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ch-g0"/><stop offset="1" class="ch-g1"/></linearGradient></defs>';
    [0, 4, 8, 12, 16].forEach(function (v) {
      s += '<line class="' + (v ? 'ch-grid' : 'ch-axis') + '" x1="' + l + '" x2="' + (W - r) + '" y1="' + f(y(v)) + '" y2="' + f(y(v)) + '"/><text class="ch-lbl" x="' + (l - 8) + '" y="' + f(y(v) + 4) + '" text-anchor="end">' + v + '</text>';
    });
    (W < 520 ? [0, 6, 12, 18, 23] : [0, 4, 8, 12, 16, 20, 23]).forEach(function (h) {
      s += '<line class="ch-tick" x1="' + f(x(h)) + '" x2="' + f(x(h)) + '" y1="' + f(y(0)) + '" y2="' + f(y(0) + 4) + '"/>' +
        '<text class="ch-lbl" x="' + f(x(h)) + '" y="' + (H - 6) + '" text-anchor="' + (h === 23 ? 'end' : h === 0 ? 'start' : 'middle') + '">' + (h < 10 ? '0' : '') + h + ':00</text>';
    });
    var hasToday = a <= last, py = y(hasToday ? HOURS[a] : REF[a]), px = x(a);
    s += '<path class="ch-prev" d="' + path(REF) + '"/>' +
      '<path class="ch-area" d="' + path(HOURS) + 'L' + f(x(last)) + ' ' + f(y(0)) + 'L' + f(x(0)) + ' ' + f(y(0)) + 'Z"/>' +
      '<path class="ch-line" d="' + path(HOURS) + '"/>' +
      '<line class="ch-guide" x1="' + f(px) + '" x2="' + f(px) + '" y1="' + f(py) + '" y2="' + f(y(0)) + '"/>' +
      '<circle class="ch-pdot" cx="' + f(px) + '" cy="' + f(y(REF[a])) + '" r="3.5"/>' +
      (hasToday ? '<circle class="ch-halo" cx="' + f(px) + '" cy="' + f(py) + '" r="10"/><circle class="ch-dot" cx="' + f(px) + '" cy="' + f(py) + '" r="4.5"/>' : '') + '</svg>';
    var hh = (a < 10 ? '0' : '') + a + ':00';
    var tip = '<div class="ch-tip"><div class="ch-tip-h"><b class="num">' + hh + '</b>' + (hasToday ? delta((HOURS[a] / REF[a] - 1) * 100) : '') + '</div>' +
      (hasToday ? '<div class="ch-tip-r"><i class="lg lg-1"></i><span>' + t('today') + '</span><b class="num">' + HOURS[a].toFixed(1) + '</b></div>' : '') +
      '<div class="ch-tip-r"><i class="lg lg-2"></i><span>' + t(cmp === 'y' ? 'yesterday' : 'lastFri') + '</span><b class="num">' + REF[a].toFixed(1) + '</b></div></div>';
    box.innerHTML = s + tip;
    var el = box.lastChild, tw = el.offsetWidth, th = el.offsetHeight, left, top = py - th - 14;
    if (top >= 0) left = Math.max(2, Math.min(W - tw - 2, px - tw / 2));
    else { top = Math.max(2, Math.min(H - th - 2, py - th / 2)); left = px > W / 2 ? px - tw - 14 : px + 14; }
    el.style.left = left.toFixed(0) + 'px'; el.style.top = top.toFixed(0) + 'px';
    box._g = { l: l, pw: pw };
  }

  /* ---- priority+ navigation: whatever does not fit moves into "More" ---- */
  function fitNav() {
    var nav = document.querySelector('[data-c="nav"]');
    if (!nav) return;
    var list = nav.querySelector('.nav-list'), more = nav.querySelector('.nav-more'), menu = nav.querySelector('.nav-menu');
    var items = Array.prototype.slice.call(list.children);
    items.forEach(function (i) { i.hidden = false; });
    more.hidden = true; more.classList.remove('is-open');
    var hidden = [];
    if (list.scrollWidth > list.clientWidth + 1) {
      more.hidden = false;
      for (var i = items.length - 1; i > 0 && list.scrollWidth > list.clientWidth + 1; i--) { items[i].hidden = true; hidden.unshift(items[i]); }
    }
    menu.innerHTML = hidden.map(function (h) { return '<a href="#" role="menuitem">' + h.innerHTML + '</a>'; }).join('');
    nav.querySelector('.nav-count').textContent = hidden.length || '';
    if (/[?&]menu=1/.test(location.search) && hidden.length) more.classList.add('is-open');   /* review aid: open the menu on load */
  }
  function closeMore() {
    var more = document.querySelector('.nav-more');
    if (more) { more.classList.remove('is-open'); more.querySelector('button').setAttribute('aria-expanded', 'false'); }
  }

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function panel(key, focusSel) {
    each('[data-p~="' + key + '"]', function (el) {
      el.innerHTML = el.getAttribute('data-p').split(' ').map(function (k) { return P[k](el); }).join('');
      var f = focusSel && el.querySelector(focusSel);
      if (f) f.focus();
    });
  }

  function render() {
    var root = document.documentElement;
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    each('[data-p]', function (el) {
      el.innerHTML = el.getAttribute('data-p').split(' ').map(function (key) { return P[key](el); }).join('');
    });
    each('[data-c]', function (el) { el.innerHTML = R[el.getAttribute('data-c')](el); });
    each('[data-t]', function (el) { el.textContent = t(el.getAttribute('data-t')); });
    each('[data-i]', function (el) { el.innerHTML = ico(el.getAttribute('data-i')); });
    var nav = document.querySelector('[data-c="nav"]');
    if (nav) nav.setAttribute('aria-label', t('mainNav'));
    fitNav();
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
    var act = e.target.closest('[data-act]');
    var kind = act && act.getAttribute('data-act');
    if (kind === 'lang') {
      lang = lang === 'ar' ? 'en' : 'ar';
      try { sessionStorage.setItem('arean.mock.lang', lang); } catch (err) { /* ignore */ }
      render();
      return;
    }
    if (kind === 'more') {
      var more = act.parentNode, open = !more.classList.contains('is-open');
      more.classList.toggle('is-open', open); act.setAttribute('aria-expanded', String(open));
      return;
    }
    closeMore();
    var b;
    if ((b = e.target.closest('[data-cat]'))) { incCat = b.getAttribute('data-cat'); panel('queue', '[data-cat="' + incCat + '"]'); return; }
    if ((b = e.target.closest('[data-ack]'))) { acked[b.getAttribute('data-ack')] = true; panel('queue'); return; }
    if ((b = e.target.closest('[data-cmp]'))) { cmp = b.getAttribute('data-cmp'); panel('chart', '[data-cmp="' + cmp + '"]'); drawChart(); return; }
    if ((b = e.target.closest('[data-pv]'))) { pumpView = b.getAttribute('data-pv'); panel('pumps', '[data-pv="' + pumpView + '"]'); return; }
    if ((b = e.target.closest('[data-sort]'))) {
      var raw = b.getAttribute('data-sort'), k = raw === 'worst' ? raw : +raw;
      sort = { k: k, d: sort.k === k ? -sort.d : (k === 0 ? 1 : -1) };
      panel('stations', '[data-sort="' + raw + '"]');
      return;
    }
    var a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMore();
    if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      var q = document.getElementById('q');
      if (q && q.offsetParent) { e.preventDefault(); q.focus(); }
    }
  });

  /* chart read-out follows the pointer; falls back to the latest hour */
  document.addEventListener('mousemove', function (e) {
    var box = e.target.closest && e.target.closest('.chart-box'), next = null;
    if (box && box._g) {
      var rect = box.getBoundingClientRect();
      next = Math.max(0, Math.min(23, Math.round((e.clientX - rect.left - box._g.l) / box._g.pw * 23)));
    }
    if (next !== chartActive) { chartActive = next; drawChart(); }
  });

  /* the unpaid sale's waiting time keeps counting */
  setInterval(function () {
    secs++;
    each('.timer', function (el) { el.textContent = mmss(UNPAID_SECS + secs); });
  }, 1000);

  /* condensed header: the utility row scrolls away, the navigation row stays */
  var mast = document.querySelector('.mast');
  function onScroll() {
    if (!mast) return;
    var top = parseFloat(getComputedStyle(mast).top) || 0;
    var stuck = window.scrollY > -top + 2;
    if (stuck !== mast.classList.contains('is-stuck')) { mast.classList.toggle('is-stuck', stuck); fitNav(); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  var rz;
  window.addEventListener('resize', function () {
    clearTimeout(rz);
    rz = setTimeout(function () { fitNav(); drawChart(); onScroll(); }, 60);
  });

  if (/[?&]embed=1/.test(location.search)) { document.body.classList.add('is-embed'); document.body.style.paddingBottom = '0'; }
  render();
  onScroll();
  if (!document.body.classList.contains('is-embed')) switcher();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitNav(); drawChart(); });
  window.addEventListener('load', function () {
    fitNav(); drawChart();
    var y = (location.search.match(/[?&]y=(\d+)/) || [])[1];   /* review aid: open at a scroll offset */
    if (y) window.scrollTo(0, +y);
    onScroll();
  });
})();
