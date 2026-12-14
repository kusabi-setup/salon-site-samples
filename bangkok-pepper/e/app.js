/* Bangkok Japanese Beauty 案E「夜のバンコク」— T-1477
 * 画面は全部 window.BP から描く。ルーティングは #/... （クエリも hash 内に持つのでリロードで同じ画面）。 */
(function () {
  'use strict';
  var BP = window.BP;
  var app = document.getElementById('app');
  var bookbar = document.getElementById('bookbar');
  var viewer = document.getElementById('viewer');
  var toastEl = document.getElementById('toast');
  if (!BP) { app.innerHTML = '<p class="noscript">データを読み込めませんでした。</p>'; return; }

  /* ---------- 索引 ---------- */
  var storeBy = {}, stationBy = {}, typeBy = {};
  BP.stores.forEach(function (s) { storeBy[s.slug] = s; });
  BP.stations.forEach(function (s) { stationBy[s.slug] = s; });
  BP.types.forEach(function (t) { typeBy[t.id] = t; });
  var stations = BP.stations.slice().sort(function (a, b) { return a.order - b.order; });
  var named = BP.stylists.filter(function (p) { return !p.placeholder; });
  var holders = BP.stylists.filter(function (p) { return p.placeholder; });
  var storesSorted = BP.stores.map(function (s, i) { return { s: s, i: i }; })
    .sort(function (a, b) { return (b.s.listed ? 1 : 0) - (a.s.listed ? 1 : 0) || a.i - b.i; })
    .map(function (x) { return x.s; });

  // 型ごとの色（案E: 暗い地で見分けられる色味。型1 ベージュ、型8 黒）
  var TYPE_COLOR = { 1: '#cdb38b', 2: '#e6e6e6', 3: '#e07ad6', 4: '#79c9c0', 5: '#93b57c', 6: '#f0c35a', 7: '#6aa3f2', 8: '#000000' };
  var TYPE_EN = { 1: 'Mature', 2: 'Design', 3: 'Color', 4: 'Care', 5: 'Hideaway', 6: 'Family', 7: 'Easy', 8: 'Men' };

  /* ---------- 小道具 ---------- */
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ic(id, cls) { return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function stylistsOf(slug) { return BP.stylists.filter(function (p) { return p.storeSlug === slug; }); }
  function namedOf(slug) { return named.filter(function (p) { return p.storeSlug === slug; }); }
  function worksOf(slug) { return BP.works.filter(function (w) { return w.storeSlug === slug; }); }
  function storesAt(st) { return storesSorted.filter(function (s) { return (s.stations || []).indexOf(st) >= 0; }); }
  function stName(slug) { var s = stationBy[slug]; return s ? s.ja : ''; }
  function telHref(t) { if (!t) return ''; var m = String(t).split(/[\/,，、（(]/)[0].replace(/[^\d+]/g, ''); return m ? 'tel:' + m : ''; }
  function badge(n, small) {
    var t = typeBy[n]; if (!t) return '';
    return '<span class="tbadge' + (small ? ' tbadge--s' : '') + '" style="--tc:' + TYPE_COLOR[n] + '"><i></i>型' + n + ' ' + esc(t.name) + '</span>';
  }
  function prov(on) { return on ? '<span class="prov" title="店に未確認の仮の情報">仮</span>' : ''; }
  function nophoto(kind, label) {
    return '<div class="nophoto">' + ic(kind === 'face' ? 'face' : kind === 'shop' ? 'shop' : 'nophoto', 'ic--ph') + '<span>' + esc(label || '写真準備中') + '</span></div>';
  }
  function img(src, alt, cls) {
    return '<img class="' + (cls || '') + '" src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async" onerror="this.classList.add(\'is-broken\')">';
  }
  function storeCover(s) { return s.photos && (s.photos.cover || (s.photos.gallery || [])[0]); }
  function hpLink(s) {
    if (s.sampleHp) return { href: s.sampleHp, note: '型' + s.type + '「' + s.typeName + '」で作った見本の HP' };
    if (s.web) return { href: s.web, note: 'いまは店の公式サイトにつながります。型' + s.type + '「' + s.typeName + '」の HP に置き替える予定の入口です' };
    if (s.bbUrl) return { href: s.bbUrl, note: 'いまは Beauty Bangkok の掲載ページにつながります。型' + s.type + '「' + s.typeName + '」の HP に置き替える予定の入口です' };
    return null;
  }
  function bookOf(s) {
    if (s && s.line) return { href: s.line, label: 'LINE で予約する', icon: 'chat' };
    var t = s && telHref(s.tel);
    if (t) return { href: t, label: '電話で予約する', icon: 'phone' };
    return null;
  }
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toast._t); toast._t = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200);
  }
  function parseHash() {
    var h = location.hash.replace(/^#/, '') || '/';
    var qi = h.indexOf('?'); var path = qi >= 0 ? h.slice(0, qi) : h; var q = {};
    if (qi >= 0) h.slice(qi + 1).split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); });
    return { parts: path.split('/').filter(Boolean), q: q };
  }
  function setQuery(base, q) {
    var s = Object.keys(q).filter(function (k) { return q[k]; }).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&');
    history.replaceState(null, '', '#' + base + (s ? '?' + s : ''));
  }

  /* ---------- 部品 ---------- */
  function sectionHead(title, more, sub) {
    return '<div class="sh"><h2>' + esc(title) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</h2>' + (more ? '<a class="sh__more" href="' + more + '">すべて見る' + ic('arrow') + '</a>' : '') + '</div>';
  }
  function storeCard(s) {
    var n = namedOf(s.slug).length; var cov = storeCover(s);
    return '<a class="scard" href="#/salon/' + s.slug + '">' +
      '<div class="scard__ph">' + (cov ? img(cov, s.name) : nophoto('shop')) + badge(s.type, true) + '</div>' +
      '<div class="scard__bd"><h3>' + esc(s.name) + '</h3>' +
      '<p class="meta">' + ic('train') + esc(s.stationText || s.area) + '</p>' +
      (s.blurb ? '<p class="blurb">' + esc(s.blurb) + '</p>' : '') +
      '<p class="count">' + ic('person') + (n ? 'スタイリスト ' + n + ' 人' : 'スタイリスト準備中') + '</p></div></a>';
  }
  function stylistCard(p) {
    var s = storeBy[p.storeSlug] || {};
    if (p.placeholder) {
      return '<a class="pcard pcard--empty" href="#/stylist/' + p.id + '">' +
        '<div class="pcard__ph">' + ic('face', 'ic--ph') + '</div>' +
        '<div class="pcard__bd"><h3>' + esc(s.name) + '</h3><p class="meta">この店のスタイリスト情報は準備中</p>' +
        '<p class="meta">' + ic('train') + esc(s.stationText || '') + '</p></div></a>';
    }
    return '<a class="pcard" href="#/stylist/' + p.id + '">' +
      '<div class="pcard__ph">' + (p.photo ? img(p.photo, p.name) : nophoto('face')) + '</div>' +
      '<div class="pcard__bd"><h3>' + esc(p.name) + '</h3><p class="meta">' + esc(s.name) + '</p>' +
      '<p class="tags">' + p.tags.slice(0, 3).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p></div></a>';
  }
  function workTile(w, i) {
    var s = storeBy[w.storeSlug] || {};
    return '<button class="wtile" type="button" data-work="' + w.id + '">' + img(w.img, w.title) +
      (i < 6 ? '<span class="wtile__new">NEW</span>' : '') + '<span class="wtile__st">' + esc(s.name) + '</span></button>';
  }
  function chips(name, list, current, allLabel) {
    return '<div class="chips" role="group" data-chip="' + name + '">' +
      '<button type="button" data-v="" class="' + (!current ? 'is-on' : '') + '">' + esc(allLabel || 'すべて') + '</button>' +
      list.map(function (o) { return '<button type="button" data-v="' + esc(o.v) + '" class="' + (current === String(o.v) ? 'is-on' : '') + (o.n === 0 ? ' is-zero' : '') + '">' + (o.dot ? '<i style="--tc:' + o.dot + '"></i>' : '') + esc(o.l) + (o.n ? '<b>' + o.n + '</b>' : '') + '</button>'; }).join('') + '</div>';
  }
  function backLink(href, label) { return '<a class="back" href="' + href + '">' + ic('back') + esc(label) + '</a>'; }
  function setBook(s, extra) {
    var b = bookOf(s);
    if (!b) { bookbar.innerHTML = '<span class="bookbar__btn is-off">予約先は準備中</span>'; }
    else {
      bookbar.innerHTML = '<div class="bookbar__info"><b>' + esc(s.name) + '</b>' + (extra ? '<span>' + esc(extra) + '</span>' : '') + '</div>' +
        '<a class="bookbar__btn" href="' + esc(b.href) + '" target="_blank" rel="noopener">' + ic(b.icon) + b.label + '</a>';
    }
    bookbar.hidden = false; document.body.classList.add('has-book');
  }

  /* ---------- 画面 ---------- */
  function viewHome() {
    var works = BP.works.slice(0, 10);
    var h = '';
    h += '<section class="hero">' + sectionHead('新着の作品', '#/styles') +
      '<div class="rail" id="heroRail">' + works.map(function (w) {
        var s = storeBy[w.storeSlug] || {};
        return '<button class="hcard" type="button" data-work="' + w.id + '"><div class="hcard__ph">' + img(w.img, w.title) + '</div>' +
          '<div class="hcard__bd"><b>' + esc(s.name) + '</b>' + badge(s.type, true) + '</div></button>';
      }).join('') + '</div><div class="dots" id="heroDots">' + works.map(function (_, i) { return '<i class="' + (i ? '' : 'is-on') + '"></i>'; }).join('') + '</div></section>';

    h += '<section class="split">' +
      '<a class="bigbtn bigbtn--fill" href="#/stylists">' + ic('person', 'ic--lg') + '<b>人で探す</b><span>スタイリスト ' + named.length + ' 人</span></a>' +
      '<a class="bigbtn" href="#/salons">' + ic('store', 'ic--lg') + '<b>店で探す</b><span>店舗 ' + BP.stores.length + ' 店</span></a></section>';

    h += '<section class="sec">' + sectionHead('駅から探す', null, 'BTS・MRT') +
      '<div class="line"><div class="line__track"></div><div class="line__stops">' + stations.map(function (st) {
        return '<a class="stop" href="#/area/' + st.slug + '"><i></i><b>' + esc(st.ja) + '</b><span>' + esc(st.en) + ' · ' + storesAt(st.slug).length + '店</span></a>';
      }).join('') + '</div></div></section>';

    h += '<section class="sec">' + sectionHead('店の雰囲気から探す', null, '8 つの型') +
      '<div class="types">' + BP.types.map(function (t) {
        var n = BP.stores.filter(function (s) { return s.type === t.id; }).length;
        return '<a class="tcard tcard--' + t.id + '" href="#/type/' + t.id + '" style="--tc:' + TYPE_COLOR[t.id] + '">' +
          '<span class="tcard__no">' + t.id + '</span><span class="tcard__en">' + TYPE_EN[t.id] + '</span>' +
          '<b>' + esc(t.name).replace(/・/g, '・<wbr>') + '</b><span class="tcard__n">' + n + ' 店</span></a>';
      }).join('') + '</div></section>';

    h += '<section class="sec">' + sectionHead('スタイリスト', '#/stylists') +
      '<div class="faces">' + named.map(function (p) {
        var s = storeBy[p.storeSlug] || {};
        return '<a class="face" href="#/stylist/' + p.id + '"><span class="face__ph">' + (p.photo ? img(p.photo, p.name) : ic('face', 'ic--ph')) + '</span><b>' + esc(p.name) + '</b><small>' + esc(s.name) + '</small></a>';
      }).join('') + '</div></section>';

    h += footer();
    app.innerHTML = h;
    startRail(document.getElementById('heroRail'), document.getElementById('heroDots'));
  }

  function viewSalons(q) {
    var st = q.st || '', ty = q.type || '';
    var list = storesSorted.filter(function (s) { return (!st || (s.stations || []).indexOf(st) >= 0) && (!ty || String(s.type) === ty); });
    var h = '<div class="phead"><h1>店舗</h1><p>' + BP.stores.length + ' 店から、駅と店の雰囲気（型）で絞り込めます。</p></div>';
    h += '<div class="filters"><div class="flabel">' + ic('train') + '駅</div>' + chips('st', stations.map(function (s) { return { v: s.slug, l: s.ja }; }), st) +
      '<div class="flabel">' + ic('store') + '型</div>' + chips('type', BP.types.map(function (t) { return { v: t.id, l: t.id + ' ' + t.name, dot: TYPE_COLOR[t.id] }; }), ty) + '</div>';
    h += '<p class="result"><b>' + list.length + '</b> 店' + (st || ty ? '<button type="button" class="clear" data-clear="/salons">条件を外す</button>' : '') + '</p>';
    h += list.length ? '<div class="grid grid--stores">' + list.map(storeCard).join('') + '</div>' : empty('この条件の店はまだありません');
    h += footer();
    app.innerHTML = h;
    bindChips('/salons', q);
  }

  function viewStylists(q) {
    var sk = q.skill || '', lg = q.lang || '', st = q.st || '';
    function inSt(p) { var s = storeBy[p.storeSlug]; return !st || (s && (s.stations || []).indexOf(st) >= 0); }
    var A = named.filter(function (p) { return (!sk || p.tags.indexOf(sk) >= 0) && (!lg || p.languages.indexOf(lg) >= 0) && inSt(p); });
    var B = (sk || lg) ? [] : holders.filter(inSt);
    var h = '<div class="phead"><h1>スタイリスト</h1><p>得意なこと・話せる言葉・駅で選べます。</p></div>';
    h += '<div class="filters"><div class="flabel">' + ic('scissors') + '得意</div>' + chips('skill', BP.skills.map(function (k) { return { v: k, l: k, n: named.filter(function (p) { return p.tags.indexOf(k) >= 0; }).length }; }), sk) +
      '<div class="flabel">' + ic('globe') + '話せる言葉</div>' + chips('lang', BP.languages.map(function (k) { return { v: k, l: k }; }), lg) +
      '<div class="flabel">' + ic('train') + '駅</div>' + chips('st', stations.map(function (s) { return { v: s.slug, l: s.ja }; }), st) + '</div>';
    h += '<p class="result"><b>' + A.length + '</b> 人' + (B.length ? '<span class="muted"> ＋ 準備中の店 ' + B.length + '</span>' : '') + (sk || lg || st ? '<button type="button" class="clear" data-clear="/stylists">条件を外す</button>' : '') + '</p>';
    h += A.length ? '<div class="grid grid--people">' + A.map(stylistCard).join('') + '</div>' : empty('この条件のスタイリストはまだいません');
    if (B.length) h += '<div class="sh sh--sub"><h2>準備中の店<small>スタイリストの情報を集めています</small></h2></div><div class="grid grid--people">' + B.map(stylistCard).join('') + '</div>';
    if ((sk || lg) && holders.length) h += '<p class="note">得意・言葉は準備中の店には未登録のため、準備中の枠は表示していません。</p>';
    h += footer();
    app.innerHTML = h;
    bindChips('/stylists', q);
  }

  function viewStylist(id) {
    var p = BP.stylists.filter(function (x) { return x.id === id; })[0];
    if (!p) return notFound();
    var s = storeBy[p.storeSlug] || {};
    var h = '<article class="detail">';
    if (p.placeholder) {
      h += '<div class="detail__hero detail__hero--empty">' + backLink('#/stylists', 'スタイリスト') + nophoto('face', 'スタイリスト情報は準備中') + '</div>';
      h += '<div class="sheet"><div class="sheet__grip"></div><p class="role">' + esc(p.role || 'STYLIST') + '</p><h1>' + esc(s.name) + '</h1>' +
        '<p class="lead">この店のスタイリスト情報は準備中です。決まり次第、名前・得意なこと・作品を載せます。</p>' +
        (p.instagram ? '<a class="rowlink" href="' + esc(p.instagram) + '" target="_blank" rel="noopener">' + ic('camera') + '店の Instagram' + ic('ext', 'ic--s') + '</a>' : '') +
        '<h2 class="h2">所属店</h2>' + storeMini(s) + '</div>';
    } else {
      var wk = (p.works && p.works.length) ? p.works : worksOf(p.storeSlug).map(function (w) { return w.img; }).concat((s.photos && s.photos.gallery) || []).slice(0, 6);
      var wkFromStore = !(p.works && p.works.length);
      h += '<div class="detail__hero">' + backLink('#/stylists', 'スタイリスト') + (p.photo ? img(p.photo, p.name) : nophoto('face')) + '</div>';
      h += '<div class="sheet"><div class="sheet__grip"></div>' +
        '<p class="role">' + esc(p.role || '') + '</p><h1>' + esc(p.name) + '</h1>' +
        '<a class="at" href="#/salon/' + s.slug + '">' + ic('store') + esc(s.name) + ' · ' + esc(s.stationText || '') + '</a>' +
        (p.oneLiner ? '<p class="quote">' + esc(p.oneLiner) + prov(p.provisional) + '</p>' : '') +
        '<div class="kv"><h2 class="h2">得意なこと' + prov(p.provisional) + '</h2><p class="tags tags--lg">' + p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p></div>' +
        '<div class="kv"><h2 class="h2">話せる言葉' + prov(p.provisional) + '</h2><p class="langs">' + p.languages.map(function (l) { return '<span>' + ic('globe', 'ic--s') + esc(l) + '</span>'; }).join('') + '</p></div>' +
        '<h2 class="h2">作品' + prov(p.provisional) + (wkFromStore ? '<small>店の作品を表示しています</small>' : '') + '</h2>' +
        (wk.length ? '<div class="wgrid">' + wk.map(function (src, i) { return '<button type="button" class="wg" data-src="' + esc(src) + '" data-cap="' + esc(p.name) + ' の作品 ' + (i + 1) + '">' + img(src, p.name + ' の作品') + '</button>'; }).join('') + '</div>' : '<div class="emptybox">' + ic('nophoto', 'ic--ph') + '作品の写真は準備中</div>') +
        '<h2 class="h2">Instagram</h2>' +
        (p.instagram ? '<a class="rowlink" href="' + esc(p.instagram) + '" target="_blank" rel="noopener">' + ic('camera') + 'Instagram を見る' + ic('ext', 'ic--s') + '</a>' : '<p class="muted small">登録なし</p>') +
        '<h2 class="h2">所属店</h2>' + storeMini(s) +
        (p.provisional ? '<p class="note">「仮」の印は、店にまだ確認していない情報です。</p>' : '') + '</div>';
    }
    h += '</article>';
    app.innerHTML = h;
    setBook(s, p.placeholder ? '' : p.name + ' を指名');
  }

  function storeMini(s) {
    var cov = storeCover(s);
    return '<a class="smini" href="#/salon/' + s.slug + '"><span class="smini__ph">' + (cov ? img(cov, s.name) : ic('shop', 'ic--ph')) + '</span>' +
      '<span class="smini__bd"><b>' + esc(s.name) + '</b><small>' + esc(s.stationText || '') + '</small>' + badge(s.type, true) + '</span>' + ic('arrow') + '</a>';
  }

  function viewSalon(slug) {
    var s = storeBy[slug]; if (!s) return notFound();
    var photos = []; if (s.photos) { if (s.photos.cover) photos.push(s.photos.cover); (s.photos.gallery || []).forEach(function (g) { if (photos.indexOf(g) < 0) photos.push(g); }); }
    var ppl = stylistsOf(slug); var nm = ppl.filter(function (p) { return !p.placeholder; });
    var wk = worksOf(slug); var hp = hpLink(s); var b = bookOf(s);
    var mapQ = s.address ? s.address.replace(/（.*?）/g, '') : s.name + ' Bangkok';
    function row(icon, k, v, href) { return '<div class="info__row">' + ic(icon) + '<dt>' + k + '</dt><dd>' + (v ? (href ? '<a href="' + esc(href) + '">' + esc(v) + '</a>' : esc(v)) : '<span class="muted">未登録</span>') + '</dd></div>'; }
    var h = '<article class="salon">';
    // 1 写真
    h += '<div class="gal">' + backLink('#/salons', '店舗') + (photos.length ? '<div class="rail rail--gal" id="galRail">' + photos.map(function (src, i) { return '<button type="button" class="gcard" data-src="' + esc(src) + '" data-cap="' + esc(s.name) + '">' + img(src, s.name + ' 写真 ' + (i + 1)) + '</button>'; }).join('') + '</div><div class="dots" id="galDots">' + photos.map(function (_, i) { return '<i class="' + (i ? '' : 'is-on') + '"></i>'; }).join('') + '</div>' : '<div class="gal__none">' + nophoto('shop') + '</div>') + '</div>';
    // 2 名前ほか
    h += '<header class="shead">' + badge(s.type) + '<h1>' + esc(s.name) + '</h1>' + (s.nameKana ? '<p class="kana">' + esc(s.nameKana) + '</p>' : '') +
      '<p class="meta">' + ic('train') + (s.stations || []).map(function (x) { return '<a href="#/area/' + x + '">' + esc(stName(x)) + '</a>'; }).join(' / ') + '<span class="muted"> · ' + esc(s.stationText || '') + '</span></p>' +
      (s.blurb ? '<p class="lead">' + esc(s.blurb) + '</p>' : '') +
      (s.desc ? '<details class="more"><summary>店の紹介を読む</summary>' + (s.catch ? '<p><b>' + esc(s.catch) + '</b></p>' : '') + '<p>' + esc(s.desc) + '</p></details>' : '') + '</header>';
    h += '<div class="sbody"><div class="sbody__main">';
    // 3 基本情報
    h += '<section class="ssec o1 side"><h2 class="h2">基本情報</h2><dl class="info">' +
      row('pin', '住所', s.address) + row('phone', '電話', s.tel, telHref(s.tel)) + row('clock', '営業時間', s.hours) + row('cal', '定休日', s.closed) + '</dl></section>';
    // 4 スタイリスト
    h += '<section class="ssec o2"><h2 class="h2">この店のスタイリスト' + (nm.length ? '<small>' + nm.length + ' 人</small>' : '') + '</h2>' +
      (ppl.length ? '<div class="grid grid--people grid--in">' + ppl.map(stylistCard).join('') + '</div>' : '<div class="emptybox">' + ic('face', 'ic--ph') + 'スタイリスト情報は準備中</div>') + '</section>';
    // 5 作品
    h += '<section class="ssec o3"><h2 class="h2">この店の作品' + (wk.length ? '<small>' + wk.length + ' 件</small>' : '') + '</h2>' +
      (wk.length ? '<div class="rail rail--works">' + wk.map(function (w, i) { return workTile(w, 99); }).join('') + '</div>' : '<div class="emptybox">' + ic('works', 'ic--ph') + '作品の投稿は準備中</div>') + '</section>';
    // 6 アクセス
    h += '<section class="ssec o4 side"><h2 class="h2">アクセス・ご予約</h2>' +
      '<a class="rowlink" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapQ) + '" target="_blank" rel="noopener">' + ic('map') + 'Google マップで開く' + ic('ext', 'ic--s') + '</a>' +
      // 7 予約
      (b ? '<a class="cta" href="' + esc(b.href) + '" target="_blank" rel="noopener">' + ic(b.icon) + b.label + '</a>' : '<p class="muted">予約先は準備中です。</p>') +
      (s.line && telHref(s.tel) ? '<a class="rowlink" href="' + telHref(s.tel) + '">' + ic('phone') + '電話する ' + esc(s.tel) + '</a>' : '') +
      (s.instagram ? '<a class="rowlink" href="' + esc(s.instagram) + '" target="_blank" rel="noopener">' + ic('camera') + 'Instagram' + ic('ext', 'ic--s') + '</a>' : '') + '</section>';
    // 8 店の HP
    if (hp) h += '<section class="ssec o5 side"><a class="hpcard" href="' + esc(hp.href) + '" target="_blank" rel="noopener" style="--tc:' + TYPE_COLOR[s.type] + '">' +
      '<span class="hpcard__lbl">型' + s.type + ' ' + esc(s.typeName) + '</span><b>店の HP を見る' + ic('ext') + '</b><span class="hpcard__note">' + esc(hp.note) + '。このページ（Bangkok Japanese Beauty の店舗ページ）とは別のページです。</span></a></section>';
    // 9 口コミ・おすすめ商品（空枠）
    h += '<section class="ssec ssec--p2 o6"><div class="slot">' + ic('star') + '<div><b>口コミ</b><small>準備中</small></div></div><div class="slot">' + ic('bag') + '<div><b>おすすめ商品</b><small>準備中</small></div></div></section>';
    h += '</div><aside class="sbody__side"></aside></div></article>' + footer();
    app.innerHTML = h;
    placeSide();
    setBook(s, s.stationText);
    var gr = document.getElementById('galRail'); if (gr) startRail(gr, document.getElementById('galDots'));
  }

  // PC では基本情報・アクセス・HP を右の段へ移す（スマホは定型の並び順のまま）
  var mqPC = window.matchMedia('(min-width: 1024px)');
  function placeSide() {
    var main = app.querySelector('.sbody__main'), side = app.querySelector('.sbody__side'); if (!main || !side) return;
    var secs = Array.prototype.slice.call(app.querySelectorAll('.sbody .ssec')).sort(function (a, b) { return ord(a) - ord(b); });
    secs.forEach(function (el) { (mqPC.matches && el.classList.contains('side') ? side : main).appendChild(el); });
  }
  function ord(el) { var m = el.className.match(/\bo(\d)\b/); return m ? +m[1] : 9; }
  mqPC.addEventListener('change', placeSide);

  function viewArea(slug) {
    var st = stationBy[slug]; if (!st) return notFound();
    var ss = storesAt(slug); var slugs = ss.map(function (s) { return s.slug; });
    var pp = named.filter(function (p) { return slugs.indexOf(p.storeSlug) >= 0; }).concat(holders.filter(function (p) { return slugs.indexOf(p.storeSlug) >= 0; }));
    var h = '<div class="phead phead--area">' + backLink('#/', 'ホーム') + '<p class="eyebrow">' + ic('train') + esc(st.line) + (st.note ? ' · ' + esc(st.note) : '') + '</p><h1>' + esc(st.ja) + '<span>' + esc(st.en) + '</span></h1>' +
      '<p>店舗 ' + ss.length + ' 店 · スタイリスト ' + pp.filter(function (p) { return !p.placeholder; }).length + ' 人</p></div>';
    h += '<div class="chips chips--nav">' + stations.map(function (x) { return '<a href="#/area/' + x.slug + '" class="' + (x.slug === slug ? 'is-on' : '') + '">' + esc(x.ja) + '</a>'; }).join('') + '</div>';
    h += sectionHead('店舗', '#/salons?st=' + slug) + (ss.length ? '<div class="grid grid--stores">' + ss.map(storeCard).join('') + '</div>' : empty('この駅の店はまだありません'));
    h += sectionHead('スタイリスト', '#/stylists?st=' + slug) + (pp.length ? '<div class="grid grid--people">' + pp.map(stylistCard).join('') + '</div>' : empty('この駅のスタイリストはまだいません'));
    h += footer(); app.innerHTML = h;
  }

  function viewType(n) {
    var t = typeBy[n]; if (!t) return notFound();
    var ss = storesSorted.filter(function (s) { return s.type === t.id; });
    var h = '<div class="phead phead--type tcard--' + t.id + '" style="--tc:' + TYPE_COLOR[t.id] + '">' + backLink('#/', 'ホーム') +
      '<p class="eyebrow">型 ' + t.id + ' · ' + TYPE_EN[t.id] + '</p><h1>' + esc(t.name) + '</h1><p class="show">' + esc(t.show) + '</p>' +
      '<dl class="tspec"><div><dt>写真</dt><dd>' + esc(t.photo) + '</dd></div><div><dt>文字</dt><dd>' + esc(t.text) + '</dd></div><div><dt>色</dt><dd>' + esc(t.color) + '</dd></div></dl></div>';
    h += '<div class="chips chips--nav">' + BP.types.map(function (x) { return '<a href="#/type/' + x.id + '" class="' + (x.id === t.id ? 'is-on' : '') + '"><i style="--tc:' + TYPE_COLOR[x.id] + '"></i>' + x.id + ' ' + esc(x.name) + '</a>'; }).join('') + '</div>';
    h += sectionHead('この型の店', null, ss.length + ' 店') + (ss.length ? '<div class="grid grid--stores">' + ss.map(storeCard).join('') + '</div>' : empty('この型の店はまだありません'));
    h += footer(); app.innerHTML = h;
  }

  function viewStyles(q) {
    var tag = q.tag || '';
    var tagCount = {}; BP.works.forEach(function (w) { w.tags.forEach(function (t) { tagCount[t] = (tagCount[t] || 0) + 1; }); });
    var tags = Object.keys(tagCount).sort(function (a, b) { return tagCount[b] - tagCount[a]; });
    var list = BP.works.filter(function (w) { return !tag || w.tags.indexOf(tag) >= 0; });
    var h = '<div class="phead"><h1>作品</h1><p>新しい順。写真を押すと、店とスタイリストに進めます。</p></div>';
    h += '<div class="filters">' + chips('tag', tags.map(function (t) { return { v: t, l: t, n: tagCount[t] }; }), tag) + '</div>';
    h += '<p class="result"><b>' + list.length + '</b> 件</p>';
    h += '<div class="wall">' + list.map(function (w) { return workTile(w, BP.works.indexOf(w)); }).join('') + '</div>';
    h += footer(); app.innerHTML = h;
    bindChips('/styles', q);
  }

  function notFound() { app.innerHTML = '<div class="phead"><h1>ページが見つかりません</h1><p><a class="rowlink" href="#/">ホームへ戻る</a></p></div>'; }
  function empty(t) { return '<div class="emptybox">' + ic('nophoto', 'ic--ph') + esc(t) + '</div>'; }
  function footer() {
    return '<footer class="foot"><div class="foot__logo">Bangkok Japanese Beauty' + ic('pepper', 'logo__pep') + '</div>' +
      '<p>バンコクの日系美容院を、人と店から探せるサイト（仮称・モック）。</p><p class="small muted">店舗・作品の情報は beautybkk.net の掲載内容、型はポンさんの資料（11/27）より。「仮」はお店に未確認の情報です。</p></footer>';
  }

  /* ---------- 作品のシート ---------- */
  function openWork(id) {
    var w = BP.works.filter(function (x) { return x.id === id; })[0]; if (!w) return;
    var s = storeBy[w.storeSlug] || {}; var nm = namedOf(w.storeSlug);
    viewer.innerHTML = '<div class="viewer__bg" data-close></div><div class="viewer__sheet" role="dialog" aria-modal="true" aria-label="作品">' +
      '<button class="viewer__x" type="button" data-close aria-label="閉じる">' + ic('close') + '</button>' +
      '<div class="viewer__ph">' + img(w.img, w.title) + '</div><div class="viewer__bd"><p class="small muted">' + w.tags.map(esc).join(' · ') + '</p><h3>' + esc(w.title) + '</h3>' +
      storeMini(s) + (nm.length ? '<p class="h2">この店のスタイリスト</p><div class="faces faces--s">' + nm.map(function (p) { return '<a class="face" href="#/stylist/' + p.id + '"><span class="face__ph">' + (p.photo ? img(p.photo, p.name) : ic('face', 'ic--ph')) + '</span><b>' + esc(p.name) + '</b></a>'; }).join('') + '</div>' : '') +
      (w.source ? '<a class="rowlink small" href="' + esc(w.source) + '" target="_blank" rel="noopener">' + ic('works') + 'Beauty Bangkok の元の投稿' + ic('ext', 'ic--s') + '</a>' : '') + '</div></div>';
    showViewer();
  }
  function openPhoto(src, cap) {
    viewer.innerHTML = '<div class="viewer__bg" data-close></div><div class="viewer__sheet viewer__sheet--photo" role="dialog" aria-modal="true" aria-label="写真"><button class="viewer__x" type="button" data-close aria-label="閉じる">' + ic('close') + '</button><div class="viewer__ph">' + img(src, cap) + '</div><p class="small muted viewer__cap">' + esc(cap) + '</p></div>';
    showViewer();
  }
  function showViewer() { viewer.hidden = false; requestAnimationFrame(function () { viewer.classList.add('is-on'); }); document.body.classList.add('no-scroll'); }
  function closeViewer() { viewer.classList.remove('is-on'); document.body.classList.remove('no-scroll'); setTimeout(function () { viewer.hidden = true; viewer.innerHTML = ''; }, 200); }

  /* ---------- 横スクロールの自動送り（触ったら止める） ---------- */
  var railTimers = [];
  function startRail(rail, dots) {
    if (!rail) return;
    var items = rail.children; var paused = false;
    function idx() { var w = items[0] ? items[0].getBoundingClientRect().width : 1; return Math.round(rail.scrollLeft / (w + 12)); }
    function mark() { if (!dots) return; var k = idx(); Array.prototype.forEach.call(dots.children, function (d, i) { d.classList.toggle('is-on', i === k); }); }
    rail.addEventListener('scroll', function () { window.requestAnimationFrame(mark); }, { passive: true });
    ['pointerdown', 'touchstart', 'wheel'].forEach(function (ev) { rail.addEventListener(ev, function () { paused = true; }, { passive: true }); });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    railTimers.push(setInterval(function () {
      if (paused || document.hidden || !items.length) return;
      var k = idx() + 1; if (k >= items.length || rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) k = 0;
      rail.scrollTo({ left: items[k].offsetLeft - rail.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft || 0), behavior: 'smooth' });
    }, 4200));
  }

  /* ---------- 絞り込み ---------- */
  function bindChips(base, q) {
    app.querySelectorAll('.chips[data-chip]').forEach(function (g) {
      g.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var nq = {}; Object.keys(q).forEach(function (k) { nq[k] = q[k]; });
        nq[g.getAttribute('data-chip')] = b.getAttribute('data-v');
        var y = window.scrollY; setQuery(base, nq); render(true); window.scrollTo(0, y);
      });
    });
    // 選択中のチップが見えるように帯をずらす
    app.querySelectorAll('.chips .is-on').forEach(function (b) { var p = b.parentNode; if (b.offsetLeft > p.clientWidth - 60) p.scrollLeft = b.offsetLeft - 24; });
  }

  /* ---------- ルーター ---------- */
  function render(keepScroll) {
    railTimers.forEach(clearInterval); railTimers = [];
    bookbar.hidden = true; bookbar.innerHTML = ''; document.body.classList.remove('has-book');
    if (!viewer.hidden) closeViewer();
    var r = parseHash(), p = r.parts, tab = 'home';
    if (!p.length) viewHome();
    else if (p[0] === 'salons') { tab = 'salons'; viewSalons(r.q); }
    else if (p[0] === 'salon') { tab = 'salons'; viewSalon(p[1]); }
    else if (p[0] === 'stylists') { tab = 'stylists'; viewStylists(r.q); }
    else if (p[0] === 'stylist') { tab = 'stylists'; viewStylist(p[1]); }
    else if (p[0] === 'area') { tab = 'salons'; viewArea(p[1]); }
    else if (p[0] === 'type') { tab = 'salons'; viewType(Number(p[1])); }
    else if (p[0] === 'styles') { tab = 'styles'; viewStyles(r.q); }
    else notFound();
    document.querySelectorAll('[data-tab]').forEach(function (a) { var on = a.getAttribute('data-tab') === tab; a.classList.toggle('is-on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.body.setAttribute('data-view', p[0] || 'home');
    if (!keepScroll) window.scrollTo(0, 0);
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    var w = t.closest('[data-work]'); if (w) { openWork(w.getAttribute('data-work')); return; }
    var ph = t.closest('[data-src]'); if (ph) { openPhoto(ph.getAttribute('data-src'), ph.getAttribute('data-cap')); return; }
    if (t.closest('[data-close]')) { closeViewer(); return; }
    var c = t.closest('[data-clear]'); if (c) { history.replaceState(null, '', '#' + c.getAttribute('data-clear')); render(); return; }
    var lb = t.closest('.lang button'); if (lb && !lb.classList.contains('is-on')) { toast('このモックは日本語だけです（EN / TH は見た目のみ）'); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !viewer.hidden) closeViewer(); });
  viewer.addEventListener('click', function (e) { if (e.target.closest('a[href^="#"]')) closeViewer(); });
  window.addEventListener('hashchange', function () { render(); });
  render();
})();
