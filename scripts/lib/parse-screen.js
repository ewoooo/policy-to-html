/**
 * Parses specs-input/*.md files into SCREENS-compatible JSON.
 * MD format: frontmatter → # 화면 정보 → # 컨텍스트 (sketch) → # 기능 목록 (## 기능 N sections)
 */

function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const fm = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    fm[line.slice(0, idx).trim()] = line.slice(idx + 1).trim().replace(/^"(.*)"$/, '$1');
  }
  return fm;
}

function extractBulletValue(text, label) {
  const re = new RegExp(`\\*\\*${label}[^*]*\\*\\*[^:：]*[：:]\\s*(.+)`);
  const m = text.match(re);
  return m ? m[1].trim() : '';
}

function extractSketch(text) {
  // Extract content of first ``` code block
  const m = text.match(/```\s*\n([\s\S]*?)```/);
  return m ? m[1].trimEnd() : '';
}

function getSectionContent(text, heading) {
  const lines = text.split('\n');
  const level = (heading.match(/^(#+)/) || ['', ''])[1].length;
  let inSection = false;
  const result = [];
  for (const line of lines) {
    if (!inSection) {
      if (line.trimEnd() === heading.trimEnd()) { inSection = true; }
      continue;
    }
    const hm = line.match(/^(#+)\s/);
    if (hm && hm[1].length <= level) break;
    result.push(line);
  }
  return result.join('\n');
}

function parseMarkdownTable(sectionText) {
  const lines = sectionText.split('\n');
  const tableLines = lines.filter(l => /^\s*\|/.test(l));
  if (tableLines.length < 3) return [];

  const headers = tableLines[0].split('|').slice(1, -1).map(h => h.trim());
  return tableLines.slice(2).map(line => {
    const escaped = line.replace(/\\\|/g, '\x00P\x00');
    const cells = escaped.split('|').slice(1, -1).map(c =>
      c.trim().replace(/\x00P\x00/g, '|')
    );
    const row = {};
    headers.forEach((h, i) => { row[h] = cells[i] !== undefined ? cells[i] : ''; });
    return row;
  });
}

/** Normalize column headers: strip spaces, lowercase variants */
function normalizeHeader(h) {
  return h.replace(/\s/g, '').toLowerCase();
}

function normalizeTableRow(rawRow) {
  const out = {};
  for (const [k, v] of Object.entries(rawRow)) {
    out[normalizeHeader(k)] = v;
  }
  return out;
}

function parseServerControl(raw) {
  if (!raw || raw === '-') return ['-'];
  return raw.split(',').map(s => s.trim()).filter(Boolean);
}

function parseErrorHandling(raw) {
  if (!raw) return '기본값 표시';
  return raw.trim();
}

/**
 * Parse ## 기능 N sections to extract sections[].
 * Each feature may have multiple ### Organism: ID (name) blocks.
 */
function parseFeatures(text) {
  const sections = [];

  // Split text into feature blocks at ## 기능 N heading
  const featureBlocks = text.split(/(?=^## 기능 \d+)/m).filter(b => b.startsWith('## 기능'));

  for (const block of featureBlocks) {
    // Find all Screen-SB table rows in this feature block
    const sbSection = getSectionContent(block, '### Screen-SB 행');
    const sbRows = parseMarkdownTable(sbSection).map(normalizeTableRow);

    // Find all Organism references: ### Organism: ogn-ID (name)
    const ognRefs = [];
    for (const m of block.matchAll(/^### Organism:\s+([\w\-]+)\s+\(([^)]+)\)/gm)) {
      const ognId = m[1];
      const ognName = m[2];
      // Extract 노출 조건 for this organism block
      const ognBlock = block.slice(m.index);
      const condMatch = ognBlock.match(/\*\*노출 조건\*\*[：:]\s*(.+)/);
      const serverMatch = ognBlock.match(/\*\*서버 제어 항목\*\*[：:]\s*(.+)/);
      ognRefs.push({
        id: ognId,
        name: ognName,
        condition: condMatch ? condMatch[1].trim() : '항상',
        serverControl: serverMatch ? parseServerControl(serverMatch[1]) : ['-'],
      });
    }

    // Match Screen-SB rows to organism references by index
    sbRows.forEach((row, idx) => {
      const no = row['no.'] || row['no'] || String(idx + 1);
      const type = row['섹션유형'] || row['영역유형'] || 'dynamic';
      const desc = row['섹션설명'] || row['영역설명'] || '';
      const layout = row['섹션레이아웃'] || row['영역레이아웃'] || 'vertical';
      const min = parseInt(row['노출개수(최소)'] || row['노출개수최소'] || '1') || 0;
      const max = parseInt(row['노출개수(최대)'] || row['노출개수최대'] || '1') || 1;
      const priority = parseInt(row['노출우선순위'] || '1') || 1;
      const errorHandling = parseErrorHandling(row['오류처리방식']);
      const rawServerControl = row['서버제어항목'] || row['서버 제어 항목'] || '-';

      const ogn = ognRefs[idx] || ognRefs[0] || { id: '', name: '', serverControl: ['-'] };
      const sectionDesc = ogn ? ogn.name : desc;

      sections.push({
        no,
        type,
        desc,
        layout,
        id: ogn.id,
        name: sectionDesc,
        sectionDesc: desc || sectionDesc,
        serverControl: ogn.serverControl.length > 0 ? ogn.serverControl : parseServerControl(rawServerControl),
        min,
        max,
        priority,
        errorHandling,
      });
    });
  }

  // Always prepend section-header (no 0) if not present
  if (!sections.some(s => s.id === 'ogn-MBR-section-header')) {
    sections.unshift({
      no: '0',
      type: 'dynamic',
      desc: '화면 제목 영역',
      layout: 'vertical',
      id: 'ogn-MBR-section-header',
      name: '화면 제목 영역',
      sectionDesc: 'PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘',
      serverControl: ['텍스트 내용'],
      min: 1,
      max: 1,
      priority: 1,
      errorHandling: '기본값 표시',
    });
  }

  return sections;
}

/** Derive short key from screen ID: NOVA-MBR-PG-001-0 → pg001 */
export function screenKey(screenId) {
  const m = screenId.match(/PG-(\d+)/i);
  if (m) return 'pg' + m[1];
  return screenId.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function parseScreen(text) {
  const fm = parseFrontmatter(text);
  const screenId = fm['screen_id'] || '';

  const infoSection = getSectionContent(text, '# 화면 정보');
  const name = extractBulletValue(infoSection, '화면 한글명') ||
               extractBulletValue(infoSection, '화면 이름');
  const path = extractBulletValue(infoSection, 'User Flow 내 위치');

  const ctxSection = getSectionContent(text, '# 컨텍스트');
  const sketch = extractSketch(ctxSection);

  const sections = parseFeatures(text);

  return {
    id: screenId,
    name,
    type: 'PG',
    version: '1.0.0',
    path,
    sketch,
    sections,
    transitions: [], // preserved from hardcoded data at runtime
  };
}
