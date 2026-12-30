
const SUPABASE_URL = "https://hwkqinchcycbxnkdy oqm.supabase.co".replace(" ", "");

// ここにSupabaseのPublishable keyを貼り付ける
const SUPABASE_KEY = "sb_publishable_zIczHQ6l22PwstM_9SqiXQ_rK0GLD-8";
// Cloudflare Turnstile
const TURNSTILE_SITE_KEY = "0x4AAAAAAG7KtEtlOGy_n_hi";
let authTurnstileWidgetId = null;
let isAuthSubmitting = false;
function renderAuthTurnstile() {
  if (document.getElementById("authFormContent").hidden) return;
  if (authTurnstileWidgetId !== null) return;

  if (!window.turnstile) return;

  const container = document.getElementById("authTurnstile");

  if (!container) return;

  authTurnstileWidgetId = window.turnstile.render(container, {
    sitekey: TURNSTILE_SITE_KEY,
    theme: "auto",
    language: "ja"
  });
}

window.addEventListener("load", renderAuthTurnstile);
// 会員登録・ログイン欄の折り畳み
const authToggleButton = document.getElementById("authTitle");
const authFormContent = document.getElementById("authFormContent");
const authToggleIcon = document.getElementById("authToggleIcon");

function setAuthFormExpanded(expanded) {
  authFormContent.hidden = !expanded;
  authToggleButton.setAttribute("aria-expanded", String(expanded));
  authToggleIcon.textContent = expanded ? "⌃" : "⌄";

  if (expanded) {
    renderAuthTurnstile();
  }
}

setAuthFormExpanded(false);

authToggleButton.addEventListener("click", () => {
  setAuthFormExpanded(authFormContent.hidden);
});
function getAuthCaptchaToken() {
  if (isAuthSubmitting) {
    return null;
  }

  if (!window.turnstile || authTurnstileWidgetId === null) {
    return null;
  }

  const token = window.turnstile.getResponse(authTurnstileWidgetId);

  if (!token) return null;

  isAuthSubmitting = true;

  return token;
}

function resetAuthTurnstile() {
  try {
    if (window.turnstile && authTurnstileWidgetId !== null) {
      window.turnstile.reset(authTurnstileWidgetId);
    }
  } catch (error) {
    console.error("Turnstile reset error:", error);
  } finally {
    isAuthSubmitting = false;
  }
}
const profileKey = "sototubu-demo-profile";
const profileFields = document.getElementById("profileFields");
const editProfileButton = document.getElementById("editProfileButton");
function updateProfileDisplay() {
  const completed = !!currentUser && !!profile.name;

  const profileDisplay =
    document.getElementById("profileDisplay");

  profileFields.hidden = completed;
  editProfileButton.hidden = !completed;
  profileDisplay.hidden = !completed;
  document.getElementById("profileAvatarControls").hidden = true;
   // 仕事探し画面に登録国・都市を反映
const jobsCountry = document.getElementById("jobsCountry");
const jobsCity = document.getElementById("jobsCity");

jobsCountry.value = completed ? profile.country || "" : "";
jobsCity.value = jobsCountry.value ? profile.city || "" : "";
refreshSototubuCitySelector("jobsCity");
document.getElementById("jobsLocation").textContent =
  jobsCountry.value
    ? [jobsCountry.value, jobsCity.value].filter(Boolean).join("・")
    : "国・都市を選択してください";
  document.getElementById("jobsLocationForm").hidden = !!jobsCountry.value;
  document.getElementById("jobsChangeLocation").hidden = !jobsCountry.value;
  updateJobsGuide(jobsCountry.value);
    // 部屋探し画面に登録国・都市を反映
  const housingCountry = document.getElementById("housingCountry");
  const housingCity = document.getElementById("housingCity");

  housingCountry.value = completed ? profile.country || "" : "";
  housingCity.value = housingCountry.value ? profile.city || "" : "";
    refreshSototubuCitySelector("housingCity");
  document.getElementById("housingLocation").textContent =
    housingCountry.value
      ? [housingCountry.value, housingCity.value].filter(Boolean).join("・")
      : "国・都市を選択してください";

  document.getElementById("housingLocationForm").hidden = !!housingCountry.value;
  document.getElementById("housingChangeLocation").hidden = !housingCountry.value;
    /* 売買：プロフィールの登録国を反映 */
  const marketCountry = document.getElementById("marketCountry");
  const marketCity = document.getElementById("marketCity");

  marketCountry.value = completed ? profile.country || "" : "";
  marketCity.value = "";
    refreshSototubuCitySelector("marketCity");
   /* 売買：登録国の商品一覧を自動表示 */
  if (marketCountry.value) {
    document.getElementById("marketApplyLocation").click();
  } else {
    document.getElementById("marketLocation").textContent =
      "国・都市を選択してください";
    document.getElementById("marketLocationForm").hidden = false;
    document.getElementById("marketChangeLocation").hidden = true;
    document.getElementById("marketListingToggleButton").hidden = true;
    document.getElementById("marketPostSection").hidden = true;
    document.getElementById("marketListings").replaceChildren();
  }
      /* イベント：プロフィールの登録国を反映 */
  const eventCountry = document.getElementById("eventCountry");
  const eventCity = document.getElementById("eventCity");

  eventCountry.value = completed ? profile.country || "" : "";
  eventCity.value = "";
    refreshSototubuCitySelector("eventCity");
  document.getElementById("eventLocation").textContent =
    eventCountry.value || "国・都市を選択してください";

  document.getElementById("eventLocationForm").hidden = !!eventCountry.value;
  document.getElementById("eventChangeLocation").hidden = !eventCountry.value;
  document.getElementById("eventPostToggle").hidden = !eventCountry.value;
  document.getElementById("eventPostSection").hidden = true;

  document.getElementById("eventListings").replaceChildren();
  loadEventListings();
  if (completed) {
    document.getElementById("displayName").textContent =
      profile.name;

    document.getElementById("displayCountry").textContent =
      profile.country;
    document.getElementById("displayCity").textContent =
      profile.city || "未設定";
    document.getElementById("displayStatus").textContent =
      profile.status;
  }
}
const nicknameInput = document.getElementById("nickname");
const countryInput = document.getElementById("country");
const statusInput = document.getElementById("status");
const messageInput = document.getElementById("message");
const postsArea = document.getElementById("posts");
/* 世界のつぶやき：一覧切り替えの表示管理 */
const worldPostTabs =
  document.getElementById("worldPostTabs");

let currentWorldTab = "all";

function syncWorldPostTabs() {
  worldPostTabs.hidden =
    !currentUser || postsArea.hidden;
}

const worldPostTabsObserver = new MutationObserver(() => {
  syncWorldPostTabs();
});

worldPostTabsObserver.observe(postsArea, {
  attributes: true,
  attributeFilter: ["hidden"]
});
/* 世界のつぶやき：投稿一覧の切り替え操作 */
worldPostTabs.addEventListener("click", async event => {
  const button = event.target.closest("button[data-world-tab]");

  if (!button || !currentUser || !db) return;

  const nextTab = button.dataset.worldTab;

  if (!["all", "mine", "replies"].includes(nextTab)) return;
  if (nextTab === currentWorldTab) return;

  currentWorldTab = nextTab;

  worldPostTabs.querySelectorAll("button[data-world-tab]")
    .forEach(tabButton => {
      const isActive =
        tabButton.dataset.worldTab === currentWorldTab;

      tabButton.classList.toggle("active", isActive);
      tabButton.setAttribute(
        "aria-pressed", String(isActive)
      );
    });

  posts = [];

  const loading = document.createElement("p");
  loading.textContent = "読み込み中…";
  loading.style.textAlign = "center";
  loading.style.color = "#ffffff";

  postsArea.replaceChildren(loading);

  await loadPosts();
});
const submitButton = document.getElementById("submit");

const authEmailInput = document.getElementById("authEmail");
const authPasswordInput = document.getElementById("authPassword");
const signUpButton = document.getElementById("signUpButton");
const loginButton = document.getElementById("loginButton");
const logoutButton = document.getElementById("logoutButton");
function updateAuthButtons() {
  const loggedIn = !!currentUser;
      syncWorldPostTabs();
   if (loggedIn) {
    setAuthFormExpanded(false);
  }
   /* 部屋情報投稿ボタンの表示制御 */
  const housingPanel =
    document.getElementById("housingPostSection");

  const housingButton =
    document.getElementById("housingListingToggleButton");

  housingButton.hidden = !loggedIn;

  if (!loggedIn) {
    housingPanel.hidden = true;
    housingButton.textContent = "＋ 部屋情報を投稿する";
    housingButton.setAttribute("aria-expanded", "false");
  }
  const authTitle = document.getElementById("authTitle");
  authTitle.hidden = loggedIn;
  signUpButton.hidden = loggedIn;
  document.getElementById("forgotPasswordButton").hidden = loggedIn;
  loginButton.hidden = loggedIn;
  logoutButton.hidden = !loggedIn;

  const loginFields =
    document.getElementById("loginFields");

  const welcomeMessage =
    document.getElementById("welcomeMessage");

  loginFields.hidden = loggedIn;
  welcomeMessage.hidden = !loggedIn;
  document.getElementById("guestNotice").hidden = loggedIn;
  // マイプロフィールの表示制御
document.getElementById("profileSection").hidden =
  !loggedIn || document.getElementById("homeMenu").hidden;
  if (loggedIn) {
    const name = profile.name || "ゲスト";
    welcomeMessage.textContent =
      `${name}さん、ようこそ！`;
  } else {
    welcomeMessage.textContent = "";
  }
}
let profile = { name: "", country: "", city: "", status: "在住" };
let posts = [];
let currentUser = null;
let db = null;
/* 世界のつぶやき：新着通知管理 */

let worldUnreadRoomIds = new Set();
let worldNotificationRequestId = 0;

function setWorldUnreadDot(id, visible) {
  const dot = document.getElementById(id);

  if (!dot) return;

  dot.hidden = !visible;
}

function clearWorldNotifications() {
  worldNotificationRequestId++;
  worldUnreadRoomIds.clear();

  setWorldUnreadDot("worldHomeUnreadDot", false);
  setWorldUnreadDot("worldAllUnreadDot", false);
  setWorldUnreadDot("worldMineUnreadDot", false);
  setWorldUnreadDot("worldRepliesUnreadDot", false);

  document.querySelectorAll(
    "#posts .worldUnreadDot"
  ).forEach(dot => {
    dot.hidden = true;
  });
}

async function refreshWorldNotifications() {
  if (!db || !currentUser) {
    clearWorldNotifications();
    return;
  }

  const userId = currentUser.id;
  const requestId = ++worldNotificationRequestId;

  try {
    const [statusResult, roomsResult] =
      await Promise.all([
        db.rpc("get_world_notification_status"),
        db.rpc("get_world_unread_rooms")
      ]);

    if (
      requestId !== worldNotificationRequestId ||
      currentUser?.id !== userId
    ) return;

    if (statusResult.error) throw statusResult.error;
    if (roomsResult.error) throw roomsResult.error;

    const status = statusResult.data || {};

    worldUnreadRoomIds = new Set(
      (roomsResult.data || []).map(
        room => String(room.post_id)
      )
    );

    setWorldUnreadDot(
      "worldHomeUnreadDot",
      status.all || status.mine || status.replies
    );

    setWorldUnreadDot(
      "worldAllUnreadDot", status.all
    );

    setWorldUnreadDot(
      "worldMineUnreadDot", status.mine
    );

    setWorldUnreadDot(
      "worldRepliesUnreadDot", status.replies
    );

    document.querySelectorAll(
      "#posts .worldUnreadDot[data-post-id]"
    ).forEach(dot => {
      dot.hidden = !worldUnreadRoomIds.has(
        dot.dataset.postId
      );
    });

  } catch (error) {
    console.error("新着通知の取得に失敗しました", error);
  }
}
/* 世界のつぶやき：既読情報の保存 */

async function markWorldPostsRead(
  lastReadAt, userId
) {
  if (
    !db ||
    !userId ||
    currentUser?.id !== userId ||
    !lastReadAt
  ) return;

  try {
    const { error } = await db
      .from("world_post_reads")
      .upsert({
        user_id: userId,
        last_read_at: lastReadAt
      }, {
        onConflict: "user_id"
      });

    if (error) throw error;

    if (currentUser?.id === userId) {
      await refreshWorldNotifications();
    }

  } catch (error) {
    console.error("投稿の既読保存に失敗しました", error);
  }
}

async function markWorldRoomRead(
  postId, lastReadAt, userId
) {
  if (
    !db ||
    !userId ||
    currentUser?.id !== userId ||
    postId == null ||
    !lastReadAt
  ) return;

  try {
    const { error } = await db
      .from("world_room_reads")
      .upsert({
        user_id: userId,
        post_id: postId,
        last_read_at: lastReadAt
      }, {
        onConflict: "user_id,post_id"
      });

    if (error) throw error;

    if (currentUser?.id === userId) {
      await refreshWorldNotifications();
    }

  } catch (error) {
    console.error("会話の既読保存に失敗しました", error);
  }
}
/* 共通：投稿の通報処理 */

let isReportSubmitting = false;

async function reportContent(targetTable, targetId) {

  if (isReportSubmitting) return;

  if (!db || !currentUser) {

    alert("通報するにはログインしてください。");

    return;

  }

  const expectedUserId = currentUser.id;

  const reasons = {

    "1": "spam",

    "2": "fraud",

    "3": "harassment",

    "4": "inappropriate",

    "5": "other"

  };

  const choice = prompt(

    "通報理由を番号で選択してください。\n\n" +

    "1：スパム・迷惑投稿\n" +

    "2：詐欺・虚偽情報\n" +

    "3：誹謗中傷・嫌がらせ\n" +

    "4：不適切な内容\n" +

    "5：その他"

  );

  if (choice === null) return;

  const reason = reasons[choice.trim()];

  if (!Object.values(reasons).includes(reason)) {

    alert("1〜5の番号を入力してください。");

    return;

  }

  const details = prompt(

    "補足説明を入力してください。\n" +

    "最大500文字・入力は任意です。",

    ""

  );

  if (details === null) return;

  if (Array.from(details).length > 500) {

    alert("補足説明は500文字以内にしてください。");

    return;

  }

  if (!confirm("この投稿を通報しますか？")) {

    return;

  }

  isReportSubmitting = true;

  try {

    const {

      data: { user },

      error: authError

    } = await db.auth.getUser();

    if (

      authError ||

      !user ||

      user.id !== expectedUserId ||

      currentUser?.id !== expectedUserId

    ) {

      throw new Error("Login required");

    }

    const { error } = await db

      .from("reports")

      .insert({

        target_table: targetTable,

        target_id: targetId,

        reason: reason,

        details: details.trim()

      });

    if (error) throw error;

    alert(

      "通報を受け付けました。\n" +

      "管理者が内容を確認します。"

    );

  } catch (error) {

    console.error("Report error:", error);

    if (error.code === "23505") {

      alert("この投稿は既に通報しています。");

    } else if (

      error.message === "Hourly report limit reached"

    ) {

      alert("1時間あたりの通報上限に達しました。");

    } else if (

      error.message === "Daily report limit reached"

    ) {

      alert("24時間あたりの通報上限に達しました。");

    } else if (

      error.message === "Cannot report your own post"

    ) {

      alert("自分の投稿は通報できません。");

    } else if (

      error.message === "Invalid report target"

    ) {

      alert("通報対象の投稿を確認できません。");

    } else {

      alert("通報結果を確認できませんでした。");

    }

  } finally {

    isReportSubmitting = false;

  }

}
async function checkIsAdmin() {
  if (!db || !currentUser) return false;

  const userId = currentUser.id;

  try {
    const { data, error } = await db
      .from("admins")
      .select("user_id")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) throw error;

    return currentUser?.id === userId && !!data;
  } catch (error) {
    console.error("Admin check error:", error);
    return false;
  }
}
async function registerEmail(email, password) {
  if (!db) {
    alert("Supabaseに接続できていません。");
    return;
  }

    if (signUpButton.disabled) return;

  const signupConsent = document.getElementById("signupConsent");

  if (!signupConsent?.checked) {
    alert("利用規約に同意し、プライバシーポリシーを確認してください。");
    return;
  }

  const captchaToken = getAuthCaptchaToken();

  if (!captchaToken) {
    alert("認証が完了するまでお待ちください。");
    return;
  }

  signUpButton.disabled = true;

  try {
    const { data, error } = await db.auth.signUp({
      email: email,
      password: password,
            options: {
        emailRedirectTo: "https://sototubu.com/",
        captchaToken: captchaToken,
        data: {
          terms_accepted: true,
          terms_version: "1.0",
          privacy_version: "1.0"
        }
      }
    });

    if (error) throw error;

    alert("確認メールを送信しました。メールを確認してください。");

  } catch (error) {
    console.error(error);
    alert("登録に失敗しました: " + error.message);

  } finally {
    resetAuthTurnstile();
    signUpButton.disabled = false;
  }
}
signUpButton.addEventListener("click", async () => {
  const email = authEmailInput.value.trim();
  const password = authPasswordInput.value;

  if (!email || !password) {
    alert("メールアドレスとパスワードを入力してください。");
    return;
  }

  await registerEmail(email, password);
});
function notify(message) {
  alert(message);
}

try {
  const saved = JSON.parse(localStorage.getItem(profileKey));
  if (saved && typeof saved === "object") {
    profile = {
      name: String(saved.name || "").slice(0, 30),
      country: String(saved.country || ""),
      city: String(saved.city || "").slice(0, 100),
      status: String(saved.status || "在住")
    };
  }
} catch (error) {
  console.error("Profile loading error:", error);
}

nicknameInput.value = profile.name;
countryInput.value = profile.country;
document.getElementById("city").value = profile.city || "";
refreshSototubuCitySelector("city");
statusInput.value = profile.status;


document.getElementById("saveProfile").addEventListener("click", async () => {
  const name = nicknameInput.value.trim();

  if (!name) {
    notify("ニックネームを入力してください。");
    return;
  }

  if (name.length > 30) {
    notify("ニックネームは30文字以内にしてください。");
    return;
  }

  if (!countryInput.value) {
    notify("国名を選択してください。");
    return;
  }

  if (!db || !currentUser) {
    notify("接続の準備ができていません。");
    return;
  }

  const next = {
  name,
  country: countryInput.value,
    city: normalizeSototubuCity(
    countryInput.value,
    document.getElementById("city").value
  ),
  status: statusInput.value
};

try {
  const { error } = await db
    .from("profiles")
    .upsert({
      user_id: currentUser.id,
      name: next.name,
      country: next.country,
      city: next.city,
      status: next.status
    }, { onConflict: "user_id" });

    if (error) throw error;

    localStorage.setItem(profileKey, JSON.stringify(next));
profile = next;
    if (isProfileBioLoaded) {
      await saveProfileBio();
    } else {
      notify("自己紹介は読み込みに失敗したため保存されませんでした。");
    }
updateProfileDisplay();

document.getElementById("profileNotice").textContent =
  "プロフィールを保存しました。";

    notify("プロフィールを保存しました。");
  } catch (error) {
    console.error(error);
    notify("保存に失敗しました: " + error.message);
  }
});
editProfileButton.addEventListener("click", () => {
  profileFields.hidden = false;
  editProfileButton.hidden = true;

  document.getElementById("profileAvatarControls").hidden = false;
});


const worldPostOverflowObservers = [];

function showPosts() {
  worldPostOverflowObservers.forEach(observer => {
    observer.disconnect();
  });
  worldPostOverflowObservers.length = 0;

  postsArea.replaceChildren();

    const adminCheckPromise =
    currentUser && posts.length > 0
      ? checkIsAdmin()
      : Promise.resolve(false);
  if (posts.length === 0) {
    const empty = document.createElement("p");
        const emptyMessages = {
      all: "まだ投稿がありません。",
      mine: "まだ自分の投稿がありません。",
      replies: "まだ参加した会話がありません。"
    };

    empty.textContent = emptyMessages[currentWorldTab];
    empty.style.textAlign = "center";
    empty.style.color = "#ffffff";
    empty.style.padding = "20px 8px";
    postsArea.appendChild(empty);
    return;
  }

  posts.forEach((post) => {
    const card = document.createElement("article");
    card.className = "post";
        /* 投稿者の国に応じたデザイン */
    const countryThemes = {
      "🇯🇵 日本": "jp",
      "🇬🇧 イギリス": "gb",
      "🇦🇺 オーストラリア": "au",
      "🇨🇦 カナダ": "ca",
      "🇳🇿 ニュージーランド": "nz",
      "🇺🇸 アメリカ": "us",
      "🇫🇷 フランス": "fr",
      "🇩🇪 ドイツ": "de"
    };

    card.classList.add("worldPostCard");

    card.dataset.countryTheme =
      Object.hasOwn(countryThemes, post.country)
        ? countryThemes[post.country]
        : "world";
    card.style.cursor = "pointer";

card.addEventListener("click", (event) => {
  if (event.target.closest("button")) return;
  openRoom(post);
});
    const name = document.createElement("div");
    name.className = "name";
    name.textContent = post.nickname || "名前なし";
        if (currentUser && post.user_id) {
      name.style.cursor = "pointer";
      name.style.textDecoration = "underline";
      name.setAttribute("role", "button");
      name.tabIndex = 0;

      name.addEventListener("click", (event) => {
        event.stopPropagation();
        openMemberProfile(post.user_id);
      });

      name.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.stopPropagation();
          openMemberProfile(post.user_id);
        }
      });
    }
    const country = document.createElement("div");
    country.className = "country";
    country.textContent =
      (post.country || "") +
      (post.status ? "・" + post.status : "");

        const body = document.createElement("p");
    body.className = "message worldPostPreview";
    body.textContent = post.content || "";

    const readMore = document.createElement("button");
    readMore.type = "button";
    readMore.className = "worldPostReadMore";
    readMore.textContent = "続きを読む ▼";
    readMore.hidden = true;
    readMore.setAttribute("aria-expanded", "false");

    readMore.addEventListener("click", (event) => {
      event.stopPropagation();

      const expanded =
        body.classList.toggle("isExpanded");

      readMore.textContent =
        expanded ? "閉じる ▲" : "続きを読む ▼";

      readMore.setAttribute(
        "aria-expanded", String(expanded)
      );
    });

    card.append(name, country, body, readMore);

        /* 各投稿カードの新着通知マーク */
    if (currentUser) {
      const unreadDot = document.createElement("span");

      unreadDot.className = "worldUnreadDot";
      unreadDot.dataset.postId = String(post.id);

      unreadDot.hidden = !worldUnreadRoomIds.has(
        String(post.id)
      );

      unreadDot.setAttribute(
        "aria-label", "新着返信があります"
      );

      card.appendChild(unreadDot);
    }
    const checkPostOverflow = () => {
      if (!body.isConnected || body.clientWidth === 0) {
        return;
      }

      if (!body.classList.contains("isExpanded")) {
        readMore.hidden =
          body.scrollHeight <= body.clientHeight + 1 &&
          body.scrollWidth <= body.clientWidth + 1;
      }
    };

    const postOverflowObserver =
      new ResizeObserver(checkPostOverflow);

    
    postOverflowObserver.observe(body);
    worldPostOverflowObservers.push(postOverflowObserver);

    requestAnimationFrame(checkPostOverflow);


          /* 世界のつぶやき：投稿操作メニュー */
    const postMenu = document.createElement("div");
    postMenu.className = "worldPostMenu";

    const postMenuToggle = document.createElement("button");
    postMenuToggle.type = "button";
    postMenuToggle.className = "worldPostMenuToggle";
    postMenuToggle.textContent = "…";
    postMenuToggle.setAttribute("aria-label", "投稿操作");
    postMenuToggle.setAttribute("aria-expanded", "false");

    const postMenuPanel = document.createElement("div");
    postMenuPanel.className = "worldPostMenuPanel";
    postMenuPanel.hidden = true;

    postMenu.append(postMenuToggle, postMenuPanel);

    postMenu.addEventListener("click", event => {
      event.stopPropagation();
    });

    postMenuToggle.addEventListener("click", () => {
      const shouldOpen = postMenuPanel.hidden;

      postsArea.querySelectorAll(".worldPostMenuPanel")
        .forEach(panel => {
          panel.hidden = true;
        });

      postsArea.querySelectorAll(".worldPostMenuToggle")
        .forEach(button => {
          button.setAttribute("aria-expanded", "false");
        });

      postMenuPanel.hidden = !shouldOpen;
      postMenuToggle.setAttribute(
        "aria-expanded", String(shouldOpen)
      );
    });

    if (currentUser) {
      card.appendChild(postMenu);
    }
        if (currentUser && post.user_id !== currentUser.id) {
      const reportButton = document.createElement("button");
      reportButton.type = "button";
      reportButton.textContent = "通報する";

      reportButton.addEventListener("click", (event) => {
        event.stopPropagation();
        reportContent("posts", post.id);
      });

      postMenuPanel.appendChild(reportButton);
    }
    if (currentUser && post.user_id === currentUser.id) {
      const remove = document.createElement("button");
      remove.className = "delete";
      remove.type = "button";
      remove.textContent = "削除する";

      remove.addEventListener("click", async () => {
        if (!confirm("この投稿を削除しますか？")) return;

        remove.disabled = true;

        try {
          const { data, error } = await db
            .from("posts")
            .delete()
            .eq("id", post.id)
            .eq("user_id", currentUser.id)
            .select("id");

          if (error) throw error;

          if (!data || data.length === 0) {
            throw new Error("削除できませんでした。");
          }

          await loadPosts();
        } catch (error) {
          console.error(error);
          notify("削除できませんでした: " + error.message);
          remove.disabled = false;
        }
      });

        postMenuPanel.appendChild(remove);
    }

    postsArea.appendChild(card);
      if (currentUser && post.user_id !== currentUser.id) {
      const viewerId = currentUser.id;

            adminCheckPromise.then((isAdmin) => {
        if (
          !isAdmin ||
          currentUser?.id !== viewerId ||
          !card.isConnected
        ) return;

        const adminRemove = document.createElement("button");
        adminRemove.type = "button";
        adminRemove.className = "delete";
        adminRemove.textContent = "管理者削除";

        adminRemove.addEventListener("click", async (event) => {
          event.stopPropagation();

          if (
            currentUser?.id !== viewerId ||
            !(await checkIsAdmin())
          ) return;

          if (!confirm(
            "管理者としてこの投稿を削除しますか？\n" +
            "会話ルーム内の返信もすべて削除されます。"
          )) return;

          if (currentUser?.id !== viewerId) return;

          adminRemove.disabled = true;

          try {
            const { data, error } = await db
              .from("posts")
              .delete()
              .eq("id", post.id)
              .select("id");

            if (error) throw error;

            if (!data || data.length === 0) {
              throw new Error("削除できませんでした。");
            }

            await loadPosts();
          } catch (error) {
            console.error(error);
            notify("削除できませんでした: " + error.message);
            adminRemove.disabled = false;
          }
        });

          postMenuPanel.appendChild(adminRemove);
      });
    }
  });
}

const WORLD_POST_PAGE_SIZE = 15;
let worldPostsRequestId = 0;
let worldPostsLoading = false;

async function loadPosts(loadMore = false) {
  if (!db) return;
  if (loadMore && worldPostsLoading) return;

  const requestId = ++worldPostsRequestId;
  const notificationViewerId = currentUser?.id;
  const notificationTab = currentWorldTab;
  worldPostsLoading = true;

  try {
        let query = (
      currentWorldTab === "replies" && currentUser
        ? db.rpc("get_world_participated_posts")
        : db.from("posts")
    )
      .select("id,user_id,nickname,country,status,content,created_at")
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(WORLD_POST_PAGE_SIZE);
          /* 自分の投稿一覧 */
    if (currentWorldTab === "mine" && currentUser) {
      query = query.eq("user_id", currentUser.id);
    }
    if (loadMore && posts.length > 0) {
      const lastPost = posts[posts.length - 1];

      query = query.or(
        `created_at.lt.${lastPost.created_at},and(created_at.eq.${lastPost.created_at},id.lt.${lastPost.id})`
      );
    }

    const { data, error } = await query;

    if (requestId !== worldPostsRequestId) return;
    if (error) throw error;

    const newPosts = data || [];

    if (loadMore) {
      const existingIds = new Set(posts.map(post => post.id));

      posts = [
        ...posts,
        ...newPosts.filter(post => !existingIds.has(post.id))
      ];
    } else {
      posts = newPosts;
    }

    showPosts();
        /* 新規投稿の既読処理 */
    if (
      notificationViewerId &&
      currentUser?.id === notificationViewerId &&
      notificationTab === "all" &&
      currentWorldTab === "all" &&
      window.location.hash === "#world" &&
      !postsArea.hidden &&
      !document.hidden &&
      !loadMore &&
      newPosts.length > 0
    ) {
      void markWorldPostsRead(
        newPosts[0].created_at,
        notificationViewerId
      );
    } else {
      void refreshWorldNotifications();
    }
    if (newPosts.length === WORLD_POST_PAGE_SIZE) {
      const moreButton = document.createElement("button");
      moreButton.type = "button";
      moreButton.textContent = "もっと見る（15件）";
      moreButton.style.display = "block";
      moreButton.style.margin = "16px auto";

      moreButton.addEventListener("click", async () => {
        moreButton.disabled = true;

        await loadPosts(true);

        if (moreButton.isConnected) {
          moreButton.disabled = false;
        }
      });

      postsArea.appendChild(moreButton);
    }

  } catch (error) {
    if (requestId !== worldPostsRequestId) return;

    console.error(error);
    notify("投稿を読み込めませんでした: " + error.message);
        if (!loadMore) {
      posts = [];

      const errorMessage = document.createElement("p");
      errorMessage.textContent =
        "投稿を読み込めませんでした。";
      errorMessage.style.textAlign = "center";
      errorMessage.style.color = "#ffffff";

      const retryButton = document.createElement("button");
      retryButton.type = "button";
      retryButton.textContent = "再読み込み";
      retryButton.style.display = "block";
      retryButton.style.margin = "16px auto";

      retryButton.addEventListener("click", async () => {
        retryButton.disabled = true;
        await loadPosts();
      });

      postsArea.replaceChildren(errorMessage, retryButton);
    }
  } finally {
    if (requestId === worldPostsRequestId) {
      worldPostsLoading = false;
    }
  }
}

submitButton.addEventListener("click", async () => {
  const message = messageInput.value.trim();

  if (!message) {
    notify("文章を入力してください。");
    return;
  }

  if (message.length > 280) {
    notify("投稿は280文字以内にしてください。");
    return;
  }

  if (!profile.name || !profile.country) {
    notify("先にプロフィールを保存してください。");
    return;
  }

  if (!db || !currentUser) {
    notify("接続の準備ができていません。");
    return;
  }

  submitButton.disabled = true;

  try {
    const { error } = await db.from("posts").insert({
      user_id: currentUser.id,
      nickname: profile.name,
      country: profile.country,
      status: profile.status,
      content: message
    });

    if (error) throw error;

    messageInput.value = "";
    await loadPosts();
  } catch (error) {
    console.error(error);
    notify("投稿できませんでした: " + error.message);
  } finally {
    submitButton.disabled = false;
  }
});

async function initialize() {
  submitButton.disabled = true;
  postsArea.textContent = "投稿を読み込んでいます...";

  if (
    SUPABASE_KEY === "ここにPublishable keyを貼り付け"
  ) {
    postsArea.textContent =
      "SupabaseのPublishable keyを設定してください。";
    return;
  }

  if (!window.supabase || !window.supabase.createClient) {
    postsArea.textContent =
      "Supabaseライブラリが読み込まれていません。";
    return;
  }

  try {
    db = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_KEY
    );

    const { data: sessionData, error: sessionError } =
      await db.auth.getSession();

    if (sessionError) throw sessionError;

    if (sessionData.session) {
  currentUser = sessionData.session.user;
} else {
  currentUser = null;
}
    
    updateAuthButtons();
        /* 初回アクセス時のお知らせの読み込み */
    if (!document.getElementById("homeAnnouncements").hidden) {
      loadAnnouncements();
    }
    submitButton.disabled = false;
    profile = {
  name: "",
  country: "",
  city: "",
  status: "在住"
};

nicknameInput.value = "";
countryInput.value = "";
document.getElementById("city").value = "";
refreshSototubuCitySelector("city");
statusInput.value = "在住";
if (currentUser) {
  const { data: profileData, error: profileError } = await db
    .from("profiles")
    .select("name,country,city,status")
    .eq("user_id", currentUser.id)
    .maybeSingle();

  if (profileError) throw profileError;

  if (profileData) {
    profile = {
      name: profileData.name || "",
      country: profileData.country || "",
      city: profileData.city || "",
      status: profileData.status || "在住"
    };

    nicknameInput.value = profile.name;
    countryInput.value = profile.country;
    document.getElementById("city").value = profile.city || "";
    refreshSototubuCitySelector("city");
    statusInput.value = profile.status;
  }
}

        updateAuthButtons();
    updateProfileDisplay();
    await loadProfileAvatar();
    await loadProfileBio();
    await loadPosts();
    await loadJobListings();

    if (window.location.hash === "#housing") {
      await loadHousingListings();
    }

  } catch (error) {
    console.error(error);
    postsArea.textContent =
      "接続に失敗しました: " + error.message;
    notify("Supabaseへの接続に失敗しました。");
  }
}
/* 会員登録確認メールの再送 */
document.getElementById("resendConfirmationButton").addEventListener("click", async () => {
  const email = authEmailInput.value.trim();
  const button = document.getElementById("resendConfirmationButton");

  if (!email || !authEmailInput.checkValidity()) {
    alert("登録したメールアドレスを入力してください。");
    authEmailInput.focus();
    return;
  }

  if (!db) {
    alert("Supabaseに接続できていません。");
    return;
  }

  if (button.disabled) return;

  const captchaToken = getAuthCaptchaToken();

  if (!captchaToken) {
    alert("認証が完了するまでお待ちください。");
    return;
  }

  button.disabled = true;

  let emailSent = false;

  try {
    const { error } = await db.auth.resend({
      type: "signup",
      email: email,
      options: {
        emailRedirectTo: "https://sototubu.com/",
        captchaToken: captchaToken
      }
    });

    if (error) throw error;

    emailSent = true;

    alert("メール認証が完了していないアカウントであれば、確認メールが再送されます。メールをご確認ください。");

  } catch (error) {
    console.error(error);
    alert("メール送信処理に失敗しました。時間をおいて再度お試しください。");

  } finally {
    resetAuthTurnstile();

    if (emailSent) {
      setTimeout(() => {
        button.disabled = false;
      }, 300000);
    } else {
      button.disabled = false;
    }
  }
});
/* パスワード再設定メールの送信 */
document.getElementById("forgotPasswordButton").addEventListener("click", async () => {
  const email = authEmailInput.value.trim();
  const button = document.getElementById("forgotPasswordButton");

  if (!email || !authEmailInput.checkValidity()) {
    alert("登録したメールアドレスを入力してください。");
    authEmailInput.focus();
    return;
  }

  if (!db) {
    alert("Supabaseに接続できていません。");
    return;
  }

  if (button.disabled) return;

  const captchaToken = getAuthCaptchaToken();

  if (!captchaToken) {
    alert("認証が完了するまでお待ちください。");
    return;
  }

  button.disabled = true;

  let emailSent = false;

  try {
    const { error } = await db.auth.resetPasswordForEmail(email, {
      redirectTo: new URL("reset-password.html", window.location.href).href,
      captchaToken: captchaToken
    });

    if (error) throw error;

    emailSent = true;

    alert("登録済みのメールアドレスであれば、パスワード再設定用のメールが送信されます。メールをご確認ください。");

  } catch (error) {
    console.error(error);
    alert("メール送信処理に失敗しました。時間をおいて再度お試しください。");

  } finally {
    resetAuthTurnstile();

    if (emailSent) {
      setTimeout(() => {
        button.disabled = false;
      }, 300000);
    } else {
      button.disabled = false;
    }
  }
});
loginButton.addEventListener("click", async () => {
  const email = authEmailInput.value.trim();
  const password = authPasswordInput.value;

  if (!email || !password) {
    alert("メールアドレスとパスワードを入力してください。");
    return;
  }

  if (!db) {
    alert("Supabaseに接続できていません。");
    return;
  }

  if (loginButton.disabled) return;

  const captchaToken = getAuthCaptchaToken();

  if (!captchaToken) {
    alert("認証が完了するまでお待ちください。");
    return;
  }

  loginButton.disabled = true;

  try {
    const { data, error } = await db.auth.signInWithPassword({
      email,
      password,
      options: {
        captchaToken: captchaToken
      }
    });

    if (error) throw error;

    currentUser = data.user;
    alert("ログインに成功しました！");
    location.reload();

  } catch (error) {
    console.error(error);
    alert("ログイン失敗: " + error.message);

  } finally {
    resetAuthTurnstile();
    loginButton.disabled = false;
  }
});
logoutButton.addEventListener("click", async () => {
  
  if (!db) {
    alert("Supabaseに接続できていません。");
    return;
  }

  const { error } = await db.auth.signOut();

  if (error) {
    alert("ログアウトに失敗しました: " + error.message);
    return;
  }
    /* ログアウト時のプロフィール画像初期化 */
  currentUser = null;
  clearWorldNotifications();
  clearProfileAvatarDisplay();

  compressedProfileAvatar = null;
  profileAvatarInput.value = "";
  profileAvatarInput.disabled = true;

  saveProfileAvatarButton.disabled = true;
  deleteProfileAvatarButton.disabled = true;

  profileAvatarNotice.textContent =
    "画像は100KB以下に自動圧縮されます。";
    /* ログアウト時の自己紹介初期化 */
  isProfileBioLoaded = false;
  displayProfileBio("");
  profileBioInput.disabled = true;
  document.getElementById("profileSection").hidden = true;
  stopMarketRoomRealtime();
localStorage.removeItem(profileKey);
alert("ログアウトしました。");
location.reload();
});
const adminDashboardInitialization = initialize();
let currentRoomId = null;
let roomChannel = null;
let currentRoomPost = null;
const ROOM_PAGE_SIZE = 30;
let roomMessagesCache = [];
let roomHasMore = true;
let roomLoadingOlder = false;
let roomLoadGeneration = 0;
function openRoom(post) {
  roomMessagesCache = [];
  roomHasMore = true;
  roomLoadingOlder = false;
  roomLoadGeneration++;
  currentRoomId = post.id;
  currentRoomPost = post;
  const roomSection = document.getElementById("roomSection");
    /* トークルーム：元の投稿者の国別デザイン */
  const roomCountryThemes = {
    "🇯🇵 日本": "jp",
    "🇬🇧 イギリス": "gb",
    "🇦🇺 オーストラリア": "au",
    "🇨🇦 カナダ": "ca",
    "🇳🇿 ニュージーランド": "nz",
    "🇺🇸 アメリカ": "us",
    "🇫🇷 フランス": "fr",
    "🇩🇪 ドイツ": "de"
  };

  roomSection.dataset.countryTheme =
    Object.hasOwn(roomCountryThemes, post.country)
      ? roomCountryThemes[post.country]
      : "world";
  document.querySelector(".mainLayout").hidden = true;
  postsArea.hidden = true;

  document.getElementById("roomOriginalPost").textContent =
    post.nickname + "：" + post.content;

  document.getElementById("roomMessages").replaceChildren();

  roomSection.hidden = false;

  window.scrollTo(0, 0);
  loadRoomMessages();
  startRoomRealtime(post.id);
}
/* 会話ルームを閉じる共通処理 */
function closeWorldRoom(refreshPosts = true) {
  currentRoomId = null;
  currentRoomPost = null;
  roomLoadGeneration++;
  roomMessagesCache = [];
  roomHasMore = true;
  roomLoadingOlder = false;
  stopRoomRealtime();

  document.getElementById("roomSection").hidden = true;
  document.querySelector(".mainLayout").hidden = false;
  postsArea.hidden = false;

  /* 参加した会話一覧の更新 */
  if (refreshPosts && currentUser && currentWorldTab === "replies") {
    loadPosts();
  }

  window.scrollTo(0, 0);
}

/* 投稿一覧に戻る */
document.getElementById("backToPosts").addEventListener("click", () => {
  closeWorldRoom();
});
/* 会話ルームのメッセージを読み込む */
let roomMessageQueue = Promise.resolve();

function queueRoomMessageTask(task) {
  const generation = roomLoadGeneration;

  roomMessageQueue = roomMessageQueue
    .then(async () => {
      if (
        currentRoomId === null ||
        roomLoadGeneration !== generation
      ) return;

      await task();
    })
    .catch(error => {
      console.error(error);
    });

  return roomMessageQueue;
}

async function loadRoomMessages() {
  return queueRoomMessageTask(loadRoomMessagesInternal);
}

async function loadRoomMessagesInternal() {
  if (currentRoomId === null) return;

  const roomId = currentRoomId;
  const generation = roomLoadGeneration;
  const notificationViewerId = currentUser?.id;
  const oldest = roomMessagesCache[0];
  const hadMore = roomHasMore;
  const firstLoad = !oldest && hadMore;

  const collected = [];
  let cursor = null;

  while (true) {
    let query = db
      .from("messages")
      .select("id,user_id,content,created_at")
      .eq("post_id", roomId)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(ROOM_PAGE_SIZE);

    if (cursor) {
      query = query.or(
        `created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id})`
      );

      if (hadMore && oldest) {
        query = query.gte("created_at", oldest.created_at);
      }
    }

    const { data, error } = await query;

    if (
      currentRoomId !== roomId ||
      roomLoadGeneration !== generation
    ) return;

        if (error) {
      console.error(error);

      if (firstLoad) {
        roomHasMore = false;

        await renderRoomMessages([], roomId, generation);

        if (
          currentRoomId !== roomId ||
          roomLoadGeneration !== generation
        ) return;

        const errorNotice = document.createElement("p");
        errorNotice.textContent =
          "会話を取得できませんでした。投稿一覧に戻って、もう一度お試しください。";

        document.getElementById("roomMessages")
          .appendChild(errorNotice);

        roomHasMore = true;
      }

      return;
    }
    const batch = data || [];
    collected.push(...batch);

    if (
      firstLoad ||
      batch.length < ROOM_PAGE_SIZE
    ) break;

    cursor = batch[batch.length - 1];
  }

  roomMessagesCache = collected.reverse();

  roomHasMore =
    hadMore &&
    roomMessagesCache.length >= ROOM_PAGE_SIZE;

    await renderRoomMessages(
    roomMessagesCache,
    roomId,
    generation
  );

  /* 会話ルームの既読処理 */
  if (
    notificationViewerId &&
    currentUser?.id === notificationViewerId &&
    currentRoomId === roomId &&
    roomLoadGeneration === generation &&
    window.location.hash === "#world" &&
    !document.getElementById("roomSection").hidden &&
    !document.hidden
  ) {
    const latestMessage =
      roomMessagesCache[roomMessagesCache.length - 1];

    const lastReadAt =
      latestMessage?.created_at ||
      currentRoomPost?.created_at;

    if (lastReadAt) {
      void markWorldRoomRead(
        roomId,
        lastReadAt,
        notificationViewerId
      );
    }
  }
}

/* 会話ルームのメッセージを表示する */
/* 世界のつぶやき：参加者のプロフィール画像取得 */
async function fetchWorldChatAvatars(userIds, viewerId) {
  const avatarMap = new Map();

  if (!db || !viewerId || currentUser?.id !== viewerId) {
    return avatarMap;
  }

  const targetIds = [...new Set(userIds)].filter(
    id => id && id !== viewerId
  );

  if (targetIds.length === 0) {
    return avatarMap;
  }

  try {
    const { data, error } = await db
      .from("profile_details")
      .select("user_id,avatar_path")
      .in("user_id", targetIds);

    if (error) throw error;

    if (currentUser?.id !== viewerId) {
      return avatarMap;
    }

    await Promise.all(
      (data || []).map(async profile => {
        if (!profile.avatar_path) return;

        try {
          const { data: image, error: imageError } =
            await db.storage
              .from("profile-images")
              .download(profile.avatar_path);

          if (
            imageError ||
            !image ||
            currentUser?.id !== viewerId
          ) return;

          avatarMap.set(profile.user_id, image);

        } catch (error) {
          console.error("画像取得エラー", error);
        }
      })
    );

  } catch (error) {
    console.error("プロフィール画像取得エラー", error);
  }

  if (currentUser?.id !== viewerId) {
    avatarMap.clear();
  }

  return avatarMap;
}
/* 世界のつぶやき：LINE風の吹き出し */
function createWorldChatRow(
  bubble, name, time, userId,
  isMine, showIdentity, avatarMap
) {
  const row = document.createElement("div");
  row.className = "worldChatRow";

  if (isMine) {
    row.classList.add("isMine");
  }

  if (!isMine) {
    const avatar = document.createElement("div");
    avatar.className = "worldChatAvatar";
    avatar.textContent = "👤";

    if (!showIdentity) {
      avatar.classList.add("isEmpty");
      avatar.setAttribute("aria-hidden", "true");
    } else {
      const imageBlob = avatarMap.get(userId);

      if (imageBlob) {
        const image = document.createElement("img");
        const imageUrl = URL.createObjectURL(imageBlob);

        image.className = "worldChatAvatar";
        image.alt = "プロフィール画像";

        image.onload = () => {
          URL.revokeObjectURL(imageUrl);
        };

        image.onerror = () => {
          URL.revokeObjectURL(imageUrl);
          avatar.textContent = "👤";
        };

        avatar.replaceChildren(image);
        image.src = imageUrl;
      }

      if (currentUser && userId) {
        avatar.style.cursor = "pointer";
        avatar.setAttribute("role", "button");
        avatar.setAttribute(
          "aria-label", "プロフィールを表示"
        );
        avatar.tabIndex = 0;

        avatar.addEventListener("click", () => {
          if (currentUser) openMemberProfile(userId);
        });

        avatar.addEventListener("keydown", event => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            if (currentUser) openMemberProfile(userId);
          }
        });
      }
    }

    row.appendChild(avatar);
  }

  const body = document.createElement("div");
  body.className = "worldChatBody";

  if (!isMine && showIdentity) {
    name.className = "worldChatName";
    body.appendChild(name);
  } else {
    name.remove();
  }

  body.appendChild(bubble);

  time.className = "worldChatTime";
  body.appendChild(time);

  row.appendChild(body);

  return row;
}
async function renderRoomMessages(messages, roomId, generation) {
  if (
    currentRoomId !== roomId ||
    roomLoadGeneration !== generation
  ) return;
    const viewerId = currentUser?.id;
  const isAdmin = viewerId ? await checkIsAdmin() : false;

  if (
    currentRoomId !== roomId ||
    roomLoadGeneration !== generation ||
    currentUser?.id !== viewerId
  ) return;
  const userIds = [...new Set(
    messages.map(message => message.user_id)
  )];

  const profileMap = new Map();

  if (userIds.length > 0) {
    const { data: profiles, error: profileError } = await db
      .from("profiles")
      .select("user_id,name,country")
      .in("user_id", userIds);

    if (
  currentRoomId !== roomId ||
  roomLoadGeneration !== generation
  ) return;

    if (profileError) {
      console.error(profileError);
    } else {
      for (const profile of profiles || []) {
        profileMap.set(profile.user_id, profile);
      }
    }
  }
    const avatarUserIds = [...userIds];

  if (currentRoomPost?.user_id && !roomHasMore) {
    avatarUserIds.push(currentRoomPost.user_id);
  }

  const avatarMap = await fetchWorldChatAvatars(
    avatarUserIds,
    viewerId
  );

  if (
    currentRoomId !== roomId ||
    roomLoadGeneration !== generation ||
    currentUser?.id !== viewerId
  ) return;
  const area = document.getElementById("roomMessages");
  const previousScrollTop = area.scrollTop;
  const previousScrollHeight = area.scrollHeight;
  const wasNearBottom =
  area.scrollHeight - area.scrollTop - area.clientHeight <= 80;
  area.replaceChildren();
  if (roomHasMore) {
  const loadOlderButton = document.createElement("button");
  loadOlderButton.type = "button";
  loadOlderButton.className = "loadOlderMessages";
  loadOlderButton.textContent = "以前のメッセージを読み込む";

  loadOlderButton.addEventListener("click", () => {
    loadOlderRoomMessages();
  });

  area.appendChild(loadOlderButton);
}
  if (currentRoomPost && !roomHasMore) {
  const originalBubble = document.createElement("div");
  originalBubble.className = "chatMessage originalMessage";

  const originalName = document.createElement("div");
  originalName.className = "chatName";
    originalName.textContent = [
    (currentRoomPost.country || "").split(" ")[0],
    currentRoomPost.nickname || "名前未設定"
  ].filter(Boolean).join(" ");
    if (currentUser && currentRoomPost.user_id) {
    const authorId = currentRoomPost.user_id;

    originalName.style.cursor = "pointer";
    originalName.style.textDecoration = "underline";
    originalName.setAttribute("role", "button");
    originalName.tabIndex = 0;

    originalName.addEventListener("click", (event) => {
      event.stopPropagation();
      openMemberProfile(authorId);
    });

    originalName.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        openMemberProfile(authorId);
      }
    });
  }
  const originalContent = document.createElement("div");
  originalContent.className = "chatContent";
  originalContent.textContent = currentRoomPost.content;

  const originalTime = document.createElement("div");
  originalTime.className = "chatTime";
  originalTime.textContent = currentRoomPost.created_at
    ? new Date(currentRoomPost.created_at).toLocaleString("ja-JP", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      })
    : "";

  originalBubble.appendChild(originalName);
  originalBubble.appendChild(originalContent);
  originalBubble.appendChild(originalTime);
     const originalActions = document.createElement("div");
  originalActions.className = "chatActions";
  originalActions.style.display = "none";

  if (currentUser && currentRoomPost.user_id !== currentUser.id) {
    const originalPostId = currentRoomPost.id;
    const reportButton = document.createElement("button");
    reportButton.type = "button";
    reportButton.textContent = "通報";
    reportButton.style.color = "#fca5a5";

    reportButton.addEventListener("click", (event) => {
      event.stopPropagation();
      reportContent("posts", originalPostId);
    });

    originalActions.appendChild(reportButton);
    originalBubble.appendChild(originalActions);
    originalBubble.style.cursor = "pointer";

    originalActions.addEventListener("click", (event) => {
      event.stopPropagation();
    });

    originalBubble.addEventListener("click", () => {
      originalActions.style.display =
        originalActions.style.display === "none"
          ? "flex"
          : "none";
    });
  }
    if (
    isAdmin &&
    currentUser?.id === viewerId &&
    currentRoomPost.user_id !== viewerId
  ) {
    const originalPostId = currentRoomPost.id;
    const adminRemove = document.createElement("button");
    adminRemove.type = "button";
    adminRemove.className = "delete";
    adminRemove.textContent = "管理者削除";

    adminRemove.addEventListener("click", async (event) => {
      event.stopPropagation();

      if (
        currentUser?.id !== viewerId ||
        currentRoomId !== roomId ||
        roomLoadGeneration !== generation ||
        !(await checkIsAdmin())
      ) return;

      if (
        currentUser?.id !== viewerId ||
        currentRoomId !== roomId ||
        roomLoadGeneration !== generation
      ) return;

      if (!confirm(
        "管理者としてこの投稿を削除しますか？\n" +
        "会話ルーム内の返信もすべて削除されます。"
      )) return;

      adminRemove.disabled = true;

      try {
        const { data, error } = await db
          .from("posts")
          .delete()
          .eq("id", originalPostId)
          .select("id");

        if (error) throw error;

        if (!data || data.length === 0) {
          throw new Error("削除できませんでした。");
        }

        if (
          currentRoomId === roomId &&
          roomLoadGeneration === generation
        ) {
          document.getElementById("backToPosts").click();
        }

        await loadPosts();

      } catch (error) {
        console.error(error);
        alert("削除できませんでした：" + error.message);
        adminRemove.disabled = false;
      }
    });

        originalActions.appendChild(adminRemove);
  }
  if (currentUser && currentRoomPost.user_id === currentUser.id) {
    originalBubble.classList.add("myMessage");
  }

    const originalIsMine =
    !!viewerId && currentRoomPost.user_id === viewerId;

  const originalRow = createWorldChatRow(
    originalBubble,
    originalName,
    originalTime,
    currentRoomPost.user_id,
    originalIsMine,
    true,
    avatarMap
  );

  const originalLabel = document.createElement("div");
  originalLabel.className = "worldChatTime";
  originalLabel.textContent = "元の投稿";

  originalRow.querySelector(".worldChatBody")
    .prepend(originalLabel);

  area.appendChild(originalRow);
}
  let previousUserId = null;
  let previousMessageDate = null;
  for (const message of messages) {
    const bubble = document.createElement("div");
    bubble.className = "chatMessage";

    const profile = profileMap.get(message.user_id);

    const name = document.createElement("div");
    name.className = "chatName";
        name.textContent = [
      (profile?.country || "").split(" ")[0],
      profile?.name || "名前未設定"
    ].filter(Boolean).join(" ");
        if (currentUser && message.user_id) {
      const authorId = message.user_id;

      name.style.cursor = "pointer";
      name.style.textDecoration = "underline";
      name.setAttribute("role", "button");
      name.tabIndex = 0;

      name.addEventListener("click", (event) => {
        event.stopPropagation();
        openMemberProfile(authorId);
      });

      name.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.stopPropagation();
          openMemberProfile(authorId);
        }
      });
    }
    const content = document.createElement("div");
    content.className = "chatContent";
    content.textContent = message.content;

    const messageDate = new Date(message.created_at)
  .toLocaleDateString("ja-JP");

const showIdentity =
  previousUserId !== message.user_id ||
  previousMessageDate !== messageDate;

previousUserId = message.user_id;
previousMessageDate = messageDate;
    bubble.appendChild(content);
    const time = document.createElement("div");
time.className = "chatTime";
time.textContent = new Date(message.created_at).toLocaleString("ja-JP", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false
});

bubble.appendChild(time);
            const otherActions = document.createElement("div");
    otherActions.className = "chatActions";
    otherActions.style.display = "none";

    if (currentUser && message.user_id !== currentUser.id) {
      const reportButton = document.createElement("button");
      reportButton.type = "button";
      reportButton.textContent = "通報";
      reportButton.style.color = "#fca5a5";

      reportButton.addEventListener("click", (event) => {
        event.stopPropagation();
        reportContent("messages", message.id);
      });

      otherActions.appendChild(reportButton);
      bubble.appendChild(otherActions);
      bubble.style.cursor = "pointer";

      otherActions.addEventListener("click", (event) => {
        event.stopPropagation();
      });

      bubble.addEventListener("click", () => {
        otherActions.style.display =
          otherActions.style.display === "none"
            ? "flex"
            : "none";
      });
    }
        if (
      isAdmin &&
      currentUser?.id === viewerId &&
      message.user_id !== viewerId
    ) {
      const adminRemove = document.createElement("button");
      adminRemove.type = "button";
      adminRemove.className = "delete";
      adminRemove.textContent = "管理者削除";

      adminRemove.addEventListener("click", async (event) => {
        event.stopPropagation();

        if (
          currentUser?.id !== viewerId ||
          currentRoomId !== roomId ||
          !(await checkIsAdmin())
        ) return;

        if (
          currentUser?.id !== viewerId ||
          currentRoomId !== roomId
        ) return;

        if (!confirm(
          "管理者としてこの返信を削除しますか？"
        )) return;

        adminRemove.disabled = true;

        try {
          const { data, error } = await db
            .from("messages")
            .delete()
            .eq("id", message.id)
            .eq("post_id", roomId)
            .select("id");

          if (error) throw error;

          if (!data || data.length === 0) {
            throw new Error("削除できませんでした。");
          }

          if (currentRoomId === roomId) {
            await loadRoomMessages();
          }
        } catch (error) {
          console.error(error);
          alert("削除できませんでした：" + error.message);
          adminRemove.disabled = false;
        }
      });

            otherActions.appendChild(adminRemove);
    }
    if (currentUser && message.user_id === currentUser.id) {
  bubble.classList.add("myMessage");

  bubble.style.cursor = "pointer";

  bubble.addEventListener("click", () => {
    const existingMenu = bubble.querySelector(".chatActions");

    if (existingMenu) {
      existingMenu.remove();
      return;
    }

    const menu = document.createElement("div");
    menu.className = "chatActions";

    const editButton = document.createElement("button");
    editButton.textContent = "編集";
    editButton.type = "button";
    editButton.addEventListener("click", async (event) => {
  event.stopPropagation();

  if (!currentUser || message.user_id !== currentUser.id) {
    return;
  }

  const newContent = prompt(
    "メッセージを編集してください。",
    message.content
  );

  if (newContent === null) return;

  const editedContent = newContent.trim();

  if (!editedContent) {
    alert("メッセージを空にすることはできません。");
    return;
  }

  if (editedContent === message.content) return;

  const { error } = await db
    .from("messages")
    .update({ content: editedContent })
    .eq("id", message.id)
    .eq("user_id", currentUser.id)
    .select("id")
    .single();

  if (error) {
    alert("編集できませんでした：" + error.message);
    return;
  }

  if (currentRoomId === roomId) {
    await loadRoomMessages();
  }
});
  const deleteButton = document.createElement("button");
　 deleteButton.textContent = "削除";
　 deleteButton.type = "button";
   deleteButton.addEventListener("click", async (event) => {
   event.stopPropagation();

  if (!currentUser || message.user_id !== currentUser.id) {
    return;
  }

  if (!confirm("このメッセージを削除しますか？")) {
    return;
  }

  const { error } = await db
    .from("messages")
    .delete()
    .eq("id", message.id)
    .eq("user_id", currentUser.id)
    .select("id")
    .single();

  if (error) {
    alert("削除できませんでした：" + error.message);
    return;
  }

  if (currentRoomId === roomId) {
    await loadRoomMessages();
  }
});

    menu.addEventListener("click", (event) => {
      event.stopPropagation();
    });

    menu.appendChild(editButton);
    menu.appendChild(deleteButton);

    bubble.appendChild(menu);
  });
}

        const isMine =
      !!viewerId && message.user_id === viewerId;

    const messageRow = createWorldChatRow(
      bubble,
      name,
      time,
      message.user_id,
      isMine,
      showIdentity,
      avatarMap
    );

    area.appendChild(messageRow);
  }

 if (roomLoadingOlder) {
  area.scrollTop = previousScrollTop +
    (area.scrollHeight - previousScrollHeight);
} else if (wasNearBottom) {
  area.scrollTop = area.scrollHeight;
} else {
  area.scrollTop = previousScrollTop;
}
}
/* 過去のメッセージを30件取得する */
let roomOlderRequestGeneration = null;

async function loadOlderRoomMessages() {
  const generation = roomLoadGeneration;

  if (
    currentRoomId === null ||
    !roomHasMore ||
    roomOlderRequestGeneration === generation
  ) return;

  roomOlderRequestGeneration = generation;

  try {
    await queueRoomMessageTask(loadOlderRoomMessagesInternal);
  } finally {
    if (roomOlderRequestGeneration === generation) {
      roomOlderRequestGeneration = null;
    }
  }
}
async function loadOlderRoomMessagesInternal() {
  if (
    currentRoomId === null ||
    roomLoadingOlder ||
    !roomHasMore ||
    roomMessagesCache.length === 0
  ) return;

  const roomId = currentRoomId;
  const generation = roomLoadGeneration;
  const oldest = roomMessagesCache[0];

  roomLoadingOlder = true;

  try {
    const { data, error } = await db
      .from("messages")
      .select("id,user_id,content,created_at")
      .eq("post_id", roomId)
      .or(
        `created_at.lt.${oldest.created_at},and(created_at.eq.${oldest.created_at},id.lt.${oldest.id})`
      )
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(ROOM_PAGE_SIZE);

    if (
      currentRoomId !== roomId ||
      roomLoadGeneration !== generation
    ) return;

    if (error) {
      console.error(error);
      return;
    }

    const olderMessages = (data || []).reverse();

    roomHasMore = olderMessages.length === ROOM_PAGE_SIZE;

    roomMessagesCache = [
      ...olderMessages,
      ...roomMessagesCache
    ];

    await renderRoomMessages(
      roomMessagesCache,
      roomId,
      generation
    );
  } finally {
    if (roomLoadGeneration === generation) {
      roomLoadingOlder = false;
    }
  }
}
/* 上部までスクロールしたら過去のメッセージを取得 */
document.getElementById("roomMessages").addEventListener("scroll", () => {
  const area = document.getElementById("roomMessages");

  if (
    currentRoomId !== null &&
    area.scrollTop <= 50 &&
    area.scrollHeight > area.clientHeight &&
    roomHasMore &&
    !roomLoadingOlder
  ) {
    loadOlderRoomMessages();
  }
});
/* 会話ルームのメッセージ送信 */
const roomInput = document.getElementById("roomMessageInput");
const roomSend = document.getElementById("sendRoomMessage");

let roomSending = false;

roomInput.addEventListener("input", () => {
  roomSend.disabled = roomSending || !roomInput.value.trim();
});

roomSend.addEventListener("click", async () => {
  if (roomSending || currentRoomId === null) return;

  if (!currentUser) {
    alert("ログインしてください。");
    return;
  }

  const content = roomInput.value.trim();
  if (!content) return;

  const roomId = currentRoomId;

  roomSending = true;
  roomSend.disabled = true;

  try {
    const { error } = await db
      .from("messages")
      .insert({
        post_id: roomId,
        user_id: currentUser.id,
        content: content
      });

    if (error) throw error;

    if (currentRoomId === roomId) {
      if (roomInput.value.trim() === content) {
        roomInput.value = "";
      }
      await loadRoomMessages();
      if (currentRoomId === roomId) {
      const area = document.getElementById("roomMessages");
      area.scrollTop = area.scrollHeight;
      }
    }

  } catch (error) {
    console.error(error);
    alert("送信できませんでした：" + error.message);
  } finally {
    roomSending = false;
    roomSend.disabled = !roomInput.value.trim();
  }
});
/* リアルタイム通信を終了する */
function stopRoomRealtime() {
  if (roomChannel) {
    const channel = roomChannel;
    roomChannel = null;
    db.removeChannel(channel);
  }
}

/* リアルタイム通信を開始する */
function startRoomRealtime(roomId) {
  stopRoomRealtime();

  roomChannel = db
    .channel("room-" + roomId + "-" + crypto.randomUUID())
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "messages",
        filter: "post_id=eq." + roomId
      },
      () => {
        if (currentRoomId === roomId) {
          loadRoomMessages();
        }
      }
    )
    .on(
  "postgres_changes",
  {
    event: "UPDATE",
    schema: "public",
    table: "messages",
    filter: "post_id=eq." + roomId
  },
  () => {
    if (currentRoomId === roomId) {
      loadRoomMessages();
    }
  }
)
.on(
  "postgres_changes",
  {
    event: "DELETE",
    schema: "public",
    table: "messages"
  },
  () => {
    if (currentRoomId === roomId) {
      loadRoomMessages();
    }
  }
)
    .subscribe((status) => {
      if (status === "SUBSCRIBED" &&
          currentRoomId === roomId) {
        loadRoomMessages();
      }
    });
}
/* キーボード表示時の会話ルームの高さ調整 */
(function () {
  const room = document.getElementById("roomSection");
  const viewport = window.visualViewport;

  if (!room || !viewport) return;

  function adjustRoomViewport() {
  const area = document.getElementById("roomMessages");

  const isRoomOpen = !room.hidden && area;

  const previousScrollTop = isRoomOpen
    ? area.scrollTop : 0;

  const wasNearBottom = isRoomOpen &&
    area.scrollHeight - area.scrollTop - area.clientHeight <= 80;

  room.style.setProperty(
    "--room-height",
    viewport.height + "px"
  );

  room.style.setProperty(
    "--room-top",
    viewport.offsetTop + "px"
  );

  if (isRoomOpen) {
    if (wasNearBottom) {
      area.scrollTop = area.scrollHeight;
    } else {
      area.scrollTop = previousScrollTop;
    }
  }
}

  viewport.addEventListener("resize", adjustRoomViewport);
  viewport.addEventListener("scroll", adjustRoomViewport);
  window.addEventListener("resize", adjustRoomViewport);

  adjustRoomViewport();
})();
/* ホーム・世界のつぶやき・仕事探しの画面切り替え */
function showWorldPage() {
  document.getElementById("homeMenu").hidden = true;
  document.getElementById("profileSection").hidden = true;
  document.getElementById("worldHeader").hidden = false;
  document.getElementById("worldPostSection").hidden = false;
  document.getElementById("posts").hidden = false;
  document.getElementById("jobsSection").hidden = true;
  document.getElementById("housingSection").hidden = true;
  window.scrollTo(0, 0);
}
/* 運営からのお知らせの読み込み */
let announcementsRequestId = 0;

async function loadAnnouncements() {
  if (!db) return;

  const requestId = ++announcementsRequestId;
  const list = document.getElementById("announcementsList");

  list.textContent = "読み込み中...";

  try {
        /* お知らせの管理者権限の確認 */
    const addButton =
      document.getElementById("addAnnouncementButton");

    addButton.hidden = true;

    const isAdmin = await checkIsAdmin();

    if (requestId !== announcementsRequestId) return;

    addButton.hidden = !isAdmin;
    const { data, error } = await db
      .from("announcements")
      .select("id, title, content, created_at")
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(3);

    if (error) throw error;

    if (requestId !== announcementsRequestId) return;

    list.replaceChildren();

    if (!data || data.length === 0) {
      list.textContent = "現在、お知らせはありません。";
      return;
    }

    data.forEach((item) => {
      const article = document.createElement("article");
      article.className = "announcementItem";

      const date = document.createElement("p");
      date.className = "announcementDate";
      date.textContent = new Date(
        item.created_at
      ).toLocaleDateString("ja-JP");

      const title = document.createElement("h3");
      title.textContent = item.title;

      const content = document.createElement("p");
      content.className = "announcementContent";
      content.textContent = item.content;

      article.append(date, title, content);
            /* 管理者用の編集・削除ボタン */
      if (isAdmin) {
        const actions = document.createElement("div");
        actions.className = "announcementActions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "編集";

        editButton.addEventListener("click", async () => {
          if (document.getElementById("saveAnnouncementButton").disabled) return;
          if (!(await checkIsAdmin())) return;

          editingAnnouncementId = item.id;

          document.getElementById("announcementTitle").value =
            item.title;

          document.getElementById("announcementContent").value =
            item.content;

          
         document.getElementById("announcementForm").hidden = false;

      
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "削除";

        deleteButton.addEventListener("click", async () => {
          if (deleteButton.disabled) return;
          if (document.getElementById("saveAnnouncementButton").disabled) return;

          if (!confirm("このお知らせを削除しますか？")) return;

          deleteButton.disabled = true;

          try {
            if (!(await checkIsAdmin())) return;

            const { error } = await db
              .from("announcements")
              .delete()
              .eq("id", item.id)
              .select("id")
              .single();

            if (error) throw error;

            if (editingAnnouncementId === item.id) {
              closeAnnouncementForm();
            }

            await loadAnnouncements();

          } catch (error) {
            console.error("Announcement delete error:", error);
            alert("お知らせの削除に失敗しました。");
          } finally {
            deleteButton.disabled = false;
          }
        });

        actions.append(editButton, deleteButton);
        article.appendChild(actions);
      }
      list.appendChild(article);
    });

  } catch (error) {
    if (requestId !== announcementsRequestId) return;

    console.error("Announcements loading error:", error);
    list.textContent = "お知らせを読み込めませんでした。";
  }
}
/* お知らせの入力フォームの開閉 */
let editingAnnouncementId = null;

function closeAnnouncementForm() {
  editingAnnouncementId = null;
  document.getElementById("announcementTitle").value = "";
  document.getElementById("announcementContent").value = "";
  document.getElementById("announcementForm").hidden = true;
}

document.getElementById("addAnnouncementButton")
  .addEventListener("click", async () => {
    if (!(await checkIsAdmin())) return;

    closeAnnouncementForm();

    document.getElementById("announcementForm").hidden = false;
   
  });

document.getElementById("cancelAnnouncementButton")
  .addEventListener("click", closeAnnouncementForm);
/* お知らせの保存処理 */
document.getElementById("saveAnnouncementButton")
  .addEventListener("click", async () => {
    const button =
      document.getElementById("saveAnnouncementButton");

    if (button.disabled) return;

    const title =
      document.getElementById("announcementTitle").value.trim();

    const content =
      document.getElementById("announcementContent").value.trim();

    const targetId = editingAnnouncementId;

    if (!title || !content) {
      alert("タイトルと本文を入力してください。");
      return;
    }

    if (title.length > 100 || content.length > 2000) {
      alert("文字数の上限を超えています。");
      return;
    }

    button.disabled = true;

    try {
      if (!(await checkIsAdmin())) {
        alert("管理者権限がありません。");
        return;
      }

      let result;

      if (targetId) {
        result = await db
          .from("announcements")
          .update({ title, content })
          .eq("id", targetId)
          .select("id")
          .single();
      } else {
        result = await db
          .from("announcements")
          .insert({ title, content })
          .select("id")
          .single();
      }

      if (result.error) throw result.error;

      closeAnnouncementForm();

      await loadAnnouncements();

      alert("お知らせを保存しました。");

    } catch (error) {
      console.error("Announcement save error:", error);
      alert("お知らせの保存に失敗しました。");
    } finally {
      button.disabled = false;
    }
  });
function showHomePage() {
  document.getElementById("homeMenu").hidden = false;
  document.getElementById("profileSection").hidden = !currentUser;
  document.getElementById("worldHeader").hidden = true;
  document.getElementById("worldPostSection").hidden = true;
  document.getElementById("posts").hidden = true;
  document.getElementById("jobsSection").hidden = true;
  document.getElementById("housingSection").hidden = true;
  window.scrollTo(0, 0);
}
/* 管理者専用アクセス解析の取得 */
async function loadAdminAnalytics() {
  const viewerId = currentUser?.id;

  if (!viewerId || window.location.hash !== "#admin") {
    return;
  }

  const visits =
    document.getElementById("adminAnalyticsVisits");

  const pageViews =
    document.getElementById("adminAnalyticsPageViews");

  const status =
    document.getElementById("adminAnalyticsStatus");

  const button =
    document.getElementById("adminAnalyticsRefresh");

  if (button.disabled) return;

  button.disabled = true;

  visits.textContent = "—";
  pageViews.textContent = "—";
  status.textContent = "データ取得中...";

  try {
    const { data, error } =
      await db.functions.invoke("admin-analytics", {
        body: {}
      });

    if (error || !data) {
      throw new Error("Analytics request failed");
    }

    if (
      currentUser?.id !== viewerId ||
      window.location.hash !== "#admin"
    ) {
      return;
    }

    visits.textContent = data.visits;
    pageViews.textContent = data.pageViews;

    status.textContent =
      "最終更新：" +
      new Date(data.updatedAt).toLocaleString("ja-JP");

  } catch {
    status.textContent =
      "アクセス解析の取得に失敗しました。";
  } finally {
    button.disabled = false;
  }
}

/* 管理者専用ダッシュボードの表示 */
async function showAdminDashboardPage() {
  const dashboard =
    document.getElementById("adminDashboardSection");

  dashboard.hidden = true;

  document.getElementById("homeMenu").hidden = true;
  document.getElementById("profileSection").hidden = true;
  document.getElementById("worldHeader").hidden = true;
  document.getElementById("worldPostSection").hidden = true;
  document.getElementById("posts").hidden = true;
  document.getElementById("jobsSection").hidden = true;
  document.getElementById("housingSection").hidden = true;
  document.getElementById("marketSection").hidden = true;
  document.getElementById("eventSection").hidden = true;

  const viewerId = currentUser?.id;

  const isAdmin = viewerId
    ? await checkIsAdmin()
    : false;

  if (window.location.hash !== "#admin") return;

  if (!isAdmin || currentUser?.id !== viewerId) {
    window.location.replace("#home");
    return;
  }

  dashboard.hidden = false;
　　  loadAdminAnalytics();
  window.scrollTo(0, 0);
}
function showJobsPage() {
  document.getElementById("homeMenu").hidden = true;
  document.getElementById("profileSection").hidden = true;
  document.getElementById("worldHeader").hidden = true;
  document.getElementById("worldPostSection").hidden = true;
  document.getElementById("posts").hidden = true;
  document.getElementById("jobsSection").hidden = false;
  document.getElementById("housingSection").hidden = true;
  window.scrollTo(0, 0);
}
  function showHousingPage() {
  document.getElementById("homeMenu").hidden = true;
  document.getElementById("profileSection").hidden = true;
  document.getElementById("worldHeader").hidden = true;
  document.getElementById("worldPostSection").hidden = true;
  document.getElementById("posts").hidden = true;
  document.getElementById("jobsSection").hidden = true;
  document.getElementById("housingSection").hidden = false;

loadHousingListings();

window.scrollTo(0, 0);
}
/* 売買ページの表示 */
function showMarketPage() {
  document.getElementById("homeMenu").hidden = true;
  document.getElementById("profileSection").hidden = true;
  document.getElementById("worldHeader").hidden = true;
  document.getElementById("worldPostSection").hidden = true;
  document.getElementById("posts").hidden = true;
  document.getElementById("jobsSection").hidden = true;
  document.getElementById("housingSection").hidden = true;
  document.getElementById("marketSection").hidden = false;

  window.scrollTo(0, 0);
}

/* イベントページの表示 */
function showEventPage() {
  document.getElementById("homeMenu").hidden = true;
  document.getElementById("profileSection").hidden = true;
  document.getElementById("worldHeader").hidden = true;
  document.getElementById("worldPostSection").hidden = true;
  document.getElementById("posts").hidden = true;
  document.getElementById("jobsSection").hidden = true;
  document.getElementById("housingSection").hidden = true;
  document.getElementById("marketSection").hidden = true;
  document.getElementById("eventSection").hidden = false;

  window.scrollTo(0, 0);
}

/* URLに応じて画面を表示する */
function showCurrentPage() {
  /* 世界のつぶやきから離れる際に会話ルームを閉じる */
  if (
    window.location.hash !== "#world" &&
    currentRoomId !== null
  ) {
    closeWorldRoom(false);
  }
    /* 管理者ダッシュボードの画面切り替え */
  document.getElementById("adminDashboardSection").hidden = true;

  if (window.location.hash === "#admin") {

    [
      "homeMenu",
      "profileSection",
      "worldHeader",
      "worldPostSection",
      "posts",
      "jobsSection",
      "housingSection",
      "marketSection",
      "eventSection",
      "homeAnnouncements",
      "homeGuides"
    ].forEach(id => {
      document.getElementById(id).hidden = true;
    });

    document.getElementById("siteHeader")
      .classList.add("compactHeader");

    document.body.classList.remove("worldNightMode");
    document.body.dataset.daytimeTheme = "";

    adminDashboardInitialization
      .then(() => {
        if (window.location.hash === "#admin") {
          return showAdminDashboardPage();
        }
      })
      .catch(error => {
        console.error("Admin dashboard error:", error);

        if (window.location.hash === "#admin") {
          window.location.replace("#home");
        }
      });

    return;
  }
  document.getElementById("marketSection").hidden = true;
  document.getElementById("eventSection").hidden = true;
    /* ホーム画面のお知らせの表示制御 */
  const isHomePage = ![
    "#world",
    "#jobs",
    "#housing",
    "#market",
    "#events"
  ].includes(window.location.hash);

  document.getElementById("homeAnnouncements").hidden =
    !isHomePage;
　   /* ホーム画面のガイド導線の表示制御 */

  document.getElementById("homeGuides").hidden =
    !isHomePage;
  /* ホーム画面以外ではヘッダーを小型化 */
  document.getElementById("siteHeader").classList.toggle(
    "compactHeader",
    !isHomePage
  );
    /* 世界のつぶやき：夜空デザインの切り替え */
  document.body.classList.toggle(
    "worldNightMode",
    window.location.hash === "#world"
  );
    /* 生活情報ページ：昼のデザイン切り替え */
  const daytimeThemes = {
    "#jobs": "jobs",
    "#housing": "housing",
    "#market": "market",
    "#events": "events"
  };

  document.body.dataset.daytimeTheme =
    daytimeThemes[window.location.hash] || "";
  if (isHomePage) {
    loadAnnouncements();
  }
  if (window.location.hash === "#world") {
    showWorldPage();
  } else if (window.location.hash === "#jobs") {
    showJobsPage();
  } else if (window.location.hash === "#housing") {
    showHousingPage();
  } else if (window.location.hash === "#market") {
    showMarketPage();
  } else if (window.location.hash === "#events") {
    showEventPage();
  } else {
    showHomePage();
  }
}

/* イベントページの画面切り替えボタン */
document.getElementById("eventsMenu").addEventListener("click", () => {
  window.location.hash = "events";
});
document.getElementById("eventBackToHome").addEventListener("click", () => {
  window.location.hash = "home";
});
/* 売買ページの画面切り替えボタン */
document.getElementById("marketMenu").addEventListener("click", () => {
  window.location.hash = "market";
});

document.getElementById("marketBackToHome").addEventListener("click", () => {
  window.location.hash = "home";
});

document.getElementById("worldMenu").addEventListener("click", () => {
  window.location.hash = "world";
});

document.getElementById("backToHome").addEventListener("click", () => {
  window.location.hash = "home";
});

document.getElementById("jobsMenu").addEventListener("click", () => {
  window.location.hash = "jobs";
});
document.getElementById("housingMenu").addEventListener("click", () => {
  window.location.hash = "housing";
});
document.getElementById("jobsBackToHome").addEventListener("click", () => {
  window.location.hash = "home";
});
document.getElementById("housingBackToHome")?.addEventListener("click", () => {
  window.location.hash = "home";
});
window.addEventListener("hashchange", showCurrentPage);

showCurrentPage();
/* 管理者専用ボタンの表示制御 */
async function syncAdminDashboardButton() {
  const button =
    document.getElementById("adminDashboardButton");

  button.hidden = true;

  const viewerId = currentUser?.id;
  const homeMenu = document.getElementById("homeMenu");

  if (!viewerId || homeMenu.hidden) return;

  const isAdmin = await checkIsAdmin();

  if (
    currentUser?.id !== viewerId ||
    homeMenu.hidden
  ) return;

  button.hidden = !isAdmin;
}

/* 管理者ダッシュボードへの移動 */
document.getElementById("adminDashboardButton")
  .addEventListener("click", () => {
    window.location.hash = "admin";
  });

/* ホーム画面に戻る */
document.getElementById("adminDashboardBackToHome")
  .addEventListener("click", () => {
    window.location.hash = "home";
  });
/* アクセス解析の更新ボタン */
document.getElementById("adminAnalyticsRefresh")
  .addEventListener("click", loadAdminAnalytics);

/* 画面切り替え・ログイン後の表示更新 */
window.addEventListener(
  "hashchange",
  syncAdminDashboardButton
);

adminDashboardInitialization
  .then(syncAdminDashboardButton)
  .catch(error => {
    console.error("Admin button error:", error);
  });
/* 国を変更した際に都市名をリセット */
document.getElementById("jobsCountry").addEventListener("change", () => {
  document.getElementById("jobsCity").value = "";
});

/* 仕事探しの対象国・都市の入力欄を開く */
document.getElementById("jobsChangeLocation").addEventListener("click", () => {
  document.getElementById("jobsLocationForm").hidden = false;
  document.getElementById("jobsChangeLocation").hidden = true;
});

/* 仕事探しの対象国・都市を変更 */
document.getElementById("jobsApplyLocation").addEventListener("click", () => {
  const country = document.getElementById("jobsCountry").value;
    const city = normalizeSototubuCity(
    country,
    document.getElementById("jobsCity").value
  );

  if (!country) {
    alert("国を選択してください。");
    return;
  }

  document.getElementById("jobsLocation").textContent =
    [country, city].filter(Boolean).join("・");

  document.getElementById("jobsLocationForm").hidden = true;
  document.getElementById("jobsChangeLocation").hidden = false;

  updateJobsGuide(country);
   loadJobListings();
 });
/* 部屋探し：国を変更した際に都市名をリセット */
document.getElementById("housingCountry").addEventListener("change", () => {
  document.getElementById("housingCity").value = "";
});

/* 部屋探しの対象国・都市の入力欄を開く */
document.getElementById("housingChangeLocation").addEventListener("click", () => {
  document.getElementById("housingLocationForm").hidden = false;
  document.getElementById("housingChangeLocation").hidden = true;
});

/* 部屋探しの対象国・都市を変更 */
document.getElementById("housingApplyLocation").addEventListener("click", () => {
  const country = document.getElementById("housingCountry").value;
    const city = normalizeSototubuCity(
    country,
    document.getElementById("housingCity").value
  );

  if (!country) {
    alert("国を選択してください。");
    return;
  }

  document.getElementById("housingLocation").textContent =
    [country, city].filter(Boolean).join("・");

  document.getElementById("housingLocationForm").hidden = true;
document.getElementById("housingChangeLocation").hidden = false;

loadHousingListings();
});
/* 売買：国を変更した際に都市名をリセット */
document.getElementById("marketCountry").addEventListener("change", () => {
  document.getElementById("marketCity").value = "";
});
/* イベント：国変更時に都市名をリセット */
document.getElementById("eventCountry").addEventListener("change", () => {
  document.getElementById("eventCity").value = "";
  document.getElementById("eventPostSection").hidden = true;
  document.getElementById("eventListings").replaceChildren();
});
/* イベント：表示先の変更フォームを開く */
document.getElementById("eventChangeLocation").addEventListener("click", () => {
  if (isEventSubmitting) return;

  document.getElementById("eventLocationForm").hidden = false;
  document.getElementById("eventChangeLocation").hidden = true;
  document.getElementById("eventPostSection").hidden = true;
  document.getElementById("eventPostToggle").hidden = true;
});

/* イベント：対象国・都市の表示 */
document.getElementById("eventLocationApply").addEventListener("click", () => {
  const country = document.getElementById("eventCountry").value;
    const city = normalizeSototubuCity(
    country,
    document.getElementById("eventCity").value
  );

  if (!country) {
    alert("国を選択してください。");
    return;
  }

  document.getElementById("eventLocation").textContent =
    [country, city].filter(Boolean).join("・");

  document.getElementById("eventLocationForm").hidden = true;
  document.getElementById("eventChangeLocation").hidden = false;
  document.getElementById("eventPostSection").hidden = true;
  document.getElementById("eventPostToggle").hidden = false;

  loadEventListings();
});
/* イベント：投稿フォームの開閉 */
document.getElementById("eventPostToggle").addEventListener("click", () => {
  if (!currentUser) {
    alert("イベントを投稿するにはログインしてください。");
    return;
  }

  const country = document.getElementById("eventCountry").value;

  if (!country) {
    alert("国を選択してください。");
    return;
  }

  const section = document.getElementById("eventPostSection");
  section.hidden = !section.hidden;
});

/* イベント：投稿のキャンセル */
document.getElementById("eventPostCancel").addEventListener("click", () => {
  document.getElementById("eventPostForm").reset();
  document.getElementById("eventPostSection").hidden = true;
});
/* イベント：投稿・保存 */
let isEventSubmitting = false;

document.getElementById("eventPostForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  if (isEventSubmitting) return;

  if (!db || !currentUser) {
    alert("ログインしてください。");
    return;
  }

  const expectedUserId = currentUser.id;
  const form = document.getElementById("eventPostForm");
  const submitButton = document.getElementById("eventSubmit");

  const eventData = {
    title: document.getElementById("eventTitle").value.trim(),
    content: document.getElementById("eventContent").value.trim(),
    country: document.getElementById("eventCountry").value,
        city: normalizeSototubuCity(
      document.getElementById("eventCountry").value,
      document.getElementById("eventCity").value
    ),
    event_date: document.getElementById("eventDate").value || null
  };

  if (!eventData.country) {
    alert("国を選択してください。");
    return;
  }

  if (!eventData.title || eventData.title.length > 60) {
    alert("タイトルは1文字以上60文字以内で入力してください。");
    return;
  }

  if (!eventData.content || eventData.content.length > 2000) {
    alert("本文は1文字以上2000文字以内で入力してください。");
    return;
  }

  if (eventData.city.length > 100) {
    alert("都市名は100文字以内で入力してください。");
    return;
  }

  isEventSubmitting = true;

  const controls = [
    ...form.querySelectorAll("input, textarea, button"),
    document.getElementById("eventCountry"),
    document.getElementById("eventCity"),
    document.getElementById("eventLocationApply"),
    document.getElementById("eventPostToggle")
  ];

  const previousStates = controls.map(control => control.disabled);

  controls.forEach(control => {
    control.disabled = true;
  });

  submitButton.textContent = "投稿中...";

  try {
    const { data: { user }, error: authError } =
      await db.auth.getUser();

    if (authError || !user || user.id !== expectedUserId ||
        currentUser?.id !== expectedUserId) {
      throw new Error("ログイン情報を確認できませんでした。");
    }

    const { error } = await db
      .from("event_listings")
      .insert(eventData);

    if (error) throw error;

    form.reset();
    document.getElementById("eventPostSection").hidden = true;

    alert("イベントを投稿しました。");

    await loadEventListings();

  } catch (error) {
    console.error(error);

    if (error.message === "Daily event post limit reached") {
      alert("イベントの投稿は24時間に3件までです。時間をおいて再度お試しください。");
    } else {
      alert("イベントの投稿に失敗しました。");
    }

  } finally {
    isEventSubmitting = false;
    submitButton.textContent = "投稿する";

    controls.forEach((control, index) => {
      control.disabled = previousStates[index];
    });
  }
});
/* 売買の対象国・都市の入力欄を開く */
document.getElementById("marketChangeLocation").addEventListener("click", () => {
  document.getElementById("marketLocationForm").hidden = false;
  document.getElementById("marketChangeLocation").hidden = true;
});

/* 売買の対象国・都市を変更 */
document.getElementById("marketApplyLocation").addEventListener("click", () => {
  const country = document.getElementById("marketCountry").value;
    const city = normalizeSototubuCity(
    country,
    document.getElementById("marketCity").value
  );

  if (!country) {
    alert("国を選択してください。");
    return;
  }

  document.getElementById("marketLocation").textContent =
    [country, city].filter(Boolean).join("・");

  document.getElementById("marketLocationForm").hidden = true;
  document.getElementById("marketChangeLocation").hidden = false;
});
/* 売買：商品投稿ボタンの表示 */
document.getElementById("marketApplyLocation").addEventListener("click", () => {
  const country = document.getElementById("marketCountry").value;
    const city = normalizeSototubuCity(
    country,
    document.getElementById("marketCity").value
  );

  if (!country) return;

  document.getElementById("marketListingToggleButton").hidden = false;
  document.getElementById("marketPostSection").hidden = true;
  document.getElementById("marketListingToggleButton").textContent =
    "＋ 商品を投稿する";
    loadMarketListings();
});

/* 売買：商品投稿フォームの開閉 */
document.getElementById("marketListingToggleButton").addEventListener("click", () => {
  if (!currentUser) {
    alert("商品を投稿するにはログインしてください。");
    return;
  }

  const country = document.getElementById("marketCountry").value;
    const city = normalizeSototubuCity(
    country,
    document.getElementById("marketCity").value
  );
  const section = document.getElementById("marketPostSection");
  const button = document.getElementById("marketListingToggleButton");

  if (!section.hidden) {
    section.hidden = true;
    button.textContent = "＋ 商品を投稿する";
    return;
  }

    if (!country ||
      !document.getElementById("marketLocationForm").hidden) {
    alert("投稿する国を指定し、表示するボタンを押してください。");
    return;
  }

  document.getElementById("marketPostLocation").textContent =
    [country, city].filter(Boolean).join("・");

  section.hidden = false;
  button.textContent = "投稿フォームを閉じる";

  section.scrollIntoView({ behavior: "smooth" });
});

/* 売買：表示先変更時に投稿データを初期化 */
document.getElementById("marketChangeLocation").addEventListener("click", () => {
  if (isMarketImageCompressing) {
    document.getElementById("marketLocationForm").hidden = true;
    document.getElementById("marketChangeLocation").hidden = false;

    alert("写真の圧縮が終わるまでお待ちください。");
    return;
  }

  resetMarketPostForm();

  document.getElementById("marketListingToggleButton").hidden = true;
});

/* 売買：商品チャットルームの画面切り替え */
let currentMarketRoomListing = null;
let marketRoomGeneration = 0;
/* 売買：リアルタイム通信の管理 */
let marketRoomChannel = null;

function stopMarketRoomRealtime() {
  if (marketRoomChannel) {
    const channel = marketRoomChannel;
    marketRoomChannel = null;
    db.removeChannel(channel);
  }
}
function openMarketRoom(listing, imageUrl) {
  if (!currentUser || !listing || !listing.id) {
    return;
  }

  marketRoomGeneration++;
    stopMarketRoomRealtime();
  currentMarketRoomListing = listing;

  const room = document.getElementById("marketRoomSection");
  const messages = document.getElementById("marketRoomMessages");
  const input = document.getElementById("marketRoomMessageInput");
  const sendButton = document.getElementById("sendMarketRoomMessage");

  messages.replaceChildren();
  input.value = "";
  input.disabled = true;
  sendButton.disabled = true;

  document.getElementById("marketRoomOriginalListing").textContent =
    listing.title;
  /* 売買チャット：元の商品情報 */
const originalListing = document.createElement("div");
originalListing.className = "chatMessage";
originalListing.style.flexShrink = "0";

const listingLabel = document.createElement("div");
listingLabel.className = "chatName";
listingLabel.textContent = "商品情報";

const listingTitle = document.createElement("strong");
listingTitle.textContent = listing.title;

const listingPrice = document.createElement("p");
listingPrice.textContent = "値段：" + listing.price;
listingPrice.style.fontWeight = "bold";

const listingDescription = document.createElement("div");
listingDescription.textContent = listing.description;

const listingStatus = document.createElement("p");
listingStatus.textContent =
  listing.status === "available" ? "販売中" : "売却済み";

listingStatus.style.color =
  listing.status === "available" ? "#15803d" : "#64748b";

originalListing.append(
  listingLabel,
  listingTitle,
  listingPrice,
  listingDescription,
  listingStatus
);
/* 売買チャット：商品写真の表示 */
if (imageUrl) {
  const listingImage = document.createElement("img");

  listingImage.src = imageUrl;
  listingImage.alt = "商品写真";
  listingImage.decoding = "async";
  listingImage.style.display = "block";
  listingImage.style.width = "180px";
  listingImage.style.maxWidth = "100%";
  listingImage.style.height = "auto";
  listingImage.style.borderRadius = "8px";
  listingImage.style.marginTop = "10px";

  originalListing.insertBefore(
    listingImage,
    listingPrice
  );
}
messages.appendChild(originalListing);
  document.querySelector(".mainLayout").hidden = true;

  room.hidden = false;
   /* 売買チャット：既存コメントを読み込む */
  const generation = marketRoomGeneration;
  const expectedUserId = currentUser.id;
    /* 売買チャット：管理者権限の確認 */
  const marketRoomAdminCheck = checkIsAdmin()
    .catch(error => {
      console.error(error);
      return false;
    });
  const isCurrentMarketRoom = () =>
    marketRoomGeneration === generation &&
    currentMarketRoomListing?.id === listing.id &&
    currentUser?.id === expectedUserId &&
    !room.hidden;
       /* 売買チャット：読み込み番号の管理 */
  let marketMessageLoadId = 0;
  async function loadMarketRoomMessages() {
        if (!isCurrentMarketRoom()) return;
        const loadId = ++marketMessageLoadId;

    const isLatestMarketMessageLoad = () =>
      isCurrentMarketRoom() &&
      loadId === marketMessageLoadId;
    messages.replaceChildren(originalListing);
    const loading = document.createElement("p");
    loading.textContent = "メッセージを読み込み中...";
    loading.style.flexShrink = "0";
    messages.appendChild(loading);

    try {
      const { data, error } = await db
        .from("marketplace_comments")
        .select("id,listing_id,user_id,content,created_at,updated_at,parent_comment_id")
        .eq("listing_id", listing.id)
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(30);

      if (!isLatestMarketMessageLoad()) return;
      if (error) throw error;

      if (!data || data.length === 0) {
        loading.textContent = "まだメッセージはありません。";
        return;
      }

      const userIds = [...new Set(
        data.map(comment => comment.user_id)
      )];

      const { data: profiles, error: profileError } = await db
        .from("profiles")
        .select("user_id,name,country")
        .in("user_id", userIds);

         if (!isLatestMarketMessageLoad()) return;

      const profileMap = new Map();

      if (profileError) {
        console.error(profileError);
      } else {
        for (const profile of profiles || []) {
          profileMap.set(profile.user_id, profile);
        }
      }

      const comments = [...data].reverse();
      const commentIds = new Set(
        comments.map(comment => comment.id)
      );
      const fragment = document.createDocumentFragment();

      for (const comment of comments) {
        const bubble = document.createElement("div");
        bubble.className = "chatMessage";
        bubble.style.flexShrink = "0";

        if (comment.user_id === expectedUserId) {
          bubble.classList.add("myMessage");
        }

        const profile = profileMap.get(comment.user_id);

        const name = document.createElement("div");
        name.className = "chatName";
        name.textContent = [
          profile?.country,
          profile?.name || "ユーザー"
        ].filter(Boolean).join(" ");

        bubble.appendChild(name);

                if (comment.parent_comment_id !== null) {
          const reply = document.createElement("div");
          reply.className = "chatName";

          const parentComment = comments.find(
            item => item.id === comment.parent_comment_id
          );

          if (parentComment) {
            const parentProfile =
              profileMap.get(parentComment.user_id);

            const parentName =
              parentProfile?.name || "ユーザー";

            const parentContent =
              parentComment.content.length > 80
                ? parentComment.content.slice(0, 80) + "…"
                : parentComment.content;

            reply.textContent =
              "↳ " + parentName + "：" + parentContent;

          } else {
            reply.textContent =
              "↳ 返信（返信元は表示範囲外または削除済み）";
          }

          reply.style.borderLeft = "3px solid #94a3b8";
          reply.style.paddingLeft = "8px";
          reply.style.marginBottom = "6px";
          reply.style.overflowWrap = "anywhere";

          bubble.appendChild(reply);
        }

        const content = document.createElement("div");
        content.className = "chatContent";
        content.textContent = comment.content;

        const time = document.createElement("div");
        time.className = "chatTime";
        time.textContent = new Date(comment.created_at)
          .toLocaleString("ja-JP", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
          });

        bubble.append(content, time);
                /* 売買チャット：本人の操作メニュー */
        if (comment.user_id === expectedUserId) {
          bubble.addEventListener("click", () => {
            if (!isCurrentMarketRoom()) return;

            const existingMenu =
              bubble.querySelector(".chatActions");

            if (existingMenu) {
              existingMenu.remove();
              return;
            }

            const menu = document.createElement("div");
            menu.className = "chatActions";

            const editButton =
              document.createElement("button");

            editButton.type = "button";
            editButton.textContent = "編集";

                        editButton.addEventListener("click", async event => {
              event.stopPropagation();

              if (editButton.disabled ||
                  !isCurrentMarketRoom() ||
                  currentUser.id !== comment.user_id) {
                return;
              }

              const result = prompt(
                "メッセージを編集してください（280文字以内）",
                comment.content
              );

              if (result === null) return;

              const newContent = result.trim();

              if (!newContent || newContent.length > 280) {
                alert("メッセージは1文字以上280文字以内で入力してください。");
                return;
              }

              if (newContent === comment.content) return;

              editButton.disabled = true;

              try {
                const {
                  data: { user },
                  error: authError
                } = await db.auth.getUser();

                if (!isCurrentMarketRoom()) return;

                if (authError ||
                    !user ||
                    user.id !== comment.user_id) {
                  throw new Error("ログイン情報を確認できませんでした。");
                }

                const { error } = await db
                  .from("marketplace_comments")
                  .update({ content: newContent })
                  .eq("id", comment.id)
                  .eq("listing_id", listing.id)
                  .eq("user_id", user.id)
                  .eq("updated_at", comment.updated_at)
                  .select("id")
                  .single();

                if (error) throw error;

                if (isCurrentMarketRoom()) {
                  await loadMarketRoomMessages();
                }

              } catch (error) {
                console.error(error);

                if (isCurrentMarketRoom()) {
                  alert("編集結果を確認できませんでした。最新のメッセージを確認してください。");

                  await loadMarketRoomMessages();
                }

              } finally {
                editButton.disabled = false;
              }
            });

            menu.appendChild(editButton);
                        /* 売買チャット：メッセージ削除 */
            const deleteButton =
              document.createElement("button");

            deleteButton.type = "button";
            deleteButton.textContent = "削除";
            deleteButton.style.color = "#dc2626";

            deleteButton.addEventListener("click", async event => {
              event.stopPropagation();

              if (deleteButton.disabled ||
                  editButton.disabled ||
                  !isCurrentMarketRoom() ||
                  currentUser.id !== comment.user_id) {
                return;
              }

              if (!confirm("このメッセージを削除しますか？")) {
                return;
              }

              deleteButton.disabled = true;
              editButton.disabled = true;

              try {
                const {
                  data: { user },
                  error: authError
                } = await db.auth.getUser();

                if (!isCurrentMarketRoom()) return;

                if (authError ||
                    !user ||
                    user.id !== comment.user_id) {
                  throw new Error("ログイン情報を確認できませんでした。");
                }

                const { error } = await db
                  .from("marketplace_comments")
                  .delete()
                  .eq("id", comment.id)
                  .eq("listing_id", listing.id)
                  .eq("user_id", user.id)
                  .eq("updated_at", comment.updated_at)
                  .select("id")
                  .single();

                if (error) throw error;

                if (isCurrentMarketRoom()) {
                  await loadMarketRoomMessages();
                }

              } catch (error) {
                console.error(error);

                if (isCurrentMarketRoom()) {
                  alert("削除結果を確認できませんでした。最新のメッセージを確認してください。");

                  await loadMarketRoomMessages();
                }

              } finally {
                deleteButton.disabled = false;
                editButton.disabled = false;
              }
            });

            menu.appendChild(deleteButton);
            bubble.appendChild(menu);
          });
        }
                 /* 売買チャット：返信・通報ボタン */
        bubble.addEventListener("click", () => {
          if (!isCurrentMarketRoom()) {
            return;
          }

          let replyMenu =
            bubble.querySelector(".chatActions");

          if (!replyMenu) {
            if (comment.user_id === expectedUserId) {
              return;
            }

            replyMenu = document.createElement("div");
            replyMenu.className = "chatActions";
            bubble.appendChild(replyMenu);

          } else if (
            replyMenu.querySelector(".marketReplyButton") ||
            replyMenu.querySelector(".marketReportButton")
          ) {
            replyMenu.remove();
            return;
          }

          if (comment.user_id !== expectedUserId) {
            const reportButton =
              document.createElement("button");

            reportButton.type = "button";
            reportButton.className = "marketReportButton";
            reportButton.textContent = "通報";
            reportButton.style.color = "#dc2626";

            reportButton.addEventListener("click", async event => {
              event.stopPropagation();

              if (!isCurrentMarketRoom() ||
                  currentUser.id === comment.user_id ||
                  reportButton.disabled) {
                return;
              }

              reportButton.disabled = true;

              try {
                await reportContent(
                  "marketplace_comments",
                  comment.id
                );
              } finally {
                reportButton.disabled = false;
              }
            });

            replyMenu.appendChild(reportButton);
                        /* 売買チャット：管理者専用削除 */
            marketRoomAdminCheck.then(canModerate => {
              if (!canModerate ||
                  !isCurrentMarketRoom() ||
                  !replyMenu.isConnected ||
                  comment.user_id === expectedUserId) {
                return;
              }

              const adminDeleteButton =
                document.createElement("button");

              adminDeleteButton.type = "button";
              adminDeleteButton.textContent = "管理者削除";
              adminDeleteButton.style.color = "#b91c1c";

              adminDeleteButton.addEventListener("click", async event => {
                event.stopPropagation();

                if (adminDeleteButton.disabled ||
                    !isCurrentMarketRoom()) {
                  return;
                }

                if (!confirm("管理者権限でこのメッセージを削除しますか？")) {
                  return;
                }

                adminDeleteButton.disabled = true;

                try {
                  const {
                    data: { user },
                    error: authError
                  } = await db.auth.getUser();

                  if (authError ||
                      !user ||
                      user.id !== expectedUserId ||
                      !(await checkIsAdmin()) ||
                      !isCurrentMarketRoom()) {
                    throw new Error("管理者権限を確認できませんでした。");
                  }

                  const { error } = await db
                    .from("marketplace_comments")
                    .delete()
                    .eq("id", comment.id)
                    .eq("listing_id", listing.id)
                    .eq("updated_at", comment.updated_at)
                    .select("id")
                    .single();

                  if (error) throw error;

                  if (isCurrentMarketRoom()) {
                    await loadMarketRoomMessages();
                  }

                } catch (error) {
                  console.error(error);

                  if (isCurrentMarketRoom()) {
                    alert("管理者削除の結果を確認できませんでした。");

                    await loadMarketRoomMessages();
                  }

                } finally {
                  adminDeleteButton.disabled = false;
                }
              });

              replyMenu.appendChild(adminDeleteButton);
            });
          }

                    if (
            listing.status !== "available" ||
            comment.parent_comment_id !== null
          ) {
            return;
          }
          const replyButton =
            document.createElement("button");

          replyButton.type = "button";
          replyButton.className = "marketReplyButton";
          replyButton.textContent = "返信";

                   replyButton.addEventListener("click", async event => {
            event.stopPropagation();

            if (replyButton.disabled ||
                isMarketRoomSending ||
                !isCurrentMarketRoom() ||
                listing.status !== "available") {
              return;
            }

            const result = prompt(
              "返信を入力してください（280文字以内）"
            );

            if (result === null) return;

            const content = result.trim();

            if (!content || content.length > 280) {
              alert("返信は1文字以上280文字以内で入力してください。");
              return;
            }

            replyButton.disabled = true;
            isMarketRoomSending = true;
            updateMarketRoomSendButton();

            try {
              const {
                data: { user },
                error: authError
              } = await db.auth.getUser();

              if (!isCurrentMarketRoom()) return;

              if (authError ||
                  !user ||
                  user.id !== expectedUserId) {
                throw new Error("ログイン情報を確認できませんでした。");
              }

              const { error } = await db
                .from("marketplace_comments")
                .insert({
                  listing_id: listing.id,
                  parent_comment_id: comment.id,
                  content: content
                });

              if (error) throw error;

              if (isCurrentMarketRoom()) {
                await loadMarketRoomMessages();

                if (isCurrentMarketRoom()) {
                  messages.scrollTop = messages.scrollHeight;
                }
              }

            } catch (error) {
              console.error(error);

              if (isCurrentMarketRoom()) {
                            alert(
                  getMarketRoomRateLimitMessage(error) ||
                  "返信の送信結果を確認できませんでした。再送信する前にメッセージを確認してください。"
                );

                await loadMarketRoomMessages();
              }

            } finally {
              replyButton.disabled = false;
              isMarketRoomSending = false;

              if (isCurrentMarketRoom()) {
                updateMarketRoomSendButton();
              }
            }
          });
          replyMenu.prepend(replyButton);
        });
        fragment.appendChild(bubble);
      }

      if (data.length === 30) {
        loading.textContent = "最新30件を表示しています。";
      } else {
        loading.remove();
      }

      messages.appendChild(fragment);

    } catch (error) {
      console.error(error);

        if (isLatestMarketMessageLoad()) {
        loading.textContent = "メッセージの取得に失敗しました。";
      }
    }
  }
    /* 売買チャット：連続投稿制限の警告 */
  function getMarketRoomRateLimitMessage(error) {
    if (error?.code !== "P0001") {
      return null;
    }

    switch (error.message) {
      case "Message cooldown: 2 seconds":
        return "投稿間隔は2秒以上空けてください。";

      case "Minute message limit reached":
        return "1分間の投稿上限（10件）に達しました。しばらく待ってから投稿してください。";

      case "Hourly message limit reached":
        return "1時間の投稿上限（100件）に達しました。時間を空けてから投稿してください。";

      default:
        return null;
    }
  }
  /* 売買チャット：メッセージ送信 */
  let isMarketRoomSending = false;

  input.maxLength = 280;

  function updateMarketRoomSendButton() {
    input.disabled =
      isMarketRoomSending ||
      !isCurrentMarketRoom() ||
      listing.status !== "available";

    sendButton.disabled =
      input.disabled ||
      !input.value.trim() ||
      input.value.length > 280;
  }

  input.oninput = updateMarketRoomSendButton;

  sendButton.onclick = async (event) => {
    event.preventDefault();

    if (
      isMarketRoomSending ||
      !isCurrentMarketRoom() ||
      listing.status !== "available"
    ) {
      return;
    }

    const content = input.value.trim();

    if (!content || content.length > 280) {
      return;
    }

    isMarketRoomSending = true;
    updateMarketRoomSendButton();

    sendButton.textContent = "送信中...";

    try {
      const {
        data: { user },
        error: authError
      } = await db.auth.getUser();

      if (!isCurrentMarketRoom()) return;

      if (
        authError ||
        !user ||
        user.id !== expectedUserId
      ) {
        throw new Error(
          "ログイン情報を確認できませんでした。"
        );
      }

      const { error } = await db
        .from("marketplace_comments")
        .insert({
          listing_id: listing.id,
          content: content
        });

      if (error) throw error;

      if (!isCurrentMarketRoom()) return;

      input.value = "";

      messages.replaceChildren(originalListing);

      await loadMarketRoomMessages();

      if (isCurrentMarketRoom()) {
        messages.scrollTop = messages.scrollHeight;
      }

    } catch (error) {
      console.error(error);

      if (isCurrentMarketRoom()) {
               alert(
          getMarketRoomRateLimitMessage(error) ||
          "送信結果を確認できませんでした。再送信する前にメッセージを確認してください。"
        );
        messages.replaceChildren(originalListing);

        await loadMarketRoomMessages();
      }

    } finally {
      isMarketRoomSending = false;

      if (isCurrentMarketRoom()) {
        sendButton.textContent = "送信";
        updateMarketRoomSendButton();
      }
    }
  };

  sendButton.textContent = "送信";
  updateMarketRoomSendButton();

    /* 売買チャット：リアルタイム受信 */
  const refreshMarketRoomMessages = async () => {
    if (!isCurrentMarketRoom()) return;

    await loadMarketRoomMessages();

    if (isCurrentMarketRoom()) {
      messages.scrollTop = messages.scrollHeight;
    }
  };

  marketRoomChannel = db
    .channel(
      "market-room-" + listing.id + "-" + crypto.randomUUID()
    )
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "marketplace_comments",
        filter: "listing_id=eq." + listing.id
      },
      refreshMarketRoomMessages
    )
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "marketplace_comments",
        filter: "listing_id=eq." + listing.id
      },
      refreshMarketRoomMessages
    )
        .on(
      "postgres_changes",
      {
        event: "DELETE",
        schema: "public",
        table: "marketplace_comments"
      },
      refreshMarketRoomMessages
    )
    .subscribe((status) => {
      if (status === "SUBSCRIBED") {
        refreshMarketRoomMessages();
      }
    });
  return loadMarketRoomMessages();
}

function closeMarketRoom() {
  marketRoomGeneration++;
  currentMarketRoomListing = null;
    stopMarketRoomRealtime();
  document.getElementById("marketRoomSection").hidden = true;

  document.getElementById("marketRoomMessages").replaceChildren();

  document.getElementById("marketRoomMessageInput").value = "";

  document.getElementById("sendMarketRoomMessage").disabled = true;

  document.querySelector(".mainLayout").hidden = false;
}

document.getElementById("backToMarketListings")
  .addEventListener("click", closeMarketRoom);

window.addEventListener("hashchange", () => {
  if (currentMarketRoomListing !== null) {
    closeMarketRoom();
  }
});
/* 売買：商品一覧の取得・表示 */
/* イベント：一覧の取得 */
let eventLoadRequestId = 0;

const EVENT_PAGE_SIZE = 30;

async function loadEventListings(cursor = null) {
  const requestId = ++eventLoadRequestId;
  const container = document.getElementById("eventListings");
  const country = document.getElementById("eventCountry").value;
    const city = normalizeSototubuCity(
    country,
    document.getElementById("eventCity").value
  );
    const userId = currentUser?.id;

  if (!cursor) {
    container.replaceChildren();
  }

  if (!db) {
    container.textContent = "接続できませんでした。";
    return;
  }

  if (!country) {
    container.textContent = "国を選択してください。";
    return;
  }

    if (!cursor) {
    container.textContent = "イベント情報を読み込み中...";
  }

  const isCurrentRequest = () =>
    requestId === eventLoadRequestId &&
    userId === currentUser?.id &&
    country === document.getElementById("eventCountry").value &&
        city === normalizeSototubuCity(
      country,
      document.getElementById("eventCity").value
    );

  try {
    let query = db
      .from("event_listings")
      .select("id,user_id,title,content,country,city,event_date,created_at")
      .eq("country", country)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(EVENT_PAGE_SIZE);

    if (cursor) {
      query = query.or(
        `created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id})`
      );
    }

    if (city) {
      query = query.eq("city", city);
    }

    const { data, error } = await query;

    if (!isCurrentRequest()) return;

    if (error) throw error;

    if (!cursor) {
      container.replaceChildren();
    } else {
      container.querySelector(".eventLoadMoreButton")?.remove();
    }

    if (!data || data.length === 0) {
      if (!cursor) {
        container.textContent = "まだイベント情報がありません。";
      }

      return;
    }
        /* イベント：管理者権限の一括確認 */
    const canModerateEventListings = await checkIsAdmin();

    if (!isCurrentRequest()) return;
    for (const item of data) {
      const card = document.createElement("div");
      card.className = "post";

      const title = document.createElement("h3");
      title.textContent = item.title;

      card.appendChild(title);
            /* イベント：開催日の表示 */
      if (item.event_date) {
        const eventDate = document.createElement("p");
        eventDate.textContent =
          "開催日：" + item.event_date.replace(/-/g, "/");

        card.appendChild(eventDate);
      }

      /* イベント：投稿日時の表示 */
      const postedAt = document.createElement("p");
      postedAt.style.fontSize = "12px";
      postedAt.style.color = "#666";

      postedAt.textContent =
        "投稿日：" + new Date(item.created_at).toLocaleString("ja-JP", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        });

      card.appendChild(postedAt);
            /* イベント：本文の折り畳み表示 */
      const details = document.createElement("details");

      const summary = document.createElement("summary");
      summary.textContent = "詳細を見る";
      summary.style.cursor = "pointer";

      details.appendChild(summary);

      const body = document.createElement("div");
      body.style.whiteSpace = "pre-wrap";
      body.style.overflowWrap = "anywhere";
      body.style.marginTop = "10px";

      /* イベント：URLの安全なリンク化 */
      const content = String(item.content || "");
      const urlPattern = /https?:\/\/[^\s<>"']+/gi;

      let lastIndex = 0;

      for (const match of content.matchAll(urlPattern)) {
        body.appendChild(document.createTextNode(
          content.slice(lastIndex, match.index)
        ));

        const url = match[0];

        try {
          const parsedUrl = new URL(url);

          if (
            parsedUrl.protocol === "https:" ||
            parsedUrl.protocol === "http:"
          ) {
            const link = document.createElement("a");

            link.href = parsedUrl.href;
            link.textContent = url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            body.appendChild(link);
          } else {
            body.appendChild(document.createTextNode(url));
          }
        } catch (error) {
          body.appendChild(document.createTextNode(url));
        }

        lastIndex = match.index + url.length;
      }

      body.appendChild(document.createTextNode(
        content.slice(lastIndex)
      ));

      details.appendChild(body);

      details.addEventListener("toggle", () => {
        summary.textContent = details.open
          ? "詳細を閉じる"
          : "詳細を見る";
      });

      card.appendChild(details);
            /* イベント：投稿者本人による削除 */
      if (item.user_id === currentUser?.id) {
                /* イベント：編集フォーム */
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "編集";
        editButton.style.marginTop = "10px";

        const editForm = document.createElement("form");
        editForm.hidden = true;
        editForm.style.marginTop = "10px";

        const editTitleLabel = document.createElement("label");
        editTitleLabel.textContent = "タイトル";

        const editTitle = document.createElement("input");
        editTitle.type = "text";
        editTitle.maxLength = 60;
        editTitle.required = true;

        editTitleLabel.appendChild(editTitle);

        const editDateLabel = document.createElement("label");
        editDateLabel.textContent = "開催日（任意）";

        const editDate = document.createElement("input");
        editDate.type = "date";

        editDateLabel.appendChild(editDate);

        const editContentLabel = document.createElement("label");
        editContentLabel.textContent = "本文";

        const editContent = document.createElement("textarea");
        editContent.rows = 6;
        editContent.maxLength = 2000;
        editContent.required = true;

        editContentLabel.appendChild(editContent);

        const editSaveButton = document.createElement("button");
        editSaveButton.type = "submit";
        editSaveButton.textContent = "保存する";
        editSaveButton.disabled = true;

        const editCancelButton = document.createElement("button");
        editCancelButton.type = "button";
        editCancelButton.textContent = "キャンセル";

        editForm.append(
          editTitleLabel,
          editDateLabel,
          editContentLabel,
          editSaveButton,
          editCancelButton
        );

        editButton.addEventListener("click", () => {
          if (currentUser?.id !== item.user_id) return;

          editTitle.value = item.title;
          editDate.value = item.event_date || "";
          editContent.value = item.content;

          editForm.hidden = false;
          editButton.hidden = true;
          deleteButton.hidden = true;
          body.hidden = true;
        });

        editCancelButton.addEventListener("click", () => {
          editForm.hidden = true;
          editButton.hidden = false;
          deleteButton.hidden = false;
          body.hidden = false;
        });

                /* イベント：編集内容の保存 */
        editSaveButton.disabled = false;

        editForm.addEventListener("submit", async (event) => {
          event.preventDefault();

          if (editSaveButton.disabled) return;

          if (!currentUser || currentUser.id !== item.user_id) {
            alert("自分の投稿のみ編集できます。");
            return;
          }

          const expectedUserId = currentUser.id;

          const updatedData = {
            title: editTitle.value.trim(),
            content: editContent.value.trim(),
            event_date: editDate.value || null
          };

          if (!updatedData.title || updatedData.title.length > 60) {
            alert("タイトルは1文字以上60文字以内で入力してください。");
            return;
          }

          if (!updatedData.content || updatedData.content.length > 2000) {
            alert("本文は1文字以上2000文字以内で入力してください。");
            return;
          }

          const controls = [
            editTitle,
            editDate,
            editContent,
            editSaveButton,
            editCancelButton
          ];

          controls.forEach(control => {
            control.disabled = true;
          });

          editSaveButton.textContent = "保存中...";

          try {
            const { data: { user }, error: authError } =
              await db.auth.getUser();

            if (authError || !user || user.id !== expectedUserId ||
                currentUser?.id !== expectedUserId) {
              throw new Error("ログイン情報を確認できませんでした。");
            }

            const { data, error } = await db
              .from("event_listings")
              .update(updatedData)
              .eq("id", item.id)
              .eq("user_id", expectedUserId)
              .select("id");

            if (error) throw error;

            if (!data || data.length !== 1) {
              throw new Error("編集対象を確認できませんでした。");
            }

            alert("イベントを更新しました。");

            await loadEventListings();

          } catch (error) {
            console.error(error);
            alert("イベントの更新に失敗しました。");

          } finally {
            controls.forEach(control => {
              control.disabled = false;
            });

            editSaveButton.textContent = "保存する";
          }
        });

        details.appendChild(editButton);
        details.appendChild(editForm);
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.textContent = "削除";
        deleteButton.style.marginTop = "10px";

        deleteButton.addEventListener("click", async () => {
          if (deleteButton.disabled) return;

          if (!currentUser || currentUser.id !== item.user_id) {
            alert("自分の投稿のみ削除できます。");
            return;
          }

          if (!confirm("このイベントを削除しますか？")) {
            return;
          }

          deleteButton.disabled = true;
          deleteButton.textContent = "削除中...";

          try {
            const { data, error } = await db
              .from("event_listings")
              .delete()
              .eq("id", item.id)
              .eq("user_id", currentUser.id)
              .select("id");

            if (error) throw error;

            if (!data || data.length !== 1) {
              throw new Error("削除対象を確認できませんでした。");
            }

            card.remove();

            alert("イベントを削除しました。");

            await loadEventListings();

          } catch (error) {
            console.error(error);
            alert("イベントの削除に失敗しました。");

          } finally {
            deleteButton.disabled = false;
            deleteButton.textContent = "削除";
          }
        });

                /* イベント：編集・削除ボタンの横並び */
        const actionRow = document.createElement("div");

        actionRow.style.display = "flex";
        actionRow.style.gap = "8px";
        actionRow.style.marginTop = "10px";

        editButton.style.flex = "1";
        editButton.style.width = "0";
        editButton.style.minWidth = "0";
        editButton.style.marginTop = "0";

        deleteButton.style.flex = "1";
        deleteButton.style.width = "0";
        deleteButton.style.minWidth = "0";
        deleteButton.style.marginTop = "0";

        actionRow.appendChild(editButton);
        actionRow.appendChild(deleteButton);

        details.insertBefore(actionRow, editForm);
      }
            /* イベント：通報ボタン */
      if (currentUser && currentUser.id !== item.user_id) {
        const reportButton = document.createElement("button");

        reportButton.type = "button";
        reportButton.textContent = "通報する";
        reportButton.style.marginTop = "10px";
        reportButton.style.backgroundColor = "#f3f4f6";
        reportButton.style.color = "#6b7280";
        reportButton.style.border = "1px solid #d1d5db";
        reportButton.style.fontSize = "13px";

        reportButton.addEventListener("click", async () => {
          await reportContent(
            "event_listings",
            item.id
          );
        });

        details.appendChild(reportButton);
      }
            /* イベント：管理者専用削除 */
      if (currentUser && currentUser.id !== item.user_id) {
        const adminDeleteButton = document.createElement("button");

        adminDeleteButton.type = "button";
        adminDeleteButton.textContent = "管理者削除";
        adminDeleteButton.className = "jobDeleteButton";
        adminDeleteButton.style.backgroundColor = "#fee2e2";
        adminDeleteButton.style.color = "#b91c1c";
        adminDeleteButton.style.border = "1px solid #fecaca";
        adminDeleteButton.style.width = "116px";
        adminDeleteButton.style.whiteSpace = "nowrap";
        adminDeleteButton.style.marginTop = "12px";

        adminDeleteButton.addEventListener("click", async () => {
          if (
            adminDeleteButton.disabled ||
            currentUser?.id !== userId
          ) {
            return;
          }

          if (!confirm(
            "管理者権限でこのイベントを削除しますか？\n削除後は元に戻せません。"
          )) {
            return;
          }

          adminDeleteButton.disabled = true;

          try {
            const { data: { user }, error: authError } =
              await db.auth.getUser();

            if (
              authError ||
              !user ||
              user.id !== userId ||
              !(await checkIsAdmin()) ||
              currentUser?.id !== userId
            ) {
              throw new Error("管理者権限を確認できませんでした。");
            }

            const { data, error } = await db
              .from("event_listings")
              .delete()
              .eq("id", item.id)
              .eq("user_id", item.user_id)
              .select("id");

            if (error) throw error;

            if (!data || data.length !== 1) {
              throw new Error("削除対象を確認できませんでした。");
            }

            card.remove();

            alert("管理者権限でイベントを削除しました。");

            await loadEventListings();

          } catch (error) {
            console.error(error);
            alert("管理者によるイベントの削除結果を確認できませんでした。");

          } finally {
            adminDeleteButton.disabled = false;
          }
        });

                if (canModerateEventListings) {
          card.appendChild(adminDeleteButton);
        }
      }
            container.appendChild(card);
    }

    if (data.length === EVENT_PAGE_SIZE) {
      const lastEvent = data[data.length - 1];

      const moreButton = document.createElement("button");
      moreButton.type = "button";
      moreButton.className = "eventLoadMoreButton";
      moreButton.textContent = "もっと見る（30件）";
      moreButton.style.display = "block";
      moreButton.style.margin = "16px auto";

      moreButton.addEventListener("click", async () => {
        if (moreButton.disabled) return;

        moreButton.disabled = true;

        try {
          if (!isCurrentRequest()) {
            await loadEventListings();
          } else {
            await loadEventListings(lastEvent);
          }
        } finally {
          if (moreButton.isConnected) {
            moreButton.disabled = false;
          }
        }
      });

      container.appendChild(moreButton);
    }

  } catch (error) {
    console.error(error);

    if (isCurrentRequest()) {
      if (cursor) {
        notify("イベント情報の追加読み込みに失敗しました。");
      } else {
        container.textContent =
          "イベント情報の取得に失敗しました。";
      }
    }
  }
}
let marketLoadRequestId = 0;

const MARKET_PAGE_SIZE = 10;

async function loadMarketListings(cursor = null) {
  const requestId = ++marketLoadRequestId;
  const container = document.getElementById("marketListings");
  const country = document.getElementById("marketCountry").value;
    const city = normalizeSototubuCity(
    country,
    document.getElementById("marketCity").value
  );

    const viewerId = currentUser?.id ?? null;

  if (!cursor) {
    container.replaceChildren();
  }

  if (!country) {
    container.textContent = "国を選択してください。";
    return;
  }

  if (!cursor) {
    container.textContent = "商品情報を読み込み中...";
  }
    const isCurrentRequest = () =>
    requestId === marketLoadRequestId &&
    (currentUser?.id ?? null) === viewerId &&
    country === document.getElementById("marketCountry").value &&
        city === normalizeSototubuCity(
      country,
      document.getElementById("marketCity").value
    ) &&
    document.getElementById("marketLocationForm").hidden;

  try {
        let query = db
      .from("marketplace_listings")
      .select("id,user_id,title,price,description,country,city,image_path,status,created_at")
      .eq("country", country)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(MARKET_PAGE_SIZE);

    if (cursor) {
      query = query.or(
        `created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id})`
      );
    }

    if (city) {
      query = query.eq("city", city);
    }

    const { data, error } = await query;

    if (!isCurrentRequest()) return;

    if (error) throw error;

        if (!data || data.length === 0) {
      if (cursor) {
        container.querySelector(".marketLoadMoreButton")?.remove();
      } else {
        container.textContent = "まだ商品情報がありません。";
      }

      return;
    }

    const imagePaths = [...new Set(
      data.map(item => item.image_path).filter(Boolean)
    )];

    const signedImageUrls = new Map();

    if (imagePaths.length > 0) {
      const { data: images, error: imageError } = await db.storage
        .from("marketplace-images")
        .createSignedUrls(imagePaths, 3600);

      if (imageError) {
        console.error(imageError);
      }

      for (const image of images || []) {
        if (image.path && image.signedUrl) {
          signedImageUrls.set(image.path, image.signedUrl);
        }
      }
    }

    if (!isCurrentRequest()) return;
        /* 売買：商品管理者権限の確認 */
    const marketListingAdminUserId = currentUser?.id;
    const canModerateMarketListings = await checkIsAdmin();

    if (
      !isCurrentRequest() ||
      currentUser?.id !== marketListingAdminUserId
        ) return;

    if (!cursor) {
      container.replaceChildren();
    } else {
      container.querySelector(".marketLoadMoreButton")?.remove();
    }

    for (const listing of data) {
      const card = document.createElement("div");
      card.className = "post";

      const title = document.createElement("h3");
      title.textContent = listing.title;
      card.appendChild(title);

      const imageUrl = signedImageUrls.get(listing.image_path);

      if (imageUrl) {
        const img = document.createElement("img");
        img.src = imageUrl;
        img.alt = "商品写真";
        img.loading = "lazy";
        img.decoding = "async";
        img.style.width = "180px";
        img.style.maxWidth = "100%";
        img.style.height = "auto";
        img.style.borderRadius = "8px";
                /* 商品写真の拡大表示 */
        img.style.cursor = "zoom-in";
        img.tabIndex = 0;
        img.setAttribute("role", "button");
        img.setAttribute("aria-label", "商品写真を拡大");

        const openImage = () => {
          if (document.getElementById("marketImageOverlay")) return;

          const overlay = document.createElement("div");
          overlay.id = "marketImageOverlay";

          overlay.style.cssText = `
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.9);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
          `;

          const enlargedImage = document.createElement("img");
          enlargedImage.src = imageUrl;
          enlargedImage.alt = "商品の拡大写真";
          enlargedImage.style.maxWidth = "95vw";
          enlargedImage.style.maxHeight = "90vh";
          enlargedImage.style.objectFit = "contain";

          const closeButton = document.createElement("button");
          closeButton.type = "button";
          closeButton.textContent = "閉じる ×";
          closeButton.style.cssText = `
            position: absolute;
            top: 16px;
            right: 16px;
            z-index: 1;
          `;

          const closeImage = () => {
            overlay.remove();
            document.removeEventListener("keydown", handleEscape);
            img.focus();
          };

          const handleEscape = (event) => {
            if (event.key === "Escape") closeImage();
          };

          closeButton.addEventListener("click", closeImage);

          overlay.addEventListener("click", (event) => {
            if (event.target === overlay) closeImage();
          });

          overlay.appendChild(enlargedImage);
          overlay.appendChild(closeButton);
          document.body.appendChild(overlay);
          document.addEventListener("keydown", handleEscape);
          closeButton.focus();
        };

        img.addEventListener("click", openImage);

        img.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openImage();
          }
        });
        card.appendChild(img);
      }

      const price = document.createElement("p");
      price.textContent = "値段：" + listing.price;
      price.style.fontWeight = "bold";
      card.appendChild(price);

      const status = document.createElement("p");
      status.textContent =
        listing.status === "available" ? "販売中" : "売却済み";
      status.style.color =
        listing.status === "available" ? "#15803d" : "#6b7280";
      card.appendChild(status);

      const location = document.createElement("p");
      location.textContent = listing.country + " / " + listing.city;
      card.appendChild(location);

      const description = document.createElement("p");
      description.textContent = listing.description;
      description.style.whiteSpace = "pre-wrap";
      description.style.overflowWrap = "anywhere";
      card.appendChild(description);
　　　　      /* 売買：商品詳細の折り畳み表示 */
      location.hidden = true;
      description.hidden = true;

      const detailButton = document.createElement("button");
      detailButton.type = "button";
      detailButton.textContent = "詳細を見る ▼";
      detailButton.style.width = "100%";
      detailButton.style.backgroundColor = "#f3f4f6";
      detailButton.style.color = "#374151";
      detailButton.style.marginTop = "8px";
      detailButton.setAttribute("aria-expanded", "false");

      let expanded = false;

      detailButton.addEventListener("click", () => {
        expanded = !expanded;

        location.hidden = !expanded;
        description.hidden = !expanded;

        detailButton.textContent = expanded
          ? "詳細を閉じる ▲"
          : "詳細を見る ▼";

        detailButton.setAttribute(
          "aria-expanded",
          String(expanded)
        );
      });

      card.appendChild(detailButton);
      const marketDetailActions = document.createElement("div");
      marketDetailActions.hidden = true;
      card.appendChild(marketDetailActions);

      detailButton.addEventListener("click", () => {
        marketDetailActions.hidden = !expanded;
      });
      /* 売買：商品通報ボタン */
if (currentUser && currentUser.id !== listing.user_id) {
  const reportButton = document.createElement("button");
  reportButton.type = "button";
  reportButton.textContent = "通報する";
  reportButton.style.marginTop = "10px";
  reportButton.style.backgroundColor = "#f3f4f6";
  reportButton.style.color = "#6b7280";
  reportButton.style.border = "1px solid #d1d5db";
  reportButton.style.fontSize = "13px";

  reportButton.addEventListener("click", async () => {
    await reportContent(
      "marketplace_listings",
      listing.id
    );
  });

    marketDetailActions.appendChild(reportButton);
}    
          /* 売買：チャットルームを開くボタン */
const marketRoomButton = document.createElement("button");
marketRoomButton.type = "button";
marketRoomButton.textContent = "チャットルームを開く";
marketRoomButton.style.marginTop = "10px";

marketRoomButton.addEventListener("click", () => {
  openMarketRoom(listing, imageUrl);
});

marketDetailActions.prepend(marketRoomButton);
         
        /* 売買：投稿者本人の商品編集ボタン */
      if (currentUser && listing.user_id === currentUser.id) {

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "編集";
        editButton.className = "jobEditButton";

        editButton.style.backgroundColor = "#dbeafe";
        editButton.style.color = "#1d4ed8";
        editButton.style.border = "1px solid #bfdbfe";
        editButton.style.width = "116px";
        editButton.style.marginTop = "12px";

        editButton.addEventListener("click", () => {
          if (!currentUser ||
              listing.user_id !== currentUser.id ||
              document.getElementById("marketEditSave").disabled) {
            return;
          }

          const editForm = document.getElementById("marketEditForm");
          const editSection = document.getElementById("marketEditSection");
          const editCountry = document.getElementById("marketEditCountry");

          editForm.reset();

          editCountry.replaceChildren(
            ...Array.from(
              document.getElementById("marketCountry").options,
              option => option.cloneNode(true)
            )
          );

          editForm.dataset.listingId = String(listing.id);
                    /* 売買：現在の商品写真の表示 */
          editForm.dataset.originalImagePath = listing.image_path;

          const currentImageArea =
            document.getElementById("marketEditCurrentImage");

          currentImageArea.replaceChildren();

                    resetMarketEditImage();
          
          if (imageUrl) {
            const currentImage = document.createElement("img");

            currentImage.src = imageUrl;
            currentImage.alt = "現在の商品写真";
            currentImage.style.width = "180px";
            currentImage.style.maxWidth = "100%";
            currentImage.style.height = "auto";
            currentImage.style.borderRadius = "8px";

            currentImageArea.appendChild(currentImage);
          } else {
            currentImageArea.textContent =
              "現在の写真を表示できませんでした。";
          }
          document.getElementById("marketEditTitle").value =
            listing.title;

          editCountry.value = listing.country;

          document.getElementById("marketEditCity").value =
            listing.city;
                refreshSototubuCitySelector("marketEditCity");
          document.getElementById("marketEditPrice").value =
            listing.price;

          document.getElementById("marketEditDescription").value =
            listing.description;

          editSection.hidden = false;

          editSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        });

        marketDetailActions.appendChild(editButton);
              /* 売買：売却済み・販売再開ボタン */
        const statusButton = document.createElement("button");
        statusButton.type = "button";
        statusButton.className = "jobCloseButton";

        const nextStatus =
          listing.status === "available" ? "sold" : "available";

        statusButton.textContent =
          nextStatus === "sold" ? "売却" : "販売再開";

        statusButton.style.backgroundColor = "#fef3c7";
        statusButton.style.color = "#92400e";
        statusButton.style.border = "1px solid #fde68a";
        statusButton.style.width = "116px";
        statusButton.style.marginTop = "12px";
        statusButton.style.marginLeft = "6px";

        statusButton.addEventListener("click", async () => {
          if (statusButton.disabled ||
              !currentUser ||
              listing.user_id !== currentUser.id ||
              document.getElementById("marketEditSave").disabled ||
              !document.getElementById("marketEditSection").hidden) {
            return;
          }

          const message = nextStatus === "sold"
            ? "この商品を売却済みにしますか？"
            : "この商品の販売を再開しますか？";

          if (!confirm(message)) return;

          statusButton.disabled = true;
          editButton.disabled = true;

          try {
            const {
              data: { user },
              error: authError
            } = await db.auth.getUser();

            if (authError ||
                !user ||
                user.id !== listing.user_id) {
              throw new Error("ログイン情報を確認できませんでした。");
            }

            const { error } = await db
              .from("marketplace_listings")
              .update({ status: nextStatus })
              .eq("id", listing.id)
              .eq("user_id", user.id)
              .eq("status", listing.status)
              .select("id")
              .single();

            if (error) throw error;

            alert(
              nextStatus === "sold"
                ? "売却済みに変更しました。"
                : "販売を再開しました。"
            );

            await loadMarketListings();

          } catch (error) {
            console.error(error);
            alert("販売状況の更新結果を確認できませんでした。");

            await loadMarketListings();

          } finally {
            statusButton.disabled = false;
            editButton.disabled = false;
          }
        });

        marketDetailActions.appendChild(statusButton);
              /* 売買：商品削除ボタン */
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "jobDeleteButton";
        deleteButton.textContent = "削除";

        deleteButton.style.backgroundColor = "#fee2e2";
        deleteButton.style.color = "#b91c1c";
        deleteButton.style.border = "1px solid #fecaca";
        deleteButton.style.width = "116px";
        deleteButton.style.marginTop = "12px";
        deleteButton.style.marginLeft = "6px";

        deleteButton.addEventListener("click", async () => {
          if (deleteButton.disabled ||
              statusButton.disabled ||
              !currentUser ||
              listing.user_id !== currentUser.id ||
              document.getElementById("marketEditSave").disabled ||
              !document.getElementById("marketEditSection").hidden) {
            return;
          }

          if (!confirm(
            "この商品を削除しますか？\n写真や関連するコメントも削除されます。\n削除後は元に戻せません。"
          )) {
            return;
          }

          deleteButton.disabled = true;
          editButton.disabled = true;
          statusButton.disabled = true;

          try {
            const {
              data: { user },
              error: authError
            } = await db.auth.getUser();

            if (authError ||
                !user ||
                user.id !== listing.user_id) {
              throw new Error("ログイン情報を確認できませんでした。");
            }

            const {
              data: deletedListing,
              error
            } = await db
              .from("marketplace_listings")
              .delete()
              .eq("id", listing.id)
              .eq("user_id", user.id)
              .select("id,image_path")
              .single();

            if (error) throw error;

            let imageDeleteFailed = false;

            if (deletedListing.image_path) {
              try {
                await deleteListingImage(
                  "marketplace-images",
                  deletedListing.image_path
                );
              } catch (cleanupError) {
                console.error(cleanupError);
                imageDeleteFailed = true;
              }
            }

            card.remove();

            if (imageDeleteFailed) {
              alert("商品を削除しましたが、写真の削除を確認できませんでした。");
            } else {
              alert("商品を削除しました。");
            }

            await loadMarketListings();

          } catch (error) {
            console.error(error);
            alert("商品の削除結果を確認できませんでした。");

            await loadMarketListings();

          } finally {
            deleteButton.disabled = false;
            editButton.disabled = false;
            statusButton.disabled = false;
          }
        });

           marketDetailActions.appendChild(deleteButton);
      }
            /* 売買：管理者専用商品削除機能 */
      if (
        canModerateMarketListings &&
        currentUser &&
        currentUser.id === marketListingAdminUserId &&
        listing.user_id !== currentUser.id
      ) {
        const adminDeleteButton = document.createElement("button");

        adminDeleteButton.type = "button";
        adminDeleteButton.textContent = "管理者削除";
        adminDeleteButton.className = "jobDeleteButton";
        adminDeleteButton.style.backgroundColor = "#fee2e2";
        adminDeleteButton.style.color = "#b91c1c";
        adminDeleteButton.style.border = "1px solid #fecaca";
        adminDeleteButton.style.width = "116px";
        adminDeleteButton.style.whiteSpace = "nowrap";
        adminDeleteButton.style.marginTop = "12px";

        adminDeleteButton.addEventListener("click", async () => {
          if (
            adminDeleteButton.disabled ||
            !currentUser ||
            currentUser.id !== marketListingAdminUserId
          ) {
            return;
          }

          if (!confirm(
            "管理者権限でこの商品を削除しますか？\n写真や関連するコメント・返信も削除されます。\n削除後は元に戻せません。"
          )) {
            return;
          }

          adminDeleteButton.disabled = true;

          try {
            const {
              data: { user },
              error: authError
            } = await db.auth.getUser();

            if (
              authError ||
              !user ||
              user.id !== marketListingAdminUserId ||
              !(await checkIsAdmin()) ||
              currentUser?.id !== user.id
            ) {
              throw new Error("管理者権限を確認できませんでした。");
            }

            const {
              data: deletedListing,
              error
            } = await db
              .from("marketplace_listings")
              .delete()
              .eq("id", listing.id)
              .eq("user_id", listing.user_id)
              .select("id,image_path")
              .single();

            if (error) throw error;

            let imageDeleteFailed = false;

            if (deletedListing.image_path) {
              try {
                if (
                  currentUser?.id !== user.id ||
                  !(await checkIsAdmin()) ||
                  !deletedListing.image_path.startsWith(
                    listing.user_id + "/"
                  )
                ) {
                  throw new Error("写真の削除権限を確認できませんでした。");
                }

                const {
                  data: removedImages,
                  error: imageError
                } = await db.storage
                  .from("marketplace-images")
                  .remove([deletedListing.image_path]);

                if (imageError) throw imageError;

                if (!removedImages || removedImages.length === 0) {
                  throw new Error("写真の削除を確認できませんでした。");
                }

              } catch (cleanupError) {
                console.error(cleanupError);
                imageDeleteFailed = true;
              }
            }

            card.remove();

            if (imageDeleteFailed) {
              alert("商品を削除しましたが、写真の削除を確認できませんでした。");
            } else {
              alert("管理者権限で商品を削除しました。");
            }

          } catch (error) {
            console.error(error);
            alert("管理者による商品の削除結果を確認できませんでした。");

          } finally {
            adminDeleteButton.disabled = false;
            await loadMarketListings();
          }
        });

        card.appendChild(adminDeleteButton);
      }
           container.appendChild(card);
    }

    if (data.length === MARKET_PAGE_SIZE) {
      const lastListing = data[data.length - 1];

      const moreButton = document.createElement("button");
      moreButton.type = "button";
      moreButton.className = "marketLoadMoreButton";
      moreButton.textContent = "もっと見る（10件）";
      moreButton.style.display = "block";
      moreButton.style.margin = "16px auto";

      moreButton.addEventListener("click", async () => {
        if (moreButton.disabled) return;

        moreButton.disabled = true;

        try {
          if (
            country !== document.getElementById("marketCountry").value ||
                        city !== normalizeSototubuCity(
              country,
              document.getElementById("marketCity").value
            ) ||
            (currentUser?.id ?? null) !== viewerId
          ) {
            await loadMarketListings();
          } else {
            await loadMarketListings(lastListing);
          }
        } finally {
          if (moreButton.isConnected) {
            moreButton.disabled = false;
          }
        }
      });

      container.appendChild(moreButton);
    }

  } catch (error) {
    console.error(error);

    if (isCurrentRequest()) {
      if (cursor) {
        notify("商品情報の追加読み込みに失敗しました。");
      } else {
        container.textContent = "商品情報の取得に失敗しました。";
      }
    }
  }
}
/* 売買：差し替え写真の圧縮・プレビュー */
let compressedMarketEditImage = null;

document.getElementById("marketEditImage").addEventListener("change", async (event) => {
  const input = event.target;
  const preview = document.getElementById("marketEditImagePreview");
  const saveButton = document.getElementById("marketEditSave");
  const cancelButton = document.getElementById("marketEditCancel");
  const resetButton = document.getElementById("marketEditImageReset");

  if (saveButton.disabled) return;

  compressedMarketEditImage = null;
  preview.replaceChildren();
  resetButton.hidden = true;

  const file = input.files[0];

  if (!file) return;

  if (file.size > 10 * 1024 * 1024) {
    alert("写真の容量は10MBまでです。");
    input.value = "";
    return;
  }

  input.disabled = true;
  saveButton.disabled = true;
  cancelButton.disabled = true;
  resetButton.disabled = true;

  try {
    const compressed = await compressImage(file);

    if (compressed.size > 200 * 1024) {
      throw new Error("写真の容量が上限を超えています。");
    }

    const img = document.createElement("img");
    const imageUrl = URL.createObjectURL(compressed);

    img.alt = "差し替え写真のプレビュー";
    img.style.width = "180px";
    img.style.maxWidth = "100%";
    img.style.height = "auto";
    img.style.borderRadius = "8px";
    img.style.marginTop = "10px";

    img.onload = () => URL.revokeObjectURL(imageUrl);
    img.onerror = () => URL.revokeObjectURL(imageUrl);
    img.src = imageUrl;

    preview.appendChild(img);

    const sizeInfo = document.createElement("p");
    sizeInfo.style.fontSize = "13px";

    sizeInfo.textContent =
      "圧縮前：" + Math.round(file.size / 1024) + "KB" +
      " → 圧縮後：" + Math.round(compressed.size / 1024) + "KB";

    preview.appendChild(sizeInfo);

    compressedMarketEditImage = compressed;
    resetButton.hidden = false;

  } catch (error) {
    console.error(error);

    compressedMarketEditImage = null;
    input.value = "";
    preview.replaceChildren();
    resetButton.hidden = true;

    alert("写真の圧縮に失敗しました。");

  } finally {
    input.disabled = false;
    saveButton.disabled = false;
    cancelButton.disabled = false;
    resetButton.disabled = false;
  }
});
/* 売買：差し替え写真の初期化 */
function resetMarketEditImage() {
  compressedMarketEditImage = null;

  document.getElementById("marketEditImage").value = "";

  document.getElementById("marketEditImagePreview")
    .replaceChildren();

  document.getElementById("marketEditImageReset").hidden = true;
}

/* 売買：写真変更の取り消し */
document.getElementById("marketEditImageReset").addEventListener("click", () => {
  if (document.getElementById("marketEditSave").disabled) return;

  resetMarketEditImage();
});
//* 売買：商品編集のキャンセル */
document.getElementById("marketEditCancel").addEventListener("click", () => {
  const editForm = document.getElementById("marketEditForm");

  if (document.getElementById("marketEditSave").disabled) return;

  editForm.reset();
  resetMarketEditImage();

  delete editForm.dataset.listingId;
  delete editForm.dataset.originalImagePath;

  document.getElementById("marketEditCurrentImage")
    .replaceChildren();

  document.getElementById("marketEditSection").hidden = true;
});
/* 売買：商品編集の保存 */
document.getElementById("marketEditForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const editForm = event.currentTarget;
  const saveButton = document.getElementById("marketEditSave");
  const cancelButton = document.getElementById("marketEditCancel");
  const resetButton = document.getElementById("marketEditImageReset");

  if (saveButton.disabled) return;

  const listingId = editForm.dataset.listingId;
  const originalImagePath = editForm.dataset.originalImagePath;
  const newImageFile = compressedMarketEditImage;

  if (!currentUser || !listingId || !originalImagePath) {
    alert("編集対象を確認できませんでした。");
    return;
  }

  const expectedUserId = currentUser.id;

  const marketData = {
    title: document.getElementById("marketEditTitle").value.trim(),
    country: document.getElementById("marketEditCountry").value,
        city: normalizeSototubuCity(
      document.getElementById("marketEditCountry").value,
      document.getElementById("marketEditCity").value
    ),
    price: document.getElementById("marketEditPrice").value.trim(),
    description: document.getElementById("marketEditDescription").value.trim()
  };

  if (!marketData.title ||
      !marketData.country ||
      !marketData.city ||
      !marketData.price ||
      !marketData.description) {
    alert("必須項目をすべて入力してください。");
    return;
  }

  saveButton.disabled = true;
  cancelButton.disabled = true;
  resetButton.disabled = true;
  saveButton.textContent = "保存中...";

  const fields = editForm.querySelectorAll("input, select, textarea");

  fields.forEach(field => {
    field.disabled = true;
  });

  let uploadedImagePath = null;
  let updateAttempted = false;

  try {
    const {
      data: { user },
      error: authError
    } = await db.auth.getUser();

    if (authError || !user || user.id !== expectedUserId) {
      throw new Error("ログイン情報を確認できませんでした。");
    }

    if (newImageFile) {
      uploadedImagePath = await uploadListingImage(
        "marketplace-images",
        newImageFile
      );

      if (!uploadedImagePath.startsWith(expectedUserId + "/")) {
        throw new Error("投稿者情報が変更されました。");
      }

      marketData.image_path = uploadedImagePath;
    }

    let query = db
      .from("marketplace_listings")
      .update(marketData)
      .eq("id", listingId)
      .eq("user_id", user.id);

    if (newImageFile) {
      query = query.eq("image_path", originalImagePath);
    }

    updateAttempted = true;

    const { error } = await query
      .select("id")
      .single();

    if (error) throw error;

    let imageDeleteFailed = false;

    if (uploadedImagePath) {
      try {
        await deleteListingImage(
          "marketplace-images",
          originalImagePath
        );
      } catch (cleanupError) {
        console.error(cleanupError);
        imageDeleteFailed = true;
      }
    }

    editForm.reset();
    resetMarketEditImage();

    delete editForm.dataset.listingId;
    delete editForm.dataset.originalImagePath;

    document.getElementById("marketEditCurrentImage")
      .replaceChildren();

    document.getElementById("marketEditSection").hidden = true;

    if (imageDeleteFailed) {
      alert("商品情報を更新しましたが、古い写真の削除を確認できませんでした。");
    } else {
      alert("商品情報を更新しました。");
    }

    await loadMarketListings();

  } catch (error) {
    console.error(error);

    if (uploadedImagePath && !updateAttempted) {
      try {
        await deleteListingImage(
          "marketplace-images",
          uploadedImagePath
        );
      } catch (cleanupError) {
        console.error(cleanupError);
      }
    }

    if (updateAttempted && newImageFile) {
      editForm.reset();
      resetMarketEditImage();

      delete editForm.dataset.listingId;
      delete editForm.dataset.originalImagePath;

      document.getElementById("marketEditCurrentImage")
        .replaceChildren();

      document.getElementById("marketEditSection").hidden = true;

      alert("更新結果を確認できませんでした。再編集する前に商品情報を確認してください。");

      await loadMarketListings();

    } else {
      alert("商品情報の更新結果を確認できませんでした。");
    }

  } finally {
    saveButton.disabled = false;
    cancelButton.disabled = false;
    resetButton.disabled = false;
    saveButton.textContent = "保存する";

    fields.forEach(field => {
      field.disabled = false;
    });
  }
});
/* 部屋情報の一覧取得・表示 */
const HOUSING_PAGE_SIZE = 10;
let housingListingsRequestId = 0;

async function loadHousingListings(cursor = null) {
  const requestId = ++housingListingsRequestId;
  const container = document.getElementById("housingListings");
  const country = document.getElementById("housingCountry").value;
    const city = normalizeSototubuCity(
    country,
    document.getElementById("housingCity").value
  );

    const viewerId = currentUser?.id ?? null;
　const isAdmin = viewerId ? await checkIsAdmin() : false;
  if (!cursor) {
    container.textContent = "";
  }

  if (!country) {
    container.textContent = "国を選択してください。";
    return;
  }

  if (!cursor) {
    container.textContent = "読み込み中...";
  }
      const housingSelectColumns = currentUser
    ? "id,user_id,title,country,city,area,listing_type,room_type,rent,available_from,description,contact_method,created_at,image_paths,status"
    : "id,user_id,title,country,city,area,listing_type,room_type,rent,available_from,description,created_at,image_paths,status";

    let query = db
    .from("room_listings")
    .select(housingSelectColumns)
    .eq("country", country)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(HOUSING_PAGE_SIZE);

  if (cursor) {
    query = query.or(
      `created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id})`
    );
  }

  if (currentUser) {
    query = query.or(
      `status.eq.open,user_id.eq.${currentUser.id}`
    );
  } else {
    query = query.eq("status", "open");
  }

  if (city) {
    query = query.ilike("city", city);
  }

    const { data, error } = await query;

  if (requestId !== housingListingsRequestId) return;
  if ((currentUser?.id ?? null) !== viewerId) return;

  if (error) {
    console.error(error);

    if (cursor) {
      notify("部屋情報の追加読み込みに失敗しました。");
    } else {
      container.textContent = "部屋情報の取得に失敗しました。";
    }

    return;
  }

  if (!cursor) {
    container.textContent = "";
  }

  if (!data || data.length === 0) {
    if (cursor) {
      container.querySelector(".housingLoadMoreButton")?.remove();
    } else {
      container.textContent = "現在、部屋情報はありません。";
    }

    return;
  }
    /* 写真の署名付きURLを一括取得 */
  const imagePaths = [...new Set(
    data.flatMap(listing => listing.image_paths || [])
  )];

  const signedImageUrls = new Map();

  if (imagePaths.length > 0) {
    const { data: signedImages, error: imageError } = await db
      .storage
      .from("housing-images")
      .createSignedUrls(imagePaths, 3600);

    if (imageError) {
      console.error("画像URLの取得に失敗しました。", imageError);
    } else {
      for (const image of signedImages || []) {
        if (image.path && image.signedUrl) {
          signedImageUrls.set(image.path, image.signedUrl);
        }
      }
    }
  }

    if (
    requestId !== housingListingsRequestId ||
    (currentUser?.id ?? null) !== viewerId ||
    country !== document.getElementById("housingCountry").value ||
        city !== normalizeSototubuCity(
      country,
      document.getElementById("housingCity").value
    )
  ) {
    return;
  }

  if (cursor) {
    container.querySelector(".housingLoadMoreButton")?.remove();
  }

  for (const listing of data) {
    const card = document.createElement("div");
    card.className = "post";

    const title = document.createElement("h3");
    title.textContent = listing.title;
    card.appendChild(title);
        /* 募集状態の表示 */
    const statusLabel = document.createElement("span");

    statusLabel.textContent =
      listing.status === "open" ? "募集中" : "募集終了";

    statusLabel.style.display = "inline-block";
    statusLabel.style.padding = "4px 10px";
    statusLabel.style.borderRadius = "6px";
    statusLabel.style.fontSize = "13px";
    statusLabel.style.fontWeight = "bold";

    statusLabel.style.backgroundColor =
      listing.status === "open" ? "#e8f5e9" : "#eeeeee";

    statusLabel.style.color =
      listing.status === "open" ? "#2e7d32" : "#666666";

    card.appendChild(statusLabel);  
       /* 投稿写真の表示 */
    const imageArea = document.createElement("div");

    imageArea.style.display = "flex";
    imageArea.style.flexWrap = "wrap";
    imageArea.style.gap = "8px";
    imageArea.style.margin = "12px 0";

    for (const path of listing.image_paths || []) {
      const signedUrl = signedImageUrls.get(path);

      if (!signedUrl) continue;

      const img = document.createElement("img");

      img.src = signedUrl;
      img.alt = "部屋の写真";
      img.loading = "lazy";
      img.decoding = "async";

      img.style.width = "140px";
      img.style.maxWidth = "100%";
      img.style.height = "105px";
      img.style.objectFit = "cover";
      img.style.borderRadius = "8px";
　　　　      /* 写真の拡大表示 */
      img.style.cursor = "zoom-in";
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", "部屋の写真を拡大");

      const openImage = () => {
        const overlay = document.createElement("div");

        overlay.style.cssText = `
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.9);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
        `;

        const enlargedImage = document.createElement("img");
        enlargedImage.src = signedUrl;
        enlargedImage.alt = "部屋の拡大写真";
        enlargedImage.style.maxWidth = "95vw";
        enlargedImage.style.maxHeight = "90vh";
        enlargedImage.style.objectFit = "contain";

        const closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.textContent = "閉じる ×";
        closeButton.style.cssText = `
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 1;
        `;

        const closeImage = () => {
          overlay.remove();
          document.removeEventListener("keydown", handleEscape);
          img.focus();
        };

        const handleEscape = (event) => {
          if (event.key === "Escape") closeImage();
        };

        closeButton.addEventListener("click", closeImage);

        overlay.addEventListener("click", (event) => {
          if (event.target === overlay) closeImage();
        });

        overlay.appendChild(enlargedImage);
        overlay.appendChild(closeButton);
        document.body.appendChild(overlay);
        document.addEventListener("keydown", handleEscape);
        closeButton.focus();
      };

      img.addEventListener("click", openImage);

      img.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openImage();
        }
      });
      imageArea.appendChild(img);
    }

    if (imageArea.childElementCount > 0) {
      card.appendChild(imageArea);
    }
    const details = [
      ["募集区分", listing.listing_type === "offer"
        ? "貸します" : "探しています"],
      ["国", listing.country],
      ["都市", listing.city],
      ["エリア", listing.area],
      ["部屋の種類", listing.room_type],
      ["家賃", listing.rent],
      ["入居可能日", listing.available_from],
      ["詳細情報", listing.description],
            ["連絡方法", currentUser
        ? listing.contact_method
        : "連絡先を確認するにはログインしてください。"]
    ];

    for (const [label, value] of details) {
      if (!value) continue;

      const line = document.createElement("p");
      line.textContent = label + "：" + value;
      card.appendChild(line);
    }
　　　　       /* 部屋情報の折り畳み表示 */
    const isOffer = listing.listing_type === "offer";

    const extraImages = Array.from(
      imageArea.children
    ).slice(1);

    const extraDetails = isOffer
      ? Array.from(card.querySelectorAll("p")).filter(
          line => !line.textContent.startsWith("家賃：")
        )
      : [];

    const collapsibleItems = [
      ...extraImages,
      ...extraDetails
    ];

    if (collapsibleItems.length > 0) {
      const detailButton = document.createElement("button");

      detailButton.type = "button";
      detailButton.textContent = "詳細を見る ▼";
      detailButton.style.width = "100%";
      detailButton.style.backgroundColor = "#f3f4f6";
      detailButton.style.color = "#374151";
      detailButton.style.marginTop = "8px";
      detailButton.setAttribute("aria-expanded", "false");

      let expanded = false;

      for (const item of collapsibleItems) {
        item.style.display = "none";
      }

      detailButton.addEventListener("click", () => {
        expanded = !expanded;

        for (const item of collapsibleItems) {
          item.style.display = expanded ? "" : "none";
        }

        detailButton.textContent = expanded
          ? "詳細を閉じる ▲"
          : "詳細を見る ▼";

        detailButton.setAttribute(
          "aria-expanded",
          String(expanded)
        );
      });

      card.appendChild(detailButton);
    }
         /* 自分の投稿に編集ボタンを表示 */
    if (currentUser && listing.user_id === currentUser.id) {
      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.className = "jobEditButton";
      editButton.textContent = "編集";
            editButton.addEventListener("click", () => {
                if (document.getElementById("housingEditSave").disabled) {
          alert("保存処理が完了するまでお待ちください。");
          return;
        }
        const editSection = document.getElementById("housingEditSection");
        const editForm = document.getElementById("housingEditForm");

        editForm.reset();
                /* 写真編集データの初期化 */
        compressedHousingEditImages = [];

        document.getElementById(
          "housingEditNewImages"
        ).value = "";

        document.getElementById(
          "housingEditNewPreview"
        ).replaceChildren();

        document.getElementById(
          "housingEditExistingImages"
        ).replaceChildren();

        document.getElementById(
          "housingEditImageCount"
        ).textContent = "";

        delete editForm.dataset.originalImagePaths;
        delete editForm.dataset.keptImagePaths;
        editForm.dataset.listingId = listing.id;

        document.getElementById("housingEditTitle").value =
          listing.title || "";

        document.getElementById("housingEditCountry").value =
          listing.country || "";

        document.getElementById("housingEditCity").value =
          listing.city || "";
            refreshSototubuCitySelector("housingEditCity");
        document.getElementById("housingEditArea").value =
          listing.area || "";

        document.getElementById("housingEditListingType").value =
          listing.listing_type || "";

        document.getElementById("housingEditRoomType").value =
          listing.room_type || "";

        document.getElementById("housingEditRent").value =
          listing.rent || "";

        document.getElementById("housingEditAvailableFrom").value =
          listing.available_from || "";

        document.getElementById("housingEditDescription").value =
          listing.description || "";

        document.getElementById("housingEditContactMethod").value =
          listing.contact_method || "";
                /* 登録済み写真の表示 */
        const existingImages = document.getElementById(
          "housingEditExistingImages"
        );

        existingImages.replaceChildren();
        existingImages.style.display = "flex";
        existingImages.style.flexWrap = "wrap";
        existingImages.style.gap = "8px";

                const imagePaths = [...(listing.image_paths || [])];

        editForm.dataset.originalImagePaths =
          JSON.stringify(imagePaths);

        editForm.dataset.keptImagePaths =
          JSON.stringify(imagePaths);

        for (const path of imagePaths) {
          const signedUrl = signedImageUrls.get(path);

          const imageItem = document.createElement("div");

          imageItem.style.display = "flex";
          imageItem.style.flexDirection = "column";
          imageItem.style.gap = "4px";
          imageItem.style.width = "120px";

          if (signedUrl) {
            const img = document.createElement("img");

            img.src = signedUrl;
            img.alt = "登録済みの部屋写真";
            img.style.width = "120px";
            img.style.height = "90px";
            img.style.objectFit = "cover";
            img.style.borderRadius = "8px";

            imageItem.appendChild(img);
          } else {
            const message = document.createElement("p");
            message.textContent = "写真を表示できません";
            imageItem.appendChild(message);
          }

          const removeButton = document.createElement("button");

          removeButton.type = "button";
          removeButton.className = "jobDeleteButton";
          removeButton.textContent = "削除";
          removeButton.style.width = "100%";
          removeButton.style.backgroundColor = "#fee2e2";
          removeButton.style.color = "#b91c1c";
          removeButton.style.border = "1px solid #fecaca";

          removeButton.addEventListener("click", () => {
            if (
              document.getElementById("housingEditSave").disabled
            ) {
              return;
            }

            const keptPaths = JSON.parse(
              editForm.dataset.keptImagePaths || "[]"
            );

            const updatedPaths = keptPaths.filter(
              savedPath => savedPath !== path
            );

            editForm.dataset.keptImagePaths =
              JSON.stringify(updatedPaths);

                        imageItem.remove();

            document.getElementById(
              "housingEditImageCount"
            ).textContent =
              `現在の写真：${updatedPaths.length + compressedHousingEditImages.length} / 5枚`;
          });

          imageItem.appendChild(removeButton);
          existingImages.appendChild(imageItem);
        }

        document.getElementById(
          "housingEditImageCount"
        ).textContent = `現在の写真：${imagePaths.length} / 5枚`;
        editSection.hidden = false;

        editSection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });
      card.appendChild(editButton);
            /* 募集終了・募集再開ボタン */
      const statusButton = document.createElement("button");

      statusButton.type = "button";
      statusButton.className = "jobCloseButton";
      statusButton.textContent =
        listing.status === "open" ? "募集終了" : "募集再開";

      statusButton.addEventListener("click", async () => {
        if (statusButton.disabled) return;

        if (document.getElementById("housingEditSave").disabled) {
          alert("保存処理が完了するまでお待ちください。");
          return;
        }

        const nextStatus =
          listing.status === "open" ? "closed" : "open";

        const message = nextStatus === "closed"
          ? "この部屋情報の募集を終了しますか？"
          : "この部屋情報の募集を再開しますか？";

        if (!confirm(message)) return;

        statusButton.disabled = true;
        statusButton.textContent = "処理中...";

        try {
          const { data: { user }, error: authError } =
            await db.auth.getUser();

          if (authError || !user) {
            throw new Error("ログイン情報を確認できませんでした。");
          }

          const { data, error } = await db
            .from("room_listings")
            .update({ status: nextStatus })
            .eq("id", listing.id)
            .eq("user_id", user.id)
            .eq("status", listing.status)
            .select("id")
            .single();

          if (error) throw error;

          if (!data) {
            throw new Error("更新対象が見つかりませんでした。");
          }

          alert(
            nextStatus === "closed"
              ? "募集を終了しました。"
              : "募集を再開しました。"
          );

          await loadHousingListings();

        } catch (error) {
          console.error(error);
          alert("募集状態の変更に失敗しました。");

        } finally {
          statusButton.disabled = false;
          statusButton.textContent =
            listing.status === "open" ? "募集終了" : "募集再開";
        }
      });

      card.appendChild(statusButton);
            /* 部屋情報の削除ボタン */
      const deleteButton = document.createElement("button");

      deleteButton.type = "button";
      deleteButton.className = "jobDeleteButton";
      deleteButton.textContent = "削除";

      deleteButton.addEventListener("click", async () => {
        if (
          deleteButton.disabled ||
          statusButton.disabled ||
          document.getElementById("housingEditSave").disabled
        ) {
          return;
        }

        if (!confirm(
          "この部屋情報と写真を削除しますか？\n削除すると元に戻せません。"
        )) {
          return;
        }

        deleteButton.disabled = true;
        editButton.disabled = true;
        statusButton.disabled = true;
        deleteButton.textContent = "削除中...";

        try {
          const { data: { user }, error: authError } =
            await db.auth.getUser();

          if (authError || !user) {
            throw new Error("ログイン情報を確認できませんでした。");
          }

          const { data: deletedListing, error } = await db
            .from("room_listings")
            .delete()
            .eq("id", listing.id)
            .eq("user_id", user.id)
            .select("id,image_paths")
            .single();

          if (error) throw error;

          if (!deletedListing) {
            throw new Error("削除対象が見つかりませんでした。");
          }

          const editForm = document.getElementById("housingEditForm");

          if (editForm.dataset.listingId === String(listing.id)) {
            editForm.reset();
            delete editForm.dataset.listingId;
            document.getElementById("housingEditSection").hidden = true;
          }

          let imageDeleteFailed = false;

          for (const path of deletedListing.image_paths || []) {
            try {
              await deleteListingImage("housing-images", path);
            } catch (imageError) {
              console.error("写真の削除に失敗しました。", path, imageError);
              imageDeleteFailed = true;
            }
          }

          card.remove();

          if (imageDeleteFailed) {
            alert("投稿は削除されましたが、一部の写真の削除を確認できませんでした。");
          } else {
            alert("部屋情報を削除しました。");
          }

        } catch (error) {
          console.error(error);
          alert("部屋情報の削除に失敗しました。");

        } finally {
          deleteButton.disabled = false;
          editButton.disabled = false;
          statusButton.disabled = false;
          deleteButton.textContent = "削除";
        }

        await loadHousingListings();
      });

      card.appendChild(deleteButton);
    }
    if (isAdmin && listing.user_id !== viewerId) {
  const adminDeleteButton = document.createElement("button");

  adminDeleteButton.type = "button";
  adminDeleteButton.className = "jobDeleteButton";
  adminDeleteButton.textContent = "管理者削除";

  adminDeleteButton.addEventListener("click", async () => {
    if (adminDeleteButton.disabled) return;

    adminDeleteButton.disabled = true;

    try {
      if (
        (currentUser?.id ?? null) !== viewerId ||
        !(await checkIsAdmin())
      ) {
        alert("管理者権限がありません。");
        return;
      }

      if (!confirm(
        "管理者権限でこの部屋情報と写真を削除しますか？\n削除すると元に戻せません。"
      )) return;

      adminDeleteButton.textContent = "削除中...";

      const { data: deletedListing, error } = await db
        .from("room_listings")
        .delete()
        .eq("id", listing.id)
        .select("id,image_paths")
        .single();

      if (error) throw error;

      if (!deletedListing) {
        throw new Error("削除対象が見つかりませんでした。");
      }

      let imageDeleteFailed = false;

      for (const path of deletedListing.image_paths || []) {
        try {
          await deleteListingImage("housing-images", path);
        } catch (imageError) {
          console.error("管理者による写真削除に失敗しました。", path, imageError);
          imageDeleteFailed = true;
        }
      }

      card.remove();

      if (imageDeleteFailed) {
        alert("投稿は削除されましたが、一部の写真の削除を確認できませんでした。");
      } else {
        alert("管理者権限で部屋情報を削除しました。");
      }

    } catch (error) {
      console.error("Admin housing delete error:", error);
      alert("部屋情報の管理者削除に失敗しました。");

    } finally {
      adminDeleteButton.disabled = false;
      adminDeleteButton.textContent = "管理者削除";
    }

    await loadHousingListings();
  });

  card.appendChild(adminDeleteButton);
}
   container.appendChild(card);
  }

  if (data.length === HOUSING_PAGE_SIZE) {
    const lastListing = data[data.length - 1];

    const moreButton = document.createElement("button");
    moreButton.type = "button";
    moreButton.className = "housingLoadMoreButton";
    moreButton.textContent = "もっと見る（10件）";
    moreButton.style.display = "block";
    moreButton.style.margin = "16px auto";

    moreButton.addEventListener("click", async () => {
      if (moreButton.disabled) return;

      moreButton.disabled = true;

      try {
        if (
          country !== document.getElementById("housingCountry").value ||
                    city !== normalizeSototubuCity(
            country,
            document.getElementById("housingCity").value
          ) ||
          (currentUser?.id ?? null) !== viewerId
        ) {
          await loadHousingListings();
        } else {
          await loadHousingListings(lastListing);
        }
      } catch (error) {
        console.error(error);
        notify("部屋情報の追加読み込みに失敗しました。");
      } finally {
        if (moreButton.isConnected) {
          moreButton.disabled = false;
        }
      }
    });

    container.appendChild(moreButton);
  }
}

/* 部屋情報の編集をキャンセル */
document.getElementById("housingEditCancel").addEventListener("click", () => {
  const editForm = document.getElementById("housingEditForm");
  const editSection = document.getElementById("housingEditSection");

  if (document.getElementById("housingEditSave").disabled) {
    return;
  }

  editForm.reset();

  /* 写真編集データの破棄 */
  compressedHousingEditImages = [];

  document.getElementById(
    "housingEditExistingImages"
  ).replaceChildren();

  document.getElementById(
    "housingEditNewPreview"
  ).replaceChildren();

  document.getElementById(
    "housingEditImageCount"
  ).textContent = "";

  delete editForm.dataset.originalImagePaths;
  delete editForm.dataset.keptImagePaths;
  delete editForm.dataset.listingId;

  editSection.hidden = true;
});

/* 部屋情報の編集内容を保存 */
document.getElementById("housingEditForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const editForm = event.currentTarget;
  const editSection = document.getElementById("housingEditSection");
  const saveButton = document.getElementById("housingEditSave");
  const cancelButton = document.getElementById("housingEditCancel");

  if (saveButton.disabled) return;

  const listingId = editForm.dataset.listingId;

  if (!listingId || !currentUser) {
    alert("編集対象を確認できませんでした。");
    return;
  }

  const housingData = {
    title: document.getElementById("housingEditTitle").value.trim(),
    country: document.getElementById("housingEditCountry").value,
        city: normalizeSototubuCity(
      document.getElementById("housingEditCountry").value,
      document.getElementById("housingEditCity").value
    ),
    area: document.getElementById("housingEditArea").value.trim(),
    listing_type: document.getElementById("housingEditListingType").value,
    room_type: document.getElementById("housingEditRoomType").value.trim(),
    rent: document.getElementById("housingEditRent").value.trim(),
    available_from: document.getElementById("housingEditAvailableFrom").value || null,
    description: document.getElementById("housingEditDescription").value.trim(),
    contact_method: document.getElementById("housingEditContactMethod").value.trim()
  };

  if (
    !housingData.title ||
    !housingData.country ||
    !housingData.city ||
    !housingData.listing_type ||
    !housingData.rent ||
    !housingData.description ||
    !housingData.contact_method
  ) {
    alert("必須項目をすべて入力してください。");
    return;
  }
    /* 写真編集内容の確認 */
  const originalImagePaths = JSON.parse(
    editForm.dataset.originalImagePaths || "[]"
  );

  const keptImagePaths = JSON.parse(
    editForm.dataset.keptImagePaths || "[]"
  );

  const newImageFiles = [...compressedHousingEditImages];

  const totalImageCount =
    keptImagePaths.length + newImageFiles.length;

  if (totalImageCount < 1 || totalImageCount > 5) {
    alert("写真は合計1〜5枚まで登録してください。");
    return;
  }

  const removedImagePaths = originalImagePaths.filter(
    path => !keptImagePaths.includes(path)
  );

  const hasImageChanges =
    removedImagePaths.length > 0 ||
    newImageFiles.length > 0;
    saveButton.disabled = true;
  cancelButton.disabled = true;
  saveButton.textContent = "保存中...";
    document.getElementById("housingEditNewImages")
    .disabled = true;
  const uploadedImagePaths = [];
  let imageUpdateAttempted = false;

  try {
    const { data: { user }, error: authError } =
      await db.auth.getUser();

    if (authError || !user) {
      throw new Error("ログイン情報を確認できませんでした。");
    }

    /* 新しい写真のアップロード */
    if (hasImageChanges) {
      for (const file of newImageFiles) {
        const filePath = await uploadListingImage(
          "housing-images",
          file
        );

        uploadedImagePaths.push(filePath);
      }

      housingData.image_paths = [
        ...keptImagePaths,
        ...uploadedImagePaths
      ];

      imageUpdateAttempted = true;
    }

        let updateQuery = db
      .from("room_listings")
      .update(housingData)
      .eq("id", listingId)
      .eq("user_id", user.id);

    /* 写真の同時編集による上書きを防止 */
    if (hasImageChanges) {
      updateQuery = updateQuery.eq(
        "image_paths",
        "{" + originalImagePaths.join(",") + "}"
      );
    }

    const { data, error } = await updateQuery
      .select("id")
      .single();

    if (error) throw error;

        if (!data) {
      throw new Error("編集対象が見つかりませんでした。");
    }

    /* 保存成功後に不要な写真を削除 */
    let oldImageCleanupFailed = false;

    for (const path of removedImagePaths) {
      try {
        await deleteListingImage(
          "housing-images",
          path
        );
      } catch (cleanupError) {
        console.error(cleanupError);
        oldImageCleanupFailed = true;
      }
    }

        if (editForm.dataset.listingId === listingId) {
      editForm.reset();

      /* 写真編集データの初期化 */
      compressedHousingEditImages = [];

      document.getElementById("housingEditExistingImages")
        .replaceChildren();

      document.getElementById("housingEditNewPreview")
        .replaceChildren();

      document.getElementById("housingEditImageCount")
        .textContent = "";

      delete editForm.dataset.originalImagePaths;
      delete editForm.dataset.keptImagePaths;
      delete editForm.dataset.listingId;

      editSection.hidden = true;
    }

    if (oldImageCleanupFailed) {
      alert(
        "部屋情報を更新しました。" +
        "ただし、一部の不要な写真を削除できませんでした。"
      );
    } else {
      alert("部屋情報を更新しました。");
    }

    loadHousingListings();

  } catch (error) {
    console.error(error);

    let imageCleanupFailed = false;

    /* データベース更新前の失敗時のみ新規写真を削除 */
    if (!imageUpdateAttempted) {
      for (const path of uploadedImagePaths) {
        try {
          await deleteListingImage(
            "housing-images",
            path
          );
        } catch (cleanupError) {
          console.error(cleanupError);
          imageCleanupFailed = true;
        }
      }
    }

    if (imageUpdateAttempted) {
      alert(
        "保存結果を確認できませんでした。" +
        "ページを再読み込みして投稿内容を確認してください。"
      );

      editForm.reset();
      compressedHousingEditImages = [];

      delete editForm.dataset.listingId;
      delete editForm.dataset.originalImagePaths;
      delete editForm.dataset.keptImagePaths;

      editSection.hidden = true;

      loadHousingListings();

    } else if (imageCleanupFailed) {
      alert(
        "部屋情報の更新に失敗しました。" +
        "一部の新規写真を削除できませんでした。"
      );

    } else {
      alert("部屋情報の更新に失敗しました。");
    }

  } finally {
    document.getElementById("housingEditNewImages")
      .disabled = false;

    saveButton.disabled = false;
    cancelButton.disabled = false;
    saveButton.textContent = "変更を保存する";
  }
});
/* 部屋情報の編集：新しい写真の圧縮 */
let compressedHousingEditImages = [];

document.getElementById("housingEditNewImages")
  .addEventListener("change", async (event) => {

    const input = event.target;
    const files = Array.from(input.files);

    const editForm = document.getElementById("housingEditForm");
    const saveButton = document.getElementById("housingEditSave");
    const cancelButton = document.getElementById("housingEditCancel");
    const countLabel = document.getElementById("housingEditImageCount");
    const preview = document.getElementById("housingEditNewPreview");

    if (saveButton.disabled) return;

    const keptPaths = JSON.parse(
      editForm.dataset.keptImagePaths || "[]"
    );

    compressedHousingEditImages = [];
    preview.replaceChildren();

    countLabel.textContent =
      `現在の写真：${keptPaths.length} / 5枚`;

    if (files.length === 0) return;

    if (keptPaths.length + files.length > 5) {
      alert("登録済みの写真と合わせて最大5枚までです。");
      input.value = "";
      return;
    }

    for (const file of files) {
      if (file.size > 10 * 1024 * 1024) {
        alert("写真1枚の容量は10MBまでです。");
        input.value = "";
        return;
      }
    }

    input.disabled = true;
    saveButton.disabled = true;
    cancelButton.disabled = true;

    try {
      const compressedFiles = [];

      for (const file of files) {
        const compressed = await compressImage(file);
        compressedFiles.push(compressed);
      }

      compressedHousingEditImages = compressedFiles;
            /* 新しい写真のプレビュー表示 */
      preview.style.display = "flex";
      preview.style.flexWrap = "wrap";
      preview.style.gap = "8px";
      preview.style.marginTop = "10px";

      for (const file of compressedFiles) {
        const img = document.createElement("img");
        const imageUrl = URL.createObjectURL(file);

        img.alt = "追加予定の部屋写真";
        img.style.width = "120px";
        img.style.height = "90px";
        img.style.objectFit = "cover";
        img.style.borderRadius = "8px";

        img.onload = () => {
          URL.revokeObjectURL(imageUrl);
        };

        img.onerror = () => {
          URL.revokeObjectURL(imageUrl);
        };

        img.src = imageUrl;

        preview.appendChild(img);
      }
      countLabel.textContent =
        `現在の写真：${keptPaths.length + compressedFiles.length} / 5枚`;

      alert("新しい写真の圧縮が完了しました。");

    } catch (error) {
      console.error(error);

      compressedHousingEditImages = [];
      input.value = "";

      countLabel.textContent =
        `現在の写真：${keptPaths.length} / 5枚`;

      alert("写真の圧縮に失敗しました。");

    } finally {
      input.disabled = false;
      saveButton.disabled = false;
      cancelButton.disabled = false;
    }
  });
/* 売買：商品写真の圧縮・プレビュー */
let compressedMarketImage = null;
let isMarketImageCompressing = false;
/* 売買：商品投稿データの初期化 */
function resetMarketPostForm() {
  document.getElementById("marketPostForm").reset();

  compressedMarketImage = null;

  document.getElementById("marketImagePreview").replaceChildren();
  document.getElementById("marketPostLocation").textContent = "";
  document.getElementById("marketSubmitButton").disabled = true;

  document.getElementById("marketPostSection").hidden = true;

  document.getElementById("marketListingToggleButton").textContent =
    "＋ 商品を投稿する";
}
document.getElementById("marketImage").addEventListener("change", async (event) => {
  const input = event.target;
  const submitButton = document.getElementById("marketSubmitButton");
  const preview = document.getElementById("marketImagePreview");

  if (isMarketImageCompressing) return;

  compressedMarketImage = null;
  submitButton.disabled = true;
  preview.replaceChildren();

  const file = input.files[0];

  if (!file) return;

  if (file.size > 10 * 1024 * 1024) {
    alert("写真の容量は10MBまでです。");
    input.value = "";
    return;
  }

  isMarketImageCompressing = true;
  input.disabled = true;

  try {
    const compressed = await compressImage(file);

    const img = document.createElement("img");
    const imageUrl = URL.createObjectURL(compressed);

    img.alt = "商品写真のプレビュー";
    img.style.width = "180px";
    img.style.maxWidth = "100%";
    img.style.height = "auto";
    img.style.borderRadius = "8px";
    img.style.marginTop = "10px";

    img.onload = () => URL.revokeObjectURL(imageUrl);
    img.onerror = () => URL.revokeObjectURL(imageUrl);
    img.src = imageUrl;

    preview.appendChild(img);

    const sizeInfo = document.createElement("p");
    sizeInfo.style.fontSize = "13px";
    sizeInfo.textContent =
      "圧縮前：" + Math.round(file.size / 1024) + "KB" +
      " → 圧縮後：" + Math.round(compressed.size / 1024) + "KB";

    preview.appendChild(sizeInfo);

    compressedMarketImage = compressed;

  } catch (error) {
    console.error(error);
    compressedMarketImage = null;
    input.value = "";
    preview.replaceChildren();
    alert("写真の圧縮に失敗しました。");

   } finally {
    isMarketImageCompressing = false;
    input.disabled = false;
    submitButton.disabled =
      !compressedMarketImage || isMarketSubmitting;
  }
});
/* 売買：商品情報の投稿・保存 */
let isMarketSubmitting = false;

document.getElementById("marketPostForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  if (isMarketSubmitting || isMarketImageCompressing) return;

  if (!currentUser) {
    alert("ログインしてください。");
    return;
  }

  const country = document.getElementById("marketCountry").value;
    const city = normalizeSototubuCity(
    country,
    document.getElementById("marketCity").value
  );

  const marketData = {
    title: document.getElementById("marketTitle").value.trim(),
    price: document.getElementById("marketPrice").value.trim(),
    description: document.getElementById("marketDescription").value.trim(),
    country: country,
    city: city
  };

  if (!marketData.title ||
      !marketData.price ||
      !marketData.description ||
      !country || !city ||
      !document.getElementById("marketLocationForm").hidden ||
      document.getElementById("marketPostSection").hidden) {
    alert("必須項目をすべて入力してください。");
    return;
  }

  if (!compressedMarketImage) {
    alert("商品写真を選択してください。");
    return;
  }

  const imageFile = compressedMarketImage;
  const expectedUserId = currentUser.id;

  const submitButton = document.getElementById("marketSubmitButton");
  const imageInput = document.getElementById("marketImage");
  const changeButton = document.getElementById("marketChangeLocation");
  const toggleButton = document.getElementById("marketListingToggleButton");

  isMarketSubmitting = true;

  submitButton.disabled = true;
  submitButton.textContent = "投稿中...";
  imageInput.disabled = true;
  changeButton.disabled = true;
  toggleButton.disabled = true;

  let uploadedImagePath = null;
  let insertAttempted = false;

  try {
    const { data: { user }, error: authError } =
      await db.auth.getUser();

    if (authError || !user || user.id !== expectedUserId) {
      throw new Error("ログイン情報を確認できませんでした。");
    }

    uploadedImagePath = await uploadListingImage(
      "marketplace-images",
      imageFile
    );

    if (!uploadedImagePath.startsWith(expectedUserId + "/")) {
      throw new Error("投稿者情報が変更されました。");
    }

    marketData.image_path = uploadedImagePath;

    insertAttempted = true;

    const { error } = await db
      .from("marketplace_listings")
      .insert(marketData);

    if (error) throw error;

    resetMarketPostForm();

    alert("商品を投稿しました。");
　　 loadMarketListings(); 
  } catch (error) {
    console.error(error);

    if (insertAttempted) {
      resetMarketPostForm();

      alert(
        "投稿結果を確認できませんでした。" +
        "再投稿する前に登録状況を確認してください。"
      );

    } else {
      if (uploadedImagePath) {
        try {
          await deleteListingImage(
            "marketplace-images",
            uploadedImagePath
          );
        } catch (cleanupError) {
          console.error(cleanupError);
        }
      }

      alert("商品の投稿に失敗しました。");
    }

  } finally {
    isMarketSubmitting = false;

    submitButton.textContent = "投稿する";
    submitButton.disabled = true;
    imageInput.disabled = false;
    changeButton.disabled = false;
    toggleButton.disabled = false;
  }
});
/* 部屋探し：写真の枚数・容量制限と圧縮 */
let compressedHousingImages = [];

document.getElementById("housingImages").addEventListener("change", async (event) => {
  const input = event.target;
  const files = Array.from(input.files);
  const maxFileSize = 10 * 1024 * 1024;

  compressedHousingImages = [];
  housingSubmitButton.disabled = true;
  if (files.length === 0) {
    return;
  }

  if (files.length > 5) {
    alert("写真は最大5枚まで選択できます。");
    input.value = "";
    return;
  }

  for (const file of files) {
    if (file.size > maxFileSize) {
      alert("写真1枚の容量は10MBまでです。");
      input.value = "";
      return;
    }
  }

  input.disabled = true;

  try {
    const compressedFiles = [];

    for (const file of files) {
      const compressed = await compressImage(file);
      compressedFiles.push(compressed);
    }

    compressedHousingImages = compressedFiles;

    const originalSize = files.reduce(
      (total, file) => total + file.size, 0
    );

    const compressedSize = compressedFiles.reduce(
      (total, file) => total + file.size, 0
    );

    alert(
      "写真の圧縮が完了しました。\n" +
      "枚数：" + compressedFiles.length + "枚\n" +
      "圧縮前：" + Math.round(originalSize / 1024) + "KB\n" +
      "圧縮後：" + Math.round(compressedSize / 1024) + "KB"
    );

  } catch (error) {
    console.error(error);
    compressedHousingImages = [];
    input.value = "";
    alert("写真の圧縮に失敗しました。別の写真を選択してください。");

  } finally {
    input.disabled = false;
      housingSubmitButton.disabled =
      isHousingSubmitting ||
      compressedHousingImages.length === 0;
  }
});
/* 部屋情報の投稿処理 */
const housingPostForm = document.getElementById("housingPostForm");
const housingSubmitButton = document.getElementById("housingSubmitButton");
let isHousingSubmitting = false;
/* 部屋情報投稿フォームの開閉 */
const housingPostPanel =
  document.getElementById("housingPostSection");

const housingToggleButton =
  document.getElementById("housingListingToggleButton");

housingToggleButton.setAttribute(
  "aria-controls",
  "housingPostSection"
);

housingToggleButton.setAttribute(
  "aria-expanded",
  "false"
);

housingToggleButton.addEventListener("click", () => {
  if (!db || !currentUser) return;

  if (
    isHousingSubmitting ||
    document.getElementById("housingImages").disabled
  ) {
    alert("写真の処理が完了するまでお待ちください。");
    return;
  }

  housingPostPanel.hidden = !housingPostPanel.hidden;

  housingToggleButton.textContent = housingPostPanel.hidden
    ? "＋ 部屋情報を投稿する"
    : "× 閉じる";

  housingToggleButton.setAttribute(
    "aria-expanded",
    String(!housingPostPanel.hidden)
  );

  if (!housingPostPanel.hidden) {
    housingPostPanel.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
});
housingPostForm.addEventListener("submit", async (event) => {
  event.preventDefault();
    if (isHousingSubmitting) {
    return;
  }
    isHousingSubmitting = true;
    housingSubmitButton.disabled = true;
    const imagePaths = [];
    let housingImagesLocked = false;
  try {
  if (document.getElementById("housingImages").disabled) {
  alert("写真の圧縮が完了するまでお待ちください。");
  return;
}
    document.getElementById("housingImages").disabled = true;
    housingImagesLocked = true;
  const { data, error: authError } = await db.auth.getUser();

  if (authError || !data?.user) {
    alert("ログインが必要です。");
    return;
  }

  const user = data.user;
  if (compressedHousingImages.length === 0) {
    alert("写真を選択してください。");
    return;
  }

  if (compressedHousingImages.length > 5) {
    alert("写真は最大5枚までです。");
    return;
  }
  const housingData = {
    user_id: user.id,
    title: document.getElementById("housingTitle").value.trim(),
    country: document.getElementById("housingPostCountry").value,
        city: normalizeSototubuCity(
      document.getElementById("housingPostCountry").value,
      document.getElementById("housingPostCity").value
    ),
    area: document.getElementById("housingArea").value.trim(),
    listing_type: document.getElementById("housingListingType").value,
    room_type: document.getElementById("housingRoomType").value.trim(),
    rent: document.getElementById("housingRent").value.trim(),
    available_from: document.getElementById("housingAvailableFrom").value || null,
    description: document.getElementById("housingDescription").value.trim(),
    contact_method: document.getElementById("housingContactMethod").value.trim(),
    status: "open"
  };
      if (
    !housingData.title ||
    !housingData.country ||
    !housingData.city ||
    !housingData.listing_type ||
    !housingData.rent ||
    !housingData.description ||
    !housingData.contact_method
  ) {
    alert("必須項目をすべて入力してください。");
    return;
  }
   
    for (const file of [...compressedHousingImages]) {
      const filePath = await uploadListingImage(
        "housing-images",
        file
      );

      imagePaths.push(filePath);
    }

    housingData.image_paths = imagePaths;
        const { error: insertError } = await db
      .from("room_listings")
      .insert(housingData);

    if (insertError) {
      throw insertError;
    }

      imagePaths.length = 0;
  housingPostForm.reset();
    refreshSototubuCitySelector("housingPostCity");
compressedHousingImages = [];
    /* 投稿成功後にフォームを閉じる */
  housingPostPanel.hidden = true;
  housingToggleButton.textContent = "＋ 部屋情報を投稿する";
  housingToggleButton.setAttribute("aria-expanded", "false");
  alert("部屋探しの投稿が完了しました。");

  loadHousingListings();
} catch (error) {
    console.error(error);
          for (const filePath of imagePaths) {
        try {
          await deleteListingImage("housing-images", filePath);
        } catch (deleteError) {
          console.error(deleteError);
        }
      }
    alert("投稿処理に失敗しました。");
  } finally {
    isHousingSubmitting = false;
    if (housingImagesLocked) {
  document.getElementById("housingImages").disabled = false;
}
    housingSubmitButton.disabled =
  compressedHousingImages.length === 0 ||
  document.getElementById("housingImages").disabled;
  }
});
/* プロフィール画像専用圧縮機能 */
async function compressProfileImage(file) {
  const maxSize = 100 * 1024;
  const maxDimension = 400;
  const maxOriginalSize = 10 * 1024 * 1024;

  if (!file || ![
    "image/jpeg",
    "image/png",
    "image/webp"
  ].includes(file.type)) {
    throw new Error("JPEG・PNG・WebP画像を選択してください。");
  }

  if (file.size > maxOriginalSize) {
    throw new Error("10MB以下の画像を選択してください。");
  }

  const image = new Image();
  const imageUrl = URL.createObjectURL(file);

  try {
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => {
        reject(new Error("画像を読み込めませんでした。"));
      };
      image.src = imageUrl;
    });

    const canvas = document.createElement("canvas");
    const cropSize = Math.min(
      image.naturalWidth,
      image.naturalHeight
    );

    if (!cropSize) {
      throw new Error("無効な画像です。");
    }

    const size = Math.min(maxDimension, cropSize);

    canvas.width = size;
    canvas.height = size;

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      throw new Error("画像処理を開始できませんでした。");
    }

    const sourceX =
      (image.naturalWidth - cropSize) / 2;

    const sourceY =
      (image.naturalHeight - cropSize) / 2;

    let quality = 0.85;

    for (let attempt = 0; attempt < 20; attempt++) {
      ctx.fillStyle = "#ffffff";

      ctx.fillRect(
        0, 0, canvas.width, canvas.height
      );

      ctx.drawImage(
        image,
        sourceX,
        sourceY,
        cropSize,
        cropSize,
        0,
        0,
        canvas.width,
        canvas.height
      );

      const blob = await new Promise((resolve) => {
        canvas.toBlob(resolve, "image/jpeg", quality);
      });

      if (!blob || blob.type !== "image/jpeg") {
        throw new Error("画像の圧縮に失敗しました。");
      }

      if (blob.size <= maxSize) {
        return new File(
          [blob],
          "profile.jpg",
          { type: "image/jpeg" }
        );
      }

      if (quality > 0.4) {
        quality = Math.max(0.4, quality - 0.1);
      } else {
        canvas.width = Math.max(
          1, Math.round(canvas.width * 0.8)
        );

        canvas.height = canvas.width;
        quality = 0.7;
      }
    }

    throw new Error("画像を100KB以下に圧縮できませんでした。");

  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}
/* 共通画像圧縮機能 */
async function compressImage(file) {
  const targetSize = 100 * 1024;
  const maxSize = 200 * 1024;
  const maxDimension = 1200;

  const image = new Image();
  const imageUrl = URL.createObjectURL(file);

  try {
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src = imageUrl;
    });

    const scale = Math.min(
      1,
      maxDimension / Math.max(image.width, image.height)
    );

    const canvas = document.createElement("canvas");

    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      throw new Error("画像処理を開始できませんでした。");
    }

    let quality = 0.8;

    for (let attempt = 0; attempt < 20; attempt++) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(
        image,
        0,
        0,
        canvas.width,
        canvas.height
      );

      const blob = await new Promise((resolve) => {
        canvas.toBlob(resolve, "image/jpeg", quality);
      });

      if (!blob) {
        throw new Error("画像の圧縮に失敗しました。");
      }

      if (blob.size <= targetSize ||
          (attempt === 19 && blob.size <= maxSize)) {
        return new File(
          [blob],
          "compressed.jpg",
          { type: "image/jpeg" }
        );
      }

      if (quality > 0.4) {
        quality = Math.max(0.4, quality - 0.1);
      } else {
        canvas.width = Math.max(1, Math.round(canvas.width * 0.8));
        canvas.height = Math.max(1, Math.round(canvas.height * 0.8));
        quality = 0.7;
      }
    }

    throw new Error("画像を容量上限まで圧縮できませんでした。");

  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}
/* 共通画像アップロード機能 */
async function uploadListingImage(bucketName, file) {
  if (!["housing-images", "marketplace-images"].includes(bucketName)) {
    throw new Error("無効な画像保存先です。");
  }

  const { data, error: authError } = await db.auth.getUser();

  if (authError || !data?.user) {
    throw new Error("ログインが必要です。");
  }

  if (file.type !== "image/jpeg" || file.size > 200 * 1024) {
    throw new Error("画像の形式または容量が不正です。");
  }

  const filePath =
    data.user.id + "/" + crypto.randomUUID() + ".jpg";

  const { error } = await db.storage
    .from(bucketName)
    .upload(filePath, file, {
      contentType: "image/jpeg",
      upsert: false
    });

  if (error) {
    throw error;
  }

  return filePath;
}
/* 共通画像削除機能 */
async function deleteListingImage(bucketName, filePath) {
  if (!["housing-images", "marketplace-images"].includes(bucketName)) {
    throw new Error("無効な画像保存先です。");
  }

  const { data, error: authError } = await db.auth.getUser();

  if (authError || !data?.user) {
    throw new Error("ログインが必要です。");
  }

    if (typeof filePath !== "string") {
    throw new Error("無効な画像パスです。");
  }

  if (!filePath.startsWith(data.user.id + "/")) {
    if (
      bucketName !== "housing-images" ||
      !(await checkIsAdmin())
    ) {
      throw new Error("この画像を削除する権限がありません。");
    }
  }

  const { error } = await db.storage
    .from(bucketName)
    .remove([filePath]);

  if (error) {
    throw error;
  }
}
/* 国別の仕事探しガイド */
const jobsGuideData = {
 "🇬🇧 イギリス": {
  title: "🇬🇧 イギリスで仕事を探す",
  items: [
    {
      title: "1. イギリスの仕事探し事情",
      content: [
        "日本人が主に就いている職種",
        "イギリスでの仕事の探し方",
        "給与・最低賃金の目安",
        "英語力と仕事探しの関係"
      ]
    },
    {
      title: "2. おすすめの求人サイト",
      content: [
        "【日本人向け求人サイト】",
        "MixB",
        "Centre People",
        "Neconote",
        "【現地向け求人サイト】",
        "Indeed UK",
        "Reed.co.uk",
        "JOB TODAY"
      ]
    },
    {
      title: "3. 英文CVの書き方",
      content: [
        "英文CVの基本構成",
        "書くべき内容と注意点",
        "英文CVの記入例"
      ]
    },
    {
      title: "4. NI番号の取得方法",
      content: [
        "National Insurance Numberとは",
        "NI番号の申請方法",
        "申請に必要な書類"
      ]
    },
    {
      title: "5. 職種別の資格・講習",
      content: [
        "飲食業に関連する資格・講習",
        "建設業に関連する資格",
        "警備業に関連する資格",
        "その他の職種に関連する資格"
      ]
    }
  ]
},
  "🇦🇺 オーストラリア": {
    title: "🇦🇺 オーストラリアで仕事を探す",
    items: [
      "オーストラリアでの仕事の探し方",
      "オーストラリア向けの英文Resumeの書き方",
      "求人サイト：SEEK、Indeed",
      "Tax File Number（TFN）について",
      "最低賃金・Superannuationについて"
    ]
  },

  "🇳🇿 ニュージーランド": {
    title: "🇳🇿 ニュージーランドで仕事を探す",
    items: [
      "ニュージーランドでの仕事の探し方",
      "ニュージーランド向けの英文CVの書き方",
      "求人サイト：SEEK、Trade Me Jobs",
      "IRD番号について",
      "雇用契約・最低賃金について"
    ]
  }
};
/* 選択した国の仕事探しガイドを表示 */
async function updateJobsGuide(country) {
  const title = document.getElementById("jobsGuideTitle");
  const content = document.getElementById("jobsGuideContent");

  const requestId = (updateJobsGuide.requestId || 0) + 1;
  updateJobsGuide.requestId = requestId;
    const guideBox = document.getElementById("jobsGuide");

  if (country === "🇯🇵 日本") {
    guideBox.hidden = true;
    content.replaceChildren();
    return;
  }

  guideBox.hidden = false;
  let guide = jobsGuideData[country];

  content.replaceChildren();

  if (country && db) {
    title.textContent = `${country}で仕事を探す`;
    content.textContent = "読み込み中...";

    try {
      const { data, error } = await db
        .from("guides")
        .select("id, title, content, sort_order")
        .eq("country", country)
        .eq("category", "jobs")
        .order("sort_order", { ascending: true });

      if (error) throw error;

      if (data && data.length > 0) {
        guide = {
          title: `${country}で仕事を探す`,
          items: data.map((row) => ({
            id: row.id,
            title: row.title,
            content: row.content.split(/\r?\n/)
          }))
        };
      }
    } catch (error) {
      console.error("Guide loading error:", error);
    }
  }

  if (requestId !== updateJobsGuide.requestId) return;

  content.replaceChildren();

  if (!guide) {
    title.textContent = "仕事探しガイド";

    const p = document.createElement("p");
    p.textContent = country
      ? "この国のガイドは準備中です。"
      : "国を選択してください。";

    content.appendChild(p);
    return;
  }

  title.textContent = guide.title;
  const canEdit = await checkIsAdmin();
    
  if (requestId !== updateJobsGuide.requestId) return;
  guide.items.forEach((item) => {
    if (typeof item === "string") {
      const p = document.createElement("p");
      p.textContent = item;
      content.appendChild(p);
      return;
    }

    const details = document.createElement("details");
    details.className = "jobsGuideItem";

    const summary = document.createElement("summary");
    summary.textContent = item.title;

    details.appendChild(summary);

    item.content.forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      details.appendChild(p);
    });
        if (canEdit && item.id != null) {
      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.textContent = "編集";
      editButton.className = "guideEditButton";
      editButton.addEventListener("click", () => {
        if (details.querySelector(".guideEditForm")) return;

        const form = document.createElement("div");
        form.className = "guideEditForm";

        const titleLabel = document.createElement("p");
        titleLabel.textContent = "タイトル";

        const titleInput = document.createElement("input");
        titleInput.type = "text";
        titleInput.value = item.title;

        const contentLabel = document.createElement("p");
        contentLabel.textContent = "本文";

        const contentInput = document.createElement("textarea");
        contentInput.value = item.content.join("\n");
        contentInput.rows = 12;

        form.appendChild(titleLabel);
        form.appendChild(titleInput);
        form.appendChild(contentLabel);
        form.appendChild(contentInput);
        const cancelButton = document.createElement("button");
        cancelButton.type = "button";
        cancelButton.textContent = "キャンセル";
        cancelButton.className = "guideCancelButton";

        cancelButton.addEventListener("click", () => {
          form.remove();
          editButton.hidden = false;
});
        const saveButton = document.createElement("button");
              saveButton.type = "button";
              saveButton.textContent = "保存";
              saveButton.className = "guideSaveButton";

              saveButton.addEventListener("click", async () => {
        const newTitle = titleInput.value.trim();
        const newContent = contentInput.value.trim();

  if (!newTitle || !newContent) {
    alert("タイトルと本文を入力してください。");
    return;
  }

              saveButton.disabled = true;
              cancelButton.disabled = true;
              titleInput.disabled = true;
              contentInput.disabled = true;

  try {
    if (!(await checkIsAdmin())) {
      throw new Error("編集権限がありません。");
    }

    const { data, error } = await db
      .from("guides")
      .update({
        title: newTitle,
        content: newContent
      })
      .eq("id", item.id)
      .eq("country", country)
      .eq("category", "jobs")
      .select("id")
      .single();

    if (error) throw error;
    if (!data) throw new Error("保存できませんでした。");

    alert("保存しました。");

    if (requestId === updateJobsGuide.requestId) {
      await updateJobsGuide(country);
    }
  } catch (error) {
    console.error("Guide save error:", error);
    alert("保存に失敗しました: " + error.message);
  } finally {
    saveButton.disabled = false;
    cancelButton.disabled = false;
    titleInput.disabled = false;
    contentInput.disabled = false;
  }
});

form.appendChild(saveButton);
        form.appendChild(cancelButton);
        details.appendChild(form);
        editButton.hidden = true;
      });
      details.appendChild(editButton);
    }
    content.appendChild(details);
  });
}
// 求人情報の編集状態
let editingJobId = null;
// 求人投稿フォームの開閉
document.getElementById("jobListingToggleButton")
  .addEventListener("click", () => {
    if (!db || !currentUser) return;

    const panel = document.getElementById("jobListingPanel");
    const button = document.getElementById("jobListingToggleButton");

    if (document.getElementById("jobSubmitButton").disabled) return;

    panel.hidden = !panel.hidden;

    button.textContent = panel.hidden
      ? "＋ 求人を掲載する"
      : "× 閉じる";

    if (!panel.hidden) {
      panel.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
// 求人情報の編集をキャンセル
function cancelJobEdit() {
  if (document.getElementById("jobSubmitButton").disabled) return;

  editingJobId = null;

  document.querySelectorAll(
    "#jobListingPanel input, #jobListingPanel select, #jobListingPanel textarea"
  ).forEach(element => {
    element.value = "";
  });

  document.getElementById("jobSubmitButton").textContent =
    "求人情報を投稿する";

  document.getElementById("jobCancelEditButton").hidden = true;
}

document.getElementById("jobCancelEditButton")
  .addEventListener("click", cancelJobEdit);
// 求人情報の投稿処理
async function submitJobListing() {
  if (!db || !currentUser) {
    alert("求人情報を投稿するにはログインしてください。");
    return;
  }

  const jobData = {
    title: document.getElementById("jobTitle").value.trim(),
    country: document.getElementById("jobCountry").value,
        city: normalizeSototubuCity(
      document.getElementById("jobCountry").value,
      document.getElementById("jobCity").value
    ),
    company_name: document.getElementById("jobCompanyName").value.trim(),
    employment_type: document.getElementById("jobEmploymentType").value,
    salary: document.getElementById("jobSalary").value.trim(),
    description: document.getElementById("jobDescription").value.trim(),
    application_method: document.getElementById("jobApplicationMethod").value.trim()
  };

    if (
    Object.entries(jobData).some(
      ([key, value]) => key !== "city" && !value
    )
  ) {
    alert("都市名以外のすべての項目を入力してください。");
    return;
  }
  const button = document.getElementById("jobSubmitButton");

  if (button.disabled) return;

  button.disabled = true;
  button.textContent = "投稿中...";

  try {
  if (editingJobId !== null) {
    const { data, error } = await db
      .from("job_listings")
      .update(jobData)
      .eq("id", editingJobId)
      .eq("user_id", currentUser.id)
      .select("id")
      .single();

    if (error) throw error;
    if (!data) throw new Error("求人情報を更新できませんでした。");

    editingJobId = null;

    document.getElementById("jobCancelEditButton").hidden = true;

    alert("求人情報を更新しました。");
  } else {
    const { error } = await db
      .from("job_listings")
      .insert(jobData);

    if (error) throw error;

    alert("求人情報を投稿しました。");
  }
    document.querySelectorAll(
      "#jobListingPanel input, #jobListingPanel select, #jobListingPanel textarea"
    ).forEach(element => {
      element.value = "";
    });
    document.getElementById("jobListingPanel").hidden = true;
    document.getElementById("jobListingToggleButton").textContent = "+ 求人を掲載する";
    await loadJobListings();
  } catch (error) {
    console.error("Job listing error:", error);
    alert("求人情報の投稿に失敗しました。");
  } finally {
    button.disabled = false;
    button.textContent = editingJobId !== null
  ? "変更を保存する"
  : "求人情報を投稿する";
  }
}
// 求人投稿ボタンと投稿処理の接続
document.getElementById("jobSubmitButton")
  .addEventListener("click", submitJobListing);

document.getElementById("jobSubmitButton").disabled = false;
// 求人情報の取得・表示
const JOB_LIST_PAGE_SIZE = 10;
let jobListingsRequestId = 0;

async function loadJobListings(cursor = null) {
  const requestId = ++jobListingsRequestId;
  const area = document.getElementById("jobListingsArea");
  const location = document.getElementById("jobListingsLocation");

    if (!db || !area || !location) return;
  if (!cursor) {
    loadMyJobListings();
  }
    const country = document.getElementById("jobsCountry").value;
    const city = normalizeSototubuCity(
    country,
    document.getElementById("jobsCity").value
  );

  location.textContent = country
    ? [country, city].filter(Boolean).join("・") + "の求人情報"
    : "すべての国の求人情報";

    if (!cursor) {
    area.textContent = "求人情報を読み込んでいます...";
  }

  try {
    const { data: sessionData } = await db.auth.getSession();
    const currentUserId = sessionData?.session?.user?.id ?? null;
      const isAdmin = currentUserId ? await checkIsAdmin() : false;
      const jobSelectColumns = currentUserId
      ? "id, user_id, title, country, city, company_name, employment_type, salary, description, application_method, created_at"
      : "id, user_id, title, country, city, company_name, employment_type, salary, description, created_at";

    let query = db
      .from("job_listings")
      .select(jobSelectColumns)
      .eq("status", "open");
    if (country) {
      query = query.eq("country", country);
    }

    if (city) {
      query = query.eq("city", city);
    }

       if (cursor) {
      query = query.or(
        `created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id})`
      );
    }

    const { data, error } = await query
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(JOB_LIST_PAGE_SIZE);

        if (requestId !== jobListingsRequestId) return;
    if (error) throw error;

    if (!cursor) {
      area.replaceChildren();
    } else {
      area.querySelector(".jobLoadMoreButton")?.remove();

      if (!data || data.length === 0) return;
    }

    if (!data || data.length === 0) {
  if (city) {
    area.textContent = "指定された都市の求人情報はありません。";

    const hint = document.createElement("p");
    hint.textContent = "※都市名を空欄にして「決定」を押すと、選択した国のすべての求人情報を検索できます。";
    hint.style.fontSize = "13px";
    hint.style.color = "#666";
    hint.style.lineHeight = "1.6";

    area.appendChild(hint);
  } else {
    area.textContent = "現在掲載されている求人情報はありません。";
  }
  return;
}

        data.forEach(job => {
      const card = document.createElement("details");
      card.className = "jobListingCard";

      const summary = document.createElement("summary");
      summary.className = "jobListingSummary";

      const title = document.createElement("span");
      title.className = "jobListingTitle";
      title.textContent = job.title;

      const meta = document.createElement("span");
      meta.className = "jobListingMeta";

      const date = new Date(job.created_at);

      meta.textContent = [
        (date.getMonth() + 1) + "/" + date.getDate(),
        job.country,
        job.city,
        job.employment_type
      ].filter(Boolean).join(" ・ ");

      summary.appendChild(title);
      summary.appendChild(meta);
      card.appendChild(summary);

      const detail = document.createElement("div");
      detail.className = "jobListingDetail";

      const fields = [
        ["勤務地", job.country + "・" + job.city],
        ["会社名・店舗名", job.company_name],
        ["雇用形態", job.employment_type],
        ["給与", job.salary],
        ["仕事内容・応募条件", job.description],
        ["応募方法", currentUserId ? job.application_method : "応募方法を確認するにはログインしてください。"],
        ["掲載日", date.toLocaleDateString("ja-JP")]
      ];

      fields.forEach(([label, value]) => {
        const p = document.createElement("p");
        p.textContent = label + "：" + (value || "");
        p.style.whiteSpace = "pre-wrap";
        detail.appendChild(p);
      });
      if (currentUserId && job.user_id === currentUserId) {
      const editButton = document.createElement("button");
editButton.type = "button";
editButton.className = "jobEditButton";
editButton.textContent = "編集する";

editButton.addEventListener("click", () => {
  if (!currentUser || currentUser.id !== job.user_id) return;

  if (document.getElementById("jobSubmitButton").disabled) return;

  editingJobId = job.id;

  document.getElementById("jobTitle").value = job.title || "";
  document.getElementById("jobCountry").value = job.country || "";
  document.getElementById("jobCity").value = job.city || "";
    refreshSototubuCitySelector("jobCity");
  document.getElementById("jobCompanyName").value = job.company_name || "";
  document.getElementById("jobEmploymentType").value = job.employment_type || "";
  document.getElementById("jobSalary").value = job.salary || "";
  document.getElementById("jobDescription").value = job.description || "";
  document.getElementById("jobApplicationMethod").value = job.application_method || "";

  document.getElementById("jobSubmitButton").textContent = "変更を保存する";
  document.getElementById("jobCancelEditButton").hidden = false;
  document.getElementById("jobListingPanel").hidden = false;
  document.getElementById("jobListingToggleButton").textContent = "× 閉じる";
  document.getElementById("jobListingPanel").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

detail.appendChild(editButton);
  const closeButton = document.createElement("button");
closeButton.type = "button";
closeButton.className = "jobCloseButton";
closeButton.textContent = "募集を終了する";

closeButton.addEventListener("click", async () => {
  if (!currentUser || currentUser.id !== job.user_id) return;

  if (editingJobId === job.id) {
    alert("編集中の求人です。編集を完了またはキャンセルしてください。");
    return;
  }

  if (!confirm("この求人の募集を終了しますか？求人一覧から非表示になります。")) return;

  closeButton.disabled = true;

  try {
    const { data, error } = await db
      .from("job_listings")
      .update({ status: "closed" })
      .eq("id", job.id)
      .eq("user_id", currentUserId)
      .eq("status", "open")
      .select("id");

    if (error) throw error;

    if (!data || data.length === 0) {
      throw new Error("募集を終了できませんでした。");
    }

    await loadJobListings();

  } catch (error) {
    console.error("Job close error:", error);
    alert("募集の終了に失敗しました。");
    closeButton.disabled = false;
  }
});

detail.appendChild(closeButton);
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "jobDeleteButton";
  deleteButton.textContent = "削除する";

  deleteButton.addEventListener("click", async () => {
    if (!confirm("この求人情報を削除しますか？")) return;

    deleteButton.disabled = true;

    try {
      const { data, error } = await db
        .from("job_listings")
        .delete()
        .eq("id", job.id)
        .eq("user_id", currentUserId)
        .select("id");

      if (error) throw error;

      if (!data || data.length === 0) {
        throw new Error("削除できませんでした。");
      }

      await loadJobListings();

    } catch (error) {
      console.error("Job delete error:", error);
      alert("求人情報の削除に失敗しました。");
      deleteButton.disabled = false;
    }
  });

  detail.appendChild(deleteButton);
}
  if (isAdmin && job.user_id !== currentUserId) {
  const adminDeleteButton = document.createElement("button");
  adminDeleteButton.type = "button";
  adminDeleteButton.className = "jobDeleteButton";
  adminDeleteButton.textContent = "管理者削除";

  adminDeleteButton.addEventListener("click", async () => {
    if (adminDeleteButton.disabled) return;

    if (!await checkIsAdmin()) {
      alert("管理者権限がありません。");
      return;
    }

    if (!confirm("管理者権限でこの求人情報を削除しますか？")) return;

    adminDeleteButton.disabled = true;

    try {
      const { data, error } = await db
        .from("job_listings")
        .delete()
        .eq("id", job.id)
        .select("id");

      if (error) throw error;

      if (!data || data.length === 0) {
        throw new Error("削除できませんでした。");
      }

      await loadJobListings();

    } catch (error) {
      console.error("Admin job delete error:", error);
      alert("管理者削除に失敗しました。");
      adminDeleteButton.disabled = false;
    }
  });

  detail.appendChild(adminDeleteButton);
}     
          card.appendChild(detail);
      area.appendChild(card);
    });

    if (data.length === JOB_LIST_PAGE_SIZE) {
      const lastJob = data[data.length - 1];

      const moreButton = document.createElement("button");
      moreButton.type = "button";
      moreButton.className = "jobLoadMoreButton";
      moreButton.textContent = "もっと見る（10件）";
      moreButton.style.display = "block";
      moreButton.style.margin = "16px auto";

      moreButton.addEventListener("click", async () => {
        if (moreButton.disabled) return;

        const selectedCountry =
          document.getElementById("jobsCountry").value;

      
                  const selectedCity = normalizeSototubuCity(
          selectedCountry,
          document.getElementById("jobsCity").value
        );

        moreButton.disabled = true;

        try {
          if (
            selectedCountry !== country ||
            selectedCity !== city ||
            (currentUser?.id ?? null) !== currentUserId
          ) {
            await loadJobListings();
          } else {
            await loadJobListings(lastJob);
          }
        } finally {
          if (moreButton.isConnected) {
            moreButton.disabled = false;
          }
        }
      });

      area.appendChild(moreButton);
    }

  } catch (error) {
    if (requestId !== jobListingsRequestId) return;

    console.error("Job listings load error:", error);

    if (cursor) {
      notify("求人情報の追加読み込みに失敗しました。");
    } else {
      area.textContent = "求人情報の読み込みに失敗しました。";
    }
  }
}
let myJobListingsRequestId = 0;

async function loadMyJobListings() {
  const panel = document.getElementById("myJobListingsPanel");
  const area = document.getElementById("myJobListingsArea");

  if (!panel || !area) return;

  const requestId = ++myJobListingsRequestId;

  panel.hidden = true;
  area.replaceChildren();
  const jobFormPanel = document.getElementById("jobListingPanel");
const toggleButton = document.getElementById("jobListingToggleButton");

if (jobFormPanel && (!db || !currentUser)) {
  jobFormPanel.hidden = true;
}

if (toggleButton) {
  toggleButton.hidden = !db || !currentUser;
  toggleButton.textContent = jobFormPanel && !jobFormPanel.hidden
    ? "× 閉じる"
    : "＋ 求人を掲載する";
}
  if (!db || !currentUser) return;

  const userId = currentUser.id;

  panel.hidden = false;
  area.textContent = "求人情報を読み込んでいます...";

  try {
    const { data, error } = await db
      .from("job_listings")
      .select("id, title, country, city, status, created_at, company_name, employment_type, salary, description, application_method")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(50);

    if (requestId !== myJobListingsRequestId) return;
    if (!currentUser || currentUser.id !== userId) return;

    if (error) throw error;

    area.replaceChildren();

    if (!data || data.length === 0) {
      area.textContent = "投稿した求人情報はありません。";
      return;
    }

        data.forEach(job => {
      const card = document.createElement("details");
      card.className = "myJobListingCard";

      const summary = document.createElement("summary");

      const title = document.createElement("h4");
      title.textContent = job.title;

      const location = document.createElement("p");
      location.textContent = [job.country, job.city]
        .filter(Boolean)
        .join("・");

      const status = document.createElement("p");
      status.textContent = job.status === "open"
        ? "募集中"
        : "募集終了";

      summary.appendChild(title);
      summary.appendChild(location);
      summary.appendChild(status);

      card.appendChild(summary);

      const detail = document.createElement("div");

      const fields = [
        ["会社名・店舗名", job.company_name],
        ["雇用形態", job.employment_type],
        ["給与", job.salary],
        ["仕事内容・応募条件", job.description],
        ["応募方法", job.application_method]
      ];

      fields.forEach(([label, value]) => {
        const heading = document.createElement("strong");
        heading.textContent = label;

        const paragraph = document.createElement("p");
        paragraph.textContent = value || "未記入";
        paragraph.style.whiteSpace = "pre-wrap";

        detail.appendChild(heading);
        detail.appendChild(paragraph);
      });
      const editButton = document.createElement("button");
editButton.type = "button";
editButton.className = "jobEditButton";
editButton.textContent = "編集する";

editButton.addEventListener("click", () => {
  if (!currentUser || currentUser.id !== userId) return;

  if (document.getElementById("jobSubmitButton").disabled) return;

  editingJobId = job.id;

  document.getElementById("jobTitle").value = job.title || "";
  document.getElementById("jobCountry").value = job.country || "";
  document.getElementById("jobCity").value = job.city || "";
    refreshSototubuCitySelector("jobCity");
  document.getElementById("jobCompanyName").value = job.company_name || "";
  document.getElementById("jobEmploymentType").value = job.employment_type || "";
  document.getElementById("jobSalary").value = job.salary || "";
  document.getElementById("jobDescription").value = job.description || "";
  document.getElementById("jobApplicationMethod").value = job.application_method || "";

  document.getElementById("jobSubmitButton").textContent = "変更を保存する";
  document.getElementById("jobCancelEditButton").hidden = false;
  document.getElementById("jobListingPanel").hidden = false;
  document.getElementById("jobListingToggleButton").textContent = "× 閉じる";

  document.getElementById("jobListingPanel").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

detail.appendChild(editButton);
      const statusButton = document.createElement("button");
      statusButton.type = "button";
      statusButton.className = "jobCloseButton";

      const nextStatus = job.status === "open"
        ? "closed"
        : "open";

      statusButton.textContent = job.status === "open"
        ? "募集を終了する"
        : "募集を再開する";

      statusButton.addEventListener("click", async () => {
        if (!currentUser || currentUser.id !== userId) return;

        if (!confirm(statusButton.textContent.replace(/する$/, "しますか？"))) {
          return;
        }

        statusButton.disabled = true;

        try {
          const { data: updated, error } = await db
            .from("job_listings")
            .update({ status: nextStatus })
            .eq("id", job.id)
            .eq("user_id", userId)
            .eq("status", job.status)
            .select("id")
            .single();

          if (error) throw error;
          if (!updated) throw new Error("Update failed");

          if (!currentUser || currentUser.id !== userId) return;

          await loadJobListings();

        } catch (error) {
          console.error("Job status update error:", error);
          alert("募集状態の変更に失敗しました。");
        } finally {
          statusButton.disabled = false;
        }
      });

      detail.appendChild(statusButton);
      const deleteButton = document.createElement("button");
deleteButton.type = "button";
deleteButton.className = "jobDeleteButton";
deleteButton.textContent = "削除する";

deleteButton.addEventListener("click", async () => {
  if (!currentUser || currentUser.id !== userId) return;

  if (document.getElementById("jobSubmitButton").disabled) return;

  if (!confirm("この求人情報を削除しますか？")) return;

  deleteButton.disabled = true;

  try {
    const { data, error } = await db
      .from("job_listings")
      .delete()
      .eq("id", job.id)
      .eq("user_id", userId)
      .select("id");

    if (error) throw error;

    if (!data || data.length === 0) {
      throw new Error("削除できませんでした。");
    }

    if (!currentUser || currentUser.id !== userId) return;

    if (editingJobId === job.id) {
      cancelJobEdit();
    }

    await loadJobListings();

  } catch (error) {
    console.error("My job delete error:", error);
    alert("求人情報の削除に失敗しました。");
  } finally {
    deleteButton.disabled = false;
  }
});

detail.appendChild(deleteButton);
      card.appendChild(detail);
      area.appendChild(card);
    });

  } catch (error) {
    if (requestId !== myJobListingsRequestId) return;
    if (!currentUser || currentUser.id !== userId) return;

    console.error("My job listings load error:", error);
    area.textContent = "求人情報の読み込みに失敗しました。";
  }
}
/* プロフィール画像の選択処理 */
const profileAvatarInput =
  document.getElementById("profileAvatarInput");

const saveProfileAvatarButton =
  document.getElementById("saveProfileAvatarButton");

const deleteProfileAvatarButton =
  document.getElementById("deleteProfileAvatarButton");

const profileAvatarNotice =
  document.getElementById("profileAvatarNotice");

const profileAvatarImage =
  document.getElementById("profileAvatarImage");

const profileAvatarPlaceholder =
  document.getElementById("profileAvatarPlaceholder");

let compressedProfileAvatar = null;
let isProfileAvatarBusy = false;

profileAvatarInput.addEventListener("change", async () => {
  if (isProfileAvatarBusy) return;

  compressedProfileAvatar = null;
  saveProfileAvatarButton.disabled = true;

  const file = profileAvatarInput.files[0];

  if (!file) {
    profileAvatarNotice.textContent =
      "画像は100KB以下に自動圧縮されます。";
    return;
  }

  if (!currentUser) {
    profileAvatarInput.value = "";
    profileAvatarNotice.textContent =
      "ログインしてください。";
    return;
  }

  const userId = currentUser.id;

  isProfileAvatarBusy = true;
  profileAvatarInput.disabled = true;
  deleteProfileAvatarButton.disabled = true;

  profileAvatarNotice.textContent =
    "画像を圧縮しています…";

  try {
    const compressed = await compressProfileImage(file);

    if (!currentUser || currentUser.id !== userId) {
      profileAvatarInput.value = "";
      return;
    }

    compressedProfileAvatar = compressed;

    const originalKB = Math.ceil(file.size / 1024);
    const compressedKB = Math.ceil(compressed.size / 1024);

    profileAvatarNotice.textContent =
      "圧縮完了：" + originalKB + "KB → " +
      compressedKB + "KB";

  } catch (error) {
    console.error("Profile image compression error:", error);

    compressedProfileAvatar = null;
    profileAvatarInput.value = "";

    profileAvatarNotice.textContent =
      error.message || "画像の圧縮に失敗しました。";

  } finally {
    isProfileAvatarBusy = false;
    profileAvatarInput.disabled = false;
    deleteProfileAvatarButton.disabled = false;

    saveProfileAvatarButton.disabled =
      !compressedProfileAvatar ||
      !currentUser ||
      currentUser.id !== userId;
  }
});
/* プロフィール画像の保存機能 */
saveProfileAvatarButton.addEventListener("click", async () => {
  if (isProfileAvatarBusy || !compressedProfileAvatar) {
    return;
  }

  if (!currentUser) {
    alert("ログインしてください。");
    return;
  }

  const userId = currentUser.id;
  const file = compressedProfileAvatar;

  const bucket = db.storage.from("profile-images");

  isProfileAvatarBusy = true;
  profileAvatarInput.disabled = true;
  saveProfileAvatarButton.disabled = true;
  deleteProfileAvatarButton.disabled = true;

  profileAvatarNotice.textContent =
    "画像を保存しています…";

  try {
    const { data: details, error: readError } = await db
      .from("profile_details")
      .select("avatar_path")
      .eq("user_id", userId)
      .maybeSingle();

    if (readError) throw readError;

    if (!currentUser || currentUser.id !== userId) {
      return;
    }

    const pathA = userId + "/a.jpg";
    const pathB = userId + "/b.jpg";

    const oldPath = details?.avatar_path || null;

    if (oldPath && ![pathA, pathB].includes(oldPath)) {
      throw new Error("画像の保存先が不正です。");
    }

    const newPath =
      oldPath === pathA ? pathB : pathA;
        /* 前回の保存失敗などによる未使用画像の整理 */
    const { error: cleanupError } =
      await bucket.remove([newPath]);

    if (cleanupError) throw cleanupError;

    if (!currentUser || currentUser.id !== userId) {
      return;
    }
    const { error: uploadError } = await bucket
      .upload(newPath, file, {
        contentType: "image/jpeg",
        cacheControl: "0",
        upsert: false
      });

    if (uploadError) throw uploadError;

    if (!currentUser || currentUser.id !== userId) {
      return;
    }

        if (!details) {
      const { error: insertError } = await db
        .from("profile_details")
        .insert({
          user_id: userId,
          avatar_path: newPath
        });

      if (insertError) throw insertError;

    } else {
      let updateQuery = db
        .from("profile_details")
        .update({ avatar_path: newPath })
        .eq("user_id", userId);

      if (oldPath === null) {
        updateQuery = updateQuery.is(
          "avatar_path", null
        );
      } else {
        updateQuery = updateQuery.eq(
          "avatar_path", oldPath
        );
      }

      const { data: updated, error: saveError } =
        await updateQuery.select("user_id");

      if (saveError) throw saveError;

      if (!updated || updated.length === 0) {
        throw new Error(
          "別の操作で画像情報が変更されました。"
        );
      }
    }
    if (!currentUser || currentUser.id !== userId) {
      return;
    }

    let cleanupFailed = false;

    if (oldPath) {
      const { error: deleteError } =
        await bucket.remove([oldPath]);

      if (deleteError) {
        console.error(
          "Old profile image cleanup error:",
          deleteError
        );

        cleanupFailed = true;
      }
    }

    if (!currentUser || currentUser.id !== userId) {
      return;
    }

    compressedProfileAvatar = null;
    profileAvatarInput.value = "";

    deleteProfileAvatarButton.hidden = false;

    profileAvatarNotice.textContent = cleanupFailed
      ? "画像を保存しました。古い画像の整理に失敗しました。"
      : "プロフィール画像を保存しました。";
          await loadProfileAvatar();
  } catch (error) {
    console.error("Profile image save error:", error);

    if (currentUser && currentUser.id === userId) {
      profileAvatarNotice.textContent =
        "画像の保存に失敗しました。";
    }

  } finally {
    isProfileAvatarBusy = false;
    profileAvatarInput.disabled = false;
    deleteProfileAvatarButton.disabled = false;

    saveProfileAvatarButton.disabled =
      !compressedProfileAvatar ||
      !currentUser ||
      currentUser.id !== userId;
  }
});
 /* プロフィール画像の読み込み・表示 */
let profileAvatarObjectUrl = null;
let profileAvatarRequestId = 0;

function clearProfileAvatarDisplay() {
  profileAvatarRequestId++;

  profileAvatarImage.hidden = true;
  profileAvatarImage.removeAttribute("src");

  profileAvatarPlaceholder.hidden = false;
  deleteProfileAvatarButton.hidden = true;

  if (profileAvatarObjectUrl) {
    URL.revokeObjectURL(profileAvatarObjectUrl);
    profileAvatarObjectUrl = null;
  }
}

async function loadProfileAvatar() {
  clearProfileAvatarDisplay();

  if (!currentUser) return;

  const userId = currentUser.id;
  const requestId = profileAvatarRequestId;

  try {
    const { data, error } = await db
      .from("profile_details")
      .select("avatar_path")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) throw error;

    if (
      requestId !== profileAvatarRequestId ||
      !currentUser ||
      currentUser.id !== userId
    ) {
      return;
    }

    const imagePath = data?.avatar_path;

    if (!imagePath) return;

    if (![
      userId + "/a.jpg",
      userId + "/b.jpg"
    ].includes(imagePath)) {
      throw new Error("無効な画像保存先です。");
    }

    deleteProfileAvatarButton.hidden = false;

    const { data: imageBlob, error: imageError } =
      await db.storage
        .from("profile-images")
        .download(imagePath);

    if (imageError) throw imageError;

    if (
      requestId !== profileAvatarRequestId ||
      !currentUser ||
      currentUser.id !== userId
    ) {
      return;
    }

    if (!imageBlob || imageBlob.type !== "image/jpeg") {
      throw new Error("無効な画像形式です。");
    }

    profileAvatarObjectUrl =
      URL.createObjectURL(imageBlob);

    profileAvatarImage.src = profileAvatarObjectUrl;
    profileAvatarImage.hidden = false;
    profileAvatarPlaceholder.hidden = true;

  } catch (error) {
    console.error("Profile avatar load error:", error);

    if (
      requestId === profileAvatarRequestId &&
      currentUser &&
      currentUser.id === userId
    ) {
      profileAvatarNotice.textContent =
        "プロフィール画像の読み込みに失敗しました。";
    }
  }
}
/* プロフィール画像の削除機能 */
deleteProfileAvatarButton.addEventListener("click", async () => {
  if (isProfileAvatarBusy || !currentUser) {
    return;
  }

  if (!confirm("プロフィール画像を削除しますか？")) {
    return;
  }

  const userId = currentUser.id;

  isProfileAvatarBusy = true;
  profileAvatarInput.disabled = true;
  saveProfileAvatarButton.disabled = true;
  deleteProfileAvatarButton.disabled = true;

  profileAvatarNotice.textContent =
    "画像を削除しています…";

  try {
    const { data, error: readError } = await db
      .from("profile_details")
      .select("avatar_path")
      .eq("user_id", userId)
      .maybeSingle();

    if (readError) throw readError;

    if (!currentUser || currentUser.id !== userId) {
      return;
    }

    const oldPath = data?.avatar_path;

    if (!oldPath) {
      clearProfileAvatarDisplay();

      profileAvatarNotice.textContent =
        "登録されている画像はありません。";

      return;
    }

    if (![
      userId + "/a.jpg",
      userId + "/b.jpg"
    ].includes(oldPath)) {
      throw new Error("無効な画像保存先です。");
    }

    const { data: updated, error: updateError } =
      await db
        .from("profile_details")
        .update({ avatar_path: null })
        .eq("user_id", userId)
        .eq("avatar_path", oldPath)
        .select("user_id");

    if (updateError) throw updateError;

    if (!updated || updated.length === 0) {
      throw new Error("画像情報が変更されています。");
    }

    if (!currentUser || currentUser.id !== userId) {
      return;
    }

    clearProfileAvatarDisplay();

    compressedProfileAvatar = null;
    profileAvatarInput.value = "";

    const { error: deleteError } = await db.storage
      .from("profile-images")
      .remove([oldPath]);

    if (!currentUser || currentUser.id !== userId) {
      return;
    }

    if (deleteError) {
      console.error(
        "Profile image cleanup error:",
        deleteError
      );

      profileAvatarNotice.textContent =
        "画像の登録を解除しましたが、保存ファイルの整理に失敗しました。";
    } else {
      profileAvatarNotice.textContent =
        "プロフィール画像を削除しました。";
    }

  } catch (error) {
    console.error("Profile avatar delete error:", error);

    if (currentUser && currentUser.id === userId) {
      await loadProfileAvatar();

      profileAvatarNotice.textContent =
        "画像の削除に失敗しました。";
    }

  } finally {
    isProfileAvatarBusy = false;
    profileAvatarInput.disabled = false;
    deleteProfileAvatarButton.disabled = false;

    saveProfileAvatarButton.disabled =
      !compressedProfileAvatar ||
      !currentUser ||
      currentUser.id !== userId;
  }
});
/* プロフィール自己紹介 */
const profileBioInput =
  document.getElementById("profileBioInput");

const profileBioCount =
  document.getElementById("profileBioCount");

const PROFILE_BIO_MAX_LENGTH = 200;

function updateProfileBioCount() {
  const characters = Array.from(profileBioInput.value);

  if (characters.length > PROFILE_BIO_MAX_LENGTH) {
    profileBioInput.value = characters
      .slice(0, PROFILE_BIO_MAX_LENGTH)
      .join("");
  }

  profileBioCount.textContent =
    Array.from(profileBioInput.value).length +
    " / " + PROFILE_BIO_MAX_LENGTH + "文字";
}

profileBioInput.addEventListener("input", (event) => {
  if (!event.isComposing) {
    updateProfileBioCount();
  }
});

profileBioInput.addEventListener(
  "compositionend",
  updateProfileBioCount
);
let isProfileBioLoaded = false;

function displayProfileBio(bio) {
  const bioText = typeof bio === "string" ? bio : "";

  document.getElementById("displayBio").textContent =
    bioText;

  document.getElementById("profileBioDisplay").hidden =
    !bioText.trim();

  profileBioInput.value = bioText;
  updateProfileBioCount();
}

async function loadProfileBio() {
  isProfileBioLoaded = false;
  displayProfileBio("");
  profileBioInput.disabled = true;

  if (!db || !currentUser) {
    return;
  }

  const userId = currentUser.id;

  try {
    const { data, error } = await db
      .from("profile_details")
      .select("bio")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) throw error;

    if (!currentUser || currentUser.id !== userId) {
      return;
    }

    displayProfileBio(data?.bio || "");

    isProfileBioLoaded = true;
    profileBioInput.disabled = false;

  } catch (error) {
    console.error("Profile bio load error:", error);

    if (currentUser && currentUser.id === userId) {
      profileBioCount.textContent =
        "自己紹介の読み込みに失敗しました。";
    }
  }
}
async function saveProfileBio() {
  if (!db || !currentUser) {
    throw new Error("ログインが必要です。");
  }

  if (!isProfileBioLoaded) {
    throw new Error(
      "自己紹介を読み込めていません。ページを再読み込みしてください。"
    );
  }

  const userId = currentUser.id;
  const bio = profileBioInput.value.trim();

  if (Array.from(bio).length > PROFILE_BIO_MAX_LENGTH) {
    throw new Error("自己紹介は200文字以内にしてください。");
  }

  const { error } = await db
    .from("profile_details")
    .upsert({
      user_id: userId,
      bio: bio
    }, {
      onConflict: "user_id"
    });

  if (error) throw error;

  if (!currentUser || currentUser.id !== userId) {
    return;
  }

  displayProfileBio(bio);
}
/* 他の利用者のプロフィール取得 */
async function fetchMemberProfile(userId) {
  if (!db || !currentUser) {
    throw new Error("プロフィールの閲覧にはログインが必要です。");
  }

  const viewerId = currentUser.id;

  const [basicResult, detailsResult] = await Promise.all([
    db
      .from("profiles")
      .select("name, country, city, status")
      .eq("user_id", userId)
      .maybeSingle(),

    db
      .from("profile_details")
      .select("avatar_path, bio")
      .eq("user_id", userId)
      .maybeSingle()
  ]);

  if (!currentUser || currentUser.id !== viewerId) {
    throw new Error("ログイン状態が変更されました。");
  }

  if (basicResult.error) throw basicResult.error;
  if (detailsResult.error) throw detailsResult.error;

  if (!basicResult.data) {
    throw new Error("プロフィールが見つかりませんでした。");
  }

  return {
    name: basicResult.data.name || "",
    country: basicResult.data.country || "",
    city: basicResult.data.city || "",
    status: basicResult.data.status || "",
    avatarPath: detailsResult.data?.avatar_path || null,
    bio: detailsResult.data?.bio || ""
  };
}
/* 他の利用者のプロフィール表示 */
let memberProfileAvatarUrl = null;

function clearMemberProfileContent() {
  document.getElementById("memberProfileContent")
    .replaceChildren();

  if (memberProfileAvatarUrl) {
    URL.revokeObjectURL(memberProfileAvatarUrl);
    memberProfileAvatarUrl = null;
  }
}

async function renderMemberProfile(member, isActive) {
  const content =
    document.getElementById("memberProfileContent");

  let avatarBlob = null;

  if (member.avatarPath) {
    const { data, error } = await db.storage
      .from("profile-images")
      .download(member.avatarPath);

    if (!error) {
      avatarBlob = data;
    }
  }

  if (!currentUser || !isActive()) {
    return;
  }

  clearMemberProfileContent();

  if (avatarBlob) {
    memberProfileAvatarUrl =
      URL.createObjectURL(avatarBlob);

    const avatar = document.createElement("img");
    avatar.className = "memberProfileAvatar";
    avatar.src = memberProfileAvatarUrl;
    avatar.alt = "プロフィール画像";
    content.appendChild(avatar);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "memberProfileAvatar";
    placeholder.textContent = "👤";
    placeholder.style.fontSize = "48px";
    placeholder.style.lineHeight = "96px";
    content.appendChild(placeholder);
  }

  const name = document.createElement("h3");
  name.textContent = member.name;
  content.appendChild(name);

  const location = document.createElement("p");
  location.textContent =
    [member.country, member.city]
      .filter(Boolean)
      .join("・");
  content.appendChild(location);

  const status = document.createElement("p");
  status.textContent = member.status;
  content.appendChild(status);

  if (member.bio.trim()) {
    const bio = document.createElement("div");
    bio.className = "memberProfileBio";
    bio.textContent = member.bio;
    content.appendChild(bio);
  }
}
/* プロフィール閲覧画面の開閉 */
const memberProfileDialog =
  document.getElementById("memberProfileDialog");

let memberProfileRequestId = 0;

async function openMemberProfile(userId) {
  if (!db || !currentUser) {
    notify("プロフィールの閲覧にはログインが必要です。");
    return;
  }

  const viewerId = currentUser.id;
  const requestId = ++memberProfileRequestId;

  const isActive = () =>
    memberProfileDialog.open &&
    currentUser?.id === viewerId &&
    memberProfileRequestId === requestId;

  clearMemberProfileContent();

  const content =
    document.getElementById("memberProfileContent");

  content.textContent = "読み込み中…";

  if (!memberProfileDialog.open) {
    memberProfileDialog.showModal();
  }

  try {
    const member = await fetchMemberProfile(userId);

    if (!isActive()) return;

    await renderMemberProfile(member, isActive);

  } catch (error) {
    console.error("Member profile error:", error);

    if (isActive()) {
      content.textContent =
        "プロフィールを読み込めませんでした。";
    }
  }
}

document.getElementById("closeMemberProfile")
  .addEventListener("click", () => {
    memberProfileDialog.close();
  });

memberProfileDialog.addEventListener("close", () => {
  memberProfileRequestId++;
  clearMemberProfileContent();
});
/* 仕事探し：都市選択欄の初期化 */
initializeSototubuCitySelector(
  "jobsCountry", "jobsCity"
);

initializeSototubuCitySelector(
  "jobCountry", "jobCity"
);
/* 部屋探し：都市選択欄の初期化 */
initializeSototubuCitySelector(
  "housingCountry", "housingCity"
);
/* 部屋探し：投稿・編集画面の都市選択欄 */
initializeSototubuCitySelector(
  "housingPostCountry", "housingPostCity"
);

initializeSototubuCitySelector(
  "housingEditCountry", "housingEditCity"
);
/* 売り買い：都市選択欄の初期化 */
initializeSototubuCitySelector(
  "marketCountry", "marketCity"
);

initializeSototubuCitySelector(
  "marketEditCountry", "marketEditCity"
);
/* イベント：都市選択欄の初期化 */
initializeSototubuCitySelector(
  "eventCountry", "eventCity"
);
/* プロフィール：都市選択欄の初期化 */
initializeSototubuCitySelector(
  "country", "city"
);
/* 世界のつぶやき：通知の自動更新 */

function syncWorldNotificationsOnPage() {
  if (!db || !currentUser) {
    clearWorldNotifications();
    return;
  }

  if (document.hidden) return;

  if (
    window.location.hash === "#world" &&
    currentRoomId === null &&
    !postsArea.hidden
  ) {
    void loadPosts();
  } else {
    void refreshWorldNotifications();
  }
}

/* ページ移動時の更新 */
window.addEventListener(
  "hashchange",
  syncWorldNotificationsOnPage
);

/* サイトを再び開いた際の更新 */
document.addEventListener(
  "visibilitychange",
  () => {
    if (!document.hidden) {
      syncWorldNotificationsOnPage();
    }
  }
);

/* 60秒ごとの新着確認 */
setInterval(() => {
  if (!db || !currentUser || document.hidden) {
    return;
  }

  void refreshWorldNotifications();
}, 60000);
