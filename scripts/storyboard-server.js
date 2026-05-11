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
import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SB_DIR = path.join(ROOT, 'storyboard');
const HTML_FILE = path.join(ROOT, 'MDS', 'storyboard-viewer.html');
const PORT = process.env.PORT || 3002;
const EDIT_BRANCH = process.env.EDIT_BRANCH || 'storyboard-edits';
const GH_TOKEN = process.env.GH_TOKEN || '';
const GH_REPO = process.env.GH_REPO || 'kyeom-wade/policy-to-html';

// ── GitHub API helpers ──────────────────────────────────────────────────────
function ghApi(method, apiPath, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = https.request({
      hostname: 'api.github.com',
      path: apiPath,
      method,
      headers: {
        'Authorization': `Bearer ${GH_TOKEN}`,
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'storyboard-server',
        'X-GitHub-Api-Version': '2022-11-28',
        ...(data ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) } : {}),
      },
    }, res => {
      let chunks = '';
      res.on('data', c => chunks += c);
      res.on('end', () => {
        try { resolve({ status: res.statusCode, data: JSON.parse(chunks || '{}') }); }
        catch { resolve({ status: res.statusCode, data: chunks }); }
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function commitToGitHub(filePath, content, commitMsg) {
  if (!GH_TOKEN) {
    console.warn('[github] GH_TOKEN not set, skipping push');
    return { ok: false, error: 'GH_TOKEN not configured' };
  }
  const rel = path.relative(ROOT, filePath);
  const apiPath = `/repos/${GH_REPO}/contents/${rel}`;

  try {
    // Get current file SHA (needed for update)
    let sha = null;
    const existing = await ghApi('GET', `${apiPath}?ref=${EDIT_BRANCH}`);
    if (existing.status === 200 && existing.data.sha) {
      sha = existing.data.sha;
    }

    // Ensure branch exists
    if (!sha) {
      const branchCheck = await ghApi('GET', `/repos/${GH_REPO}/branches/${EDIT_BRANCH}`);
      if (branchCheck.status === 404) {
        // Get default branch SHA to create from
        const mainRef = await ghApi('GET', `/repos/${GH_REPO}/git/ref/heads/main`);
        if (mainRef.status === 200) {
          await ghApi('POST', `/repos/${GH_REPO}/git/refs`, {
            ref: `refs/heads/${EDIT_BRANCH}`,
            sha: mainRef.data.object.sha,
          });
          console.log(`[github] Created branch ${EDIT_BRANCH}`);
        }
      }
    }

    // Create or update file
    const payload = {
      message: commitMsg || `edit: ${rel}`,
      content: Buffer.from(content, 'utf-8').toString('base64'),
      branch: EDIT_BRANCH,
    };
    if (sha) payload.sha = sha;

    const result = await ghApi('PUT', apiPath, payload);
    if (result.status === 200 || result.status === 201) {
      console.log(`[github] Pushed: ${rel}`);
      return { ok: true };
    } else {
      console.error(`[github] Push failed (${result.status}):`, result.data.message);
      return { ok: false, error: result.data.message };
    }
  } catch (err) {
    console.error('[github] Error:', err.message);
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
      const rawBody = await readBody(req);
      let content, category, note, author;
      try {
        const json = JSON.parse(rawBody);
        content = json.content;
        category = json.category || '';
        note = json.note || '';
        author = json.author || '';
      } catch {
        // Fallback: plain text body (backward compat)
        content = rawBody;
        category = '';
        note = '';
        author = '';
      }
      fs.writeFileSync(filePath, content, 'utf-8');
      console.log(`[save] Written: ${path.relative(ROOT, filePath)}`);

      // Build commit message
      const rel = path.relative(ROOT, filePath);
      let commitMsg = (category ? `[${category}] ` : 'edit: ') + rel;
      if (note) commitMsg += '\n\n' + note;
      if (author) commitMsg += '\n\nby ' + author;

      // Commit and push via GitHub API
      const gitResult = await commitToGitHub(filePath, content, commitMsg);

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

server.listen(PORT, () => {
  console.log(`\n🚀  Storyboard Dev Server`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`   Edit branch: ${EDIT_BRANCH}`);
  console.log(`   GitHub repo: ${GH_REPO}`);
  console.log(`   GH_TOKEN: ${GH_TOKEN ? 'set' : 'NOT SET'}\n`);
  watchFiles();
});
