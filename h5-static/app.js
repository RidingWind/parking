(function () {
  'use strict';

  var K = {
    reviews: 'sp_reviews_v1', ratings: 'sp_ratings_v1', corrections: 'sp_corrections_v1',
    merchants: 'sp_merchants_v1', extra: 'sp_extra_lots_v1', claims: 'sp_claims_v1'
  };
  var TODAY = '2026-11-23';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var DISTRICT_CENTER = {
    '黄浦区': [31.2304, 121.4830], '徐汇区': [31.1900, 121.4400], '长宁区': [31.2150, 121.4000],
    '静安区': [31.2330, 121.4550], '普陀区': [31.2400, 121.3950], '虹口区': [31.2550, 121.4860],
    '杨浦区': [31.2900, 121.5150], '闵行区': [31.1100, 121.3800], '宝山区': [31.3500, 121.4300],
    '嘉定区': [31.3600, 121.2500], '浦东新区': [31.2200, 121.5500], '松江区': [31.0300, 121.2300],
    '青浦区': [31.1500, 121.1200], '奉贤区': [30.9200, 121.4800], '金山区': [30.7400, 121.3400]
  };
  var FLAGS = [
    { k: '全部', label: '全部权益' }, { k: 'free', label: '免费停车' },
    { k: 'points', label: '积分抵扣' }, { k: 'charging', label: '充电优惠' },
    { k: 'night', label: '夜间免费' }, { k: 'holiday', label: '工作日/节假日' },
    { k: 'pr', label: 'P+R 换乘' }
  ];
  var FLAG_LABEL = { free: '免费停车', points: '积分抵扣', charging: '充电优惠', night: '夜间免费', holiday: '节假日活动', pr: 'P+R换乘' };

  var state = {
    view: 'split', keyword: '', district: '全部', flag: '全部',
    near: null, radius: 3000, draft: null, detailId: null,
    ratingDraft: 0, merType: 'new', correctLotId: null, codeSent: false
  };
  var lots = [];
  var map = null, markerLayer = null, tileLayer = null, circle = null, centerMarker = null;
  var gcj = true, mapFailed = false, mapTries = 0, codeTimer = null;
  var MERCHANT_HTML = '';

  /* ---------------- data ---------------- */
  function initLots() {
    var extra = load(K.extra, []), claims = load(K.claims, {}),
        ratings = load(K.ratings, {}), reviews = load(K.reviews, {});
    lots = LOT_DATA.concat(PR_LOTS, extra).map(function (l) {
      var o = {};
      for (var k in l) o[k] = l[k];
      if (claims[l.id]) { o.verified = true; o.source = '商户认证'; o.merchant = true; }
      if (ratings[l.id]) { o.rating = ratings[l.id].rating; o.ratingCount = ratings[l.id].count; }
      o.reviews = (l.reviews || []).concat(reviews[l.id] || []);
      return o;
    });
  }

  function haversine(a, b, c, d) {
    var R = 6371000, rad = Math.PI / 180;
    var dLat = (c - a) * rad, dLng = (d - b) * rad;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a * rad) * Math.cos(c * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
  }
  function distOf(l) {
    return state.near ? haversine(l.lat, l.lng, state.near.lat, state.near.lng) : null;
  }
  function fmtDist(m) {
    if (m == null) return '';
    return m < 950 ? Math.round(m / 10) * 10 + 'm' : (m / 1000).toFixed(1) + 'km';
  }
  function radiusLabel(r) { return r < 1000 ? r + 'm' : (r / 1000) + 'km'; }

  function kwMatch(l, kw) {
    var alias = {
      'free': ['免费', '不收费', '免停'], 'points': ['积分', '抵扣', '兑换'],
      'charging': ['充电', '新能源', '快充', '特来电', '星星充电'], 'night': ['夜间', '晚上', '过夜'],
      'holiday': ['节假日', '周末', '工作日', '活动'], 'pr': ['p+r', '换乘', 'park and ride']
    };
    var hitFlag = false;
    for (var f in alias) {
      if ((l.flags || []).indexOf(f) > -1) {
        for (var i = 0; i < alias[f].length; i++) if (kw.indexOf(alias[f][i]) > -1) hitFlag = true;
      }
    }
    if (hitFlag) return true;
    var hay = [l.name, l.district, l.area, l.address, l.price, l.cap, (l.free || []).join(''),
      (l.points || []).join(''), (l.charge || []).join(''),
      (l.promos || []).map(function (p) { return p.when + p.text; }).join('')].join(' ').toLowerCase();
    return hay.indexOf(kw) > -1;
  }

  function getFiltered() {
    var kw = state.keyword.trim().toLowerCase();
    return lots.filter(function (l) {
      if (state.district !== '全部' && l.district !== state.district) return false;
      if (state.flag !== '全部' && (l.flags || []).indexOf(state.flag) === -1) return false;
      if (kw && !kwMatch(l, kw)) return false;
      if (state.near && distOf(l) > state.radius) return false;
      return true;
    }).map(function (l) { return { lot: l, dist: distOf(l) }; }).sort(function (a, b) {
      if (state.near) return a.dist - b.dist;
      var ra = a.lot.rating || 0, rb = b.lot.rating || 0;
      if (rb !== ra) return rb - ra;
      return (b.lot.ratingCount || 0) - (a.lot.ratingCount || 0);
    });
  }

  /* ---------------- render ---------------- */
  function badge(l) {
    if (l.source === '商户认证') return '<span class="badge mer">认证商户</span>';
    return l.verified ? '<span class="badge ok">已核实</span>' : '<span class="badge warn">待核实</span>';
  }
  function stars(r) {
    var full = Math.max(0, Math.min(5, Math.round(r || 0)));
    return '<span class="stars"><em>' + '★'.repeat(full) + '</em>' + '★'.repeat(5 - full) + '</span>';
  }
  function highlightOf(l) {
    if (l.free && l.free.length) return l.free[0];
    if (l.points && l.points.length) return l.points[0];
    if (l.charge && l.charge.length) return l.charge[0];
    if (l.promos && l.promos.length) return l.promos[0].text;
    return '';
  }
  function tagHtml(l) {
    var out = '';
    ['free', 'points', 'charging', 'night', 'holiday', 'pr'].forEach(function (f) {
      if ((l.flags || []).indexOf(f) > -1) out += '<span class="tag ' + f + '">' + FLAG_LABEL[f] + '</span>';
    });
    return out;
  }

  function renderChips() {
    var counts = {};
    lots.forEach(function (l) { counts[l.district] = (counts[l.district] || 0) + 1; });
    var districts = Object.keys(DISTRICT_CENTER).filter(function (d) { return counts[d]; });
    $('#districtChips').innerHTML = ['全部'].concat(districts).map(function (d) {
      var label = d === '全部' ? '全部区域' : d.replace('区', '');
      return '<button class="chip ' + (state.district === d ? 'active' : '') + '" data-district="' + d + '">' +
        label + '<span class="num">' + (d === '全部' ? lots.length : counts[d]) + '</span></button>';
    }).join('');
    var fc = {};
    lots.forEach(function (l) { (l.flags || []).forEach(function (f) { fc[f] = (fc[f] || 0) + 1; }); });
    $('#flagChips').innerHTML = FLAGS.map(function (f) {
      var n = f.k === '全部' ? lots.length : (fc[f.k] || 0);
      return '<button class="chip ' + (state.flag === f.k ? 'active' : '') + '" data-flag="' + f.k + '">' +
        f.label + '<span class="num">' + n + '</span></button>';
    }).join('');
  }

  function renderStats() {
    var ds = {};
    lots.forEach(function (l) { ds[l.district] = 1; });
    $('#statLots').textContent = lots.length;
    $('#statDistricts').textContent = Object.keys(ds).length;
    $('#statFree').textContent = lots.filter(function (l) { return (l.flags || []).indexOf('free') > -1; }).length;
  }

  function renderSummary(list) {
    if (state.near) {
      $('#summary').innerHTML = '距 ' + esc(state.near.name) + ' ' + radiusLabel(state.radius) +
        ' · <b>' + list.length + '</b> 个 · 按距离';
    } else {
      $('#summary').innerHTML = '<b>' + list.length + '</b> 个结果 · 按评分';
    }
  }

  function renderList(list) {
    var wrap = $('#listWrap');
    if (!list.length) {
      wrap.innerHTML = '<div class="empty"><svg class="ico"><use href="#i-search"/></svg>' +
        '<h3>没有找到匹配的停车场</h3><p>试试放宽区域或权益筛选，或清除附近搜索。</p></div>';
      return;
    }
    wrap.innerHTML = list.map(function (item) {
      var l = item.lot, hi = highlightOf(l);
      var rate = l.ratingCount > 0
        ? '<div class="rate">' + stars(l.rating) + '<b>' + (l.rating || 0).toFixed(1) + '</b><em>(' + l.ratingCount + ')</em></div>'
        : '<div class="no-rate">暂无评分 · 来打分</div>';
      return '<article class="lot-card" data-lot="' + l.id + '">' +
        '<div class="lot-head"><div class="lot-name">' + esc(l.name) + '</div>' + badge(l) + '</div>' +
        '<div class="lot-sub">' + esc(l.district) + '<span class="dot"></span>' +
          (l.area ? esc(l.area) + '<span class="dot"></span>' : '') + esc(l.address) + '</div>' +
        '<div class="lot-price"><b>' + esc(l.price || '以现场公示为准') + '</b>' +
          (l.cap ? '<span>' + esc(l.cap) + '</span>' : '') + '</div>' +
        (hi ? '<div class="hl"><b>权益</b> · ' + esc(hi) + '</div>' : '') +
        '<div class="tags">' + tagHtml(l) + '</div>' +
        '<div class="lot-foot">' + rate +
          (state.near ? '<div class="distance"><svg class="ico" style="width:12px;height:12px"><use href="#i-pin"/></svg>' + fmtDist(item.dist) + '</div>' : '') +
        '</div></article>';
    }).join('');
  }

  function pinColor(l) {
    if ((l.flags || []).indexOf('pr') > -1) return 'pr';
    if ((l.flags || []).indexOf('free') > -1) return 'free';
    if ((l.flags || []).indexOf('points') > -1) return 'points';
    if ((l.flags || []).indexOf('charging') > -1) return 'charging';
    return 'paid';
  }

  /* ---------------- map ---------------- */
  function wgs2gcj(lat, lng) {
    var a = 6378245.0, ee = 0.00669342162296594323;
    if (lat < 0.8293 || lat > 55.8271 || lng < 72.004 || lng > 137.8347) return [lat, lng];
    function tLat(x, y) {
      var r = -100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
      r += (20 * Math.sin(3 * x * Math.PI) + 20 * Math.sin(3 * y * Math.PI)) * 2 / 3;
      r += (20 * Math.sin(y * Math.PI) + 40 * Math.sin(y / 3 * Math.PI)) * 2 / 3;
      r += (160 * Math.sin(y / 12 * Math.PI) + 320 * Math.sin(y * Math.PI / 30)) * 2 / 3;
      return r;
    }
    function tLng(x, y) {
      var r = 300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
      r += (20 * Math.sin(6 * x * Math.PI) + 20 * Math.sin(2 * x * Math.PI)) * 2 / 3;
      r += (20 * Math.sin(x * Math.PI) + 40 * Math.sin(x / 3 * Math.PI)) * 2 / 3;
      r += (150 * Math.sin(x / 12 * Math.PI) + 300 * Math.sin(x / 30 * Math.PI)) * 2 / 3;
      return r;
    }
    var dLat = tLat(lng - 105, lat - 35), dLng = tLng(lng - 105, lat - 35);
    var radLat = lat / 180 * Math.PI, magic = Math.sin(radLat);
    var magic2 = 1 - ee * magic * magic, sqrtMagic = Math.sqrt(magic2);
    dLat = (dLat * 180) / ((a * (1 - ee)) / (magic2 * sqrtMagic) * Math.PI);
    dLng = (dLng * 180) / (a / sqrtMagic * Math.cos(radLat) * Math.PI);
    return [lat + dLat, lng + dLng];
  }
  function project(lat, lng, coord) {
    if (!gcj) return [lat, lng];           // 已降级到 OSM，坐标不再纠偏
    if (coord === 'gcj') return [lat, lng]; // ridingwind 来源已是 GCJ-02
    return wgs2gcj(lat, lng);
  }

  /* ---------------- 导航到第三方地图 App ---------------- */
  function toGcj(lat, lng, coord) {
    return coord === 'gcj' ? [lat, lng] : wgs2gcj(lat, lng);
  }
  function gcj2wgs(lat, lng) {
    var g = wgs2gcj(lat, lng);
    return [lat * 2 - g[0], lng * 2 - g[1]];
  }
  function gcj2bd(lat, lng) {
    var xpi = Math.PI * 3000 / 180;
    var z = Math.sqrt(lng * lng + lat * lat) + 0.00002 * Math.sin(lat * xpi);
    var t = Math.atan2(lat, lng) + 0.000003 * Math.cos(lng * xpi);
    return [z * Math.sin(t) + 0.006, z * Math.cos(t) + 0.0065];
  }
  function navLinks(l) {
    var g = toGcj(l.lat, l.lng, l.coord), bd = gcj2bd(g[0], g[1]), w = gcj2wgs(g[0], g[1]);
    var n = encodeURIComponent(l.name || '停车场');
    return {
      amap: 'https://uri.amap.com/navigation?to=' + g[1] + ',' + g[0] + ',' + n + '&mode=car&policy=1&src=shpark&coordinate=gaode&callnative=1',
      baidu: 'https://api.map.baidu.com/direction?destination=latlng:' + bd[0] + ',' + bd[1] + '%7Cname:' + n + '&mode=driving&coord_type=bd09ll&output=html&src=webapp.shpark',
      qq: 'https://apis.map.qq.com/uri/v1/routeplan?type=drive&to=' + n + '&tocoord=' + g[0] + ',' + g[1] + '&policy=0&referer=shpark',
      apple: 'https://maps.apple.com/?daddr=' + w[0] + ',' + w[1] + '&dirflg=d'
    };
  }
  function navRowHtml(l) {
    var u = navLinks(l);
    return '<div class="nav-row">' +
      '<a data-mapapp="amap" href="' + esc(u.amap) + '" target="_blank" rel="noopener"><span class="nav-ico">高</span>高德地图</a>' +
      '<a data-mapapp="baidu" href="' + esc(u.baidu) + '" target="_blank" rel="noopener"><span class="nav-ico">百</span>百度地图</a>' +
      '<a data-mapapp="qq" href="' + esc(u.qq) + '" target="_blank" rel="noopener"><span class="nav-ico">腾</span>腾讯地图</a>' +
      '<a data-mapapp="apple" href="' + esc(u.apple) + '" target="_blank" rel="noopener"><span class="nav-ico">果</span>苹果地图</a>' +
      '</div>';
  }

  function showMapFallback() {
    mapFailed = true;
    $('#mapFallback').classList.add('show');
    $('#mapNote').style.display = 'none';
    $$('.map-controls, .legend').forEach(function (el) { el.style.display = 'none'; });
  }

  function ensureMap() {
    if (map || mapFailed) return;
    if (typeof L === 'undefined') {
      mapTries++;
      if (mapTries > 18) { showMapFallback(); return; }
      setTimeout(ensureMap, 800);
      return;
    }
    initMap();
  }

  function initMap() {
    $('#mapFallback').classList.remove('show');
    map = L.map('map', { zoomControl: false, minZoom: 9, maxZoom: 18, attributionControl: true });
    tileLayer = amapLayer();
    tileLayer.addTo(map);
    markerLayer = L.layerGroup().addTo(map);
    map.setView([31.2304, 121.4737], 11);
    $('#mapNote').innerHTML = '上海全域 · 点击图钉查看详情';
    renderMap(getFiltered(), false);
    setTimeout(function () { if (map) map.invalidateSize(); }, 60);
  }

  function amapLayer() {
    var errs = 0;
    var layer = L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
      subdomains: '1234', maxZoom: 18, attribution: '底图 © 高德地图'
    });
    layer.on('tileerror', function () {
      errs++;
      if (errs > 4 && gcj) switchToOsm();
    });
    return layer;
  }

  function switchToOsm() {
    if (!map) return;
    gcj = false;
    if (tileLayer) map.removeLayer(tileLayer);
    tileLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18, attribution: '底图 © OpenStreetMap'
    }).addTo(map);
    renderMap(getFiltered(), false);
    toast('已切换到备用底图');
  }

  function popupHtml(l) {
    var rate = l.ratingCount > 0 ? (l.rating || 0).toFixed(1) + '分 · ' + l.ratingCount + '条' : '暂无评分';
    var u = navLinks(l), n = esc(l.name);
    return '<div class="pop"><div class="pop-name">' + esc(l.name) + '</div>' +
      '<div class="pop-price">' + esc(l.price || '以现场公示为准') + (l.cap ? ' · ' + esc(l.cap) : '') + '</div>' +
      '<div class="pop-meta">' + esc(l.district) + ' · ' + rate + '</div>' +
      '<div class="pop-nav"><a href="' + esc(u.amap) + '" target="_blank" rel="noopener">高德导航</a>' +
      '<a href="' + esc(u.baidu) + '" target="_blank" rel="noopener">百度导航</a>' +
      '<a href="' + esc(u.qq) + '" target="_blank" rel="noopener">腾讯导航</a></div>' +
      '<button class="pop-btn" onclick="window.__openLot(\'' + l.id + '\')">查看详情</button></div>';
  }

  function renderMap(list, fit) {
    if (!map) return;
    markerLayer.clearLayers();
    list.forEach(function (item) {
      var l = item.lot, p = project(l.lat, l.lng, l.coord), color = pinColor(l);
      var icon = L.divIcon({
        className: '', html: '<div class="pin ' + color + '"><span>' + (color === 'pr' ? 'R' : color === 'charging' ? 'E' : 'P') + '</span></div>',
        iconSize: [29, 29], iconAnchor: [14, 28], popupAnchor: [0, -26]
      });
      L.marker(p, { icon: icon }).bindPopup(popupHtml(l), { closeButton: false }).addTo(markerLayer);
    });
    if (state.near) {
      var c = project(state.near.lat, state.near.lng);
      if (circle) map.removeLayer(circle);
      circle = L.circle(c, { radius: state.radius, color: '#0e8f7e', weight: 1.5, fillColor: '#0e8f7e', fillOpacity: .09 }).addTo(map);
      if (centerMarker) map.removeLayer(centerMarker);
      centerMarker = L.marker(c, {
        icon: L.divIcon({ className: '', html: '<div class="center-pin"></div>', iconSize: [16, 16], iconAnchor: [8, 8] })
      }).addTo(map);
      if (fit) map.fitBounds(circle.getBounds(), { padding: [26, 26] });
    } else {
      if (circle) { map.removeLayer(circle); circle = null; }
      if (centerMarker) { map.removeLayer(centerMarker); centerMarker = null; }
      if (fit && list.length) {
        var pts = list.map(function (x) { return project(x.lot.lat, x.lot.lng, x.lot.coord); });
        map.fitBounds(L.latLngBounds(pts).pad(.12));
      }
    }
    $('#mapNote').innerHTML = '上海全域 · 命中 <b>' + list.length + '</b> 个停车场' +
      (state.near ? ' · 半径 ' + radiusLabel(state.radius) : '');
  }

  /* ---------------- sheets ---------------- */
  function openSheet(id) {
    $('#' + id).classList.add('open');
  }
  function closeSheet(el) {
    if (el) el.classList.remove('open');
    if (!$('.sheet-wrap.open')) document.body.style.overflow = '';
  }
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  /* ---------------- detail ---------------- */
  function metric(label, val, sub) {
    return '<div class="metric"><b>' + val + '</b><span>' + label + '</span></div>';
  }
  function promoWhenClass(w) {
    if (w.indexOf('周末') > -1 || w.indexOf('节假日') > -1) return 'holiday';
    if (w.indexOf('夜间') > -1) return 'night';
    if (w.indexOf('工作日') > -1) return 'weekend';
    return '';
  }
  function sourceHtml(l) {
    if (l.source_url) return '<a href="' + esc(l.source_url) + '" target="_blank" rel="noopener">' + esc(l.source_name || '查看来源') + '</a>';
    return esc(l.source || '公开资料整理');
  }
  function detailHTML(l) {
    var priceBig = /公示/.test(l.price || '')
      ? '<div class="big" style="font-size:16px;letter-spacing:0">' + esc(l.price) + '</div>'
      : '<div class="big">' + esc(l.price) + '</div>';
    var revs = (l.reviews || []).slice().sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
    var reviewsHtml = revs.length ? revs.map(function (r) {
      var initial = (r.user || '匿').replace(/\W/g, '').slice(0, 1) || '匿';
      return '<div class="review-item"><div class="review-top"><div class="avatar">' + esc(initial) + '</div>' +
        '<div class="review-user">' + esc(r.user || '匿名车主') + '</div>' +
        '<span class="review-rate">' + '★'.repeat(Math.max(0, Math.min(5, r.rating || 0))) + '</span>' +
        '<div class="review-date">' + esc(r.date || '') + '</div></div>' +
        '<div class="review-text">' + esc(r.text || '') + '</div></div>';
    }).join('') : '<div class="review-empty">还没有评价，欢迎写下第一条停车体验。</div>';

    var freeSec = (l.free && l.free.length)
      ? '<div class="sec"><div class="sec-h"><i></i>免费与减免</div><ul class="info-list">' +
        l.free.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' : '';
    var pointsSec = (l.points && l.points.length)
      ? '<div class="sec"><div class="sec-h"><i></i>会员积分兑换</div><ul class="info-list">' +
        l.points.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' : '';
    var chargeSec = (l.charge && l.charge.length)
      ? '<div class="sec"><div class="sec-h"><i></i>充电奖励<svg class="ico" style="width:13px;height:13px;color:#7a5af8"><use href="#i-bolt"/></svg></div><ul class="info-list">' +
        l.charge.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' : '';
    var promoSec = (l.promos && l.promos.length)
      ? '<div class="sec"><div class="sec-h"><i></i>活动日历</div>' + l.promos.map(function (p) {
        return '<div class="promo"><div class="promo-when ' + promoWhenClass(p.when) + '">' + esc(p.when) + '</div>' +
          '<div class="promo-text">' + esc(p.text) + '</div></div>';
      }).join('') + '</div>' : '';
    var infoRows = [];
    if (l.open_hours) infoRows.push('<li><b>营业时间</b>' + esc(l.open_hours) + '</li>');
    if (l.operator) infoRows.push('<li><b>运营方</b>' + esc(l.operator) + '</li>');
    if (l.contact) infoRows.push('<li><b>联系电话</b>' + esc(l.contact) + '</li>');
    var infoSec = infoRows.length ? '<div class="sec"><div class="sec-h"><i></i>基本信息</div><ul class="info-list">' + infoRows.join('') + '</ul></div>' : '';

    return '<div class="detail-title">' + esc(l.name) + ' ' + badge(l) + '</div>' +
      '<div class="detail-sub">' + esc(l.district) + ' · ' + esc(l.area || '') + ' · ' + esc(l.address) + '</div>' +
      '<div class="detail-metrics">' +
        metric('综合评分', l.ratingCount > 0 ? (l.rating || 0).toFixed(1) : '—') +
        metric('条评价', l.ratingCount || 0) +
        metric('情报更新', l.updated || '—') +
      '</div>' +
      '<div class="detail-actions">' +
        '<button class="act-ghost" data-correct><svg class="ico" style="width:14px;height:14px"><use href="#i-edit"/></svg>纠错</button>' +
        '<button class="act-primary" data-write><svg class="ico" style="width:14px;height:14px"><use href="#i-star"/></svg>写评价</button>' +
      '</div>' +
      '<div class="sec" style="margin-top:12px"><div class="sec-h"><i></i>用地图 App 导航 <span>' + esc(l.address || '') + '</span></div>' +
        navRowHtml(l) + '</div>' +
      '<div class="sec"><div class="sec-h"><i></i>收费标准</div><div class="price-box">' + priceBig +
        (l.cap ? '<ul><li>' + esc(l.cap) + '</li></ul>' : '') +
        (l.district === '长宁区' && /道路/.test(l.name) ? '<ul><li>上海停车App / 小程序缴费，按路段公示执行</li></ul>' : '') +
      '</div></div>' +
      infoSec + freeSec + pointsSec + chargeSec + promoSec +
      '<div class="sec"><div class="sec-h"><i></i>评分与评价 <span>' + (l.ratingCount || 0) + ' 条</span></div>' +
        '<div class="review-sum"><div class="score">' + (l.ratingCount > 0 ? (l.rating || 0).toFixed(1) : '—') +
          '<small> / 5</small></div><div>' + stars(l.rating) +
          '<div style="font-size:10px;color:#98a2b3;margin-top:2px">基于 ' + (l.ratingCount || 0) + ' 条评分</div></div></div>' +
        reviewsHtml +
        '<div class="write-review"><div class="star-input" id="starInput">' +
          [1, 2, 3, 4, 5].map(function (n) { return '<button data-star="' + n + '">★</button>'; }).join('') +
          '<span id="starLabel">点击星星打分</span></div>' +
          '<textarea id="reviewText" maxlength="120" placeholder="分享停车体验：免费时长、积分兑换、车位与进出场情况…"></textarea>' +
          '<button class="review-submit" id="submitReview">发布评价</button></div>' +
      '</div>' +
      '<div class="src-note">情报来源：' + sourceHtml(l) + ' · 更新于 ' + esc(l.updated || '—') +
        (l.source_note ? '<br>' + esc(l.source_note) : '') +
        '<br>价格为公开资料与用户共建整理，实际以现场公示为准；出行前建议再确认一次。</div>';
  }

  function openDetail(id) {
    var l = null;
    for (var i = 0; i < lots.length; i++) if (lots[i].id === id) l = lots[i];
    if (!l) return;
    state.detailId = id;
    state.ratingDraft = 0;
    $('#detailHead').textContent = l.name;
    var body = $('#detailBody');
    body.innerHTML = detailHTML(l);
    body.scrollTop = 0;
    bindDetail(l, body);
    openSheet('sheetDetail');
  }

  function bindDetail(l, body) {
    $$('[data-star]', body).forEach(function (b) {
      b.addEventListener('click', function () {
        state.ratingDraft = +b.dataset.star;
        $$('[data-star]', body).forEach(function (x) {
          x.classList.toggle('on', +x.dataset.star <= state.ratingDraft);
        });
        $('#starLabel', body).textContent = ['很差', '一般', '还行', '满意', '非常满意'][state.ratingDraft - 1];
      });
    });
    var submit = $('#submitReview', body);
    if (submit) submit.addEventListener('click', function () {
      var r = state.ratingDraft;
      if (!r) { toast('请先点击星星打分'); return; }
      var text = $('#reviewText', body).value.trim();
      var rev = { user: '匿名车主', date: TODAY, rating: r, text: text || '仅打分，未填写文字' };
      var rs = load(K.reviews, {});
      rs[l.id] = rs[l.id] || [];
      rs[l.id].unshift(rev);
      save(K.reviews, rs);
      var ratings = load(K.ratings, {});
      var prev = ratings[l.id] || { rating: l.rating || 0, count: l.ratingCount || 0 };
      var count = (prev.count || 0) + 1;
      var rating = count <= 1 ? r : ((prev.rating * prev.count) + r) / count;
      ratings[l.id] = { rating: Math.round(rating * 10) / 10, count: count };
      save(K.ratings, ratings);
      l.rating = ratings[l.id].rating;
      l.ratingCount = count;
      l.reviews.unshift(rev);
      toast('评价已发布，感谢分享');
      var st = body.scrollTop;
      body.innerHTML = detailHTML(l);
      bindDetail(l, body);
      body.scrollTop = st;
      renderAll();
    });
    var correctBtn = $('[data-correct]', body);
    if (correctBtn) correctBtn.addEventListener('click', function () { openCorrect(l.id); });
    var writeBtn = $('[data-write]', body);
    if (writeBtn) writeBtn.addEventListener('click', function () {
      var ta = $('#reviewText', body);
      if (ta) { ta.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(function () { ta.focus(); }, 350); }
    });
  }

  /* ---------------- corrections ---------------- */
  function openCorrect(id) {
    state.correctLotId = id || null;
    var l = id ? lots.filter(function (x) { return x.id === id; })[0] : null;
    $('#correctTarget').innerHTML = l
      ? '正在纠错：<b>' + esc(l.name) + '</b>（' + esc(l.district) + '）'
      : '请补充要纠错的门店信息';
    $('#correctText').value = '';
    $('#correctPhone').value = '';
    openSheet('sheetCorrect');
  }
  function submitCorrection() {
    var text = $('#correctText').value.trim();
    if (text.length < 4) { toast('请填写至少 4 个字的说明'); return; }
    var phone = $('#correctPhone').value.trim();
    if (phone && !/^1\d{10}$/.test(phone)) { toast('手机号格式不正确'); return; }
    if (!$('#correctAgree').checked) { toast('请勾选确认信息真实'); return; }
    var typeEl = $('input[name="ctype"]:checked');
    var l = state.correctLotId ? lots.filter(function (x) { return x.id === state.correctLotId; })[0] : null;
    var list = load(K.corrections, []);
    list.unshift({
      lotId: state.correctLotId || '', lotName: l ? l.name : '通用', type: typeEl ? typeEl.value : '其他',
      text: text, phone: phone, ts: Date.now(), status: '待审核'
    });
    save(K.corrections, list);
    closeSheet($('#sheetCorrect'));
    toast('纠错已提交，审核后将更新情报');
  }

  /* ---------------- near search ---------------- */
  function setDraft(lat, lng, name) {
    state.draft = { lat: lat, lng: lng, name: name };
    $('#nearHint').innerHTML = '已选择 <b>' + esc(name) + '</b> · 半径 ' + radiusLabel(state.radius) +
      '，点击下方按钮查看结果。';
    $$('.landmark').forEach(function (b) { b.classList.toggle('sel', b.dataset.name === name); });
  }
  function renderLandmarks() {
    $('#landmarkGrid').innerHTML = LANDMARKS.map(function (x) {
      return '<button class="landmark" data-name="' + esc(x.name) + '" data-lat="' + x.lat + '" data-lng="' + x.lng + '">' + esc(x.name) + '</button>';
    }).join('');
  }
  function nearSuggest(q) {
    var term = q.trim().toLowerCase();
    var box = $('#nearSuggest');
    if (!term) { box.classList.remove('show'); return; }
    var res = [];
    LANDMARKS.forEach(function (x) { if (x.name.toLowerCase().indexOf(term) > -1) res.push({ name: x.name, lat: x.lat, lng: x.lng, type: '地标' }); });
    lots.forEach(function (l) {
      if (res.length > 7) return;
      if (l.name.toLowerCase().indexOf(term) > -1 || l.address.toLowerCase().indexOf(term) > -1) {
        res.push({ name: l.name, lat: l.lat, lng: l.lng, type: l.district + ' · 停车场' });
      }
    });
    if (!res.length) res.push({ name: '未找到“' + q + '”', none: true });
    box.innerHTML = res.slice(0, 7).map(function (x) {
      return x.none ? '<div class="none">未找到该地点，试试热门地标或使用当前位置</div>'
        : '<button data-name="' + esc(x.name) + '" data-lat="' + x.lat + '" data-lng="' + x.lng + '"><b>' + esc(x.name) + '</b><span>' + esc(x.type) + '</span></button>';
    }).join('');
    box.classList.add('show');
  }
  function useGeo(auto) {
    if (!navigator.geolocation) { toast('当前浏览器不支持定位'); return; }
    toast('正在获取当前位置…');
    navigator.geolocation.getCurrentPosition(function (pos) {
      setDraft(pos.coords.latitude, pos.coords.longitude, '我的位置');
      toast('已获取当前位置');
      if (auto) applyNear();
    }, function (err) {
      toast('定位失败：' + (err.code === 1 ? '请允许定位权限' : '请稍后重试'));
    }, { timeout: 12000, maximumAge: 60000 });
  }
  function applyNear() {
    if (!state.draft) { toast('请先选择地标、停车场或使用当前位置'); return; }
    state.near = { lat: state.draft.lat, lng: state.draft.lng, name: state.draft.name };
    closeSheet($('#sheetNear'));
    updateNearBanner();
    renderAll({ fit: true });
    toast('已按距离排序，半径 ' + radiusLabel(state.radius));
  }
  function updateNearBanner() {
    var banner = $('#nearBanner');
    if (state.near) {
      banner.classList.add('show');
      $('#nearText').innerHTML = '以 <b>' + esc(state.near.name) + '</b> 为中心 · ' + radiusLabel(state.radius) + ' 内';
    } else {
      banner.classList.remove('show');
    }
  }

  /* ---------------- merchant ---------------- */
  function fillMerchantSelects() {
    var ds = $('#mDistrict'), cs = $('#claimSelect');
    if (ds) ds.innerHTML = Object.keys(DISTRICT_CENTER).map(function (d) { return '<option>' + d + '</option>'; }).join('');
    if (cs) cs.innerHTML = lots.slice().sort(function (a, b) { return a.name.localeCompare(b.name, 'zh'); })
      .map(function (l) { return '<option value="' + l.id + '">' + esc(l.name) + '（' + esc(l.district) + '）</option>'; }).join('');
  }
  function openMerchant() {
    state.merType = 'new';
    $$('#merType button').forEach(function (b) { b.classList.toggle('active', b.dataset.mt === 'new'); });
    $('#claimField').style.display = 'none';
    $('#newFields').style.display = 'block';
    $('#merchantBody').innerHTML = MERCHANT_HTML;
    fillMerchantSelects();
    state.codeSent = false;
    openSheet('sheetMerchant');
  }
  function sendCode() {
    var phone = $('#mPhone').value.trim();
    if (!/^1\d{10}$/.test(phone)) { toast('请先填写正确的 11 位手机号'); return; }
    state.codeSent = true;
    var btn = $('#sendCode'), n = 60;
    btn.disabled = true;
    btn.textContent = n + 's 后重发';
    clearInterval(codeTimer);
    codeTimer = setInterval(function () {
      n--;
      if (n <= 0) { clearInterval(codeTimer); btn.disabled = false; btn.textContent = '重新获取'; }
      else btn.textContent = n + 's 后重发';
    }, 1000);
    toast('验证码已发送（演示码 246810）');
  }
  function submitMerchant() {
    var type = state.merType;
    var contact = $('#mContact').value.trim();
    var phone = $('#mPhone').value.trim();
    var license = $('#mLicense').value.trim();
    var code = $('#mCode').value.trim();
    if (!contact) { toast('请填写联系人'); return; }
    if (!/^1\d{10}$/.test(phone)) { toast('请填写正确的 11 位手机号'); return; }
    if (license.length < 8) { toast('请填写完整的营业执照 / 统一社会信用代码'); return; }
    if (!state.codeSent) { toast('请先获取短信验证码'); return; }
    if (code !== '246810') { toast('验证码不正确（演示码 246810）'); return; }
    if (!$('#mAgree').checked) { toast('请勾选信息真实承诺'); return; }

    var codeNo = 'SH-P-' + String(Date.now()).slice(-6);
    var merchants = load(K.merchants, []);
    var record = { code: codeNo, type: type, contact: contact, phone: phone, licenseTail: license.slice(-4), ts: Date.now(), status: '已认证' };

    if (type === 'claim') {
      var id = $('#claimSelect').value;
      var l = lots.filter(function (x) { return x.id === id; })[0];
      if (!l) { toast('请选择要认领的门店'); return; }
      l.verified = true; l.source = '商户认证'; l.updated = TODAY;
      var claims = load(K.claims, {});
      claims[id] = { code: codeNo, ts: Date.now() };
      save(K.claims, claims);
      record.lotId = id; record.lotName = l.name;
      merchants.unshift(record);
      save(K.merchants, merchants);
      closeSheet($('#sheetMerchant'));
      $('#merchantBody').innerHTML = MERCHANT_HTML;
      renderAll();
      openDetail(id);
      toast('认领成功 · 编号 ' + codeNo + '，已加「认证商户」标识');
      return;
    }

    var name = $('#mName').value.trim();
    var address = $('#mAddress').value.trim();
    if (!name) { toast('请填写门店名称'); return; }
    if (!address) { toast('请填写详细地址'); return; }
    var flags = $$('#merFlags input:checked').map(function (x) { return x.value; });
    var free = splitLines($('#mFree').value), points = splitLines($('#mPoints').value),
        charge = splitLines($('#mCharge').value), promo = $('#mPromo').value.trim();
    var district = $('#mDistrict').value;
    var base = DISTRICT_CENTER[district] || [31.23, 121.47];
    var newLot = {
      id: 'm' + Date.now(), name: name, district: district, area: $('#mArea').value.trim() || '商户登记',
      address: address, lat: base[0] + (Math.random() - .5) * .02, lng: base[1] + (Math.random() - .5) * .025,
      price: $('#mPrice').value.trim() || '以现场公示为准', cap: $('#mCap').value.trim(),
      free: free, points: points, charge: charge,
      promos: promo ? [{ when: '活动', text: promo }] : [],
      flags: flags, rating: 0, ratingCount: 0, reviews: [],
      source: '商户认证', updated: TODAY, verified: true, merchant: true
    };
    lots.push(newLot);
    var extra = load(K.extra, []);
    extra.push(newLot);
    save(K.extra, extra);
    record.lotId = newLot.id; record.lotName = newLot.name;
    merchants.unshift(record);
    save(K.merchants, merchants);

    closeSheet($('#sheetMerchant'));
    $('#merchantBody').innerHTML = MERCHANT_HTML;
    state.district = '全部'; state.flag = '全部'; state.keyword = ''; $('#keyword').value = '';
    $('#clearKw').classList.remove('show');
    state.near = null; updateNearBanner();
    renderChips(); renderStats(); renderAll();
    openDetail(newLot.id);
    toast('登记成功 · 编号 ' + codeNo + '，门店已上线');
  }
  function splitLines(t) {
    return String(t || '').split(/[\n；;]/).map(function (s) { return s.trim(); }).filter(Boolean);
  }

  /* ---------------- about ---------------- */
  function openAbout() {
    var cor = load(K.corrections, []), mer = load(K.merchants, []);
    var corHtml = cor.length ? cor.slice(0, 5).map(function (c) {
      return '<div class="contrib"><b>' + esc(c.lotName) + ' · ' + esc(c.type) + '</b><span>待审核</span></div>';
    }).join('') : '<div class="hint">暂无纠错记录</div>';
    var merHtml = mer.length ? mer.slice(0, 5).map(function (m) {
      return '<div class="contrib"><b>' + esc(m.lotName || '门店') + ' · ' + esc(m.code) + '</b><span class="ok">已认证</span></div>';
    }).join('') : '<div class="hint">暂无商户登记</div>';
    $('#aboutBody').innerHTML =
      '<div class="about-hero"><h3>上海停车情报站</h3><p>把散落在商场公告、会员小程序和车主经验里的停车权益，整理成一张可搜索、可纠错、可共建的地图。</p>' +
      '<div class="about-stat"><div><b>' + lots.length + '</b><span>停车场</span></div><div><b>' +
      lots.filter(function (l) { return l.ratingCount > 0; }).length + '</b><span>已有评分</span></div><div><b>' +
      lots.filter(function (l) { return l.source === '商户认证'; }).length + '</b><span>认证商户</span></div></div></div>' +
      '<div class="about-list"><h4>情报内容</h4>' +
      '覆盖免费时长、计时收费与封顶价、商场积分兑换、消费免停、充电免停 / 减免、夜间与节假日·工作日活动的停车场，共 ' + lots.length + ' 处，含 P+R 换乘停车库。' +
      '<h4>数据来源（公开资料）</h4>' +
      '<a href="https://parking.ridingwind.cn/" target="_blank" rel="noopener">parking.ridingwind.cn · 上海停车情报（同步主源，160 条含来源链接与可信度备注）</a><br>' +
      '<a href="http://sh.bendibao.com/youhui/2026114/310215.shtm" target="_blank" rel="noopener">上海本地宝 · 2026 年长宁停车券领券指南（2026-11-04）</a><br>' +
      '<a href="http://www.sh-henderson-metropolitan.com/event/tingchefuwu" target="_blank" rel="noopener">恒基名人购物中心 · 停车服务规则（2026-11 核对）</a><br>' +
      '<a href="https://m.weibo.cn/detail/5345170375578384" target="_blank" rel="noopener">上海五角场万达广场 · 停车积分新规（官方微博）</a><br>' +
      '<a href="https://sh.bendibao.com/traffic/2026811/308339.shtm" target="_blank" rel="noopener">上海本地宝 · 闵行区商场停车收费（2026-08）</a><br>' +
      '<a href="http://m.sh.bendibao.com/news/308330.html" target="_blank" rel="noopener">上海本地宝 · 杨浦区商场停车收费（2026-08）</a><br>' +
      '<a href="http://m.sh.bendibao.com/news/308097.html" target="_blank" rel="noopener">上海本地宝 · 徐汇区商场停车收费（2026-07）</a><br>' +
      '<a href="https://m.sh.bendibao.com/news/308054.html" target="_blank" rel="noopener">上海黄浦 · 黄浦区商场免费停车攻略（2026-07）</a><br>' +
      '<a href="https://m.sh.bendibao.com/news/308391.html" target="_blank" rel="noopener">上海市交通委 · P+R 停车场收费标准（2026-08）</a><br>' +
      '<a href="https://m.sh.bendibao.com/news/308333.html" target="_blank" rel="noopener">上海本地宝 · 长宁区智慧道路停车场收费</a><br>' +
      '<a href="https://www.jingan.gov.cn/rmtzx/003001/20260623/51b18f36-b8b2-4ed4-bbc4-0c61526e3803.html" target="_blank" rel="noopener">静安区人民政府 · 苏河湾夜间免费停车（2026-06）</a><br>' +
      '<a href="https://m.thepaper.cn/newsDetail_forward_34038278" target="_blank" rel="noopener">澎湃新闻 · 虹口公共充电场所停车优惠地图</a><br>' +
      '<a href="https://sh.thebicestercollection.cn/your-visit" target="_blank" rel="noopener">比斯特上海 · 停车与充电优惠</a>' +
      '<h4>免责与共建</h4>本页为 H5 原型：评分、部分评价为演示数据，价格为公开资料与用户共建整理，可能滞后或与现场不一致，<b>一律以停车场现场公示及会员小程序为准</b>。发现价格变动、优惠过期或地址有误，请在详情页「纠错」提交。' +
      '<h4>我的贡献（仅保存在本机）</h4>' + corHtml +
      '<h4 style="margin-top:12px">我的商户登记</h4>' + merHtml +
      '<button class="clear-data" id="clearData">清空本机评价 / 纠错 / 商户登记数据</button></div>';
    $('#clearData').addEventListener('click', function () {
      Object.keys(K).forEach(function (k) { try { localStorage.removeItem(K[k]); } catch (e) {} });
      location.reload();
    });
    openSheet('sheetAbout');
  }

  /* ---------------- render all ---------------- */
  function renderAll(opts) {
    opts = opts || {};
    var list = getFiltered();
    renderSummary(list);
    renderList(list);
    if (state.view !== 'list') renderMap(list, !!opts.fit);
    if (opts.fit && state.view !== 'list' && map) map.invalidateSize();
  }

  function setView(v) {
    state.view = v;
    var c = $('#content');
    if (c) c.className = 'content mode-' + v;
    $$('.tab').forEach(function (b) { b.classList.toggle('active', b.dataset.view === v); });
    if (v !== 'list') {
      ensureMap();
      setTimeout(function () { if (map) { map.invalidateSize(); renderMap(getFiltered(), !!state.near); } }, 80);
    }
    renderAll();
  }

  /* ---------------- events ---------------- */
  function bindEvents() {
    var kw = $('#keyword'), timer = null;
    kw.addEventListener('input', function () {
      $('#clearKw').classList.toggle('show', !!kw.value);
      clearTimeout(timer);
      timer = setTimeout(function () { state.keyword = kw.value; renderAll(); }, 220);
    });
    $('#clearKw').addEventListener('click', function () {
      kw.value = ''; state.keyword = ''; $('#clearKw').classList.remove('show'); renderAll(); kw.focus();
    });

    $$('.tab').forEach(function (b) {
      b.addEventListener('click', function () { setView(b.dataset.view); });
    });

    document.addEventListener('click', function (e) {
      var d = e.target.closest('[data-district]');
      if (d) { state.district = d.dataset.district; renderChips(); renderAll({ fit: true }); return; }
      var f = e.target.closest('[data-flag]');
      if (f) { state.flag = f.dataset.flag; renderChips(); renderAll({ fit: true }); return; }
      var card = e.target.closest('[data-lot]');
      if (card) { openDetail(card.dataset.lot); return; }
      var close = e.target.closest('[data-close]');
      if (close) { closeSheet(close.closest('.sheet-wrap')); return; }
      var lm = e.target.closest('.landmark');
      if (lm) { setDraft(+lm.dataset.lat, +lm.dataset.lng, lm.dataset.name); return; }
      var sug = e.target.closest('#nearSuggest button');
      if (sug) { setDraft(+sug.dataset.lat, +sug.dataset.lng, sug.dataset.name); $('#nearSuggest').classList.remove('show'); return; }
      var rt = e.target.closest('#radiusRow button');
      if (rt) {
        state.radius = +rt.dataset.r;
        $$('#radiusRow button').forEach(function (x) { x.classList.toggle('active', x === rt); });
        $('#nearHint').innerHTML = (state.draft ? '已选择 <b>' + esc(state.draft.name) + '</b> · ' : '') +
          '半径 ' + radiusLabel(state.radius) + '，点击下方按钮查看结果。';
        if (state.near) { updateNearBanner(); renderAll({ fit: true }); }
        return;
      }
      var mt = e.target.closest('#merType button');
      if (mt) {
        state.merType = mt.dataset.mt;
        $$('#merType button').forEach(function (x) { x.classList.toggle('active', x === mt); });
        $('#claimField').style.display = state.merType === 'claim' ? 'block' : 'none';
        $('#newFields').style.display = state.merType === 'claim' ? 'none' : 'block';
        return;
      }
      if (e.target.closest('#sendCode')) { sendCode(); return; }
      if (e.target.closest('#submitMerchant')) { submitMerchant(); return; }
      if (e.target.closest('#submitCorrect')) { submitCorrection(); return; }
      if (e.target.closest('#submitReview')) { return; }
    });

    $('#btnNear').addEventListener('click', function () {
      $('#nearInput').value = '';
      $('#nearSuggest').classList.remove('show');
      state.draft = state.near ? { lat: state.near.lat, lng: state.near.lng, name: state.near.name } : null;
      $('#nearHint').innerHTML = state.draft
        ? '当前中心：<b>' + esc(state.draft.name) + '</b> · 半径 ' + radiusLabel(state.radius)
        : '未选择中心点，选择后将按直线距离筛选并排序。';
      $$('#radiusRow button').forEach(function (x) { x.classList.toggle('active', +x.dataset.r === state.radius); });
      $$('.landmark').forEach(function (b) { b.classList.toggle('sel', state.draft && b.dataset.name === state.draft.name); });
      openSheet('sheetNear');
    });
    $('#nearInput').addEventListener('input', function (e) { nearSuggest(e.target.value); });
    $('#nearInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var b = $('#nearSuggest button'); if (b) b.click(); }
    });
    $('#btnGeo').addEventListener('click', function () { useGeo(false); });
    $('#applyNear').addEventListener('click', applyNear);
    $('#clearNear').addEventListener('click', function () {
      state.near = null; state.draft = null; updateNearBanner(); renderAll({ fit: true }); toast('已清除附近筛选');
    });
    $('#btnLocate').addEventListener('click', function () { useGeo(true); });
    $('#zoomIn').addEventListener('click', function () { if (map) map.zoomIn(); });
    $('#zoomOut').addEventListener('click', function () { if (map) map.zoomOut(); });
    $('#gotoList').addEventListener('click', function () { setView('list'); });
    $('#btnMerchant').addEventListener('click', openMerchant);
    $('#btnAbout').addEventListener('click', openAbout);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && $('.sheet-wrap.open')) closeSheet($('.sheet-wrap.open'));
    });
  }

  /* ---------------- init ---------------- */
  window.__openLot = openDetail;
  initLots();
  MERCHANT_HTML = $('#merchantBody').innerHTML;
  renderChips();
  renderStats();
  renderLandmarks();
  fillMerchantSelects();
  bindEvents();
  setView('split');
})();
