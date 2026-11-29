// 删除源码中含中文的注释（acorn 定位，字符串里的 /* */ 与 // 不受影响）
// 用法：node tools/strip-comments.mjs
import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';

const files = ['src/base.js', 'src/session-content.js', 'src/session-core.js', 'src/session-viewer.js', 'src/bridge.js', 'src/background.js'];
const hasCJK = (t) => /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(t);

for (const rel of files) {
    const file = path.join(process.cwd(), rel);
    const src = fs.readFileSync(file, 'utf8');
    const comments = [];
    acorn.parse(src, {
        ecmaVersion: 'latest',
        ranges: true,
        onComment: (block, text, start, end) => comments.push({ block, text, start, end }),
    });
    const targets = comments.filter((c) => hasCJK(c.text));
    if (!targets.length) {
        console.log(rel.padEnd(28), '无中文注释');
        continue;
    }
    // 从后往前删，避免位移。整行注释连行一起删；行尾注释只删注释本体
    const lines = [];
    let out = src;
    for (const c of targets.reverse()) {
        const lineStart = src.lastIndexOf('\n', c.start) + 1;
        const before = src.slice(lineStart, c.start);
        if (before.trim() === '') {
            // 整行注释：从行首删到行尾（含换行）
            let lineEnd = src.indexOf('\n', c.end);
            lineEnd = lineEnd < 0 ? src.length : lineEnd + 1;
            out = out.slice(0, lineStart) + out.slice(lineEnd);
        } else {
            // 行尾/行中注释：删注释及它前面的缩进空格
            let cutStart = c.start;
            while (cutStart > lineStart && (src[cutStart - 1] === ' ' || src[cutStart - 1] === '\t')) cutStart -= 1;
            out = out.slice(0, cutStart) + out.slice(c.end);
        }
    }
    // 连续空行压缩为最多一行（删注释留下的空档）
    out = out.replace(/\n{3,}/g, '\n\n');
    acorn.parse(out, { ecmaVersion: 'latest' }); // 转换后必须仍是合法 JS
    fs.writeFileSync(file, out);
    console.log(rel.padEnd(28), '删除注释', targets.length, '处 →', out.length, '字符');
}
console.log('DONE');
