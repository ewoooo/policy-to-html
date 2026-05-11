/**
 * Storyboard Dev Server
 * Serves storyboard-viewer.html with live editing + SSE file watching.
 *
 * GET  /                              → MDS/storyboard-viewer.html
 * GET  /api/tree                      → file listing + frontmatter meta
 * GET  /api/file/:module/:type/:name  → raw MD text
 * PUT  /api/file/:module/:type/:name  → save MD text → fs.writeFile
 * GET  /api/watch                     → SSE stream (file change notifications)
 *
 * Usage: npm run storyboard
 */

import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SB_DIR = path.join(ROOT, 'storyboard');
const HTML_FILE = path.join(ROOT, 'MDS', 'storyboard-viewer.html');
const PORT = process.env.PORT || 3002;
const EDIT_BRANCH = process.env.EDIT_BRANCH || 'storyboard-edits';

// ── Git helpers ─────────────────────────────────────────────────────────────
function git(cmd) {
  return execSync(cmd, { cwd: ROOT, encoding: 'utf-8', stdio: 'pipe' }).trim();
}

function initGit() {
  try {
    // Configure git user for commits on server
    try { git('git config user.email'); } catch {
      git('git config user.email "storyboard@server"');
      git('git config user.name "Storyboard Server"');
    }

    // Try to fetch and apply edits from remote edits branch
    try {
      git(`git fetch origin ${EDIT_BRANCH}`);
      git(`git checkout -B ${EDIT_BRANCH} origin/${EDIT_BRANCH}`);
      console.log(`[git] Checked out ${EDIT_BRANCH} with latest edits`);
    } catch {
      // Branch doesn't exist yet — create it from current HEAD
      git(`git checkout -b ${EDIT_BRANCH}`);
      console.log(`[git] Created new branch ${EDIT_BRANCH}`);
    }
  } catch (err) {
    console.warn('[git] Init warning:', err.message);
  }
}

function commitAndPush(filePath) {
  const rel = path.relative(ROOT, filePath);
  try {
    git(`git add "${rel}"`);
    git(`git commit -m "edit: ${rel}"`);
    git(`git push origin ${EDIT_BRANCH}`);
    console.log(`[git] Pushed edit: ${rel}`);
    return { ok: true };
  } catch (err) {
    console.error('[git] Push error:', err.message);
    return { ok: false, error: err.message };
  }
}

// ── YAML frontmatter parser (same as build-viewer.js) ───────────────────────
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

// ── Collect .md files from a directory ──────────────────────────────────────
function collectMD(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .sort()
    .map(f => {
      const raw = fs.readFileSync(path.join(dir, f), 'utf-8');
      const { meta } = parseFrontmatter(raw);
      return { filename: f, meta };
    });
}

// ── Build tree data ─────────────────────────────────────────────────────────
function buildTree() {
  const modules = {};
  const sbDir = SB_DIR;
  if (!fs.existsSync(sbDir)) return modules;

  for (const mod of fs.readdirSync(sbDir).sort()) {
    const modPath = path.join(sbDir, mod);
    if (!fs.statSync(modPath).isDirectory()) continue;

    const screens = collectMD(path.join(modPath, 'screen'));
    const organisms = collectMD(path.join(modPath, 'organism'));

    if (screens.length > 0 || organisms.length > 0) {
      modules[mod] = { screens, organisms };
    }
  }
  return modules;
}

// ── Resolve file path from route params ─────────────────────────────────────
function resolveFilePath(module, type, name) {
  // type: "screen" or "organism"
  const dir = type === 'screen' ? 'screen' : 'organism';
  const filePath = path.join(SB_DIR, module, dir, name);

  // Security: ensure resolved path stays within SB_DIR
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(path.resolve(SB_DIR))) return null;
  if (!resolved.endsWith('.md')) return null;

  return resolved;
}

// ── SSE clients ─────────────────────────────────────────────────────────────
const sseClients = new Set();

function broadcast(event) {
  const payload = `data: ${JSON.stringify(event)}\n\n`;
  for (const res of sseClients) {
    try { res.write(payload); } catch { sseClients.delete(res); }
  }
}

// ── File watcher ────────────────────────────────────────────────────────────
function watchFiles() {
  const watchDirs = [];
  if (fs.existsSync(SB_DIR)) {
    for (const mod of fs.readdirSync(SB_DIR)) {
      const modPath = path.join(SB_DIR, mod);
      if (!fs.statSync(modPath).isDirectory()) continue;
      for (const sub of ['screen', 'organism']) {
        const dir = path.join(modPath, sub);
        if (fs.existsSync(dir)) watchDirs.push(dir);
      }
    }
  }

  for (const dir of watchDirs) {
    fs.watch(dir, { persistent: true }, (event, filename) => {
      if (filename && filename.endsWith('.md')) {
        const rel = path.relative(SB_DIR, path.join(dir, filename));
        console.log(`[watch] ${event}: ${rel}`);
        setTimeout(() => broadcast({ type: 'reload', file: rel }), 150);
      }
    });
  }

  console.log(`[watch] Watching: ${watchDirs.map(d => path.relative(ROOT, d)).join(', ')}`);
}

// ── Parse URL for file API ──────────────────────────────────────────────────
function parseFileRoute(pathname) {
  // /api/file/:module/:type/:name
  const m = pathname.match(/^\/api\/file\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (!m) return null;
  return { module: m[1], type: m[2], name: m[3] };
}

// ── Read request body ───────────────────────────────────────────────────────
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

// ── Request handler ─────────────────────────────────────────────────────────
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204); res.end(); return;
  }

  // GET / → serve viewer HTML
  if (req.method === 'GET' && url.pathname === '/') {
    if (!fs.existsSync(HTML_FILE)) {
      res.writeHead(404); res.end('storyboard-viewer.html not found'); return;
    }
    const html = fs.readFileSync(HTML_FILE, 'utf8');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.writeHead(200);
    res.end(html);
    return;
  }

  // Serve static assets from MDS/ (css, js)
  const MIME = { '.css': 'text/css', '.js': 'application/javascript' };
  const ext = path.extname(url.pathname);
  if (req.method === 'GET' && MIME[ext]) {
    const filePath = path.join(ROOT, 'MDS', path.basename(url.pathname));
    if (fs.existsSync(filePath)) {
      res.setHeader('Content-Type', MIME[ext] + '; charset=utf-8');
      res.writeHead(200);
      res.end(fs.readFileSync(filePath, 'utf8'));
      return;
    }
  }

  // GET /api/tree → file listing + frontmatter
  if (req.method === 'GET' && url.pathname === '/api/tree') {
    try {
      const tree = buildTree();
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.writeHead(200);
      res.end(JSON.stringify(tree));
    } catch (err) {
      console.error('[api/tree]', err);
      res.writeHead(500);
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  // GET /api/file/:module/:type/:name → raw MD text
  if (req.method === 'GET' && url.pathname.startsWith('/api/file/')) {
    const params = parseFileRoute(url.pathname);
    if (!params) {
      res.writeHead(400); res.end('Invalid file path'); return;
    }
    const filePath = resolveFilePath(params.module, params.type, params.name);
    if (!filePath) {
      res.writeHead(400); res.end('Invalid file path'); return;
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404); res.end('File not found'); return;
    }
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.writeHead(200);
      res.end(content);
    } catch (err) {
      console.error('[api/file GET]', err);
      res.writeHead(500); res.end('Read error');
    }
    return;
  }

  // PUT /api/file/:module/:type/:name → save MD text
  if (req.method === 'PUT' && url.pathname.startsWith('/api/file/')) {
    const params = parseFileRoute(url.pathname);
    if (!params) {
      res.writeHead(400); res.end('Invalid file path'); return;
    }
    const filePath = resolveFilePath(params.module, params.type, params.name);
    if (!filePath) {
      res.writeHead(400); res.end('Invalid file path'); return;
    }
    try {
      const body = await readBody(req);
      fs.writeFileSync(filePath, body, 'utf-8');
      console.log(`[save] Written: ${path.relative(ROOT, filePath)}`);

      // Commit and push to edits branch
      const gitResult = commitAndPush(filePath);

      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.writeHead(200);
      res.end(JSON.stringify({ ok: true, git: gitResult }));
    } catch (err) {
      console.error('[api/file PUT]', err);
      res.writeHead(500);
      res.end(JSON.stringify({ ok: false, error: err.message }));
    }
    return;
  }

  // GET /api/watch → SSE
  if (req.method === 'GET' && url.pathname === '/api/watch') {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.writeHead(200);
    res.write(': connected\n\n');
    sseClients.add(res);
    req.on('close', () => sseClients.delete(res));
    return;
  }

  res.writeHead(404); res.end('Not found');
});

initGit();

server.listen(PORT, () => {
  console.log(`\n🚀  Storyboard Dev Server`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`   Edit branch: ${EDIT_BRANCH}\n`);
  watchFiles();
});
