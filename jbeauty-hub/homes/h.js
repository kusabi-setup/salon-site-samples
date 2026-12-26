/* 6 案のホームで共通に使う読み込みと小物。データは ../_shared/jbh-data.json の 1 つだけ */
(function () {
  var H = window.H = {};
  H.L = localStorage.getItem("jbh-lang") || ((navigator.language || "").slice(0, 2) === "th" ? "th" : (navigator.language || "").slice(0, 2) === "ja" ? "ja" : "en");
  H.S = {
    ja: { brands12: "12 ブランド", explore: "ブランドを見る", contents: "もくじ", feature: "特集", now: "いまブースにいます", tapZone: "区画・棚を押すと、そこのブランドが出ます", entrance: "入口（未確認）", hello: "サワディーカー。今日は何を探していますか？", pick: "当てはまるものを選んでください", result: "ブースにあるおすすめです", again: "最初からえらぶ", seeAll: "すべてのブランド", search: "商品・ブランドをさがす", newTh: "タイ初上陸", made: "日本製", shop: "商品", all: "すべて", watch: "見る", swipe: "下へスクロール", items: "点", shelf: "棚", zone: "区画", soon: "準備中", openBrand: "このブランドへ", sample: "悩みに合うサンプルを 1 つ差し上げます", worry: "悩みで探す", cat: "カテゴリー", map: "配置図", home: "メイン", issue: "2027 年 2 月号", coverLine: "日本の美容を、手に取って", catLine: "何をお探しですか" },
    en: { brands12: "12 brands", explore: "See the brands", contents: "Contents", feature: "Feature", now: "You are at the booth", tapZone: "Tap an area or shelf to see its brands", entrance: "Entrance (TBC)", hello: "Sawasdee! What are you looking for today?", pick: "Choose what fits you", result: "Picks from the booth", again: "Start over", seeAll: "All brands", search: "Search products and brands", newTh: "New in Thailand", made: "Made in Japan", shop: "Products", all: "All", watch: "Watch", swipe: "Scroll down", items: "items", shelf: "Shelf", zone: "Area", soon: "Coming soon", openBrand: "Go to brand", sample: "Get one free sample for your concern", worry: "By concern", cat: "Categories", map: "Map", home: "Home", issue: "February 2027", coverLine: "Japanese beauty, in your hands", catLine: "What are you looking for?" },
    th: { brands12: "12 แบรนด์", explore: "ดูแบรนด์", contents: "สารบัญ", feature: "ฟีเจอร์", now: "คุณอยู่ที่บูธ", tapZone: "แตะโซนหรือชั้นวางเพื่อดูแบรนด์", entrance: "ทางเข้า (ยังไม่ยืนยัน)", hello: "สวัสดีค่ะ วันนี้กำลังมองหาอะไรอยู่คะ?", pick: "เลือกข้อที่ตรงกับคุณ", result: "สินค้าแนะนำในบูธ", again: "เริ่มใหม่", seeAll: "แบรนด์ทั้งหมด", search: "ค้นหาสินค้าและแบรนด์", newTh: "ใหม่ในไทย", made: "ผลิตในญี่ปุ่น", shop: "สินค้า", all: "ทั้งหมด", watch: "ดู", swipe: "เลื่อนลง", items: "รายการ", shelf: "ชั้น", zone: "โซน", soon: "เร็วๆ นี้", openBrand: "ไปที่แบรนด์", sample: "รับตัวอย่างฟรี 1 ชิ้นตามปัญหาของคุณ", worry: "ตามปัญหา", cat: "หมวดหมู่", map: "แผนผัง", home: "หน้าหลัก", issue: "ฉบับกุมภาพันธ์ 2027", coverLine: "ความงามแบบญี่ปุ่น ในมือคุณ", catLine: "กำลังมองหาอะไรอยู่?" }
  };
  H.t = function (o) { if (o == null) return ""; if (typeof o === "string") return o; return o[H.L] || o.en || o.ja || ""; };
  H.s = function (k) { return H.S[H.L][k]; };
  H.u = function (k) { return H.D.ui[H.L][k] || H.D.ui.ja[k]; };
  H.img = function (id) { return "../_shared/img/" + id + ".webp"; };
  H.ic = function (id, c) { return '<svg class="ic' + (c ? " " + c : "") + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; };
  H.brand = function (id) { return "../final/#/brand/" + id; };
  H.prod = function (id) { return "../final/#/product/" + id; };
  H.catUrl = function (id) { return "../final/#/cat/" + id; };
  H.zoneLabel = function (z) { var k = H.D.booth.zones.filter(function (x) { return x.id === z; })[0]; return (k && k.kind === "shelf" ? H.s("shelf") : H.s("zone")) + " " + z; };
  H.cat = function (id) { return H.D.categories.filter(function (c) { return c.id === id; })[0]; };
  H.products = function () { var o = []; H.D.brands.forEach(function (b) { (b.products || []).forEach(function (p) { o.push(Object.assign({ brand: b }, p)); }); }); return o; };
  H.pById = function (id) { return H.products().filter(function (p) { return p.id === id; })[0]; };
  H.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  H.lang = function (cls) {
    return '<div class="' + (cls || "lang") + '" role="group" aria-label="' + H.u("langLabel") + '">' + [["th", "ไทย"], ["en", "EN"], ["ja", "日本語"]].map(function (x) {
      return '<button type="button" data-lang="' + x[0] + '"' + (H.L === x[0] ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + ">" + x[1] + "</button>";
    }).join("") + "</div>";
  };
  H.boot = function (render, after) {
    fetch("../_shared/jbh-data.json").then(function (r) { return r.json(); }).then(function (D) {
      H.D = D;
      var go = function () { document.documentElement.lang = H.L; document.getElementById("app").innerHTML = render(); if (after) after(); };
      document.addEventListener("click", function (e) {
        var b = e.target.closest("[data-lang]"); if (!b) return;
        H.L = b.getAttribute("data-lang"); localStorage.setItem("jbh-lang", H.L); go();
      });
      go();
    });
  };
})();
