/**
 * Storyboard MCP Tools — in-process tools for Claude Agent SDK.
 * Lets the AI agent explore screens/organisms in storyboard/ on demand.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';
import { tool, createSdkMcpServer } from '@anthropic-ai/claude-agent-sdk';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SB_DIR = path.resolve(__dirname, '..', 'storyboard');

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

function listModules() {
  if (!fs.existsSync(SB_DIR)) return [];
  return fs.readdirSync(SB_DIR).filter(m => {
    const p = path.join(SB_DIR, m);
    return fs.statSync(p).isDirectory();
  });
}

function listFiles(module, type) {
  const dir = path.join(SB_DIR, module, type);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();
}

function findFile(type, id) {
  for (const mod of listModules()) {
    for (const f of listFiles(mod, type)) {
      const base = f.replace(/\.md$/, '');
      if (base === id) return { module: mod, file: f, full: path.join(SB_DIR, mod, type, f) };
    }
  }
  return null;
}

function textOk(text) {
  return { content: [{ type: 'text', text }] };
}

function textErr(text) {
  return { content: [{ type: 'text', text }], isError: true };
}

// ── Tools ────────────────────────────────────────────────────────────────────

const listScreens = tool(
  'list_screens',
  '스토리보드의 화면(screen) 목록을 반환합니다. 모듈을 지정하지 않으면 전체. 각 항목은 화면_ID, 화면명, 화면경로를 포함합니다.',
  { module: z.string().optional().describe('모듈 코드 (예: MBR). 생략 시 전체') },
  async ({ module }) => {
    const mods = module ? [module] : listModules();
    const rows = [];
    for (const mod of mods) {
      for (const f of listFiles(mod, 'screen')) {
        const raw = fs.readFileSync(path.join(SB_DIR, mod, 'screen', f), 'utf-8');
        const { meta } = parseFrontmatter(raw);
        rows.push(`- ${meta['화면_ID'] || f.replace(/\.md$/, '')} | ${meta['화면명'] || ''} | ${meta['화면경로'] || ''}`);
      }
    }
    return rows.length ? textOk(rows.join('\n')) : textOk('(해당 모듈의 화면 없음)');
  },
  { annotations: { readOnlyHint: true } }
);

const readScreen = tool(
  'read_screen',
  '특정 화면(screen)의 frontmatter와 본문 전체를 반환합니다.',
  { screen_id: z.string().describe('화면 ID 또는 파일명 (예: NOVA-MBR-PG-001-0)') },
  async ({ screen_id }) => {
    const id = screen_id.replace(/\.md$/, '');
    const found = findFile('screen', id);
    if (!found) return textErr(`화면을 찾을 수 없습니다: ${screen_id}`);
    const raw = fs.readFileSync(found.full, 'utf-8');
    return textOk(raw);
  },
  { annotations: { readOnlyHint: true } }
);

const listOrganisms = tool(
  'list_organisms',
  '스토리보드의 오가니즘(organism) 목록을 반환합니다.',
  { module: z.string().optional().describe('모듈 코드. 생략 시 전체') },
  async ({ module }) => {
    const mods = module ? [module] : listModules();
    const rows = [];
    for (const mod of mods) {
      for (const f of listFiles(mod, 'organism')) {
        const raw = fs.readFileSync(path.join(SB_DIR, mod, 'organism', f), 'utf-8');
        const { meta } = parseFrontmatter(raw);
        rows.push(`- ${meta['컴포넌트_ID'] || f.replace(/\.md$/, '')} | ${meta['컴포넌트_명'] || ''}`);
      }
    }
    return rows.length ? textOk(rows.join('\n')) : textOk('(해당 모듈의 오가니즘 없음)');
  },
  { annotations: { readOnlyHint: true } }
);

const readOrganism = tool(
  'read_organism',
  '특정 오가니즘(organism)의 frontmatter와 본문 전체를 반환합니다.',
  { organism_id: z.string().describe('오가니즘 ID 또는 파일명 (예: ogn-MBR-action-area-terms)') },
  async ({ organism_id }) => {
    const id = organism_id.replace(/\.md$/, '');
    const found = findFile('organism', id);
    if (!found) return textErr(`오가니즘을 찾을 수 없습니다: ${organism_id}`);
    const raw = fs.readFileSync(found.full, 'utf-8');
    return textOk(raw);
  },
  { annotations: { readOnlyHint: true } }
);

const findOrganismsForScreen = tool(
  'find_organisms_for_screen',
  '특정 화면을 사용하는(즉 frontmatter "사용된_화면"에 포함된) 오가니즘 목록을 반환합니다.',
  { screen_id: z.string().describe('화면 ID (예: NOVA-MBR-PG-001-0)') },
  async ({ screen_id }) => {
    const id = screen_id.replace(/\.md$/, '');
    const rows = [];
    for (const mod of listModules()) {
      for (const f of listFiles(mod, 'organism')) {
        const raw = fs.readFileSync(path.join(SB_DIR, mod, 'organism', f), 'utf-8');
        const { meta } = parseFrontmatter(raw);
        const used = meta['사용된_화면'] || meta['연관_설계서'] || '';
        if (used.includes(id)) {
          rows.push(`- ${meta['컴포넌트_ID'] || f.replace(/\.md$/, '')} | ${meta['컴포넌트_명'] || ''}`);
        }
      }
    }
    return rows.length ? textOk(rows.join('\n')) : textOk(`(${id}을(를) 사용하는 오가니즘 없음)`);
  },
  { annotations: { readOnlyHint: true } }
);

const searchTool = tool(
  'search',
  '스토리보드 본문에서 키워드를 검색합니다. 매칭된 파일과 첫 매칭 라인을 반환.',
  {
    query: z.string().describe('검색 키워드 (대소문자 무시)'),
    scope: z.enum(['screen', 'organism', 'both']).optional().describe('검색 범위. 기본 both'),
  },
  async ({ query, scope = 'both' }) => {
    const types = scope === 'both' ? ['screen', 'organism'] : [scope];
    const q = query.toLowerCase();
    const rows = [];
    for (const mod of listModules()) {
      for (const type of types) {
        for (const f of listFiles(mod, type)) {
          const raw = fs.readFileSync(path.join(SB_DIR, mod, type, f), 'utf-8');
          const lines = raw.split('\n');
          const hit = lines.findIndex(l => l.toLowerCase().includes(q));
          if (hit !== -1) {
            rows.push(`[${type}] ${f.replace(/\.md$/, '')} (L${hit + 1}): ${lines[hit].trim().slice(0, 120)}`);
          }
        }
      }
    }
    return rows.length ? textOk(rows.slice(0, 50).join('\n')) : textOk(`(매칭 없음: "${query}")`);
  },
  { annotations: { readOnlyHint: true } }
);

export const storyboardMcpServer = createSdkMcpServer({
  name: 'storyboard-tools',
  version: '1.0.0',
  tools: [listScreens, readScreen, listOrganisms, readOrganism, findOrganismsForScreen, searchTool],
});

export const STORYBOARD_TOOL_NAMES = [
  'list_screens', 'read_screen',
  'list_organisms', 'read_organism',
  'find_organisms_for_screen', 'search',
].map(n => `mcp__storyboard-tools__${n}`);
