/* Bangkok Japanese Beauty 案C「人」 — window.BP から全画面を描く。ハッシュルーティング #/... */
(function () {
  "use strict";
  var BP = window.BP;
  var app = document.getElementById("app");
  if (!BP) { app.innerHTML = '<p class="noscript">データを読み込めませんでした。</p>'; return; }

  /* ---------- データの下ごしらえ ---------- */
  var storeBy = {}, stationBy = {}, typeBy = {};
  BP.stores.forEach(function (s) { storeBy[s.slug] = s; });
  BP.stations.forEach(function (s) { stationBy[s.slug] = s; });
  BP.types.forEach(function (t) { typeBy[t.id] = t; });
  var named = BP.stylists.filter(function (p) { return !p.placeholder; });
  var holders = BP.stylists.filter(function (p) { return p.placeholder; });
  var storesSorted = BP.stores.slice().sort(function (a, b) { return (b.listed ? 1 : 0) - (a.listed ? 1 : 0); });
  function staffOf(slug) { return named.filter(function (p) { return p.storeSlug === slug; }); }
  function holderOf(slug) { return holders.filter(function (p) { return p.storeSlug === slug; })[0]; }
  function worksOf(slug) { return BP.works.filter(function (w) { return w.storeSlug === slug; }); }
  function stylistStations(p) { var s = storeBy[p.storeSlug]; return s ? s.stations : []; }
  function typePhoto(id) {
    var s = storesSorted.filter(function (x) { return x.type === id && x.photos && x.photos.cover; })[0];
    return s ? s.photos.cover : null;
  }

  /* ---------- 小さな部品 ---------- */
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ic(id, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : "") + ' aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function face(p, cls) {
    var c = "face" + (cls ? " " + cls : "");
    if (p && p.photo) return '<span class="' + c + '"><img src="' + esc(p.photo) + '" alt="' + esc(p.name || "") + '" loading="lazy"></span>';
    return '<span class="' + c + (p && p.placeholder ? " ph" : "") + '" role="img" aria-label="写真準備中">' + ic("person") + "</span>";
  }
  function noimg(kind, text) { return '<div class="noimg">' + ic(kind || "store") + "<span>" + esc(text || "写真準備中") + "</span></div>"; }
  function stnLabel(slug) {
    var s = stationBy[slug]; if (!s) return "";
    return '<span class="stn"><b class="' + (s.line === "MRT" ? "mrt" : "") + '">' + esc(s.line) + "</b>" + esc(s.ja) + "</span>";
  }
  function stationsText(store) { return store.stations.map(function (x) { return stationBy[x] ? stationBy[x].ja : x; }).join("・"); }
  function prov(p) { return p && p.provisional ? '<span class="prov" title="店に未確認の仮の情報">仮</span>' : ""; }
  function reserveHref(store) {
    if (store.line) return { href: store.line, label: "LINE で予約する", sub: "お店の LINE が開きます", icon: "chat" };
    if (store.tel) return { href: "tel:" + store.tel.replace(/[^\d+]/g, ""), label: "電話で予約する", sub: store.tel, icon: "phone" };
    return null;
  }
  function reserveBtn(store, still) {
    var r = reserveHref(store), rc = still ? "reserve still" : "reserve";
    if (!r) return '<div class="' + rc + '"><span class="btn-r off">' + ic("chat") + "予約の連絡先は準備中</span></div>";
    return '<div class="' + rc + '"><a class="btn-r" href="' + esc(r.href) + '" target="_blank" rel="noopener">' + ic(r.icon) +
      "<span>" + r.label + "<br><small>" + esc(r.sub) + "</small></span></a></div>";
  }

  /* ---------- 共通カード ---------- */
  function stylistCard(p) {
    var s = storeBy[p.storeSlug] || {};
    if (p.placeholder) {
      return '<a class="scard ph" href="#/salon/' + esc(p.storeSlug) + '">' + face(p) +
        "<h3>" + esc(s.name) + '</h3><p class="ph-txt">この店のスタイリスト情報は準備中</p></a>';
    }
    return '<a class="scard" href="#/stylist/' + esc(p.id) + '">' + face(p) +
      "<h3>" + esc(p.name) + prov(p) + '</h3><span class="role">' + esc(p.role) + "</span>" +
      '<span class="shop">' + ic("store") + "<span>" + esc(s.name) + "</span></span>" +
      '<div class="tags">' + p.tags.slice(0, 3).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" +
      '<div class="langs">' + ic("lang") + esc(p.languages.join(" / ")) + "</div></a>";
  }
  function faceStack(slug, max) {
    var st = staffOf(slug);
    if (!st.length) return '<span class="stack">' + face({ placeholder: true }) + "</span><span>スタイリスト準備中</span>";
    return '<span class="stack">' + st.slice(0, max || 4).map(function (p) { return face(p); }).join("") +
      "</span><span>スタイリスト <b>" + st.length + "</b> 人</span>";
  }
  function storeCard(s) {
    var cv = s.photos && s.photos.cover ? '<img src="' + esc(s.photos.cover) + '" alt="" loading="lazy">' : noimg("store");
    return '<a class="stcard" href="#/salon/' + esc(s.slug) + '"><div class="cv">' + cv +
      '<span class="tbadge"><i>' + s.type + "</i>" + esc(s.typeName) + "</span></div>" +
      '<div class="b"><h3>' + esc(s.name) + '</h3><span class="m">' + ic("train") + esc(stationsText(s)) + "</span>" +
      '<p class="bl">' + esc(s.blurb) + "</p>" +
      '<div class="ppl">' + faceStack(s.slug, 3) + "</div></div></a>";
  }
  function workTile(w) {
    var s = storeBy[w.storeSlug] || {};
    return '<a class="work" href="#/salon/' + esc(w.storeSlug) + '" title="' + esc(w.title) + '"><img src="' + esc(w.img) +
      '" alt="' + esc(w.title) + '" loading="lazy"><span class="cap">' + esc(s.name) + "</span></a>";
  }
  function typeCard(t) {
    var ph = typePhoto(t.id);
    return '<a class="tcard" href="#/type/' + t.id + '"><div class="tph">' + (ph ? '<img src="' + esc(ph) + '" alt="" loading="lazy">' : noimg("store")) +
      '<span class="tno">' + t.id + "</span></div>" +
      '<div class="tb"><h3>' + esc(t.name) + "</h3><p>" + esc(t.show) + "</p></div></a>";
  }
  function miniStore(s) {
    var ph = s.photos && s.photos.cover ? '<img src="' + esc(s.photos.cover) + '" alt="" loading="lazy">' : ic("store");
    return '<a class="mstore" href="#/salon/' + esc(s.slug) + '"><span class="ph">' + ph + '</span><span class="b"><h3>' + esc(s.name) +
      '</h3><p class="m">' + esc(stationsText(s)) + " ・ " + esc(s.typeName) + '</p><p class="m">' + esc(s.hours || "") + "</p></span>" + ic("arrow") + "</a>";
  }
  function back(label, href) { return '<a class="back" href="' + (href || "#/") + '">' + ic("back") + esc(label) + "</a>"; }
  function foot() {
    return '<footer class="foot"><a class="logo" href="#/"><span class="logo-dot"></span>Bangkok Japanese Beauty</a>' +
      "<p>バンコクの日系美容院とスタイリストを探せるポータル（仮称・モック）</p><p>店舗情報の出どころ: beautybkk.net 掲載内容</p></footer>";
  }

  /* ---------- ハッシュ ---------- */
  function parse() {
    var h = location.hash.replace(/^#/, "") || "/";
    var q = {}, i = h.indexOf("?");
    if (i >= 0) { h.slice(i + 1).split("&").forEach(function (kv) { var p = kv.split("="); if (p[0]) q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ""); }); h = h.slice(0, i); }
    return { parts: h.split("/").filter(Boolean), q: q };
  }
  function qs(base, q) {
    var k = Object.keys(q).filter(function (x) { return q[x]; });
    return base + (k.length ? "?" + k.map(function (x) { return encodeURIComponent(x) + "=" + encodeURIComponent(q[x]); }).join("&") : "");
  }

  /* ---------- 画面: トップ ---------- */
  function viewTop() {
    var band = named.map(function (p) {
      var s = storeBy[p.storeSlug] || {};
      return '<a href="#/stylist/' + esc(p.id) + '"><span class="ring">' + face(p) + '</span><span class="nm">' + esc(p.name) +
        '</span><span class="st">' + esc(s.name) + "</span></a>";
    }).join("") + '<a class="all" href="#/stylists"><span class="ring"><span class="face">' + ic("arrow") +
      '</span></span><span class="nm">すべて</span><span class="st">' + BP.stylists.length + " 枠</span></a>";

    var withCover = storesSorted.filter(function (s) { return s.photos && s.photos.cover; });
    var html =
      '<div class="top-hero fade">' +
      '<section class="band-wrap" aria-labelledby="h-st"><div class="sec-hd" style="padding:0 20px;margin-bottom:4px"><h2 id="h-st">スタイリスト</h2>' +
      '<a class="more" href="#/stylists">一覧' + ic("arrow") + "</a></div>" +
      '<div class="band">' + band + "</div></section>" +
      '<div class="doors">' +
      '<a class="door p" href="#/stylists"><div class="door-art"><span class="stack">' + named.slice(0, 4).map(function (p) { return face(p); }).join("") +
      '</span></div><div class="tx"><h2>人で探す</h2><p>得意な施術と話せる言葉から、担当してほしい人を選ぶ</p></div>' +
      '<span class="go"><span>' + BP.stylists.length + " 枠</span><i>" + ic("arrow") + "</i></span></a>" +
      '<a class="door s" href="#/salons"><div class="door-art"><span class="thumbs">' + withCover.slice(0, 2).map(function (s) { return '<img src="' + esc(s.photos.cover) + '" alt="">'; }).join("") +
      '</span></div><div class="tx"><h2>店で探す</h2><p>駅とお店の雰囲気から、通いやすい店を選ぶ</p></div>' +
      '<span class="go"><span>' + BP.stores.length + " 店</span><i>" + ic("arrow") + "</i></span></a>" +
      "</div></div>" +

      '<section class="sec"><div class="sec-hd"><h2>得意から探す</h2></div><div class="chips">' +
      BP.skills.map(function (k) { return '<a class="chip" href="' + qs("#/stylists", { skill: k }) + '">' + ic("scissors") + esc(k) + "</a>"; }).join("") + "</div></section>" +

      '<section class="sec"><div class="sec-hd"><h2>駅から探す</h2></div><div class="chips">' +
      BP.stations.slice().sort(function (a, b) { return a.order - b.order; }).map(function (s) {
        var n = BP.stores.filter(function (x) { return x.stations.indexOf(s.slug) >= 0; }).length;
        return '<a class="chip g" href="#/area/' + s.slug + '">' + stnLabel(s.slug) + "<small>" + n + "</small></a>";
      }).join("") + "</div></section>" +

      '<section class="sec"><div class="sec-hd"><h2>店の雰囲気から探す</h2></div><p class="lead">店ごとの HP は、この 8 つの型のどれかで作ります</p><div class="types">' +
      BP.types.map(typeCard).join("") + "</div></section>" +

      '<section class="sec"><div class="sec-hd"><h2>新着の作品</h2><a class="more" href="#/styles">すべて見る' + ic("arrow") + "</a></div>" +
      '<div class="works">' + BP.works.slice(0, 6).map(workTile).join("") + "</div></section>" + foot();
    return html;
  }

  /* ---------- 画面: スタイリスト一覧 ---------- */
  function viewStylists(q) {
    var list = named.filter(function (p) {
      if (q.skill && p.tags.indexOf(q.skill) < 0) return false;
      if (q.lang && p.languages.indexOf(q.lang) < 0) return false;
      if (q.st && stylistStations(p).indexOf(q.st) < 0) return false;
      return true;
    });
    var hs = (q.skill || q.lang) ? [] : holders.filter(function (p) { return !q.st || stylistStations(p).indexOf(q.st) >= 0; });
    function chip(key, val, label, cls) {
      var nq = Object.assign({}, q); nq[key] = q[key] === val ? "" : val;
      return '<a class="chip' + (cls ? " " + cls : "") + (q[key] === val ? " on" : "") + '" href="' + qs("#/stylists", nq) + '">' + label + "</a>";
    }
    var any = q.skill || q.lang || q.st;
    return '<div class="fade"><div class="page-hd"><h1>スタイリスト</h1><p>名前のある ' + named.length + " 人と、準備中の " + holders.length + " 店</p></div>" +
      '<div class="filters">' +
      '<div class="frow"><div class="lbl">' + ic("scissors") + '得意</div><div class="chips scroll">' + BP.skills.map(function (k) { return chip("skill", k, esc(k)); }).join("") + "</div></div>" +
      '<div class="frow"><div class="lbl">' + ic("lang") + '話せる言葉</div><div class="chips scroll">' + BP.languages.map(function (k) { return chip("lang", k, esc(k), "g"); }).join("") + "</div></div>" +
      '<div class="frow"><div class="lbl">' + ic("train") + '駅</div><div class="chips scroll">' + BP.stations.map(function (s) { return chip("st", s.slug, stnLabel(s.slug), "g"); }).join("") + "</div></div>" +
      "</div>" +
      '<div class="fcount"><span><b>' + list.length + "</b> 人" + (hs.length ? "（ほか準備中 " + hs.length + " 店）" : "") + "</span>" +
      (any ? '<button type="button" onclick="location.hash=\'#/stylists\'">条件をはずす</button>' : "") + "</div>" +
      (list.length ? '<div class="sgrid">' + list.map(stylistCard).join("") + "</div>" : '<p class="muted">条件に合うスタイリストはまだ登録がありません。</p>') +
      (hs.length ? '<div class="divider">スタイリスト情報を準備中の店</div><div class="sgrid">' + hs.map(stylistCard).join("") + "</div>" : "") +
      foot() + "</div>";
  }

  /* ---------- 画面: スタイリスト詳細 ---------- */
  function viewStylist(id) {
    var p = BP.stylists.filter(function (x) { return x.id === id; })[0];
    if (!p) return notFound();
    var s = storeBy[p.storeSlug];
    if (p.placeholder) { location.replace("#/salon/" + p.storeSlug); return ""; }
    var works = p.works && p.works.length ? p.works : null, fromStore = false;
    if (!works) {
      fromStore = true;
      var ws = worksOf(p.storeSlug).map(function (w) { return w.img; });
      works = ws.length ? ws : (s.photos.gallery || []);
    }
    works = works.slice(0, 3);
    return '<div class="fade">' + back("スタイリスト一覧", "#/stylists") +
      '<div class="sd-wrap"><div class="sd">' +
      '<div class="sd-face"><span class="blob"></span>' + face(p) + "</div>" +
      '<p class="role">' + esc(p.role) + "</p><h1>" + esc(p.name) + prov(p) + "</h1>" +
      (p.oneLiner ? '<p class="one">' + esc(p.oneLiner) + "</p>" : "") +
      (!p.photo ? '<p class="note-sm">写真準備中</p>' : "") +
      "</div>" +
      '<div class="sd-r"><div class="facts">' +
      '<div class="fact"><div class="lbl">' + ic("scissors") + "得意なこと" + prov(p) + '</div><div class="tags">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div></div>" +
      '<div class="fact"><div class="lbl">' + ic("lang") + "話せる言葉" + prov(p) + '</div><div class="tags">' + p.languages.map(function (t) { return '<span class="tag g">' + esc(t) + "</span>"; }).join("") + "</div></div>" +
      "</div>" +
      '<section class="sec" style="margin-top:22px"><div class="sec-hd"><h2>作品</h2></div>' +
      (works.length ? '<div class="works3">' + works.map(function (src) { return '<span class="work"><img src="' + esc(src) + '" alt="" loading="lazy"></span>'; }).join("") + "</div>" +
        (fromStore ? '<p class="note-sm">本人の作品が未登録のため、所属店の写真を表示しています</p>' : "") : '<p class="muted">作品は準備中です</p>') + "</section>" +
      '<section class="sec" style="margin-top:22px"><div class="sec-hd"><h2>Instagram</h2></div>' +
      (p.instagram ? '<a class="iglink" href="' + esc(p.instagram) + '" target="_blank" rel="noopener">' + ic("ig") + "Instagram を見る" + ic("arrow") + "</a>" : '<p class="muted">未登録</p>') + "</section>" +
      '<section class="sec" style="margin-top:22px"><div class="sec-hd"><h2>所属店</h2></div>' + miniStore(s) + "</section>" +
      reserveBtn(s) + "</div></div>" + foot() + "</div>";
  }

  /* ---------- 画面: 店舗一覧 ---------- */
  function viewSalons(q) {
    var list = storesSorted.filter(function (s) {
      if (q.st && s.stations.indexOf(q.st) < 0) return false;
      if (q.type && String(s.type) !== q.type) return false;
      return true;
    });
    function chip(key, val, label, cls) {
      var nq = Object.assign({}, q); nq[key] = q[key] === val ? "" : val;
      return '<a class="chip' + (cls ? " " + cls : "") + (q[key] === val ? " on" : "") + '" href="' + qs("#/salons", nq) + '">' + label + "</a>";
    }
    return '<div class="fade"><div class="page-hd"><h1>店舗</h1><p>掲載中の店から順に ' + BP.stores.length + " 店</p></div>" +
      '<div class="filters">' +
      '<div class="frow"><div class="lbl">' + ic("train") + '駅</div><div class="chips scroll">' + BP.stations.map(function (s) { return chip("st", s.slug, stnLabel(s.slug), "g"); }).join("") + "</div></div>" +
      '<div class="frow"><div class="lbl">' + ic("sparkle") + '雰囲気（8 つの型）</div><div class="chips scroll">' + BP.types.map(function (t) { return chip("type", String(t.id), t.id + " " + esc(t.name)); }).join("") + "</div></div>" +
      "</div>" +
      '<div class="fcount"><span><b>' + list.length + "</b> 店</span>" + (q.st || q.type ? '<button type="button" onclick="location.hash=\'#/salons\'">条件をはずす</button>' : "") + "</div>" +
      (list.length ? '<div class="stgrid">' + list.map(storeCard).join("") + "</div>" : '<p class="muted">条件に合う店はありません。駅か型を変えてみてください。</p>') +
      foot() + "</div>";
  }

  /* ---------- 画面: 店舗ページ（定型） ---------- */
  var galTimer = null;
  function viewSalon(slug) {
    var s = storeBy[slug]; if (!s) return notFound();
    var t = typeBy[s.type] || {};
    var imgs = [];
    if (s.photos && s.photos.cover) imgs.push(s.photos.cover);
    (s.photos && s.photos.gallery || []).forEach(function (g) { if (imgs.indexOf(g) < 0) imgs.push(g); });
    var gal = imgs.length
      ? '<div class="gal" id="gal">' + imgs.map(function (src, i) { return '<img src="' + esc(src) + '" alt="' + esc(s.name) + ' の写真 ' + (i + 1) + '"' + (i === 0 ? ' class="on"' : ' loading="lazy"') + ">"; }).join("") +
        (imgs.length > 1 ? '<div class="dots">' + imgs.map(function (_, i) { return '<button type="button" aria-label="写真 ' + (i + 1) + '"' + (i === 0 ? ' class="on"' : "") + ' data-i="' + i + '"></button>'; }).join("") + "</div>" : "") + "</div>" +
        (imgs.length > 1 ? '<div class="gal-thumbs">' + imgs.map(function (src, i) { return '<button type="button" data-i="' + i + '"' + (i === 0 ? ' class="on"' : "") + '><img src="' + esc(src) + '" alt="" loading="lazy"></button>'; }).join("") + "</div>" : "")
      : '<div class="gal">' + noimg("store") + "</div>";
    var staff = staffOf(slug), hold = holderOf(slug);
    var staffHtml = staff.map(function (p) {
      return '<a class="sbcard" href="#/stylist/' + esc(p.id) + '">' + face(p) + '<span class="b"><span class="role">' + esc(p.role) + "</span><h3>" + esc(p.name) + prov(p) +
        '</h3><p class="one">' + esc(p.oneLiner || "") + '</p><span class="tags">' + p.tags.slice(0, 3).map(function (x) { return '<span class="tag">' + esc(x) + "</span>"; }).join("") + "</span></span></a>";
    }).join("");
    if (!staff.length) {
      staffHtml = '<div class="sbcard ph">' + face({ placeholder: true }) + '<span class="b"><h3 style="font-size:15px;color:var(--sub)">スタイリスト情報は準備中</h3><p class="one">名前・写真・得意なことは、お店の確認がとれしだい載せます。</p></span></div>';
    }
    var works = worksOf(slug);
    var hp = s.sampleHp ? { url: s.sampleHp, k: "型 " + s.type + "「" + s.typeName + "」で作った店の HP", d: "Bangkok Japanese Beauty の定型ページとは別に、店の雰囲気に合わせて作る HP です。" }
      : s.web ? { url: s.web, k: "店の公式サイト", d: "8 つの型の HP ができるまでは、お店の公式サイトを開きます。" }
      : { url: s.bbUrl, k: "Beauty Bangkok の掲載ページ", d: "8 つの型の HP ができるまでは、これまでの掲載ページを開きます。" };
    var maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(s.address || s.name);
    var info = [
      ["pin", "住所", esc(s.address)],
      ["phone", "電話", s.tel ? '<a href="tel:' + esc(s.tel.replace(/[^\d+]/g, "")) + '">' + esc(s.tel) + "</a>" : '<span class="muted">未登録</span>'],
      ["clock", "営業時間", esc(s.hours || "未登録")],
      ["clock", "定休日", esc(s.closed || "未登録")],
      ["train", "最寄り駅", esc(s.stationText || stationsText(s))]
    ].map(function (r) { return '<div class="r"><dt>' + ic(r[0]) + r[1] + "</dt><dd>" + r[2] + "</dd></div>"; }).join("");

    return '<div class="fade">' + back("店舗一覧", "#/salons") +
      '<div class="salon-top"><div>' + gal + "</div>" +
      '<div class="shead"><p class="kana">' + esc(s.nameKana || "") + "</p><h1>" + esc(s.name) + "</h1>" +
      '<div class="meta">' + s.stations.map(function (x) { return '<a class="pill" href="#/area/' + x + '">' + ic("train") + esc(stationBy[x] ? stationBy[x].ja : x) + "</a>"; }).join("") +
      '<a class="pill t" href="#/type/' + s.type + '"><i>' + s.type + "</i>" + esc(s.typeName) + "</a>" +
      (s.listed ? "" : '<span class="pill" style="color:var(--pale)">旧掲載</span>') + "</div>" +
      '<p class="bl">' + esc(s.blurb) + "</p></div></div>" +

      '<section class="sec"><div class="sec-hd"><h2>基本情報</h2></div><div class="info"><dl>' + info + "</dl></div></section>" +

      '<section class="sec sec-big"><div class="sec-hd"><h2>この店のスタイリスト</h2>' + (staff.length ? '<span class="more" style="color:var(--terra-d)">' + staff.length + " 人</span>" : "") + "</div>" +
      '<p class="lead">担当してほしい人を決めてから予約できます</p><div class="sbig">' + staffHtml + "</div></section>" +

      '<section class="sec"><div class="sec-hd"><h2>この店の作品</h2>' + (works.length ? '<span class="more" style="color:var(--sub)">' + works.length + " 件</span>" : "") + "</div>" +
      (works.length ? '<div class="works">' + works.slice(0, 9).map(workTile).join("") + "</div>" : '<p class="muted">作品の投稿は準備中です</p>') + "</section>" +

      '<section class="sec access"><div class="sec-hd"><h2>アクセス・ご予約</h2></div>' +
      '<a class="maplink" href="' + maps + '" target="_blank" rel="noopener"><span class="mapicon">' + ic("pin") + '</span><span class="addr"><b>Google マップで開く</b>' + esc(s.address) + "</span>" + ic("arrow") + "</a>" +
      reserveBtn(s, true) + "</section>" +

      '<section class="sec"><a class="hpcard" href="' + esc(hp.url) + '" target="_blank" rel="noopener"><span class="bgno">' + s.type + '</span><div class="in"><p class="k">' + esc(hp.k) +
      "</p><h3>店の HP を見る</h3><p>" + esc(hp.d) + '</p><span class="go">' + ic("web") + "開く" + ic("arrow") + "</span></div></a></section>" +

      '<section class="sec"><div class="sec-hd"><h2>口コミ・おすすめ商品</h2></div><div class="empty2">' +
      '<div class="empty">' + ic("star") + "<b>口コミ</b>準備中</div>" +
      '<div class="empty">' + ic("bag") + "<b>おすすめ商品</b>準備中</div></div></section>" +
      foot() + "</div>";
  }
  function startGallery() {
    var g = document.getElementById("gal"); if (!g) return;
    var imgs = g.querySelectorAll("img"); if (imgs.length < 2) return;
    var dots = g.querySelectorAll(".dots button"), th = document.querySelectorAll(".gal-thumbs button"), cur = 0;
    function show(i) {
      cur = (i + imgs.length) % imgs.length;
      [imgs, dots, th].forEach(function (set) { Array.prototype.forEach.call(set, function (el, k) { el.classList.toggle("on", k === cur); }); });
    }
    function loop() { clearInterval(galTimer); galTimer = setInterval(function () { show(cur + 1); }, 4000); }
    Array.prototype.forEach.call(dots, function (b) { b.onclick = function (e) { e.stopPropagation(); show(+b.dataset.i); loop(); }; });
    Array.prototype.forEach.call(th, function (b) { b.onclick = function () { show(+b.dataset.i); loop(); }; });
    g.onclick = function () { show(cur + 1); loop(); };
    loop();
  }

  /* ---------- 画面: 駅 ---------- */
  function viewArea(slug) {
    var st = stationBy[slug]; if (!st) return notFound();
    var stores = storesSorted.filter(function (s) { return s.stations.indexOf(slug) >= 0; });
    var ppl = named.filter(function (p) { return stylistStations(p).indexOf(slug) >= 0; });
    return '<div class="fade">' + back("ホーム") +
      '<div class="ahero">' + ic("train", "bg") + '<p class="ln">' + esc(st.line) + "</p><h1>" + esc(st.ja) + '</h1><p class="en">' + esc(st.en) + "</p>" +
      (st.note ? '<p class="nt">' + esc(st.note) + "</p>" : "") +
      '<div class="nums"><div><b>' + ppl.length + "</b>人</div><div><b>" + stores.length + "</b>店</div></div></div>" +
      '<section class="sec"><div class="sec-hd"><h2>この駅のスタイリスト</h2></div>' +
      (ppl.length ? '<div class="rowband">' + ppl.map(stylistCard).join("") + "</div>" : '<p class="muted">この駅のスタイリスト情報は準備中です</p>') + "</section>" +
      '<section class="sec"><div class="sec-hd"><h2>この駅の店舗</h2><a class="more" href="' + qs("#/salons", { st: slug }) + '">絞り込んで見る' + ic("arrow") + "</a></div>" +
      '<div class="stgrid">' + stores.map(storeCard).join("") + "</div></section>" + foot() + "</div>";
  }

  /* ---------- 画面: 型 ---------- */
  function viewType(n) {
    var t = typeBy[+n]; if (!t) return notFound();
    var stores = storesSorted.filter(function (s) { return s.type === t.id; });
    var ph = typePhoto(t.id);
    return '<div class="fade">' + back("ホーム") +
      '<div class="thero"><div class="tph">' + (ph ? '<img src="' + esc(ph) + '" alt="">' : noimg("store")) + "</div>" +
      '<div class="b"><p class="no">型 ' + t.id + " / 8</p><h1>" + esc(t.name) + '</h1><p class="show">' + esc(t.show) + "</p>" +
      '<dl class="tspec"><div><dt>写真</dt><dd>' + esc(t.photo) + "</dd></div><div><dt>文字</dt><dd>" + esc(t.text) + "</dd></div><div><dt>色</dt><dd>" + esc(t.color) + "</dd></div></dl></div></div>" +
      '<section class="sec"><div class="sec-hd"><h2>この型の店舗</h2><span class="more" style="color:var(--sub)">' + stores.length + " 店</span></div>" +
      '<div class="stgrid">' + stores.map(storeCard).join("") + "</div></section>" +
      '<section class="sec"><div class="sec-hd"><h2>ほかの型</h2></div><div class="chips">' +
      BP.types.filter(function (x) { return x.id !== t.id; }).map(function (x) { return '<a class="chip" href="#/type/' + x.id + '">' + x.id + " " + esc(x.name) + "</a>"; }).join("") + "</div></section>" + foot() + "</div>";
  }

  /* ---------- 画面: 作品 ---------- */
  function viewStyles() {
    return '<div class="fade"><div class="page-hd"><h1>作品</h1><p>新しい順に ' + BP.works.length + " 件。写真をタップすると、その店のページへ</p></div>" +
      '<div class="works" style="margin-top:16px">' + BP.works.map(workTile).join("") + "</div>" + foot() + "</div>";
  }
  function notFound() { return '<div class="fade page-hd"><h1>ページが見つかりません</h1><p><a href="#/" style="color:var(--terra)">ホームへ戻る</a></p></div>'; }

  /* ---------- ルーター ---------- */
  function render() {
    clearInterval(galTimer);
    var r = parse(), p = r.parts, html, tab = "home";
    switch (p[0]) {
      case undefined: html = viewTop(); break;
      case "stylists": html = viewStylists(r.q); tab = "stylists"; break;
      case "stylist": html = viewStylist(p[1]); tab = "stylists"; break;
      case "salons": html = viewSalons(r.q); tab = "salons"; break;
      case "salon": html = viewSalon(p[1]); tab = "salons"; break;
      case "area": html = viewArea(p[1]); tab = "salons"; break;
      case "type": html = viewType(p[1]); tab = "salons"; break;
      case "styles": html = viewStyles(); tab = "styles"; break;
      default: html = notFound();
    }
    if (html === "") return;
    app.innerHTML = html;
    document.querySelectorAll(".tabbar a").forEach(function (a) { a.classList.toggle("on", a.dataset.tab === tab); });
    if (p[0] === "salon") startGallery();
    var keep = (p[0] === "stylists" || p[0] === "salons") && render.lastBase === p[0];
    if (!keep) window.scrollTo(0, 0);
    render.lastBase = p[0];
  }
  window.addEventListener("hashchange", render);
  render();
})();
