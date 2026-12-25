/* J-Beauty Hub モック 共通の小道具（3 案で共有）。描画は各案の app.js */
(function () {
  var D = window.JBH;
  var LANGS = ["th", "en", "ja"];
  function pickLang() {
    var saved = null;
    try { saved = localStorage.getItem("jbh-lang"); } catch (e) {}
    if (LANGS.indexOf(saved) >= 0) return saved;
    var n = (navigator.language || "en").toLowerCase();
    if (n.indexOf("th") === 0) return "th";
    if (n.indexOf("ja") === 0) return "ja";
    return "en";
  }
  var C = {
    D: D, lang: pickLang(), LANGS: LANGS,
    LABEL: { th: "ไทย", en: "EN", ja: "日本語" },
    brandBy: {}, productBy: {}, catBy: {}
  };
  D.brands.forEach(function (b) {
    C.brandBy[b.id] = b;
    b.products.forEach(function (p) { p.brand = b.id; C.productBy[p.id] = p; });
  });
  D.categories.forEach(function (c) { C.catBy[c.id] = c; });

  C.esc = function (v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  C.ic = function (id, cls) { return '<svg class="ic' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; };
  /* 文言: ui キー */
  C.t = function (k) { return (D.ui[C.lang] && D.ui[C.lang][k]) || D.ui.ja[k] || k; };
  /* 多言語の値: {ja,en,th} から今の言語。無ければ日本語 */
  C.L = function (o) { if (o == null) return ""; if (typeof o === "string" || Array.isArray(o)) return o; return o[C.lang] != null ? o[C.lang] : o.ja; };
  C.img = function (key) { return key ? "../_shared/img/" + key + ".webp" : null; };
  C.catName = function (id) { var c = C.catBy[id]; return c ? (c[C.lang] || c.ja) : id; };
  C.zoneText = function (b) {
    return b.zones.map(function (z) { var k = D.booth.zones.filter(function (x) { return x.id === z; })[0]; return (k && k.kind === "shelf" ? C.t("shelf") : C.t("area")) + " " + z; }).join("・");
  };
  C.brandsIn = function (cat) { return D.brands.filter(function (b) { return !cat || b.cats.indexOf(cat) >= 0; }); };
  C.sameCat = function (p) { return Object.keys(C.productBy).map(function (k) { return C.productBy[k]; }).filter(function (x) { return x.cat === p.cat && x.id !== p.id; }); };

  /* 経路: #/ メイン, #/brand/<id>, #/product/<id>。?brand=dot で QR 直開き */
  C.route = function () {
    var h = location.hash.replace(/^#/, "") || "/";
    var m = h.split("?")[0].split("/").filter(Boolean);
    return { name: m[0] || "home", id: m[1] || null, q: new URLSearchParams(h.split("?")[1] || "") };
  };

  /* 計測の模擬: localStorage に数える（第 2 段階で報告画面） */
  C.count = function (kind, id) {
    try { var s = JSON.parse(localStorage.getItem("jbh-count") || "{}"); var k = kind + ":" + id; s[k] = (s[k] || 0) + 1; localStorage.setItem("jbh-count", JSON.stringify(s)); } catch (e) {}
  };

  (function qr() {
    var p = new URLSearchParams(location.search);
    if (p.get("brand") && !location.hash) {
      C.count("qr", p.get("brand"));
      history.replaceState(null, "", location.pathname + "#/brand/" + p.get("brand"));
    }
  })();

  /* 言語切替 */
  C.langSwitch = function (cls) {
    return '<div class="' + (cls || "lang") + '" role="group" aria-label="Language">' + LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '"' + (l === C.lang ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + ">" + C.LABEL[l] + "</button>";
    }).join("") + "</div>";
  };
  C.bindLang = function (render) {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-lang]"); if (!b) return;
      C.lang = b.getAttribute("data-lang");
      try { localStorage.setItem("jbh-lang", C.lang); } catch (x) {}
      document.documentElement.lang = C.lang;
      render();
    });
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-act]"); if (!a) return;
      C.count("btn", a.getAttribute("data-brand") + ":" + a.getAttribute("data-act"));
      if (a.getAttribute("href") === "#line") { e.preventDefault(); C.toast(C.t("notLinked")); }
    });
    document.documentElement.lang = C.lang;
  };
  C.toast = function (msg) {
    var t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("on");
    clearTimeout(C._tt); C._tt = setTimeout(function () { t.classList.remove("on"); }, 2200);
  };

  /* 外へのボタン 3 つ（買える場所・フォロー・LINE） */
  C.actions = function (b) {
    return [
      { act: "buy", ic: "bag", label: C.t("buyAt"), href: b.web },
      { act: "follow", ic: "ig", label: C.t("follow"), href: b.ig ? "https://www.instagram.com/" + b.ig + "/" : null },
      { act: "line", ic: "chat", label: C.t("askLine"), href: "#line" }
    ];
  };

  /* ブースの配置図（模式図）。hl に光らせる区画 */
  C.boothSvg = function (hl, opt) {
    opt = opt || {};
    hl = hl || [];
    var cell = function (id, x, y, w, h, kind) {
      var on = hl.indexOf(id) >= 0;
      var names = D.brands.filter(function (b) { return b.zones.indexOf(id) >= 0; }).map(function (b) { return b.name; });
      return '<g class="bz ' + kind + (on ? " on" : "") + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (opt.rx == null ? 6 : opt.rx) + '"/>' +
        '<text class="bz-id" x="' + (x + 8) + '" y="' + (y + 19) + '">' + id + "</text>" +
        (opt.names ? '<text class="bz-nm" x="' + (x + 8) + '" y="' + (y + h - 9) + '">' + C.esc(kind === "shelf" ? (names[0] || "").split(" ")[0].slice(0, 8) : names.slice(0, 2).join(" / ")) + "</text>" : "") + "</g>";
    };
    var s = '<svg class="booth" viewBox="0 0 340 250" role="img" aria-label="' + C.esc(C.t("boothMap")) + '">';
    s += '<rect class="bz-floor" x="1" y="1" width="338" height="248" rx="' + (opt.rx == null ? 10 : opt.rx) + '"/>';
    /* 棚 G〜L は奥の壁沿い、区画 A〜F は手前の島（並びは模式） */
    ["G", "H", "I", "J", "K", "L"].forEach(function (z, i) { s += cell(z, 10 + i * 54, 10, 50, 58, "shelf"); });
    ["A", "B", "C"].forEach(function (z, i) { s += cell(z, 10 + i * 108, 84, 104, 66, "area"); });
    ["D", "E", "F"].forEach(function (z, i) { s += cell(z, 10 + i * 108, 156, 104, 66, "area"); });
    s += '</svg>';
    return s;
  };

  window.JBHC = C;
})();
