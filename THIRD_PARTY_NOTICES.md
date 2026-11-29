# 第三方组件声明

## NovelAI Prompt Helper 1.2.3

- 原作者：Takoro
- 来源：<https://greasyfork.org/scripts/552450>
- 许可：MIT License

本项目的 `src/base.user.js` 内含提示词增强模块，基于该脚本 1.2.3 版整合，保留其 MIT 许可与署名。

## NovelAI 会话管理工具 0.4.1

- 原作者：だくてん
- 许可：MIT License
- 用途：会话 IndexedDB 读写、复制、ZIP 导入导出、画廊查看、存储配额

本项目的 `src/session-core.js`、`src/session-viewer.js`、`src/session-content.js` 基于该工具 0.4.1 版整合，保留其 MIT 许可与署名。

## Danbooru 标签中文对照表

- 作者：amenorira
- 来源：<https://github.com/amenorira/danbooru-tags-data-zh>
- 许可：MIT License
- 用途：运行时拉取 `tags/general.csv`，为标签联想提供中文译名并缓存到本地

## NovelAI Image Navigation 1.0.1

- 原作者：Apocalypse_666
- 来源：<https://greasyfork.org/scripts/592394>
- 许可：CC BY-NC 4.0
- 用途：图片导航交互设计（滚轮缩放、左键拖动平移），实现已按本项目需求重写
- 许可全文：<https://creativecommons.org/licenses/by-nc/4.0/legalcode>

## WD14 反推服务（外部在线服务）

本项目不内置下列服务或模型的代码与权重，仅在网络请求中调用其公开接口：

- Wd14 Tagging Online：由 deepghs 维护的 Hugging Face Space，来源：<https://huggingface.co/spaces/deepghs/wd14_tagging_online>
- WD ViT Tagger v3：底层识别模型，作者 SmilingWolf，许可 Apache-2.0，来源：<https://huggingface.co/SmilingWolf/wd-vit-tagger-v3>
- 许可全文：<https://www.apache.org/licenses/LICENSE-2.0>

---

## MIT License（Takoro / Prompt Helper）

Copyright (c) Takoro

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## MIT License（だくてん / Session Manager）

Copyright (c) 2026 だくてん

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## MIT License（amenorira / Danbooru Tag Chinese Dataset）

Copyright (c) 2026 amenorira

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## CC BY-NC 4.0（Apocalypse_666 / NovelAI Image Navigation）

Copyright (c) 2026 Apocalypse_666

Licensed under Creative Commons Attribution-NonCommercial 4.0 International.
You may share and adapt the material for non-commercial purposes, with
appropriate credit, a link to the license, and an indication of changes.

Full legal code: <https://creativecommons.org/licenses/by-nc/4.0/legalcode>
