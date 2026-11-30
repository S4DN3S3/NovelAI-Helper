(() => {
  if (window.top !== window || document.getElementById('nsm-host')) return;
  const T = globalThis.SessionTool;
  const zhLocale = () => {
    try { return (globalThis.__NAI_UI_LOCALE__?.() || document.documentElement.dataset.naiLocale || 'en') !== 'en'; }
    catch (_) { return false; }
  };
  const L = (zh, en) => zhLocale() ? zh : en;
  const localeNow = () => globalThis.__NAI_UI_LOCALE__?.() || document.documentElement.dataset.naiLocale || 'en';

  const host = document.createElement('div');
  host.id = 'nsm-host';
  host.style.cssText = 'position:fixed;z-index:2147483647;display:none;visibility:hidden;pointer-events:none;';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `
    <style>
      :host {
        width: calc(420px * var(--nai-pn, 1));
        max-width: calc(100vw - 20px);
        --nsm-bg: var(--nai-popup-bg, rgba(25, 26, 46, 0.98));
        --nsm-surface: var(--nai-popup-surface, rgba(255, 255, 255, 0.04));
        --nsm-hint: var(--nai-popup-hint, #141527);
        --nsm-text: var(--nai-popup-text, #e8e8f2);
        --nsm-muted: var(--nai-popup-muted, #8e91ab);
        --nsm-muted-soft: var(--nai-popup-muted-soft, #6d7089);
        --nsm-border: var(--nai-popup-border, #3d3f5c);
        --nsm-border-soft: var(--nai-popup-border-soft, #2b2d46);
        --nsm-accent: var(--nai-fab-accent, var(--nai-popup-accent, #e3cc78));
        --nsm-accent-soft: var(--nai-fab-accent-soft, var(--nai-popup-accent-soft, rgba(227, 204, 120, 0.12)));
        --nsm-accent-text: var(--nai-popup-accent-text, #17182b);
        --nsm-hover: var(--nai-popup-hover, #262946);
        --nsm-danger: var(--nai-popup-danger, #ff8484);
        --nsm-danger-soft: var(--nai-popup-danger-soft, rgba(255, 132, 132, 0.08));
        --nsm-font: var(--nai-popup-font, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif);
        --nsm-shadow: var(--nai-popup-shadow, 0 18px 48px rgba(0, 0, 0, 0.55));
      }
      *{box-sizing:border-box;font-family:var(--nsm-font);line-height:1.45}
      button{font-family:inherit;font-size:calc(12.5px * var(--nai-font-unit, 1));white-space:nowrap;cursor:pointer;padding:calc(5px * var(--nai-pn, 1)) calc(10px * var(--nai-pn, 1));border:1px solid var(--nsm-border);border-radius:7px;background:var(--nsm-surface);color:var(--nsm-text)}
      button:hover:not(:disabled){border-color:var(--nsm-accent);color:var(--nsm-accent)}
      button:disabled{opacity:.5;cursor:default}
      input{font-family:inherit;font-size:calc(12.5px * var(--nai-font-unit, 1))}
      #panel{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--nsm-border);border-radius:12px;background:linear-gradient(var(--nsm-bg),var(--nsm-bg)),#191a2e;color:var(--nsm-text);box-shadow:var(--nsm-shadow);font-size:calc(13px * var(--nai-font-unit, 1));opacity:0;pointer-events:none}
      :host(.nsm-open) #panel{opacity:1;pointer-events:auto}
      :host(.nsm-closing) #panel{pointer-events:none}
      .nai-settings-head{position:relative;display:flex;align-items:center;gap:calc(6px * var(--nai-pn, 1));padding:calc(8px * var(--nai-pn, 1)) calc(12px * var(--nai-pn, 1));border-bottom:1px solid var(--nsm-border-soft);background:var(--nsm-surface);cursor:grab;touch-action:none;user-select:none}
      .nai-settings-head::after{content:'';position:absolute;left:calc(12px * var(--nai-pn, 1));right:calc(12px * var(--nai-pn, 1));bottom:-1px;height:calc(2px * var(--nai-pn, 1));border-radius:2px;background:var(--nsm-accent);opacity:.5}
      .nai-settings-head.is-dragging{cursor:grabbing}
      .nai-settings-title{flex:1;display:flex;align-items:center;gap:calc(8px * var(--nai-pn, 1));font-size:calc(15.5px * var(--nai-font-unit, 1));font-weight:600}
      .nai-settings-title::before{content:'';width:calc(7px * var(--nai-pn, 1));height:calc(7px * var(--nai-pn, 1));flex:none;border-radius:50%;background:var(--nsm-accent);box-shadow:0 0 0 calc(3px * var(--nai-pn, 1)) var(--nsm-accent-soft)}
      .nai-settings-close{width:calc(26px * var(--nai-pn, 1));height:calc(26px * var(--nai-pn, 1));flex:none;display:grid;place-items:center;padding:0;border:0;border-radius:6px;background:transparent;color:var(--nsm-muted);font-size:calc(19px * var(--nai-font-unit, 1));line-height:1}
      .nai-settings-close:hover:not(:disabled){background:var(--nsm-hover);border-color:transparent;color:var(--nsm-text)}
      .nai-settings-body{flex:1 1 auto;overflow-y:auto;padding:calc(11px * var(--nai-pn, 1)) calc(12px * var(--nai-pn, 1)) calc(9px * var(--nai-pn, 1));scrollbar-color:var(--nai-popup-scroll, #4b4e6b) transparent}
      .nai-settings-section{padding-top:0}
      .nai-settings-section-title{display:flex;align-items:center;justify-content:space-between;gap:calc(8px * var(--nai-pn, 1));width:100%;padding:0 0 calc(2px * var(--nai-pn, 1));border:0;background:transparent;color:var(--nsm-muted);font:inherit;font-size:calc(11.5px * var(--nai-font-unit, 1));font-weight:600;letter-spacing:.06em;text-align:left}
      .nai-settings-section-extra{display:inline-flex;align-items:center;gap:calc(5px * var(--nai-pn, 1));color:var(--nsm-muted-soft);font-weight:400;letter-spacing:0}
      .nai-settings-section-extra button{font-size:calc(11.5px * var(--nai-font-unit, 1));padding:calc(3px * var(--nai-pn, 1)) calc(8px * var(--nai-pn, 1))}
      .nai-settings-section-body{padding-top:0}
      .nai-settings-row{display:flex;align-items:center;justify-content:space-between;gap:calc(12px * var(--nai-pn, 1));padding:calc(5px * var(--nai-pn, 1)) 0;border-bottom:1px solid var(--nsm-border-soft)}
      .nai-settings-row:last-child{border-bottom:0}
      .nai-settings-label{min-width:0;font-size:calc(14px * var(--nai-font-unit, 1));line-height:1.35}
      .nai-settings-hint{display:block;margin-top:calc(3px * var(--nai-pn, 1));color:var(--nsm-muted);font-size:calc(12px * var(--nai-font-unit, 1));line-height:1.45}
      #qbanner{background:var(--nsm-danger-soft);border:1px solid var(--nsm-danger);color:var(--nsm-danger);font-weight:600;padding:calc(8px * var(--nai-pn, 1)) calc(10px * var(--nai-pn, 1));border-radius:8px;margin-bottom:calc(6px * var(--nai-pn, 1));font-size:calc(12px * var(--nai-font-unit, 1))}
      #qbanner[hidden]{display:none}
      #qbar{height:calc(6px * var(--nai-pn, 1));background:var(--nsm-border-soft);border-radius:999px;overflow:hidden;margin:calc(4px * var(--nai-pn, 1)) 0}
      #qbar i{display:block;height:100%;width:0;border-radius:999px;background:var(--nsm-accent)}
      #qbar i.warn{background:#f59f00}
      #qbar i.over{background:var(--nsm-danger)}
      .quota-controls{display:flex;align-items:center;justify-content:center;gap:calc(10px * var(--nai-pn, 1));flex-wrap:wrap;padding-top:calc(4px * var(--nai-pn, 1))}
      #qset{display:flex;gap:calc(6px * var(--nai-pn, 1));align-items:center;flex-wrap:wrap;color:var(--nsm-muted);font-size:calc(12px * var(--nai-font-unit, 1))}
      #qin{width:calc(64px * var(--nai-pn, 1));background:var(--nsm-hint);color:var(--nsm-text);border:1px solid var(--nsm-border);border-radius:6px;padding:calc(2px * var(--nai-pn, 1)) calc(6px * var(--nai-pn, 1))}
      #msg{margin:0 0 calc(9px * var(--nai-pn, 1));color:var(--nsm-muted);font-size:calc(11.5px * var(--nai-font-unit, 1));line-height:1.5;white-space:pre-wrap}
      #msg.err{color:var(--nsm-danger)}
      #reload{width:100%;margin-bottom:calc(6px * var(--nai-pn, 1))}
      #reload[hidden]{display:none}
      #list{display:flex;flex-direction:column;gap:calc(5px * var(--nai-pn, 1))}
      .row{display:flex;align-items:center;gap:calc(14px * var(--nai-pn, 1));padding:calc(12px * var(--nai-pn, 1));border:1px solid var(--nsm-border);border-radius:9px;background:var(--nsm-surface)}
      .row:hover{border-color:var(--nsm-accent-soft)}
      .thumb{position:relative;width:calc(112px * var(--nai-pn, 1));height:calc(112px * var(--nai-pn, 1));flex:none;border-radius:7px;overflow:hidden;background:var(--nsm-hint)}
      .row img{width:100%;height:100%;object-fit:contain;border-radius:7px;background:var(--nsm-hint);display:block}
      .info{flex:1;min-width:0;font-size:calc(14px * var(--nai-font-unit, 1));line-height:1.45}
      .id{margin-top:calc(5px * var(--nai-pn, 1));color:var(--nsm-muted);font-size:calc(11.5px * var(--nai-font-unit, 1));white-space:pre-wrap;word-break:break-all}
      .actions{display:flex;gap:calc(6px * var(--nai-pn, 1));flex-direction:column}
      .actions button{font-size:calc(12.5px * var(--nai-font-unit, 1));padding:calc(5px * var(--nai-pn, 1)) calc(9px * var(--nai-pn, 1))}
      .list-actions{display:flex;justify-content:center;gap:calc(6px * var(--nai-pn, 1));padding-top:0}
      .nai-history-empty{padding:calc(18px * var(--nai-font-unit, 1)) 0;text-align:center;color:var(--nsm-muted);font-size:calc(12px * var(--nai-font-unit, 1))}
      :host(.is-anim-in) #panel{animation:nsm-float-in .2s cubic-bezier(.22,.8,.28,1) both;will-change:transform,opacity}
      :host(.is-closing) #panel{animation:nsm-float-out .15s ease-in both;will-change:transform,opacity;pointer-events:none}
      @keyframes nsm-float-in{from{opacity:0;transform:translate(var(--nai-float-x,0px),var(--nai-float-y,8px)) scale(.96)}to{opacity:1;transform:none}}
      @keyframes nsm-float-out{from{opacity:1;transform:none}to{opacity:0;transform:translate(var(--nai-float-x,0px),var(--nai-float-y,8px)) scale(.96)}}
      @media(prefers-reduced-motion:reduce){:host(.is-anim-in) #panel,:host(.is-closing) #panel{animation:none;will-change:auto}}
    </style>
    <div id="panel">
      <div class="nai-settings-head">
        <span class="nai-settings-title">历史管理</span>
        <button class="nai-settings-close" type="button" aria-label="关闭">×</button>
      </div>
      <div class="nai-settings-body">
        <div id="qbanner" hidden></div>
        <div class="nai-settings-section">
          <div class="nai-settings-section-body">
            <div id="msg"></div>
            <button id="reload" hidden>重新加载页面</button>
            <div id="list"></div>
          </div>
        </div>
        <div class="nai-settings-section">
          <div class="nai-settings-section-body">
            <div class="nai-settings-row"><span class="nai-settings-label"><span id="usage-label">使用情况</span><span class="nai-settings-hint" id="qline"></span></span></div>
            <div id="qbar"><i></i></div>
            <div class="quota-controls">
              <div id="qset"><span id="qlabel">上限</span> <input id="qin" type="number" min="0.1" step="0.5"> <span id="qunit">GB</span> <button id="qsave">设置</button> <button id="qauto">恢复默认值</button></div>
              <div class="list-actions"><button id="imp">导入</button><button id="rel">刷新</button></div>
            </div>
          </div>
        </div>
      </div>
      <input id="file" type="file" accept=".zip" hidden>
    </div>`;
  const mountHost = () => {
    const parent = document.body || document.documentElement;
    if (!parent) return false;
    parent.appendChild(host);
    return true;
  };
  if (!mountHost()) document.addEventListener('DOMContentLoaded', mountHost, { once: true });

  let lastThemeAt = 0;
  const originRef = { current: null };
  function historyBridge() {
    return globalThis.__NAI_HISTORY_PANEL__ || null;
  }
  function showThemedHost(origin) {
    try {
      const scale = document.documentElement.style.getPropertyValue('--nai-pn')
        || document.querySelector('.nai-settings-panel')?.style.getPropertyValue('--nai-pn');
      const byHeight = (innerHeight - 60) / 620;
      const byWidth = (innerWidth - 60) / 380;
      const fallback = Math.round(Math.max(1, Math.min(1.45, Math.min(byHeight, byWidth))) * 100) / 100;
      host.style.setProperty('--nai-pn', scale ? String(scale).trim() : String(fallback));
    } catch (_) { }
    const bridge = historyBridge();
    try { bridge?.cancelAnim?.(host); } catch (_) { }
    host.classList.remove('nsm-open', 'nsm-closing');
    host.style.pointerEvents = 'none';
    host.style.display = 'block';
    host.style.visibility = 'visible';
    applyPanelTheme(true);
    host.classList.add('nsm-open');
    try { bridge?.place?.(); } catch (_) { }
    syncPanelSize();
    try { bridge?.animateOpen?.(host, origin); } catch (_) { }
  }
  function hideThemedHost(immediate = false) {
    const finalize = () => {
      host.classList.remove('nsm-open', 'nsm-closing');
      host.style.display = 'none';
      host.style.visibility = 'hidden';
      host.style.pointerEvents = 'none';
    };
    const bridge = historyBridge();
    if (!immediate && bridge && typeof bridge.animateClose === 'function') {
      bridge.animateClose(host, finalize, originRef.current);
      return;
    }
    try { bridge?.cancelAnim?.(host); } catch (_) { }
    finalize();
  }
  function applyPanelTheme(force = false, requireAccent = false) {
    const now = Date.now();
    if (!force && now - lastThemeAt < 400) return false;
    lastThemeAt = now;
    try {
      if (typeof globalThis.__NAIApplyPopupTheme === 'function') {
        return globalThis.__NAIApplyPopupTheme(host, requireAccent) !== false;
      }
    } catch (_) { }
    return false;
  }

  const $ = (s) => root.querySelector(s);
  const panel = $('#panel');
  function applyHistoryLabels() {
    $('.nai-settings-title').textContent = L('历史管理', 'History manager');
    $('.nai-settings-close').setAttribute('aria-label', L('关闭', 'Close'));
    $('#reload').textContent = L('重新加载页面', 'Reload page');
    $('#rel').textContent = L('刷新', 'Refresh');
    $('#imp').textContent = L('导入', 'Import');
    $('#qsave').textContent = L('设置', 'Apply');
    $('#qauto').textContent = L('恢复默认值', 'Reset to default');
    $('#usage-label').textContent = L('使用情况', 'Usage');
    $('#qlabel').textContent = L('上限', 'Limit');
  }
  applyHistoryLabels();
  function syncPanelSize() {
    const top = parseFloat(host.style.top) || 8;
    panel.style.maxHeight = `${Math.max(160, Math.min(650, innerHeight - top - 8))}px`;
  }
  try {
    globalThis.__NAI_HISTORY_PANEL__?.register(host);
    globalThis.__NAI_HISTORY_PANEL__?.attachDrag();
  } catch (_) { }
  const idleText = () => L('若在多个标签页中打开 NovelAI，内容可能被互相覆盖。请只在单个标签页中操作。', 'If NovelAI is open in multiple tabs, they may overwrite each other. Please use a single tab.');
  let idleMessageShown = false;
  const msg = (t, err, needReload) => { idleMessageShown = false; $('#msg').textContent = t; $('#msg').className = err ? 'err' : ''; $('#reload').hidden = !needReload; };
  const showIdleMessage = () => { idleMessageShown = true; msg(idleText()); idleMessageShown = true; };
  const fmt = (d) => new Date(d).toLocaleString(zhLocale() ? 'zh-CN' : 'en-US');

  async function guarded(label, fn, btn) {
    if (btn) btn.disabled = true;
    msg(label + ' …');
    try { await fn(); } catch (e) { console.error(e); msg(L('失败：', 'Failed: ') + (e.message || e), true); }
    finally { if (btn) btn.disabled = btn.dataset.locked === '1'; }
  }

  function lock(btn, locked, why) { btn.dataset.locked = locked ? '1' : ''; btn.disabled = locked; btn.title = locked ? why : ''; }
  const fb = (b) => T.fmtBytes(b);

  function renderQuota(q) {
    const pct = q.quota ? q.used / q.quota : 0;
    const ban = $('#qbanner');
    ban.hidden = !q.over;
    ban.textContent = q.over ? L(
      `历史总配额已超出设定值（当前 ${fb(q.used)} / 设定 ${fb(q.quota)}）。无法复制或导入。`,
      `Storage quota exceeded (used ${fb(q.used)} / limit ${fb(q.quota)}). Copy and import are disabled.`
    ) : '';
    $('#qline').textContent = L(
      `已用 ${fb(q.used)} / 上限 ${fb(q.quota)}（${q.custom ? '手动设置' : '默认值'}，共 ${q.count} 张图像）`,
      `Used ${fb(q.used)} / limit ${fb(q.quota)} (${q.custom ? 'custom' : 'default'}, ${q.count} images)`
    );
    const bar = $('#qbar i');
    bar.style.width = Math.min(100, pct * 100) + '%';
    bar.className = q.over ? 'over' : pct >= 0.8 ? 'warn' : '';
    $('#qin').value = (q.quota / T.GB).toFixed(1);
    lock($('#imp'), q.over, L('已超出配额，无法导入', 'Quota exceeded — import is disabled'));
  }

  let renderToken = 0;
  async function render() {
    const token = ++renderToken;
    const list = $('#list');
    list.textContent = '';

    let sessions;
    try {
      sessions = await T.listSessions();
    } catch (e) {
      msg(e.message, true);
      return;
    }
    if (token !== renderToken) return;

    const rows = [];
    for (const s of sessions) {
      const row = document.createElement('div');
      row.className = 'row';
      const thumb = document.createElement('div');
      thumb.className = 'thumb';
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.decoding = 'async';
      if (typeof s.recentThumbnail === 'string' && s.recentThumbnail.startsWith('data:image/')) img.src = s.recentThumbnail;
      thumb.append(img);
      const info = document.createElement('div');
      info.className = 'info';
      info.innerHTML = '<div></div><div class="id"></div>';
      info.firstChild.textContent = `${T.displayName(s.name)} / ${s.imageCount ?? '?'} ${L('张', 'images')} / ${L('统计中…', 'calculating…')}`;
      info.lastChild.textContent = `${fmt(s.lastSavedAt)}\n${s.id}`;
      const act = document.createElement('div');
      act.className = 'actions';
      const dup = document.createElement('button'); dup.textContent = L('复制', 'Copy');
      const exp = document.createElement('button'); exp.textContent = L('保存为 ZIP', 'Save ZIP');
      const view = document.createElement('button'); view.textContent = L('列表查看', 'View list');
      view.onclick = () => openListViewer(s.id, view);
      dup.onclick = () => guarded(L('正在复制', 'Copying'), async () => {
        const id = await T.duplicateSession(s.id);
        msg(L(`已复制：${id}\n重新加载页面后，上方的历史列表会更新。`, `Copied: ${id}\nReload the page to refresh the list above.`), false, true);
        await render();
      }, dup);
      exp.onclick = () => guarded(L('正在导出', 'Exporting'), async () => {
        const { blob, filename } = await T.exportSessionZip(s.id);
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = filename;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 60000);
        msg(L(`已保存：${filename} (${(blob.size / 1048576).toFixed(1)}MB)`, `Saved: ${filename} (${(blob.size / 1048576).toFixed(1)}MB)`));
      }, exp);
      act.append(view, dup, exp);
      row.append(thumb, info, act);
      list.append(row);
      rows.push({ session: s, info, dup });
    }
    if (!sessions.length) {
      const empty = document.createElement('div');
      empty.className = 'nai-history-empty';
      empty.textContent = L('暂无历史', 'No history yet');
      list.append(empty);
    }

    const applyQuota = async () => {
      let q;
      try { q = await T.quotaInfo(); } catch (e) { if (token === renderToken) msg(e.message, true); return; }
      if (token !== renderToken) return;
      renderQuota(q);
      for (const { session, info, dup } of rows) {
        const size = q.bySession.get(session.id) || 0;
        info.firstChild.textContent = `${T.displayName(session.name)} / ${session.imageCount ?? '?'} ${L('张', 'images')} / ${fb(size)}`;
        const blocked = q.used + size > q.quota;
        lock(dup, blocked, L(
          `复制后将超出上限（当前 ${fb(q.used)} ＋ ${fb(size)} > 上限 ${fb(q.quota)}）`,
          `Copying would exceed the limit (${fb(q.used)} + ${fb(size)} > ${fb(q.quota)})`
        ));
        if (blocked) dup.textContent = L('不可复制', 'Cannot copy');
      }
    };
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(applyQuota, { timeout: 400 });
    } else {
      setTimeout(applyQuota, 30);
    }
  }

  panel.querySelector('.nai-settings-close').addEventListener('click', () => closeHistoryManager());
  $('#rel').onclick = render;
  const quotaInput = $('#qin');
  quotaInput.addEventListener('pointerdown', (event) => {
    event.stopPropagation();
    try { quotaInput.focus({ preventScroll: true }); } catch (_) { quotaInput.focus(); }
  });
  for (const type of ['keydown', 'keyup', 'keypress', 'wheel']) {
    quotaInput.addEventListener(type, (event) => event.stopPropagation(), { passive: type === 'wheel' });
  }
  $('#qsave').onclick = () => {
    const v = parseFloat($('#qin').value);
    if (!(v > 0)) { msg(L('上限必须是以 GB 为单位的正数。', 'The limit must be a positive number in GB.'), true); return; }
    T.setQuotaBytes(v * T.GB); msg(L(`上限已设为 ${v} GB。`, `Limit set to ${v} GB.`)); render();
  };
  $('#qauto').onclick = () => { T.setQuotaBytes(null); msg(L('上限已恢复为默认值（10GB）。', 'Limit reset to the default (10GB).')); render(); };
  $('#reload').onclick = () => location.reload();
  $('#imp').onclick = () => $('#file').click();
  $('#file').onchange = (e) => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    guarded(L('正在导入', 'Importing'), async () => {
      const id = await T.importSessionZip(f);
      msg(L(`已导入：${id}\n重新加载页面后，上方的历史列表会更新。`, `Imported: ${id}\nReload the page to refresh the list above.`), false, true);
      await render();
    }, $('#imp'));
  };

  let wasShown = false;
  let historyOpen = false;
  function openHistoryManager(origin) {
    historyOpen = true;
    originRef.current = origin || null;
    if (!wasShown) {
      wasShown = true;
      showIdleMessage();
      render();
    }
    if (host.style.display === 'none') showThemedHost(originRef.current);
    else {
      globalThis.__NAI_HISTORY_PANEL__?.place();
      syncPanelSize();
    }
    document.dispatchEvent(new CustomEvent('nai-history-manager-open'));
  }
  function closeHistoryManager(immediate = false) {
    if (!historyOpen) return;
    historyOpen = false;
    globalThis.__NAI_HISTORY_PANEL__?.clearDock();
    hideThemedHost(immediate);
    document.dispatchEvent(new CustomEvent('nai-history-manager-close'));
  }
  function toggleHistoryManager(origin) {
    if (historyOpen) {
      closeHistoryManager();
      return false;
    }
    openHistoryManager(origin);
    return true;
  }
  try {
    globalThis.__NAI_HISTORY_MANAGER__ = {
      open: openHistoryManager,
      close: closeHistoryManager,
      toggle: toggleHistoryManager,
      isOpen: () => historyOpen,
    };
  } catch (_) { }

  addEventListener('resize', () => {
    if (!historyOpen) return;
    globalThis.__NAI_HISTORY_PANEL__?.place();
    syncPanelSize();
  });
  const VIEWER_STYLE_ID = 'nsm-viewer-style';
  let viewerHost = null;
  let viewerFrame = null;
  let viewerOrigin = null;
  let viewerLoaded = false;
  let viewerRestore = null;
  let viewerSessionId = null;
  let viewerFailed = false;
  function viewerControls() {
    if (!viewerHost) return null;
    const search = viewerHost.querySelector('.nsv-search');
    const sort = viewerHost.querySelector('.nsv-sort');
    const sizeIn = viewerHost.querySelector('.nsv-size');
    const count = viewerHost.querySelector('.nsv-count');
    return search && sort && sizeIn && count ? { search, sort, sizeIn, count } : null;
  }
  function applyViewerLabels() {
    if (!viewerHost) return;
    viewerHost.querySelector('.nsv-max').title = viewerHost.classList.contains('is-max') ? L('还原', 'Restore') : L('最大化', 'Maximize');
    viewerHost.querySelector('.nsv-close').title = L('关闭', 'Close');
    const controls = viewerControls();
    if (controls) {
      controls.search.placeholder = L('按提示词、种子筛选', 'Filter by prompt or seed');
      controls.sort.options[0].textContent = L('由旧到新', 'Oldest first');
      controls.sort.options[1].textContent = L('由新到旧', 'Newest first');
      controls.sizeIn.title = L('缩略图大小', 'Thumbnail size');
    }
    if (!viewerLoaded) {
      viewerHost.querySelector('.nsv-title').textContent = viewerFailed ? L('加载失败', 'Failed to load') : L('加载中 …', 'Loading …');
      viewerHost.querySelector('.nsv-time').textContent = '';
      if (controls) controls.count.textContent = '';
    }
  }

  function ensureViewerStyle() {
    if (document.getElementById(VIEWER_STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = VIEWER_STYLE_ID;
    style.textContent = `
      #nsm-viewer-host{--nv-bg:var(--nai-popup-bg,rgba(25,26,46,.98));--nv-surface:var(--nai-popup-surface,rgba(255,255,255,.04));--nv-border:var(--nai-popup-border,#3d3f5c);--nv-border-soft:var(--nai-popup-border-soft,#2b2d46);--nv-text:var(--nai-popup-text,#e8e8f2);--nv-muted:var(--nai-popup-muted,#8e91ab);--nv-accent:var(--nai-fab-accent,var(--nai-popup-accent,#e3cc78));--nv-hover:var(--nai-popup-hover,#262946);position:fixed;z-index:2147483600;box-sizing:border-box;display:none;flex-direction:column;overflow:hidden;width:min(1180px,94vw);height:min(820px,90vh);left:50%;top:50%;transform:translate(-50%,-50%);border:1px solid var(--nv-border);border-radius:12px;background:linear-gradient(var(--nv-bg),var(--nv-bg)),#191a2e;color:var(--nv-text);box-shadow:var(--nai-popup-shadow,0 18px 48px rgba(0,0,0,.55));font-family:var(--nai-popup-font,-apple-system,BlinkMacSystemFont,'Segoe UI','Microsoft YaHei',sans-serif)}
      #nsm-viewer-host.is-open{display:flex}
      #nsm-viewer-host.is-max{left:0;top:0;transform:none;width:100vw;height:100vh;border-radius:0}
      #nsm-viewer-host .nsv-head{display:flex;align-items:center;gap:calc(6px * var(--nai-pn,1));padding:calc(7px * var(--nai-pn,1)) calc(10px * var(--nai-pn,1));border-bottom:1px solid var(--nv-border-soft);background:var(--nv-surface);cursor:grab;touch-action:none;user-select:none;flex:none;min-height:calc(40px * var(--nai-pn,1))}
      #nsm-viewer-host .nsv-head.is-dragging{cursor:grabbing}
      #nsm-viewer-host.is-max .nsv-head{cursor:default}
      #nsm-viewer-host .nsv-title{flex:0 1 auto;min-width:0;max-width:220px;display:flex;align-items:center;gap:calc(8px * var(--nai-pn,1));font-size:calc(14px * var(--nai-font-unit,1));font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      #nsm-viewer-host .nsv-title::before{content:'';width:calc(7px * var(--nai-pn,1));height:calc(7px * var(--nai-pn,1));flex:none;border-radius:50%;background:var(--nv-accent);box-shadow:0 0 0 calc(3px * var(--nai-pn,1)) rgba(227,204,120,.12)}
      #nsm-viewer-host .nsv-time{flex:0 1 auto;min-width:0;max-width:165px;color:var(--nv-muted);font-size:calc(11px * var(--nai-font-unit,1));font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      #nsm-viewer-host .nsv-tools{margin-left:auto;min-width:0;display:flex;align-items:center;gap:calc(5px * var(--nai-pn,1));cursor:default;touch-action:auto}
      #nsm-viewer-host .nsv-tools input,#nsm-viewer-host .nsv-tools select{height:calc(26px * var(--nai-pn,1));border:1px solid var(--nv-border-soft);border-radius:6px;background:var(--nv-surface);color:var(--nv-text);font:inherit;font-size:calc(12px * var(--nai-font-unit,1));padding:0 calc(7px * var(--nai-pn,1));outline:none;user-select:text}
      #nsm-viewer-host .nsv-tools input:focus,#nsm-viewer-host .nsv-tools select:focus{border-color:var(--nv-accent)}
      #nsm-viewer-host .nsv-tools .nsv-search{flex:0 1 clamp(88px,18vw,180px);width:clamp(88px,18vw,180px);min-width:70px}
      #nsm-viewer-host .nsv-tools .nsv-sort{flex:none;width:calc(92px * var(--nai-pn,1));padding-right:calc(2px * var(--nai-pn,1))}
      #nsm-viewer-host .nsv-tools .nsv-size{flex:none;width:calc(82px * var(--nai-pn,1));height:auto;padding:0;border:0;background:transparent;accent-color:var(--nv-accent)}
      #nsm-viewer-host .nsv-count{flex:none;min-width:calc(46px * var(--nai-pn,1));text-align:right;color:var(--nv-muted);font-size:calc(11px * var(--nai-font-unit,1));white-space:nowrap;font-variant-numeric:tabular-nums}
      #nsm-viewer-host .nsv-btn{width:calc(26px * var(--nai-pn,1));height:calc(26px * var(--nai-pn,1));flex:none;display:grid;place-items:center;padding:0;border:0;border-radius:6px;background:transparent;color:var(--nv-muted);font-size:calc(17px * var(--nai-font-unit,1));line-height:1;cursor:pointer}
      #nsm-viewer-host .nsv-btn:hover{background:var(--nv-hover);color:var(--nv-text)}
      #nsm-viewer-host .nsv-body{flex:1;min-height:0}
      #nsm-viewer-host .nsv-frame{display:block;width:100%;height:100%;border:0;background:var(--nv-bg)}
      @media(max-width:720px){#nsm-viewer-host .nsv-title{max-width:112px}#nsm-viewer-host .nsv-time{max-width:100px}#nsm-viewer-host .nsv-tools .nsv-search{flex-basis:82px;width:82px;min-width:70px}#nsm-viewer-host .nsv-tools .nsv-sort{width:74px}#nsm-viewer-host .nsv-tools .nsv-size{width:56px}#nsm-viewer-host .nsv-count{min-width:38px}}
      html.nai-float-anim #nsm-viewer-host.is-anim-in{animation:nviewer-float-in .2s cubic-bezier(.22,.8,.28,1) both;will-change:transform,opacity}
      html.nai-float-anim #nsm-viewer-host.is-closing{animation:nviewer-float-out .15s ease-in both;will-change:transform,opacity}
      @keyframes nviewer-float-in{from{opacity:0;transform:translate(var(--nai-float-x,0px),var(--nai-float-y,8px)) scale(.96)}to{opacity:1;transform:none}}
      @keyframes nviewer-float-out{from{opacity:1;transform:none}to{opacity:0;transform:translate(var(--nai-float-x,0px),var(--nai-float-y,8px)) scale(.96)}}
      @media(prefers-reduced-motion:reduce){html.nai-float-anim #nsm-viewer-host.is-anim-in,html.nai-float-anim #nsm-viewer-host.is-closing{animation:none;will-change:auto}}
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  function ensureViewerHost() {
    if (viewerHost && viewerHost.isConnected) return viewerHost;
    ensureViewerStyle();
    const el = document.createElement('div');
    el.id = 'nsm-viewer-host';
    el.innerHTML = '<div class="nsv-head"><span class="nsv-title">历史记录列表</span><span class="nsv-time"></span><div class="nsv-tools"><input class="nsv-search" type="search" placeholder="按提示词、种子筛选" /><select class="nsv-sort"><option value="asc">由旧到新</option><option value="desc">由新到旧</option></select><input class="nsv-size" type="range" min="120" max="520" value="220" title="缩略图大小" /><span class="nsv-count"></span></div><button class="nsv-btn nsv-max" type="button" title="最大化">⛶</button><button class="nsv-btn nsv-close" type="button" title="关闭">×</button></div><div class="nsv-body"></div>';
    (document.body || document.documentElement).appendChild(el);
    viewerHost = el;
    applyViewerLabels();
    const tools = el.querySelector('.nsv-tools');
    tools.addEventListener('mousedown', (event) => event.stopPropagation());
    tools.addEventListener('pointerdown', (event) => event.stopPropagation());
    try {
      globalThis.__NAI_VIEWER_PANEL__?.register(el);
      globalThis.__NAI_VIEWER_PANEL__?.attachDrag();
    } catch (_) { }
    el.querySelector('.nsv-max').addEventListener('click', () => {
      const maxed = el.classList.toggle('is-max');
      const maxBtn = el.querySelector('.nsv-max');
      maxBtn.textContent = maxed ? '❐' : '⛶';
      maxBtn.title = maxed ? L('还原', 'Restore') : L('最大化', 'Maximize');
      if (maxed) {
        viewerRestore = { left: el.style.left, top: el.style.top, transform: el.style.transform };
        el.style.left = ''; el.style.top = ''; el.style.transform = '';
        try {
          globalThis.__NAI_VIEWER_PANEL__?.setBallHidden(true);
          globalThis.__NAI_VIEWER_PANEL__?.clearDock();
        } catch (_) { }
      } else {
        if (viewerRestore) {
          el.style.left = viewerRestore.left;
          el.style.top = viewerRestore.top;
          el.style.transform = viewerRestore.transform;
          viewerRestore = null;
        }
        try { globalThis.__NAI_VIEWER_PANEL__?.setBallHidden(false); } catch (_) { }
      }
    });
    el.querySelector('.nsv-close').addEventListener('click', () => closeListViewer());
    return el;
  }

  async function openListViewer(sessionId, btn) {
    const el = ensureViewerHost();
    viewerOrigin = originRef.current || null;
    viewerSessionId = sessionId;
    viewerFailed = false;
    el.classList.remove('is-max', 'is-center');
    el.querySelector('.nsv-max').textContent = '⛶';
    el.querySelector('.nsv-max').title = L('最大化', 'Maximize');
    el.style.transform = 'none';
    try { globalThis.__NAI_VIEWER_PANEL__?.cancelAnim(el); } catch (_) { }
    el.classList.add('is-open');
    closeHistoryManager(true);
    if (globalThis.__NAI_VIEWER_PANEL__) {
      globalThis.__NAI_VIEWER_PANEL__.setBallHidden(false);
      globalThis.__NAI_VIEWER_PANEL__.place();
      globalThis.__NAI_VIEWER_PANEL__.animateOpen(el);
    } else {
      el.classList.add('is-center');
      el.style.left = ''; el.style.top = ''; el.style.transform = '';
    }
    const body = el.querySelector('.nsv-body');
    body.textContent = '';
    if (viewerFrame) {
      try { viewerFrame.contentWindow.__naiViewerDispose?.(); } catch (_) { }
      viewerFrame = null;
    }
    viewerLoaded = false;
    el.querySelector('.nsv-title').textContent = L('加载中 …', 'Loading …');
    el.querySelector('.nsv-time').textContent = '';
    const loadingControls = viewerControls();
    if (loadingControls) loadingControls.count.textContent = '';
    if (btn) btn.disabled = true;
    const frame = document.createElement('iframe');
    frame.className = 'nsv-frame';
    frame.title = L('历史记录列表', 'History list');
    frame.src = 'about:blank';
    body.appendChild(frame);
    viewerFrame = frame;
    try {
      await new Promise((resolve) => {
        if (frame.contentDocument && frame.contentDocument.readyState === 'complete') return resolve();
        frame.addEventListener('load', resolve, { once: true });
        setTimeout(resolve, 1500);
      });
      const data = await T.readSession(sessionId);
      const n = await SessionViewer.open(frame.contentWindow, data, {
        locale: localeNow(),
        embed: true,
        controls: viewerControls(),
        onMeta: ({ title: metaTitle, time }) => {
          if (!viewerHost || !viewerHost.isConnected) return;
          viewerHost.querySelector('.nsv-title').textContent = metaTitle || L('历史记录列表', 'History list');
          viewerHost.querySelector('.nsv-time').textContent = time || '';
        },
      });
      viewerLoaded = true;
      const title = (frame.contentDocument && frame.contentDocument.title) || L('历史记录列表', 'History list');
      el.querySelector('.nsv-title').textContent = title;
      void n;
    } catch (e) {
      console.error(e);
      viewerFailed = true;
      el.querySelector('.nsv-title').textContent = L('加载失败', 'Failed to load');
      el.querySelector('.nsv-time').textContent = '';
      const failedControls = viewerControls();
      if (failedControls) failedControls.count.textContent = '';
      try { frame.contentDocument.body.textContent = L('加载失败：', 'Failed to load: ') + (e.message || e); } catch (_) { }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function finalizeListViewerClose(reopenHistory = true) {
    if (!viewerHost) return;
    const wasMaxed = viewerHost.classList.contains('is-max');
    viewerHost.classList.remove('is-open', 'is-max', 'is-center');
    if (wasMaxed && viewerRestore) {
      viewerHost.style.left = viewerRestore.left;
      viewerHost.style.top = viewerRestore.top;
      viewerHost.style.transform = viewerRestore.transform;
    }
    viewerRestore = null;
    try {
      document.documentElement.classList.remove('nai-viewer-maximized');
      globalThis.__NAI_VIEWER_PANEL__?.clearDock();
    } catch (_) { }
    if (viewerFrame) {
      try { viewerFrame.contentWindow.__naiViewerDispose?.(); } catch (_) { }
      viewerFrame = null;
    }
    viewerLoaded = false;
    viewerSessionId = null;
    viewerFailed = false;
    const body = viewerHost.querySelector('.nsv-body');
    if (body) body.textContent = '';
    if (reopenHistory) {
      openHistoryManager(viewerOrigin);
    } else {
      document.dispatchEvent(new CustomEvent('nai-history-manager-close'));
    }
  }
  function closeListViewer(reopenHistory = true) {
    if (!viewerHost || viewerHost.classList.contains('is-open') === false) return;
    if (viewerHost.classList.contains('is-closing')) return;
    const bridge = globalThis.__NAI_VIEWER_PANEL__;
    if (bridge && typeof bridge.animateClose === 'function') {
      bridge.animateClose(viewerHost, () => finalizeListViewerClose(reopenHistory), bridge.origin());
      return;
    }
    finalizeListViewerClose(reopenHistory);
  }

  function viewerIsOpen() {
    return !!(viewerHost && viewerHost.classList.contains('is-open'));
  }

  addEventListener('resize', () => {
    if (!viewerHost || !viewerHost.classList.contains('is-open')) return;
    if (globalThis.__NAI_VIEWER_PANEL__) return;
    if (viewerHost.classList.contains('is-max') || viewerHost.classList.contains('is-center')) return;
    const w = viewerHost.offsetWidth, h = viewerHost.offsetHeight;
    viewerHost.style.left = `${Math.round(Math.max(0, Math.min(innerWidth - w, parseFloat(viewerHost.style.left) || 0)))}px`;
    viewerHost.style.top = `${Math.round(Math.max(0, Math.min(innerHeight - h, parseFloat(viewerHost.style.top) || 0)))}px`;
  });

  try {
    globalThis.__NAI_SESSION_VIEWER__ = {
      open: openListViewer,
      close: closeListViewer,
      isOpen: viewerIsOpen,
    };
  } catch (_) { }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (viewerIsOpen()) { closeListViewer(); return; }
    if (historyOpen) closeHistoryManager();
  });

  const OUTSIDE_FAB_SELECTOR = '#nai-header-menu-button, #nai-settings-fab, #nai-reverse-fab, #nai-history-fab';
  function isOutsideControl(target) {
    return !!(target && target.nodeType === 1 && target.closest && target.closest(OUTSIDE_FAB_SELECTOR));
  }
  document.addEventListener('pointerdown', (event) => {
    const rawButton = event.__naiRawButton !== undefined ? event.__naiRawButton : event.button;
    if (rawButton !== undefined && rawButton !== 0) return;
    if (!viewerHost || !viewerHost.classList.contains('is-open')) return;
    const target = event.target;
    if (!target || (viewerHost.contains && viewerHost.contains(target))) return;
    if (isOutsideControl(target)) return;
    closeListViewer(false);
  }, true);
  document.addEventListener('pointerdown', (event) => {
    const rawButton = event.__naiRawButton !== undefined ? event.__naiRawButton : event.button;
    if (rawButton !== undefined && rawButton !== 0) return;
    if (!historyOpen) return;
    if (viewerHost && viewerHost.classList.contains('is-open')) return;
    const target = event.target;
    if (!target || host.contains(target)) return;
    if (isOutsideControl(target)) return;
    closeHistoryManager();
  }, true);

  document.addEventListener('nai-ui-language-change', () => {
    applyHistoryLabels();
    if (idleMessageShown) showIdleMessage();
    if (wasShown) render();
    if (viewerHost) applyViewerLabels();
    if (viewerFrame && viewerLoaded && viewerSessionId) {
      (async () => {
        try {
          const data = await T.readSession(viewerSessionId);
          if (!viewerFrame || !viewerLoaded) return;
          await SessionViewer.open(viewerFrame.contentWindow, data, {
            locale: localeNow(),
            embed: true,
            controls: viewerControls(),
            onMeta: ({ title: metaTitle, time }) => {
              if (!viewerHost || !viewerHost.isConnected) return;
              viewerHost.querySelector('.nsv-title').textContent = metaTitle || L('历史记录列表', 'History list');
              viewerHost.querySelector('.nsv-time').textContent = time || '';
            },
          });
          const t = viewerFrame.contentDocument && viewerFrame.contentDocument.title;
          if (t && viewerHost) viewerHost.querySelector('.nsv-title').textContent = t;
        } catch (_) { }
      })();
    }
  });
  showIdleMessage();
})();
