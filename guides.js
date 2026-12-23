/* 海外生活・ワーホリガイド共通 */

const GUIDE_SUPABASE_URL =
  "https://hwkqinchcycbxnk dyoqm.supabase.co".replace(" ", "");

const GUIDE_SUPABASE_KEY =
  "sb_publishable_zIczHQ6l22PwstM_9SqiXQ_rK0GLD-8";

const guideDb = window.supabase.createClient(
  GUIDE_SUPABASE_URL,
  GUIDE_SUPABASE_KEY
);

const guideCategory = document.body.dataset.guideCategory;

const guideCountrySection =
  document.getElementById("guideCountrySection");

const guideArticleSection =
  document.getElementById("guideArticleSection");

const guideCountries =
  document.getElementById("guideCountries");

const guideArticles =
  document.getElementById("guideArticles");

const guideStatus =
  document.getElementById("guideStatus");

let guideRows = [];
let selectedGuideCountry = null;
let guideIsAdmin = false;

/* 管理者の確認 */

async function checkGuideAdmin() {

  guideIsAdmin = false;

  const addCountryButton =
    document.getElementById("guideAddCountry");

  const addSectionButton =
    document.getElementById("guideAddSection");

  addCountryButton.hidden = true;
  addSectionButton.hidden = true;

  try {

    const { data: authData, error: authError } =
      await guideDb.auth.getUser();

    if (authError || !authData?.user) {
      return false;
    }

    const { data, error } = await guideDb
      .from("admins")
      .select("user_id")
      .eq("user_id", authData.user.id)
      .maybeSingle();

    if (error) throw error;

    guideIsAdmin = !!data;

    addCountryButton.hidden = !guideIsAdmin;
    addSectionButton.hidden = !guideIsAdmin;

    return guideIsAdmin;

  } catch (error) {

    console.error("Guide admin check error:", error);

    return false;

  }
}
/* ガイド情報の取得 */

async function loadGuides() {

  guideStatus.hidden = false;
  guideStatus.textContent = "読み込み中です…";

  const { data, error } = await guideDb
    .from("guides")
    .select(
      "id, country, category, section_key, title, content, sort_order, updated_at"
    )
    .eq("category", guideCategory)
    .order("sort_order", { ascending: true })
    .order("id", { ascending: true });

  if (error) {
    console.error("Guide load error:", error);

    guideStatus.textContent =
      "ガイドを読み込めませんでした。再読み込みしてください。";

    return;
  }

  guideRows = data || [];

  showGuideCountries();
}

/* 国の一覧を表示 */

function showGuideCountries() {

  selectedGuideCountry = null;

  guideCountrySection.hidden = false;
  guideArticleSection.hidden = true;

  guideCountries.replaceChildren();

  const countries = [
    ...new Set(guideRows.map(row => row.country))
  ];

  countries.sort((a, b) =>
    a.localeCompare(b, "ja")
  );

  if (countries.length === 0) {

    guideStatus.hidden = false;

    guideStatus.textContent =
      "ガイドは現在準備中です。";

    return;
  }

  guideStatus.hidden = true;

  countries.forEach(country => {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "guideCountryCard";

    const name = document.createElement("span");
    name.textContent = country;

    const arrow = document.createElement("span");
    arrow.textContent = "›";
    arrow.setAttribute("aria-hidden", "true");

    button.append(name, arrow);

    button.addEventListener("click", () => {
      showGuideArticles(country);
    });

    guideCountries.appendChild(button);

  });
}

/* 国別ガイドの表示 */

function showGuideArticles(country) {

  selectedGuideCountry = country;

  guideCountrySection.hidden = true;
  guideArticleSection.hidden = false;

  document.getElementById(
    "guideCountryTitle"
  ).textContent = country;

  guideArticles.replaceChildren();

  const articles = guideRows.filter(
    row => row.country === country
  );

  const latestUpdate = Math.max(
    ...articles.map(row =>
      new Date(row.updated_at).getTime()
    )
  );

  document.getElementById(
    "guideUpdatedAt"
  ).textContent = Number.isFinite(latestUpdate)
    ? "最終更新日：" +
      new Date(latestUpdate).toLocaleDateString("ja-JP")
    : "";

  articles.forEach(article => {

    const details = document.createElement("details");
    details.className = "guideArticle";

    const summary = document.createElement("summary");
    summary.textContent = article.title;

    const content = document.createElement("div");
    content.className = "guideArticleContent";

    content.textContent = article.content;

    details.append(summary, content);

    guideArticles.appendChild(details);

  });

  window.scrollTo(0, 0);
}

/* 国の一覧に戻る */

document.getElementById(
  "guideBackToCountries"
).addEventListener("click", () => {

  showGuideCountries();

  window.scrollTo(0, 0);
});

/* 初期読み込み */

async function initializeGuides() {

  await loadGuides();

  await checkGuideAdmin();

}

initializeGuides();
