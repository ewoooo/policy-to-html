#!/usr/bin/env node

import { Client } from '@notionhq/client';
import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const databaseId = process.env.NOTION_DATABASE_ID;
const moduleDbId = process.env.NOTION_MODULE_DATABASE_ID;

// Notion API allows at most 100 blocks per request
const NOTION_BLOCK_LIMIT = 100;

const TEXT_PROPERTIES = ['NOVA_ID', 'NOVA ID', '화면경로', '구현유형', '모듈', '여정', '버전', '작성일', '작성자'];

function makeBlock(type, content) {
  return { object: 'block', type, [type]: { rich_text: [{ type: 'text', text: { content } }] } };
}

function extractMetadata(doc) {
  const metadata = {
    title: doc.querySelector('title')?.textContent || 'Untitled',
    properties: {}
  };

  doc.querySelectorAll('meta[name^="notion:"]').forEach(meta => {
    const key = meta.getAttribute('name').replace('notion:', '');
    metadata.properties[key] = meta.getAttribute('content');
  });

  doc.querySelectorAll('.section-block table tr').forEach(row => {
    const cells = row.querySelectorAll('td');
    if (cells.length === 2) {
      const key = cells[0].textContent.trim().replace(' (관계형)', '');
      const value = cells[1].textContent.trim();
      if (!metadata.properties[key]) {
        metadata.properties[key] = value;
      }
    }
  });

  return metadata;
}

function htmlToNotionBlocks(doc) {
  const blocks = [];

  const docTitle = doc.querySelector('.doc-title');
  if (docTitle) blocks.push(makeBlock('heading_1', docTitle.textContent));

  const docSubtitle = doc.querySelector('.doc-subtitle');
  if (docSubtitle) blocks.push(makeBlock('paragraph', docSubtitle.textContent));

  const container = doc.querySelector('.container');
  if (container) {
    container.querySelectorAll('h2').forEach(h2 => {
      blocks.push(makeBlock('heading_2', h2.textContent));

      let nextElement = h2.nextElementSibling;
      while (nextElement && !nextElement.matches('h2')) {
        if (nextElement.classList.contains('section-block')) {
          const sectionName = nextElement.querySelector('.section-name')?.textContent;
          const sectionId = nextElement.querySelector('.section-id')?.textContent;

          if (sectionName) {
            blocks.push(makeBlock('heading_3', `${sectionId || ''} ${sectionName}`.trim()));
          }

          nextElement.querySelectorAll('table tr').forEach(row => {
            const cells = row.querySelectorAll('td, th');
            if (cells.length >= 2) {
              const key = cells[0].textContent.trim();
              const value = cells[1].textContent.trim();
              blocks.push({
                object: 'block',
                type: 'paragraph',
                paragraph: {
                  rich_text: [
                    { type: 'text', text: { content: `${key}: ` }, annotations: { bold: true } },
                    { type: 'text', text: { content: value } }
                  ]
                }
              });
            }
          });

          nextElement.querySelectorAll('p').forEach(p => {
            blocks.push(makeBlock('paragraph', p.textContent));
          });
        }
        nextElement = nextElement.nextElementSibling;
      }
    });
  }

  return blocks;
}

function buildNotionProperties(metadata) {
  const properties = {
    'Name': {
      title: [{ text: { content: metadata.properties['화면명'] || metadata.title } }]
    }
  };

  TEXT_PROPERTIES.forEach(prop => {
    const value = metadata.properties[prop];
    if (value) {
      properties[prop] = { rich_text: [{ text: { content: value } }] };
    }
  });

  return properties;
}

async function findModulePageId(moduleName) {
  if (!moduleDbId) {
    console.warn('⚠️  NOTION_MODULE_DATABASE_ID가 설정되지 않아 모듈목록 관계를 설정할 수 없습니다.');
    return null;
  }
  try {
    const response = await notion.databases.query({
      database_id: moduleDbId,
      filter: { property: 'Name', title: { equals: moduleName } }
    });
    if (response.results.length > 0) return response.results[0].id;
    console.warn(`⚠️  모듈 "${moduleName}"을 찾을 수 없습니다.`);
    return null;
  } catch (error) {
    console.error('모듈 검색 중 오류:', error.message);
    return null;
  }
}

async function uploadToNotion(htmlFilePath) {
  console.log(`📄 HTML 파일 읽기: ${htmlFilePath}`);
  const doc = new JSDOM(readFileSync(htmlFilePath, 'utf-8')).window.document;

  const metadata = extractMetadata(doc);
  console.log('📊 추출된 메타데이터:', metadata.properties);

  const properties = buildNotionProperties(metadata);

  if (metadata.properties['모듈목록']) {
    const moduleId = await findModulePageId(metadata.properties['모듈목록']);
    if (moduleId) {
      properties['모듈목록'] = { relation: [{ id: moduleId }] };
      console.log(`✅ 모듈목록 관계 설정: ${metadata.properties['모듈목록']} (${moduleId})`);
    }
  }

  const blocks = htmlToNotionBlocks(doc);
  console.log('🚀 Notion에 페이지 생성 중...');

  try {
    const response = await notion.pages.create({
      parent: { database_id: databaseId },
      properties,
      children: blocks.slice(0, NOTION_BLOCK_LIMIT)
    });

    console.log('✅ 페이지 생성 완료!');
    console.log(`🔗 URL: https://notion.so/${response.id.replaceAll('-', '')}`);

    if (blocks.length > NOTION_BLOCK_LIMIT) {
      console.log(`📝 추가 블록 ${blocks.length - NOTION_BLOCK_LIMIT}개 추가 중...`);
      for (let i = NOTION_BLOCK_LIMIT; i < blocks.length; i += NOTION_BLOCK_LIMIT) {
        await notion.blocks.children.append({
          block_id: response.id,
          children: blocks.slice(i, i + NOTION_BLOCK_LIMIT)
        });
      }
      console.log('✅ 모든 블록 추가 완료!');
    }

    return response;
  } catch (error) {
    console.error('❌ 페이지 생성 실패:', error.message);
    if (error.body) {
      console.error('상세 오류:', JSON.stringify(error.body, null, 2));
    }
    throw error;
  }
}

const htmlFile = process.argv[2];

if (!htmlFile) {
  console.error('사용법: node upload-to-notion.js <HTML_FILE_PATH>');
  console.error('예시: node upload-to-notion.js 화면설계서/screen/NOVA-MBR-PG-002-0.html');
  process.exit(1);
}

if (!databaseId) {
  console.error('❌ NOTION_DATABASE_ID가 설정되지 않았습니다.');
  console.error('💡 .env 파일을 생성하고 NOTION_DATABASE_ID를 설정하세요.');
  process.exit(1);
}

uploadToNotion(htmlFile)
  .then(() => { console.log('🎉 업로드 완료!'); process.exit(0); })
  .catch(error => { console.error('💥 업로드 실패:', error); process.exit(1); });
