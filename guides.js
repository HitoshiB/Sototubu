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
/* ガイド本文の安全なリンク表示 */

function renderGuideContent(container, value) {

  container.replaceChildren();

  const text = String(value ?? "");

  const parts = text.split(
    /(https?:\/\/[^\s<>"'。、）」』】]+)/gi
  );

  parts.forEach(part => {

    if (!/^https?:\/\//i.test(part)) {

      container.appendChild(
        document.createTextNode(part)
      );

      return;
    }

    try {

      const url = new URL(part);

      if (
        !["https:", "http:"].includes(url.protocol) ||
        url.username ||
        url.password
      ) {

        throw new Error("Invalid URL");

      }

      const link = document.createElement("a");

      link.href = url.href;
      link.textContent = part;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      container.appendChild(link);

    } catch (error) {

      container.appendChild(
        document.createTextNode(part)
      );

    }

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

        renderGuideContent(content, article.content);

    details.append(summary, content);
        /* 管理者専用の操作ボタン */

    if (guideIsAdmin) {

      const actions = document.createElement("div");

      actions.className = "guideAdminActions";

      const editButton = document.createElement("button");

      editButton.type = "button";
      editButton.textContent = "編集";

      editButton.addEventListener("click", () => {

        openGuideEditor(article.country, article);

      });

      const deleteButton = document.createElement("button");

      deleteButton.type = "button";
      deleteButton.textContent = "削除";

      deleteButton.style.marginLeft = "8px";

      deleteButton.addEventListener("click", async () => {

        if (!guideIsAdmin || guideSaving) return;

        const confirmed = confirm(
          "「" + article.title + "」を削除しますか？\n" +
          "削除したガイドは元に戻せません。"
        );

        if (!confirmed) return;

        guideSaving = true;

        deleteButton.disabled = true;
        editButton.disabled = true;

        try {

          const { error } = await guideDb
            .from("guides")
            .delete()
            .eq("id", article.id)
            .eq("category", guideCategory)
            .select("id")
            .single();

          if (error) throw error;

          alert("ガイドを削除しました。");

          window.location.reload();

        } catch (error) {

          console.error("Guide delete error:", error);

          alert("削除できませんでした。");

        } finally {

          guideSaving = false;

          deleteButton.disabled = false;
          editButton.disabled = false;

        }

      });

      actions.append(editButton, deleteButton);

      details.appendChild(actions);

    }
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
/* ガイドの追加・編集用フォーム */

let guideEditor = null;
let guideSaving = false;

function openGuideEditor(country = "", article = null) {

  if (!guideIsAdmin || guideSaving) return;

  if (guideEditor) {
    guideEditor.remove();
  }

  const form = document.createElement("form");

  form.className = "guideArticle";

  guideEditor = form;

  const heading = document.createElement("h3");

  heading.textContent = article
    ? "ガイドを編集する"
    : "ガイドを追加する";

  form.appendChild(heading);

  function createField(labelText, field, value) {

    const label = document.createElement("label");

    label.textContent = labelText;

    field.value = value;

    label.appendChild(field);

    form.appendChild(label);

    return field;
  }

  const countryInput = document.createElement("input");

  countryInput.type = "text";
  countryInput.required = true;
  countryInput.maxLength = 80;
  countryInput.placeholder = "例：🇦🇺 オーストラリア";
  countryInput.readOnly = !!country || !!article;

  createField("国名", countryInput, country);

  const titleInput = document.createElement("input");

  titleInput.type = "text";
  titleInput.required = true;
  titleInput.maxLength = 150;
  titleInput.placeholder = "例：銀行口座の開設方法";

  createField(
    "項目名",
    titleInput,
    article?.title || ""
  );

  const contentInput = document.createElement("textarea");

  contentInput.rows = 12;
  contentInput.required = true;
  contentInput.maxLength = 20000;
  contentInput.placeholder = "ガイドの本文を入力してください";

  createField(
    "ガイド本文",
    contentInput,
    article?.content || ""
  );

  const orderInput = document.createElement("input");

  orderInput.type = "number";
  orderInput.min = "0";
  orderInput.max = "99999";
  orderInput.step = "1";
  orderInput.required = true;

  const nextOrder = Math.max(
    0,
    ...guideRows
      .filter(row => row.country === country)
      .map(row => row.sort_order)
  ) + 10;

  createField(
    "表示順（数字が小さい項目から表示）",
    orderInput,
    article?.sort_order ?? nextOrder
  );

  const saveButton = document.createElement("button");

  saveButton.type = "submit";
  saveButton.textContent = "保存する";

  const cancelButton = document.createElement("button");

  cancelButton.type = "button";
  cancelButton.textContent = "キャンセル";
  cancelButton.style.marginLeft = "8px";

  cancelButton.addEventListener("click", () => {

    if (guideSaving) return;

    form.remove();

    guideEditor = null;
  });

  form.append(saveButton, cancelButton);

  form.addEventListener("submit", async event => {

    event.preventDefault();

    if (!guideIsAdmin || guideSaving) return;

    const countryName = countryInput.value.trim();
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    const sortOrder = Number(orderInput.value);

    if (
      !countryName ||
      !title ||
      !content ||
      !Number.isInteger(sortOrder) ||
      sortOrder < 0 ||
      sortOrder > 99999
    ) {

      alert("入力内容を確認してください。");

      return;
    }

    guideSaving = true;

    saveButton.disabled = true;
    cancelButton.disabled = true;

    saveButton.textContent = "保存中…";

    try {

      let result;

      if (article) {

        result = await guideDb
          .from("guides")
          .update({
            title: title,
            content: content,
            sort_order: sortOrder
          })
          .eq("id", article.id)
          .eq("category", guideCategory)
          .select("id")
          .single();

      } else {

        result = await guideDb
          .from("guides")
          .insert({
            country: countryName,
            category: guideCategory,
            section_key: crypto.randomUUID(),
            title: title,
            content: content,
            sort_order: sortOrder
          })
          .select("id")
          .single();

      }

      if (result.error) throw result.error;

      form.remove();

      guideEditor = null;

      alert("ガイドを保存しました。");

      window.location.reload();

    } catch (error) {

      console.error("Guide save error:", error);

      alert("保存できませんでした。");

    } finally {

      guideSaving = false;

      saveButton.disabled = false;
      cancelButton.disabled = false;

      saveButton.textContent = "保存する";

    }

  });

  const target = country
    ? guideArticleSection
    : guideCountrySection;

  target.appendChild(form);

  form.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

/* 国を追加するボタン */

document.getElementById(
  "guideAddCountry"
).addEventListener("click", () => {

  openGuideEditor();

});

/* 項目を追加するボタン */

document.getElementById(
  "guideAddSection"
).addEventListener("click", () => {

  if (!selectedGuideCountry) return;

  openGuideEditor(selectedGuideCountry);

});
/* 初期読み込み */

async function initializeGuides() {

  await loadGuides();

  await checkGuideAdmin();

}

initializeGuides();
