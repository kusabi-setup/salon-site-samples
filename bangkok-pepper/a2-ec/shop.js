/* EC 版モック（T-1665）: 商品一覧・商品ページ・カゴ・レジ。app.js から部品（esc/ic など）を受け取り、画面の HTML を返す。
 * 出し分け: URL の ?shop=1 が付いているときだけ EC を見せる（既定は非表示）。カゴは localStorage に保存（この版だけ）。 */
window.BPShop = function (U) {
  "use strict";
  var P = window.BP_PRODUCTS || [], CATS = window.BP_PRODUCT_CATS || [];
  var esc = U.esc, ic = U.ic, storeBy = U.storeBy, stylistBy = U.stylistBy;
  var ON = /[?&]shop=(1|on|true)(&|$)/.test(location.search);
  var byId = {}; P.forEach(function (p) { byId[p.id] = p; });
  var catBy = {}; CATS.forEach(function (c) { catBy[c.id] = c; });
  var FREE_FROM = 1500, SHIP = 50;
  var KEY = "bjb_a2ec_cart", OKEY = "bjb_a2ec_order";

  /* ---------- カゴ ---------- */
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  function save(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} badge(); }
  function count() { var c = load(), n = 0; Object.keys(c).forEach(function (k) { n += c[k]; }); return n; }
  function lines() { var c = load(); return Object.keys(c).filter(function (k) { return byId[k] && c[k] > 0; }).map(function (k) { return { p: byId[k], q: c[k] }; }); }
  function subtotal(ls) { return ls.reduce(function (a, l) { return a + l.p.price * l.q; }, 0); }
  function ship(sub) { return sub === 0 ? 0 : sub >= FREE_FROM ? 0 : SHIP; }
  function add(id, n) { var c = load(); c[id] = (c[id] || 0) + (n || 1); save(c); }
  function setQty(id, n) { var c = load(); if (n <= 0) delete c[id]; else c[id] = n; save(c); }
  function clear() { save({}); }
  function badge() {
    var n = count();
    Array.prototype.forEach.call(document.querySelectorAll(".cart-n"), function (b) { b.textContent = n ? String(n) : ""; b.hidden = !n; });
  }

  /* ---------- 小さな部品 ---------- */
  function thb(n) { return "฿" + Number(n).toLocaleString("en-US"); }
  function storesOf(p) { return (p.stores || []).map(function (s) { return storeBy[s]; }).filter(Boolean); }
  function isSelect(p) { return !(p.stores && p.stores.length); }
  function prov(p) { return p.provisional ? '<span class="prov" title="店に未確認の仮の情報">仮</span>' : ""; }
  function fromTag(p, full) {
    var st = storesOf(p);
    if (!st.length) return '<span class="ktag k-select">' + ic("sparkle") + "<span>セレクト</span></span>";
    var nm = st.length > 1 ? shortName(st[0]) + " ほか" + (st.length - 1) + " 店" : shortName(st[0]);
    return '<span class="ktag k-store">' + ic("store") + "<span>" + esc(full ? st.map(function (s) { return s.name; }).join("・") : nm) + "</span></span>";
  }
  function shortName(s) { return s.name; } /* 切り詰めは CSS の ellipsis に任せる */
  function pimg(p, alt) { return '<img src="' + esc(p.img) + '" alt="' + esc(alt || p.name) + '" loading="lazy">'; }
  function card(p) {
    return '<a class="card prcard" href="#/product/' + esc(p.id) + '"><span class="pr-ph">' + pimg(p) + "</span>" +
      '<span class="pr-b"><span class="pr-top">' + fromTag(p) + '</span><span class="pr-nm">' + esc(p.name) + '</span><span class="pr-br">' + esc(p.brand) + " ・ " + esc(p.size) + "</span>" +
      '<span class="pr-one">' + esc(p.copy) + '</span><span class="pr-pr">' + thb(p.price) + prov(p) + "</span></span></a>";
  }
  function grid(list, cls) { return '<div class="pgrid' + (cls ? " " + cls : "") + '">' + list.map(card).join("") + "</div>"; }
  function qty(id, n, small) {
    return '<span class="qty' + (small ? " sm" : "") + '" data-id="' + esc(id) + '"><button type="button" data-cart="dec" aria-label="1 つ減らす">−</button><b>' + n + '</b><button type="button" data-cart="inc" aria-label="1 つ増やす">＋</button></span>';
  }
  function shipNote() { return "バンコク都内 1〜3 日・送料 " + thb(SHIP) + "（" + thb(FREE_FROM) + " 以上で無料）"; }

  /* ---------- 画面: 商品一覧 #/shop ---------- */
  function match(f) {
    return P.filter(function (p) {
      var okCat = !f.cat.length || f.cat.indexOf(p.cat) >= 0;
      var okFrom = !f.from.length || (f.from.indexOf("store") >= 0 && !isSelect(p)) || (f.from.indexOf("select") >= 0 && isSelect(p));
      var okStore = !f.store.length || f.store.some(function (s) { return (p.stores || []).indexOf(s) >= 0; });
      return okCat && okFrom && okStore;
    });
  }
  function viewShop(q) {
    var f = { cat: U.g(q, "cat"), from: U.g(q, "from"), store: U.g(q, "store"), sort: U.g(q, "sort") };
    var res = match(f), sort = f.sort[0] || "";
    if (sort === "asc") res = res.slice().sort(function (a, b) { return a.price - b.price; });
    if (sort === "desc") res = res.slice().sort(function (a, b) { return b.price - a.price; });
    function cnt(k, v) { var t = { cat: f.cat.slice(), from: f.from.slice(), store: f.store.slice() }; if (f[k].indexOf(v) >= 0) return res.length; U.toggle(t[k], v); return match(t).length; }
    var shopStores = []; P.forEach(function (p) { (p.stores || []).forEach(function (s) { if (shopStores.indexOf(s) < 0 && storeBy[s]) shopStores.push(s); }); });
    var any = f.cat.length + f.from.length + f.store.length;
    var filt = '<div class="filters" id="filters">' +
      U.chipGroup("種類", "どれか", "cat", f.cat, CATS.map(function (c) { return { v: c.id, label: c.label, n: cnt("cat", c.id) }; })) +
      U.chipGroup("取り扱い", "どれか", "from", f.from, [{ v: "store", label: "店の商品", n: cnt("from", "store") }, { v: "select", label: "セレクト（店に関係なく選んだもの）", n: cnt("from", "select") }]) +
      U.chipGroup("店", "どれか", "store", f.store, shopStores.map(function (s) { return { v: s, label: storeBy[s].name, n: cnt("store", s) }; })) + "</div>";
    var sortSeg = '<div class="seg" role="group" aria-label="並び順">' + [["", "おすすめ"], ["asc", "安い順"], ["desc", "高い順"]].map(function (o) {
      var qq = { cat: f.cat, from: f.from, store: f.store, sort: o[0] ? [o[0]] : [] };
      return '<a class="' + (sort === o[0] ? "on" : "") + '" href="' + U.build("/shop", qq) + '">' + o[1] + "</a>";
    }).join("") + "</div>";
    var head = '<div class="result"><p><b>' + res.length + "</b> 点" + (any ? "<small>（" + P.length + " 点中）</small>" : "") + "</p>" +
      (any ? '<a class="clear" href="#/shop">' + ic("x") + "条件をクリア</a>" : "") + sortSeg + "</div>";
    var body = res.length ? grid(res) : '<div class="zero"><p class="zero-t">この条件の商品はまだありません</p><p class="hint">条件を一つはずしてみてください。</p></div>';
    return '<div class="pagehd"><h1>商品</h1><p class="lead1">サロンで使っている日本のヘアケアを、オンラインでも。店の商品は、その店のスタイリストが選んだもの。</p></div>' +
      filt + head + body + '<p class="ship-note">' + ic("bag") + esc(shipNote()) + "</p>" + U.foot();
  }

  /* ---------- 画面: 商品ページ #/product/:id ---------- */
  function viewProduct(id) {
    var p = byId[id];
    if (!p) return U.notFound();
    var st = storesOf(p), sel = isSelect(p);
    var rel = P.filter(function (o) { return o.id !== p.id && (o.cat === p.cat || (!sel && (o.stores || []).some(function (s) { return p.stores.indexOf(s) >= 0; }))); }).slice(0, 4);
    var inCart = load()[p.id] || 0;
    var note = p.note && stylistBy[p.note.stylistId] ? stylistBy[p.note.stylistId] : null;
    var from = sel ? '<div class="pd-from k-select">' + ic("sparkle") + "<b>Bangkok Japanese Beauty セレクト</b><span>店に関係なく、編集部が選んだもの</span></div>"
      : '<div class="pd-from k-store">' + ic("store") + "<b>" + esc(st.map(function (s) { return s.name; }).join("・")) + "</b><span>この店で使っている商品</span></div>";
    var facts = '<dl class="facts pd-facts">' +
      "<dt>内容量</dt><dd>" + esc(p.size) + "</dd>" +
      "<dt>ブランド</dt><dd>" + esc(p.brand) + "</dd>" +
      "<dt>産地</dt><dd>" + esc(p.origin || "準備中") + "</dd>" +
      (p.warranty ? "<dt>保証</dt><dd>" + esc(p.warranty) + "</dd>" : "") +
      "<dt>取り扱い</dt><dd>" + (sel ? "ポータルの倉庫から発送" : st.map(function (s) { return '<a href="#/salon/' + esc(s.slug) + '">' + esc(s.name) + "</a>"; }).join("・")) + "</dd>" +
      "<dt>配送</dt><dd>" + esc(shipNote()) + (sel ? "" : "<br>店での受け取りも可（送料無料）") + "</dd>" +
      "<dt>支払い</dt><dd>クレジットカード・PromptPay・代金引換</dd>" +
      "<dt>返品</dt><dd>未開封なら到着から 7 日以内</dd></dl>";
    return U.crumb("商品一覧", "#/shop") +
      '<section class="pd"><div class="pd-ph">' + pimg(p) + "</div>" +
      '<div class="pd-b">' + from + '<h1>' + esc(p.name) + prov(p) + '</h1><p class="pd-br">' + esc(p.brand) + " ・ " + esc(p.size) + '</p><p class="pd-one">' + esc(p.copy) + "</p>" +
      '<p class="price">' + thb(p.price) + '<small>税込</small></p>' +
      '<div class="buy"><span class="buy-q"><span>数量</span>' + qty(p.id, 1, false) + "</span>" +
      '<button type="button" class="btn main" data-cart="add" data-id="' + esc(p.id) + '">' + ic("bag") + "<span>カゴに入れる</span></button>" +
      '<a class="btn sub cart-go" href="#/cart"' + (inCart ? "" : " hidden") + ">" + ic("check") + "<span>カゴを見る（<b class=\"cart-n\">" + count() + "</b> 点）</span></a></div>" +
      '<p class="pd-desc">' + esc(p.desc) + "</p>" +
      (p.howto ? '<div class="ft-box pd-how"><h2>使い方</h2><ul>' + p.howto.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" : "") +
      facts + "</div></section>" +
      (note ? '<section class="sec"><div class="pd-note k-person">' + U.face(note, "lg") + '<div><p class="pn-k">' + ic("person") + "<b>" + esc(note.name) + "</b><span>" + esc((storeBy[note.storeSlug] || {}).name || "") + "</span></p><p class=\"pn-t\">" + esc(p.note.text) + '</p><a class="pn-go" href="#/stylist/' + esc(note.id) + '">' + esc(note.name) + " さんのページ" + ic("arrow") + "</a></div></div></section>" : "") +
      (st.length ? '<section class="sec">' + U.secHd("この商品を扱う店", null, null, "store", "Salon") + '<div class="rows">' + st.map(function (s) { return U.storeRow(s, [], null); }).join("") + "</div></section>" : "") +
      (rel.length ? '<section class="sec">' + U.secHd(sel ? "ほかのセレクト商品" : "一緒に使うもの", "商品をすべて見る", "#/shop", null, "Also") + grid(rel) + "</section>" : "") + U.foot();
  }

  /* ---------- 画面: カゴ #/cart ---------- */
  function viewCart() {
    var ls = lines(), sub = subtotal(ls), sh = ship(sub);
    if (!ls.length) return '<div class="pagehd"><h1>カゴ</h1></div><div class="empty slot">' + ic("bag") + "<p>カゴは空です</p></div>" +
      '<a class="card morecard" href="#/shop">商品を見る' + ic("arrow") + "</a>" + U.foot();
    return '<div class="pagehd"><h1>カゴ</h1><p class="lead1">' + count() + " 点</p></div>" +
      '<div class="crows">' + ls.map(function (l) {
        return '<div class="crow" data-id="' + esc(l.p.id) + '"><a class="cr-ph" href="#/product/' + esc(l.p.id) + '">' + pimg(l.p) + "</a>" +
          '<div class="cr-b"><span class="pr-top">' + fromTag(l.p) + '</span><a class="cr-nm" href="#/product/' + esc(l.p.id) + '">' + esc(l.p.name) + "</a><span class=\"pr-br\">" + esc(l.p.brand) + " ・ " + esc(l.p.size) + "</span>" +
          '<div class="cr-ft">' + qty(l.p.id, l.q, true) + '<b class="cr-pr">' + thb(l.p.price * l.q) + '</b><button type="button" class="cr-x" data-cart="rm" data-id="' + esc(l.p.id) + '">' + ic("x") + "削除</button></div></div></div>";
      }).join("") + "</div>" +
      '<div class="csum"><dl><dt>小計</dt><dd>' + thb(sub) + "</dd><dt>送料</dt><dd>" + (sh ? thb(sh) : "無料") + "</dd><dt class=\"tot\">合計</dt><dd class=\"tot\">" + thb(sub + sh) + "</dd></dl>" +
      (sh ? '<p class="hint">あと ' + thb(FREE_FROM - sub) + " で送料無料</p>" : "") +
      '<a class="btn main" href="#/checkout">' + ic("arrow") + "<span>レジへ進む</span></a>" +
      '<a class="btn sub" href="#/shop">' + ic("bag") + "<span>買い物を続ける</span></a></div>" + U.foot();
  }

  /* ---------- 画面: レジ #/checkout ---------- */
  function viewCheckout() {
    var ls = lines(), sub = subtotal(ls), sh = ship(sub);
    if (!ls.length) return viewCart();
    var storeSet = {}; ls.forEach(function (l) { (l.p.stores || []).forEach(function (s) { storeSet[s] = 1; }); });
    var allStore = ls.every(function (l) { return !isSelect(l.p); });
    var oneStore = allStore && Object.keys(storeSet).length >= 1 && ls.every(function (l) { return l.p.stores.indexOf(Object.keys(storeSet)[0]) >= 0; });
    var pick = oneStore ? storeBy[Object.keys(storeSet)[0]] : null;
    function fld(id, label, type, ph, req) { return '<label class="fld"><span>' + esc(label) + (req ? '<i class="req">必須</i>' : "") + '</span><input id="' + id + '" name="' + id + '" type="' + (type || "text") + '" placeholder="' + esc(ph || "") + '"' + (req ? " required" : "") + "></label>"; }
    function rad(name, v, label, sub, on) { return '<label class="rad"><input type="radio" name="' + name + '" value="' + v + '"' + (on ? " checked" : "") + '><span><b>' + esc(label) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</span></label>"; }
    return U.crumb("カゴ", "#/cart") + '<div class="pagehd"><h1>レジ</h1><p class="lead1">試作のため、決済は動きません。</p></div>' +
      '<form class="fm" id="checkout">' +
      '<section class="fm-sec"><h2>お届け先</h2>' + fld("name", "お名前", "text", "山田 花子", true) + fld("tel", "電話番号", "tel", "08x-xxx-xxxx", true) + fld("line", "LINE ID", "text", "配送の連絡に使います（任意）") +
      fld("addr", "住所", "text", "部屋番号・建物名・ソイ・通り・区", true) + "</section>" +
      '<section class="fm-sec"><h2>受け取り方</h2><div class="rads">' +
      rad("ship", "home", "宅配", shipNote(), true) +
      (pick ? rad("ship", "store", pick.name + " で受け取る", "送料無料。次の来店時に受け取り") : rad("ship", "store", "店で受け取る", allStore ? "同じ店の商品だけのときに選べます" : "セレクト商品はポータルの倉庫から発送のため選べません")) +
      "</div></section>" +
      '<section class="fm-sec"><h2>支払い</h2><div class="rads">' + rad("pay", "card", "クレジットカード", "Visa / Master / JCB", true) + rad("pay", "promptpay", "PromptPay", "QR を表示します") + rad("pay", "cod", "代金引換", "宅配のみ") + "</div></section>" +
      '<section class="fm-sec"><h2>ご注文内容</h2><div class="olist">' + ls.map(function (l) { return '<div class="ol"><span class="ol-ph">' + pimg(l.p) + '</span><span class="ol-nm">' + esc(l.p.name) + " × " + l.q + '</span><b>' + thb(l.p.price * l.q) + "</b></div>"; }).join("") + "</div>" +
      '<dl class="osum"><dt>小計</dt><dd>' + thb(sub) + "</dd><dt>送料</dt><dd>" + (sh ? thb(sh) : "無料") + '</dd><dt class="tot">合計</dt><dd class="tot">' + thb(sub + sh) + "</dd></dl></section>" +
      '<button type="submit" class="btn main">' + ic("check") + "<span>注文を確定する</span></button>" +
      '<p class="hint fm-note">確定すると、お店とポータルに注文が届き、LINE またはメールで確認の連絡をします。</p></form>' + U.foot();
  }
  function placeOrder(form) {
    var ls = lines(), sub = subtotal(ls), sh = form.ship.value === "store" ? 0 : ship(sub);
    var d = new Date(), no = "BJB-" + String(d.getFullYear()).slice(2) + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2) + "-" + ("000" + Math.floor(Math.random() * 9000 + 1000)).slice(-4);
    var o = { no: no, at: d.toISOString(), name: form.name.value, ship: form.ship.value, pay: form.pay.value, items: ls.map(function (l) { return { id: l.p.id, q: l.q }; }), sub: sub, sh: sh };
    try { sessionStorage.setItem(OKEY, JSON.stringify(o)); } catch (e) {}
    clear();
    location.hash = "#/order/" + no;
  }
  function viewOrder(no) {
    var o = null; try { o = JSON.parse(sessionStorage.getItem(OKEY) || "null"); } catch (e) {}
    if (!o || o.no !== no) return '<div class="pagehd"><h1>ご注文</h1></div><p class="hint">この注文は見つかりません（試作のため、ブラウザを閉じると消えます）。</p><a class="card morecard" href="#/shop">商品を見る' + ic("arrow") + "</a>" + U.foot();
    var SHIPL = { home: "宅配（1〜3 日）", store: "店で受け取り" }, PAYL = { card: "クレジットカード", promptpay: "PromptPay", cod: "代金引換" };
    return '<section class="done">' + ic("check", "done-ic") + '<h1>ご注文ありがとうございます</h1><p class="done-no">注文番号 <b>' + esc(o.no) + '</b></p><p class="hint">' + esc(o.name) + " さま宛に、確認の連絡を LINE またはメールでお送りします。</p>" +
      '<dl class="facts"><dt>受け取り</dt><dd>' + esc(SHIPL[o.ship] || o.ship) + "</dd><dt>支払い</dt><dd>" + esc(PAYL[o.pay] || o.pay) + "</dd><dt>合計</dt><dd>" + thb(o.sub + o.sh) + "</dd></dl>" +
      '<div class="olist">' + o.items.map(function (it) { var p = byId[it.id]; return p ? '<div class="ol"><span class="ol-ph">' + pimg(p) + '</span><span class="ol-nm">' + esc(p.name) + " × " + it.q + "</span><b>" + thb(p.price * it.q) + "</b></div>" : ""; }).join("") + "</div>" +
      '<div class="btns2"><a class="btn sub" href="#/shop">' + ic("bag") + "<span>商品一覧へ</span></a><a class=\"btn sub\" href=\"#/\">" + ic("home") + "<span>ホームへ</span></a></div></section>" + U.foot();
  }

  /* ---------- 店舗ページ・トップに差し込む節 ---------- */
  function storeSection(s) {
    var list = P.filter(function (p) { return (p.stores || []).indexOf(s.slug) >= 0; });
    var sel = P.filter(isSelect).slice(0, 2);
    if (!list.length) return '<section class="sec">' + U.secHd("この店の商品", "セレクト商品を見る", "#/shop?from=select", null, "Shop") +
      '<p class="hint">この店の商品はまだ登録されていません。日本のヘアケアはセレクトからどうぞ。</p>' + grid(sel, "two") + "</section>";
    return '<section class="sec">' + U.secHd("この店の商品", "この店の商品をすべて見る", "#/shop?store=" + encodeURIComponent(s.slug), null, "Shop") +
      '<p class="hint">スタイリストが店で使っているもの。来店せずに注文でき、次の来店時に受け取ることもできます。</p>' + grid(list.slice(0, 4), "two") + "</section>";
  }
  function homeSection() {
    var st = P.filter(function (p) { return !isSelect(p); }).slice(0, 2), sel = P.filter(isSelect).slice(0, 2);
    return '<section class="sec">' + U.secHd("サロンの商品をオンラインで", "商品をすべて見る", "#/shop", null, "Shop") +
      '<p class="hint">店で使っているシャンプーや、日本から選んだヘアケア。' + esc(shipNote()) + "</p>" + grid(st.concat(sel)) + "</section>";
  }

  /* ---------- クリック（app から委譲） ---------- */
  function toast(msg) {
    var t = document.getElementById("toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.innerHTML = ic("check") + "<span>" + esc(msg) + '</span><a href="#/cart">カゴを見る' + ic("arrow") + "</a>"; t.classList.add("on");
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove("on"); }, 2600);
  }
  function onClick(e, rerender) {
    var b = e.target.closest("[data-cart]"); if (!b) return false;
    var act = b.getAttribute("data-cart"), box = b.closest(".qty"), id = b.getAttribute("data-id") || (box && box.getAttribute("data-id"));
    var route = (location.hash.replace(/^#\//, "").split("/")[0]) || "";
    if (act === "add") { var q = box ? 1 : 1; var qb = b.parentNode.querySelector(".qty b"); if (qb) q = Number(qb.textContent) || 1; add(id, q); toast("カゴに入れました"); var go = b.parentNode.querySelector(".cart-go"); if (go) go.hidden = false; badge(); return true; }
    if (route === "product" && box) { var nb = box.querySelector("b"), n = Number(nb.textContent) || 1; n = act === "inc" ? n + 1 : Math.max(1, n - 1); nb.textContent = n; return true; }
    if (act === "inc" || act === "dec") { var cur = load()[id] || 0; setQty(id, act === "inc" ? cur + 1 : cur - 1); rerender(); return true; }
    if (act === "rm") { setQty(id, 0); rerender(); return true; }
    return false;
  }
  function onSubmit(e) { var f = e.target.closest("#checkout"); if (!f) return false; e.preventDefault(); if (!f.checkValidity()) { f.reportValidity(); return true; } placeOrder(f); return true; }

  return { on: ON, viewShop: viewShop, viewProduct: viewProduct, viewCart: viewCart, viewCheckout: viewCheckout, viewOrder: viewOrder, storeSection: storeSection, homeSection: homeSection, onClick: onClick, onSubmit: onSubmit, badge: badge, count: count };
};
