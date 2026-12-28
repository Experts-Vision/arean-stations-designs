/* Sample content + renderers for design-2-v2.html ("Clear sky", second version).
   Headline figures are the same as assets/mock.js. Every added figure is derived from them or
   is coherent with them (avg. ticket = sales / transactions, margin = profit / sales,
   ullage = capacity - volume, time-to-empty = volume / hourly draw, ...).
   Fills [data-c], [data-p] and [data-t] slots in Arabic or English. */
(function () {
  'use strict';

  /* Arabic is the default on every fresh visit; a switch to English lasts for the browser tab only. */
  var lang = 'ar';
  try { lang = sessionStorage.getItem('arean.mock.lang') || 'ar'; } catch (e) { /* file:// may block storage */ }
  var forced = (location.search.match(/[?&]lang=(ar|en)\b/) || [])[1];
  if (forced) lang = forced;
  else if (/[?&]embed=1/.test(location.search)) lang = 'ar'; /* index previews are always Arabic */

  var state = { range: 'r1', sortKey: 'worst', sortDir: -1, cat: 'all', ack: {}, cmp: 'y', pumpView: 'tiles' };
  var t0 = Date.now(), UNPAID_AT_LOAD = 252; /* pump 3 has been awaiting payment for 04:12 at load */

  var T = {
    product: ['أرين للمحطات', 'AREAN Stations'],
    productLong: ['منصة أرين لإدارة محطات الوقود', 'AREAN fuel-station management platform'],
    home: ['الرئيسية', 'Home'],
    overview: ['نظرة عامة', 'Overview'], live: ['العمليات المباشرة', 'Live operations'],
    analytics: ['التحليلات', 'Analytics'], operations: ['العمليات', 'Operations'],
    assets: ['الأصول', 'Assets'], users: ['المستخدمون', 'Users'], reports: ['التقارير', 'Reports'],
    audit: ['سجل التدقيق', 'Audit log'], preferences: ['التفضيلات', 'Preferences'],
    configurations: ['الإعدادات', 'Configurations'],
    navMonitor: ['المتابعة', 'Monitor'], navManage: ['الإدارة', 'Manage'], navSystem: ['النظام', 'System'],
    search: ['محطة، مضخة، خزان، رقم معاملة…', 'Station, pump, tank, transaction no.…'],
    searchShort: ['بحث', 'Search'], menu: ['القائمة', 'Menu'],
    otherLang: ['English', 'العربية'], notifications: ['التنبيهات', 'Notifications'],
    userName: ['سارة العتيبي', 'Sara Alotaibi'], userRole: ['مدير الحساب', 'Account admin'], userInit: ['س', 'S'],
    scope: ['جميع المحطات المصرّح لك بها', 'All stations you have access to'],
    updated: ['آخر تحديث', 'Updated'],
    allStations: ['كل المحطات', 'All stations'],
    r1: ['اليوم', 'Today'], r7: ['7 أيام', '7 days'], r30: ['30 يومًا', '30 days'], range: ['الفترة', 'Period'],
    exportBtn: ['تصدير', 'Export'], openLive: ['فتح العمليات المباشرة', 'Open live operations'],
    bizDay: ['يوم العمل', 'Business day'], bizDate: ['الجمعة 25 ديسمبر 2026', 'Fri 25 Dec 2026'], open: ['مفتوح', 'Open'],
    openShifts: ['الورديات المفتوحة', 'Open shifts'], onDuty: ['عاملًا مناوبًا', 'attendants on duty'],
    netNormal: ['11 محطة طبيعية', '11 stations normal'], netOff: ['1 غير متصلة', '1 offline'],

    queueTitle: ['يتطلب انتباهك الآن', 'Needs attention now'],
    queueSub: ['مرتّبة حسب الأثر على المال والسلامة، لا حسب وقت الوصول', 'Ranked by money and safety impact, not by arrival time'],
    catAll: ['الكل', 'All'], catConn: ['الاتصال', 'Connectivity'], catTank: ['الخزانات', 'Tanks'], catPay: ['المدفوعات', 'Payments'],
    sevHigh: ['عالٍ', 'High'], sevMed: ['متوسط', 'Medium'], sevLow: ['منخفض', 'Low'],
    q1t: ['محطة الخرج لا تصل إلى السحابة', 'Al Kharj station is not reaching the cloud'],
    q1d: ['ما زالت تبيع بشكل طبيعي والمبيعات تُحفظ محليًا وتُزامَن عند عودة الاتصال. أرقامها هنا هي آخر قيمة معروفة.',
      'Still selling normally; sales are stored locally and sync on reconnect. Its figures here are last-known values.'],
    q1c: ['السبب المرجّح: انقطاع الرابط، لا عطل في المتحكم', 'Likely cause: uplink down, not a controller fault'],
    q1m: ['14 إنذار اتصال في حادثة واحدة', '14 connection alarms in one incident'],
    q1a: ['منذ 13:42 · 3 س 16 د', 'Since 13:42 · 3 h 16 min'],
    q1iv: ['≈ 1,450 ر.س', '≈ SAR 1,450'], q1il: ['مبيعات تقديرية لم تُزامَن بعد', 'estimated sales not yet synced'],
    q2t: ['الخزان 3 (ديزل) تحت حد إعادة الطلب · محطة العليا', 'Tank 3 (diesel) is below reorder level · Al Olaya'],
    q2d: ['المستوى 18% (5,400 لتر). توريد 20,000 لتر يتسع في الفراغ المتاح (24,600 لتر).',
      'Level 18% (5,400 L). A 20,000 L delivery fits the free space (24,600 L).'],
    q2c: ['السبب المرجّح: سحب فعلي مطابق للمبيعات', 'Likely cause: real drawdown, matches sales'],
    q2m: ['4 إنذارات مستوى في حادثة واحدة', '4 level alarms in one incident'],
    q2a: ['منذ 15:10 · 1 س 48 د', 'Since 15:10 · 1 h 48 min'],
    q2iv: ['≈ 43 ساعة', '≈ 43 hours'], q2il: ['حتى النفاد بمعدل 125 لتر/ساعة', 'to empty at 125 L/hour'],
    q3t: ['عملية غير مدفوعة على المضخة 3 · محطة العليا', 'Unpaid sale on pump 3 · Al Olaya'],
    q3d: ['بنزين 95 · 20.0 لتر. تجاوزت مهلة الدفع البالغة 3 دقائق.', 'Gasoline 95 · 20.0 L. Past the 3-minute payment window.'],
    q3c: ['السبب المرجّح: لم يُغلق العامل التحصيل', 'Likely cause: attendant has not closed the payment'],
    q3m: ['إنذار واحد', '1 alarm'],
    q3a: ['بانتظار الدفع منذ', 'Awaiting payment for'],
    q3iv: ['46.60 ر.س', 'SAR 46.60'], q3il: ['مبلغ غير محصّل', 'not yet collected'],
    unassigned: ['غير مُسند', 'Unassigned'], noOwner: ['لا أحد يتابعها بعد', 'Nobody is on it yet'],
    o2: ['خالد الحربي', 'Khalid Alharbi'], o2r: ['مدير محطة العليا', 'Al Olaya manager'], o2i: ['خ', 'K'],
    o3: ['فهد القحطاني', 'Fahad Alqahtani'], o3r: ['عامل · الوردية 2', 'Attendant · shift 2'], o3i: ['ف', 'F'],
    impact: ['الأثر', 'Impact'], owner: ['المسؤول', 'Owner'],
    callStation: ['اتصل بالمحطة', 'Call station'], assign: ['إسناد', 'Assign'], ack: ['إقرار', 'Acknowledge'],
    acked: ['تم الإقرار · أنتِ', 'Acknowledged · you'], undo: ['تراجع', 'Undo'],
    orderDelivery: ['اطلب توريدًا', 'Order delivery'], openPump: ['افتح المضخة', 'Open pump'],
    calm: ['11 محطة تعمل بشكل طبيعي', '11 stations are running normally'],
    collapsed: ['19 إنذارًا خامًا دُمجت في 3 حوادث', '19 raw alarms collapsed into 3 incidents'],
    alarmLog: ['سجل الإنذارات', 'Alarm log'], noneInCat: ['لا شيء يتطلب انتباهك في هذه الفئة.', 'Nothing needs your attention in this category.'],

    kpiHead: ['أرقام اليوم', 'Today so far'], kpiFresh: ['مباشر من 11 محطة', 'Live from 11 stations'],
    kpiStale: ['الخرج: آخر قيمة معروفة 13:42', 'Al Kharj: last known 13:42'],
    salesToday: ['مبيعات اليوم', 'Sales today'], litres: ['اللترات المباعة', 'Litres sold'],
    txns: ['المعاملات', 'Transactions'], grossProfit: ['إجمالي الربح', 'Gross profit'],
    vsYesterday: ['عن نفس الوقت أمس', 'vs. same time yesterday'],
    avgTicket: ['متوسط الفاتورة', 'Avg. ticket'], avgFill: ['متوسط التعبئة', 'Avg. fill'],
    perHour: ['المعدل في الساعة', 'Per hour'], margin: ['هامش الربح', 'Margin'],
    sar: ['ر.س', 'SAR'], L: ['لتر', 'L'], perL: ['ر.س / لتر', 'SAR / L'], kSar: ['ألف ر.س', 'k SAR'],
    salesByHour: ['المبيعات حسب الساعة', 'Sales by hour'],
    chartSubY: ['ألف ر.س · اليوم مقابل أمس', 'SAR thousand · today vs. yesterday'],
    chartSubW: ['ألف ر.س · اليوم مقابل الجمعة الماضية', 'SAR thousand · today vs. last Friday'],
    today: ['اليوم', 'Today'], cmpY: ['أمس', 'Yesterday'], cmpW: ['الجمعة الماضية', 'Last Friday'], compareWith: ['قارن مع', 'Compare with'],
    peak: ['ساعة الذروة اليوم', 'Peak hour today'], hourAvg: ['متوسط الساعة', 'Hourly average'],
    totY: ['إجمالي أمس', 'Yesterday, full day'], totW: ['إجمالي الجمعة الماضية', 'Last Friday, full day'], now: ['الآن', 'now'],
    asOf: ['حتى 16:58', 'As of 16:58'], chartStale: ['لا يشمل مبيعات الخرج بعد 13:42', 'Excludes Al Kharj sales after 13:42'],
    byGrade: ['مبيعات الوقود حسب النوع', 'Fuel sales by grade'], paymentTypes: ['طرق الدفع', 'Payment types'],
    total: ['الإجمالي', 'Total'],
    pumps: ['المضخات', 'Pumps'], tanks: ['الخزانات', 'Tanks'],
    liveStation: ['محطة العليا · الرياض', 'Al Olaya station · Riyadh'], liveLabel: ['مباشر', 'Live'],
    viewTiles: ['بطاقات', 'Tiles'], viewTable: ['جدول', 'Table'], view: ['طريقة العرض', 'View'],
    nozzle: ['فوهة', 'Nozzle'], nz: ['ف', 'N'], grade: ['النوع', 'Grade'], amount: ['المبلغ (ر.س)', 'Amount (SAR)'], volumeL: ['الكمية (لتر)', 'Volume (L)'],
    elapsed: ['المدة', 'Elapsed'], unpaidFor: ['غير مدفوعة منذ', 'Unpaid for'],
    preset: ['مبلغ محدد', 'preset'], lastSale: ['آخر عملية', 'Last sale'], since: ['منذ', 'Since'],
    gaugeAgo: ['قراءة المقياس قبل دقيقتين', 'Gauge read 2 min ago'],
    tVolume: ['الحجم (لتر)', 'Volume (L)'], tUllage: ['الفراغ (لتر)', 'Ullage (L)'], tEmpty: ['حتى النفاد', 'Time to empty'],
    tWater: ['الماء (مم)', 'Water (mm)'], tTemp: ['الحرارة (°م)', 'Temp. (°C)'], tCap: ['السعة (لتر)', 'Capacity (L)'],
    d29: ['2.9 يوم', '2.9 days'], d43: ['4.3 يوم', '4.3 days'], h43: ['43 ساعة', '43 hours'], d22: ['22 يومًا', '22 days'],
    reorder: ['حد إعادة الطلب 25%', 'Reorder level 25%'], lowLevel: ['منخفض', 'Low'], normal: ['طبيعي', 'Normal'],
    delivFit: ['توريد مقترح للخزان 3: 20,000 لتر، يتسع في الفراغ (24,600 لتر)', 'Suggested delivery for tank 3: 20,000 L, fits the ullage (24,600 L)'],
    delivLast: ['آخر توريد مكتشف: الخزان 1 · 12,000 لتر · أمس 22:10', 'Last delivery detected: tank 1 · 12,000 L · yesterday 22:10'],
    prices: ['أسعار الوقود', 'Fuel prices'], pricesSub: ['السارية الآن في 12 محطة', 'In effect now at 12 stations'],
    tomorrow: ['غدًا', 'Tomorrow'], noChange: ['بدون تغيير', 'No change'],
    rollTitle: ['نشر أسعار الغد', 'Tomorrow’s price rollout'], rollSub: ['يسري 00:00 · معتمد', 'Effective 00:00 · approved'],
    rollDone: ['محطات أكدت الاستلام', 'stations confirmed'],
    lag1: ['الخرج', 'Al Kharj'], lag1s: ['غير متصلة · ستستلم عند عودة الاتصال', 'Offline · will receive on reconnect'],
    lag2: ['الروضة', 'Al Rawdah'], lag3: ['الفيصلية', 'Al Faisaliah'], pendingAck: ['بانتظار التأكيد', 'Awaiting confirmation'],
    trackRoll: ['متابعة النشر', 'Track rollout'],
    stationsTitle: ['المحطات', 'Stations'], worstFirst: ['الأسوأ أولًا', 'Worst first'],
    seeAnalytics: ['التحليلات الكاملة', 'Full analytics'],
    station: ['المحطة', 'Station'], dataFresh: ['حداثة البيانات', 'Data freshness'], sales: ['المبيعات', 'Sales'],
    offSince: ['غير متصلة منذ 13:42', 'Offline since 13:42'], lastKnown: ['آخر قيمة معروفة', 'Last known'],
    dayShift: ['يوم العمل والوردية', 'Day & shift'], shiftOpen: ['مفتوح · الوردية 2', 'Open · shift 2'],
    prevVar: ['فرق الوردية السابقة', 'Prev. shift variance'], unknown: ['غير معروف', 'Unknown'], lastOpen: ['آخر حالة: مفتوح', 'Last state: open'],
    health: ['الصحة', 'Health'], uptime: ['التوفر · 7 أيام', 'Uptime · 7 d'],
    hc: ['المتحكم', 'Controller'], hg: ['مقياس الخزانات', 'Tank gauge'], hp: ['نقاط البيع', 'POS'], hu: ['الرابط', 'Uplink'],
    hOk: ['سليم', 'OK'], hBad: ['عطل', 'Fault'], hUnk: ['غير معروف', 'Unknown'],
    showing: ['5 من 12 محطة', '5 of 12 stations'], viewAll: ['عرض كل المحطات', 'View all stations'],
    openStation: ['فتح المحطة', 'Open station'], sortBy: ['ترتيب حسب', 'Sort by'],
    g91: ['بنزين 91', 'Gasoline 91'], g95: ['بنزين 95', 'Gasoline 95'], g98: ['بنزين 98', 'Gasoline 98'], gdiesel: ['ديزل', 'Diesel'],
    diesel: ['ديزل', 'DSL'],
    mada: ['مدى', 'Mada'], cash: ['نقدًا', 'Cash'], credit: ['بطاقة ائتمان', 'Credit card'], fleet: ['بطاقات الأسطول', 'Fleet cards'],
    IDLE: ['خامل', 'Idle'], AUTHORIZED: ['مصرّح', 'Authorised'], DISPENSING: ['جارٍ التزويد', 'Dispensing'],
    COMPLETED: ['بانتظار الدفع', 'Awaiting payment'], PAID: ['مدفوع', 'Paid'], MAINTENANCE: ['صيانة', 'Maintenance'],
    pump: ['المضخة', 'Pump'], tank: ['الخزان', 'Tank'], status: ['الحالة', 'Status'],
    syncTitle: ['المزامنة السحابية', 'Cloud sync'], syncBody: ['11 من 12 محطة متصلة', '11 of 12 stations connected'],
    sample: ['بيانات توضيحية', 'Sample data'],
    foot: ['أرين للمحطات · منصة إدارة محطات الوقود', 'AREAN Stations · fuel-station management platform'],
    tz: ['كل الأوقات بتوقيت الرياض (GMT+3)', 'All times in Riyadh time (GMT+3)']
  };
  function t(k) { var v = T[k]; return v ? v[lang === 'ar' ? 0 : 1] : k; }
  function n(x, d) { return x.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function num(s) { return '<span class="num">' + s + '</span>'; }
  function hh(i) { return (i < 10 ? '0' : '') + i + ':00'; }
  function mmss(s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; }
  function unpaid() { return UNPAID_AT_LOAD + Math.floor((Date.now() - t0) / 1000); }
  function timer() { return '<span class="num" data-timer>' + mmss(unpaid()) + '</span>'; }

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
    signalOff: 'M4 20v-4M9 20v-6M14 20v-2M19 20V4M3 3l18 18',
    download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
    circle: 'M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14z',
    key: 'M9 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12.5 11H21M18 11v3',
    card: 'M3 6h18v12H3zM3 10h18M7 15h4',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    checkCircle: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l3 3 5-6',
    wrench: 'M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-2-2z',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5v.5',
    chevDown: 'M6 9l6 6 6-6',
    chev: 'M9 6l6 6-6 6',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    menu: 'M4 7h16M4 12h16M4 17h16',
    refresh: 'M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4',
    cloud: 'M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.3 4.3 0 0 1-.5 8.5z',
    sort: 'M8 10l4-4 4 4M8 14l4 4 4-4',
    sortDesc: 'M12 5v14M6 13l6 6 6-6',
    sortAsc: 'M12 19V5M6 11l6-6 6 6',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
    userPlus: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M19 8v6M16 11h6',
    truck: 'M3 6h11v10H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
    grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    list: 'M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1',
    cpu: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
    bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.500 1 2.500h6c0-1 .3-1.800 1-2.500A6 6 0 0 0 12 3z'
  };
  function ico(name, cls) {
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + I[name] + '"/></svg>';
  }
  function delta(d) {
    var up = d > 0;
    return '<span class="delta ' + (up ? 'up' : 'down') + '"><svg viewBox="0 0 10 10" aria-hidden="true"><path fill="currentColor" d="' +
      (up ? 'M5 1l4.5 8h-9z' : 'M5 9L.5 1h9z') + '"/></svg>' + Math.abs(d).toFixed(1) + '%</span>';
  }
  /* Data-freshness marker used on every live block: live / as-of (aged) / stale. */
  function fresh(kind, text) {
    return '<span class="fresh ' + kind + '">' + (kind === 'live' ? '<span class="live-dot"></span>' : ico(kind === 'stale' ? 'signalOff' : 'clock')) + text + '</span>';
  }

  var HOURS = [2.1, 1.4, 0.9, 0.7, 1.2, 3.8, 7.9, 11.2, 10.4, 9.1, 8.6, 9.8, 12.4, 11.1, 9.6, 10.9, 12.8];
  var PREV = [1.8, 1.2, 1.0, 0.6, 1.0, 3.2, 7.1, 10.3, 9.9, 8.8, 8.1, 9.0, 11.2, 10.6, 9.2, 9.9, 11.6, 13.4, 14.1, 12.2, 9.4, 6.8, 4.3, 2.9];
  var LASTFRI = [2.4, 1.6, 1.1, 0.8, 1.1, 3.1, 6.4, 9.8, 10.6, 9.9, 9.2, 8.4, 9.6, 11.8, 10.4, 10.6, 12.1, 13.9, 14.6, 13.0, 10.2, 7.4, 4.9, 3.2];
  var KPIS = [
    { k: 'salesToday', v: n(123900), u: 'sar', d: 8.4, i: 'cash', sp: HOURS, fk: 'avgTicket', fv: n(62.58, 2), fu: 'sar' },
    { k: 'litres', v: n(58400), u: 'L', d: 5.1, i: 'drop', sp: [3, 2, 2, 1, 2, 5, 8, 11, 10, 9, 9, 10, 12, 11, 10, 11, 12], fk: 'avgFill', fv: n(29.5, 1), fu: 'L' },
    { k: 'txns', v: n(1980), u: '', d: -1.8, i: 'operations', sp: [9, 8, 8, 7, 8, 10, 12, 13, 12, 11, 10, 10, 11, 10, 9, 9, 9], fk: 'perHour', fv: n(116), fu: '' },
    { k: 'grossProfit', v: n(14650), u: 'sar', d: 6.2, i: 'trend', sp: [2, 2, 1, 1, 2, 4, 7, 9, 9, 8, 8, 9, 11, 10, 9, 10, 12], fk: 'margin', fv: '11.8%', fu: '' }
  ];
  var NAV = [
    ['navMonitor', ['overview', 'analytics', 'operations']],
    ['navManage', ['assets', 'users', 'reports', 'audit']],
    ['navSystem', ['preferences', 'configurations']]
  ];
  var TOTAL_SALES = 123900;
  var GRADES = [['91', 52, 30368], ['95', 24, 14016], ['diesel', 21, 12264], ['98', 3, 1752]];
  var PAYS = [['mada', 46, 56994], ['cash', 27, 33453], ['credit', 15, 18585], ['fleet', 12, 14868]];
  /* health = controller, tank gauge, POS, uplink: 1 ok, 0 fault, -1 unknown (no data since the link dropped) */
  var STATIONS = [
    { name: ['محطة العليا', 'Al Olaya'], city: ['الرياض', 'Riyadh'], on: 1, sales: 21480, litres: 10130, txns: 342, v: 12.5, up: 99.9, h: [1, 1, 1, 1] },
    { name: ['محطة النخيل', 'Al Nakheel'], city: ['جدة', 'Jeddah'], on: 1, sales: 18910, litres: 8920, txns: 301, v: -4, up: 99.7, h: [1, 1, 1, 1] },
    { name: ['محطة الملز', 'Al Malaz'], city: ['الرياض', 'Riyadh'], on: 1, sales: 16240, litres: 7660, txns: 263, v: 0, up: 100, h: [1, 1, 1, 1] },
    { name: ['محطة الشاطئ', 'Al Shati'], city: ['الدمام', 'Dammam'], on: 1, sales: 14070, litres: 6640, txns: 228, v: 3.25, up: 99.8, h: [1, 1, 1, 1] },
    { name: ['محطة الخرج', 'Al Kharj'], city: ['الخرج', 'Al Kharj'], on: 0, sales: 6120, litres: 2890, txns: 97, v: -8.75, up: 96.4, h: [-1, -1, -1, 0] }
  ];
  var HEALTH = [['hc', 'cpu'], ['hg', 'drop'], ['hp', 'card'], ['hu', 'signal']];
  /* pump, state, grade, amount, litres, note key, note time, nozzle */
  var PUMPS = [
    [1, 'DISPENSING', '91', 31.40, 14.4, null, null, 1], [2, 'IDLE', '91', null, null, 'lastSale', '16:51', 1],
    [3, 'COMPLETED', '95', 46.60, 20.0, null, null, 2], [4, 'PAID', '91', 87.20, 40.0, null, null, 1],
    [5, 'AUTHORIZED', 'diesel', 100.00, null, null, null, 1], [6, 'DISPENSING', 'diesel', 58.10, 35.0, null, null, 1],
    [7, 'IDLE', '95', null, null, 'lastSale', '16:44', 2], [8, 'MAINTENANCE', '98', null, null, 'since', '09:15', 2]
  ];
  var STATE_ORDER = ['DISPENSING', 'AUTHORIZED', 'COMPLETED', 'PAID', 'IDLE', 'MAINTENANCE'];
  var STATE_ICO = { IDLE: 'circle', AUTHORIZED: 'key', DISPENSING: 'drop', COMPLETED: 'card', PAID: 'check', MAINTENANCE: 'wrench' };
  /* tank, grade, %, litres, capacity, time-to-empty key, water mm, temp C */
  var TANKS = [[1, '91', 72, 21600, 30000, 'd29', 0, 24.1], [2, '95', 48, 14400, 30000, 'd43', 0, 23.8],
    [3, 'diesel', 18, 5400, 30000, 'h43', 4, 22.6], [4, '98', 64, 9600, 15000, 'd22', 0, 24.4]];
  var PRICES = [['91', 2.18, null], ['95', 2.33, null], ['diesel', 1.66, 1.79], ['98', 4.03, 3.95]];
  var QUEUE = [
    { id: 'q1', cat: 'conn', sev: 'high', ico: 'signalOff', owner: null, acts: [['phone', 'callStation', 1], ['userPlus', 'assign']] },
    { id: 'q2', cat: 'tank', sev: 'med', ico: 'drop', owner: 'o2', acts: [['truck', 'orderDelivery', 1], ['phone', 'callStation']] },
    { id: 'q3', cat: 'pay', sev: 'low', ico: 'card', owner: 'o3', acts: [['phone', 'callStation', 1]], timer: 1 }
  ];
  var CATS = [['all', 'catAll'], ['conn', 'catConn'], ['tank', 'catTank'], ['pay', 'catPay']];
  var SEV = { high: ['bad', 'sevHigh'], med: ['warn', 'sevMed'], low: ['info', 'sevLow'] };

  function grade(g) {
    return '<span class="grade g-' + g + (g === 'diesel' ? ' txt">' + t('diesel') : '">' + g) + '</span>';
  }
  function pts(arr, w, h, max) {
    return arr.map(function (v, i) { return (w * i / (arr.length - 1)).toFixed(1) + ',' + (h - 2 - (h - 5) * v / max).toFixed(1); }).join(' ');
  }
  function seg(act, items, current, label) {
    return '<div class="seg sm" role="group" aria-label="' + label + '">' + items.map(function (it) {
      var on = current === it[0];
      return '<button type="button" data-act="' + act + '" data-v="' + it[0] + '" aria-pressed="' + on + '"' + (on ? ' class="is-active"' : '') + (it[3] ? ' aria-label="' + it[3] + '" title="' + it[3] + '"' : '') + '>' + (it[2] ? ico(it[2]) : '') + (it[1] || '') + '</button>';
    }).join('') + '</div>';
  }

  var R = {
    nav: function () {
      var first = true;
      return NAV.map(function (g) {
        return '<div class="nav-g">' + t(g[0]) + '</div>' + g[1].map(function (k) {
          var on = first; first = false;
          return '<a href="#" class="nav-item' + (on ? ' is-active' : '') + '"' + (on ? ' aria-current="page"' : '') + '>' + ico(k) + '<span>' + t(k) + '</span></a>';
        }).join('');
      }).join('');
    },
    sidefoot: function () {
      var bars = '';
      for (var i = 0; i < 12; i++) bars += '<i' + (i === 11 ? ' class="off"' : '') + '></i>';
      return '<div class="side-foot"><div class="side-foot-h">' + ico('cloud') + '<span>' + t('syncTitle') + '</span></div>' +
        '<div class="sync-bar" aria-hidden="true">' + bars + '</div><p>' + t('syncBody') + '</p></div>' +
        '<p class="side-meta">' + t('productLong') + '</p>';
    },
    tools: function () {
      return '<button class="tool sq menu-btn" type="button" data-act="nav" aria-label="' + t('menu') + '">' + ico('menu') + '</button>' +
        '<img class="top-mark" src="assets/arean-mark.png" alt="AREAN">' +
        '<nav class="crumbs" aria-label="Breadcrumb"><a href="#">' + t('home') + '</a>' + ico('chev', 'flip') + '<b aria-current="page">' + t('overview') + '</b></nav>' +
        '<label class="search" for="q">' + ico('search') + '<input id="q" type="search" placeholder="' + t('search') + '"><kbd aria-hidden="true">Ctrl K</kbd></label>' +
        '<span class="spacer"></span>' +
        '<button class="tool sq search-btn" type="button" aria-label="' + t('searchShort') + '">' + ico('search') + '</button>' +
        '<button class="tool" type="button" data-act="lang">' + ico('globe') + '<span class="lang-t">' + t('otherLang') + '</span></button>' +
        '<button class="tool sq" type="button" aria-label="' + t('notifications') + '">' + ico('bell') + '<i class="badge">3</i></button>' +
        '<button class="user" type="button"><span class="avatar">' + t('userInit') + '</span><span class="user-t"><b>' + t('userName') + '</b><small>' + t('userRole') + '</small></span>' + ico('chevDown') + '</button>';
    },
    pagehead: function () {
      return '<div><h1>' + t('overview') + '</h1><p class="ph-sub"><span>' + t('scope') + '</span><i class="sep"></i>' +
        '<span class="ph-upd">' + ico('refresh') + t('updated') + ' ' + num('16:58') + '</span></p></div>' +
        '<div class="actions">' +
        '<button class="btn" type="button" aria-haspopup="listbox">' + ico('assets') + t('allStations') + '<span class="count num">12</span>' + ico('chevDown') + '</button>' +
        '<div class="seg" role="group" aria-label="' + t('range') + '">' + ['r1', 'r7', 'r30'].map(function (r) {
          return '<button type="button" data-act="range" data-v="' + r + '" aria-pressed="' + (state.range === r) + '"' + (state.range === r ? ' class="is-active"' : '') + '>' + t(r) + '</button>';
        }).join('') + '</div>' +
        '<button class="btn" type="button">' + ico('download') + t('exportBtn') + '</button>' +
        '<button class="btn primary" type="button">' + t('openLive') + ico('arrow', 'flip') + '</button></div>';
    },
    subbar: function () {
      return '<div class="seg tabs"><a href="#" class="is-active" aria-current="page">' + t('overview') + '</a><a href="#">' + t('live') + '<span class="live-dot"></span></a></div>' +
        '<div class="status">' +
        '<div class="status-i">' + ico('calendar') + '<span>' + t('bizDay') + '</span><b>' + t('bizDate') + '</b><span class="chip ok"><i></i>' + t('open') + '</span></div>' +
        '<div class="status-i">' + ico('clock') + '<span>' + t('openShifts') + '</span><b class="num">12</b><span>· ' + num('38') + ' ' + t('onDuty') + '</span></div>' +
        '<div class="status-i">' + ico('checkCircle', 'ok-ico') + '<b>' + t('netNormal') + '</b><span>· ' + t('netOff') + '</span></div>' +
        '</div>';
    },
    queue: function () {
      var counts = { all: QUEUE.length };
      QUEUE.forEach(function (q) { counts[q.cat] = (counts[q.cat] || 0) + 1; });
      var items = QUEUE.filter(function (q) { return state.cat === 'all' || q.cat === state.cat; });
      var head = '<div class="card-h"><div class="card-t"><h2>' + t('queueTitle') + '<span class="count-pill">' + QUEUE.length + '</span></h2><p>' + t('queueSub') + '</p></div>' +
        '<div class="card-x"><div class="seg sm" role="group" aria-label="' + t('queueTitle') + '">' + CATS.map(function (c) {
          var on = state.cat === c[0];
          return '<button type="button" data-act="cat" data-v="' + c[0] + '" aria-pressed="' + on + '"' + (on ? ' class="is-active"' : '') + '>' + t(c[1]) + ' <span class="num">' + (counts[c[0]] || 0) + '</span></button>';
        }).join('') + '</div>' + fresh('live', t('liveLabel')) + '</div></div>';
      var rows = items.map(function (q) {
        var rank = QUEUE.indexOf(q) + 1, sev = SEV[q.sev], acked = !!state.ack[q.id];
        var own = q.owner
          ? '<div class="q-who"><span class="avatar sm">' + t(q.owner + 'i') + '</span><b>' + t(q.owner) + '</b></div><span>' + t(q.owner + 'r') + '</span>'
          : '<div class="q-who"><span class="avatar sm none">?</span><b>' + t('unassigned') + '</b></div><span>' + t('noOwner') + '</span>';
        return '<li class="q sev-' + q.sev + (acked ? ' is-ack' : '') + '">' +
          '<span class="q-rank num" aria-hidden="true">' + rank + '</span><span class="q-ico">' + ico(q.ico) + '</span>' +
          '<div class="q-main"><div class="q-title"><b>' + t(q.id + 't') + '</b><span class="chip ' + sev[0] + '">' + t(sev[1]) + '</span>' +
          (acked ? '<span class="chip mute">' + ico('check') + t('acked') + ' ' + num('16:58') + '</span>' : '') + '</div>' +
          '<p>' + t(q.id + 'd') + '</p>' +
          '<div class="q-meta"><span>' + ico('clock') + t(q.id + 'a') + (q.timer ? ' ' + timer() : '') + '</span><span>' + ico('layers') + t(q.id + 'm') + '</span><span>' + ico('bulb') + t(q.id + 'c') + '</span></div></div>' +
          '<div class="q-imp"><small>' + t('impact') + '</small><b>' + t(q.id + 'iv') + '</b><span>' + t(q.id + 'il') + '</span></div>' +
          '<div class="q-own"><small>' + t('owner') + '</small>' + own + '</div>' +
          '<div class="q-act">' + q.acts.map(function (a) {
            return '<button type="button" class="btn sm' + (a[2] ? ' strong' : '') + '">' + ico(a[0]) + t(a[1]) + '</button>';
          }).join('') +
          '<button type="button" class="btn sm" data-act="ack" data-v="' + q.id + '" aria-pressed="' + acked + '">' + ico('check') + t(acked ? 'undo' : 'ack') + '</button></div></li>';
      }).join('');
      return head + '<ol class="queue">' + (rows || '<li class="q-empty">' + ico('checkCircle') + t('noneInCat') + '</li>') + '</ol>' +
        '<div class="card-f calm"><span class="calm-t">' + ico('checkCircle') + '<b>' + t('calm') + '</b><span>· ' + t('collapsed') + '</span></span>' + link('alarmLog') + '</div>';
    },
    kpihead: function () {
      return '<h2>' + t('kpiHead') + '</h2>' + fresh('live', t('kpiFresh')) + fresh('stale', t('kpiStale'));
    },
    kpis: function () {
      return KPIS.map(function (k, idx) {
        var id = 'sp' + idx, p = pts(k.sp, 100, 34, 14);
        return '<div class="kpi"><div class="kpi-top"><span class="kpi-ico">' + ico(k.i) + '</span><span class="kpi-label">' + t(k.k) + '</span></div>' +
          '<div class="kpi-value"><b class="num">' + k.v + '</b>' + (k.u ? '<small>' + t(k.u) + '</small>' : '') + '</div>' +
          '<div class="kpi-delta">' + delta(k.d) + '<span>' + t('vsYesterday') + '</span></div>' +
          '<svg class="spark" viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00A8F3" stop-opacity=".2"/><stop offset="1" stop-color="#00A8F3" stop-opacity="0"/></linearGradient></defs>' +
          '<polygon fill="url(#' + id + ')" points="0,34 ' + p + ' 100,34"/><polyline vector-effect="non-scaling-stroke" points="' + p + '"/></svg>' +
          '<div class="kpi-foot"><span>' + t(k.fk) + '</span><span><b class="num">' + k.fv + '</b>' + (k.fu ? ' ' + t(k.fu) : '') + '</span></div></div>';
      }).join('');
    },
    chart: function () {
      function stat(label, value, extra) {
        return '<div class="ch-stat"><small>' + label + '</small><div><b class="num">' + value + '</b><span>' + extra + '</span></div></div>';
      }
      var w = state.cmp === 'w';
      return '<div class="ch-stats">' +
        stat(t('peak'), '16:00', num('12.8') + ' ' + t('kSar')) +
        stat(t('hourAvg'), '7.3', t('kSar')) +
        stat(t(w ? 'totW' : 'totY'), w ? '186.1' : '177.6', t('kSar')) +
        '</div><div class="chart-wrap" data-chart></div>' +
        '<div class="block-fresh">' + fresh('aged', t('asOf')) + fresh('stale', t('chartStale')) + '</div>';
    },
    grades: function () {
      return '<div class="grades">' + GRADES.map(function (g) {
        return '<div class="grade-row">' + grade(g[0]) + '<span class="name">' + t('g' + g[0]) + '</span><span class="v">' + num(n(g[2])) + ' ' + t('L') + '</span><span class="pct num">' + g[1] + '%</span>' +
          '<span class="bar g-' + g[0] + '"><i style="--pct:' + g[1] + '%"></i></span></div>';
      }).join('') + '</div>';
    },
    payments: function () {
      return '<div class="pays"><div class="pay-bar" aria-hidden="true">' + PAYS.map(function (p, i) { return '<i class="p' + (i + 1) + '" style="--w:' + p[1] + '"></i>'; }).join('') + '</div>' +
        PAYS.map(function (p, i) {
          return '<div class="pay-row p' + (i + 1) + '"><span class="dot"></span><span class="name">' + t(p[0]) + '</span><span class="v">' + num(n(p[2])) + ' ' + t('sar') + '</span><span class="pct num">' + p[1] + '%</span></div>';
        }).join('') + '</div>';
    },
    stations: function () {
      var li = lang === 'ar' ? 0 : 1;
      var rows = STATIONS.slice().sort(function (a, b) {
        if (state.sortKey === 'worst') return (a.on - b.on) || (a.up - b.up);
        return (a[state.sortKey] - b[state.sortKey]) * state.sortDir;
      });
      function th(key, label, cls) {
        var on = state.sortKey === key;
        return '<th class="r' + (cls ? ' ' + cls : '') + '"' + (on ? ' aria-sort="' + (state.sortDir < 0 ? 'descending' : 'ascending') + '"' : '') + '>' +
          '<button type="button" class="th-sort" data-act="sort" data-k="' + key + '" title="' + t('sortBy') + ' ' + label + '">' + label +
          ico(on ? (state.sortDir < 0 ? 'sortDesc' : 'sortAsc') : 'sort') + '</button></th>';
      }
      var stName = ['hOk', 'hBad', 'hUnk'];
      return '<div class="tbl-wrap"><table><thead><tr><th>' + t('station') + '</th><th class="col-fr">' + t('dataFresh') + '</th>' +
        th('sales', t('sales') + ' (' + t('sar') + ')') + th('litres', t('litres'), 'col-md') + th('txns', t('txns'), 'col-md') +
        '<th class="col-lg">' + t('dayShift') + '</th><th class="col-lg">' + t('health') + '</th>' + th('up', t('uptime'), 'col-lg') +
        '<th><span class="sr">' + t('openStation') + '</span></th></tr></thead><tbody>' +
        rows.map(function (s) {
          var share = s.sales / TOTAL_SALES * 100;
          var hs = s.h.map(function (v, i) {
            var k = v === 1 ? 0 : v === 0 ? 1 : 2;
            return '<span class="hm ' + ['ok', 'bad', 'unk'][k] + '" title="' + t(HEALTH[i][0]) + ': ' + t(stName[k]) + '">' + ico(HEALTH[i][1]) + '<span class="sr">' + t(HEALTH[i][0]) + ': ' + t(stName[k]) + '</span></span>';
          }).join('');
          var vr = (s.v > 0 ? '+' : s.v < 0 ? '−' : '') + n(Math.abs(s.v), 2);
          return '<tr' + (s.on ? '' : ' class="is-stale"') + '><td><div class="st-cell"><span class="st-mark">' + ico('assets') + '</span><div><b>' + s.name[li] + '</b><small>' + s.city[li] + '</small><span class="st-fresh">' + (s.on ? fresh('live', t('liveLabel')) : fresh('stale', t('offSince'))) + '</span></div></div></td>' +
            '<td class="col-fr">' + (s.on ? fresh('live', t('liveLabel')) : fresh('stale', t('offSince'))) + '</td>' +
            '<td class="r"><div class="sales-c"><b class="num">' + n(s.sales) + '</b><span class="bar" title="' + share.toFixed(1) + '%"><i style="--pct:' + (share / 20 * 100).toFixed(1) + '%"></i></span>' +
            '<small>' + (s.on ? num(share.toFixed(1) + '%') : t('lastKnown') + ' ' + num('13:42')) + '</small></div></td>' +
            '<td class="r col-md val">' + num(n(s.litres)) + '</td><td class="r col-md val">' + num(n(s.txns)) + '</td>' +
            '<td class="col-lg"><div class="two"><b>' + (s.on ? t('shiftOpen') : t('unknown')) + '</b><small>' + (s.on ? t('prevVar') + ' ' + num(vr) : t('lastOpen')) + '</small></div></td>' +
            '<td class="col-lg"><div class="hstrip">' + hs + '</div></td>' +
            '<td class="r col-lg">' + num(s.up.toFixed(1) + '%') + '</td>' +
            '<td><a href="#" class="row-go" aria-label="' + t('openStation') + ' ' + s.name[li] + '">' + ico('chev', 'flip') + '</a></td></tr>';
        }).join('') + '</tbody></table></div>';
    },
    pumps: function () {
      var counts = {};
      PUMPS.forEach(function (p) { counts[p[1]] = (counts[p[1]] || 0) + 1; });
      var legend = '<div class="pump-legend">' + STATE_ORDER.map(function (s) {
        return '<span class="s-' + s + '"><i></i>' + t(s) + ' <b>' + (counts[s] || 0) + '</b></span>';
      }).join('') + '</div>';
      function st(p) { return '<div class="pump-state"><span class="st-ico">' + ico(STATE_ICO[p[1]]) + '</span>' + t(p[1]) + '</div>'; }
      if (state.pumpView === 'table') {
        return legend + '<div class="tbl-wrap pump-tbl"><table><thead><tr><th>' + t('pump') + '</th><th>' + t('nozzle') + '</th><th>' + t('status') + '</th><th class="r">' + t('amount') + '</th><th class="r">' + t('volumeL') + '</th><th class="r">' + t('elapsed') + '</th></tr></thead><tbody>' +
          PUMPS.map(function (p) {
            return '<tr class="s-' + p[1] + '"><td><b>' + t('pump') + ' ' + num(p[0]) + '</b></td><td><span class="nz">' + num(p[7]) + ' ' + grade(p[2]) + '</span></td><td>' + st(p) + '</td>' +
              '<td class="r">' + (p[3] == null ? '<span class="muted">–</span>' : '<b class="num">' + n(p[3], 2) + '</b>') + '</td>' +
              '<td class="r">' + (p[4] == null ? '<span class="muted">' + (p[3] == null ? '–' : t('preset')) + '</span>' : num(n(p[4], 1))) + '</td>' +
              '<td class="r">' + (p[1] === 'COMPLETED' ? '<span class="chip warn">' + ico('clock') + timer() + '</span>' : p[5] ? '<span class="muted">' + t(p[5]) + ' ' + num(p[6]) + '</span>' : '<span class="muted">–</span>') + '</td></tr>';
          }).join('') + '</tbody></table></div>';
      }
      return legend + '<div class="pumps">' + PUMPS.map(function (p) {
        var body = p[3] == null
          ? '<div class="pump-note">' + t(p[5]) + ' ' + num(p[6]) + '</div>'
          : '<div class="pump-amt"><span><b class="num">' + n(p[3], 2) + '</b> ' + t('sar') + '</span><span>· ' + (p[4] == null ? t('preset') : num(n(p[4], 1)) + ' ' + t('L')) + '</span></div>';
        return '<div class="pump s-' + p[1] + '"><div class="pump-head"><span class="pump-no">' + t('pump') + ' ' + num(p[0]) + '<small title="' + t('nozzle') + ' ' + p[7] + '">' + t('nz') + p[7] + '</small></span>' + grade(p[2]) + '</div>' +
          st(p) + (p[1] === 'COMPLETED' ? '<div class="pump-timer" title="' + t('unpaidFor') + '">' + ico('clock') + '<span class="sr">' + t('unpaidFor') + '</span>' + timer() + '</div>' : '') + body +
          (p[1] === 'DISPENSING' ? '<span class="pump-flow" aria-hidden="true"><i></i></span>' : '') + '</div>';
      }).join('') + '</div>';
    },
    tanks: function () {
      function row(label, fn, cls) {
        return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><th scope="row">' + label + '</th>' + TANKS.map(function (k) { return '<td' + (k[2] < 25 ? ' class="low"' : '') + '>' + fn(k) + '</td>'; }).join('') + '</tr>';
      }
      return '<div class="tanks"><span class="tank-sp" aria-hidden="true"></span>' + TANKS.map(function (k) {
        var low = k[2] < 25;
        return '<div class="tank' + (low ? ' low' : '') + '"><span class="tank-name">' + t('tank') + ' ' + num(k[0]) + '</span>' + grade(k[1]) +
          '<div class="tank-gauge" role="img" aria-label="' + k[2] + '%"><i style="--pct:' + k[2] + '%"></i></div>' +
          '<b class="tank-pct num">' + k[2] + '%</b>' +
          '<span class="chip ' + (low ? 'warn">' + ico('warn') + t('lowLevel') : 'ok"><i></i>' + t('normal')) + '</span></div>';
      }).join('') + '</div>' +
        '<table class="tank-tbl"><tbody>' +
        row(t('tVolume'), function (k) { return num(n(k[3])); }, 'strong') +
        row(t('tUllage'), function (k) { return num(n(k[4] - k[3])); }) +
        row(t('tEmpty'), function (k) { return t(k[5]); }, 'strong') +
        row(t('tWater'), function (k) { return num(k[6]); }) +
        row(t('tTemp'), function (k) { return num(k[7].toFixed(1)); }) +
        '</tbody></table>' +
        '<ul class="tank-notes"><li>' + ico('truck') + '<span>' + t('delivFit') + '</span></li><li>' + ico('checkCircle') + '<span>' + t('delivLast') + '</span></li></ul>';
    },
    prices: function () {
      var seg12 = '';
      for (var i = 0; i < 12; i++) seg12 += '<i class="' + (i < 9 ? 'done' : i < 11 ? 'wait' : 'off') + '"></i>';
      return '<div class="prices">' + PRICES.map(function (p) {
        var ch = p[2] == null ? '<small class="nochange">' + t('noChange') + '</small>'
          : '<small class="newp" title="' + t('tomorrow') + '"><span class="sr">' + t('tomorrow') + '</span>' + ico('arrow', 'flip') + '<b class="num">' + n(p[2], 2) + '</b><svg viewBox="0 0 10 10" aria-hidden="true"><path fill="currentColor" d="' + (p[2] > p[1] ? 'M5 1l4.5 8h-9z' : 'M5 9L.5 1h9z') + '"/></svg></small>';
        return '<div class="price">' + grade(p[0]) + '<b class="num">' + n(p[1], 2) + '</b><small>' + t('perL') + '</small>' + ch + '</div>';
      }).join('') + '</div>' +
        '<div class="roll"><div class="roll-h"><div><b>' + t('rollTitle') + '</b><small>' + t('rollSub') + '</small></div><div class="roll-n"><b class="num">9 / 12</b><small>' + t('rollDone') + '</small></div></div>' +
        '<div class="roll-bar" role="img" aria-label="9 / 12">' + seg12 + '</div>' +
        '<ul class="roll-lag">' +
        '<li class="off">' + ico('signalOff') + '<b>' + t('lag1') + '</b><span>' + t('lag1s') + '</span></li>' +
        '<li>' + ico('clock') + '<b>' + t('lag2') + '</b><span>' + t('pendingAck') + '</span></li>' +
        '<li>' + ico('clock') + '<b>' + t('lag3') + '</b><span>' + t('pendingAck') + '</span></li></ul></div>';
    },
    foot: function () {
      return '<span>' + t('foot') + ' · ' + t('sample') + '</span><span>' + t('tz') + '</span>';
    }
  };

  /* A [data-p] panel = header (title, optional subtitle, optional extra) + body + optional footer. */
  function link(key) { return '<a href="#" class="link">' + t(key) + ico('chev', 'flip') + '</a>'; }
  var PANEL = {
    chart: { title: 'salesByHour', sub: function () { return t(state.cmp === 'w' ? 'chartSubW' : 'chartSubY'); }, x: function () {
      return seg('cmp', [['y', t('cmpY')], ['w', t('cmpW')]], state.cmp, t('compareWith')) +
        '<span class="legend"><span><i class="lg-1"></i>' + t('today') + '</span><span><i class="lg-2"></i>' + t(state.cmp === 'w' ? 'cmpW' : 'cmpY') + '</span></span>';
    } },
    grades: { title: 'byGrade', x: function () { return '<span>' + t('total') + '</span><b>' + num(n(58400)) + ' ' + t('L') + '</b>'; }, foot: function () { return fresh('aged', t('asOf')); } },
    payments: { title: 'paymentTypes', x: function () { return '<span>' + t('total') + '</span><b>' + num(n(TOTAL_SALES)) + ' ' + t('sar') + '</b>'; }, foot: function () { return fresh('aged', t('asOf')); } },
    pumps: { title: 'pumps', sub: 'liveStation', x: function () {
      return fresh('live', t('liveLabel')) + seg('pview', [['tiles', '', 'grid', t('viewTiles')], ['table', '', 'list', t('viewTable')]], state.pumpView, t('view'));
    } },
    tanks: { title: 'tanks', sub: 'liveStation', x: function () { return fresh('aged', t('gaugeAgo')); } },
    stations: { title: 'stationsTitle', flush: true, x: function () {
      return '<button type="button" class="btn sm' + (state.sortKey === 'worst' ? ' is-on' : '') + '" data-act="sort" data-k="worst" aria-pressed="' + (state.sortKey === 'worst') + '">' + ico('sortDesc') + t('worstFirst') + '</button>' + link('seeAnalytics');
    }, foot: function () {
      return '<span class="hkey"><span>' + t('showing') + '</span><span class="hm ok">' + ico('check') + '</span>' + t('hOk') + '<span class="hm bad">' + ico('warn') + '</span>' + t('hBad') + '<span class="hm unk">' + ico('circle') + '</span>' + t('hUnk') + '</span>' + link('viewAll');
    } },
    prices: { title: 'prices', sub: 'pricesSub', x: function () { return link('trackRoll'); } }
  };

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  function panel(el) {
    var key = el.getAttribute('data-p'), p = PANEL[key];
    var sub = typeof p.sub === 'function' ? p.sub() : p.sub ? t(p.sub) : '';
    el.innerHTML = '<div class="card-h"><div class="card-t"><h2>' + t(p.title) + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' +
      (p.x ? '<div class="card-x">' + p.x() + '</div>' : '') + '</div>' +
      '<div class="card-b' + (p.flush ? ' flush' : '') + '">' + R[key](el) + '</div>' +
      (p.foot ? '<div class="card-f">' + p.foot() + '</div>' : '');
  }
  function rerender(sel) {
    each(sel, function (el) { if (el.hasAttribute('data-p')) panel(el); else el.innerHTML = R[el.getAttribute('data-c')](el); });
  }

  /* The chart is drawn at the container's real pixel size, so labels never scale down on small
     screens. The time axis is deliberately left-to-right in Arabic too (clock time reads LTR). */
  var chartW = 0;
  function drawChart() {
    var host = document.querySelector('[data-chart]');
    if (!host) return;
    var CMP = state.cmp === 'w' ? LASTFRI : PREV, cmpLabel = t(state.cmp === 'w' ? 'cmpW' : 'cmpY');
    var W = Math.max(240, Math.floor(host.clientWidth)), small = W < 520;
    chartW = W;
    var H = Math.max(small ? 210 : 280, Math.floor(host.clientHeight)), l = 30, r = 12, tp = 14, b = 26, max = 20, pw = W - l - r, ph = H - tp - b, last = HOURS.length - 1;
    function x(i) { return l + pw * i / 23; }
    function y(v) { return tp + ph * (1 - v / max); }
    function path(a) { return a.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join(''); }
    var label = t('salesByHour') + ' — ' + t(state.cmp === 'w' ? 'chartSubW' : 'chartSubY') + '. ' + t('peak') + ' 16:00, 12.8 ' + t('kSar');
    var s = '<svg class="chart" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + label + '"><defs><linearGradient id="ch-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ch-g0"/><stop offset="1" class="ch-g1"/></linearGradient></defs>';
    [0, 5, 10, 15, 20].forEach(function (v) {
      s += '<line class="' + (v ? 'ch-grid' : 'ch-base') + '" x1="' + l + '" x2="' + (W - r) + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text class="ch-lbl" x="' + (l - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + v + '</text>';
    });
    for (var h = 0; h < 24; h += (small ? 6 : 4)) {
      s += '<text class="ch-lbl" x="' + x(h) + '" y="' + (H - 6) + '" text-anchor="' + (h ? 'middle' : 'start') + '">' + hh(h) + '</text>';
    }
    s += '<path class="ch-prev" d="' + path(CMP) + '"/>' +
      '<path class="ch-area" d="' + path(HOURS) + 'L' + x(last).toFixed(1) + ' ' + y(0) + 'L' + x(0) + ' ' + y(0) + 'Z"/>' +
      '<path class="ch-line" d="' + path(HOURS) + '"/>' +
      '<line class="ch-guide" y1="' + tp + '" y2="' + y(0) + '"/><circle class="ch-pdot" r="3.5"/><circle class="ch-halo" r="11"/><circle class="ch-dot" r="5"/></svg><div class="ch-tip" aria-hidden="true"></div>';
    host.innerHTML = s;
    var tip = host.querySelector('.ch-tip'), guide = host.querySelector('.ch-guide'), dot = host.querySelector('.ch-dot'),
      halo = host.querySelector('.ch-halo'), pdot = host.querySelector('.ch-pdot');
    function show(i) {
      var has = i <= last, cx = x(i), cy = y(has ? HOURS[i] : CMP[i]);
      guide.setAttribute('x1', cx); guide.setAttribute('x2', cx);
      pdot.setAttribute('cx', cx); pdot.setAttribute('cy', y(CMP[i]));
      dot.style.display = halo.style.display = has ? '' : 'none';
      if (has) { dot.setAttribute('cx', cx); dot.setAttribute('cy', cy); halo.setAttribute('cx', cx); halo.setAttribute('cy', cy); }
      tip.dir = lang === 'ar' ? 'rtl' : 'ltr';
      tip.innerHTML = '<div class="ch-tip-h">' + num(hh(i)) + (i === last ? '<em>· ' + t('now') + '</em>' : '') + (has ? delta((HOURS[i] / CMP[i] - 1) * 100) : '') + '</div>' +
        (has ? '<div class="ch-tip-r"><i></i>' + t('today') + '<b>' + num(HOURS[i].toFixed(1)) + ' ' + t('kSar') + '</b></div>' : '') +
        '<div class="ch-tip-r prev"><i></i>' + cmpLabel + '<b>' + num(CMP[i].toFixed(1)) + ' ' + t('kSar') + '</b></div>';
      var tw = tip.offsetWidth, th = tip.offsetHeight;
      var left = cx - 12 - tw; if (left < 0) left = cx + 12;
      if (left + tw > W) left = W - tw;
      var top = cy - 12 - th; if (top < 0) top = 0;
      tip.style.transform = 'translate(' + Math.round(left) + 'px,' + Math.round(top) + 'px)';
    }
    host.onmousemove = function (e) {
      var i = Math.round((e.clientX - host.getBoundingClientRect().left - l) / pw * 23);
      show(Math.max(0, Math.min(23, i)));
    };
    host.onmouseleave = function () { show(last); };
    show(last);
  }

  function render() {
    var root = document.documentElement;
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    each('[data-p]', panel);
    each('[data-c]', function (el) { el.innerHTML = R[el.getAttribute('data-c')](el); });
    each('[data-t]', function (el) { el.textContent = t(el.getAttribute('data-t')); });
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

  function refocus(sel) { var el = document.querySelector(sel); if (el) el.focus(); }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    var act = el && el.getAttribute('data-act'), v = el && el.getAttribute('data-v');
    if (act === 'lang') {
      lang = lang === 'ar' ? 'en' : 'ar';
      try { sessionStorage.setItem('arean.mock.lang', lang); } catch (err) { /* ignore */ }
      render();
      return;
    }
    if (act === 'range') { state.range = v; rerender('[data-c="pagehead"]'); refocus('[data-act="range"][data-v="' + v + '"]'); return; }
    if (act === 'cat') { state.cat = v; rerender('[data-c="queue"]'); refocus('[data-act="cat"][data-v="' + v + '"]'); return; }
    if (act === 'ack') { state.ack[v] = !state.ack[v]; rerender('[data-c="queue"]'); refocus('[data-act="ack"][data-v="' + v + '"]'); return; }
    if (act === 'cmp') { state.cmp = v; rerender('[data-p="chart"]'); drawChart(); refocus('[data-act="cmp"][data-v="' + v + '"]'); return; }
    if (act === 'pview') { state.pumpView = v; rerender('[data-p="pumps"]'); refocus('[data-act="pview"][data-v="' + v + '"]'); return; }
    if (act === 'sort') {
      var k = el.getAttribute('data-k');
      if (k !== 'worst' && state.sortKey === k) state.sortDir = -state.sortDir; else { state.sortKey = k; state.sortDir = -1; }
      rerender('[data-p="stations"]');
      refocus('[data-act="sort"][data-k="' + k + '"]');
      return;
    }
    if (act === 'nav') { document.body.classList.toggle('nav-open'); return; }
    var a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.body.classList.remove('nav-open');
    var slash = e.key === '/' && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName);
    if (slash || ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K'))) {
      var q = document.getElementById('q');
      if (q && q.offsetParent) { e.preventDefault(); q.focus(); }
    }
  });

  render();
  setInterval(function () { var s = mmss(unpaid()); each('[data-timer]', function (el) { el.textContent = s; }); }, 1000);

  var raf = 0;
  function onResize() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      var host = document.querySelector('[data-chart]');
      if (host && Math.floor(host.clientWidth) !== chartW) drawChart();
    });
  }
  window.addEventListener('resize', onResize);
  if (window.ResizeObserver) new ResizeObserver(onResize).observe(document.querySelector('.content'));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawChart);

  if (!/[?&]embed=1/.test(location.search)) switcher();
  else document.body.style.paddingBottom = '0';
})();
