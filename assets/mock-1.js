/* Sample content + renderers for design-1-v2.html ("Navy rail", second version).
   Forked from assets/mock.js: same headline figures, richer components.
   Fills every [data-c], [data-p] and [data-t] slot, in Arabic (default) or English.
   URL parameters: ?lang=en|ar overrides the stored language, ?embed=1 hides the design
   switcher, ?rail=mini|full forces the rail state, ?pumps=list opens the pump table view,
   ?cmp=w compares with last Friday, ?ack=q1,q2:r1 presets queue acknowledgements (for screenshots). */
(function () {
  'use strict';

  var qs = location.search;
  /* Arabic is the default on every fresh visit; a switch to English lasts for the browser tab only. */
  var lang = 'ar';
  try { lang = sessionStorage.getItem('arean.mock.lang') || 'ar'; } catch (e) { /* file:// may block storage */ }
  var forced = (qs.match(/[?&]lang=(ar|en)\b/) || [])[1];
  if (forced) lang = forced;
  else if (/[?&]embed=1/.test(location.search)) lang = 'ar'; /* index previews are always Arabic */

  var T = {
    product: ['أرين للمحطات', 'AREAN Stations'],
    productLong: ['منصة أرين لإدارة محطات الوقود', 'AREAN fuel-station management platform'],
    skip: ['تخطَّ إلى المحتوى', 'Skip to content'],
    overview: ['نظرة عامة', 'Overview'], live: ['العمليات المباشرة', 'Live operations'],
    analytics: ['التحليلات', 'Analytics'], operations: ['العمليات', 'Operations'],
    assets: ['الأصول', 'Assets'], users: ['المستخدمون', 'Users'], reports: ['التقارير', 'Reports'],
    audit: ['سجل التدقيق', 'Audit log'], preferences: ['التفضيلات', 'Preferences'],
    configurations: ['الإعدادات', 'Configurations'],
    grpMonitor: ['المتابعة', 'Monitor'], grpRun: ['التشغيل', 'Operate'], grpAdmin: ['الإدارة', 'Administer'],
    collapse: ['طيّ القائمة', 'Collapse menu'], expand: ['توسيع القائمة', 'Expand menu'],
    openMenu: ['فتح القائمة', 'Open menu'],
    stationsConnected: ['محطة متصلة', 'stations online'],
    lastSync: ['آخر مزامنة', 'Last sync'],
    search: ['ابحث عن محطة، مضخة، خزان، رقم معاملة…', 'Search station, pump, tank, transaction no.…'],
    otherLang: ['English', 'العربية'], notifications: ['التنبيهات', 'Notifications'], help: ['المساعدة', 'Help'],
    userName: ['سارة العتيبي', 'Sara Alotaibi'], userRole: ['مدير الحساب', 'Account admin'], userInit: ['س', 'S'],
    accountMenu: ['قائمة الحساب', 'Account menu'],
    scope: ['يعرض جميع المحطات المصرّح لك بها · 12 محطة', 'Showing all stations you have access to · 12 stations'],
    allStations: ['جميع المحطات', 'All stations'],
    todayChip: ['اليوم · الجمعة 25 ديسمبر 2026', 'Today · Fri 25 Dec 2026'], exportBtn: ['تصدير', 'Export'],
    refresh: ['تحديث البيانات', 'Refresh data'],
    openLive: ['فتح العمليات المباشرة', 'Open live operations'],
    freshNet: ['11 من 12 محطة محدّثة 16:42', '11 of 12 stations current at 16:42'],
    staleNet: ['الخرج: آخر قيمة معروفة 13:42', 'Al Kharj: last known 13:42'],
    updatedAt: ['محدّث 16:42', 'Updated 16:42'], liveLabel: ['مباشر', 'Live'], ago2: ['قراءة قبل دقيقتين', 'Read 2 min ago'],
    of12: ['11 من 12 محطة', '11 of 12 stations'],

    /* attention queue */
    queue: ['يتطلب انتباهك الآن', 'Needs attention now'],
    queueSub: ['مرتّبة حسب الأثر المالي والسلامة · 29 إنذارًا خامًا مدمجة في حادثتين', 'Ranked by money and safety impact · 29 raw alarms collapsed into 2 incidents'],
    sevcrit: ['حرج', 'Critical'], sevwarn: ['تحذير', 'Warning'], sevinfo: ['معلومة', 'Info'],
    catall: ['الكل', 'All'], catconn: ['الاتصال', 'Connectivity'], catstock: ['المخزون', 'Stock'], catprice: ['الأسعار', 'Prices'],
    filterBy: ['تصفية حسب الفئة', 'Filter by category'],
    q1t: ['محطة الخرج لا تصل إلى السحابة', 'Al Kharj station is not reaching the cloud'],
    q1d: ['23 إنذارًا مدمجًا في حادثة واحدة · السبب المرجّح: انقطاع الاتصال — المتحكم ونقاط البيع كانت سليمة عند آخر اتصال', '23 alarms collapsed into one incident · likely cause: uplink outage — controller and POS were healthy at last contact'],
    q1i: ['مبيعات آخر 3 ساعات غير ظاهرة (≈ 1,500 ر.س) وتُحفظ محليًا', 'Last 3 h of sales not visible (≈ SAR 1,500), stored locally'],
    q1a: ['منذ 3 س', '3 h'],
    q2t: ['الخزان 3 (ديزل) عند 18٪ · محطة العليا', 'Tank 3 (diesel) at 18% · Al Olaya'],
    q2d: ['6 قراءات منخفضة مدمجة · السبب المرجّح: استهلاك فعلي — مطابق للمبيعات، لا خلل في الحساس', '6 low readings collapsed · likely cause: real drawdown — matches sales, no sensor fault'],
    q2i: ['يكفي ≈ 42 ساعة بمعدل البيع الحالي · توريد 20,000 لتر يناسب الفراغ', '≈ 42 h of stock at the current rate · a 20,000 L delivery fits the ullage'],
    q2a: ['منذ 1 س 32 د', '1 h 32 min'],
    q3t: ['3 محطات لم تؤكّد تحديث الأسعار', '3 stations have not confirmed the price update'],
    q3d: ['يسري غدًا 00:00 · أكّدت 9 من 12 · السبب: الخرج غير متصلة، ومحطتان بانتظار مدير الوردية', 'Effective tomorrow 00:00 · 9 of 12 confirmed · cause: Al Kharj offline, 2 waiting for the shift manager'],
    q3i: ['خطر البيع بالسعر القديم بعد منتصف الليل', 'Risk of selling at the old price after midnight'],
    q3a: ['منذ 7 س 42 د', '7 h 42 min'],
    impact: ['الأثر', 'Impact'], owner: ['المسؤول', 'Owner'], age: ['المدة', 'Open for'],
    unassigned: ['غير مُسندة', 'Unassigned'], ownerKhalid: ['خالد الحربي · مدير المحطة', 'Khalid Alharbi · station manager'], ownerYou: ['سارة العتيبي (أنت)', 'Sara Alotaibi (you)'],
    call: ['اتصل بالمحطة', 'Call station'], assign: ['إسناد', 'Assign'], orderDelivery: ['طلب توريد', 'Order delivery'], viewLagging: ['عرض المتأخرة', 'View lagging'],
    ack: ['إقرار', 'Acknowledge'], ackWhy: ['سبب الإقرار:', 'Acknowledge because:'], cancel: ['إلغاء', 'Cancel'],
    r1: ['على علم، جارٍ المتابعة', 'Aware, being handled'], r2: ['صيانة مجدولة', 'Planned maintenance'], r3: ['إنذار غير صحيح', 'False alarm'],
    acked: ['أقرّت سارة العتيبي 16:42', 'Acknowledged by Sara Alotaibi 16:42'], undo: ['تراجع', 'Undo'],
    qEmpty: ['لا شيء في هذه الفئة يحتاج إجراءً الآن.', 'Nothing in this category needs action right now.'],

    /* network status */
    network: ['حالة الشبكة', 'Network status'],
    calmT: ['11 محطة تعمل بشكل طبيعي', '11 stations running normally'],
    calmS: ['لا إنذارات حرجة · محطة واحدة غير متصلة وبياناتها آخر قيمة معروفة', 'No critical alarms · 1 station offline, shown as last known'],
    hController: ['المتحكم', 'Controller'], hAtg: ['قياس الخزانات', 'Tank gauge'], hPos: ['نقاط البيع', 'POS'], hUplink: ['الاتصال بالسحابة', 'Cloud uplink'],
    uptime24: ['التوفّر · 24 ساعة', 'Uptime · 24 h'],
    hOk: ['سليم', 'Healthy'], hUnk: ['غير معروف', 'Unknown'], hDown: ['منقطع', 'Down'],
    bDay: ['أيام العمل', 'Business days'], bDayV: ['12 مفتوحة · 0 متأخرة', '12 open · 0 late'],
    bShift: ['الورديات الآن', 'Shifts now'], bShiftV: ['11 نشطة · 1 غير معروفة', '11 active · 1 unknown'],
    bClose: ['إقفال أمس', 'Yesterday’s close'], bCloseV: ['12 في الوقت · فرق 0.03٪', '12 on time · 0.03% variance'],

    salesToday: ['مبيعات اليوم', 'Sales today'], litres: ['اللترات المباعة', 'Litres sold'],
    txns: ['المعاملات', 'Transactions'], grossProfit: ['إجمالي الربح', 'Gross profit'],
    vsPrev: ['مقابل {v} أمس', 'vs {v} yesterday'],
    vsWeek: ['عن الجمعة الماضية، نفس الساعة', 'vs. last Friday, same hour'],
    upWord: ['ارتفاع', 'up'], downWord: ['انخفاض', 'down'],
    sar: ['ر.س', 'SAR'], L: ['لتر', 'L'], perL: ['ر.س / لتر', 'SAR / L'], k: ['ألف', 'k'],
    salesByHour: ['المبيعات حسب الساعة', 'Sales by hour'],
    kSar: ['ألف ر.س', 'SAR thousand'],
    compareWith: ['قارن مع', 'Compare with'],
    today: ['اليوم', 'Today'], yesterday: ['أمس', 'Yesterday'], lastFri: ['الجمعة الماضية', 'Last Friday'],
    stToday: ['اليوم حتى 16:42', 'Today to 16:42'],
    stPrevy: ['أمس حتى نفس الوقت', 'Yesterday, same time'], stPrevw: ['الجمعة الماضية حتى نفس الوقت', 'Last Friday, same time'],
    stAlly: ['إجمالي أمس', 'Yesterday, full day'], stAllw: ['إجمالي الجمعة الماضية', 'Last Friday, full day'],
    byGrade: ['مبيعات الوقود حسب النوع', 'Fuel sales by grade'],
    byGradeSub: ['الحجم المباع اليوم', 'Volume sold today'],
    paymentTypes: ['طرق الدفع', 'Payment types'], paySub: ['حصة مبيعات اليوم', 'Share of today’s sales'],
    topStations: ['أعلى المحطات', 'Top stations'], topSub: ['حسب مبيعات اليوم · اضغط العمود لإعادة الترتيب', 'By sales today · click a column to re-sort'],
    pumps: ['المضخات', 'Pumps'], tanks: ['الخزانات', 'Tanks'],
    prices: ['سعر اللتر الحالي', 'Current pump prices'],
    seeAnalytics: ['التحليلات الكاملة', 'Full analytics'],
    liveStation: ['محطة العليا · الرياض', 'Al Olaya station · Riyadh'],
    station: ['المحطة', 'Station'], status: ['الحالة', 'Status'], sales: ['المبيعات', 'Sales'],
    litresCol: ['اللترات', 'Litres'], txnsCol: ['المعاملات', 'Txns'], vsYest: ['عن أمس', 'vs. yest.'],
    health: ['الحالة والصحة', 'Status and health'],
    healthKey: ['أشرطة الصحة بالترتيب: المتحكم، قياس الخزانات، نقاط البيع، الاتصال', 'Health bars, in order: controller, tank gauge, POS, uplink'],
    uptime7: ['التوفّر خلال 7 أيام', '7-day uptime'],
    sortBy: ['ترتيب حسب', 'Sort by'], openStation: ['فتح المحطة', 'Open station'],
    online: ['متصل', 'Online'], offline: ['غير متصل', 'Offline'],
    lastKnown: ['آخر قيمة معروفة', 'Last known'], notComparable: ['غير قابل للمقارنة', 'Not comparable'],
    others: ['5 محطات أخرى', '5 other stations'], total: ['الإجمالي · 12 محطة', 'Total · 12 stations'],
    pump: ['المضخة', 'Pump'], nozzle: ['فوهة', 'Nozzle'], tank: ['الخزان', 'Tank'], lowLevel: ['مستوى منخفض', 'Low level'],
    tiles: ['عرض البطاقات', 'Tile view'], listV: ['عرض الجدول', 'Table view'], viewAs: ['طريقة العرض', 'View'],
    amount: ['المبلغ', 'Amount'], volume: ['الكمية', 'Volume'], activity: ['آخر نشاط', 'Last activity'], now: ['الآن', 'Now'],
    waiting: ['مدة الانتظار', 'Waiting'],
    preset: ['مبلغ محدد', 'Preset'], lastSale: ['آخر عملية', 'Last sale'], since: ['منذ', 'Since'],
    g91: ['بنزين 91', 'Gasoline 91'], g95: ['بنزين 95', 'Gasoline 95'], g98: ['بنزين 98', 'Gasoline 98'], gdiesel: ['ديزل', 'Diesel'],
    diesel: ['ديزل', 'DSL'],
    mada: ['مدى', 'Mada'], cash: ['نقدًا', 'Cash'], credit: ['بطاقة ائتمان', 'Credit card'], fleet: ['بطاقات الأسطول', 'Fleet cards'],
    IDLE: ['خامل', 'Idle'], AUTHORIZED: ['مصرّح', 'Authorised'], DISPENSING: ['جارٍ التزويد', 'Dispensing'],
    COMPLETED: ['بانتظار الدفع', 'Awaiting payment'], PAID: ['مدفوع', 'Paid'], MAINTENANCE: ['صيانة', 'Maintenance'],

    /* tanks */
    ullage: ['الفراغ', 'Ullage'], water: ['الماء', 'Water'], temp: ['الحرارة', 'Temp.'], cover: ['يكفي لـ', 'Stock left'],
    mm: ['مم', 'mm'], degC: ['°م', '°C'], hrs: ['ساعة', 'h'], days: ['أيام', 'days'],
    reorder: ['حد إعادة الطلب 25٪', 'Reorder point 25%'],
    noDelivery: ['فوق حد إعادة الطلب · لا حاجة لتوريد', 'Above reorder point · no delivery needed'],
    fits: ['توريد 20,000 لتر يناسب الفراغ', 'A 20,000 L delivery fits'],
    lastDelivery: ['آخر توريد مُكتشف: الخزان 1 · أمس 21:10 · 18,000 لتر', 'Last delivery detected: Tank 1 · yesterday 21:10 · 18,000 L'],
    atRate: ['المدة محسوبة بمعدل بيع اليوم', 'Stock left is at today’s sales rate'],

    /* shifts */
    shifts: ['الورديات ويوم العمل', 'Shifts and business day'],
    shiftsSub: ['محطة العليا · يوم العمل 25 ديسمبر مفتوح', 'Al Olaya · business day 25 Dec is open'],
    shNight: ['الليل', 'Night'], shMorning: ['الصباح', 'Morning'], shEvening: ['المساء', 'Evening'],
    shClosed: ['مغلقة', 'Closed'], shOpen: ['مفتوحة', 'Open'],
    variance: ['الفرق', 'Variance'], inLimit: ['ضمن الحد', 'within limit'],
    soFar: ['حتى الآن · 3 عمال', 'so far · 3 attendants'],
    dayTotal: ['مبيعات يوم العمل حتى الآن', 'Business-day sales so far'],
    dayTotalS: ['342 معاملة · 10,130 لتر', '342 transactions · 10,130 L'],
    elapsed: ['انقضى 2 س 42 د من 8 س', '2 h 42 min of 8 h elapsed'],
    dayClose: ['إقفال يوم العمل المتوقع 00:00', 'Day close expected 00:00'], shiftBoard: ['لوحة الورديات', 'Shift board'],

    /* price rollout */
    rollout: ['تحديث الأسعار المجدول', 'Scheduled price update'],
    rolloutSub: ['يسري غدًا 00:00 · 12 محطة', 'Effective tomorrow 00:00 · 12 stations'],
    confirmed: ['أكّدت', 'confirmed'],
    rConfirmed: ['مؤكّدة', 'Confirmed'], rPending: ['بانتظار التأكيد', 'Pending'], rOffline: ['غير متصلة', 'Offline'],
    lagging: ['المحطات المتأخرة', 'Lagging stations'],
    lag1: ['محطة الخرج', 'Al Kharj'], lag1s: ['غير متصلة · سيُطبّق عند عودة الاتصال', 'Offline · applies when it reconnects'],
    lag2: ['محطة الروضة', 'Al Rawdah'], lag3: ['محطة العزيزية', 'Al Aziziyah'], lagS: ['بانتظار مدير الوردية', 'Waiting for shift manager'],
    remind: ['تذكير', 'Remind'], to: ['إلى', 'to'],

    sample: ['بيانات توضيحية', 'Sample data'], rights: ['© 2026 أرين', '© 2026 AREAN']
  };
  function t(k) { var v = T[k]; return v ? v[lang === 'ar' ? 0 : 1] : k; }
  function n(x, d) { return x.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function num(s) { return '<span class="num">' + s + '</span>'; }
  /* Currency order follows the locale: "123,900 ر.س" in Arabic, "SAR 123,900" in English. */
  function money(v, d) { return lang === 'ar' ? num(n(v, d)) + ' ' + t('sar') : t('sar') + ' ' + num(n(v, d)); }

  var I = {
    overview: 'M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z',
    analytics: 'M4 20V10M10 20V4M16 20v-8M2 20h20',
    operations: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
    assets: 'M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M8 7h6v4H8zM15 10l3 2v6a1.5 1.5 0 0 0 3 0V9l-3-3',
    users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3.5a4 4 0 0 1 0 7.5M19 14.5a6 6 0 0 1 3 6.5',
    user: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 21a7 7 0 0 1 14 0',
    userPlus: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M19 8v6M16 11h6',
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
    signalOff: 'M4 20v-4M9 20v-8M14 20v-5M19 20v-9M4 4l16 16',
    download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
    circle: 'M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14z',
    key: 'M9 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12.5 11H21M18 11v3',
    card: 'M3 6h18v12H3zM3 10h18M7 15h4',
    check: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l3 3 5-6',
    tick: 'M5 12.5l4.5 4.5L19 7.5',
    wrench: 'M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-2-2z',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5v.5',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    chevDown: 'M6 9l6 6 6-6',
    chevSide: 'M9 6l6 6-6 6',
    arrowSide: 'M5 12h14M13 6l6 6-6 6',
    menu: 'M4 7h16M4 12h16M4 17h16',
    refresh: 'M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5',
    help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4M12 16.8v.2',
    x: 'M6 6l12 12M18 6L6 18',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    sidebar: 'M4 5h16v14H4zM9 5v14',
    pin: 'M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    up: 'M12 19V5M6 11l6-6 6 6',
    down: 'M12 5v14M6 13l6 6 6-6',
    sort: 'M8 9l4-4 4 4M8 15l4 4 4-4',
    truck: 'M3 6h11v10H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
    tag: 'M3 12V4h8l10 10-8 8zM7.5 8.5v.01',
    grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    list: 'M9 6h11M9 12h11M9 18h11M4.5 6v.01M4.5 12v.01M4.5 18v.01'
  };
  function ico(name, cls) {
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + I[name] + '"/></svg>';
  }
  /* Signed change with an arrow icon and a spoken direction, never colour alone. */
  function delta(d, plain) {
    var up = d > 0;
    return '<span class="delta ' + (up ? 'up' : 'down') + (plain ? ' plain' : '') + '">' + ico(up ? 'up' : 'down') +
      '<span class="sr">' + t(up ? 'upWord' : 'downWord') + ' </span>' + num(Math.abs(d).toFixed(1) + '%') + '</span>';
  }
  /* Freshness marker shown on every live block: live, recent, or stale. */
  function fresh(kind, text) {
    return '<span class="fresh ' + kind + '">' + (kind === 'live' ? '<i></i>' : ico(kind === 'stale' ? 'signalOff' : 'clock')) + text + '</span>';
  }

  var NOW = '16:42';
  var HOURS = [2.1, 1.4, 0.9, 0.7, 1.2, 3.8, 7.9, 11.2, 10.4, 9.1, 8.6, 9.8, 12.4, 11.1, 9.6, 10.9, 12.8];
  var PREV = [1.8, 1.2, 1.0, 0.6, 1.0, 3.2, 7.1, 10.3, 9.9, 8.8, 8.1, 9.0, 11.2, 10.6, 9.2, 9.9, 11.6, 13.4, 14.1, 12.2, 9.4, 6.8, 4.3, 2.9];
  /* Same weekday last week (a Friday: quieter around midday prayer, busier evening). */
  var LASTFRI = [2.4, 1.6, 1.1, 0.8, 1.1, 3.0, 6.2, 9.4, 10.2, 9.6, 8.9, 7.4, 8.8, 11.6, 11.9, 12.3, 12.9, 14.6, 15.2, 13.8, 11.2, 8.1, 5.2, 3.4];
  var CMP = { y: { data: PREV, key: 'yesterday', sofar: '114.3', all: '177.6' }, w: { data: LASTFRI, key: 'lastFri', sofar: '119.2', all: '190.7' } };
  var KPIS = [
    { k: 'salesToday', v: n(123900), u: 'sar', d: 8.4, w: 3.9, p: 114300, i: 'cash', sp: HOURS },
    { k: 'litres', v: n(58400), u: 'L', d: 5.1, w: 2.6, p: 55570, i: 'drop', sp: [3, 2, 2, 1, 2, 5, 8, 11, 10, 9, 9, 10, 12, 11, 10, 11, 12] },
    { k: 'txns', v: n(1980), u: '', d: -1.8, w: -3.2, p: 2016, i: 'operations', sp: [9, 8, 8, 7, 8, 10, 12, 13, 12, 11, 10, 10, 11, 10, 9, 9, 9] },
    { k: 'grossProfit', v: n(14650), u: 'sar', d: 6.2, w: 2.8, p: 13795, i: 'trend', sp: [2, 2, 1, 1, 2, 4, 7, 9, 9, 8, 8, 9, 11, 10, 9, 10, 12] }
  ];
  var NAV = [
    ['grpMonitor', ['overview', 'analytics']],
    ['grpRun', ['operations', 'assets', 'reports']],
    ['grpAdmin', ['users', 'audit', 'preferences', 'configurations']]
  ];
  var GRADES = [['91', 52, 30368], ['95', 24, 14016], ['diesel', 21, 12264], ['98', 3, 1752]];
  var PAYS = [['mada', 46, 56994], ['cash', 27, 33453], ['credit', 15, 18585], ['fleet', 12, 14868]];
  /* name, city, online, sales, litres, txns, change vs yesterday (%), health [controller, ATG, POS, uplink], 7-day uptime */
  var STATIONS = [
    [['محطة العليا', 'Al Olaya'], ['الرياض', 'Riyadh'], 1, 21480, 10130, 342, 9.2, 'oooo', 99.9],
    [['محطة النخيل', 'Al Nakheel'], ['جدة', 'Jeddah'], 1, 18910, 8920, 301, 6.1, 'oooo', 99.8],
    [['محطة الملز', 'Al Malaz'], ['الرياض', 'Riyadh'], 1, 16240, 7660, 263, 4.4, 'oooo', 100],
    [['محطة الشاطئ', 'Al Shati'], ['الدمام', 'Dammam'], 1, 14070, 6640, 228, 7.8, 'oooo', 99.7],
    [['محطة الروضة', 'Al Rawdah'], ['الرياض', 'Riyadh'], 1, 9840, 4640, 157, 3.1, 'oooo', 99.9],
    [['محطة العزيزية', 'Al Aziziyah'], ['مكة المكرمة', 'Makkah'], 1, 8950, 4220, 143, 5.6, 'oooo', 99.6],
    [['محطة الخرج', 'Al Kharj'], ['الخرج', 'Al Kharj'], 0, 6120, 2890, 97, -38.5, 'uuud', 98.2]
  ];
  var HKEYS = ['hController', 'hAtg', 'hPos', 'hUplink'], HSTATE = { o: 'hOk', u: 'hUnk', d: 'hDown' };
  /* subsystem, stations [healthy, unknown, down], 24 h uptime */
  var HEALTH = [['hController', 11, 1, 0, '99.9%'], ['hAtg', 11, 1, 0, '99.7%'], ['hPos', 11, 1, 0, '99.9%'], ['hUplink', 11, 0, 1, '98.9%']];
  var TOTAL = { sales: 123900, litres: 58400, txns: 1980 };
  /* id, state, grade, amount, litres, time shown when no sale is in progress, nozzle */
  var PUMPS = [
    [1, 'DISPENSING', '91', 31.40, 14.4, null, 1], [2, 'IDLE', '91', null, null, '16:31', 1], [3, 'COMPLETED', '95', 46.60, 20.0, null, 2], [4, 'PAID', '91', 87.20, 40.0, '16:41', 1],
    [5, 'AUTHORIZED', 'diesel', 100.00, null, null, 3], [6, 'DISPENSING', 'diesel', 58.10, 35.0, null, 3], [7, 'IDLE', '95', null, null, '16:18', 2], [8, 'MAINTENANCE', '98', null, null, '09:15', 4]
  ];
  var STATE_ICO = { IDLE: 'circle', AUTHORIZED: 'key', DISPENSING: 'drop', COMPLETED: 'card', PAID: 'check', MAINTENANCE: 'wrench' };
  var STATE_ORDER = ['DISPENSING', 'AUTHORIZED', 'COMPLETED', 'PAID', 'IDLE', 'MAINTENANCE'];
  /* id, grade, % full, litres, capacity, water mm, temperature °C, hours of stock at today's rate */
  var TANKS = [[1, '91', 72, 21600, 30000, 0, 23.8, 68], [2, '95', 48, 14400, 30000, 3, 24.1, 99], [3, 'diesel', 18, 5400, 30000, 0, 23.5, 42], [4, '98', 64, 9600, 15000, 2, 24.0, 533]];
  var PRICES = [['91', 2.18], ['95', 2.33], ['diesel', 1.66], ['98', 4.03]];
  var PRICE_NEXT = [['95', 2.33, 2.36], ['diesel', 1.66, 1.69]];
  /* Al Olaya shifts today: night + morning + evening-so-far = the station's 21,480 */
  var SHIFTS = [['shNight', '00:00–06:00', 0, 4680, 0], ['shMorning', '06:00–14:00', 0, 11930, -12.5], ['shEvening', '14:00–22:00', 1, 4870, null]];
  var QUEUE = [
    { id: 'q1', sev: 'warn', cat: 'conn', i: 'signalOff', owner: null, acts: [['call', 'phone'], ['assign', 'userPlus']] },
    { id: 'q2', sev: 'warn', cat: 'stock', i: 'drop', owner: 'ownerKhalid', acts: [['orderDelivery', 'truck']] },
    { id: 'q3', sev: 'info', cat: 'price', i: 'tag', owner: 'ownerYou', acts: [['viewLagging', null]] }
  ];

  /* ---- view state ---- */
  var sort = { col: 3, dir: -1 };      /* stations table: column index into STATIONS rows, -1 = descending */
  var qcat = 'all';                    /* attention-queue category filter */
  var ack = {};                        /* queue id -> 'pick' (choosing a reason) or the reason key */
  var cmp = /[?&]cmp=w/.test(qs) ? 'w' : 'y';                       /* chart comparison: y = yesterday, w = same weekday last week */
  var pumpView = /[?&]pumps=list/.test(qs) ? 'list' : 'tiles';
  (qs.match(/[?&]ack=([^&]+)/) || ['', ''])[1].split(',').forEach(function (x) { var p = x.split(':'); if (p[0]) ack[p[0]] = p[1] || 'pick'; });
  var t0 = Date.now();                 /* start of the awaiting-payment timer */

  function grade(g) {
    return '<span class="grade g-' + g + (g === 'diesel' ? ' txt">' + t('diesel') : '">' + g) + '</span>';
  }
  function mmss(sec) { var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function timer() { return '<span class="timer" title="' + t('waiting') + '">' + ico('clock') + '<span class="sr">' + t('waiting') + ' </span><span class="num" data-timer="134">' + mmss(134 + Math.floor((Date.now() - t0) / 1000)) + '</span></span>'; }
  function seg(a, b, labels, cls) {
    return '<div class="segc' + (cls ? ' ' + cls : '') + '" role="group" aria-label="' + labels[0] + '">' + labels[1].map(function (o) {
      return '<button type="button" data-act="' + a + '" data-v="' + o[0] + '" aria-pressed="' + (b === o[0]) + '"' + (o[2] ? ' aria-label="' + o[1] + '" title="' + o[1] + '">' + ico(o[2]) : '>' + o[1]) + '</button>';
    }).join('') + '</div>';
  }
  function spark(arr) {
    var w = 76, h = 32, max = 14, last = arr.length - 1;
    function px(i) { return 2 + (w - 6) * i / last; }
    function py(v) { return h - 3 - (h - 7) * v / max; }
    var line = arr.map(function (v, i) { return (i ? 'L' : 'M') + px(i).toFixed(1) + ' ' + py(v).toFixed(1); }).join('');
    return '<svg class="spark" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' +
      '<path class="sp-area" d="' + line + 'L' + px(last).toFixed(1) + ' ' + h + 'L2 ' + h + 'Z"/><path class="sp-line" d="' + line + '"/>' +
      '<circle class="sp-dot" cx="' + px(last).toFixed(1) + '" cy="' + py(arr[last]).toFixed(1) + '" r="2.6"/></svg>';
  }
  function cover(h) {
    if (h > 168) return '> ' + num('7') + ' ' + t('days');
    if (h > 72) return '≈ ' + num((h / 24).toFixed(0)) + ' ' + t('days');
    return '≈ ' + num(h) + ' ' + t('hrs');
  }

  var R = {
    nav: function () {
      var first = true;
      return NAV.map(function (g) {
        return '<div class="nav-group"><div class="nav-label"><span>' + t(g[0]) + '</span></div>' + g[1].map(function (k) {
          var on = first; first = false;
          return '<a href="#" class="nav-item' + (on ? ' is-active' : '') + '"' + (on ? ' aria-current="page"' : '') + ' title="' + t(k) + '">' + ico(k) + '<span>' + t(k) + '</span></a>';
        }).join('') + '</div>';
      }).join('');
    },
    sidefoot: function () {
      var dots = '';
      for (var i = 0; i < 12; i++) dots += '<i' + (i === 11 ? ' class="off"' : '') + '></i>';
      return '<div class="sync"><div class="sync-top">' + ico('signal') + '<div><b>' + num('11 / 12') + ' ' + t('stationsConnected') + '</b>' +
        '<small>' + t('lastSync') + ' ' + num(NOW) + '</small></div></div><div class="sync-dots" aria-hidden="true">' + dots + '</div></div>' +
        '<button class="rail-toggle" type="button" data-act="rail" aria-label="' + t('collapse') + '" title="' + t('collapse') + '">' + ico('sidebar') + '<span>' + t('collapse') + '</span></button>';
    },
    tools: function () {
      return '<button class="tool menu-btn" type="button" data-act="menu" aria-label="' + t('openMenu') + '">' + ico('menu') + '</button>' +
        '<img class="top-mark" src="assets/arean-mark.png" alt="AREAN">' +
        '<nav class="crumbs" aria-label="Breadcrumb"><a href="#">' + t('product') + '</a>' + ico('chevSide', 'flip') + '<span aria-current="page">' + t('overview') + '</span></nav>' +
        '<span class="spacer"></span>' +
        '<label class="search" for="q">' + ico('search') + '<input id="q" type="search" placeholder="' + t('search') + '"><kbd>Ctrl K</kbd></label>' +
        '<button class="tool lang" type="button" data-act="lang">' + ico('globe') + '<span>' + t('otherLang') + '</span></button>' +
        '<button class="tool" type="button" aria-label="' + t('help') + '" title="' + t('help') + '">' + ico('help') + '</button>' +
        '<button class="tool" type="button" aria-label="' + t('notifications') + ' (3)" title="' + t('notifications') + '">' + ico('bell') + '<i class="badge">3</i></button>' +
        '<span class="top-div" aria-hidden="true"></span>' +
        '<button class="user" type="button" aria-label="' + t('accountMenu') + '"><span class="avatar">' + t('userInit') + '</span><span class="user-t"><b>' + t('userName') + '</b><small>' + t('userRole') + '</small></span>' + ico('chevDown') + '</button>';
    },
    pagehead: function () {
      return '<div class="ph-main"><h1>' + t('overview') + '</h1><p>' + t('scope') + '</p></div><div class="actions">' +
        '<button class="btn select" type="button" aria-haspopup="listbox">' + ico('pin') + '<span>' + t('allStations') + '</span><i class="count num">12</i>' + ico('chevDown', 'chev') + '</button>' +
        '<button class="btn select" type="button" aria-haspopup="dialog">' + ico('calendar') + '<span>' + t('todayChip') + '</span>' + ico('chevDown', 'chev') + '</button>' +
        '<button class="btn" type="button">' + ico('download') + '<span>' + t('exportBtn') + '</span></button>' +
        '<button class="btn primary" type="button"><span>' + t('openLive') + '</span>' + ico('arrowSide', 'flip') + '</button></div>';
    },
    tabs: function () {
      return '<div class="tabs"><a href="#" class="tab is-active" aria-current="page">' + t('overview') + '</a><a href="#" class="tab">' + t('live') + '<span class="live-dot"></span></a></div>' +
        '<div class="meta">' + fresh('ok', t('freshNet')) + fresh('stale', t('staleNet')) +
        '<button class="icon-btn" type="button" aria-label="' + t('refresh') + '" title="' + t('refresh') + '">' + ico('refresh') + '</button></div>';
    },

    /* The lead block: a short, ranked queue of incidents, each with cause, impact, owner, age and next actions. */
    queue: function () {
      var cats = ['all', 'conn', 'stock', 'price'];
      var items = QUEUE.filter(function (q) { return qcat === 'all' || q.cat === qcat; });
      var h = '<div class="q-filter" role="group" aria-label="' + t('filterBy') + '">' + cats.map(function (c) {
        var count = c === 'all' ? QUEUE.length : QUEUE.filter(function (q) { return q.cat === c; }).length;
        return '<button type="button" class="fchip" data-act="qcat" data-v="' + c + '" aria-pressed="' + (qcat === c) + '">' + t('cat' + c) + ' ' + num(count) + '</button>';
      }).join('') + '</div>';
      if (!items.length) return h + '<p class="q-empty">' + ico('check') + t('qEmpty') + '</p>';
      return h + '<ol class="queue">' + items.map(function (q) {
        var a = ack[q.id], done = a && a !== 'pick';
        var acts = done ? '<button type="button" class="btn sm ghost" data-act="unack" data-v="' + q.id + '">' + t('undo') + '</button>'
          : q.acts.map(function (x, i) {
            return '<button type="button" class="btn sm' + (i ? '' : ' strong') + '">' + (x[1] ? ico(x[1]) : '') + '<span>' + t(x[0]) + '</span></button>';
          }).join('') + '<button type="button" class="btn sm ghost" data-act="ack" data-v="' + q.id + '" aria-expanded="' + (a === 'pick') + '">' + ico('tick') + '<span>' + t('ack') + '</span></button>';
        var extra = '';
        if (a === 'pick') {
          extra = '<div class="q-reason"><span>' + t('ackWhy') + '</span>' + ['r1', 'r2', 'r3'].map(function (r) {
            return '<button type="button" class="fchip" data-act="reason" data-v="' + q.id + ':' + r + '">' + t(r) + '</button>';
          }).join('') + '<button type="button" class="link" data-act="unack" data-v="' + q.id + '">' + t('cancel') + '</button></div>';
        } else if (done) {
          extra = '<div class="q-acked">' + ico('tick') + t('acked') + ' · ' + t(a) + '</div>';
        }
        return '<li class="q-item sev-' + q.sev + (done ? ' is-acked' : '') + '"><span class="q-ico">' + ico(q.i) + '</span>' +
          '<div class="q-body"><div class="q-title"><b>' + t(q.id + 't') + '</b><span class="sev">' + t('sev' + q.sev) + '</span></div>' +
          '<p class="q-desc">' + t(q.id + 'd') + '</p>' +
          '<dl class="q-meta"><div class="q-impact"><dt>' + t('impact') + '</dt><dd>' + t(q.id + 'i') + '</dd></div>' +
          '<div><dt>' + ico('user') + '<span class="sr">' + t('owner') + '</span></dt><dd' + (q.owner ? '' : ' class="none"') + '>' + t(q.owner || 'unassigned') + '</dd></div>' +
          '<div><dt>' + ico('clock') + '<span class="sr">' + t('age') + '</span></dt><dd>' + t(q.id + 'a') + '</dd></div></dl>' + extra + '</div>' +
          '<div class="q-acts">' + acts + '</div></li>';
      }).join('') + '</ol>';
    },

    /* Calm summary first, then subsystem health across the 12 stations and the day/shift board. */
    network: function () {
      return '<div class="calm"><span class="calm-ico">' + ico('check') + '</span><div><b>' + t('calmT') + '</b><p>' + t('calmS') + '</p></div></div>' +
        '<div class="hrows"><div class="hrow hhead"><span></span><span></span><span>' + t('uptime24') + '</span></div>' + HEALTH.map(function (h) {
          var s = '';
          for (var i = 0; i < 12; i++) s += '<i class="' + (i < h[1] ? 'o' : i < h[1] + h[2] ? 'u' : 'd') + '"></i>';
          var label = num(h[1]) + ' ' + t('hOk') + (h[2] ? ' · ' + num(h[2]) + ' ' + t('hUnk') : '') + (h[3] ? ' · ' + num(h[3]) + ' ' + t('hDown') : '');
          return '<div class="hrow"><span class="h-name">' + t(h[0]) + '<small>' + label + '</small></span><span class="hbar" aria-hidden="true">' + s + '</span><b class="num">' + h[4] + '</b></div>';
        }).join('') + '</div>' +
        '<dl class="board">' + [['bDay', 'calendar'], ['bShift', 'users'], ['bClose', 'check']].map(function (b) {
          return '<div><dt>' + ico(b[1]) + t(b[0]) + '</dt><dd>' + t(b[0] + 'V') + '</dd></div>';
        }).join('') + '</dl>';
    },

    kpis: function () {
      return KPIS.map(function (k, i) {
        return '<article class="kpi' + (i ? '' : ' lead') + '"><div class="kpi-top"><span class="kpi-ico">' + ico(k.i) + '</span><span class="kpi-label">' + t(k.k) + '</span></div>' +
          '<div class="kpi-mid"><div class="kpi-value"><b class="num">' + k.v + '</b>' + (k.u ? '<small>' + t(k.u) + '</small>' : '') + '</div>' + spark(k.sp) + '</div>' +
          '<div class="kpi-foot">' + delta(k.d) + '<span>' + t('vsPrev').replace('{v}', num(n(k.p))) + '</span></div>' +
          '<div class="kpi-foot wk">' + delta(k.w, true) + '<span>' + t('vsWeek') + '</span></div></article>';
      }).join('');
    },
    chart: function () {
      var c = CMP[cmp];
      function stat(label, v, cls) {
        return '<div class="stat"><span class="stat-l">' + (cls ? '<i class="' + cls + '"></i>' : '') + label + '</span><span class="stat-v"><b class="num">' + v + '</b><small>' + t('k') + ' ' + t('sar') + '</small></span></div>';
      }
      return '<div class="stats">' + stat(t('stToday'), '123.9', 'lg-1') + stat(t('stPrev' + cmp), c.sofar, 'lg-2') + stat(t('stAll' + cmp), c.all) + '</div>' +
        '<div class="chart-box" role="img" aria-label="' + t('salesByHour') + ' — ' + t('today') + ' / ' + t(c.key) + '"></div>';
    },
    grades: function () {
      return '<div class="grades">' + GRADES.map(function (g) {
        return '<div class="grade-row">' + grade(g[0]) + '<span class="gr-name">' + t('g' + g[0]) + '</span><span class="v">' + num(n(g[2])) + ' ' + t('L') + '</span><b class="num pct">' + g[1] + '%</b>' +
          '<span class="bar g-' + g[0] + '"><i style="--pct:' + g[1] + '%"></i></span></div>';
      }).join('') + '</div>' +
        '<div class="sub"><div class="sub-h"><h3>' + t('prices') + '</h3><span>' + t('perL') + '</span></div>' +
        '<div class="prices">' + PRICES.map(function (p) {
          return '<div class="price">' + grade(p[0]) + '<b class="num">' + n(p[1], 2) + '</b></div>';
        }).join('') + '</div></div>';
    },
    payments: function () {
      return '<div class="pays"><div class="pay-bar" aria-hidden="true">' + PAYS.map(function (p, i) { return '<i class="p' + (i + 1) + '" style="--w:' + p[1] + '"></i>'; }).join('') + '</div>' +
        '<div class="pay-list">' + PAYS.map(function (p, i) {
          return '<div class="pay-row p' + (i + 1) + '"><span class="dot"></span><span class="pay-n">' + t(p[0]) + '</span><span class="v">' + money(p[2]) + '</span><b class="num pct">' + p[1] + '%</b></div>';
        }).join('') + '</div></div>';
    },
    rollout: function () {
      var s = '';
      for (var i = 0; i < 12; i++) s += '<i class="' + (i < 9 ? 'c' : i < 11 ? 'p' : 'x') + '"></i>';
      return '<div class="ro-bar" aria-hidden="true">' + s + '</div>' +
        '<div class="ro-key"><span class="c"><i></i>' + num('9') + ' ' + t('rConfirmed') + '</span><span class="p"><i></i>' + num('2') + ' ' + t('rPending') + '</span><span class="x"><i></i>' + num('1') + ' ' + t('rOffline') + '</span></div>' +
        '<div class="ro-change">' + PRICE_NEXT.map(function (p) {
          return '<span>' + grade(p[0]) + num(n(p[1], 2)) + '<span class="sr"> ' + t('to') + ' </span>' + ico('arrowSide', 'flip') + '<b class="num">' + n(p[2], 2) + '</b></span>';
        }).join('') + '</div>' +
        '<div class="sub-h lag-h"><h3>' + t('lagging') + '</h3></div><ul class="lag">' +
        [['lag1', 'lag1s', 0], ['lag2', 'lagS', 1], ['lag3', 'lagS', 1]].map(function (l) {
          return '<li><div><b>' + t(l[0]) + '</b><small>' + t(l[1]) + '</small></div>' + (l[2] ? '<button type="button" class="btn sm">' + ico('bell') + '<span>' + t('remind') + '</span></button>' : fresh('stale', t('offline'))) + '</li>';
        }).join('') + '</ul>';
    },
    stations: function () {
      var li = lang === 'ar' ? 0 : 1;
      var rows = STATIONS.slice().sort(function (a, b) { return (a[sort.col] - b[sort.col]) * sort.dir; });
      var maxSales = 21480;
      function th(label, col, cls) {
        var on = sort.col === col;
        return '<th class="r' + (cls ? ' ' + cls : '') + '" aria-sort="' + (on ? (sort.dir < 0 ? 'descending' : 'ascending') : 'none') + '"><button type="button" class="th-btn' + (on ? ' on' : '') + '" data-sort="' + col + '" title="' + t('sortBy') + ' ' + label + '">' +
          '<span>' + label + '</span>' + ico(on ? (sort.dir < 0 ? 'down' : 'up') : 'sort') + '</button></th>';
      }
      return '<div class="tbl-wrap"><table><thead><tr><th>' + t('station') + '</th><th class="c-status">' + t('health') + '</th>' +
        th(t('sales') + ' (' + t('sar') + ')', 3) + th(t('litresCol'), 4, 'c-2') + th(t('txnsCol'), 5, 'c-2') + th(t('vsYest'), 6, 'c-3') + '<th class="c-go"><span class="sr">' + t('openStation') + '</span></th></tr></thead><tbody>' +
        rows.map(function (s) {
          var on = s[2];
          var hs = s[7].split('').map(function (c, i) { return '<i class="' + c + '" title="' + t(HKEYS[i]) + ': ' + t(HSTATE[c]) + '"></i>'; }).join('');
          var hl = s[7].split('').map(function (c, i) { return t(HKEYS[i]) + ': ' + t(HSTATE[c]); }).join(', ');
          return '<tr class="' + (on ? '' : 'is-stale') + '"><td><span class="st-cell"><span class="st-ava">' + ico('assets') + '</span><span><b>' + s[0][li] + '</b><small>' + s[1][li] + '</small></span></span></td>' +
            '<td class="c-status"><span class="st-status">' + (on ? '<span class="chip ok"><i></i>' + t('online') + '</span>' : '<span class="chip off">' + ico('signalOff') + t('offline') + '</span>') +
            '<span class="hstrip" role="img" aria-label="' + hl + '. ' + t('uptime7') + ' ' + s[8].toFixed(1) + '%" title="' + t('uptime7') + ' ' + s[8].toFixed(1) + '%">' + hs + '</span></span>' + (on ? '' : '<small>' + t('since') + ' ' + num('13:42') + '</small>') + '</td>' +
            '<td class="r"><b class="num">' + n(s[3]) + '</b>' + (on ? '<span class="share" aria-hidden="true"><i style="--pct:' + (100 * s[3] / maxSales).toFixed(1) + '%"></i></span>' : '<small>' + t('lastKnown') + '</small>') + '</td>' +
            '<td class="r c-2">' + num(n(s[4])) + '</td><td class="r c-2">' + num(n(s[5])) + '</td>' +
            '<td class="r c-3">' + (on ? delta(s[6]) : '<span class="na" title="' + t('notComparable') + '">—<span class="sr">' + t('notComparable') + '</span></span>') + '</td>' +
            '<td class="c-go"><a href="#" class="go" aria-label="' + t('openStation') + ': ' + s[0][li] + '" title="' + t('openStation') + '">' + ico('chevSide', 'flip') + '</a></td></tr>';
        }).join('') + '</tbody><tfoot>' +
        '<tr class="others"><td colspan="2">' + t('others') + '</td><td class="r">' + num(n(28290)) + '</td><td class="r c-2">' + num(n(13300)) + '</td><td class="r c-2">' + num(n(449)) + '</td><td class="r c-3"></td><td class="c-go"></td></tr>' +
        '<tr class="total"><td colspan="2">' + t('total') + '</td><td class="r"><b class="num">' + n(TOTAL.sales) + '</b></td><td class="r c-2"><b class="num">' + n(TOTAL.litres) + '</b></td><td class="r c-2"><b class="num">' + n(TOTAL.txns) + '</b></td><td class="r c-3">' + delta(8.4) + '</td><td class="c-go"></td></tr>' +
        '</tfoot></table></div><p class="tbl-note">' + t('healthKey') + ' · <span class="hstrip"><i class="o"></i></span> ' + t('hOk') + ' <span class="hstrip"><i class="u"></i></span> ' + t('hUnk') + ' <span class="hstrip"><i class="d"></i></span> ' + t('hDown') + '</p>';
    },
    pumps: function () {
      var counts = {};
      PUMPS.forEach(function (p) { counts[p[1]] = (counts[p[1]] || 0) + 1; });
      var legend = '<div class="state-legend">' + STATE_ORDER.filter(function (s) { return counts[s]; }).map(function (s) {
        return '<span class="s-' + s + '">' + ico(STATE_ICO[s]) + t(s) + ' ' + num(counts[s]) + '</span>';
      }).join('') + '</div>';
      function state(p) { return '<span class="pump-state">' + ico(STATE_ICO[p[1]]) + '<span>' + t(p[1]) + '</span></span>'; }
      function wait(p) { return p[1] === 'COMPLETED' ? timer() : ''; }
      if (pumpView === 'list') {
        return '<div class="tbl-wrap"><table class="ptable"><thead><tr><th>' + t('pump') + '</th><th>' + t('nozzle') + '</th><th>' + t('status') + '</th><th class="r">' + t('amount') + ' (' + t('sar') + ')</th><th class="r">' + t('volume') + ' (' + t('L') + ')</th><th class="r">' + t('activity') + '</th></tr></thead><tbody>' +
          PUMPS.map(function (p) {
            var active = p[1] === 'DISPENSING' || p[1] === 'AUTHORIZED' || p[1] === 'COMPLETED';
            return '<tr class="s-' + p[1] + '"><td><b>' + t('pump') + ' ' + num(p[0]) + '</b></td><td><span class="nz">' + grade(p[2]) + t('nozzle') + ' ' + num(p[6]) + '</span></td><td><span class="st-wrap">' + state(p) + wait(p) + '</span></td>' +
              '<td class="r">' + (p[3] == null ? '<span class="na">—</span>' : '<b class="num">' + n(p[3], 2) + '</b>') + '</td><td class="r">' + (p[4] == null ? '<span class="na">—</span>' : num(n(p[4], 1))) + '</td>' +
              '<td class="r">' + (active ? t('now') : num(p[5])) + '</td></tr>';
          }).join('') + '</tbody></table></div>' + legend;
      }
      return '<div class="pumps">' + PUMPS.map(function (p) {
        var body, nz = t('nozzle') + ' ' + num(p[6]);
        if (p[3] != null) {
          body = '<div class="pump-amt"><b class="num">' + n(p[3], 2) + '</b><small>' + t('sar') + '</small>' + wait(p) + '</div>' +
            '<div class="pump-sub">' + nz + ' · ' + (p[4] == null ? t('preset') : num(n(p[4], 1)) + ' ' + t('L')) + '</div>';
        } else {
          body = '<div class="pump-amt none" aria-hidden="true">—</div><div class="pump-sub">' + t(p[1] === 'MAINTENANCE' ? 'since' : 'lastSale') + ' ' + num(p[5]) + '</div>';
        }
        return '<div class="pump s-' + p[1] + '"><div class="pump-head"><span>' + t('pump') + ' ' + num(p[0]) + '</span>' + grade(p[2]) + '</div>' +
          '<div class="pump-st">' + state(p) + '</div>' + body +
          (p[1] === 'DISPENSING' ? '<span class="pump-prog" aria-hidden="true"><i></i></span>' : '') + '</div>';
      }).join('') + '</div>' + legend;
    },
    shifts: function () {
      return '<div class="day-total"><span>' + t('dayTotal') + '</span><b>' + money(21480) + '</b><small>' + t('dayTotalS') + '</small></div>' +
        '<ol class="shifts">' + SHIFTS.map(function (s) {
        var open = s[2];
        return '<li class="shift' + (open ? ' open' : '') + '"><span class="sh-dot" aria-hidden="true"></span>' +
          '<div class="sh-main"><span class="sh-name"><b>' + t(s[0]) + '</b><span class="chip ' + (open ? 'ok live' : 'off') + '">' + (open ? '<i></i>' : ico('tick')) + t(open ? 'shOpen' : 'shClosed') + '</span></span><small class="num">' + s[1] + '</small></div>' +
          '<div class="sh-val"><b>' + money(s[3]) + '</b><small>' + (open ? t('soFar') : t('variance') + ' ' + num((s[4] < 0 ? '−' : '') + n(Math.abs(s[4]), 2)) + (s[4] ? ' · ' + t('inLimit') : '')) + '</small></div>' +
          (open ? '<div class="sh-prog"><span class="bar" aria-hidden="true"><i style="--pct:34%"></i></span><small>' + t('elapsed') + '</small></div>' : '') + '</li>';
      }).join('') + '</ol><div class="card-foot"><span>' + ico('clock') + t('dayClose') + '</span><a href="#" class="more">' + t('shiftBoard') + ico('chevSide', 'flip') + '</a></div>';
    },
    tanks: function () {
      return '<div class="tanks">' + TANKS.map(function (k) {
        var low = k[2] < 25;
        return '<div class="tank' + (low ? ' low' : '') + '"><div class="tank-head">' + grade(k[1]) + '<b>' + t('tank') + ' ' + num(k[0]) + '</b>' + (low ? '<span class="tank-low">' + ico('warn') + t('lowLevel') + '</span>' : '') + '<span class="tank-pct num">' + k[2] + '%</span></div>' +
          '<div class="tank-bar"><i style="--pct:' + k[2] + '%"></i><em title="' + t('reorder') + '"></em></div>' +
          '<div class="tank-vol">' + num(n(k[3]) + ' / ' + n(k[4])) + ' ' + t('L') + '</div>' +
          '<dl class="tank-kv"><div><dt>' + t('ullage') + '</dt><dd>' + num(n(k[4] - k[3])) + ' ' + t('L') + '</dd></div>' +
          '<div><dt>' + t('water') + '</dt><dd>' + num(k[5]) + ' ' + t('mm') + '</dd></div>' +
          '<div><dt>' + t('temp') + '</dt><dd>' + num(k[6].toFixed(1)) + t('degC') + '</dd></div>' +
          '<div class="cover"><dt>' + t('cover') + '</dt><dd>' + cover(k[7]) + '</dd></div></dl>' +
          (low ? '<div class="tank-fit">' + ico('truck') + '<span>' + t('fits') + '</span><a href="#">' + t('orderDelivery') + '</a></div>'
            : '<div class="tank-fit calm-fit">' + ico('tick') + '<span>' + t('noDelivery') + '</span></div>') + '</div>';
      }).join('') + '</div><div class="card-foot"><span>' + ico('truck') + t('lastDelivery') + '</span><span><em class="tick-key"></em>' + t('reorder') + ' · ' + t('atRate') + '</span></div>';
    },
    foot: function () {
      return '<span>' + t('productLong') + '</span><span>' + t('sample') + ' · ' + t('rights') + '</span>';
    }
  };

  /* A [data-p] panel = card header (title, optional subtitle, optional extra) + its renderer. */
  var PANEL = {
    queue: ['queue', function () { return t('queueSub'); }, function () {
      return '<span class="sevs"><span class="sev-n crit">' + num('0') + ' ' + t('sevcrit') + '</span><span class="sev-n warn">' + num('2') + ' ' + t('sevwarn') + '</span><span class="sev-n info">' + num('1') + ' ' + t('sevinfo') + '</span></span>';
    }],
    network: ['network', function () { return fresh('ok', t('updatedAt')); }, function () { return '<a href="#" class="more">' + t('assets') + ico('chevSide', 'flip') + '</a>'; }],
    chart: ['salesByHour', function () { return t('kSar') + ' · ' + fresh('ok', t('updatedAt') + ' · ' + t('of12')); }, function () {
      return seg('cmp', cmp, [t('compareWith'), [['y', t('yesterday')], ['w', t('lastFri')]]]);
    }],
    grades: ['byGrade', function () { return t('byGradeSub') + ' · ' + fresh('ok', t('updatedAt')); }, function () { return '<span class="hd-total">' + num(n(58400)) + ' ' + t('L') + '</span>'; }],
    payments: ['paymentTypes', function () { return t('paySub') + ' · ' + fresh('ok', t('updatedAt')); }, function () { return '<span class="hd-total">' + money(123900) + '</span>'; }],
    rollout: ['rollout', function () { return t('rolloutSub'); }, function () { return '<span class="hd-total">' + num('9 / 12') + ' ' + t('confirmed') + '</span>'; }],
    pumps: ['pumps', function () { return t('liveStation') + ' · ' + fresh('live', t('liveLabel')); }, function () {
      return seg('pumpView', pumpView, [t('viewAs'), [['tiles', t('tiles'), 'grid'], ['list', t('listV'), 'list']]], 'icons');
    }],
    shifts: ['shifts', function () { return t('shiftsSub'); }],
    tanks: ['tanks', function () { return t('liveStation') + ' · ' + fresh('ok', t('ago2')); }],
    stations: ['topStations', function () { return t('topSub') + ' · ' + fresh('ok', t('updatedAt')); }, function () { return '<a href="#" class="more">' + t('seeAnalytics') + ico('chevSide', 'flip') + '</a>'; }]
  };

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function panel(key) {
    var p = PANEL[key];
    return '<header class="card-h"><div class="card-t"><h2>' + t(p[0]) + '</h2>' + (p[1] ? '<p>' + p[1]() + '</p>' : '') + '</div>' +
      (p[2] ? '<div class="card-x">' + p[2]() + '</div>' : '') + '</header><div class="card-b' + (key === 'stations' || (key === 'pumps' && pumpView === 'list') ? ' flush' : '') + '">' + R[key]() + '</div>';
  }
  function repaint(key) { each('[data-p="' + key + '"]', function (el) { el.innerHTML = panel(key); }); }

  /* ---- sales-by-hour chart: drawn at the box's real pixel size so type never scales.
     The time axis runs left to right in both locales, by design. ---- */
  var CH = null;
  function drawChart() {
    var box = document.querySelector('.chart-box');
    if (!box) return;
    var ref = CMP[cmp].data;
    var W = Math.max(260, Math.floor(box.clientWidth)), H = W < 480 ? 220 : 264;
    var l = 30, r = 14, tp = 14, b = 28, max = 20, pw = W - l - r, ph = H - tp - b;
    function x(i) { return l + pw * i / 23; }
    function y(v) { return tp + ph * (1 - v / max); }
    function path(a) { return a.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join(''); }
    var last = HOURS.length - 1, step = W < 560 ? 4 : 2;
    var s = '<svg class="chart" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><defs><linearGradient id="ch-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ch-g0"/><stop offset="1" class="ch-g1"/></linearGradient></defs>';
    [0, 5, 10, 15, 20].forEach(function (v) {
      s += '<line class="' + (v ? 'ch-grid' : 'ch-base') + '" x1="' + l + '" x2="' + (W - r) + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text class="ch-lbl" x="' + (l - 10) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + v + '</text>';
    });
    for (var h = 0; h <= 23; h += step) {
      s += '<line class="ch-tick" x1="' + x(h) + '" x2="' + x(h) + '" y1="' + y(0) + '" y2="' + (y(0) + 4) + '"/><text class="ch-lbl" x="' + x(h) + '" y="' + (H - 6) + '" text-anchor="middle">' + (h < 10 ? '0' : '') + h + ':00</text>';
    }
    s += '<rect class="ch-future" x="' + x(last) + '" y="' + tp + '" width="' + (x(23) - x(last)) + '" height="' + ph + '"/>' +
      '<path class="ch-prev" d="' + path(ref) + '"/>' +
      '<path class="ch-area" d="' + path(HOURS) + 'L' + x(last).toFixed(1) + ' ' + y(0) + 'L' + x(0) + ' ' + y(0) + 'Z"/>' +
      '<path class="ch-line" d="' + path(HOURS) + '"/>' +
      '<line class="ch-guide" y1="' + tp + '" y2="' + y(0) + '"/><circle class="ch-pdot" r="4"/><circle class="ch-halo" r="10"/><circle class="ch-dot" r="4.5"/></svg>' +
      '<div class="ch-tip"></div>';
    box.innerHTML = s;
    CH = { box: box, W: W, l: l, pw: pw, tp: tp, x: x, y: y, last: last, ref: ref, i: -1 };
    point(last);
  }
  function point(i) {
    if (!CH || CH.i === i) return;
    CH.i = i;
    var box = CH.box, ref = CH.ref, has = i <= CH.last, cx = CH.x(i);
    function set(sel, attrs) { var el = box.querySelector(sel); for (var k in attrs) el.setAttribute(k, attrs[k]); }
    set('.ch-guide', { x1: cx, x2: cx });
    set('.ch-pdot', { cx: cx, cy: CH.y(ref[i]) });
    set('.ch-dot', { cx: cx, cy: has ? CH.y(HOURS[i]) : -99 });
    set('.ch-halo', { cx: cx, cy: has ? CH.y(HOURS[i]) : -99 });
    var tip = box.querySelector('.ch-tip');
    var d = has ? (HOURS[i] / ref[i] - 1) * 100 : 0;
    tip.innerHTML = '<div class="tip-h">' + num((i < 10 ? '0' : '') + i + ':00') + (has ? '<span class="tip-d ' + (d >= 0 ? 'up' : 'down') + '">' + num((d >= 0 ? '+' : '−') + Math.abs(d).toFixed(1) + '%') + '</span>' : '') + '</div>' +
      (has ? '<div class="tip-r"><i class="lg-1"></i><span>' + t('today') + '</span><b class="num">' + HOURS[i].toFixed(1) + '</b></div>' : '') +
      '<div class="tip-r"><i class="lg-2"></i><span>' + t(CMP[cmp].key) + '</span><b class="num">' + ref[i].toFixed(1) + '</b></div>';
    var tw = tip.offsetWidth, th = tip.offsetHeight;
    var topY = CH.y(Math.max(has ? HOURS[i] : 0, ref[i]));
    var left = cx - tw / 2, top = topY - 14 - th;
    if (top < 0) {            /* no headroom: sit beside the guide instead of on the point */
      top = 2;
      left = cx + 12 + tw > CH.W ? cx - 12 - tw : cx + 12;
      tip.classList.add('beside');
    } else tip.classList.remove('beside');
    left = Math.max(0, Math.min(CH.W - tw, left));
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }

  var railPref = /[?&]rail=mini/.test(qs) ? true : /[?&]rail=full/.test(qs) ? false : null;
  function applyRail() {
    var shell = document.getElementById('shell');
    if (!shell) return;
    var mobile = window.matchMedia('(max-width:860px)').matches;
    var mini = !mobile && (railPref != null ? railPref : window.matchMedia('(max-width:1180px)').matches);
    shell.classList.toggle('rail-mini', mini);
    if (!mobile) shell.classList.remove('menu-open');
    var btn = shell.querySelector('.rail-toggle');
    if (btn) {
      var label = t(mini ? 'expand' : 'collapse');
      btn.setAttribute('aria-label', label); btn.title = label; btn.setAttribute('aria-expanded', String(!mini));
      btn.querySelector('span').textContent = label;
    }
  }

  function render() {
    var root = document.documentElement;
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    each('[data-p]', function (el) { el.innerHTML = panel(el.getAttribute('data-p')); });
    each('[data-c]', function (el) { el.innerHTML = R[el.getAttribute('data-c')](el); });
    each('[data-t]', function (el) { el.textContent = t(el.getAttribute('data-t')); });
    applyRail();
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

  /* Re-render a panel and put keyboard focus back on the control that was used. */
  function repaintKeep(key, sel) { repaint(key); var el = sel && document.querySelector(sel); if (el) el.focus(); }

  document.addEventListener('click', function (e) {
    var shell = document.getElementById('shell');
    var act = e.target.closest('[data-act]');
    var kind = act && act.getAttribute('data-act'), v = act && act.getAttribute('data-v');
    if (kind === 'lang') {
      lang = lang === 'ar' ? 'en' : 'ar';
      try { sessionStorage.setItem('arean.mock.lang', lang); } catch (err) { /* ignore */ }
      render();
      return;
    }
    if (kind === 'rail') { railPref = !shell.classList.contains('rail-mini'); applyRail(); setTimeout(drawChart, 220); return; }
    if (kind === 'menu') { shell.classList.toggle('menu-open'); return; }
    if (kind === 'qcat') { qcat = v; repaintKeep('queue', '[data-act="qcat"][data-v="' + v + '"]'); return; }
    if (kind === 'ack') { ack[v] = ack[v] === 'pick' ? null : 'pick'; repaintKeep('queue', '[data-act="ack"][data-v="' + v + '"]'); return; }
    if (kind === 'reason') { var p = v.split(':'); ack[p[0]] = p[1]; repaintKeep('queue', '[data-act="unack"][data-v="' + p[0] + '"]'); return; }
    if (kind === 'unack') { ack[v] = null; repaintKeep('queue', '[data-act="ack"][data-v="' + v + '"]'); return; }
    if (kind === 'cmp') { cmp = v; repaint('chart'); drawChart(); var c = document.querySelector('[data-act="cmp"][data-v="' + v + '"]'); if (c) c.focus(); return; }
    if (kind === 'pumpView') { pumpView = v; repaintKeep('pumps', '[data-act="pumpView"][data-v="' + v + '"]'); return; }
    var th = e.target.closest('[data-sort]');
    if (th) {
      var col = +th.getAttribute('data-sort');
      sort = { col: col, dir: sort.col === col ? -sort.dir : -1 };
      repaintKeep('stations', '[data-sort="' + col + '"]');
      return;
    }
    if (shell && shell.classList.contains('menu-open') && e.target.closest('.nav-item')) shell.classList.remove('menu-open');
    var a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });

  document.addEventListener('pointermove', function (e) {
    if (!CH || !CH.box.contains(e.target)) return;
    var rect = CH.box.getBoundingClientRect();
    point(Math.max(0, Math.min(23, Math.round((e.clientX - rect.left - CH.l) / CH.pw * 23))));
  });
  document.addEventListener('pointerout', function (e) {
    if (CH && CH.box.contains(e.target) && !CH.box.contains(e.relatedTarget)) point(CH.last);
  });
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      var q = document.getElementById('q');
      if (q) { e.preventDefault(); q.focus(); }
    }
    if (e.key === 'Escape') { var shell = document.getElementById('shell'); if (shell) shell.classList.remove('menu-open'); }
  });

  var resizeT;
  window.addEventListener('resize', function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () { applyRail(); drawChart(); }, 80);
  });

  /* The unpaid-sale timer keeps counting; it is text only, so it is safe under reduced motion. */
  setInterval(function () {
    var el = document.querySelector('[data-timer]');
    if (el) el.textContent = mmss(134 + Math.floor((Date.now() - t0) / 1000));
  }, 1000);

  render();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (CH) { CH.i = -1; point(CH.last); } });
  if (!/[?&]embed=1/.test(qs)) switcher();
  else document.body.style.paddingBottom = '0';
})();
