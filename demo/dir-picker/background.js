"use strict";

importScripts("idb-helper.js");

console.log("[bg] FS probe service worker started");
console.log("[bg] typeof showDirectoryPicker =", typeof self.showDirectoryPicker);
console.log("[bg] typeof indexedDB =", typeof indexedDB);

async function ensureOffscreen() {
  const existing = await chrome.offscreen.hasDocument();
  if (!existing) {
    await chrome.offscreen.createDocument({
      url: "offscreen.html",
      reasons: ["BLOBS"],
      justification: "Test File System Access API write from offscreen document",
    });
  }
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  console.log("[bg] message:", JSON.stringify(msg));

  if (msg.type === "sw-write") {
    (async () => {
      try {
        const handle = await FsProbe.getHandle();
        if (!handle) throw new Error("IDB 中无 handle，请先在 popup 点 [1]");
        const perm = await FsProbe.queryPerm(handle);
        console.log("[bg] queryPermission =", perm);
        const path = await FsProbe.writeTestFile(handle, "probe-sw-" + Date.now() + ".txt");
        sendResponse({ ok: true, path });
      } catch (e) {
        console.error("[bg] SW write failed:", e);
        sendResponse({ ok: false, error: e.name + " - " + e.message });
      }
    })();
    return true;
  }

  if (msg.type === "offscreen-write") {
    (async () => {
      try {
        await ensureOffscreen();
        // 转发给 offscreen document 执行实际写入，拿到结果后回复 popup
        chrome.runtime.sendMessage({ type: "do-offscreen-write" }, (resp) => {
          if (chrome.runtime.lastError) {
            sendResponse({ ok: false, error: "转发失败: " + chrome.runtime.lastError.message });
          } else {
            sendResponse(resp);
          }
        });
      } catch (e) {
        console.error("[bg] ensureOffscreen failed:", e);
        sendResponse({ ok: false, error: e.name + " - " + e.message });
      }
    })();
    return true;
  }

  // 忽略 offscreen 内部转发的消息（background 自己也会收到广播）
  if (msg.type === "do-offscreen-write") {
    return false;
  }
});
