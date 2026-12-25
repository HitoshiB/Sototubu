/* そとつぶ：国別の主要都市と表記の対応表 */

const SOTOTUBU_CITIES = {
  "🇯🇵 日本": [
    ["東京", "Tokyo"],
    ["横浜", "Yokohama"],
    ["大阪", "Osaka"],
    ["京都", "Kyoto"],
    ["名古屋", "Nagoya"],
    ["神戸", "Kobe"],
    ["福岡", "Fukuoka"],
    ["札幌", "Sapporo"],
    ["仙台", "Sendai"],
    ["広島", "Hiroshima"]
  ],

  "🇬🇧 イギリス": [
    ["ロンドン", "London", "ロンドンシティ", "London City"],
    ["マンチェスター", "Manchester"],
    ["バーミンガム", "Birmingham"],
    ["エディンバラ", "Edinburgh", "エジンバラ"],
    ["グラスゴー", "Glasgow"],
    ["リバプール", "Liverpool", "リヴァプール"],
    ["ブリストル", "Bristol"],
    ["ブライトン", "Brighton"],
    ["オックスフォード", "Oxford"],
    ["ケンブリッジ", "Cambridge"]
  ],

  "🇦🇺 オーストラリア": [
    ["シドニー", "Sydney"],
    ["メルボルン", "Melbourne"],
    ["ブリスベン", "Brisbane"],
    ["ゴールドコースト", "Gold Coast"],
    ["ケアンズ", "Cairns"],
    ["パース", "Perth"],
    ["アデレード", "Adelaide"],
    ["キャンベラ", "Canberra"],
    ["ダーウィン", "Darwin"],
    ["ホバート", "Hobart"]
  ],

  "🇨🇦 カナダ": [
    ["バンクーバー", "Vancouver", "ヴァンクーヴァー"],
    ["トロント", "Toronto"],
    ["モントリオール", "Montreal", "Montréal"],
    ["カルガリー", "Calgary"],
    ["エドモントン", "Edmonton"],
    ["オタワ", "Ottawa"],
    ["ビクトリア", "Victoria", "ヴィクトリア"],
    ["ウィスラー", "Whistler"],
    ["バンフ", "Banff"],
    ["ケベックシティ", "Quebec City", "Québec City"]
  ],

  "🇺🇸 アメリカ": [
    ["ニューヨーク", "New York", "New York City", "NYC"],
    ["ロサンゼルス", "Los Angeles", "LA", "ロスアンゼルス"],
    ["サンフランシスコ", "San Francisco", "SF"],
    ["サンノゼ", "San Jose", "San José"],
    ["サンディエゴ", "San Diego"],
    ["シアトル", "Seattle"],
    ["ラスベガス", "Las Vegas"],
    ["フェニックス", "Phoenix"],
    ["デンバー", "Denver"],
    ["ダラス", "Dallas"],
    ["ヒューストン", "Houston"],
    ["オースティン", "Austin"],
    ["シカゴ", "Chicago"],
    ["デトロイト", "Detroit"],
    ["ボストン", "Boston"],
    ["ワシントンD.C.", "Washington DC", "Washington D.C.", "ワシントンDC"],
    ["アトランタ", "Atlanta"],
    ["マイアミ", "Miami"],
    ["ポートランド", "Portland"],
    ["ホノルル", "Honolulu"]
  ],

  "🇳🇿 ニュージーランド": [
    ["オークランド", "Auckland"],
    ["ウェリントン", "Wellington"],
    ["クライストチャーチ", "Christchurch"],
    ["クイーンズタウン", "Queenstown"],
    ["ダニーデン", "Dunedin"],
    ["ハミルトン", "Hamilton"],
    ["タウランガ", "Tauranga"],
    ["ロトルア", "Rotorua"]
  ],

  "🇫🇷 フランス": [
    ["パリ", "Paris"],
    ["リヨン", "Lyon"],
    ["マルセイユ", "Marseille"],
    ["ニース", "Nice"],
    ["ボルドー", "Bordeaux"],
    ["トゥールーズ", "Toulouse"],
    ["リール", "Lille"],
    ["ストラスブール", "Strasbourg"]
  ],

  "🇩🇪 ドイツ": [
    ["ベルリン", "Berlin"],
    ["ミュンヘン", "Munich", "München", "Munchen"],
    ["フランクフルト", "Frankfurt", "Frankfurt am Main"],
    ["デュッセルドルフ", "Düsseldorf", "Dusseldorf", "Duesseldorf"],
    ["ハンブルク", "Hamburg", "ハンブルグ"],
    ["ケルン", "Cologne", "Köln", "Koln", "Koeln"],
    ["シュトゥットガルト", "Stuttgart", "シュツットガルト"],
    ["ボン", "Bonn"],
    ["ライプツィヒ", "Leipzig"],
    ["ドレスデン", "Dresden"]
  ]
};
