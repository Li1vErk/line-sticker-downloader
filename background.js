// 存储待完成的下载任务：downloadId -> { sendResponse, filename }
// 注意：MV3 service worker 空闲时会被浏览器终止，此 Map 不跨 worker 生命周期持久。
// 若 worker 在下载完成前重启，onChanged 回调里将找不到对应条目 —— 此时直接忽略，
// content.js 侧的下载 Promise 设有超时兜底，不会因此永久卡住。
const pendingDownloads = new Map();

// 监听下载状态变化
chrome.downloads.onChanged.addListener((delta) => {
  const downloadId = delta.id;
  const pending = pendingDownloads.get(downloadId);
  if (!pending) return;

  // 下载完成
  if (delta.state && delta.state.current === "complete") {
    console.log("Download completed:", downloadId, pending.filename);
    pending.sendResponse({
      success: true,
      downloadId: downloadId,
      status: "complete",
    });
    pendingDownloads.delete(downloadId);
  }
  // 下载中断/失败
  else if (delta.state && delta.state.current === "interrupted") {
    const error = delta.error ? delta.error.current : "interrupted";
    console.error("Download interrupted:", downloadId, pending.filename, error);
    pending.sendResponse({
      success: false,
      error: error,
      downloadId: downloadId,
    });
    pendingDownloads.delete(downloadId);
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "download") {
    const { url, filename } = request;

    chrome.downloads.download(
      {
        url: url,
        filename: filename,
        saveAs: false,
      },
      (downloadId) => {
        if (chrome.runtime.lastError) {
          console.error("Download failed:", chrome.runtime.lastError);
          sendResponse({
            success: false,
            error: chrome.runtime.lastError.message,
          });
        } else {
          console.log("Download started:", downloadId, filename);
          // 不立即响应，等下载真正完成
          pendingDownloads.set(downloadId, {
            sendResponse: sendResponse,
            filename: filename,
            startTime: Date.now(),
          });
        }
      },
    );

    return true; // 保持消息通道开放，等待异步响应
  }

  if (request.action === "downloadBlob") {
    const { blobUrl, filename } = request;

    chrome.downloads.download(
      {
        url: blobUrl,
        filename: filename,
        saveAs: false,
      },
      (downloadId) => {
        if (chrome.runtime.lastError) {
          console.error("Blob download failed:", chrome.runtime.lastError);
          sendResponse({
            success: false,
            error: chrome.runtime.lastError.message,
          });
        } else {
          console.log("Blob download started:", downloadId, filename);
          // 不立即响应，等下载真正完成
          pendingDownloads.set(downloadId, {
            sendResponse: sendResponse,
            filename: filename,
            startTime: Date.now(),
          });
        }
      },
    );

    return true;
  }
});
