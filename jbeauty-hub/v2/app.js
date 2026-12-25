/* 案 2「会場で片手で見る」: 写真を大きく、文字を少なく、ボタンを太く。押すものは画面の下半分に集める */
(function () {
  var C = window.JBHC, D = C.D, esc = C.esc, ic = C.ic, t = C.t, L = C.L;
  var app = document.getElementById("app"), top = document.getElementById("top");
  var state = { cat: null };

  function header(back) {
    return '<header class="hd">' + (back ? '<a class="hd-back" href="' + back[0] + '" aria-label="' + esc(back[1]) + '">' + ic("back") + "</a>" : '<a class="logo" href="#/">J-BEAUTY<b>HUB</b></a>') + C.langSwitch() + "</header>";
  }
  function photo(key, alt) { return key ? '<img src="' + C.img(key) + '" alt="' + esc(alt || "") + '" loading="lazy">' : '<div class="noimg">' + ic("store") + "<span>" + esc(t("soon")) + "</span></div>"; }
  function act(b, a, cls) {
    if (!a.href) return '<span class="' + cls + ' off">' + ic(a.ic) + "<span>" + esc(t("soon")) + "</span></span>";
    return '<a class="' + cls + '" href="' + esc(a.href) + '"' + (a.href.charAt(0) === "#" ? "" : ' target="_blank" rel="noopener"') + ' data-act="' + a.act + '" data-brand="' + b.id + '">' + ic(a.ic) + "<span>" + esc(a.label) + "</span></a>";
  }

  function viewHome() {
    var cats = '<div class="cats">' + D.categories.map(function (c) {
      return '<button type="button" class="cat' + (state.cat === c.id ? " on" : "") + '" data-cat="' + c.id + '">' + ic(c.ic) + "<span>" + esc(c[C.lang] || c.ja) + "</span></button>";
    }).join("") + "</div>";
    var list = C.brandsIn(state.cat);
    return '<section class="hero"><img src="' + C.img("dot-cover") + '" alt=""><div class="hero-in"><p class="k">' + esc(L(D.event.name)) + '</p><h1>J-BEAUTY HUB</h1><p class="s">' + esc(t("hubLead")) + "</p></div></section>" +
      '<section class="blk" id="s-cat"><h2>' + esc(t("byCat")) + "</h2>" + cats + (state.cat ? '<button type="button" class="clear" data-cat="">' + esc(t("all")) + "</button>" : "") + "</section>" +
      '<section class="blk"><h2>' + esc(t("brands")) + ' <span class="n">' + list.length + '</span></h2><div class="tiles">' + list.map(function (b) {
        return '<a class="tile' + (b.soon ? " soon" : "") + '" href="#/brand/' + b.id + '">' + photo(b.cover, b.name) + '<span class="tl-in"><b>' + esc(b.name) + '</b><span>' + esc(C.zoneText(b)) + "</span></span></a>";
      }).join("") + "</div></section>" +
      '<section class="blk" id="s-map"><h2>' + esc(t("boothMap")) + '</h2><div class="mapbox">' + C.boothSvg([], { names: true, rx: 4 }) + "</div></section>" +
      '<section class="blk"><h2>' + esc(t("byWorry")) + '</h2><div class="worry">' + D.worries.map(function (w) {
        return '<a href="#/product/' + w.items[0].p + '" class="wbtn">' + ic(w.id === "hair" ? "comb" : w.id === "skin" ? "drop" : "lip") + "<b>" + esc(t(w.id)) + "</b>" + ic("arrow", "go") + "</a>";
      }).join("") + "</div></section>" + '<footer class="foot">' + esc(L(D.event.name)) + "<br>" + esc(L(D.event.dates)) + " ・ " + esc(L(D.event.venue)) + "</footer>";
  }

  function viewBrand(id) {
    var b = C.brandBy[id]; if (!b) return viewHome();
    var a = C.actions(b);
    var about = L(b.about);
    return '<section class="cover">' + photo(b.cover, b.name) + '<div class="cv-in"><span class="shelf">' + ic("shelf") + esc(C.zoneText(b)) + "</span><h1>" + esc(b.name) + "</h1><p>" + esc(L(b.one)) + "</p></div></section>" +
      '<section class="blk"><h2>' + esc(t("today")) + ' <span class="n">' + b.products.length + '</span></h2><div class="plist">' + b.products.map(function (p) {
        return '<a class="prow" href="#/product/' + p.id + '"><span class="pr-ph">' + photo(p.img, p.name) + '</span><span class="pr-b"><b>' + esc(p.name) + "</b>" + (p.short ? "<span>" + esc(L(p.short)) + "</span>" : "") + "</span>" + ic("arrow", "go") + "</a>";
      }).join("") + "</div></section>" +
      (about && about.length ? '<section class="blk"><h2>' + esc(t("about")) + '</h2><p class="about">' + about.map(esc).join("<br>") + "</p></section>" : "") +
      (b.media ? '<section class="blk"><h2>' + esc(t("media")) + '</h2><div class="media">' + b.media.map(function (k, i) { return '<a href="https://www.instagram.com/' + esc(b.ig) + '/" target="_blank" rel="noopener">' + photo(k, "") + (i % 2 ? ic("play", "pl") : "") + "</a>"; }).join("") + "</div></section>" : "") +
      '<section class="blk"><h2>' + esc(t("where")) + '</h2><div class="mapbox">' + C.boothSvg(b.zones, { rx: 4 }) + '</div><p class="big-shelf">' + esc(C.zoneText(b)) + "</p></section>" +
      '<a class="backhub" href="#/">' + ic("home") + "<span>" + esc(t("backHub")) + "</span></a>" +
      '<nav class="dock">' + act(b, a[0], "d-main") + '<div class="d-sub">' + act(b, a[1], "d-btn") + act(b, a[2], "d-btn") + "</div></nav>";
  }

  function viewProduct(id) {
    var p = C.productBy[id]; if (!p) return viewHome();
    var b = C.brandBy[p.brand], feats = L(p.features), who = L(p.forWho);
    var same = C.sameCat(p).slice(0, 6);
    return '<section class="pcover">' + photo(p.img, p.name) + "</section>" +
      '<section class="phd"><a class="pbr" href="#/brand/' + b.id + '">' + esc(b.name) + ic("arrow") + "</a><h1>" + esc(p.name) + "</h1>" + (p.short ? '<p class="ps">' + esc(L(p.short)) + "</p>" : "") +
      '<p class="price">' + (p.price ? "฿" + esc(p.price) : esc(t("priceTbd"))) + "</p></section>" +
      (feats && feats.length ? '<section class="blk"><h2>' + esc(t("features")) + '</h2><ul class="feats">' + feats.map(function (f) { return "<li>" + ic("check") + "<span>" + esc(f) + "</span></li>"; }).join("") + "</ul></section>" : "") +
      (p.howto ? '<section class="blk"><h2>' + esc(t("howto")) + '</h2><div class="howto"><span class="hv">' + photo(b.cover, "") + ic("play", "pl") + "</span><p>" + esc(L(p.howto)) + "</p></div></section>" : "") +
      (who && who.length ? '<section class="blk"><h2>' + esc(t("forWho")) + '</h2><div class="who">' + who.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("") + "</div></section>" : "") +
      (same.length ? '<section class="blk"><h2>' + esc(t("sameCat")) + '</h2><div class="hs">' + same.map(function (x) {
        return '<a class="hs-i" href="#/product/' + x.id + '">' + photo(x.img, x.name) + "<b>" + esc(x.name) + "</b></a>";
      }).join("") + "</div></section>" : "") +
      '<a class="backhub" href="#/">' + ic("home") + "<span>" + esc(t("backHub")) + "</span></a>" +
      '<nav class="dock"><a class="d-main" href="#/brand/' + b.id + '" data-act="buybooth" data-brand="' + b.id + '">' + ic("shelf") + "<span>" + esc(t("buyBooth")) + " ・ " + esc(C.zoneText(b)) + '</span></a><div class="d-sub one"><a class="d-btn" href="' + esc(b.web || "#") + '" target="_blank" rel="noopener" data-act="buy" data-brand="' + b.id + '">' + ic("bag") + "<span>" + esc(t("buyLater")) + "</span></a></div></nav>";
  }

  function render() {
    var r = C.route();
    var back = r.name === "brand" ? ["#/", t("backHub")] : r.name === "product" ? ["#/brand/" + (C.productBy[r.id] || {}).brand, ""] : null;
    top.innerHTML = header(back);
    if (r.name === "brand") C.count("brandview", r.id);
    if (r.name === "product") C.count("productview", r.id);
    document.body.className = "r-" + r.name;
    app.innerHTML = r.name === "brand" ? viewBrand(r.id) : r.name === "product" ? viewProduct(r.id) : viewHome();
    window.scrollTo(0, 0);
  }
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-cat]"); if (!c) return;
    var v = c.getAttribute("data-cat") || null;
    state.cat = state.cat === v ? null : v; render(); document.getElementById("s-cat").scrollIntoView();
  });
  C.bindLang(render);
  window.addEventListener("hashchange", render);
  render();
})();
