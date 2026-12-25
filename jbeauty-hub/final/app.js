/* J-BEAUTY HUB 完成版モック（案 1 ポータル直系＋メーカー・商品のページに下固定ボタン）
   データは ../_shared/jbh-data.json の 1 か所だけ。画面はここで描く。
   経路: #/ メイン ・ #/cat ・ #/cat/<id> ・ #/map ・ #/worry/<id> ・ #/brand/<id> ・ #/product/<id> ・ #/join/<brand>/<2〜5> ・ #/report
   QR の模擬: ?brand=<id> で開くとメーカーのページへ（読み取りを 1 回数える） */
(function () {
  var app = document.getElementById("app"), top = document.getElementById("top"), sheet = document.getElementById("sheet");
  var D, brandBy = {}, productBy = {}, catBy = {};
  var LANGS = ["th", "en", "ja"], LABEL = { th: "ไทย", en: "EN", ja: "日本語" };
  var lang = (function () {
    var s = null; try { s = localStorage.getItem("jbh-lang"); } catch (e) {}
    if (LANGS.indexOf(s) >= 0) return s;
    var n = (navigator.language || "en").toLowerCase();
    return n.indexOf("th") === 0 ? "th" : n.indexOf("ja") === 0 ? "ja" : "en";
  })();
  var homeCat = null;

  /* ---------- 小道具 ---------- */
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ic(id, cls) { return '<svg class="ic' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function t(k) { return (D.ui[lang] && D.ui[lang][k]) || D.ui.ja[k] || k; }
  function L(o) { if (o == null) return ""; if (typeof o === "string" || Array.isArray(o)) return o; return o[lang] != null && o[lang] !== "" ? o[lang] : (o.ja || ""); }
  function jt(k) { return D.join.text[lang][k] || D.join.text.ja[k]; }
  function img(key) { return "../_shared/img/" + key + ".webp"; }
  function photo(key, alt) { return key ? '<img src="' + img(key) + '" alt="' + esc(alt || "") + '" loading="lazy">' : '<div class="noimg">' + ic("store") + "<span>" + esc(t("soon")) + "</span></div>"; }
  function catName(id) { var c = catBy[id]; return c ? (c[lang] || c.ja) : ""; }
  function zoneKind(z) { var k = D.booth.zones.filter(function (x) { return x.id === z; })[0]; return k ? k.kind : "area"; }
  function zoneText(zs) { return zs.map(function (z) { return (zoneKind(z) === "shelf" ? t("shelf") : t("area")) + " " + z; }).join("・"); }
  function brandsIn(cat) { return D.brands.filter(function (b) { return !cat || b.cats.indexOf(cat) >= 0; }); }
  function allProducts() { return Object.keys(productBy).map(function (k) { return productBy[k]; }); }
  function brandsAt(z) { return D.brands.filter(function (b) { return b.zones.indexOf(z) >= 0; }); }

  /* 計測の模擬（localStorage） */
  function counts() { try { return JSON.parse(localStorage.getItem("jbh-count") || "{}"); } catch (e) { return {}; } }
  function count(k) { try { var s = counts(); s[k] = (s[k] || 0) + 1; localStorage.setItem("jbh-count", JSON.stringify(s)); } catch (e) {} }

  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove("on"); }, 2200);
  }

  /* ---------- 共通の部品 ---------- */
  function header() {
    return '<header class="hd"><div class="hd-in"><a class="logo" href="#/"><span class="logo-dot" aria-hidden="true"></span>J-BEAUTY HUB</a>' +
      '<div class="lang" role="group" aria-label="' + esc(t("langLabel")) + '">' + LANGS.map(function (l) {
        return '<button type="button" data-lang="' + l + '" aria-pressed="' + (l === lang) + '"' + (l === lang ? ' class="on"' : "") + ">" + LABEL[l] + "</button>";
      }).join("") + "</div></div></header>";
  }
  function tabbar(on) {
    var it = [["home", "#/", "home", t("home")], ["cat", "#/cat", "grid", t("cats")], ["map", "#/map", "map", t("map")], ["worry", "#/worry/hair", "sparkle", t("byWorry")]];
    return '<nav class="tabbar" aria-label="menu">' + it.map(function (x) { return '<a href="' + x[1] + '"' + (on === x[0] ? ' class="on" aria-current="page"' : "") + ">" + ic(x[2]) + "<span>" + esc(x[3]) + "</span></a>"; }).join("") + "</nav>";
  }
  function secHd(title, k, extra) { return '<div class="sec-hd"><div class="sh-t">' + (k ? '<span class="sh-k">' + esc(k) + "</span>" : "") + "<h2>" + esc(title) + "</h2></div>" + (extra || "") + "</div>"; }
  function catTag(id) { return catBy[id] ? '<span class="ktag">' + ic(catBy[id].ic) + "<span>" + esc(catName(id)) + "</span></span>" : ""; }
  function back(href, label) { return '<a class="back" href="' + href + '">' + ic("back") + esc(label) + "</a>"; }
  function brandCard(b) {
    return '<a class="card scard' + (b.soon ? " soon" : "") + '" href="#/brand/' + b.id + '"><span class="sc-ph">' + photo(b.cover, b.name) + '<span class="zone">' + ic("shelf") + esc(zoneText(b.zones)) + "</span></span>" +
      '<span class="sc-b"><span class="sc-top">' + b.cats.map(catTag).join("") + '</span><span class="sc-name">' + esc(b.name) + (L(b.kana) ? "<small>" + esc(L(b.kana)) + "</small>" : "") + '</span><span class="sc-one">' + esc(L(b.one)) + "</span></span>" + ic("arrow", "go") + "</a>";
  }
  function prodCard(p, showBrand) {
    var b = brandBy[p.brand];
    return '<a class="card pcard" href="#/product/' + p.id + '"><span class="pc-ph">' + photo(p.img, p.name) + '</span><span class="pc-nm">' + esc(p.name) + "</span>" +
      '<span class="pc-s">' + esc(showBrand ? b.name + " ・ " + zoneText(b.zones) : (L(p.short) || catName(p.cat))) + "</span></a>";
  }
  function prodRow(p) {
    var b = brandBy[p.brand];
    return '<a class="card srow" href="#/product/' + p.id + '"><span class="sr-ph">' + photo(p.img, p.name) + '</span><span class="sr-b"><span class="sr-br">' + esc(b.name) + '</span><span class="sr-name">' + esc(p.name) + '</span><span class="sr-m">' + ic("shelf") + esc(zoneText(b.zones)) + "</span></span>" + ic("arrow", "go") + "</a>";
  }
  function foot() { return '<footer class="foot"><span class="logo"><span class="logo-dot"></span>J-BEAUTY HUB</span><span>' + esc(L(D.event.name)) + " ・ " + esc(L(D.event.dates)) + " ・ " + esc(L(D.event.venue)) + '</span><a href="#/report">' + esc(t("report")) + "</a></footer>"; }

  function boothSvg(hl, opt) {
    opt = opt || {}; hl = hl || [];
    function cell(id, x, y, w, h) {
      var kind = zoneKind(id), on = hl.indexOf(id) >= 0, names = brandsAt(id).map(function (b) { return b.name; });
      var nm = kind === "shelf" ? (names[0] || "").split(" ")[0].slice(0, 8) : names.slice(0, 2).join(" / ");
      var g = '<g class="bz ' + kind + (on ? " on" : "") + (names.length ? "" : " empty") + '"' + (opt.tap ? ' data-zone="' + id + '" role="button" tabindex="0" aria-label="' + esc(zoneText([id])) + '"' : "") + ">" +
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/><text class="bz-id" x="' + (x + 8) + '" y="' + (y + 20) + '">' + id + "</text>" +
        (opt.names && nm ? '<text class="bz-nm" x="' + (x + 7) + '" y="' + (y + h - 9) + '">' + esc(nm) + "</text>" : "") + "</g>";
      return g;
    }
    var s = '<svg class="booth" viewBox="0 0 340 236" role="img" aria-label="' + esc(t("boothMap")) + '"><rect class="bz-floor" x="1" y="1" width="338" height="234" rx="10"/>';
    ["G", "H", "I", "J", "K", "L"].forEach(function (z, i) { s += cell(z, 10 + i * 54, 10, 50, 60); });
    ["A", "B", "C"].forEach(function (z, i) { s += cell(z, 10 + i * 108, 84, 104, 66); });
    ["D", "E", "F"].forEach(function (z, i) { s += cell(z, 10 + i * 108, 158, 104, 66); });
    return s + "</svg>";
  }
  function extLink(href, act, brand, cls, iconId, label) {
    if (!href) return '<span class="' + cls + ' off">' + ic(iconId) + "<span>" + esc(label) + "</span></span>";
    var ext = href.charAt(0) !== "#";
    return '<a class="' + cls + '" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ' data-act="' + act + '" data-brand="' + brand + '">' + ic(iconId) + "<span>" + esc(label) + "</span></a>";
  }
  function brandDock(b) {
    return '<nav class="dock" aria-label="' + esc(b.name) + '">' + extLink(b.web, "buy", b.id, "d-main", "bag", t("buyAt")) +
      '<div class="d-sub">' + extLink(b.ig ? "https://www.instagram.com/" + b.ig + "/" : null, "follow", b.id, "d-btn", "ig", t("follow")) + extLink(b.soon ? null : "#line", "line", b.id, "d-btn", "chat", t("askLine")) + "</div></nav>";
  }
  function sampleBand(b) {
    return '<a class="card sband" href="#/join/' + b.id + '/2" data-act="sample" data-brand="' + b.id + '"><span class="sb-ic">' + ic("bag") + '</span><span class="sb-b"><b>' + esc(t("sampleBand")) + '</b><span class="sb-go">' + esc(t("sampleBtn")) + ic("arrow") + "</span></span></a>";
  }
  function askBtn(key, brand, label) { return '<button type="button" class="ask" data-chat="' + key + '" data-brand="' + brand + '">' + ic("chat") + "<span>" + esc(label) + "</span></button>"; }
  function setFor(b, p) {
    if (D.chat.sets[b.id]) return b.id;
    return (p && p.cat) || b.cats[0] || "hair";
  }

  /* ---------- メイン ---------- */
  function viewHome() {
    var chips = '<div class="chips" role="group" aria-label="' + esc(t("byCat")) + '">' + ['<button type="button" class="chip' + (!homeCat ? " on" : "") + '" data-hcat="">' + esc(t("all")) + '<b class="n">' + D.brands.length + "</b></button>"].concat(D.categories.map(function (c) {
      return '<button type="button" class="chip' + (homeCat === c.id ? " on" : "") + '" data-hcat="' + c.id + '">' + ic(c.ic) + "<span>" + esc(c[lang] || c.ja) + '</span><b class="n">' + brandsIn(c.id).length + "</b></button>";
    })).join("") + "</div>";
    var list = brandsIn(homeCat).concat(homeCat ? [] : []);
    if (!homeCat) list = D.brands.filter(function (b) { return !b.soon; }).concat(D.brands.filter(function (b) { return b.soon; }));
    var collage = ["dot-cover", "cezanne", "kinujo", "roland"].map(function (k) { return '<img src="' + img(k) + '" alt="">'; }).join("");
    var worry = D.worries.map(function (w, i) {
      var pics = ["dot-oil", "poho-cover", "cezanne-p2"];
      return '<a class="card mcard" href="#/worry/' + w.id + '"><span class="mc-ph"><img src="' + img(pics[i]) + '" alt="" loading="lazy"><span class="mc-no">0' + (i + 1) + '</span></span><span class="mc-b"><span class="mc-kicker">' + ic(w.ic) + esc(t(w.id)) + '</span><span class="mc-h">' + esc(L(w.items[0].label)) + '</span><span class="mc-t">' + esc(w.items.slice(1).map(function (x) { return L(x.label); }).join("・")) + "</span></span></a>";
    }).join("");
    return '<section class="hero"><div class="hero-ph" aria-hidden="true">' + collage + '</div><div class="hero-in"><p class="hero-k">' + esc(L(D.event.name)) + '</p><h1>J-BEAUTY HUB</h1><p class="hero-s">' + esc(t("hubLead")) + '</p><p class="hero-m">' + ic("clock") + esc(L(D.event.dates)) + "　" + ic("pin") + esc(L(D.event.venue)) + "</p></div></section>" +
      '<section class="sec" id="s-cat">' + secHd(t("byCat"), "Category") + '<div class="catbar">' + chips + "</div>" +
      '<p class="result"><b>' + list.length + "</b> " + esc(t("brands")) + (homeCat ? ' <a class="more" href="#/cat/' + homeCat + '">' + esc(catName(homeCat)) + " " + esc(t("products")) + ic("arrow") + "</a>" : "") + '</p><div class="slist">' + list.map(brandCard).join("") + "</div></section>" +
      '<section class="sec">' + secHd(t("boothMap"), "Booth map") + '<a class="card mapcard" href="#/map"><span class="mp-svg">' + boothSvg([], { names: true }) + '</span><span class="mp-b"><span class="mp-t">' + ic("map") + esc(t("boothMapSub")) + "</span>" + ic("arrow", "go") + "</span></a></section>" +
      '<section class="sec">' + secHd(t("byWorry"), "Concerns") + '<div class="moods">' + worry + "</div></section>" + foot();
  }

  /* ---------- カテゴリー ---------- */
  function viewCats() {
    return '<div class="pagehd"><h1>' + esc(t("byCat")) + "</h1></div>" + '<div class="cgrid">' + D.categories.map(function (c) {
      var bs = brandsIn(c.id), ps = allProducts().filter(function (p) { return p.cat === c.id; });
      var ph = ps[0] ? ps[0].img : null;
      return '<a class="card ccard" href="#/cat/' + c.id + '"><span class="cc-ph">' + photo(ph, "") + '</span><span class="cc-b"><span class="cc-t">' + ic(c.ic) + esc(c[lang] || c.ja) + '</span><span class="cc-n">' + bs.length + " " + esc(t("brands")) + " ・ " + ps.length + " " + esc(t("items")) + "</span></span></a>";
    }).join("") + "</div>" + foot();
  }
  function viewCat(id) {
    var c = catBy[id]; if (!c) return viewCats();
    var ps = allProducts().filter(function (p) { return p.cat === id; });
    var chips = '<div class="chips">' + D.categories.map(function (x) { return '<a class="chip' + (x.id === id ? " on" : "") + '" href="#/cat/' + x.id + '">' + ic(x.ic) + "<span>" + esc(x[lang] || x.ja) + "</span></a>"; }).join("") + "</div>";
    return back("#/cat", t("byCat")) + '<div class="catbar">' + chips + "</div>" + '<div class="pagehd"><h1>' + ic(c.ic, "h1ic") + esc(c[lang] || c.ja) + "</h1></div>" +
      '<section class="sec">' + secHd(t("brands")) + '<div class="rows">' + brandsIn(id).map(function (b) {
        return '<a class="card srow" href="#/brand/' + b.id + '"><span class="sr-ph">' + photo(b.cover, b.name) + '</span><span class="sr-b"><span class="sr-name">' + esc(b.name) + '</span><span class="sr-one">' + esc(L(b.one)) + '</span><span class="sr-m">' + ic("shelf") + esc(zoneText(b.zones)) + "</span></span>" + ic("arrow", "go") + "</a>";
      }).join("") + "</div></section>" +
      '<section class="sec">' + secHd(t("products")) + '<div class="pgrid">' + ps.map(function (p) { return prodCard(p, true); }).join("") + "</div></section>" + foot();
  }

  /* ---------- 配置図 ---------- */
  function viewMap(q) {
    var z = q.get("z");
    var hl = z ? z.split(",") : [];
    var list = hl.length ? D.brands.filter(function (b) { return b.zones.some(function (x) { return hl.indexOf(x) >= 0; }); }) : [];
    return '<div class="pagehd"><h1>' + esc(t("boothMap")) + '</h1><p class="lead1">' + esc(L(D.event.booth)) + " ・ " + esc(L(D.event.venue)) + "</p></div>" +
      '<div class="card mapcard big"><div class="mp-svg">' + boothSvg(hl, { names: true, tap: true }) + "</div></div>" +
      '<section class="sec">' + secHd(hl.length ? zoneText(hl) + " ・ " + t("brandsHere") : t("tapZone")) +
      (hl.length ? (list.length ? '<div class="rows">' + list.map(function (b) {
        return '<a class="card srow" href="#/brand/' + b.id + '"><span class="sr-ph">' + photo(b.cover, b.name) + '</span><span class="sr-b"><span class="sr-name">' + esc(b.name) + '</span><span class="sr-one">' + esc(L(b.one)) + '</span><span class="sr-m">' + ic("shelf") + esc(zoneText(b.zones)) + "</span></span>" + ic("arrow", "go") + "</a>";
      }).join("") + "</div>" : '<p class="empty">' + esc(t("noBrand")) + "</p>") :
        '<div class="zlist">' + D.booth.zones.filter(function (x) { return brandsAt(x.id).length; }).map(function (x) {
          return '<a class="zl" href="#/map?z=' + x.id + '"><b>' + x.id + "</b><span>" + esc(brandsAt(x.id).map(function (b) { return b.name; }).join("・")) + "</span></a>";
        }).join("") + "</div>") + "</section>" + foot();
  }

  /* ---------- 悩みで探す ---------- */
  function viewWorry(id, q) {
    var w = D.worries.filter(function (x) { return x.id === id; })[0] || D.worries[0];
    var sel = parseInt(q.get("i") || "0", 10); if (!w.items[sel]) sel = 0;
    var it = w.items[sel];
    return '<div class="pagehd"><h1>' + esc(t("byWorry")) + '</h1><p class="lead1">' + esc(t("worryLead")) + "</p></div>" +
      '<div class="seg3">' + D.worries.map(function (x) { return '<a href="#/worry/' + x.id + '"' + (x.id === w.id ? ' class="on"' : "") + ">" + ic(x.ic) + esc(t(x.id)) + "</a>"; }).join("") + "</div>" +
      '<div class="chips wrap">' + w.items.map(function (x, i) { return '<a class="chip' + (i === sel ? " on" : "") + '" href="#/worry/' + w.id + "?i=" + i + '">' + esc(L(x.label)) + "</a>"; }).join("") + "</div>" +
      '<section class="sec">' + secHd(L(it.label)) + '<div class="rows">' + it.products.map(function (pid) { return productBy[pid] ? prodRow(productBy[pid]) : ""; }).join("") + "</div>" +
      '<button type="button" class="ask wide" data-chat="' + w.id + '" data-brand="">' + ic("chat") + "<span>" + esc(t("chatTitle")) + "</span></button></section>" + foot();
  }

  /* ---------- メーカー ---------- */
  function viewBrand(id) {
    var b = brandBy[id]; if (!b) return viewHome();
    var about = L(b.about), media = b.media || [];
    if (b.soon) {
      return back("#/", t("backHub")) + '<section class="shero"><span class="sh-ph">' + photo(null) + '</span><div class="sh-b"><h1>' + esc(b.name) + '</h1><p class="lead1">' + esc(t("soon")) + '</p><p class="zoneline">' + ic("shelf") + "<b>" + esc(zoneText(b.zones)) + "</b></p></div></section>" +
        '<section class="sec">' + secHd(t("where"), "Booth") + '<a class="card mapcard" href="#/map?z=' + b.zones.join(",") + '"><span class="mp-svg">' + boothSvg(b.zones) + "</span></a></section>" +
        '<section class="sec"><a class="card morecard" href="#/">' + ic("home") + "<span>" + esc(t("backHub")) + "</span>" + ic("arrow") + "</a></section>" + foot() + brandDock(b);
    }
    return back("#/", t("backHub")) +
      '<section class="shero"><span class="sh-ph">' + photo(b.cover, b.name) + '</span><div class="sh-b"><span class="sc-top">' + b.cats.map(catTag).join("") + "</span><h1>" + esc(b.name) + "</h1>" +
      '<p class="lead1">' + esc(L(b.one)) + '</p><p class="zoneline">' + ic("shelf") + "<b>" + esc(zoneText(b.zones)) + "</b></p></div></section>" +
      (about && about.length ? '<section class="sec">' + secHd(t("about"), "About") + '<div class="card about">' + about.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + "</div></section>" : "") +
      '<section class="sec">' + secHd(t("today"), "Today", '<span class="cnt">' + b.products.length + " " + esc(t("items")) + "</span>") + askBtn(setFor(b), b.id, t("askProducts")) +
      '<div class="band">' + b.products.map(function (p) { return prodCard(p); }).join("") + "</div>" + sampleBand(b) + "</section>" +
      (media.length ? '<section class="sec">' + secHd(t("media"), "Photos & videos") + '<div class="works">' + media.map(function (k, i) {
        return '<a class="work" href="https://www.instagram.com/' + esc(b.ig) + '/" target="_blank" rel="noopener"><img src="' + img(k) + '" alt="" loading="lazy"><span class="cap">' + ic(i % 2 ? "play" : "ig") + "@" + esc(b.ig) + "</span></a>";
      }).join("") + "</div></section>" : "") +
      '<section class="sec">' + secHd(t("where"), "Booth") + '<a class="card mapcard" href="#/map?z=' + b.zones.join(",") + '"><span class="mp-svg">' + boothSvg(b.zones) + '</span><span class="mp-b"><span class="mp-t">' + ic("shelf") + esc(zoneText(b.zones)) + "</span>" + ic("arrow", "go") + "</span></a></section>" +
      '<section class="sec"><a class="card morecard" href="#/">' + ic("home") + "<span>" + esc(t("backHub")) + "</span>" + ic("arrow") + "</a></section>" + foot() + brandDock(b);
  }

  /* ---------- 商品 ---------- */
  function viewProduct(id) {
    var p = productBy[id]; if (!p) return viewHome();
    var b = brandBy[p.brand], feats = L(p.features), who = L(p.forWho), same = allProducts().filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).slice(0, 8);
    var boothHref = "#/map?z=" + b.zones.join(",");
    return back("#/brand/" + b.id, b.name) +
      '<section class="phero"><span class="pp-ph">' + photo(p.img, p.name) + '</span><div class="pp-b">' + catTag(p.cat) + '<a class="pp-br" href="#/brand/' + b.id + '">' + esc(b.name) + "</a><h1>" + esc(p.name) + "</h1>" +
      (L(p.short) ? '<p class="lead1">' + esc(L(p.short)) + "</p>" : "") + '<p class="price">' + esc(t("price")) + "　<b>" + (p.price ? "฿" + esc(p.price) : esc(t("priceTbd"))) + "</b></p>" +
      askBtn(setFor(b, p), b.id, t("askThis")) + "</div></section>" +
      (feats && feats.length ? '<section class="sec">' + secHd(t("features"), "Highlights") + '<ol class="feats">' + feats.map(function (f, i) { return '<li><span class="fn">' + (i + 1) + "</span>" + esc(f) + "</li>"; }).join("") + "</ol></section>" : "") +
      (L(p.howto) ? '<section class="sec">' + secHd(t("howto"), "How to use") + '<div class="card howto"><span class="ht-ph">' + photo(b.cover, "") + ic("play", "pl") + "</span><p>" + esc(L(p.howto)) + "</p></div></section>" : "") +
      (who && who.length ? '<section class="sec">' + secHd(t("forWho"), "Good for") + '<div class="tags">' + who.map(function (w) { return '<span class="tag">' + ic("check") + esc(w) + "</span>"; }).join("") + "</div></section>" : "") +
      '<section class="sec"><div class="acts">' + extLink(boothHref, "buybooth", b.id, "btn main", "shelf", t("buyBooth") + " ・ " + zoneText(b.zones)) + extLink(b.web, "buy", b.id, "btn sub", "bag", t("buyLater")) + "</div>" + sampleBand(b) + "</section>" +
      (same.length ? '<section class="sec">' + secHd(t("sameCat"), catName(p.cat)) + '<div class="band">' + same.map(function (x) { return prodCard(x, true); }).join("") + "</div></section>" : "") +
      '<section class="sec"><a class="card morecard" href="#/">' + ic("home") + "<span>" + esc(t("backHub")) + "</span>" + ic("arrow") + "</a></section>" + foot() +
      '<nav class="dock">' + extLink(boothHref, "buybooth", b.id, "d-main", "shelf", t("buyBooth") + " ・ " + zoneText(b.zones)) + '<div class="d-sub one">' + extLink(b.web, "buy", b.id, "d-btn", "bag", t("buyLater")) + "</div></nav>";
  }

  /* ---------- 登録の流れ ②〜⑤（①はメーカー・商品のページの帯） ---------- */
  function joinState() { try { return JSON.parse(sessionStorage.getItem("jbh-join") || "{}"); } catch (e) { return {}; } }
  function saveJoin(s) { try { sessionStorage.setItem("jbh-join", JSON.stringify(s)); } catch (e) {} }
  function steps(n) {
    return '<ol class="steps" aria-label="' + esc(jt("step")) + '">' + [1, 2, 3, 4, 5].map(function (i) { return '<li class="' + (i < n ? "done" : i === n ? "on" : "") + '">' + i + "</li>"; }).join("") + "</ol>";
  }
  function chatTop() { return '<div class="lchat-hd"><span class="lc-av">J-B</span><span class="lc-nm"><b>' + esc(jt("addTitle")) + "</b><small>" + esc(jt("addSub")) + "</small></span></div>"; }
  function viewJoin(bid, step) {
    var b = brandBy[bid] || brandBy.dot, s = joinState();
    step = Math.min(5, Math.max(2, parseInt(step, 10) || 2));
    var out = back("#/brand/" + b.id, b.name) + steps(step) + '<div class="lphone">' + chatTop();
    if (step === 2) {
      out += '<div class="lc-body center"><span class="lc-big">J-B</span><h1>' + esc(jt("addTitle")) + "</h1><p>" + esc(jt("addSub")) + '</p><a class="btn main" href="#/join/' + b.id + '/3" data-act="friend" data-brand="' + b.id + '">' + ic("check") + "<span>" + esc(jt("addBtn")) + '</span></a><p class="lc-note">' + esc(jt("lineNote")) + "</p></div>";
    } else if (step === 3) {
      var opt = function (k, v, label, on) { return '<button type="button" class="chip' + (on ? " on" : "") + '" data-jq="' + k + '" data-jv="' + esc(v) + '" aria-pressed="' + !!on + '">' + (on ? ic("check") : "") + "<span>" + esc(label) + "</span></button>"; };
      out += '<div class="lc-body"><p class="bubble">' + esc(jt("thanks")) + "</p>" +
        '<div class="jq"><h2>1. ' + esc(jt("q1")) + '</h2><div class="chips wrap">' + D.join.q1.map(function (o, i) { return opt("q1", i, L(o), s.q1 === String(i)); }).join("") + "</div></div>" +
        '<div class="jq"><h2>2. ' + esc(jt("q2")) + '</h2><div class="chips wrap">' + D.categories.map(function (c) { return opt("q2", c.id, c[lang] || c.ja, (s.q2 || []).indexOf(c.id) >= 0); }).join("") + "</div></div>" +
        '<div class="jq"><h2>3. ' + esc(jt("q3")) + '</h2><div class="chips wrap">' + D.join.q3.map(function (o) { return opt("q3", o.id, L(o), (s.q3 || []).indexOf(o.id) >= 0); }).join("") + "</div></div>" +
        '<div class="consent">' + ["c1", "c2", "c3"].map(function (k) { return '<label><input type="checkbox" data-jc="' + k + '"' + (s[k] ? " checked" : "") + "><span>" + esc(jt(k)) + "</span></label>"; }).join("") + "</div>" +
        '<p class="jerr" id="jerr" role="alert"></p><button type="button" class="btn main" data-jsend="' + b.id + '">' + esc(jt("send")) + "</button></div>";
    } else if (step === 4) {
      var pick = (s.q3 || []).map(function (id) { return D.join.q3.filter(function (o) { return o.id === id; })[0]; }).filter(Boolean)[0];
      var rec = productBy[pick ? pick.sample : ""] || (b.id === "dot" ? productBy["dot-mas"] : b.products[0]) || productBy["dot-mas"];
      var rb = brandBy[rec.brand];
      out += '<div class="lc-body"><p class="bubble">' + esc(jt("codeLead")) + '</p><div class="code"><span>' + esc(s.code || "L-0427") + "</span></div>" +
        '<p class="rec-k">' + esc(jt("rec")) + '</p><a class="card srow" href="#/product/' + rec.id + '"><span class="sr-ph">' + photo(rec.img, rec.name) + '</span><span class="sr-b"><span class="sr-br">' + esc(rb.name) + '</span><span class="sr-name">' + esc(rec.name) + '</span><span class="sr-m">' + ic("shelf") + esc(zoneText(rb.zones)) + "</span></span>" + ic("arrow", "go") + "</a>" +
        '<a class="lc-link" href="#/product/' + rec.id + '">' + ic("play") + esc(jt("howtoLink")) + "</a>" +
        '<a class="btn sub" href="#/join/' + b.id + '/5">' + esc(jt("next")) + ic("arrow") + "</a></div>" +
        '<nav class="lmenu">' + D.join.menu.map(function (m) { return '<span>' + ic(m.ic) + esc(L(m)) + "</span>"; }).join("") + "</nav>";
    } else {
      var pick5 = (s.q3 || []).map(function (id) { return D.join.q3.filter(function (o) { return o.id === id; })[0]; }).filter(Boolean)[0];
      var rec5 = productBy[pick5 ? pick5.sample : ""] || (b.id === "dot" ? productBy["dot-mas"] : b.products[0]) || productBy["dot-mas"];
      out += '<div class="lc-body"><h2 class="after-t">帰ったあとに届くもの</h2>' + D.join.after.map(function (a) {
        return '<div class="after"><span class="when">' + esc(a.when) + '</span><p class="bubble">' + esc(a.text.replace("{product}", rec5.name).replace("{brand}", brandBy[rec5.brand].name)) + "</p></div>";
      }).join("") + '<a class="btn sub" href="#/brand/' + b.id + '">' + ic("back") + esc(jt("back")) + "</a></div>";
    }
    return out + "</div>";
  }

  /* ---------- メーカーへの報告（計測の模擬＋案 H の見本） ---------- */
  function viewReport() {
    var c = counts();
    function n(k) { return c[k] || 0; }
    function sumPrefix(pre) { return Object.keys(c).filter(function (k) { return k.indexOf(pre) === 0; }).reduce(function (a, k) { return a + c[k]; }, 0); }
    var rows = D.brands.map(function (b) {
      var pv = b.products.reduce(function (a, p) { return a + n("productview:" + p.id); }, 0);
      return { b: b, v: [n("qr:" + b.id), n("brandview:" + b.id), pv, n("btn:" + b.id + ":buy") + n("btn:" + b.id + ":buybooth"), n("btn:" + b.id + ":follow"), n("btn:" + b.id + ":line"), n("joined:" + b.id), sumPrefix("chat:" + b.id + ":")] };
    });
    var head = ["QR", "ページ", "商品", "買える場所", "フォロー", "LINE", "登録", "相談"];
    var catV = D.categories.map(function (cat) { return { c: cat, v: allProducts().filter(function (p) { return p.cat === cat.id; }).reduce(function (a, p) { return a + n("productview:" + p.id); }, 0) }; }).sort(function (a, b) { return b.v - a.v; });
    var topP = allProducts().map(function (p) { return { p: p, v: n("productview:" + p.id) }; }).filter(function (x) { return x.v; }).sort(function (a, b) { return b.v - a.v; }).slice(0, 5);
    var R = D.reportSample, maxTop = R.top[0].n;
    return '<div class="pagehd"><h1>メーカーへの報告</h1><p class="lead1">このスマホで開いた回数・押した回数を数えています。</p></div>' +
      '<section class="sec">' + secHd("ブランド別の数", "Counts") + '<div class="tw"><table class="rtable"><thead><tr><th>ブランド</th>' + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) { return '<tr><th><a href="#/brand/' + r.b.id + '">' + esc(r.b.name) + "</a></th>" + r.v.map(function (x) { return '<td class="' + (x ? "hit" : "") + '">' + x + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" +
      '<div class="rbtns"><button type="button" class="btn sub sm" data-rep="fill">デモ用に数を入れる</button><button type="button" class="btn sub sm" data-rep="reset">数を 0 に戻す</button></div></section>' +
      '<section class="sec">' + secHd("よく見られたカテゴリー・商品", "Views") + '<div class="bars">' + catV.map(function (x) {
        var mx = catV[0].v || 1; return '<div class="bar"><span class="bl">' + esc(x.c.ja) + '</span><span class="bt"><i style="width:' + Math.round(100 * x.v / mx) + '%"></i></span><b>' + x.v + "</b></div>";
      }).join("") + "</div>" + (topP.length ? '<ol class="topp">' + topP.map(function (x) { return "<li>" + esc(brandBy[x.p.brand].name + " " + x.p.name) + " <b>" + x.v + "</b></li>"; }).join("") + "</ol>" : "") + "</section>" +
      '<section class="sec">' + secHd("来場者の声（" + esc(R.brand) + "）", "Voices") + '<div class="card hrep"><p class="mihon">見本（架空の数字）</p>' +
      '<h3>よく聞かれた悩み 上位 3</h3><div class="bars">' + R.top.map(function (x) { return '<div class="bar"><span class="bl">' + esc(x.label) + '</span><span class="bt"><i style="width:' + Math.round(100 * x.n / maxTop) + '%"></i></span><b>' + x.n + "</b></div>"; }).join("") + "</div>" +
      "<h3>答えられなかった質問</h3><ul>" + R.unanswered.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
      '<h3>相談から商品のページへ進んだ数</h3><p class="conv"><b>' + R.toProduct + "</b> / " + R.chats + " 件の相談（" + Math.round(100 * R.toProduct / R.chats) + "%）</p></div></section>" + foot();
  }

  /* ---------- 相談（案 A・台本の疑似応答） ---------- */
  var chatCtx = null;
  function langBtns() {
    return '<div class="lang" role="group" aria-label="' + esc(t("langLabel")) + '">' + LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '" aria-pressed="' + (l === lang) + '"' + (l === lang ? ' class="on"' : "") + ">" + LABEL[l] + "</button>";
    }).join("") + "</div>";
  }
  function cardsHtml(item) {
    return item.products.map(function (pid) {
      var p = productBy[pid], b = brandBy[p.brand];
      return '<a class="ccard2" href="#/product/' + p.id + '" data-c2p="' + p.id + '"><img src="' + img(p.img) + '" alt=""><span><small>' + esc(b.name) + "</small><b>" + esc(p.name) + '</b><em>' + ic("shelf") + esc(zoneText(b.zones)) + "</em></span>" + ic("arrow", "go") + "</a>";
    }).join("");
  }
  function openChat(setKey, brandId, hist) {
    var ids = D.chat.sets[setKey] || D.chat.sets.hair;
    chatCtx = { key: setKey, ids: ids, brand: brandId || "hub", busy: false, hist: hist || [] };
    sheet.innerHTML = '<div class="sh-back" data-close="1"></div><section class="chat" role="dialog" aria-modal="true" aria-label="' + esc(t("chatTitle")) + '">' +
      '<header class="ch-hd">' + ic("chat") + "<b>" + esc(t("chatTitle")) + "</b>" + langBtns() + '<button type="button" class="ch-x" data-close="1" aria-label="' + esc(t("close")) + '">' + ic("x") + "</button></header>" +
      '<div class="ch-log" id="chlog"><p class="msg bot">' + esc(t("chatHint")) + "</p></div>" +
      '<div class="ch-sug" id="chsug"></div>' +
      '<form class="ch-in" id="chform"><input type="text" id="chtext" placeholder="' + esc(t("chatPh")) + '" aria-label="' + esc(t("chatPh")) + '"><button type="submit" aria-label="' + esc(t("chatSend")) + '">' + ic("arrow") + "</button></form></section>";
    document.body.classList.add("noscroll");
    chatCtx.hist.forEach(function (h) {
      if (h.q) { addMsg("me", esc(L(D.chat.q[h.q].q))); addMsg("bot", esc(L(D.chat.q[h.q].a))); addMsg("cards", cardsHtml(D.chat.q[h.q])); }
      else { addMsg("me", esc(h.free)); addMsg("bot", esc(t("chatDemo"))); }
    });
    renderSug();
  }
  function renderSug() {
    document.getElementById("chsug").innerHTML = chatCtx.ids.map(function (q) { return '<button type="button" class="sug" data-q="' + q + '">' + esc(L(D.chat.q[q].q)) + "</button>"; }).join("");
  }
  function closeChat() { sheet.innerHTML = ""; document.body.classList.remove("noscroll"); chatCtx = null; }
  function addMsg(cls, html) { var log = document.getElementById("chlog"); var p = document.createElement("div"); p.className = "msg " + cls; p.innerHTML = html; log.appendChild(p); log.scrollTop = log.scrollHeight; return p; }
  function ask(qid) {
    if (!chatCtx || chatCtx.busy) return;
    var item = D.chat.q[qid]; chatCtx.busy = true;
    count("chat:" + chatCtx.brand + ":" + qid);
    document.getElementById("chsug").innerHTML = "";
    addMsg("me", esc(L(item.q)));
    var el = addMsg("bot typing", ""), txt = L(item.a), i = 0, log = document.getElementById("chlog");
    (function tick() {
      if (!document.getElementById("chlog")) return;
      i += 2; el.textContent = txt.slice(0, i); log.scrollTop = log.scrollHeight;
      if (i < txt.length) return setTimeout(tick, 28);
      el.classList.remove("typing");
      addMsg("cards", cardsHtml(item));
      chatCtx.hist.push({ q: qid }); chatCtx.busy = false; renderSug();
    })();
  }

  /* ---------- 描画と操作 ---------- */
  function route() {
    var h = location.hash.replace(/^#/, "") || "/";
    var parts = h.split("?")[0].split("/").filter(Boolean);
    return { name: parts[0] || "home", id: parts[1] || null, sub: parts[2] || null, q: new URLSearchParams(h.split("?")[1] || "") };
  }
  function render() {
    var r = route(), html, tab = null, docked = false;
    if (r.name === "brand") { html = viewBrand(r.id); count("brandview:" + r.id); docked = true; }
    else if (r.name === "product") { html = viewProduct(r.id); count("productview:" + r.id); docked = true; }
    else if (r.name === "cat") { html = r.id ? viewCat(r.id) : viewCats(); tab = "cat"; }
    else if (r.name === "map") { html = viewMap(r.q); tab = "map"; }
    else if (r.name === "worry") { html = viewWorry(r.id, r.q); tab = "worry"; }
    else if (r.name === "join") { html = viewJoin(r.id, r.sub); }
    else if (r.name === "report") { html = viewReport(); }
    else { html = viewHome(); tab = "home"; }
    top.innerHTML = header();
    document.body.className = docked ? "docked" : (tab ? "tabbed" : "plain");
    app.innerHTML = html + (tab ? tabbar(tab) : "");
    document.documentElement.lang = lang;
    if (!render.keep) window.scrollTo(0, 0);
    render.keep = false;
  }

  document.addEventListener("click", function (e) {
    var el;
    if ((el = e.target.closest("[data-lang]"))) {
      lang = el.getAttribute("data-lang"); try { localStorage.setItem("jbh-lang", lang); } catch (x) {}
      var keep = chatCtx && !chatCtx.busy ? { k: chatCtx.key, b: chatCtx.brand, h: chatCtx.hist } : null;
      closeChat(); render.keep = true; render();
      if (keep) openChat(keep.k, keep.b === "hub" ? "" : keep.b, keep.h);
      return;
    }
    if ((el = e.target.closest("[data-hcat]"))) { homeCat = el.getAttribute("data-hcat") || null; render.keep = true; render(); return; }
    if ((el = e.target.closest("[data-chat]"))) { openChat(el.getAttribute("data-chat"), el.getAttribute("data-brand")); return; }
    if ((el = e.target.closest("[data-close]"))) { closeChat(); return; }
    if ((el = e.target.closest("[data-q]"))) { ask(el.getAttribute("data-q")); return; }
    if ((el = e.target.closest("[data-c2p]"))) { count("chat2prod:" + el.getAttribute("data-c2p")); closeChat(); return; }
    if ((el = e.target.closest("[data-zone]"))) { location.hash = "#/map?z=" + el.getAttribute("data-zone"); return; }
    if ((el = e.target.closest("[data-jq]"))) {
      var s = joinState(), k = el.getAttribute("data-jq"), v = el.getAttribute("data-jv");
      if (k === "q1") s.q1 = s.q1 === v ? null : v;
      else { s[k] = s[k] || []; var i = s[k].indexOf(v); if (i >= 0) s[k].splice(i, 1); else s[k].push(v); }
      saveJoin(s); render.keep = true; render(); return;
    }
    if ((el = e.target.closest("[data-jsend]"))) {
      var st = joinState(), bid = el.getAttribute("data-jsend");
      if (!st.c1 || !st.c2) { document.getElementById("jerr").textContent = jt("need"); return; }
      var b = brandBy[bid], c = counts(), seq = 427 + (c["joined:" + bid] || 0);
      st.code = (b.zones[0] || "J") + "-" + ("000" + seq).slice(-4); saveJoin(st); count("joined:" + bid);
      location.hash = "#/join/" + bid + "/4"; return;
    }
    if ((el = e.target.closest("[data-rep]"))) {
      if (el.getAttribute("data-rep") === "reset") { try { localStorage.removeItem("jbh-count"); } catch (x) {} }
      else {
        var cc = counts(), seed = 7;
        function rnd(m) { seed = (seed * 9301 + 49297) % 233280; return Math.floor(seed / 233280 * m); }
        D.brands.forEach(function (b) { if (b.soon) return; cc["qr:" + b.id] = (cc["qr:" + b.id] || 0) + 20 + rnd(60); cc["brandview:" + b.id] = (cc["brandview:" + b.id] || 0) + 30 + rnd(80); cc["btn:" + b.id + ":buy"] = (cc["btn:" + b.id + ":buy"] || 0) + rnd(25); cc["btn:" + b.id + ":follow"] = (cc["btn:" + b.id + ":follow"] || 0) + rnd(20); cc["btn:" + b.id + ":line"] = (cc["btn:" + b.id + ":line"] || 0) + rnd(10); cc["joined:" + b.id] = (cc["joined:" + b.id] || 0) + rnd(15); b.products.forEach(function (p) { cc["productview:" + p.id] = (cc["productview:" + p.id] || 0) + rnd(40); }); });
        try { localStorage.setItem("jbh-count", JSON.stringify(cc)); } catch (x) {}
      }
      render.keep = true; render(); return;
    }
    if ((el = e.target.closest("[data-act]"))) {
      count("btn:" + el.getAttribute("data-brand") + ":" + el.getAttribute("data-act"));
      if (el.getAttribute("href") === "#line") { e.preventDefault(); toast(t("notLinked")); }
    }
  });
  document.addEventListener("change", function (e) {
    var el = e.target.closest("[data-jc]"); if (!el) return;
    var s = joinState(); s[el.getAttribute("data-jc")] = el.checked; saveJoin(s);
  });
  document.addEventListener("submit", function (e) {
    if (e.target.id !== "chform") return; e.preventDefault();
    var inp = document.getElementById("chtext"), v = inp.value.trim(); if (!v || !chatCtx || chatCtx.busy) return;
    addMsg("me", esc(v)); inp.value = ""; count("chatfree:" + chatCtx.brand); chatCtx.hist.push({ free: v });
    setTimeout(function () { if (document.getElementById("chlog")) addMsg("bot", esc(t("chatDemo"))); }, 400);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && chatCtx) closeChat();
    var z = e.target.closest && e.target.closest("[data-zone]");
    if (z && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); location.hash = "#/map?z=" + z.getAttribute("data-zone"); }
  });
  window.addEventListener("hashchange", function () { closeChat(); render(); });

  fetch("../_shared/jbh-data.json").then(function (r) { return r.json(); }).then(function (data) {
    D = data;
    D.brands.forEach(function (b) { brandBy[b.id] = b; b.products.forEach(function (p) { p.brand = b.id; productBy[p.id] = p; }); });
    D.categories.forEach(function (c) { catBy[c.id] = c; });
    var qs = new URLSearchParams(location.search);
    if (qs.get("brand") && brandBy[qs.get("brand")]) {
      count("qr:" + qs.get("brand"));
      history.replaceState(null, "", location.pathname + (qs.get("theme") ? "?theme=" + qs.get("theme") : "") + "#/brand/" + qs.get("brand"));
    }
    render();
  }).catch(function () { app.innerHTML = '<p class="noscript">データを読み込めませんでした（http で開いてください）。</p>'; });
})();
