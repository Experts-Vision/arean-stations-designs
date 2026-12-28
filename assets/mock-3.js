/* Sample content + renderers for design-3-v2.html ("Control room", second version).
   Started as a copy of mock.js; same figures, extended with the things a forecourt operations
   console carries: business day / shift, a clock, edge link status, attendants per pump,
   recent transactions and an emergency-stop affordance. All figures are illustrative. */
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
    overview: ['نظرة عامة', 'Overview'], live: ['العمليات المباشرة', 'Live operations'],
    analytics: ['التحليلات', 'Analytics'], operations: ['العمليات', 'Operations'],
    assets: ['الأصول', 'Assets'], users: ['المستخدمون', 'Users'], reports: ['التقارير', 'Reports'],
    audit: ['سجل التدقيق', 'Audit log'], preferences: ['التفضيلات', 'Preferences'],
    configurations: ['الإعدادات', 'Configurations'],
    mainNav: ['التنقل الرئيسي', 'Main navigation'],
    search: ['محطة، مضخة، خزان، رقم معاملة…', 'Station, pump, tank, transaction no.…'],
    otherLang: ['English', 'العربية'], notifications: ['التنبيهات', 'Notifications'],
    userName: ['سارة العتيبي', 'Sara Alotaibi'], userRole: ['مدير الحساب', 'Account admin'], userInit: ['س', 'S'],
    allStations: ['كل المحطات', 'All stations'],
    edgeLink: ['طرفيات المحطات', 'Station edges'], edgeOf: ['متصلة', 'linked'],
    riyadhTime: ['توقيت الرياض', 'Riyadh time'],
    scope: ['جميع المحطات المصرّح لك بها · 12 محطة', 'All stations you have access to · 12 stations'],
    bizDay: ['يوم العمل', 'Business day'], bizDate: ['25 ديسمبر 2026', '25 Dec 2026'], open: ['مفتوح', 'Open'],
    curShift: ['الوردية الحالية', 'Current shift'], shiftB: ['الوردية ب', 'Shift B'],
    feed: ['البث المباشر', 'Live feed'], feedOk: ['متصل', 'Connected'],
    exportBtn: ['تصدير', 'Export'], openLive: ['فتح العمليات المباشرة', 'Open live operations'],
    attnTitle: ['أمر واحد يتطلب انتباهك', '1 thing needs your attention'],
    attnBody: ['محطة الخرج غير متصلة بالسحابة منذ 13:42. ما زالت تبيع الوقود بشكل طبيعي، وستتم المزامنة تلقائيًا عند عودة الاتصال.',
      'Al Kharj station has not reached the cloud since 13:42. It is still selling normally and will sync when connectivity returns.'],
    attnFor: ['منذ 3 س', 'for 3 h'],
    viewStations: ['عرض حالة المحطات', 'View station status'],
    salesToday: ['مبيعات اليوم', 'Sales today'], litres: ['اللترات المباعة', 'Litres sold'],
    txns: ['المعاملات', 'Transactions'], grossProfit: ['إجمالي الربح', 'Gross profit'],
    stationsOnline: ['المحطات المتصلة', 'Stations online'],
    vsYesterday: ['عن نفس الوقت أمس', 'vs. same time yesterday'], oneOffline: ['الخرج غير متصلة منذ 13:42', 'Al Kharj offline since 13:42'],
    sar: ['ر.س', 'SAR'], L: ['لتر', 'L'], perL: ['ر.س / لتر', 'SAR / L'],
    salesByHour: ['المبيعات حسب الساعة', 'Sales by hour'], kSar: ['ألف ر.س', 'SAR thousand'],
    today: ['اليوم', 'Today'], yesterday: ['أمس', 'Yesterday'],
    thisHour: ['هذه الساعة', 'This hour'], sameHourY: ['نفس الساعة أمس', 'Same hour yesterday'],
    peakToday: ['ذروة اليوم', 'Peak today'], peakY: ['ذروة أمس', 'Yesterday’s peak'],
    byGrade: ['مبيعات الوقود حسب النوع', 'Fuel sales by grade'], paymentTypes: ['طرق الدفع', 'Payment types'],
    total: ['الإجمالي', 'Total'],
    topStations: ['أعلى المحطات', 'Top stations'], bySales: ['حسب مبيعات اليوم', 'by sales today'],
    pumps: ['المضخات', 'Pumps'], tanks: ['الخزانات', 'Tanks'],
    prices: ['الأسعار الحالية', 'Current prices'], alerts: ['التنبيهات', 'Alerts'], seeAll: ['عرض الكل', 'See all'],
    seeAnalytics: ['التحليلات الكاملة', 'Full analytics'],
    liveStation: ['محطة العليا · الرياض', 'Al Olaya station · Riyadh'], olaya: ['محطة العليا', 'Al Olaya station'],
    liveLabel: ['مباشر', 'Live'],
    estop: ['إيقاف طارئ', 'Emergency stop'], estopHint: ['إيقاف جميع مضخات محطة العليا فورًا', 'Stop every pump at Al Olaya station now'],
    station: ['المحطة', 'Station'], status: ['الحالة', 'Status'], sales: ['المبيعات', 'Sales'],
    online: ['متصل', 'Online'], offline: ['غير متصل', 'Offline'],
    pump: ['المضخة', 'Pump'], tank: ['الخزان', 'Tank'], lowLevel: ['مستوى منخفض', 'Low level'], lowShort: ['منخفض', 'Low'],
    ullage: ['فراغ', 'Ullage'], ofCap: ['من', 'of'], lowLine: ['حد المستوى المنخفض 25٪', 'Low-level threshold 25%'],
    atg: ['آخر قراءة للمجسّات', 'Last gauge reading'],
    preset: ['مبلغ محدد', 'preset'], fillUp: ['تعبئة كاملة', 'Fill-up'], ofPreset: ['من المبلغ المحدد', 'of preset'],
    liftNozzle: ['بانتظار رفع الفوهة', 'Waiting for nozzle lift'],
    ready: ['جاهزة للتزويد', 'Ready to fuel'], lastSale: ['آخر بيع', 'Last sale'],
    fault: ['عطل في حساس الفوهة', 'Nozzle sensor fault'], since: ['منذ', 'Since'], ticket: ['بلاغ', 'Ticket'],
    att1: ['فهد', 'Fahad'], att2: ['ماجد', 'Majed'], att3: ['سالم', 'Salem'], att4: ['ناصر', 'Nasser'],
    g91: ['بنزين 91', 'Gasoline 91'], g95: ['بنزين 95', 'Gasoline 95'], g98: ['بنزين 98', 'Gasoline 98'], gdiesel: ['ديزل', 'Diesel'],
    diesel: ['ديزل', 'DSL'],
    mada: ['مدى', 'Mada'], cash: ['نقدًا', 'Cash'], credit: ['بطاقة ائتمان', 'Credit card'], fleet: ['بطاقات الأسطول', 'Fleet cards'],
    IDLE: ['خامل', 'Idle'], AUTHORIZED: ['مصرّح', 'Authorised'], DISPENSING: ['جارٍ التزويد', 'Dispensing'],
    COMPLETED: ['بانتظار الدفع', 'Awaiting payment'], PAID: ['مدفوع', 'Paid'], MAINTENANCE: ['صيانة', 'Maintenance'],
    a1: ['محطة الخرج غير متصلة', 'Al Kharj station is offline'], a1s: ['منذ 13:42 · المبيعات تُحفظ محليًا', 'Since 13:42 · sales are stored locally'],
    a2: ['الخزان 3 (ديزل) عند 18٪', 'Tank 3 (diesel) is at 18%'], a2s: ['محطة العليا · اطلب توريدًا', 'Al Olaya station · order a delivery'],
    a3: ['تحديث أسعار مجدول', 'Price update scheduled'], a3s: ['غدًا 00:00 · 12 محطة', 'Tomorrow 00:00 · 12 stations'],
    nextPrice: ['التغيير القادم: غدًا 00:00', 'Next change: tomorrow 00:00'],
    recentTx: ['آخر المعاملات', 'Recent transactions'], time: ['الوقت', 'Time'], gradeCol: ['النوع', 'Grade'],
    volume: ['الكمية (لتر)', 'Volume (L)'], amount: ['المبلغ (ر.س)', 'Amount (SAR)'], payment: ['الدفع', 'Payment'],
    shiftPanel: ['الوردية الحالية', 'Current shift'], supervisor: ['المشرف خالد الحربي', 'Supervisor Khalid Alharbi'],
    opened: ['مفتوحة', 'Open'], elapsed: ['انقضى 2 س 42 د', '2 h 42 m elapsed'], remaining: ['متبقٍ 5 س 18 د', '5 h 18 m left'],
    shSales: ['مبيعات الوردية', 'Shift sales'], shLitres: ['اللترات', 'Litres'], shTx: ['المعاملات', 'Transactions'],
    shAtt: ['العمال المناوبون', 'Attendants on duty'], shCash: ['النقد المتوقع في الدرج', 'Expected cash in drawer'],
    shPumps: ['المضخات العاملة', 'Pumps in service'],
    /* needs-attention queue */
    qTitle: ['يتطلب انتباهك الآن', 'Needs attention now'], qRank: ['مرتّبة حسب الأثر المالي والسلامة', 'ranked by money and safety impact'],
    qCalm: ['لا إنذارات حرجة · 11 محطة طبيعية', 'No critical alarms · 11 stations normal'],
    qNoise: ['23 إنذارًا خامًا دُمجت في 3 حوادث', '23 raw alarms merged into 3 incidents'],
    fAll: ['الكل', 'All'], fLink: ['الاتصال', 'Connectivity'], fStock: ['المخزون', 'Wetstock'], fEquip: ['المعدات', 'Equipment'],
    sevWarn: ['تحذير', 'Warning'], sevLow: ['منخفض', 'Low'],
    impact: ['الأثر', 'Impact'], owner: ['المسؤول', 'Owner'], age: ['منذ', 'Open for'],
    q1: ['محطة الخرج لا تصل إلى السحابة', 'Al Kharj station is not reaching the cloud'],
    q1d: ['السبب المرجّح: خط الاتصال (الطرفية تعمل وتبيع محليًا) · 14 إنذارًا مدموجًا', 'Likely cause: uplink (the edge is up and selling locally) · 14 alarms merged'],
    q1i: ['مبيعاتها غير مُزامنة منذ 13:42', 'Its sales are unsynced since 13:42'], q1o: ['غير مُسند', 'Unassigned'], q1a: ['3 س 00 د', '3 h 00 m'],
    q2: ['الخزان 3 (ديزل) عند 18٪ · محطة العليا', 'Tank 3 (diesel) is at 18% · Al Olaya station'],
    q2d: ['إنذار حقيقي: يكفي نحو 17 ساعة بمعدل البيع الحالي · 3 إنذارات مدموجة', 'Real: about 17 h of stock at the current sales rate · 3 alarms merged'],
    q2i: ['نفاد الديزل متوقع غدًا نحو 09:40', 'Diesel runs out tomorrow around 09:40'], q2o: ['خالد الحربي', 'Khalid Alharbi'], q2a: ['22 د', '22 m'],
    q3: ['المضخة 08 خارج الخدمة · محطة العليا', 'Pump 08 is out of service · Al Olaya station'],
    q3d: ['السبب المرجّح: حساس الفوهة · 6 إنذارات مدموجة · بلاغ 4821', 'Likely cause: nozzle sensor · 6 alarms merged · ticket 4821'],
    q3i: ['مضخة واحدة من 8 متوقفة', '1 of 8 pumps is down'], q3o: ['فريق الصيانة', 'Maintenance team'], q3a: ['7 س 27 د', '7 h 27 m'],
    actCall: ['اتصل بالمحطة', 'Call station'], actAssign: ['إسناد', 'Assign'], actAck: ['إقرار مع السبب', 'Acknowledge with reason'],
    actOrder: ['اطلب توريدًا', 'Order delivery'], actTicket: ['عرض البلاغ', 'View ticket'],
    /* freshness */
    fresh1s: ['مباشر · قبل ثانية', 'Live · 1 s ago'], fresh1m: ['قبل دقيقة · 16:41', '1 min ago · 16:41'], freshNow: ['محدّث 16:42', 'Updated 16:42'],
    lastKnown: ['آخر بيانات 13:42', 'Last known 13:42'], kpiStale: ['تشمل الخرج حتى 13:42 فقط', 'Al Kharj counted up to 13:42 only'],
    /* pumps */
    nozzle: ['فوهة', 'Nozzle'], vTiles: ['بطاقات', 'Tiles'], vTable: ['جدول', 'Table'], unpaid: ['غير مدفوع منذ', 'Unpaid for'],
    /* tanks */
    tVol: ['الحجم (لتر)', 'Volume (L)'], tUll: ['الفراغ (لتر)', 'Ullage (L)'], tWater: ['الماء (مم)', 'Water (mm)'],
    tTemp: ['الحرارة (°م)', 'Temp (°C)'], tLeft: ['يكفي لمدة', 'Stock left'], hU: ['س', 'h'], dU: ['ي', 'd'],
    reorder: ['حد إعادة الطلب 25٪', 'Reorder threshold 25%'],
    delivery: ['التوريد القادم: ديزل 20,000 لتر · غدًا 06:00', 'Next delivery: diesel 20,000 L · tomorrow 06:00'],
    fits: ['يتّسع له الفراغ (24,600 لتر)', 'Fits the free space (24,600 L)'],
    /* price rollout */
    pricesT: ['الأسعار', 'Prices'], rollout: ['تحديث الأسعار · غدًا 00:00', 'Price update · tomorrow 00:00'],
    confirmed: ['محطة أكّدت استلام السعر الجديد', 'stations confirmed the new price'],
    lagging: ['متأخرة: محطة الخرج (غير متصلة، تُطبّق عند عودة الاتصال)', 'Lagging: Al Kharj (offline, applies on reconnect)'],
    cur: ['الحالي', 'Current'], next: ['الجديد', 'New'], chg: ['التغيير', 'Change'], noChg: ['بلا تغيير', 'No change'],
    /* stations board */
    stBoard: ['المحطات', 'Stations'], worst: ['الأحوج للانتباه أولًا · 5 من 12', 'needs-attention first · 5 of 12'],
    health: ['سلامة الأنظمة', 'System health'], up7: ['التوفر 7 أيام', 'Uptime 7 d'], shiftCol: ['الوردية ويوم العمل', 'Shift and business day'],
    hCtrl: ['المتحكم', 'Controller'], hAtg: ['مجسّات الخزانات', 'Tank gauge'], hPos: ['نقاط البيع', 'POS'], hUp: ['الاتصال', 'Uplink'],
    hOrder: ['ترتيب المؤشرات', 'Indicator order'],
    shOpen: ['الوردية ب مفتوحة', 'Shift B open'], shLate: ['تأخر إغلاق الوردية أ · 42 د', 'Shift A close is late · 42 m'], shUnknown: ['الوردية ب · آخر حالة معروفة', 'Shift B · last known state'],
    others: ['7 محطات أخرى تعمل طبيعيًا', '7 other stations are running normally'],
    lastFri: ['الجمعة الماضية، نفس الساعة', 'Last Friday, same hour'],
    closeA: ['إغلاق الوردية أ (06:00 – 14:00) في 12 محطة', 'Shift A close (06:00 – 14:00) across 12 stations'],
    clClosed: ['أُغلقت ومطابقة', 'closed and reconciled'], clLate: ['متأخرة · الملز', 'late · Al Malaz'], clUnknown: ['غير معروفة · الخرج', 'unknown · Al Kharj'],
    shVar: ['فرق إغلاق الوردية أ', 'Shift A close variance'],
    sample: ['بيانات توضيحية', 'Sample data'], foot: ['تتحدّث القراءات مباشرةً من طرفيات المحطات', 'Read-outs update live from the station edges']
  };
  function t(k) { var v = T[k]; return v ? v[lang === 'ar' ? 0 : 1] : k; }
  function n(x, d) { return x.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function num(s) { return '<span class="num">' + s + '</span>'; }
  function p2(x) { return (x < 10 ? '0' : '') + x; }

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
    signal: 'M4 20v-4M9 20v-8M14 20V8M19 20V4',
    download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
    circle: 'M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14z',
    key: 'M9 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12.5 11H21M18 11v3',
    card: 'M3 6h18v12H3zM3 10h18M7 15h4',
    check: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l3 3 5-6',
    wrench: 'M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-2-2z',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5v.5',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21a7.5 7.5 0 0 1 15 0',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    stop: 'M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3zM9 9h6v6H9z',
    chev: 'M6 9l6 6 6-6',
    pin: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'
  };
  function ico(name) {
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + I[name] + '"/></svg>';
  }

  var HOURS = [2.1, 1.4, 0.9, 0.7, 1.2, 3.8, 7.9, 11.2, 10.4, 9.1, 8.6, 9.8, 12.4, 11.1, 9.6, 10.9, 12.8];
  var PREV = [1.8, 1.2, 1.0, 0.6, 1.0, 3.2, 7.1, 10.3, 9.9, 8.8, 8.1, 9.0, 11.2, 10.6, 9.2, 9.9, 11.6, 13.4, 14.1, 12.2, 9.4, 6.8, 4.3, 2.9];
  var KPIS = [
    { k: 'salesToday', v: n(123900), u: 'sar', d: 8.4, sp: HOURS },
    { k: 'litres', v: n(58400), u: 'L', d: 5.1, sp: [3, 2, 2, 1, 2, 5, 8, 11, 10, 9, 9, 10, 12, 11, 10, 11, 12] },
    { k: 'txns', v: n(1980), u: '', d: -1.8, sp: [9, 8, 8, 7, 8, 10, 12, 13, 12, 11, 10, 10, 11, 10, 9, 9, 9] },
    { k: 'grossProfit', v: n(14650), u: 'sar', d: 6.2, sp: [2, 2, 1, 1, 2, 4, 7, 9, 9, 8, 8, 9, 11, 10, 9, 10, 12] },
    { k: 'stationsOnline', v: '11 / 12', u: '', note: 'oneOffline', seg: [11, 12] }
  ];
  var NAV = ['overview', 'analytics', 'operations', 'assets', 'users', 'reports', 'audit', 'preferences', 'configurations'];
  var GRADES = [['91', 52, 30368], ['95', 24, 14016], ['diesel', 21, 12264], ['98', 3, 1752]];
  var PAYS = [['mada', 46, 56994], ['cash', 27, 33453], ['credit', 15, 18585], ['fleet', 12, 14868]];
  var STATIONS = [
    [['محطة العليا', 'Al Olaya'], ['الرياض', 'Riyadh'], 1, 21480, 10130, 342],
    [['محطة النخيل', 'Al Nakheel'], ['جدة', 'Jeddah'], 1, 18910, 8920, 301],
    [['محطة الملز', 'Al Malaz'], ['الرياض', 'Riyadh'], 1, 16240, 7660, 263],
    [['محطة الشاطئ', 'Al Shati'], ['الدمام', 'Dammam'], 1, 14070, 6640, 228],
    [['محطة الخرج', 'Al Kharj'], ['الخرج', 'Al Kharj'], 0, 6120, 2890, 97]
  ];
  /* no, state, grade, SAR, litres, attendant, clock/elapsed, extra */
  var PUMPS = [
    { no: 1, s: 'DISPENSING', g: '91', sar: 31.40, l: 14.4, nz: 2, att: 'att1', tm: '00:48', note: 'fillUp', prog: null },
    { no: 2, s: 'IDLE', g: '91', att: 'att1', last: ['16:35', 54.50] },
    { no: 3, s: 'COMPLETED', g: '95', sar: 46.60, l: 20.0, nz: 1, att: 'att2', tm: '01:12' },
    { no: 4, s: 'PAID', g: '91', sar: 87.20, l: 40.0, nz: 1, att: 'att2', tm: '16:41', pay: 'mada' },
    { no: 5, s: 'AUTHORIZED', g: 'diesel', sar: 100.00, l: null, nz: 1, att: 'att3', tm: '00:09', note: 'liftNozzle', prog: 0 },
    { no: 6, s: 'DISPENSING', g: 'diesel', sar: 58.10, l: 35.0, nz: 2, att: 'att3', tm: '01:54', note: 'ofPreset', prog: 58 },
    { no: 7, s: 'IDLE', g: '95', att: 'att4', last: ['16:38', 69.90] },
    { no: 8, s: 'MAINTENANCE', g: '98', att: 'att4', since: '09:15', tk: '4821' }
  ];
  var STATE_ORDER = ['DISPENSING', 'AUTHORIZED', 'COMPLETED', 'PAID', 'IDLE', 'MAINTENANCE'];
  var STATE_ICO = { IDLE: 'circle', AUTHORIZED: 'key', DISPENSING: 'drop', COMPLETED: 'card', PAID: 'check', MAINTENANCE: 'wrench' };
  /* no, grade, %, litres, capacity */
  /* ... water mm, temperature °C, stock left [value, unit] at the current sales rate */
  var TANKS = [[1, '91', 72, 21600, 30000, 0, 21, [39, 'hU']], [2, '95', 48, 14400, 30000, 0, 21, [55, 'hU']],
    [3, 'diesel', 18, 5400, 30000, 4, 20, [17, 'hU']], [4, '98', 64, 9600, 15000, 0, 22, [10, 'dU']]];
  /* station index, online, health [controller, gauge, POS, uplink], uptime 7 d, shift key, shift flag */
  var BOARD = [[4, 0, [1, 1, 1, 0], '97.1', 'shUnknown', 'stale'], [2, 1, [1, 1, 1, 1], '99.9', 'shLate', 'late'],
    [0, 1, [1, 1, 1, 1], '100', 'shOpen', ''], [1, 1, [1, 1, 1, 1], '99.8', 'shOpen', ''], [3, 1, [1, 1, 1, 1], '100', 'shOpen', '']];
  var NEWP = [2.24, 2.39, 1.66, 4.09];
  var QUEUE = [
    ['warn', 'signal', 'q1', ['actCall', 'actAssign', 'actAck']],
    ['warn', 'drop', 'q2', ['actOrder', 'actAck']],
    ['low', 'wrench', 'q3', ['actTicket']]
  ];
  var PRICES = [['91', 2.18], ['95', 2.33], ['diesel', 1.66], ['98', 4.03]];
  /* time, pump, grade, litres, SAR, payment index */
  var TXS = [
    ['16:41', 4, '91', 40.0, 87.20, 0], ['16:38', 7, '95', 30.0, 69.90, 1], ['16:35', 2, '91', 25.0, 54.50, 0],
    ['16:31', 5, 'diesel', 60.0, 99.60, 3], ['16:27', 1, '91', 18.0, 39.24, 2], ['16:22', 6, 'diesel', 45.0, 74.70, 1]
  ];

  function grade(g) {
    return '<span class="grade g-' + g + (g === 'diesel' ? ' txt">' + t('diesel') : '">' + g) + '</span>';
  }
  function head(title, sub, extra) {
    return '<div class="card-h"><div class="card-t"><h2>' + t(title) + '</h2>' + (sub ? '<span class="card-sub">' + sub + '</span>' : '') + '</div>' +
      (extra ? '<div class="card-x">' + extra + '</div>' : '') + '</div>';
  }
  function spark(arr) {
    var W = 76, H = 28, max = Math.max.apply(null, arr), min = Math.min.apply(null, arr), span = (max - min) || 1;
    function px(i) { return (2 + (W - 6) * i / (arr.length - 1)).toFixed(1); }
    function py(v) { return (H - 3 - (H - 7) * (v - min) / span).toFixed(1); }
    var line = arr.map(function (v, i) { return (i ? 'L' : 'M') + px(i) + ' ' + py(v); }).join('');
    var li = arr.length - 1;
    return '<svg class="spark" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" aria-hidden="true">' +
      '<path class="sp-area" d="' + line + 'L' + px(li) + ' ' + H + 'L' + px(0) + ' ' + H + 'Z"/><path class="sp-line" d="' + line + '"/>' +
      '<circle class="sp-dot" cx="' + px(li) + '" cy="' + py(arr[li]) + '" r="2.4"/></svg>';
  }
  function clockNow() { var s = CLOCK; return p2(Math.floor(s / 3600) % 24) + ':' + p2(Math.floor(s / 60) % 60) + ':' + p2(s % 60); }
  var CLOCK = 16 * 3600 + 42 * 60 + 7;   /* the sample "now": 16:42 on the business day shown */

  var R = {
    nav: function () {
      return NAV.map(function (k, i) {
        return '<a href="#" class="nav-item' + (i ? '' : ' is-active') + '"' + (i ? '' : ' aria-current="page"') + '>' + ico(k) + '<span>' + t(k) + '</span></a>';
      }).join('');
    },
    tools: function () {
      return '<button class="scope" type="button">' + ico('pin') + '<span>' + t('allStations') + '</span>' + num('12') + ico('chev') + '</button>' +
        '<label class="search" for="q">' + ico('search') + '<input id="q" type="search" placeholder="' + t('search') + '"><kbd>/</kbd></label><span class="spacer"></span>' +
        '<div class="sys" role="group">' +
        '<span class="sys-item link" title="' + t('edgeLink') + '">' + ico('signal') + '<span class="sys-l">' + t('edgeLink') + '</span><b class="num">11 / 12</b></span>' +
        '<span class="sys-item clock" title="' + t('riyadhTime') + '">' + ico('clock') + '<b class="num" data-clock>' + clockNow() + '</b><span class="sys-l">AST</span></span></div>' +
        '<button class="tool" type="button" data-act="lang">' + ico('globe') + '<span>' + t('otherLang') + '</span></button>' +
        '<button class="tool icon" type="button" aria-label="' + t('notifications') + '">' + ico('bell') + '<i class="badge">3</i></button>' +
        '<button class="user" type="button"><span class="avatar">' + t('userInit') + '</span><span class="user-t"><b>' + t('userName') + '</b><small>' + t('userRole') + '</small></span></button>';
    },
    pagehead: function () {
      return '<div class="ph-main"><h1>' + t('overview') + '</h1><p>' + t('scope') + '</p></div>' +
        '<dl class="ph-status">' +
        '<div><dt>' + t('bizDay') + '</dt><dd>' + t('bizDate') + '<span class="tag ok">' + t('open') + '</span></dd></div>' +
        '<div><dt>' + t('curShift') + '</dt><dd>' + t('shiftB') + ' ' + num('14:00 – 22:00') + '</dd></div>' +
        '<div><dt>' + t('feed') + '</dt><dd><span class="live-dot"></span>' + t('feedOk') + '</dd></div></dl>' +
        '<div class="actions"><button class="btn" type="button">' + ico('download') + t('exportBtn') + '</button>' +
        '<button class="btn primary" type="button">' + ico('operations') + t('openLive') + '</button></div>';
    },
    queue: function () {
      var h = '<div class="q-h"><div class="card-t"><h2>' + t('qTitle') + '</h2><span class="q-count num">3</span><span class="card-sub">' + t('qRank') + '</span></div>' +
        '<span class="q-calm">' + ico('check') + t('qCalm') + '</span></div>' +
        '<div class="q-bar"><div class="q-filter" role="group">' +
        [['fAll', 3], ['fLink', 1], ['fStock', 1], ['fEquip', 1]].map(function (f, i) {
          return '<button type="button" class="q-f' + (i ? '' : ' on') + '"' + (i ? '' : ' aria-pressed="true"') + '>' + t(f[0]) + ' ' + num(f[1]) + '</button>';
        }).join('') + '</div><span class="q-noise">' + t('qNoise') + '</span></div><ol class="q-list">';
      QUEUE.forEach(function (q, i) {
        var k = q[2];
        h += '<li class="q-row ' + q[0] + '"><span class="q-n num">' + (i + 1) + '</span>' +
          '<span class="q-sev">' + ico(q[0] === 'warn' ? 'warn' : 'info') + t(q[0] === 'warn' ? 'sevWarn' : 'sevLow') + '</span>' +
          '<div class="q-main"><b>' + t(k) + '</b><small>' + t(k + 'd') + '</small></div>' +
          '<dl class="q-meta"><div class="q-imp"><dt>' + t('impact') + '</dt><dd>' + t(k + 'i') + '</dd></div>' +
          '<div><dt>' + t('owner') + '</dt><dd' + (k === 'q1' ? ' class="none"' : '') + '>' + t(k + 'o') + '</dd></div>' +
          '<div><dt>' + t('age') + '</dt><dd>' + t(k + 'a') + '</dd></div></dl>' +
          '<div class="q-act">' + q[3].map(function (a, j) { return '<button type="button" class="btn sm' + (j ? '' : ' act') + '">' + t(a) + '</button>'; }).join('') + '</div></li>';
      });
      return h + '</ol>';
    },
    attn: function () {
      return '<div class="attn" role="status">' + ico('warn') + '<div><b>' + t('attnTitle') + '</b><p>' + t('attnBody') + '</p></div><a href="#">' + t('viewStations') + '</a></div>';
    },
    kpis: function () {
      return KPIS.map(function (k, i) {
        var foot = k.note ? '<span class="delta stale"><i class="dot"></i></span><span>' + t(k.note) + '</span>'
          : '<span class="delta ' + (k.d > 0 ? 'up">▲ ' : 'down">▼ ') + Math.abs(k.d).toFixed(1) + '%</span><span>' + t('vsYesterday') + '</span>';
        var viz = k.sp ? spark(k.sp) : '';
        if (k.seg) {
          viz = '<span class="segs" aria-hidden="true">';
          for (var j = 0; j < k.seg[1]; j++) viz += '<i' + (j < k.seg[0] ? '' : ' class="off"') + '></i>';
          viz += '</span>';
        }
        return '<div class="kpi' + (i ? '' : ' lead') + '"><div class="kpi-top">' + t(k.k) + '</div>' +
          '<div class="kpi-value"><b class="num">' + k.v + '</b>' + (k.u ? '<small>' + t(k.u) + '</small>' : '') + '</div>' + viz +
          '<div class="kpi-foot">' + foot + '</div></div>';
      }).join('');
    },
    chart: function () {
      var W = 760, H = 252, l = 40, r = 16, tp = 18, b = 30, max = 16, pw = W - l - r, ph = H - tp - b;
      function x(i) { return l + pw * i / 23; }
      function y(v) { return tp + ph * (1 - v / max); }
      function path(a) { return a.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join(''); }
      var last = HOURS.length - 1, lx = x(last), ly = y(HOURS[last]);
      var up = (HOURS[last] / PREV[last] - 1) * 100;
      var stats = '<dl class="ch-stats">' +
        '<div><dt>' + t('thisHour') + ' · ' + num('16:00') + '</dt><dd><b class="num">' + HOURS[last].toFixed(1) + '</b><span class="delta up">▲ ' + up.toFixed(1) + '%</span></dd></div>' +
        '<div><dt>' + t('sameHourY') + '</dt><dd><b class="num">' + PREV[last].toFixed(1) + '</b></dd></div>' +
        '<div><dt>' + t('peakToday') + '</dt><dd><b class="num">12.8</b><small class="num">16:00</small></dd></div>' +
        '<div><dt>' + t('lastFri') + '</dt><dd><b class="num">12.1</b><span class="delta up">▲ 5.8%</span></dd></div></dl>';
      var s = '<div class="ch-wrap"><svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + t('salesByHour') + ' (' + t('kSar') + ')"><defs><linearGradient id="ch-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ch-g0"/><stop offset="1" class="ch-g1"/></linearGradient></defs>';
      s += '<rect class="ch-future" x="' + lx + '" y="' + tp + '" width="' + (W - r - lx) + '" height="' + ph + '"/>';
      [0, 4, 8, 12, 16].forEach(function (v) {
        s += '<line class="' + (v ? 'ch-grid' : 'ch-axis') + '" x1="' + l + '" x2="' + (W - r) + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text class="ch-lbl" x="' + (l - 10) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + v + '</text>';
      });
      for (var h = 0; h < 24; h += 2) {
        s += '<line class="ch-tick" x1="' + x(h) + '" x2="' + x(h) + '" y1="' + y(0) + '" y2="' + (y(0) + (h % 4 ? 3 : 5)) + '"/>';
        if (h % 4 === 0) s += '<text class="ch-lbl" x="' + x(h) + '" y="' + (H - 8) + '" text-anchor="' + (h ? 'middle' : 'start') + '">' + p2(h) + ':00</text>';
      }
      s += '<path class="ch-prev" d="' + path(PREV) + '"/>' +
        '<path class="ch-area" d="' + path(HOURS) + 'L' + lx.toFixed(1) + ' ' + y(0) + 'L' + x(0) + ' ' + y(0) + 'Z"/>' +
        '<path class="ch-line" d="' + path(HOURS) + '"/>' +
        '<line class="ch-now" x1="' + lx + '" x2="' + lx + '" y1="' + (ly + 7) + '" y2="' + y(0) + '"/>' +
        '<circle class="ch-prevdot" cx="' + lx + '" cy="' + y(PREV[last]) + '" r="3"/>' +
        '<circle class="ch-halo" cx="' + lx + '" cy="' + ly + '" r="10"/><circle class="ch-dot" cx="' + lx + '" cy="' + ly + '" r="4.5"/>' +
        '<g transform="translate(' + (lx - 100) + ' ' + (ly - 38) + ')"><rect class="ch-tip" width="92" height="26" rx="6"/>' +
        '<text class="ch-tip-k" x="10" y="17">16:00</text><text class="ch-tip-v" x="82" y="17.5" text-anchor="end">12.8</text></g></svg></div>';
      return stats + s;
    },
    grades: function () {
      return '<div class="grades">' + GRADES.map(function (g) {
        return '<div class="grade-row">' + grade(g[0]) + '<span class="nm">' + t('g' + g[0]) + '</span><span class="v">' + num(n(g[2])) + ' ' + t('L') + '</span><b class="num pc">' + g[1] + '%</b>' +
          '<span class="bar g-' + g[0] + '"><i style="--pct:' + g[1] + '%"></i></span></div>';
      }).join('') + '</div><div class="sum"><span>' + t('total') + '</span><b>' + num(n(58400)) + ' ' + t('L') + '</b></div>';
    },
    payments: function () {
      return '<div class="pays"><div class="pay-bar" aria-hidden="true">' + PAYS.map(function (p, i) { return '<i class="p' + (i + 1) + '" style="--w:' + p[1] + '"></i>'; }).join('') + '</div>' +
        PAYS.map(function (p, i) {
          return '<div class="pay-row p' + (i + 1) + '"><span class="dot"></span><span class="nm">' + t(p[0]) + '</span><span class="v">' + num(n(p[2])) + ' ' + t('sar') + '</span><b class="num pc">' + p[1] + '%</b></div>';
        }).join('') + '</div><div class="sum"><span>' + t('total') + '</span><b>' + num(n(123900)) + ' ' + t('sar') + '</b></div>';
    },
    stations: function () {
      var li = lang === 'ar' ? 0 : 1, top = STATIONS[0][3], HK = ['hCtrl', 'hAtg', 'hPos', 'hUp'];
      return '<div class="tbl-wrap"><table class="board"><thead><tr><th>' + t('station') + '</th><th>' + t('status') + '</th><th>' + t('health') + '</th><th class="r c-u">' + t('up7') + '</th><th class="c-s">' + t('shiftCol') + '</th><th class="r">' + t('sales') + ' (' + t('sar') + ')</th><th class="r c-l">' + t('litres') + '</th><th class="r c-t">' + t('txns') + '</th></tr></thead><tbody>' +
        BOARD.map(function (b) {
          var s = STATIONS[b[0]];
          return '<tr' + (b[1] ? '' : ' class="stale"') + '><td><b>' + s[0][li] + '</b><small>' + s[1][li] + '</small></td>' +
            '<td><span class="chip ' + (b[1] ? 'ok' : 'off') + '"><i></i>' + t(b[1] ? 'online' : 'offline') + '</span><small class="fresh">' + (b[1] ? t('liveLabel') : t('lastKnown')) + '</small></td>' +
            '<td><span class="hps">' + b[2].map(function (ok, j) {
              return '<span class="hp ' + (ok ? 'ok' : 'down') + '" title="' + t(HK[j]) + '"><span class="num">' + (ok ? '\u2713' : '!') + '</span></span>';
            }).join('') + '</span></td>' +
            '<td class="r c-u">' + num(b[3] + '%') + '</td>' +
            '<td class="c-s"><span class="sh ' + b[5] + '">' + (b[5] === 'late' ? ico('clock') : '') + t(b[4]) + '</span></td>' +
            '<td class="r v-live"><b class="num">' + n(s[3]) + '</b><span class="tb"><i style="--pct:' + (100 * s[3] / top).toFixed(0) + '%"></i></span></td><td class="r c-l v-live">' + num(n(s[4])) + '</td><td class="r c-t v-live">' + num(n(s[5])) + '</td></tr>';
        }).join('') + '</tbody></table></div>' +
        '<div class="board-foot"><span class="hp-key">' + t('hOrder') + ': ' + HK.map(function (k) { return t(k); }).join(' \u00B7 ') + '</span><span class="calm">' + ico('check') + t('others') + '</span></div>';
    },
    txs: function () {
      return '<div class="tbl-wrap"><table class="tx"><thead><tr><th>' + t('time') + '</th><th>' + t('pump') + '</th><th>' + t('gradeCol') + '</th><th class="r">' + t('volume') + '</th><th class="r">' + t('amount') + '</th><th>' + t('payment') + '</th></tr></thead><tbody>' +
        TXS.map(function (x) {
          return '<tr><td>' + num(x[0]) + '</td><td>' + num(p2(x[1])) + '</td><td>' + grade(x[2]) + '</td><td class="r">' + num(n(x[3], 1)) + '</td><td class="r"><b class="num">' + n(x[4], 2) + '</b></td>' +
            '<td><span class="pm p' + (x[5] + 1) + '"><i class="dot"></i>' + t(PAYS[x[5]][0]) + '</span></td></tr>';
        }).join('') + '</tbody></table></div>';
    },
    pumps: function () {
      var count = {};
      var tiles = PUMPS.map(function (p) {
        count[p.s] = (count[p.s] || 0) + 1;
        var body, foot, prog = '', timer = '';
        if (p.s === 'IDLE') {
          body = '<div class="pump-note">' + t('ready') + '</div>';
          foot = '<span>' + t('lastSale') + ' ' + num(p.last[0]) + '</span>' + num(n(p.last[1], 2));
        } else if (p.s === 'MAINTENANCE') {
          body = '<div class="pump-note">' + t('fault') + '</div>';
          foot = '<span>' + t('since') + ' ' + num(p.since) + '</span><span>' + t('ticket') + ' ' + num(p.tk) + '</span>';
        } else {
          body = '<div class="pump-amt"><b class="num">' + n(p.sar, 2) + '</b><small>' + t('sar') + '</small><span class="pump-l">' + (p.l == null ? t('preset') : num(n(p.l, 1)) + ' ' + t('L')) + '</span></div>';
          if (p.note) {
            prog = '<div class="pump-prog' + (p.prog == null ? ' run' : '') + '"><span class="pp-bar"><i style="--pct:' + (p.prog || 0) + '%"></i></span><span class="pp-l">' +
              (p.prog ? num(p.prog + '%') + ' ' : '') + t(p.note) + '</span></div>';
          }
          foot = '<span class="pump-att">' + ico('user') + t(p.att) + '</span><span>' + (p.pay ? t(p.pay) + ' · ' : '') + t('nozzle') + ' ' + num(p.nz) + '</span>';
          if (p.s === 'COMPLETED') prog = '<div class="pump-due">' + ico('clock') + '<span>' + t('unpaid') + '</span>' + num(p.tm) + '</div>';
          else timer = '<span class="pump-tm">' + num(p.tm) + '</span>';
        }
        return '<article class="pump s-' + p.s + '" tabindex="0" aria-label="' + t('pump') + ' ' + p.no + ' · ' + t(p.s) + '">' +
          '<div class="pump-head"><span class="pump-no"><small>' + t('pump') + '</small><b class="num">' + p2(p.no) + '</b></span>' + grade(p.g) + '</div>' +
          '<div class="pump-state">' + ico(STATE_ICO[p.s]) + '<span>' + t(p.s) + '</span>' + timer + '</div>' + body + prog +
          '<div class="pump-foot">' + foot + '</div></article>';
      }).join('');
      var legend = STATE_ORDER.map(function (s) {
        return '<li class="s-' + s + '"><span class="pump-state">' + ico(STATE_ICO[s]) + '<span>' + t(s) + '</span></span><b class="num">' + (count[s] || 0) + '</b></li>';
      }).join('');
      return '<div class="pumps">' + tiles + '</div><ul class="pump-sum">' + legend + '</ul>';
    },
    tanks: function () {
      var ROWS = [['tVol', function (k) { return num(n(k[3])); }], ['tUll', function (k) { return num(n(k[4] - k[3])); }],
        ['tWater', function (k) { return num(k[5]); }], ['tTemp', function (k) { return num(k[6]); }],
        ['tLeft', function (k) { return num(k[7][0]) + ' ' + t(k[7][1]); }]];
      return '<div class="tanks"><div class="tank tank-keys" aria-hidden="true"><span></span><span></span><span></span>' +
        ROWS.map(function (r) { return '<span class="tv">' + t(r[0]) + '</span>'; }).join('') + '</div>' +
        TANKS.map(function (k) {
          var low = k[2] < 25;
          return '<div class="tank' + (low ? ' low' : '') + '"><div class="tank-head"><b>' + t('tank') + ' ' + num(k[0]) + '</b>' + grade(k[1]) + '</div>' +
            '<div class="tank-bar" role="img" aria-label="' + k[2] + '%"><i style="--pct:' + k[2] + '%"></i><span class="tank-ticks"></span><span class="tank-min"></span></div>' +
            '<div class="tank-read"><b class="num">' + k[2] + '%</b>' + (low ? '<span class="tank-low">' + ico('warn') + t('lowShort') + '</span>' : '') + '</div>' +
            ROWS.map(function (r, i) { return '<div class="tv' + (i === 4 ? ' left' : '') + '"><span class="k">' + t(r[0]) + '</span><b>' + r[1](k) + '</b></div>'; }).join('') + '</div>';
        }).join('') + '</div>' +
        '<div class="tank-foot"><span class="tank-key"><i></i>' + t('reorder') + '</span><span class="fresh">' + t('atg') + ' ' + num('16:41') + '</span>' +
        '<span class="tank-del">' + ico('check') + '<span>' + t('delivery') + ' \u00B7 <b>' + t('fits') + '</b></span></span></div>';
    },
    prices: function () {
      var segs = '';
      for (var j = 0; j < 12; j++) segs += '<i' + (j < 11 ? '' : ' class="off"') + '></i>';
      return '<div class="roll"><div class="roll-top"><b>' + t('rollout') + '</b></div>' +
        '<div class="roll-n"><b class="num">11 / 12</b><span>' + t('confirmed') + '</span></div>' +
        '<span class="segs wide" aria-hidden="true">' + segs + '</span>' +
        '<p class="roll-lag">' + ico('clock') + '<span>' + t('lagging') + '</span></p></div>' +
        '<table class="ptab"><thead><tr><th>' + t('gradeCol') + '</th><th class="r">' + t('cur') + '</th><th class="r">' + t('next') + '</th><th class="r">' + t('chg') + '</th></tr></thead><tbody>' +
        PRICES.map(function (p, i) {
          var d = NEWP[i] - p[1];
          return '<tr><td><span class="pg">' + grade(p[0]) + '<span>' + t('g' + p[0]) + '</span></span></td><td class="r"><b class="num">' + n(p[1], 2) + '</b></td><td class="r"><b class="num nw">' + n(NEWP[i], 2) + '</b></td>' +
            '<td class="r">' + (d > 0.001 ? '<span class="num chg">+' + d.toFixed(2) + '</span>' : '<span class="v">' + t('noChg') + '</span>') + '</td></tr>';
        }).join('') + '</tbody></table>';
    },
    shift: function () {
      function st(k, v, u) { return '<div><dt>' + t(k) + '</dt><dd><b class="num">' + v + '</b>' + (u ? '<small>' + t(u) + '</small>' : '') + '</dd></div>'; }
      return '<div class="shift-top"><div><b>' + t('shiftB') + ' · ' + num('14:00 – 22:00') + '</b><small>' + t('supervisor') + '</small></div><span class="chip ok"><i></i>' + t('opened') + '</span></div>' +
        '<div class="shift-prog" role="img" aria-label="34%"><i style="--pct:34%"></i></div><div class="shift-progl"><span>' + t('elapsed') + '</span><span>' + t('remaining') + '</span></div>' +
        '<div class="closes"><span class="closes-t">' + t('closeA') + '</span><ul>' +
        '<li class="ok">' + ico('check') + '<b class="num">10</b>' + t('clClosed') + '</li>' +
        '<li class="late">' + ico('clock') + '<b class="num">1</b>' + t('clLate') + '</li>' +
        '<li class="unk">' + ico('info') + '<b class="num">1</b>' + t('clUnknown') + '</li></ul></div>' +
        '<dl class="stats">' + st('shSales', n(6940), 'sar') + st('shLitres', n(3270), 'L') + st('shTx', '112') +
        st('shAtt', '4') + st('shVar', '-12.50', 'sar') + st('shCash', n(1874), 'sar') + '</dl>';
    },
    foot: function () {
      return '<span>' + t('product') + ' · ' + t('foot') + ' · ' + t('kpiStale') + '</span><span class="tag">' + t('sample') + '</span>';
    }
  };

  /* A [data-p] panel = card header (title, optional sub-title, optional extra) + its renderer. */
  function fresh(key, live) { return '<span class="fresh' + (live ? ' live' : '') + '"><i></i>' + t(key) + '</span>'; }
  var PANEL = {
    pumps: function () {
      return head('pumps', t('liveStation'), fresh('fresh1s', 1) +
        '<span class="seg" role="group"><button type="button" class="on" aria-pressed="true">' + t('vTiles') + '</button><button type="button" aria-pressed="false">' + t('vTable') + '</button></span>' +
        '<button class="btn danger sm" type="button" title="' + t('estopHint') + '">' + ico('stop') + t('estop') + '</button>');
    },
    tanks: function () { return head('tanks', t('olaya'), fresh('fresh1m')); },
    chart: function () { return head('salesByHour', t('kSar'), '<span class="legend"><span><i class="lg-1"></i>' + t('today') + '</span><span><i class="lg-2"></i>' + t('yesterday') + '</span></span>' + fresh('freshNow')); },
    prices: function () { return head('pricesT', t('perL'), '<a href="#">' + t('seeAll') + '</a>'); },
    stations: function () { return head('stBoard', t('worst'), '<a href="#">' + t('seeAnalytics') + '</a>'); },
    txs: function () { return head('recentTx', t('olaya'), fresh('fresh1s', 1) + '<a href="#">' + t('seeAll') + '</a>'); },
    grades: function () { return head('byGrade', t('today')); },
    payments: function () { return head('paymentTypes', t('today')); },
    shift: function () { return head('shiftPanel', t('olaya')); }
  };

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  function render() {
    var root = document.documentElement;
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    each('[data-p]', function (el) {
      el.innerHTML = el.getAttribute('data-p').split(' ').map(function (key) {
        return '<div class="sec sec-' + key + '">' + PANEL[key]() + '<div class="card-b">' + R[key](el) + '</div></div>';
      }).join('');
    });
    each('[data-c]', function (el) { el.innerHTML = R[el.getAttribute('data-c')](el); });
    each('[data-t]', function (el) { el.textContent = t(el.getAttribute('data-t')); });
    each('[data-i]', function (el) { el.innerHTML = ico(el.getAttribute('data-i')); });
    each('[data-tl]', function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-tl'))); });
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
    var a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) {
      var q = document.getElementById('q');
      if (q && q.offsetParent) { e.preventDefault(); q.focus(); }
    }
  });

  render();
  setInterval(function () {
    CLOCK += 1;
    each('[data-clock]', function (el) { el.textContent = clockNow(); });
  }, 1000);
  if (!/[?&]embed=1/.test(location.search)) switcher();
  else document.documentElement.classList.add('is-embed');
})();
