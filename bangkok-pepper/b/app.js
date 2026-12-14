/* 案B 路線図 — すべて window.BP から描く。ハッシュルーティング #/... */
(function () {
  'use strict';
  var BP = window.BP;
  var app = document.getElementById('app');
  if (!BP) { app.innerHTML = '<p class="wrap">データを読み込めませんでした。</p>'; return; }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ic(id, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var STATIONS = BP.stations.slice().sort(function (a, b) { return a.order - b.order; });
  var stBy = {}; STATIONS.forEach(function (s) { stBy[s.slug] = s; });
  var storeBy = {}; BP.stores.forEach(function (s) { storeBy[s.slug] = s; });
  var typeBy = {}; BP.types.forEach(function (t) { typeBy[t.id] = t; });
  var named = BP.stylists.filter(function (p) { return !p.placeholder; });
  var empties = BP.stylists.filter(function (p) { return p.placeholder; });
  var namedByStore = {}; named.forEach(function (p) { (namedByStore[p.storeSlug] = namedByStore[p.storeSlug] || []).push(p); });
  var LANG = { '日本語': 'JP', 'English': 'EN', 'ไทย': 'TH' };
  var LANG_LABEL = { '日本語': '日本語', 'English': '英語', 'ไทย': 'タイ語' };

  function storesAt(slug) { return BP.stores.filter(function (s) { return s.stations.indexOf(slug) >= 0; }); }
  function stylistStations(p) { var s = storeBy[p.storeSlug]; return s ? s.stations : []; }
  function listedFirst(a, b) { return (b.listed ? 1 : 0) - (a.listed ? 1 : 0); }
  function stno(slug, sm) { var s = stBy[slug]; return '<span class="stno' + (sm ? ' sm' : '') + '">' + (s ? pad(s.order) : '--') + '</span>'; }
  function stName(slug) { return stBy[slug] ? stBy[slug].ja : slug; }
  function picto(sym, label) { return '<span class="picto">' + ic(sym) + '<small>' + esc(label || '写真準備中') + '</small></span>'; }
  function img(src, alt, sym) { return src ? '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async">' : picto(sym || 'i-salon'); }
  function badge(store) { var t = typeBy[store.type]; return t ? '<span class="badge"><i>' + t.id + '</i>' + esc(t.name) + '</span>' : ''; }
  function staffCount(store) { var n = (namedByStore[store.slug] || []).length; return n ? 'スタイリスト ' + n + '人' : 'スタイリスト 準備中'; }
  function langs(list) {
    return '<span class="langs" aria-label="話せる言葉">' + ['日本語', 'English', 'ไทย'].map(function (l) {
      var on = list.indexOf(l) >= 0;
      return '<span class="lg ' + (on ? 'on' : 'off') + '" title="' + LANG_LABEL[l] + (on ? '' : '（なし）') + '">' + LANG[l] + '</span>';
    }).join('') + '</span>';
  }
  function bookLink(store) {
    if (store.line) return { href: store.line, label: 'LINE で予約する', sym: 'i-chat', note: '店の LINE が開きます' };
    if (store.tel) return { href: 'tel:' + store.tel.replace(/[^0-9+]/g, ''), label: '電話で予約する', sym: 'i-tel', note: store.tel };
    if (store.bbUrl) return { href: store.bbUrl, label: '掲載ページで連絡先を見る', sym: 'i-web', note: '' };
    return null;
  }
  function hpLink(store) {
    if (store.sampleHp) return { href: store.sampleHp, kind: '8 つの型で作った HP（見本）' };
    if (store.web) return { href: store.web, kind: '店の公式サイト（型の HP は準備中）' };
    if (store.bbUrl) return { href: store.bbUrl, kind: 'Beauty Bangkok の掲載ページ（型の HP は準備中）' };
    return null;
  }
  function parseQ(q) { var o = {}; (q || '').split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); o[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); }); return o; }
  function toQ(o) { var a = []; Object.keys(o).forEach(function (k) { if (o[k]) a.push(encodeURIComponent(k) + '=' + encodeURIComponent(o[k])); }); return a.length ? '?' + a.join('&') : ''; }
  function getFav() { try { return localStorage.getItem('bp-b-fav') || ''; } catch (e) { return ''; } }
  function setFav(v) { try { if (v) localStorage.setItem('bp-b-fav', v); else localStorage.removeItem('bp-b-fav'); } catch (e) {} }

  /* ---------- route map (SVG) ---------- */
  // 主線（BTS スクンビット線）は order 1–8 を 1 本に。シーロムはサイアムからの BTS 支線と MRT の合流、ルンピニは MRT（アソーク＝スクンビット駅から）。
  var MAIN_Y = 92, LOW_Y = 250;
  function pos(slug) {
    var s = stBy[slug];
    if (!s) return null;
    if (slug === 'silom') return { x: posMain('siam').x, y: LOW_Y, low: true };
    if (slug === 'lumpini') return { x: posMain('asoke').x, y: LOW_Y, low: true };
    return posMain(slug);
  }
  function posMain(slug) { var s = stBy[slug]; return { x: 80 + (s.order - 1) * 114, y: MAIN_Y, low: false }; }
  function mainStations() { return STATIONS.filter(function (s) { return s.slug !== 'silom' && s.slug !== 'lumpini'; }); }
  function linesSvg(w) {
    var m = mainStations(), a = posMain(m[0].slug), b = posMain(m[m.length - 1].slug);
    var siam = posMain('siam'), asoke = posMain('asoke'), sil = pos('silom'), lum = pos('lumpini');
    return '<g fill="none" stroke="#14213d" stroke-linecap="round">' +
      '<path d="M' + (a.x - 50) + ' ' + a.y + 'H' + (b.x + 50) + '" stroke-width="' + w + '"/>' +
      '<path d="M' + siam.x + ' ' + siam.y + 'V' + sil.y + '" stroke-width="' + w + '"/>' +
      '<path d="M' + asoke.x + ' ' + asoke.y + 'V' + lum.y + 'H' + sil.x + '" stroke-width="' + Math.max(3, w * 0.55) + '" stroke-dasharray="' + (w * 1.4) + ' ' + (w * 1.1) + '"/>' +
      '</g>' +
      '<path d="M' + (b.x + 50) + ' ' + (a.y - 14) + 'l18 14-18 14z" fill="#14213d"/>';
  }
  function routeMap() {
    var fav = getFav();
    var out = '<svg class="route" viewBox="0 0 960 360" role="img" aria-label="BTS・MRT の路線図。駅をタップするとその駅の店とスタイリストを表示">';
    out += linesSvg(10);
    STATIONS.forEach(function (s) {
      var p = pos(s.slug), n = storesAt(s.slug).length, isFav = fav === s.slug;
      var labY = p.low ? p.y + 42 : p.y + 44;
      var pillY = p.low ? p.y + 84 : p.y - 66;
      var pillTxt = n + '店';
      out += '<g class="st" tabindex="0" role="link" data-go="#/area/' + s.slug + '" aria-label="' + esc(s.ja) + ' ' + n + '店">';
      out += '<rect x="' + (p.x - 56) + '" y="' + (p.low ? p.y - 30 : p.y - 80) + '" width="112" height="' + (p.low ? 150 : 150) + '" fill="transparent"/>';
      if (isFav) out += '<circle cx="' + p.x + '" cy="' + p.y + '" r="30" fill="#f2b705" opacity=".35"/>';
      out += '<circle class="dot" cx="' + p.x + '" cy="' + p.y + '" r="' + (isFav ? 19 : 15) + '" fill="' + (n ? '#f2b705' : '#fff') + '" stroke="#14213d" stroke-width="5"/>';
      out += '<text x="' + p.x + '" y="' + (p.y + 5) + '" text-anchor="middle" font-size="13" font-weight="900" fill="#14213d">' + pad(s.order) + '</text>';
      out += '<text x="' + p.x + '" y="' + labY + '" text-anchor="middle" font-size="22" font-weight="900" fill="#14213d" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">' + esc(s.ja) + '</text>';
      out += '<text x="' + p.x + '" y="' + (labY + 19) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#4a5675" stroke="#fff" stroke-width="6" paint-order="stroke">' + esc(s.en) + (s.line !== 'BTS' ? ' · ' + esc(s.line) : '') + '</text>';
      var pw = 18 + String(pillTxt).length * 13;
      out += '<rect x="' + (p.x - pw / 2) + '" y="' + (pillY - 18) + '" width="' + pw + '" height="30" rx="15" fill="' + (n ? '#14213d' : '#fff') + '" stroke="' + (n ? '#14213d' : '#c3c8d3') + '" stroke-width="2"/>';
      out += '<text x="' + p.x + '" y="' + (pillY + 3) + '" text-anchor="middle" font-size="16" font-weight="900" fill="' + (n ? '#fff' : '#8a93a8') + '">' + pillTxt + '</text>';
      if (isFav) {
        var fy = p.low ? pillY + 30 : pillY - 30;
        out += '<text x="' + p.x + '" y="' + fy + '" text-anchor="middle" font-size="14" font-weight="900" fill="#14213d" stroke="#f2b705" stroke-width="10" paint-order="stroke" stroke-linejoin="round">いつもの駅</text>';
      }
      out += '</g>';
    });
    out += '<text x="' + (posMain('siam').x + 14) + '" y="' + (LOW_Y - 70) + '" font-size="12" font-weight="700" fill="#4a5675">BTS シーロム線</text>';
    out += '<text x="' + (posMain('asoke').x + 14) + '" y="' + (LOW_Y - 70) + '" font-size="12" font-weight="700" fill="#4a5675">MRT</text>';
    return out + '</svg>';
  }
  function miniMap(slugs, label) {
    slugs = slugs || [];
    var out = '<svg class="mini" viewBox="0 10 960 330" role="img" aria-label="' + esc(slugs.map(stName).join('・')) + ' の位置">';
    out += linesSvg(8);
    STATIONS.forEach(function (s) {
      var p = pos(s.slug), on = slugs.indexOf(s.slug) >= 0;
      if (on) out += '<circle cx="' + p.x + '" cy="' + p.y + '" r="34" fill="#f2b705" opacity=".35"/>';
      out += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + (on ? 22 : 11) + '" fill="' + (on ? '#f2b705' : '#fff') + '" stroke="#14213d" stroke-width="' + (on ? 6 : 5) + '"/>';
    });
    slugs.forEach(function (sl, i) {
      var p = pos(sl), s = stBy[sl]; if (!p) return;
      var y = p.low ? p.y + 70 : p.y - 40 - (i % 2) * 0;
      var x = Math.min(Math.max(p.x, 110), 850);
      out += '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="40" font-weight="900" fill="#14213d" stroke="#fff" stroke-width="10" paint-order="stroke" stroke-linejoin="round">' + esc(s.ja) + '</text>';
    });
    out += '<text x="20" y="' + (MAIN_Y + 50) + '" font-size="24" font-weight="700" fill="#4a5675">' + esc(stName(STATIONS[0].slug)) + '</text>';
    out += '<text x="940" y="' + (MAIN_Y + 50) + '" text-anchor="end" font-size="24" font-weight="700" fill="#4a5675">' + esc(stName('onnut')) + '</text>';
    out += '</svg>';
    return '<div class="minibox">' + (label ? '<div class="cap"><span>' + label + '</span></div>' : '') + out + '</div>';
  }

  /* ---------- parts ---------- */
  function salonRow(s) {
    var stTxt = s.stations.map(stName).join('・');
    return '<a class="srow" href="#/salon/' + s.slug + '">' +
      '<span class="ph">' + img(s.photos && s.photos.cover, s.name, 'i-salon') + '</span>' +
      '<span class="bd"><span class="nm">' + esc(s.name) + '</span><br>' + badge(s) +
      '<span class="bl">' + esc(s.blurb) + '</span>' +
      '<span class="meta"><span class="hr">' + ic('i-clock') + ' ' + esc(s.hours || '—') + '</span></span>' +
      '<span class="meta"><span>' + ic('i-pin') + esc(stTxt) + '</span><span>' + ic('i-person') + staffCount(s) + '</span></span>' +
      '</span></a>';
  }
  function stylistCard(p) {
    var s = storeBy[p.storeSlug] || {};
    if (p.placeholder) {
      return '<a class="card ph-empty" href="#/salon/' + esc(p.storeSlug) + '"><span class="ph">' + picto('i-face', '') + '</span>' +
        '<span class="bd"><span class="nm">' + esc(s.name || p.storeSlug) + '</span><span class="note">この店のスタイリスト情報は準備中</span>' +
        '<span class="st">' + stno((s.stations || [])[0], true) + '<span>' + esc((s.stations || []).map(stName).join('・')) + '</span></span></span></a>';
    }
    return '<a class="card" href="#/stylist/' + esc(p.id) + '"><span class="ph">' + img(p.photo, p.name, 'i-face') + '</span>' +
      '<span class="bd"><span class="role">' + esc(p.role || '') + '</span><span class="nm">' + esc(p.name) + '</span>' +
      '<span class="tags">' + (p.tags || []).slice(0, 3).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</span>' +
      langs(p.languages || []) +
      '<span class="st">' + stno((s.stations || [])[0], true) + '<span>' + esc(s.name || '') + '</span></span></span></a>';
  }
  function workTile(w) {
    var s = storeBy[w.storeSlug] || {};
    return '<a class="wk" href="#/salon/' + esc(w.storeSlug) + '"><span class="im"><img src="' + esc(w.img) + '" alt="' + esc(w.title) + '" loading="lazy"></span>' +
      '<span class="cap">' + stno((s.stations || [])[0], true) + '<span>' + esc(s.name || '') + '</span></span></a>';
  }
  function secH(title, moreHref, moreTxt) {
    return '<div class="sec-h"><h2>' + title + '</h2>' + (moreHref ? '<a class="more" href="' + moreHref + '">' + moreTxt + ic('i-arrow') + '</a>' : '') + '</div>';
  }
  function storeCard(s) {
    return '<a class="storecard" href="#/salon/' + s.slug + '"><span class="thumb">' + img(s.photos && s.photos.cover, s.name) + '</span>' +
      '<span><span class="nm">' + esc(s.name) + '</span><br><span class="meta"><span>' + ic('i-pin') + esc(s.stationText || s.stations.map(stName).join('・')) + '</span></span>' + badge(s) + '</span>' + ic('i-arrow', 'arr') + '</a>';
  }
  function foot() {
    return '<footer class="foot">Bangkok Japanese Beauty モック 案B「路線図」。店の情報は beautybkk.net の掲載内容（' + esc(BP.meta.generatedAt) + ' 取得）。「仮」の印は店に未確認の内容。</footer>';
  }

  /* ---------- pages ---------- */
  function pageTop() {
    var fav = getFav();
    var d = new Date(), wd = '日月火水木金土'.charAt(d.getDay());
    var hourStores = BP.stores.filter(function (s) { return s.listed && s.hours; });
    var favStores = fav ? storesAt(fav) : [];
    if (fav) hourStores = favStores.filter(function (s) { return s.hours; }).concat(hourStores.filter(function (s) { return s.stations.indexOf(fav) < 0; }));
    var h = '<div class="wrap">';
    h += '<h1 class="h1">駅から探す</h1><p class="lead">駅をタップすると、その駅の店とスタイリストが出ます。</p>';
    h += '<div class="map-box"><div class="map-scroll" id="mapScroll">' + routeMap() + '</div>' +
      '<div class="map-legend"><span><i></i>BTS</span><span><i class="mrt"></i>MRT</span><span>数字は店の数</span><span class="swipe">横に動かせます</span>' +
      (fav ? '<span class="fav">いつもの駅: ' + esc(stName(fav)) + '</span>' : '<span class="fav">駅ページで「いつもの駅」に登録できます</span>') + '</div></div>';
    h += '<div class="duo">' +
      '<a class="big" href="#/stylists"><span class="row">' + ic('i-person') + ic('i-arrow', 'arr') + '</span><span>人で探す<small>得意・言葉・駅で選ぶ</small></span></a>' +
      '<a class="big" href="#/salons"><span class="row">' + ic('i-shop') + ic('i-arrow', 'arr') + '</span><span>店で探す<small>駅・型で選ぶ（' + BP.stores.length + '店）</small></span></a></div>';
    h += '<div class="top-cols"><section class="sec">' + secH('営業時間・定休日', '#/salons', '店舗一覧') +
      '<p class="lead">今日は ' + (d.getMonth() + 1) + '月' + d.getDate() + '日（' + wd + '）。定休日を見てからお出かけください。' + (fav ? '<br>いつもの駅（' + esc(stName(fav)) + '）の店を先に出しています。' : '') + '</p><div class="hours">' +
      hourStores.slice(0, 6).map(function (s) {
        return '<a href="#/salon/' + s.slug + '">' + stno(s.stations[0]) + '<span class="nm">' + esc(s.name) + '</span><span class="tm"><b>' + esc(s.hours) + '</b>　休 ' + esc(s.closed || '—') + '</span></a>';
      }).join('') + '</div></section>';
    h += '<section class="sec">' + secH('8 つの型', null) + '<p class="lead">店の HP は 8 つの型から選んで作ります。型ごとに店を見られます。</p><div class="types">' +
      BP.types.map(function (t) {
        var ss = BP.stores.filter(function (s) { return s.type === t.id; }).sort(listedFirst);
        var cov = (ss.filter(function (s) { return s.photos && s.photos.cover; })[0] || {}).photos;
        return '<a class="type-t" href="#/type/' + t.id + '"><span class="ph">' + img(cov && cov.cover, '', 'i-salon') + '<span class="num">' + t.id + '</span></span><span class="tx"><b>' + esc(t.name) + '</b><span>' + ss.length + '店</span></span></a>';
      }).join('') + '</div></section></div>';
    h += '<section class="sec">' + secH('新着の作品', '#/styles', 'すべて見る') + '<div class="strip">' + BP.works.slice(0, 10).map(workTile).join('') + '</div></section>';
    h += foot() + '</div>';
    app.innerHTML = h;
    // いつもの駅（無ければ店が多いプロンポン付近）へ路線図を寄せる
    var sc = document.getElementById('mapScroll');
    requestAnimationFrame(function () {
      if (!sc || sc.scrollWidth <= sc.clientWidth) return;
      var svg = sc.querySelector('svg'), ratio = svg.getBoundingClientRect().width / 960;
      sc.scrollLeft = fav ? Math.max(0, pos(fav).x * ratio - sc.clientWidth / 2) : (posMain('siam').x - 64) * ratio;
    });
  }

  function pageSalons(q) {
    var st = q.st || '', ty = q.type ? +q.type : 0;
    var list = BP.stores.filter(function (s) { return (!st || s.stations.indexOf(st) >= 0) && (!ty || s.type === ty); });
    var h = '<div class="wrap"><h1 class="h1">店舗</h1><p class="lead">駅ごとに並べています。駅と型で絞れます（両方効きます）。</p>';
    h += '<div class="chips" role="group" aria-label="駅"><span class="lbl">駅</span><a class="chip' + (!st ? ' on' : '') + '" href="#/salons' + toQ({ type: q.type }) + '">すべて</a>' +
      STATIONS.map(function (s) {
        var n = BP.stores.filter(function (x) { return x.stations.indexOf(s.slug) >= 0 && (!ty || x.type === ty); }).length;
        return '<a class="chip' + (st === s.slug ? ' on' : '') + '" href="#/salons' + toQ({ st: st === s.slug ? '' : s.slug, type: q.type }) + '">' + stno(s.slug, true) + esc(s.ja) + '<span class="c">' + n + '</span></a>';
      }).join('') + '</div>';
    h += '<div class="chips" role="group" aria-label="型"><span class="lbl">型</span><a class="chip' + (!ty ? ' on' : '') + '" href="#/salons' + toQ({ st: st }) + '">すべて</a>' +
      BP.types.map(function (t) {
        return '<a class="chip' + (ty === t.id ? ' on' : '') + '" href="#/salons' + toQ({ st: st, type: ty === t.id ? '' : String(t.id) }) + '"><b>' + t.id + '</b> ' + esc(t.name) + '</a>';
      }).join('') + '</div>';
    h += '<p class="count"><b>' + list.length + '</b> 店' + (st || ty ? '（' + [st ? stName(st) : '', ty ? '型' + ty + ' ' + typeBy[ty].name : ''].filter(Boolean).join('・') + '）' : '') + '</p>';
    if (!list.length) h += '<div class="empty">この組み合わせの店はまだありません。駅か型を外してください。</div>';
    var groups = st ? [st] : STATIONS.map(function (s) { return s.slug; });
    groups.forEach(function (g) {
      var items = list.filter(function (s) { return st ? true : s.stations[0] === g; }).sort(listedFirst);
      if (!items.length) return;
      var S = stBy[g];
      h += '<section class="grp"><a class="grp-h" href="#/area/' + g + '">' + stno(g) + '<span><b>' + esc(S.ja) + '</b> <span class="en">' + esc(S.en) + ' · ' + esc(S.line) + '</span></span><span class="n">' + items.length + '店' + ic('i-arrow') + '</span></a>' +
        '<div class="rows">' + items.map(salonRow).join('') + '</div></section>';
    });
    h += foot() + '</div>';
    app.innerHTML = h;
  }

  function pageStylists(q) {
    var st = q.st || '', sk = q.skill || '', lg = q.lang || '';
    var hasStylist = STATIONS.filter(function (s) { return BP.stylists.some(function (p) { return stylistStations(p).indexOf(s.slug) >= 0; }); });
    var A = named.filter(function (p) {
      return (!st || stylistStations(p).indexOf(st) >= 0) && (!sk || (p.tags || []).some(function (t) { return t.indexOf(sk) >= 0; })) && (!lg || (p.languages || []).indexOf(lg) >= 0);
    });
    var B = (sk || lg) ? [] : empties.filter(function (p) { return !st || stylistStations(p).indexOf(st) >= 0; })
      .sort(function (a, b) { var sa = (stBy[stylistStations(a)[0]] || {}).order || 99, sb = (stBy[stylistStations(b)[0]] || {}).order || 99; return sa - sb; });
    var h = '<div class="wrap"><h1 class="h1">スタイリスト</h1><p class="lead">駅で選んで、得意なことと話せる言葉で絞れます。</p>';
    h += '<div class="tabs" role="tablist" aria-label="駅"><a class="tab' + (!st ? ' on' : '') + '" href="#/stylists' + toQ({ skill: sk, lang: lg }) + '">すべての駅</a>' +
      hasStylist.map(function (s) { return '<a class="tab' + (st === s.slug ? ' on' : '') + '" href="#/stylists' + toQ({ st: s.slug, skill: sk, lang: lg }) + '">' + esc(s.ja) + '</a>'; }).join('') + '</div>';
    h += '<div class="chips" aria-label="得意"><span class="lbl">得意</span>' + BP.skills.map(function (k) {
      return '<a class="chip' + (sk === k ? ' on' : '') + '" href="#/stylists' + toQ({ st: st, skill: sk === k ? '' : k, lang: lg }) + '">' + esc(k) + '</a>';
    }).join('') + '</div>';
    h += '<div class="chips" aria-label="話せる言葉"><span class="lbl">言葉</span>' + BP.languages.map(function (l) {
      return '<a class="chip' + (lg === l ? ' on' : '') + '" href="#/stylists' + toQ({ st: st, skill: sk, lang: lg === l ? '' : l }) + '"><span class="lg ' + (lg === l ? 'off' : 'on') + '" style="width:26px;height:18px">' + LANG[l] + '</span>' + LANG_LABEL[l] + '</a>';
    }).join('') + '</div>';
    h += '<p class="count"><b>' + A.length + '</b> 人' + (B.length ? '　＋ 準備中の店 ' + B.length : '') + (sk || lg ? '<br>得意・言葉で絞ると、準備中の店は外れます。' : '') + '</p>';
    h += A.length ? '<div class="cards">' + A.map(stylistCard).join('') + '</div>' : '<div class="empty">条件に合うスタイリストはまだいません。絞り込みを外してください。</div>';
    if (B.length) h += '<p class="subhead">スタイリスト情報 準備中の店</p><div class="cards">' + B.map(stylistCard).join('') + '</div>';
    h += foot() + '</div>';
    app.innerHTML = h;
  }

  function pageStylist(id) {
    var p = BP.stylists.filter(function (x) { return x.id === id; })[0];
    if (!p || p.placeholder) { if (p) { location.replace('#/salon/' + p.storeSlug); return; } return notFound(); }
    var s = storeBy[p.storeSlug] || {}, bk = bookLink(s), pv = p.provisional ? '<i class="prov" title="店に未確認の仮の内容">仮</i>' : '';
    var works = (p.works && p.works.length) ? p.works.map(function (src) { return { img: src, title: p.name + ' の作品' }; })
      : BP.works.filter(function (w) { return w.storeSlug === s.slug; }).slice(0, 6);
    var worksFrom = (p.works && p.works.length) ? '' : '（店の作品）';
    if (!works.length && s.photos && s.photos.gallery) { works = s.photos.gallery.slice(0, 6).map(function (g) { return { img: g, title: s.name }; }); worksFrom = '（店の写真）'; }
    var h = '<div class="wrap"><a class="back" href="#/stylists">' + ic('i-back') + 'スタイリスト一覧</a><div class="detail"><div>';
    h += '<div class="sty-top"><span class="ph">' + img(p.photo, p.name, 'i-face') + '</span><div><span class="role">' + esc(p.role || '') + '</span><h1>' + esc(p.name) + '</h1>' +
      '<div class="stline"><a class="stpill" href="#/area/' + (s.stations || [])[0] + '">' + stno((s.stations || [])[0], true) + esc((s.stations || []).map(stName).join('・')) + '</a></div></div></div>';
    if (p.oneLiner) h += '<p class="quote">' + esc(p.oneLiner) + pv + '</p>';
    h += '<section class="sec">' + secH('所属店と駅') + storeCard(s) + '<div style="margin-top:10px">' + miniMap(s.stations || [], esc(s.name) + ' の最寄り駅') + '</div></section>';
    h += '<section class="sec">' + secH('得意なこと' + pv) + '<div class="tags">' + (p.tags || []).map(function (t) { return '<span class="tag" style="font-size:13px;line-height:26px;padding:0 10px">' + esc(t) + '</span>'; }).join('') + '</div></section>';
    h += '<section class="sec">' + secH('話せる言葉' + pv) + '<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center">' + langs(p.languages || []) + '<span style="font-size:13px;color:#4a5675">' + (p.languages || []).map(function (l) { return LANG_LABEL[l]; }).join('・') + '</span></div></section>';
    h += '<section class="sec">' + secH('作品' + worksFrom + (p.works && p.works.length ? pv : '')) + (works.length ? '<div class="wk3">' + works.map(function (w) { return '<span class="im"><img src="' + esc(w.img) + '" alt="' + esc(w.title) + '" loading="lazy"></span>'; }).join('') + '</div>' : '<div class="empty">作品は準備中</div>') + '</section>';
    h += '<section class="sec">' + secH('Instagram') + (p.instagram ? '<a class="linkbtn" href="' + esc(p.instagram) + '" target="_blank" rel="noopener">' + ic('i-ig') + 'Instagram を見る</a>' : '<p class="lead">Instagram は未登録</p>') + '</section>';
    h += '</div><div class="side">';
    if (bk) h += '<div class="sticky-cta"><a class="cta" href="' + esc(bk.href) + '" target="_blank" rel="noopener">' + ic(bk.sym) + esc(p.name) + ' さんで' + (bk.label.indexOf('LINE') === 0 ? ' LINE 予約' : '予約') + '</a><p class="cta-note">' + esc(bk.note) + '。指名は LINE のメッセージで伝えてください。</p></div>';
    h += '</div></div>' + foot() + '</div>';
    app.innerHTML = h;
    app.classList.add('has-fixed-cta');
  }

  var galTimer = null;
  function pageSalon(slug) {
    var s = storeBy[slug]; if (!s) return notFound();
    var t = typeBy[s.type], bk = bookLink(s), hp = hpLink(s);
    var pics = []; if (s.photos) { if (s.photos.cover) pics.push(s.photos.cover); (s.photos.gallery || []).forEach(function (g) { if (pics.indexOf(g) < 0) pics.push(g); }); }
    var staff = BP.stylists.filter(function (p) { return p.storeSlug === slug; }).sort(function (a, b) { return (a.placeholder ? 1 : 0) - (b.placeholder ? 1 : 0); });
    var works = BP.works.filter(function (w) { return w.storeSlug === slug; });
    var h = '<div class="wrap"><a class="back" href="#/salons">' + ic('i-back') + '店舗一覧</a>';
    // 1 写真
    h += '<div class="hero">' + (pics.length ? '<div class="main" id="galMain">' + pics.map(function (src, i) { return '<img src="' + esc(src) + '" alt="' + esc(s.name) + ' 写真' + (i + 1) + '" class="' + (i ? '' : 'on') + '"' + (i > 2 ? ' loading="lazy"' : '') + '>'; }).join('') + '</div>' +
      (pics.length > 1 ? '<div class="thumbs" id="galThumbs">' + pics.map(function (src, i) { return '<button type="button" data-i="' + i + '" class="' + (i ? '' : 'on') + '" aria-label="写真' + (i + 1) + '"><img src="' + esc(src) + '" alt="" loading="lazy"></button>'; }).join('') + '</div>' : '')
      : '<div class="main">' + picto('i-salon') + '</div>') + '</div>';
    h += '<div class="detail"><div>';
    // 2 店名
    h += '<div class="dhead"><span class="kana">' + esc(s.nameKana || '') + '</span><h1>' + esc(s.name) + '</h1><div class="stline">' +
      s.stations.map(function (x) { return '<a class="stpill" href="#/area/' + x + '">' + stno(x, true) + esc(stName(x)) + '</a>'; }).join('') +
      (t ? '<a href="#/type/' + t.id + '" style="text-decoration:none">' + badge(s).replace('margin-top:4px', '') + '</a>' : '') + '</div>' +
      '<p class="bl">' + esc(s.blurb) + '</p></div>';
    // 3 基本情報
    h += '<section class="sec">' + secH('基本情報') + '<table class="info"><tbody>' +
      '<tr><th>住所</th><td>' + esc(s.address || '—') + '</td></tr>' +
      '<tr><th>電話</th><td>' + (s.tel ? '<a href="tel:' + esc(s.tel.replace(/[^0-9+]/g, '')) + '">' + esc(s.tel) + '</a>' : '—') + '</td></tr>' +
      '<tr><th>営業時間</th><td>' + esc(s.hours || '—') + '</td></tr>' +
      '<tr><th>定休日</th><td>' + esc(s.closed || '—') + '</td></tr>' +
      '<tr><th>最寄り駅</th><td>' + esc(s.stationText || s.stations.map(stName).join('・')) + '</td></tr>' +
      '</tbody></table></section>';
    // 4 スタイリスト
    h += '<section class="sec">' + secH('この店のスタイリスト') + (staff.length ? '<div class="cards">' + staff.map(stylistCard).join('') + '</div>' : '<div class="empty">この店のスタイリスト情報は準備中</div>') + '</section>';
    // 5 作品
    h += '<section class="sec">' + secH('この店の作品', works.length ? '#/styles' : null, '作品一覧') + (works.length ? '<div class="wgrid">' + works.slice(0, 8).map(function (w) { return '<a class="wk" href="' + esc(w.source) + '" target="_blank" rel="noopener"><span class="im"><img src="' + esc(w.img) + '" alt="' + esc(w.title) + '" loading="lazy"></span><span class="cap"><span>' + esc(w.title) + '</span></span></a>'; }).join('') + '</div>' : '<div class="empty">作品は準備中</div>') + '</section>';
    // 6 アクセス
    h += '<section class="sec">' + secH('アクセス') + miniMap(s.stations, esc(s.stationText || '最寄り駅')) +
      '<p style="font-size:14px;margin:10px 0">' + esc(s.address || '') + '</p>' +
      (s.address ? '<a class="linkbtn" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.name + ' ' + s.address) + '" target="_blank" rel="noopener">' + ic('i-pin') + 'Google マップで開く</a>' : '') + '</section>';
    h += '</div><div class="side">';
    // 7 予約
    h += '<section class="sec">' + secH('ご予約') + (bk ? '<a class="cta" href="' + esc(bk.href) + '" target="_blank" rel="noopener">' + ic(bk.sym) + esc(bk.label) + '</a><p class="cta-note">' + esc(bk.note) + '</p>' : '<div class="empty">予約先は準備中</div>') + '</section>';
    // 8 店の HP
    h += '<section class="sec">' + secH('店の HP') + '<div class="hpbox"><div class="top">' + (t ? '<span class="num">' + t.id + '</span>' : '') + '<span><b>' + (t ? esc(t.name) : '型は未定') + '</b><br><small>この店の型</small></span></div><div class="bd">' +
      '<p>このページは Bangkok Japanese Beauty の共通の形です。店ごとの HP は「8 つの型」で別に作ります。</p>' +
      (hp ? '<a class="cta ghost" href="' + esc(hp.href) + '" target="_blank" rel="noopener">' + ic('i-web') + '店の HP を見る</a><p class="cta-note">' + esc(hp.kind) + '</p>' : '<div class="empty">HP は準備中</div>') + '</div></div></section>';
    // 9 口コミ・おすすめ商品（空枠）
    h += '<section class="sec">' + secH('口コミ・おすすめ商品') + '<div class="soon"><div>' + ic('i-star') + '口コミ<small>準備中</small></div><div>' + ic('i-bag') + 'おすすめ商品<small>準備中</small></div></div></section>';
    h += '</div></div>' + foot() + '</div>';
    app.innerHTML = h;
    // 写真: 自動切替＋タップ
    var main = document.getElementById('galMain'), th = document.getElementById('galThumbs'), cur = 0;
    function show(i) {
      if (!main) return; var ims = main.querySelectorAll('img'); if (!ims.length) return;
      cur = (i + ims.length) % ims.length;
      Array.prototype.forEach.call(ims, function (im, k) { im.classList.toggle('on', k === cur); });
      if (th) Array.prototype.forEach.call(th.querySelectorAll('button'), function (b, k) { b.classList.toggle('on', k === cur); });
    }
    if (th) th.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { show(+b.dataset.i); restart(); } });
    if (main) main.addEventListener('click', function () { show(cur + 1); restart(); });
    function restart() { clearInterval(galTimer); if (pics.length > 1) galTimer = setInterval(function () { show(cur + 1); }, 4000); }
    restart();
  }

  function pageArea(slug) {
    var S = stBy[slug]; if (!S) return notFound();
    var ss = storesAt(slug).sort(listedFirst), fav = getFav();
    var ppl = BP.stylists.filter(function (p) { return stylistStations(p).indexOf(slug) >= 0; }).sort(function (a, b) { return (a.placeholder ? 1 : 0) - (b.placeholder ? 1 : 0); });
    var h = '<div class="wrap"><a class="back" href="#/">' + ic('i-back') + '路線図</a>';
    h += '<div class="areahead">' + stno(slug) + '<div><h1>' + esc(S.ja) + '</h1><div class="en">' + esc(S.en) + ' · ' + esc(S.line) + (S.note ? '（' + esc(S.note) + '）' : '') + '</div></div></div>';
    h += '<button type="button" class="favbtn' + (fav === slug ? ' on' : '') + '" id="favBtn">' + ic('i-flag') + (fav === slug ? 'いつもの駅に登録済み' : 'いつもの駅にする') + '</button>';
    h += '<div style="margin-top:12px">' + miniMap([slug], '現在地') + '</div>';
    h += '<div class="top-cols"><section class="sec">' + secH('この駅の店（' + ss.length + '）', ss.length ? '#/salons?st=' + slug : null, '絞り込む') + (ss.length ? '<div class="rows" style="grid-template-columns:1fr">' + ss.map(salonRow).join('') + '</div>' : '<div class="empty">この駅の掲載店はまだありません</div>') + '</section>';
    h += '<section class="sec">' + secH('この駅のスタイリスト', ppl.length ? '#/stylists?st=' + slug : null, '絞り込む') + (ppl.length ? '<div class="cards" style="grid-template-columns:1fr">' + ppl.map(stylistCard).join('') + '</div>' : '<div class="empty">この駅のスタイリスト情報はまだありません</div>') + '</section></div>';
    h += foot() + '</div>';
    app.innerHTML = h;
    document.getElementById('favBtn').addEventListener('click', function () { setFav(getFav() === slug ? '' : slug); pageArea(slug); });
  }

  function pageType(n) {
    var t = typeBy[+n]; if (!t) return notFound();
    var ss = BP.stores.filter(function (s) { return s.type === t.id; }).sort(listedFirst);
    var h = '<div class="wrap"><a class="back" href="#/">' + ic('i-back') + 'トップ</a>';
    h += '<div class="typehead"><div class="top"><span class="num">' + t.id + '</span><div><small style="font-weight:700">8 つの型</small><h1>' + esc(t.name) + '</h1></div></div><dl>' +
      '<dt>こう見せたい</dt><dd>' + esc(t.show) + '</dd><dt>写真</dt><dd>' + esc(t.photo) + '</dd><dt>文字</dt><dd>' + esc(t.text) + '</dd><dt>色</dt><dd>' + esc(t.color) + '</dd>' +
      '<dt>参考</dt><dd>' + esc((t.benchmarks || []).join(' / ')) + '</dd></dl></div>';
    h += '<div class="chips" style="margin-top:14px">' + BP.types.map(function (x) { return '<a class="chip' + (x.id === t.id ? ' on' : '') + '" href="#/type/' + x.id + '"><b>' + x.id + '</b> ' + esc(x.name) + '</a>'; }).join('') + '</div>';
    h += '<section class="sec">' + secH('この型の店（' + ss.length + '）', '#/salons?type=' + t.id, '駅でも絞る') + '<div class="rows">' + ss.map(salonRow).join('') + '</div></section>';
    h += foot() + '</div>';
    app.innerHTML = h;
  }

  function pageStyles(q) {
    var st = q.st || '';
    var list = BP.works.filter(function (w) { var s = storeBy[w.storeSlug]; return !st || (s && s.stations.indexOf(st) >= 0); });
    var stHas = STATIONS.filter(function (S) { return BP.works.some(function (w) { var s = storeBy[w.storeSlug]; return s && s.stations.indexOf(S.slug) >= 0; }); });
    var h = '<div class="wrap"><h1 class="h1">作品</h1><p class="lead">新しい順。タップすると店のページへ。</p>';
    h += '<div class="chips"><span class="lbl">駅</span><a class="chip' + (!st ? ' on' : '') + '" href="#/styles">すべて</a>' + stHas.map(function (S) { return '<a class="chip' + (st === S.slug ? ' on' : '') + '" href="#/styles' + toQ({ st: st === S.slug ? '' : S.slug }) + '">' + stno(S.slug, true) + esc(S.ja) + '</a>'; }).join('') + '</div>';
    h += '<p class="count"><b>' + list.length + '</b> 件</p><div class="wgrid">' + list.map(workTile).join('') + '</div>' + foot() + '</div>';
    app.innerHTML = h;
  }

  function notFound() { app.innerHTML = '<div class="wrap"><h1 class="h1">ページが見つかりません</h1><a class="back" href="#/">' + ic('i-back') + 'トップへ</a></div>'; }

  /* ---------- router ---------- */
  var lastPath = null;
  function route() {
    clearInterval(galTimer);
    app.classList.remove('has-fixed-cta');
    var raw = (location.hash || '#/').replace(/^#\/?/, '');
    var qi = raw.indexOf('?'), path = qi >= 0 ? raw.slice(0, qi) : raw, q = parseQ(qi >= 0 ? raw.slice(qi + 1) : '');
    var parts = path.split('/').filter(Boolean).map(decodeURIComponent);
    var nav = 'top', keepScroll = parts[0] === lastPath && (parts[0] === 'salons' || parts[0] === 'stylists' || parts[0] === 'styles');
    var y = window.scrollY;
    switch (parts[0]) {
      case undefined: pageTop(); break;
      case 'salons': nav = 'salons'; pageSalons(q); break;
      case 'stylists': nav = 'stylists'; pageStylists(q); break;
      case 'stylist': nav = 'stylists'; pageStylist(parts[1]); break;
      case 'salon': nav = 'salons'; pageSalon(parts[1]); break;
      case 'area': nav = 'top'; pageArea(parts[1]); break;
      case 'type': nav = 'salons'; pageType(parts[1]); break;
      case 'styles': nav = 'styles'; pageStyles(q); break;
      default: notFound();
    }
    lastPath = parts[0];
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav]'), function (a) { a.classList.toggle('on', a.dataset.nav === nav); });
    window.scrollTo(0, keepScroll ? y : 0);
  }
  // SVG の駅（g[data-go]）はクリックとキーボードで遷移
  app.addEventListener('click', function (e) { var g = e.target.closest('[data-go]'); if (g) location.hash = g.getAttribute('data-go'); });
  app.addEventListener('keydown', function (e) { if (e.key !== 'Enter' && e.key !== ' ') return; var g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); location.hash = g.getAttribute('data-go'); } });
  window.addEventListener('hashchange', route);
  route();
})();
