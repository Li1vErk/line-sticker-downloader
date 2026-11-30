# FS Access Probe — 自选下载目录可行性探针

这是一个**独立的 demo 扩展**，用于实证 File System Access API 在扩展各上下文中是否可用，从而决定正式版"用户自选下载位置"该走哪条路。**不修改、不影响** line-sticker-downloader 的生产代码。

## 加载方式

1. Chrome / Edge 打开 `chrome://extensions/`（Edge 为 `edge://extensions/`），开启**开发者模式**。
2. 点击**加载已解压的扩展程序**，选择本目录 `demo/dir-picker/`。
3. 点击工具栏中的扩展图标，弹出探针面板。

> 建议用一个专门的测试文件夹（如桌面上的 `fs-probe-test`）做实验，所有写入都落在其中 `fs-probe/` 子目录下。

## 测试步骤与判定

按顺序点击面板里的按钮，观察日志颜色：

| 步骤 | 按钮 | 验证什么 | 预期 |
| --- | --- | --- | --- |
| 1 | 选文件夹 + 写入 | popup 有用户手势，`showDirectoryPicker()` 应可用；存 IDB 后写入 | ✅ 绿色：弹目录对话框、写入成功 |
| 2 | 从 IDB 取 handle 写入 | handle 经 IndexedDB 序列化后是否保留权限 | ✅ 写入成功 |
| 3 | 检查权限状态 | `queryPermission()` 返回值 | `granted` 为佳 |
| 4 | 重新申请权限 | `requestPermission()`（需用户手势，popup 点击满足） | `granted` |
| 5 | background SW 写入 | **关键**：service worker 里 `getDirectoryHandle()` / `createWritable()` 是否可用 | 若失败 → SW 路径不可用 |
| 6 | offscreen 写入 | 备选路径：offscreen document（有 DOM）取 handle 写入 | 若成功 → 可作为 SW 的替代方案 |

## 如何解读结果（对照正式版方案）

- **步骤 1–2 通过，步骤 5 失败**：说明 handle 本身可用，但 service worker 不能写文件。正式版应走 **offscreen document 中转**（步骤 6 若通过即验证可行），或把写入放到 popup。
- **步骤 5 通过**：最理想，正式版可直接在 background 里写入，架构最简单。
- **步骤 6 通过**：即使 SW 不行，也能用 offscreen document 承担写入，只需 background 负责创建 offscreen 并转发消息。
- **步骤 4 返回 `prompt` 或失败**：说明权限会过期，正式版每次下载前需 `queryPermission()`，必要时引导用户在 popup 里点一次授权。

## 需要记录的证据

请把以下内容截图或文字回传，用于决定正式版架构：

1. 步骤 1–6 的日志行（成功/失败、错误名与信息）。
2. background service worker 控制台输出（扩展详情页 → "Service Worker" → Inspect）：
   - `typeof showDirectoryPicker`
   - `typeof indexedDB`
   - `[bg] queryPermission = ...`
3. offscreen 控制台输出（Chrome 的 offscreen 页面不易直接打开；可看步骤 6 的日志结果代替）。
4. 测试文件夹里是否真的生成了 `fs-probe/probe-*.txt` 文件。

## 清理

- 点击"清空已存 handle"删除 IndexedDB 中的目录授权记录。
- 用完直接在扩展页移除本 demo 扩展即可。
