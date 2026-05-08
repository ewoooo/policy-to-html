# Notion 자동 업로드 스크립트

HTML 화면설계서를 Notion 데이터베이스에 자동으로 업로드하고 속성을 설정하는 스크립트입니다.

## 🚀 설정 방법

### 1. 필수 패키지 설치

```bash
cd /Users/plusx/ProductionAgent
npm install
```

### 2. Notion Integration 생성

1. https://www.notion.so/my-integrations 접속
2. **"New integration"** 클릭
3. 이름 입력 (예: "화면설계서 업로더")
4. **"Submit"** 클릭
5. **"Internal Integration Token"** 복사 (secret_xxxx... 형태)

### 3. Notion 데이터베이스에 Integration 연결

1. Notion에서 화면설계서 데이터베이스 페이지 열기
2. 우측 상단 **"..."** 클릭
3. **"Connections"** 선택
4. 2단계에서 만든 integration 선택 (체크)

### 4. 데이터베이스 ID 확인

1. Notion 데이터베이스 페이지 URL 복사
   ```
   https://www.notion.so/workspace/329d76487424801eb78de3da9b0f8271?v=...
   ```
2. URL에서 `329d76487424801eb78de3da9b0f8271` 부분이 **데이터베이스 ID**
3. 하이픈 추가해서 정리:
   ```
   329d7648-7424-8012-b78d-e3da9b0f8271
   ```

### 5. .env 파일 생성

```bash
cp .env.example .env
```

`.env` 파일 수정:
```bash
NOTION_API_KEY=secret_xxxxxxxxxxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_ID=329d7648-7424-8012-b78d-e3da9b0f8271

# (선택) 모듈목록 관계형 속성을 사용하려면 모듈 데이터베이스 ID도 추가
NOTION_MODULE_DATABASE_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

## 📝 사용 방법

### 단일 파일 업로드

```bash
npm run upload 화면설계서/screen/NOVA-MBR-PG-002-0.html
```

또는:

```bash
node scripts/upload-to-notion.js 화면설계서/screen/NOVA-MBR-PG-002-0.html
```

### 성공 예시

```
📄 HTML 파일 읽기: 화면설계서/screen/NOVA-MBR-PG-002-0.html
📊 추출된 메타데이터: {
  모듈목록: 'MBR',
  NOVA_ID: 'NOVA-MBR-PG-002-0',
  화면명: '약관 동의',
  ...
}
✅ 모듈목록 관계 설정: MBR (xxxxx-xxxx-xxxx)
🚀 Notion에 페이지 생성 중...
✅ 페이지 생성 완료!
🔗 URL: https://notion.so/xxxxxxxxxxxxx
🎉 업로드 완료!
```

## 🔧 스크립트 동작 방식

1. **HTML 파싱**: HTML 파일에서 메타데이터와 컨텐츠 추출
2. **메타데이터 변환**: Notion 속성 형식으로 변환
3. **관계형 속성 처리**: "모듈목록"에 자동으로 MBR 연결
4. **컨텐츠 변환**: HTML을 Notion 블록(heading, paragraph 등)으로 변환
5. **페이지 생성**: Notion API로 데이터베이스에 페이지 생성

## 📋 자동 설정되는 속성

- **Name** (제목): 화면명 (예: "약관 동의")
- **모듈목록** (관계형): MBR 자동 연결 ✅
- **NOVA ID**: NOVA-MBR-PG-002-0
- **화면경로**: screen/MBR/join/terms
- **구현유형**: Page
- **모듈**: MBR (회원)
- **여정**: 회원 가입
- **버전**: 0.1
- **작성일**: 2026-04-28
- **작성자**: kyeom

## ⚠️ 주의사항

1. **모듈목록 관계형 속성**
   - 모듈 데이터베이스에 "MBR"이라는 이름의 페이지가 미리 존재해야 합니다
   - `NOTION_MODULE_DATABASE_ID` 환경변수 설정 필요
   - 없으면 관계형 속성은 비어있고 다른 속성들만 설정됩니다

2. **데이터베이스 속성 일치**
   - Notion 데이터베이스에 "NOVA ID", "화면경로" 등의 속성이 미리 만들어져 있어야 합니다
   - 속성 이름이 정확히 일치해야 합니다 (대소문자 구분)

3. **API Rate Limit**
   - Notion API는 초당 3회 제한이 있습니다
   - 대량 업로드시 스크립트 수정 필요

## 🔍 트러블슈팅

### "property not found" 오류
- Notion 데이터베이스에 해당 속성이 없음
- 데이터베이스 설정에서 속성 추가 필요

### "관계를 설정할 수 없습니다" 경고
- `NOTION_MODULE_DATABASE_ID` 미설정
- 또는 모듈 데이터베이스에 해당 모듈 페이지 없음

### "unauthorized" 오류
- Integration이 데이터베이스에 연결되지 않음
- Notion 페이지에서 "Connections" 재확인

## 📚 추가 개발

일괄 업로드 스크립트가 필요하면:

```bash
# 모든 screen/*.html 파일 업로드
for file in 화면설계서/screen/*.html; do
  node scripts/upload-to-notion.js "$file"
  sleep 1  # API rate limit 방지
done
```
