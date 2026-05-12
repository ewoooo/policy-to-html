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
import { execSync } from 'child_process';
import { query } from '@anthropic-ai/claude-agent-sdk';
import { storyboardMcpServer, STORYBOARD_TOOL_NAMES } from './storyboard-tools.js';

// AI 패널 사용 가능 여부: API 키가 있거나, claude CLI가 설치(=Claude Code 로그인 가능)되어 있으면 OK.
function checkAIAuth() {
  if (ANTHROPIC_API_KEY) return 'API key';
  try { execSync('command -v claude', { stdio: 'ignore' }); return 'Claude Code login'; }
  catch { return null; }
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SB_DIR = path.join(ROOT, 'storyboard');
const HTML_FILE = path.join(ROOT, 'DMS', 'storyboard-viewer.html');
const SYSTEM_PROMPT_FILE = path.join(ROOT, 'prompts', 'storyboard-analyst.md');
const PORT = process.env.PORT || 3002;
const EDIT_BRANCH = process.env.EDIT_BRANCH || 'storyboard-edits';
const GH_TOKEN = process.env.GH_TOKEN || '';
const GH_REPO = process.env.GH_REPO || 'kyeom-wade/policy-to-html';
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY || '';
const AGENT_MODEL = process.env.AGENT_MODEL || 'claude-sonnet-4-5';

function loadSystemPrompt() {
  try { return fs.readFileSync(SYSTEM_PROMPT_FILE, 'utf-8'); }
  catch { return '당신은 SDUI 화면설계서 분석 전문가입니다.'; }
}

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
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, POST, OPTIONS');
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

  // Serve static assets from DMS/ (css, js)
  const MIME = { '.css': 'text/css', '.js': 'application/javascript' };
  const ext = path.extname(url.pathname);
  if (req.method === 'GET' && MIME[ext]) {
    const filePath = path.join(ROOT, 'DMS', path.basename(url.pathname));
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

  // GET /api/claude/status → AI 패널 사용 가능 여부
  if (req.method === 'GET' && url.pathname === '/api/claude/status') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.writeHead(200);
    res.end(JSON.stringify({ available: !!checkAIAuth() }));
    return;
  }

  // POST /api/claude → Claude Agent SDK + SSE streaming
  // 인증: ANTHROPIC_API_KEY 환경변수, 또는 Claude Code 로그인 토큰 자동 사용
  if (req.method === 'POST' && url.pathname === '/api/claude') {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.writeHead(200);
    const send = (event, data) => res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);

    try {
      const rawBody = await readBody(req);
      const { messages = [], context = '' } = JSON.parse(rawBody);

      // Build prompt: prior turns flattened + current user turn.
      // Agent SDK single-shot query takes one prompt string; we serialize history.
      const history = messages.slice(0, -1).map(m => `[${m.role}]\n${m.content}`).join('\n\n');
      const currentUser = messages[messages.length - 1]?.content || '';
      const prompt = [
        history && `# 이전 대화\n${history}`,
        context && `# 현재 열람 중인 문서\n${context}`,
        `# 사용자 질문\n${currentUser}`,
      ].filter(Boolean).join('\n\n');

      const systemPrompt = loadSystemPrompt();

      const q = query({
        prompt,
        options: {
          model: AGENT_MODEL,
          systemPrompt,
          mcpServers: {
            'storyboard-tools': {
              type: 'sdk',
              name: 'storyboard-tools',
              instance: storyboardMcpServer.instance,
            },
          },
          allowedTools: STORYBOARD_TOOL_NAMES,
          maxTurns: 10,
          cwd: ROOT,
          // env 미지정 → SDK가 process.env 그대로 상속.
          // ANTHROPIC_API_KEY가 비어있으면 Claude Code OAuth 로그인 토큰으로 폴백.
        },
      });

      for await (const msg of q) {
        if (msg.type === 'assistant') {
          for (const block of msg.message?.content || []) {
            if (block.type === 'text') send('text', { text: block.text });
            else if (block.type === 'tool_use') send('tool_use', { name: block.name, input: block.input });
          }
        } else if (msg.type === 'user') {
          for (const block of msg.message?.content || []) {
            if (block.type === 'tool_result') {
              const text = Array.isArray(block.content)
                ? block.content.filter(c => c.type === 'text').map(c => c.text).join('\n')
                : (block.content || '');
              send('tool_result', { is_error: !!block.is_error, text: text.slice(0, 500) });
            }
          }
        } else if (msg.type === 'result') {
          send('done', { subtype: msg.subtype, num_turns: msg.num_turns, cost: msg.total_cost_usd });
        }
      }
    } catch (err) {
      console.error('[api/claude]', err);
      send('error', { error: err.message });
    } finally {
      res.end();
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
  console.log(`   GH_TOKEN: ${GH_TOKEN ? 'set' : 'NOT SET'}`);
  console.log(`   AI auth: ${checkAIAuth() || 'NOT AUTHENTICATED'}`);
  console.log(`   AI model: ${AGENT_MODEL}\n`);
  watchFiles();
});
