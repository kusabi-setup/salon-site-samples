/* H1（表紙）の雰囲気で作るパターン P1〜P4 の共通部品。h.js の後に読む */
(function () {
  var P = window.P = { zone: "L", warea: "hair", witem: 0, chatSet: "dot", chatLog: [], slide: 0 };
  var X = {
    ja: { quick: "すぐ使う", mapT: "会場の地図", mapS: "棚・区画を押すと、そこにあるブランドが出ます", worryT: "悩みから探す", askT: "ブースの商品に相談", askS: "質問を選ぶと、ブースにある商品で答えます", sampleT: "サンプルを 1 つ差し上げます", sampleS: "LINE で 3 つの質問に答えると、受付で引き換えられます", sampleB: "受け取りかたを見る", brandsT: "ブランド", catT: "カテゴリー", onMap: "地図で見る", open: "開く", here: "ここにあるブランド", none: "まだ割り当てがありません", ch: ["表紙", "地図", "悩み", "相談", "サンプル", "ブランド"], byZone: "棚ごとのブランド", info: "会場", tapShelf: "棚を押してください", products: "商品", typing: "…" },
    en: { quick: "Quick", mapT: "Booth map", mapS: "Tap a shelf or area to see its brands", worryT: "Find by concern", askT: "Ask about booth products", askS: "Pick a question and we answer with products at the booth", sampleT: "Get one free sample", sampleS: "Answer 3 questions on LINE and pick it up at the desk", sampleB: "How to get it", brandsT: "Brands", catT: "Categories", onMap: "Show on map", open: "Open", here: "Brands here", none: "Nothing assigned yet", ch: ["Cover", "Map", "Concern", "Ask", "Sample", "Brands"], byZone: "Brands by shelf", info: "Venue", tapShelf: "Tap a shelf", products: "Products", typing: "…" },
    th: { quick: "ใช้งานด่วน", mapT: "แผนผังบูธ", mapS: "แตะชั้นวางหรือโซนเพื่อดูแบรนด์", worryT: "ค้นหาตามปัญหา", askT: "ถามเรื่องสินค้าในบูธ", askS: "เลือกคำถาม แล้วเราจะตอบด้วยสินค้าในบูธ", sampleT: "รับตัวอย่างฟรี 1 ชิ้น", sampleS: "ตอบ 3 คำถามใน LINE แล้วรับที่เคาน์เตอร์", sampleB: "ดูวิธีรับ", brandsT: "แบรนด์", catT: "หมวดหมู่", onMap: "ดูบนแผนผัง", open: "เปิด", here: "แบรนด์ที่นี่", none: "ยังไม่มีแบรนด์", ch: ["ปก", "แผนผัง", "ปัญหา", "ถาม", "ตัวอย่าง", "แบรนด์"], byZone: "แบรนด์ตามชั้นวาง", info: "สถานที่", tapShelf: "แตะชั้นวาง", products: "สินค้า", typing: "…" }
  };
  P.x = function (k) { return X[H.L][k]; };
  P.slides = ["dot", "kose", "canmake", "cezanne", "kinujo", "roland", "historic", "kamipita", "poho", "hono"];
  P.slideBrands = function () { return H.D.brands.filter(function (b) { return P.slides.indexOf(b.id) >= 0; }); };
  P.inZone = function (z) { return H.D.brands.filter(function (b) { return b.zones.indexOf(z) >= 0; }); };
  P.join = function () { return H.brand("dot").replace("#/brand/dot", "#/join/dot/2"); };

  P.top = function (cls) { return '<header class="top ' + (cls || "") + '"><span class="logo">J-BEAUTY HUB</span>' + H.lang() + "</header>"; };
  P.slidesHtml = function () { return P.slideBrands().map(function (b, i) { return '<div class="slide' + (i === P.slide ? " on" : "") + '"><img src="' + H.img(b.cover) + '" alt=""></div>'; }).join(""); };
  P.evLine = function () { var D = H.D; return '<div class="ev">' + H.t(D.event.name) + "<br>" + H.t(D.event.dates) + " / " + H.t(D.event.venue) + "</div>"; };
  P.nowRow = function () { var bs = P.slideBrands(), b = bs[P.slide]; return '<div class="now"><a id="nowa" href="' + H.brand(b.id) + '"><span id="nown">' + b.name + "</span>" + H.ic("arrow") + '</a><span class="cnt"><span id="nowi">' + String(P.slide + 1).padStart(2, "0") + "</span> <small>/ " + String(bs.length).padStart(2, "0") + '</small></span></div><div class="bar">' + bs.map(function (x, i) { return "<i" + (i === P.slide ? ' class="on"' : "") + "></i>"; }).join("") + "</div>"; };
  P.startCover = function (onChange) {
    clearInterval(P._tm);
    P._tm = setInterval(function () {
      if (P.hold) return;
      var bs = P.slideBrands(); P.slide = (P.slide + 1) % bs.length; P.paintSlide(); if (onChange) onChange();
    }, 3800);
  };
  P.paintSlide = function () {
    var bs = P.slideBrands(), b = bs[P.slide];
    document.querySelectorAll(".slide").forEach(function (s, k) { s.classList.toggle("on", k === P.slide); });
    document.querySelectorAll(".bar i").forEach(function (s, k) { s.classList.toggle("on", k === P.slide); });
    var n = document.getElementById("nown"); if (n) { n.textContent = b.name; document.getElementById("nowa").href = H.brand(b.id); document.getElementById("nowi").textContent = String(P.slide + 1).padStart(2, "0"); }
  };
  P.showBrandSlide = function (id) { var i = P.slides.indexOf(id); if (i >= 0) { P.slide = i; P.paintSlide(); } };

  /* 地図 */
  P.zbtn = function (z) {
    var bs = P.inZone(z.id), on = P.zone === z.id;
    return '<button type="button" class="pz ' + z.kind + (bs.length ? "" : " empty") + (on ? " on" : "") + '" data-pz="' + z.id + '" aria-pressed="' + on + '"><b>' + z.id + "</b><span>" + (bs.length ? bs.map(function (b) { return b.name; }).join(" · ") : "—") + "</span></button>";
  };
  P.mapGrid = function () {
    var zs = H.D.booth.zones;
    return '<div class="pmap"><div class="pm-sh">' + zs.filter(function (z) { return z.kind === "shelf"; }).map(P.zbtn).join("") + '</div><div class="pm-walk"></div><div class="pm-ar">' + zs.filter(function (z) { return z.kind === "area"; }).map(P.zbtn).join("") + "</div></div>";
  };
  P.mapPane = function () {
    var bs = P.inZone(P.zone);
    return '<div class="pp-h"><span>' + H.zoneLabel(P.zone) + "</span><em>" + P.x("here") + "</em></div>" + (bs.length ? bs.map(function (b) {
      return '<a class="pp-b" href="' + H.brand(b.id) + '">' + (b.cover ? '<img src="' + H.img(b.cover) + '" alt="">' : '<span class="noimg">' + H.ic("store") + "</span>") + "<span><b>" + b.name + "</b><small>" + H.t(b.one) + "</small></span>" + H.ic("arrow") + "</a>";
    }).join("") : '<div class="pp-none">' + P.x("none") + "</div>");
  };
  P.map = function () { return '<div id="pmapw">' + P.mapGrid() + '</div><div class="ppane" id="ppane" aria-live="polite">' + P.mapPane() + "</div>"; };
  P.setZone = function (z) {
    P.zone = z; var w = document.getElementById("pmapw"); if (w) w.innerHTML = P.mapGrid();
    var p = document.getElementById("ppane"); if (p) p.innerHTML = P.mapPane();
    if (P.onZone) P.onZone(z);
  };

  /* 悩み */
  P.worry = function () {
    var W = H.D.worries, w = W.filter(function (x) { return x.id === P.warea; })[0], it = w.items[P.witem] || w.items[0];
    return '<div class="pw-tabs" role="group">' + W.map(function (x) { return '<button type="button" data-pw="' + x.id + '"' + (x.id === P.warea ? ' class="on"' : "") + ">" + H.ic(x.ic) + H.u(x.id) + "</button>"; }).join("") + "</div>" +
      '<div class="pw-items">' + w.items.map(function (x, i) { return '<button type="button" data-pi="' + i + '"' + (i === P.witem ? ' class="on"' : "") + ">" + H.t(x.label) + "</button>"; }).join("") + "</div>" +
      '<div class="pw-res">' + it.products.map(function (id) { var p = H.pById(id); if (!p) return ""; var z = p.brand.zones[0];
        return '<div class="pw-p"><a href="' + H.prod(p.id) + '"><img src="' + H.img(p.img) + '" alt=""></a><span><small>' + p.brand.name + "</small><b>" + p.name + '</b><button type="button" class="pw-go" data-goz="' + z + '">' + H.ic("map") + H.zoneLabel(z) + " · " + P.x("onMap") + "</button></span></div>"; }).join("") + "</div>";
  };
  P.paintWorry = function () { var e = document.getElementById("pworry"); if (e) e.innerHTML = P.worry(); };

  /* 相談（台本の疑似応答） */
  P.chat = function () {
    var Q = H.D.chat.q, set = H.D.chat.sets[P.chatSet] || H.D.chat.sets.dot;
    return '<div class="pc-log" id="pclog">' + P.chatLog.map(function (m) { return P.msg(m); }).join("") + "</div>" +
      '<div class="pc-sug">' + set.map(function (k) { return '<button type="button" data-pq="' + k + '">' + H.t(Q[k].q) + "</button>"; }).join("") + "</div>";
  };
  P.msg = function (m) {
    if (m.me) return '<div class="pc-m me">' + H.t(H.D.chat.q[m.k].q) + "</div>";
    var q = H.D.chat.q[m.k];
    return '<div class="pc-m ai"><span class="pc-t">' + (m.done ? H.t(q.a) : "") + "</span>" + (m.done ? '<span class="pc-cards">' + q.products.map(function (id) { var p = H.pById(id); if (!p) return ""; return '<a href="' + H.prod(p.id) + '"><img src="' + H.img(p.img) + '" alt=""><span>' + p.name + "<em>" + H.zoneLabel(p.brand.zones[0]) + "</em></span></a>"; }).join("") + "</span>" : "") + "</div>";
  };
  P.ask = function (k) {
    P.chatLog = [{ me: 1, k: k }, { k: k, done: 0 }];
    var log = document.getElementById("pclog"); if (!log) return;
    log.innerHTML = P.chatLog.map(P.msg).join("");
    var t = log.querySelector(".pc-m.ai .pc-t"), s = H.t(H.D.chat.q[k].a), i = 0;
    clearInterval(P._ty);
    P._ty = setInterval(function () { i += 2; t.textContent = s.slice(0, i); if (i >= s.length) { clearInterval(P._ty); P.chatLog[1].done = 1; log.innerHTML = P.chatLog.map(P.msg).join(""); } }, 22);
  };

  P.sample = function () { return '<a class="psample" href="' + P.join() + '"><span class="ps-ic">' + H.ic("bag") + "</span><span><b>" + P.x("sampleT") + "</b><small>" + P.x("sampleS") + "</small></span>" + H.ic("arrow") + "</a>"; };
  P.strips = function () {
    return H.D.brands.map(function (b) { return '<a class="strip" href="' + H.brand(b.id) + '">' + (b.cover ? '<img src="' + H.img(b.cover) + '" alt="" loading="lazy">' : '<div class="noimg2"></div>') + '<div class="t"><div><b>' + b.name + "</b><span>" + H.t(b.one) + "</span></div><em>" + b.zones.map(H.zoneLabel).join(" · ") + "</em></div></a>"; }).join("");
  };
  P.cats = function () { var D = H.D; return '<nav class="cats">' + D.categories.map(function (c) { var n = D.brands.filter(function (b) { return b.cats.indexOf(c.id) >= 0; }).length; return '<a href="' + H.catUrl(c.id) + '">' + H.t(c) + "<span>" + String(n).padStart(2, "0") + "</span></a>"; }).join("") + "</nav>"; };
  P.lbl = function (en, k) { return '<div class="lbl">' + en + " — " + P.x(k) + "</div>"; };
  P.sec = function (id, en, k, sub, body) { return '<section class="psec" id="' + id + '">' + P.lbl(en, k) + (sub ? '<p class="psub">' + P.x(sub) + "</p>" : "") + body + "</section>"; };

  document.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest("[data-pz]"))) { P.setZone(t.getAttribute("data-pz")); }
    else if ((t = e.target.closest("[data-pw]"))) { P.warea = t.getAttribute("data-pw"); P.witem = 0; P.chatSet = P.warea; P.paintWorry(); var c = document.getElementById("pchat"); if (c) { P.chatLog = []; c.innerHTML = P.chat(); } }
    else if ((t = e.target.closest("[data-pi]"))) { P.witem = +t.getAttribute("data-pi"); P.paintWorry(); }
    else if ((t = e.target.closest("[data-pq]"))) { P.ask(t.getAttribute("data-pq")); }
    else if ((t = e.target.closest("[data-goz]"))) { P.setZone(t.getAttribute("data-goz")); if (P.goMap) P.goMap(); else { var m = document.getElementById("map"); if (m) m.scrollIntoView({ behavior: "smooth" }); } }
    else if ((t = e.target.closest("[data-jump]"))) { e.preventDefault(); var el = document.getElementById(t.getAttribute("data-jump")); if (el) el.scrollIntoView({ behavior: "smooth" }); }
  });
})();
