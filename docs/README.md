# Documentation

기획자를 위한 SDUI 화면설계서 작성 가이드 및 워크플로우 문서

---

## ✏️ 수정 가이드 (SSOT)

> 각 내용은 반드시 아래 지정된 파일 하나에서만 관리합니다. README는 목록만 제공하며 내용을 직접 보유하지 않습니다.

| 수정하고 싶은 내용 | 수정할 파일 | 예시 |
|---|---|---|
| SB 작성 규칙, ID 네이밍, 체크리스트 | `sb-writing-rules.md` | DEV_TYPE 추가, 노출 조건 작성 규칙 변경, 체크리스트 항목 추가 |
| Description 태그 포맷 | `sb-writing-rules.md` 섹션 3.7 | 새 태그 종류 추가, 태그 작성 규칙 변경 |
| 정책서 → SB 변환 매핑 규칙 | `policy-structure.md` | 정책서 특정 섹션을 어떤 SB 필드로 변환할지 규칙 변경 |
| 모듈 ID 목록 | `taxonomy/module-id-list.md` | 신규 모듈 추가, 모듈명 변경, 카테고리 재분류 |
| DEV_TYPE 목록 | `taxonomy/dev-type-list.md` | 신규 유형 추가, 유형명/설명 변경 |
| Montage 컴포넌트 정의 (group, anatomy, rules 등) | `components/components.json` | 신규 컴포넌트 추가, do/donts 수정, anatomy 항목 변경 |
| Montage variant 상세 | `components/variants.json` | variant 옵션 추가·삭제, 기본값 변경 |
| `/create-sb` 스킬 동작 방식 (생성 순서, 참조 파일, 검증 기준) | `.claude/skills/create-sb/SKILL.md` | 생성 단계 추가, 검증 체크리스트 항목 변경, 참조 파일 경로 수정 |
| 이 문서 목록 또는 사용 순서 | `docs/README.md` | 새 문서 추가, 섹션 순서 변경 |

---

## 📖 사용 순서 (기획자용)

### 1단계: ID 규칙 확인
1. `sb-writing-rules.md` 섹션 1~2에서 ID 규칙 및 DEV_TYPE 확인
2. `taxonomy/module-id-list.md`에서 모듈 ID 확인

### 2단계: 화면설계서 작성
**자동:** `/create-sb [정책서 경로]` 스킬 사용
**수동:** 아래 순서로 진행
1. `sb-writing-rules.md`의 템플릿별 가이드에 따라 작성
2. `sb-writing-rules.md` 섹션 3.7로 Description 구조화

### 3단계: Montage 컴포넌트 선택
1. `components/components.json`에서 적합한 컴포넌트 확인
2. `components/variants.json`에서 variant 결정

---

## 📚 문서 목록

### 1. [sb-writing-rules.md](./sb-writing-rules.md)
**화면설계서(SB) 작성 가이드** - 메인 작성 규칙

기획자가 Screen-SB, Section-SB, Organism-SB를 작성할 때 참고하는 핵심 문서입니다.

**포함 내용:**
- ID 네이밍 컨벤션 (Screen/Section/Organism/Molecule/Atom)
- SDUI 필수 필드 작성 방법
  - 노출 조건 (자연어 방식)
  - 노출 우선순위
  - 노출 개수 (최소/최대)
  - 이벤트/액션
  - 서버 제어 항목
  - 오류 처리 방식
- 템플릿별 작성 가이드
- 작성 체크리스트

**대상:** 기획자
**관련 스키마:** SDUI JSON Schema v1.17.0

---

### 2. [policy-structure.md](./policy-structure.md)
**정책서 → 화면설계서 변환 매핑 규칙**

정책서의 각 구성 요소를 SDUI 기반 화면설계서로 변환하는 상세 매핑 규칙입니다.

**포함 내용:**
- 정책서 섹션 → SB 필드 매핑 테이블
- 프로세스 → Screen 변환 원칙
- 예외 케이스 처리 방법

**대상:** 기획자, AI 자동화 스크립트

---

## 🎨 Montage 컴포넌트 참조

### [components/components.json](./components/components.json)
Montage 디자인 시스템의 컴포넌트 정보입니다.

**포함 내용:** group, description, anatomy, states, do/donts, rules

### [components/variants.json](./components/variants.json)
각 Montage 컴포넌트의 variant 상세 정보입니다.

컴포넌트 선택 후 variant를 결정할 때 참조합니다.

---

## 🔗 관련 문서

### docs 내
- **[module-id-list.md](./taxonomy/module-id-list.md)** - 모듈 ID 전체 목록 (카테고리별 계층 구조)
- **[dev-type-list.md](./taxonomy/dev-type-list.md)** - DEV_TYPE 전체 목록 (16개 구현 유형)
- **[SDUI-schema.html](./SDUI-schema.html)** - SDUI JSON 스키마 v1.17.0 공식 문서

---

## 🤖 자동화 스킬

### `/create-sb` 스킬
정책서 경로 하나만 주면 화면설계서를 자동 생성합니다.

```
/create-sb [정책서 경로]
```

- 모듈 ID, 유즈케이스는 정책서를 읽어 자동 파악
- Screen-SB, Section-SB, Organism-SB를 각각 분리된 파일로 생성
- 출력 경로: `storyboard/{MODULE_ID}/screen|section|organism/`

---

**버전:** 1.1
**최종 업데이트:** 2026-05-03
**담당:** ProductionAgent Team
