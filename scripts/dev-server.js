/**
 * MBR Storyboard Dev Server
 * Serves the HTML storyboard with live MD ↔ HTML bidirectional binding.
 *
 * GET  /            → serves MBR-storyboard-mockup.html
 * GET  /api/data    → parses all MD files → { screens, organisms }
 * GET  /api/watch   → SSE stream for file change notifications
 * POST /api/save    → writes edited data back to MD files
 *
 * Usage: npm run dev
 */

import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parseOrganism } from './lib/parse-organism.js';
import { parseScreen, screenKey } from './lib/parse-screen.js';
import { serializeOrganism } from './lib/serialize-organism.js';
import { serializeScreen } from './lib/serialize-screen.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MBR_DIR = path.join(ROOT, 'storyboard', 'MBR');
const ORGANISM_DIR = path.join(MBR_DIR, 'organism');
const SPECS_DIR = path.join(MBR_DIR, 'specs-input');
const HTML_FILE = path.join(MBR_DIR, 'MBR-storyboard-mockup.html');
const POLICY_FILES = [
  path.join(ROOT, 'docs', 'input', '정책서-US-MBR-CS-001-회원 가입.md'),
  path.join(ROOT, 'docs', 'input', '정책서-US-MBR-CS-002-휴면 해제.md'),
];
const PORT = process.env.PORT || 3001;

// ── SSE clients ──────────────────────────────────────────────────────────────
const sseClients = new Set();

function broadcast(event) {
  const payload = `data: ${JSON.stringify(event)}\n\n`;
  for (const res of sseClients) {
    try { res.write(payload); } catch { sseClients.delete(res); }
  }
}

// ── File watcher ─────────────────────────────────────────────────────────────
function watchFiles() {
  const watchDirs = [ORGANISM_DIR, SPECS_DIR];
  for (const dir of watchDirs) {
    if (!fs.existsSync(dir)) continue;
    fs.watch(dir, { persistent: true }, (event, filename) => {
      if (filename && filename.endsWith('.md')) {
        console.log(`[watch] ${event}: ${filename}`);
        // Debounce: wait 150ms to let editor finish writing
        setTimeout(() => broadcast({ type: 'reload', file: filename }), 150);
      }
    });
  }
  console.log(`[watch] Watching: ${watchDirs.map(d => path.relative(ROOT, d)).join(', ')}`);
}

// ── Policy items parser ───────────────────────────────────────────────────────
function parsePolicyItems() {
  const items = {};
  for (const file of POLICY_FILES) {
    if (!fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, 'utf8');
    let currentPG = null;
    for (const line of text.split('\n')) {
      const pgMatch = line.match(/정책_ID:\s*(PG-\S+)/);
      if (pgMatch) { currentPG = pgMatch[1].trim(); continue; }
      const pgHeaderMatch = line.match(/####\s*Policy Group:\s*(PG-\S+)/);
      if (pgHeaderMatch) { currentPG = pgHeaderMatch[1].trim(); continue; }
      const polMatch = line.match(/\|\s*(POL-[A-Z0-9-]+)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/);
      if (polMatch) {
        const id = polMatch[1].trim();
        items[id] = { id, title: polMatch[2].trim(), content: polMatch[3].trim(), policyGroup: currentPG };
      }
    }
  }
  return items;
}

// ── Data loading ──────────────────────────────────────────────────────────────
function loadData() {
  const screens = {};
  const organisms = {};

  // Parse specs-input
  if (fs.existsSync(SPECS_DIR)) {
    for (const file of fs.readdirSync(SPECS_DIR)) {
      if (!file.endsWith('.md')) continue;
      try {
        const text = fs.readFileSync(path.join(SPECS_DIR, file), 'utf8');
        const screen = parseScreen(text);
        if (screen.id) {
          const key = screenKey(screen.id);
          screens[key] = screen;
        }
      } catch (err) {
        console.warn(`[parse] Screen error in ${file}: ${err.message}`);
      }
    }
  }

  // Parse organism files
  if (fs.existsSync(ORGANISM_DIR)) {
    for (const file of fs.readdirSync(ORGANISM_DIR)) {
      if (!file.endsWith('.md')) continue;
      const ognId = file.replace('.md', '');
      try {
        const text = fs.readFileSync(path.join(ORGANISM_DIR, file), 'utf8');
        organisms[ognId] = parseOrganism(text);
      } catch (err) {
        console.warn(`[parse] Organism error in ${file}: ${err.message}`);
      }
    }
  }

  return { screens, organisms };
}

// ── Request handler ───────────────────────────────────────────────────────────
const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  // CORS headers for browser fetch
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204); res.end(); return;
  }

  // GET / → HTML
  if (req.method === 'GET' && url.pathname === '/') {
    if (!fs.existsSync(HTML_FILE)) {
      res.writeHead(404); res.end('HTML not found'); return;
    }
    const html = fs.readFileSync(HTML_FILE, 'utf8');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.writeHead(200);
    res.end(html);
    return;
  }

  // GET /api/policy-items → parsed policy items from source MD
  if (req.method === 'GET' && url.pathname === '/api/policy-items') {
    try {
      const items = parsePolicyItems();
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.writeHead(200);
      res.end(JSON.stringify(items));
    } catch (err) {
      console.error('[api/policy-items]', err);
      res.writeHead(500); res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  // GET /api/data → parsed JSON
  if (req.method === 'GET' && url.pathname === '/api/data') {
    try {
      const data = loadData();
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.writeHead(200);
      res.end(JSON.stringify(data));
    } catch (err) {
      console.error('[api/data]', err);
      res.writeHead(500); res.end(JSON.stringify({ error: err.message }));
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

  // POST /api/save → write back to MD
  if (req.method === 'POST' && url.pathname === '/api/save') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body);
        const { type, id, section, data } = payload;
        let savedPath;

        if (type === 'organism') {
          savedPath = serializeOrganism(id, { [section]: data }, ORGANISM_DIR);
        } else if (type === 'screen') {
          savedPath = serializeScreen(id, data, SPECS_DIR);
        } else {
          throw new Error(`Unknown save type: ${type}`);
        }

        console.log(`[save] Written: ${path.relative(ROOT, savedPath)}`);
        res.setHeader('Content-Type', 'application/json');
        res.writeHead(200);
        res.end(JSON.stringify({ ok: true, path: path.relative(ROOT, savedPath) }));
      } catch (err) {
        console.error('[api/save]', err);
        res.writeHead(400);
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // Static assets (CSS, JS, etc.) — serve from MBR dir
  if (req.method === 'GET') {
    const filePath = path.join(MBR_DIR, url.pathname);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath);
      const mimeTypes = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.md': 'text/plain' };
      res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
      res.writeHead(200);
      res.end(fs.readFileSync(filePath));
      return;
    }
  }

  res.writeHead(404); res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`\n🚀  MBR Storyboard Dev Server`);
  console.log(`   http://localhost:${PORT}\n`);
  watchFiles();
});
