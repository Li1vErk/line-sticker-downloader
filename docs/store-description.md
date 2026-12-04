# Edge Add-ons / Chrome Web Store Description (English)

This file is the source of truth for the store listing text. Copy it into the
publisher dashboard when updating the listing. Last updated: 2026-12-04 (v1.4.2).

---

A lightweight browser extension for selectively downloading sticker and emoji assets from LINE Store product pages.

**Getting started:** Open a LINE sticker or emoji **product page** (`store.line.me/stickershop/product/...` or `emojishop/product/...`). Once the sticker grid loads, look for the small **"LINE Downloader"** bubble — it can be dragged and snaps to the screen edge, so it may be tucked in a corner. Click it to open the panel.

Pick exactly what you want — select individual items, use shift-click for ranges, or select all at once. Download static stickers as PNG, animated stickers as APNG, or convert them to GIF directly in your browser with no remote server required.

Features:
- Selective download with individual, range, and batch selection
- Animated sticker support — download as APNG or convert to GIF locally
- Organized output — files saved as StickerPackName_AuthorName/
- Compact floating interface that stays out of your way
- Multi-language UI: English, 简体中文, 繁體中文, 日本語, 한국어

All processing happens locally in your browser — no analytics, no telemetry, no uploads.

---

## Manifest strings (i18n)

The name and short description shown in the browser (extension card, install
prompt) come from `manifest.json` via `_locales`. All five UI languages are now
covered, so these fields follow the browser language:

| Locale | Short description (also usable as the store "short description") |
| --- | --- |
| en | Select and download LINE Store stickers and emojis. Supports PNG, APNG, and optional in-browser GIF conversion. |
| zh_CN | 从 LINE Store 页面选择性下载贴纸和表情。支持 PNG、APNG 格式，可选浏览器内 GIF 转换。 |
| zh_TW / zh_HK | 從 LINE Store 頁面選擇性下載貼圖和表情。支援 PNG、APNG 格式，可選瀏覽器內 GIF 轉換。 |
| ja | LINE STORE のステッカーや絵文字を選んでダウンロード。PNG・APNG に対応し、ブラウザ内で GIF 変換もできます。 |
| ko | LINE STORE의 스티커와 이모티콘을 선택해 다운로드하세요. PNG·APNG를 지원하며 브라우저에서 GIF 변환도 가능합니다. |

The long description above (the part you paste into the listing) is **not**
pulled from `_locales` — store listings are localized separately in the
publisher dashboard. The English text stays the source of truth; translate it
per language there if you want localized listings.

---

## Change log for this text

- 2026-12-04: Added the manifest i18n table; `_locales` now ships en / zh_CN /
  zh_TW / zh_HK / ja / ko, so the browser-side name and description follow the
  browser language instead of falling back to English.
- 2026-11-30 (v1.4.1): Added a **Getting started** section to address "it doesn't work" reports — new users often open the LINE homepage instead of a product page, or miss the edge-snapped bubble. Reworded the privacy line from "No data is collected or transmitted" to "no analytics, no telemetry, no uploads" for accuracy (the extension does fetch sticker assets from LINE's CDN).
