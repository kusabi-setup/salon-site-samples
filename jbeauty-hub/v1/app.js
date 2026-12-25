/* 案 1「ポータル直系」: 案 C v4 の骨格と部品（ヘッダー・チップ・店カード・帯・地図カード・下タブ）を読み替え */
(function () {
  var C = window.JBHC, D = C.D, esc = C.esc, ic = C.ic, t = C.t, L = C.L;
  var app = document.getElementById("app"), top = document.getElementById("top");
  var state = { cat: null };

  function header() {
    return '<header class="hd"><div class="hd-in"><a class="logo" href="#/"><span class="logo-dot" aria-hidden="true"></span>J-BEAUTY HUB</a>' + C.langSwitch() + "</div></header>";
  }
  function tabbar(on) {
    var it = [["home", "#/", "home", t("home")], ["cat", "#/?s=cat", "grid", t("cats")], ["map", "#/?s=map", "map", t("map")], ["worry", "#/?s=worry", "sparkle", t("byWorry")]];
    return '<nav class="tabbar">' + it.map(function (x) { return '<a href="' + x[1] + '"' + (on === x[0] ? ' class="on"' : "") + ">" + ic(x[2]) + "<span>" + esc(x[3]) + "</span></a>"; }).join("") + "</nav>";
  }
  function photo(key, alt) { return key ? '<img src="' + C.img(key) + '" alt="' + esc(alt || "") + '" loading="lazy">' : '<div class="noimg">' + ic("store") + "<span>" + esc(t("soon")) + "</span></div>"; }
  function catTag(id) { return '<span class="ktag">' + ic(C.catBy[id] ? C.catBy[id].ic : "grid") + "<span>" + esc(C.catName(id)) + "</span></span>"; }
  function secHd(title, k) { return '<div class="sec-hd"><div class="sh-t">' + (k ? '<span class="sh-k">' + esc(k) + "</span>" : "") + "<h2>" + esc(title) + "</h2></div></div>"; }
  function brandCard(b) {
    return '<a class="card scard' + (b.soon ? " soon" : "") + '" href="#/brand/' + b.id + '"><span class="sc-ph">' + photo(b.cover, b.name) + '<span class="zone">' + ic("shelf") + esc(C.zoneText(b)) + "</span></span>" +
      '<span class="sc-b"><span class="sc-top">' + b.cats.map(catTag).join("") + '</span><span class="sc-name">' + esc(b.name) + (L(b.kana) ? '<small>' + esc(L(b.kana)) + "</small>" : "") + '</span><span class="sc-one">' + esc(L(b.one)) + "</span></span>" + ic("arrow", "go") + "</a>";
  }
  function prodCard(p) {
    return '<a class="card pcard" href="#/product/' + p.id + '"><span class="pc-ph">' + photo(p.img, p.name) + '</span><span class="pc-nm">' + esc(p.name) + '</span>' + (p.short ? '<span class="pc-s">' + esc(L(p.short)) + "</span>" : "") + "</a>";
  }
  function foot() { return '<footer class="foot"><span class="logo"><span class="logo-dot"></span>J-BEAUTY HUB</span><span>' + esc(L(D.event.name)) + " ・ " + esc(L(D.event.dates)) + "</span></footer>"; }

  function viewHome(q) {
    var cats = '<div class="chips" role="group">' + ['<button type="button" class="chip' + (!state.cat ? " on" : "") + '" data-cat="">' + esc(t("all")) + '<b class="n">' + D.brands.length + "</b></button>"].concat(D.categories.map(function (c) {
      var on = state.cat === c.id;
      return '<button type="button" class="chip' + (on ? " on" : "") + '" data-cat="' + c.id + '">' + ic(c.ic) + "<span>" + esc(c[C.lang] || c.ja) + '</span><b class="n">' + C.brandsIn(c.id).length + "</b></button>";
    })).join("") + "</div>";
    var list = C.brandsIn(state.cat);
    var collage = ["dot-cover", "cezanne", "kinujo", "roland"].map(function (k) { return '<img src="' + C.img(k) + '" alt="">'; }).join("");
    var worry = D.worries.map(function (w, i) {
      var pics = ["dot-oil", "poho", "cezanne-p2"];
      return '<a class="card mcard" href="#/product/' + w.items[0].p + '"><span class="mc-ph"><img src="' + C.img(pics[i]) + '" alt=""><span class="mc-no">0' + (i + 1) + '</span></span><span class="mc-b"><span class="mc-kicker">' + esc(t(w.id)) + '</span><span class="mc-h">' + esc(w.items[0].ja) + '</span><span class="mc-t">' + esc(w.items.slice(1).map(function (x) { return x.ja; }).join("・")) + "</span></span></a>";
    }).join("");
    return '<section class="hero"><div class="hero-ph" aria-hidden="true">' + collage + '</div><div class="hero-in"><p class="hero-k">' + esc(L(D.event.name)) + '</p><h1>J-BEAUTY HUB</h1><p class="hero-s">' + esc(t("hubLead")) + '</p><p class="hero-m">' + ic("clock") + esc(L(D.event.dates)) + "　" + ic("pin") + esc(L(D.event.venue)) + "</p></div></section>" +
      '<section class="sec" id="s-cat">' + secHd(t("byCat"), "Category") + '<div class="catbar">' + cats + "</div>" +
      '<p class="result"><b>' + list.length + "</b> " + esc(t("brands")) + "</p>" + '<div class="slist">' + list.map(brandCard).join("") + "</div></section>" +
      '<section class="sec" id="s-map">' + secHd(t("boothMap"), "Booth map") + '<div class="card mapcard"><div class="mp-svg">' + C.boothSvg([], { names: true }) + '</div><div class="mp-b"><span class="mp-t">' + ic("map") + esc(t("boothMapSub")) + "</span></div></div></section>" +
      '<section class="sec" id="s-worry">' + secHd(t("byWorry"), "Concerns") + '<div class="moods">' + worry + "</div></section>" + foot();
  }

  function btns(b, small) {
    return '<div class="acts">' + C.actions(b).map(function (a, i) {
      var cls = "btn " + (i === 0 ? "main" : "sub") + (small ? " sm" : "");
      return a.href ? '<a class="' + cls + '" href="' + esc(a.href) + '"' + (a.href.charAt(0) === "#" ? "" : ' target="_blank" rel="noopener"') + ' data-act="' + a.act + '" data-brand="' + b.id + '">' + ic(a.ic) + "<span>" + esc(a.label) + "</span></a>"
        : '<span class="' + cls + ' off">' + ic(a.ic) + "<span>" + esc(t("soon")) + "</span></span>";
    }).join("") + "</div>";
  }

  function viewBrand(id) {
    var b = C.brandBy[id]; if (!b) return viewHome();
    var media = (b.media || [b.cover].filter(Boolean)).map(function (k, i) {
      return '<a class="work" href="' + (b.ig ? "https://www.instagram.com/" + b.ig + "/" : "#") + '" target="_blank" rel="noopener"><img src="' + C.img(k) + '" alt="" loading="lazy"><span class="cap">' + ic(i === 1 ? "play" : "ig") + "@" + esc(b.ig || "") + "</span></a>";
    }).join("");
    var about = L(b.about);
    return '<a class="back" href="#/">' + ic("back") + esc(t("backHub")) + "</a>" +
      '<section class="shero"><span class="sh-ph">' + photo(b.cover, b.name) + "</span>" +
      '<div class="sh-b"><span class="sc-top">' + b.cats.map(catTag).join("") + '</span><h1>' + esc(b.name) + "</h1>" + '<p class="lead1">' + esc(L(b.one)) + "</p>" +
      '<p class="zoneline">' + ic("shelf") + "<b>" + esc(C.zoneText(b)) + "</b></p>" + btns(b) + "</div></section>" +
      (about && about.length ? '<section class="sec">' + secHd(t("about"), "About") + '<div class="card about">' + about.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + "</div></section>" : "") +
      '<section class="sec">' + secHd(t("today"), "Today") + '<div class="band">' + b.products.map(prodCard).join("") + "</div></section>" +
      (media ? '<section class="sec">' + secHd(t("media"), "Photos & videos") + '<div class="works">' + media + "</div></section>" : "") +
      '<section class="sec">' + secHd(t("where"), "Booth") + '<div class="card mapcard"><div class="mp-svg">' + C.boothSvg(b.zones, { names: false }) + '</div><div class="mp-b"><span class="mp-t">' + ic("shelf") + esc(C.zoneText(b)) + "</span></div></div></section>" +
      '<section class="sec">' + btns(b) + '<a class="card morecard" href="#/">' + ic("home") + "<span>" + esc(t("backHub")) + "</span>" + ic("arrow") + "</a></section>" + foot();
  }

  function viewProduct(id) {
    var p = C.productBy[id]; if (!p) return viewHome();
    var b = C.brandBy[p.brand];
    var feats = L(p.features), who = L(p.forWho);
    var same = C.sameCat(p).slice(0, 6);
    return '<a class="back" href="#/brand/' + b.id + '">' + ic("back") + esc(b.name) + "</a>" +
      '<section class="phero"><span class="pp-ph">' + photo(p.img, p.name) + '</span><div class="pp-b">' + catTag(p.cat) + '<p class="pp-br">' + esc(b.name) + '</p><h1>' + esc(p.name) + "</h1>" +
      (p.short ? '<p class="lead1">' + esc(L(p.short)) + "</p>" : "") + '<p class="price">' + esc(t("price")) + "　<b>" + (p.price ? "฿" + esc(p.price) : esc(t("priceTbd"))) + "</b></p></div></section>" +
      (feats && feats.length ? '<section class="sec">' + secHd(t("features"), "Highlights") + '<ol class="feats">' + feats.map(function (f, i) { return '<li><span class="fn">' + (i + 1) + "</span>" + esc(f) + "</li>"; }).join("") + "</ol></section>" : "") +
      (p.howto ? '<section class="sec">' + secHd(t("howto"), "How to use") + '<div class="card howto"><span class="ht-ph">' + photo(b.cover, "") + ic("play", "pl") + "</span><p>" + esc(L(p.howto)) + "</p></div></section>" : "") +
      (who && who.length ? '<section class="sec">' + secHd(t("forWho"), "Good for") + '<div class="tags">' + who.map(function (w) { return '<span class="tag hit">' + ic("check") + esc(w) + "</span>"; }).join("") + "</div></section>" : "") +
      '<section class="sec"><div class="acts two"><a class="btn main" href="#/brand/' + b.id + '" data-act="buybooth" data-brand="' + b.id + '">' + ic("shelf") + "<span>" + esc(t("buyBooth")) + " ・ " + esc(C.zoneText(b)) + '</span></a><a class="btn sub" href="' + esc(b.web || "#") + '" target="_blank" rel="noopener" data-act="buy" data-brand="' + b.id + '">' + ic("bag") + "<span>" + esc(t("buyLater")) + "</span></a></div></section>" +
      (same.length ? '<section class="sec">' + secHd(t("sameCat"), C.catName(p.cat)) + '<div class="band">' + same.map(prodCard).join("") + "</div></section>" : "") + foot();
  }

  function render() {
    var r = C.route();
    top.innerHTML = header();
    var html = r.name === "brand" ? viewBrand(r.id) : r.name === "product" ? viewProduct(r.id) : viewHome(r.q);
    if (r.name === "brand") C.count("brandview", r.id);
    if (r.name === "product") C.count("productview", r.id);
    app.innerHTML = html + tabbar(r.name === "home" ? (r.q.get("s") || "home") : "");
    var s = r.q.get("s");
    if (s && document.getElementById("s-" + s)) document.getElementById("s-" + s).scrollIntoView();
    else window.scrollTo(0, 0);
  }
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-cat]"); if (!c) return;
    state.cat = c.getAttribute("data-cat") || null; render(); document.getElementById("s-cat").scrollIntoView();
  });
  C.bindLang(render);
  window.addEventListener("hashchange", render);
  render();
})();
