/**
 * Serializes SCREENS section data back into specs-input/*.md format.
 * Strategy: replace the Screen-SB 행 table within each 기능 N block.
 */

import fs from 'fs';
import path from 'path';

function escapeCell(val) {
  if (val === null || val === undefined) return '-';
  return String(val).replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

function buildTable(headers, rows) {
  const sep = headers.map(() => '---');
  const header = `| ${headers.join(' | ')} |`;
  const sepLine = `| ${sep.join(' | ')} |`;
  const dataLines = rows.map(row =>
    `| ${headers.map(h => escapeCell(row[h] !== undefined ? row[h] : '-')).join(' | ')} |`
  );
  return [header, sepLine, ...dataLines].join('\n');
}

function serializeSectionsTable(sections) {
  // Exclude the implicit section-header (no 0)
  const data = sections.filter(s => s.id !== 'ogn-MBR-section-header');
  const headers = ['no.', '영역 유형', '영역 설명', '영역 레이아웃', '서버 제어 항목', '노출 개수(최소)', '노출 개수(최대)', '노출 우선순위', '오류 처리 방식'];
  const rows = data.map(s => ({
    'no.': s.no,
    '영역 유형': s.type || 'dynamic',
    '영역 설명': s.desc || '',
    '영역 레이아웃': s.layout || 'vertical',
    '서버 제어 항목': Array.isArray(s.serverControl) ? s.serverControl.join(', ') : (s.serverControl || '-'),
    '노출 개수(최소)': s.min,
    '노출 개수(최대)': s.max,
    '노출 우선순위': s.priority,
    '오류 처리 방식': s.errorHandling || '기본값 표시',
  }));
  return buildTable(headers, rows);
}

/**
 * Replace all Screen-SB 행 tables in the specs-input MD file
 * with the updated sections data grouped by feature.
 */
export function serializeScreen(screenId, sections, baseDir) {
  const filePath = path.join(baseDir, `${screenId}.md`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Screen spec file not found: ${filePath}`);
  }

  let text = fs.readFileSync(filePath, 'utf8');

  // Build a map from organism ID → section data
  const sectionsByOgn = {};
  for (const s of sections) {
    if (s.id) sectionsByOgn[s.id] = s;
  }

  // Replace each ### Screen-SB 행 table block
  // Strategy: find ### Screen-SB 행 heading, find the table below it, replace the table
  const lines = text.split('\n');
  const result = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === '### Screen-SB 행') {
      result.push(line); // keep heading
      i++;

      // Skip blank lines before table
      while (i < lines.length && lines[i].trim() === '') { result.push(lines[i]); i++; }

      // Collect old table lines
      const oldTableStart = i;
      while (i < lines.length && /^\s*\|/.test(lines[i])) { i++; }

      // Determine which sections belong to this block by context
      // Look ahead to find the next ### Organism: to get the organism IDs
      let j = i;
      const ognIds = [];
      while (j < lines.length && !lines[j].startsWith('## 기능') && !lines[j].startsWith('---')) {
        const m = lines[j].match(/^### Organism:\s+([\w\-]+)/);
        if (m) ognIds.push(m[1]);
        j++;
      }

      // Get sections for those organisms (filter and maintain order)
      const relevantSections = sections.filter(s => ognIds.includes(s.id));
      if (relevantSections.length === 0) {
        // Fallback: keep original table
        result.push(...lines.slice(oldTableStart, i));
      } else {
        result.push(serializeSectionsTable(relevantSections));
      }
    } else {
      result.push(line);
      i++;
    }
  }

  text = result.join('\n');
  fs.writeFileSync(filePath, text, 'utf8');
  return filePath;
}
