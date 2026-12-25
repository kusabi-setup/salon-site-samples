/* J-Beauty Hub（仮）モックの共通データ。T-1688 第 1 段階。
   出どころ: Pon さんの構想 PDF（2026-12-25, concept_1225.pdf）5 ページの表と写真。
   写真は PDF から抽出（各社公式サイトから見本用に借りたもの。本番で差し替え）。
   _note は画面に出さないメモ。dot. だけ 3 言語、他ブランドは日本語のみ。
   タイ語は AI の訳で、ネイティブの確認はしていない（訳は未確認）。 */
window.JBH = {
  event: {
    name: { ja: "JAPAN EXPO THAILAND 2027", en: "JAPAN EXPO THAILAND 2027", th: "JAPAN EXPO THAILAND 2027" },
    dates: { ja: "2027年2月26日〜28日", en: "Feb 26–28, 2027", th: "26–28 ก.พ. 2027" },
    venue: { ja: "セントラルワールド（バンコク）", en: "centralwOrld, Bangkok", th: "เซ็นทรัลเวิลด์ กรุงเทพฯ" },
    booth: "J-BEAUTY HUB",
    _note: "会期・会場は構想 PDF の記載。ブースの実寸・区画の並びは未確認（配置図は模式図）"
  },
  ui: {
    ja: {
      hubLead: "日本の美容メーカーが集まる共同ブース", byCat: "カテゴリーで探す", byBrand: "ブランドで探す", all: "すべて",
      brands: "ブランド", boothMap: "ブースの配置図", boothMapSub: "棚の記号でブランドを探せます", byWorry: "悩みで探す",
      today: "今日ブースにある商品", about: "このブランドについて", media: "使った写真・動画", where: "ブースのどこにあるか",
      shelf: "棚", area: "区画", buyAt: "買える場所", follow: "フォロー", askLine: "LINE で聞く", backHub: "J-BEAUTY のメインのページへ",
      features: "特長", howto: "使い方", forWho: "こんな人に合う", buyBooth: "ブースで買う", buyLater: "あとで買える場所",
      sameCat: "同じカテゴリーのほかの商品", price: "価格", priceTbd: "価格は会場でご確認ください", products: "商品", items: "点",
      openBrand: "ページを見る", soon: "準備中", web: "公式サイト", home: "メイン", cats: "カテゴリー", map: "配置図",
      hair: "髪", skin: "肌", makeup: "メイク", youAreHere: "このブランド", stepsTitle: "QR を読んだあとにできること",
      notLinked: "見本のため、つながっていません"
    },
    en: {
      hubLead: "A shared booth of Japanese beauty brands", byCat: "Browse by category", byBrand: "Browse by brand", all: "All",
      brands: "Brands", boothMap: "Booth map", boothMapSub: "Find a brand by its shelf letter", byWorry: "Find by concern",
      today: "At the booth today", about: "About the brand", media: "Photos & videos", where: "Where to find it",
      shelf: "Shelf", area: "Area", buyAt: "Where to buy", follow: "Follow", askLine: "Ask on LINE", backHub: "Back to J-BEAUTY main page",
      features: "Highlights", howto: "How to use", forWho: "Good for", buyBooth: "Buy at the booth", buyLater: "Where to buy later",
      sameCat: "More in this category", price: "Price", priceTbd: "Please check the price at the booth", products: "Products", items: "items",
      openBrand: "View page", soon: "Coming soon", web: "Official site", home: "Main", cats: "Categories", map: "Map",
      hair: "Hair", skin: "Skin", makeup: "Makeup", youAreHere: "This brand", stepsTitle: "After scanning the QR",
      notLinked: "Not connected in this sample"
    },
    th: {
      hubLead: "บูธรวมแบรนด์ความงามจากญี่ปุ่น", byCat: "ค้นหาตามหมวดหมู่", byBrand: "ค้นหาตามแบรนด์", all: "ทั้งหมด",
      brands: "แบรนด์", boothMap: "แผนผังบูธ", boothMapSub: "ดูแบรนด์จากรหัสชั้นวาง", byWorry: "ค้นหาตามปัญหา",
      today: "สินค้าที่บูธวันนี้", about: "เกี่ยวกับแบรนด์", media: "รูปและวิดีโอจากผู้ใช้", where: "อยู่ตรงไหนในบูธ",
      shelf: "ชั้นวาง", area: "โซน", buyAt: "ซื้อได้ที่ไหน", follow: "ติดตาม", askLine: "สอบถามทาง LINE", backHub: "กลับไปหน้าหลัก J-BEAUTY",
      features: "จุดเด่น", howto: "วิธีใช้", forWho: "เหมาะกับใคร", buyBooth: "ซื้อที่บูธ", buyLater: "ซื้อภายหลังได้ที่",
      sameCat: "สินค้าอื่นในหมวดเดียวกัน", price: "ราคา", priceTbd: "กรุณาสอบถามราคาที่บูธ", products: "สินค้า", items: "รายการ",
      openBrand: "ดูหน้าแบรนด์", soon: "เร็วๆ นี้", web: "เว็บไซต์ทางการ", home: "หน้าหลัก", cats: "หมวดหมู่", map: "แผนผัง",
      hair: "ผม", skin: "ผิว", makeup: "เมคอัพ", youAreHere: "แบรนด์นี้", stepsTitle: "หลังสแกน QR",
      notLinked: "ตัวอย่างนี้ยังไม่ได้เชื่อมต่อ"
    }
  },
  categories: [
    { id: "skin", ja: "スキンケア", en: "Skincare", th: "สกินแคร์", ic: "drop" },
    { id: "makeup", ja: "メイク", en: "Makeup", th: "เมคอัพ", ic: "lip" },
    { id: "hair", ja: "ヘアケア", en: "Hair care", th: "ดูแลเส้นผม", ic: "comb" },
    { id: "lashnail", ja: "まつげ・ネイル", en: "Lashes & nails", th: "ขนตาและเล็บ", ic: "lash" },
    { id: "device", ja: "美容家電", en: "Beauty devices", th: "เครื่องใช้ความงาม", ic: "dryer" },
    { id: "acc", ja: "ヘア小物", en: "Hair accessories", th: "เครื่องประดับผม", ic: "ribbon" }
  ],
  _categoriesNote: "カテゴリー案は構想 PDF のもの（Pon さん側で置いた案）",
  booth: {
    _note: "区画 A〜F・棚 G〜L は 12/14 の割り当て表（構想 PDF）。並び・大きさは未確認のため模式図",
    zones: [
      { id: "A", kind: "area" }, { id: "B", kind: "area" }, { id: "C", kind: "area" },
      { id: "D", kind: "area" }, { id: "E", kind: "area" }, { id: "F", kind: "area" },
      { id: "G", kind: "shelf" }, { id: "H", kind: "shelf" }, { id: "I", kind: "shelf" },
      { id: "J", kind: "shelf" }, { id: "K", kind: "shelf" }, { id: "L", kind: "shelf" }
    ]
  },
  brands: [
    {
      id: "dot", name: "dot.", kana: { ja: "ドット", en: "dot.", th: "ดอท" }, zones: ["L"], cats: ["hair"],
      one: { ja: "カラーした髪のためのヘアケア", en: "Hair care made for color-treated hair", th: "ผลิตภัณฑ์ดูแลผมสำหรับผมทำสี" },
      about: {
        ja: ["サロンでカラーをした髪のために作ったヘアケアです。", "シャンプーとヘアオイルで、毎日の手入れを続けやすくしています。", "日本のブランドで、タイでの販売はこれからです。"],
        en: ["Hair care created for hair colored at the salon.", "A shampoo and a hair oil that make daily care easy to keep up.", "A Japanese brand, now starting out in Thailand."],
        th: ["ผลิตภัณฑ์ดูแลผมที่ออกแบบมาสำหรับผมที่ทำสีจากร้านทำผม", "แชมพูและแฮร์ออยล์ที่ช่วยให้ดูแลผมได้ง่ายทุกวัน", "แบรนด์ญี่ปุ่นที่เพิ่งเริ่มต้นในประเทศไทย"]
      },
      _aboutNote: "3 行紹介は仮の文（構想 PDF の「カラーした髪のためのヘアケア」から起こした）。dot. の素材で差し替え。タイ語・英語は訳は未確認",
      cover: "dot-cover", web: "https://psmakuake.com", ig: "dot.care_official", tiktok: null,
      media: ["dot-cover", "dot-ccs", "dot-mas", "dot-oil"],
      _mediaNote: "使った写真・動画は見本。実際は Instagram/TikTok の投稿を入れる（未収集）",
      shops: { ja: "準備中（会期後に掲載）", en: "Coming soon (after the expo)", th: "เร็วๆ นี้ (หลังงาน)" },
      products: [
        {
          id: "dot-ccs", name: "Color Care Shampoo", img: "dot-ccs", cat: "hair", price: null,
          short: { ja: "カラー後の髪を洗うシャンプー", en: "Shampoo for color-treated hair", th: "แชมพูสำหรับผมทำสี" },
          features: {
            ja: ["カラーをした髪のために作ったシャンプー", "泡立ちがよく、毎日使える", "dot. のシリーズで最初に使う 1 本"],
            en: ["Made for hair that has been colored", "Rich lather, gentle enough for every day", "The first step in the dot. series"],
            th: ["ออกแบบมาเพื่อผมที่ทำสี", "ฟองนุ่ม ใช้ได้ทุกวัน", "ขั้นตอนแรกของซีรีส์ dot."]
          },
          howto: {
            ja: "髪をぬらして手に適量をとり、泡立てて地肌から洗い、よくすすぎます。",
            en: "Wet your hair, lather a small amount, wash from the scalp, then rinse well.",
            th: "ทำผมให้เปียก ใช้แชมพูปริมาณพอเหมาะ ตีฟองแล้วสระจากหนังศีรษะ จากนั้นล้างออกให้สะอาด"
          },
          forWho: {
            ja: ["サロンでカラーをしている人", "色が抜けるのが気になる人"],
            en: ["People who color their hair at a salon", "People who worry about color fading"],
            th: ["คนที่ทำสีผมที่ร้าน", "คนที่กังวลว่าสีผมจะซีดเร็ว"]
          },
          _note: "特長・使い方・合う人は仮の文（シャンプー一般の内容）。価格・容量は未確認。dot. の素材で差し替え。タイ語は訳は未確認"
        },
        {
          id: "dot-mas", name: "Murasaki Ash Shampoo", img: "dot-mas", cat: "hair", price: null,
          short: { ja: "アッシュ系のカラー向けのシャンプー", en: "Shampoo for ash-toned color", th: "แชมพูสำหรับผมสีโทนแอช" },
          features: {
            ja: ["アッシュ系のカラーをした髪に", "紫（ムラサキ）のシャンプー", "Color Care Shampoo と使い分けられる"],
            en: ["For ash-toned hair color", "A purple (murasaki) shampoo", "Use in turn with Color Care Shampoo"],
            th: ["สำหรับผมทำสีโทนแอช", "แชมพูสีม่วง (มุราซากิ)", "ใช้สลับกับ Color Care Shampoo ได้"]
          },
          howto: {
            ja: "髪をぬらして泡立て、全体になじませてからすすぎます。",
            en: "Lather into wet hair, spread evenly, then rinse.",
            th: "ตีฟองบนผมที่เปียก ให้ทั่วทั้งศีรษะ แล้วล้างออก"
          },
          forWho: {
            ja: ["アッシュやベージュ系のカラーの人", "黄みが出るのが気になる人"],
            en: ["People with ash or beige hair color", "People who don't want brassy tones"],
            th: ["คนที่ทำสีผมโทนแอชหรือเบจ", "คนที่ไม่อยากให้ผมออกสีเหลือง"]
          },
          _note: "仮の文。「ムラサキ」「アッシュ」は商品名から。効果の言い回しは化粧品表現の確認が要る（Pon さん側で確認と構想 PDF にあり）"
        },
        {
          id: "dot-oil", name: "Hair Oil Serum", img: "dot-oil", cat: "hair", price: null,
          short: { ja: "洗い流さないヘアオイル", en: "Leave-in hair oil", th: "แฮร์ออยล์แบบไม่ต้องล้างออก" },
          features: {
            ja: ["乾かす前にも、乾かしたあとにも使える", "毛先のまとまりに", "持ち歩ける大きさ"],
            en: ["Use before or after drying", "Helps tame the ends", "Easy to carry"],
            th: ["ใช้ได้ทั้งก่อนและหลังเป่าผม", "ช่วยให้ปลายผมเรียบ", "พกพาสะดวก"]
          },
          howto: {
            ja: "タオルで水気をとった髪の毛先を中心に、1〜2 プッシュなじませます。",
            en: "After towel-drying, smooth 1–2 pumps through the ends.",
            th: "หลังเช็ดผมหมาด ๆ ชโลม 1–2 ปั๊มที่ปลายผม"
          },
          forWho: {
            ja: ["毛先のパサつきが気になる人", "カラーした髪の手ざわりを整えたい人"],
            en: ["People with dry ends", "People who want smoother colored hair"],
            th: ["คนที่ปลายผมแห้ง", "คนที่อยากให้ผมทำสีนุ่มขึ้น"]
          },
          _note: "仮の文。「持ち歩ける大きさ」は写真からの推測で未確認。プッシュ数も未確認"
        }
      ]
    },
    { id: "kose", name: "KOSE", kana: { ja: "コーセー" }, zones: ["A"], cats: ["skin"], one: { ja: "スキンケア・メイク。タイに公式サイトがあります" }, cover: "kose", web: "https://kose-th.com", ig: "kosethailand.official",
      products: [{ id: "kose-1", name: "雪肌精 クリアウェルネス ナチュラル ドリップ", img: "kose-p1", cat: "skin" }, { id: "kose-2", name: "雪肌精 クリアウェルネス ピュア コンク", img: "kose-p2", cat: "skin" }, { id: "kose-3", name: "ONE BY KOSÉ メラノショット W", img: "kose-p3", cat: "skin" }] },
    { id: "canmake", name: "CANMAKE", kana: { ja: "キャンメイク" }, zones: ["B", "E"], cats: ["makeup"], one: { ja: "プチプラのメイク。チーク・アイシャドウ・リップ" }, cover: "canmake", web: "https://canmake.com", ig: "canmaketokyo", tiktok: "canmaketokyo_official",
      products: [{ id: "canmake-1", name: "チーク", img: "canmake", cat: "makeup" }, { id: "canmake-2", name: "アイメイク", img: "canmake-p2", cat: "makeup" }, { id: "canmake-3", name: "リップ", img: "canmake-p3", cat: "makeup" }] },
    { id: "cezanne", name: "CEZANNE", kana: { ja: "セザンヌ" }, zones: ["B", "E"], cats: ["makeup"], one: { ja: "プチプラのベースメイクとメイク" }, cover: "cezanne", web: "https://cezanne.co.jp", ig: "cezannecosmetics",
      products: [{ id: "cezanne-1", name: "セラムクッションファンデーション", img: "cezanne", cat: "makeup" }, { id: "cezanne-2", name: "皮脂テカリ防止下地 50", img: "cezanne-p2", cat: "makeup" }, { id: "cezanne-3", name: "影色リップメイカー", img: "cezanne-p3", cat: "makeup" }] },
    { id: "dup", name: "D-UP", kana: { ja: "ディーアップ" }, zones: ["B", "E"], cats: ["makeup", "lashnail"], one: { ja: "アイメイクとネイル" }, cover: "dup", web: "https://d-up.co.jp", ig: "dupbeauty",
      products: [{ id: "dup-1", name: "マスカラ", img: "dup", cat: "makeup" }, { id: "dup-2", name: "アイライナー", img: "dup-p2", cat: "makeup" }] },
    { id: "kinujo", name: "KINUJO", kana: { ja: "絹女" }, zones: ["D", "F"], cats: ["device"], one: { ja: "ヘアアイロンとドライヤー" }, cover: "kinujo", web: "https://kinujo.jp", ig: "kinujo.jp",
      products: [{ id: "kinujo-1", name: "ストレートアイロン", img: "kinujo", cat: "device" }, { id: "kinujo-2", name: "ヘアドライヤー", img: "kinujo-p2", cat: "device" }] },
    { id: "roland", name: "Cosmetex Roland", kana: { ja: "コスメテックスローランド" }, zones: ["G"], cats: ["hair", "skin"], one: { ja: "ヘアケア・スキンケア・ボディケアを多くのブランドで" }, cover: "roland", web: "https://c-roland.co.jp", ig: "cosmetexroland", tiktok: "cosmetexroland.japan",
      products: [{ id: "roland-1", name: "AIRY & EASY", img: "roland-p1", cat: "hair" }, { id: "roland-2", name: "B:ample", img: "roland-p2", cat: "skin" }, { id: "roland-3", name: "美容原液", img: "roland-p3", cat: "skin" }] },
    { id: "historic", name: "HISTORIC", kana: { ja: "Miss eye d'or／oui nails" }, zones: ["J"], cats: ["lashnail"], one: { ja: "まつげとネイル。使い切りの商品が入口" }, cover: "historic", web: "https://historic.jp", ig: "historic_official",
      products: [{ id: "historic-1", name: "oui nails", img: "historic-p2", cat: "lashnail" }] },
    { id: "kamipita", name: "KAMIPITA", kana: { ja: "カミピタ" }, zones: ["K"], cats: ["acc"], one: { ja: "あとがつきにくい髪留め。日本製" }, cover: "kamipita", web: "https://kamipita.com", ig: "kamipitajapan",
      products: [{ id: "kamipita-1", name: "ベロア カチューシャ", img: "kamipita", cat: "acc" }, { id: "kamipita-2", name: "ベロア ミドルリボン", img: "kamipita-p1", cat: "acc" }] },
    { id: "poho", name: "Pure et Pro", kana: { ja: "POHO+" }, zones: ["K"], cats: ["skin"], one: { ja: "塗り直しやすい日焼け止め。スティックとリップ" }, cover: "poho", web: "https://pureetpro.com", ig: "poho_plus",
      products: [{ id: "poho-1", name: "POHO+ UV CUT スティック", img: "poho-p1", cat: "skin" }] },
    { id: "hono", name: "HONO", kana: { ja: "ホノヲヲ" }, zones: ["L"], cats: ["skin"], one: { ja: "サロン専売のスキンケア" }, cover: "hono", web: "https://hono.co.jp", ig: "hono_wowo",
      products: [{ id: "hono-1", name: "MC クレンジングマッサージジェル", img: "hono", cat: "skin" }] },
    { id: "st", name: "S.T. Thailand", kana: { ja: "" }, zones: ["L"], cats: [], one: { ja: "準備中" }, cover: null, web: null, ig: null, soon: true, products: [],
      _note: "エステーのタイの会社と見ている（未確認）。公式サイト・IG・商品は未確認" }
  ],
  worries: [
    { id: "hair", items: [{ ja: "カラーの色が抜ける", p: "dot-ccs" }, { ja: "毛先がパサつく", p: "dot-oil" }, { ja: "髪のあとがつく", p: "kamipita-1" }] },
    { id: "skin", items: [{ ja: "日焼けが気になる", p: "poho-1" }, { ja: "乾燥する", p: "kose-2" }] },
    { id: "makeup", items: [{ ja: "テカリが気になる", p: "cezanne-2" }, { ja: "目元をはっきり", p: "dup-1" }] }
  ],
  _worriesNote: "悩みと商品の結び付けは見本（第 1 段階ではメインのページの入口だけ）"
};
