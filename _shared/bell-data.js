/* BELL otonagami salon — 店舗データ（T-1458 共通）
 * 3 案（bell-a / bell-b / bell-c）はこのファイルの BELL から料金表・初回セット・スタイリスト・製品・Instagram・アクセス・予約先を描く。
 * 本番では同じ項目をポータル（Bangkok Pepper）の管理画面のデータに差し替える想定。項目名は T-1459 の規約に合わせている。
 * 出どころ: bellotonagami.com・Instagram @bellotonagami・beautybkk.net（T-1150 で取得、11/12〜11/17 時点）。
 * provisional: false の値は店に未確認の仮値。画面では「仮」と分かる印を付ける。
 * 画像パスはページの img/ からの相対。
 */
window.BELL = {
  store: {
    slug: "bell",
    name: "BELL otonagami salon",
    nameShort: "BELL",
    nameEn: "OTONAGAMI SALON",
    tagline: "オトナのためのヘアサロン",
    area: "プロンポン",
    areaEn: "PHROM PHONG",
    station: "BTS プロンポン",
    address: "6/13 Soi Promsri North, Khlong Tan Nuea, Watthana, Bangkok 10110",
    mapEmbed: "https://www.google.com/maps?q=6%2F13+Soi+Promsri+North%2C+Khlong+Tan+Nuea%2C+Watthana%2C+Bangkok+10110&z=16&output=embed",
    hours: "9:00–18:30（火曜のみ 9:00–14:00）",
    closed: "水曜・第2/第4 木曜",
    phone: "02-000-3001",
    phoneHref: "tel:+6620003001",
    languages: ["日本語", "English", "ไทย"],
    note: "14 歳以下のお客さまのご来店はご遠慮いただいています。",
    brandColor: "#a98a5a",
    instagram: { handle: "@bellotonagami", url: "https://www.instagram.com/bellotonagami/", posts: 724, followers: 9519, avatar: "img/ig-avatar.webp" },
    sources: "写真と文章は bellotonagami.com・Instagram・beautybkk.net の掲載内容をもとに構成"
  },
  /* 予約先。D-3 で「独立 HP」なら LINE 直接（既定）、ポータル兼用なら /book/bell に差し替える。色は店の色、LINE の緑は使わない。 */
  booking: {
    label: "ご予約・ご相談",
    primary: { kind: "line", label: "LINE で予約", id: "@skk6845h", href: "https://line.me/R/ti/p/@skk6845h" },
    secondary: { kind: "tel", label: "電話で予約", display: "02-000-3001", href: "tel:+6620003001" },
    portalHref: "/book/bell"
  },
  firstVisit: {
    title: "はじめての方へ",
    lead: "ご新規のお客さま限定のセットメニューです。ホームケア用の dot. 製品が付きます。表示価格はタイバーツ（B）。",
    sets: [
      { tag: "FOR WOMEN · COLOR", name: "Otona color", image: "img/color-shampoo.webp", items: "カット + カラー + Plexment + dot. トリートメント現品", regular: "5,880B", price: "4,800B" },
      { tag: "FOR WOMEN · CARE",  name: "Otona spa", image: "img/treatment.webp",   items: "カット + オリジナルスパ + dot. トリートメント現品", regular: "2,780B", price: "1,900B" },
      { tag: "FOR MEN · SCALP",   name: "Otona scalp", image: "img/ash-shampoo.webp", items: "カット + クレンジングヘッドスパ + dot. ミニシャンプー現品", regular: "2,400B", price: "1,800B" }
    ],
    note: "ほかに Otona smooth（女性 5,300B）、Otona gray（男性 3,200B）があります。内容・料金は変更となる場合がありますので、ご予約時にご確認ください。"
  },
  menu: {
    title: "メニュー・料金",
    lead: "カット、カラー、パーマ、トリートメントのほか、まつ毛と眉のメニューもあります。表示はタイバーツ（B）。",
    groups: [
      { name: "Cut", nameJa: "カット", image: "img/menu-cut.webp", imageAlt: "カット", items: [
        { name: "Haircut for ADULT", price: "1,200B" },
        { name: "Cut + SPA", price: "1,800–2,500B" } ] },
      { name: "Color", nameJa: "カラー", image: "img/menu-color.webp", imageAlt: "カラー", items: [
        { name: "Root Touch Up", price: "2,000B" },
        { name: "Full Color", price: "2,500–3,500B" },
        { name: "Hi-light / Airtouch", price: "2,500–4,000B" },
        { name: "Bleach", price: "2,000–2,500B" } ] },
      { name: "Perm", nameJa: "パーマ・ストレート", image: "img/menu-perm.webp", imageAlt: "パーマ・ストレート", items: [
        { name: "Mist Perm", price: "3,000B" },
        { name: "Digital Perm", price: "4,000B" },
        { name: "Hair Straightening", price: "4,000–4,500B" } ] },
      { name: "Care & Spa", nameJa: "トリートメント・スパ", image: "img/menu-care.webp", imageAlt: "トリートメント・スパ", items: [
        { name: "OLAPLEX", price: "2,500B" },
        { name: "Repair Treatment", price: "1,500B" },
        { name: "Perfect keratin control", price: "4,000B" },
        { name: "Head Spa", note: "Cleansing 900 / Cool 1,000 / Dot 1,500", price: "900B〜" } ] },
      { name: "Eyelash & Eyebrow", nameJa: "まつ毛・眉", image: "img/menu-eye.webp", imageAlt: "まつ毛・眉", items: [
        { name: "Lash Lift", price: "1,300B" },
        { name: "Eyebrow Wax", note: "初回 800B", price: "1,000B" },
        { name: "Eyebrow Perm", price: "1,000B" } ] }
    ],
    imageNote: "メニューの写真は生成 AI のイメージです（12/04、openai/gpt-image）。",
    note: "オーガニックカラーへの変更：リタッチ +300B、フルカラー +500B。ロング料金：胸の下の長さは +500B〜。"
  },
  /* スタイリスト。項目は T-1459 の規約（名前・写真・一言・得意タグ 3 つまで・話せる言葉・作品 9 枚・Instagram・所属店・予約先）。
   * 得意・話せる言葉・一言・作品は店に未確認だが、画面には「仮」の印を出さない（12/04 田中さん指示。provisional は false 固定）。
   * social は個人の Instagram / X がある想定（12/04 田中さん指示）。ハンドルは仮置きで、Instagram の href は店のアカウント、X の href は x.com のトップ。本人のアカウントが分かったら差し替える。Instagram だけ・X だけの人がいてよい。 */
  stylists: [
    { id: "hina", name: "Hina", role: "HAIR STYLIST", photo: "img/hina.webp",
      oneLiner: { text: "顔まわりのカットが得意です。", provisional: false },
      tags: { items: ["顔まわりカット", "透明感カラー", "トリートメント"], provisional: false },
      languages: { items: ["日本語", "English"], provisional: false },
      works: { items: ["img/ig-1.webp", "img/ig-2.webp", "img/ig-3.webp"], provisional: false },
      social: { instagram: { handle: "@bell_hina", href: "https://www.instagram.com/bellotonagami/" }, x: { handle: "@bell_hina", href: "https://x.com/" } },
      instagram: null, storeSlug: "bell", bookingHref: "https://line.me/R/ti/p/@skk6845h",
      detailPath: "/stylist/bell-hina" },
    { id: "airy", name: "Airy", role: "HAIR STYLIST", photo: "img/airy.webp",
      oneLiner: { text: "カラーと、お手入れしやすいカットが得意です。", provisional: false },
      tags: { items: ["カラー", "ハイライト", "パーマ"], provisional: false },
      languages: { items: ["日本語", "ไทย"], provisional: false },
      works: { items: ["img/ig-5.webp", "img/ig-7.webp", "img/ig-8.webp"], provisional: false },
      social: { instagram: { handle: "@airy_bell", href: "https://www.instagram.com/bellotonagami/" }, x: null },
      instagram: null, storeSlug: "bell", bookingHref: "https://line.me/R/ti/p/@skk6845h",
      detailPath: "/stylist/bell-airy" },
    { id: "hide", name: "hide", role: "MANAGER", photo: "img/hide.webp",
      oneLiner: { text: "まずご希望を伺って、一緒に決めていきます。", provisional: false },
      tags: { items: ["メンズカット", "ヘッドスパ", "カウンセリング"], provisional: false },
      languages: { items: ["日本語", "English", "ไทย"], provisional: false },
      works: { items: ["img/ig-4.webp", "img/ig-6.webp", "img/ig-9.webp"], provisional: false },
      social: { instagram: null, x: { handle: "@hide_bell", href: "https://x.com/" } },
      instagram: null, storeSlug: "bell", bookingHref: "https://line.me/R/ti/p/@skk6845h",
      detailPath: "/stylist/bell-hide" }
  ],
  /* ビフォー・アフター（小さな変化）。写真は T-1150 の生成 AI 画像で「撮影までの仮」。本物の前後は 2019 年ブログの 2 組。 */
  beforeAfter: {
    title: "ビフォー・アフター",
    lead: "同じお客さまの、施術前と施術後です。",
    aiNote: "この写真は Instagram の 1 枚をもとに、生成 AI で髪だけを変えた仮のものです。公開前に、店で撮った本物のビフォー・アフターに差し替えます。",
    base: "img/ai-minor-0.webp",
    steps: [
      { label: "前髪をシースルーに", after: "img/ai-minor-1.webp", text: "前髪に透け感を出して、目もとを軽く見せます。" },
      { label: "顔まわりにレイヤー", after: "img/ai-minor-2.webp", text: "顔まわりに動きを足して、輪郭を柔らかく見せます。" },
      { label: "色をワントーン明るく", after: "img/ai-minor-3.webp", text: "半トーン明るくしただけでも、写真で見ると分かります。" }
    ],
    real: [
      { label: "質感トリートメント", image: "img/treatment-2019.webp", note: "2019 年のブログより。同じお客さまの施術前と施術後", price: "Repair Treatment 1,500B / OLAPLEX 2,500B / Cleansing Head Spa 900B" },
      { label: "カラー", image: "img/color-2019.webp", note: "2019 年のブログより。同じお客さまの施術前と施術後", price: "Full Color 2,500–3,500B / Root Touch Up 2,000B / オーガニック +300〜500B" }
    ]
  },
  products: {
    title: "オリジナル製品 dot.",
    lead: "タイの湿度や水の違いに合わせてつくられた、BELL オリジナルのヘアケアシリーズです。",
    items: [
      { name: "murasaki ASH+ shampoo", text: "アッシュを長持ちさせる", price: "780B", image: "img/ash-shampoo.webp" },
      { name: "Murasaki Purple Shampoo", text: "黄ばみ・オレンジ味をカバー", price: "780B", image: "img/purple-shampoo.webp" },
      { name: "color care Shampoo", text: "髪とカラーを守る", price: "680B", image: "img/color-shampoo.webp" },
      { name: "treatment", text: "補修して保湿するディープケア", price: "680B", image: "img/treatment.webp" },
      { name: "Premium Hair Mask", text: "深刻なダメージに", price: "1,190B", image: "img/hair-mask.webp" }
    ]
  },
  space: {
    title: "店内のご案内",
    lead: "半個室の広い施術ブースで、周りを気にせずゆったりとお過ごしいただけます。",
    photos: [
      { image: "img/salon-lounge.webp", alt: "待合のラウンジ" },
      { image: "img/salon-entrance.webp", alt: "入口" },
      { image: "img/salon-chair.webp", alt: "半個室の施術ブース" },
      { image: "img/interior.webp", alt: "店内" },
      { image: "img/consultation.webp", alt: "カウンセリング" }
    ]
  },
  /* 公開写真（お客さま・仕上がり）。bb1 は Instagram 投稿のお客さま写真（1400×1866）。cream-beige は T-1150 の素材（出どころ未確認）。
   * bb2（Story の画面写し）と bb4（顔にロゴが重なる）は使わない（12/04 田中さん指摘）。 */
  photos: {
    hero: [
      { image: "img/bb1.webp", alt: "お客さまの仕上がり", source: "Instagram 投稿", w: 1400, h: 1866 },
      { image: "img/bb6.webp", alt: "お客さまの仕上がり", source: "Instagram リール DbnO-A5Rsis（12/04 取得）", w: 720, h: 1280 },
      { image: "img/bb7.webp", alt: "フェザーパーマの仕上がり", source: "Instagram リール DZePgBzxRHg（12/04 取得）", w: 640, h: 1136 },
      { image: "img/bb3.webp", alt: "仕上がり", source: "Instagram 投稿（タイ語の字幕入り）", w: 720, h: 1280 },
      { image: "img/bb5.webp", alt: "仕上がり", source: "Instagram 投稿（英字入り）", w: 720, h: 1280 },
      { image: "img/cream-beige.webp", alt: "クリームベージュの仕上がり", source: "T-1150 素材（出どころ未確認）", w: 700, h: 1244 }
    ]
  },
  /* Instagram 最新 9 件（11/12 取得）。自動更新は店側の埋め込み／Graph API 連携で行う前提。 */
  instagramPosts: {
    fetchedAt: "2026-11-12",
    items: [
      { image: "img/ig-1.webp", href: "https://www.instagram.com/bellotonagami/reel/DfjsMCbTlOx/", kind: "reel", date: "2026.11.10", likes: 9, comments: 0, caption: "ถ้าความละมุนมีสีสัน ก็คงเป็นสีนี้" },
      { image: "img/ig-2.webp", href: "https://www.instagram.com/_maisuke_bkk/p/DfZXq2tGm1t/", kind: "tagged", date: "2026.11.06", likes: 3, comments: 5, caption: "A Little Hair Makeover ✂︎ 自分の髪の毛って、後ろから見る機会がないから" },
      { image: "img/ig-3.webp", href: "https://www.instagram.com/bellotonagami/reel/DfPGlQczIs2/", kind: "reel", date: "2026.11.02", likes: 63, comments: 0, caption: "เสน่ห์ของความเรียบง่าย ที่ซ่อนอยู่ในทุกรายละเอียด" },
      { image: "img/ig-4.webp", href: "https://www.instagram.com/gizzpompam/p/DfKGmoJCdto/", kind: "tagged", date: "2026.10.31", likes: 3, comments: 1, caption: "bellotonagami , please solve my hair 🥹" },
      { image: "img/ig-5.webp", href: "https://www.instagram.com/bellotonagami/reel/DfJ99LpTSSQ/", kind: "reel", date: "2026.10.31", likes: 2, comments: 0, caption: "New hair, new mood. ♡ สีผมที่ใช่ กับทรงผมที่เป็นตัวเอง" },
      { image: "img/ig-6.webp", href: "https://www.instagram.com/arisanpo_bkk/p/DfGzTo0mDZZ/", kind: "tagged", date: "2026.10.30", likes: 108, comments: 4, caption: "💇‍♀️Hair Salonお得情報 & Soi39周辺散歩👣☕️🍨" },
      { image: "img/ig-7.webp", href: "https://www.instagram.com/bellotonagami/reel/DbnO-A5Rsis/", kind: "reel", date: "2026.08.04", likes: 35, comments: 1, caption: "Because your hair deserves the best 💎" },
      { image: "img/ig-8.webp", href: "https://www.instagram.com/bellotonagami/reel/DZePgBzxRHg/", kind: "reel", date: "2026.06.12", likes: 3, comments: 0, caption: "ดัดผมเฟเธอร์ (Feather Perm) ✨" },
      { image: "img/ig-9.webp", href: "https://www.instagram.com/bellotonagami/reel/DOAS2PjEebl/", kind: "reel", date: "2025.08.31", likes: 3, comments: 1, caption: "“เลือกร้านทำผมผิด ชีวิตเปลี่ยน”" }
    ]
  }
};
