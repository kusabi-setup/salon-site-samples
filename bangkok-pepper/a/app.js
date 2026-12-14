/* Bangkok Japanese Beauty 案A「雑誌」 — すべて window.BP から描く */
(function () {
  'use strict';
  var BP = window.BP;
  var app = document.getElementById('app');
  var hd = document.getElementById('hd');
  if (!BP) { app.innerHTML = '<p class="empty">データを読み込めませんでした。</p>'; return; }

  /* ---------- index ---------- */
  var storeBy = {}, stationBy = {}, typeBy = {};
  BP.stores.forEach(function (s) { storeBy[s.slug] = s; });
  BP.stations.forEach(function (s) { stationBy[s.slug] = s; });
  BP.types.forEach(function (t) { typeBy[t.id] = t; });
  var named = BP.stylists.filter(function (p) { return !p.placeholder; });
  var vacant = BP.stylists.filter(function (p) { return p.placeholder; });
  var stores = BP.stores.slice().sort(function (a, b) { return (b.listed ? 1 : 0) - (a.listed ? 1 : 0); });
  var works = BP.works.slice(); // 新しい順で並んでいる
  function stylistsOf(slug) { return named.filter(function (p) { return p.storeSlug === slug; }); }
  function vacantOf(slug) { return vacant.filter(function (p) { return p.storeSlug === slug; }); }
  function worksOf(slug) { return works.filter(function (w) { return w.storeSlug === slug; }); }
  function stylistOfWork(w) {
    return named.filter(function (p) { return (p.works || []).indexOf(w.img) >= 0; })[0] || null;
  }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ic(id, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function img(src, alt, eager) { return '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '"' + (eager ? '' : ' loading="lazy"') + ' decoding="async">'; }
  function noimg(kind, label) {
    return '<div class="noimg">' + ic(kind === 'person' ? 'person' : 'store') + (label ? '<b>' + esc(label) + '</b>' : '') + '<i>写真準備中</i></div>';
  }
  function ph(src, kind, label, eager) { return '<div class="ph">' + (src ? img(src, label, eager) : noimg(kind, label)) + '</div>'; }
  function cover(s) { return s.photos && (s.photos.cover || (s.photos.gallery || [])[0]) || null; }
  function stNames(s) { return (s.stations || []).map(function (k) { return stationBy[k] ? stationBy[k].ja : k; }).join('・'); }
  function typeLabel(s) { return '型 ' + s.type + ' ' + s.typeName; }
  function kari(on) { return on ? '<span class="kari" title="店に未確認の仮の情報">仮</span>' : ''; }
  function bookHref(s) { return s.line ? s.line : (s.tel ? 'tel:' + s.tel.replace(/[^\d+]/g, '') : null); }
  function bookBtn(s) {
    var h = bookHref(s);
    if (!h) return '<p class="small">予約の連絡先は準備中です</p>';
    var line = !!s.line;
    return '<a class="btn" href="' + esc(h) + '"' + (line ? ' target="_blank" rel="noopener"' : '') + '>' + ic(line ? 'chat' : 'phone') + (line ? 'LINE で予約する' : '電話で予約する') + '</a>' +
      '<p class="btn-note">' + (line ? esc(s.name) + ' の LINE が開きます' : esc(s.tel)) + '</p>';
  }
  function parseQuery(q) { var o = {}; (q || '').split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); o[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); }); return o; }
  function buildHash(path, q) {
    var parts = Object.keys(q).filter(function (k) { return q[k]; }).map(function (k) { return k + '=' + encodeURIComponent(q[k]); });
    return '#' + path + (parts.length ? '?' + parts.join('&') : '');
  }
  function secH(ja, en, more) {
    return '<div class="sec-h"><h2><span class="en">' + en + '</span>' + ja + '</h2>' + (more ? '<a class="more" href="' + more[0] + '">' + more[1] + ic('arrow') + '</a>' : '') + '</div>';
  }
  function footer() {
    return '<footer class="ft"><a class="logo" href="#/">Bangkok Japanese Beauty</a><p>バンコクの日系美容院とスタイリスト<br>名称・ロゴは仮です。掲載内容は beautybkk.net の情報をもとにしています。</p></footer>';
  }

  /* ---------- parts ---------- */
  function salonCard(s, wide) {
    var n = stylistsOf(s.slug).length;
    var staff = n ? 'スタイリスト ' + n + ' 人' : (vacantOf(s.slug).length ? 'スタイリスト準備中' : '');
    return '<a class="scard' + (wide ? ' wide' : '') + '" href="#/salon/' + s.slug + '">' + ph(cover(s), 'store', s.name) +
      '<div class="scard-t"><b>' + esc(s.name) + '</b>' +
      '<div class="scard-meta">' + esc(stNames(s)) + '<span class="dot">/</span><span class="badge">' + esc(typeLabel(s)) + '</span>' + (staff ? '<span class="dot">/</span>' + staff : '') + '</div>' +
      (s.blurb ? '<p class="scard-blurb">' + esc(s.blurb) + '</p>' : '') + '</div></a>';
  }
  function stylistCard(p) {
    var s = storeBy[p.storeSlug] || {};
    if (p.placeholder) {
      return '<a class="pcard vacant" href="#/salon/' + p.storeSlug + '"><div class="ph"><div class="noimg">' + ic('person') + '<i>準備中</i></div></div>' +
        '<div class="pcard-t"><b>' + esc(s.name) + '</b><span>この店のスタイリスト情報は準備中</span></div></a>';
    }
    return '<a class="pcard" href="#/stylist/' + p.id + '">' + ph(p.photo, 'person', p.name) +
      '<div class="pcard-t"><b>' + esc(p.name) + '</b><span>' + esc(s.name) + '<span class="dot">/</span>' + esc(stNames(s)) + '</span>' +
      '<div class="pcard-tags">' + esc((p.tags || []).slice(0, 3).join('・')) + '</div></div></a>';
  }
  function workTile(w, i) {
    return '<button class="work" data-work="' + esc(w.id) + '" aria-label="' + esc(w.title) + '">' + img(w.img, w.title, i < 6) + '</button>';
  }
  function photoTile(src, alt) { return '<div class="work ph">' + img(src, alt) + '</div>'; }

  /* ---------- pages ---------- */
  var heroTimer = null;

  function pageTop() {
    // 新しい順に、店が重ならないよう 6 枚（同じ店の作品が続くと表紙が単調になるため）
    var seen = {}, hero = works.filter(function (w) { if (seen[w.storeSlug]) return false; seen[w.storeSlug] = 1; return true; }).slice(0, 6);
    var doorP = named[0], doorS = storeBy['bell'] || stores[0];
    var html = '<section class="hero" id="hero" aria-label="新着の作品">' +
      hero.map(function (w, i) { return '<div class="slide' + (i === 0 ? ' on' : '') + '">' + img(w.img, w.title, i < 2) + '</div>'; }).join('') +
      '<div class="hero-title"><p class="en">Hair works in Bangkok</p><p class="t">Bangkok<br>Pepper</p><p class="s">バンコクの日系美容院 ' + BP.stores.length + ' 店と<br>スタイリストを作品から</p></div>' +
      '<div class="hero-cap"><div class="hero-credit"><span class="lbl">NEW WORK</span><span id="heroCredit"></span></div>' +
      '<div class="hero-num"><b id="heroNo">01</b> / ' + ('0' + hero.length).slice(-2) + '</div></div>' +
      '<div class="hero-bar"><i id="heroBar"></i></div></section>';

    html += '<div class="doors">' +
      '<a class="door" href="#/stylists">' + img(doorP.photo, '', true) + '<div class="door-t"><span class="en">STYLIST</span><b>人で探す</b><small>' + ic('person') + 'スタイリスト ' + named.length + ' 人</small></div></a>' +
      '<a class="door" href="#/salons">' + img(cover(doorS), '', true) + '<div class="door-t"><span class="en">SALON</span><b>店で探す</b><small>' + ic('store') + '店舗 ' + BP.stores.length + ' 店</small></div></a>' +
      '</div>';

    html += '<section class="sec" id="stations">' + secH('駅から探す', 'Station') +
      '<div class="band">' + BP.stations.slice().sort(function (a, b) { return a.order - b.order; }).map(function (st) {
        var c = BP.stores.filter(function (s) { return s.stations.indexOf(st.slug) >= 0; }).length;
        return '<a class="chip" href="#/area/' + st.slug + '">' + ic('train') + esc(st.ja) + ' <small>' + c + '</small></a>';
      }).join('') + '</div></section>';

    html += '<section class="sec" id="types">' + secH('8 つの型', 'Eight styles') +
      '<div class="types">' + BP.types.map(function (t) {
        var s = stores.filter(function (x) { return x.type === t.id && cover(x); })[0];
        return '<a class="type" href="#/type/' + t.id + '">' + ph(s ? cover(s) : null, 'store', '') +
          '<div class="type-t"><span class="n">TYPE ' + ('0' + t.id).slice(-2) + '</span><b>' + esc(t.name) + '</b><p>' + esc(t.show) + '</p></div></a>';
      }).join('') + '</div></section>';

    html += '<section class="sec">' + secH('新着の作品', 'New works', ['#/styles', 'すべて見る']) +
      '<div class="works big home">' + works.slice(0, 15).map(workTile).join('') + '</div></section>';

    html += '<div class="intro"><p>バンコクの日系美容院 ' + BP.stores.length + ' 店と<br>そこで働くスタイリストを<br>作品から探せます</p></div>';
    html += footer();
    app.innerHTML = '<div class="page-top">' + html + '</div>';
    startHero(hero);
  }

  function startHero(list) {
    var el = document.getElementById('hero'); if (!el) return;
    var slides = el.querySelectorAll('.slide'), i = 0;
    var credit = document.getElementById('heroCredit'), no = document.getElementById('heroNo'), bar = document.getElementById('heroBar');
    function show(n) {
      slides[i].classList.remove('on'); i = (n + slides.length) % slides.length; slides[i].classList.add('on');
      var w = list[i], s = storeBy[w.storeSlug], p = stylistOfWork(w);
      credit.innerHTML = (s ? '<a href="#/salon/' + s.slug + '"><span>' + esc(s.name) + '</span>' + ic('arrow') + '</a>' : '') +
        (p ? ' <a href="#/stylist/' + p.id + '"><span>' + esc(p.name) + '</span></a>' : '');
      no.textContent = ('0' + (i + 1)).slice(-2);
      bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run');
    }
    function arm() { clearInterval(heroTimer); heroTimer = setInterval(function () { show(i + 1); }, 6000); }
    el.addEventListener('click', function (e) { if (e.target.closest('a')) return; show(i + 1); arm(); });
    i = 0; show(0); arm();
  }

  function pageSalons(q) {
    var st = q.st || '', ty = q.type ? +q.type : 0;
    var list = stores.filter(function (s) { return (!st || s.stations.indexOf(st) >= 0) && (!ty || s.type === ty); });
    var html = '<div class="page-h"><p class="en">Salon</p><h1>店舗</h1></div>' +
      '<div class="filters"><div class="band">' +
      '<a class="chip' + (!st ? ' on' : '') + '" href="' + buildHash('/salons', { type: q.type }) + '">すべての駅</a>' +
      BP.stations.map(function (s) { return '<a class="chip' + (st === s.slug ? ' on' : '') + '" href="' + buildHash('/salons', { st: s.slug, type: q.type }) + '">' + esc(s.ja) + '</a>'; }).join('') +
      '</div><div class="band">' +
      '<a class="chip' + (!ty ? ' on' : '') + '" href="' + buildHash('/salons', { st: st }) + '">すべての型</a>' +
      BP.types.map(function (t) { return '<a class="chip' + (ty === t.id ? ' on' : '') + '" href="' + buildHash('/salons', { st: st, type: t.id }) + '"><small>' + t.id + '</small>' + esc(t.name) + '</a>'; }).join('') +
      '</div></div>' +
      '<div class="count"><span>' + list.length + ' 店' + (st || ty ? '（全 ' + BP.stores.length + ' 店）' : '') + '</span>' + (st || ty ? '<a class="clr" href="#/salons">条件を外す</a>' : '') + '</div>';
    html += list.length ? '<div class="sgrid">' + list.map(function (s, i) { return salonCard(s, i === 0); }).join('') + '</div>' : '<p class="empty">この条件の店はまだありません</p>';
    app.innerHTML = '<div class="page">' + html + footer() + '</div>';
  }

  function pageStylists(q) {
    var sk = q.skill || '', lg = q.lang || '', st = q.st || '';
    function okStore(p) { var s = storeBy[p.storeSlug]; return !st || (s && s.stations.indexOf(st) >= 0); }
    var a = named.filter(function (p) { return okStore(p) && (!sk || p.tags.indexOf(sk) >= 0) && (!lg || p.languages.indexOf(lg) >= 0); });
    var b = (sk || lg) ? [] : vacant.filter(okStore);
    function chips(key, vals, label, cur, fmt) {
      return '<div class="band"><a class="chip' + (!cur ? ' on' : '') + '" href="' + buildHash('/stylists', Object.assign({}, q, (function () { var o = {}; o[key] = ''; return o; })())) + '">' + label + '</a>' +
        vals.map(function (v) { var o = Object.assign({}, q); o[key] = v.k; return '<a class="chip' + (cur === v.k ? ' on' : '') + '" href="' + buildHash('/stylists', o) + '">' + esc(v.l) + '</a>'; }).join('') + '</div>';
    }
    var html = '<div class="page-h"><p class="en">Stylist</p><h1>スタイリスト</h1></div>' +
      '<div class="filters">' +
      chips('skill', BP.skills.map(function (s) { return { k: s, l: s }; }), 'すべての得意', sk) +
      chips('lang', BP.languages.map(function (s) { return { k: s, l: s }; }), 'すべての言葉', lg) +
      chips('st', BP.stations.map(function (s) { return { k: s.slug, l: s.ja }; }), 'すべての駅', st) +
      '</div>' +
      '<div class="count"><span>' + a.length + ' 人' + (b.length ? '<span class="dot">/</span>準備中の店 ' + b.length : '') + '</span>' + (sk || lg || st ? '<a class="clr" href="#/stylists">条件を外す</a>' : '') + '</div>';
    if (!a.length && !b.length) html += '<p class="empty">この条件のスタイリストはまだいません</p>';
    else html += '<div class="pgrid">' + a.map(stylistCard).join('') +
      (b.length ? '<p class="divider">スタイリスト情報を準備中の店</p>' + b.map(stylistCard).join('') : '') + '</div>';
    if (sk || lg) html += '<p class="small pad" style="margin-top:22px">準備中の店は、得意・言葉の条件を外すと表示されます</p>';
    app.innerHTML = '<div class="page">' + html + footer() + '</div>';
  }

  function pageStylist(id) {
    var p = named.filter(function (x) { return x.id === id; })[0];
    if (!p) return notFound();
    var s = storeBy[p.storeSlug] || {};
    var ws = (p.works && p.works.length) ? p.works.map(function (src) { return photoTile(src, p.name + ' の作品'); }) :
      worksOf(s.slug).slice(0, 9).map(workTile);
    var html = '<div class="detail">' +
      '<div class="d-photo ph">' + (p.photo ? img(p.photo, p.name, true) : noimg('person')) + '</div>' +
      '<div class="d-body">' +
      '<p class="d-role">' + esc(p.role || 'STYLIST') + '</p>' +
      '<h1 class="d-name">' + esc(p.name) + kari(p.provisional) + '</h1>' +
      '<p class="small">' + esc(s.name) + '<span class="dot">/</span>' + esc(stNames(s)) + '</p>' +
      (p.oneLiner ? '<p class="d-line">' + esc(p.oneLiner) + kari(p.provisional) + '</p>' : '') +
      '<div class="d-blk"><h3>得意なこと' + kari(p.provisional) + '</h3><div class="tags">' + p.tags.map(function (t) { return '<a class="tag" href="' + buildHash('/stylists', { skill: t }) + '">' + esc(t) + '</a>'; }).join('') + '</div></div>' +
      '<div class="d-blk"><h3>話せる言葉' + kari(p.provisional) + '</h3><p class="langs">' + esc(p.languages.join(' / ')) + '</p></div>' +
      '<div class="d-blk"><h3>作品' + ((p.works && p.works.length) ? '' : '<span class="small">（店の作品）</span>') + '</h3>' +
      (ws.length ? '<div class="d-works">' + ws.join('') + '</div>' : '<p class="small">作品は準備中です</p>') + '</div>' +
      '<div class="d-blk"><h3>Instagram</h3>' + (p.instagram ? '<a class="ilink" href="' + esc(p.instagram) + '" target="_blank" rel="noopener">' + ic('insta') + 'Instagram を見る</a>' : '<p class="small">準備中</p>') + '</div>' +
      '<div class="d-blk"><h3>所属店</h3><a class="storecard" href="#/salon/' + s.slug + '">' + ph(cover(s), 'store', '') +
      '<div class="t"><b>' + esc(s.name) + '</b><span>' + esc(stNames(s)) + '<span class="dot">/</span>' + esc(typeLabel(s)) + '</span></div>' + ic('arrow', 'go') + '</a></div>' +
      '<div class="d-blk">' + bookBtn(s) + '</div>' +
      '</div></div>';
    var others = named.filter(function (x) { return x.storeSlug === s.slug && x.id !== p.id; });
    if (others.length) html += '<section class="sec">' + secH('同じ店のスタイリスト', 'Same salon') + '<div class="pgrid">' + others.map(stylistCard).join('') + '</div></section>';
    app.innerHTML = '<div class="page">' + html + footer() + '</div>';
  }

  function pageSalon(slug) {
    var s = storeBy[slug]; if (!s) return notFound();
    var pics = [];
    if (s.photos) { if (s.photos.cover) pics.push(s.photos.cover); (s.photos.gallery || []).forEach(function (g) { if (pics.indexOf(g) < 0) pics.push(g); }); }
    var gal = pics.length ? '<div class="gal">' + pics.map(function (src, i) { return '<div class="ph">' + img(src, s.name, i < 2) + '</div>'; }).join('') + '</div>' +
      '<div class="gal-note"><span>写真 ' + pics.length + ' 枚</span><span>' + (pics.length > 1 ? '横に送って見る' : '') + '</span></div>' :
      '<div class="gal none">' + ph(null, 'store', s.name) + '</div>';
    var ps = stylistsOf(slug), vs = vacantOf(slug), ws = worksOf(slug);
    var hpUrl = s.sampleHp || s.web || s.bbUrl;
    var hpKind = s.sampleHp ? '8 つの型で作った店の HP（見本）' : s.web ? '店の公式サイト（8 つの型の HP は準備中）' : 'Beauty Bangkok の掲載ページ（店の HP は準備中）';
    var n = 0; function o() { n++; return '<span class="order">' + ('0' + n).slice(-2) + '</span>'; }
    var left = '<div class="d-left">' +
      '<p class="d-role">SALON</p><h1 class="d-name">' + esc(s.name) + '</h1>' +
      (s.nameKana ? '<p class="d-kana">' + esc(s.nameKana) + '</p>' : '') +
      '<p class="small" style="margin-top:8px">' + ic('train').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px;margin-right:4px"') + esc(s.stationText || stNames(s)) + '</p>' +
      '<a class="s-badge" href="#/type/' + s.type + '">' + esc(typeLabel(s)) + kari(s.typeProvisional) + '</a>' +
      (s.blurb ? '<p class="s-blurb">' + esc(s.blurb) + '</p>' : '') + '</div>';
    var right = '<div class="d-right">' +
      '<div class="d-blk"><h3>' + o() + '基本情報</h3><dl class="info">' +
      (s.address ? '<div><dt>住所</dt><dd>' + esc(s.address) + '</dd></div>' : '') +
      (s.tel ? '<div><dt>電話</dt><dd><a href="tel:' + esc(s.tel.replace(/[^\d+]/g, '')) + '">' + esc(s.tel) + '</a></dd></div>' : '') +
      '<div><dt>営業時間</dt><dd>' + esc(s.hours || '—') + '</dd></div>' +
      '<div><dt>定休日</dt><dd>' + esc(s.closed || '—') + '</dd></div></dl></div>' +
      '<div class="d-blk"><h3>' + o() + 'この店のスタイリスト</h3>' +
      (ps.length ? '<div class="mini-p">' + ps.map(function (p) {
        return '<a class="pcard" href="#/stylist/' + p.id + '">' + ph(p.photo, 'person', p.name) + '<div class="pcard-t"><b>' + esc(p.name) + '</b><span>' + esc((p.tags || [])[0] || '') + '</span></div></a>';
      }).join('') + '</div>' : '<div class="slot">' + ic('person') + '<div><b>スタイリスト情報は準備中</b>' + (vs.length ? '店の確認が取れしだい載せます' : '') + '</div></div>') + '</div>' +
      '<div class="d-blk"><h3>' + o() + 'この店の作品</h3>' +
      (ws.length ? '<div class="d-works">' + ws.slice(0, 9).map(workTile).join('') + '</div>' : '<p class="small">作品は準備中です</p>') + '</div>' +
      '<div class="d-blk"><h3>' + o() + 'アクセス</h3>' +
      (s.address ? '<a class="ilink" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.address) + '" target="_blank" rel="noopener">' + ic('pin') + 'Google マップで開く</a>' : '<p class="small">準備中</p>') +
      '<p class="small" style="margin-top:8px">' + esc(s.stationText || '') + '</p></div>' +
      '<div class="d-blk"><h3>' + o() + 'ご予約</h3>' + bookBtn(s) + '</div>' +
      '<div class="d-blk"><h3>' + o() + '店の HP</h3><a class="hp" href="' + esc(hpUrl) + '" target="_blank" rel="noopener"><span class="en">SALON WEBSITE</span><b>店の HP を見る' + ic('arrow') + '</b>' +
      '<p>このページは Bangkok Japanese Beauty の共通の形式です。店ごとの HP は「8 つの型」（この店は' + esc(typeLabel(s)) + '）で別に作ります。</p><small>' + esc(hpKind) + '</small></a></div>' +
      '<div class="d-blk"><h3>' + o() + '口コミ・おすすめ商品</h3>' +
      '<div class="slot">' + ic('star') + '<div><b>口コミ</b>準備中</div></div>' +
      '<div class="slot">' + ic('bag') + '<div><b>おすすめ商品</b>準備中</div></div></div>' +
      '</div>';
    var near = stores.filter(function (x) { return x.slug !== slug && x.stations.some(function (k) { return s.stations.indexOf(k) >= 0; }); }).slice(0, 4);
    var html = gal + '<div class="detail salon-d"><div class="d-body" style="padding-bottom:0">' + left + '</div><div class="d-body">' + right + '</div></div>';
    if (near.length) html += '<section class="sec">' + secH('同じ駅の店舗', 'Nearby', ['#/area/' + s.stations[0], 'すべて見る']) + '<div class="sgrid">' + near.map(function (x) { return salonCard(x); }).join('') + '</div></section>';
    app.innerHTML = '<div class="page">' + html + footer() + '</div>';
  }

  function pageArea(slug) {
    var st = stationBy[slug]; if (!st) return notFound();
    var ss = stores.filter(function (s) { return s.stations.indexOf(slug) >= 0; });
    var ps = named.filter(function (p) { var s = storeBy[p.storeSlug]; return s && s.stations.indexOf(slug) >= 0; });
    var html = '<div class="page-h"><p class="en">' + esc(st.en) + ' — ' + esc(st.line) + '</p><h1>' + esc(st.ja) + '</h1><p>' + esc(st.line) + (st.note ? '（' + esc(st.note) + '）' : '') + '<span class="dot">/</span>店舗 ' + ss.length + '<span class="dot">/</span>スタイリスト ' + ps.length + '</p></div>' +
      '<div class="band" style="margin-bottom:8px">' + BP.stations.map(function (s) { return '<a class="chip' + (s.slug === slug ? ' on' : '') + '" href="#/area/' + s.slug + '">' + esc(s.ja) + '</a>'; }).join('') + '</div>';
    if (ps.length) html += '<section class="sec" style="margin-top:28px">' + secH('スタイリスト', 'Stylist', [buildHash('/stylists', { st: slug }), 'すべて見る']) + '<div class="pgrid">' + ps.map(stylistCard).join('') + '</div></section>';
    html += '<section class="sec" style="margin-top:' + (ps.length ? 56 : 28) + 'px">' + secH('店舗', 'Salon') + (ss.length ? '<div class="sgrid">' + ss.map(function (s, i) { return salonCard(s, i === 0); }).join('') + '</div>' : '<p class="empty">この駅の店はまだありません</p>') + '</section>';
    app.innerHTML = '<div class="page">' + html + footer() + '</div>';
  }

  function pageType(n) {
    var t = typeBy[+n]; if (!t) return notFound();
    var ss = stores.filter(function (s) { return s.type === t.id; });
    var c = ss.filter(cover)[0];
    var html = '<div class="page-h"><p class="en">Type ' + ('0' + t.id).slice(-2) + '</p><h1>' + esc(t.name) + '</h1><p>店舗 ' + ss.length + ' 店</p></div>' +
      '<div class="band" style="margin-bottom:18px">' + BP.types.map(function (x) { return '<a class="chip' + (x.id === t.id ? ' on' : '') + '" href="#/type/' + x.id + '"><small>' + x.id + '</small>' + esc(x.name) + '</a>'; }).join('') + '</div>' +
      '<div class="detail"><div class="type-hero">' + ph(c ? cover(c) : null, 'store', '') + '</div><div class="d-body">' +
      '<p class="d-line" style="margin-top:0">' + esc(t.show) + '</p>' +
      '<div class="d-blk"><h3>こう見せたい</h3><dl class="show">' +
      '<div><dt>写真</dt><dd>' + esc(t.photo) + '</dd></div><div><dt>言葉</dt><dd>' + esc(t.text) + '</dd></div><div><dt>色</dt><dd>' + esc(t.color) + '</dd></div>' +
      '<div><dt>見本</dt><dd>' + esc((t.benchmarks || []).join('、')) + '</dd></div></dl></div></div></div>' +
      '<section class="sec">' + secH('この型の店舗', 'Salon') + '<div class="sgrid">' + ss.map(function (s, i) { return salonCard(s, i === 0); }).join('') + '</div></section>';
    app.innerHTML = '<div class="page">' + html + footer() + '</div>';
  }

  function pageStyles() {
    var html = '<div class="page-h"><p class="en">Works</p><h1>作品</h1><p>新しい順 ' + works.length + ' 点。写真を押すと店とスタイリストへ</p></div>' +
      '<div class="works big">' + works.map(workTile).join('') + '</div>';
    app.innerHTML = '<div class="page">' + html + footer() + '</div>';
  }

  function notFound() {
    app.innerHTML = '<div class="page"><p class="empty">ページが見つかりません<br><br><a class="more" href="#/">トップへ' + ic('arrow') + '</a></p></div>';
  }

  /* ---------- viewer ---------- */
  var viewer = document.getElementById('viewer');
  function openWork(id) {
    var w = works.filter(function (x) { return x.id === id; })[0]; if (!w) return;
    var s = storeBy[w.storeSlug], p = stylistOfWork(w);
    viewer.innerHTML = '<button class="vx" aria-label="閉じる">' + ic('close') + '</button><div class="vimg">' + img(w.img, w.title, true) + '</div>' +
      '<div class="vt"><p>' + esc(w.title) + '</p><div class="tags">' + (w.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
      (p ? '<a class="btn" href="#/stylist/' + p.id + '">' + ic('person') + esc(p.name) + '</a>' : '') +
      (s ? '<a class="btn" href="#/salon/' + s.slug + '">' + ic('store') + esc(s.name) + '</a>' : '') + '</div>';
    viewer.classList.add('open'); viewer.setAttribute('aria-hidden', 'false');
  }
  function closeViewer() { viewer.classList.remove('open'); viewer.setAttribute('aria-hidden', 'true'); viewer.innerHTML = ''; }
  viewer.addEventListener('click', function (e) { if (e.target.closest('.vx') || e.target.closest('a') || e.target === viewer) closeViewer(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeViewer(); toggleMenu(false); } });
  app.addEventListener('click', function (e) { var b = e.target.closest('[data-work]'); if (b) openWork(b.getAttribute('data-work')); });

  /* ---------- menu ---------- */
  var drawer = document.getElementById('drawer');
  function toggleMenu(on) { drawer.classList.toggle('open', on); drawer.setAttribute('aria-hidden', on ? 'false' : 'true'); }
  document.getElementById('menuBtn').addEventListener('click', function () { toggleMenu(true); });
  document.getElementById('menuX').addEventListener('click', function () { toggleMenu(false); });
  drawer.addEventListener('click', function (e) { if (e.target.closest('a')) toggleMenu(false); });

  /* ---------- router ---------- */
  var lastPath = null;
  function route() {
    clearInterval(heroTimer); closeViewer();
    var raw = location.hash.replace(/^#/, '') || '/';
    var anchor = null, ai = raw.indexOf('#'); if (ai >= 0) { anchor = raw.slice(ai + 1); raw = raw.slice(0, ai) || '/'; }
    var qi = raw.indexOf('?'), path = qi >= 0 ? raw.slice(0, qi) : raw, q = parseQuery(qi >= 0 ? raw.slice(qi + 1) : '');
    var seg = path.split('/').filter(Boolean);
    var tab = 'top', keepScroll = (lastPath === path && (path === '/salons' || path === '/stylists'));
    var y = window.scrollY;
    if (!seg.length) pageTop();
    else if (seg[0] === 'salons') { tab = 'salons'; pageSalons(q); }
    else if (seg[0] === 'salon') { tab = 'salons'; pageSalon(seg[1]); }
    else if (seg[0] === 'stylists') { tab = 'stylists'; pageStylists(q); }
    else if (seg[0] === 'stylist') { tab = 'stylists'; pageStylist(seg[1]); }
    else if (seg[0] === 'styles') { tab = 'styles'; pageStyles(); }
    else if (seg[0] === 'area') { tab = 'salons'; pageArea(seg[1]); }
    else if (seg[0] === 'type') { tab = 'salons'; pageType(seg[1]); }
    else notFound();
    lastPath = path;
    document.querySelectorAll('.tabbar a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-tab') === tab); });
    if (anchor) { var t = document.getElementById(anchor); if (t) { window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 70); } }
    else window.scrollTo(0, keepScroll ? y : 0);
    onScroll();
  }
  function onScroll() {
    var hero = document.getElementById('hero');
    var over = !!hero && window.scrollY < hero.offsetHeight * 0.45;
    hd.classList.toggle('over', over);
    hd.classList.toggle('scrolled', !over && window.scrollY > 4);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', route);
  route();
})();
