# NovelAI Helper · 绘图增强助手

[中文](#中文介绍) | [English](#english-intro)

<a id="中文介绍"></a>

## 简介（中文）

NovelAI Helper 是同时提供油猴脚本和浏览器扩展的 NovelAI 增强工具。

- **界面汉化**：内置 1600 多条词条，对图像生成页完整中文翻译，含动态句式与元数据提示。
- **标签联想**：输入提示词时弹出浮层，支持英文拼写纠错、中文联想与同义词匹配、匹配度排序；可查看释义、别名、常见搭配，内置搜索框与收藏/排除标签页。
- **提示词辅助**：Ctrl+方向键调整标签权重或移动位置，一键清理重复/多余空格，插入后自动补逗号。
- **悬浮球系统**：页面上的可拖动悬浮球，点击展开设置面板（界面语言、网页大小、自动格式化、中文联想、快捷键说明）；可拖到屏幕四边吸附靠边、点击边缘球弹出回到原位，位置自动记忆；配色跟随站点主题色。
- **历史会话查看**：辅助浏览生成记录。

两个版本功能一致，按需选用即可。

<a id="english-intro"></a>

## Overview (English)

NovelAI Helper is a NovelAI enhancement available as both a userscript and a browser extension.

- **Tag suggestions**: A popup while you type, with English typo correction and relevance ranking. Browse definitions, aliases, and common pairings; use the built-in search box and Favorites/Excluded tabs.
- **Prompt assistance**: Ctrl+Arrow keys to adjust tag weights or swap positions, one-click cleanup of duplicates and extra spaces, and automatic comma insertion.
- **Floating ball system**: A draggable ball that opens the settings panel (UI scale, auto-format, shortcut reference). Snap it to any screen edge, tap the edge ball to restore its position, with auto-saved placement and theme-matched colors.
- **Session history**: Browse and review your generation records.

Both versions share the same features — pick whichever you prefer.

---

## 版本 / 作者 / 许可

- 版本：1.5
- 作者：Hayasakai
- 许可：MIT

## 两种使用方式

### 浏览器扩展

1. 打开 `chrome://extensions` 或 `edge://extensions`。
2. 开启开发者模式。
3. 选择「加载已解压的扩展程序」，指向 `extension/` 目录。
4. 打开 <https://novelai.net/image>。

详细说明见 [`extension/README.md`](extension/README.md)。

### 油猴脚本

安装 Tampermonkey 或 Violentmonkey 后，安装 `userscript/NovelAI-Helper.user.js` 即可。

## 功能详情

- 设置面板：点击屏幕上的悬浮球打开（球的大小随分辨率自适应，可拖到页面任意位置并记住坐标；拖到屏幕边缘会自动收进去只露一半，点击时滑出到光标之外并打开设置；打开时按 NovelAI 主题色高亮，平时半透明）。面板本身也跟随站点主题（深色/浅色底、强调色、开关与标题色点都取自 NovelAI 当前配色），内可切换界面语言、调整网页大小（50%–200%，默认 100%，只缩放 NovelAI 网页本身）、自动格式化、清理提示词、中文提示词联想（仅中文界面显示），面板底部显示当前词条数量（词库按需自动下载，不再单独设刷新入口）；「快捷键」分组默认折叠，点击标题展开；点击面板以外的空白处会自动收起；面板会按屏幕大小缩放，可拖动，位置会记住。
- 界面汉化：与浮层文字共用一项「界面语言」设置，切换后页面与浮层同时生效。中文界面下可直接输入中文找标签，也可以在设置里关掉「中文提示词联想」；英文界面不使用中文联想，该开关会自动隐藏。
- 容错检索：英文查询拼错时（`transparant background`）按编辑距离给出最接近的标签并标注「没有精确匹配」，云端结果回来再替换；只对纯英文生效。
- 中文同义扩展：中文可以按口语说法查（`蓝眼睛`、`白色头发`、`猫耳朵`、`银发`），不要求跟词库一字不差——会自动收敛「的／色／头」这类冗余成分、对齐「眼／瞳」「发／头发」两种写法，并把「雪白 → 白」「银发 → 灰发」等同位色归到一起。只在原写法查不到时补充，结果全部靠同义命中时列表顶部会注明「没有完全相同的写法，下面按同义理解」；能精确命中的标签始终排在同义结果前面。
- 规范写法提示：输入一个 Danbooru 已改名的标签（如 `belly button` → `navel`）时，联想列表顶部提示「已改名为 navel」并给出「替换」按钮，点一下把提示词里的旧名换成规范写法；标签详情面板也会显示同一提示与「改用」按钮。只认 Danbooru 生效中的别名记录（已废弃的不提示），查询结果缓存 30 分钟，接口失败时静默跳过、不影响联想。
- 共现推荐：标签详情面板底部按标签类型分组列出最多 8 个「常一起出现」的标签——角色给「外观特征 + 同作品角色」，作品给「作品角色 + 常见元素」，画师给「常画角色 + 常见元素」，并过滤泛化词；点一下即插入，可连续加点。主接口没数据时有三层兜底：同响应里的 wiki 引用标签 → 去掉分类限制再请求一次（本地按分组筛） → 本地词库按同作品/同首尾词推荐（会标注「本地推荐 · 点此重试」，不冒充真实共现数据）。
- 标签联想：按类型、词条、中文翻译、热度四列展示（英文界面自动去掉中文列，改用英文分类与 Danbooru 英文简介）；支持 Danbooru / Gelbooru 补全与 Danbooru 云端中文词库；云端词库走 GitHub Raw / jsDelivr / HuggingFace 三源兜底，支持按别名检索。
- 标签操作：右键收藏或排除；方向键切换词条；`Ctrl` + 左键单击词条打开对应 Danbooru 页面。词库状态与强制刷新在设置面板中。
- 浮层自适应：字号与卡片尺寸随浮层自身大小等比联动，拖动右下角缩放浮层即可调整；默认 760×420 为标准比例。
- 标签详情面板：由标签浮层头部「详情面板」开关控制（开关状态会记住）。开启后面板紧贴标签浮层右侧，宽度为浮层的一半、高度与浮层一致、顶底对齐，并随浮层拖动、缩放同步移动；简介区自动拉伸填满面板、四个操作按钮按内容宽度居中收拢，无多余留白。展示当前标签的英文名（左对齐）、中文翻译、分类、数量与说明（优先用词库 notes，没有时回退 Danbooru wiki），可插入、复制或打开 Danbooru。鼠标移向面板点按钮时详情保持锁定，不会被途经的其他卡片替换；停留在新卡片上则恢复正常切换。关闭后隐藏，不再以浮窗形式显示。
- 标签浮层：可拖动标题栏移动，可拖拽右下角自由缩放；支持列表/卡片视图切换；列数与候选数量随窗口自动调整，尺寸、位置和视图模式会记住并在刷新后恢复。
- 提示词增强：`Ctrl` + `↑`/`↓` 每次 0.05 调权重，`Ctrl` + `←`/`→` 左右移动标签，调整后不吞逗号、不凭空生成逗号；另有自动格式化、收藏/排除标签、画师前缀。「清理提示词」会去重、收紧空格、逐行补逗号，多行提示词按原有行结构原样保留，不会把行粘在一起或打乱顺序；用户自己敲的空行也会原样保留（只有首尾的空行会被去掉），方便用空行给提示词分段。
- 分类配色：按通用、画师、作品、角色、元标签为提示词着色。
- 历史管理：生成图片保存在浏览器 IndexedDB，支持复制、导出 ZIP 与画廊查看。

## 目录

- `src/`：扩展源码。
- `extension/`：可加载的浏览器扩展。
- `userscript/NovelAI-Helper.user.js`：油猴脚本。
- `tools/`：构建与打包脚本。
- `release/`：扩展发布包。

## 开发

```powershell
npm install
node tools/verify-css.mjs
node tools/build-extension.mjs
node tools/build-userscript.mjs
node tools/package-extension.mjs
```

构建会调用 terser 压缩代码与内联样式，扩展与油猴脚本复用同一份压缩产物，保证两端功能一致；构建阶段会校验所有产物为合法 UTF-8、扫描并拒绝一切非字符，并且断言 CSS 压缩前后选择器语义一致（防止 `]` 后的后代选择器空格被误删，导致列表模式等样式失效）。打包脚本生成标准 ZIP（正斜杠路径），并同步输出解压目录 `release/NovelAI_Helper_v<版本>/`。

第三方许可见 `THIRD_PARTY_NOTICES.md` 与 `LICENSE`。
