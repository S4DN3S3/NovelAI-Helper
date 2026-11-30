import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';

const files = ['src/base.js', 'src/session-content.js', 'src/session-core.js', 'src/session-viewer.js', 'src/bridge.js', 'src/background.js', 'tools/build-userscript.mjs', 'tools/build-extension.mjs', 'tools/minify.mjs', 'tools/package-extension.mjs', 'tools/strip-comments.mjs', 'tools/verify-css.mjs'];
const hasCJK = (t) => /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(t);

for (const rel of files) {
    const file = path.join(process.cwd(), rel);
    const src = fs.readFileSync(file, 'utf8');
    const comments = [];
    acorn.parse(src, {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ranges: true,
        onComment: (block, text, start, end) => comments.push({ block, text, start, end }),
    });
    const targets = comments.filter((c) => hasCJK(c.text));
    if (!targets.length) {
        console.log(rel.padEnd(28), '无中文注释');
        continue;
    }
    const lines = [];
    let out = src;
    for (const c of targets.reverse()) {
        const lineStart = src.lastIndexOf('\n', c.start) + 1;
        const before = src.slice(lineStart, c.start);
        if (before.trim() === '') {
            let lineEnd = src.indexOf('\n', c.end);
            lineEnd = lineEnd < 0 ? src.length : lineEnd + 1;
            out = out.slice(0, lineStart) + out.slice(lineEnd);
        } else {
            let cutStart = c.start;
            while (cutStart > lineStart && (src[cutStart - 1] === ' ' || src[cutStart - 1] === '\t')) cutStart -= 1;
            out = out.slice(0, cutStart) + out.slice(c.end);
        }
    }
    out = out.replace(/\n{3,}/g, '\n\n');
    acorn.parse(out, { ecmaVersion: 'latest', sourceType: 'module' });
    fs.writeFileSync(file, out);
    console.log(rel.padEnd(28), '删除注释', targets.length, '处 →', out.length, '字符');
}
console.log('DONE');
