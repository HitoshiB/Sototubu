const SUPABASE_URL = "https://hwkqinchcycbxnkdy oqm.supabase.co".replace(" ", "");

const SUPABASE_KEY = "sb_publishable_zIczHQ6l22PwstM_9SqiXQ_rK0GLD-8";

const resetMessage =
  document.getElementById("resetMessage");

const resetForm =
  document.getElementById("resetPasswordForm");

const resetSubmit =
  document.getElementById("resetPasswordSubmit");

let recoveryReady = false;

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

/* 再設定リンクの確認 */
db.auth.onAuthStateChange((event, session) => {
  if (event === "PASSWORD_RECOVERY" && session) {
    recoveryReady = true;

    resetMessage.textContent =
      "新しいパスワードを入力してください。";

    resetForm.hidden = false;
    resetSubmit.disabled = false;
  }
});

/* 無効なリンクへの対応 */
setTimeout(() => {
  if (!recoveryReady) {
    resetMessage.textContent =
      "再設定リンクが無効、または有効期限切れです。ログイン画面から再度お申し込みください。";
  }
}, 10000);

/* 新しいパスワードの保存 */
resetForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!recoveryReady || resetSubmit.disabled) {
    return;
  }

  const password =
    document.getElementById("newPassword").value;

  const confirmation =
    document.getElementById("confirmPassword").value;

  if (password.length < 8) {
    alert("パスワードは8文字以上にしてください。");
    return;
  }

  if (password !== confirmation) {
    alert("確認用パスワードが一致していません。");
    return;
  }

  resetSubmit.disabled = true;

  try {
    const { error } = await db.auth.updateUser({
      password: password
    });

    if (error) throw error;

    recoveryReady = false;
    resetForm.reset();
    resetForm.hidden = true;

    resetMessage.textContent =
      "パスワードの変更が完了しました。";

    const { error: signOutError } =
      await db.auth.signOut();

    if (signOutError) {
      resetMessage.textContent =
        "パスワードは変更されましたが、ログアウトに失敗しました。";
      return;
    }

    alert("新しいパスワードでログインしてください。");

        window.location.replace("./");

  } catch (error) {
    resetMessage.textContent =
      "パスワードを変更できませんでした。再度お試しください。";

    resetSubmit.disabled = false;
  }
});
