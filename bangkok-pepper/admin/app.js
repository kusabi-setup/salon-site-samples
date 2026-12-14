/* Bangkok Japanese Beauty 店舗の管理画面（モック）。1 店（BELL otonagami salon）に絞り、公開側（案 C v4 など）に出る情報を
 * この画面だけで管理できることを見せる。保存は画面内の状態に入れるだけで、再読み込みで共有データの値に戻る。
 * 共有データのうちポンさん内部メモ（typeReason・benchmark・skillsNote・geoNote）は読まない。 */
(function () {
  "use strict";
  var BP = window.BP, SLUG = "bell";
  var SITE = "../c3/"; /* 「サイトで見る」の先。案が決まったら差し替える */

  /* ---------- 道具 ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ic(id, cls) { return '<svg class="ic' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function now() { var d = new Date(); return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate() + " " + d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2); }
  var toastT;
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("on"); }, 2200); }

  /* ---------- 状態（共有データから 1 店分を写す） ---------- */
  var stationBy = {}; BP.stations.forEach(function (s) { stationBy[s.slug] = s; });
  var typeBy = {}; BP.types.forEach(function (t) { typeBy[t.id] = t; });
  var src = BP.stores.filter(function (s) { return s.slug === SLUG; })[0];
  var D = {
    store: {
      name: src.name, nameKana: src.nameKana, catch: src.catch || "", desc: src.desc || "", type: src.type,
      skills: (src.skills || []).slice(), languages: ["日本語", "English", "ไทย"],
      stations: (src.stations || []).slice(), walk: "", address: src.address || "", tel: src.tel || "", hours: src.hours || "", closed: src.closed || "",
      line: src.line || "", instagram: src.instagram || "", facebook: src.facebook || "", web: src.web || "",
      listed: src.listed !== false,
      geo: { lat: src.geo.lat, lng: src.geo.lng, confirmed: src.geo.precision === "exact" },
      photos: { cover: src.photos.cover, store: (window.BP_STORE_PHOTO || {})[SLUG] || null, gallery: (src.photos.gallery || []).slice() }
    },
    staff: BP.stylists.filter(function (p) { return p.storeSlug === SLUG; }).map(function (p) {
      return { id: p.id, name: p.name, role: p.role, photo: p.photo, facePos: "center", oneLiner: p.oneLiner || "", tags: (p.tags || []).slice(), languages: (p.languages || []).slice(),
        skills: (p.skills || []).slice(), careerYears: p.careerYears, instagram: p.instagram || "", line: "", listed: true };
    }),
    works: BP.works.filter(function (w) { return w.storeSlug === SLUG; }).map(function (w) {
      return { id: w.id, title: w.title || "", img: w.img, source: w.source || "", tags: (w.tags || []).slice(), stylistId: w.stylistId || "", cover: false, date: "" };
    }),
    menu: [
      { name: "カット", price: "", note: "" },
      { name: "カラー", price: "", note: "" },
      { name: "パーマ", price: "", note: "" },
      { name: "トリートメント", price: "", note: "" }
    ],
    account: { loginId: "bell", mail: "", notify: true },
    log: [
      { at: "2026/12/11 15:40", what: "共有データ v2.1 から店舗・スタッフ 3 人・作品 11 件を取り込み（初期値）" }
    ]
  };
  function staffBy(id) { return D.staff.filter(function (p) { return p.id === id; })[0]; }
  function addLog(what) { D.log.unshift({ at: now(), what: what }); }

  /* 未入力・確認待ち（ダッシュボードとメニューの印に使う） */
  function todos() {
    var t = [], s = D.store;
    if (!s.geo.confirmed) t.push({ k: "地図の位置を確認", d: "住所から置いた仮の位置です。ピンを店の入口に合わせてください", href: "#/store/map" });
    if (!D.menu.some(function (m) { return m.price; })) t.push({ k: "料金・メニューが未入力", d: "店舗ページの「料金」に出ます", href: "#/store/menu" });
    D.staff.forEach(function (p) { if (p.careerYears == null) t.push({ k: p.name + " の美容師歴が未入力", d: "スタイリストページに「準備中」と出ています", href: "#/staff/" + p.id }); });
    var noSt = D.works.filter(function (w) { return !w.stylistId; }).length;
    if (noSt) t.push({ k: "担当が決まっていない作品 " + noSt + " 件", d: "店の作品として出ます。担当を選ぶとその人のページにも出ます", href: "#/works" });
    if (!D.works.some(function (w) { return w.cover; })) t.push({ k: "表紙に使える作品が未選択", d: "トップの大きな写真に使える作品に印を付けてください", href: "#/works" });
    if (!s.catch) t.push({ k: "店の一言が未入力", d: "店舗一覧の店名の下に出ます", href: "#/store" });
    return t;
  }

  /* ---------- 部品 ---------- */
  function where(t) { return '<span class="where">' + esc(t) + "</span>"; }
  function field(label, inner, opt) {
    opt = opt || {};
    return '<label class="f"><span class="l">' + esc(label) + (opt.req ? ' <span class="req">必須</span>' : "") + (opt.where ? where(opt.where) : "") + "</span>" + inner + (opt.note ? '<span class="note">' + esc(opt.note) + "</span>" : "") + "</label>";
  }
  function text(name, val, ph, extra) { return '<input class="in' + (extra && extra.cls ? " " + extra.cls : "") + '" type="' + (extra && extra.type || "text") + '" name="' + name + '" value="' + esc(val) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : "") + (extra && extra.max ? ' maxlength="' + extra.max + '"' : "") + ">"; }
  function area(name, val, ph, rows) { return '<textarea class="in" name="' + name + '" rows="' + (rows || 4) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : "") + ">" + esc(val) + "</textarea>"; }
  function chips(name, all, sel) {
    return '<div class="chips">' + all.map(function (v) {
      var on = sel.indexOf(v) >= 0;
      return '<label class="chk' + (on ? " on" : "") + '"><input type="checkbox" name="' + name + '" value="' + esc(v) + '"' + (on ? " checked" : "") + ">" + esc(v) + "</label>";
    }).join("") + "</div>";
  }
  function sw(name, on, label) { return '<label class="sw"><input type="checkbox" name="' + name + '"' + (on ? " checked" : "") + "><span>" + esc(label) + "</span></label>"; }
  function savebar(msg) { return '<div class="savebar"><span class="st">' + esc(msg || "保存すると、公開側にすぐ反映されます") + '</span><button class="btn pri" type="submit">' + ic("save") + "保存</button></div>"; }
  function pgHd(title, sub, acts) { return '<div class="pg-hd"><h1>' + esc(title) + "</h1>" + (acts ? '<div class="acts">' + acts + "</div>" : "") + (sub ? '<p class="sub">' + sub + "</p>" : "") + "</div>"; }
  function crumb(items) { return '<p class="crumb">' + items.map(function (x) { return x.href ? '<a href="' + x.href + '">' + esc(x.t) + "</a>" : esc(x.t); }).join(" › ") + "</p>"; }
  function mockNote() { return '<p class="mocknote">モック: 保存はこの画面の中だけに残り、再読み込みで元の値に戻ります。</p>'; }

  /* ---------- 画面: ダッシュボード ---------- */
  function viewDash() {
    var t = todos(), s = D.store;
    return pgHd(s.name, '<span class="tag ' + (s.listed ? "ok" : "off") + '">' + ic(s.listed ? "check" : "eyeoff") + (s.listed ? "公開中" : "非公開") + '</span> <span class="muted">最終更新 ' + esc(D.log[0].at) + "</span>",
        '<a class="btn" href="' + SITE + '#/salon/' + SLUG + '" target="_blank" rel="noopener">' + ic("ext") + "店舗ページを見る</a>") +
      '<div class="stat">' +
      '<a href="#/staff"><span class="k">スタッフ</span><span class="v">' + D.staff.filter(function (p) { return p.listed; }).length + "<small>人 公開</small></span></a>" +
      '<a href="#/works"><span class="k">作品</span><span class="v">' + D.works.length + "<small>件</small></span></a>" +
      '<a href="#/store/photos"><span class="k">店の写真</span><span class="v">' + ((s.photos.cover ? 1 : 0) + (s.photos.store ? 1 : 0) + s.photos.gallery.length) + "<small>枚</small></span></a>" +
      '<a href="#/store/menu"><span class="k">メニュー</span><span class="v">' + D.menu.filter(function (m) { return m.price; }).length + "<small>／" + D.menu.length + " 料金入り</small></span></a>" +
      "</div>" +
      '<div class="grid2" style="margin-top:12px">' +
      '<section class="panel"><h2>' + ic("warn") + "やること <span class=\"hint\">" + t.length + " 件</span></h2>" +
      (t.length ? '<ul class="todo">' + t.map(function (x) { return "<li>" + ic("warn") + "<span><b>" + esc(x.k) + "</b><small>" + esc(x.d) + '</small></span><a class="btn sm go" href="' + x.href + '">開く</a></li>'; }).join("") + "</ul>" : '<p class="muted">ありません。</p>') +
      "</section>" +
      '<section class="panel"><h2>' + ic("clock") + "最近の更新</h2><ul class=\"log\">" + D.log.slice(0, 8).map(function (l) { return "<li><time>" + esc(l.at) + "</time><span>" + esc(l.what) + "</span></li>"; }).join("") + "</ul></section>" +
      "</div>" +
      '<section class="panel"><h2>' + ic("list") + 'サイトに出る場所と管理する画面 <span class="hint"><a href="#/fields">全部の対応表</a></span></h2>' +
      '<div class="fields"><table><tr><th>公開側の場所</th><th>出る情報</th><th>管理する画面</th></tr>' +
      '<tr><td>店舗一覧・トップの入口</td><td>店名、一言、駅と徒歩、得意、店の写真</td><td><a href="#/store">店舗情報</a>・<a href="#/store/photos">写真</a></td></tr>' +
      '<tr><td>店舗ページ</td><td>紹介文、雰囲気、営業時間、住所、予約（LINE）、Instagram、地図、料金、スタッフ、作品</td><td><a href="#/store">店舗情報</a>・<a href="#/store/map">地図</a>・<a href="#/store/menu">料金</a></td></tr>' +
      '<tr><td>スタイリスト一覧・ページ</td><td>名前、顔写真、一言、話せる言葉、得意、美容師歴、作品</td><td><a href="#/staff">スタッフ</a></td></tr>' +
      '<tr><td>トップの表紙・作品一覧</td><td>作品の写真、担当、出どころ</td><td><a href="#/works">作品</a></td></tr>' +
      "</table></div></section>" + mockNote();
  }

  /* ---------- 画面: 店舗情報 ---------- */
  function viewStore() {
    var s = D.store;
    return crumb([{ t: "ホーム", href: "#/" }, { t: "店舗情報" }]) + pgHd("店舗情報", "店舗一覧・店舗ページ・トップの入口に出る内容です。") +
      '<form id="f-store">' +
      '<section class="panel"><h2>' + ic("store") + "基本</h2>" +
      '<div class="grid2">' +
      field("店名", text("name", s.name), { req: true, where: "一覧・店舗ページ・トップ" }) +
      field("店名（カナ）", text("nameKana", s.nameKana), { where: "店舗ページ" }) +
      "</div>" +
      field("一言（店の特徴）", text("catch", s.catch, "例: Hideのご希望をうかがってから一緒に考えます", { max: 40 }) + '<span class="cnt"><span data-cnt="catch">' + s.catch.length + "</span>／40</span>", { req: true, where: "店舗一覧の店名の下" }) +
      field("紹介文", area("desc", s.desc, "", 6), { where: "店舗ページ", note: "一覧では先頭の 1 文だけが出ることがあります" }) +
      "</section>" +
      '<section class="panel"><h2>' + ic("sparkle") + '店の雰囲気 <span class="hint">1 つ選ぶ。特集ページの振り分けに使います</span></h2>' +
      '<div class="radio-cards">' + BP.types.map(function (t) {
        var on = t.id === s.type;
        return '<label class="rc' + (on ? " on" : "") + '"><input type="radio" name="type" value="' + t.id + '"' + (on ? " checked" : "") + "><b>" + esc(t.name) + "</b><small>" + esc(t.show) + "</small></label>";
      }).join("") + "</div></section>" +
      '<section class="panel"><h2>' + ic("scissors") + "得意と言葉</h2>" +
      field("得意なこと", chips("skills", BP.skills, s.skills), { where: "一覧のタグ・絞り込み", note: "スタッフの得意とは別に、店として打ち出すもの" }) +
      field("店で通じる言葉", chips("languages", BP.languages, s.languages), { where: "店舗ページ" }) +
      "</section>" +
      '<section class="panel"><h2>' + ic("train") + "場所と連絡先</h2>" +
      field("最寄駅", chips("stations", BP.stations.map(function (x) { return x.slug; }), s.stations).replace(/>([a-z-]+)<\/label>/g, function (m, slug) { return ">" + esc((stationBy[slug] || {}).line + " " + (stationBy[slug] || {}).ja) + "</label>"; }), { req: true, where: "一覧・絞り込み・地図" }) +
      '<div class="grid2">' +
      field("駅から徒歩（分）", text("walk", s.walk, "空なら位置から自動（14 分）", { type: "number", cls: "short" }), { where: "一覧・店舗ページ", note: "空のときは地図の位置から道のりを見積もって出します" }) +
      field("電話", text("tel", s.tel), { where: "店舗ページ" }) +
      "</div>" +
      field("住所", text("address", s.address), { req: true, where: "店舗ページ・地図", note: "地図のピンは「地図の位置」で別に直せます" }) +
      '<div class="grid2">' +
      field("営業時間", text("hours", s.hours), { where: "店舗ページ" }) +
      field("定休日", text("closed", s.closed), { where: "店舗ページ" }) +
      "</div></section>" +
      '<section class="panel"><h2>' + ic("chat") + "予約と SNS</h2>" +
      field("予約（LINE の友だち追加 URL）", text("line", s.line, "https://lin.ee/…"), { req: true, where: "店舗ページ・スタイリストページの予約ボタン", note: "スタッフごとの予約先はスタッフの画面で上書きできます" }) +
      '<div class="grid2">' +
      field("Instagram", text("instagram", s.instagram, "https://www.instagram.com/…"), { where: "店舗ページ・作品の出どころ" }) +
      field("Facebook", text("facebook", s.facebook)) +
      field("ホームページ", text("web", s.web)) +
      "</div></section>" +
      '<section class="panel"><h2>' + ic("eye") + "公開</h2>" + sw("listed", s.listed, "この店をサイトに出す") + '<p class="note muted" style="font-size:12px;margin-top:6px">非公開にすると、店舗・スタッフ・作品がすべて一覧と地図から消えます。</p></section>' +
      savebar() + "</form>" + mockNote();
  }
  function saveStore(form) {
    var s = D.store, fd = new FormData(form);
    ["name", "nameKana", "catch", "desc", "address", "tel", "hours", "closed", "line", "instagram", "facebook", "web"].forEach(function (k) { s[k] = (fd.get(k) || "").trim(); });
    s.type = Number(fd.get("type")) || s.type; s.walk = (fd.get("walk") || "").trim();
    s.skills = fd.getAll("skills"); s.languages = fd.getAll("languages"); s.stations = fd.getAll("stations"); s.listed = !!fd.get("listed");
    addLog("店舗情報を保存"); toast("店舗情報を保存しました");
  }

  /* ---------- 画面: 写真 ---------- */
  function viewPhotos() {
    var p = D.store.photos;
    return crumb([{ t: "ホーム", href: "#/" }, { t: "店の写真" }]) + pgHd("店の写真", "人（モデル・スタッフ）が主役の写真は作品やスタッフの顔写真に、店は店内・外観を。") +
      '<div class="grid2">' +
      '<section class="panel"><h2>' + ic("image") + '店舗ページの大きな写真 <span class="hint">店舗ページの一番上</span></h2>' +
      '<div class="cover">' + (p.cover ? '<img src="' + esc(p.cover) + '" alt="">' : "") + '<div class="pa"><button class="btn sm" type="button" data-act="pick" data-k="cover">' + ic("image") + "差し替え</button></div></div></section>" +
      '<section class="panel"><h2>' + ic("store") + '店内・外観の 1 枚 <span class="hint">一覧・トップの入口・地図のカード</span></h2>' +
      '<div class="cover">' + (p.store ? '<img src="' + esc(p.store) + '" alt="">' : '<p class="muted" style="padding:14px">未設定。無いときはブランド色の無地に店名の頭文字が出ます</p>') + '<div class="pa"><button class="btn sm" type="button" data-act="pick" data-k="store">' + ic("image") + "差し替え</button></div></div></section>" +
      "</div>" +
      '<section class="panel"><h2>' + ic("image") + 'ギャラリー <span class="hint">店舗ページ。先頭から順に出ます</span></h2>' +
      '<div class="photos">' + p.gallery.map(function (u, i) {
        return '<div class="pt"><img src="' + esc(u) + '" alt=""><span class="no">' + (i + 1) + '</span><div class="pa">' +
          (i > 0 ? '<button class="btn icon" type="button" data-act="gup" data-i="' + i + '" aria-label="前へ">' + ic("up") + "</button>" : "") +
          (i < p.gallery.length - 1 ? '<button class="btn icon" type="button" data-act="gdown" data-i="' + i + '" aria-label="後ろへ">' + ic("down") + "</button>" : "") +
          '<button class="btn icon danger" type="button" data-act="gdel" data-i="' + i + '" aria-label="削除">' + ic("trash") + "</button></div></div>";
      }).join("") + '<button class="pt add" type="button" data-act="gadd">' + ic("plus") + "写真を追加</button></div>" +
      '<p class="note muted" style="font-size:12px;margin-top:8px">1 枚 10MB まで。横長（16:9 か 4:3）だと店舗ページできれいに出ます。</p></section>' + mockNote();
  }

  /* ---------- 画面: 地図の位置 ---------- */
  function viewMap() {
    var g = D.store.geo;
    return crumb([{ t: "ホーム", href: "#/" }, { t: "地図の位置" }]) + pgHd("地図の位置", "地図ページ・トップの地図・店舗ページの小さな地図に出るピンの位置です。") +
      '<section class="panel"><h2>' + ic("pin") + "ピンをドラッグして店の入口に合わせる " + '<span class="hint"><span id="geo-st" class="tag ' + (g.confirmed ? "ok" : "warn") + '">' + (g.confirmed ? "店で確認済み" : "住所から置いた仮の位置") + "</span></span></h2>" +
      '<div id="edmap" class="edmap"></div>' +
      '<form id="f-map" class="row" style="margin-top:10px">' +
      '<label class="f" style="margin:0"><span class="l">緯度</span><input class="in short" name="lat" id="lat" value="' + g.lat + '"></label>' +
      '<label class="f" style="margin:0"><span class="l">経度</span><input class="in short" name="lng" id="lng" value="' + g.lng + '"></label>' +
      '<button class="btn" type="button" data-act="geocode">' + ic("map") + "住所から探し直す</button>" +
      '<button class="btn pri" type="submit">' + ic("save") + "この位置で保存</button></form>" +
      '<p class="note muted" style="font-size:12px;margin-top:8px">住所: ' + esc(D.store.address) + "（<a href=\"#/store\">店舗情報</a>で直せます）</p></section>" + mockNote();
  }
  var liveMap;
  function afterMap() {
    var el = $("#edmap"); if (!el || !window.L) return;
    if (liveMap) { liveMap.remove(); liveMap = null; }
    var g = D.store.geo, map = L.map(el, { zoomControl: true, attributionControl: true }).setView([g.lat, g.lng], 17);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
    var pin = L.marker([g.lat, g.lng], { draggable: true, icon: L.divIcon({ className: "", html: '<div class="pin"></div>', iconSize: [22, 22], iconAnchor: [11, 22] }) }).addTo(map);
    pin.on("dragend", function () { var ll = pin.getLatLng(); $("#lat").value = ll.lat.toFixed(5); $("#lng").value = ll.lng.toFixed(5); });
    liveMap = map;
  }
  function saveMap(form) {
    var g = D.store.geo, fd = new FormData(form);
    g.lat = Number(fd.get("lat")) || g.lat; g.lng = Number(fd.get("lng")) || g.lng; g.confirmed = true;
    addLog("地図の位置を保存（店で確認済みに）"); toast("地図の位置を保存しました"); render();
  }

  /* ---------- 画面: 料金・メニュー ---------- */
  function viewMenu() {
    return crumb([{ t: "ホーム", href: "#/" }, { t: "料金・メニュー" }]) + pgHd("料金・メニュー", "店舗ページの「料金」に出ます。通貨は THB。") +
      '<form id="f-menu"><section class="panel menu"><h2>' + ic("yen") + 'メニュー <span class="hint">上から順に出ます</span></h2>' +
      "<table><tr><th>メニュー</th><th>料金（THB）</th><th>補足</th><th></th></tr>" + D.menu.map(function (m, i) {
        return "<tr><td>" + text("m-name-" + i, m.name) + '</td><td class="num">' + text("m-price-" + i, m.price, "未入力", { type: "number" }) + "</td><td>" + text("m-note-" + i, m.note, "例: 肩下は +300") + '</td><td class="act"><button class="btn icon danger" type="button" data-act="mdel" data-i="' + i + '" aria-label="削除">' + ic("trash") + "</button></td></tr>";
      }).join("") + "</table>" +
      '<button class="btn sm" type="button" data-act="madd" style="margin-top:10px">' + ic("plus") + "行を追加</button></section>" + savebar("料金が空の行は公開側に出ません") + "</form>" + mockNote();
  }
  function saveMenu(form) {
    var fd = new FormData(form);
    D.menu = D.menu.map(function (m, i) { return { name: (fd.get("m-name-" + i) || "").trim(), price: (fd.get("m-price-" + i) || "").trim(), note: (fd.get("m-note-" + i) || "").trim() }; }).filter(function (m) { return m.name; });
    addLog("料金・メニューを保存"); toast("料金・メニューを保存しました"); render();
  }

  /* ---------- 画面: スタッフ一覧 ---------- */
  function viewStaff() {
    return crumb([{ t: "ホーム", href: "#/" }, { t: "スタッフ" }]) + pgHd("スタッフ", "スタイリスト一覧・スタイリストページ・店舗ページの「スタッフ」に出ます。上から順に出ます。",
        '<button class="btn pri" type="button" data-act="padd">' + ic("plus") + "スタッフを追加</button>") +
      '<section class="panel"><ul class="list">' + D.staff.map(function (p, i) {
        var miss = [];
        if (p.careerYears == null) miss.push("美容師歴");
        if (!p.oneLiner) miss.push("一言");
        if (!p.photo) miss.push("顔写真");
        var wn = D.works.filter(function (w) { return w.stylistId === p.id; }).length;
        return '<li><a class="face" href="#/staff/' + p.id + '">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="" style="object-position:' + esc(p.facePos) + '">' : "") + "</a>" +
          '<a class="li-b" href="#/staff/' + p.id + '"><b>' + esc(p.name) + ' <span class="tag ' + (p.listed ? "ok" : "off") + '">' + (p.listed ? "公開" : "非公開") + "</span>" + (miss.length ? ' <span class="tag warn">' + ic("warn") + esc(miss.join("・")) + " 未入力</span>" : "") + "</b><small>" + esc(p.role) + " ／ " + esc(p.languages.join("・")) + " ／ 作品 " + wn + " 件</small></a>" +
          '<span class="li-a"><span class="order">' +
          '<button class="btn icon" type="button" data-act="pup" data-i="' + i + '" aria-label="上へ"' + (i === 0 ? " disabled" : "") + ">" + ic("up") + "</button>" +
          '<button class="btn icon" type="button" data-act="pdown" data-i="' + i + '" aria-label="下へ"' + (i === D.staff.length - 1 ? " disabled" : "") + ">" + ic("down") + "</button></span>" +
          '<a class="btn sm" href="#/staff/' + p.id + '">編集</a></span></li>';
      }).join("") + "</ul></section>" + mockNote();
  }

  /* ---------- 画面: スタッフ編集 ---------- */
  function viewStaffEdit(id) {
    var p = staffBy(id); if (!p) return notFound();
    var ws = D.works.filter(function (w) { return w.stylistId === p.id; });
    return crumb([{ t: "ホーム", href: "#/" }, { t: "スタッフ", href: "#/staff" }, { t: p.name }]) +
      pgHd(p.name, '<span class="tag ' + (p.listed ? "ok" : "off") + '">' + (p.listed ? "公開" : "非公開") + "</span>", '<a class="btn" href="' + SITE + "#/stylist/" + p.id + '" target="_blank" rel="noopener">' + ic("ext") + "ページを見る</a>") +
      '<form id="f-staff" data-id="' + esc(p.id) + '">' +
      '<section class="panel"><h2>' + ic("person") + "基本</h2>" +
      '<div class="facepos" style="margin-bottom:12px"><span class="face lg">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="" style="object-position:' + esc(p.facePos) + '">' : "") + "</span>" +
      '<span><button class="btn sm" type="button" data-act="pick" data-k="face">' + ic("image") + '顔写真を差し替え</button><label class="f" style="margin:8px 0 0"><span class="l">丸い枠に入れる位置</span><select class="in short" name="facePos">' +
      [["center top", "上寄せ（顔が上にある写真）"], ["center", "中央"], ["center bottom", "下寄せ"]].map(function (o) { return '<option value="' + o[0] + '"' + (p.facePos === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label></span></div>" +
      '<div class="grid2">' +
      field("名前", text("name", p.name), { req: true, where: "一覧・ページ・作品" }) +
      field("役職", text("role", p.role, "例: HAIR STYLIST"), { where: "ページ" }) +
      "</div>" +
      field("一言（この人の特徴）", text("oneLiner", p.oneLiner, "例: Hideのご希望をうかがってから一緒に考えます", { max: 40 }) + '<span class="cnt"><span data-cnt="oneLiner">' + p.oneLiner.length + "</span>／40</span>", { req: true, where: "スタイリスト一覧" }) +
      '<div class="grid2">' +
      field("美容師歴（年）", text("careerYears", p.careerYears == null ? "" : p.careerYears, "未入力だと「準備中」", { type: "number", cls: "short" }), { where: "ページ" }) +
      field("Instagram", text("instagram", p.instagram, "https://www.instagram.com/…"), { where: "ページ" }) +
      "</div></section>" +
      '<section class="panel"><h2>' + ic("lang") + "話せる言葉と得意</h2>" +
      field("話せる言葉", chips("languages", BP.languages, p.languages), { req: true, where: "一覧の右上・ページ・絞り込み" }) +
      field("得意なこと", chips("skills", BP.skills, p.skills), { where: "絞り込み", note: "サイト全体で同じ語彙。絞り込みに使います" }) +
      field("得意のタグ（自由入力・読点で区切る）", text("tags", p.tags.join("、"), "例: 顔まわりカット、透明感カラー"), { where: "一覧・ページのタグ" }) +
      "</section>" +
      '<section class="panel"><h2>' + ic("chat") + "予約</h2>" +
      field("この人を指名する予約先（LINE URL）", text("line", p.line, "空なら店の予約先（" + D.store.line + "）"), { where: "ページの予約ボタン" }) +
      "</section>" +
      '<section class="panel"><h2>' + ic("image") + '作品 <span class="hint">' + ws.length + ' 件 ／ <a href="#/works">作品の画面で担当を変える</a></span></h2>' +
      (ws.length ? '<div class="wgrid">' + ws.map(function (w) { return '<div class="wk"><div class="ph"><img src="' + esc(w.img) + '" alt="">' + (w.cover ? '<span class="tag ok">表紙に使える</span>' : "") + "</div></div>"; }).join("") + "</div>" : '<p class="muted">まだありません。</p>') +
      "</section>" +
      '<section class="panel"><h2>' + ic("eye") + "公開</h2>" + sw("listed", p.listed, "この人をサイトに出す") +
      '<div class="row" style="margin-top:12px"><button class="btn danger sm" type="button" data-act="pdel" data-id="' + esc(p.id) + '">' + ic("trash") + "このスタッフを削除</button></div></section>" +
      savebar() + "</form>" + mockNote();
  }
  function saveStaff(form) {
    var p = staffBy(form.getAttribute("data-id")), fd = new FormData(form);
    ["name", "role", "oneLiner", "instagram", "line", "facePos"].forEach(function (k) { p[k] = (fd.get(k) || "").trim(); });
    var cy = (fd.get("careerYears") || "").trim(); p.careerYears = cy === "" ? null : Number(cy);
    p.languages = fd.getAll("languages"); p.skills = fd.getAll("skills");
    p.tags = (fd.get("tags") || "").split(/[、,]/).map(function (x) { return x.trim(); }).filter(Boolean);
    p.listed = !!fd.get("listed");
    addLog("スタッフ「" + p.name + "」を保存"); toast(p.name + " を保存しました"); render();
  }

  /* ---------- 画面: 作品 ---------- */
  function viewWorks() {
    return crumb([{ t: "ホーム", href: "#/" }, { t: "作品" }]) + pgHd("作品", "作品一覧・トップの新着・担当の人のページに出ます。「表紙に使える」を付けた作品はトップの大きな写真の候補になります。",
        '<button class="btn pri" type="button" data-act="wadd">' + ic("plus") + "作品を追加</button>") +
      '<form id="f-works"><div class="wgrid">' + D.works.map(function (w, i) {
        return '<div class="wk"><div class="ph"><img src="' + esc(w.img) + '" alt="">' + (w.cover ? '<span class="tag ok">表紙</span>' : "") + "</div>" +
          '<div class="wb">' + text("w-title-" + i, w.title, "題（任意）") +
          '<select class="in" name="w-st-' + i + '"><option value="">担当: 店の作品</option>' + D.staff.map(function (p) { return '<option value="' + esc(p.id) + '"' + (w.stylistId === p.id ? " selected" : "") + ">担当: " + esc(p.name) + "</option>"; }).join("") + "</select>" +
          text("w-src-" + i, w.source, "出どころ（Instagram の投稿 URL など）") +
          text("w-date-" + i, w.date, "", { type: "date" }) +
          '<div class="row">' + sw("w-cover-" + i, w.cover, "表紙に使える") + '<button class="btn icon danger" type="button" data-act="wdel" data-i="' + i + '" aria-label="削除" style="margin-left:auto">' + ic("trash") + "</button></div>" +
          "</div></div>";
      }).join("") + "</div>" + savebar() + "</form>" + mockNote();
  }
  function saveWorks(form) {
    var fd = new FormData(form);
    D.works.forEach(function (w, i) {
      w.title = (fd.get("w-title-" + i) || "").trim(); w.stylistId = fd.get("w-st-" + i) || ""; w.source = (fd.get("w-src-" + i) || "").trim();
      w.date = fd.get("w-date-" + i) || ""; w.cover = !!fd.get("w-cover-" + i);
    });
    addLog("作品 " + D.works.length + " 件を保存"); toast("作品を保存しました"); render();
  }

  /* ---------- 画面: 掲載項目の対応表 ---------- */
  function viewFields() {
    var rows = [
      ["トップ", [["表紙の大きな写真（案 A）", "表紙に使える作品・店名", "#/works", "作品"], ["人で探す・店で探す", "人数・店数（自動）", "", "—"], ["スタイリストの帯", "顔写真・名前・店名", "#/staff", "スタッフ"], ["地図から探す", "ピンの位置", "#/store/map", "地図の位置"], ["店舗の雰囲気から探す", "店の雰囲気（8 つから 1 つ）", "#/store", "店舗情報"], ["新着の作品", "作品の写真", "#/works", "作品"]]],
      ["スタイリスト一覧", [["丸い顔写真", "顔写真と枠内の位置", "#/staff", "スタッフ"], ["名前・右上の言葉", "名前・話せる言葉", "#/staff", "スタッフ"], ["店名と駅", "店名・最寄駅（店の設定）", "#/store", "店舗情報"], ["一言", "一言（40 字）", "#/staff", "スタッフ"], ["得意タグ", "得意のタグ", "#/staff", "スタッフ"], ["絞り込み（得意・言葉・駅）", "得意なこと・話せる言葉・最寄駅", "#/staff", "スタッフ"]]],
      ["スタイリストページ", [["名前・役職・美容師歴", "同左", "#/staff", "スタッフ"], ["作品（Instagram の印）", "作品と出どころ", "#/works", "作品"], ["予約ボタン", "指名の予約先（空なら店の予約先）", "#/staff", "スタッフ"], ["店の情報", "店名・駅・住所", "#/store", "店舗情報"]]],
      ["店舗一覧・地図", [["店の写真", "店内・外観の 1 枚", "#/store/photos", "店の写真"], ["店名・一言", "店名・一言（40 字）", "#/store", "店舗情報"], ["駅・徒歩", "最寄駅・徒歩分", "#/store", "店舗情報"], ["得意タグ", "店の得意なこと", "#/store", "店舗情報"], ["地図のピン", "ピンの位置", "#/store/map", "地図の位置"]]],
      ["店舗ページ", [["大きな写真・ギャラリー", "店舗ページの写真・ギャラリー", "#/store/photos", "店の写真"], ["紹介文・雰囲気", "紹介文・店の雰囲気", "#/store", "店舗情報"], ["営業時間・定休日・住所・電話", "同左", "#/store", "店舗情報"], ["料金", "料金・メニュー", "#/store/menu", "料金・メニュー"], ["スタッフ", "公開中のスタッフ（並び順）", "#/staff", "スタッフ"], ["予約・Instagram", "LINE URL・Instagram", "#/store", "店舗情報"], ["小さな地図", "ピンの位置", "#/store/map", "地図の位置"]]],
      ["サイト全体", [["出す／出さない", "店の公開・スタッフの公開", "#/store", "店舗情報"], ["特集ページへの振り分け", "店の雰囲気", "#/store", "店舗情報"]]]
    ];
    return crumb([{ t: "ホーム", href: "#/" }, { t: "掲載項目の対応表" }]) + pgHd("掲載項目の対応表", "公開側のどこに何が出て、この管理画面のどこで直すかの一覧。") +
      '<section class="panel fields"><table><tr><th>公開側の場所</th><th>出る情報</th><th>管理する画面</th></tr>' +
      rows.map(function (g) { return '<tr class="grp"><td colspan="3">' + esc(g[0]) + "</td></tr>" + g[1].map(function (r) { return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td><td>" + (r[2] ? '<a href="' + r[2] + '">' + esc(r[3]) + "</a>" : esc(r[3])) + "</td></tr>"; }).join(""); }).join("") +
      "</table></section>" +
      '<section class="panel"><h2>' + ic("article") + "この画面で持たない情報（運営側が管理）</h2><ul style=\"margin:0;padding-left:18px;font-size:13px\"><li>8 つの雰囲気の特集文（見出し・本文・はじめての人へ）</li><li>駅と路線の一覧、得意なことの語彙、言葉の一覧</li><li>サイト名・ロゴ・お問い合わせ先</li><li>どの店を載せるか（掲載店一覧）</li></ul></section>" + mockNote();
  }

  /* ---------- 画面: アカウント ---------- */
  function viewAccount() {
    var a = D.account;
    return crumb([{ t: "ホーム", href: "#/" }, { t: "アカウント" }]) + pgHd("アカウント", "この管理画面に入る人の設定。") +
      '<form id="f-account"><section class="panel"><h2>' + ic("gear") + "ログイン</h2>" +
      '<div class="grid2">' + field("ログイン ID", text("loginId", a.loginId)) + field("通知先メール", text("mail", a.mail, "name@example.com", { type: "email" }), { note: "お問い合わせや運営からの連絡を受け取ります" }) + "</div>" +
      '<div class="grid2">' + field("新しいパスワード", text("pw1", "", "変えるときだけ", { type: "password" })) + field("新しいパスワード（確認）", text("pw2", "", "", { type: "password" })) + "</div>" +
      sw("notify", a.notify, "サイトに関する運営からのお知らせを受け取る") +
      "</section>" + savebar() + "</form>" +
      '<section class="panel"><h2>' + ic("person") + "この店を触れる人</h2><ul class=\"list\"><li><span class=\"li-b\"><b>bell（店の代表）</b><small>すべての画面</small></span><span class=\"tag ok\">あなた</span></li><li><span class=\"li-b\"><b>運営（Bangkok Japanese Beauty）</b><small>すべての店を見られます。掲載の可否と特集文を管理</small></span></li></ul><p class=\"note muted\" style=\"font-size:12px;margin-top:8px\">スタッフ本人に自分のページだけ直してもらう権限は、本番で要るか要らないかを決める項目です。</p></section>" + mockNote();
  }
  function saveAccount(form) {
    var fd = new FormData(form); D.account.loginId = (fd.get("loginId") || "").trim(); D.account.mail = (fd.get("mail") || "").trim(); D.account.notify = !!fd.get("notify");
    if ((fd.get("pw1") || "") !== (fd.get("pw2") || "")) { toast("パスワードが一致しません"); return; }
    addLog("アカウントを保存"); toast("アカウントを保存しました");
  }

  /* ---------- 画面: ログイン ---------- */
  function viewLogin() {
    return '<div class="login"><p class="logo-l">Bangkok Japanese Beauty <span class="tag">店舗の管理</span></p>' +
      '<form id="f-login" class="panel">' + field("ログイン ID", text("loginId", "bell")) + field("パスワード", text("pw", "", "", { type: "password" })) +
      '<button class="btn pri" type="submit">ログイン</button><p class="note muted" style="font-size:12px;margin-top:10px;text-align:center">パスワードを忘れたときは運営に連絡</p></form>' +
      '<p class="mocknote">モック: 何を入れても入れます。</p></div>';
  }
  function notFound() { return pgHd("ページが見つかりません") + '<a class="btn" href="#/">ホームへ</a>'; }

  /* ---------- メニュー ---------- */
  var NAV = [
    { h: "#/", t: "ホーム", i: "dash", m: function (r) { return r === ""; } },
    { sep: "店舗" },
    { h: "#/store", t: "店舗情報", i: "store", m: function (r) { return r === "store"; } },
    { h: "#/store/photos", t: "店の写真", i: "image", m: function (r) { return r === "store/photos"; } },
    { h: "#/store/map", t: "地図の位置", i: "pin", m: function (r) { return r === "store/map"; } },
    { h: "#/store/menu", t: "料金・メニュー", i: "yen", m: function (r) { return r === "store/menu"; } },
    { sep: "人と作品" },
    { h: "#/staff", t: "スタッフ", i: "person", m: function (r) { return r === "staff" || r.indexOf("staff/") === 0; } },
    { h: "#/works", t: "作品", i: "image", m: function (r) { return r === "works"; } },
    { sep: "その他" },
    { h: "#/fields", t: "掲載項目の対応表", i: "list", m: function (r) { return r === "fields"; } },
    { h: "#/account", t: "アカウント", i: "gear", m: function (r) { return r === "account"; } }
  ];
  function renderNav(route) {
    var t = todos().length;
    $("#side").innerHTML = NAV.map(function (n) {
      if (n.sep) return '<span class="sep">' + esc(n.sep) + "</span>";
      return '<a href="' + n.h + '" class="' + (n.m(route) ? "on" : "") + '">' + ic(n.i) + esc(n.t) + (n.h === "#/" && t ? '<span class="badge">' + t + "</span>" : "") + "</a>";
    }).join("");
    $("#hd-shop").textContent = D.store.name;
  }

  /* ---------- 描画 ---------- */
  function render() {
    var route = (location.hash || "#/").replace(/^#\//, ""), html, after = null;
    var p = route.split("/");
    if (route === "login") { html = viewLogin(); document.body.classList.add("is-login"); }
    else {
      document.body.classList.remove("is-login");
      switch (p[0]) {
        case "": html = viewDash(); break;
        case "store": html = p[1] === "photos" ? viewPhotos() : p[1] === "map" ? viewMap() : p[1] === "menu" ? viewMenu() : viewStore(); if (p[1] === "map") after = afterMap; break;
        case "staff": html = p[1] ? viewStaffEdit(p[1]) : viewStaff(); break;
        case "works": html = viewWorks(); break;
        case "fields": html = viewFields(); break;
        case "account": html = viewAccount(); break;
        default: html = notFound();
      }
    }
    if (liveMap && !after) { liveMap.remove(); liveMap = null; }
    $("#app").innerHTML = html;
    $("#side").style.display = route === "login" ? "none" : "";
    $(".hd").style.display = route === "login" ? "none" : "";
    renderNav(route);
    if (after) after();
    window.scrollTo(0, 0);
  }

  /* ---------- 操作 ---------- */
  document.addEventListener("submit", function (e) {
    var f = e.target; e.preventDefault();
    if (f.id === "f-store") saveStore(f);
    else if (f.id === "f-map") saveMap(f);
    else if (f.id === "f-menu") saveMenu(f);
    else if (f.id === "f-staff") saveStaff(f);
    else if (f.id === "f-works") saveWorks(f);
    else if (f.id === "f-account") saveAccount(f);
    else if (f.id === "f-login") { location.hash = "#/"; toast("ログインしました"); }
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var act = b.getAttribute("data-act"), i = Number(b.getAttribute("data-i")), g = D.store.photos.gallery;
    function swap(arr, a, c) { var t = arr[a]; arr[a] = arr[c]; arr[c] = t; }
    switch (act) {
      case "pick": toast("モック: 本番ではここで写真を選びます"); break;
      case "gadd": toast("モック: 本番ではここで写真を追加します"); break;
      case "gup": swap(g, i, i - 1); addLog("ギャラリーの順番を変更"); render(); break;
      case "gdown": swap(g, i, i + 1); addLog("ギャラリーの順番を変更"); render(); break;
      case "gdel": g.splice(i, 1); addLog("ギャラリーの写真を 1 枚削除"); toast("削除しました"); render(); break;
      case "geocode": toast("モック: 本番では住所から位置を探し直します"); break;
      case "madd": D.menu.push({ name: "", price: "", note: "" }); render(); break;
      case "mdel": D.menu.splice(i, 1); render(); break;
      case "pup": swap(D.staff, i, i - 1); addLog("スタッフの並び順を変更"); render(); break;
      case "pdown": swap(D.staff, i, i + 1); addLog("スタッフの並び順を変更"); render(); break;
      case "padd": {
        var n = D.staff.length + 1, id = SLUG + "-new" + n;
        D.staff.push({ id: id, name: "新しいスタッフ " + n, role: "", photo: null, facePos: "center", oneLiner: "", tags: [], languages: ["日本語"], skills: [], careerYears: null, instagram: "", line: "", listed: false });
        addLog("スタッフを追加（非公開）"); location.hash = "#/staff/" + id; break;
      }
      case "pdel": {
        var pid = b.getAttribute("data-id"), pp = staffBy(pid);
        D.staff = D.staff.filter(function (x) { return x.id !== pid; });
        D.works.forEach(function (w) { if (w.stylistId === pid) w.stylistId = ""; });
        addLog("スタッフ「" + pp.name + "」を削除（作品は店の作品に）"); toast("削除しました"); location.hash = "#/staff"; break;
      }
      case "wadd": D.works.unshift({ id: "w-new-" + Date.now(), title: "", img: D.store.photos.gallery[0] || "", source: "", tags: [], stylistId: "", cover: false, date: "" }); addLog("作品を追加（写真は仮）"); toast("モック: 本番ではここで写真を選びます"); render(); break;
      case "wdel": D.works.splice(i, 1); addLog("作品を 1 件削除"); toast("削除しました"); render(); break;
    }
  });
  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.matches(".chk input")) t.closest(".chk").classList.toggle("on", t.checked);
    if (t.matches(".rc input")) { $$(".rc").forEach(function (x) { x.classList.remove("on"); }); t.closest(".rc").classList.add("on"); }
  });
  document.addEventListener("input", function (e) {
    var t = e.target, c = t.name && $('[data-cnt="' + t.name + '"]'); if (c) c.textContent = t.value.length;
  });
  window.addEventListener("hashchange", render);
  render();
})();
