const copyButton = document.querySelector("#copy-hash");
const hashValue = document.querySelector("#sha-value");
const copyStatus = document.querySelector("#copy-status");

copyButton?.addEventListener("click", async () => {
  const value = hashValue?.textContent?.trim();
  if (!value || value.includes("@@")) return;
  try {
    await navigator.clipboard.writeText(value);
    copyStatus.textContent = "SHA-256をコピーしました。";
  } catch {
    copyStatus.textContent = "コピーできませんでした。SHA-256を選択してコピーしてください。";
  }
});
