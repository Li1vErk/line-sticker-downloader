(function () {
  "use strict";

  // 只在商店列表页 / 搜索页 / 分类页运行（product 详情页由 content.js 接管）。
  // 目的：用户在这些页面找不到下载器时，告诉他去贴纸包详情页。
  const HINT_DISMISS_KEY = "line-store-hint-dismissed";

  const isProductPage = () =>
    /\/(stickershop|emojishop)\/product\//.test(location.pathname);

  const TEXT = {
    zh: "想批量下载？进入任意一个贴纸包详情页，下载器就会出现",
    "zh-TW": "想批量下載？進入任一個貼圖包詳情頁，下載器就會出現",
    ja: "まとめてダウンロード？任意のステッカーパック詳細ページでダウンローダーが表示されます",
    ko: "일괄 다운로드？아무 스티커 팩 상세 페이지에서 다운로더가 나타납니다",
    en: "Want to download in bulk? Open any sticker pack's product page and the downloader will appear",
  };

  // 与 content.js 保持同一套优先级：用户手动选择 > 浏览器语言 > 网页语言
  const detectLang = () => {
    const saved = localStorage.getItem("line-downloader-lang");
    if (saved && TEXT[saved]) return saved;

    const norm = (tag) => {
      if (!tag) return "";
      // zh-TW / zh-HK / zh-MO / zh-Hant 统一走繁体文案
      if (/^zh[-_]?(hant|tw|hk|mo)\b/i.test(tag)) return "zh-TW";
      if (tag.startsWith("zh")) return "zh";
      if (tag.startsWith("ja")) return "ja";
      if (tag.startsWith("ko")) return "ko";
      return "";
    };

    const byBrowser = norm(navigator.language || navigator.userLanguage || "");
    if (byBrowser) return byBrowser;

    const pageLang = document.documentElement.lang || "";
    const byPage = norm(pageLang);
    if (byPage) return byPage;

    return "en";
  };

  let banner = null;

  const removeBanner = () => {
    if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
    banner = null;
  };

  const showBanner = () => {
    if (banner || isProductPage()) return;
    if (localStorage.getItem(HINT_DISMISS_KEY)) return;

    banner = document.createElement("div");
    banner.id = "line-store-hint";
    banner.style.cssText = `
      position: fixed;
      left: 50%;
      bottom: 22px;
      transform: translateX(-50%) translateY(8px);
      z-index: 2147483000;
      display: flex;
      align-items: center;
      gap: 10px;
      max-width: min(92vw, 460px);
      padding: 11px 12px 11px 14px;
      background: #fff;
      border: 1px solid #e3eaff;
      border-radius: 12px;
      box-shadow: 0 8px 28px rgba(80, 90, 140, 0.2);
      font-family: -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif;
      font-size: 13px;
      line-height: 1.5;
      color: #5f77d6;
      opacity: 0;
      transition: opacity 0.3s ease, transform 0.3s ease;
    `;

    const icon = document.createElement("span");
    icon.style.cssText = `
      width: 24px;
      height: 24px;
      border-radius: 50%;
      flex-shrink: 0;
      background: linear-gradient(135deg, #94a8ff 0%, #ffc7e2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
    `;
    icon.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><polyline points="8 11 12 15 16 11"/><path d="M4 17v3h16v-3"/></svg>`;

    const txt = document.createElement("span");
    txt.style.flex = "1";
    txt.textContent = TEXT[detectLang()] || TEXT.en;

    const close = document.createElement("span");
    close.textContent = "×";
    close.setAttribute("role", "button");
    close.setAttribute("aria-label", "close");
    close.style.cssText = `
      color: #aab;
      cursor: pointer;
      font-size: 17px;
      line-height: 1;
      padding: 0 3px;
      flex-shrink: 0;
    `;
    close.addEventListener("click", () => {
      localStorage.setItem(HINT_DISMISS_KEY, "1");
      removeBanner();
    });

    banner.appendChild(icon);
    banner.appendChild(txt);
    banner.appendChild(close);
    document.body.appendChild(banner);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        banner.style.opacity = "1";
        banner.style.transform = "translateX(-50%) translateY(0)";
      });
    });
    // rAF 兜底：某些环境（后台标签页/无头）rAF 不触发，延时强制显示
    setTimeout(() => {
      if (!banner) return;
      banner.style.opacity = "1";
      banner.style.transform = "translateX(-50%) translateY(0)";
    }, 120);
  };

  // SPA 导航兜底：LINE 商店在列表页与详情页之间切换可能不刷新页面，
  // 进入详情页后把提示条收掉（此时 content.js 可能需要刷新才加载，但至少不误导）。
  const watchNavigation = () => {
    const check = () => {
      if (isProductPage()) {
        removeBanner();
      } else if (!banner && !localStorage.getItem(HINT_DISMISS_KEY)) {
        showBanner();
      }
    };
    window.addEventListener("popstate", check);
    const wrap = (name) => {
      const orig = history[name];
      if (typeof orig !== "function") return;
      history[name] = function () {
        const r = orig.apply(this, arguments);
        setTimeout(check, 60);
        return r;
      };
    };
    wrap("pushState");
    wrap("replaceState");
  };

  const start = () => {
    showBanner();
    watchNavigation();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
