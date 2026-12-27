/* J-BEAUTY HUB 完成版モック（第 3 段階: ホーム P4「写真の上のパネル」、H1 の雰囲気）
   データは ../_shared/jbh-data.json の 1 か所だけ。画面はここで描く。
   経路: #/ メイン（?tab=map|worry|ask|brands）・#/brand/<id>（?tab=items|ask|sample|store）・#/product/<id>
         #/cat ・#/cat/<id> ・#/map?z=<棚> ・#/worry/<id>?i=<n> ・#/join/<brand>/<1〜5> ・#/report
   QR の模擬: ?brand=<id> で開くとメーカーのページへ（読み取りを 1 回数える）
   相談: askAI（台本。本物の Claude に替えるときはこの関数だけ）→ cleanText と rankIds（決まり 1〜5）→ 画面 */
(function () {
  "use strict";
  var app = document.getElementById("app"), topEl = document.getElementById("top"), ov = document.getElementById("ov");
  var D, brandBy = {}, productBy = {}, catBy = {}, tableOrder = {};
  /* 言語の一覧。繁体字を足すときは LANGS・LABEL・HTML_LANG・PREFIX に zht を足す（判断 H 待ち。T-1698） */
  var LANGS = ["th", "en", "ja", "zh"], LABEL = { th: "ไทย", en: "EN", ja: "日本語", zh: "中文" };
  var HTML_LANG = { zh: "zh-Hans" };
  var PREFIX = [["th", "th"], ["ja", "ja"], ["zh", "zh"]];
  var lang = (function () {
    var s = null; try { s = new URLSearchParams(location.search).get("lang"); } catch (e) {}
    if (LANGS.indexOf(s) >= 0) { try { localStorage.setItem("jbh-lang", s); } catch (e) {} return s; }
    try { s = localStorage.getItem("jbh-lang"); } catch (e) {}
    if (LANGS.indexOf(s) >= 0) return s;
    var n = (navigator.language || "en").toLowerCase();
    for (var i = 0; i < PREFIX.length; i++) if (n.indexOf(PREFIX[i][0]) === 0) return PREFIX[i][1];
    return "en";
  })();
  var X = {
    ja: { posNoteS: "位置は仮です。棚割りが届いたら差し替えます", stockL: "在庫・タワー", legTable: "テーブルと椅子", legShelf: "棚（数字は面）", legHere: "いま見ている商品", wallCap: "棚 {z} を正面から", faceCap: "{f} 番の面を正面から", topCap: "棚 {z} を上から", lvRow: "{l} 段目", pillL: "上から {l} 段目", pillF: "{f} 番の面", vacant: "空き", posFull: "棚 {z}・{f} 番の面・上から {l} 段目", posWall: "棚 {z}・上から {l} 段目", posS: "{z}-{f}・上から{l}段", posWallS: "{z}・上から{l}段", fvT: "棚 {z} を正面から（面ごと）", fvNote: "面 1〜8 を開いて横に並べた図です（1・5 は端の棚）。段は上から数えます。段の数は仮（ゴンドラ 4 段・壁棚 5 段）、商品の位置も仮で、棚割りが届いたら差し替えます", fvWallNote: "壁棚を正面から見た図です。段は上から数えます。段の数（5 段）と商品の位置は仮です", lvl: "段", face: "面", here2: "この段にあります", sampleAns: "いまは見本の答えです", ccT: "色の変化の見本", cautionT: "気をつけること", igTopT: "Instagram でこの商品の投稿を見る", igTopS: "インフルエンサーや使った人の投稿・話題", igTagT: "Instagram で投稿を見る", igBrandT: "ブランドの Instagram", lineMock: "LINE の画面のイメージ（モック）", qNone: "特になし", featTbd: "特徴は準備中", aboutT: "このブランドについて", aboutTbd: "紹介文は準備中です。", toc: "このページの中", buyT: "買う・フォロー・LINE", buyBoothT: "ブースで買う", buyBoothS: "{z} で販売中（会期中）", webT: "公式サイト", webS: "{d}（会期後はタイで買える店に差し替え）", igT: "Instagram", lineT: "LINE で聞く", lineS: "J-BEAUTY HUB の LINE に移動（仮の画面）", tbd: "準備中", seeBrand: "メーカーのページを見る", howtoS: "使い方", nItems: "{n} 点", welcome: "ようこそ", welcomeS: "出展ブランドの商品の説明と、棚の場所が見られます", cta: "まずは会場の配置図を見る", areaH: "区画 A〜F", shelfH: "棚 G〜L", aisle: "通路", entry: "入口（通路側・仮）", quick: "すぐ使う", mapT: "会場の地図", mapS: "棚・区画を押すと、そこにあるブランドが出ます", worryT: "悩みから探す", brandsT: "ブランド", catT: "カテゴリー", onMap: "地図で見る", here: "ここにあるブランド", none: "まだ割り当てがありません", sampleT: "サンプルを 1 つ差し上げます", sampleS: "LINE で 3 つの質問に答えると、受付で引き換えられます", homeTabs: ["地図", "悩み", "相談", "ブランド"], brandTabs: ["商品", "相談", "サンプル", "お店"], storeT: "買える場所とフォロー", web: "公式サイト", noOwn: "{brand} の商品には合うものがありませんでした。ほかのブランドから 1 点出します。", j1steps: ["LINE で J-BEAUTY HUB を友だちに追加", "3 つの質問に答える（30 秒）", "受付で番号を見せて受け取る"], j1btn: "はじめる", photos: "写真", allBrands: "すべてのブランド", openShelf: "棚の場所", reportT: "メーカーへの報告" },
    en: { posNoteS: "Positions are tentative until the planogram arrives", stockL: "Tower stock", legTable: "Table and chairs", legShelf: "Shelf (numbers = sides)", legHere: "This product", wallCap: "Shelf {z} from the front", faceCap: "Side {f} from the front", topCap: "Shelf {z} from above", lvRow: "Level {l}", pillL: "Level {l} from top", pillF: "Side {f}", vacant: "Vacant", posFull: "Shelf {z} · side {f} · level {l} from top", posWall: "Shelf {z} · level {l} from top", posS: "{z}-{f} · top {l}", posWallS: "{z} · top {l}", fvT: "Shelf {z}, all sides from the front", fvNote: "Sides 1–8 unfolded side by side (1 and 5 are the end caps). Levels count from the top. The number of levels (4 on gondolas, 5 on wall shelves) and product positions are tentative until the planogram arrives", fvWallNote: "Wall shelf seen from the front. Levels count from the top. The 5 levels and product positions are tentative", lvl: "Lv", face: "Side", here2: "On this level", sampleAns: "This is a sample answer for now", ccT: "Color change example", cautionT: "Please note", igTopT: "See this product on Instagram", igTopS: "Posts by influencers and users", igTagT: "See posts on Instagram", igBrandT: "Brand on Instagram", lineMock: "Image of the LINE screen (mock)", qNone: "None", featTbd: "Features coming soon", aboutT: "About the brand", aboutTbd: "Full introduction coming soon.", toc: "On this page", buyT: "Buy · Follow · LINE", buyBoothT: "Buy at the booth", buyBoothS: "On sale at {z} (during the fair)", webT: "Official site", webS: "{d} (after the fair: shops in Thailand)", igT: "Instagram", lineT: "Ask on LINE", lineS: "Opens the J-BEAUTY HUB LINE (mock screen)", tbd: "Coming soon", seeBrand: "See the brand page", howtoS: "How to use", nItems: "{n} items", welcome: "Welcome", welcomeS: "See product details and shelf locations for every brand here", cta: "See the booth map first", areaH: "Areas A–F", shelfH: "Shelves G–L", aisle: "Aisle", entry: "Entrance (aisle side, tentative)", quick: "Quick", mapT: "Booth map", mapS: "Tap a shelf or area to see its brands", worryT: "Find by concern", brandsT: "Brands", catT: "Categories", onMap: "Show on map", here: "Brands here", none: "Nothing assigned yet", sampleT: "Get one free sample", sampleS: "Answer 3 questions on LINE and pick it up at the desk", homeTabs: ["Map", "Concern", "Ask", "Brands"], brandTabs: ["Items", "Ask", "Sample", "Store"], storeT: "Where to buy & follow", web: "Official site", noOwn: "No {brand} product fits this. Here is one item from another brand.", j1steps: ["Add J-BEAUTY HUB as a friend on LINE", "Answer 3 questions (30 sec)", "Show your number at the desk"], j1btn: "Start", photos: "Photos", allBrands: "All brands", openShelf: "Shelf location", reportT: "Report for brands" },
    th: { posNoteS: "ตำแหน่งเป็นค่าชั่วคราว จะเปลี่ยนเมื่อได้ผังชั้นวางจริง", stockL: "ห้องสต็อก", legTable: "โต๊ะและเก้าอี้", legShelf: "ชั้นวาง (ตัวเลขคือด้าน)", legHere: "สินค้าที่กำลังดู", wallCap: "ชั้นวาง {z} มองจากด้านหน้า", faceCap: "ด้าน {f} มองจากด้านหน้า", topCap: "ชั้นวาง {z} มองจากด้านบน", lvRow: "ชั้นที่ {l}", pillL: "ชั้นที่ {l} จากบน", pillF: "ด้าน {f}", vacant: "ว่าง", posFull: "ชั้นวาง {z} · ด้าน {f} · ชั้นที่ {l} จากบน", posWall: "ชั้นวาง {z} · ชั้นที่ {l} จากบน", posS: "{z}-{f} · บน {l}", posWallS: "{z} · บน {l}", fvT: "ชั้นวาง {z} ทุกด้านจากด้านหน้า", fvNote: "ภาพกางด้าน 1–8 เรียงกัน (1 และ 5 คือหัวชั้น) นับชั้นจากด้านบน จำนวนชั้น (กอนโดลา 4 ชั้น ชั้นติดผนัง 5 ชั้น) และตำแหน่งสินค้าเป็นค่าชั่วคราว", fvWallNote: "ชั้นติดผนังมองจากด้านหน้า นับชั้นจากด้านบน จำนวนชั้น (5) และตำแหน่งสินค้าเป็นค่าชั่วคราว", lvl: "ชั้น", face: "ด้าน", here2: "อยู่ชั้นนี้", sampleAns: "ตอนนี้เป็นคำตอบตัวอย่าง", ccT: "ตัวอย่างการเปลี่ยนสี", cautionT: "ข้อควรระวัง", igTopT: "ดูโพสต์สินค้านี้บน Instagram", igTopS: "โพสต์จากอินฟลูเอนเซอร์และผู้ใช้จริง", igTagT: "ดูโพสต์บน Instagram", igBrandT: "Instagram ของแบรนด์", lineMock: "ภาพจำลองหน้าจอ LINE (ม็อก)", qNone: "ไม่มี", featTbd: "รายละเอียดจุดเด่นกำลังจัดเตรียม", aboutT: "เกี่ยวกับแบรนด์", aboutTbd: "คำแนะนำแบรนด์กำลังจัดเตรียม", toc: "ในหน้านี้", buyT: "ซื้อ · ติดตาม · LINE", buyBoothT: "ซื้อที่บูธ", buyBoothS: "วางขายที่ {z} (ช่วงงาน)", webT: "เว็บไซต์ทางการ", webS: "{d} (หลังงาน: ร้านในไทย)", igT: "Instagram", lineT: "ถามทาง LINE", lineS: "ไปที่ LINE ของ J-BEAUTY HUB (หน้าจอจำลอง)", tbd: "กำลังเตรียม", seeBrand: "ดูหน้าแบรนด์", howtoS: "วิธีใช้", nItems: "{n} ชิ้น", welcome: "ยินดีต้อนรับ", welcomeS: "ดูรายละเอียดสินค้าและตำแหน่งชั้นวางของทุกแบรนด์ได้ที่นี่", cta: "ดูแผนผังบูธก่อน", areaH: "โซน A–F", shelfH: "ชั้นวาง G–L", aisle: "ทางเดิน", entry: "ทางเข้า (ฝั่งทางเดิน ชั่วคราว)", quick: "ใช้งานด่วน", mapT: "แผนผังบูธ", mapS: "แตะชั้นวางหรือโซนเพื่อดูแบรนด์", worryT: "ค้นหาตามปัญหา", brandsT: "แบรนด์", catT: "หมวดหมู่", onMap: "ดูบนแผนผัง", here: "แบรนด์ที่นี่", none: "ยังไม่มีแบรนด์", sampleT: "รับตัวอย่างฟรี 1 ชิ้น", sampleS: "ตอบ 3 คำถามใน LINE แล้วรับที่เคาน์เตอร์", homeTabs: ["แผนผัง", "ปัญหา", "ถาม", "แบรนด์"], brandTabs: ["สินค้า", "ถาม", "ตัวอย่าง", "ร้าน"], storeT: "ซื้อได้ที่ไหนและติดตาม", web: "เว็บไซต์ทางการ", noOwn: "ไม่มีสินค้าของ {brand} ที่เหมาะกับคำถามนี้ ขอแนะนำ 1 ชิ้นจากแบรนด์อื่น", j1steps: ["เพิ่ม J-BEAUTY HUB เป็นเพื่อนใน LINE", "ตอบ 3 คำถาม (30 วินาที)", "แสดงหมายเลขที่เคาน์เตอร์เพื่อรับ"], j1btn: "เริ่ม", photos: "รูปภาพ", allBrands: "แบรนด์ทั้งหมด", openShelf: "ตำแหน่งชั้นวาง", reportT: "รายงานสำหรับแบรนด์" },
    zh: { posNoteS: "位置为暂定，收到货架陈列图后替换", stockL: "库存塔", legTable: "桌椅", legShelf: "货架（数字为面）", legHere: "正在看的商品", wallCap: "从正面看货架 {z}", faceCap: "从正面看 {f} 号面", topCap: "从上方看货架 {z}", lvRow: "第 {l} 层", pillL: "从上数第 {l} 层", pillF: "{f} 号面", vacant: "空位", posFull: "货架 {z}・{f} 号面・从上数第 {l} 层", posWall: "货架 {z}・从上数第 {l} 层", posS: "{z}-{f}・上数{l}层", posWallS: "{z}・上数{l}层", fvT: "从正面看货架 {z} 的各面", fvNote: "把第 1〜8 面展开横排的图（1・5 为端架）。层从上往下数。层数（中岛货架 4 层、靠墙货架 5 层）和商品位置都是暂定", fvWallNote: "从正面看靠墙货架的图。层从上往下数。层数（5 层）和商品位置为暂定", lvl: "层", face: "面", here2: "在这一层", sampleAns: "目前是示例回答", ccT: "颜色变化示例", cautionT: "注意事项", igTopT: "在 Instagram 上看这款商品的帖子", igTopS: "网红和用户的帖子・话题", igTagT: "在 Instagram 上看帖子", igBrandT: "品牌的 Instagram", lineMock: "LINE 画面示意（样例）", qNone: "没有", featTbd: "特点准备中", aboutT: "关于这个品牌", aboutTbd: "品牌介绍准备中。", toc: "本页内容", buyT: "购买 · 关注 · LINE", buyBoothT: "在展位购买", buyBoothS: "在 {z} 销售（展会期间）", webT: "官方网站", webS: "{d}（展会结束后改为泰国可购买的店铺）", igT: "Instagram", lineT: "在 LINE 上咨询", lineS: "前往 J-BEAUTY HUB 的 LINE（示意画面）", tbd: "准备中", seeBrand: "查看品牌页面", howtoS: "使用方法", nItems: "{n} 件", welcome: "欢迎光临", welcomeS: "在这里可以查看各参展品牌的商品介绍和货架位置", cta: "先看展位平面图", areaH: "区域 A–F", shelfH: "货架 G–L", aisle: "通道", entry: "入口（通道一侧・暂定）", quick: "常用", mapT: "展位平面图", mapS: "点击货架或区域，查看那里的品牌", worryT: "按烦恼查找", brandsT: "品牌", catT: "类别", onMap: "在平面图上查看", here: "这里的品牌", none: "尚未分配品牌", sampleT: "送您一份小样", sampleS: "在 LINE 上回答 3 个问题，即可在前台领取", homeTabs: ["平面图", "烦恼", "咨询", "品牌"], brandTabs: ["商品", "咨询", "小样", "店铺"], storeT: "购买地点与关注", web: "官方网站", noOwn: "{brand} 没有适合这个问题的商品。为您推荐 1 件其他品牌的商品。", j1steps: ["在 LINE 上把 J-BEAUTY HUB 加为好友", "回答 3 个问题（30 秒）", "在前台出示号码领取"], j1btn: "开始", photos: "照片", allBrands: "全部品牌", openShelf: "货架位置", reportT: "给品牌的报告" }
  };
  /* ホームの表紙はハブ専用の絵。仮の絵（出展ブランドの写真 6 枚を暗く敷き詰めたモザイク: KOSÉ・CANMAKE・CEZANNE・Roland・HISTORIC・HONO）。ブースの写真が撮れたら差し替え */
  var HUB_COVER = "hub-mosaic";
  var HOME_SLIDES = ["dot", "kose", "canmake", "cezanne", "kinujo", "roland", "historic", "kamipita", "poho", "hono"];
  var HOME_TABS = [["map", "map"], ["worry", "sparkle"], ["ask", "chat"], ["brands", "grid"]];
  var BRAND_TABS = [["items", "grid"], ["ask", "chat"], ["sample", "bag"], ["store", "store"]];

  /* 画面の状態 */
  var cur = { name: "home", id: null }, tab = null, zone = "L", warea = "hair", witem = 0;
  var slideI = 0, slideN = 0, slideT = null, hold = false, mapOpen = null;
  var chats = {}, typing = null;

  /* ---------- 小道具 ---------- */
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ic(id, cls) { return '<svg class="ic' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function t(k) { return (D.ui[lang] && D.ui[lang][k]) || D.ui.ja[k] || k; }
  function x(k) { return X[lang][k]; }
  function au(k) { return D.ask.ui[lang][k] || D.ask.ui.ja[k]; }
  function L(o) { if (o == null) return ""; if (typeof o === "string" || Array.isArray(o)) return o; return o[lang] != null && o[lang] !== "" ? o[lang] : (o.ja || ""); }
  function jt(k) { return D.join.text[lang][k] || D.join.text.ja[k]; }
  /* 写真の版: 同じ名前で写真を差し替えたときに上げる（第 11 段階で dot. の写真を差し替えたので 58） */
  var IMGV = "58";
  function img(key) { return "../_shared/img/" + key + ".webp?v=" + IMGV; }
  /* 写真が無いとき（第 10 段階の dot. 新 3 品など）: ピクト＋名前（alt があれば）を出す */
  function photo(key, alt, pos) { return key ? '<img src="' + img(key) + '" alt="' + esc(alt || "") + '"' + (pos ? ' style="object-position:' + esc(pos) + '"' : "") + ' loading="lazy">' : '<span class="noimg">' + ic("store") + (alt ? '<small class="ni-n">' + esc(alt) + "</small>" : "") + "</span>"; }
  function catName(id) { var c = catBy[id]; return c ? (c[lang] || c.ja) : ""; }
  function zoneBy(z) { return D.booth.zones.filter(function (q) { return q.id === z; })[0]; }
  function zoneKind(z) { var k = zoneBy(z); return k ? k.kind : "area"; }
  function zoneText(zs) { return zs.map(function (z) { return (zoneKind(z) === "area" ? t("area") : t("shelf")) + " " + z; }).join("・"); }
  /* 第 16 段階: 商品の位置 pos {zone, face, level}（仮。booth._posNote）。棚なら「棚 L・3 面・2 段目」、壁棚は面を省く、区画は「区画 B」 */
  function posText(p, short) {
    var q = p.pos;
    if (!q || !q.zone) return zoneText(brandBy[p.brand].zones);
    if (zoneKind(q.zone) === "area" || !q.level) return zoneText([q.zone]);
    var w = zoneKind(q.zone) === "wall";
    return x(short ? (w ? "posWallS" : "posS") : (w ? "posWall" : "posFull")).replace("{z}", q.zone).replace("{f}", q.face).replace("{l}", q.level);
  }
  function posHref(p) {
    var q = p.pos;
    if (!q || !q.zone) return "#/map?z=" + brandBy[p.brand].zones.join(",");
    return "#/map?zone=" + q.zone + (q.level ? "&face=" + q.face + "&level=" + q.level : "");
  }
  /* 1 行に収まらないときは短い表記（L-3 · 2段）に替える。描画のあとに fitPos() */
  function posSpan(p) { return '<span class="posx" data-short="' + esc(posText(p, true)) + '">' + esc(posText(p)) + "</span>"; }
  function fitPos() {
    [].forEach.call(document.querySelectorAll(".posx:not(.s)"), function (el) {
      var c = el.parentNode; if (!c || !c.clientWidth) return;
      if (c.scrollWidth > c.clientWidth + 1) { el.textContent = el.getAttribute("data-short"); el.classList.add("s"); }
    });
  }
  function brandsAt(z) { return D.brands.filter(function (b) { return b.zones.indexOf(z) >= 0; }); }
  function brandsIn(cat) { return D.brands.filter(function (b) { return b.cats.indexOf(cat) >= 0; }); }
  function allProducts() { return Object.keys(productBy).map(function (k) { return productBy[k]; }); }
  function pad2(n) { return String(n).padStart(2, "0"); }
  function desc(p) { return L(p.short) || catName(p.cat); }

  /* 計測の模擬（localStorage） */
  function counts() { try { return JSON.parse(localStorage.getItem("jbh-count") || "{}"); } catch (e) { return {}; } }
  function count(k) { try { var s = counts(); s[k] = (s[k] || 0) + 1; localStorage.setItem("jbh-count", JSON.stringify(s)); } catch (e) {} }
  function unans() { try { return JSON.parse(localStorage.getItem("jbh-unans") || "[]"); } catch (e) { return []; } }
  function saveUnans(q, k) { try { var a = unans(); a.push({ q: q, s: k, at: new Date().toISOString() }); localStorage.setItem("jbh-unans", JSON.stringify(a.slice(-100))); } catch (e) {} }

  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove("on"); }, 2200);
  }

  /* ---------- 共通の部品 ---------- */
  function langBtns() {
    return '<div class="lang" role="group" aria-label="' + esc(t("langLabel")) + '">' + LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '" aria-pressed="' + (l === lang) + '"' + (l === lang ? ' class="on"' : "") + ">" + LABEL[l] + "</button>";
    }).join("") + "</div>";
  }
  function header(solid) { return '<header class="top' + (solid ? " solid" : "") + '"><a class="logo" href="#/">J-BEAUTY HUB</a>' + langBtns() + "</header>"; }
  function lbl(en, ja) { return '<div class="lbl">' + esc(en) + (ja && lang !== "en" ? " — " + esc(ja) : "") + "</div>"; }
  function back(href, label) { return '<a class="back" href="' + href + '">' + ic("back") + esc(label) + "</a>"; }
  function evLine() { return '<div class="ev">' + esc(L(D.event.name)) + "<br>" + esc(L(D.event.dates)) + " / " + esc(L(D.event.venue)) + "</div>"; }
  /* 全体の帯（地図・悩み・相談・ブランド）。ホーム以外の全ページで画面の一番下に固定。見た目はホームのタブ行と同じ */
  function gbar(on) {
    return '<nav class="gbar sh-tabs" style="--n:4" aria-label="menu">' + HOME_TABS.map(function (q, i) {
      return '<a href="#/?tab=' + q[0] + '"' + (on === q[0] ? ' class="on" aria-current="page"' : "") + ">" + ic(q[1]) + "<span>" + esc(x("homeTabs")[i]) + "</span></a>"; }).join("") + "</nav>";
  }
  function foot() { return '<footer class="foot">J-BEAUTY HUB<br>' + esc(L(D.event.name)) + " / " + esc(L(D.event.dates)) + " / " + esc(L(D.event.venue)) + '<br><a href="#/report">' + esc(x("reportT")) + "</a></footer>"; }
  /* 「サンプルを差し上げます」の部品はこれ 1 つ（表紙・相談タブ・商品・サンプルタブ・登録 ①）。v: "sm" は表紙用の小さい形、"static" は登録 ① 用（リンクなし） */
  function sampleBand(bid, v) {
    var inner = '<span class="ps-ic">' + ic("bag") + "</span><span><b>" + esc(x("sampleT")) + "</b><small>" + esc(x("sampleS")) + "</small></span>";
    if (v === "static") return '<div class="psample">' + inner + "</div>";
    return '<a class="psample' + (v ? " " + v : "") + '" href="#/join/' + bid + '/1" data-act="sample" data-brand="' + bid + '">' + inner + ic("arrow") + "</a>";
  }
  function j1List() { return '<ol class="j1">' + x("j1steps").map(function (q, i) { return "<li><b>" + (i + 1) + "</b><span>" + esc(q) + "</span></li>"; }).join("") + "</ol>"; }
  function brandRow(b) {
    return '<a class="prow" href="#/brand/' + b.id + '">' + photo(b.cover, "") + "<span><b>" + esc(b.name) + "</b><small>" + esc(L(b.one)) + "</small></span><em>" + esc(b.zones.join("·")) + "</em></a>";
  }
  function prodRow(p, showBrand) {
    var b = brandBy[p.brand];
    return '<a class="prow" href="#/product/' + p.id + '">' + photo(p.img, "") + "<span>" + (showBrand ? "<i>" + esc(b.name) + "</i>" : "") + "<b>" + esc(p.name) + "</b><small>" + esc(desc(p)) + "</small></span>" + ic("arrow") + "</a>";
  }
  function extLink(href, act, brand, cls, iconId, label) {
    if (!href) return '<span class="' + cls + ' off">' + ic(iconId) + "<span>" + esc(label) + "</span></span>";
    var ext = href.charAt(0) !== "#";
    return '<a class="' + cls + '" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ' data-act="' + act + '" data-brand="' + brand + '">' + ic(iconId) + "<span>" + esc(label) + "</span></a>";
  }
  /* 写真の上の文字は必ずこの板（.plate）の上に置く。ホームの表紙・メーカーの表紙・商品の写真で共通 */
  /* 写真の切り替え（メインとメーカーのページの表紙） */
  function slidesHtml(keys) { return keys.map(function (k, i) { return '<div class="slide' + (i === slideI ? " on" : "") + '"><img src="' + img(k) + '" alt=""></div>'; }).join(""); }
  function barHtml(n) { return '<div class="bar">' + Array.apply(null, Array(n)).map(function (_, i) { return "<i" + (i === slideI ? ' class="on"' : "") + "></i>"; }).join("") + "</div>"; }
  function startSlides(n) {
    clearInterval(slideT); slideN = n; if (n < 2) return;
    slideT = setInterval(function () { if (hold) return; slideI = (slideI + 1) % slideN; paintSlide(); }, 3800);
  }
  function paintSlide() {
    document.querySelectorAll(".slide").forEach(function (s, k) { s.classList.toggle("on", k === slideI); });
    document.querySelectorAll(".bar i").forEach(function (s, k) { s.classList.toggle("on", k === slideI); });
    var a = document.getElementById("nowa");
    if (a) { var b = homeBrands()[slideI]; a.href = "#/brand/" + b.id; document.getElementById("nown").textContent = b.name; document.getElementById("nowi").textContent = pad2(slideI + 1); }
  }
  function homeBrands() { return HOME_SLIDES.map(function (id) { return brandBy[id]; }).filter(function (b) { return b && b.cover; }); }

  /* 下のパネル（メイン・メーカーのページ） */
  function sheetHtml(tabs, names, bodyHtml, cls) {
    return '<section class="sheet ' + cls + (tab ? " open" : "") + '" id="sheet">' +
      '<div class="sh-tabs" role="tablist" style="--n:' + tabs.length + '">' + tabs.map(function (q, i) {
        return '<button type="button" role="tab" data-tab="' + q[0] + '" aria-selected="' + (tab === q[0]) + '"' + (tab === q[0] ? ' class="on"' : "") + ">" + ic(q[1]) + "<span>" + esc(names[i]) + "</span></button>";
      }).join("") + '<button type="button" class="sh-close" data-close aria-label="' + esc(t("close")) + '">' + ic("x") + "</button>" + '</div><div class="sh-body" id="shb">' + bodyHtml + "</div></section>";
  }
  function setTab(v) {
    tab = v || null;
    var h = "#/" + (cur.name === "brand" ? "brand/" + cur.id : "") + (tab ? "?tab=" + tab : "");
    history.replaceState(null, "", location.pathname + location.search + h);
    var s = document.getElementById("sheet"); if (!s) return;
    s.classList.toggle("open", !!tab);
    document.querySelectorAll("[data-tab]").forEach(function (b) { var on = b.getAttribute("data-tab") === tab; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    var shb = document.getElementById("shb"); shb.innerHTML = homeBody(); shb.scrollTop = 0;
    if (tab === "ask") count("askopen:" + (cur.name === "brand" ? cur.id : "hub"));
  }

  /* 地図 */
  function zbtn(z, sel, attr) {
    var bs = brandsAt(z.id), on = sel.indexOf(z.id) >= 0;
    return '<button type="button" class="pz ' + z.kind + (bs.length ? "" : " empty") + (on ? " on" : "") + '" ' + attr + '="' + z.id + '" aria-pressed="' + on + '"><b>' + z.id + "</b><span>" + esc(bs.length ? bs.map(function (b) { return b.name; }).join(" · ") : "—") + "</span></button>";
  }
  /* 第 16 段階: 配置図は Pon さんの図面どおりの SVG（booth.zones の座標・booth.fixtures）。白い地図に細いグレーの線。
     区画 A〜F は薄いクリーム、ゴンドラ G・H・K・L は白い箱に面番号（上段は上端 1、下段は上端 5）、壁棚 J・M は濃い帯、柱・丸テーブル＋椅子 4・TOWER STOCK・Sponsor。
     押すと data-pz（その場で選ぶ）か data-pzgo（地図のページへ）。選択中は朱色。ブランドの無い棚は「空き」 */
  function mapGrid(sel, attr, hi) {
    var B = D.booth, V = B.view, F = B.fixtures, o = [];
    function R(r, c) { return '<rect class="' + c + '" x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '"/>'; }
    function T(tx, ty, s2, c, ex) { return '<text class="' + c + '" x="' + tx + '" y="' + ty + '"' + (ex || "") + ">" + esc(s2) + "</text>"; }
    function mid(r) { return [+(r.x + r.w / 2).toFixed(2), +(r.y + r.h / 2).toFixed(2)]; }
    o.push('<rect class="fm-floor" x="0.2" y="0.2" width="' + (V.w - 0.4) + '" height="' + (V.h - 0.4) + '"/>');
    F.sponsor.forEach(function (r) { var m = mid(r); o.push(R(r, "fm-sp " + r.color) + T(m[0], m[1], r.label, "fm-t c", r.vertical ? ' transform="rotate(90 ' + m[0] + " " + m[1] + ')"' : "")); });
    var ts = F.tower_stock, m = mid(ts);
    o.push(R(ts, "fm-room") + R(ts.storage, "fm-store") + R(ts.cashier, "fm-cash") + T(m[0], m[1] - 2, x("stockL"), "fm-t c b") + T(m[0], m[1] + 3, ts.size, "fm-t c"));
    o.push(T(150, 45.5, x("aisle"), "fm-t c s"));
    m = mid(ts.cashier); o.push(T(m[0], m[1], ts.cashier.label, "fm-t c w", ' transform="rotate(90 ' + m[0] + " " + m[1] + ')"'));
    m = mid(ts.storage); o.push(T(m[0], m[1], ts.storage.label, "fm-t c s", ' transform="rotate(90 ' + m[0] + " " + m[1] + ')"'));
    var sr = F.small_room; m = mid(sr);
    o.push(sr.parts.map(function (r) { return R(r, "fm-room"); }).join("") + R(sr, "fm-room") + T(m[0], m[1], sr.label, "fm-t c", ' transform="rotate(90 ' + m[0] + " " + m[1] + ')"'));
    F.pillars.forEach(function (r) { o.push(R(r, "fm-pil")); });
    F.tables.forEach(function (tb) {
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].slice(0, tb.chairs).forEach(function (d) { o.push('<circle class="fm-ch" cx="' + (tb.cx + d[0] * 3.4) + '" cy="' + (tb.cy + d[1] * 3.4) + '" r="1.7"/>'); });
      o.push('<circle class="fm-tb" cx="' + tb.cx + '" cy="' + tb.cy + '" r="' + tb.r + '"/>');
    });
    B.zones.forEach(function (z) {
      var on = sel.indexOf(z.id) >= 0, bs = brandsAt(z.id), g = [];
      var lab = zoneText([z.id]) + " · " + (bs.length ? bs.map(function (b) { return b.name; }).join(", ") : x("vacant"));
      if (z.kind === "area") {
        var x2 = z.x + z.w, y2 = z.y + z.h;
        var d = z.shape === "arcTop" ? "M" + z.x + " " + z.y + "H" + (z.x + 12.2) + "A15.5 31.4 0 0 1 " + x2 + " " + y2 + "H" + z.x + "Z"
          : z.shape === "arcBottom" ? "M" + z.x + " " + z.y + "H" + x2 + "A15.5 31.4 0 0 1 " + (z.x + 12.2) + " " + y2 + "H" + z.x + "Z"
          : "M" + z.x + " " + z.y + "H" + x2 + "V" + y2 + "H" + z.x + "Z";
        var cx = z.x + (z.shape ? 11 : z.w / 2), cy = z.y + z.h / 2 - (bs.length ? bs.length * 1.6 : 0);
        g.push('<path class="bx" d="' + d + '"/>' + T(cx, cy, z.id, "lt"));
        (bs.length ? bs : [null]).forEach(function (b, i) { g.push(T(cx, cy + 6.5 + i * 3.4, b ? b.name : x("vacant"), "bn")); });
      } else if (z.kind === "gondola") {
        var f = z.faces, ec = 4.1, rh = (z.h - 2 * ec) / 3, hw = z.w / 2, hf = on && hi ? hi.face : 0;
        var fc = function (n) { return n === hf ? " hf" : ""; };
        g.push('<rect class="hit" x="' + (z.x - 8) + '" y="' + z.y + '" width="' + (z.w + 9) + '" height="' + z.h + '"/>');
        g.push(R({ x: z.x, y: z.y, w: z.w, h: ec }, "bx ec" + fc(f.top)) + T(z.x + hw, z.y + ec / 2, f.top, "nb"));
        for (var k = 0; k < 3; k++) {
          var yy = z.y + ec + k * rh;
          g.push(R({ x: z.x, y: +yy.toFixed(2), w: hw, h: +rh.toFixed(2) }, "bx" + fc(f.left[k])) + T(+(z.x + hw / 2).toFixed(2), +(yy + rh / 2).toFixed(2), f.left[k], "nb"));
          g.push(R({ x: z.x + hw, y: +yy.toFixed(2), w: hw, h: +rh.toFixed(2) }, "bx" + fc(f.right[k])) + T(+(z.x + hw * 1.5).toFixed(2), +(yy + rh / 2).toFixed(2), f.right[k], "nb"));
        }
        g.push(R({ x: z.x, y: +(z.y + z.h - ec).toFixed(2), w: z.w, h: ec }, "bx ec" + fc(f.bottom)) + T(z.x + hw, +(z.y + z.h - ec / 2).toFixed(2), f.bottom, "nb"));
        g.push(T(z.x - 4.5, z.y + z.h / 2 - (bs.length ? 0 : 1.5), z.id, "lt"));
        if (!bs.length) g.push(T(z.x - 4.5, z.y + z.h / 2 + 4.5, x("vacant"), "bn"));
      } else {
        var top = z.y < V.h / 2, ly = top ? z.y + z.h + 4.5 : z.y - 3.5;
        g.push('<rect class="hit" x="' + (z.x - 3) + '" y="' + (top ? z.y : z.y - 7) + '" width="' + (z.w + 3) + '" height="' + (z.h + 7) + '"/>');
        g.push(R(z, "bx") + '<line class="sep" x1="' + z.x + '" x2="' + (z.x + z.w) + '" y1="' + (z.y + z.h / 2) + '" y2="' + (z.y + z.h / 2) + '"/>');
        g.push(T(z.x + z.w / 2 - 1.5, ly, z.id, "lt sm"));
        if (!bs.length) g.push(T(z.x - 5, ly, x("vacant"), "bn"));
      }
      o.push('<g class="fm-z ' + z.kind + (on ? " on" : "") + (bs.length ? "" : " empty") + '" ' + attr + '="' + z.id + '" role="button" tabindex="0" aria-pressed="' + on + '" aria-label="' + esc(lab) + '">' + g.join("") + "</g>");
    });
    var ey = F.entry.y;
    o.push('<path class="fm-in" d="M256.5 ' + ey + "H243M247 " + (ey - 3.5) + "L243 " + ey + "L247 " + (ey + 3.5) + '"/>' + T(240.5, ey, x("entry"), "fm-t e"));
    var leg = '<div class="fm-leg"><span><i class="lg-h"></i>' + esc(x("legHere")) + '</span><span><i class="lg-s"></i>' + esc(x("legShelf")) + '</span><span><i class="lg-t"></i>' + esc(x("legTable")) + "</span></div>";
    return '<div class="pmap fm" id="pmapw"><svg class="fmap" viewBox="0 0 ' + V.w + " " + V.h + '" role="group" aria-label="' + esc(t("boothMap")) + '">' + o.join("") + "</svg>" + leg + "</div>";
  }
  /* 棚の正面図（面ごと）: ゴンドラは面 1〜8 を開いて横に並べる。段は上から 1・2・3…（壁棚は 1 面・5 段）。商品は pos の位置にサムネイル */
  function frontView(zid) {
    var z = zoneBy(zid); if (!z || z.kind === "area") return "";
    var faces = z.kind === "wall" ? [1] : [1, 2, 3, 4, 5, 6, 7, 8], lv = z.levels, ps = allProducts().filter(function (p) { return p.pos && p.pos.zone === zid; }), ec = z.endcaps || [], h = [];
    h.push('<div class="fv-hd"></div>' + faces.map(function (f) { return '<div class="fv-hd' + (ec.indexOf(f) >= 0 ? " ec" : "") + '">' + (z.kind === "wall" ? esc(zoneText([zid])) : esc(x("face")) + " " + f) + "</div>"; }).join(""));
    for (var l = 1; l <= lv; l++) {
      h.push('<div class="fv-lv">' + l + "<small>" + esc(x("lvl")) + "</small></div>");
      faces.forEach(function (f) {
        var here = ps.filter(function (p) { return p.pos.face === f && p.pos.level === l; });
        h.push('<div class="fv-c' + (ec.indexOf(f) >= 0 ? " ec" : "") + '">' + here.map(function (p) {
          return '<a href="#/product/' + p.id + '" title="' + esc(p.name) + '">' + photo(p.img, "", p.imgPos) + (z.kind === "wall" ? "<span>" + esc(p.name) + "</span>" : "") + "</a>"; }).join("") + "</div>");
      });
    }
    return '<div class="fv"><h3>' + esc(x("fvT").replace("{z}", zid)) + "</h3>" +
      '<div class="fv-g ' + z.kind + '" style="grid-template-columns:30px repeat(' + faces.length + ',minmax(0,1fr))">' + h.join("") + "</div>" +
      '<p class="fv-n">' + esc(x(z.kind === "wall" ? "fvWallNote" : "fvNote")) + "</p></div>";
  }
  /* 位置のカード（T-1697 スライド 7 枚目に合わせた形）: 商品の写真と名前、札「棚 L」「3 番の面」「上から 2 段目」、
     左に棚を上から見た小さな図（その面がローズ）、右にその面を正面から見た図（段は上から。その段がローズで光る） */
  function spotCard(zid, hi) {
    var z = zoneBy(zid); if (!z || z.kind === "area" || !hi) return "";
    var ps = allProducts().filter(function (p) { return p.pos && p.pos.zone === zid && p.pos.face === hi.face && p.pos.level === hi.level; }), p = ps[0];
    var wall = z.kind === "wall", top = "";
    if (wall) top = '<div class="sc-top wall"><i class="on"></i><i class="on"></i></div>';
    else {
      var f = z.faces, c = function (n) { return '<b' + (n === hi.face ? ' class="on"' : "") + ">" + n + "</b>"; };
      top = '<div class="sc-top"><b class="ec' + (f.top === hi.face ? " on" : "") + '">' + f.top + "</b>" + [0, 1, 2].map(function (k) { return c(f.left[k]) + c(f.right[k]); }).join("") + '<b class="ec' + (f.bottom === hi.face ? " on" : "") + '">' + f.bottom + "</b></div>";
    }
    var rows = "";
    for (var l = 1; l <= z.levels; l++) rows += '<div class="sc-row' + (l === hi.level ? " on" : "") + '"><div class="sc-sh"><i></i><i></i><i></i><i></i></div><span>' + esc(x("lvRow").replace("{l}", l)) + "</span></div>";
    return '<div class="spot">' +
      (p ? '<a class="sc-p" href="#/product/' + p.id + '">' + photo(p.img, "", p.imgPos) + "<span><b>" + esc(p.name) + "</b><small>" + esc(brandBy[p.brand].name + " · " + catName(p.cat)) + "</small></span></a>" : "") +
      '<div class="sc-pills"><span>' + esc(zoneText([zid])) + "</span>" + (wall ? "" : "<span>" + esc(x("pillF").replace("{f}", hi.face)) + "</span>") + "<span>" + esc(x("pillL").replace("{l}", hi.level)) + "</span></div>" +
      '<div class="sc-fig">' + top + '<div class="sc-front">' + rows + "</div></div>" +
      '<div class="sc-cap"><span>' + esc(wall ? "" : x("topCap").replace("{z}", zid)) + "</span><span>" + esc(wall ? x("wallCap").replace("{z}", zid) : x("faceCap").replace("{f}", hi.face)) + "</span></div>" +
      (ps.length > 1 ? '<p class="sc-more">' + esc(ps.slice(1).map(function (q) { return q.name; }).join(" · ")) + "</p>" : "") +
      '<p class="sc-note">' + esc(x("posNoteS")) + "</p></div>";
  }
  function mapPane(sel, hi) {
    var bs = D.brands.filter(function (b) { return b.zones.some(function (z) { return sel.indexOf(z) >= 0; }); });
    return '<div class="pp-h"><span>' + esc(sel.length ? zoneText(sel) : t("tapZone")) + "</span><em>" + esc(sel.length ? (bs.length ? x("here") : x("vacant")) : "") + "</em></div>" +
      (sel.length === 1 ? (hi ? spotCard(sel[0], hi) : frontView(sel[0])) : "") +
      (!sel.length ? "" : bs.length ? bs.map(mapBrand).join("") : '<div class="pp-none">' + esc(x("none")) + "</div>");
  }
  /* 地図の下のブランド行: 押すとその下に商品の一覧が開く（遷移しない・同時に 1 社） */
  function mapBrand(b) {
    var open = mapOpen === b.id;
    return '<div class="mb' + (open ? " open" : "") + '"><button type="button" class="prow mb-h" data-mb="' + b.id + '" aria-expanded="' + open + '">' + photo(b.cover, "") +
      "<span><b>" + esc(b.name) + "</b><small>" + esc(L(b.one)) + " · " + esc(x("nItems").replace("{n}", b.products.length)) + "</small></span>" + ic("arrow", "mb-ch") + "</button>" +
      (open ? '<div class="mb-b">' + b.products.map(function (p) {
        return '<a class="prow" href="#/product/' + p.id + '">' + photo(p.img, "") + "<span><b>" + esc(p.name) + "</b><small>" + esc(desc(p)) + "</small><small>" + esc(priceText(p)) + "</small></span>" + ic("arrow") + "</a>"; }).join("") +
        '<a class="pline mb-go" href="#/brand/' + b.id + '">' + ic("store") + "<span>" + esc(x("seeBrand")) + "</span>" + ic("arrow") + "</a></div>" : "") + "</div>";
  }
  function priceText(p) { return p.price ? "฿" + Number(p.price).toLocaleString("en-US") + (p.size ? " · " + p.size : "") : t("priceTbd"); }
  function mapSel(q) { return (q.get("zone") || q.get("z") || "").split(",").filter(function (z) { return !!zoneBy(z); }); }
  function mapHi(q) { var f = parseInt(q.get("face"), 10), l = parseInt(q.get("level"), 10); return l ? { face: f || 1, level: l } : null; }
  function paintPane() { var p = document.getElementById("ppane"); if (p) p.innerHTML = cur.name === "map" ? mapPane(mapSel(route().q), mapHi(route().q)) : mapPane([zone], zoneHi); }
  function mapBox(sel) { return mapGrid(sel, "data-pz", sel.length === 1 && sel[0] === zone ? zoneHi : null) + '<div class="ppane" id="ppane" aria-live="polite">' + mapPane(sel, sel.length === 1 && sel[0] === zone ? zoneHi : null) + "</div>"; }
  var zoneHi = null;
  function setZone(z, hi) {
    if (cur.name === "map") { history.replaceState(null, "", location.pathname + location.search + "#/map?zone=" + z + (hi ? "&face=" + hi.face + "&level=" + hi.level : "")); }
    zone = z; zoneHi = hi || null;
    var w = document.getElementById("pmapw"); if (w) w.outerHTML = mapGrid([z], "data-pz", zoneHi);
    mapOpen = null;
    var p = document.getElementById("ppane"); if (p) p.innerHTML = mapPane([z], zoneHi);
  }

  /* 悩み（AI を使わずに探す、にも使う） */
  function worryBox() {
    var W = D.worries, w = W.filter(function (q) { return q.id === warea; })[0] || W[0], it = w.items[witem] || w.items[0];
    return '<div id="pworry"><div class="pw-tabs" role="group">' + W.map(function (q) { return '<button type="button" data-pw="' + q.id + '"' + (q.id === w.id ? ' class="on"' : "") + ">" + ic(q.ic) + esc(t(q.id)) + "</button>"; }).join("") + "</div>" +
      '<div class="pw-items">' + w.items.map(function (q, i) { return '<button type="button" data-pi="' + i + '"' + (q === it ? ' class="on"' : "") + ">" + esc(L(q.label)) + "</button>"; }).join("") + "</div>" +
      '<div class="pw-res">' + it.products.map(function (id) {
        var p = productBy[id]; if (!p) return ""; var b = brandBy[p.brand], z = (p.pos && p.pos.zone) || b.zones[0];
        return '<div class="pw-p"><a href="#/product/' + p.id + '">' + photo(p.img, "") + "</a><span><small>" + esc(b.name) + '</small><a href="#/product/' + p.id + '"><b>' + esc(p.name) + "</b></a>" +
          '<button type="button" class="pw-go" data-goz="' + z + '" data-gof="' + ((p.pos && p.pos.face) || "") + '" data-gol="' + ((p.pos && p.pos.level) || "") + '">' + ic("map") + posSpan(p) + " · " + esc(x("onMap")) + "</button></span></div>";
      }).join("") + "</div></div>";
  }
  function paintWorry() { var e = document.getElementById("pworry"); if (e) e.outerHTML = worryBox(); }

  /* ======================================================================
     相談チャット
     AI は「合う候補」と 1〜3 文を返すだけ。並べる順番・数・ブランドの配分は rankIds（決まり 1〜5）で決める。
     ====================================================================== */

  function norm(s) { return String(s || "").toLowerCase().replace(/[\s　?？!！。、,.・]/g, ""); }
  function scriptsFor(brandId) {
    var S = D.ask.scripts, own = brandId ? (S[brandId] || []) : [];
    return own.concat(S.hub);
  }

  /* ===== ここを差し替える =====================================================
     いまは台本（jbh-data.json の ask.scripts）から返す。本物の Claude に替えるときは、この関数の中身だけを
     Vercel Function の呼び出しに替える。例:
       return fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ question: question, scope: scope }) }).then(function (r) { return r.json(); });
     API キーは Vercel Function（サーバー）側だけに置く。ブラウザのコードには絶対に置かない。
     受け取る形: { text: "1〜3 文", ids: [{ id: "商品 ID", fit: 2 | 1, why: ["なぜこの商品か 1〜3 点"] }] }   fit 2 = よく合う、1 = 合う
     why はその時の言語の文の配列（見出しなし、1 点 1 文）。無くてもよい（カードに箇条書きを出さないだけ）。T-1701 の /api/ask も同じ形で返す
     表に無い質問は { text: "", ids: [] }。並べる順番はこのあと rankIds が決める（AI には決めさせない）。
     ========================================================================== */
  /* 第 14 段階: data.api.ask（T-1692 の /api/ask・本物の Claude）があれば fetch で聞く。8 秒で打ち切り、
     429・エラー・打ち切り・{fallback:true}・形の違う返事は台本 askScript に落ちる（res.source="script"、res.sample=true で吹き出しに「いまは見本の答えです」）。
     unanswerable は文だけ（カード無し）。api.ask が空なら台本だけ（sample は付けない）。送るのは question・lang・scope.brand だけ（合言葉・鍵は無し） */
  function askAI(question, scope) {
    var api = (D.api && D.api.ask) || "", ms = (D.api && D.api.timeoutMs) || 8000;
    question = String(question || "").slice(0, (D.api && D.api.maxChars) || 300);
    if (!api || typeof fetch !== "function") return askScript(question, scope).then(function (r) { r.source = "script"; r.reason = "no_api"; return r; });
    var ctl = typeof AbortController === "function" ? new AbortController() : null, done = false;
    var fall = function (why) { return askScript(question, scope).then(function (r) { r.source = "script"; r.sample = true; r.reason = why; return r; }); };
    return new Promise(function (ok) {
      var tm = setTimeout(function () { if (done) return; done = true; if (ctl) ctl.abort(); ok(fall("timeout")); }, ms);
      var fin = function (p) { if (done) return; done = true; clearTimeout(tm); ok(p); };
      fetch(api, { method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl ? ctl.signal : undefined,
        body: JSON.stringify({ question: question, lang: scope.lang || lang, scope: { brand: scope.brand || null, lang: scope.lang || lang } }) })
        .then(function (r) {
          if (!r.ok) return fin(fall("http " + r.status));
          return r.json().then(function (j) {
            if (!j || j.fallback || typeof j.text !== "string" || !Array.isArray(j.ids)) return fin(fall((j && j.reason) || "bad_response"));
            if (j.unanswerable) return fin({ text: j.text || "", ids: [], unans: true, source: "claude" });
            fin({ text: j.text, ids: j.ids.filter(function (c) { return c && productBy[c.id]; }).map(function (c) { return { id: c.id, fit: c.fit }; }), source: "claude" });
          });
        })
        .catch(function (e) { fin(fall(e && e.name === "AbortError" ? "timeout" : "network")); });
    });
  }
  /* 台本（ask.scripts）。API が無いとき・落ちたときの答え */
  function askScript(question, scope) {
    var n = norm(question);
    var hit = scriptsFor(scope.brand).filter(function (s) { return LANGS.some(function (l) { return s.q[l] && norm(s.q[l]) === n; }); })[0];
    var res = hit ? { text: L(hit.text), ids: hit.ids.map(function (c) { return { id: c.id, fit: c.fit, why: c.why ? (c.why[lang] || c.why.ja || []) : [] }; }) } : { text: "", ids: [] };
    return new Promise(function (ok) { setTimeout(function () { ok(res); }, 380); });
  }

  /* 禁止語（データの ask.banned。全言語まとめて見る） */
  function hasBanned(s) {
    var low = String(s || "").toLowerCase(), B = D.ask.banned;
    return LANGS.some(function (l) { return (B[l] || []).some(function (w) { return low.indexOf(w.toLowerCase()) >= 0; }); });
  }
  /* AI の文: 禁止語を含む文を外し、3 文までにする */
  function cleanText(text) {
    var parts = String(text || "").split(/(?<=[。！？])|(?<=[.!?])\s+(?=[A-Z"])|\s{2,}/).map(function (s) { return s.trim(); }).filter(Boolean);
    var kept = parts.filter(function (s) { return !hasBanned(s); }).slice(0, 3);
    return kept.join(/[\u3040-\u30ff\u4e00-\u9fff]/.test(kept.join("")) ? "" : " ");
  }
  function views(bid) { return counts()["show:" + bid] || 0; }

  /* 並べる決まり 1〜5。scope.brand があればメーカーのページ */
  function rankIds(cands, scope) {
    // 1. 表に無い ID・禁止語を含む商品を外す
    var c = (cands || []).filter(function (q) { var p = productBy[q.id]; return p && !hasBanned(p.name + " " + desc(p)); });
    // 2. 開いたページのブランドを先に。メーカーのページではそのブランド以外は 0 点、合うものが 0 のときだけ他ブランド 1 点
    var other = false;
    if (scope.brand) {
      var own = c.filter(function (q) { return productBy[q.id].brand === scope.brand; });
      if (own.length) c = own; else other = c.length > 0;
    }
    // 4 で使う並べ方: 合い方（fit）が高い順 → 同じなら表示回数の少ないブランド → 同じなら表の順
    var key = function (a, b) {
      return (b.fit - a.fit) || (views(productBy[a.id].brand) - views(productBy[b.id].brand)) || (tableOrder[a.id] - tableOrder[b.id]);
    };
    c.sort(key);
    // 3. 1 ブランド 1 点まで（メーカーのページは 1 ブランドしか残らないので、全体のページとほかのブランドの 1 点に効く）
    if (!scope.brand || other) {
      var seen = {};
      c = c.filter(function (q) { var b = productBy[q.id].brand; if (seen[b]) return false; seen[b] = 1; return true; });
    }
    // 5. 上から 3 点（ほかのブランドの 1 点のときは 1 点）
    // ids は今までどおり文字列の配列。why は ID から引ける形で添える（カードの箇条書き用。決まり 1〜5 には使わない）
    var top = c.slice(0, other ? 1 : 3), why = {};
    top.forEach(function (q) { if (q.why && q.why.length) why[q.id] = q.why; });
    return { ids: top.map(function (q) { return q.id; }), other: other, why: why };
  }

  function chatKey(scope) { return scope || "hub"; }
  function chatState(k) { return chats[k] || (chats[k] = { log: [], asked: [], mode: "ai", busy: false }); }
  function whereFor(scope) {
    var w = scope ? zoneText(brandBy[scope].zones) : au("whereHub");
    return (lang === "ja" || lang === "zh") && /[A-Za-z0-9]$/.test(w) ? w + " " : w;
  }
  /* 相談のカードの箇条書き（第 13 段階）: その商品の特徴（products[].features）を見出しなし・最大 4 点。禁止語を含む点は外す。
     why（台本・AI の理由）はデータに残すが表示しない */
  function whyHtml(list) {
    var pts = (Array.isArray(list) ? list : []).map(function (w) { return String(w || "").trim(); }).filter(function (w) { return w && !hasBanned(w); }).slice(0, 4);
    return pts.length ? '<ul class="pc-why">' + pts.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul>" : "";
  }
  function cardHtml(id, why) {
    var p = productBy[id], b = brandBy[p.brand];
    return '<a class="pc-card" href="#/product/' + p.id + '" data-c2p="' + p.id + '">' + photo(p.img, "") + "<span><small>" + esc(b.name) + " · " + posSpan(p) + "</small><b>" + esc(p.name) + "</b><em>" + esc(desc(p)) + "</em>" + whyHtml(L(p.features)) + "</span>" + ic("arrow") + "</a>";
  }
  function msgHtml(m) {
    if (m.me != null) return '<div class="pc-m me">' + esc(m.me) + "</div>";
    if (!m.done) return '<div class="pc-m ai typing" id="typing">' + esc(m.text || "") + "</div>";
    var h = '<div class="pc-m ai">' + esc(m.text) + (m.sample ? '<small class="pc-sample">' + esc(x("sampleAns")) + "</small>" : "") + "</div>";
    if (m.ids.length) h += (m.other ? '<p class="pc-other">' + esc(au("other")) + "</p>" : "") + '<div class="pc-cards">' + m.ids.map(function (id) { return cardHtml(id, (m.why || {})[id]); }).join("") + "</div>";
    if (m.unk) h += '<button type="button" class="pc-staff" data-cmode="staff">' + ic("user") + "<span>" + esc(au("staff")) + "</span></button>";
    return h;
  }
  function sugList(scope, s) {
    var list = scriptsFor(scope), fresh = list.filter(function (q) { return s.asked.indexOf(norm(L(q.q))) < 0 && s.asked.indexOf(norm(q.q.ja)) < 0; });
    return (fresh.length >= 3 ? fresh : fresh.concat(list.filter(function (q) { return fresh.indexOf(q) < 0; }))).slice(0, 3);
  }
  function chatBox(scope) {
    var k = chatKey(scope), s = chatState(k), b = scope ? brandBy[scope] : null, inner;
    if (s.mode === "staff") {
      inner = '<div class="staff"><span class="st-ic">' + ic("user") + "</span><b>" + esc(au("staffT")) + "</b><p>" + esc(au("staffS").replace("{where}", whereFor(scope))) + "</p><small>" + esc(au("staffWho").replace("{where}", whereFor(scope).trim())) + "</small></div>" +
        mapGrid(b ? b.zones : [], "data-pzgo") + '<button type="button" class="pc-back" data-cmode="ai">' + ic("back") + esc(au("backAI")) + "</button>";
    } else if (s.mode === "noai") {
      inner = '<p class="psub">' + esc(au("noAIlead")) + "</p>" + worryBox() + '<button type="button" class="pc-back" data-cmode="ai">' + ic("back") + esc(au("backAI")) + "</button>";
    } else {
      inner = '<div class="pc-log" id="clog" aria-live="polite">' + s.log.map(msgHtml).join("") + "</div>" +
        (s.busy ? "" : '<div class="pc-sug"><div class="lbl">' + esc(s.log.length ? au("again") : au("tryQ")) + "</div>" + sugList(scope, s).map(function (q) { return '<button type="button" data-cq="' + esc(L(q.q)) + '">' + esc(L(q.q)) + ic("arrow") + "</button>"; }).join("") + "</div>") +
        '<form class="pc-in" id="cform"><input type="text" id="ctext" maxlength="300" autocomplete="off" placeholder="' + esc(au("ph")) + '" aria-label="' + esc(au("ph")) + '"><button type="submit" aria-label="' + esc(au("send")) + '">' + ic("arrow") + "</button></form>" +
        '<div class="pc-alt"><button type="button" data-cmode="staff">' + ic("user") + "<span>" + esc(au("staff")) + '</span></button><button type="button" data-cmode="noai">' + ic("list") + "<span>" + esc(au("noAI")) + "</span></button></div>";
    }
    return '<div class="cb" id="chat" data-scope="' + (scope || "") + '"><p class="psub">' + esc(b ? au("leadBrand").replace("{brand}", b.name) : au("lead")) + "</p>" + inner + "</div>";
  }
  function paintChat() { var el = document.getElementById("chat"); if (el) el.outerHTML = chatBox(el.getAttribute("data-scope") || null); fitPos(); }
  function finishTyping() { if (typing) { clearInterval(typing.tm); typing.m.text = typing.m.full; typing.m.done = true; typing.s.busy = false; typing = null; } }
  var lastAsk = { source: "", reason: "" };
  function send(scope, q) {
    q = String(q || "").trim().slice(0, (D.api && D.api.maxChars) || 300); if (!q) return;
    var k = chatKey(scope), s = chatState(k); if (s.busy) return;
    s.busy = true; s.log.push({ me: q }); s.asked.push(norm(q));
    var m = { text: "", ids: [], done: false }; s.log.push(m);
    count("ask:" + k); paintChat();
    askAI(q, { brand: scope || null, lang: lang }).then(function (res) {
      var r = rankIds(res.ids, { brand: scope || null }), text = cleanText(res.text);
      if (r.other) text = x("noOwn").replace("{brand}", brandBy[scope].name);
      count("src:" + (res.source || "script") + ":" + k); lastAsk = { source: res.source || "script", reason: res.reason || "", at: new Date().toISOString() };
      if (res.unans) r = { ids: [], other: false, why: {} };
      m.src = res.source || "script"; m.sample = !!res.sample;
      if (!text && !r.ids.length) { text = au("unknown").replace("{where}", whereFor(scope)); m.unk = true; saveUnans(q, k); count("unans:" + k); }
      r.ids.forEach(function (id) { count("show:" + productBy[id].brand); });
      m.full = text; m.ids = r.ids; m.other = r.other; m.why = r.why;
      var i = 0;
      typing = { m: m, s: s, tm: setInterval(function () {
        var el = document.getElementById("typing"); i += 1;
        if (el) { el.textContent = m.full.slice(0, i); if (i === 1 || i % 12 === 0) el.scrollIntoView({ block: "nearest" }); }
        if (!el || i >= m.full.length) { finishTyping(); paintChat(); var lg = document.getElementById("clog"); if (lg && lg.lastElementChild) lg.lastElementChild.scrollIntoView({ block: "nearest" }); }
      }, 30) };
    });
  }
  function openOverlayChat(scope) {
    var b = scope ? brandBy[scope] : null;
    ov.innerHTML = '<div class="ovw"><div class="ov-bk" data-ovclose></div><section class="ovp" role="dialog" aria-modal="true" aria-label="' + esc(b ? au("titleBrand").replace("{brand}", b.name) : au("title")) + '">' +
      '<header class="ov-hd"><b>' + ic("chat") + esc(b ? au("titleBrand").replace("{brand}", b.name) : au("title")) + '</b><button type="button" class="ov-x" data-ovclose aria-label="' + esc(t("close")) + '">' + ic("x") + "</button></header>" +
      '<div class="ov-b">' + chatBox(scope) + "</div></section></div>";
    document.body.classList.add("noscroll"); count("askopen:" + chatKey(scope));
  }
  function closeOverlay() { if (!ov.innerHTML) return; ov.innerHTML = ""; document.body.classList.remove("noscroll"); }

  /* ---------- メイン（P4） ---------- */
  function homeBody() {
    if (!tab) return "";
    if (tab === "map") return lbl("Map", x("mapT")) + '<p class="psub">' + esc(x("mapS")) + "</p>" + mapBox([zone]);
    if (tab === "worry") return lbl("Concern", x("worryT")) + worryBox();
    if (tab === "ask") return lbl("Ask", au("title")) + chatBox(null) + '<div class="gap">' + sampleBand("dot") + "</div>";
    return lbl("Brands", x("brandsT")) + '<nav class="blist">' + D.brands.map(brandRow).join("") + "</nav>" + '<div class="gap">' + lbl("Category", x("catT")) + catsList() + "</div>";
  }
  function guided() { try { return sessionStorage.getItem("jbh-guided") === "1"; } catch (q) { return false; } }
  /* 表紙の目の順: ① 上の帯（ロゴ・言語）→ ② ようこそ＋1 文 → ③ 主ボタン（塗りはこれだけ）→ ④ サンプルの案内（線だけの小さい形）→ ⑤ 下のタブ行。J-BEAUTY の文字は帯のロゴだけ */
  function viewHome() {
    return '<section class="cover hub" id="cover"><div class="mz" style="background-image:url(' + img(HUB_COVER) + ')"></div>' +
      '<div class="cv-foot plate"><h1 class="wel">' + esc(x("welcome")) + '</h1><p class="wel-s">' + esc(x("welcomeS")) + "</p>" +
      sampleBand("dot", "sm") + '<p class="ev-s">' + esc(L(D.event.name)) + " · " + esc(L(D.event.dates)) + " · " + esc(L(D.event.venue)) + "</p></div></section>" +
      sheetHtml(HOME_TABS, x("homeTabs"), homeBody(), "home") +
      (guided() || tab ? "" : '<div class="coach" id="coach" role="note"><button type="button" class="co-go" data-tab="map">' + ic("map") + "<span>" + esc(x("cta")) + "</span></button>" +
        '<button type="button" class="co-x" data-coachx aria-label="' + esc(t("close")) + '">' + ic("x") + "</button></div>");
  }
  /* 背景の保険: 1 秒後に CSS のアニメーションが動いていなければ（無い・止まっている・位置が変わらない）、requestAnimationFrame で同じ速さ（約 20px/秒、右上へ）動かす */
  var bgRaf = null;
  function bgPos(el) { return getComputedStyle(el).backgroundPosition; }
  function watchBg() {
    cancelAnimationFrame(bgRaf); bgRaf = null;
    var el = document.querySelector(".mz"); if (!el) return;
    var p0 = bgPos(el);
    setTimeout(function () {
      if (!document.body.contains(el)) return;
      var an = el.getAnimations ? el.getAnimations() : [], ok = an.length && an[0].playState === "running" && bgPos(el) !== p0;
      if (window.JBH) window.JBH.bg = ok ? "css" : "raf";
      if (ok) return;
      el.style.animation = "none";
      var t0 = performance.now(), W = 1080, H = 960, T = 72000;
      (function step(now) {
        if (!document.body.contains(el)) return;
        var f = ((now - t0) % T) / T;
        el.style.backgroundPosition = (W * f).toFixed(1) + "px " + (-H * f).toFixed(1) + "px";
        bgRaf = requestAnimationFrame(step);
      })(t0);
    }, 1000);
  }
  function hideCoach() { try { sessionStorage.setItem("jbh-guided", "1"); } catch (q) {} var c = document.getElementById("coach"); if (c) c.parentNode.removeChild(c); }
  function catsList() {
    return '<nav class="cats">' + D.categories.map(function (c) { return '<a href="#/cat/' + c.id + '">' + ic(c.ic) + "<b>" + esc(c[lang] || c.ja) + "</b><span>" + pad2(brandsIn(c.id).length) + "</span></a>"; }).join("") + "</nav>";
  }

  /* ---------- メーカーのページ（QR から最初に開く） ---------- */
  function brandPics(b) {
    var k = (b.media && b.media.length ? b.media : [b.cover].concat(b.products.map(function (p) { return p.img; }))).filter(Boolean);
    return k.filter(function (v, i) { return k.indexOf(v) === i; }).slice(0, 5);
  }
  /* メーカーのページ（第 6 段階）: 縦に読むページ。表紙 → このブランドについて → 今日の商品 → 相談 → サンプル → 買う・フォロー・LINE → 戻る */
  var BRAND_SECS = ["items", "ask", "sample", "store"];
  function brandToc() {
    return '<nav class="btoc" aria-label="' + esc(x("toc")) + '">' + BRAND_SECS.map(function (k, i) { return '<button type="button" data-sec="' + k + '">' + esc(x("brandTabs")[i]) + "</button>"; }).join("") + "</nav>";
  }
  function todayCard(p) {
    var feats = L(p.features), how = L(p.howto);
    var f1 = feats && feats.length ? feats[0] : null;
    return '<a class="tcard" href="#/product/' + p.id + '"><span class="tc-ph">' + photo(p.img, p.name) + "</span><span class=\"tc-tx\"><b>" + esc(p.name) + "</b>" +
      '<span class="tc-f' + (f1 ? "" : " tbd") + '">' + esc(f1 || x("featTbd")) + "</span><em>" + esc(priceText(p)) + "</em>" +
      (how ? '<small><i>' + esc(x("howtoS")) + "</i>" + esc(how) + "</small>" : "") + "</span></a>";
  }
  function todayList(b) {
    var ps = b.products, cats = ps.map(function (p) { return p.cat; }).filter(function (c, i, a) { return a.indexOf(c) === i; });
    /* 商品が多いメーカーはカテゴリーの小見出しで区切る（今は 3 点ずつなので出ない） */
    if (ps.length > 4 && cats.length > 1) return cats.map(function (c) { return '<h3 class="tc-cat">' + esc(catName(c)) + "</h3>" + ps.filter(function (p) { return p.cat === c; }).map(todayCard).join(""); }).join("");
    return ps.map(todayCard).join("");
  }
  /* 買う・フォロー・LINE: 商品ページは ブース／公式サイト／#タグ（products[].tag → explore/tags/）／ブランドの Instagram（ig）。行の出どころ = ブースで買う ← zones／公式サイト ← web／Instagram ← ig／LINE ← 共通の仮の画面。データに無いものは準備中で押せない */
  function buyRow(href, act, b, iconId, title, sub) {
    var off = !href, ext = href && href.charAt(0) !== "#";
    var inner = ic(iconId) + "<span><b>" + esc(title) + "</b><small>" + esc(off ? x("tbd") : sub) + "</small></span>" + (off ? "" : ic("arrow"));
    return off ? '<span class="brow off">' + inner + "</span>" :
      '<a class="brow" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ' data-act="' + act + '" data-brand="' + b.id + '">' + inner + "</a>";
  }
  function buyRows(b) {
    return '<div class="brows">' +
      buyRow(b.zones.length ? "#/map?z=" + b.zones.join(",") : null, "buybooth", b, "shelf", x("buyBoothT"), x("buyBoothS").replace("{z}", zoneText(b.zones))) +
      buyRow(b.web, "buy", b, "web", x("webT"), x("webS").replace("{d}", (b.web || "").replace(/^https?:\/\//, "").replace(/\/$/, ""))) +
      buyRow(b.ig ? "https://www.instagram.com/" + b.ig + "/" : null, "follow", b, "ig", x("igT"), "@" + (b.ig || "")) +
      buyRow(b.soon ? null : "#line", "line", b, "chat", x("lineT"), x("lineS")) + "</div>";
  }
  function viewBrand(id) {
    var b = brandBy[id]; if (!b) return viewHome();
    var backRow = '<div class="gap"><a class="pline" href="#/">' + ic("home") + "<span>" + esc(t("backHub")) + "</span>" + ic("arrow") + "</a></div>";
    if (b.soon) {
      return '<section class="pg pg-top">' + back("#/", "J-BEAUTY HUB") + lbl("Brand", t("soon")) + '<h1 class="h1 sm">' + esc(b.name) + '</h1><p class="psub">' + esc(t("soon")) + "</p>" +
        '<div class="gap">' + lbl("Booth", t("where") + " · " + zoneText(b.zones)) + mapGrid(b.zones, "data-pzgo") + "</div>" +
        '<div class="gap" id="sec-store">' + lbl("Links", x("buyT")) + buyRows(b) + "</div>" + backRow + "</section>" + foot();
    }
    var pics = brandPics(b), about = L(b.about);
    return '<section class="bhero" id="cover">' + slidesHtml(pics) + '<div class="plate bh-pl">' +
      '<a class="cv-back" href="#/">' + ic("back") + "J-BEAUTY HUB</a>" +
      '<div class="ev">' + b.cats.map(catName).map(esc).join(" · ") + "</div>" +
      '<h1 class="h1 bn">' + esc(b.name) + "</h1>" + '<p class="cv-s">' + esc(L(b.one)) + "</p>" +
      '<a class="bh-z" href="#/map?z=' + b.zones.join(",") + '">' + ic("shelf") + "<span>" + esc(zoneText(b.zones)) + "</span><small>" + esc(x("onMap")) + "</small>" + ic("arrow") + "</a>" +
      (pics.length > 1 ? barHtml(pics.length) : "") + "</div></section>" + brandToc() +
      '<section class="pg bpage">' +
      '<div class="bsec" id="sec-about">' + lbl("About", x("aboutT")) + '<div class="about">' +
        (about && about.length ? about.map(function (q) { return "<p>" + esc(q) + "</p>"; }).join("") : "<p>" + esc(L(b.one)) + "</p><p>" + esc(x("aboutTbd")) + "</p>") + "</div></div>" +
      '<div class="bsec" id="sec-items">' + lbl("Today", t("today") + " · " + x("nItems").replace("{n}", b.products.length)) + '<div class="tlist">' + todayList(b) + "</div></div>" +
      '<div class="bsec" id="sec-ask">' + lbl("Ask", au("titleBrand").replace("{brand}", b.name)) + chatBox(b.id) + "</div>" +
      '<div class="bsec" id="sec-sample">' + lbl("Sample", x("brandTabs")[2]) + sampleBand(b.id) + "</div>" +
      '<div class="bsec" id="sec-store">' + lbl("Links", x("buyT")) + buyRows(b) + "</div>" + backRow + "</section>" + foot();
  }
  function goSec(k, smooth) {
    var el = document.getElementById("sec-" + k); if (!el) return;
    var y = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
  }

  /* ---------- 商品 ---------- */
  /* 商品のページ（第 7 段階）: 写真 → 名前 → これは何か → 特徴 → 使い方 → 合う人 → 価格 → 買う → 聞く → サンプル → 同じカテゴリー */
  /* 商品ページ冒頭の Instagram ボタン（第 9 段階）: 表紙写真の直後・lead より前。行き先は下の #タグ行と同じ explore/tags */
  function igTop(p, b) {
    if (!p.tag) return "";
    return '<a class="igtop" href="https://www.instagram.com/explore/tags/' + encodeURIComponent(p.tag) + '" target="_blank" rel="noopener" data-act="tag" data-pos="top" data-brand="' + b.id + '">' + ic("ig") +
      "<span><b>" + esc(x("igTopT")) + "</b><small><em>" + esc(x("igTopS")) + "</em><i>#" + esc(p.tag) + "</i></small></span>" + ic("arrow") + "</a>";
  }
  function viewProduct(id) {
    var p = productBy[id]; if (!p) return viewHome();
    var b = brandBy[p.brand], feats = L(p.features), who = L(p.forWho), same = allProducts().filter(function (q) { return q.cat === p.cat && q.id !== p.id; }).slice(0, 6);
    var boothHref = posHref(p);
    return '<section class="phero">' + photo(p.img, p.name, p.imgPos) + '<div class="plate ph-in"><a class="cv-back" href="#/brand/' + b.id + '">' + ic("back") + esc(b.name) + "</a>" +
      '<div class="ev">' + esc(catName(p.cat)) + " · " + esc(posText(p)) + '</div><h1 class="h1 pn">' + esc(p.name) + "</h1>" + (lang === "ja" && p.kana ? '<p class="pkana">' + esc(p.kana) + "</p>" : "") + "</div></section>" +
      '<section class="pg ppage">' + igTop(p, b) + (L(p.short) ? '<p class="lead">' + esc(L(p.short)) + "</p>" : "") +
      '<div class="pp-sec">' + lbl("Highlights", t("features")) + (feats && feats.length ? '<ol class="feats">' + feats.map(function (f, i) { return "<li><b>" + pad2(i + 1) + "</b><span>" + esc(f) + "</span></li>"; }).join("") + "</ol>" : '<p class="psub">' + esc(x("featTbd")) + "</p>") + "</div>" +
      (L(p.howto) ? '<div class="gap">' + lbl("How to use", t("howto")) + '<p class="howto">' + esc(L(p.howto)) + "</p></div>" : "") +
      (p.colorChart ? '<div class="gap pcc">' + lbl("Color change", x("ccT")) + '<img src="' + img(p.colorChart) + '" alt="' + esc(x("ccT") + " · " + p.name) + '" loading="lazy" width="405"></div>' : "") +
      (L(p.caution) ? '<div class="gap pcau">' + lbl("Please note", x("cautionT")) + '<p class="howto">' + esc(L(p.caution)) + "</p></div>" : "") +
      (who && who.length ? '<div class="gap">' + lbl("Good for", t("forWho")) + '<div class="tags">' + who.map(function (w) { return "<span>" + ic("check") + esc(w) + "</span>"; }).join("") + "</div></div>" : "") +
      '<div class="gap"><p class="price"><span>' + esc(t("price")) + "</span><b>" + esc(priceText(p)) + "</b></p>" +
      '<div class="brows">' + buyRow(boothHref, "buybooth", b, "shelf", t("buyBooth"), x("buyBoothS").replace("{z}", posText(p))) + buyRow(b.web, "buy", b, "bag", t("buyLater"), x("webS").replace("{d}", (b.web || "").replace(/^https?:\/\//, "").replace(/\/$/, ""))) +
        buyRow(p.tag ? "https://www.instagram.com/explore/tags/" + encodeURIComponent(p.tag) : null, "tag", b, "ig", x("igTagT"), "#" + (p.tag || "")) +
        buyRow(b.ig ? "https://www.instagram.com/" + b.ig + "/" : null, "follow", b, "ig", x("igBrandT"), "@" + (b.ig || "")) + "</div></div>" +
      '<div class="gap"><button type="button" class="pline" data-ovchat="' + b.id + '">' + ic("chat") + "<span>" + esc(t("askThis")) + "</span>" + ic("arrow") + "</button></div>" +
      '<div class="gap">' + sampleBand(b.id) + "</div>" +
      (same.length ? '<div class="gap">' + lbl("Same category", t("sameCat")) + '<div class="pgrid">' + same.map(function (q) {
        return '<a href="#/product/' + q.id + '">' + photo(q.img, "") + "<small>" + esc(brandBy[q.brand].name) + "</small><b>" + esc(q.name) + "</b></a>"; }).join("") + "</div></div>" : "") +
      '<div class="gap"><a class="pline" href="#/">' + ic("home") + "<span>" + esc(t("backHub")) + "</span>" + ic("arrow") + "</a></div></section>" + foot();
  }

  /* ---------- カテゴリー・配置図・悩み ---------- */
  function viewCats() {
    return '<section class="pg pg-top">' + lbl("Category", x("catT")) + '<h1 class="h1 sm">' + esc(t("byCat")) + "</h1>" + catsList() + "</section>" + foot();
  }
  function viewCat(id) {
    var c = catBy[id]; if (!c) return viewCats();
    var ps = allProducts().filter(function (p) { return p.cat === id; });
    return '<section class="pg pg-top">' + back("#/cat", t("byCat")) +
      '<div class="pw-items">' + D.categories.map(function (q) { return '<a href="#/cat/' + q.id + '"' + (q.id === id ? ' class="on"' : "") + ">" + esc(q[lang] || q.ja) + "</a>"; }).join("") + "</div>" +
      lbl("Category", x("catT")) + '<h1 class="h1 sm">' + esc(c[lang] || c.ja) + "</h1>" +
      '<div class="gap">' + lbl("Brands", x("brandsT") + " · " + brandsIn(id).length) + '<div class="rows">' + brandsIn(id).map(brandRow).join("") + "</div></div>" +
      '<div class="gap">' + lbl("Items", t("products") + " · " + ps.length) + '<div class="pgrid">' + ps.map(function (q) {
        return '<a href="#/product/' + q.id + '">' + photo(q.img, "") + "<small>" + esc(brandBy[q.brand].name) + " · " + posSpan(q) + "</small><b>" + esc(q.name) + "</b></a>"; }).join("") + "</div></div></section>" + foot();
  }
  function viewMap(q) {
    var sel = mapSel(q), hi = mapHi(q);
    return '<section class="pg pg-top pg-map">' + lbl("Map", x("mapT")) + '<h1 class="h1 sm">' + esc(t("boothMap")) + '</h1><p class="psub">' + esc(L(D.event.booth)) + " · " + esc(L(D.event.venue)) + "</p>" +
      '<p class="psub">' + esc(x("mapS")) + "</p>" + mapGrid(sel, "data-pz", hi) + '<div class="ppane" id="ppane" aria-live="polite">' + mapPane(sel, hi) + "</div></section>" + foot();
  }
  function viewWorry(id, q) {
    var w = D.worries.filter(function (k) { return k.id === id; })[0] || D.worries[0];
    warea = w.id; witem = parseInt(q.get("i") || "0", 10) || 0; if (!w.items[witem]) witem = 0;
    return '<section class="pg pg-top">' + lbl("Concern", x("worryT")) + '<h1 class="h1 sm">' + esc(t("byWorry")) + '</h1><p class="psub">' + esc(t("worryLead")) + "</p>" + worryBox() +
      '<div class="gap"><button type="button" class="pline" data-ovchat="">' + ic("chat") + "<span>" + esc(au("title")) + "</span>" + ic("arrow") + "</button></div></section>" + foot();
  }

  /* ---------- 登録の流れ ①〜⑤ ---------- */
  function joinState() { try { return JSON.parse(sessionStorage.getItem("jbh-join") || "{}"); } catch (e) { return {}; } }
  function saveJoin(s) { try { sessionStorage.setItem("jbh-join", JSON.stringify(s)); } catch (e) {} }
  function steps(n) { return '<ol class="steps" aria-label="' + esc(jt("step")) + '">' + [1, 2, 3, 4, 5].map(function (i) { return '<li class="' + (i < n ? "done" : i === n ? "on" : "") + '">' + i + "</li>"; }).join("") + "</ol>"; }
  function pickSample(b, s) {
    var pick = (s.q3 || []).map(function (id) { return D.join.q3.filter(function (o) { return o.id === id; })[0]; }).filter(Boolean)[0];
    return productBy[pick ? pick.sample : ""] || (b.id === "dot" ? productBy["dot-mas"] : b.products[0]) || productBy["dot-mas"];
  }
  function viewJoin(bid, step) {
    var b = brandBy[bid] || brandBy.dot, s = joinState();
    step = Math.min(5, Math.max(1, parseInt(step, 10) || 1));
    var out = '<section class="pg pg-top">' + back("#/brand/" + b.id, b.name) + steps(step);
    if (step === 1) {
      return out + lbl("Sample", b.name) + sampleBand(b.id, "static") + '<div class="gap">' + j1List() + "</div>" +
        '<a class="btn main" href="#/join/' + b.id + '/2" data-act="sample" data-brand="' + b.id + '">' + esc(x("j1btn")) + ic("arrow") + "</a></section>";
    }
    /* ② 以降は LINE の画面を模したモック（第 7 段階）。LINE 緑は使うがロゴ・アイコンは使わない（文字の「LINE」だけ） */
    var mock = '<p class="ln-mock">' + esc(x("lineMock")) + "</p>";
    var av = '<span class="ln-av">J-B</span>';
    var left = function (html) { return '<div class="ln-row l">' + av + '<div class="ln-bub">' + html + "</div></div>"; };
    var right = function (txt) { return '<div class="ln-row r"><div class="ln-bub me">' + esc(txt) + "</div></div>"; };
    var talkHd = '<div class="ln-hd">' + ic("back") + "<b>" + esc(jt("addTitle")) + "</b><span></span></div>";
    if (step === 2) {
      return out + mock + '<div class="ln-add"><span class="ln-av big">J-B</span><b class="ln-name">' + esc(jt("addTitle")) + "</b><p>" + esc(jt("addSub")) + "</p>" +
        '<a class="ln-btn" href="#/join/' + b.id + '/3" data-act="friend" data-brand="' + b.id + '">' + esc(jt("addBtn")) + '</a><p class="ln-note">' + esc(jt("lineNote")) + "</p></div></section>";
    }
    var talk = "", chips = "";
    if (step === 3) {
      var q2c = (s.q2 || [])[0], q3c = s.q3done ? ((s.q3 || [])[0] || "none") : null;
      var chip = function (k, v, label) { return '<button type="button" class="ln-chip" data-jq="' + k + '" data-jv="' + esc(v) + '">' + esc(label) + "</button>"; };
      talk += left(esc(jt("thanks"))) + left(esc("1. " + jt("q1")));
      if (s.q1 == null) chips = D.join.q1.map(function (o, i) { return chip("q1", i, L(o)); }).join("");
      else {
        talk += right(L(D.join.q1[+s.q1])) + left(esc("2. " + jt("q2")));
        if (!q2c) chips = D.categories.map(function (c) { return chip("q2", c.id, c[lang] || c.ja); }).join("");
        else {
          talk += right(catName(q2c)) + left(esc("3. " + jt("q3")));
          if (!q3c) chips = D.join.q3.map(function (o) { return chip("q3", o.id, L(o)); }).join("") + chip("q3", "none", x("qNone"));
          else {
            var q3o = D.join.q3.filter(function (o) { return o.id === q3c; })[0];
            talk += right(q3o ? L(q3o) : x("qNone")) +
              '<div class="ln-row l">' + av + '<div class="ln-card"><div class="consent">' + ["c1", "c2", "c3"].map(function (k) { return '<label><input type="checkbox" data-jc="' + k + '"' + (s[k] ? " checked" : "") + "><span>" + esc(jt(k)) + "</span></label>"; }).join("") + "</div>" +
              '<p class="jerr" id="jerr" role="alert"></p><button type="button" class="ln-btn" data-jsend="' + b.id + '">' + esc(jt("send")) + "</button></div></div>";
          }
        }
      }
    } else if (step === 4) {
      var rec = pickSample(b, s);
      talk += left(esc(jt("codeLead")) + '<span class="ln-code">' + esc(s.code || "L-0427") + "</span>") +
        '<div class="ln-row l">' + av + '<div class="ln-card"><small class="ln-cap">' + esc(jt("rec")) + "</small>" + prodRow(rec, true) +
        '<a class="ln-act" href="#/product/' + rec.id + '">' + esc(jt("howtoLink")) + '</a><a class="ln-act" href="#/join/' + b.id + '/5">' + esc(jt("next")) + "</a></div></div>";
    } else {
      var r5 = pickSample(b, s);
      talk += D.join.after.map(function (a) { return '<p class="ln-day">' + esc(L(a.when)) + "</p>" + left(esc(L(a.text).replace("{product}", r5.name).replace("{brand}", brandBy[r5.brand].name))); }).join("");
    }
    var menu = step >= 4 ? '<nav class="ln-menu">' + D.join.menu.map(function (m) { return "<span>" + ic(m.ic) + esc(L(m)) + "</span>"; }).join("") + "</nav>" : "";
    return out + mock + '<div class="ln-talk">' + talkHd + '<div class="ln-body">' + talk + "</div>" +
      (chips ? '<div class="ln-chips">' + chips + "</div>" : "") + '<div class="ln-in"><span>Aa</span></div>' + menu + "</div>" +
      (step === 5 ? '<a class="btn sub" href="#/brand/' + b.id + '">' + ic("back") + esc(jt("back")) + "</a>" : "") + "</section>";
  }

  /* ---------- メーカーへの報告 ---------- */
  function viewReport() {
    var c = counts(), U = unans();
    function n(k) { return c[k] || 0; }
    var head = ["QR", "ページ", "商品", "買える場所", "フォロー", "LINE", "登録", "相談で表示", "相談", "答えられず"];
    var rows = D.brands.map(function (b) {
      var pv = b.products.reduce(function (a, p) { return a + n("productview:" + p.id); }, 0);
      return { b: b, v: [n("qr:" + b.id), n("brandview:" + b.id), pv, n("btn:" + b.id + ":buy") + n("btn:" + b.id + ":buybooth"), n("btn:" + b.id + ":follow"), n("btn:" + b.id + ":line"), n("joined:" + b.id), n("show:" + b.id), n("ask:" + b.id), n("unans:" + b.id)] };
    });
    var hub = [n("ask:hub"), n("unans:hub")];
    var srcC = 0, srcS = 0; Object.keys(c).forEach(function (k2) { if (k2.indexOf("src:claude:") === 0) srcC += c[k2]; if (k2.indexOf("src:script:") === 0) srcS += c[k2]; });
    var R = D.reportSample, maxTop = R.top[0].n;
    var scopeName = function (k) { return k === "hub" ? "メイン" : (brandBy[k] ? brandBy[k].name : k); };
    return '<section class="pg pg-top">' + lbl("Report", "このスマホの計測") + '<h1 class="h1 sm">メーカーへの報告</h1><p class="psub">このスマホで開いた回数・押した回数・相談の数を数えています。「相談で表示」は相談の答えに商品が出た回数で、相談の並べ方（同じ合い方なら表示の少ないブランドを先に）にも使います。</p>' +
      '<div class="tw"><table class="rtable"><thead><tr><th>ブランド</th>' + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) { return '<tr><th><a href="#/brand/' + r.b.id + '">' + esc(r.b.name) + "</a></th>" + r.v.map(function (q) { return '<td class="' + (q ? "hit" : "") + '">' + q + "</td>"; }).join("") + "</tr>"; }).join("") +
      '<tr class="hubrow"><th>メイン（全体）</th>' + head.map(function (h, i) { return i === 8 ? '<td class="' + (hub[0] ? "hit" : "") + '">' + hub[0] + "</td>" : i === 9 ? '<td class="' + (hub[1] ? "hit" : "") + '">' + hub[1] + "</td>" : "<td>—</td>"; }).join("") + "</tr>" +
      "</tbody></table></div>" +
      '<p class="psub rsrc">相談の答えの出どころ: 本物の AI（claude）' + srcC + ' 件 · 見本の台本（script）' + srcS + ' 件</p>' +
      '<div class="rbtns"><button type="button" class="btn sub sm" data-rep="fill">デモ用に数を入れる</button><button type="button" class="btn sub sm" data-rep="reset">数を 0 に戻す</button></div>' +
      '<div class="gap">' + lbl("Unanswered", "答えられなかった質問 · " + U.length + " 件") +
      (U.length ? '<ul class="unans">' + U.slice().reverse().map(function (u) { return "<li><span>" + esc(u.q) + "</span><small>" + esc(scopeName(u.s)) + " · " + esc((u.at || "").slice(5, 16).replace("T", " ")) + "</small></li>"; }).join("") + "</ul>"
        : '<p class="psub">まだありません。相談で台本に無い質問を入れると、ここに残ります。</p>') + "</div>" +
      '<div class="gap">' + lbl("Voices", "来場者の声（" + R.brand + "）") + '<div class="hrep"><p class="mihon">見本（架空の数字）</p>' +
      '<h3>よく聞かれた悩み 上位 3</h3><div class="bars">' + R.top.map(function (q) { return '<div class="rbar"><span>' + esc(q.label) + '</span><i><s style="width:' + Math.round(100 * q.n / maxTop) + '%"></s></i><b>' + q.n + "</b></div>"; }).join("") + "</div>" +
      "<h3>答えられなかった質問</h3><ul>" + R.unanswered.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul>" +
      '<h3>相談から商品のページへ進んだ数</h3><p class="conv"><b>' + R.toProduct + "</b> / " + R.chats + " 件の相談（" + Math.round(100 * R.toProduct / R.chats) + "%）</p></div></div></section>" + foot();
  }

  /* ---------- 描画と操作 ---------- */
  function route() {
    var h = location.hash.replace(/^#/, "") || "/";
    var parts = h.split("?")[0].split("/").filter(Boolean);
    return { name: parts[0] || "home", id: parts[1] || null, sub: parts[2] || null, q: new URLSearchParams(h.split("?")[1] || "") };
  }
  function render(keep) {
    var r = route(), html, navOn = null, mode = "scroll";
    finishTyping(); closeOverlay();
    var changed = r.name !== cur.name || r.id !== cur.id;
    if (changed) { slideI = 0; hold = false; mapOpen = null; }
    cur = { name: r.name, id: r.id };
    tab = r.q.get("tab");
    if (r.name === "brand") {
      var b = brandBy[r.id]; if (b && !keep) count("brandview:" + r.id);
      if (tab && BRAND_SECS.indexOf(tab) < 0) tab = null;
      html = viewBrand(r.id);
    } else if (r.name === "product") { html = viewProduct(r.id); if (!keep) count("productview:" + r.id); }
    else if (r.name === "cat") { html = r.id ? viewCat(r.id) : viewCats(); navOn = "brands"; }
    else if (r.name === "map") { html = viewMap(r.q); navOn = "map"; }
    else if (r.name === "worry") { html = viewWorry(r.id, r.q); navOn = "worry"; }
    else if (r.name === "join") { html = viewJoin(r.id, r.sub); }
    else if (r.name === "report") { html = viewReport(); }
    else {
      cur = { name: "home", id: null };
      if (tab && HOME_TABS.map(function (q) { return q[0]; }).indexOf(tab) < 0) tab = null;
      html = viewHome(); mode = "cov";
    }
    document.body.className = mode + (mode === "cov" ? "" : " gb");
    topEl.innerHTML = header(mode.indexOf("cov") < 0);
    app.innerHTML = html + (mode === "cov" ? "" : gbar(navOn));
    document.documentElement.lang = HTML_LANG[lang] || lang;
    if (!keep) window.scrollTo(0, 0);
    fitPos();
    if (cur.name === "brand" && tab && !keep) { var tk = tab; setTimeout(function () { goSec(tk, false); }, 60); }
    if (cur.name === "home") { clearInterval(slideT); watchBg(); }
    else if (cur.name === "brand" && brandBy[cur.id] && !brandBy[cur.id].soon) startSlides(brandPics(brandBy[cur.id]).length);
    else clearInterval(slideT);
  }

  document.addEventListener("click", function (e) {
    var el;
    if ((el = e.target.closest("[data-lang]"))) {
      lang = el.getAttribute("data-lang"); try { localStorage.setItem("jbh-lang", lang); } catch (q) {}
      var reopen = ov.innerHTML ? document.querySelector("#ov #chat").getAttribute("data-scope") : null;
      render(true); if (reopen != null) openOverlayChat(reopen || null);
      return;
    }
    if ((el = e.target.closest("[data-tab]"))) {
      hideCoach();
      setTab(el.getAttribute("data-tab")); return;
    }
    if ((el = e.target.closest("[data-close]"))) { setTab(null); return; }
    if ((el = e.target.closest("[data-coachx]"))) { hideCoach(); return; }
    if ((el = e.target.closest("[data-sec]"))) { var sk = el.getAttribute("data-sec"); history.replaceState(null, "", location.pathname + location.search + "#/brand/" + cur.id + "?tab=" + sk); if (sk === "ask") count("askopen:" + cur.id); goSec(sk, true); return; }
    if ((el = e.target.closest("[data-mb]"))) { var mid = el.getAttribute("data-mb"); mapOpen = mapOpen === mid ? null : mid; paintPane(); return; }
    if ((el = e.target.closest("[data-ovchat]"))) { openOverlayChat(el.getAttribute("data-ovchat") || null); return; }
    if ((el = e.target.closest("[data-ovclose]"))) { closeOverlay(); return; }
    if ((el = e.target.closest("[data-cq]"))) { var cb = el.closest("#chat"); send(cb.getAttribute("data-scope") || null, el.getAttribute("data-cq")); return; }
    if ((el = e.target.closest("[data-cmode]"))) {
      var box = el.closest("#chat"), sc = box.getAttribute("data-scope") || null, st = chatState(chatKey(sc));
      if (st.busy) return; st.mode = el.getAttribute("data-cmode"); if (st.mode === "staff") count("staff:" + chatKey(sc)); if (st.mode === "noai") count("noai:" + chatKey(sc));
      paintChat(); var nb = document.getElementById("chat"); if (nb) nb.scrollIntoView({ block: "start" }); return;
    }
    if ((el = e.target.closest("[data-c2p]"))) { count("chat2prod:" + el.getAttribute("data-c2p")); return; }
    if ((el = e.target.closest("[data-pz]"))) { setZone(el.getAttribute("data-pz")); return; }
    if ((el = e.target.closest("[data-pzgo]"))) { location.hash = "#/map?z=" + el.getAttribute("data-pzgo"); return; }
    if ((el = e.target.closest("[data-pw]"))) { warea = el.getAttribute("data-pw"); witem = 0; paintWorry(); return; }
    if ((el = e.target.closest("[data-pi]"))) { witem = +el.getAttribute("data-pi"); paintWorry(); return; }
    if ((el = e.target.closest("[data-goz]"))) {
      var z = el.getAttribute("data-goz"), gf = el.getAttribute("data-gof"), gl = el.getAttribute("data-gol"), hi = gl ? { face: +gf, level: +gl } : null;
      if (cur.name === "home" && !ov.innerHTML) { zone = z; setTab("map"); setZone(z, hi); } else location.hash = "#/map?zone=" + z + (hi ? "&face=" + gf + "&level=" + gl : "");
      return;
    }
    if ((el = e.target.closest("[data-jq]"))) {
      var s = joinState(), k = el.getAttribute("data-jq"), v = el.getAttribute("data-jv");
      if (k === "q1") s.q1 = v;
      else if (k === "q2") s.q2 = [v];
      else { s.q3 = v === "none" ? [] : [v]; s.q3done = true; }
      saveJoin(s); render(true); return;
    }
    if ((el = e.target.closest("[data-jsend]"))) {
      var js = joinState(), bid = el.getAttribute("data-jsend");
      if (!js.c1 || !js.c2) { document.getElementById("jerr").textContent = jt("need"); return; }
      var bb = brandBy[bid], cc = counts(), seq = 427 + (cc["joined:" + bid] || 0);
      js.code = (bb.zones[0] || "J") + "-" + ("000" + seq).slice(-4); saveJoin(js); count("joined:" + bid);
      location.hash = "#/join/" + bid + "/4"; return;
    }
    if ((el = e.target.closest("[data-rep]"))) {
      if (el.getAttribute("data-rep") === "reset") { try { localStorage.removeItem("jbh-count"); localStorage.removeItem("jbh-unans"); } catch (q) {} }
      else {
        var c2 = counts(), seed = 7;
        var rnd = function (m) { seed = (seed * 9301 + 49297) % 233280; return Math.floor(seed / 233280 * m); };
        var add = function (key, v) { c2[key] = (c2[key] || 0) + v; };
        D.brands.forEach(function (b) {
          if (b.soon) return;
          add("qr:" + b.id, 20 + rnd(60)); add("brandview:" + b.id, 30 + rnd(80)); add("btn:" + b.id + ":buy", rnd(25)); add("btn:" + b.id + ":follow", rnd(20)); add("btn:" + b.id + ":line", rnd(10));
          add("joined:" + b.id, rnd(15)); add("show:" + b.id, 5 + rnd(40)); add("ask:" + b.id, rnd(30)); add("unans:" + b.id, rnd(4));
          b.products.forEach(function (p) { add("productview:" + p.id, rnd(40)); });
        });
        add("ask:hub", 40 + rnd(40)); add("unans:hub", 3 + rnd(5));
        try { localStorage.setItem("jbh-count", JSON.stringify(c2)); } catch (q) {}
      }
      render(true); return;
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
    if (e.target.id !== "cform") return; e.preventDefault();
    var inp = document.getElementById("ctext"), box = e.target.closest("#chat");
    send(box.getAttribute("data-scope") || null, inp.value);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if (ov.innerHTML) closeOverlay(); else if (tab) setTab(null); } });
  window.addEventListener("hashchange", function () { render(false); });

  fetch("../_shared/jbh-data.json").then(function (r) { return r.json(); }).then(function (data) {
    D = data;
    var n = 0;
    D.brands.forEach(function (b) { brandBy[b.id] = b; b.products.forEach(function (p) { p.brand = b.id; productBy[p.id] = p; tableOrder[p.id] = n++; }); });
    D.categories.forEach(function (c) { catBy[c.id] = c; });
    var qs = new URLSearchParams(location.search);
    if (qs.get("brand") && brandBy[qs.get("brand")]) {
      count("qr:" + qs.get("brand"));
      history.replaceState(null, "", location.pathname + "#/brand/" + qs.get("brand"));
    }
    /* 確かめ用（画面からは使わない） */
    window.JBH = { ver: "64", posText: posText, posHref: posHref, askAI: askAI, askScript: askScript, lastAsk: function () { return lastAsk; }, rankIds: rankIds, cleanText: cleanText, data: D };
    render(false);
  }).catch(function () { app.innerHTML = '<p class="pg">データを読み込めませんでした（http で開いてください）。</p>'; });
})();
