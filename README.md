# NovelAI Helper · 绘图增强助手

为 NovelAI 提供界面汉化、标签联想与提示词辅助、图片反推、历史管理及悬浮球设置的一站式绘图增强工具。

[中文](#中文) | [English](#english)

<a id="中文"></a>

## 功能详情

- **悬浮球设置面板**：可拖动、贴边自动收起、位置记忆，配色跟随站点主题；支持切换语言、网页缩放（50%–200%）、自动格式化、清理提示词与中文联想开关。
- **界面汉化**：1600+ 词条完整汉化生成页，含动态句式与元数据；语言切换对页面和浮层同时生效。
- **标签联想**：输入时弹出，支持英文拼写纠错、中文口语同义检索与匹配度排序；按类型/词条/翻译/热度四列展示（英文界面隐藏中文列），词库三源兜底、支持别名检索。
- **标签详情面板**：紧贴浮层右侧并随之联动，展示释义、分类、数量与说明；可插入/复制/打开 Danbooru，底部按类型列出最多 8 个共现标签，点击即加。
- **规范写法提示**：输入已改名的 Danbooru 标签时提示新写法，一键替换。
- **提示词增强**：`Ctrl` + 方向键调权重或移动标签、自动格式化、去重补逗号、画师前缀；右键收藏/排除，按标签类型着色。
- **浮层交互**：标题栏拖动、右下角缩放、列表/卡片视图切换，尺寸、位置与视图模式自动记忆。
- **历史管理**：生成图片存于 IndexedDB，支持复制、导出 ZIP 与画廊查看。
- **图片反推标签**：拖入或选择本地图片，用 WD14 识别标签与内容评级，勾选后一键复制；每次结果自动存入历史，可搜索、收藏、点选复用。
- **看图操作**：在图片上直接滚轮缩放、左键拖动平移，无需再按 Ctrl 或中键；面板与输入框内操作不受影响。

## 安装

### 浏览器扩展

1. 打开 `chrome://extensions` 或 `edge://extensions`。
2. 开启开发者模式。
3. 选择「加载已解压的扩展程序」，指向 `extension/` 目录。
4. 打开 <https://novelai.net/image>。

详细说明见 [`extension/README.md`](extension/README.md)。

### 油猴脚本

安装 Tampermonkey 或 Violentmonkey 后，可直接在 [GreasyFork 一键安装](https://greasyfork.org/zh-CN/scripts/601650)，或手动安装仓库内的 `userscript/NovelAI-Helper.user.js`。

## 版本 / 作者 / 许可

- 版本：1.7
- 作者：Hayasakai
- 许可：MIT

## 致谢

部分功能基于以下开源项目与在线服务：

- 标签词库：Danbooru 标签中文对照表由 amenorira 提供（MIT）。
- 图片反推：调用 deepghs 的 WD14 在线识别服务，底层模型 WD ViT Tagger v3 由 SmilingWolf 提供（Apache-2.0）。
- 看图操作：交互设计参考 Apocalypse_666 的 NovelAI Image Navigation（CC BY-NC 4.0）。

完整声明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

---

<a id="english"></a>

## Features

All-in-one NovelAI enhancement: smart tag suggestions, prompt tools, image tagging, session history and a floating control ball.

- **Floating settings ball**: Draggable, snaps to the screen edge, remembers its position, and matches the site theme. Switch the interface language, zoom the page (50%–200%), auto-format prompts, and clean up duplicates.
- **Tag suggestions**: A popup while you type, with typo correction, synonym matching, and relevance ranking. Shown in four columns (type, tag, translation, popularity); the translation column is hidden in English mode. Three CDN fallbacks and alias search are supported.
- **Tag detail panel**: Docked to the right of the popup and follows it when moved or resized. Shows definitions, categories, counts, and notes, with insert/copy/open-on-Danbooru actions and up to 8 related tags grouped by type — click to add.
- **Renamed tag hints**: When you type a Danbooru tag that has been renamed, the popup suggests the current name with a one-click replacement.
- **Prompt enhancement**: `Ctrl` + arrow keys to adjust weights or move tags, auto-format, deduplicate and fix commas, artist prefixes, right-click to favorite/exclude, and color coding by tag type.
- **Popup controls**: Drag the title bar, resize from the bottom-right corner, switch between list and card views. Size, position, and view mode are remembered.
- **History**: Generated images are stored in IndexedDB, with copy, ZIP export, and a gallery view.
- **Reverse image tags**: Drop or choose a local image to detect tags and content ratings with WD14, then copy the selected ones. Every result is saved to history — searchable, favoritable and reusable with one click.
- **Image navigation**: Scroll to zoom and left-drag to pan directly on the image — no Ctrl or middle click needed. Panels and input fields keep their normal behavior.

## Installation

### Browser extension

1. Open `chrome://extensions` or `edge://extensions`.
2. Enable Developer mode.
3. Choose "Load unpacked" and select the `extension/` folder.
4. Open <https://novelai.net/image>.

### Userscript

Install Tampermonkey or Violentmonkey, then install from [GreasyFork](https://greasyfork.org/en/scripts/601650) or add `userscript/NovelAI-Helper.user.js` from this repository manually.

## Version / Author / License

- Version: 1.7
- Author: Hayasakai
- License: MIT

## Credits

Some features build on the following open-source projects and online services:

- Tag dataset: Danbooru tag data by amenorira (MIT).
- Reverse image tags: WD14 tagging service by deepghs; model WD ViT Tagger v3 by SmilingWolf (Apache-2.0).
- Image navigation: interaction design based on NovelAI Image Navigation by Apocalypse_666 (CC BY-NC 4.0).

Full notices: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
