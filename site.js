function enableCopy(buttonId, statusId, value, label, fallback) {
  const button = document.getElementById(buttonId);
  if (!button || !value) return;
  button.hidden = false;
  button.addEventListener("click", async () => {
    const status = document.getElementById(statusId);
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = label + "をコピーしました。";
    } catch {
      status.textContent = "コピーできませんでした。" + fallback;
    }
  });
}

enableCopy("copy-hash", "copy-status", document.getElementById("sha-value")?.textContent.trim(),
  "SHA-256", "SHA-256を選択してコピーしてください。");
enableCopy("copy-url", "url-status", document.querySelector('.switcher a[aria-current="page"]')?.href,
  "このページのURL", "アドレスバーからURLをコピーしてください。");

// Bookmarks from the original single-page site may point inside a disclosure.
const iphoneFragments = new Set([
  "download", "release-title", "sha-value", "copy-hash", "copy-status",
  "install", "install-title", "update", "update-title", "sidestore-guide",
]);
const devicePages = new Map([
  ["iphone", "iphone.html"], ["ios", "iphone.html"], ["android", "android.html"],
  ["android-download", "android.html#download"],
  ["install-android", "android.html#install"], ["update-android", "android.html#update"],
]);

function showDestination() {
  const id = window.location.hash.slice(1);
  if (!id) return;
  if (document.body.classList.contains("home")) {
    const page = iphoneFragments.has(id) ? "iphone.html#" + id : devicePages.get(id);
    if (page) window.location.replace(page);
    return;
  }
  const target = document.getElementById(id);
  const details = target?.closest("details");
  if (details) {
    details.open = true;
    target.scrollIntoView();
  }
}

showDestination();
window.addEventListener("hashchange", showDestination);
