globalThis.SessionViewer = (() => {
  const CSS = `
:root{
  color-scheme:dark;
  --sz:220px;
  --sv-bg:#12131c;
  --sv-surface:#1a1c2a;
  --sv-hint:#262944;
  --sv-text:#e8e8f0;
  --sv-muted:#aab;
  --sv-border:#33365a;
  --sv-border-soft:#444876;
  --sv-accent:#8fa5ff;
  --sv-accent-text:#12131c;
  --sv-hover:#262946;
  --sv-danger:#ff8484;
  --sv-scroll:#4b4e6b;
  --sv-shadow:0 18px 48px rgba(0,0,0,.55);
  --sv-font:system-ui,sans-serif;
}
*{box-sizing:border-box}
body{margin:0;background:var(--sv-bg);color:var(--sv-text);font:14px/1.5 var(--sv-font);scrollbar-color:var(--sv-scroll) transparent}
header{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:10px 14px;background:var(--sv-surface);border-bottom:1px solid var(--sv-border)}
header h1{font-size:15px;margin:0;flex:1 1 220px}
input,select,button{background:var(--sv-hint);color:var(--sv-text);border:1px solid var(--sv-border-soft);border-radius:6px;padding:4px 8px;font:inherit}
button{cursor:pointer} button:hover{border-color:var(--sv-accent)} input[type=range]{padding:0;width:120px}
#grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--sz),1fr));gap:10px;padding:14px}
figure{margin:0;background:var(--sv-surface);border-radius:8px;overflow:hidden;cursor:pointer;border:1px solid transparent}
figure:hover{border-color:var(--sv-accent)} figure[hidden]{display:none}
figure img,figure .ph{width:100%;aspect-ratio:1/1;object-fit:contain;background:#000;display:block}
figure .ph{display:flex;align-items:center;justify-content:center;color:var(--sv-muted);font-size:12px}
figcaption{padding:4px 8px;font-size:11px;color:var(--sv-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lb{position:fixed;inset:0;z-index:10;background:rgba(0,0,0,.87);display:grid;grid-template-columns:1fr minmax(280px,420px);opacity:0;visibility:hidden;pointer-events:none}
#lb.on{opacity:1;visibility:visible;pointer-events:auto}
#lb.closing{opacity:0;visibility:visible;pointer-events:none}
#lbimg{display:flex;align-items:center;justify-content:center;min-width:0;min-height:0;padding:10px;position:relative}
#lbimg img{max-width:100%;max-height:100vh;object-fit:contain}
#lbimg button.nav{position:absolute;top:50%;transform:translateY(-50%);font-size:22px;padding:8px 12px;opacity:.8}
#lbprev{left:8px} #lbnext{right:8px}
#info{overflow:auto;background:var(--sv-surface);padding:12px;border-left:1px solid var(--sv-border);scrollbar-color:var(--sv-scroll) transparent}
.sec{margin-bottom:10px} .sec b{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--sv-accent);margin-bottom:2px}
.sec pre{margin:0;white-space:pre-wrap;word-break:break-word;background:var(--sv-bg);padding:6px 8px;border-radius:6px;font:12px/1.5 ui-monospace,monospace;scrollbar-color:var(--sv-scroll) transparent}
footer{padding:10px 14px;color:var(--sv-muted);font-size:12px}
@media (max-width:800px){#lb{grid-template-columns:1fr;grid-template-rows:55vh 1fr}}
@media (prefers-reduced-motion: reduce){button,figure,#lb{transition:none!important}#lbimg img{animation:none!important}}`;

  const THEME_MAP = {
    bg: '--sv-bg',
    surface: '--sv-surface',
    hint: '--sv-hint',
    text: '--sv-text',
    muted: '--sv-muted',
    border: '--sv-border',
    'border-soft': '--sv-border-soft',
    accent: '--sv-accent',
    'accent-text': '--sv-accent-text',
    hover: '--sv-hover',
    danger: '--sv-danger',
    scroll: '--sv-scroll',
    shadow: '--sv-shadow',
    font: '--sv-font',
  };

  function readViewerTheme() {
    const rootStyle = getComputedStyle(document.documentElement);
    const vars = [];
    for (const [key, target] of Object.entries(THEME_MAP)) {
      const value = rootStyle.getPropertyValue(`--nai-popup-${key}`).trim();
      if (value) vars.push(`${target}:${value}`);
    }
    const popupEl = document.querySelector('.autocomplete-container');
    let mode = popupEl && popupEl.dataset.naiTheme;
    if (mode !== 'light' && mode !== 'dark') {
      const raw = rootStyle.getPropertyValue('--nai-popup-bg').trim()
        || getComputedStyle(document.body).backgroundColor
        || '';
      const nums = raw.match(/[\d.]+/g);
      if (nums && nums.length >= 3) {
        const [r, g, b] = nums.map(Number);
        mode = (0.2126 * r + 0.7152 * g + 0.0722 * b) > 140 ? 'light' : 'dark';
      } else {
        mode = 'dark';
      }
    }
    vars.push(`color-scheme:${mode}`);
    return vars.join(';');
  }

  const dec = (u8) => new TextDecoder().decode(u8);
  const pad = (n) => String(n).padStart(2, '0');
  const first = (...xs) => xs.find((x) => x !== undefined && x !== null && x !== '' && x !== '<Undefined>');

  function prettyModel(value, zh) {
    const raw = String(value || '');
    if (!raw) return '';
    const lower = raw.toLowerCase();
    const t = (a, b) => zh ? a : b;
    let label = raw;
    if (/v5.*turbo/.test(lower)) label = t('NovelAI Diffusion V5 完整 Turbo', 'NovelAI Diffusion V5 Full Turbo');
    else if (/v5.*full/.test(lower)) label = t('NovelAI Diffusion V5 完整', 'NovelAI Diffusion V5 Full');
    else if (/v5.*curated/.test(lower)) label = t('NovelAI Diffusion V5 精选', 'NovelAI Diffusion V5 Curated');
    else if (/v4[.]?5.*full/.test(lower)) label = t('NovelAI Diffusion V4.5 完整', 'NovelAI Diffusion V4.5 Full');
    else if (/v4[.]?5.*curated/.test(lower)) label = t('NovelAI Diffusion V4.5 精选', 'NovelAI Diffusion V4.5 Curated');
    else if (/v4.*full/.test(lower)) label = t('NovelAI Diffusion V4 完整', 'NovelAI Diffusion V4 Full');
    else if (/v4.*curated/.test(lower)) label = t('NovelAI Diffusion V4 精选', 'NovelAI Diffusion V4 Curated');
    else if (/v3.*(full|furry)/.test(lower)) label = t('NovelAI Diffusion V3 兽人', 'NovelAI Diffusion V3 Furry');
    else if (/v3/.test(lower)) label = t('NovelAI Diffusion V3 动漫', 'NovelAI Diffusion V3 Anime');
    return label === raw ? raw : `${label} (${raw})`;
  }

  function toDate(v) {
    if (v instanceof Date) return v;
    if (typeof v !== 'string') return null;
    const d = new Date(/(Z|[+-]\d\d:?\d\d)$/.test(v) ? v : v + 'Z');
    return isNaN(d) ? null : d;
  }
  const fmtTime = (d) => d ? `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}` : '';

  async function pngComment(blob) {
    if (!blob) return null;
    const u8 = new Uint8Array(await blob.slice(0, 65536).arrayBuffer());
    if (u8[0] !== 0x89 || u8[1] !== 0x50) return null;
    const dv = new DataView(u8.buffer);
    let p = 8;
    while (p + 12 <= u8.length) {
      const n = dv.getUint32(p), t = String.fromCharCode(u8[p + 4], u8[p + 5], u8[p + 6], u8[p + 7]);
      if (t === 'IDAT' || t === 'IEND' || p + 12 + n > u8.length) break;
      if (t === 'tEXt') {
        const d = u8.subarray(p + 8, p + 8 + n), z = d.indexOf(0);
        if (z > 0 && dec(d.subarray(0, z)) === 'Comment') { try { return JSON.parse(dec(d.subarray(z + 1))); } catch (_) { return null; } }
      }
      p += 12 + n;
    }
    return null;
  }

  async function buildItems(data, urls, zh) {
    const blobs = new Map(data.images);
    const byId = new Map(data.groups);
    const order = data.meta.groupOrder || [];
    const gids = [...order.filter((g) => byId.has(g)), ...data.groups.map(([g]) => g).filter((g) => !order.includes(g))];
    const items = [];
    for (const gid of gids) {
      for (const im of byId.get(gid).images || []) {
        const iid = im.data && im.data[0];
        const blob = blobs.get(iid) || null;
        const m = await pngComment(blob);
        const p = im.params || {}, pp = p.params || {};
        const chars = m && m.v4_prompt && m.v4_prompt.caption && m.v4_prompt.caption.char_captions
          ? m.v4_prompt.caption.char_captions.map((c) => c.char_caption)
          : (pp.characterPrompts || []).map((c) => c && c.prompt).filter(Boolean);
        let url = '';
        if (blob) { url = URL.createObjectURL(blob); urls.push(url); }
        const modelRaw = first(p.model) || '';
        items.push({
          iid, url, time: toDate(im.genDateTime), modelLabel: prettyModel(modelRaw, zh),
          thumb: typeof im.thumbnail === 'string' && im.thumbnail.startsWith('data:image/') ? im.thumbnail : '',
          prompt: first(m && m.prompt, p.prompt) || '', negative: first(m && m.uc, p.negPrompt, pp.uc) || '', chars,
          seed: first(m && m.seed, p.seed) ?? '', model: modelRaw,
          steps: first(m && m.steps, pp.steps) ?? '', scale: first(m && m.scale, pp.scale) ?? '',
          sampler: first(m && m.sampler, pp.sampler) || '', noise: first(m && m.noise_schedule, pp.noise_schedule) || '',
          width: first(im.width, m && m.width, pp.width) || '', height: first(im.height, m && m.height, pp.height) || '',
        });
      }
    }
    items.sort((a, b) => (a.time || 0) - (b.time || 0));
    items.forEach((it, i) => { it.no = i + 1; });
    return items;
  }

  const sessionName = (name, zh) => {
    const raw = String(name || 'History');
    const m = raw.match(/^\s*(History|历史记录)(?:\s*[（(](副本|导入|Copy|Imported)[）)])?\s*$/);
    if (!m) return raw;
    const base = zh ? '历史记录' : 'History';
    if (!m[2]) return base;
    const copy = /副本|Copy/.test(m[2]);
    return base + (zh
      ? (copy ? '（副本）' : '（导入）')
      : (copy ? ' (Copy)' : ' (Imported)'));
  };

  async function open(w, data, opts = {}) {
    let zh = false;
    try {
      const raw = (opts && opts.locale)
        || (typeof w.__NAI_UI_LOCALE__ === 'function' ? w.__NAI_UI_LOCALE__() : '')
        || w.document.documentElement.dataset.naiLocale
        || 'en';
      zh = raw !== 'en';
    } catch (_) { }
    const L = (a, b) => zh ? a : b;
    try { w.__naiViewerDispose?.(); } catch (_) { }
    const d = w.document;
    const urls = [];
    const items = await buildItems(data, urls, zh);
    const el = (tag, props = {}, ...kids) => {
      const e = d.createElement(tag);
      for (const [k, v] of Object.entries(props)) { if (k === 'text') e.textContent = v; else e[k] = v; }
      e.append(...kids);
      return e;
    };
    d.head.textContent = ''; d.body.textContent = '';
    d.head.append(el('meta', { charset: 'utf-8' }), el('style', { textContent: CSS + `\n:root{${readViewerTheme()}}` }));
    const sessionTitle = sessionName(data.meta.name, zh);
    const savedTime = fmtTime(toDate(data.meta.lastSavedAt));
    d.title = zh ? `${sessionTitle} 列表（${items.length} 张）` : `${sessionTitle} — List (${items.length} images)`;

    const requested = opts && opts.embed && opts.controls;
    const embedded = !!(requested && requested.search && requested.sort && requested.sizeIn && requested.count);
    const grid = el('div', { id: 'grid' });
    const search = embedded ? requested.search : el('input', { type: 'search', placeholder: L('按提示词、种子筛选', 'Filter by prompt or seed'), size: 24 });
    const sizeIn = embedded ? requested.sizeIn : el('input', { type: 'range', min: 120, max: 520, value: 220, title: L('缩略图大小', 'Thumbnail size') });
    const sort = embedded ? requested.sort : el('select', {}, el('option', { value: 'asc', text: L('由旧到新', 'Oldest first') }), el('option', { value: 'desc', text: L('由新到旧', 'Newest first') }));
    const count = embedded ? requested.count : el('span', { text: `${items.length} ${L('张', 'images')}` });
    d.body.append(
      ...(embedded ? [] : [el('header', {}, el('h1', { text: `${sessionTitle} — ${savedTime}` }), search, sort, sizeIn, count)]),
      grid,
      el('footer', { text: L('本标签页中的图像只有在原 NovelAI 标签页保持打开时才能显示。关闭或重新加载原标签页后，这些图像将无法显示。', 'Images here only load while the original NovelAI tab stays open. Closing or reloading that tab stops them from loading.') }),
    );
    try { opts?.onMeta?.({ title: d.title, time: savedTime, count: items.length }); } catch (_) { }

    const cards = items.map((it, i) => {
      const cap = `#${it.no}  ${fmtTime(it.time)}  seed ${it.seed}`;
      const media = it.url || it.thumb
        ? el('img', { src: it.url || it.thumb, loading: 'lazy', decoding: 'async', alt: `#${it.no}` })
        : el('div', { className: 'ph', text: L('无图像', 'No image') });
      const fig = el('figure', { title: it.prompt }, media, el('figcaption', { text: it.url ? cap : cap + L('（无原图）', ' (thumbnail only)') }));
      fig.dataset.q = [it.prompt, it.negative, it.seed, it.model, ...it.chars].join('\n').toLowerCase();
      fig.addEventListener('click', () => show(i));
      return fig;
    });
    grid.append(...cards);

    const lbImg = el('img'); const nav = (id, t, dir) => { const b = el('button', { id, className: 'nav', text: t, title: dir < 0 ? L('上一张 (←)', 'Previous (←)') : L('下一张 (→)', 'Next (→)') }); b.addEventListener('click', (e) => { e.stopPropagation(); step(dir); }); return b; };
    const lbWrap = el('div', { id: 'lbimg' }, nav('lbprev', '◀', -1), lbImg, nav('lbnext', '▶', 1));
    const info = el('div', { id: 'info' });
    const lb = el('div', { id: 'lb' }, lbWrap, info);
    d.body.append(lb);
    let cur = -1;
    function closeLightbox() {
      if (!lb.classList.contains('on')) return;
      lb.classList.remove('on', 'closing');
      cur = -1;
    }
    const visible = () => [...grid.children].map((c) => cards.indexOf(c)).filter((i) => i >= 0 && !cards[i].hidden);
    const copy = async (text) => {
      try { await w.navigator.clipboard.writeText(text); return; } catch (_) { }
      const t = el('textarea', { value: text }); d.body.append(t); t.select(); try { d.execCommand('copy'); } catch (_) { } t.remove();
    };
    const section = (label, text) => {
      const btn = el('button', { text: L('复制', 'Copy') });
      btn.addEventListener('click', async () => { await copy(text); btn.textContent = L('已复制', 'Copied'); setTimeout(() => { btn.textContent = L('复制', 'Copy'); }, 800); });
      return el('div', { className: 'sec' }, el('b', {}, el('span', { text: label }), btn), el('pre', { text }));
    };
    function show(i) {
      cur = i; const it = items[i];
      lbImg.src = it.url || it.thumb || '';
      info.textContent = '';
      info.append(
        el('div', { className: 'sec' }, el('b', { text: `#${it.no} / ${items.length}` }),
          el('pre', { text: `${fmtTime(it.time)}\n${it.modelLabel || it.model}\n${it.width}×${it.height}  ${L('步数', 'Steps')} ${it.steps}  ${L('缩放', 'Scale')} ${it.scale}\n${it.sampler} ${it.noise}\nseed ${it.seed}\n${it.iid}${it.url ? '' : `\n${L('（无原图：显示缩略图）', '(thumbnail only — full image unavailable)')}`}` })),
        section(L('提示词', 'Prompt'), it.prompt),
        ...it.chars.map((c, k) => section(L(`角色${k + 1}`, `Character ${k + 1}`), c)),
        section(L('负面提示词', 'Negative prompt'), it.negative),
      );
      lb.classList.remove('closing');
      lb.classList.add('on');
    }
    function step(dir) {
      const v = visible(); if (!v.length) return;
      const pos = v.indexOf(cur); show(v[(pos < 0 ? 0 : (pos + dir + v.length) % v.length)]);
    }
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target === lbWrap) closeLightbox(); });
    d.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('on')) return;
      if (e.key === 'Escape') { closeLightbox(); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
    });

    const applyFilter = () => {
      const q = (search.value || '').toLowerCase(); let n = 0;
      for (const c of cards) { c.hidden = !!q && !c.dataset.q.includes(q); if (!c.hidden) n++; }
      count.textContent = `${n} ${L('张', 'images')}`;
    };
    const applySize = () => grid.style.setProperty('--sz', sizeIn.value + 'px');
    const applySort = () => {
      const list = sort.value === 'desc' ? [...cards].reverse() : cards;
      grid.append(...list);
    };
    if (embedded) {
      search.oninput = applyFilter;
      sizeIn.oninput = applySize;
      sort.onchange = applySort;
      applySize();
      if (sort.value === 'desc') applySort();
      applyFilter();
    } else {
      search.addEventListener('input', applyFilter);
      sizeIn.addEventListener('input', applySize);
      sort.addEventListener('change', applySort);
    }

    const timer = setInterval(() => {
      if (w.closed) { clearInterval(timer); urls.forEach((u) => URL.revokeObjectURL(u)); }
    }, 3000);
    try {
      w.__naiViewerDispose = () => {
        clearInterval(timer);
        urls.forEach((u) => URL.revokeObjectURL(u));
        urls.length = 0;
      };
    } catch (_) { }
    return items.length;
  }

  return { open };
})();
