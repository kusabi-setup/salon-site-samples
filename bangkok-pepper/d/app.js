/* 案D「白いカタログ」 — すべて window.BP から描く。ハッシュルーティング #/... */
(function () {
  'use strict';
  var BP = window.BP;
  var app = document.getElementById('app');
  if (!BP) { app.innerHTML = '<p class="none">データを読み込めませんでした。</p>'; return; }

  // ---------- データの下ごしらえ ----------
  var storeMap = {}, stMap = {}, typeMap = {};
  BP.stores.forEach(function (s, i) { s._i = i; storeMap[s.slug] = s; });
  BP.stations.forEach(function (s) { stMap[s.slug] = s; });
  BP.types.forEach(function (t) { typeMap[t.id] = t; });
  var named = BP.stylists.filter(function (p) { return !p.placeholder; });
  var empties = BP.stylists.filter(function (p) { return p.placeholder; });

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ic(id, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function cover(s) { return (s.photos && (s.photos.cover || (s.photos.gallery || [])[0])) || null; }
  function photosOf(s) { var a = []; if (s.photos) { if (s.photos.cover) a.push(s.photos.cover); (s.photos.gallery || []).forEach(function (g) { if (a.indexOf(g) < 0) a.push(g); }); } return a; }
  function stNames(s) { return s.stations.map(function (x) { return stMap[x] ? stMap[x].ja : x; }).join('・'); }
  function staffOf(slug) { return BP.stylists.filter(function (p) { return p.storeSlug === slug; }); }
  function namedOf(slug) { return named.filter(function (p) { return p.storeSlug === slug; }); }
  function worksOf(slug) { return BP.works.filter(function (w) { return w.storeSlug === slug; }); }
  function hasSkill(p, sk) { return p.tags.some(function (t) { return t.indexOf(sk) >= 0; }); }
  function storeStation(slug) { var s = storeMap[slug]; return s ? s.stations : []; }
  function ph(kind, label) { return '<div class="ph">' + ic(kind === 'person' ? 'p-person' : 'p-salon') + '<em>' + esc(label || '写真準備中') + '</em></div>'; }
  function img(src, alt, cls) { return '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy"' + (cls ? ' class="' + cls + '"' : '') + '>'; }
  function kari(flag) { return flag ? '<span class="kari" title="店に未確認の仮の情報">仮</span>' : ''; }
  function reserveOf(s) {
    if (s.line) return { href: s.line, label: 'LINE で予約する', icon: 'i-chat', ext: true };
    if (s.tel) return { href: 'tel:' + s.tel.replace(/[^0-9+]/g, ''), label: '電話で予約する', icon: 'i-phone', ext: false };
    return null;
  }
  function reserveBtn(s, cls) {
    var r = reserveOf(s); if (!r) return '<span class="muted small">予約の連絡先は準備中です</span>';
    return '<a class="btn ' + (cls || '') + '" href="' + esc(r.href) + '"' + (r.ext ? ' target="_blank" rel="noopener"' : '') + '>' + ic(r.icon) + esc(r.label) + '</a>';
  }

  // ---------- ルーティング ----------
  function parse() {
    var h = location.hash.replace(/^#/, '') || '/';
    var qi = h.indexOf('?'), path = qi >= 0 ? h.slice(0, qi) : h, qs = qi >= 0 ? h.slice(qi + 1) : '';
    var q = {};
    qs.split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); });
    return { parts: path.split('/').filter(Boolean), q: q };
  }
  function qList(q, k) { return q[k] ? q[k].split(',').filter(Boolean) : []; }
  function buildHash(path, f) {
    var a = [];
    Object.keys(f).forEach(function (k) { var v = f[k]; if (Array.isArray(v) ? v.length : v) a.push(k + '=' + encodeURIComponent(Array.isArray(v) ? v.join(',') : v)); });
    return '#' + path + (a.length ? '?' + a.join('&') : '');
  }
  function replace(hash) { history.replaceState(null, '', hash); }

  var timer = null;
  function render() {
    if (timer) { clearInterval(timer); timer = null; }
    document.body.classList.remove('has-cta');
    var r = parse(), p = r.parts, nav = 'top', html;
    if (!p.length) html = viewTop(r.q);
    else if (p[0] === 'salons') { nav = 'salons'; html = viewList('salons', r.q); }
    else if (p[0] === 'stylists') { nav = 'stylists'; html = viewList('stylists', r.q); }
    else if (p[0] === 'stylist') { nav = 'stylists'; html = viewStylist(p[1]); }
    else if (p[0] === 'salon') { nav = 'salons'; html = viewSalon(p[1]); }
    else if (p[0] === 'area') { nav = 'salons'; html = viewArea(p[1]); }
    else if (p[0] === 'type') { nav = 'salons'; html = viewType(p[1]); }
    else if (p[0] === 'styles') { nav = 'styles'; html = viewStyles(r.q); }
    else html = notFound();
    app.innerHTML = '<div class="fade-in">' + html + '</div>';
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-nav') === nav); });
    if (after) { var f = after; after = null; f(); }
  }
  var after = null;
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });

  function notFound() { return '<div class="narrow"><p class="none">ページが見つかりません。<br><a class="clear" href="#/">トップへ戻る</a></p></div>'; }

  // ---------- 絞り込みのロジック ----------
  function matchStore(s, f) {
    if (f.st.length && !s.stations.some(function (x) { return f.st.indexOf(x) >= 0; })) return false;
    if (f.ty.length && f.ty.indexOf(String(s.type)) < 0) return false;
    if (f.sk.length || f.lg.length) return namedOf(s.slug).some(function (p) { return matchPerson(p, { st: [], ty: [], sk: f.sk, lg: f.lg }); });
    return true;
  }
  function matchPerson(p, f) {
    var st = storeStation(p.storeSlug), s = storeMap[p.storeSlug];
    if (f.st.length && !st.some(function (x) { return f.st.indexOf(x) >= 0; })) return false;
    if (f.ty.length && (!s || f.ty.indexOf(String(s.type)) < 0)) return false;
    if (f.sk.length && !f.sk.some(function (k) { return hasSkill(p, k); })) return false;
    if (f.lg.length && !f.lg.some(function (l) { return p.languages.indexOf(l) >= 0; })) return false;
    return true;
  }
  function fromQ(q) { return { st: qList(q, 'st'), ty: qList(q, 'ty'), sk: qList(q, 'sk'), lg: qList(q, 'lg') }; }
  var counts = {
    st: function (v) { return BP.stores.filter(function (s) { return s.stations.indexOf(v) >= 0; }).length; },
    ty: function (v) { return BP.stores.filter(function (s) { return String(s.type) === v; }).length; },
    sk: function (v) { return named.filter(function (p) { return hasSkill(p, v); }).length; },
    lg: function (v) { return named.filter(function (p) { return p.languages.indexOf(v) >= 0; }).length; }
  };
  var groups = {
    st: { label: '駅', unit: '店', opts: BP.stations.slice().sort(function (a, b) { return a.order - b.order; }).map(function (s) { return { v: s.slug, t: s.ja }; }) },
    ty: { label: '型', unit: '店', opts: BP.types.map(function (t) { return { v: String(t.id), t: t.name }; }) },
    sk: { label: '得意', unit: '人', opts: BP.skills.map(function (k) { return { v: k, t: k }; }) },
    lg: { label: '言葉', unit: '人', opts: BP.languages.map(function (l) { return { v: l, t: l }; }) }
  };
  function chipsHTML(key, f) {
    return groups[key].opts.map(function (o) {
      var n = counts[key](o.v), on = f[key].indexOf(o.v) >= 0;
      return '<button type="button" class="chip" data-f="' + key + '" data-v="' + esc(o.v) + '" aria-pressed="' + on + '"' + (n || on ? '' : ' disabled') + '>' + esc(o.t) + '<span class="c">' + n + '</span></button>';
    }).join('');
  }
  function toggle(f, key, v) { var a = f[key], i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else a.push(v); }
  function fCount(f) { return f.st.length + f.ty.length + f.sk.length + f.lg.length; }

  // ---------- 行（一覧の 1 件） ----------
  function storeRow(s) {
    var c = cover(s), t = typeMap[s.type], n = namedOf(s.slug).length, total = staffOf(s.slug).length;
    return '<li class="row"><a href="#/salon/' + esc(s.slug) + '">' +
      '<div class="thumb">' + (c ? img(c, s.name, 'sq') : ph('salon')) + '</div>' +
      '<div><h3>' + esc(s.name) + '</h3><span class="kana">' + esc(s.nameKana || '') + '</span>' +
      '<div class="meta"><span class="st">' + ic('i-train') + esc(stNames(s)) + '</span><span class="badge t">' + esc(t ? t.name : s.typeName) + '</span></div>' +
      '<div class="facts">' + (s.hours ? '<span>' + ic('i-clock') + '<span>' + esc(s.hours) + (s.closed ? '／定休 ' + esc(s.closed) : '') + '</span></span>' : '') + '</div>' +
      (s.blurb ? '<p class="blurb">' + esc(s.blurb) + '</p>' : '') +
      '<div class="foot"><span>' + (n ? 'スタイリスト ' + n + ' 人' : '<span class="gr">スタイリスト準備中</span>') + '</span>' + (s.listed ? '' : '<span class="gr">情報掲載のみ</span>') + '</div>' +
      '</div></a></li>';
  }
  function personRow(p) {
    var s = storeMap[p.storeSlug];
    if (p.placeholder) {
      return '<li class="row empty"><a href="#/salon/' + esc(p.storeSlug) + '">' +
        '<div class="thumb"><div class="box">' + ic('p-person') + '</div></div>' +
        '<div><h3>' + esc(s ? s.name : p.storeSlug) + '</h3><p>この店のスタイリスト情報は準備中</p>' +
        '<div class="meta" style="margin-top:8px"><span class="st small muted">' + ic('i-train') + esc(s ? stNames(s) : '') + '</span></div></div></a></li>';
    }
    return '<li class="row round"><a href="#/stylist/' + esc(p.id) + '">' +
      '<div class="thumb">' + (p.photo ? img(p.photo, p.name, 'sq') : ph('person')) + '</div>' +
      '<div><h3>' + esc(p.name) + kari(p.provisional) + '</h3><span class="kana">' + esc(p.role || '') + '</span>' +
      '<div class="meta"><span class="st">' + ic('i-store') + esc(s ? s.name : '') + '</span><span class="st">' + ic('i-train') + esc(s ? stNames(s) : '') + '</span></div>' +
      '<div class="tags">' + p.tags.slice(0, 3).map(function (t) { return '<span class="badge">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div class="foot"><span class="gr">話せる言葉</span><span>' + esc(p.languages.join(' / ')) + '</span></div>' +
      '</div></a></li>';
  }
  function tile(w, cap) {
    var s = storeMap[w.storeSlug];
    return '<a class="tile" href="#/salon/' + esc(w.storeSlug) + '" title="' + esc(w.title) + '">' + img(w.img, w.title) + (cap !== false ? '<span class="cap">' + esc(s ? s.name : '') + '</span>' : '') + '</a>';
  }
  function sortStores(list, mode) {
    return list.slice().sort(function (a, b) {
      if (mode === 'station') {
        var oa = stMap[a.stations[0]] ? stMap[a.stations[0]].order : 99, ob = stMap[b.stations[0]] ? stMap[b.stations[0]].order : 99;
        if (oa !== ob) return oa - ob;
        return a.name.localeCompare(b.name);
      }
      if (a.listed !== b.listed) return a.listed ? -1 : 1;
      return a._i - b._i;
    });
  }

  // ---------- トップ ----------
  var topState = null;
  function viewTop(q) {
    topState = { mode: q.m === 'salon' ? 'salon' : 'person', f: fromQ(q) };
    var types = BP.types.map(function (t) {
      var n = BP.stores.filter(function (s) { return s.type === t.id; }).length;
      return '<li><a href="#/type/' + t.id + '"><span class="no">' + t.id + '</span><span><span class="nm">' + esc(t.name) + '</span><span class="sh">' + esc(t.show) + '</span></span><span class="ct">' + n + ' 店' + ic('i-arrow') + '</span></a></li>';
    }).join('');
    var stations = BP.stations.slice().sort(function (a, b) { return a.order - b.order; }).map(function (s) {
      return '<a href="#/area/' + s.slug + '"><span style="display:block"><span style="display:block;font-size:13px;color:var(--ink);letter-spacing:.04em">' + esc(s.ja) + '</span><span>' + esc(s.line + ' ' + s.en) + '</span></span><b>' + counts.st(s.slug) + '</b></a>';
    }).join('');
    after = function () { updateTop(); };
    return '<div class="wrap"><div class="topgrid">' +
      '<section class="search" aria-labelledby="sh">' +
        '<h1 id="sh">バンコクの日系美容院</h1><p class="lead">' + BP.stores.length + ' 店・' + named.length + ' 人のスタイリスト（準備中を含め ' + BP.stylists.length + ' 枠）から、条件で絞って比べられます。</p>' +
        '<div class="seg" role="tablist">' +
          '<button type="button" role="tab" data-mode="person" aria-selected="' + (topState.mode === 'person') + '">' + ic('i-person') + '人で探す</button>' +
          '<button type="button" role="tab" data-mode="salon" aria-selected="' + (topState.mode === 'salon') + '">' + ic('i-store') + '店で探す</button>' +
        '</div>' +
        '<div class="frows" id="topf"></div>' +
        '<div class="result"><p class="count" id="topcount" aria-live="polite"></p><a class="btn fill" id="topgo" href="#/stylists">' + ic('i-search') + '<span>見る</span></a></div>' +
        '<p style="text-align:right;margin-top:-8px"><button type="button" class="clear" id="topclear">条件をクリア</button></p>' +
      '</section>' +
      '<div class="side">' +
        '<section class="sec"><div class="sec-h"><h2>新着の作品<span class="en">NEW WORKS</span></h2><a class="more" href="#/styles">すべて ' + BP.works.length + ' 件' + ic('i-arrow') + '</a></div>' +
          '<div class="tiles">' + BP.works.slice(0, 9).map(function (w) { return tile(w); }).join('') + '</div></section>' +
      '</div></div>' +
      '<section class="sec"><div class="sec-h"><h2>8 つの型から探す<span class="en">TYPES</span></h2><a class="more" href="#/salons">店舗一覧' + ic('i-arrow') + '</a></div>' +
        '<ul class="tlist tlist-2">' + types + '</ul></section>' +
      '<section class="sec"><div class="sec-h"><h2>駅から探す<span class="en">STATIONS</span></h2><span class="small muted">店舗数</span></div>' +
        '<div class="stab">' + stations + '</div></section>' +
      '</div>';
  }
  function updateTop() {
    var st = topState, f = st.f, order = st.mode === 'person' ? ['sk', 'lg', 'st', 'ty'] : ['st', 'ty', 'sk', 'lg'];
    var box = document.getElementById('topf'); if (!box) return;
    var sx = {}; box.querySelectorAll('.chips').forEach(function (c) { sx[c.getAttribute('data-k')] = c.scrollLeft; });
    box.innerHTML = order.map(function (k) { return '<div class="frow"><b>' + groups[k].label + '</b><div class="chips" data-k="' + k + '">' + chipsHTML(k, f) + '</div></div>'; }).join('');
    box.querySelectorAll('.chips').forEach(function (c) { c.scrollLeft = sx[c.getAttribute('data-k')] || 0; });
    var ns = BP.stores.filter(function (s) { return matchStore(s, f); }).length;
    var np = named.filter(function (p) { return matchPerson(p, f); }).length;
    document.getElementById('topcount').innerHTML = st.mode === 'person'
      ? '<b>' + np + '</b>人<span class="slash">/</span><b>' + ns + '</b>店'
      : '<b>' + ns + '</b>店<span class="slash">/</span><b>' + np + '</b>人';
    var go = document.getElementById('topgo');
    go.href = buildHash(st.mode === 'person' ? '/stylists' : '/salons', f);
    go.querySelector('span').textContent = st.mode === 'person' ? 'スタイリストを見る' : '店舗を見る';
    document.querySelectorAll('.seg button').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-mode') === st.mode); });
    var q = { m: st.mode === 'salon' ? 'salon' : '', st: f.st, ty: f.ty, sk: f.sk, lg: f.lg };
    replace(buildHash('/', q));
  }

  // ---------- 一覧（店舗・スタイリスト） ----------
  var listState = null;
  function viewList(kind, q) {
    var keys = kind === 'salons' ? ['st', 'ty', 'sk', 'lg'] : ['sk', 'lg', 'st', 'ty'];
    listState = { kind: kind, f: fromQ(q), sort: q.sort === 'station' ? 'station' : 'listed', keys: keys };
    var title = kind === 'salons' ? '店舗' : 'スタイリスト';
    var lead = kind === 'salons' ? '駅と型で絞り込めます。掲載店を先に表示しています。' : '得意なこと・話せる言葉・駅で絞り込めます。準備中の店は後ろに並びます。';
    var fg = keys.map(function (k) { return '<div class="fgroup"><h3>' + groups[k].label + '</h3><div class="chips" data-k="' + k + '"></div></div>'; }).join('');
    after = function () { updateList(); };
    return '<div class="wrap">' +
      '<div class="crumb"><a href="#/">トップ</a>' + ic('i-arrow') + '<span>' + title + '一覧</span></div>' +
      '<div class="lhead"><h1>' + title + '</h1><p>' + lead + '</p></div>' +
      '<div class="lgrid">' +
        '<aside class="fpanel" aria-label="絞り込み"><div class="fp-h"><b style="font-weight:500;letter-spacing:.12em">絞り込み</b><button type="button" class="clear" data-clear>クリア</button></div>' + fg + '</aside>' +
        '<div>' +
          '<div class="toolbar"><span class="n" id="lcount"></span>' +
            (kind === 'salons' ? '<div class="sort" role="group" aria-label="並べ替え"><button type="button" data-sort="listed">掲載店を先</button><button type="button" data-sort="station">駅順</button></div>' : '') +
            '<button type="button" class="ftoggle" data-sheet>' + ic('i-filter') + '絞り込み<b id="fnum"></b></button>' +
          '</div>' +
          '<div class="actchips" id="act"></div>' +
          '<ul class="rows" id="rows"></ul>' +
        '</div>' +
      '</div></div>' +
      '<div class="sheet" id="sheet" aria-hidden="true"><div class="bd" data-close></div><div class="pn" role="dialog" aria-label="絞り込み">' +
        '<div class="pn-h"><b>絞り込み</b><button type="button" data-close aria-label="閉じる">' + ic('i-close') + '</button></div>' + fg +
        '<div class="pn-f"><button type="button" class="clear" data-clear>クリア</button><button type="button" class="btn fill" data-close id="sheetgo">表示する</button></div>' +
      '</div></div>';
  }
  function updateList() {
    var L = listState, f = L.f;
    document.querySelectorAll('.chips[data-k]').forEach(function (c) { var k = c.getAttribute('data-k'); var sx = c.scrollLeft; c.innerHTML = chipsHTML(k, f); c.scrollLeft = sx; });
    var rows = document.getElementById('rows'), html = '', n = 0, label;
    if (L.kind === 'salons') {
      var list = sortStores(BP.stores.filter(function (s) { return matchStore(s, f); }), L.sort);
      n = list.length; label = '<b>' + n + '</b>店';
      html = list.map(storeRow).join('');
      document.querySelectorAll('[data-sort]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sort') === L.sort); });
    } else {
      var ps = named.filter(function (p) { return matchPerson(p, f); });
      var es = (f.sk.length || f.lg.length) ? [] : empties.filter(function (p) { return matchPerson(p, f); })
        .sort(function (a, b) { var sa = storeMap[a.storeSlug], sb = storeMap[b.storeSlug]; if (sa.listed !== sb.listed) return sa.listed ? -1 : 1; return sa._i - sb._i; });
      n = ps.length; label = '<b>' + ps.length + '</b>人' + (es.length ? '<span class="xs" style="margin-left:8px">＋準備中 ' + es.length + ' 店</span>' : '');
      html = ps.map(personRow).join('') + (es.length ? '<li class="listsplit">スタイリスト情報 準備中の店</li>' + es.map(personRow).join('') : '');
      if (!ps.length && !es.length) html = '';
    }
    rows.innerHTML = html || '<li class="none" style="grid-column:1/-1">条件に合う' + (L.kind === 'salons' ? '店舗' : 'スタイリスト') + 'がありません。<br><button type="button" class="clear" data-clear>条件をクリア</button></li>';
    document.getElementById('lcount').innerHTML = label;
    var fc = fCount(f);
    document.getElementById('fnum').textContent = fc ? ' ' + fc : '';
    var sg = document.getElementById('sheetgo'); if (sg) sg.textContent = (L.kind === 'salons' ? n + ' 店' : n + ' 人') + 'を表示';
    var act = [];
    L.keys.forEach(function (k) { f[k].forEach(function (v) { var o = groups[k].opts.filter(function (x) { return x.v === v; })[0]; act.push('<button type="button" class="chip" aria-pressed="true" data-f="' + k + '" data-v="' + esc(v) + '">' + esc(groups[k].label + '：' + (o ? o.t : v)) + ic('i-close') + '</button>'); }); });
    document.getElementById('act').innerHTML = act.join('');
    replace(buildHash('/' + L.kind, { st: f.st, ty: f.ty, sk: f.sk, lg: f.lg, sort: L.sort === 'station' ? 'station' : '' }));
  }

  // ---------- スタイリスト詳細 ----------
  function viewStylist(id) {
    var p = BP.stylists.filter(function (x) { return x.id === id; })[0];
    if (!p) return notFound();
    var s = storeMap[p.storeSlug];
    var crumb = '<div class="crumb"><a href="#/">トップ</a>' + ic('i-arrow') + '<a href="#/stylists">スタイリスト</a>' + ic('i-arrow') + '<span>' + esc(p.name || '準備中') + '</span></div>';
    if (p.placeholder) {
      return '<div class="narrow">' + crumb + '<div class="dt-top"><div class="pcard empty"><div class="box">' + ic('p-person') + '</div></div>' +
        '<div class="dt-name"><span class="kana">' + esc(s.name) + '</span><h1>スタイリスト情報 準備中</h1><p class="one muted">この店のスタイリスト情報は準備中です。店舗ページから予約できます。</p>' +
        '<div style="margin-top:24px">' + reserveBtn(s, 'block') + '</div></div></div>' +
        '<section class="dsec"><h2>所属店</h2>' + storeCard(s) + '</section></div>';
    }
    var works = p.works && p.works.length ? p.works.map(function (src) { return { img: src, title: p.name + ' の作品', storeSlug: p.storeSlug }; }) : worksOf(p.storeSlug);
    var worksFromStore = !(p.works && p.works.length);
    document.body.classList.add('has-cta');
    return '<div class="narrow">' + crumb +
      '<div class="dt-top">' +
        '<div>' + (p.photo ? img(p.photo, p.name, 'sq') : ph('person')) + '</div>' +
        '<div class="dt-name">' +
          '<span class="role">' + esc(p.role || 'STYLIST') + '</span>' +
          '<h1>' + esc(p.name) + '</h1>' +
          '<div class="meta"><a class="st" href="#/salon/' + esc(s.slug) + '">' + ic('i-store') + esc(s.name) + '</a><span class="st">' + ic('i-train') + esc(stNames(s)) + '</span></div>' +
          (p.oneLiner ? '<p class="one">' + esc(p.oneLiner) + kari(p.provisional) + '</p>' : '') +
          '<dl class="dl" style="margin-top:16px">' +
            '<dt>得意</dt><dd><div class="tags" style="margin-top:0">' + p.tags.map(function (t) { return '<span class="badge t">' + esc(t) + '</span>'; }).join('') + kari(p.provisional) + '</div></dd>' +
            '<dt>話せる言葉</dt><dd>' + esc(p.languages.join(' / ')) + kari(p.provisional) + '</dd>' +
            '<dt>Instagram</dt><dd>' + (p.instagram ? '<a href="' + esc(p.instagram) + '" target="_blank" rel="noopener">' + esc(p.instagram.replace(/^https?:\/\/(www\.)?/, '').replace(/\?.*$/, '')) + '</a>' : '<span class="muted">未登録</span>') + '</dd>' +
          '</dl>' +
          '<div style="margin-top:24px">' + reserveBtn(s, 'block') + '<p class="xs muted" style="margin-top:8px;text-align:center">' + esc(s.name) + ' の窓口につながります。指名は「' + esc(p.name) + '」とお伝えください。</p></div>' +
          (p.provisional ? '<p class="xs muted" style="margin-top:16px">' + kari(true).replace('margin-left:6px', '') + ' の印は、店に確認中の仮の情報です。</p>' : '') +
        '</div>' +
      '</div>' +
      '<section class="dsec"><h2>作品<small>' + (worksFromStore ? '店の作品から' : works.length + ' 点') + '</small></h2>' +
        (works.length ? '<div class="wgrid">' + works.map(function (w) { return '<a class="tile" href="#/salon/' + esc(s.slug) + '">' + img(w.img, w.title) + '</a>'; }).join('') + '</div>' : '<p class="none">作品は準備中です。</p>') +
      '</section>' +
      '<section class="dsec"><h2>所属店</h2>' + storeCard(s) + '</section>' +
      '</div>' + stickyCta(s, p.name + '（' + s.name + '）');
  }
  function storeCard(s) {
    var c = cover(s);
    return '<a class="storecard" href="#/salon/' + esc(s.slug) + '">' + (c ? img(c, s.name) : ph('salon', '準備中')) +
      '<span><b>' + esc(s.name) + '</b><span>' + esc(stNames(s)) + '・' + esc(s.typeName) + (s.hours ? '・' + esc(s.hours) : '') + '</span></span>' + ic('i-arrow') + '</a>';
  }
  function stickyCta(s, who) {
    var r = reserveOf(s); if (!r) return '';
    return '<div class="sticky-cta"><span class="who"><b>' + esc(who) + '</b>' + esc(stNames(s)) + '</span>' + reserveBtn(s, 'fill') + '</div>';
  }

  // ---------- 店舗ページ（定型） ----------
  function viewSalon(slug) {
    var s = storeMap[slug]; if (!s) return notFound();
    var t = typeMap[s.type], pics = photosOf(s), staff = staffOf(slug), works = worksOf(slug);
    var gal;
    if (pics.length) {
      gal = '<div class="gal"><div class="gal-main"><img id="galimg" src="' + esc(pics[0]) + '" alt="' + esc(s.name) + '"><span class="gal-ctr" id="galctr">1 / ' + pics.length + '</span></div>' +
        (pics.length > 1 ? '<div class="gal-th">' + pics.slice(0, 10).map(function (src, i) { return '<button type="button" data-gal="' + i + '" aria-label="写真 ' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : '') + '>' + img(src, '') + '</button>'; }).join('') + '</div>' : '') + '</div>';
      if (pics.length > 1) after = function () { startGallery(pics.slice(0, 10)); };
    } else gal = ph('salon');
    var hp = s.sampleHp ? { url: s.sampleHp, t: '店の HP を見る', d: '8 つの型「' + (t ? t.name : s.typeName) + '」で作った、この店の HP（別ページ）' }
      : s.web ? { url: s.web, t: '店の HP を見る', d: 'お店の公式サイト（別ページ）。8 つの型の HP は準備中です' }
      : s.bbUrl ? { url: s.bbUrl, t: '店の HP を見る', d: 'HP は準備中です。いまは Beauty Bangkok の掲載ページへ' } : null;
    var mapQ = encodeURIComponent(s.address || s.name);
    var r = reserveOf(s);
    document.body.classList.add('has-cta');
    var info = [['住所', esc(s.address || '—')], ['電話', s.tel ? '<a href="tel:' + esc(s.tel.replace(/[^0-9+]/g, '')) + '">' + esc(s.tel) + '</a>' : '—'], ['営業時間', esc(s.hours || '—')], ['定休日', esc(s.closed || '—')]];
    if (s.instagram) info.push(['Instagram', '<a href="' + esc(s.instagram) + '" target="_blank" rel="noopener">開く</a>']);
    if (s.facebook) info.push(['Facebook', '<a href="' + esc(s.facebook) + '" target="_blank" rel="noopener">開く</a>']);
    return '<div class="narrow">' +
      '<div class="crumb"><a href="#/">トップ</a>' + ic('i-arrow') + '<a href="#/salons">店舗</a>' + ic('i-arrow') + '<span>' + esc(s.name) + '</span></div>' +
      '<div class="dt-top">' + gal +
        '<div class="dt-name"><span class="kana">' + esc(s.nameKana || '') + '</span><h1>' + esc(s.name) + '</h1>' +
          '<div class="meta">' + s.stations.map(function (x) { return '<a class="st" href="#/area/' + x + '">' + ic('i-train') + esc(stMap[x] ? stMap[x].ja : x) + '</a>'; }).join('') +
          '<a class="badge t" href="#/type/' + s.type + '">' + esc(t ? t.name : s.typeName) + '</a>' + kari(s.typeProvisional) + '</div>' +
          (s.blurb ? '<p class="one">' + esc(s.blurb) + '</p>' : '') +
          (s.desc ? '<details><summary>店の紹介を読む' + ic('i-arrow') + '</summary>' + (s.catch ? '<p style="color:var(--ink)">' + esc(s.catch) + '</p>' : '') + '<p>' + esc(s.desc) + '</p></details>' : '') +
          '<div style="margin-top:24px">' + reserveBtn(s, 'block') + '</div>' +
        '</div>' +
      '</div>' +
      '<section class="dsec"><h2>基本情報</h2><dl class="dl">' + info.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl></section>' +
      '<section class="dsec"><h2>この店のスタイリスト<small>' + (namedOf(slug).length ? namedOf(slug).length + ' 人' : '準備中') + '</small></h2><div class="cards">' +
        staff.map(function (p) {
          if (p.placeholder) return '<div class="pcard empty"><div class="box">' + ic('p-person') + '</div><b class="muted">準備中</b><span>この店のスタイリスト情報は準備中</span></div>';
          return '<a class="pcard" href="#/stylist/' + esc(p.id) + '">' + (p.photo ? img(p.photo, p.name) : ph('person')) + '<b>' + esc(p.name) + kari(p.provisional) + '</b><span>' + esc(p.tags.slice(0, 2).join('・')) + '</span></a>';
        }).join('') + '</div></section>' +
      '<section class="dsec"><h2>この店の作品<small>' + (works.length ? works.length + ' 件' : '') + '</small></h2>' +
        (works.length ? '<div class="wgrid">' + works.map(function (w) { return '<a class="tile" href="' + esc(w.source) + '" target="_blank" rel="noopener" title="' + esc(w.title) + '">' + img(w.img, w.title) + '</a>'; }).join('') + '</div>' : '<p class="small muted" style="padding:16px 0">作品は準備中です。</p>') +
      '</section>' +
      '<div class="twocol">' +
        '<section class="dsec"><h2>アクセス</h2><dl class="dl"><dt>最寄り駅</dt><dd>' + esc(s.stationText || stNames(s)) + '</dd><dt>住所</dt><dd>' + esc(s.address || '—') + '</dd></dl>' +
          '<a class="maplink" href="https://www.google.com/maps/search/?api=1&query=' + mapQ + '" target="_blank" rel="noopener">' + ic('i-pin') + 'Google マップで開く</a></section>' +
        '<section class="dsec"><h2>ご予約</h2><div class="reserve"><p>' + (r && r.ext ? '店の LINE 公式アカウントで予約・相談ができます。' : '電話で予約できます。') + '</p>' + reserveBtn(s) +
          (r && r.ext && s.tel ? '<p class="tel">電話 <a href="tel:' + esc(s.tel.replace(/[^0-9+]/g, '')) + '">' + esc(s.tel) + '</a></p>' : '') + '</div></section>' +
      '</div>' +
      (hp ? '<section class="dsec"><h2>店の HP</h2><div class="hpbox"><a href="' + esc(hp.url) + '" target="_blank" rel="noopener"><span class="ic">' + ic('i-layout') + '</span><span><b>' + hp.t + '</b><span>' + esc(hp.d) + '</span><span class="url">' + esc(hp.url.replace(/^https?:\/\//, '')) + '</span></span>' + ic('i-ext') + '</a></div></section>' : '') +
      '<section class="dsec"><h2>口コミ・おすすめ商品</h2><div class="slots">' +
        '<div class="slot">' + ic('i-star') + '<span><b>口コミ</b><span>準備中</span></span></div>' +
        '<div class="slot">' + ic('i-bottle') + '<span><b>おすすめ商品</b><span>準備中</span></span></div>' +
      '</div></section>' +
      '</div>' + stickyCta(s, s.name);
  }
  function startGallery(pics) {
    var i = 0, im = document.getElementById('galimg'), ctr = document.getElementById('galctr');
    function show(n) {
      i = (n + pics.length) % pics.length;
      im.style.opacity = 0;
      setTimeout(function () { im.src = pics[i]; im.style.opacity = 1; }, 180);
      ctr.textContent = (i + 1) + ' / ' + pics.length;
      document.querySelectorAll('[data-gal]').forEach(function (b) { b.setAttribute('aria-current', +b.getAttribute('data-gal') === i); });
    }
    timer = setInterval(function () { show(i + 1); }, 4000);
    app.querySelector('.gal').addEventListener('click', function (e) {
      var b = e.target.closest('[data-gal]');
      if (b) { show(+b.getAttribute('data-gal')); }
      else if (e.target.closest('.gal-main')) { show(i + 1); }
      else return;
      clearInterval(timer); timer = setInterval(function () { show(i + 1); }, 6000);
    });
  }

  // ---------- 駅・型・作品 ----------
  function viewArea(slug) {
    var st = stMap[slug]; if (!st) return notFound();
    var stores = sortStores(BP.stores.filter(function (s) { return s.stations.indexOf(slug) >= 0; }), 'listed');
    var ppl = named.filter(function (p) { return storeStation(p.storeSlug).indexOf(slug) >= 0; });
    var others = BP.stations.slice().sort(function (a, b) { return a.order - b.order; }).map(function (x) { return '<a class="chip" href="#/area/' + x.slug + '" aria-pressed="' + (x.slug === slug) + '">' + esc(x.ja) + '</a>'; }).join('');
    return '<div class="wrap">' +
      '<div class="crumb"><a href="#/">トップ</a>' + ic('i-arrow') + '<span>駅から探す</span></div>' +
      '<div class="rail">' + others + '</div>' +
      '<div class="hero-s"><span class="xs muted" style="letter-spacing:.24em">' + esc(st.line + ' / ' + st.en) + '</span><h1>' + esc(st.ja) + '</h1>' + (st.note ? '<p>' + esc(st.note) + '</p>' : '') +
        '<p>店舗 ' + stores.length + ' 店・スタイリスト ' + ppl.length + ' 人</p></div>' +
      (ppl.length ? '<section class="sec"><div class="sec-h"><h2>この駅のスタイリスト</h2><a class="more" href="' + buildHash('/stylists', { st: [slug] }) + '">一覧で見る' + ic('i-arrow') + '</a></div><div class="cards">' +
        ppl.map(function (p) { var s = storeMap[p.storeSlug]; return '<a class="pcard" href="#/stylist/' + esc(p.id) + '">' + (p.photo ? img(p.photo, p.name) : ph('person')) + '<b>' + esc(p.name) + '</b><span>' + esc(s.name) + '</span></a>'; }).join('') + '</div></section>' : '') +
      '<section class="sec"><div class="sec-h"><h2>この駅の店舗<span class="en">' + stores.length + '</span></h2><a class="more" href="' + buildHash('/salons', { st: [slug] }) + '">絞り込みで見る' + ic('i-arrow') + '</a></div><ul class="rows">' + stores.map(storeRow).join('') + '</ul></section>' +
      '</div>';
  }
  function viewType(id) {
    var t = typeMap[+id]; if (!t) return notFound();
    var stores = sortStores(BP.stores.filter(function (s) { return s.type === t.id; }), 'listed');
    var others = BP.types.map(function (x) { return '<a class="chip" href="#/type/' + x.id + '" aria-pressed="' + (x.id === t.id) + '">' + x.id + ' ' + esc(x.name) + '</a>'; }).join('');
    return '<div class="wrap">' +
      '<div class="crumb"><a href="#/">トップ</a>' + ic('i-arrow') + '<span>8 つの型</span></div>' +
      '<div class="rail">' + others + '</div>' +
      '<div class="hero-s"><span class="no">' + t.id + '</span><h1>' + esc(t.name) + '</h1><p style="color:var(--ink)">' + esc(t.show) + '</p></div>' +
      '<section class="sec"><div class="sec-h"><h2>この型の HP のつくり</h2></div><dl class="dl typeguide" style="display:grid">' +
        '<div class="dl"><dt>写真</dt><dd>' + esc(t.photo) + '</dd></div><div class="dl"><dt>文字</dt><dd>' + esc(t.text) + '</dd></div>' +
        '<div class="dl"><dt>色</dt><dd>' + esc(t.color) + '</dd></div><div class="dl"><dt>参考</dt><dd><div class="bench">' + t.benchmarks.map(function (b) { return '<span class="badge n">' + esc(b) + '</span>'; }).join('') + '</div></dd></div>' +
      '</dl></section>' +
      '<section class="sec"><div class="sec-h"><h2>この型の店舗<span class="en">' + stores.length + '</span></h2><a class="more" href="' + buildHash('/salons', { ty: [String(t.id)] }) + '">絞り込みで見る' + ic('i-arrow') + '</a></div>' +
        (stores.length ? '<ul class="rows">' + stores.map(storeRow).join('') + '</ul>' : '<p class="none">この型の店舗はまだありません。</p>') + '</section>' +
      '</div>';
  }
  function viewStyles(q) {
    var freq = {};
    BP.works.forEach(function (w) { (w.tags || []).forEach(function (t) { freq[t] = (freq[t] || 0) + 1; }); });
    var tags = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).slice(0, 12);
    var cur = q.tag || '';
    var list = cur ? BP.works.filter(function (w) { return (w.tags || []).indexOf(cur) >= 0; }) : BP.works;
    return '<div class="wrap">' +
      '<div class="crumb"><a href="#/">トップ</a>' + ic('i-arrow') + '<span>作品</span></div>' +
      '<div class="lhead"><h1>作品</h1><p>新しい順に ' + BP.works.length + ' 件。写真をタップすると店舗ページへ移ります。</p></div>' +
      '<div class="wfilter"><a class="chip" href="#/styles" aria-pressed="' + !cur + '">すべて<span class="c">' + BP.works.length + '</span></a>' +
        tags.map(function (t) { return '<a class="chip" href="' + buildHash('/styles', { tag: t }) + '" aria-pressed="' + (t === cur) + '">' + esc(t) + '<span class="c">' + freq[t] + '</span></a>'; }).join('') + '</div>' +
      '<div class="wtiles">' + list.map(function (w) { var s = storeMap[w.storeSlug]; return '<a class="tile" href="#/salon/' + esc(w.storeSlug) + '">' + img(w.img, w.title) + '<span class="cap">' + esc(s ? s.name : '') + '</span></a>'; }).join('') + '</div>' +
      '</div>';
  }

  // ---------- 操作 ----------
  app.addEventListener('click', function (e) {
    var el;
    if ((el = e.target.closest('.seg [data-mode]')) && topState) {
      topState.mode = el.getAttribute('data-mode'); updateTop(); return;
    }
    if ((el = e.target.closest('button[data-f]'))) {
      var k = el.getAttribute('data-f'), v = el.getAttribute('data-v');
      var r = parse();
      if (!r.parts.length && topState) { toggle(topState.f, k, v); updateTop(); }
      else if (listState) { toggle(listState.f, k, v); updateList(); }
      return;
    }
    if (e.target.closest('#topclear') && topState) { topState.f = { st: [], ty: [], sk: [], lg: [] }; updateTop(); return; }
    if (e.target.closest('[data-clear]') && listState) { listState.f = { st: [], ty: [], sk: [], lg: [] }; updateList(); return; }
    if ((el = e.target.closest('[data-sort]')) && listState) { listState.sort = el.getAttribute('data-sort'); updateList(); return; }
    if (e.target.closest('[data-sheet]')) { var sh = document.getElementById('sheet'); sh.classList.add('open'); sh.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; return; }
    if (e.target.closest('[data-close]')) { var s2 = document.getElementById('sheet'); s2.classList.remove('open'); s2.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; window.scrollTo({ top: 0 }); return; }
  });

  render();
})();
