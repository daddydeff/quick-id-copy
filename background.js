"use strict";

function idFromUrl(url) {
  try {
    return new URL(url).searchParams.get("id");
  } catch {
    return null;
  }
}

function flashBadge(text, color) {
  browser.browserAction.setBadgeBackgroundColor({ color });
  browser.browserAction.setBadgeText({ text });
  setTimeout(() => browser.browserAction.setBadgeText({ text: "" }), 2000);
}

// Runs inside the page. activeTab grants this right after the shortcut or
// toolbar click; it silently fails on pages like about:*.
function toastInPage(text) {
  const el = document.createElement("div");
  el.textContent = text;
  Object.assign(el.style, {
    position: "fixed", top: "16px", right: "16px", zIndex: "2147483647",
    padding: "8px 14px", borderRadius: "8px",
    background: "rgba(20,20,20,0.9)", color: "#fff",
    font: "600 14px/1.3 -apple-system, BlinkMacSystemFont, sans-serif",
    boxShadow: "0 4px 14px rgba(0,0,0,0.3)", pointerEvents: "none",
    transition: "opacity 0.3s",
  });
  (document.body || document.documentElement).appendChild(el);
  setTimeout(() => (el.style.opacity = "0"), 1200);
  setTimeout(() => el.remove(), 1500);
}

function showToast(tabId, text) {
  browser.scripting
    .executeScript({ target: { tabId }, func: toastInPage, args: [text] })
    .catch(() => {});
}

async function copyFromActiveTab() {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.url) return;

  const id = idFromUrl(tab.url);
  if (!id) {
    flashBadge("–", "#c62828");
    showToast(tab.id, "No id in URL");
    return;
  }
  await navigator.clipboard.writeText(id);
  flashBadge(id.slice(0, 4), "#2e7d32");
  showToast(tab.id, `Copied id ${id}`);
}

browser.commands.onCommand.addListener((command) => {
  if (command === "copy-id") copyFromActiveTab();
});

browser.browserAction.onClicked.addListener(() => copyFromActiveTab());
