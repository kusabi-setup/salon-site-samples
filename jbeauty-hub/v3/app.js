/* 案 3「共同ブースの統一感」: カテゴリーのバーが主役。6 カテゴリーに和の色を 1 つずつ持たせ、どのブランドも同じ額縁・同じ札で並べる */
(function () {
  var C = window.JBHC, D = C.D, esc = C.esc, ic = C.ic, t = C.t, L = C.L;
  var app = document.getElementById("app"), top = document.getElementById("top");
  var state = { cat: null };
  var COL = { skin: "#5f8f80", makeup: "#b8475a", hair: "#8a6446", lashnail: "#76659f", device: "#36557f", acc: "#b98a2e" };
  function col(id) { return COL[id] || "#1d1d1f"; }

  function header() {
    return '<header class="hd"><a class="logo" href="#/"><span class="stamp">J</span><span class="lt"><b>J-BEAUTY HUB</b><small>' + esc(L(D.event.name)) + "</small></span></a>" + C.langSwitch() + "</header>";
  }
  function catbar(active, link) {
    return '<nav class="catbar" aria-label="' + esc(t("byCat")) + '"><div class="cb-in">' +
      (link ? "" : '<button type="button" class="cb' + (!active ? " on" : "") + '" data-cat="" style="--c:#1d1d1f">' + ic("grid") + "<span>" + esc(t("all")) + "</span></button>") +
      D.categories.map(function (c) {
        var on = active === c.id;
        return (link ? '<a href="#/?cat=' + c.id + '"' : '<button type="button" data-cat="' + c.id + '"') + ' class="cb' + (on ? " on" : "") + '" style="--c:' + col(c.id) + '">' + ic(c.ic) + "<span>" + esc(c[C.lang] || c.ja) + "</span>" + (link ? "</a>" : "</button>");
      }).join("") + "</div></nav>";
  }
  function photo(key, alt) { return key ? '<img src="' + C.img(key) + '" alt="' + esc(alt || "") + '" loading="lazy">' : '<div class="noimg">' + ic("store") + "<span>" + esc(t("soon")) + "</span></div>"; }
  function stamp(b) { return '<span class="fuda">' + b.zones.map(esc).join("<i>・</i>") + "</span>"; }
  function label(b) {
    var c = b.cats[0];
    return '<a class="label' + (b.soon ? " soon" : "") + '" href="#/brand/' + b.id + '" style="--c:' + col(c) + '"><span class="lb-ph">' + photo(b.cover, b.name) + stamp(b) + '</span><span class="lb-b"><b>' + esc(b.name) + '</b><span>' + esc(L(b.one)) + "</span></span></a>";
  }
  function h2(txt, c) { return '<h2 class="h2" style="--c:' + (c || "#1d1d1f") + '"><span>' + esc(txt) + "</span></h2>"; }

  function viewHome(q) {
    if (q.get("cat")) state.cat = q.get("cat");
    var groups = state.cat ? D.categories.filter(function (c) { return c.id === state.cat; }) : D.categories;
    var body = groups.map(function (c) {
      var bs = C.brandsIn(c.id);
      return '<section class="grp" style="--c:' + col(c.id) + '"><div class="grp-hd">' + ic(c.ic) + "<h2>" + esc(c[C.lang] || c.ja) + '</h2><span class="cnt">' + bs.length + "</span></div>" + '<div class="labels">' + bs.map(label).join("") + "</div></section>";
    }).join("");
    var rest = state.cat ? "" : '<section class="grp" style="--c:#8b857b"><div class="grp-hd">' + ic("sparkle") + "<h2>" + esc(t("soon")) + '</h2></div><div class="labels">' + D.brands.filter(function (b) { return !b.cats.length; }).map(label).join("") + "</div></section>";
    return '<section class="hero"><p class="hk">' + esc(L(D.event.dates)) + " ・ " + esc(L(D.event.venue)) + '</p><h1>' + esc(t("hubLead")) + '</h1><div class="strip">' + ["kose-p1", "cezanne", "dot-ccs", "historic-p2", "kinujo", "kamipita"].map(function (k, i) {
      return '<span style="--c:' + col(D.categories[i].id) + '"><img src="' + C.img(k) + '" alt=""></span>';
    }).join("") + "</div></section>" +
      catbar(state.cat) + '<div id="s-cat"></div>' + body + rest +
      '<section class="sec">' + h2(t("boothMap")) + '<div class="mapbox">' + C.boothSvg([], { names: true, rx: 2 }) + "</div></section>" +
      '<section class="sec">' + h2(t("byWorry")) + '<div class="worry">' + D.worries.map(function (w, i) {
        var c = ["hair", "skin", "makeup"][i];
        return '<a class="wk" href="#/product/' + w.items[0].p + '" style="--c:' + col(c) + '"><b>' + esc(t(w.id)) + "</b><span>" + esc(w.items.map(function (x) { return x.ja; }).join("／")) + "</span></a>";
      }).join("") + "</div></section>" + '<footer class="foot"><span class="stamp">J</span>J-BEAUTY HUB<br>' + esc(L(D.event.name)) + "</footer>";
  }

  function actBtns(b) {
    return '<div class="acts">' + C.actions(b).map(function (a, i) {
      var cls = "act" + (i === 0 ? " main" : "");
      return a.href ? '<a class="' + cls + '" href="' + esc(a.href) + '"' + (a.href.charAt(0) === "#" ? "" : ' target="_blank" rel="noopener"') + ' data-act="' + a.act + '" data-brand="' + b.id + '">' + ic(a.ic) + "<span>" + esc(a.label) + "</span></a>"
        : '<span class="' + cls + ' off">' + ic(a.ic) + "<span>" + esc(t("soon")) + "</span></span>";
    }).join("") + "</div>";
  }

  function viewBrand(id) {
    var b = C.brandBy[id]; if (!b) return viewHome(new URLSearchParams());
    var c = col(b.cats[0]), about = L(b.about);
    return catbar(b.cats[0], true) +
      '<section class="bhead" style="--c:' + c + '"><div class="bh-frame">' + photo(b.cover, b.name) + "</div>" +
      '<div class="bh-b"><div class="bh-row">' + stamp(b) + '<span class="cats">' + b.cats.map(function (x) { return '<span style="--c:' + col(x) + '">' + esc(C.catName(x)) + "</span>"; }).join("") + "</span></div>" +
      "<h1>" + esc(b.name) + '</h1><p class="one">' + esc(L(b.one)) + "</p>" + actBtns(b) + "</div></section>" +
      (about && about.length ? '<section class="sec">' + h2(t("about"), c) + '<ol class="about">' + about.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol></section>" : "") +
      '<section class="sec">' + h2(t("today"), c) + '<div class="items">' + b.products.map(function (p) {
        return '<a class="item" href="#/product/' + p.id + '" style="--c:' + col(p.cat) + '"><span class="it-ph">' + photo(p.img, p.name) + '</span><b>' + esc(p.name) + "</b>" + (p.short ? "<span>" + esc(L(p.short)) + "</span>" : "") + "</a>";
      }).join("") + "</div></section>" +
      (b.media ? '<section class="sec">' + h2(t("media"), c) + '<div class="media">' + b.media.map(function (k, i) { return '<a href="https://www.instagram.com/' + esc(b.ig) + '/" target="_blank" rel="noopener">' + photo(k, "") + '<span class="mt">' + ic(i % 2 ? "play" : "ig") + "</span></a>"; }).join("") + "</div></section>" : "") +
      '<section class="sec">' + h2(t("where"), c) + '<div class="mapbox" style="--c:' + c + '">' + C.boothSvg(b.zones, { rx: 2 }) + '</div><p class="where">' + stamp(b) + esc(C.zoneText(b)) + "</p></section>" +
      '<section class="sec">' + actBtns(b) + '<a class="backhub" href="#/">' + ic("back") + "<span>" + esc(t("backHub")) + "</span></a></section>";
  }

  function viewProduct(id) {
    var p = C.productBy[id]; if (!p) return viewHome(new URLSearchParams());
    var b = C.brandBy[p.brand], c = col(p.cat), feats = L(p.features), who = L(p.forWho), same = C.sameCat(p).slice(0, 6);
    return catbar(p.cat, true) +
      '<section class="phead" style="--c:' + c + '"><div class="ph-frame">' + photo(p.img, p.name) + '</div><div class="ph-b"><a class="pbr" href="#/brand/' + b.id + '">' + stamp(b) + esc(b.name) + "</a><h1>" + esc(p.name) + "</h1>" +
      (p.short ? '<p class="one">' + esc(L(p.short)) + "</p>" : "") + '<p class="price"><span>' + esc(t("price")) + "</span>" + (p.price ? "฿" + esc(p.price) : esc(t("priceTbd"))) + "</p></div></section>" +
      (feats && feats.length ? '<section class="sec">' + h2(t("features"), c) + '<ol class="feats" style="--c:' + c + '">' + feats.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ol></section>" : "") +
      (p.howto ? '<section class="sec">' + h2(t("howto"), c) + '<div class="howto"><span class="hv">' + photo(b.cover, "") + ic("play", "pl") + "</span><p>" + esc(L(p.howto)) + "</p></div></section>" : "") +
      (who && who.length ? '<section class="sec">' + h2(t("forWho"), c) + '<ul class="who" style="--c:' + c + '">' + who.map(function (w) { return "<li>" + ic("check") + esc(w) + "</li>"; }).join("") + "</ul></section>" : "") +
      '<section class="sec"><div class="acts"><a class="act main" href="#/brand/' + b.id + '" data-act="buybooth" data-brand="' + b.id + '">' + ic("shelf") + "<span>" + esc(t("buyBooth")) + " ・ " + esc(C.zoneText(b)) + '</span></a><a class="act wide" href="' + esc(b.web || "#") + '" target="_blank" rel="noopener" data-act="buy" data-brand="' + b.id + '">' + ic("bag") + "<span>" + esc(t("buyLater")) + "</span></a></div></section>" +
      (same.length ? '<section class="sec">' + h2(t("sameCat"), c) + '<div class="items row">' + same.map(function (x) {
        return '<a class="item" href="#/product/' + x.id + '" style="--c:' + col(x.cat) + '"><span class="it-ph">' + photo(x.img, x.name) + "</span><b>" + esc(x.name) + "</b><span>" + esc(C.brandBy[x.brand].name) + "</span></a>";
      }).join("") + "</div></section>" : "") +
      '<section class="sec"><a class="backhub" href="#/">' + ic("back") + "<span>" + esc(t("backHub")) + "</span></a></section>";
  }

  function render() {
    var r = C.route();
    top.innerHTML = header();
    if (r.name === "brand") C.count("brandview", r.id);
    if (r.name === "product") C.count("productview", r.id);
    app.innerHTML = r.name === "brand" ? viewBrand(r.id) : r.name === "product" ? viewProduct(r.id) : viewHome(r.q);
    window.scrollTo(0, 0);
  }
  document.addEventListener("click", function (e) {
    var c = e.target.closest("button[data-cat]"); if (!c) return;
    state.cat = c.getAttribute("data-cat") || null;
    if (location.hash.indexOf("cat=") >= 0) { history.replaceState(null, "", "#/"); }
    render(); var a = document.querySelector(".catbar"); if (a) window.scrollTo(0, a.offsetTop - 60);
  });
  C.bindLang(render);
  window.addEventListener("hashchange", render);
  render();
})();
