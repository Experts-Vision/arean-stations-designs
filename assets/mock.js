/* Shared sample content for the five AREAN rebrand mockups.
   Fills every [data-c], [data-p], [data-t] and [data-i] slot, so all five designs show the
   same Overview screen with the same (illustrative) figures, in Arabic or English. */
(function () {
  'use strict';

  /* Arabic is the default on every fresh visit; a switch to English lasts for the browser tab only. */
  var lang = 'ar';
  try { lang = sessionStorage.getItem('arean.mock.lang') || 'ar'; } catch (e) { /* file:// may block storage */ }

  var T = {
    product: ['أرين للمحطات', 'AREAN Stations'],
    productLong: ['منصة أرين لإدارة محطات الوقود', 'AREAN fuel-station management platform'],
    overview: ['نظرة عامة', 'Overview'], live: ['العمليات المباشرة', 'Live operations'],
    analytics: ['التحليلات', 'Analytics'], operations: ['العمليات', 'Operations'],
    assets: ['الأصول', 'Assets'], users: ['المستخدمون', 'Users'], reports: ['التقارير', 'Reports'],
    audit: ['سجل التدقيق', 'Audit log'], preferences: ['التفضيلات', 'Preferences'],
    configurations: ['الإعدادات', 'Configurations'],
    search: ['ابحث عن محطة، معاملة، عامل…', 'Search stations, transactions, attendants…'],
    otherLang: ['English', 'العربية'], notifications: ['التنبيهات', 'Notifications'],
    userName: ['سارة العتيبي', 'Sara Alotaibi'], userRole: ['مدير الحساب', 'Account admin'], userInit: ['س', 'S'],
    scope: ['يعرض جميع المحطات المصرّح لك بها · 12 محطة', 'Showing all stations you have access to · 12 stations'],
    todayChip: ['اليوم · 25 ديسمبر 2026', 'Today · 25 Dec 2026'], exportBtn: ['تصدير', 'Export'],
    openLive: ['فتح العمليات المباشرة', 'Open live operations'],
    attnTitle: ['أمر واحد يتطلب انتباهك', '1 thing needs your attention'],
    attnBody: ['محطة الخرج غير متصلة بالسحابة منذ 13:42. ما زالت تبيع الوقود بشكل طبيعي، وستتم المزامنة تلقائيًا عند عودة الاتصال.',
      'Al Kharj station has not reached the cloud since 13:42. It is still selling normally and will sync when connectivity returns.'],
    viewStations: ['عرض حالة المحطات', 'View station status'],
    salesToday: ['مبيعات اليوم', 'Sales today'], litres: ['اللترات المباعة', 'Litres sold'],
    txns: ['المعاملات', 'Transactions'], grossProfit: ['إجمالي الربح', 'Gross profit'],
    stationsOnline: ['المحطات المتصلة', 'Stations online'],
    vsYesterday: ['عن نفس الوقت أمس', 'vs. same time yesterday'], oneOffline: ['محطة واحدة غير متصلة', '1 station offline'],
    sar: ['ر.س', 'SAR'], L: ['لتر', 'L'], perL: ['ر.س / لتر', 'SAR / L'],
    salesByHour: ['المبيعات حسب الساعة (ألف ر.س)', 'Sales by hour (SAR thousand)'],
    today: ['اليوم', 'Today'], yesterday: ['أمس', 'Yesterday'],
    byGrade: ['مبيعات الوقود حسب النوع', 'Fuel sales by grade'], paymentTypes: ['طرق الدفع', 'Payment types'],
    topStations: ['أعلى المحطات', 'Top stations'], pumps: ['المضخات', 'Pumps'], tanks: ['الخزانات', 'Tanks'],
    prices: ['الأسعار', 'Prices'], alerts: ['التنبيهات', 'Alerts'], seeAll: ['عرض الكل', 'See all'],
    seeAnalytics: ['عرض التحليلات الكاملة', 'See full analytics'],
    liveStation: ['محطة العليا · الرياض', 'Al Olaya station · Riyadh'], liveLabel: ['مباشر', 'LIVE'],
    station: ['المحطة', 'Station'], status: ['الحالة', 'Status'], sales: ['المبيعات', 'Sales'],
    online: ['متصل', 'Online'], offline: ['غير متصل', 'Offline'],
    pump: ['المضخة', 'Pump'], tank: ['الخزان', 'Tank'], lowLevel: ['مستوى منخفض', 'Low level'],
    full: ['ممتلئ', 'full'], preset: ['مبلغ محدد', 'preset'],
    g91: ['بنزين 91', 'Gasoline 91'], g95: ['بنزين 95', 'Gasoline 95'], g98: ['بنزين 98', 'Gasoline 98'], gdiesel: ['ديزل', 'Diesel'],
    diesel: ['ديزل', 'DSL'],
    mada: ['مدى', 'Mada'], cash: ['نقدًا', 'Cash'], credit: ['بطاقة ائتمان', 'Credit card'], fleet: ['بطاقات الأسطول', 'Fleet cards'],
    IDLE: ['خامل', 'Idle'], AUTHORIZED: ['مصرّح', 'Authorised'], DISPENSING: ['جارٍ التزويد', 'Dispensing'],
    COMPLETED: ['بانتظار الدفع', 'Awaiting payment'], PAID: ['مدفوع', 'Paid'], MAINTENANCE: ['صيانة', 'Maintenance'],
    a1: ['محطة الخرج غير متصلة', 'Al Kharj station is offline'], a1s: ['منذ 13:42 · المبيعات تُحفظ محليًا', 'Since 13:42 · sales are stored locally'],
    a2: ['الخزان 3 (ديزل) عند 18٪', 'Tank 3 (diesel) is at 18%'], a2s: ['محطة العليا · اطلب توريدًا', 'Al Olaya station · order a delivery'],
    a3: ['تحديث أسعار مجدول', 'Price update scheduled'], a3s: ['غدًا 00:00 · 12 محطة', 'Tomorrow 00:00 · 12 stations'],
    sample: ['بيانات توضيحية', 'Sample data']
  };
  function t(k) { var v = T[k]; return v ? v[lang === 'ar' ? 0 : 1] : k; }
  function n(x, d) { return x.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function num(s) { return '<span class="num">' + s + '</span>'; }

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
    globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.6 5.6 3.6 9s-1.1 6.4-3.6 9c-2.5-2.6-3.6-5.6-3.6-9S9.500 5.6 12 3z',
    bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
    warn: 'M12 4l9 16H3zM12 10v5M12 17.500v.5',
    cash: 'M3 7h18v10H3zM12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM6 10v4M18 10v4',
    drop: 'M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z',
    trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
    signal: 'M4 20v-4M9 20v-8M14 20V8M19 20V4',
    download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
    circle: 'M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14z',
    key: 'M9 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12.500 11H21M18 11v3',
    card: 'M3 6h18v12H3zM3 10h18M7 15h4',
    check: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.500l3 3 5-6',
    wrench: 'M14 6a4 4 0 0 0 5 5l-9 9a2.100 2.100 0 0 1-3-3l9-9a4 4 0 0 0-2-2z',
    info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.500v.5'
  };
  function ico(name) {
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + I[name] + '"/></svg>';
  }

  var HOURS = [2.1, 1.4, 0.9, 0.7, 1.2, 3.8, 7.9, 11.2, 10.4, 9.1, 8.6, 9.8, 12.4, 11.1, 9.6, 10.9, 12.8];
  var PREV = [1.8, 1.2, 1.0, 0.6, 1.0, 3.2, 7.1, 10.3, 9.9, 8.8, 8.1, 9.0, 11.2, 10.6, 9.2, 9.9, 11.6, 13.4, 14.1, 12.2, 9.4, 6.8, 4.3, 2.9];
  var KPIS = [
    { k: 'salesToday', v: n(123900), u: 'sar', d: 8.4, i: 'cash', sp: HOURS },
    { k: 'litres', v: n(58400), u: 'L', d: 5.1, i: 'drop', sp: [3, 2, 2, 1, 2, 5, 8, 11, 10, 9, 9, 10, 12, 11, 10, 11, 12] },
    { k: 'txns', v: n(1980), u: '', d: -1.8, i: 'operations', sp: [9, 8, 8, 7, 8, 10, 12, 13, 12, 11, 10, 10, 11, 10, 9, 9, 9] },
    { k: 'grossProfit', v: n(14650), u: 'sar', d: 6.2, i: 'trend', sp: [2, 2, 1, 1, 2, 4, 7, 9, 9, 8, 8, 9, 11, 10, 9, 10, 12] },
    { k: 'stationsOnline', v: '11 / 12', u: '', note: 'oneOffline', i: 'signal' }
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
  var PUMPS = [
    [1, 'DISPENSING', '91', 31.40, 14.4], [2, 'IDLE', '91'], [3, 'COMPLETED', '95', 46.60, 20.0], [4, 'PAID', '91', 87.20, 40.0],
    [5, 'AUTHORIZED', 'diesel', 100.00, null], [6, 'DISPENSING', 'diesel', 58.10, 35.0], [7, 'IDLE', '95'], [8, 'MAINTENANCE', '98']
  ];
  var STATE_ICO = { IDLE: 'circle', AUTHORIZED: 'key', DISPENSING: 'drop', COMPLETED: 'card', PAID: 'check', MAINTENANCE: 'wrench' };
  var TANKS = [[1, '91', 72, 21600], [2, '95', 48, 14400], [3, 'diesel', 18, 5400], [4, '98', 64, 9600]];
  var PRICES = [['91', 2.18], ['95', 2.33], ['diesel', 1.66], ['98', 4.03]];

  function grade(g) {
    return '<span class="grade g-' + g + (g === 'diesel' ? ' txt">' + t('diesel') : '">' + g) + '</span>';
  }
  function pts(arr, w, h, max) {
    return arr.map(function (v, i) { return (w * i / (arr.length - 1)).toFixed(1) + ',' + (h - 2 - (h - 4) * v / max).toFixed(1); }).join(' ');
  }

  var R = {
    nav: function () {
      return NAV.map(function (k, i) {
        return '<a href="#" class="nav-item' + (i ? '' : ' is-active') + '"' + (i ? '' : ' aria-current="page"') + '>' + ico(k) + '<span>' + t(k) + '</span></a>';
      }).join('');
    },
    tools: function () {
      return '<label class="search" for="q">' + ico('search') + '<input id="q" type="search" placeholder="' + t('search') + '"></label><span class="spacer"></span>' +
        '<button class="tool" type="button" data-act="lang">' + ico('globe') + '<span>' + t('otherLang') + '</span></button>' +
        '<button class="tool" type="button" aria-label="' + t('notifications') + '">' + ico('bell') + '<i class="badge">3</i></button>' +
        '<div class="user"><span class="avatar">' + t('userInit') + '</span><span class="user-t"><b>' + t('userName') + '</b><small>' + t('userRole') + '</small></span></div>';
    },
    pagehead: function () {
      return '<div><h1>' + t('overview') + '</h1><p>' + t('scope') + '</p></div><div class="actions">' +
        '<span class="btn datechip">' + t('todayChip') + '</span>' +
        '<button class="btn" type="button">' + ico('download') + t('exportBtn') + '</button>' +
        '<button class="btn primary" type="button">' + t('openLive') + '</button></div>';
    },
    tabs: function () {
      return '<a href="#" class="tab is-active">' + t('overview') + '</a><a href="#" class="tab">' + t('live') + '<span class="live-dot"></span></a>';
    },
    attn: function () {
      return '<div class="attn" role="status">' + ico('warn') + '<div><b>' + t('attnTitle') + '</b><p>' + t('attnBody') + '</p></div><a href="#">' + t('viewStations') + '</a></div>';
    },
    kpis: function (el) {
      var limit = +(el.getAttribute('data-n') || 4);
      return KPIS.slice(0, limit).map(function (k) {
        var foot = k.note ? '<span class="delta down">●</span><span>' + t(k.note) + '</span>'
          : '<span class="delta ' + (k.d > 0 ? 'up">▲ ' : 'down">▼ ') + Math.abs(k.d) + '%</span><span>' + t('vsYesterday') + '</span>';
        return '<div class="kpi"><div class="kpi-top"><span class="kpi-ico">' + ico(k.i) + '</span><span class="kpi-label">' + t(k.k) + '</span></div>' +
          '<div class="kpi-value"><b class="num">' + k.v + '</b>' + (k.u ? '<small>' + t(k.u) + '</small>' : '') + '</div>' +
          '<div class="kpi-foot">' + foot + '</div>' +
          (k.sp ? '<svg class="spark" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true"><polyline vector-effect="non-scaling-stroke" points="' + pts(k.sp, 100, 28, 14) + '"/></svg>' : '') + '</div>';
      }).join('');
    },
    chart: function () {
      var W = 720, H = 236, l = 36, r = 12, tp = 12, b = 26, max = 16, pw = W - l - r, ph = H - tp - b;
      function x(i) { return l + pw * i / 23; }
      function y(v) { return tp + ph * (1 - v / max); }
      function path(a) { return a.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join(''); }
      var s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + t('salesByHour') + '"><defs><linearGradient id="ch-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ch-g0"/><stop offset="1" class="ch-g1"/></linearGradient></defs>';
      [0, 4, 8, 12, 16].forEach(function (v) {
        s += '<line class="ch-grid" x1="' + l + '" x2="' + (W - r) + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text class="ch-lbl" x="' + (l - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + v + '</text>';
      });
      [0, 4, 8, 12, 16, 20].forEach(function (h) {
        s += '<text class="ch-lbl" x="' + x(h) + '" y="' + (H - 6) + '" text-anchor="middle">' + (h < 10 ? '0' : '') + h + ':00</text>';
      });
      var last = HOURS.length - 1;
      s += '<path class="ch-prev" d="' + path(PREV) + '"/>' +
        '<path class="ch-area" d="' + path(HOURS) + 'L' + x(last).toFixed(1) + ' ' + y(0) + 'L' + x(0) + ' ' + y(0) + 'Z"/>' +
        '<path class="ch-line" d="' + path(HOURS) + '"/>' +
        '<circle class="ch-halo" cx="' + x(last) + '" cy="' + y(HOURS[last]) + '" r="11"/><circle class="ch-dot" cx="' + x(last) + '" cy="' + y(HOURS[last]) + '" r="5"/></svg>';
      return s;
    },
    grades: function () {
      return '<div class="grades">' + GRADES.map(function (g) {
        return '<div class="grade-row">' + grade(g[0]) + '<span>' + t('g' + g[0]) + '</span><span class="v">' + num(n(g[2])) + ' ' + t('L') + ' · ' + num(g[1] + '%') + '</span>' +
          '<span class="bar g-' + g[0] + '"><i style="--pct:' + g[1] + '%"></i></span></div>';
      }).join('') + '</div>';
    },
    payments: function () {
      return '<div class="pays"><div class="pay-bar">' + PAYS.map(function (p, i) { return '<i class="p' + (i + 1) + '" style="--w:' + p[1] + '"></i>'; }).join('') + '</div>' +
        PAYS.map(function (p, i) {
          return '<div class="pay-row p' + (i + 1) + '"><span class="dot"></span><span>' + t(p[0]) + '</span><span class="v">' + num(n(p[2])) + ' ' + t('sar') + '</span><b class="num">' + p[1] + '%</b></div>';
        }).join('') + '</div>';
    },
    stations: function () {
      var li = lang === 'ar' ? 0 : 1;
      return '<div class="tbl-wrap"><table><thead><tr><th>' + t('station') + '</th><th>' + t('status') + '</th><th class="r">' + t('sales') + ' (' + t('sar') + ')</th><th class="r">' + t('litres') + '</th><th class="r">' + t('txns') + '</th></tr></thead><tbody>' +
        STATIONS.map(function (s) {
          return '<tr><td><b>' + s[0][li] + '</b><small>' + s[1][li] + '</small></td><td><span class="chip ' + (s[2] ? 'ok' : 'bad') + '"><i></i>' + t(s[2] ? 'online' : 'offline') + '</span></td>' +
            '<td class="r"><b class="num">' + n(s[3]) + '</b></td><td class="r">' + num(n(s[4])) + '</td><td class="r">' + num(n(s[5])) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    },
    pumps: function () {
      return '<div class="pumps">' + PUMPS.map(function (p) {
        var amt = p[3] == null ? '' : '<div class="pump-amt"><b class="num">' + n(p[3], 2) + '</b> ' + t('sar') + ' · ' + (p[4] == null ? t('preset') : num(n(p[4], 1)) + ' ' + t('L')) + '</div>';
        return '<div class="pump s-' + p[1] + '"><div class="pump-head"><span>' + t('pump') + ' ' + num(p[0]) + '</span>' + grade(p[2]) + '</div>' +
          '<div class="pump-state">' + ico(STATE_ICO[p[1]]) + t(p[1]) + '</div>' + amt + '</div>';
      }).join('') + '</div>';
    },
    tanks: function () {
      return '<div class="tanks">' + TANKS.map(function (k) {
        var low = k[2] < 25;
        return '<div class="tank' + (low ? ' low' : '') + '"><div class="tank-head"><b>' + t('tank') + ' ' + num(k[0]) + '</b>' + grade(k[1]) + '</div>' +
          '<div class="tank-bar"><i style="--pct:' + k[2] + '%"></i></div>' +
          '<div class="tank-meta"><span>' + num(k[2] + '%') + ' · ' + num(n(k[3])) + ' ' + t('L') + '</span>' + (low ? '<span class="low">' + t('lowLevel') + '</span>' : '') + '</div></div>';
      }).join('') + '</div>';
    },
    prices: function () {
      return '<div class="prices">' + PRICES.map(function (p) {
        return '<div class="price">' + grade(p[0]) + '<b class="num">' + n(p[1], 2) + '</b><small>' + t('perL') + '</small></div>';
      }).join('') + '</div>';
    },
    alerts: function () {
      return '<div class="alerts">' + [['crit', 'warn', 'a1'], ['warn', 'drop', 'a2'], ['info', 'info', 'a3']].map(function (a) {
        return '<div class="alert ' + a[0] + '">' + ico(a[1]) + '<div><b>' + t(a[2]) + '</b><small>' + t(a[2] + 's') + '</small></div></div>';
      }).join('') + '</div>';
    }
  };

  /* A [data-p] panel = card header (title + a small extra) + the matching renderer. */
  var PANEL = {
    chart: ['salesByHour', function () { return '<span class="legend"><i class="lg-1"></i>' + t('today') + '<i class="lg-2"></i>' + t('yesterday') + '</span>'; }],
    grades: ['byGrade'], payments: ['paymentTypes'],
    pumps: ['pumps', function () { return '<span>' + t('liveStation') + '</span><span class="chip ok"><i></i>' + t('liveLabel') + '</span>'; }],
    tanks: ['tanks', function () { return '<span>' + t('liveStation') + '</span>'; }],
    stations: ['topStations', function () { return '<a href="#">' + t('seeAnalytics') + '</a>'; }],
    alerts: ['alerts', function () { return '<a href="#">' + t('seeAll') + '</a>'; }],
    prices: ['prices', function () { return '<span>' + t('sample') + '</span>'; }]
  };

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  function render() {
    var root = document.documentElement;
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    each('[data-p]', function (el) {
      var keys = el.getAttribute('data-p').split(' ');
      el.innerHTML = keys.map(function (key) {
        var p = PANEL[key];
        return '<div class="card-h"><h2>' + t(p[0]) + '</h2><div class="card-x">' + (p[1] ? p[1]() : '') + '</div></div><div class="card-b">' + R[key](el) + '</div>';
      }).join('');
    });
    each('[data-c]', function (el) { el.innerHTML = R[el.getAttribute('data-c')](el); });
    each('[data-t]', function (el) { el.textContent = t(el.getAttribute('data-t')); });
    each('[data-i]', function (el) { el.innerHTML = ico(el.getAttribute('data-i')); });
  }

  function switcher() {
    var here = (location.pathname.match(/design-(\d)\.html/) || [])[1];
    var bar = document.createElement('nav');
    bar.className = 'mock-sw'; bar.setAttribute('aria-label', 'Designs');
    var h = '<a href="index.html" title="All designs">⌂</a><span>Design</span>';
    for (var i = 1; i <= 5; i++) h += '<a href="design-' + i + '.html"' + (String(i) === here ? ' class="on" aria-current="page"' : '') + '>' + i + '</a>';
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

  render();
  if (!/[?&]embed=1/.test(location.search)) switcher();
  else document.body.style.paddingBottom = '0';
})();
