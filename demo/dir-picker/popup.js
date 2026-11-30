"use strict";

const logEl = document.getElementById("log");
function log(msg, cls) {
  const line = document.createElement("div");
  if (cls) line.className = cls;
  line.textContent = new Date().toLocaleTimeString() + "  " + msg;
  logEl.appendChild(line);
  logEl.scrollTop = logEl.scrollHeight;
  console.log(msg);
}

function stamp() {
  return new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
}

// 1. popup 内直接 showDirectoryPicker（用户手势上下文）→ 存 IDB → 写入
document.getElementById("btn-pick").addEventListener("click", async () => {
  try {
    log("[1] typeof showDirectoryPicker = " + typeof window.showDirectoryPicker);
    const handle = await window.showDirectoryPicker({ mode: "readwrite" });
    log("[1] 选中目录: " + FsProbe.nameOf(handle), "ok");
    await FsProbe.saveHandle(handle);
    log("[1] handle 已存入 IndexedDB", "ok");
    const p = await FsProbe.queryPerm(handle);
    log("[1] queryPermission = " + p, p === "granted" ? "ok" : "warn");
    const path = await FsProbe.writeTestFile(handle, "probe-popup-" + stamp() + ".txt");
    log("[1] 写入成功: " + path, "ok");
  } catch (e) {
    log("[1] 失败: " + e.name + " - " + e.message, "bad");
  }
});

// 2. 从 IDB 取回 handle 写入（验证持久化 + 序列化是否保留权限）
document.getElementById("btn-idb-write").addEventListener("click", async () => {
  try {
    const handle = await FsProbe.getHandle();
    if (!handle) { log("[2] IDB 中无 handle，请先点 [1]", "warn"); return; }
    log("[2] 取回 handle: " + FsProbe.nameOf(handle));
    log("[2] typeof getDirectoryHandle = " + typeof handle.getDirectoryHandle);
    log("[2] typeof createWritable(通过文件) 待测");
    const p = await FsProbe.queryPerm(handle);
    log("[2] queryPermission = " + p, p === "granted" ? "ok" : "warn");
    const path = await FsProbe.writeTestFile(handle, "probe-idb-" + stamp() + ".txt");
    log("[2] 写入成功: " + path, "ok");
  } catch (e) {
    log("[2] 失败: " + e.name + " - " + e.message, "bad");
  }
});

// 3. 仅检查权限，不写入
document.getElementById("btn-check-perm").addEventListener("click", async () => {
  try {
    const handle = await FsProbe.getHandle();
    const p = await FsProbe.queryPerm(handle);
    log("[3] queryPermission = " + p, p === "granted" ? "ok" : "warn");
  } catch (e) {
    log("[3] 失败: " + e.name + " - " + e.message, "bad");
  }
});

// 4. requestPermission（必须在用户手势中，popup 点击满足）
document.getElementById("btn-req-perm").addEventListener("click", async () => {
  try {
    const handle = await FsProbe.getHandle();
    if (!handle) { log("[4] IDB 中无 handle", "warn"); return; }
    log("[4] typeof requestPermission = " + typeof handle.requestPermission);
    const p = await FsProbe.requestPerm(handle);
    log("[4] requestPermission = " + p, p === "granted" ? "ok" : "bad");
  } catch (e) {
    log("[4] 失败: " + e.name + " - " + e.message, "bad");
  }
});

// 5. 让 background service worker 取 handle 写入（关键验证点）
document.getElementById("btn-sw-write").addEventListener("click", async () => {
  try {
    log("[5] 向 background 发送 write 请求...");
    chrome.runtime.sendMessage({ type: "sw-write" }, (resp) => {
      if (chrome.runtime.lastError) {
        log("[5] 通道错误: " + chrome.runtime.lastError.message, "bad");
        return;
      }
      if (resp && resp.ok) log("[5] SW 写入成功: " + resp.path, "ok");
      else log("[5] SW 写入失败: " + (resp && resp.error), "bad");
    });
  } catch (e) {
    log("[5] 失败: " + e.name + " - " + e.message, "bad");
  }
});

// 6. 让 offscreen document 取 handle 写入（background 方案 C 的备选）
document.getElementById("btn-offscreen-write").addEventListener("click", async () => {
  try {
    log("[6] 请求 background 创建 offscreen 并写入...");
    chrome.runtime.sendMessage({ type: "offscreen-write" }, (resp) => {
      if (chrome.runtime.lastError) {
        log("[6] 通道错误: " + chrome.runtime.lastError.message, "bad");
        return;
      }
      if (resp && resp.ok) log("[6] offscreen 写入成功: " + resp.path, "ok");
      else log("[6] offscreen 写入失败: " + (resp && resp.error), "bad");
    });
  } catch (e) {
    log("[6] 失败: " + e.name + " - " + e.message, "bad");
  }
});

// 清空 handle
document.getElementById("btn-clear").addEventListener("click", async () => {
  try {
    await FsProbe.clearHandle();
    log("已清空 IndexedDB 中的 handle", "ok");
  } catch (e) {
    log("清空失败: " + e.message, "bad");
  }
});

log("探针就绪。先点 [1] 选文件夹。");
