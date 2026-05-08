#!/usr/bin/env node
// build-viewer.js
// Reads storyboard MD files, parses YAML frontmatter,
// and generates MDS/storyboard-viewer.html as a single-file 3-panel viewer.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'fs';
import { join, relative } from 'path';

const ROOT = new URL('.', import.meta.url).pathname.replace(/\/$/, '');
const SB_DIR = join(ROOT, 'storyboard');
const OUT_DIR = join(ROOT, 'MDS');
const OUT_FILE = join(OUT_DIR, 'storyboard-viewer.html');

// ── YAML frontmatter parser (simple, no deps) ──
function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return { meta: {}, body: raw };
  const meta = {};
  for (const line of m[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    if (key) meta[key] = val;
  }
  const body = raw.slice(m[0].length).replace(/^\r?\n/, '');
  return { meta, body };
}

// ── Collect .md files from a directory ──
function collectMD(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .sort()
    .map(f => {
      const raw = readFileSync(join(dir, f), 'utf-8');
      const { meta, body } = parseFrontmatter(raw);
      return { filename: f, meta, body, raw };
    });
}

// ── Main ──
function build() {
  const data = {
    MBR: {
      screens: collectMD(join(SB_DIR, 'MBR', 'screen')),
      organisms: collectMD(join(SB_DIR, 'MBR', 'organism')),
    },
    BIL: {
      screens: collectMD(join(SB_DIR, 'BIL', 'screen')),
      organisms: collectMD(join(SB_DIR, 'BIL', 'organism')),
    },
  };

  const totalCount =
    data.MBR.screens.length + data.MBR.organisms.length +
    data.BIL.screens.length + data.BIL.organisms.length;

  console.log(`[build-viewer] Found ${totalCount} files:`);
  console.log(`  MBR: ${data.MBR.screens.length} screens, ${data.MBR.organisms.length} organisms`);
  console.log(`  BIL: ${data.BIL.screens.length} screens, ${data.BIL.organisms.length} organisms`);

  // Escape </script> in JSON to prevent premature script tag closing
  const jsonStr = JSON.stringify(data).replace(/<\//g, '<\\/');

  if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

  const html = generateHTML(jsonStr);
  writeFileSync(OUT_FILE, html, 'utf-8');
  console.log(`[build-viewer] Written → ${relative(ROOT, OUT_FILE)} (${(html.length / 1024).toFixed(0)} KB)`);
}

// ── HTML Template ──
function generateHTML(dataJSON) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NOVA Storyboard Viewer</title>
<script src="https://cdn.jsdelivr.net/npm/marked@12/marked.min.js"><\/script>
<style>
:root {
  --bg: #0a0a0a;
  --surface: #111113;
  --surface2: #1a1a1e;
  --surface3: #222226;
  --border: #2a2a2e;
  --border2: #3a3a3e;
  --accent: #5b7cf6;
  --accent2: #7b5af5;
  --success: #22c55e;
  --warning: #f59e0b;
  --error: #ef4444;
  --info: #38bdf8;
  --text: #e4e4e7;
  --text-sub: #a1a1aa;
  --text-muted: #52525b;
  --card-bg: #ffffff;
  --card-border: #e4e4e7;
  --card-text: #18181b;
  --card-text-sub: #71717a;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  background: var(--bg);
  color: var(--text);
  font-family: -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Inter', sans-serif;
  font-size: 13px;
  line-height: 1.5;
  height: 100vh;
  overflow: hidden;
}

/* ── Main Layout (no top header) ── */
.main-layout {
  display: flex;
  height: 100vh;
}

/* ── Left Panel ── */
.left-panel {
  width: 260px;
  min-width: 260px;
  background: var(--surface);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Logo + Search row */
.sidebar-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 16px 12px;
}
.logo-icon {
  width: 32px; height: 32px;
  background: linear-gradient(135deg, var(--accent), var(--accent2));
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 800; color: #fff;
  flex-shrink: 0;
  letter-spacing: -0.5px;
}
.search-input {
  flex: 1;
  background: var(--surface2);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 7px 10px;
  color: var(--text);
  font-size: 12px;
  outline: none;
  transition: border-color 0.15s;
}
.search-input::placeholder { color: var(--text-muted); }
.search-input:focus { border-color: var(--accent); }

.tree-wrap {
  flex: 1;
  overflow-y: auto;
  padding: 4px 0 16px;
}
.tree-wrap::-webkit-scrollbar { width: 4px; }
.tree-wrap::-webkit-scrollbar-track { background: transparent; }
.tree-wrap::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

/* Module header */
.tree-module { margin-bottom: 2px; }
.tree-module-header {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  user-select: none;
  transition: background 0.1s;
}
.tree-module-header:hover { background: var(--surface2); }
.tree-module-header .mod-name {
  font-weight: 700;
  font-size: 14px;
  color: var(--text);
  flex: 1;
}
.tree-module-header .chevron {
  font-size: 11px;
  color: var(--text-muted);
  transition: transform 0.2s;
}
.tree-module-header .chevron.open { transform: rotate(180deg); }

/* Group container */
.tree-group { overflow: hidden; }
.tree-group.collapsed { display: none; }

/* Group header (organism / Screen) */
.tree-group-header {
  display: flex;
  align-items: center;
  padding: 8px 16px 8px 24px;
  cursor: pointer;
  user-select: none;
  transition: background 0.1s;
}
.tree-group-header:hover { background: var(--surface2); }
.tree-group-header .grp-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-sub);
  flex: 1;
}
.tree-group-header .g-count {
  font-size: 10px;
  color: var(--text-muted);
  margin-right: 6px;
}
.tree-group-header .chevron {
  font-size: 10px;
  color: var(--text-muted);
  transition: transform 0.2s;
}
.tree-group-header .chevron.open { transform: rotate(180deg); }

/* Item list */
.tree-items { overflow: hidden; }
.tree-items.collapsed { display: none; }

.tree-item {
  padding: 5px 16px 5px 36px;
  cursor: pointer;
  transition: all 0.1s;
  border-left: 2px solid transparent;
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.tree-item:hover {
  background: var(--surface2);
  color: var(--text-sub);
}
.tree-item.active {
  background: rgba(91,124,246,0.06);
  border-left-color: var(--accent);
  color: var(--text);
}

/* ── Center Panel ── */
.center-panel {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  overflow-y: auto;
  background: radial-gradient(ellipse at center, #1a1a20 0%, var(--bg) 70%);
}
.center-panel::-webkit-scrollbar { width: 6px; }
.center-panel::-webkit-scrollbar-track { background: transparent; }
.center-panel::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

.empty-state {
  text-align: center;
  color: var(--text-muted);
}
.empty-state .icon { font-size: 40px; margin-bottom: 16px; opacity: 0.15; }
.empty-state .msg { font-size: 13px; font-weight: 500; }
.empty-state .sub { font-size: 11px; margin-top: 4px; color: var(--text-muted); }

/* Phone Frame */
.phone-frame {
  width: 320px;
  background: #fff;
  border-radius: 44px;
  box-shadow:
    0 0 0 10px #1c1c20,
    0 0 0 12px #2a2a30,
    0 40px 80px rgba(0,0,0,0.5),
    0 0 120px rgba(91,124,246,0.04);
  overflow: hidden;
  flex-shrink: 0;
}
.phone-notch {
  background: #1c1c20;
  height: 28px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.phone-notch-inner { width: 100px; height: 18px; background: #0a0a0a; border-radius: 0 0 14px 14px; }
.phone-screen {
  background: #f8f9ff;
  min-height: 520px;
  max-height: 620px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}
.phone-screen::-webkit-scrollbar { width: 3px; }
.phone-screen::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 2px; }
.phone-home { background: #1c1c20; height: 24px; display: flex; justify-content: center; align-items: center; }
.phone-home-bar { width: 80px; height: 4px; background: #3a3a40; border-radius: 2px; }

/* Phone inner UI */
.ui-status-bar {
  background: #fff; display: flex; justify-content: space-between;
  padding: 6px 20px; font-size: 10px; color: #1a1a2e; font-weight: 600;
}
.ui-nav-bar {
  background: #fff; border-bottom: 1px solid #e8eaf6;
  display: flex; align-items: center; padding: 10px 16px; gap: 12px;
}
.ui-back { font-size: 22px; color: #5b7cf6; line-height: 1; }
.ui-nav-title { font-size: 16px; font-weight: 700; color: #1a1a2e; }
.ui-body { padding: 14px; flex: 1; display: flex; flex-direction: column; gap: 2px; }
.ui-cta { background: #fff; padding: 10px 14px; border-top: 1px solid #f0f0f8; margin-top: auto; }
.ui-btn-solid {
  background: linear-gradient(135deg, #5b7cf6, #7b5af5);
  border: none; border-radius: 10px; color: #fff;
  font-size: 13px; font-weight: 700; padding: 12px; text-align: center; width: 100%;
}

/* Organism info card (center) */
.ogn-preview-card {
  width: 100%;
  max-width: 380px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 12px;
}
.ogn-preview-title {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-muted);
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 8px;
}
.ogn-preview-name { font-size: 16px; font-weight: 800; margin-bottom: 4px; }
.ogn-preview-desc { font-size: 12px; color: var(--text-sub); line-height: 1.5; }
.ogn-preview-meta { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px; }
.ogn-meta-chip {
  font-size: 10px; padding: 2px 8px; border-radius: 4px;
  background: var(--surface2); color: var(--text-sub); border: 1px solid var(--border);
}

/* State toggle bar */
.state-toggle-bar {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 12px;
  padding: 6px 8px;
  background: var(--surface);
  border-radius: 8px;
  border: 1px solid var(--border);
  width: 100%;
  max-width: 380px;
}
.state-btn {
  font-size: 11px; padding: 4px 10px; border-radius: 20px;
  font-weight: 600; cursor: pointer; border: 1px solid transparent;
  transition: all 0.15s; opacity: 0.45;
}
.state-btn.active { opacity: 1; }
.state-btn.s-default { background: rgba(148,163,184,0.12); color: #94a3b8; }
.state-btn.s-default.active { border-color: #94a3b8; }
.state-btn.s-loading { background: rgba(56,189,248,0.12); color: #38bdf8; }
.state-btn.s-loading.active { border-color: #38bdf8; }
.state-btn.s-error { background: rgba(239,68,68,0.12); color: #f87171; }
.state-btn.s-error.active { border-color: #f87171; }
.state-btn.s-blocked { background: rgba(245,158,11,0.12); color: #fbbf24; }
.state-btn.s-blocked.active { border-color: #fbbf24; }

/* ── Right Panel ── */
.right-panel {
  width: 0;
  min-width: 0;
  background: var(--bg);
  border-left: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: width 0.25s ease, min-width 0.25s ease;
}
.right-panel.open {
  width: 50%;
  min-width: 420px;
}

/* Right header bar */
.right-header {
  padding: 14px 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.right-header .right-title {
  font-size: 13px;
  font-weight: 600;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--text-sub);
}
.action-btn {
  font-size: 11px;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  border: 1px solid var(--border);
  background: var(--surface2);
  color: var(--text-sub);
  transition: all 0.15s;
  white-space: nowrap;
  font-weight: 500;
}
.action-btn:hover { border-color: var(--accent); color: var(--text); }
.action-btn.active { border-color: var(--accent); background: rgba(91,124,246,0.1); color: var(--accent); }

/* Right body content */
.right-body {
  flex: 1;
  overflow-y: auto;
  padding: 0 20px 24px;
}
.right-body::-webkit-scrollbar { width: 4px; }
.right-body::-webkit-scrollbar-track { background: transparent; }
.right-body::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

/* Meta Card (frontmatter) */
.meta-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 14px 16px;
  margin-bottom: 16px;
}
.meta-card-title {
  font-size: 10px;
  font-weight: 700;
  color: var(--text-muted);
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 8px;
}
.meta-grid {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4px 12px;
  font-size: 12px;
}
.meta-key { color: var(--text-muted); font-weight: 500; white-space: nowrap; }
.meta-val { color: var(--text-sub); }
.meta-val.id { font-family: monospace; color: var(--accent); }

/* ── Rendered MD — white card style ── */
.md-rendered {
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-sub);
}
.md-rendered h1 { font-size: 18px; font-weight: 800; color: var(--text); margin: 20px 0 10px; }
.md-rendered h2 {
  font-size: 12px; font-weight: 600; color: var(--text-muted);
  letter-spacing: 0.3px; text-transform: uppercase;
  margin: 24px 0 8px; padding: 0;
  border: none;
}
.md-rendered h3 { font-size: 13px; font-weight: 700; color: var(--text); margin: 14px 0 6px; }
.md-rendered p { margin: 6px 0; }
.md-rendered ul, .md-rendered ol { margin: 6px 0; padding-left: 20px; }
.md-rendered li { margin: 3px 0; }
.md-rendered code {
  font-family: 'SF Mono', 'Fira Code', monospace;
  font-size: 12px; background: var(--surface3); padding: 1px 5px; border-radius: 4px; color: #7b9cf8;
}
.md-rendered pre {
  background: var(--surface2); border: 1px solid var(--border); border-radius: 10px;
  padding: 14px; overflow-x: auto; margin: 8px 0;
}
.md-rendered pre code { background: none; padding: 0; font-size: 12px; line-height: 1.5; color: #7b9cf8; }

/* Tables rendered as white cards */
.md-rendered table {
  width: 100%;
  border-collapse: collapse;
  margin: 0 0 20px;
  font-size: 12px;
  background: var(--card-bg);
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--card-border);
  color: var(--card-text);
}
.md-rendered thead { background: #f4f4f5; }
.md-rendered th {
  color: var(--card-text-sub);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.3px;
  text-transform: uppercase;
  padding: 10px 14px;
  text-align: left;
  border-bottom: 1px solid var(--card-border);
  white-space: nowrap;
}
.md-rendered td {
  padding: 10px 14px;
  border-bottom: 1px solid #f0f0f2;
  vertical-align: top;
  color: var(--card-text);
  font-size: 12px;
  line-height: 1.5;
}
.md-rendered tr:last-child td { border-bottom: none; }
.md-rendered tr:hover td { background: #fafafa; }
.md-rendered blockquote {
  border-left: 3px solid var(--accent); padding: 8px 14px; margin: 8px 0;
  background: rgba(91,124,246,0.05); color: var(--text-sub);
}
.md-rendered hr { border: none; border-top: 1px solid var(--border); margin: 16px 0; }

/* Raw MD */
.md-raw {
  font-family: 'SF Mono', 'Fira Code', monospace;
  font-size: 12px; line-height: 1.5; color: var(--text-sub);
  white-space: pre-wrap; word-break: break-all;
  background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 16px;
}

/* Edit mode */
.edit-textarea {
  width: 100%;
  min-height: 400px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 16px;
  color: var(--text-sub);
  font-family: 'SF Mono', 'Fira Code', monospace;
  font-size: 12px;
  line-height: 1.5;
  resize: vertical;
  outline: none;
  tab-size: 2;
}
.edit-textarea:focus { border-color: var(--accent); }
.edit-actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}
.btn-save {
  font-size: 11px; padding: 7px 18px; border-radius: 6px;
  cursor: pointer; border: none; font-weight: 600;
  background: var(--accent); color: #fff;
  transition: opacity 0.15s;
}
.btn-save:hover { opacity: 0.85; }
.btn-cancel {
  font-size: 11px; padding: 7px 18px; border-radius: 6px;
  cursor: pointer; border: 1px solid var(--border);
  background: var(--surface2); color: var(--text-sub);
  font-weight: 500; transition: all 0.15s;
}
.btn-cancel:hover { border-color: var(--text-muted); color: var(--text); }
.toast {
  position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
  padding: 10px 24px; border-radius: 8px; font-size: 12px; font-weight: 600;
  z-index: 9999; opacity: 0; transition: opacity 0.3s;
  pointer-events: none;
}
.toast.show { opacity: 1; }
.toast.success { background: var(--success); color: #fff; }
.toast.error { background: var(--error); color: #fff; }
</style>
</head>
<body>

<div class="main-layout">
  <!-- Left Panel: Tree -->
  <div class="left-panel">
    <div class="sidebar-header">
      <div class="logo-icon">Sb</div>
      <input type="text" class="search-input" id="search-input" placeholder="Search..." autocomplete="off">
    </div>
    <div class="tree-wrap" id="tree-wrap"></div>
  </div>

  <!-- Center Panel: Preview -->
  <div class="center-panel" id="center-panel">
    <div class="empty-state" id="empty-state">
      <div class="icon">\u{1F4F1}</div>
      <div class="msg">Select a screen or organism</div>
      <div class="sub">from the sidebar to preview</div>
    </div>
    <div id="center-content" style="display:none;flex-direction:column;align-items:center;gap:12px;"></div>
  </div>

  <!-- Right Panel: MD Detail -->
  <div class="right-panel" id="right-panel">
    <div class="right-header" id="right-header">
      <span class="right-title" id="right-title"></span>
      <button class="action-btn" id="edit-btn" onclick="enterEdit()" style="display:none">Edit</button>
      <button class="action-btn" id="toggle-raw-btn" onclick="toggleRaw()">Raw MD</button>
      <button class="action-btn" onclick="downloadMD()">Download</button>
    </div>
    <div class="right-body" id="right-body"></div>
  </div>
</div>
<div class="toast" id="toast"></div>

<script>
// ── Embedded Data (fallback for static/offline use) ──
const EMBEDDED_DATA = ${dataJSON};

// ── State ──
let DATA = null;
let currentItem = null;
let showRaw = false;
let isDevServer = false;
let editing = false;

// ── Frontmatter parser (client-side, mirrors server) ──
function parseFrontmatter(raw) {
  const m = raw.match(/^---\\r?\\n([\\s\\S]*?)\\r?\\n---/);
  if (!m) return { meta: {}, body: raw };
  const meta = {};
  for (const line of m[1].split('\\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    if (key) meta[key] = val;
  }
  const body = raw.slice(m[0].length).replace(/^\\r?\\n/, '');
  return { meta, body };
}

// ── Init ──
document.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('search-input').addEventListener('input', onSearch);
  try {
    const res = await fetch('/api/tree');
    if (res.ok) {
      DATA = await res.json();
      isDevServer = true;
      document.getElementById('edit-btn').style.display = '';
      connectSSE();
    } else {
      DATA = EMBEDDED_DATA;
    }
  } catch {
    DATA = EMBEDDED_DATA;
  }
  buildTree();
});

// ── SSE ──
function connectSSE() {
  if (!isDevServer) return;
  const es = new EventSource('/api/watch');
  es.onmessage = async (e) => {
    try {
      const evt = JSON.parse(e.data);
      if (evt.type === 'reload' && currentItem) {
        // Refresh tree data
        try {
          const res = await fetch('/api/tree');
          if (res.ok) { DATA = await res.json(); buildTree(); }
        } catch {}
        // Re-fetch current file if it matches
        if (!editing) {
          await reloadCurrentItem();
        }
      }
    } catch {}
  };
  es.onerror = () => {
    setTimeout(connectSSE, 3000);
    es.close();
  };
}

// ── Toast ──
function showToast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show ' + type;
  setTimeout(() => { t.className = 'toast'; }, 2500);
}

// ── Build Tree ──
function buildTree() {
  const wrap = document.getElementById('tree-wrap');
  wrap.innerHTML = '';
  for (const [mod, d] of Object.entries(DATA)) {
    const modEl = document.createElement('div');
    modEl.className = 'tree-module';

    const header = document.createElement('div');
    header.className = 'tree-module-header';
    header.innerHTML = '<span class="mod-name">' + mod + '</span>' +
      '<span class="chevron open">\\u25BE</span>';

    const body = document.createElement('div');
    body.className = 'tree-group';

    header.addEventListener('click', () => {
      body.classList.toggle('collapsed');
      header.querySelector('.chevron').classList.toggle('open');
    });

    if (d.organisms && d.organisms.length > 0) {
      body.appendChild(buildGroup(mod, 'organism', 'organism', d.organisms));
    }
    if (d.screens && d.screens.length > 0) {
      body.appendChild(buildGroup(mod, 'screen', 'Screen', d.screens));
    }

    modEl.appendChild(header);
    modEl.appendChild(body);
    wrap.appendChild(modEl);
  }

  // Restore active selection if exists
  if (currentItem) {
    const sel = document.querySelector('.tree-item[data-mod="' + currentItem.mod + '"][data-type="' + currentItem.type + '"][data-idx="' + currentItem.idx + '"]');
    if (sel) sel.classList.add('active');
  }
}

function buildGroup(mod, type, label, items) {
  const frag = document.createDocumentFragment();
  const gh = document.createElement('div');
  gh.className = 'tree-group-header';
  gh.innerHTML = '<span class="grp-name">' + label + '</span>' +
    '<span class="g-count">' + items.length + '</span>' +
    '<span class="chevron open">\\u25BE</span>';

  const itemsEl = document.createElement('div');
  itemsEl.className = 'tree-items';

  items.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = 'tree-item';
    el.dataset.mod = mod;
    el.dataset.type = type;
    el.dataset.idx = idx;

    const id = type === 'screen'
      ? (item.meta['\\ud654\\uba74 ID'] || item.filename.replace('.md',''))
      : (item.meta['\\ucef4\\ud3ec\\ub10c\\ud2b8 ID'] || item.filename.replace('.md',''));

    el.textContent = id;
    el.addEventListener('click', () => selectItem(mod, type, idx, el));
    itemsEl.appendChild(el);
  });

  gh.addEventListener('click', () => {
    itemsEl.classList.toggle('collapsed');
    gh.querySelector('.chevron').classList.toggle('open');
  });

  frag.appendChild(gh);
  frag.appendChild(itemsEl);
  return frag;
}

// ── Select Item ──
async function selectItem(mod, type, idx, el) {
  document.querySelectorAll('.tree-item.active').forEach(e => e.classList.remove('active'));
  el.classList.add('active');

  const list = DATA[mod][type === 'screen' ? 'screens' : 'organisms'];
  const item = list[idx];
  editing = false;
  showRaw = false;
  document.getElementById('toggle-raw-btn').classList.remove('active');

  // In dev mode, fetch raw MD for this item
  if (isDevServer) {
    try {
      const res = await fetch('/api/file/' + encodeURIComponent(mod) + '/' + encodeURIComponent(type) + '/' + encodeURIComponent(item.filename));
      if (res.ok) {
        const raw = await res.text();
        const { meta, body } = parseFrontmatter(raw);
        item.raw = raw;
        item.meta = meta;
        item.body = body;
      }
    } catch {}
  }

  currentItem = { mod, type, idx, item };
  renderCenter(mod, type, item);
  renderRight(mod, type, item);
}

// ── Reload current item (SSE triggered) ──
async function reloadCurrentItem() {
  if (!currentItem || !isDevServer) return;
  const { mod, type, idx, item } = currentItem;
  try {
    const res = await fetch('/api/file/' + encodeURIComponent(mod) + '/' + encodeURIComponent(type) + '/' + encodeURIComponent(item.filename));
    if (res.ok) {
      const raw = await res.text();
      const { meta, body } = parseFrontmatter(raw);
      item.raw = raw;
      item.meta = meta;
      item.body = body;
      currentItem = { mod, type, idx, item };
      renderCenter(mod, type, item);
      renderRight(mod, type, item);
    }
  } catch {}
}

// ── Center Panel Render ──
function renderCenter(mod, type, item) {
  document.getElementById('empty-state').style.display = 'none';
  const content = document.getElementById('center-content');
  content.style.display = 'flex';
  content.innerHTML = '';

  if (type === 'screen') {
    renderScreenPreview(content, mod, item);
  } else {
    renderOrganismPreview(content, mod, item);
  }
}

function renderScreenPreview(container, mod, item) {
  const name = item.meta['\\ud654\\uba74\\uba85'] || item.meta['\\ud654\\uba74 ID'] || item.filename;
  const sketch = extractSketch(item.body);

  if (sketch) {
    const frame = document.createElement('div');
    frame.className = 'phone-frame';
    frame.innerHTML = '<div class="phone-notch"><div class="phone-notch-inner"></div></div>' +
      '<div class="phone-screen">' +
        '<div class="ui-status-bar"><span>9:41</span><span>\\u{1F50B}</span></div>' +
        '<div class="ui-nav-bar"><span class="ui-back">\\u2039</span><span class="ui-nav-title">' + escHtml(name) + '</span></div>' +
        '<div class="ui-body"><pre style="font-family:\\'SF Mono\\',monospace;font-size:10px;color:#5b7cf6;line-height:1.4;white-space:pre;overflow-x:auto;background:#f0f4ff;border-radius:8px;padding:12px;border:1px solid #e8eaf6;">' + escHtml(sketch) + '</pre></div>' +
      '</div>' +
      '<div class="phone-home"><div class="phone-home-bar"></div></div>';
    container.appendChild(frame);
  } else {
    const card = document.createElement('div');
    card.className = 'ogn-preview-card';
    card.innerHTML = '<div class="ogn-preview-title">SCREEN</div>' +
      '<div class="ogn-preview-name">' + escHtml(name) + '</div>' +
      '<div class="ogn-preview-desc" style="color:var(--text-muted);font-style:italic;">No sketch available</div>';
    container.appendChild(card);
  }
}

function renderOrganismPreview(container, mod, item) {
  const name = item.meta['\\ucef4\\ud3ec\\ub10c\\ud2b8 \\uba85'] || item.filename;
  const desc = item.meta['\\ucef4\\ud3ec\\ub10c\\ud2b8 \\uc124\\uba85'] || '';
  const id = item.meta['\\ucef4\\ud3ec\\ub10c\\ud2b8 ID'] || '';

  const states = extractStates(item.body);
  if (states.length > 0) {
    const bar = document.createElement('div');
    bar.className = 'state-toggle-bar';
    states.forEach((st, i) => {
      const btn = document.createElement('span');
      btn.className = 'state-btn s-' + getStateClass(st.state) + (i === 0 ? ' active' : '');
      btn.textContent = st.state;
      btn.addEventListener('click', () => {
        bar.querySelectorAll('.state-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateStateDetail(container, st);
      });
      bar.appendChild(btn);
    });
    container.appendChild(bar);
  }

  const card = document.createElement('div');
  card.className = 'ogn-preview-card';
  card.innerHTML = '<div class="ogn-preview-title">ORGANISM</div>' +
    '<div class="ogn-preview-name">' + escHtml(name) + '</div>' +
    '<div class="ogn-preview-desc">' + escHtml(desc) + '</div>' +
    '<div class="ogn-preview-meta">' +
      (id ? '<span class="ogn-meta-chip" style="font-family:monospace;color:var(--accent);">' + escHtml(id) + '</span>' : '') +
      (item.meta['\\ubaa8\\ub4c8 ID'] ? '<span class="ogn-meta-chip">' + escHtml(item.meta['\\ubaa8\\ub4c8 ID']) + '</span>' : '') +
    '</div>';
  container.appendChild(card);

  const detailArea = document.createElement('div');
  detailArea.id = 'state-detail';
  detailArea.className = 'ogn-preview-card';
  detailArea.style.display = 'none';
  container.appendChild(detailArea);

  if (states.length > 0) updateStateDetail(container, states[0]);
}

function updateStateDetail(container, st) {
  let d = document.getElementById('state-detail');
  if (!d) return;
  d.style.display = 'block';
  d.innerHTML = '<div class="ogn-preview-title">STATE: ' + escHtml(st.state) + '</div>' +
    '<div style="font-size:12px;color:var(--text-sub);margin-bottom:6px;"><strong style="color:var(--text);">Trigger:</strong> ' + escHtml(st.trigger) + '</div>' +
    '<div style="font-size:12px;color:var(--text-sub);margin-bottom:6px;"><strong style="color:var(--text);">Change:</strong> ' + escHtml(st.change) + '</div>' +
    (st.action && st.action !== '-' ? '<div style="font-size:12px;color:var(--accent);font-family:monospace;"><strong style="color:var(--text);font-family:inherit;">Action:</strong> ' + escHtml(st.action) + '</div>' : '');
}

function extractStates(body) {
  const lines = body.split('\\n');
  let inTable = false, headerFound = false;
  const states = [];
  for (const line of lines) {
    if (line.match(/^##\\s*\\uc0c1\\ud0dc\\s*\\uc2dc\\ub098\\ub9ac\\uc624/)) { inTable = true; headerFound = false; continue; }
    if (inTable && line.startsWith('|')) {
      if (!headerFound) { headerFound = true; continue; }
      if (line.match(/^\\|\\s*-/)) continue;
      const cols = line.split('|').map(c => c.trim()).filter(c => c);
      if (cols.length >= 4) states.push({ state: cols[0], trigger: cols[1], change: cols[2], action: cols[3] });
    } else if (inTable && !line.startsWith('|') && line.trim() && !line.match(/^\\s*$/)) {
      inTable = false;
    }
  }
  return states;
}

function extractSketch(body) {
  const m = body.match(/## \\ud654\\uba74 \\uc2a4\\ucf00\\uce58[\\s\\S]*?\`\`\`[\\s\\S]*?\\n([\\s\\S]*?)\`\`\`/);
  return m ? m[1].trim() : null;
}

function getStateClass(state) {
  const s = state.toLowerCase();
  if (s === 'default' || s === '\\uae30\\ubcf8') return 'default';
  if (s === 'loading' || s.includes('loading')) return 'loading';
  if (s === 'error' || s.includes('error') || s.includes('\\uc624\\ub958')) return 'error';
  if (s === 'blocked' || s.includes('blocked') || s.includes('\\ucc28\\ub2e8')) return 'blocked';
  return 'default';
}

// ── Right Panel Render ──
function renderRight(mod, type, item) {
  const panel = document.getElementById('right-panel');
  panel.classList.add('open');

  const name = type === 'screen'
    ? (item.meta['\\ud654\\uba74\\uba85'] || item.meta['\\ud654\\uba74 ID'] || item.filename)
    : (item.meta['\\ucef4\\ud3ec\\ub10c\\ud2b8 \\uba85'] || item.meta['\\ucef4\\ud3ec\\ub10c\\ud2b8 ID'] || item.filename);
  document.getElementById('right-title').textContent = name;

  renderRightBody(item);
}

function renderRightBody(item) {
  const body = document.getElementById('right-body');
  body.innerHTML = '';

  if (Object.keys(item.meta).length > 0) {
    const mc = document.createElement('div');
    mc.className = 'meta-card';
    let g = '<div class="meta-card-title">Frontmatter</div><div class="meta-grid">';
    for (const [k, v] of Object.entries(item.meta)) {
      g += '<span class="meta-key">' + escHtml(k) + '</span>' +
        '<span class="meta-val' + (k.includes('ID') ? ' id' : '') + '">' + escHtml(v) + '</span>';
    }
    g += '</div>';
    mc.innerHTML = g;
    body.appendChild(mc);
  }

  if (showRaw) {
    const raw = document.createElement('div');
    raw.className = 'md-raw';
    raw.textContent = item.raw;
    body.appendChild(raw);
  } else {
    const rendered = document.createElement('div');
    rendered.className = 'md-rendered';
    rendered.innerHTML = marked.parse(item.body);
    body.appendChild(rendered);
  }
}

function toggleRaw() {
  if (!currentItem || editing) return;
  showRaw = !showRaw;
  document.getElementById('toggle-raw-btn').classList.toggle('active', showRaw);
  renderRightBody(currentItem.item);
}

function downloadMD() {
  if (!currentItem) return;
  const item = currentItem.item;
  const blob = new Blob([item.raw], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = item.filename;
  a.click();
  URL.revokeObjectURL(url);
}

// ── Edit Mode ──
function enterEdit() {
  if (!currentItem || !isDevServer || editing) return;
  editing = true;
  const body = document.getElementById('right-body');
  body.innerHTML = '';

  const ta = document.createElement('textarea');
  ta.className = 'edit-textarea';
  ta.value = currentItem.item.raw || '';
  ta.id = 'edit-ta';
  body.appendChild(ta);

  const actions = document.createElement('div');
  actions.className = 'edit-actions';
  const saveBtn = document.createElement('button');
  saveBtn.className = 'btn-save';
  saveBtn.textContent = 'Save';
  saveBtn.addEventListener('click', saveEdit);
  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'btn-cancel';
  cancelBtn.textContent = 'Cancel';
  cancelBtn.addEventListener('click', cancelEdit);
  actions.appendChild(saveBtn);
  actions.appendChild(cancelBtn);
  body.appendChild(actions);

  // Hide other header buttons while editing
  document.getElementById('toggle-raw-btn').style.display = 'none';
  document.getElementById('edit-btn').style.display = 'none';
}

async function saveEdit() {
  if (!currentItem || !isDevServer) return;
  const ta = document.getElementById('edit-ta');
  if (!ta) return;
  const newRaw = ta.value;
  const { mod, type, item } = currentItem;

  try {
    const res = await fetch('/api/file/' + encodeURIComponent(mod) + '/' + encodeURIComponent(type) + '/' + encodeURIComponent(item.filename), {
      method: 'PUT',
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      body: newRaw,
    });
    if (!res.ok) throw new Error('Save failed');

    // Update local item data
    const { meta, body } = parseFrontmatter(newRaw);
    item.raw = newRaw;
    item.meta = meta;
    item.body = body;

    editing = false;
    showRaw = false;
    document.getElementById('toggle-raw-btn').style.display = '';
    document.getElementById('edit-btn').style.display = '';
    renderCenter(mod, type, item);
    renderRight(mod, type, item);
    showToast('Saved', 'success');
  } catch (err) {
    showToast('Save failed: ' + err.message, 'error');
  }
}

function cancelEdit() {
  if (!currentItem) return;
  editing = false;
  document.getElementById('toggle-raw-btn').style.display = '';
  document.getElementById('edit-btn').style.display = '';
  renderRightBody(currentItem.item);
}

// ── Search ──
function onSearch(e) {
  const q = e.target.value.toLowerCase().trim();
  document.querySelectorAll('.tree-item').forEach(el => {
    el.style.display = (!q || el.textContent.toLowerCase().includes(q)) ? '' : 'none';
  });
  if (q) {
    document.querySelectorAll('.tree-group, .tree-items').forEach(el => el.classList.remove('collapsed'));
    document.querySelectorAll('.chevron').forEach(el => el.classList.add('open'));
  }
}

// ── Helpers ──
function escHtml(s) {
  if (!s) return '';
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
<\/script>
</body>
</html>`;
}

build();
