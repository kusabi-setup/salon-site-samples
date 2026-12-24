/* EC 版モックの商品データ（T-1665）。共有データ（../_shared/bp-data.js）は変えず、この版だけで持つ。
 * stores: 取り扱い店の slug の配列。空なら「どの店にも紐付かない」ポータルのセレクト商品。
 * 価格は THB。BELL の 4 点は documents/T-1458/bell-data.js の値、それ以外は仮（provisional）。 */
window.BP_PRODUCTS = [
  { id: "bell-ash", name: "murasaki ASH+ shampoo", brand: "dot.", cat: "shampoo", price: 780, size: "300mL", stores: ["bell"], img: "../_shared/img/bell/ash-shampoo.webp",
    copy: "アッシュを長持ちさせる", desc: "アッシュ系カラーの退色を抑える紫シャンプー。カラー後の 2 週目から週 2 回ほど、いつものシャンプーの代わりに。泡立ててから 2〜3 分おいて流すと色が入りやすい。",
    howto: ["予洗いをしっかり（1 分）", "泡立てて髪全体に広げ、2〜3 分おく", "ぬるま湯でよく流す。週 2 回が目安"], origin: "日本",
    note: { stylistId: "bell-hina", text: "バンコクの水は硬めなので、カラーの持ちが日本より短め。これを挟むと次の来店まで色がきれいに保てます。" } },
  { id: "bell-purple", name: "Murasaki Purple Shampoo", brand: "dot.", cat: "shampoo", price: 780, size: "300mL", stores: ["bell"], img: "../_shared/img/bell/purple-shampoo.webp",
    copy: "黄ばみ・オレンジ味をカバー", desc: "ブリーチやハイライトの黄ばみを抑える、濃いめの紫シャンプー。ベージュ・ミルクティー系の色味を長く楽しみたい方に。",
    howto: ["予洗いをしっかり", "泡立てて 3〜5 分おく（置きすぎると紫が残るので注意）", "週 1〜2 回"], origin: "日本" },
  { id: "bell-color", name: "color care Shampoo", brand: "dot.", cat: "shampoo", price: 680, size: "300mL", stores: ["bell"], img: "../_shared/img/bell/color-shampoo.webp",
    copy: "髪とカラーを守る", desc: "カラー後の毎日のシャンプーに。洗浄力をおさえ、色素の流出とパサつきを防ぐ。香りは控えめ。",
    howto: ["毎日のシャンプーとして", "ぬるめのお湯で洗う"], origin: "日本" },
  { id: "bell-mask", name: "Premium Hair Mask", brand: "dot.", cat: "treatment", price: 1190, size: "200g", stores: ["bell"], img: "../_shared/img/bell/hair-mask.webp",
    copy: "深刻なダメージに", desc: "ブリーチ毛・縮毛矯正後のための集中ケア。週 1〜2 回、シャンプー後に毛先中心になじませて 5 分。サロンのトリートメントの間をつなぐ。",
    howto: ["シャンプー後、水気を軽く取る", "毛先中心に塗り、5 分おく", "よく流す。週 1〜2 回"], origin: "日本",
    note: { stylistId: "bell-airy", text: "縮毛矯正をしたお客さまには、まずこれ 1 本をおすすめしています。" } },
  { id: "akru-vol-sh", name: "VOLUME シャンプー", brand: "Milbon", cat: "shampoo", price: 950, size: "200mL", stores: ["akru-asoke", "akru-chidlom", "akru-lumpini"], img: "../_shared/img/akru/product.webp", provisional: true,
    copy: "根元からふんわり", desc: "細い髪・ペタンとしやすい髪のためのシャンプー。根元の立ち上がりを作りながら、きしまずに洗える。",
    howto: ["根元を中心に泡立てる", "トリートメントは毛先だけに"], origin: "日本" },
  { id: "akru-vol-tr", name: "VOLUME トリートメント", brand: "Milbon", cat: "treatment", price: 1100, size: "200g", stores: ["akru-asoke", "akru-chidlom", "akru-lumpini"], img: "../_shared/img/akru/product.webp", provisional: true,
    copy: "軽さを残して、まとまる", desc: "VOLUME シャンプーと合わせて使う軽いトリートメント。重くならず、毛先のまとまりだけを足す。",
    howto: ["シャンプー後、毛先中心に", "1 分おいて流す"], origin: "日本" },
  { id: "cuus-kinujo", name: "KINUJO ストレートヘアアイロン", brand: "KINUJO", cat: "tools", price: 6900, size: "220V / 海外対応", stores: ["cuus-hair"], img: "../_shared/img/cuus/kinujo.webp", provisional: true,
    copy: "サロンの仕上がりを、家でも", desc: "絹女（きぬーじょ）。シルクプレートで水分を飛ばしすぎず、低めの温度でもまっすぐ伸びる。店で試してから買える。",
    howto: ["乾いた髪に", "160〜180℃ で、1 束を 1〜2 回通す"], origin: "日本", warranty: "1 年（店で受付）" },

  /* ---- どの店にも紐付かない: Bangkok Japanese Beauty セレクト ---- */
  { id: "sel-oil", name: "ヘアオイル（椿）", brand: "BJB セレクト", cat: "styling", price: 890, size: "60mL", stores: [], img: "img/hair-oil.webp", provisional: true,
    copy: "乾かす前に 2 滴。湿気でも広がらない", desc: "バンコクの湿気で広がる髪のために選んだ、椿油ベースの軽いオイル。ドライヤーの前に毛先へ 2 滴。ベタつかず、ツヤだけ残る。",
    howto: ["タオルドライ後、毛先に 2 滴", "乾かしてから、さらに 1 滴でツヤ出し"], origin: "日本" },
  { id: "sel-scalp-brush", name: "頭皮ブラシ", brand: "BJB セレクト", cat: "scalp", price: 650, size: "1 個", stores: [], img: "img/scalp-brush.webp", provisional: true,
    copy: "シャンプーのついでに頭皮をほぐす", desc: "やわらかいシリコンの突起で、シャンプー中に頭皮をマッサージ。汗をかきやすいバンコクでも、毛穴の汚れが落ちやすくなる。",
    howto: ["シャンプーを泡立ててから", "生え際から頭頂へ、ゆっくり動かす"], origin: "日本" },
  { id: "sel-boar-brush", name: "豚毛のヘアブラシ", brand: "BJB セレクト", cat: "tools", price: 1480, size: "全長 22cm", stores: [], img: "img/boar-brush.webp", provisional: true,
    copy: "とかすだけでツヤが出る", desc: "天然の豚毛と木の柄。静電気が起きにくく、頭皮の油分を毛先まで運んでツヤを出す。乾いた髪に。",
    howto: ["乾いた髪に、根元から毛先へ", "週 1 回、毛を洗って陰干し"], origin: "日本" },
  { id: "sel-uv-mist", name: "UV ヘアミスト", brand: "BJB セレクト", cat: "styling", price: 720, size: "80mL", stores: [], img: "img/uv-mist.webp", provisional: true,
    copy: "外に出る前に、髪にも日焼け止め", desc: "バンコクの強い日差しからカラーと髪を守るミスト。ベタつかず、髪型を崩さない。バッグに入るサイズ。",
    howto: ["外出前に髪全体へ", "2〜3 時間ごとにかけ直す"], origin: "日本" },
  { id: "sel-heat", name: "ヒートプロテクトスプレー", brand: "BJB セレクト", cat: "styling", price: 780, size: "120mL", stores: [], img: "img/heat-spray.webp", provisional: true,
    copy: "アイロンの前の 1 本", desc: "ドライヤーやアイロンの熱から髪を守る。毎朝アイロンを使う方に。",
    howto: ["乾いた髪に、アイロンの前に", "根元は避けて中間〜毛先へ"], origin: "日本" },
  { id: "sel-towel", name: "速乾ヘアタオル", brand: "BJB セレクト", cat: "tools", price: 490, size: "25×60cm", stores: [], img: "img/hair-towel.webp", provisional: true,
    copy: "ドライヤーの時間を半分に", desc: "吸水の速いマイクロファイバー。巻いて 5 分おくだけで、ドライヤーの時間が短くなり、熱のダメージも減る。",
    howto: ["シャンプー後、髪を包んで 5 分", "そのあとドライヤーで"], origin: "日本" }
];
window.BP_PRODUCT_CATS = [
  { id: "shampoo", label: "シャンプー" },
  { id: "treatment", label: "トリートメント" },
  { id: "styling", label: "オイル・スタイリング" },
  { id: "scalp", label: "頭皮ケア" },
  { id: "tools", label: "道具" }
];
