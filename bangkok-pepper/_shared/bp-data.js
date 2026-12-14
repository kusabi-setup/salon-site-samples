/* Bangkok Japanese Beauty モック共通データ — T-1459。編集しない。v2.1（12/11: stylists[].careerYears 追加）: 雰囲気の特集文・得意・座標・作品と人のひも付けを追加（meta.changes_v2）。各案は window.BP から描く。
 * 出どころは BP.meta.sources。店の説明文・連絡先は beautybkk.net の掲載内容、型はポンさんの別紙（1127）。
 * stylists の provisional:true は店に未確認の仮値、placeholder:true は「この店のスタイリスト情報は準備中」の空枠。
 * 画像パスは <案フォルダ>/index.html からの相対（../_shared/img/...）。 */
window.BP = {
 "meta": {
  "siteName": "Bangkok Japanese Beauty",
  "siteNameNote": "12/14 に Bangkok Pepper（仮）から改名。ロゴは今後決める",
  "generatedAt": "2026-12-10",
  "sources": [
   "beautybkk.net（店舗紹介・ヘアスタイル、2026-12-04 取得）",
   "サロンサイトの見本_全店_1127.pdf（ポンさん、8 つの型）",
   "Beauty Bangkok 掲載店 一覧シート（公開 URL のみ）",
   "T-1150／T-1458 のサンプル HP 素材（bell・ador・akru・cutman・cuus の写真）"
  ],
  "imgBase": "../_shared/img/",
  "geoNote": "店の座標は住所から機械的に求めた「おおよその位置」（precision: address=番地まで, soi=ソイの中心, manual=手で置いた, station=駅で代用）。同じ場所の店は少しずらしている。本番では店に確認した座標に置き換える。",
  "version": 2.1,
  "changes_v2": [
   "types[].heading/short/article（お客さま向けの呼び方と特集文。「型」という言葉は使わない）",
   "types[].designNote（旧 photo/text/color。HP 制作者向けの指針。画面に出さない）",
   "stores[].skills（得意。機械抽出の仮値）",
   "stylists[].skills（絞込用に正規化。tags は表示用）",
   "works[].stylistId（人の作品 18 件を追加、fromStylist:true）",
   "stores[].geo / stations[].geo（地図用）"
  ],
  "changes_v2_1": [
   "stylists[].careerYears: 美容師歴（年）。12/11 田中さんの依頼で項目を追加。いまは全員 null（店に未確認）。null のときは画面に「準備中」と出す",
   "works[].source に instagram.com を含む作品は Instagram からの引用。画面では Instagram のピクトを付けて元投稿へリンクする"
  ]
 },
 "types": [
  {
   "id": 1,
   "name": "大人・上質",
   "show": "落ち着きと品。大人が安心して任せられる店。",
   "benchmarks": [
    "kakimoto arms",
    "AFLOAT",
    "BEAUTRIUM"
   ],
   "heading": "落ち着いた大人のための店",
   "short": "大人向け",
   "article": {
    "tagline": "落ち着いた空間で、経験のあるスタイリストがじっくり担当します。",
    "lead": "仕事の前後や週末に、ゆっくり髪を整えたい方のための店です。席数を抑えた静かな店内で、カウンセリングに時間をかけ、髪の状態と生活に合わせて提案します。",
    "body": "30 代・40 代以上のお客さまが多く、流行を追いかけるよりも、手入れがしやすく品のあるスタイルを大切にしています。白髪ぼかしやグレイカラー、年齢とともに変わる髪質に合わせたカットの相談ができます。",
    "forWhom": [
     "仕上がりの品の良さを重視したい",
     "白髪や髪のボリュームの変化を相談したい",
     "落ち着いた店内でゆっくり過ごしたい"
    ],
    "firstVisit": [
     "普段のスタイリングにかける時間を伝えると、手入れのしやすさを含めて提案してもらえます",
     "白髪が気になる場合は、どのくらい自然に見せたいかを伝えてください"
    ],
    "note": "この種類の店の一般的な説明。店ごとの事実ではない。"
   },
   "designNote": {
    "photo": "人物か店内の写真を1枚。落ち着いた色味（暗め、またはベージュ）。",
    "text": "英字か短い一言を、大きく1つだけ。細めの書体。",
    "color": "ベージュ・黒・こげ茶。予約のボタンは同じ色調で1つ。",
    "note": "店の HP（8 つの見本）を作るときの見せ方の指針。お客さま向けの画面には出さない。"
   },
   "benchmarksNote": "日本の参考サロン。内部用。お客さま向けの画面には出さない。"
  },
  {
   "id": 2,
   "name": "デザイン・トレンド",
   "show": "技術とセンスで選ばれる店。雑誌の表紙のように。",
   "benchmarks": [
    "SHIMA",
    "PEEK-A-BOO",
    "SUNVALLEY"
   ],
   "heading": "デザインとトレンドに強い店",
   "short": "デザイン",
   "article": {
    "tagline": "骨格や雰囲気に合わせて、似合うスタイルを設計します。",
    "lead": "雑誌や SNS で見た髪型を、自分に合う形にして提案してくれる店です。日本のトップサロンで経験を積んだスタイリストが多く、カットの技術と流行の読み方に自信があります。",
    "body": "カウンセリングでは骨格・髪質・肌の色を見て、写真のスタイルをそのまま再現するのではなく、その人に似合うように調整します。作品写真が多い店が多いので、スタイリストの作品を見て選ぶのに向いています。",
    "forWhom": [
     "イメージを変えたい",
     "写真の髪型を自分に合わせて相談したい",
     "作品を見てスタイリストを選びたい"
    ],
    "firstVisit": [
     "なりたいイメージの写真を 2〜3 枚持っていくと話が早いです",
     "普段の服装や仕事の雰囲気を伝えると、似合わせの精度が上がります"
    ],
    "note": "この種類の店の一般的な説明。店ごとの事実ではない。"
   },
   "designNote": {
    "photo": "作品（モデル）の写真を、画面いっぱいに1枚。",
    "text": "ロゴだけ。説明の文は置かない。",
    "color": "白か黒。写真の色を邪魔しない。予約は下に小さく。",
    "note": "店の HP（8 つの見本）を作るときの見せ方の指針。お客さま向けの画面には出さない。"
   },
   "benchmarksNote": "日本の参考サロン。内部用。お客さま向けの画面には出さない。"
  },
  {
   "id": 3,
   "name": "カラー専門",
   "show": "色が主役。若くて今っぽい。",
   "benchmarks": [
    "SHACHU",
    "ALBUM",
    "K-two"
   ],
   "heading": "カラーが得意な店",
   "short": "カラー",
   "article": {
    "tagline": "色を専門にするスタイリストが、髪の状態を見て染めます。",
    "lead": "ブリーチやハイライト、透明感のあるカラーなど、色を中心にメニューを組んでいる店です。専門の技術を持ったスタッフがしっかりとヒアリングをして、髪の状態に合わせて薬剤を選び、確かな技術で染めます。",
    "body": "髪の明るさはブリーチで、色味はその上のカラーで作る、といった段取りを説明してくれます。ダメージを抑えるためのケアや、色を長持ちさせる自宅での手入れも相談できます。タイのお客さまも多く、タイ語や英語で対応できる店があります。",
    "forWhom": [
     "ブリーチやハイライトをしたい",
     "髪色を明るくしたいが傷みが心配",
     "色落ちまで含めて相談したい"
    ],
    "firstVisit": [
     "これまでのカラーやパーマの履歴（いつ・何を）を伝えると、薬剤選びが正確になります",
     "仕上がりの色の写真があれば見せてください。室内と屋外で見え方が違うことも相談できます"
    ],
    "note": "この種類の店の一般的な説明。店ごとの事実ではない。"
   },
   "designNote": {
    "photo": "髪の色がはっきり分かる、明るい写真。数枚を切り替えてもよい。",
    "text": "短い一言。タイのお客さまが多い店は、タイ語か英語を先に。",
    "color": "白地に、差し色を1つ。",
    "note": "店の HP（8 つの見本）を作るときの見せ方の指針。お客さま向けの画面には出さない。"
   },
   "benchmarksNote": "日本の参考サロン。内部用。お客さま向けの画面には出さない。"
  },
  {
   "id": 4,
   "name": "髪質改善・ケア",
   "show": "髪そのものの美しさを見せる。艶・手触り。",
   "benchmarks": [
    "DaB",
    "ZACC",
    "ENORE"
   ],
   "heading": "髪質改善・ケアが得意な店",
   "short": "髪質改善",
   "article": {
    "tagline": "くせやダメージを整えて、まとまる髪に近づけます。",
    "lead": "縮毛矯正や髪質改善トリートメント、ヘッドスパなど、髪そのものを整えるメニューに力を入れている店です。バンコクの湿気と水で広がりやすくなった髪の相談を、多く受けています。",
    "body": "髪の状態を見て、矯正で伸ばすのか、トリートメントで整えるのかを決めます。一度で終わらせず、数カ月かけて髪を育てる提案をする店もあります。艶や手触りの変化は、施術前後の写真で見せてもらえます。",
    "forWhom": [
     "湿気で髪が広がる、うねる",
     "カラーやブリーチで傷んだ髪を整えたい",
     "朝のスタイリングを楽にしたい"
    ],
    "firstVisit": [
     "毎朝の髪の悩み（どこが広がる、どこがうねる）を具体的に伝えてください",
     "過去の縮毛矯正やブリーチの時期は、薬剤を決めるのに必要な情報です"
    ],
    "note": "この種類の店の一般的な説明。店ごとの事実ではない。"
   },
   "designNote": {
    "photo": "髪のアップ（艶が分かる写真）か、短い動画。",
    "text": "「艶」「まとまる」など、結果が伝わる一言。",
    "color": "白や淡い色。余白を広く。ボタンは小さく。",
    "note": "店の HP（8 つの見本）を作るときの見せ方の指針。お客さま向けの画面には出さない。"
   },
   "benchmarksNote": "日本の参考サロン。内部用。お客さま向けの画面には出さない。"
  },
  {
   "id": 5,
   "name": "ナチュラル・隠れ家",
   "show": "静かで、やわらかい。小さな店の特別感。",
   "benchmarks": [
    "NERO",
    "nanuk",
    "HAIR ICI"
   ],
   "heading": "静かな隠れ家のような店",
   "short": "隠れ家",
   "article": {
    "tagline": "小さな店で、少人数のスタイリストがゆっくり担当します。",
    "lead": "住宅街やソイの奥にある、席数の少ない店です。担当が変わらず、毎回同じスタイリストに任せられる安心感があります。",
    "body": "オーナーが自分で切っている店が多く、カットからカラー、仕上げまで一人が通して担当します。自然光の入る店内で、他のお客さまと顔を合わせずに過ごせるところもあります。",
    "forWhom": [
     "大きな店が苦手",
     "毎回同じ人に担当してほしい",
     "自然な仕上がりが好み"
    ],
    "firstVisit": [
     "席が少ないので、LINE での予約が確実です",
     "場所が分かりにくい店もあります。店舗ページの地図と建物の目印を確認してください"
    ],
    "note": "この種類の店の一般的な説明。店ごとの事実ではない。"
   },
   "designNote": {
    "photo": "店の入口や店内を、自然光で撮った1枚。",
    "text": "店名と、短い一言だけ。",
    "color": "白・生成り・緑。やわらかい印象に。",
    "note": "店の HP（8 つの見本）を作るときの見せ方の指針。お客さま向けの画面には出さない。"
   },
   "benchmarksNote": "日本の参考サロン。内部用。お客さま向けの画面には出さない。"
  },
  {
   "id": 6,
   "name": "親子・安心",
   "show": "誰でも入りやすい。人の顔が見える店。",
   "benchmarks": [
    "チョッキンズ",
    "SHRIMP",
    "RUTH"
   ],
   "heading": "親子で通いやすい店",
   "short": "親子",
   "article": {
    "tagline": "子どもと一緒に通える、気さくな店です。",
    "lead": "キッズカットや親子での来店を歓迎している店です。スタッフとの距離が近く、はじめての子どもでも落ち着いて座れるよう工夫しています。",
    "body": "子どものカットの間に親が隣で施術を受けられたり、待ち時間に見られる本や動画を用意していたりします。家族で担当者を決めて、長く通うお客さまが多い店です。",
    "forWhom": [
     "子どもの髪を切りたい",
     "親子で一緒に予約したい",
     "気さくに相談できる店がいい"
    ],
    "firstVisit": [
     "子どもの年齢と、じっと座っていられる時間の目安を伝えると、段取りを組んでもらえます",
     "親子同時の予約ができるか、LINE で先に聞いてみてください"
    ],
    "note": "この種類の店の一般的な説明。店ごとの事実ではない。"
   },
   "designNote": {
    "photo": "お客さまやスタッフの笑顔。子ども・家族が写っている写真。",
    "text": "「誰のための店か」を、やさしい言葉で一言。丸みのある書体。",
    "color": "明るくやさしい色（黄・ピンク・水色など）。電話とLINEは見つけやすく。",
    "note": "店の HP（8 つの見本）を作るときの見せ方の指針。お客さま向けの画面には出さない。"
   },
   "benchmarksNote": "日本の参考サロン。内部用。お客さま向けの画面には出さない。"
  },
  {
   "id": 7,
   "name": "通いやすい・コスパ",
   "show": "駅近・多店舗・手ごろ。気軽に通える店。",
   "benchmarks": [
    "Lond",
    "NYNY",
    "Of HAIR"
   ],
   "heading": "駅から近く、気軽に通える店",
   "short": "駅近",
   "article": {
    "tagline": "駅から近く、料金も分かりやすい店です。",
    "lead": "BTS や MRT の駅から歩いてすぐの場所にあり、複数の店舗を持つところもあります。カットやカラーの料金が明確で、月に一度の手入れに通いやすい店です。",
    "body": "予約が取りやすく、仕事の前後や買い物の途中に立ち寄れます。スタイリストの人数が多いので、希望の時間に空きが見つかりやすいのも特長です。",
    "forWhom": [
     "仕事の合間に通いたい",
     "料金を先に知りたい",
     "定期的に手入れをしたい"
    ],
    "firstVisit": [
     "希望の日時が決まっていれば LINE で空きを確認できます",
     "メニューと料金は店舗ページか店の HP で確認してから予約すると安心です"
    ],
    "note": "この種類の店の一般的な説明。店ごとの事実ではない。"
   },
   "designNote": {
    "photo": "仕上がりの写真を大きく1枚。明るく、親しみのあるもの。",
    "text": "駅からの近さ・店舗名・営業時間を、短く。",
    "color": "はっきりした2色。予約のボタンは見つけやすく。",
    "note": "店の HP（8 つの見本）を作るときの見せ方の指針。お客さま向けの画面には出さない。"
   },
   "benchmarksNote": "日本の参考サロン。内部用。お客さま向けの画面には出さない。"
  },
  {
   "id": 8,
   "name": "メンズ専用",
   "show": "黒が基調で、男っぽい。仕上がりの写真をたくさん。",
   "benchmarks": [
    "THE BARBA TOKYO",
    "JUNES",
    "LIPPS hair"
   ],
   "heading": "メンズ専門の店",
   "short": "メンズ",
   "article": {
    "tagline": "男性の髪を専門にする店です。",
    "lead": "バーバースタイルからビジネス向けの短髪まで、男性の髪を専門に手がける店です。フェードやツーブロックなどの刈り上げ、シェービング、頭皮のケアがメニューの中心です。",
    "body": "仕上がりの横と後ろの写真を多く見せている店が多く、イメージを伝えやすいのが特長です。スタイリングの仕方を教えてもらえるので、自分で再現しやすい髪型になります。",
    "forWhom": [
     "刈り上げやフェードをきれいに仕上げたい",
     "短い髪を定期的に整えたい",
     "髭や頭皮のケアも一緒に頼みたい"
    ],
    "firstVisit": [
     "横と後ろの仕上がり写真を見せると、刈り上げの高さや長さが伝わります",
     "職場での髪の決まりがあれば、先に伝えてください"
    ],
    "note": "この種類の店の一般的な説明。店ごとの事実ではない。"
   },
   "designNote": {
    "photo": "仕上がり（横・後ろ）か、スタッフの写真。",
    "text": "太い英字の一言。",
    "color": "黒が基調。差し色は1つまで。",
    "note": "店の HP（8 つの見本）を作るときの見せ方の指針。お客さま向けの画面には出さない。"
   },
   "benchmarksNote": "日本の参考サロン。内部用。お客さま向けの画面には出さない。"
  }
 ],
 "stations": [
  {
   "slug": "chidlom",
   "ja": "チットロム",
   "en": "Chit Lom",
   "line": "BTS",
   "order": 1,
   "geo": {
    "lat": 13.7441,
    "lng": 100.543
   }
  },
  {
   "slug": "siam",
   "ja": "サイアム",
   "en": "Siam",
   "line": "BTS",
   "order": 2,
   "geo": {
    "lat": 13.7456,
    "lng": 100.5341
   }
  },
  {
   "slug": "asoke",
   "ja": "アソーク",
   "en": "Asok",
   "line": "BTS",
   "order": 3,
   "note": "MRT スクンビット乗換",
   "geo": {
    "lat": 13.737,
    "lng": 100.5602
   }
  },
  {
   "slug": "phromphong",
   "ja": "プロンポン",
   "en": "Phrom Phong",
   "line": "BTS",
   "order": 4,
   "geo": {
    "lat": 13.7305,
    "lng": 100.5697
   }
  },
  {
   "slug": "thonglo",
   "ja": "トンロー",
   "en": "Thong Lo",
   "line": "BTS",
   "order": 5,
   "geo": {
    "lat": 13.7242,
    "lng": 100.5787
   }
  },
  {
   "slug": "ekkamai",
   "ja": "エカマイ",
   "en": "Ekkamai",
   "line": "BTS",
   "order": 6,
   "geo": {
    "lat": 13.7196,
    "lng": 100.5852
   }
  },
  {
   "slug": "phra-khanong",
   "ja": "プラカノン",
   "en": "Phra Khanong",
   "line": "BTS",
   "order": 7,
   "geo": {
    "lat": 13.7152,
    "lng": 100.5912
   }
  },
  {
   "slug": "onnut",
   "ja": "オンヌット",
   "en": "On Nut",
   "line": "BTS",
   "order": 8,
   "geo": {
    "lat": 13.7056,
    "lng": 100.6011
   }
  },
  {
   "slug": "silom",
   "ja": "シーロム",
   "en": "Silom",
   "line": "BTS/MRT",
   "order": 9,
   "note": "BTS サラデーン・MRT シーロム",
   "geo": {
    "lat": 13.7285,
    "lng": 100.5343
   }
  },
  {
   "slug": "lumpini",
   "ja": "ルンピニ",
   "en": "Lumphini",
   "line": "MRT",
   "order": 10,
   "geo": {
    "lat": 13.7256,
    "lng": 100.5457
   }
  }
 ],
 "stores": [
  {
   "slug": "aki-endo-hair-salon",
   "name": "AKI ENDO Hair salon",
   "nameKana": "アキ エンドウ ヘアサロン",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 2,
   "typeName": "デザイン・トレンド",
   "benchmark": "SHIMA",
   "blurb": "骨格・肌色・顔タイプから「似合う」を設計するデザインサロン。インスタはタイ語が中心。",
   "typeReason": "自分で「Your style. By design.」と打ち出している、デザインで選ばれる店。作品の写真1枚で見せる形が合う。",
   "catch": "国内トップサロン出身のオーナーが手掛けるブランドサロン",
   "desc": "髪と心を彩る場所、AKIENDO。一人ひとりの個性や骨格、肌色、ライフスタイルまでを読み解き、似合うを設計するデザインサロンです。パーソナルカラー（12シーズン）や顔タイプをもとに、トレンドを取り入れながら、その人に合う形へと設計し、魅力を最大限に引き出します。 髪が変わることで、印象が変わり、日常が変わる。AKIENDOは、髪と心の両方をデザインする場所です。",
   "tel": "02-004-8180",
   "address": "5/9 Metropole Residence 1st Floor, Sukhumvit39, Soi Phrom si 1, Klongtan, nua, Wattana,Bangkok 10110 （Novotel Suites Bangkok Sukhumvit 39 ホテル施設内1階）",
   "hours": "10:00～20:00",
   "closed": "火曜日",
   "web": "https://aki-endo.com/",
   "facebook": "https://www.facebook.com/AKIENDO.BKK/",
   "instagram": "https://instagram.com/akiendo_hairsalon?igshid=YmMyMTA2M2Y=",
   "line": "https://lin.ee/TWvmcol",
   "bbUrl": "https://beautybkk.net/aki-endo-hair-salon",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/AKI-ENDO-New-cover-2026-April-3a047e.webp",
    "gallery": [
     "../_shared/img/bbk/aaaacaaaaaafaa-style-change-aaaazaa-aaca-908b10.webp",
     "../_shared/img/bbk/aeaaaaaoeaaaaauaauaaaa-craft-feeling-aaa-b2664f.webp",
     "../_shared/img/bbk/ไมใชแค-pink-hair-ทเดน-แตคอ-pink-design-ท-e9e38d.webp",
     "../_shared/img/bbk/ทำไมทรงผมเดยวกน-แตบางคนทำแลวสว-0cb451.webp",
     "../_shared/img/bbk/haircut-aauaaaaaasasafaaaaaasaaaaaaya-ja-35a29a.webp",
     "../_shared/img/bbk/medium-short-layer-aeazauacaaaaaaaaacaaa-870283.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73976,
    "lng": 100.573,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "rossa-hair",
   "name": "rossa hair by RUNWAY",
   "nameKana": "ロッサヘア",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 6,
   "typeName": "親子・安心",
   "benchmark": "SHRIMP",
   "blurb": "縮毛矯正とカットが好評。メンズも歓迎。アットホーム。",
   "typeReason": "インスタは施術の前と後の写真が中心。気取らず、誰でも入りやすい店として見せるのが合う。",
   "catch": "高リピート率！縮毛矯正が人気の日系美容院",
   "desc": "「rossa hair by RUNWAY」は、BTSプロンポン駅から徒歩で10分圏内、The Manor39の2Fにある日本人経営のヘアサロンです。「根元からしっかり伸びる」と好評のストレートパーマや、おしゃれ男性から支持を集めるメンズカットが人気。その高い技術力から顧客満足度＆リピート率が高く、口コミでも評判のサロンです。日本の美容院のようなアットホームな雰囲気も人気の一つで、老若男女問わず通いやすいサロンとなっています。また、近隣には飲食店やカフェなどが多数あるので、ランチやティータイムの合間の利用もおすすめです。",
   "tel": "085-556-6221",
   "address": "32/1 Soi Sukhumvit 39 The Manor Sukhumvit , Khlong Tan Nuea Watthana Bangkok 10110",
   "hours": "9:00～18:00",
   "closed": "水曜日",
   "web": "https://rossahair.shopinfo.jp/",
   "facebook": "",
   "instagram": "https://www.instagram.com/rossa_hair/",
   "line": "https://lin.ee/inoZYye",
   "bbUrl": "https://beautybkk.net/rossa-hair",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/rossa-hair1-1-5fef19.webp",
    "gallery": [
     "../_shared/img/bbk/まとめられる長さで極力短くおろしてもいい感じのスタイル-いちばん多-e59a65.webp",
     "../_shared/img/bbk/生え際のくせ毛も-rossaの縮毛矯正はこんな方におすすめ-癖が強くて縮-e1428d.webp",
     "../_shared/img/bbk/50a60aaaaafoeafceaeya-aaaaafaoeaeeaaaffa-f40103.webp",
     "../_shared/img/bbk/外はねボブ-haircut-symmetry-ボブ-シンメトリー-ちゃんときる--765039.webp",
     "../_shared/img/bbk/irossaacaecyaeaaaaaeaasaaa-afcaoeaaacaec-f6a2b0.webp",
     "../_shared/img/bbk/清潔感のあるメンズ刈り上げパーマスタイル-メンズのカットパーマもお-d41f78.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "パーマ",
    "縮毛矯正",
    "メンズカット",
    "キッズカット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.74031,
    "lng": 100.57294,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "106hair",
   "name": "106 HAIR STUDIO BASE",
   "nameKana": "106 ヘアスタジオ ベース",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 6,
   "typeName": "親子・安心",
   "benchmark": "RUTH",
   "blurb": "ソイ39の老舗。女性スタッフのみ。全メニューに炭酸スパ付き。",
   "typeReason": "子どもの写真や「106Hairの歌」など、親しみやすさが持ち味。安心して通える店として見せる。",
   "catch": "バンコクの日系美容院の中でもトップクラスの技術と信頼",
   "desc": "スクンビット・ソイ39にある日系美容院の老舗的存在の「106 HAIR STUDIO BASE」。ハイレベルなスタイリストが、トレンドを取り入れながら、その人に最適なヘアスタイルを提案。日本人スタッフが常駐しているので、言葉の不安もなく安心してオーダーできます。スタッフはすべて女性なので、細やかな接客にも定評あり。カットやカラーなどすべてのメニューに「炭酸シャワースパ」が付いているのも嬉しい特典です。",
   "tel": "02-6627-106 / （日本語・英語・タイ語・イタリア語可）",
   "address": "20/82 Soi Prommitr Sukhumvit Soi 39, / Klongton nua wattana, Bangkok, Thailand",
   "hours": "9:00 – 16:00 (ストレート) / 9:00 – 17:30 (パーマ) / 9:00 – 18:00 (カット)",
   "closed": "水曜日、第3木曜日",
   "web": "https://106.co.th/",
   "facebook": "https://www.facebook.com/106hair/",
   "instagram": "https://www.instagram.com/106hair/",
   "line": "https://lin.ee/s2xcxNN",
   "bbUrl": "https://beautybkk.net/106hair",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/newbase-2-704eb1.webp",
    "gallery": [
     "../_shared/img/bbk/106-interior-bb7935.webp",
     "../_shared/img/bbk/106hair20261130-f2afc7.webp",
     "../_shared/img/bbk/106hair20261129-3ebe1b.webp",
     "../_shared/img/bbk/106hair20261128-049168.webp",
     "../_shared/img/bbk/106hair20261127-bd8397.webp",
     "../_shared/img/bbk/106hair20261126-bd2d81.webp",
     "../_shared/img/bbk/106hair20261124-7287c4.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "パーマ",
    "縮毛矯正",
    "ヘッドスパ",
    "キッズカット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.74025,
    "lng": 100.57238,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "zan",
   "name": "hair CRAFT ZAN",
   "nameKana": "ヘアクラフト ザン",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong",
    "thonglo"
   ],
   "stationText": "BTSプロンポン、トンロー",
   "type": 2,
   "typeName": "デザイン・トレンド",
   "benchmark": "PEEK-A-BOO",
   "blurb": "タイの芸能人も来店。タイで唯一のJHCA（日本ヘアカラー協会）加盟で、カラーに強い。",
   "typeReason": "インスタはハイライトなど仕上がりの写真が並ぶ。作品集のように見せる形が合う。",
   "catch": "「バンコクの髪色改善師」がヘアカラーの悩みを解決",
   "desc": "タイの芸能人やインフルエンサーも訪れる日系美容院。カットやパーマの技術はもちろんのこと、タイで唯一のJHCA(日本ヘアカラー協会)加盟サロンでもあるこちらのサロンでは、ヘアカラーが人気。「バンコクの髪色改善師」として活躍するトップヘアスタイリストが、希望のカラーを実現してくれます。高いカット技術と豊富なカラーメニューにより「理想の自分」に近づけることでしょう。",
   "tel": "084-757-8622 / （日本語）",
   "address": "12/2 Soi Phromphak, Sukhumvit 49/6",
   "hours": "10:00〜19:00",
   "closed": "水曜日",
   "web": "https://haircraftzan.shopinfo.jp/",
   "facebook": "https://ja-jp.facebook.com/Hair-Craft-ZAN-485481228134333/",
   "instagram": "https://www.instagram.com/haircraftzan",
   "line": "https://lin.ee/i93AJ08",
   "bbUrl": "https://beautybkk.net/zan",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/hairCRAFTZAN-image2-a18b2a.webp",
    "gallery": [
     "../_shared/img/bbk/aaahighlight-coloraa-zanaafaafsafafaafaa-79f35c.webp",
     "../_shared/img/bbk/aair-touch-balayagea-aacaaffafafafaafafa-d1e8cc.webp",
     "../_shared/img/bbk/dark-ash-color-ダークアッシュカラー-ブリーチ無しで作る濃いめのア-01729d.webp",
     "../_shared/img/bbk/zan20260827-f6156b.webp",
     "../_shared/img/bbk/zan20260828-9fe15b.webp",
     "../_shared/img/bbk/zan20260823-8a6fa2.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "ハイライト",
    "パーマ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73701,
    "lng": 100.57791,
    "precision": "soi"
   }
  },
  {
   "slug": "dear",
   "name": "DEAR Hair Design",
   "nameKana": "ディアー ヘアデザイン",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 2,
   "typeName": "デザイン・トレンド",
   "benchmark": "PEEK-A-BOO",
   "blurb": "日本のトレンド。ヘッドスパとナチュラルカラー。「BKK No.1」を目標に掲げる。",
   "typeReason": "スタッフと作品を前に出している。技術で選ばれる店として見せる。※公式サイトは今つながらない。",
   "catch": "日本の「今」を再現してくれるヘアサロン",
   "desc": "日本のトレンドを意識したヘアスタイルを提案してくれる美容院。カットやカラーの技術はバンコクトップクラス。アンチエイジングにも力を入れており、ヘッドスパやナチュラルカラーなどは、バンコク唯一の技術を持っています。新しい技術や薬剤を積極的に取り入れており、日本の「今」を体感できるヘアサロンです。",
   "tel": "02-258-6780",
   "address": "20/7 Sukhumvit Soi 39",
   "hours": "10:00～18:30",
   "closed": "水曜日、第2・4木曜日",
   "web": "https://www.dear-hair-design.com/",
   "facebook": "https://www.facebook.com/DearHairDesign/",
   "instagram": "https://www.instagram.com/dearhairdesign/",
   "line": "https://line.me/R/ti/p/@dear_hair",
   "bbUrl": "https://beautybkk.net/dear",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/dear-thumbnail-6fd2bb.webp",
    "gallery": [
     "../_shared/img/bbk/b-ex-seminar-in-chiang-mai-今回モデルをお願いしたのは-fb5608.webp",
     "../_shared/img/bbk/aeb-ex-seminar-in-chiang-maiae-aaeyaeaaf-b7f6e2.webp",
     "../_shared/img/bbk/お悩み改善パーマ-髪の毛のボリュームが気になる方は本当に多いです-25c659.webp",
     "../_shared/img/bbk/ayaaaaaaeaaaaoeaaasasafaaaaz-before-aaua-d050b8.webp",
     "../_shared/img/bbk/aaaaaaauaaoeaaeazaaaaeayaeacaaaoeaeazaua-6d8ec0.webp",
     "../_shared/img/bbk/dear20261101-8da119.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "ヘッドスパ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73665,
    "lng": 100.57225,
    "precision": "address",
    "spread": true
   }
  },
  {
   "slug": "hair-salon-so",
   "name": "Hair Salon SO",
   "nameKana": "ヘアサロン ソー",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 6,
   "typeName": "親子・安心",
   "benchmark": "SHRIMP",
   "blurb": "駅から徒歩1分。子どもからお年寄りまで。キッズカット、メンズも。",
   "typeReason": "オーナーの人柄が売り。キッズカットもある。切っている様子が見える写真が合う。",
   "catch": "プロンポン駅から徒歩1分の駅チカ日系美容院",
   "desc": "BTSプロンポン駅から徒歩でわずか1分の好立地にある「Hair Salon SO」は、アクセスの良さとオーナーの人柄の良さが好評の日系美容院。「子どもからお年寄りまで」気軽に利用しやすい雰囲気づくりに力を入れているとおり、自然とリラックスできる空間になっています。髪や頭皮の相談にも丁寧に答えてくれるのもおススメのポイントです。",
   "tel": "065-530-3466 / （日本語） 02-058-0727",
   "address": "G Fl., Terminal Bldg., Sukhumvit Soi 24",
   "hours": "9:00～19:00",
   "closed": "水曜日",
   "web": "",
   "facebook": "https://www.facebook.com/hairsalonso/",
   "instagram": "https://www.instagram.com/masatothai34/",
   "line": "https://lin.ee/wT3pBNE",
   "bbUrl": "https://beautybkk.net/hair-salon-so",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/so-interior6-4a471d.webp",
    "gallery": [
     "../_shared/img/bbk/hair-salon-soaai-afafafaafaaafafcaaceaaa-7a8d99.webp",
     "../_shared/img/bbk/hair-salon-soaa-12aeoeaaasaaayaf-aaasaaa-651dd9.webp",
     "../_shared/img/bbk/asaaaaaaaa-hair-salon-soaai-aeaoeaeaaeaa-5eb101.webp",
     "../_shared/img/bbk/hair-salon-soaai-aeoeeeaeaeuaaaaaeeoeaas-b74aa8.webp",
     "../_shared/img/bbk/hair-salon-soaai-aaffaaaffafaaaaafa-12ae-024a14.webp",
     "../_shared/img/bbk/asaaaaaaaa-hair-salon-soaa-aa10aeoeaaaaf-228bca.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "メンズカット",
    "キッズカット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.72775,
    "lng": 100.56902,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "clover",
   "name": "CLOVER JAPANESE HAIR SALON",
   "nameKana": "クローバー",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 2,
   "typeName": "デザイン・トレンド",
   "benchmark": "PEEK-A-BOO",
   "blurb": "日本や欧米で経験を積んだスタイリスト。「おまかせ」で一人ひとりに合う髪型を提案。",
   "typeReason": "提案力が売りなので、仕上がりの写真を主役に。※インスタは小さめ。サイトは今つながらない。",
   "catch": "熟練のヘアスタイリストによる「おまかせ」が好評",
   "desc": "スクンビット・ソイ23から33に移転した在タイ者に人気の日系美容院。日本や欧米で研鑽を積んだトップスタイリストによるカット、カラーの技術は定評があります。一人ひとりに合ったヘアスタイルを提案してくれる「おまかせ」は、常連客、新規のお客さまともに好評。自分でも知らなかった「新しい魅力」を引き出してくれる美容院です。",
   "tel": "081-445-6531",
   "address": "1st floor 27 Sukhumvit 33,Khlong Tan Nuea, Watthana, Bangkok 10110",
   "hours": "10:00〜19:00",
   "closed": "水曜日",
   "web": "https://clover-hair-salon.business.site/",
   "facebook": "cloler japanese hair salon",
   "instagram": "https://www.instagram.com/cloverhair2/",
   "line": "https://lin.ee/7CTTDFr",
   "bbUrl": "https://beautybkk.net/clover",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/Clover-interior-1-1-a7b9a2.webp",
    "gallery": [
     "../_shared/img/bbk/change-your-hairstyle-and-make-every-day-02ef19.webp",
     "../_shared/img/bbk/メンズカットと頭皮も整えるヘッドスパでさらに爽快-hairsalon-hairc-cb4189.webp",
     "../_shared/img/bbk/change-your-hairstyle-and-make-every-day-7118de.webp",
     "../_shared/img/bbk/ショートヘアで大胆に乾かすだけでキマる軽やかなショートヘア-hairsa-232463.webp",
     "../_shared/img/bbk/シンプルだけど洗練されたカットで毎日がもっと輝く-hairsalon-hairc-cb03da.webp",
     "../_shared/img/bbk/美しいシルエットでスタイリングを楽に-hairsalon-haircut-hai-3dea76.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73496,
    "lng": 100.56764,
    "precision": "soi"
   }
  },
  {
   "slug": "canna",
   "name": "canna",
   "nameKana": "カンナ",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 5,
   "typeName": "ナチュラル・隠れ家",
   "benchmark": "nanuk",
   "blurb": "東京・代官山の canna のバンコク店。シンプルでシックな店内。オーガニック製品。",
   "typeReason": "緑とシックな内装、オーガニックが軸。やわらかい写真と余白で見せる形が合う。",
   "catch": "シンプル＆シックな隠れ家ヘアサロン",
   "desc": "日本とバンコクを行き来する日本人オーナーのこだわりがつまったヘアサロン。シンプルかつシックな雰囲気の店内は、オーナーのセンスの良さが光ります。日本で経験を積んだスタイリストが手掛けるカットやカラーは、バンコク在住の日本人に人気が高く、中でも、ショートヘアの仕上がりは大好評。オーガニック製品を多く取り揃えているので、気になる方は、ぜひ一度サロンに足を運んでみてください。",
   "tel": "094-915-8711",
   "address": "68/3 Sukhumvit Soi 31",
   "hours": "9:30～18:00",
   "closed": "水曜日 、 第1、第3火曜日",
   "web": "http://www.canna-hair.com/special/bangkok.html",
   "facebook": "https://www.facebook.com/Canna-organic-hair-designBangkok-634150046668010/",
   "instagram": "",
   "line": "https://lin.ee/jgvgCDJ",
   "bbUrl": "https://beautybkk.net/canna",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/canna-interior03-72ff0d.webp",
    "gallery": [
     "../_shared/img/bbk/先日いつもお世話になっているヘアドネーション団体from-angel-found-9c0a38.webp",
     "../_shared/img/bbk/mat-beige-color-ありがとうございました-バンコク美容院-バンコク-2dbbc9.webp",
     "../_shared/img/bbk/バンコクのサロン-cannabkk-は-お陰様で今年の7月に10周年を迎えます--304307.webp",
     "../_shared/img/bbk/canna-05292023-cover-dbe909.webp",
     "../_shared/img/bbk/aeyeaaaaafafafafaciz-aasaoeaaaaaaaay-afa-e96a99.webp",
     "../_shared/img/bbk/前下がりショート-ありがとうございました-バンコク-バンコク美容院-バ-38f754.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.74075,
    "lng": 100.56801,
    "precision": "address",
    "spread": true
   }
  },
  {
   "slug": "yams",
   "name": "hair & cafe YAMS",
   "nameKana": "ヘア＆カフェ ヤムズ",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong",
    "thonglo"
   ],
   "stationText": "BTSトンロー、プロンポン",
   "type": 6,
   "typeName": "親子・安心",
   "benchmark": "チョッキンズ",
   "blurb": "親子で通える。キッズスペース、ベビーシッター常駐。",
   "typeReason": "「誰のための店か」がはっきりしている。ピンクと黄色の明るい店内と、親子の笑顔を見せる。見本は、こども専門のチョッキンズ。",
   "catch": "ベビー＆キッズスペース完備の「親子で通える」美容院",
   "desc": "「親子で通える」がコンセプトの日系美容院として人気のYAMS。キッズスペースや授乳スペース、同店専任のベビーシッターも常駐しているので、安心して施術が受けられます。トイレにはおむつ交換台や子供用の便座も用意されているなど、バンコクに暮らす子育てママやパパに大好評の美容院です。",
   "tel": "02-163-4973",
   "address": "2nd Fl., Prime Mansion, Sukhumvit Soi 49/11",
   "hours": "9:00～18:00",
   "closed": "水曜日、第2・4木曜日",
   "web": "https://yamshair.com/",
   "facebook": "https://www.facebook.com/yamsbkk",
   "instagram": "",
   "line": "https://line.me/R/ti/p/%40qai5573z",
   "bbUrl": "https://beautybkk.net/yams",
   "listed": true,
   "sampleHp": "https://kusabi-setup.github.io/salon-site-samples/yams/",
   "photos": {
    "cover": "../_shared/img/bbk/yams1-940944.webp",
    "gallery": [
     "../_shared/img/bbk/yams20251111-2-547d05.webp",
     "../_shared/img/bbk/yams20251111-7ecda4.webp",
     "../_shared/img/bbk/yams20251105-d03cb4.webp",
     "../_shared/img/bbk/สำหรบสาวๆ-ทไมอยากเขารานทำผมบ-5cd8fe.webp",
     "../_shared/img/bbk/yams20251013-ec43c8.webp",
     "../_shared/img/bbk/yams20251011-8a0534.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "キッズカット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73675,
    "lng": 100.57602,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "bell",
   "name": "BELL otonagami salon",
   "nameKana": "ベル オトナガミ サロン",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 1,
   "typeName": "大人・上質",
   "benchmark": "kakimoto arms",
   "blurb": "大人専用。半個室。日本語・英語・タイ語に対応。",
   "typeReason": "落ち着きと品が軸。英字の一言と人物の写真だけで、上品に見せる形が合う。",
   "catch": "オトナな空間で最高レベルのヘアカットを",
   "desc": "「大人専用のヘアサロン」がコンセプトのスクンビット・ソイ39にある日本人経営の美容院。プライバシーに配慮した半個室の作りになっているので、周囲の目が気にならず自然とリラックスできます。「髪専用サプリメント」をカラーやパーマと組み合わせる独自の施術が人気。上質なカット技術と癒しを求める方におすすめしたい美容院です。",
   "tel": "02-000-3001",
   "address": "6/13 Soi Promsi 1, Sukhumvit 49/11 Rd.",
   "hours": "木−月 9:00 – 21:00 火 9:00 – 18:00",
   "closed": "水曜日、第2、4木曜日",
   "web": "https://bellotonagami.com/",
   "facebook": "https://www.facebook.com/bellotonagami/",
   "instagram": "https://www.instagram.com/bellotonagami/",
   "line": "https://lin.ee/zw2D1Va",
   "bbUrl": "https://beautybkk.net/bell",
   "listed": true,
   "sampleHp": "https://kusabi-setup.github.io/salon-site-samples/bell/",
   "photos": {
    "cover": "../_shared/img/bbk/bell-77cc9e.webp",
    "gallery": [
     "../_shared/img/bbk/เสนหของความเรยบงาย-ทซอนอย-7629f5.webp",
     "../_shared/img/bbk/new-hair-new-mood-a-aauaoeaaauaafasa-aaa-a6f86a.webp",
     "../_shared/img/bbk/ヘッドスパで頭皮も気分もリフレッシュしませんか-頭皮に溜ま-089c40.webp",
     "../_shared/img/bbk/aoeaaaaaaaaaaa-2-aeaaaaaayaa-aaaaeaayaaa-04ff46.webp",
     "../_shared/img/bbk/otona-color-set-dhysdhyaeaei-aaaaoea-aea-ee1ce3.webp",
     "../_shared/img/bbk/aeaeiaoeaaaaaaeaauac-aauaaaaaacaeaayaaa--0db7b5.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": "bell"
   },
   "brandColor": "#a98a5a",
   "skills": [
    "カット",
    "カラー",
    "パーマ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73675,
    "lng": 100.57479,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "cuchu-hair-design",
   "name": "CUCHU Hair Design",
   "nameKana": "クチュヘアデザイン",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 5,
   "typeName": "ナチュラル・隠れ家",
   "benchmark": "nanuk",
   "blurb": "店名は「隠れ家」の意味。静かな立地。オーガニックカラー、ヘアドネーション。",
   "typeReason": "小さく静かな店の安心感が軸。自然体の写真と余白が合う。",
   "catch": "オーガニック・ナチュラル派の方に嬉しいニューサロン",
   "desc": "2023年7月末オープンした「CUCHU Hair Design」。日系ヘアサロンの少ないスクンビット通りの偶数側（スクンビット・ソイ26）にあるので、近隣にお住まいの方に重宝されそうなサロンです。日本をはじめ、タイやベトナムなどで経験を積んだオーナー兼スタイリストが常駐。静かで落ち着いた環境にあるサロンは、髄所にオーナのセンスの良さが光るつくりになっています。サロン名の『CUCHU』には、ウェールズ語で「隠れ家」や「安心できる場所」という意味があり、その名の通り、リラックスしてくつろげる空間になっています。また、オーガニック・ナチュラルブランドのヘアカラーやヘッドスパを導入しており、ナチュラル派の方でも安心して通えるサロンです。",
   "tel": "092-358-1442",
   "address": "59/33 Soi Sukhumvit 26, Khlong Tan, Khlong Toei, Bangkok, 10110",
   "hours": "9:30 – 19:00（カット最終受付 18:00）",
   "closed": "水曜日",
   "web": "",
   "facebook": "https://www.facebook.com/cuchu5933/",
   "instagram": "https://www.instagram.com/cuchu.bkk/",
   "line": "https://lin.ee/uRoxEt5",
   "bbUrl": "https://beautybkk.net/cuchu-hair-design",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/CUCHU1-1-7ae656.webp",
    "gallery": [
     "../_shared/img/bbk/cuchu20261128-16c1a5.webp",
     "../_shared/img/bbk/cuchu20261124-4f7eaa.webp",
     "../_shared/img/bbk/cuchu20261117-08f794.webp",
     "../_shared/img/bbk/cuchu20261116-0c3e4b.webp",
     "../_shared/img/bbk/cuchu20261106-9d570c.webp",
     "../_shared/img/bbk/cuchu20261105-0ae20a.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "ハイライト",
    "パーマ",
    "ヘッドスパ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.72236,
    "lng": 100.56924,
    "precision": "address"
   }
  },
  {
   "slug": "uru-salon",
   "name": "URU SALON",
   "nameKana": "ウルサロン",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 4,
   "typeName": "髪質改善・ケア",
   "benchmark": "ZACC",
   "blurb": "コンセプトは「髪の病院」。髪質改善、ストレート、大人ツヤ髪。個室のファミリールームあり。",
   "typeReason": "髪の悩みを解決する店。きれいな髪の写真1枚で「こうなれる」を見せる。",
   "catch": "ダメージヘアでお困りなら「髪の病院」URU SALONへ",
   "desc": "バンコクの日本人が経営する美容院の中でも、高い知名度と人気をほこる「URU SALON」。都内の有名ヘアサロンをはじめ、世界各国で技術を磨いたトップスタイリストが、その人に最適なヘアスタイルを提案してくれます。ほかにも細胞レベルで髪を再生する「髪・再生トリートメント」は大好評。完全個室のファミリールームも完備しているので、お子さま連れでも気兼ねなく利用できます。",
   "tel": "080‐004‐9066",
   "address": "11/3 soi Sukhumvit 43、Khlong Tan Nuea、Watthana Bangkok、10110",
   "hours": "9:00 – 19:00（最終予約 18:00）",
   "closed": "火曜日",
   "web": "https://uru-salon.com/",
   "facebook": "https://www.facebook.com/urusalon/",
   "instagram": "https://www.instagram.com/urusalon/",
   "line": "https://lin.ee/9Ywucd7K",
   "bbUrl": "https://beautybkk.net/uru-salon",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/urusalon01-4b153b.webp",
    "gallery": [
     "../_shared/img/bbk/uru20251130-2-1-03082e.webp",
     "../_shared/img/bbk/uru20251130-f10db1.webp",
     "../_shared/img/bbk/uru20251130-2-2-ffcdf7.webp",
     "../_shared/img/bbk/aafaafafaasaaa13aeyaeyaeoeaeyaa15aeycaeo-f4d611.webp",
     "../_shared/img/bbk/aafaafafaasaaa4aeoe13aeyaeyaeoeaeyaa15ae-bdc114.webp",
     "../_shared/img/bbk/ソンクランのお休みは4月13日から15日までとなります16日から通常の営業-c1e619.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "縮毛矯正",
    "髪質改善",
    "トリートメント"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73058,
    "lng": 100.57382,
    "precision": "address",
    "spread": true
   }
  },
  {
   "slug": "cutman",
   "name": "CUTMAN BANGKOK",
   "nameKana": "カットマン",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 8,
   "typeName": "メンズ専用",
   "benchmark": "THE BARBA TOKYO",
   "blurb": "男性専門。日本人の男性美容師が常駐。眉カット、メンズフェイシャル。",
   "typeReason": "今のサイトも黒が基調で、英語の強い一言。同じ方向のまま、写真をもっと主役に。",
   "catch": "バンコクでは珍しい『男性専門の美容室』",
   "desc": "「CATMAN」は、2022年8月にオープンしたバンコクでは珍しい『男性専門』の美容室です。バーバーのようなシックで落ち着いた雰囲気は「美容室が苦手」という方におすすめ。毛髪診断士の資格を持つ日本人の男性スタイリストをはじめ、日本のヘアサロンで研鑽を積んだ男性スタイリストが担当してくれます。ビジネスにもカジュアルにも合わせられるヘアカットは、お手入れも楽になると評判。また、バンコクでも男性の美意識が高まっており、顔の印象を変えてくれる「眉カット」や、タイの紫外線で受けた肌ダメージを回復する「メンズフェイシャル」といったメニューも人気です。",
   "tel": "080‐008-8960",
   "address": "11/9 soi Sukhumvit 43、Sukhumvit Rd., Khlongtan Nua、Watthana Bangkok、10110",
   "hours": "9:00 – 19:00（最終予約 18:00）",
   "closed": "火曜日",
   "web": "https://cutmanbkk.com/",
   "facebook": "https://www.facebook.com/cutman.bkk/",
   "instagram": "https://www.instagram.com/cutman.bkk/",
   "line": "https://lin.ee/mLMXwGY",
   "bbUrl": "https://beautybkk.net/cutman",
   "listed": true,
   "sampleHp": "https://kusabi-setup.github.io/salon-site-samples/cutman/",
   "photos": {
    "cover": "../_shared/img/bbk/cutman01-b86840.webp",
    "gallery": [
     "../_shared/img/bbk/afaafaaaaaafyacafaaaeayaoeaaaaafacaaaeae-975b03.webp",
     "../_shared/img/bbk/oranスカルプシャンプーはもう試されましたか頭皮の汚れをスッキリ洗い-c43b0a.webp",
     "../_shared/img/bbk/カット-スパイラルパーマ--ご予約や髪のご相談はlineが便利です-line-i-5b659e.webp",
     "../_shared/img/bbk/カット-ツイストパーマ--ご予約や髪のご相談はlineが便利です-line-id-3ddb95.webp",
     "../_shared/img/bbk/afaafaaaaaafyacafaaaeayaoeaaaaafacaaaeae-894375.webp",
     "../_shared/img/bbk/aaffaf-aafaf-aacaeaacealineaoeaaaai-line-e8dd81.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": "cutman"
   },
   "brandColor": "#111111",
   "skills": [
    "カット",
    "メンズカット",
    "眉カット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73058,
    "lng": 100.57259,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "coco106",
   "name": "coco 106",
   "nameKana": "ココ106",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 6,
   "typeName": "親子・安心",
   "benchmark": "RUTH",
   "blurb": "106 BASE の店内にある。女性スタッフのみ。在籍16年の店長。",
   "typeReason": "インスタは、施術の前と後に説明を重ねた投稿。丁寧さと安心感で見せる。",
   "catch": "シーロムからスクンビット・ソイ39へ 「New Normal Salon」としてリニューアル",
   "desc": "シーロムからスクンビット・ソイ39にある「106 HAIR STUDIO BASE」店内に移転リニューアル。ポジションが異なる２つの美容室「New Normal Salon」として生まれ変わりました。在籍16年となる店長をはじめ、日本の技術を習得したスタイリストがご希望のヘアスタイルを再現してくれます。こちらのサロンは女性スタッフのみとなっており、女性ならではの細やかな気づかいと丁寧な施術を提供してくれます。",
   "tel": "02-6627-106",
   "address": "20/82 Soi Prommitr Sukhumvit 39, Klongtan Nua, Wattana, Bangkok",
   "hours": "9:00 – 19:30",
   "closed": "水曜日、第3木曜日",
   "web": "https://106.co.th/",
   "facebook": "https://www.facebook.com/106coco/",
   "instagram": "https://www.instagram.com/coco106_/",
   "line": "https://lin.ee/s2xcxNN",
   "bbUrl": "https://beautybkk.net/coco106",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/coco-interior2-92e587.webp",
    "gallery": [
     "../_shared/img/bbk/coco-transfer-6a8b7c.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp",
     "../_shared/img/bbk/Short-hairstyle1-389988.webp",
     "../_shared/img/bbk/BKK-hair-salon-introduction-image-flower-3c162a.webp",
     "../_shared/img/bbk/Mens-hairstyle1-89654e.webp",
     "../_shared/img/bbk/Haes-spa1-4a4c99.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "キッズカット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.74006,
    "lng": 100.57184,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "eddy-1-beauty-complex",
   "name": "EDDY 1 BEAUTY COMPLEX",
   "nameKana": "エディー１",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 5,
   "typeName": "ナチュラル・隠れ家",
   "benchmark": "nanuk",
   "blurb": "一戸建てを改修。「緑の中のアトリエ」。女性スタッフのみ。",
   "typeReason": "緑に囲まれた一戸建て、という場所の魅力が軸。※インスタが見つからず、紹介文で判断。",
   "catch": "緑に囲まれた一軒家サロンでリラックスタイムを",
   "desc": "スクンビット・ソイ39にある日本人オーナーの美容院。「スタイリッシュ＆リラックス」のコンセプト通り、一戸建てを改修した店内は開放感バツグン。静かな環境と緑に囲まれたサロンは「緑の中のアトリエ」のような雰囲気です。トレンドを効かせながら、その人の個性やスタイルに合わせたヘアスタイルを提案してくれるのが人気のヒミツ。女性スタッフのみで入りやすいのも魅力の一つです。",
   "tel": "089-770-5343",
   "address": "25 Soi Phrommit, Sukhumvit Soi 39",
   "hours": "9:00〜18:00",
   "closed": "月曜日",
   "web": "",
   "facebook": "https://www.facebook.com/eddy1phrommit/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/eddy1-image-4a6428.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73954,
    "lng": 100.57203,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "zap-hair-designing",
   "name": "ZAP HAIR DESIGNING",
   "nameKana": "ザップ ヘアデザイニング",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 2,
   "typeName": "デザイン・トレンド",
   "benchmark": "PEEK-A-BOO",
   "blurb": "駅から徒歩3分。メーカーの技術指導員だったオーナー。",
   "typeReason": "技術の高さが売り。作品で見せる形。※インスタが見つからず、紹介文で判断。",
   "catch": "美の伝道師によるハイクオリティな施術が魅力の日系美容院",
   "desc": "プロンポン駅から徒歩で3分という便利なロケーションにある日本人オーナーの美容院。トップスタイリストでもあるオーナーは、某有名美容ブランドの技術指導員としてキャリアを重ねた方で、カットやパーマ、カラーの技術は折り紙つき。髪や頭皮の悩みにも丁寧に答えてくれる頼れるヘアサロンです。",
   "tel": "092-928-2164",
   "address": "10/10 Sukhumvit Soi 39",
   "hours": "10:00〜19:00",
   "closed": "一",
   "web": "",
   "facebook": "https://www.facebook.com/ZAP.thailand/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/zap1-0b0bc0.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "パーマ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73665,
    "lng": 100.57102,
    "precision": "address",
    "spread": true
   }
  },
  {
   "slug": "plus-31",
   "name": "PLUS 31",
   "nameKana": "プラス31",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "asoke",
    "phromphong"
   ],
   "stationText": "BTSアソーク、プロンポン",
   "type": 7,
   "typeName": "通いやすい・コスパ",
   "benchmark": "Lond",
   "blurb": "自然光の広い店内。手ごろな価格。日本人・タイ人に人気。無休。",
   "typeReason": "手ごろさと通いやすさが軸。※インスタが見つからず、紹介文で判断。",
   "catch": "ヘアカットに定評がある日本人オーナーのヘアサロン",
   "desc": "スクンビット・ソイ31にある「PLUS31」は優れたカット技術、リーズナブルな価格も評判の日系の美容院。自然光採り入れた広々とした店内は高級感にあふれています。日本人スタイリストも常駐しており、カウンセリングからカットやカラー、パーマまで丁寧に対応してくれるので安心。日本人、タイ人ともに人気です。",
   "tel": "061-776-9292",
   "address": "58/1 Yaek 4, Sukhumvit Soi 31",
   "hours": "10:00〜21:00",
   "closed": "なし",
   "web": "",
   "facebook": "https://www.facebook.com/PLUS31BANGKOK/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/plus31-a78d40.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "パーマ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.74136,
    "lng": 100.56714,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "shiro-color-lounge",
   "name": "Shiro color lounge",
   "nameKana": "シロ カラーラウンジ",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 1,
   "typeName": "大人・上質",
   "benchmark": "AFLOAT",
   "blurb": "女性向けのヘアカラー専門店。店名は「白いキャンバス」の意味。",
   "typeReason": "カラー専門だが、今のサイトは白と静かな髪の写真。にぎやかにせず、大人向けに上品に見せる。",
   "catch": "「髪を常に美しく保つ」をかなえてくれるヘアカラー専門店",
   "desc": "「髪を常に美しく保ちたい」という女性の願いをかなえてくれるヘアカラー専門店。カラーだけでなく、ヘッドスパ、トリートメントといったメニューも好評です。",
   "tel": "090-952-3420",
   "address": "36/2 Sukhumvit Soi 39",
   "hours": "10:00〜19:00（最終受付17:30）",
   "closed": "火曜日",
   "web": "https://shirohairbangkok.amebaownd.com/",
   "facebook": "https://www.facebook.com/shiro.hair.bkk/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": null,
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "トリートメント",
    "ヘッドスパ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73317,
    "lng": 100.5712,
    "precision": "address"
   }
  },
  {
   "slug": "neve-hair-salon",
   "name": "neve HAIR SALON",
   "nameKana": "ネーヴェ ヘアサロン",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 4,
   "typeName": "髪質改善・ケア",
   "benchmark": "ZACC",
   "blurb": "ダメージと白髪の悩みに応える。バンコクの水や紫外線に合わせたヘアケア。帰国時は日本のサロンへ引き継ぎ。",
   "typeReason": "髪の悩みの解決が軸。インスタにはタイ語のレビューも多い。きれいな髪の写真で見せる。",
   "catch": "日本への本帰国時もサポート",
   "desc": "フジスーパー1号店がある、スクンビット・ソイ33/1にある日本人が経営する美容院。本帰国時には、これまでの施術で使用した薬剤や、その人の髪質などを日本のヘアサロンに引き継いでくれるサービスも行っています。",
   "tel": "090-279-6900",
   "address": "2nd Fl., 595/3-4 Sukhumvit Soi 33/1",
   "hours": "9:00～18:00",
   "closed": "月・火曜日",
   "web": "https://neve-hair.com/",
   "facebook": "https://www.facebook.com/nevehairsalon",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": null,
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "白髪ぼかし",
    "縮毛矯正",
    "髪質改善",
    "トリートメント"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73221,
    "lng": 100.56833,
    "precision": "soi"
   }
  },
  {
   "slug": "aska-hair-salon",
   "name": "ASKA HAIR SALON",
   "nameKana": "アスカ ヘアサロン",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 6,
   "typeName": "親子・安心",
   "benchmark": "SHRIMP",
   "blurb": "フジスーパーのビルにある老舗。キッズコーナー。",
   "typeReason": "長く続く安心感と、家族で通えることが軸。※インスタが見つからず、紹介文で判断。",
   "catch": "日本人が経営する美容院の老舗",
   "desc": "フジスーパー2号店と同じビルにある日本人経営の美容院の老舗。日本の技術を学んだスタイリストによる施術が受けられます。キッズコーナーも併設しているので、お子さま連れでも気兼ねなく利用できます。",
   "tel": "02-662-1600",
   "address": "3rd Fl., Fuji Super 2号店, Sukhumvit Soi 39",
   "hours": "月〜金 10:00〜21:00、 土日 8:00〜20:00",
   "closed": "",
   "web": "",
   "facebook": "",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": null,
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "キッズカット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73908,
    "lng": 100.57233,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "danshaku",
   "name": "男爵",
   "nameKana": "",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 6,
   "typeName": "親子・安心",
   "benchmark": "SHRIMP",
   "blurb": "老舗。日本の古き良き美容院のスタイル。",
   "typeReason": "昔ながらの安心感が軸。※インスタが見つからず、紹介文で判断。",
   "catch": "日系美容院「ASKA」の姉妹店",
   "desc": "トンローのJ Avenueにある日本人経営の美容院の老舗。日本の古き良き美容院のスタイルを引き継ぐ美容院です。",
   "tel": "089-811-7457",
   "address": "3rd Fl., Fuji Super 2号店, Sukhumvit Soi 39",
   "hours": "月〜金 10:00〜21:00、 土日 8:00〜20:00",
   "closed": "",
   "web": "",
   "facebook": "",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": null,
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "キッズカット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73937,
    "lng": 100.57281,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "ciel",
   "name": "Ciel JAPANESE HAIR STUDIO by AKI",
   "nameKana": "シエル ジャパニーズヘアスタジオ",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "プロンポン",
   "type": 2,
   "typeName": "デザイン・トレンド",
   "benchmark": "SHIMA",
   "blurb": "カラー・縮毛矯正・ヘッドスパ。インスタはタイ語も多く、「バンコク唯一のハーフ在籍サロン」と発信。",
   "typeReason": "ブランドとして見せたい店。ロゴと人物の写真で、雑誌のように。※サイトは言語を選ぶ画面までしか見られなかった。",
   "catch": "日本で培った技術と海外で磨いた感性で”あなたらしい”スタイルを",
   "desc": "『Ciel JAPANESE HAIR SALON by AKI』はスクンビット24にあるAliston Hotelの2Fにオープンしたばかり。店名にもあるCielはフランス語で『空』を意味しており、ボーダーレスな空のように国籍や言語、価値観の垣根を越えて、その人が本来もっている”自分らしさ“を大切にしたいことから名付けられました。オーナー兼ヘアスタイリストであるAKIさんも、若くして日本やオーストラリア・シドニーでキャリアを積み重ねてきた国際派。日本で培った技術と海外で磨いた感性で、理想のヘアスタイルを実現します。シドニー時代には「ベストカラーリストTOP10」にも選ばれるなど、ヘアカラーの技術には定評があります。",
   "tel": "092-692-3578",
   "address": "Aliston Hotel 2F 19 Sukhumvit 24 Alley, Khlong Tan, Khlong Toei, Bangkok 10110（麵屋 我ガさんが1Fにあるホテル）",
   "hours": "10:00 – 19:00",
   "closed": "水曜日、第1、第3 火曜日",
   "web": "https://www.ciel-japanesehairstudio-bkk.com/",
   "facebook": "",
   "instagram": "https://www.instagram.com/ciel_japanese_hair_bangkok/",
   "line": "https://lin.ee/sq8Q8do",
   "bbUrl": "https://beautybkk.net/ciel",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/Ciel4-9157bb.webp",
    "gallery": [
     "../_shared/img/bbk/Ciel-20260715-9072c9.webp",
     "../_shared/img/bbk/aaaaaaauaaaaaaaaaaaa-aoeaaaaayaac-aaaaaa-ef9282.webp",
     "../_shared/img/bbk/ihead-spa-afaaaaaa-cieli-asaaaaeaayaaaaa-69d159.webp",
     "../_shared/img/bbk/-white-beige--stylish-bob--プロンポン付近-日経ヘアサ-98bb20.webp",
     "../_shared/img/bbk/af-wine-red-a-medium-layer-af-afafaaczaa-066c3a.webp",
     "../_shared/img/bbk/af-balayage-a-white-blond-af-azaaaaazaaa-7bb22e.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "縮毛矯正",
    "ヘッドスパ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.72775,
    "lng": 100.56779,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "ador",
   "name": "Hair Atelier ADOR",
   "nameKana": "ヘアアトリエ・アドール",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 1,
   "typeName": "大人・上質",
   "benchmark": "kakimoto arms",
   "blurb": "2011年から。丁寧なカウンセリング。自然なストレート、デジタルパーマ。インスタはタイ語が中心。",
   "typeReason": "今のサイトも、暗めの人物写真と英語の一言。この方向を保って、上品に。",
   "catch": "日本クオリティの技術と顧客に寄り添う丁寧なサービスが人気",
   "desc": "Hair Atelier ADORは、2023年5月にトンロー・ソイ25からトンロー通りにあるコンド「Noble Ora」に移転リニューアル。スタイリッシュでより開放感のあるサロンへと生まれ変わりました。日本人オーナーによるカットやカラーといった施術のクオリティは高く、日本人はもちろん、タイ人からも支持されています。同店はカウンセリングにも力を入れており、丁寧かつ細やかなカウンセリングから、その人に最適なヘアスタイルを提案してくれると好評です。",
   "tel": "084-044-8900",
   "address": "822/231 Tower Y, Noble Ora condominium, Soi Sukhumvit 55, Khlong Tan Nuea, Watthana, Bangkok 10110",
   "hours": "10:00〜19:00",
   "closed": "水曜日",
   "web": "https://a-dor.net/",
   "facebook": "https://www.facebook.com/HairAtelierADOR/",
   "instagram": "https://www.instagram.com/hairatelierador/",
   "line": "https://lin.ee/q4FSeEk",
   "bbUrl": "https://beautybkk.net/ador",
   "listed": true,
   "sampleHp": "https://kusabi-setup.github.io/salon-site-samples/ador/",
   "photos": {
    "cover": "../_shared/img/bbk/ador-salon1-832727.webp",
    "gallery": [
     "../_shared/img/bbk/ador20261113-728599.webp",
     "../_shared/img/bbk/ador20261112-0af6a7.webp",
     "../_shared/img/bbk/ador20261027-37c7ac.webp",
     "../_shared/img/bbk/ador20261012-bb22e1.webp",
     "../_shared/img/bbk/ador20261009-24f0e4.webp",
     "../_shared/img/bbk/ador20260913-95bcb1.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": "ador"
   },
   "brandColor": "#9c4a2b",
   "skills": [
    "カット",
    "カラー",
    "パーマ",
    "デジタルパーマ",
    "縮毛矯正"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7262,
    "lng": 100.5795,
    "precision": "manual"
   }
  },
  {
   "slug": "balcony",
   "name": "Balcony Thong Lo",
   "nameKana": "バルコニー トンロー",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "phromphong",
    "thonglo"
   ],
   "stationText": "BTSトンロー、プロンポン",
   "type": 5,
   "typeName": "ナチュラル・隠れ家",
   "benchmark": "nanuk",
   "blurb": "はちみつトリートメント、透けるカラー。都内のサロンと提携。",
   "typeReason": "自分で「自然体な hair と lifestyle」と打ち出している。やわらかい写真と余白が合う。",
   "catch": "日本のトレンドをバンコクに届ける「トレンドサロン」",
   "desc": "スクンビット・ソイ47にある日本人が経営する美容院。都内の有名サロンと提携していて、勉強会や人材交流を行うことで、日本のトレンドをバンコクに発信する「トレンドサロン」です。透明感を演出する「透けるカラー」やバンコクの強い日差しで傷んだ髪や地肌をいたわる「はちみつトリートメント」が人気。また「自然派サロン」でもある同店には、厳選した自然由来のプロダクトが用意されているので、気になる方はスタッフにお問い合わせを！",
   "tel": "02-115-7714",
   "address": "14 Soi Sukhumvit 47, Khwaeng Khlong Tan Nuea, Khet Watthana, Krung Thep Maha Nakhon 10110",
   "hours": "9:00～18:00",
   "closed": "火曜日、第2・4水曜日",
   "web": "http://balcony-hair.tokyo/",
   "facebook": "https://www.facebook.com/Balcony.hair/",
   "instagram": "https://www.instagram.com/balcony_hair_",
   "line": "https://line.me/R/msg/text/?https%3A%2F%2Fbeautybkk.net%2Fbalcony",
   "bbUrl": "https://beautybkk.net/balcony",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/balcony-interior-635ba3.webp",
    "gallery": [
     "../_shared/img/bbk/balcony20261130-f39d79.webp",
     "../_shared/img/bbk/balcony20261112-0efde4.webp",
     "../_shared/img/bbk/balcony-promo-nov-2026-b9e2d3.webp",
     "../_shared/img/bbk/balcony20261001-a8f824.webp",
     "../_shared/img/bbk/balcony20260929-af701d.webp",
     "../_shared/img/bbk/balcony20260916-693e9e.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "トリートメント"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.72971,
    "lng": 100.57437,
    "precision": "soi"
   }
  },
  {
   "slug": "lilac",
   "name": "LILAC by 106Hair",
   "nameKana": "リラ by 106",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 4,
   "typeName": "髪質改善・ケア",
   "benchmark": "DaB",
   "blurb": "協会認定のヘッドスパ。リラックス。",
   "typeReason": "髪と頭皮のケアが軸。髪のアップで見せる。",
   "catch": "最新設備を完備！ヘッドスパとカットが評判のヘアサロン",
   "desc": "バンコクに多店舗展開する日系ヘアサロン「106 Hair Studio」の姉妹店。日本ヘッドスパ協会から正式認定されたヘッドスパは、頭皮の奥の筋肉をほぐし、健康的な髪と頭皮環境へと導いてくれます。日本人スタイリストも常駐しているのも嬉しいポイント。「極上のリラックスを提供してくれる」と人気です。",
   "tel": "02-042-8385",
   "address": "111/2 Thonglor Soi 5, Sukhumvit 55 Rd.",
   "hours": "10:00〜19:30",
   "closed": "水曜日、第3木曜日",
   "web": "https://lilachokkaido.com/",
   "facebook": "https://www.facebook.com/LilacHokkaido.by106",
   "instagram": "https://www.instagram.com/lilac106hair/",
   "line": "https://lin.ee/s2xcxNN",
   "bbUrl": "https://beautybkk.net/lilac",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/Lilac-8bbaca.webp",
    "gallery": [
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp",
     "../_shared/img/bbk/Short-hairstyle1-389988.webp",
     "../_shared/img/bbk/BKK-hair-salon-introduction-image-flower-3c162a.webp",
     "../_shared/img/bbk/Mens-hairstyle1-89654e.webp",
     "../_shared/img/bbk/Haes-spa1-4a4c99.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "縮毛矯正",
    "髪質改善",
    "トリートメント",
    "ヘッドスパ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7275,
    "lng": 100.57917,
    "precision": "soi"
   }
  },
  {
   "slug": "cuus-hair",
   "name": "Cuu's hair",
   "nameKana": "クーズヘア",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 4,
   "typeName": "髪質改善・ケア",
   "benchmark": "DaB",
   "blurb": "髪質改善「ヘアエステ」で艶髪。マンツーマン。白を基調。",
   "typeReason": "艶そのものが売り。髪のアップの写真や動画を、画面いっぱいに。",
   "catch": "清潔感のあるくつろぎの空間が人気",
   "desc": "トンロー・ソイ16にあるPenny’s Balconyの2Fにある日本人、タイ人に人気の日系美容院。白を基調とした店内は清潔感があり、ゆったりとくつろげる空間になっています。日本人のスタッフが常駐しているので、言葉の不安なく利用できます。髪や頭皮を綺麗にしたい、艶髪になりたい、髪を綺麗にされたい方には、タイでCuu’s hairだけの髪質改善コース『ヘアエステ』が大変支持を集めています。また、スカルプトリートメントも好評で、男性には、頭皮のチェックとケアがセットになった「頭皮環境改善コース」が人気。また、天然ヘナ100%のジャパンヘナ認定のヘアサロンでもあり、ジアミンアレルギーでヘアカラーが楽しめない方にもおすすめです。",
   "tel": "02-065-0909",
   "address": "2nd Fl., Penny’ s Balcony, Thonglor Soi 16, Sukhumvit 55 Rd.",
   "hours": "9:00～20:00 （火曜日のみ 9:00～18:00）",
   "closed": "水曜日、第2・4木曜日",
   "web": "https://cuushair.com/",
   "facebook": "https://www.facebook.com/cuushair/",
   "instagram": "https://www.instagram.com/cuushair/",
   "line": "http://line.me/ti/p/skk6845h",
   "bbUrl": "https://beautybkk.net/cuus-hair",
   "listed": true,
   "sampleHp": "https://kusabi-setup.github.io/salon-site-samples/cuus/",
   "photos": {
    "cover": "../_shared/img/bbk/Cuus-hair1-251ba9.webp",
    "gallery": [
     "../_shared/img/bbk/cuus-01dd91.webp",
     "../_shared/img/bbk/white-beige-color-a-long-layer-cut-by-ch-7db291.webp",
     "../_shared/img/bbk/cuus-hairは-最初から最後までスタイリストが1対1で担当する-マンツーマ-ee40bd.webp",
     "../_shared/img/bbk/aaaaaaaaayaaoeaaa-cuus-hair-aeaaaaayaaas-a4a807.webp",
     "../_shared/img/bbk/thank-you-to-all-our-lovely-customers-fo-ab15ef.webp",
     "../_shared/img/bbk/grossed-treatment-by-chana_cuushair-ปรบส-99fb4a.webp",
     "../_shared/img/bbk/deep-red-a-long-layer-cut-by-chana_cuush-7fd345.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp"
    ],
    "realSet": "cuus"
   },
   "brandColor": "#8a6d3b",
   "skills": [
    "カット",
    "カラー",
    "ハイライト",
    "縮毛矯正",
    "髪質改善",
    "トリートメント",
    "メンズカット",
    "ヘアセット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73475,
    "lng": 100.58274,
    "precision": "soi"
   }
  },
  {
   "slug": "ansr-japanese-hair-salon",
   "name": "ansR Japanese Hair Salon",
   "nameKana": "アンス・ジャパニーズ・ヘアサロン",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo",
    "ekkamai"
   ],
   "stationText": "BTSトンロー・エカマイ",
   "type": 4,
   "typeName": "髪質改善・ケア",
   "benchmark": "ZACC",
   "blurb": "酸性ストレート、KINUトリートメント。「リピート率90%」と発信。",
   "typeReason": "今のサイトも「キレイにまとまる艶髪へ」。白と淡い色で、髪の写真を主役に。",
   "catch": "ストレート・トリートメントが人気！女性リピート率の高いヘアサロン",
   "desc": "トンロー・ソイ20の「BAKARA Residence」内にある日系ヘアサロン。ミニマルでアットホームな雰囲気と高い技術力で、女性からの支持を集めています。人気の「酸性ストレート」は、しっかりとしたストレートが好みの方や、エイジング毛でお悩みの方に。もう一つの人気メニュー「KINUトリートメントストレート」は、ダメージ毛を落ち着かせたい方や、うるおいのある自然な雰囲気のストレートが好きな方におすすめ。ナチュラルなスタイルが好きな方にはピッタリのヘアサロンです。",
   "tel": "096-691-2001",
   "address": "Bakara Residence, A1, 20 Thong Lo, Khlong Tan Nuea, Watthana, Bangkok 10110",
   "hours": "9:00〜19:00",
   "closed": "月曜日",
   "web": "https://rush-bkk.com/ansr-salon/hair-salon/",
   "facebook": "",
   "instagram": "https://www.instagram.com/ansr_hair/",
   "line": "https://lin.ee/I1rBuvU",
   "bbUrl": "https://beautybkk.net/ansr-japanese-hair-salon",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/ansR-salon-introduction-cover-resize-0c4d65.webp",
    "gallery": [
     "../_shared/img/bbk/ansr-japanese-hair-salon-2b816e.webp",
     "../_shared/img/bbk/ansR20260929-fec9e6.webp",
     "../_shared/img/bbk/ansR20260928-e5ee9a.webp",
     "../_shared/img/bbk/ansR20260927-182170.webp",
     "../_shared/img/bbk/ansR20260925-c9a4b9.webp",
     "../_shared/img/bbk/ansR20260924-b128b8.webp",
     "../_shared/img/bbk/ansR20260923-124e94.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "縮毛矯正",
    "髪質改善",
    "トリートメント"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7242,
    "lng": 100.5787,
    "precision": "station"
   }
  },
  {
   "slug": "circle",
   "name": "Circle Hair Thonglor",
   "nameKana": "サークル ヘア トンロー",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 5,
   "typeName": "ナチュラル・隠れ家",
   "benchmark": "NERO",
   "blurb": "NYなど海外で経験。「1対1の施術」を大切に。",
   "typeReason": "オーナー個人の店。写真1枚だけの静かな形で、特別感を出す。",
   "catch": "海外経験の長いオーナーが「なりたいヘアスタイル」を実現",
   "desc": "トンロー・ソイ18のトンロータワーにある日系ヘアサロン。オーナーはニューヨークをはじめ、シンガポール、マレーシアと海外を経験しており、アジア人や白人の骨格や髪質を熟知しており、基本となるカット技術に定評があります。多忙を極めた海外での経験から、バンコクでは『1対1の施術を大切に』をコンセプトにしているので、大きな美容室は苦手な方におすすめです。トレンドのヘアスタイルからナチュラル、クラシックなスタイルまで幅広く対応してくれます。",
   "tel": "086-995-8520",
   "address": "790/15 Sukhumvit 55RD Thonglor Tower B Wattana Bangkok 10110",
   "hours": "9:00 – 19:30（カット最終受付 19:00）",
   "closed": "なし",
   "web": "",
   "facebook": "",
   "instagram": "https://www.instagram.com/maru_s.an/",
   "line": "https://lin.ee/TOHO3WZ",
   "bbUrl": "https://beautybkk.net/circle",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/circle-slider2-resize-eb5789.webp",
    "gallery": [
     "../_shared/img/bbk/circle-hair-thonglor-4-a974d3.webp",
     "../_shared/img/bbk/circle-hair-thonglor-3-dc9f5a.webp",
     "../_shared/img/bbk/circle-hair-thonglor-1-7ae8e9.webp",
     "../_shared/img/bbk/circle-hair-thonglor-acdf2f.webp",
     "../_shared/img/bbk/10-00-14-00-promotion-aaaaaaaaaaacaaaaaa-4ce13e.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp",
     "../_shared/img/bbk/Short-hairstyle1-389988.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "髪質改善"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7408,
    "lng": 100.58538,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "al-etro",
   "name": "AL etro",
   "nameKana": "アル エトロ",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "トンロー",
   "type": 2,
   "typeName": "デザイン・トレンド",
   "benchmark": "SHIMA",
   "blurb": "エレガントでロマンティック。コンテスト優勝歴のあるオーナー。",
   "typeReason": "今のサイトは白地にロゴだけ。作品の写真を1枚大きく足すと伝わる。※インスタのページは開けなかった。",
   "catch": "日本のコンテスト優勝したカット技術とデザイン力が魅力",
   "desc": "AL etro (アル・エトロ) は、「エレガントでロマンティックなヘアスタイル」をコンセプトに、2024年2月に新しくオープンした日系ヘアサロン。オーナーは、日本の著名なコンテストで優勝歴を持ち、業界誌にも取り上げられるなど、現在も日本の美容業界の第一線で活躍中。定評のあるカット技術とデザイン力で、一人ひとりがそれぞれ持っている魅力を引き出し、融合させたヘアスタイルを提案してくれます。『人とは違うヘアスタイル』にしたい、という方におすすめのサロン。使用する薬剤などはすべて日本製を使用していますので安心です。",
   "tel": "081-980-9047",
   "address": "2nd  FLOOR 8, Soi Sangngern (Thonglor 25), Klongton-Nua Wattana, Bangkok 10110",
   "hours": "9:30 – 19:00（カット最終受付 18:00）",
   "closed": "火曜日",
   "web": "https://al-hair.com/al-etro-bkk/",
   "facebook": "",
   "instagram": "https://www.instagram.com/al_etro_hairsalon/",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/AL-etro1-38c0ed.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.74068,
    "lng": 100.58347,
    "precision": "soi"
   }
  },
  {
   "slug": "fab-hair-relation-japan",
   "name": "FaB HAIR RELATION JAPAN",
   "nameKana": "ファブ ヘアリレーション",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 1,
   "typeName": "大人・上質",
   "benchmark": "AFLOAT",
   "blurb": "日本の多店舗サロンのバンコク本店。駅直結。エアウェーブ。",
   "typeReason": "今のサイトは髪の写真を全面に、「The essence of Japan in Bangkok」。この方向を保つ。※インスタのページは開けなかった。",
   "catch": "駅直結がうれしい日系ヘアサロン",
   "desc": "日本で多店舗展開する美容院のバンコク本店。BTSトンロー駅から直結のコンド内にあるので、天候を気にせず利用できるのが嬉しいポイントです。 外国人のナチュラルなクセ毛のような仕上がりが好評の低温パーマ「エアウェーブ」は大人女子に人気。日本語通訳スタッフもいるので安心です。",
   "tel": "02-160-0861",
   "address": "Room 204 Noble Remix, Sukhumvit Soi 36,Sukhumvit Road",
   "hours": "10:00〜18:45",
   "closed": "火曜日",
   "web": "http://fab-2011.com/",
   "facebook": "https://www.facebook.com/fabbangkok/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/FaB-Bangkok-Tonglo-b6fe76.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "パーマ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.723,
    "lng": 100.576,
    "precision": "manual"
   }
  },
  {
   "slug": "rapi-rabi-hair-coloring-thonglor",
   "name": "Rapi-rabi Hair Coloring Thonglor",
   "nameKana": "ラピラビ ヘアカラーリング",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 3,
   "typeName": "カラー専門",
   "benchmark": "SHACHU",
   "blurb": "ヘアカラー専門。タイに10店。インスタはタイ語が先。",
   "typeReason": "自分で「Only Color」と打ち出している。色のきれいな写真と短い一言。タイ語を先に。",
   "catch": "リピーター続出！日本人・タイ人に人気のヘアカラー専門店",
   "desc": "バンコクで6店舗を構える日本人経営のヘアカラー専門店。スクンビット・ソイ39にあった人気店が、トンローに場所を移しスケールアップしてオープンしました。通常のカラーだけでなく、白髪染め、ダブルカラーなど専門店ならではの豊富なメニューとリーズナブルな価格、質の高いサービスは利用者に大好評です。",
   "tel": "02-034-2877",
   "address": "4th Fl., / 953 community mall (ชั้น 4 124 Sukhumvit 53 Alley, Khlong Tan Nuea, Watthana, Bangkok 10110",
   "hours": "9:00～18:00",
   "closed": "水曜日",
   "web": "https://rapirabicolor.com/ja/",
   "facebook": "https://www.facebook.com/rapirabi.thonglor",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/rapirabi-494916.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "ハイライト",
    "白髪ぼかし"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73258,
    "lng": 100.57868,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "tomotomo",
   "name": "TOMOTOMO",
   "nameKana": "トモトモ",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 7,
   "typeName": "通いやすい・コスパ",
   "benchmark": "Lond",
   "blurb": "毎月でも通える、コスパのよいサロン。",
   "typeReason": "通いやすさが軸。※インスタが見つからず、紹介文で判断。",
   "catch": "美しくありたい女性を応援してくれるヘアサロン",
   "desc": "トンローの人気ヘアサロン、LUSRICAが新しくTOMOTOMOへとリニューアル。『KEEP YOUR BEAUTY ROUTINE』をコンセプトとしており、毎月でも通えるコスパに優れたヘアサロンとして生まれ変わりました。日本の技術を学んだヘアスタイリストが希望のヘアスタイルを再現。カラー剤も高品質な日本製のみを使用するなど、常に美しくいたい女性にとって心強い味方になってくれること間違いなし。もちろん、男性にもおすすめです。",
   "tel": "02-009-2616",
   "address": "141 Sukhumvit Soi 53",
   "hours": "10:00〜18:30（受付終了）",
   "closed": "水曜日、第3木曜日",
   "web": "",
   "facebook": "https://www.facebook.com/TOMOTOMO.BKK/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/LUSRICA-interior-73e637.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "ヘッドスパ",
    "メンズカット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73258,
    "lng": 100.57745,
    "precision": "address",
    "spread": true
   }
  },
  {
   "slug": "f-hair-salon",
   "name": "F. hair salon",
   "nameKana": "",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "phromphong",
    "thonglo"
   ],
   "stationText": "BTSトンロー ・プロンポン",
   "type": 4,
   "typeName": "髪質改善・ケア",
   "benchmark": "ZACC",
   "blurb": "水素で白髪予防・髪質改善。丁寧なカウンセリング。",
   "typeReason": "髪の悩みの解決が軸。※インスタが見つからず、紹介文で判断。",
   "catch": "フジスーパー2号店近く、49/1のArchie Nitro3階に新しくオープンしたF. hair salon。アソークにあるS.by HaLe’ L.A」の姉妹店であり、白髪予防、髪質改善に効果が期待できる活性酸素除去水素パウダーを取り扱うのは、バンコクではこちらと、アソークにあるグループ店「S. by Hale’L.A」のみ。また、当サロンの代表である高梨氏は、バンコクで一番丁寧なカウンセリングを行ってくれると定評。丁寧なカウンセリングから、一人ひとりに合ったヘアスタイルを提案してくれます。",
   "desc": "",
   "tel": "090-970-5832",
   "address": "47 Soi Sukhumvit 49/1, Khlong Tan Nuea, Watthana, Bangkok 10110 / （Archie Nitro cafeからお入りください）",
   "hours": "9:00〜18:00",
   "closed": "月曜日、火曜日",
   "web": "",
   "facebook": "",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/f2-1-f7f8f5.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "白髪ぼかし",
    "縮毛矯正",
    "髪質改善",
    "トリートメント"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73208,
    "lng": 100.57513,
    "precision": "address"
   }
  },
  {
   "slug": "cocochi",
   "name": "COCOCHI",
   "nameKana": "ココチ",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 4,
   "typeName": "髪質改善・ケア",
   "benchmark": "ZACC",
   "blurb": "低温デジタルパーマ。薬剤はすべて日本製。",
   "typeReason": "傷めないことが売り。きれいな髪で見せる。※インスタが見つからず、紹介文で判断。",
   "catch": "日本で多店舗展開する人気サロンのバンコク支店",
   "desc": "日本の技術を学んだスタイリストによるヘアスタイル提案と、髪のダメージを最小限に抑える低温デジタルパーマは、毎日のスタイリングを「楽にしてくれる」と好評。カラーやパーマ液などの薬剤は、すべて日本製を使用しているので安心して通えます。",
   "tel": "099-231 6287 / 063-402 4033",
   "address": "44/3-4 ชั้น 3 Thong Lo 13 Alley, Khlong Tan Nuea, Watthana, Bangkok 10110",
   "hours": "10:00〜18:00",
   "closed": "水曜日",
   "web": "",
   "facebook": "https://www.facebook.com/digitalperm.cocochi.thonglor.japanesestyle/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/cocochi-3bf83a.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "パーマ",
    "デジタルパーマ",
    "縮毛矯正",
    "髪質改善",
    "トリートメント"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73277,
    "lng": 100.58089,
    "precision": "soi"
   }
  },
  {
   "slug": "rikyu",
   "name": "Rikyu",
   "nameKana": "リキュウ",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 2,
   "typeName": "デザイン・トレンド",
   "benchmark": "SHIMA",
   "blurb": "東京・代官山 BOY の系列。タイ人スタイリストの作品が人気。",
   "typeReason": "インスタは作品の写真が強い。モードな写真1枚で見せる。",
   "catch": "代官山の人気サロンのバンコク支店",
   "desc": "トンロー駅から近く、静かなロケーションにある日本人経営の美容院。経験豊富なスタイリストが、自分にピッタリのヘアスタイルを提案してくれると評判です。自然光をふんだんに取り入れた広々とした店内は、リラックスできる空間になっています。",
   "tel": "02-115-5778, 094-216-2836",
   "address": "10-12 soi sukhumvit 32",
   "hours": "10:０0～18:00",
   "closed": "水曜日",
   "web": "http://boyrikyu.com/",
   "facebook": "https://www.facebook.com/boyrikyu/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/rikyu-img-8c0462.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.726,
    "lng": 100.57521,
    "precision": "address"
   }
  },
  {
   "slug": "cozy-hair-makeup",
   "name": "COZY HAIR & MAKEUP",
   "nameKana": "コージーヘア",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 5,
   "typeName": "ナチュラル・隠れ家",
   "benchmark": "NERO",
   "blurb": "静かな場所の隠れ家サロン。",
   "typeReason": "今のサイトは、一軒家の入口の写真が印象的。その1枚を主役にして、静かに見せる。",
   "catch": "「心地良いスタイル」を提案してくれる隠れ家ヘアサロン",
   "desc": "トンローの静かな場所にある日本人経営の美容院。「お客様にとって心地よいスタイル」を提供してくれる隠れ家ヘアサロンとして人気で、一人ひとりに最適なヘアスタイルを提案してくれます。",
   "tel": "02-381-9414",
   "address": "808/14 Soi Thararom 2, Sukhumvit Soi 55",
   "hours": "9:30～18:30",
   "closed": "第1火曜日、水曜日",
   "web": "http://cozyhairmakeup.com/",
   "facebook": "",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": null,
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.74141,
    "lng": 100.58451,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "atricka-hair-make-up",
   "name": "atricka hair & make-up",
   "nameKana": "アトリカ ヘア＆メイクアップ",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 1,
   "typeName": "大人・上質",
   "benchmark": "AFLOAT",
   "blurb": "骨格補正カット、プレミアムストレート、脱白髪染め。プライベートルーム。",
   "typeReason": "大人の悩みに応えるメニュー。今のサイトのモデル写真の方向を保って、上品に。",
   "catch": "プライベートを重視した一軒家ヘアサロン",
   "desc": "トンロー・ソイ6の静かな場所にある日本人経営の美容院。日本人も常駐しており、再現性の高い上質な施術とこだわりぬいたインテリアが人気です。プライベートルームも完備しています。",
   "tel": "08-2459-8100",
   "address": "Thong Lo 6 Alley, Khlong Tan Nuea, Watthana, Bangkok 10110",
   "hours": "9:00～18:00",
   "closed": "月曜日",
   "web": "https://atricka.com/",
   "facebook": "https://www.facebook.com/Atricka-Hair-Make-up-%E3%83%88%E3%83%B3%E3%83%AD%E3%83%BC-%E7%BE%8E%E5%AE%B9%E9%99%A2-147177312129444",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": null,
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "白髪ぼかし",
    "縮毛矯正"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.72816,
    "lng": 100.58059,
    "precision": "soi"
   }
  },
  {
   "slug": "joyn",
   "name": "JOYN",
   "nameKana": "ジョイン",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 2,
   "typeName": "デザイン・トレンド",
   "benchmark": "SHIMA",
   "blurb": "日本・タイの著名人に愛される人気店。",
   "typeReason": "センスで選ばれる店。※インスタが見つからず、紹介文で判断。",
   "catch": "静かな環境にある一軒家ヘアサロン",
   "desc": "トンローの静かな場所にある日本人オーナーのヘアサロン。日本、タイの著名人にも愛される人気店です。",
   "tel": "02-712-7167",
   "address": "161/17 Sukhumvit Rd, Khlong Toei Nuea, Watthana, Bangkok 10110",
   "hours": "10:00-19:00",
   "closed": "水曜日",
   "web": "",
   "facebook": "https://www.facebook.com/joynhair/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": null,
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7273,
    "lng": 100.5807,
    "precision": "manual"
   }
  },
  {
   "slug": "hair-studio-bam-boo",
   "name": "Hair Studio Bam-Boo",
   "nameKana": "ヘアスタジオ バンブー",
   "area": "トンロー",
   "areaSlug": "thonglo",
   "stations": [
    "thonglo"
   ],
   "stationText": "BTSトンロー",
   "type": 6,
   "typeName": "親子・安心",
   "benchmark": "SHRIMP",
   "blurb": "J-Avenue にある。老舗 ASKA の姉妹店。",
   "typeReason": "老舗の安心感が軸。※インスタが見つからず、紹介文で判断。",
   "catch": "便利な立地の日系美容院",
   "desc": "トンローの「J-Avenue」にある日本人経営の美容院。プロンポンの老舗美容院「ASKA」の姉妹店になります。",
   "tel": "089-811-7457（日本語）／02-712-6145",
   "address": "3 Fl., J-Avenue, Sukhumvit Soi 55",
   "hours": "9:00〜20:00",
   "closed": "",
   "web": "",
   "facebook": "",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": null,
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "キッズカット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.74037,
    "lng": 100.58461,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "akru-asoke",
   "name": "akru アソーク店",
   "nameKana": "アクル",
   "area": "アソーク",
   "areaSlug": "asoke",
   "stations": [
    "asoke"
   ],
   "stationText": "BTSアソーク、MRTスクンビット",
   "type": 7,
   "typeName": "通いやすい・コスパ",
   "benchmark": "NYNY",
   "blurb": "駅から3分、雨でも濡れない。3店舗。年中無休。",
   "typeReason": "通いやすさが軸。インスタはスタッフの集合写真など親しみがある。3店あるので、写真のすぐ下で店を選べる形が合う。",
   "catch": "駅チカで雨の日でも安心の美容院",
   "desc": "BTSアソーク駅やMRTスクンビット駅から徒歩で3分ほどの駅チカ日系美容院。akru アソーク店が入るインターチェンジビルは、スカイウォークや地下街に直結しているので、突然の雨でも大丈夫です。日本の技術を学んだスタイリストによるカットやカラーなどの技術は高く、接客レベルも総じて高いので日本と同じ感覚で通える美容院です。",
   "tel": "02-611-2511",
   "address": "UL Fl., Interchange Bldg., 399 Sukhumvit Rd.",
   "hours": "10:00〜19:00",
   "closed": "水曜日",
   "web": "https://akru-bkk.com/",
   "facebook": "https://www.facebook.com/akrusalon/ / webサイト / https://akru-bkk.com/",
   "instagram": "",
   "line": "https://lin.ee/kxtsO0h",
   "bbUrl": "https://beautybkk.net/akru-asoke",
   "listed": true,
   "sampleHp": "https://kusabi-setup.github.io/salon-site-samples/akru/",
   "photos": {
    "cover": "../_shared/img/bbk/akru-asoke-salon-photo-2-dca4fe.webp",
    "gallery": [
     "../_shared/img/bbk/akru-ASOKE1-278eba.webp",
     "../_shared/img/bbk/aaaaaaaaaay-ayaaaaacaeaaaaeaaaaaaaasaaa--ec35a6.webp",
     "../_shared/img/bbk/aeaayauaacaaau-aeaayauaacaaaa-aeaayauaac-24b139.webp",
     "../_shared/img/bbk/aeaaayaaaaaca-afaayaa-sexy-girl-iaaaaeay-218ee3.webp",
     "../_shared/img/bbk/ไมตองรอนาน-โทรจองกอนใคร-02-611-2511-akru-97f21a.webp",
     "../_shared/img/bbk/dhyydetox-aaauaaaasaaca-aaaoeaaaaayaacaa-eaac44.webp",
     "../_shared/img/bbk/แวะมาเปลยนผมสวย-กอนใคร-โทรเลย-02-2-4a05c7.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp"
    ],
    "realSet": "akru"
   },
   "brandColor": "#1f6f8b",
   "skills": [
    "カット",
    "カラー"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7375,
    "lng": 100.5606,
    "precision": "manual"
   }
  },
  {
   "slug": "rapi-rabi-color-asoke",
   "name": "Rapi-rabi color asoke",
   "nameKana": "ラピラビカラー アソーク",
   "area": "アソーク",
   "areaSlug": "asoke",
   "stations": [
    "asoke"
   ],
   "stationText": "BTSアソーク・MRTスクンビット",
   "type": 3,
   "typeName": "カラー専門",
   "benchmark": "SHACHU",
   "blurb": "ヘアカラー専門。分かりやすく手ごろな価格。",
   "typeReason": "トンロー店と同じ。色が主役。",
   "catch": "日本人・タイ人から人気のヘアカラー専門店",
   "desc": "バンコクで多店舗展開するヘアカラー専門店。最新トレンドのヘアカラーから白髪染めまで、幅広く対応しており、分かりやすくお手頃な価格が魅力です。日本人だけでなく、タイ人からも高い支持を集めています。",
   "tel": "02-2352-106",
   "address": "235, 28-31 Sukhumvit Soi 31",
   "hours": "9:00〜18:30",
   "closed": "水曜日",
   "web": "https://rapirabicolor.com/ja/",
   "facebook": "https://www.facebook.com/rapirabi.color31/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/rapirabi-asork-cf05d4.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "ハイライト",
    "白髪ぼかし"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.74032,
    "lng": 100.56724,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "sora",
   "name": "Hair room Sora",
   "nameKana": "ヘアルーム ソラ",
   "area": "アソーク",
   "areaSlug": "asoke",
   "stations": [
    "asoke"
   ],
   "stationText": "BTSアソーク・MRTスクンビット、ペチャブリー",
   "type": 6,
   "typeName": "親子・安心",
   "benchmark": "RUTH",
   "blurb": "日本で長年の経験。インスタはタイ語で、カラーの作品が多い。",
   "typeReason": "今のサイトは昔ながらで情報が多い。親しみやすさは残して、写真を大きく整理する。",
   "catch": "開放的な癒しの空間でリラックス",
   "desc": "長年、日本で経験を積んだヘアスタイリストによる施術が魅力の日系美容院。日本人の髪質を知り尽くしたヘアスタイリストだからこそ「自分の髪をあずけられる」信頼感が違います。また、カラーやパーマなどに使用する薬剤は高品質な日本製のみを使用しているので安心です。 開放感いっぱいの店内に癒されながら、カットやカラーが受けられるのも魅力の一つ。都会の喧騒から離れてリラックスしたい方にもおすすめのヘアサロンです。",
   "tel": "087-773-6786（日本語）02-169-1622",
   "address": "1st Fl., Sukhumvit Living Town, 299/7 Sukhumvit 21 Rd.",
   "hours": "10:00〜19:00",
   "closed": "月曜日",
   "web": "http://www.sora-picasso.com/",
   "facebook": "https://ja-jp.facebook.com/hair.room.sora.bangkok/",
   "instagram": "https://instagram.com/hairroomsora/",
   "line": "https://lin.ee/fT87QVX",
   "bbUrl": "https://beautybkk.net/sora",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/sola-interior-27214e.webp",
    "gallery": [
     "../_shared/img/bbk/sora20261124-8d5d40.webp",
     "../_shared/img/bbk/sora20261114-7a8c3e.webp",
     "../_shared/img/bbk/sora20261112-f042f4.webp",
     "../_shared/img/bbk/sora20261103-76de2a.webp",
     "../_shared/img/bbk/salmon-pink-color-カットカラートリートメントのセットメニューが-d50c60.webp",
     "../_shared/img/bbk/chestnut-brown-color-カットカラートリートメントのセットメニ-ee45f4.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "ハイライト",
    "パーマ",
    "髪質改善",
    "キッズカット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7395,
    "lng": 100.5617,
    "precision": "manual"
   }
  },
  {
   "slug": "s-by-hale-l-a",
   "name": "S.by HaLe' L.A",
   "nameKana": "エス",
   "area": "アソーク",
   "areaSlug": "asoke",
   "stations": [
    "asoke"
   ],
   "stationText": "BTSアソーク・MRTスクンビット",
   "type": 4,
   "typeName": "髪質改善・ケア",
   "benchmark": "ZACC",
   "blurb": "シャンプーソムリエが在籍。低ダメージの酸性ストレート、水素。",
   "typeReason": "髪の悩みの解決が軸。※インスタが見つからず、紹介文で判断。",
   "catch": "超希少！心理カウンセラー兼シャンプーソムリエ常駐の美容院",
   "desc": "昨年オープンしたばかりの「S.by HaLe’ L.A」は、世界的に見ても珍しい「シャンプーソムリエ」兼「心理カウンセラー」が在籍する日系の美容院。一人ひとりの髪や頭皮の状態を見極め、その人に合った薬剤をチョイスしてくれます。カットやカラーなどの技術も申し分なし。また、心理カウンセリングを含めた軽快なトークで、お客さまからの支持を集めています。 注目すべきはバンコクでは唯一の『低ダメージ酸性ストレート』。通常の施術と比較して、3分の1のダメージでストレートヘアを実現します。ほかにも、白髪の発生率を抑え髪を若返らせる『高濃度水素治療（2,500B）』や『オートクチュール髪質改善』など、ここでしか受けられないメニューにも注目です。",
   "tel": "080-395-4831",
   "address": "B1 Fl., PS Tower, 32/3 Sukhumvit Soi 21",
   "hours": "9:00〜20:00（最終受付19:00）",
   "closed": "月曜日・水曜日",
   "web": "",
   "facebook": "https://www.facebook.com/%E3%83%90%E3%83%B3%E3%82%B3%E3%82%AF%E7%BE%8E%E5%AE%B9%E5%AE%A4-S-Japanese-HAIR-SALON-108000097476516/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/s-c366a7.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "白髪ぼかし",
    "縮毛矯正",
    "髪質改善",
    "トリートメント"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7385,
    "lng": 100.5612,
    "precision": "manual"
   }
  },
  {
   "slug": "cheli-hair-23",
   "name": "CHELI HAIR 23",
   "nameKana": "チェリーヘア23",
   "area": "アソーク",
   "areaSlug": "asoke",
   "stations": [
    "asoke"
   ],
   "stationText": "BTSアソーク・MRTスクンビット、ペチャブリー",
   "type": 7,
   "typeName": "通いやすい・コスパ",
   "benchmark": "Lond",
   "blurb": "造形心理学を使った提案。手ごろな価格。",
   "typeReason": "手ごろさが軸。※サイトが開けず、紹介文で判断。",
   "catch": "ソイ49の人気の日系ヘアサロンがアソークへ",
   "desc": "もともとトンローエリアにあった人気の日系美容院がアソークに移転。「造形心理学」を応用したヘアスタイル提案は、その人が「なりたい」ヘアスタイルはもちろん、周りに「印象付けたい」イメージを再現してくれます。クオリティの高いヘアカットをリーズナブルな価格で受けられるのも人気の理由です。",
   "tel": "",
   "address": "Young Place (1F)118/77-78 soi Sukhunvit 23,Sukhunvit Rd.Klong toey Nue.Wattana.Bangkok 10110",
   "hours": "9:30～16:00",
   "closed": "月曜日、第2・3日曜日",
   "web": "https://chelihair.com/",
   "facebook": "https://www.facebook.com/radcheli",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/CHELI-HAIR23-ecb120.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.737,
    "lng": 100.5602,
    "precision": "station"
   }
  },
  {
   "slug": "vip-cheli-hair-29",
   "name": "VIP CHELI HAIR 29",
   "nameKana": "ビップ チェリーヘア29",
   "area": "アソーク",
   "areaSlug": "asoke",
   "stations": [
    "asoke"
   ],
   "stationText": "BTSアソーク・MRTスクンビット、ペチャブリー",
   "type": 7,
   "typeName": "通いやすい・コスパ",
   "benchmark": "Lond",
   "blurb": "多店舗の CHELI の姉妹店。日本人・タイ人に人気。",
   "typeReason": "CHELI HAIR 23 と同じ。",
   "catch": "バンコクで多店舗展開する人気の日系美容院",
   "desc": "バンコクで多店舗展開する「CHELI」の姉妹店。日本の技術を学んだヘアスタイリストがカットやパーマ、カラーを担当してくれるので、日本人には安心の美容院です。経験を積んだタイ人スタイリストが希望のヘアスタイルを再現してくれるので、希望するヘアスタイルやカラーの写真を持参するのがおすすめ。日本人、タイ人問わず人気のヘアサロンです。",
   "tel": "092-506-5550",
   "address": "513/2 soi sukhumvit29 sukhumvit rd. north klongtoey watthana bangkok10110",
   "hours": "9:00～18:00",
   "closed": "月曜日",
   "web": "https://chelihair.com/",
   "facebook": "https://www.facebook.com/vipCHELI",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/RAD-CHELI-HAIR29jpg-c6fc96.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "パーマ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73553,
    "lng": 100.56594,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "rok-cheli-barber-29",
   "name": "ROK CHELI BARBER 29",
   "nameKana": "ロックチェリーバーバー29",
   "area": "アソーク",
   "areaSlug": "asoke",
   "stations": [
    "asoke"
   ],
   "stationText": "BTSアソーク・MRTスクンビット、ペチャブリー",
   "type": 8,
   "typeName": "メンズ専用",
   "benchmark": "JUNES",
   "blurb": "男性専用。美容院が苦手な人でも入りやすい。",
   "typeReason": "仕上がりの写真を並べて、「こうなれる」を先に見せる。※紹介文で判断。",
   "catch": "バンコクの日系の美容院では珍しい「男性専用」ヘアサロン",
   "desc": "1Fの「VIP CHELI HAIR 29」と同じ日本人オーナーが経営する美容院。バンコクの日系美容院では珍しい「男性専用」となっており、美容院やヘアサロンが苦手と感じる方でも気兼ねなく入れます。日本の技術を学び経験を積んだスタイリストが施術を担当。希望のヘアスタイルがあれば、スマホでスクリーンショットなどを持参するのがおすすめです。",
   "tel": "06-1564-9432",
   "address": "29 Sukhumvit 29 Alley, Khlong Toei Nuea, Watthana, Bangkok 10110",
   "hours": "9:00～18:00",
   "closed": "月曜日",
   "web": "https://chelihair.com/",
   "facebook": "https://www.facebook.com/rokcheli29/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/ROK-0CHELI-BARBER-29-9eefc7.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "メンズカット"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.73553,
    "lng": 100.56471,
    "precision": "soi",
    "spread": true
   }
  },
  {
   "slug": "uni-hair-studio",
   "name": "UNI HAIR STUDIO",
   "nameKana": "ウニ ヘアスタジオ",
   "area": "プラカノン",
   "areaSlug": "phra-khanong",
   "stations": [
    "phra-khanong"
   ],
   "stationText": "BTSプラカノン",
   "type": 7,
   "typeName": "通いやすい・コスパ",
   "benchmark": "Lond",
   "blurb": "前髪カットなどのメンテナンスメニュー。プチプラ、駅近。Balcony の姉妹店。",
   "typeReason": "今のサイトも「髪を整えることを、毎日のルーティンに。」気軽さと手ごろさを、言葉で前に出す。",
   "catch": "プラカノン駅から徒歩ですぐの「トレンドサロン」がリブランディングオープン",
   "desc": "スクンビット・ソイ47にある日系美容院「Balcony」の姉妹店が、「UNI HAIR STUDIO」リブランディングオープン。UNI HAIR STUDIOの最大の特徴は、バングカットやポイントカラーなどの充実した『メンテナンスメニュー』。「前髪だけ少し切りたい…」といった気になっている部分をピンポイントで解決してくれます。短時間＆プチプライスなので、理想のヘアスタイルをキープできる”髪のメンテナンススタンド”として活用するのがオススメ。2ヶ月以内の次回予約をすると、次回の対象メニューが100〜200B引き（最大20%オフ）になるので、より通いやすいシステムになっています。",
   "tel": "02-056-1122",
   "address": "2F 1533/4 Sukhumvit Rd, Phra Khanong Nuea, Watthana, Krung Thep Maha Nakhon 10110",
   "hours": "9:00～20:00",
   "closed": "火曜日、第3水曜日",
   "web": "https://uni-hairsalon-bangkok.com/",
   "facebook": "",
   "instagram": "",
   "line": "https://line.me/R/msg/text/?https%3A%2F%2Fbeautybkk.net%2Funi-hair-studio",
   "bbUrl": "https://beautybkk.net/uni-hair-studio",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/UNI-HAIR-STUDIO-Top-8a0fe0.webp",
    "gallery": [
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp",
     "../_shared/img/bbk/Short-hairstyle1-389988.webp",
     "../_shared/img/bbk/BKK-hair-salon-introduction-image-flower-3c162a.webp",
     "../_shared/img/bbk/Mens-hairstyle1-89654e.webp",
     "../_shared/img/bbk/Haes-spa1-4a4c99.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7152,
    "lng": 100.5912,
    "precision": "station"
   }
  },
  {
   "slug": "bihatsu-bangkok",
   "name": "BIHATSU Bangkok",
   "nameKana": "ビハツ バンコク",
   "area": "オンヌット",
   "areaSlug": "onnut",
   "stations": [
    "onnut"
   ],
   "stationText": "BTSオンヌット",
   "type": 7,
   "typeName": "通いやすい・コスパ",
   "benchmark": "Of HAIR",
   "blurb": "メーカーの技術指導員だったオーナー。インスタはタイ語の料金案内が中心。",
   "typeReason": "地元のタイのお客さまにも通いやすい店として見せる。",
   "catch": "元有名美容メーカーの技術指導員が経営する日系ヘアサロン",
   "desc": "某有名美容メーカーの技術指導員だった日本人オーナーの美容院「BIHATSU Bangkok」。カットやカラー、パーマの技術は日本クオリティ。サービスについても好評で、日本人、タイ人から支持を集めています。使用する薬剤は日本製を使用しているのも高ポイント。オンヌットエリアで日系美容院をお探しの方は、ぜひ一度足を運んでみては。",
   "tel": "063-589-4424",
   "address": "10250 Krung Thep Maha Nakhon, Bangkok, Soi On Nut 30",
   "hours": "火‐木 11:00〜19:00、金‐日 11：00～20：00",
   "closed": "月曜日",
   "web": "https://bihatsu881356529.wordpress.com/",
   "facebook": "https://m.facebook.com/bihatsu/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/bihatsu-1b1dda.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "パーマ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.70685,
    "lng": 100.61866,
    "precision": "address"
   }
  },
  {
   "slug": "equipe-hair-salon",
   "name": "Equipe Hair salon",
   "nameKana": "エキップ ヘアサロン",
   "area": "オンヌット",
   "areaSlug": "onnut",
   "stations": [
    "onnut"
   ],
   "stationText": "BTSオンヌット",
   "type": 2,
   "typeName": "デザイン・トレンド",
   "benchmark": "PEEK-A-BOO",
   "blurb": "名古屋の人気店の姉妹店。",
   "typeReason": "日本の人気店の技術が売り。作品で見せる。※インスタが見つからず、紹介文で判断。",
   "catch": "オトナな女性のための癒し空間",
   "desc": "名古屋の人気店のバンコク姉妹店としてオンヌットにオープンした日系美容院。日本人オーナー兼トップスタイリストによるカットやカラーの技術は高く、オンヌットに住む日本人、タイ人から支持されている美容院です。",
   "tel": "02-742-5088",
   "address": "893 On-Nuch Road, Khwaeng Suanluang, Khet Suanluang, Bangkok 10250",
   "hours": "10:00〜20:00",
   "closed": "月曜日",
   "web": "",
   "facebook": "https://ja-jp.facebook.com/pages/Equipe/203067956521443",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/Equipe-d473db.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7056,
    "lng": 100.6011,
    "precision": "station"
   }
  },
  {
   "slug": "akru-chidlom",
   "name": "akru チットロム店",
   "nameKana": "アクル",
   "area": "チットロム",
   "areaSlug": "chidlom",
   "stations": [
    "chidlom"
   ],
   "stationText": "BTSチットロム",
   "type": 7,
   "typeName": "通いやすい・コスパ",
   "benchmark": "NYNY",
   "blurb": "15年以上の実績。駅直結。ヘッドスパ。",
   "typeReason": "アソーク店と同じ。",
   "catch": "駅直結で通いやすさが魅力の日系美容院",
   "desc": "バンコクで15年以上の実績をもつ日系美容院「akru」。BTSチットロム駅に直結の「Macury Tower」内にあるので、天候を気にせず通えるのが嬉しいポイントです。日本人オーナーによるクオリティの高い施術とヘッドスパが好評。タイ人スタッフの接客サービスも質が高いと評判です。",
   "tel": "02-255-2739",
   "address": "2nd Fl., Macury Tower, 52 Ploenchit Rd.",
   "hours": "10:00〜19:00",
   "closed": "水曜日",
   "web": "https://akru-bkk.com/",
   "facebook": "https://www.facebook.com/akrusalon/ / webサイト / https://akru-bkk.com/",
   "instagram": "",
   "line": "https://lin.ee/kxtsO0h",
   "bbUrl": "https://beautybkk.net/akru-chidlom",
   "listed": true,
   "sampleHp": "https://kusabi-setup.github.io/salon-site-samples/akru/",
   "photos": {
    "cover": "../_shared/img/bbk/akru-m-1614a2.webp",
    "gallery": [
     "../_shared/img/bbk/akru-chidlom-exterior2-c9e971.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp",
     "../_shared/img/bbk/Short-hairstyle1-389988.webp",
     "../_shared/img/bbk/BKK-hair-salon-introduction-image-flower-3c162a.webp",
     "../_shared/img/bbk/Mens-hairstyle1-89654e.webp",
     "../_shared/img/bbk/Haes-spa1-4a4c99.webp"
    ],
    "realSet": "akru"
   },
   "brandColor": "#1f6f8b",
   "skills": [
    "カット",
    "ヘッドスパ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7437,
    "lng": 100.5455,
    "precision": "manual"
   }
  },
  {
   "slug": "rapi-rabi-siam",
   "name": "Rapi-rabi Siam",
   "nameKana": "ラピラビ サイアム",
   "area": "サイアム",
   "areaSlug": "siam",
   "stations": [
    "siam"
   ],
   "stationText": "BTSサイアム",
   "type": 3,
   "typeName": "カラー専門",
   "benchmark": "SHACHU",
   "blurb": "ヘアカラー専門。買い物の合間に寄れる。",
   "typeReason": "トンロー店と同じ。",
   "catch": "日本人、タイ人に人気のヘアカラー専門店",
   "desc": "バンコクで多店舗展開する日本人経営のヘアカラー専門店。バンコクの人気ショッピングエリアであるサイアムにあるので、お買い物やランチの合間にも利用できます。リーズナブルな価格と豊富なカラーメニューは、日本人、タイ人問わず大好評。人気店なので、事前の予約をおすすめします。",
   "tel": "02-046-5540",
   "address": "218/2 Siam Square Soi 1, Pathum Wan, Bangkok, TH 10330",
   "hours": "10:00〜19:30",
   "closed": "水曜日、第2・4木曜日",
   "web": "https://rapirabicolor.com/ja/stores/rapi-rabi-siam/",
   "facebook": "https://www.facebook.com/rapirabi.siam",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/Rapi-rabi-Siam-a96ae2.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "ハイライト"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.74538,
    "lng": 100.53159,
    "precision": "address"
   }
  },
  {
   "slug": "106annex",
   "name": "106 HAIR STUDIO ANNEX ReMAKE",
   "nameKana": "106ヘアスタジオ アネックスリメイク",
   "area": "シーロム",
   "areaSlug": "silom",
   "stations": [
    "silom"
   ],
   "stationText": "BTSサラデーン、MRTシーロム",
   "type": 7,
   "typeName": "通いやすい・コスパ",
   "benchmark": "Of HAIR",
   "blurb": "駅から近い。日本語の通訳が常駐。",
   "typeReason": "通いやすさが軸。※インスタのページは開けず、紹介文で判断。",
   "catch": "日系美容院の老舗「106」の姉妹店",
   "desc": "スクンビットにある日系美容院「106 HAIR STUDIO」の姉妹店。日本人から技術を学んだトップスタイリストが希望のヘアスタイルを再現。もちろん、カラーやパーマの仕上がりもクオリティが高いと評判です。BTSサラデーン、MRTシーロムからも近く、通いやすい美容院です。日本語通訳者も常駐しています。",
   "tel": "02-2679-106",
   "address": "Soi SiLom 6, Suriya Wong, Bang Rak,klongton nua wattana, Bangkok, Thailand",
   "hours": "9:00 – 19:30",
   "closed": "水曜日、第3木曜日",
   "web": "https://106.co.th/",
   "facebook": "https://www.facebook.com/106ANNEX/",
   "instagram": "https://www.instagram.com/106annex/",
   "line": "https://lin.ee/s2xcxNN",
   "bbUrl": "https://beautybkk.net/106annex",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/106annex-exterior-545f06.webp",
    "gallery": [
     "../_shared/img/bbk/สวสดคะรานเปดใหบรการแลวคะ-1-3-52d4d7.webp",
     "../_shared/img/bbk/annex-mens1-6d06c5.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp",
     "../_shared/img/bbk/Short-hairstyle1-389988.webp",
     "../_shared/img/bbk/BKK-hair-salon-introduction-image-flower-3c162a.webp",
     "../_shared/img/bbk/Mens-hairstyle1-89654e.webp",
     "../_shared/img/bbk/Haes-spa1-4a4c99.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "パーマ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7281,
    "lng": 100.5325,
    "precision": "manual"
   }
  },
  {
   "slug": "rapi-rabi-silom",
   "name": "Rapi-rabi Silom",
   "nameKana": "ラピラビ シーロム",
   "area": "シーロム",
   "areaSlug": "silom",
   "stations": [
    "silom"
   ],
   "stationText": "BTSサラデーン、MRTシーロム",
   "type": 3,
   "typeName": "カラー専門",
   "benchmark": "SHACHU",
   "blurb": "ヘアカラー専門。オフィス街に近く、仕事帰りに。",
   "typeReason": "トンロー店と同じ。",
   "catch": "バンコクで人気のヘアカラー専門店がシーロムにも！",
   "desc": "プロンポン、アソークなどにも展開しているRapi-rabiのシーロム店。ヘアカラー専門店ならではの豊富なメニューと良心的な価格が、バンコク在住の日本人・タイ人の心をつかんでいます。オフィス街からも近いので、仕事帰りにもおすすめです。",
   "tel": "02-075-3388",
   "address": "35 Soi Phipat 2 Silom, Bangrak, Bangkok, Thailand 10500",
   "hours": "11:00 ～ 20:30",
   "closed": "水曜日、第2・4木曜日",
   "web": "https://rapirabicolor.com/ja/stores/rapi-rabi-silom/",
   "facebook": "https://www.facebook.com/rapirabisilom/",
   "instagram": "",
   "line": null,
   "bbUrl": null,
   "listed": false,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/Rapi-rabi-Silom-9b0d36.webp",
    "gallery": [],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "カット",
    "カラー",
    "ハイライト"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7272,
    "lng": 100.5302,
    "precision": "manual"
   }
  },
  {
   "slug": "akru-lumpini",
   "name": "akru ルンピニ店",
   "nameKana": "アクル",
   "area": "シーロム",
   "areaSlug": "silom",
   "stations": [
    "lumpini"
   ],
   "stationText": "MRTルンピニ",
   "type": 7,
   "typeName": "通いやすい・コスパ",
   "benchmark": "NYNY",
   "blurb": "駅のすぐそば。増毛メニュー。個室あり。",
   "typeReason": "アソーク店と同じ。",
   "catch": "駅直結で通いやすさが魅力の日系美容院",
   "desc": "バンコクで15年以上の実績をもち、アクセスの良さで人気の日系美容院「akru」。ほかの姉妹店と同じようにMRTルンピニ駅すぐそばの「Q House」内にあります。日本人オーナーによる質の高い施術とヘッドスパが好評。また、アデランス正規取扱店でもある同店では「アデランス増毛法」が受けられるように。個室も完備されているので、安心して施術が受けられます。",
   "tel": "02-677-7297",
   "address": "1st Fl., Q House Bldg., South Sathorn Rd.",
   "hours": "10:00〜19:00",
   "closed": "水曜日",
   "web": "https://akru-bkk.com/",
   "facebook": "https://www.facebook.com/akrusalon/ / webサイト / https://akru-bkk.com/",
   "instagram": "",
   "line": "https://lin.ee/kxtsO0h",
   "bbUrl": "https://beautybkk.net/akru-lumpini",
   "listed": true,
   "sampleHp": "https://kusabi-setup.github.io/salon-site-samples/akru/",
   "photos": {
    "cover": "../_shared/img/bbk/akru-c-1-8bfa9e.webp",
    "gallery": [
     "../_shared/img/bbk/akru-LUMPINI-exterior-bec7a0.webp",
     "../_shared/img/bbk/akru-color-f62bc9.webp",
     "../_shared/img/bbk/purple-balayage-1-c7d722.webp",
     "../_shared/img/bbk/グレーバリヤージュ-8e0252.webp",
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp",
     "../_shared/img/bbk/Short-hairstyle1-389988.webp",
     "../_shared/img/bbk/BKK-hair-salon-introduction-image-flower-3c162a.webp"
    ],
    "realSet": "akru"
   },
   "brandColor": "#1f6f8b",
   "skills": [
    "カット",
    "ヘッドスパ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7253,
    "lng": 100.546,
    "precision": "manual"
   }
  },
  {
   "slug": "mitsuba-relax-head-spa",
   "name": "Mitsuba Relax Head Spa",
   "nameKana": "ミツバ リラックス ヘッドスパ",
   "area": "プロンポン",
   "areaSlug": "phromphong",
   "stations": [
    "phromphong"
   ],
   "stationText": "BTSプロンポン",
   "type": 4,
   "typeName": "髪質改善・ケア",
   "benchmark": "DaB",
   "typeProvisional": true,
   "blurb": "ヘッドスパ専門店。頭皮と髪のケアをゆっくり受けられます。",
   "typeReason": "ヘッドスパ専門店。別紙の 8 つの型には載っていないため、型 4 に仮で置いている（内部メモ）。",
   "catch": "",
   "desc": "",
   "tel": "",
   "address": "",
   "hours": "",
   "closed": "",
   "web": "",
   "facebook": "",
   "instagram": "https://www.instagram.com/mitsuba.bangkok/",
   "line": "https://lin.ee/vbRSR5E",
   "bbUrl": "https://beautybkk.net/mitsuba-relax-head-spa",
   "listed": true,
   "sampleHp": null,
   "photos": {
    "cover": "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
    "gallery": [
     "../_shared/img/bbk/Beauty-contents-1-f08962.webp",
     "../_shared/img/bbk/Hair-coloring-1-f883d6.webp",
     "../_shared/img/bbk/Short-hairstyle1-389988.webp",
     "../_shared/img/bbk/BKK-hair-salon-introduction-image-flower-3c162a.webp",
     "../_shared/img/bbk/Mens-hairstyle1-89654e.webp",
     "../_shared/img/bbk/Haes-spa1-4a4c99.webp"
    ],
    "realSet": null
   },
   "brandColor": null,
   "skills": [
    "ヘッドスパ"
   ],
   "skillsNote": "紹介文・作品タグ・店の種類から機械的に抜き出した仮の値（店に未確認）",
   "geo": {
    "lat": 13.7305,
    "lng": 100.5697,
    "precision": "station"
   }
  }
 ],
 "stylists": [
  {
   "id": "bell-hina",
   "storeSlug": "bell",
   "name": "Hina",
   "role": "HAIR STYLIST",
   "photo": "../_shared/img/bell/hina.webp",
   "oneLiner": "顔まわりの小さな変化で、印象を整えます。",
   "tags": [
    "顔まわりカット",
    "透明感カラー",
    "トリートメント"
   ],
   "languages": [
    "日本語",
    "English"
   ],
   "works": [
    "../_shared/img/bell/ig-1.webp",
    "../_shared/img/bell/ig-2.webp",
    "../_shared/img/bell/ig-3.webp"
   ],
   "instagram": null,
   "provisional": true,
   "skills": [
    "カット",
    "カラー",
    "トリートメント"
   ],
   "careerYears": null
  },
  {
   "id": "bell-airy",
   "storeSlug": "bell",
   "name": "Airy",
   "role": "HAIR STYLIST",
   "photo": "../_shared/img/bell/airy.webp",
   "oneLiner": "髪質に合わせたカラーと、再現しやすいカット。",
   "tags": [
    "カラー",
    "ハイライト",
    "パーマ"
   ],
   "languages": [
    "日本語",
    "ไทย"
   ],
   "works": [
    "../_shared/img/bell/ig-5.webp",
    "../_shared/img/bell/ig-7.webp",
    "../_shared/img/bell/ig-8.webp"
   ],
   "instagram": null,
   "provisional": true,
   "skills": [
    "カラー",
    "ハイライト",
    "パーマ"
   ],
   "careerYears": null
  },
  {
   "id": "bell-hide",
   "storeSlug": "bell",
   "name": "hide",
   "role": "MANAGER",
   "photo": "../_shared/img/bell/hide.webp",
   "oneLiner": "ご希望を伺ってから、どこをどれくらい変えるかを一緒に決めます。",
   "tags": [
    "メンズカット",
    "ヘッドスパ",
    "カウンセリング"
   ],
   "languages": [
    "日本語",
    "English",
    "ไทย"
   ],
   "works": [
    "../_shared/img/bell/ig-4.webp",
    "../_shared/img/bell/ig-6.webp",
    "../_shared/img/bell/ig-9.webp"
   ],
   "instagram": null,
   "provisional": true,
   "skills": [
    "メンズカット",
    "ヘッドスパ"
   ],
   "careerYears": null
  },
  {
   "id": "ador-yuta",
   "storeSlug": "ador",
   "name": "Yuta Sakurai",
   "role": "OWNER STYLIST",
   "photo": "../_shared/img/ador/ora.webp",
   "oneLiner": "ヘアカットやカラーで日常を明るくハッピーに。",
   "tags": [
    "パーマ",
    "デジタルパーマ",
    "カウンセリング"
   ],
   "languages": [
    "日本語",
    "ไทย"
   ],
   "works": [
    "../_shared/img/ador/ig-1.webp",
    "../_shared/img/ador/ig-2.webp",
    "../_shared/img/ador/ig-3.webp"
   ],
   "instagram": "https://www.instagram.com/hairatelierador/",
   "provisional": true,
   "skills": [
    "パーマ",
    "デジタルパーマ"
   ],
   "careerYears": null
  },
  {
   "id": "ador-namfon",
   "storeSlug": "ador",
   "name": "Namfon",
   "role": "ASSISTANT",
   "photo": "../_shared/img/ador/namfon.webp",
   "oneLiner": "シャンプーとトリートメントを担当します。",
   "tags": [
    "トリートメント",
    "ヘッドスパ"
   ],
   "languages": [
    "ไทย",
    "English"
   ],
   "works": [
    "../_shared/img/ador/ig-4.webp",
    "../_shared/img/ador/ig-5.webp",
    "../_shared/img/ador/ig-6.webp"
   ],
   "instagram": null,
   "provisional": true,
   "skills": [
    "トリートメント",
    "ヘッドスパ"
   ],
   "careerYears": null
  },
  {
   "id": "ador-kwan",
   "storeSlug": "ador",
   "name": "Kwan",
   "role": "ASSISTANT",
   "photo": "../_shared/img/ador/kwan.webp",
   "oneLiner": "カラーの塗布とケアを担当します。",
   "tags": [
    "カラー",
    "トリートメント"
   ],
   "languages": [
    "ไทย",
    "日本語"
   ],
   "works": [
    "../_shared/img/ador/ig-7.webp",
    "../_shared/img/ador/ig-8.webp",
    "../_shared/img/ador/ig-9.webp"
   ],
   "instagram": null,
   "provisional": true,
   "skills": [
    "カラー",
    "トリートメント"
   ],
   "careerYears": null
  },
  {
   "id": "ciel-aki",
   "storeSlug": "ciel",
   "name": "AKI",
   "role": "OWNER STYLIST",
   "photo": null,
   "oneLiner": "日本とシドニーで培った技術で、あなたらしいスタイルを。",
   "tags": [
    "カラー",
    "縮毛矯正",
    "ヘッドスパ"
   ],
   "languages": [
    "日本語",
    "English"
   ],
   "works": [],
   "instagram": "https://www.instagram.com/aki_hair_ciel789",
   "provisional": true,
   "skills": [
    "カラー",
    "縮毛矯正",
    "ヘッドスパ"
   ],
   "careerYears": null
  },
  {
   "id": "aki-endo-hair-salon-staff",
   "storeSlug": "aki-endo-hair-salon",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": "https://instagram.com/akiendo_hairsalon?igshid=YmMyMTA2M2Y=",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "rossa-hair-staff",
   "storeSlug": "rossa-hair",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": "https://www.instagram.com/rossa_hair/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "106hair-staff",
   "storeSlug": "106hair",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [
    "../_shared/img/bbk/106hair20261130-640x640-c71123.webp",
    "../_shared/img/bbk/106hair20261129-640x640-302dd1.webp",
    "../_shared/img/bbk/106hair20261128-640x640-406781.webp"
   ],
   "instagram": "https://www.instagram.com/106hair/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "zan-staff",
   "storeSlug": "zan",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [
    "../_shared/img/bbk/aaahighlight-coloraa-zanaafaafsafafaafaa-380422.webp"
   ],
   "instagram": "https://www.instagram.com/haircraftzan",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "dear-staff",
   "storeSlug": "dear",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [
    "../_shared/img/bbk/b-ex-seminar-in-chiang-mai-今回モデルをお願いしたのは-695bfd.webp",
    "../_shared/img/bbk/ayaaaaaaeaaaaoeaaasasafaaaaz-before-aaua-0aa71e.webp",
    "../_shared/img/bbk/aaaaaaauaaoeaaeazaaaaeayaeacaaaoeaeazaua-a15812.webp"
   ],
   "instagram": "https://www.instagram.com/dearhairdesign/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "hair-salon-so-staff",
   "storeSlug": "hair-salon-so",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": "https://www.instagram.com/masatothai34/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "clover-staff",
   "storeSlug": "clover",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": "https://www.instagram.com/cloverhair2/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "canna-staff",
   "storeSlug": "canna",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": null,
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "yams-staff",
   "storeSlug": "yams",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": null,
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "cuchu-hair-design-staff",
   "storeSlug": "cuchu-hair-design",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [
    "../_shared/img/bbk/cuchu20261128-640x640-7ee561.webp",
    "../_shared/img/bbk/cuchu20261124-640x640-bae0db.webp",
    "../_shared/img/bbk/cuchu20261116-640x640-4380b1.webp"
   ],
   "instagram": "https://www.instagram.com/cuchu.bkk/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "uru-salon-staff",
   "storeSlug": "uru-salon",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": "https://www.instagram.com/urusalon/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "cutman-staff",
   "storeSlug": "cutman",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": "https://www.instagram.com/cutman.bkk/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "coco106-staff",
   "storeSlug": "coco106",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": "https://www.instagram.com/coco106_/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "balcony-staff",
   "storeSlug": "balcony",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [
    "../_shared/img/bbk/balcony20261112-640x640-fe8876.webp"
   ],
   "instagram": "https://www.instagram.com/balcony_hair_",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "lilac-staff",
   "storeSlug": "lilac",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": "https://www.instagram.com/lilac106hair/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "cuus-hair-staff",
   "storeSlug": "cuus-hair",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [
    "../_shared/img/bbk/white-beige-color-a-long-layer-cut-by-ch-7dbe6e.webp",
    "../_shared/img/bbk/deep-red-a-long-layer-cut-by-chana_cuush-c021eb.webp",
    "../_shared/img/bbk/pink-highlightby-chana_cuushair-ชอบสนไหม-521f7b.webp"
   ],
   "instagram": "https://www.instagram.com/cuushair/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "ansr-japanese-hair-salon-staff",
   "storeSlug": "ansr-japanese-hair-salon",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": "https://www.instagram.com/ansr_hair/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "circle-staff",
   "storeSlug": "circle",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": "https://www.instagram.com/maru_s.an/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "akru-asoke-staff",
   "storeSlug": "akru-asoke",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": null,
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "sora-staff",
   "storeSlug": "sora",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [
    "../_shared/img/bbk/sora20261124-640x640-da69c0.webp",
    "../_shared/img/bbk/sora20261114-640x640-29745d.webp",
    "../_shared/img/bbk/sora20261112-640x640-914a03.webp"
   ],
   "instagram": "https://instagram.com/hairroomsora/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "uni-hair-studio-staff",
   "storeSlug": "uni-hair-studio",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": null,
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "akru-chidlom-staff",
   "storeSlug": "akru-chidlom",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": null,
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "106annex-staff",
   "storeSlug": "106annex",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": "https://www.instagram.com/106annex/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "akru-lumpini-staff",
   "storeSlug": "akru-lumpini",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": null,
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  },
  {
   "id": "mitsuba-relax-head-spa-staff",
   "storeSlug": "mitsuba-relax-head-spa",
   "name": null,
   "role": "STYLIST",
   "photo": null,
   "oneLiner": null,
   "tags": [],
   "languages": [],
   "works": [],
   "instagram": "https://www.instagram.com/mitsuba.bangkok/",
   "provisional": true,
   "placeholder": true,
   "skills": [],
   "careerYears": null
  }
 ],
 "works": [
  {
   "id": "w01",
   "title": "オーガニックカラーナチュラルベージュ可愛い似合わせミディアムレイヤー",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261130-640x640-c71123.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261130",
   "tags": [
    "カラー",
    "ミディアム",
    "レイヤー",
    "ベージュ"
   ],
   "stylistId": null
  },
  {
   "id": "w02",
   "title": "可愛い似合わせ艶レイヤーボブ",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261129-640x640-302dd1.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261129",
   "tags": [
    "ボブ",
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w03",
   "title": "Hair donation cut",
   "storeSlug": "cuchu-hair-design",
   "img": "../_shared/img/bbk/cuchu20261128-640x640-7ee561.webp",
   "source": "https://beautybkk.net/cuchu-hair-design-20261128",
   "tags": [],
   "stylistId": null
  },
  {
   "id": "w04",
   "title": "可愛い似合わせベージュカラーふんわりショートレイヤー",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261128-640x640-406781.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261128",
   "tags": [
    "カラー",
    "ショート",
    "レイヤー",
    "ベージュ"
   ],
   "stylistId": null
  },
  {
   "id": "w05",
   "title": "トップストレートパーマ＋アッシュブラウンカラー艶々ナチュラルロング",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261127-640x640-12f766.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261127",
   "tags": [
    "カラー",
    "ロング",
    "パーマ",
    "ストレート",
    "アッシュ",
    "ブラウン"
   ],
   "stylistId": null
  },
  {
   "id": "w06",
   "title": "可愛い似合わせアッシュブラウンカラーミディアムグラデーション",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261126-640x640-e7aec0.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261126",
   "tags": [
    "カラー",
    "ミディアム",
    "アッシュ",
    "ブラウン"
   ],
   "stylistId": null
  },
  {
   "id": "w07",
   "title": "Autumn Promotion",
   "storeSlug": "sora",
   "img": "../_shared/img/bbk/sora20261124-640x640-da69c0.webp",
   "source": "https://beautybkk.net/hair-room-sora-20261124",
   "tags": [],
   "stylistId": null
  },
  {
   "id": "w08",
   "title": "Wolf cut with spiral perm",
   "storeSlug": "cuchu-hair-design",
   "img": "../_shared/img/bbk/cuchu20261124-640x640-bae0db.webp",
   "source": "https://beautybkk.net/cuchu-hair-design-20261124",
   "tags": [
    "パーマ"
   ],
   "stylistId": null
  },
  {
   "id": "w09",
   "title": "可愛い似合わせ艶ふんわりミディアムレイヤー",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261124-640x640-e9c4fd.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261124",
   "tags": [
    "ミディアム",
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w10",
   "title": "可愛い似合わせふんわりミディアムレイヤー",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261123-640x640-66e4bd.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261123",
   "tags": [
    "ミディアム",
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w11",
   "title": "オーガニックカラーナチュラルアッシュ可愛い似合わせ艶ショートボブ",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261121-640x640-5f8348.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261121",
   "tags": [
    "カラー",
    "ボブ",
    "ショート",
    "アッシュ"
   ],
   "stylistId": null
  },
  {
   "id": "w12",
   "title": "ブリーチ＋ベージュカラー可愛い似合わせ艶ロング",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261120-640x640-56296c.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261120",
   "tags": [
    "カラー",
    "ロング",
    "ベージュ"
   ],
   "stylistId": null
  },
  {
   "id": "w13",
   "title": "可愛い似合わせ毛先カールセミロングレイヤー",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261117-640x640-59d5d6.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261117",
   "tags": [
    "ロング",
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w14",
   "title": "Soft layers, natural waves, and effortless movement",
   "storeSlug": "cuchu-hair-design",
   "img": "../_shared/img/bbk/cuchu20261116-640x640-4380b1.webp",
   "source": "https://beautybkk.net/cuchu-hair-design-20261116",
   "tags": [
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w15",
   "title": "Non Bleach High light /ノンブリーチハイライトカラー",
   "storeSlug": "sora",
   "img": "../_shared/img/bbk/sora20261114-640x640-29745d.webp",
   "source": "https://beautybkk.net/hair-room-sora-20261114",
   "tags": [
    "カラー",
    "ハイライト"
   ],
   "stylistId": null
  },
  {
   "id": "w16",
   "title": "可愛い似合わせミディアムボブレイヤー",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261114-640x640-9f7985.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261114",
   "tags": [
    "ボブ",
    "ミディアム",
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w17",
   "title": "リバースバレイヤージュ×デザインカラー",
   "storeSlug": "dear",
   "img": "../_shared/img/bbk/b-ex-seminar-in-chiang-mai-今回モデルをお願いしたのは-695bfd.webp",
   "source": "https://beautybkk.net/dear-hair-design-20261113-2",
   "tags": [
    "カラー",
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w18",
   "title": "White Beige color × Long Layer Cut",
   "storeSlug": "cuus-hair",
   "img": "../_shared/img/bbk/white-beige-color-a-long-layer-cut-by-ch-7dbe6e.webp",
   "source": "https://beautybkk.net/cuus-hair-20261113",
   "tags": [
    "カラー",
    "ロング",
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w19",
   "title": "Pink Red Brown Color/ピンクレッドブラウンカラー",
   "storeSlug": "sora",
   "img": "../_shared/img/bbk/sora20261112-640x640-914a03.webp",
   "source": "https://beautybkk.net/hair-room-sora-20261112",
   "tags": [
    "カラー",
    "ブラウン",
    "レッド",
    "ピンク"
   ],
   "stylistId": null
  },
  {
   "id": "w20",
   "title": "「こんな髪にしたい」を、日本語で気軽に",
   "storeSlug": "balcony",
   "img": "../_shared/img/bbk/balcony20261112-640x640-fe8876.webp",
   "source": "https://beautybkk.net/balcony-20261112",
   "tags": [],
   "stylistId": null
  },
  {
   "id": "w21",
   "title": "可愛い似合わせ ふんわりカールレイヤーセミロング",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261112-640x640-785983.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261112",
   "tags": [
    "ロング",
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w22",
   "title": "ZANオリジナルハイライトカラー",
   "storeSlug": "zan",
   "img": "../_shared/img/bbk/aaahighlight-coloraa-zanaafaafsafafaafaa-380422.webp",
   "source": "https://beautybkk.net/hair-craft-zan-20261109",
   "tags": [
    "カラー",
    "ハイライト"
   ],
   "stylistId": null
  },
  {
   "id": "w23",
   "title": "アッシュブラウンカラー可愛い似合わせ耳かけショート",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261109-640x640-15f42e.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261109",
   "tags": [
    "カラー",
    "ショート",
    "アッシュ",
    "ブラウン"
   ],
   "stylistId": null
  },
  {
   "id": "w24",
   "title": "オーガニックカラーナチュラルベージュ可愛い似合わせ艶々ロング",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261108-640x640-17c628.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261108",
   "tags": [
    "カラー",
    "ロング",
    "ベージュ"
   ],
   "stylistId": null
  },
  {
   "id": "w25",
   "title": "可愛い似合わせナチュラルローレイヤーセミロング",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261107-640x640-56fcbf.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261107",
   "tags": [
    "ロング",
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w26",
   "title": "Hair donation cut",
   "storeSlug": "cuchu-hair-design",
   "img": "../_shared/img/bbk/cuchu20261106-640x640-589cbd.webp",
   "source": "https://beautybkk.net/cuchu-hair-design-20261106",
   "tags": [],
   "stylistId": null
  },
  {
   "id": "w27",
   "title": "オーガニックカラーローズブラウン可愛い似合わせ艶ショートボブ",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261106-640x640-26632b.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261106",
   "tags": [
    "カラー",
    "ボブ",
    "ショート",
    "ブラウン"
   ],
   "stylistId": null
  },
  {
   "id": "w28",
   "title": "Deep Red × Long Layer Cut",
   "storeSlug": "cuus-hair",
   "img": "../_shared/img/bbk/deep-red-a-long-layer-cut-by-chana_cuush-c021eb.webp",
   "source": "https://beautybkk.net/cuus-hair-20261105",
   "tags": [
    "ロング",
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w29",
   "title": "Two tone highlights × Curly Hair",
   "storeSlug": "cuchu-hair-design",
   "img": "../_shared/img/bbk/cuchu20261105-640x640-0c05e6.webp",
   "source": "https://beautybkk.net/cuchu-hair-design-20261105",
   "tags": [
    "ハイライト"
   ],
   "stylistId": null
  },
  {
   "id": "w30",
   "title": "よくあるハチ上の毛先が退色して明るくなっているパターンを解決",
   "storeSlug": "dear",
   "img": "../_shared/img/bbk/ayaaaaaaeaaaaoeaaasasafaaaaz-before-aaua-0aa71e.webp",
   "source": "https://beautybkk.net/dear-hair-design-20261105",
   "tags": [],
   "stylistId": null
  },
  {
   "id": "w31",
   "title": "ストカールで可愛い似合わせふんわりカールセミロング",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261105-640x640-b265b9.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261105",
   "tags": [
    "ロング"
   ],
   "stylistId": null
  },
  {
   "id": "w32",
   "title": "Autumn Promotion",
   "storeSlug": "sora",
   "img": "../_shared/img/bbk/sora20261103-640x640-35e847.webp",
   "source": "https://beautybkk.net/hair-room-sora-20261103",
   "tags": [],
   "stylistId": null
  },
  {
   "id": "w33",
   "title": "らかい雰囲気をより出す為にレイヤーは少しだけ入れています",
   "storeSlug": "dear",
   "img": "../_shared/img/bbk/aaaaaaauaaoeaaeazaaaaeayaeacaaaoeaeazaua-a15812.webp",
   "source": "https://beautybkk.net/dear-hair-design-20261103",
   "tags": [
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w34",
   "title": "可愛い似合わせゆる巻ロング",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261103-640x640-d67dd8.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261103",
   "tags": [
    "ロング"
   ],
   "stylistId": null
  },
  {
   "id": "w35",
   "title": "Pink Highlight",
   "storeSlug": "cuus-hair",
   "img": "../_shared/img/bbk/pink-highlightby-chana_cuushair-ชอบสนไหม-521f7b.webp",
   "source": "https://beautybkk.net/cuus-hair-20261102",
   "tags": [
    "ハイライト"
   ],
   "stylistId": null
  },
  {
   "id": "w36",
   "title": "ふんわりパーマ＋リタッチカラー可愛い似合わせふんわりカールロング",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261102-640x640-a3a50e.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261102",
   "tags": [
    "カラー",
    "ロング",
    "パーマ"
   ],
   "stylistId": null
  },
  {
   "id": "w37",
   "title": "Natural Brown × Layered Cut",
   "storeSlug": "cuus-hair",
   "img": "../_shared/img/bbk/natural-brown--layered-cut-by-chana_cuus-baef4a.webp",
   "source": "https://beautybkk.net/cuus-hair-20261101",
   "tags": [
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w38",
   "title": "ミニボブ × リーフグレージュ",
   "storeSlug": "dear",
   "img": "../_shared/img/bbk/dear20261101-640x640-da7852.webp",
   "source": "https://beautybkk.net/%e3%83%9f%e3%83%8b%e3%83%9c%e3%83%96-x-%e3%83%aa%e3%83%bc%e3%83%95%e3%82%b0%e3%83%ac%e3%83%bc%e3%82%b8%e3%83%a5%e3%80%90dear-hair-design%e3%80%91",
   "tags": [
    "ボブ"
   ],
   "stylistId": null
  },
  {
   "id": "w39",
   "title": "New hair, new mood.",
   "storeSlug": "bell",
   "img": "../_shared/img/bbk/new-hair-new-mood-a-aauaoeaaauaafasa-aaa-037c50.webp",
   "source": "https://beautybkk.net/bell-otonagami-20261031",
   "tags": [],
   "stylistId": null
  },
  {
   "id": "w40",
   "title": "Hair donation cut",
   "storeSlug": "cuchu-hair-design",
   "img": "../_shared/img/bbk/cuchu20261031-640x640-d89b1d.webp",
   "source": "https://beautybkk.net/cuchu-hair-design-20261031",
   "tags": [],
   "stylistId": null
  },
  {
   "id": "w41",
   "title": "オーガニックカラーナチュラルオリーブアッシュ可愛い似合わせミディアムウルフ",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261031-640x640-7ff947.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261031",
   "tags": [
    "カラー",
    "ミディアム",
    "アッシュ"
   ],
   "stylistId": null
  },
  {
   "id": "w42",
   "title": "Dark Olive Brown × Layered Cut",
   "storeSlug": "cuus-hair",
   "img": "../_shared/img/bbk/dark-olive-brown-a-layered-cut-by-chana_-ba39f8.webp",
   "source": "https://beautybkk.net/cuus-hair-20261030",
   "tags": [
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w43",
   "title": "オーガニックカラーオリーブベージュ可愛い似合わせふんわりボブ",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261030-640x640-fa3bdc.webp",
   "source": "https://beautybkk.net/106-hair-studio-20261030",
   "tags": [
    "カラー",
    "ボブ",
    "ベージュ"
   ],
   "stylistId": null
  },
  {
   "id": "w44",
   "title": "Layer Bob",
   "storeSlug": "cuus-hair",
   "img": "../_shared/img/bbk/layer-bob-by-chana_cuushair-asaasaaaaaua-578a61.webp",
   "source": "https://beautybkk.net/cuus-hair-20261029",
   "tags": [
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w45",
   "title": "オーガニックカラーナチュラルベージュ可愛い似合わせレイヤーミディアム",
   "storeSlug": "106hair",
   "img": "../_shared/img/bbk/106hair20261029-640x640-c70d6f.webp",
   "source": "https://beautybkk.net/%e3%82%aa%e3%83%bc%e3%82%ac%e3%83%8b%e3%83%83%e3%82%af%e3%82%ab%e3%83%a9%e3%83%bc%e3%83%8a%e3%83%81%e3%83%a5%e3%83%a9%e3%83%ab%e3%83%99%e3%83%bc%e3%82%b8%e3%83%a5%e5%8f%af%e6%84%9b%e3%81%84%e4%bc%bc",
   "tags": [
    "カラー",
    "ミディアム",
    "レイヤー",
    "ベージュ"
   ],
   "stylistId": null
  },
  {
   "id": "w46",
   "title": "Natural bob style",
   "storeSlug": "cuchu-hair-design",
   "img": "../_shared/img/bbk/cuchu20261028-640x640-2fe2a6.webp",
   "source": "https://beautybkk.net/cuchu-hair-design-20261027-2",
   "tags": [],
   "stylistId": null
  },
  {
   "id": "w47",
   "title": "バタフライレイヤースタイル",
   "storeSlug": "dear",
   "img": "../_shared/img/bbk/afafafafaaafaffaaaaaafaafafaoeeaaaaaaafa-40920a.webp",
   "source": "https://beautybkk.net/dear-hair-design-20261027",
   "tags": [
    "レイヤー"
   ],
   "stylistId": null
  },
  {
   "id": "w48",
   "title": "そろそろ髪にご褒美をあげませんか？",
   "storeSlug": "bell",
   "img": "../_shared/img/bbk/aoeaaaaaaaaaaa-2-aeaaaaaayaa-aaaaeaayaaa-f60ed6.webp",
   "source": "https://beautybkk.net/bell-otonagami-20261027-2",
   "tags": [],
   "stylistId": null
  },
  {
   "id": "w-bell-hina-1",
   "title": "Hina の作品",
   "storeSlug": "bell",
   "stylistId": "bell-hina",
   "img": "../_shared/img/bell/ig-1.webp",
   "source": "https://www.instagram.com/bellotonagami/",
   "tags": [
    "カット",
    "カラー",
    "トリートメント"
   ],
   "fromStylist": true
  },
  {
   "id": "w-bell-hina-2",
   "title": "Hina の作品",
   "storeSlug": "bell",
   "stylistId": "bell-hina",
   "img": "../_shared/img/bell/ig-2.webp",
   "source": "https://www.instagram.com/bellotonagami/",
   "tags": [
    "カット",
    "カラー",
    "トリートメント"
   ],
   "fromStylist": true
  },
  {
   "id": "w-bell-hina-3",
   "title": "Hina の作品",
   "storeSlug": "bell",
   "stylistId": "bell-hina",
   "img": "../_shared/img/bell/ig-3.webp",
   "source": "https://www.instagram.com/bellotonagami/",
   "tags": [
    "カット",
    "カラー",
    "トリートメント"
   ],
   "fromStylist": true
  },
  {
   "id": "w-bell-airy-1",
   "title": "Airy の作品",
   "storeSlug": "bell",
   "stylistId": "bell-airy",
   "img": "../_shared/img/bell/ig-5.webp",
   "source": "https://www.instagram.com/bellotonagami/",
   "tags": [
    "カラー",
    "ハイライト",
    "パーマ"
   ],
   "fromStylist": true
  },
  {
   "id": "w-bell-airy-2",
   "title": "Airy の作品",
   "storeSlug": "bell",
   "stylistId": "bell-airy",
   "img": "../_shared/img/bell/ig-7.webp",
   "source": "https://www.instagram.com/bellotonagami/",
   "tags": [
    "カラー",
    "ハイライト",
    "パーマ"
   ],
   "fromStylist": true
  },
  {
   "id": "w-bell-airy-3",
   "title": "Airy の作品",
   "storeSlug": "bell",
   "stylistId": "bell-airy",
   "img": "../_shared/img/bell/ig-8.webp",
   "source": "https://www.instagram.com/bellotonagami/",
   "tags": [
    "カラー",
    "ハイライト",
    "パーマ"
   ],
   "fromStylist": true
  },
  {
   "id": "w-bell-hide-1",
   "title": "hide の作品",
   "storeSlug": "bell",
   "stylistId": "bell-hide",
   "img": "../_shared/img/bell/ig-4.webp",
   "source": "https://www.instagram.com/bellotonagami/",
   "tags": [
    "メンズカット",
    "ヘッドスパ"
   ],
   "fromStylist": true
  },
  {
   "id": "w-bell-hide-2",
   "title": "hide の作品",
   "storeSlug": "bell",
   "stylistId": "bell-hide",
   "img": "../_shared/img/bell/ig-6.webp",
   "source": "https://www.instagram.com/bellotonagami/",
   "tags": [
    "メンズカット",
    "ヘッドスパ"
   ],
   "fromStylist": true
  },
  {
   "id": "w-bell-hide-3",
   "title": "hide の作品",
   "storeSlug": "bell",
   "stylistId": "bell-hide",
   "img": "../_shared/img/bell/ig-9.webp",
   "source": "https://www.instagram.com/bellotonagami/",
   "tags": [
    "メンズカット",
    "ヘッドスパ"
   ],
   "fromStylist": true
  },
  {
   "id": "w-ador-yuta-1",
   "title": "Yuta Sakurai の作品",
   "storeSlug": "ador",
   "stylistId": "ador-yuta",
   "img": "../_shared/img/ador/ig-1.webp",
   "source": "https://www.instagram.com/hairatelierador/",
   "tags": [
    "パーマ",
    "デジタルパーマ"
   ],
   "fromStylist": true
  },
  {
   "id": "w-ador-yuta-2",
   "title": "Yuta Sakurai の作品",
   "storeSlug": "ador",
   "stylistId": "ador-yuta",
   "img": "../_shared/img/ador/ig-2.webp",
   "source": "https://www.instagram.com/hairatelierador/",
   "tags": [
    "パーマ",
    "デジタルパーマ"
   ],
   "fromStylist": true
  },
  {
   "id": "w-ador-yuta-3",
   "title": "Yuta Sakurai の作品",
   "storeSlug": "ador",
   "stylistId": "ador-yuta",
   "img": "../_shared/img/ador/ig-3.webp",
   "source": "https://www.instagram.com/hairatelierador/",
   "tags": [
    "パーマ",
    "デジタルパーマ"
   ],
   "fromStylist": true
  },
  {
   "id": "w-ador-namfon-1",
   "title": "Namfon の作品",
   "storeSlug": "ador",
   "stylistId": "ador-namfon",
   "img": "../_shared/img/ador/ig-4.webp",
   "source": "https://www.instagram.com/hairatelierador/",
   "tags": [
    "トリートメント",
    "ヘッドスパ"
   ],
   "fromStylist": true
  },
  {
   "id": "w-ador-namfon-2",
   "title": "Namfon の作品",
   "storeSlug": "ador",
   "stylistId": "ador-namfon",
   "img": "../_shared/img/ador/ig-5.webp",
   "source": "https://www.instagram.com/hairatelierador/",
   "tags": [
    "トリートメント",
    "ヘッドスパ"
   ],
   "fromStylist": true
  },
  {
   "id": "w-ador-namfon-3",
   "title": "Namfon の作品",
   "storeSlug": "ador",
   "stylistId": "ador-namfon",
   "img": "../_shared/img/ador/ig-6.webp",
   "source": "https://www.instagram.com/hairatelierador/",
   "tags": [
    "トリートメント",
    "ヘッドスパ"
   ],
   "fromStylist": true
  },
  {
   "id": "w-ador-kwan-1",
   "title": "Kwan の作品",
   "storeSlug": "ador",
   "stylistId": "ador-kwan",
   "img": "../_shared/img/ador/ig-7.webp",
   "source": "https://www.instagram.com/hairatelierador/",
   "tags": [
    "カラー",
    "トリートメント"
   ],
   "fromStylist": true
  },
  {
   "id": "w-ador-kwan-2",
   "title": "Kwan の作品",
   "storeSlug": "ador",
   "stylistId": "ador-kwan",
   "img": "../_shared/img/ador/ig-8.webp",
   "source": "https://www.instagram.com/hairatelierador/",
   "tags": [
    "カラー",
    "トリートメント"
   ],
   "fromStylist": true
  },
  {
   "id": "w-ador-kwan-3",
   "title": "Kwan の作品",
   "storeSlug": "ador",
   "stylistId": "ador-kwan",
   "img": "../_shared/img/ador/ig-9.webp",
   "source": "https://www.instagram.com/hairatelierador/",
   "tags": [
    "カラー",
    "トリートメント"
   ],
   "fromStylist": true
  }
 ],
 "skills": [
  "カット",
  "カラー",
  "ハイライト",
  "白髪ぼかし",
  "パーマ",
  "デジタルパーマ",
  "縮毛矯正",
  "髪質改善",
  "トリートメント",
  "ヘッドスパ",
  "メンズカット",
  "キッズカット",
  "眉カット",
  "ヘアセット"
 ],
 "languages": [
  "日本語",
  "English",
  "ไทย"
 ]
};
