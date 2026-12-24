/* Bangkok Japanese Beauty 案A v2「雑誌」＋ EC（T-1665）。EC は URL に ?shop=1 が付いたときだけ出す（shop.js）。
 * 元: T-1459 mock/a2（機能は案C v3 と同じ） — window.BP から全画面を描く。ハッシュルーティング #/...
 * 操作のかたち: 絞込 = .chip（button・複数選択・選択中は塗り＋件数）／画面移動 = カード（a）／外部 = .btn（a target=_blank） */
(function () {
  "use strict";
  var BP = window.BP;
  var app = document.getElementById("app");
  if (!BP) { app.innerHTML = '<p class="noscript">データを読み込めませんでした。</p>'; return; }
  var M = window.BPMap;

  /* ---------- データの下ごしらえ ---------- */
  var storeBy = {}, stationBy = {}, moodBy = {}, stylistBy = {};
  BP.stores.forEach(function (s) { storeBy[s.slug] = s; });
  BP.stations.forEach(function (s) { stationBy[s.slug] = s; });
  BP.types.forEach(function (t) { moodBy[t.id] = t; });
  BP.stylists.forEach(function (p) { stylistBy[p.id] = p; });
  var stationsOrd = BP.stations.slice().sort(function (a, b) { return a.order - b.order; });
  var named = BP.stylists.filter(function (p) { return !p.placeholder; });
  function rank(s) { return (s.listed ? 2 : 0) + (s.photos && s.photos.cover ? 1 : 0) + (staffOf(s.slug).length ? 4 : 0); }
  var storesSorted = BP.stores.slice().sort(function (a, b) { return rank(b) - rank(a); });
  function staffOf(slug) { return named.filter(function (p) { return p.storeSlug === slug; }); }
  function worksOfStore(slug) { return BP.works.filter(function (w) { return w.storeSlug === slug; }); }
  function worksOfStylist(id) { return BP.works.filter(function (w) { return w.stylistId === id; }); }
  function storeNear(s) { return M.nearest(s.geo, BP.stations); }

  var SP = window.BP_STORE_PHOTO || {};
  /* 雰囲気ごとの写真（重ならないよう順に選ぶ） */
  var usedCover = {};
  var moodPhotos = {};
  BP.types.forEach(function (t) {
    var st = storesSorted.filter(function (s) { return s.type === t.id; });
    var pics = [];
    /* 特集の写真は店内・外観だけ（人が主役の写真は使わない）。先頭はほかの特集と重ならないものを優先 */
    st.forEach(function (s) { var u = SP[s.slug]; if (u && !usedCover[u]) pics.push(u); });
    st.forEach(function (s) { var u = SP[s.slug]; if (u) pics.push(u); });
    pics = pics.filter(function (p, i) { return pics.indexOf(p) === i; });
    if (pics[0]) usedCover[pics[0]] = 1;
    moodPhotos[t.id] = pics.slice(0, 3);
  });

  /* ---------- 小さな部品 ---------- */
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ic(id, cls) { return '<svg class="ic' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function face(p, cls) {
    var c = "face" + (cls ? " " + cls : "");
    if (p && p.photo) return '<span class="' + c + '"><img src="' + esc(p.photo) + '" alt="' + esc(p.name || "") + '" loading="lazy"></span>';
    return '<span class="' + c + ' ph" role="img" aria-label="写真準備中">' + ic("person") + "</span>";
  }
  function noimg(kind) { return '<div class="noimg">' + ic(kind || "store") + "<span>写真準備中</span></div>"; }
  function img(src, alt) { return src ? '<img src="' + esc(src) + '" alt="' + esc(alt || "") + '" loading="lazy">' : noimg("store"); }
  /* 3 種類の見た目: 人＝丸写真・person・赤／店＝四角写真・store・墨／特集＝横長・article・金茶 */
  var KIND = { person: { ic: "person", label: "スタイリスト" }, store: { ic: "store", label: "店舗" }, feature: { ic: "article", label: "特集" } };
  function ktag(k) { return '<span class="ktag k-' + k + '">' + ic(KIND[k].ic) + "<span>" + KIND[k].label + "</span></span>"; }
  function kband(k, sub) { return '<div class="kband k-' + k + '">' + ic(KIND[k].ic) + "<b>" + KIND[k].label + "</b>" + (sub ? "<span>" + esc(sub) + "</span>" : "") + "</div>"; }
  function storePhoto(s, alt) {
    var u = SP[s.slug];
    if (u) return '<img src="' + esc(u) + '" alt="' + esc(alt || s.name + " の店内") + '" loading="lazy">';
    var c = s.brandColor || "#5f7d64", ch = (s.name || "?").replace(/^[^A-Za-z0-9]+/, "").charAt(0).toUpperCase();
    return '<span class="stile" style="--bc:' + esc(c) + '" role="img" aria-label="' + esc(s.name) + '（店の写真は準備中）">' + ic("store") + "<b>" + esc(ch) + "</b></span>";
  }
  function moodBadge(id) { var t = moodBy[id]; return t ? '<span class="mbadge" style="--mc:' + M.MOOD_COLOR[id] + '">' + esc(t.short) + "</span>" : ""; }
  function stnText(s) { return s.stations.map(function (x) { return stationBy[x] ? stationBy[x].ja : x; }).join("・"); }
  function walkText(s) {
    if (s.geo.precision === "station") return stnText(s) + "駅の近く";
    var n = storeNear(s), w = M.walk(n.d);
    return n.st.ja + "駅から徒歩 " + w.min + " 分ほど";
  }
  function prov(p) { return p && p.provisional ? '<span class="prov" title="店に未確認の仮の情報">仮</span>' : ""; }
  function tags(list, hit, max) {
    hit = hit || [];
    list = list.filter(function (t) { return hit.indexOf(t) >= 0; }).concat(list.filter(function (t) { return hit.indexOf(t) < 0; }));
    return '<span class="tags">' + list.slice(0, max || 3).map(function (t) { return '<span class="tag' + (hit.indexOf(t) >= 0 ? " hit" : "") + '">' + esc(t) + "</span>"; }).join("") + "</span>";
  }
  function hpUrl(s) { return s.sampleHp || s.web || s.bbUrl || null; }
  function reserve(s) {
    if (s.line) return { href: s.line, label: "LINE で予約する", icon: "chat" };
    if (s.tel) return { href: "tel:" + s.tel.replace(/[^\d+]/g, ""), label: "電話で予約する", icon: "phone" };
    return null;
  }
  function btnHp(s) {
    var u = hpUrl(s);
    return u ? '<a class="btn sub" href="' + esc(u) + '" target="_blank" rel="noopener">' + ic("web") + "<span>店の HP を見る</span></a>"
      : '<span class="btn sub off">' + ic("web") + "<span>店の HP は準備中</span></span>";
  }
  function btnRes(s, small) {
    var r = reserve(s);
    return r ? '<a class="btn main' + (small ? " sm" : "") + '" href="' + esc(r.href) + '" target="_blank" rel="noopener">' + ic(r.icon) + "<span>" + r.label + "</span></a>"
      : '<span class="btn main off' + (small ? " sm" : "") + '">' + ic("chat") + "<span>予約の連絡先は準備中</span></span>";
  }
  function secHd(title, more, href, k, en) {
    return '<div class="sec-hd' + (k ? " k-" + k : "") + '"><h2>' + (en ? '<small class="en">' + esc(en) + "</small>" : "") + (k ? ic(KIND[k].ic, "sk") : "") + esc(title) + "</h2>" + (href ? '<a class="more" href="' + href + '">' + esc(more) + ic("arrow") + "</a>" : "") + "</div>";
  }
  function crumb(label, href) { return '<a class="back" href="' + href + '">' + ic("back") + esc(label) + "</a>"; }
  function foot() {
    return '<footer class="foot"><span class="logo">Bangkok Japanese Beauty</span>' +
      "<p>店舗情報の出どころ: beautybkk.net 掲載内容</p></footer>";
  }

  /* ---------- 絞込チップ（全画面で同じ部品） ---------- */
  function chip(k, v, label, on, n) {
    return '<button type="button" class="chip' + (on ? " on" : "") + (n === 0 && !on ? " zero" : "") + '" data-k="' + k + '" data-v="' + esc(v) + '" aria-pressed="' + (on ? "true" : "false") + '">' +
      (on ? ic("check") : "") + "<span>" + esc(label) + "</span>" + (n != null ? '<b class="n">' + n + "</b>" : "") + "</button>";
  }
  function chipGroup(title, rule, k, sel, items) {
    return '<div class="fgroup"><div class="fg-hd"><h3>' + esc(title) + "</h3>" + (rule ? '<span class="rule">' + esc(rule) + "</span>" : "") +
      (sel.length ? '<span class="selnum">' + sel.length + "</span>" : "") + '</div><div class="chips">' +
      items.map(function (it) { return chip(k, it.v, it.label, sel.indexOf(it.v) >= 0, it.n); }).join("") + "</div></div>";
  }

  /* ---------- ハッシュ ---------- */
  function parse() {
    var h = location.hash.replace(/^#/, "") || "/";
    var q = {}, i = h.indexOf("?");
    if (i >= 0) {
      h.slice(i + 1).split("&").forEach(function (kv) {
        var p = kv.split("="); if (!p[0]) return;
        q[decodeURIComponent(p[0])] = (p[1] || "").split(",").map(function (x) { return decodeURIComponent(x); }).filter(Boolean);
      });
      h = h.slice(0, i);
    }
    return { parts: h.split("/").filter(Boolean), q: q };
  }
  function build(base, q) {
    var ks = Object.keys(q).filter(function (k) { return q[k] && q[k].length; });
    return "#" + base + (ks.length ? "?" + ks.map(function (k) { return k + "=" + q[k].map(encodeURIComponent).join(","); }).join("&") : "");
  }
  function g(q, k) { return (q[k] || []).slice(); }
  function toggle(arr, v) { var i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else arr.push(v); return arr; }

  /* ---------- 絞込ロジック ---------- */
  function hasAll(list, need) { return need.every(function (x) { return list.indexOf(x) >= 0; }); }
  function hasAny(list, any) { return !any.length || any.some(function (x) { return list.indexOf(x) >= 0; }); }
  function matchStylists(f) {
    return named.filter(function (p) {
      var s = storeBy[p.storeSlug];
      return hasAll(p.skills, f.skill) && hasAny(p.languages, f.lang) && hasAny(s.stations, f.st);
    });
  }
  function matchStores(f) {
    return storesSorted.filter(function (s) {
      return hasAll(s.skills, f.skill || []) && hasAny(s.stations, f.st || []) && hasAny([String(s.type)], f.mood || []);
    });
  }

  /* ---------- カード ---------- */
  function stylistCard(p, hit) {
    var s = storeBy[p.storeSlug];
    return '<a class="card pcard" href="#/stylist/' + esc(p.id) + '">' + face(p, "lg") +
      '<span class="pc-b">' + ktag("person") + '<span class="pc-top"><span class="pc-name">' + esc(p.name) + prov(p) + '</span><span class="pc-lang">' + ic("lang") + esc(p.languages.join(" / ")) + "</span></span>" +
      '<span class="pc-shop">' + esc(s.name) + " ・ " + esc(stnText(s)) + "</span>" +
      '<span class="pc-one">' + esc(p.oneLiner || "準備中") + "</span>" +
      tags(p.skills, hit, 4) + "</span>" + ic("arrow", "go") + "</a>";
  }
  function faceStack(slug, max) {
    var st = staffOf(slug);
    if (!st.length) return '<span class="stack-empty">スタイリスト情報は準備中</span>';
    return '<span class="stack">' + st.slice(0, max || 4).map(function (p) { return face(p, "xs"); }).join("") + "</span><span class=\"stack-n\">" + st.length + " 人</span>";
  }
  function storeOne(s) { return s.catch || (s.blurb || s.desc || "").split(/[。\n]/)[0].slice(0, 40) || "準備中"; }
  function storeCard(s, hit) {
    return '<a class="card scard" href="#/salon/' + esc(s.slug) + '"><span class="sc-ph">' + storePhoto(s) + "</span>" +
      '<span class="sc-b"><span class="sc-top">' + ktag("store") + moodBadge(s.type) + '</span><span class="sc-name">' + esc(s.name) + "</span>" + '<span class="sc-one">' + esc(storeOne(s)) + "</span>" +
      '<span class="sc-m">' + ic("walk") + esc(walkText(s)) + "</span>" +
      tags(s.skills, hit, 3) + "</span></a>";
  }
  function storeRow(s, hit, extra) { /* 地図の横・0 件時の一覧で使う横長カード */
    return '<a class="card srow" href="#/salon/' + esc(s.slug) + '" data-slug="' + esc(s.slug) + '"><span class="sr-ph">' + storePhoto(s) + "</span>" +
      '<span class="sr-b"><span class="sr-top">' + ktag("store") + moodBadge(s.type) + "</span><span class=\"sr-name\">" + esc(s.name) + "</span>" +
      '<span class="sr-m">' + esc(extra || walkText(s)) + "</span>" + tags(s.skills, hit, 3) + "</span>" + ic("arrow", "go") + "</a>";
  }
  function workTile(w) {
    var p = w.stylistId ? stylistBy[w.stylistId] : null, s = storeBy[w.storeSlug] || {};
    var href = p ? "#/stylist/" + p.id : "#/salon/" + w.storeSlug;
    return '<a class="work" href="' + href + '"><img src="' + esc(w.img) + '" alt="' + esc(p ? p.name + " の作品" : s.name + " の作品") + '" loading="lazy">' +
      '<span class="cap ' + (p ? "k-person" : "k-store") + '">' + (p ? face(p, "xxs") + esc(p.name) : ic("store") + esc(s.name)) + "</span></a>";
  }
  function moodCard(t) {
    var ph = moodPhotos[t.id][0];
    return '<a class="card mcard" href="#/mood/' + t.id + '"><span class="mc-ph">' + img(ph) + "</span>" +
      '<span class="mc-b">' + ktag("feature") + '<span class="mc-h">' + esc(t.heading) + "</span>" +
      '<span class="mc-t">' + esc(t.article.tagline) + "</span></span></a>";
  }

  /* ---------- 画面: トップ ---------- */
  /* 雑誌の表紙: 仕上がり写真（作品）を最初に大きく → すぐ下に「人で探す」「店で探す」を同じ重さで */
  function viewTop() {
    var seen = {}, cov = BP.works.filter(function (w) { if (seen[w.storeSlug]) return false; seen[w.storeSlug] = 1; return true; }).slice(0, 5);
    var slides = cov.map(function (w, i) {
      var p = w.stylistId ? stylistBy[w.stylistId] : null, s = storeBy[w.storeSlug] || {};
      var href = p ? "#/stylist/" + p.id : "#/salon/" + w.storeSlug;
      return '<div class="sl' + (i === 0 ? " on" : "") + '"><img src="' + esc(w.img) + '" alt="' + esc(s.name) + ' の作品"' + (i ? ' loading="lazy"' : "") + ">" +
        '<a class="cred ' + (p ? "k-person" : "k-store") + '" href="' + href + '">' + (p ? ic("person") : ic("store")) + "<span>" + esc(p ? p.name + " ／ " + s.name : s.name) + "</span>" + ic("arrow") + "</a></div>";
    }).join("");
    var band = named.map(function (p) {
      return '<a class="bandi" href="#/stylist/' + esc(p.id) + '">' + face(p, "ring") + '<span class="nm">' + esc(p.name) + '</span><span class="st">' + esc(storeBy[p.storeSlug].name) + "</span></a>";
    }).join("");
    var works = BP.works.filter(function (w) { return !w.fromStylist; }).slice(0, 4).concat(BP.works.filter(function (w) { return w.fromStylist; }).slice(0, 4));
    var pBg = (named.filter(function (p) { return p.photo; })[0] || {}).photo;
    var shopPics = storesSorted.filter(function (s) { return SP[s.slug]; });
    var sBg = SP["bell"] || (shopPics[0] && SP[shopPics[0].slug]);
    var faces3 = named.filter(function (p) { return p.photo; }).slice(1, 4).map(function (p) { return face(p, "xs"); }).join("");
    var shops3 = shopPics.filter(function (s) { return SP[s.slug] !== sBg; }).slice(0, 3).map(function (s) { return '<span class="sq">' + storePhoto(s, "") + "</span>"; }).join("");
    return '<section class="mag" aria-label="新着の作品"><div class="fx hx">' + slides +
      (cov.length > 1 ? '<span class="dots">' + cov.map(function (w, i) { return '<i class="' + (i === 0 ? "on" : "") + '"></i>'; }).join("") + "</span>" : "") + "</div>" +
      '<div class="cvl"><p class="hero-k">New works ／ 新着の仕上がり</p><h1>バンコクの日系美容室</h1></div></section>' +
      "" +
      '<section class="doors">' +
      '<a class="door k-person" href="#/stylists"><span class="door-bg">' + (pBg ? '<img src="' + esc(pBg) + '" alt="">' : "") + '</span><span class="door-t">' +
      '<span class="door-ic">' + ic("person") + '</span><span class="en">Stylists</span><b>人で探す</b><small>得意や話せる言葉から、担当してほしい人を選ぶ</small>' +
      '<span class="door-f"><span class="stack">' + faces3 + '</span><span class="door-n">' + named.length + " 人" + ic("arrow") + "</span></span></span></a>" +
      '<a class="door k-store" href="#/salons"><span class="door-bg">' + (sBg ? '<img src="' + esc(sBg) + '" alt="">' : "") + '</span><span class="door-t">' +
      '<span class="door-ic">' + ic("store") + '</span><span class="en">Salons</span><b>店で探す</b><small>雰囲気・得意・駅から、通いやすい店を選ぶ</small>' +
      '<span class="door-f"><span class="sqs">' + shops3 + '</span><span class="door-n">' + BP.stores.length + " 店" + ic("arrow") + "</span></span></span></a>" +
      "</section>" +
      '<section class="sec">' + secHd("スタイリスト", "すべて見る", "#/stylists", "person", "Stylists") + '<div class="band" aria-label="スタイリスト">' + band + "</div></section>" +
      '<section class="sec">' + secHd("地図から探す", null, null, null, "Map") +
      '<a class="card mapcard" href="#/map"><span class="mp-svg"><div id="homemap" class="homemap" role="img" aria-label="駅と店の位置"></div><span class="mp-attr">© OpenStreetMap</span></span><span class="mp-b"><span class="mp-t">' + ic("map") + "家や駅の近くの店を地図で見る</span>" +
      '</span>' + ic("arrow", "go") + "</a></section>" +
      '<section class="sec">' + secHd("店舗の雰囲気から探す", null, null, "feature", "Features") + '<div class="moods">' + BP.types.map(moodCard).join("") + "</div></section>" +
      '<section class="sec">' + secHd("新着の作品", "すべて見る", "#/styles", null, "New works") + '<div class="works">' + works.map(workTile).join("") + "</div></section>" +
      (SH.on ? SH.homeSection() : "") + foot();
  }

  /* ---------- 画面: スタイリスト一覧 ---------- */
  function viewStylists(q) {
    var f = { skill: g(q, "skill"), lang: g(q, "lang"), st: g(q, "st") };
    var res = matchStylists(f);
    function cnt(k, v) { var t = { skill: f.skill.slice(), lang: f.lang.slice(), st: f.st.slice() }; toggle(t[k], v); if (f[k].indexOf(v) >= 0) return res.length; return matchStylists(t).length; }
    var skills = BP.skills.filter(function (k) { return named.some(function (p) { return p.skills.indexOf(k) >= 0; }); });
    var any = f.skill.length + f.lang.length + f.st.length;
    var filt = '<div class="filters" id="filters">' +
      chipGroup("得意", "選んだものすべて", "skill", f.skill, skills.map(function (k) { return { v: k, label: k, n: cnt("skill", k) }; })) +
      chipGroup("話せる言葉", "どれか", "lang", f.lang, BP.languages.map(function (k) { return { v: k, label: k, n: cnt("lang", k) }; })) +
      chipGroup("駅", "どれか", "st", f.st, stationsOrd.map(function (s) { return { v: s.slug, label: s.ja, n: cnt("st", s.slug) }; })) +
      "</div>";
    var head = '<div class="result"><p><b>' + res.length + "</b> 人" + (any ? "<small>（" + named.length + " 人中）</small>" : "") + "</p>" +
      (any ? '<a class="clear" href="#/stylists">' + ic("x") + "条件をクリア</a>" : "") + "</div>";
    var body;
    if (res.length) {
      body = '<div class="plist">' + res.map(function (p) { return stylistCard(p, f.skill); }).join("") + "</div>";
    } else {
      var shops = matchStores({ skill: f.skill, st: f.st });
      var drops = [];
      ["skill", "lang", "st"].forEach(function (k) {
        f[k].forEach(function (v) {
          var t = { skill: f.skill.slice(), lang: f.lang.slice(), st: f.st.slice() }; toggle(t[k], v);
          drops.push({ k: k, v: v, n: matchStylists(t).length, href: build("/stylists", t), label: k === "st" ? stationBy[v].ja : v });
        });
      });
      drops.sort(function (a, b) { return b.n - a.n; });
      body = '<div class="zero"><p class="zero-t">この条件のスタイリストは、まだ登録がありません</p>' +
        '<p class="hint">条件を一つはずすと見つかるかもしれません。</p><div class="chips wrap">' +
        drops.map(function (d) { return '<a class="chip drop" href="' + d.href + '">' + ic("x") + "<span>" + esc(d.label) + ' をはずす</span><b class="n">' + d.n + "</b></a>"; }).join("") + "</div></div>" +
        '<section class="sec">' + secHd((f.skill.length ? f.skill.join("・") + " が得意な店" : "この条件に合う店")) +
        (shops.length ? '<div class="rows">' + shops.slice(0, 6).map(function (s) { return storeRow(s, f.skill); }).join("") + "</div>" +
          (shops.length > 6 ? '<a class="card morecard" href="' + build("/salons", { skill: f.skill, st: f.st }) + '">この条件の店をすべて見る（' + shops.length + " 店）" + ic("arrow") + "</a>" : "")
          : '<p class="hint">この条件が得意な店もまだ見つかりません。</p>') + "</section>";
    }
    var restN = BP.stores.length - BP.stores.filter(function (s) { return staffOf(s.slug).length; }).length;
    return '<div class="pagehd">' + '<h1>スタイリスト</h1></div>' + filt + head + body +
      '<a class="card morecard soft" href="#/salons">' + ic("store") + "<span>ほかの " + restN + " 店はスタイリスト情報を準備中です。店で探す</span>" + ic("arrow") + "</a>" + foot();
  }

  /* ---------- 画面: スタイリスト詳細 ---------- */
  function viewStylist(id) {
    var p = stylistBy[id];
    if (!p || p.placeholder) return notFound();
    var s = storeBy[p.storeSlug];
    var ws = worksOfStylist(p.id);
    var items = ws.length ? ws.map(function (w) { return { img: w.img, src: w.source }; }) : (p.works || []).map(function (u) { return { img: u }; });
    var fromShop = false;
    if (!items.length) {
      items = worksOfStore(s.slug).map(function (w) { return { img: w.img, src: w.source }; })
        .concat((s.photos.gallery || []).map(function (u) { return { img: u }; })).slice(0, 6);
      fromShop = true;
    }
    var nShow = items.length >= 5 ? 5 : items.length >= 3 ? 3 : items.length; /* 1 枚目を大きく、2 列で端数が出ない枚数 */
    var similar = named.filter(function (o) { return o.id !== p.id; }).map(function (o) {
      return { o: o, n: o.skills.filter(function (k) { return p.skills.indexOf(k) >= 0; }).length };
    }).filter(function (x) { return x.n; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 4);
    var near = storeNear(s), stn = stationBy[near.slug] ? stationBy[near.slug].ja : stnText(s);
    var career = p.careerYears != null ? esc(p.careerYears) + " 年" : '<span class="muted">準備中</span>';
    function tile(it, i) {
      var ig = it.src && /instagram\.com/.test(it.src);
      return '<span class="work' + (i === 0 ? " big" : "") + '"><img src="' + esc(it.img) + '" alt="' + esc(fromShop ? s.name + " の写真" : p.name + " の作品") + '" loading="lazy">' +
        (ig ? '<a class="igp" href="' + esc(it.src) + '" target="_blank" rel="noopener" aria-label="Instagram の元の投稿を開く">' + ic("ig") + "</a>" : "") + "</span>";
    }
    /* 領域 1: 本人 */
    var me = '<section class="st-me">' + kband("person") +
      '<div class="phead">' + face(p, "xl") + '<div class="ph-b"><h1>' + esc(p.name) + prov(p) + '</h1><p class="role">' + esc(p.role) + "</p>" +
      '<a class="st-shop" href="#/salon/' + esc(s.slug) + '">' + ic("store") + "<b>" + esc(s.name) + "</b><span>" + esc(stn) + "</span>" + ic("arrow", "go") + "</a>" +
      '<p class="one">' + esc(p.oneLiner) + "</p></div></div>" +
      '<dl class="facts">' +
      "<dt>得意" + prov(p) + "</dt><dd>" + tags(p.tags, [], 6) + "</dd>" +
      "<dt>話せる言葉" + prov(p) + "</dt><dd>" + esc(p.languages.join(" / ")) + "</dd>" +
      "<dt>美容師歴</dt><dd>" + career + "</dd>" +
      "<dt>Instagram</dt><dd>" + (p.instagram ? '<a class="btn sub sm" href="' + esc(p.instagram) + '" target="_blank" rel="noopener">' + ic("ig") + "<span>Instagram を見る</span></a>" : '<span class="muted">準備中</span>') + "</dd></dl></section>";
    /* 領域 2: メイン（作品と所属店） */
    var main = '<section class="st-main">' +
      '<div class="st-blk"><h2 class="st-h"><small class="en">Works</small>' + (fromShop ? "所属店の写真" : esc(p.name) + " さんの作品") + "</h2>" +
      (fromShop ? '<p class="hint">本人の作品は準備中のため、所属店の写真を表示しています。</p>' : "") +
      '<div class="works st-works">' + items.slice(0, nShow).map(tile).join("") + "</div></div>" +
      '<div class="st-blk"><h2 class="st-h"><small class="en">Salon</small>所属店</h2>' +
      '<a class="bigshop" href="#/salon/' + esc(s.slug) + '"><span class="bs-ph">' + storePhoto(s) + "</span>" +
      '<span class="bs-b"><span class="sr-top">' + ktag("store") + moodBadge(s.type) + "</span>" +
      '<span class="bs-name">' + esc(s.name) + "</span>" +
      '<span class="bs-m">' + ic("pin") + esc(walkText(s)) + "</span>" + tags(s.skills, p.skills, 4) +
      '<span class="btn sub">' + ic("store") + "<span>店のページを見る</span>" + ic("arrow") + "</span></span></a></div></section>";
    /* 領域 3: 予約と、ほかの人 */
    var side = '<section class="st-side">' +
      '<div class="st-res"><h2 class="st-h3">ご予約</h2><p class="hint">予約はお店の窓口で受け付けています。「' + esc(p.name) + ' さんを希望」とお伝えください。</p>' + btnRes(s) + "</div>" +
      (similar.length ? '<div class="st-sim"><h2 class="st-h3">同じ得意のスタイリスト</h2><div class="minis">' + similar.map(function (x) {
        var o = x.o; return '<a class="mini" href="#/stylist/' + esc(o.id) + '">' + face(o, "sm") + "<b>" + esc(o.name) + "</b><small>" + esc((storeBy[o.storeSlug] || {}).name || "") + "</small></a>";
      }).join("") + "</div></div>" : "") + "</section>";
    return crumb("スタイリスト一覧", "#/stylists") + me + main + side + foot();
  }

  /* ---------- 画面: 店舗一覧 ---------- */
  function storeFilters(f, base, withSt) {
    var pool = function (t) { return matchStores(t).length; };
    function cnt(k, v) { if ((f[k] || []).indexOf(v) >= 0) return pool(f); var t = { mood: g(f, "mood"), skill: g(f, "skill"), st: g(f, "st") }; toggle(t[k], v); return pool(t); }
    var skills = BP.skills.filter(function (k) { return BP.stores.some(function (s) { return s.skills.indexOf(k) >= 0; }); });
    return '<div class="filters" id="filters">' +
      chipGroup("雰囲気", "どれか", "mood", f.mood, BP.types.map(function (t) { return { v: String(t.id), label: t.short, n: cnt("mood", String(t.id)) }; })) +
      chipGroup("得意", "選んだものすべて", "skill", f.skill, skills.map(function (k) { return { v: k, label: k, n: cnt("skill", k) }; })) +
      (withSt ? chipGroup("駅", "どれか", "st", f.st, stationsOrd.map(function (s) { return { v: s.slug, label: s.ja, n: cnt("st", s.slug) }; })) : "") +
      "</div>";
  }
  function viewToggle(f, cur) {
    var q = { mood: f.mood, skill: f.skill, st: f.st };
    return '<div class="seg" role="group" aria-label="表示の切替">' +
      '<a class="' + (cur === "list" ? "on" : "") + '" href="' + build("/salons", q) + '">' + ic("list") + "一覧</a>" +
      '<a class="' + (cur === "map" ? "on" : "") + '" href="' + build("/salons", Object.assign({ view: ["map"] }, q)) + '">' + ic("map") + "地図</a></div>";
  }
  function viewSalons(q) {
    var f = { mood: g(q, "mood"), skill: g(q, "skill"), st: g(q, "st") };
    if ((q.view || [])[0] === "map") return viewMap(q, "salons");
    var res = matchStores(f), any = f.mood.length + f.skill.length + f.st.length;
    return '<div class="pagehd">' + '<h1>店舗</h1></div>' + storeFilters(f, "/salons", true) +
      '<div class="result"><p><b>' + res.length + "</b> 店" + (any ? "<small>（" + BP.stores.length + " 店中）</small>" : "") + "</p>" +
      (any ? '<a class="clear" href="#/salons">' + ic("x") + "条件をクリア</a>" : "") + viewToggle(f, "list") + "</div>" +
      (res.length ? '<div class="slist">' + res.map(function (s) { return storeCard(s, f.skill); }).join("") + "</div>"
        : '<div class="zero"><p class="zero-t">この条件の店はまだありません</p><p class="hint">条件を一つはずしてみてください。</p></div>') + foot();
  }

  /* ---------- 画面: 地図（#/map と #/salons?view=map で共通） ---------- */
  var mapState = null;
  function viewMap(q, from) {
    var f = { mood: g(q, "mood"), skill: g(q, "skill"), st: g(q, "st"), s: g(q, "s") };
    var isSalons = from === "salons";
    return (isSalons ? '<div class="pagehd">' + '<h1>店舗</h1></div>' : '<div class="pagehd">' + kband("store") + '<h1>地図から探す</h1></div>') +
      '<div id="mapfilters"></div>' +
      '<div class="result" id="mapresult"></div>' +
      '<div class="mapwrap"><div class="mapcol"><div class="mapbox"><div id="bpmap" class="bpmap" role="application" aria-label="店の地図"></div><div id="pick" class="pick" hidden></div></div>' +
      '' +
      '<div class="legend">' + BP.types.map(function (t) { return '<span><i style="background:' + M.MOOD_COLOR[t.id] + '"></i>' + esc(t.short) + "</span>"; }).join("") + '<span><i class="stn"></i>駅</span></div>' +
      '</div>' +
      '<div class="listcol"><div class="rows" id="maplist"></div></div></div>' + foot();
  }
  function afterMap(q, from) {
    var isSalons = from === "salons";
    var f = { mood: g(q, "mood"), skill: g(q, "skill"), st: g(q, "st") };
    var pickSlug = g(q, "s")[0] || null;
    var el = document.getElementById("bpmap");
    if (!M.ok()) { el.innerHTML = '<p class="hint" style="padding:16px">地図を読み込めませんでした。店舗一覧からお探しください。</p>'; }
    var ex = M.ok() ? M.explorer(el, BP.stations, function (s) { pick(s.slug, false); }, function (slug) { f.st = f.st[0] === slug ? [] : [slug]; pickSlug = null; refresh(true); }) : null;
    mapState = ex;
    function url() {
      var qq = { mood: f.mood, skill: f.skill, st: f.st, s: pickSlug ? [pickSlug] : [] };
      if (isSalons) qq.view = ["map"];
      return build(isSalons ? "/salons" : "/map", qq);
    }
    function sortStores(list) {
      var st = f.st[0] && stationBy[f.st[0]];
      if (!st) return list;
      return list.slice().sort(function (a, b) { return M.dist(a.geo, st.geo) - M.dist(b.geo, st.geo); });
    }
    function extra(s) {
      var st = f.st[0] && stationBy[f.st[0]];
      if (!st) return walkText(s);
      var w = M.walk(M.dist(s.geo, st.geo));
      return st.ja + "駅から約 " + (w.m >= 1000 ? (w.m / 1000).toFixed(1) + "km" : w.m + "m") + "・徒歩 " + w.min + " 分ほど";
    }
    function pick(slug, pan) {
      pickSlug = slug;
      var box = document.getElementById("pick");
      if (!slug) { box.hidden = true; box.innerHTML = ""; ex && ex.select(null); history.replaceState(null, "", url()); markList(); return; }
      var s = storeBy[slug];
      ex && ex.select(slug); if (pan && ex) ex.focus(slug);
      var st = staffOf(slug);
      box.innerHTML = '<button type="button" class="pick-x" data-act="unpick" aria-label="閉じる">' + ic("x") + "</button>" +
        '<a class="card pick-card" href="#/salon/' + esc(slug) + '"><span class="pk-ph">' + storePhoto(s) + "</span>" +
        '<span class="pk-b"><span class="sr-top">' + ktag("store") + moodBadge(s.type) + "</span>" + '<span class="pk-name">' + esc(s.name) + "</span>" +
        '<span class="pk-m">' + ic("walk") + esc(extra(s)) + "</span>" + tags(s.skills, f.skill, 3) +
        '<span class="pk-ppl">' + (st.length ? '<span class="stack">' + st.map(function (p) { return face(p, "xs"); }).join("") + "</span>" : '<span class="stack-empty">スタイリスト情報は準備中</span>') + "</span>" +
        '<span class="pk-go">店舗ページ' + ic("arrow") + "</span></span></a>" + btnRes(s, true);
      box.hidden = false;
      history.replaceState(null, "", url());
      markList();
    }
    function markList() {
      Array.prototype.forEach.call(document.querySelectorAll("#maplist .srow"), function (a) { a.classList.toggle("sel", a.getAttribute("data-slug") === pickSlug); });
    }
    function refresh(fit) {
      var fm = { mood: f.mood, skill: f.skill, st: [] };
      var res = sortStores(matchStores(fm));
      document.getElementById("mapfilters").innerHTML = storeFilters(fm, "", false);
      var st = f.st[0] && stationBy[f.st[0]];
      document.getElementById("mapresult").innerHTML = "<p><b>" + res.length + "</b> 店" + (st ? "<small>（" + esc(st.ja) + "駅から近い順）</small>" : "") + "</p>" +
        ((f.mood.length + f.skill.length + f.st.length) ? '<button type="button" class="clear" data-act="mapclear">' + ic("x") + "条件をクリア</button>" : "") +
        (isSalons ? viewToggle(f, "map") : "");
      document.getElementById("maplist").innerHTML = res.length ? res.map(function (s) { return storeRow(s, f.skill, extra(s)); }).join("") : '<p class="hint">この条件の店はまだありません。</p>';
      if (ex) { ex.station(st || null); ex.setStores(res, st ? false : (fit && !(f.mood.length + f.skill.length) ? "home" : fit)); }
      if (pickSlug && !res.some(function (s) { return s.slug === pickSlug; })) pickSlug = null;
      pick(pickSlug, false);
    }
    mapState = { ex: ex, onChip: function (k, v) { toggle(f[k], v); refresh(true); }, unpick: function () { pick(null); }, clear: function () { f = { mood: [], skill: [], st: [] }; pickSlug = null; refresh(true); } };
    refresh(true);
    if (pickSlug && ex) ex.focus(pickSlug);
    setTimeout(function () { ex && ex.resize(); }, 60);
  }

  /* ---------- 画面: 店舗ページ ---------- */
  function viewSalon(slug) {
    var s = storeBy[slug];
    if (!s) return notFound();
    var st = staffOf(slug);
    var ws = worksOfStore(slug).map(function (w) { return w; });
    var gal = (s.photos.gallery || []).filter(function (u) { return !ws.some(function (w) { return w.img === u; }); });
    var tiles = ws.map(workTile).concat(gal.map(function (u) { return '<span class="work"><img src="' + esc(u) + '" alt="' + esc(s.name) + ' の写真" loading="lazy"></span>'; })).slice(0, 9);
    var t = moodBy[s.type];
    var gmap = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(s.name + " Bangkok");
    return crumb("店舗一覧", "#/salons") + kband("store") +
      '<div class="cover">' + storePhoto(s) + "</div>" +
      '<section class="shead"><h1>' + esc(s.name) + '</h1><p class="kana">' + esc(s.nameKana || "") + "</p>" +
      '<p class="sh-m">' + moodBadge(s.type) + '<span class="sh-st">' + ic("train") + esc(s.stationText || stnText(s)) + "</span></p>" +
      (s.catch ? '<p class="one">' + esc(s.catch) + "</p>" : "") + "</section>" +
      '<div class="btns2">' + btnHp(s) + btnRes(s) + "</div>" +
      '<section class="sec">' + secHd("基本情報") + '<dl class="facts">' +
      "<dt>住所</dt><dd>" + esc(s.address || "準備中") + "</dd>" +
      "<dt>電話</dt><dd>" + (s.tel ? '<a href="tel:' + esc(s.tel.replace(/[^\d+]/g, "")) + '">' + esc(s.tel) + "</a>" : "準備中") + "</dd>" +
      "<dt>営業時間</dt><dd>" + esc(s.hours || "準備中") + "</dd>" +
      "<dt>定休日</dt><dd>" + esc(s.closed || "準備中") + "</dd>" +
      "<dt>得意</dt><dd>" + tags(s.skills, [], 6) + '</dd></dl>' +
      (s.desc ? '<details class="more-txt"><summary>お店の紹介を読む</summary><p>' + esc(s.desc) + "</p></details>" : "") + "</section>" +
      '<section class="sec staffsec">' + secHd("この店のスタイリスト", null, null, "person") +
      (st.length ? '<div class="plist">' + st.map(function (p) { return stylistCard(p); }).join("") + "</div>"
        : '<div class="empty">' + face({ placeholder: true }, "lg") + "<p>スタイリストの紹介は準備中です。</p></div>") + "</section>" +
      '<section class="sec">' + secHd("この店の作品") + (tiles.length ? '<div class="works">' + tiles.join("") + "</div>" : '<div class="empty">' + noimg("image") + "</div>") + "</section>" +
      '<section class="sec">' + secHd("アクセス") + '<p class="acc-m">' + ic("walk") + esc(walkText(s)) + "</p>" +
      '<div id="minimap" class="minimap" role="img" aria-label="' + esc(s.name) + ' の位置"></div>' +
      '<a class="btn sub" href="' + gmap + '" target="_blank" rel="noopener">' + ic("pin") + "<span>Google マップで開く</span></a></section>" +
      '<section class="sec">' + secHd("ご予約") + btnRes(s) + "</section>" +
      '<section class="sec">' + secHd("口コミ") + '<div class="empty slot">' + ic("star") + "<p>準備中</p></div></section>" +
      (SH.on ? SH.storeSection(s) : '<section class="sec">' + secHd("おすすめ商品") + '<div class="empty slot">' + ic("bag") + "<p>準備中</p></div></section>") +
      '<section class="sec">' + secHd("同じ雰囲気の店", "特集「" + t.heading + "」を読む", "#/mood/" + t.id, "feature") + "</section>" + foot();
  }

  /* ---------- 画面: 雰囲気の特集 ---------- */
  function viewMood(n) {
    var t = moodBy[n];
    if (!t) return notFound();
    var a = t.article, pics = moodPhotos[t.id];
    var shops = storesSorted.filter(function (s) { return s.type === t.id; });
    var ppl = named.filter(function (p) { return storeBy[p.storeSlug].type === t.id; });
    var others = BP.types.filter(function (x) { return x.id !== t.id; });
    return crumb("ホーム", "#/") + kband("feature") +
      '<article class="feature" style="--mc:' + M.MOOD_COLOR[t.id] + '">' +
      '<div class="fx" data-fx="0">' + (pics.length ? pics.map(function (u, i) { return '<img src="' + esc(u) + '" alt="' + esc(t.heading) + " の写真 " + (i + 1) + '" class="sl' + (i === 0 ? " on" : "") + '">'; }).join("") : noimg("store")) +
      (pics.length > 1 ? '<span class="dots">' + pics.map(function (u, i) { return '<i class="' + (i === 0 ? "on" : "") + '"></i>'; }).join("") + "</span>" : "") + "</div>" +
      '<div class="ft-b"><p class="ft-k">特集</p><h1>' + esc(t.heading) + '</h1><p class="ft-tag">' + esc(a.tagline) + "</p>" +
      '<p class="ft-lead">' + esc(a.lead) + '</p><p class="ft-body">' + esc(a.body) + "</p>" +
      '<div class="ft-box"><h2>こんな人に</h2><ul>' + a.forWhom.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="ft-box"><h2>初めて行くときに</h2><ul>' + a.firstVisit.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
      '<p class="ft-note">この種類の店の一般的な説明です。店ごとの詳細は各店舗ページでご確認ください。</p></div></article>' +
      '<section class="sec">' + secHd(t.heading + "（" + shops.length + " 店）", null, null, "store") + '<div class="feat-shops">' +
      shops.map(function (s) {
        return '<a class="card fshop" href="#/salon/' + esc(s.slug) + '"><span class="fs-ph">' + storePhoto(s) + "</span>" +
          '<span class="fs-b">' + ktag("store") + '<span class="fs-name">' + esc(s.name) + '</span><span class="fs-m">' + ic("walk") + esc(walkText(s)) + "</span>" +
          (s.catch ? '<span class="fs-catch">' + esc(s.catch) + "</span>" : "") + '<span class="fs-blurb">' + esc(s.blurb) + "</span></span></a>";
      }).join("") + "</div></section>" +
      (ppl.length ? '<section class="sec">' + secHd("この雰囲気の店のスタイリスト", null, null, "person") + '<div class="plist">' + ppl.map(function (p) { return stylistCard(p); }).join("") + "</div></section>" : "") +
      '<section class="sec">' + secHd("ほかの特集", null, null, "feature") + '<div class="moods sm">' + others.map(moodCard).join("") + "</div></section>" + foot();
  }

  /* ---------- 画面: 作品 ---------- */
  function viewStyles() {
    return '<div class="pagehd"><h1>作品</h1><p class="lead1">' + BP.works.length + " 件</p></div>" +
      '<div class="works all">' + BP.works.map(workTile).join("") + "</div>" + foot();
  }
  function notFound() { return '<div class="pagehd"><h1>ページが見つかりません</h1></div><a class="card morecard" href="#/">ホームへ戻る' + ic("arrow") + "</a>"; }

  /* ---------- EC（shop.js）。?shop=1 のときだけ画面に出す ---------- */
  var SH = window.BPShop({ esc: esc, ic: ic, storeBy: storeBy, stylistBy: stylistBy, face: face, secHd: secHd, foot: foot, crumb: crumb, storeRow: storeRow, chipGroup: chipGroup, build: build, g: g, toggle: toggle, notFound: notFound });
  document.body.setAttribute("data-shop", SH.on ? "1" : "0");

  /* ---------- ルーター ---------- */
  var fxTimer = null, lastBase = null;
  function afterHome() {
    var el = document.getElementById("homemap");
    if (!el) return;
    if (!M.home(el, BP.stores, BP.stations)) el.parentNode.innerHTML = M.previewSvg(BP.stores, BP.stations);
  }
  function render() {
    var r = parse(), p = r.parts, html, tab = "home", after = null;
    if (p[0] === "type" && p[1]) { history.replaceState(null, "", "#/mood/" + p[1]); r = parse(); p = r.parts; }
    if (p[0] === "area" && p[1]) { history.replaceState(null, "", build("/map", { st: [p[1]] })); r = parse(); p = r.parts; }
    M.destroyAll(); mapState = null;
    if (fxTimer) { clearInterval(fxTimer); fxTimer = null; }
    var isMapView = (p[0] === "salons" && (r.q.view || [])[0] === "map");
    switch (p[0]) {
      case undefined: html = viewTop(); after = function () { startFx(); afterHome(); }; break;
      case "stylists": html = viewStylists(r.q); tab = "stylists"; break;
      case "stylist": html = viewStylist(p[1]); tab = "stylists"; break;
      case "salons": html = viewSalons(r.q); tab = "salons"; if (isMapView) after = function () { afterMap(r.q, "salons"); }; break;
      case "salon": html = viewSalon(p[1]); tab = "salons"; after = function () { var s = storeBy[p[1]]; var el = document.getElementById("minimap"); if (s && el) { if (!M.mini(el, s)) el.innerHTML = '<p class="hint" style="padding:12px">地図を読み込めませんでした。</p>'; } }; break;
      case "map": html = viewMap(r.q, "map"); tab = "map"; after = function () { afterMap(r.q, "map"); }; break;
      case "mood": html = viewMood(Number(p[1])); tab = "salons"; after = startFx; break;
      case "styles": html = viewStyles(); tab = "styles"; break;
      case "shop": html = SH.on ? SH.viewShop(r.q) : notFound(); tab = "shop"; break;
      case "product": html = SH.on ? SH.viewProduct(p[1]) : notFound(); tab = "shop"; break;
      case "cart": html = SH.on ? SH.viewCart() : notFound(); tab = "shop"; break;
      case "checkout": html = SH.on ? SH.viewCheckout() : notFound(); tab = "shop"; break;
      case "order": html = SH.on ? SH.viewOrder(p[1]) : notFound(); tab = "shop"; break;
      default: html = notFound();
    }
    var base = p.join("/");
    var keep = base === lastBase && (p[0] === "stylists" || p[0] === "salons" || p[0] === "shop" || p[0] === "cart") && !isMapView;
    var y = window.scrollY;
    app.innerHTML = html;
    document.body.setAttribute("data-route", p[0] || "home");
    lastBase = base;
    Array.prototype.forEach.call(document.querySelectorAll("[data-tab]"), function (a) { a.classList.toggle("on", a.getAttribute("data-tab") === tab); });
    if (after) after();
    SH.badge();
    window.scrollTo(0, keep ? y : 0);
  }
  function startFx() {
    var box = document.querySelector(".fx"); if (!box) return;
    var ims = box.querySelectorAll(".sl"), dots = box.querySelectorAll(".dots i");
    if (ims.length < 2) return;
    var i = 0;
    function go(n) { ims[i].classList.remove("on"); if (dots[i]) dots[i].classList.remove("on"); i = n % ims.length; ims[i].classList.add("on"); if (dots[i]) dots[i].classList.add("on"); }
    fxTimer = setInterval(function () { go(i + 1); }, 4500);
    box.addEventListener("click", function (e) { if (e.target.closest("a")) return; go(i + 1); clearInterval(fxTimer); fxTimer = setInterval(function () { go(i + 1); }, 4500); });
  }

  /* チップ（絞込）は一か所で受ける */
  app.addEventListener("click", function (e) {
    if (SH.onClick(e, render)) return;
    var b = e.target.closest("button.chip");
    if (b) {
      var k = b.getAttribute("data-k"), v = b.getAttribute("data-v");
      if (mapState && mapState.onChip) { mapState.onChip(k, v); return; }
      var r = parse(), q = r.q;
      q[k] = toggle(g(q, k), v);
      history.replaceState(null, "", build("/" + r.parts.join("/"), q));
      render();
      return;
    }
    var act = e.target.closest("[data-act]");
    if (act && mapState) {
      var a = act.getAttribute("data-act");
      if (a === "unpick") mapState.unpick();
      if (a === "mapclear") mapState.clear();
    }
  });
  app.addEventListener("submit", function (e) { SH.onSubmit(e); });
  window.addEventListener("hashchange", render);
  render();
})();
