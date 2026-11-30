"use strict";

console.log("[offscreen] loaded. typeof showDirectoryPicker =", typeof self.showDirectoryPicker);
console.log("[offscreen] typeof indexedDB =", typeof indexedDB);

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type !== "do-offscreen-write") return false;

  (async () => {
    try {
      const handle = await FsProbe.getHandle();
      if (!handle) throw new Error("IDB 中无 handle，请先在 popup 点 [1]");
      const perm = await FsProbe.queryPerm(handle);
      console.log("[offscreen] queryPermission =", perm);
      const path = await FsProbe.writeTestFile(handle, "probe-offscreen-" + Date.now() + ".txt");
      sendResponse({ ok: true, path });
    } catch (e) {
      console.error("[offscreen] write failed:", e);
      sendResponse({ ok: false, error: e.name + " - " + e.message });
    }
  })();
  return true;
});
