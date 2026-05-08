/**
 * Serializes ORGANISMS data back into organism/*.md format.
 * Strategy: section-level replacement to preserve context text.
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

function serializeStatesTable(states) {
  const headers = ['상태', '트리거', '컴포넌트 변화', '액션'];
  const rows = states.map(s => ({
    '상태': s.s || 'default',
    '트리거': s.trigger || '',
    '컴포넌트 변화': s.change || '',
    '액션': s.action || '-',
  }));
  return buildTable(headers, rows);
}

function serializeComponentsTable(components) {
  const headers = ['no.', '컴포넌트 ID', '컴포넌트 명', 'Montage 컴포넌트', 'variant', '이벤트', '액션', '액션 파라미터', '비고'];
  const rows = components.map(c => ({
    'no.': c.no,
    '컴포넌트 ID': c.id || '',
    '컴포넌트 명': c.name || '',
    'Montage 컴포넌트': c.montage || '',
    'variant': c.variant || '-',
    '이벤트': c.event || '-',
    '액션': c.action || '-',
    '액션 파라미터': c.param || '-',
    '비고': c.note || '-',
  }));
  return buildTable(headers, rows);
}

/**
 * Replace a section in MD text (from heading to next same-level heading).
 * Returns the updated text.
 */
function replaceSection(originalText, heading, newSectionContent) {
  const lines = originalText.split('\n');
  const level = (heading.match(/^(#+)/) || ['', ''])[1].length;
  let startIdx = -1;
  let endIdx = lines.length;

  for (let i = 0; i < lines.length; i++) {
    if (startIdx === -1 && lines[i].trimEnd() === heading.trimEnd()) {
      startIdx = i;
      continue;
    }
    if (startIdx !== -1) {
      const hm = lines[i].match(/^(#+)\s/);
      if (hm && hm[1].length <= level) {
        endIdx = i;
        break;
      }
    }
  }

  if (startIdx === -1) return originalText; // heading not found

  const before = lines.slice(0, startIdx + 1).join('\n');
  const after = lines.slice(endIdx).join('\n');
  return before + '\n\n' + newSectionContent.trim() + '\n\n' + after;
}

/**
 * Save updated organism data back to its MD file.
 * @param {string} ognId - e.g. "ogn-MBR-terms-agree"
 * @param {object} data - { section: 'states'|'components'|'both', states?, components? }
 * @param {string} baseDir - path to organism/ directory
 */
export function serializeOrganism(ognId, data, baseDir) {
  const filePath = path.join(baseDir, `${ognId}.md`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Organism file not found: ${filePath}`);
  }

  let text = fs.readFileSync(filePath, 'utf8');

  if (data.states) {
    const newTable = serializeStatesTable(data.states);
    text = replaceSection(text, '## 상태 시나리오', newTable);
  }

  if (data.components) {
    const newTable = serializeComponentsTable(data.components);
    text = replaceSection(text, '## 컴포넌트 상세', newTable);
  }

  fs.writeFileSync(filePath, text, 'utf8');
  return filePath;
}
