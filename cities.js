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
/* 都市名の比較用文字列を作成 */
function getCityComparisonKey(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

/* 指定された国の主要都市を取得 */
function getSototubuCities(country) {
  return Object.prototype.hasOwnProperty.call(
    SOTOTUBU_CITIES, country
  )
    ? SOTOTUBU_CITIES[country]
    : [];
}

/* 都市名を共通の表記に統一 */
function normalizeSototubuCity(country, city) {
  const original = String(city ?? "")
    .normalize("NFKC")
    .trim()
    .replace(/\s+/g, " ");

  if (!original) return "";

  const key = getCityComparisonKey(original);
  const cities = getSototubuCities(country);

  for (const names of cities) {
    if (names.some(name =>
      getCityComparisonKey(name) === key
    )) {
      return names[0];
    }
  }

  return original;
}
/* 国に応じた都市選択欄を作成 */
function setupSototubuCitySelector(countryId, cityId) {
  const countryInput = document.getElementById(countryId);
  const cityInput = document.getElementById(cityId);

  if (!countryInput || !cityInput) return;
  if (document.getElementById(cityId + "Selector")) return;

  const selector = document.createElement("select");
  selector.id = cityId + "Selector";
  selector.setAttribute("aria-label", "都市名");
  cityInput.before(selector);
    const cityIsRequired = cityInput.required;

  function updateCityRequiredState() {
    selector.required =
      cityIsRequired && !selector.hidden;

    cityInput.required =
      cityIsRequired && !cityInput.hidden;
  }
  function refresh() {
    const country = countryInput.value;
    const cities = getSototubuCities(country);
    const city = normalizeSototubuCity(
      country, cityInput.value
    );

    selector.replaceChildren();

    selector.add(new Option(
            cityIsRequired
        ? "都市を選択してください"
        : "都市を指定しない",
      ""
    ));

    cities.forEach(names => {
      selector.add(new Option(names[0], names[0]));
    });

    selector.add(new Option(
      "その他の都市（自由入力）",
      "__other__"
    ));

    cityInput.value = city;

        if (cities.length === 0) {
      selector.hidden = true;
      cityInput.hidden = false;
      updateCityRequiredState();
      return;
    }

    selector.hidden = false;

    if (!city) {
      selector.value = "";
      cityInput.hidden = true;
    } else if (cities.some(names => names[0] === city)) {
      selector.value = city;
      cityInput.hidden = true;
    } else {
      selector.value = "__other__";
      cityInput.hidden = false;
    }
        updateCityRequiredState();
  }

  selector.addEventListener("change", () => {
    if (selector.value === "__other__") {
      cityInput.value = "";
      cityInput.hidden = false;
      cityInput.focus();
    } else {
      cityInput.value = selector.value;
      cityInput.hidden = true;
    }

        updateCityRequiredState();
   cityInput.dispatchEvent(
      new Event("input", { bubbles: true })
    );
    cityInput.dispatchEvent(
      new Event("change", { bubbles: true })
    );
  });

  countryInput.addEventListener("change", () => {
    cityInput.value = "";
    refresh();
  });

  refresh();

  return refresh;
}
/* 都市選択欄の更新処理を管理 */
const sototubuCityRefreshers = new Map();

/* 都市選択欄を初期化 */
function initializeSototubuCitySelector(countryId, cityId) {
  if (sototubuCityRefreshers.has(cityId)) return;

  const refresh = setupSototubuCitySelector(
    countryId, cityId
  );

  if (typeof refresh === "function") {
    sototubuCityRefreshers.set(cityId, refresh);
  }
}

/* 自動入力・投稿編集時に都市選択欄を更新 */
function refreshSototubuCitySelector(cityId) {
  const refresh = sototubuCityRefreshers.get(cityId);

  if (refresh) {
    refresh();
  }
}
