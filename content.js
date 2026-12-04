(function () {
  "use strict";

  // ========== 多语言系统 ==========
  const I18N = {
    zh: {
      name: "简体中文",
      enableMode: "开启下载模式",
      disableMode: "下载模式已开启",
      selectAll: "全选",
      deselectAll: "清空选择",
      invertSelection: "反选",
      downloadSelected: "下载选中",
      downloadStatic: "仅静态图",
      downloadAnimated: "仅动态图",
      downloadBoth: "静态+动态",
      noSelection: "请先勾选要下载的贴纸",
      done: "下载完成！",
      doneWithFail: "下载完成！{success}成功 {fail}失败",
      downloading: "下载中",
      converting: "转换GIF中",
      gifOption: "动态图转为GIF",
      panelTitle: "LINE Sticker 下载器",
      langLabel: "语言",
      progress: "{current}/{total}",
      bubbleLabel: "LINE 下载器",
      tipShortcuts: "Ctrl+A 全选 · Shift+点击 连选 · ESC 关闭",
      tipDrag: "拖动可移动位置",
      gifHelp:
        "<b>勾选</b>：转为 GIF，兼容性最好<br><b>不勾选</b>：下载 APNG，画质更优但部分平台无法显示动画",
      guideStep1: "勾选贴纸",
      guideStep2: "点下载",
      storeHint: "想批量下载？进入任意一个贴纸包详情页，下载器就会出现",
      selectTitle: "选择贴图",
      selectedCount: "已选 {n} / {t}",
      typeLabel: "下载类型",
    },
    "zh-TW": {
      name: "繁體中文",
      enableMode: "開啟下載模式",
      disableMode: "下載模式已開啟",
      selectAll: "全選",
      deselectAll: "清空選擇",
      invertSelection: "反選",
      downloadSelected: "下載選取項目",
      downloadStatic: "僅靜態圖",
      downloadAnimated: "僅動態圖",
      downloadBoth: "靜態+動態",
      noSelection: "請先勾選要下載的貼圖",
      done: "下載完成！",
      doneWithFail: "下載完成！{success}成功 {fail}失敗",
      downloading: "下載中",
      converting: "轉換GIF中",
      gifOption: "動態圖轉為GIF",
      panelTitle: "LINE Sticker 下載器",
      langLabel: "語言",
      progress: "{current}/{total}",
      bubbleLabel: "LINE 下載器",
      tipShortcuts: "Ctrl+A 全選 · Shift+點擊 連選 · ESC 關閉",
      tipDrag: "拖動可移動位置",
      gifHelp:
        "<b>勾選</b>：轉為 GIF，相容性最好<br><b>不勾選</b>：下載 APNG，畫質更優但部分平台無法顯示動畫",
      guideStep1: "勾選貼圖",
      guideStep2: "點下載",
      storeHint: "想批量下載？進入任一個貼圖包詳情頁，下載器就會出現",
      selectTitle: "選擇貼圖",
      selectedCount: "已選 {n} / {t}",
      typeLabel: "下載類型",
    },
    ja: {
      name: "日本語",
      enableMode: "ダウンロードモード開始",
      disableMode: "ダウンロードモードがオン",
      selectAll: "すべて選択",
      deselectAll: "選択をクリア",
      invertSelection: "選択反転",
      downloadSelected: "選択したものをダウンロード",
      downloadStatic: "静止画のみ",
      downloadAnimated: "動画のみ",
      downloadBoth: "静止画+動画",
      noSelection: "ダウンロードするステッカーを選択してください",
      done: "ダウンロード完了！",
      doneWithFail: "ダウンロード完了！{success}成功 {fail}失敗",
      downloading: "ダウンロード中",
      converting: "GIF変換中",
      gifOption: "動画をGIFに変換",
      panelTitle: "LINE Sticker\nダウンローダー",
      langLabel: "言語",
      progress: "{current}/{total}",
      bubbleLabel: "LINE ダウンローダー",
      tipShortcuts: "Ctrl+A 全選択 · Shift+クリック 範囲選択 · ESC 閉じる",
      tipDrag: "ドラッグで移動",
      gifHelp:
        "<b>チェック</b>：GIF に変換、互換性最高<br><b>チェックなし</b>：APNG ダウンロード、画質優秀だが一部プラットフォームで動作しない",
      guideStep1: "ステッカーを選択",
      guideStep2: "ダウンロード",
      storeHint:
        "まとめてダウンロード？任意のステッカーパック詳細ページでダウンローダーが表示されます",
      selectTitle: "ステッカーを選択",
      selectedCount: "選択 {n} / {t}",
      typeLabel: "ダウンロード形式",
    },
    en: {
      name: "English",
      enableMode: "Enable Download Mode",
      disableMode: "Download Mode On",
      selectAll: "Select All",
      deselectAll: "Clear Selection",
      invertSelection: "Invert",
      downloadSelected: "Download Selected",
      downloadStatic: "Static Only",
      downloadAnimated: "Animated Only",
      downloadBoth: "Both",
      noSelection: "Please select stickers first",
      done: "Download complete!",
      doneWithFail: "Download complete! {success} success {fail} failed",
      downloading: "Downloading",
      converting: "Converting to GIF",
      gifOption: "Convert animation to GIF",
      panelTitle: "LINE Sticker Downloader",
      langLabel: "Language",
      progress: "{current}/{total}",
      bubbleLabel: "LINE Downloader",
      tipShortcuts: "Ctrl+A Select All · Shift+Click Range · ESC Close",
      tipDrag: "Drag to move",
      gifHelp:
        "<b>Checked</b>: Convert to GIF, best compatibility<br><b>Unchecked</b>: Download APNG, better quality but some platforms cannot play animation",
      guideStep1: "Select stickers",
      guideStep2: "Download",
      storeHint:
        "Want to download in bulk? Open any sticker pack's product page and the downloader will appear",
      selectTitle: "Select Stickers",
      selectedCount: "Selected {n} / {t}",
      typeLabel: "Download Type",
    },
    ko: {
      name: "한국어",
      enableMode: "다운로드 모드 시작",
      disableMode: "다운로드 모드 켜짐",
      selectAll: "모두 선택",
      deselectAll: "선택 초기화",
      invertSelection: "선택 반전",
      downloadSelected: "선택 항목 다운로드",
      downloadStatic: "정적 이미지만",
      downloadAnimated: "동적 이미지만",
      downloadBoth: "정적+동적",
      noSelection: "다운로드할 스티커를 선택해주세요",
      done: "다운로드 완료!",
      doneWithFail: "다운로드 완료! {success} 성공 {fail} 실패",
      downloading: "다운로드 중",
      converting: "GIF 변환 중",
      gifOption: "동적 이미지를 GIF로 변환",
      panelTitle: "LINE Sticker 다운로더",
      langLabel: "언어",
      progress: "{current}/{total}",
      bubbleLabel: "LINE 다운로더",
      tipShortcuts: "Ctrl+A 전체 선택 · Shift+클릭 범위 · ESC 닫기",
      tipDrag: "드래그로 이동",
      gifHelp:
        "<b>체크</b>：GIF로 변환, 호환성 최고<br><b>체크 해제</b>：APNG 다운로드, 화질 우수하지만 일부 플랫폼에서 동작하지 않음",
      guideStep1: "스티커 선택",
      guideStep2: "다운로드",
      storeHint:
        "일괄 다운로드？아무 스티커 팩 상세 페이지에서 다운로더가 나타납니다",
      selectTitle: "스티커 선택",
      selectedCount: "선택 {n} / {t}",
      typeLabel: "다운로드 형식",
    },
  };

  // 检测语言优先级：用户手动选择 > 浏览器语言 > 网页语言
  // 繁体归一化：zh-TW / zh-HK / zh-MO / zh-Hant 一律走 zh-TW 文案
  const isTraditionalZh = (tag) => /^zh[-_]?(hant|tw|hk|mo)\b/i.test(tag);

  const detectLang = () => {
    const savedLang = localStorage.getItem("line-downloader-lang");
    if (savedLang && I18N[savedLang]) return savedLang;

    const browserLang = navigator.language || navigator.userLanguage || "";
    if (isTraditionalZh(browserLang)) return "zh-TW";
    if (browserLang.startsWith("zh")) return "zh";
    if (browserLang.startsWith("ja")) return "ja";
    if (browserLang.startsWith("ko")) return "ko";

    const pageLang = document.documentElement.lang || "";
    if (isTraditionalZh(pageLang)) return "zh-TW";
    if (pageLang.includes("zh")) return "zh";
    if (pageLang.includes("ja")) return "ja";
    if (pageLang.includes("ko")) return "ko";

    return "en";
  };

  let currentLang = detectLang();
  let TEXT = I18N[currentLang];

  const fmt = (str, vars) => {
    return str.replace(/\{(\w+)\}/g, (_, key) =>
      vars[key] !== undefined ? vars[key] : `{${key}}`,
    );
  };

  let downloadMode = false;
  let selectedTypes = "both";
  let convertToGif = false;
  let lastCheckedIndex = -1;
  // 分段控件在面板隐藏时量不到宽度，展开/换语言后需要补一次定位
  let syncTypeSegment = null;

  // ========== 已下载标记（当前页面会话，刷新清除）==========
  const downloadedMap = new Map(); // stickerId -> Set(['png', 'gif'])

  // ========== 气泡状态 ==========
  let isExpanded = false;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let bubbleStartX = 0;
  let bubbleStartY = 0;
  const DRAG_THRESHOLD = 5;

  // ========== 位置记忆 ==========
  const BUBBLE_POS_KEY = "line-bubble-pos";
  // 首次引导是否已完成（勾选过任意贴纸即视为完成）
  const GUIDE_SEEN_KEY = "line-downloader-guide-seen";

  const getSavedPos = () => {
    try {
      const saved = localStorage.getItem(BUBBLE_POS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return null;
  };

  const savePos = (x, y, side) => {
    localStorage.setItem(BUBBLE_POS_KEY, JSON.stringify({ x, y, side }));
  };

  // ========== 初始化 ==========
  const init = () => {
    if (document.querySelector("#line-bubble-container")) return;

    const items = document.querySelectorAll(".FnStickerPreviewItem");
    if (items.length === 0) {
      setTimeout(init, 800);
      return;
    }
    addBubbleAndPanel();
  };

  // ========== 模式切换 ==========
  const toggleMode = () => {
    downloadMode = !downloadMode;
    const panel = document.querySelector("#line-panel");
    const bubble = document.querySelector("#line-bubble");
    const statusText = document.querySelector("#line-status-text");
    const statusDot = document.querySelector("#line-status-dot");

    if (downloadMode) {
      addCheckboxes();
      if (panel) panel.classList.add("mode-active");
      if (bubble) bubble.classList.add("mode-on");
      if (statusText) statusText.textContent = TEXT.disableMode;
      if (statusDot) {
        statusDot.style.background = "var(--lc-on-deep)";
        statusDot.style.boxShadow = "0 0 6px var(--lc-on-deep)";
      }
    } else {
      removeCheckboxes();
      if (panel) panel.classList.remove("mode-active");
      if (bubble) bubble.classList.remove("mode-on");
      if (statusText) statusText.textContent = TEXT.enableMode;
      if (statusDot) {
        statusDot.style.background = "#ccc";
        statusDot.style.boxShadow = "none";
      }
    }
  };

  // ========== 根据气泡位置更新面板展开方向（带动画过渡） ==========
  let currentPanelDir = { h: "right", v: "bottom" }; // 记录当前方向

  const updatePanelPosition = (animate = false) => {
    const bubble = document.querySelector("#line-bubble");
    const panel = document.querySelector("#line-panel");
    if (!bubble || !panel) return;

    const bubbleRect = bubble.getBoundingClientRect();
    const viewportCenterX = window.innerWidth / 2;
    const viewportCenterY = window.innerHeight / 2;

    const newH =
      bubbleRect.left + bubbleRect.width / 2 < viewportCenterX
        ? "left"
        : "right";
    const newV =
      bubbleRect.top + bubbleRect.height / 2 < viewportCenterY
        ? "bottom"
        : "top";

    // 方向没变，直接更新位置
    if (
      !animate ||
      (newH === currentPanelDir.h && newV === currentPanelDir.v)
    ) {
      applyPanelPosition(panel, newH, newV);
      currentPanelDir = { h: newH, v: newV };
      return;
    }

    // 方向变了，先淡出 → 换位置 → 淡入
    const originalTransition = panel.style.transition;
    panel.style.transition = "opacity 0.15s ease, transform 0.15s ease";
    panel.style.opacity = "0";
    panel.style.transform = "translateY(10px)";

    setTimeout(() => {
      applyPanelPosition(panel, newH, newV);
      currentPanelDir = { h: newH, v: newV };
      requestAnimationFrame(() => {
        panel.style.opacity = "1";
        panel.style.transform = "translateY(0)";
        setTimeout(() => {
          panel.style.transition = originalTransition;
        }, 150);
      });
    }, 150);
  };

  const applyPanelPosition = (panel, h, v) => {
    if (h === "left") {
      panel.style.right = "auto";
      panel.style.left = "0";
    } else {
      panel.style.left = "auto";
      panel.style.right = "0";
    }

    if (v === "bottom") {
      panel.style.bottom = "auto";
      panel.style.top = "calc(100% + 12px)";
    } else {
      panel.style.top = "auto";
      panel.style.bottom = "calc(100% + 12px)";
    }
  };

  // ========== 展开/收起面板 ==========
  const expandPanel = () => {
    isExpanded = true;
    const container = document.querySelector("#line-bubble-container");
    const bubble = document.querySelector("#line-bubble");
    const panel = document.querySelector("#line-panel");
    const arrow = document.querySelector("#line-bubble-arrow");

    container.classList.add("expanded");
    bubble.classList.add("expanded");
    if (panel) {
      updatePanelPosition();

      panel.style.display = "flex";
      panel.style.opacity = "0";
      panel.style.transform = "translateY(10px)";
      panel.style.pointerEvents = "none";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          panel.style.opacity = "1";
          panel.style.transform = "translateY(0)";
          panel.style.pointerEvents = "auto";
          // 面板可见后再给分段控件定位（隐藏时量不到宽度）
          if (syncTypeSegment) syncTypeSegment();
          popPanel(panel);
        });
      });
    }
    if (arrow) arrow.style.transform = "rotate(180deg)";

    if (!downloadMode) {
      toggleMode();
    }

    updateSelectCount();
  };

  const collapsePanel = () => {
    isExpanded = false;
    const container = document.querySelector("#line-bubble-container");
    const bubble = document.querySelector("#line-bubble");
    const panel = document.querySelector("#line-panel");
    const arrow = document.querySelector("#line-bubble-arrow");

    container.classList.remove("expanded");
    bubble.classList.remove("expanded");
    if (panel) {
      panel.style.opacity = "0";
      panel.style.transform = "translateY(10px)";
      panel.style.pointerEvents = "none";
      setTimeout(() => {
        if (!isExpanded) panel.style.display = "none";
      }, 250);
    }
    if (arrow) arrow.style.transform = "rotate(0deg)";

    // 收起面板时自动关闭下载模式
    if (downloadMode) {
      toggleMode();
    }
  };

  const toggleExpand = () => {
    if (isExpanded) {
      collapsePanel();
    } else {
      expandPanel();
    }
  };

  // ========== 勾选框 ==========
  const addCheckboxes = () => {
    const items = document.querySelectorAll(".FnStickerPreviewItem");

    items.forEach((li, index) => {
      if (li.querySelector(".sticker-checkbox")) return;

      const checkboxContainer = document.createElement("div");
      checkboxContainer.className = "sticker-checkbox";
      checkboxContainer.style.cssText = `
                position: absolute;
                top: 6px;
                left: 6px;
                z-index: 100;
                width: 26px;
                height: 26px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(255,255,255,0.9);
                border-radius: 6px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.15);
            `;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.dataset.index = index;
      checkbox.style.cssText = `
                width: 18px;
                height: 18px;
                cursor: pointer;
                accent-color: var(--lc-accent-strong);
                margin: 0;
            `;

      checkbox.addEventListener("click", (e) => {
        const isChecked = checkbox.checked;

        // 每次点击时都根据当前 DOM 顺序重新计算索引，
        // 避免 LINE 懒加载/动态插入贴图后索引失效
        const allCheckboxes = Array.from(
          document.querySelectorAll(".sticker-checkbox input"),
        );
        const currentIndex = allCheckboxes.indexOf(checkbox);

        if (
          e.shiftKey &&
          lastCheckedIndex !== -1 &&
          currentIndex !== -1 &&
          lastCheckedIndex !== currentIndex
        ) {
          const start = Math.min(lastCheckedIndex, currentIndex);
          const end = Math.max(lastCheckedIndex, currentIndex);

          for (let i = start; i <= end; i++) {
            const cb = allCheckboxes[i];
            if (cb) {
              cb.checked = isChecked;
              updateItemStyle(cb.closest(".FnStickerPreviewItem"), isChecked);
            }
          }
        } else {
          updateItemStyle(li, isChecked);
        }

        lastCheckedIndex = currentIndex;
        updateSelectCount();
      });

      checkboxContainer.appendChild(checkbox);

      // 右下角已下载标签
      const dataStrForBadge = li.dataset.preview;
      let stickerIdForBadge = "";
      if (dataStrForBadge) {
        try {
          const dataForBadge = JSON.parse(dataStrForBadge);
          stickerIdForBadge = dataForBadge.id || index;
        } catch (e) {}
      }

      const downloadBadge = document.createElement("div");
      downloadBadge.className = "sticker-download-badge";
      downloadBadge.dataset.stickerId = String(stickerIdForBadge);
      downloadBadge.style.cssText = `
                position: absolute;
                bottom: 4px;
                right: 4px;
                z-index: 101;
                font-size: 10px;
                font-weight: bold;
                color: var(--lc-downloaded);
                background: rgba(255,255,255,0.95);
                padding: 2px 5px;
                border-radius: 4px;
                box-shadow: 0 1px 4px rgba(0,0,0,0.1);
                pointer-events: none;
                display: none;
                line-height: 1.2;
                white-space: nowrap;
            `;

      // 如果有已下载记录，显示标签
      updateDownloadBadge(stickerIdForBadge, downloadBadge);

      if (getComputedStyle(li).position === "static") {
        li.style.position = "relative";
      }

      li.appendChild(checkboxContainer);
      li.appendChild(downloadBadge);
    });
    updateSelectCount();
  };

  const removeCheckboxes = () => {
    document.querySelectorAll(".sticker-checkbox").forEach((el) => el.remove());
    document.querySelectorAll(".FnStickerPreviewItem").forEach((li) => {
      li.style.boxShadow = "";
      li.style.transform = "";
      li.style.zIndex = "";
      li.style.borderRadius = "";
    });
    lastCheckedIndex = -1;
    updateSelectCount();
  };

  const updateItemStyle = (li, checked, failed = false) => {
    if (failed) {
      // 下载失败：橙色边框
      li.style.boxShadow =
        "0 0 0 3px #ff9800, 0 4px 16px rgba(255, 152, 0, 0.35)";
      li.style.transform = "scale(1.03)";
      li.style.transition = "all 0.2s ease";
      li.style.borderRadius = "10px";
      li.style.zIndex = "20";
    } else if (checked) {
      li.style.boxShadow =
        "0 0 0 3px var(--lc-accent-strong), 0 4px 16px rgba(95, 119, 214, 0.45)";
      li.style.transform = "scale(1.03)";
      li.style.transition = "all 0.2s ease";
      li.style.borderRadius = "10px";
      li.style.zIndex = "20";
    } else {
      li.style.boxShadow = "";
      li.style.transform = "";
      li.style.zIndex = "";
      li.style.borderRadius = "";
    }
  };

  // ========== 已下载标记更新 ==========
  const updateDownloadBadge = (stickerId, badgeEl) => {
    if (!badgeEl) {
      const badges = document.querySelectorAll(".sticker-download-badge");
      for (const b of badges) {
        if (b.dataset.stickerId === String(stickerId)) {
          badgeEl = b;
          break;
        }
      }
    }
    if (!badgeEl) return;

    const downloaded = downloadedMap.get(String(stickerId));
    if (!downloaded || downloaded.size === 0) {
      badgeEl.style.display = "none";
      badgeEl.textContent = "";
      return;
    }

    const parts = [];
    if (downloaded.has("png")) parts.push("PNG");
    if (downloaded.has("apng")) parts.push("APNG");
    if (downloaded.has("gif")) parts.push("GIF");
    badgeEl.textContent = parts.join(" ") + "✓";
    badgeEl.style.display = "block";
  };

  // ========== 气泡拖动 & 贴边 ==========
  const initBubbleDrag = () => {
    const container = document.querySelector("#line-bubble-container");
    const bubble = document.querySelector("#line-bubble");
    if (!container || !bubble) return;

    const onMouseDown = (e) => {
      if (e.target.closest("#line-panel")) return;

      isDragging = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;

      const rect = container.getBoundingClientRect();
      bubbleStartX = rect.left;
      bubbleStartY = rect.top;

      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    };

    const onMouseMove = (e) => {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;

      if (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD) {
        isDragging = true;
        container.classList.add("dragging");
      }

      if (isDragging) {
        e.preventDefault();
        let newX = bubbleStartX + dx;
        let newY = bubbleStartY + dy;

        const rect = container.getBoundingClientRect();
        newX = Math.max(0, Math.min(newX, window.innerWidth - rect.width));
        newY = Math.max(0, Math.min(newY, window.innerHeight - rect.height));

        container.style.left = newX + "px";
        container.style.right = "auto";
        container.style.top = newY + "px";
        container.style.bottom = "auto";

        // 拖动过程中实时更新面板位置
        if (isExpanded) {
          updatePanelPosition(true);
        }
      }
    };

    const onMouseUp = (e) => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      container.classList.remove("dragging");

      if (isDragging) {
        snapToEdge();
      } else {
        toggleExpand();
      }

      isDragging = false;
    };

    bubble.addEventListener("mousedown", onMouseDown);

    // 触摸支持
    bubble.addEventListener(
      "touchstart",
      (e) => {
        if (e.target.closest("#line-panel")) return;
        const touch = e.touches[0];
        isDragging = false;
        dragStartX = touch.clientX;
        dragStartY = touch.clientY;
        const rect = container.getBoundingClientRect();
        bubbleStartX = rect.left;
        bubbleStartY = rect.top;
      },
      { passive: true },
    );

    bubble.addEventListener(
      "touchmove",
      (e) => {
        const touch = e.touches[0];
        const dx = touch.clientX - dragStartX;
        const dy = touch.clientY - dragStartY;

        if (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD) {
          isDragging = true;
          container.classList.add("dragging");
        }

        if (isDragging) {
          let newX = bubbleStartX + dx;
          let newY = bubbleStartY + dy;
          const rect = container.getBoundingClientRect();
          newX = Math.max(0, Math.min(newX, window.innerWidth - rect.width));
          newY = Math.max(0, Math.min(newY, window.innerHeight - rect.height));
          container.style.left = newX + "px";
          container.style.right = "auto";
          container.style.top = newY + "px";
          container.style.bottom = "auto";

          // 拖动过程中实时更新面板位置
          if (isExpanded) {
            updatePanelPosition(true);
          }
        }
      },
      { passive: true },
    );

    bubble.addEventListener("touchend", () => {
      container.classList.remove("dragging");
      if (isDragging) {
        snapToEdge();
      } else {
        toggleExpand();
      }
      isDragging = false;
    });
  };

  const snapToEdge = () => {
    const container = document.querySelector("#line-bubble-container");
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const viewportCenter = window.innerWidth / 2;

    const side = centerX < viewportCenter ? "left" : "right";
    const margin = 20;

    let targetX;
    if (side === "left") {
      targetX = margin;
      container.style.left = targetX + "px";
      container.style.right = "auto";
    } else {
      targetX = window.innerWidth - rect.width - margin;
      container.style.right = margin + "px";
      container.style.left = "auto";
    }

    const targetY = Math.max(
      margin,
      Math.min(rect.top, window.innerHeight - rect.height - margin),
    );
    container.style.top = targetY + "px";
    container.style.bottom = "auto";

    savePos(targetX, targetY, side);

    // 如果面板是展开状态，重新计算面板位置
    if (isExpanded) {
      updatePanelPosition();
    }
  };

  // ========== 创建气泡和面板 ==========
  const addBubbleAndPanel = () => {
    const container = document.createElement("div");
    container.id = "line-bubble-container";

    const savedPos = getSavedPos();
    if (savedPos) {
      if (savedPos.side === "left") {
        container.style.cssText = `
                    position: fixed;
                    left: ${savedPos.x}px;
                    top: ${savedPos.y}px;
                    z-index: 99999;
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                `;
      } else {
        container.style.cssText = `
                    position: fixed;
                    right: ${window.innerWidth - savedPos.x - 180}px;
                    top: ${savedPos.y}px;
                    z-index: 99999;
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                `;
      }
    } else {
      container.style.cssText = `
                position: fixed;
                right: 30px;
                bottom: 30px;
                z-index: 99999;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            `;
    }

    // ========== 气泡 ==========
    const bubble = document.createElement("div");
    bubble.id = "line-bubble";
    bubble.style.cssText = `
            background: white;
            border-radius: 50px;
            padding: 10px 18px;
            box-shadow: 0 4px 20px rgba(148, 168, 255, 0.32), 0 2px 8px rgba(0,0,0,0.08);
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
            user-select: none;
            transition: box-shadow 0.3s ease, transform 0.2s ease;
            white-space: nowrap;
        `;

    const iconWrap = document.createElement("div");
    iconWrap.className = "bubble-icon-wrap";
    iconWrap.style.cssText = `
            width: 32px;
            height: 32px;
            background: linear-gradient(135deg, var(--lc-bubble-off-1) 0%, var(--lc-bubble-off-2) 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            transition: background 0.3s ease;
        `;
    iconWrap.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 1px 1.5px rgba(74,64,120,0.45));">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
        `;

    const label = document.createElement("span");
    label.id = "line-bubble-label";
    label.textContent = TEXT.bubbleLabel;
    label.style.cssText = `
            font-size: 14px;
            font-weight: 600;
            color: #333;
        `;

    const arrow = document.createElement("span");
    arrow.id = "line-bubble-arrow";
    arrow.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="18 15 12 9 6 15"/>
            </svg>
        `;
    arrow.style.cssText = `
            display: flex;
            align-items: center;
            transition: transform 0.3s ease;
            margin-left: 4px;
        `;

    bubble.appendChild(iconWrap);
    bubble.appendChild(label);
    bubble.appendChild(arrow);
    container.appendChild(bubble);

    // ========== 展开面板 ==========
    const panel = document.createElement("div");
    panel.id = "line-panel";
    panel.style.cssText = `
            position: absolute;
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.12);
            padding: 14px 18px;
            display: none;
            flex-direction: column;
            gap: 8px;
            min-width: 260px;
            max-width: 320px;
            opacity: 0;
            transform: translateY(10px);
            transition: opacity 0.18s ease, transform 0.18s ease;
            pointer-events: none;
        `;

    const titleRow = document.createElement("div");
    titleRow.style.cssText =
      "display: flex; justify-content: space-between; align-items: center; gap: 8px;";

    const title = document.createElement("div");
    title.id = "line-panel-title";
    title.textContent = TEXT.panelTitle;
    title.style.cssText =
      "font-weight: bold; font-size: 13px; color: #333; white-space: pre-line; flex: 1; min-width: 0;";
    titleRow.appendChild(title);

    const rightGroup = document.createElement("div");
    rightGroup.style.cssText =
      "display: flex; align-items: center; gap: 4px; flex-shrink: 0;";

    const langSelect = document.createElement("select");
    langSelect.style.cssText = `
            font-size: 11px;
            padding: 2px 6px;
            border: 1px solid #ddd;
            border-radius: 6px;
            background: #f8f8f8;
            color: #666;
            cursor: pointer;
            outline: none;
            min-width: 70px;
            z-index: 100000;
        `;
    for (const [key, dict] of Object.entries(I18N)) {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = dict.name;
      if (key === currentLang) opt.selected = true;
      langSelect.appendChild(opt);
    }
    langSelect.addEventListener("change", () => {
      currentLang = langSelect.value;
      TEXT = I18N[currentLang];
      localStorage.setItem("line-downloader-lang", currentLang);
      updatePanelLanguage();
    });
    rightGroup.appendChild(langSelect);

    const closeBtn = document.createElement("button");
    closeBtn.innerHTML = "&times;";
    closeBtn.style.cssText = `
            background: none;
            border: none;
            font-size: 20px;
            color: #999;
            cursor: pointer;
            padding: 0 4px;
            line-height: 1;
        `;
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      collapsePanel();
    });
    rightGroup.appendChild(closeBtn);
    titleRow.appendChild(rightGroup);

    panel.appendChild(titleRow);

    // 状态指示
    const statusRow = document.createElement("div");
    statusRow.id = "line-status-row";
    statusRow.style.cssText = `
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            background: var(--lc-accent-soft);
            border-radius: 10px;
            font-size: 12px;
            color: var(--lc-accent-strong);
        `;
    statusRow.innerHTML = `
            <span id="line-status-dot" style="width:8px;height:8px;border-radius:50%;background:#ccc;display:inline-block;transition:all 0.3s;"></span>
            <span id="line-status-text">${TEXT.enableMode}</span>
        `;
    panel.appendChild(statusRow);

    const modeBtn = document.createElement("button");
    modeBtn.id = "line-mode-toggle";
    modeBtn.textContent = TEXT.enableMode;
    modeBtn.style.cssText = `
            background: linear-gradient(135deg, var(--lc-accent) 0%, var(--lc-accent-2) 100%);
            color: white;
            border: none;
            border-radius: 10px;
            padding: 10px 16px;
            font-size: 13px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s;
            display: none;
        `;
    modeBtn.addEventListener("click", toggleMode);
    panel.appendChild(modeBtn);

    const controls = document.createElement("div");
    controls.id = "line-download-controls";
    controls.style.cssText = `
            display: flex;
            flex-direction: column;
            gap: 8px;
            border-top: 1px solid #eee;
            padding-top: 10px;
            margin-top: 4px;
        `;

    // 首次引导：① 勾选贴纸 → ② 点下载。勾选任意贴纸后淡出，之后不再出现
    if (!localStorage.getItem(GUIDE_SEEN_KEY)) {
      const guide = document.createElement("div");
      guide.id = "line-first-guide";
      guide.style.cssText = `
                display: flex;
                align-items: center;
                gap: 7px;
                background: var(--lc-accent-soft);
                border: 1px solid var(--lc-accent-soft-border);
                border-radius: 10px;
                padding: 9px 10px;
                font-size: 12px;
                color: var(--lc-accent-strong);
                transition: opacity 0.3s ease, max-height 0.3s ease, padding 0.3s ease, border-width 0.3s ease;
                max-height: 60px;
                overflow: hidden;
            `;
      const badge = (n) =>
        `<span style="width:18px;height:18px;border-radius:50%;background:var(--lc-accent-strong);color:#fff;font-size:11px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${n}</span>`;
      guide.innerHTML = `${badge(1)}<span>${TEXT.guideStep1}</span><span style="color:#aab;">→</span>${badge(2)}<span>${TEXT.guideStep2}</span>`;
      controls.appendChild(guide);
    }

    const selectHeader = document.createElement("div");
    selectHeader.style.cssText =
      "display: flex; justify-content: space-between; align-items: center;";
    const selectTitle = document.createElement("span");
    selectTitle.id = "line-select-title";
    selectTitle.textContent = TEXT.selectTitle;
    selectTitle.style.cssText =
      "font-size: 13px; font-weight: 600; color: #333;";
    const selectCount = document.createElement("span");
    selectCount.id = "line-select-count";
    selectCount.textContent = fmt(TEXT.selectedCount, { n: 0, t: 0 });
    selectCount.style.cssText = "font-size: 12px; color: var(--lc-accent-strong);";
    selectHeader.appendChild(selectTitle);
    selectHeader.appendChild(selectCount);
    controls.appendChild(selectHeader);

    const selectRow = document.createElement("div");
    selectRow.style.cssText = "display: flex; gap: 6px;";

    const selectAllBtn = createSmallBtn(TEXT.selectAll, () => {
      document.querySelectorAll(".sticker-checkbox input").forEach((cb) => {
        cb.checked = true;
        updateItemStyle(cb.closest(".FnStickerPreviewItem"), true);
      });
      updateSelectCount();
    });

    const invertBtn = createSmallBtn(TEXT.invertSelection, () => {
      document.querySelectorAll(".sticker-checkbox input").forEach((cb) => {
        cb.checked = !cb.checked;
        updateItemStyle(cb.closest(".FnStickerPreviewItem"), cb.checked);
      });
      updateSelectCount();
    });

    const deselectAllBtn = createSmallBtn(TEXT.deselectAll, () => {
      document.querySelectorAll(".sticker-checkbox input").forEach((cb) => {
        cb.checked = false;
        updateItemStyle(cb.closest(".FnStickerPreviewItem"), false);
      });
      updateSelectCount();
    });

    selectRow.appendChild(selectAllBtn);
    selectRow.appendChild(invertBtn);
    selectRow.appendChild(deselectAllBtn);
    controls.appendChild(selectRow);

    const hasAnimation = () => {
      const items = document.querySelectorAll(".FnStickerPreviewItem");
      for (const li of items) {
        const dataStr = li.dataset.preview;
        if (!dataStr) continue;
        try {
          const data = JSON.parse(dataStr);
          if (data.type === "animation") return true;
        } catch (e) {}
      }
      return false;
    };

    const hasAnimatedStickers = hasAnimation();

    // ===== 下载类型：三格分段 + 焦糖流指示块 =====
    const typeSeg = createTypeSegment(
      hasAnimatedStickers
        ? [
            { key: "static", label: TEXT.downloadStatic },
            { key: "animated", label: TEXT.downloadAnimated },
            { key: "both", label: TEXT.downloadBoth },
          ]
        : [{ key: "static", label: TEXT.downloadStatic }],
      controls,
    );
    controls.appendChild(typeSeg.wrap);
    syncTypeSegment = typeSeg.sync;

    if (hasAnimatedStickers) {
      const gifOptionRow = document.createElement("div");
      gifOptionRow.style.cssText =
        "display: flex; align-items: center; gap: 6px; margin-top: 2px; position: relative;";

      const gifCheckbox = document.createElement("input");
      gifCheckbox.type = "checkbox";
      gifCheckbox.id = "line-gif-option";
      gifCheckbox.style.cssText =
        "width: 16px; height: 16px; cursor: pointer; accent-color: var(--lc-accent);";

      const gifLabel = document.createElement("label");
      gifLabel.htmlFor = "line-gif-option";
      gifLabel.textContent = TEXT.gifOption;
      gifLabel.style.cssText =
        "font-size: 12px; color: #666; cursor: pointer; user-select: none;";

      // 问号提示图标
      const helpIcon = document.createElement("span");
      helpIcon.innerHTML = "?";
      helpIcon.style.cssText = `
                width: 16px;
                height: 16px;
                border-radius: 50%;
                background: #ddd;
                color: #888;
                font-size: 11px;
                font-weight: bold;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                flex-shrink: 0;
                user-select: none;
            `;

      // Tooltip
      const tooltip = document.createElement("div");
      tooltip.id = "line-gif-help-tooltip";
      tooltip.style.cssText = `
                position: absolute;
                left: 24px;
                top: 28px;
                background: #333;
                color: white;
                font-size: 11px;
                padding: 8px 12px;
                border-radius: 8px;
                max-width: 220px;
                line-height: 1.5;
                z-index: 100001;
                display: none;
                pointer-events: none;
                box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            `;
      tooltip.innerHTML = TEXT.gifHelp;

      let tooltipVisible = false;
      helpIcon.addEventListener("click", (e) => {
        e.stopPropagation();
        tooltipVisible = !tooltipVisible;
        tooltip.style.display = tooltipVisible ? "block" : "none";
      });
      // 点击面板其他地方关闭 tooltip
      panel.addEventListener("click", (e) => {
        if (e.target !== helpIcon) {
          tooltipVisible = false;
          tooltip.style.display = "none";
        }
      });

      gifOptionRow.appendChild(tooltip);

      gifCheckbox.checked = true;
      convertToGif = true;
      gifLabel.style.color = "var(--lc-accent-strong)";
      gifLabel.style.fontWeight = "bold";

      gifCheckbox.addEventListener("change", () => {
        convertToGif = gifCheckbox.checked;
        if (convertToGif) {
          gifLabel.style.color = "var(--lc-accent-strong)";
          gifLabel.style.fontWeight = "bold";
        } else {
          gifLabel.style.color = "#666";
          gifLabel.style.fontWeight = "normal";
        }
      });

      gifOptionRow.appendChild(gifCheckbox);
      gifOptionRow.appendChild(gifLabel);
      gifOptionRow.appendChild(helpIcon);
      controls.appendChild(gifOptionRow);
    }

    const downloadBtn = document.createElement("button");
    downloadBtn.id = "line-download-btn";
    downloadBtn.textContent = TEXT.downloadSelected;
    downloadBtn.style.cssText = `
            background: linear-gradient(135deg, var(--lc-accent) 0%, var(--lc-accent-2) 100%);
            color: white;
            border: none;
            border-radius: 14px;
            padding: 13px;
            font-size: 14px;
            font-weight: bold;
            letter-spacing: 0.5px;
            cursor: pointer;
            transition: box-shadow 0.2s ease, filter 0.2s ease;
            text-shadow: 0 1px 2px rgba(84, 72, 140, 0.35);
            box-shadow: 0 4px 14px rgba(148, 168, 255, 0.45);
            touch-action: manipulation;
        `;
    downloadBtn.addEventListener("mouseenter", () => {
      downloadBtn.style.filter = "brightness(1.03)";
      downloadBtn.style.boxShadow = "0 6px 18px rgba(148, 168, 255, 0.55)";
    });
    downloadBtn.addEventListener("mouseleave", () => {
      downloadBtn.style.filter = "";
      downloadBtn.style.boxShadow = "0 4px 14px rgba(148, 168, 255, 0.45)";
    });
    // 布丁按压：按下微缩、松手回弹（参数取自 caramel-pudding 公开值，大按钮 a=0.75）
    downloadBtn.addEventListener("pointerdown", () => puddingPress(downloadBtn, 0.75));
    downloadBtn.addEventListener("pointerup", () => puddingRelease(downloadBtn, 0.75));
    downloadBtn.addEventListener("click", downloadSelected);

    // 空选时浮出的柔和提示（替代原生 alert），放在按钮上方
    const downloadWrap = document.createElement("div");
    // 纵向 flex：让按钮像原来一样被 stretch 撑满整行宽度
    // （button 默认 inline-block，若放进普通 div 会收缩到文字宽度 → 按钮变小）
    downloadWrap.style.cssText =
      "position: relative; margin-top: 4px; display: flex; flex-direction: column;";
    const noSelectHint = document.createElement("div");
    noSelectHint.id = "line-noselect-hint";
    noSelectHint.textContent = TEXT.noSelection;
    noSelectHint.style.cssText = `
            position: absolute;
            left: 0;
            right: 0;
            bottom: calc(100% + 8px);
            background: #fff;
            border: 1px solid #ffd7a8;
            color: #a86a1e;
            border-radius: 9px;
            padding: 8px 10px;
            font-size: 12px;
            text-align: center;
            box-shadow: 0 4px 14px rgba(0,0,0,0.1);
            opacity: 0;
            transform: translateY(5px);
            pointer-events: none;
            transition: opacity 0.22s ease, transform 0.22s ease;
            z-index: 2;
        `;
    downloadWrap.appendChild(noSelectHint);
    downloadWrap.appendChild(downloadBtn);
    controls.appendChild(downloadWrap);

    const tipRow = document.createElement("div");
    tipRow.style.cssText = `
            display: flex;
            flex-direction: column;
            gap: 4px;
            font-size: 11px;
            color: #999;
            margin-top: 2px;
        `;
    tipRow.innerHTML = `
            <div style="display:flex;align-items:center;gap:6px;">
                <span style="width:16px;text-align:center;flex-shrink:0;">💡</span>
                <span id="line-tip-shortcuts">${TEXT.tipShortcuts}</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
                <span style="width:16px;text-align:center;flex-shrink:0;">✥</span>
                <span id="line-tip-drag">${TEXT.tipDrag}</span>
            </div>
        `;
    controls.appendChild(tipRow);

    panel.appendChild(controls);
    container.appendChild(panel);
    document.body.appendChild(container);

    // ========== 全局样式 ==========
    const style = document.createElement("style");
    style.textContent = `
            /* ===== 主题 token：改配色只改这一块 ===== */
            /* 必须定义在 :root：勾选框/下载角标/选中描边挂在 LINE 原生
               贴纸项 .FnStickerPreviewItem 上，不在 #line-bubble-container 内，
               定义在容器里这些元素取不到变量，会回退成默认样式 */
            :root {
                /* 面板主色（你从 demo 里挑的紫粉渐变） */
                --lc-accent: #94a8ff;
                --lc-accent-2: #ffc7e2;
                /* 文字/描边用深一档，保证浅底上的可读性 */
                --lc-accent-strong: #5f77d6;
                --lc-accent-deep: #44539e;
                --lc-accent-soft: #f2f5ff;
                --lc-accent-soft-border: #e3eaff;
                /* 分段控件选中底（浅底深字） */
                --lc-accent-pill: #e8edff;
                /* 气泡：未开启 / 已开启 */
                --lc-bubble-off-1: #94a8ff;
                --lc-bubble-off-2: #ffc7e2;
                --lc-bubble-on-1: #74d89d;
                --lc-bubble-on-2: #99f0bd;
                --lc-on-deep: #45b57f;
                /* 已下载角标：保留显眼的绿色语义 */
                --lc-downloaded: #00c853;
                /* 下载中：糖浆波浪 + spinner（用户 demo 调参结果） */
                --lc-load-1: #94a8ff;
                --lc-load-2: #c6baff;
                --lc-load-3: #ebc2eb;
                --lc-syrup-speed: 5s;
                --lc-spin-speed: 0.7s;
            }
            /* 下载中：糖浆渐变左右流动 + 文字前转圈，明确告诉用户"还在干活" */
            #line-download-btn.lc-loading {
                background: linear-gradient(120deg,
                    var(--lc-load-1) 0%, var(--lc-load-2) 25%, var(--lc-load-3) 50%,
                    var(--lc-load-2) 75%, var(--lc-load-1) 100%) !important;
                background-size: 220% 100% !important;
                animation: lc-syrup-wave var(--lc-syrup-speed) ease-in-out infinite;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 9px;
            }
            #line-download-btn.lc-loading::before {
                content: "";
                width: 13px;
                height: 13px;
                border-radius: 50%;
                border: 2px solid rgba(255, 255, 255, 0.42);
                border-top-color: #fff;
                animation: lc-spin var(--lc-spin-speed) linear infinite;
                flex: none;
            }
            @keyframes lc-syrup-wave {
                0%, 100% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
            }
            @keyframes lc-spin { to { transform: rotate(360deg); } }
            /* 下载完成：转绿，3 秒后移除本类恢复原状 */
            #line-download-btn.lc-done {
                background: linear-gradient(135deg, var(--lc-on-deep) 0%, #99f0bd 100%) !important;
                box-shadow: 0 4px 14px rgba(69, 181, 127, 0.5) !important;
            }
            /* 分段控件：底色全由糖浆层画，按钮自己透明 */
            .line-type-btn { -webkit-tap-highlight-color: transparent; }
            .line-type-btn.active-type { background: transparent !important; }
            #line-bubble-container.expanded #line-panel {
                display: flex;
            }
            #line-bubble-container.dragging #line-bubble {
                cursor: grabbing !important;
                box-shadow: 0 8px 30px rgba(148, 168, 255, 0.42) !important;
            }
            #line-bubble:hover {
                box-shadow: 0 6px 24px rgba(148, 168, 255, 0.38), 0 2px 8px rgba(0,0,0,0.1) !important;
            }
            #line-bubble.mode-on .bubble-icon-wrap {
                background: linear-gradient(135deg, var(--lc-bubble-on-1) 0%, var(--lc-bubble-on-2) 100%) !important;
            }
            .sticker-download-badge {
                animation: badgeAppear 0.3s ease;
            }
            @keyframes badgeAppear {
                from { opacity: 0; transform: scale(0.8); }
                to { opacity: 1; transform: scale(1); }
            }
            /* 空选提示：按钮轻晃，代替生硬的原生弹窗 */
            @keyframes lcNudge {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-4px); }
                75% { transform: translateX(4px); }
            }
            #line-download-btn.lc-nudge {
                animation: lcNudge 0.3s ease 1;
            }
        `;
    document.head.appendChild(style);

    initBubbleDrag();
  };

  // 勾选过任意贴纸即视为完成首次引导：淡出引导条并记入本地
  const dismissFirstGuide = () => {
    if (localStorage.getItem(GUIDE_SEEN_KEY)) return;
    localStorage.setItem(GUIDE_SEEN_KEY, "1");
    const guide = document.querySelector("#line-first-guide");
    if (guide) {
      guide.style.opacity = "0";
      guide.style.maxHeight = "0";
      guide.style.padding = "0";
      guide.style.borderWidth = "0";
      setTimeout(() => guide.remove(), 320);
    }
  };

  const updateSelectCount = () => {
    const checked = document.querySelectorAll(
      ".sticker-checkbox input:checked",
    ).length;
    const total = document.querySelectorAll(".sticker-checkbox input").length;
    const countEl = document.querySelector("#line-select-count");
    if (countEl) {
      countEl.textContent = fmt(TEXT.selectedCount, { n: checked, t: total });
    }
    const downloadBtn = document.querySelector("#line-download-btn");
    if (downloadBtn && !downloadBtn.disabled) {
      downloadBtn.textContent =
        checked > 0
          ? `${TEXT.downloadSelected} (${checked})`
          : TEXT.downloadSelected;
    }
  };

  const updatePanelLanguage = () => {
    const title = document.querySelector("#line-panel-title");
    if (title) title.textContent = TEXT.panelTitle;

    const bubbleLabel = document.querySelector("#line-bubble-label");
    if (bubbleLabel) bubbleLabel.textContent = TEXT.bubbleLabel;

    const selectTitleEl = document.querySelector("#line-select-title");
    if (selectTitleEl) selectTitleEl.textContent = TEXT.selectTitle;

    const typeLabelEl = document.querySelector("#line-type-label");
    if (typeLabelEl) typeLabelEl.textContent = TEXT.typeLabel;

    const modeBtn = document.querySelector("#line-mode-toggle");
    if (modeBtn) {
      modeBtn.textContent = downloadMode ? TEXT.disableMode : TEXT.enableMode;
    }

    const statusText = document.querySelector("#line-status-text");
    if (statusText) {
      statusText.textContent = downloadMode
        ? TEXT.disableMode
        : TEXT.enableMode;
    }

    const controls = document.querySelector("#line-download-controls");
    if (controls) {
      const smallBtns = controls.querySelectorAll("button");
      if (smallBtns[0]) smallBtns[0].textContent = TEXT.selectAll;
      if (smallBtns[1]) smallBtns[1].textContent = TEXT.invertSelection;
      if (smallBtns[2]) smallBtns[2].textContent = TEXT.deselectAll;

      const typeBtns = controls.querySelectorAll(".line-type-btn");
      typeBtns.forEach((btn) => {
        const type = btn.dataset.type;
        if (type === "static") btn.textContent = TEXT.downloadStatic;
        else if (type === "animated") btn.textContent = TEXT.downloadAnimated;
        else if (type === "both") btn.textContent = TEXT.downloadBoth;
      });
      // 文案长度变了，糖浆块需重新对位（直接归位，不播放流动）
      if (syncTypeSegment) syncTypeSegment();

      const gifLabel = controls.querySelector('label[for="line-gif-option"]');
      if (gifLabel) gifLabel.textContent = TEXT.gifOption;

      const tipShortcuts = controls.querySelector("#line-tip-shortcuts");
      if (tipShortcuts) tipShortcuts.textContent = TEXT.tipShortcuts;
      const tipDrag = controls.querySelector("#line-tip-drag");
      if (tipDrag) tipDrag.textContent = TEXT.tipDrag;

      const gifHelpTooltip = controls.querySelector("#line-gif-help-tooltip");
      if (gifHelpTooltip) gifHelpTooltip.innerHTML = TEXT.gifHelp;

      // 首次引导条文案
      const guide = controls.querySelector("#line-first-guide");
      if (guide) {
        const badge = (n) =>
          `<span style="width:18px;height:18px;border-radius:50%;background:var(--lc-accent-strong);color:#fff;font-size:11px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${n}</span>`;
        guide.innerHTML = `${badge(1)}<span>${TEXT.guideStep1}</span><span style="color:#aab;">→</span>${badge(2)}<span>${TEXT.guideStep2}</span>`;
      }
    }

    const noSelectHint = document.querySelector("#line-noselect-hint");
    if (noSelectHint) noSelectHint.textContent = TEXT.noSelection;

    const downloadBtn = document.querySelector("#line-download-btn");
    if (downloadBtn && !downloadBtn.disabled) {
      updateSelectCount();
    }
  };

  const createSmallBtn = (text, onClick) => {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.style.cssText = `
            background: #f0f0f0;
            color: #555;
            border: none;
            border-radius: 8px;
            padding: 6px 10px;
            font-size: 12px;
            cursor: pointer;
            transition: all 0.15s;
            flex: 1;
        `;
    btn.addEventListener("click", onClick);
    btn.addEventListener("pointerdown", () => puddingPress(btn, 0.55));
    btn.addEventListener("pointerup", () => puddingRelease(btn, 0.55));
    btn.addEventListener(
      "mouseenter",
      () => (btn.style.background = "#e0e0e0"),
    );
    btn.addEventListener(
      "mouseleave",
      () => (btn.style.background = "#f0f0f0"),
    );
    return btn;
  };

  // ========== 动效工具（参数取自 caramel-pudding 公开值，按真机反馈提速）==========
  const motionOK = () =>
    typeof window.matchMedia === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 同一个元素上的动效只保留最后一个，避免反复点击累积 animation 对象
  const _lastAnim = new WeakMap();
  const playAnim = (el, keyframes, opts) => {
    const prev = _lastAnim.get(el);
    if (prev) {
      try {
        prev.cancel();
      } catch (e) {}
    }
    const anim = el.animate(keyframes, opts);
    _lastAnim.set(el, anim);
    return anim;
  };

  // 按下：大按钮 a=0.75，小按钮 a=0.55
  const puddingPress = (el, strength) => {
    if (!motionOK() || !el || typeof el.animate !== "function") return;
    const a = strength == null ? 0.75 : strength;
    playAnim(el, [{ scale: "1" }, { scale: String(1 - 0.075 * a) }], {
      duration: 240,
      easing: "cubic-bezier(.34,1.56,.64,1)",
      fill: "forwards",
      composite: "replace",
    });
  };

  // 松手：五帧回弹（横摊 → 竖弹 → 抖两下 → 落定）
  const puddingRelease = (el, strength) => {
    if (!motionOK() || !el || typeof el.animate !== "function") return;
    const a = strength == null ? 0.75 : strength;
    playAnim(
      el,
      [
        { scale: 1 - 0.08 * a + " " + (1 - 0.08 * a), offset: 0, easing: "cubic-bezier(.3,.7,.4,1)" },
        { scale: 1 + 0.12 * a + " " + (1 - 0.13 * a), offset: 0.28, easing: "cubic-bezier(.45,0,.55,1)" },
        { scale: 1 - 0.07 * a + " " + (1 + 0.08 * a), offset: 0.48, easing: "cubic-bezier(.45,0,.55,1)" },
        { scale: 1 + 0.035 * a + " " + (1 - 0.035 * a), offset: 0.66 },
        { scale: 1 - 0.012 * a + " " + (1 + 0.012 * a), offset: 0.82 },
        { scale: "1 1", offset: 1 },
      ],
      { duration: 450, easing: "cubic-bezier(.3,.7,.4,1)", fill: "forwards" },
    );
  };

  // 下载完成：从 scale 1 起跳的庆祝晃动（横摊→竖弹→抖两下→落定）
  const celebrate = (el) => {
    if (!motionOK() || !el || typeof el.animate !== "function") return;
    playAnim(
      el,
      [
        { scale: "1 1", offset: 0 },
        { scale: "1.1 .92", offset: 0.22, easing: "cubic-bezier(.34,1.56,.64,1)" },
        { scale: ".94 1.07", offset: 0.46, easing: "cubic-bezier(.45,0,.55,1)" },
        { scale: "1.04 .98", offset: 0.68 },
        { scale: ".99 1.01", offset: 0.85 },
        { scale: "1 1", offset: 1 },
      ],
      { duration: 520, easing: "cubic-bezier(.3,.7,.4,1)" },
    );
  };

  // 面板展开：过冲弹出（cp-pop 关键帧，400ms）
  const popPanel = (panel) => {
    if (!motionOK() || !panel || typeof panel.animate !== "function") return;
    playAnim(
      panel,
      [
        { scale: "0.9 0.9", offset: 0, easing: "cubic-bezier(.2,.8,.3,1)" },
        { scale: "1.02 0.99", offset: 0.5, easing: "cubic-bezier(.45,0,.55,1)" },
        { scale: "0.991 1.009", offset: 0.72, easing: "cubic-bezier(.45,0,.55,1)" },
        { scale: "1.004 0.997", offset: 0.86 },
        { scale: "1 1", offset: 1 },
      ],
      { duration: 400 },
    );
  };

  // gooey 黏连滤镜（只套在糖浆层上，不影响页面其他元素）
  const ensureGooFilter = () => {
    if (document.getElementById("lc-goo-defs")) return;
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.id = "lc-goo-defs";
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;";
    svg.innerHTML =
      '<filter id="lc-goo" x="-40%" y="-80%" width="180%" height="260%" color-interpolation-filters="sRGB">' +
      '<feGaussianBlur in="SourceGraphic" stdDeviation="5.5" result="blur"/>' +
      '<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8" result="goo"/>' +
      '<feComposite in="SourceGraphic" in2="goo" operator="atop"/>' +
      "</filter>";
    document.body.appendChild(svg);
  };

  // ========== 下载类型分段控件（焦糖流指示块）==========
  const createTypeSegment = (items, panel) => {
    ensureGooFilter();

    const label = document.createElement("div");
    label.id = "line-type-label";
    label.textContent = TEXT.typeLabel;
    label.style.cssText =
      "font-size: 13px; font-weight: 600; color: #333; margin-top: 4px;";
    panel.appendChild(label);

    const wrap = document.createElement("div");
    wrap.className = "lc-seg";
    wrap.style.cssText =
      "position: relative; isolation: isolate; display: flex; gap: 4px; margin-top: 2px;";

    // 糖浆层：颜色全部由这一层画，按钮自己不出底色
    const goo = document.createElement("div");
    goo.style.cssText =
      "position: absolute; inset: 0; z-index: -1; pointer-events: none; filter: url(#lc-goo);";
    const pill = document.createElement("i");
    pill.style.cssText =
      "position: absolute; top: 4px; height: calc(100% - 8px); border-radius: 999px;" +
      "background: var(--lc-accent-pill); box-shadow: inset 0 0 0 1px var(--lc-accent-soft-border);" +
      "display: block;";
    goo.appendChild(pill);
    wrap.appendChild(goo);

    const btns = [];
    let activeBtn = null;

    const placePill = (target, instant) => {
      if (!target) return false;
      const left = target.offsetLeft;
      const width = target.offsetWidth;
      if (!width) return false; // 面板尚未显示，等展开后再补
      const prevLeft = parseFloat(pill.style.left);
      const prevWidth = parseFloat(pill.style.width);
      if (instant || isNaN(prevLeft) || !motionOK()) {
        pill.style.left = left + "px";
        pill.style.width = width + "px";
        return true;
      }
      if (Math.abs(prevLeft - left) < 0.5 && Math.abs(prevWidth - width) < 0.5) return true;
      // 仅位置变化（语言切换 / 容器宽度变动）→ 直接归位，不播放流动
      pill.style.left = left + "px";
      pill.style.width = width + "px";
      return true;
    };

    // 落定：把糖浆块钉到选中项、把灰底还给未选中项。
    // 不依赖动画回调（超时/被取消时不触发），另用定时器兜一次，幂等。
    const settle = () => {
      if (!activeBtn) return;
      pill.style.left = activeBtn.offsetLeft + "px";
      pill.style.width = activeBtn.offsetWidth + "px";
      btns.forEach((b) => {
        b.style.transition = "color .25s ease, background .25s ease";
        b.style.background = b === activeBtn ? "transparent" : "#f4f5f8";
      });
    };

    const flowPill = (target) => {
      const left = target.offsetLeft;
      const width = target.offsetWidth;
      if (!width) {
        settle();
        return;
      }
      const prevLeft = parseFloat(pill.style.left);
      const prevWidth = parseFloat(pill.style.width);
      if (isNaN(prevLeft) || isNaN(prevWidth) || !motionOK() || !pill.animate) {
        settle();
        return;
      }
      const stretch = Math.abs(left - prevLeft) > 8;
      const midLeft = Math.min(prevLeft, left) - (stretch ? 4 : 0);
      const midWidth = stretch
        ? prevLeft + prevWidth - midLeft + (left + width - (prevLeft + prevWidth)) * 0.5 + 8
        : width;
      const anim = playAnim(
        pill,
        [
          { left: prevLeft + "px", width: prevWidth + "px", easing: "cubic-bezier(.3,.7,.4,1)" },
          {
            left: midLeft + "px",
            width: Math.max(midWidth, prevWidth) + "px",
            offset: 0.42,
            easing: "cubic-bezier(.45,0,.55,1)",
          },
          { left: left + "px", width: width + "px" },
        ],
        { duration: 320, fill: "forwards" },
      );
      if (anim) anim.onfinish = settle;
      setTimeout(settle, 340);
    };

    const select = (type, animateFlow) => {
      const btn = btns.find((b) => b.dataset.type === type) || btns[0];
      if (!btn) return;
      const useFlow = animateFlow && motionOK();

      btns.forEach((b) => {
        const isTarget = b === btn;
        b.classList.toggle("active-type", isTarget);
        // 流动期间全部透明，糖块才看得见；结束后把灰底还给未选中项
        b.style.transition = useFlow ? "none" : "color .25s ease, background .25s ease";
        b.style.background = isTarget || useFlow ? "transparent" : "#f4f5f8";
        b.style.color = isTarget ? "var(--lc-accent-deep)" : "#6b7280";
      });
      activeBtn = btn;

      flowPill(btn);
      if (!useFlow) settle();

      selectedTypes = type;

      // GIF 选项联动
      const gifCheckbox = document.querySelector("#line-gif-option");
      const gifLabel = document.querySelector('label[for="line-gif-option"]');
      if (gifCheckbox && gifLabel) {
        if (type === "static") {
          gifCheckbox.disabled = true;
          gifCheckbox.checked = false;
          gifLabel.style.color = "#ccc";
          gifLabel.style.fontWeight = "normal";
          convertToGif = false;
        } else {
          gifCheckbox.disabled = false;
          gifCheckbox.checked = true;
          gifLabel.style.color = "var(--lc-accent-strong)";
          gifLabel.style.fontWeight = "bold";
          convertToGif = true;
        }
      }
    };

    items.forEach((it) => {
      const btn = document.createElement("button");
      btn.className = "line-type-btn";
      btn.dataset.type = it.key;
      btn.textContent = it.label;
      btn.style.cssText =
        "flex: 1; padding: 7px 0; font-size: 11.5px; font-weight: 600; cursor: pointer;" +
        "border: none; border-radius: 999px; background: #f4f5f8; color: #6b7280;" +
        "transition: color .25s ease, background .25s ease; position: relative; z-index: 1;" +
        "font-family: inherit; line-height: 1.4;";
      btn.addEventListener("click", () => {
        if (btn.classList.contains("active-type")) return;
        select(it.key, true);
      });
      btn.addEventListener("pointerdown", () => puddingPress(btn, 0.55));
      btn.addEventListener("pointerup", () => puddingRelease(btn, 0.55));
      wrap.appendChild(btn);
      btns.push(btn);
    });

    select(items.some((i) => i.key === "animated") ? "animated" : "static", false);

    // 面板隐藏时量不到宽度，展开瞬间布局也可能还没完成。
    // 用 ResizeObserver 兜底：容器一旦有尺寸就重新对位（也覆盖语言切换、面板宽度变化）。
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(() => placePill(activeBtn, true));
      ro.observe(wrap);
    }

    // 面板隐藏 / 展开瞬间量到的宽度可能是 0，最多重试 5 帧（有界，避免空转）
    const syncWithRetry = (tries) => {
      if (placePill(activeBtn, true)) return;
      if ((tries || 0) < 5) {
        requestAnimationFrame(() => syncWithRetry((tries || 0) + 1));
      }
    };

    // 定时器兜底：rAF 在后台标签页会被节流甚至不触发，单靠它糖块可能永远量不到宽度。
    // 递增延时补几次，placePill 幂等，成功后立即停止。
    const syncWithTimer = (attempt) => {
      const delays = [60, 180, 400, 800];
      const i = attempt || 0;
      if (i >= delays.length) return;
      setTimeout(() => {
        if (placePill(activeBtn, true)) return;
        syncWithTimer(i + 1);
      }, delays[i]);
    };
    syncWithTimer(0);

    return {
      wrap,
      sync: () => {
        syncWithRetry(0);
        syncWithTimer(0);
      },
      select,
    };
  };

  // ========== APNG → GIF 转换 ==========
  const apngToGif = async (apngBlob) => {
    try {
      const arrayBuffer = await apngBlob.arrayBuffer();

      if (typeof pako !== "undefined") {
        window.pako = pako;
      }

      const img = UPNG.decode(arrayBuffer);
      const frames = UPNG.toRGBA8(img);

      if (!frames || frames.length === 0) {
        throw new Error("No frames extracted from APNG");
      }

      const delays = [];
      if (img.frames && img.frames.length > 0) {
        for (const frame of img.frames) {
          delays.push(frame.delay || 100);
        }
      } else {
        for (let i = 0; i < frames.length; i++) {
          delays.push(100);
        }
      }

      // GIF 只有 1 位透明（全透 / 全不透）。若直接按 alpha<128 二值化，
      // 半透明残影会被切成「上半实底、下半消失」。这里先用 Floyd–Steinberg
      // 误差扩散把连续 alpha 量化成 0/255：疏密点阵在视觉上还原半透明层次，
      // 贴纸在聊天里缩小显示时点阵会被浏览器平滑融合，看不出颗粒。
      // 无半透明像素的帧抖动后与原帧完全一致，不会引入回归。
      const gw = img.width;
      const gh = img.height;
      const ditherAlpha = (frame) => {
        // frame 来自 UPNG.toRGBA8()，是 ArrayBuffer，不能直接用 [] 索引，
        // 必须先建 Uint8ClampedArray 视图再读，否则读到 undefined → 全透明黑图
        const out = new Uint8ClampedArray(frame);
        const alpha = new Float32Array(gw * gh);
        for (let p = 0; p < gw * gh; p++) alpha[p] = out[p * 4 + 3];
        for (let y = 0; y < gh; y++) {
          for (let x = 0; x < gw; x++) {
            const p = y * gw + x;
            const old = alpha[p];
            const nv = old >= 128 ? 255 : 0;
            alpha[p] = nv;
            out[p * 4 + 3] = nv;
            const err = (old - nv) / 16;
            if (x + 1 < gw) alpha[p + 1] += err * 7;
            if (y + 1 < gh) {
              if (x > 0) alpha[p + gw - 1] += err * 3;
              alpha[p + gw] += err * 5;
              if (x + 1 < gw) alpha[p + gw + 1] += err;
            }
          }
        }
        return out;
      };
      // 每帧独立抖动，误差不跨帧传播（否则上一帧残影会污染下一帧）
      const ditheredFrames = frames.map(ditherAlpha);

      const sentinelCandidates = [
        [255, 0, 255],
        [0, 255, 255],
        [255, 255, 0],
        [255, 0, 0],
        [0, 255, 0],
        [0, 0, 255],
        [128, 0, 128],
        [255, 128, 0],
      ];

      // sentinel 必须避开「抖动后」所有不透明像素的颜色：
      // 半透明像素抖动后可能变成 255 保留原色，若撞上 sentinel 会被误判为透明
      const opaqueColorSet = new Set();
      for (const rgba of ditheredFrames) {
        for (let i = 0; i < rgba.length; i += 4) {
          if (rgba[i + 3] === 255) {
            opaqueColorSet.add(`${rgba[i]},${rgba[i + 1]},${rgba[i + 2]}`);
          }
        }
      }

      let sentinel = null;
      for (const cand of sentinelCandidates) {
        if (!opaqueColorSet.has(`${cand[0]},${cand[1]},${cand[2]}`)) {
          sentinel = cand;
          break;
        }
      }

      if (!sentinel) {
        sentinel = sentinelCandidates[0];
        console.warn(
          "[apngToGif] Warning: could not find unique sentinel color, using",
          sentinel,
        );
      }

      const encoder = new GIFEncoder();
      encoder.setRepeat(0);
      encoder.setDelay(delays[0] || 100);
      encoder.setSize(img.width, img.height);

      encoder.setSentinelColor(sentinel);
      const transparentHex =
        (sentinel[0] << 16) | (sentinel[1] << 8) | sentinel[2];
      encoder.setTransparent(transparentHex);

      const started = encoder.start();
      if (!started) {
        throw new Error("GIFEncoder.start() returned false");
      }

      for (let i = 0; i < ditheredFrames.length; i++) {
        const imageData = new ImageData(ditheredFrames[i], gw, gh);

        encoder.setDelay(delays[i] || 100);
        const frameOk = encoder.addFrame(imageData, true);
        if (!frameOk) {
          throw new Error(`addFrame failed for frame ${i + 1}`);
        }
      }

      encoder.finish();

      const binary = encoder.stream().getData();
      const length = binary.length;
      const uint8Array = new Uint8Array(length);
      for (let i = 0; i < length; i++) {
        uint8Array[i] = binary.charCodeAt(i) & 0xff;
      }

      const gifBlob = new Blob([uint8Array], { type: "image/gif" });

      return gifBlob;
    } catch (err) {
      console.error("[apngToGif] FATAL ERROR:", err);
      console.error("[apngToGif] Stack:", err.stack);
      throw err;
    }
  };

  // ========== 下载逻辑 ==========
  // MV3 service worker 可能在下载完成前被回收，导致 sendResponse 永不触发。
  // 加超时兜底，保证按钮不会永久卡在“下载中”，失败项会被标出供重试。
  const DOWNLOAD_ACK_TIMEOUT = 3 * 60 * 1000;

  const sendWithTimeout = (message) =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error("download acknowledgement timeout"));
      }, DOWNLOAD_ACK_TIMEOUT);
      chrome.runtime.sendMessage(message, (response) => {
        clearTimeout(timer);
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else if (response && response.success) {
          resolve(response);
        } else {
          reject(new Error(response?.error || "Unknown error"));
        }
      });
    });

  const downloadFile = async (url, filename) => {
    return sendWithTimeout({ action: "download", url, filename });
  };

  const downloadBlob = async (blob, filename) => {
    const blobUrl = URL.createObjectURL(blob);
    try {
      return await sendWithTimeout({ action: "downloadBlob", blobUrl, filename });
    } finally {
      URL.revokeObjectURL(blobUrl);
    }
  };

  // 空选提示：面板内浮出 + 按钮轻晃，2 秒后自动收起（不用原生 alert）
  let noSelectHintTimer = null;
  const showNoSelectHint = () => {
    const hint = document.querySelector("#line-noselect-hint");
    const btn = document.querySelector("#line-download-btn");
    if (!hint) return;
    hint.textContent = TEXT.noSelection;
    hint.style.opacity = "1";
    hint.style.transform = "translateY(0)";
    if (btn) {
      btn.classList.remove("lc-nudge");
      // 强制重排，确保动画能重新触发
      void btn.offsetWidth;
      btn.classList.add("lc-nudge");
    }
    clearTimeout(noSelectHintTimer);
    noSelectHintTimer = setTimeout(() => {
      hint.style.opacity = "0";
      hint.style.transform = "translateY(5px)";
    }, 2000);
  };

  const downloadSelected = async () => {
    const checkedBoxes = document.querySelectorAll(
      ".sticker-checkbox input:checked",
    );
    if (checkedBoxes.length === 0) {
      showNoSelectHint();
      return;
    }

    // 真正开始下载才算"学会"：仅勾选探索不会消掉首次引导
    dismissFirstGuide();

    const btn = document.querySelector("#line-download-btn");
    const originalText = btn.textContent;
    btn.disabled = true;
    // 下载中：拨动糖浆波浪 + spinner。用 class 而非 WAAPI，和布丁 scale 动画互不干扰
    btn.classList.add("lc-loading");

    let packName = document.title.replace(/(.+?) (-|–) .+/g, "$1").trim();
    packName = packName.replace(/["\\/:*?<>|]/g, "");

    const authorEl = document.querySelector(".mdCMN38Item01Author");
    let authorName = "";
    if (authorEl) {
      authorName = authorEl.textContent.trim();
      authorName = authorName.replace(/["\\/:*?<>|]/g, "");
    }

    let folderName = packName;
    if (authorName) {
      folderName = `${packName}_${authorName}`;
    }
    if (!folderName) folderName = "line_stickers";

    let addedCount = 0;
    let failCount = 0;
    const totalItems = checkedBoxes.length;

    for (let i = 0; i < checkedBoxes.length; i++) {
      const checkbox = checkedBoxes[i];
      const li = checkbox.closest(".FnStickerPreviewItem");
      const dataStr = li.dataset.preview;
      if (!dataStr) continue;

      let stickerId = "";
      try {
        const data = JSON.parse(dataStr);
        stickerId = data.id || checkbox.dataset.index;
        const baseName = `${folderName}/${String(i + 1).padStart(2, "0")}_${stickerId}`;

        if (
          (selectedTypes === "static" || selectedTypes === "both") &&
          data.staticUrl
        ) {
          try {
            await downloadFile(data.staticUrl, `${baseName}.png`);
            addedCount++;
            // 记录已下载
            if (!downloadedMap.has(String(stickerId))) {
              downloadedMap.set(String(stickerId), new Set());
            }
            downloadedMap.get(String(stickerId)).add("png");
            updateDownloadBadge(stickerId);
            // 下载成功，取消勾选
            checkbox.checked = false;
            updateItemStyle(li, false);
            updateSelectCount();
          } catch (e) {
            console.error(`✗ ${baseName}.png:`, e);
            failCount++;
            // 下载失败，勾选框变橙色
            checkbox.checked = true;
            updateItemStyle(li, true, true);
          }
          await delay(300);
        }

        if (
          (selectedTypes === "animated" || selectedTypes === "both") &&
          data.type === "animation" &&
          data.animationUrl
        ) {
          try {
            if (convertToGif) {
              btn.textContent = `${TEXT.converting} ${i + 1}/${totalItems}`;
              const response = await fetch(data.animationUrl);
              if (!response.ok) {
                throw new Error(
                  `HTTP ${response.status}: ${response.statusText}`,
                );
              }
              const apngBlob = await response.blob();
              const gifBlob = await apngToGif(apngBlob);
              await downloadBlob(gifBlob, `${baseName}.gif`);
              // 记录已下载 GIF
              if (!downloadedMap.has(String(stickerId))) {
                downloadedMap.set(String(stickerId), new Set());
              }
              downloadedMap.get(String(stickerId)).add("gif");
              updateDownloadBadge(stickerId);
              // 下载成功，取消勾选
              checkbox.checked = false;
              updateItemStyle(li, false);
              updateSelectCount();
            } else {
              await downloadFile(
                data.animationUrl,
                `${baseName}_ANIMATION.png`,
              );
              // 记录已下载 APNG
              if (!downloadedMap.has(String(stickerId))) {
                downloadedMap.set(String(stickerId), new Set());
              }
              downloadedMap.get(String(stickerId)).add("apng");
              updateDownloadBadge(stickerId);
              // 下载成功，取消勾选
              checkbox.checked = false;
              updateItemStyle(li, false);
              updateSelectCount();
            }
            addedCount++;
          } catch (e) {
            console.error(`✗ ${baseName} animation FAILED:`, e);
            failCount++;
            // 下载失败，勾选框变橙色
            checkbox.checked = true;
            updateItemStyle(li, true, true);
          }
          await delay(300);
        }

        const progress = Math.round(((i + 1) / totalItems) * 100);
        if (!convertToGif || selectedTypes === "static") {
          btn.textContent = `${TEXT.downloading} ${progress}%`;
        }
      } catch (err) {
        console.error("Parse error:", err);
      }
    }

    const statusText =
      failCount > 0
        ? fmt(TEXT.doneWithFail, {
            success: addedCount,
            fail: failCount,
          })
        : TEXT.done;

    // 下载完成：停掉加载动效 → 布丁晃动一下 → 转绿
    btn.classList.remove("lc-loading");
    btn.textContent = statusText;
    celebrate(btn);
    btn.classList.add("lc-done");
    setTimeout(() => {
      btn.classList.remove("lc-done");
      btn.disabled = false;
      updateSelectCount();
    }, 3000);
  };

  const delay = (ms) => new Promise((r) => setTimeout(r, ms));

  // ========== 快捷键支持 ==========
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && downloadMode) {
      collapsePanel(); // collapsePanel 内部已包含 toggleMode()
    }
    if ((e.ctrlKey || e.metaKey) && e.key === "a" && downloadMode) {
      e.preventDefault();
      const allCheckboxes = document.querySelectorAll(
        ".sticker-checkbox input",
      );
      const allChecked = Array.from(allCheckboxes).every((cb) => cb.checked);

      if (allChecked) {
        allCheckboxes.forEach((cb) => {
          cb.checked = false;
          updateItemStyle(cb.closest(".FnStickerPreviewItem"), false);
        });
      } else {
        allCheckboxes.forEach((cb) => {
          cb.checked = true;
          updateItemStyle(cb.closest(".FnStickerPreviewItem"), true);
        });
      }
      updateSelectCount();
    }
  });

  // ========== 监听动态加载 ==========
  const observer = new MutationObserver(() => {
    if (!downloadMode) return;
    const items = document.querySelectorAll(".FnStickerPreviewItem");
    const checkboxes = document.querySelectorAll(".sticker-checkbox");
    if (items.length > checkboxes.length) {
      addCheckboxes();
      updateSelectCount();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      init();
      observer.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    init();
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
