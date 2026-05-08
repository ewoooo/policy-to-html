/**
 * Parses organism/*.md files into ORGANISMS-compatible JSON.
 * MD format: frontmatter → 오가니즘 정보 table → 상태 시나리오 table → 컴포넌트 상세 table
 */

function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const fm = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^"(.*)"$/, '$1');
    fm[key] = val;
  }
  return fm;
}

function getSectionContent(text, heading) {
  const lines = text.split('\n');
  const level = (heading.match(/^(#+)/) || ['', ''])[1].length;
  let inSection = false;
  const result = [];
  for (const line of lines) {
    if (!inSection) {
      if (line.trim().startsWith(heading.trim())) { inSection = true; }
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

  const headerLine = tableLines[0];
  const headers = headerLine.split('|').slice(1, -1).map(h => h.trim());
  const dataLines = tableLines.slice(2);

  return dataLines.map(line => {
    // Temporarily replace escaped pipes to avoid splitting on them
    const escaped = line.replace(/\\\|/g, '\x00P\x00');
    const cells = escaped.split('|').slice(1, -1).map(c =>
      c.trim().replace(/\x00P\x00/g, '|')
    );
    const row = {};
    headers.forEach((h, i) => { row[h] = cells[i] !== undefined ? cells[i] : ''; });
    return row;
  });
}

function parseCases(cellText) {
  if (!cellText) return [];
  // Split on <br> (HTML) or actual newlines
  const lines = cellText.replace(/<br\s*\/?>/gi, '\n').split('\n');
  const cases = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('[영역명]') || line.startsWith('[자동:')) continue;

    // [고지:필수|POL-...] text or [고지:사용성|POL-...] text
    const noticeMatch = line.match(/\[고지:(필수|사용성)\|?(POL-[A-Z0-9\-]+)\][\s]*(.*)/);
    if (noticeMatch) {
      cases.push({
        type: noticeMatch[1] === '필수' ? 'notice-req' : 'notice-ux',
        text: noticeMatch[3].trim() || noticeMatch[2],
        polId: noticeMatch[2]
      });
      continue;
    }
    // [액션:...] rest
    const actionMatch = line.match(/\[액션:([^\]]+)\]/);
    if (actionMatch) {
      cases.push({ type: 'action', text: actionMatch[1].trim() });
      continue;
    }
    // [상태:...] rest
    const stateMatch = line.match(/\[상태:([^\]]+)\]/);
    if (stateMatch) {
      cases.push({ type: 'state', text: stateMatch[1].trim() });
      continue;
    }
    // [조건:...] rest
    const condMatch = line.match(/\[조건:([^\]]+)\]/);
    if (condMatch) {
      cases.push({ type: 'condition', text: condMatch[1].trim() });
      continue;
    }
  }
  return cases;
}

function normalizeNote(raw) {
  // [정책:POL-MBR-TERM-001-08] 전체 동의 범위  →  POL-MBR-TERM-001-08 전체 동의 범위
  if (!raw || raw === '-') return raw || '-';
  return raw
    .replace(/\[정책:/g, '')
    .replace(/\]/g, '')
    .trim();
}

export function parseOrganism(text) {
  const fm = parseFrontmatter(text);
  const ognId = fm['컴포넌트 ID'] || '';

  // 오가니즘 정보 (single-row table)
  const infoSection = getSectionContent(text, '## 오가니즘 정보');
  const infoRows = parseMarkdownTable(infoSection);
  const infoRow = infoRows[0] || {};
  const condition = infoRow['노출 조건'] || '항상';
  const layout = infoRow['영역 레이아웃'] || 'vertical';
  const casesRaw = infoRow['노출 케이스'] || '';
  const cases = parseCases(casesRaw);

  // 상태 시나리오
  const statesSection = getSectionContent(text, '## 상태 시나리오');
  const stateRows = parseMarkdownTable(statesSection);
  const stateColorMap = { default: 's-default', loading: 's-loading', error: 's-error', blocked: 's-blocked' };
  const states = stateRows.map(r => {
    const s = (r['상태'] || 'default').trim();
    return {
      s,
      cls: stateColorMap[s] || ('s-' + s),
      trigger: r['트리거'] || '',
      change: r['컴포넌트 변화'] || '',
      action: r['액션'] || '-',
    };
  });

  // 컴포넌트 상세
  const compSection = getSectionContent(text, '## 컴포넌트 상세');
  const compRows = parseMarkdownTable(compSection);
  const components = compRows.map(r => ({
    no: parseInt(r['no.']) || 0,
    id: r['컴포넌트 ID'] || '',
    name: r['컴포넌트 명'] || '',
    montage: r['Montage 컴포넌트'] || '',
    variant: r['variant'] || '-',
    event: r['이벤트'] || '-',
    action: r['액션'] || '-',
    param: r['액션 파라미터'] || '-',
    note: normalizeNote(r['비고'] || '-'),
  }));

  return {
    name: fm['컴포넌트 명'] || '',
    desc: fm['컴포넌트 설명'] || '',
    policy: fm['관련 정책서'] || '-',
    related: fm['연관 설계서'] || '',
    version: fm['현재 버전'] || '1.0.0',
    condition,
    layout,
    cases,
    states,
    components,
  };
}
