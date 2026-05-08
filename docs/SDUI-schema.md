# SDUI JSON Schema Specification

## 1. 개요

### 1.1 목적

본 문서는 SKT MNO 서비스(T월드, T멤버십, T다이렉트샵)에서 사용하는 SDUI(Server-Driven UI) JSON 스키마의 공식 정의서입니다.

### 1.2 적용 범위

- SDUI Engine (@skt/sdui-renderer)
- Design Studio (@skt/design-studio)
- Figma Plugin (@skt/figma-plugin)
- API (Backend)

### 1.3 버전 히스토리

| 버전 | 날짜 | 변경 내용 |
|--------|------------|-------|
| 1.0.0 | 2025-12-12 | 최초 작성 |
| 1.1.0 | 2025-12-12 | 디자인 토큰 기반 레이아웃 , className/layout 필드 추가 , 반응형 지원 |
| 1.2.0 | 2025-12-12 | spacing 토큰을 @skt/design-tokens 의 숫자 스케일로 변경 |
| 1.3.0 | 2025-12-31 | layout 속성 제거 , design-tokens 스케일 값 변경 , 버전 형식 통일 등 |
| 1.4.0 | 2026-01-05 | binding 필드 제거 , props 에 바인딩 통합 (PropValue 타입 도입 ) |
| 1.5.0 | 2026-01-07 | events 필드 확장 ( 커스텀 이벤트 지원 ) |
| 1.6.0 | 2026-01-14 | minRendererVersion 필드 추가 (Renderer 호환성 선언 방식 변경 ) |
| 1.7.0 | 2026-01-14 | minComponentsVersion 필드 추가 ( 컴포넌트 라이브러리 버전 호환성 ) |
| 1.8.0 | 2026-01-15 | CustomArea 컴포넌트 추가 ( 외부 React 컴포넌트 주입 기능 ) |
| 1.9.0 | 2026-01-15 | display 필드 추가 ( 조건부 렌더링 기능 ) |
| 1.10.0 | 2026-01-21 | 데이터 바인딩 개선 : default 있을 때 모든 필드 유효성 검증 , 템플릿 문자열 직접 지원 , 문서 간소화 (~160 줄 중복 제거 ) |
| 1.11.0 | 2026-01-28 | style 필드 추가 : 공통 스타일 속성 (visible, width, margin, padding, opacity 등 ) 분리 |
| 1.11.1 | 2026-02-05 | 데이터 바인딩 관련 오해 여지 있는 내용 제거 |
| 1.12.0 | 2026-02-05 | setResponse 액션 추가 , event.* 예약어 정의 (§ 6.5) |
| 1.12.1 | 2026-02-05 | event.* 예약어 문서 보강 : 모든 DOM Event 속성 접근 가능 명시 , 주요 사용 예시 확장 |
| 1.13.0 | 2026-02-09 | layout 필드 삭제 , style 을 backgroundColor/opacity 만으로 축소 , toast/openModal/closeModal 액션 제거 , log/custom 액션 추가 |
| 1.14.0 | 2026-02-13 | 액션 내 데이터 바인딩 전면 적용 : navigate(url, params), apiCall(endpoint, body, headers), track(properties), log(message) 에 {{...}} 치환 지원 (§ 8.9) |
| 1.15.0 | 2026-02-25 | 공식 문서 - 코드 동기화 : metadata/props optional, endpoint/onError 통일 , theme 객체 구조화 , SDUIValidation/SDUIErrorHandling 코드 일치 |
| 1.16.0 | 2026-03-09 | Section 컴포넌트 중첩 규칙 추가 (§ 5.11): Section→Section 재귀적 중첩 허용 , § 12 Layout 목록에 Stack/Section/Group 추가 |
| 1.17.0 | 2026-03-14 | style.backgroundColor → style.background 키 변경 : CSS background shorthand 지원 ( 색상 , 그라디언트 , 이미지 단일 문자열 표현 ) |

### 1.4 참고

- 본 문서에 포함된 샘플 코드는 최신 컴포넌트, 디자인 토큰 등의 규격과 일치하지 않을 수 있습니다. 따라서 해당 내용은 참고만 하시고, 실제 규격은 별도 문서나 코드를 통해 확인하시기 바랍니다.

## 2. 스키마 구조 개요

### 2.1 전체 구조도

```typescript
SDUISchema
├── version (필수)
├── minRendererVersion (선택, 기본값: "1.0.0")
├── minComponentsVersion (선택, 기본값: "1.0.0")
├── metadata
│   ├── id
│   ├── title (필수)
│   ├── description
│   ├── author
│   ├── createdAt
│   └── updatedAt
├── theme ─── SDUITheme { mode?, primaryColor?, fontFamily? }
├── data
└── children (필수)
└── SDUINode[]
├── type (필수)
├── id (필수)
├── componentVersion
├── props ─── PropValue (정적값 또는 바인딩 객체)
├── className (Tailwind CSS)
├── style ─── 공통 스타일 속성 (background, opacity 등)
├── display ─── 조건부 렌더링 제어
├── events ─── 표준 이벤트 + 커스텀 이벤트 (onBuyClick 등)
├── validation
├── errorHandling
└── children
```

### 2.2 스키마 버전 및 Renderer 호환성

현재 스키마 버전: 1.0.0
스키마 버전은 Semantic Versioning을 따릅니다:
- Major: 하위 호환성이 없는 변경
- Minor: 하위 호환성을 유지하는 기능 추가
- Patch: 하위 호환성을 유지하는 버그 수정

#### 2.2.1 Renderer 호환성 선언

SDUI 스키마는 자신을 렌더링하기 위해 필요한 최소 sdui-renderer 버전을 minRendererVersion 필드로 명시합니다.

```json
{
"version": "1.5.0",
"minRendererVersion": "1.2.0",
"metadata": { ... },
"children": [ ... ]
}
```

| version | string | ✅ | - | 스키마 자체 버전 ( 문서화 및 추적용 ) |
| ------------------ | ------ | --- | ------- | ---------------------------------------- |
| minRendererVersion | string | - | "1.0.0" | 이 스키마를 렌더링하기 위한 최소 renderer 버전 |

호환성 검사 원리:
- sdui-renderer는 자신의 버전(VERSION_CONFIG.renderer)을 알고 있음
- 스키마 로드 시 minRendererVersion과 renderer 버전을 비교
- renderer 버전이 minRendererVersion보다 낮으면 에러 발생

```json
Renderer Version  vs  minRendererVersion
1.3.0       >=       1.2.0           → ✅ 호환 (렌더링 진행)
1.1.0       <        1.2.0           → ❌ 비호환 (에러 + 업그레이드 권고)
```

설계 근거:
스키마는 새로운 기능이나 문법을 사용할 때마다 minRendererVersion을 올립니다. 이미 배포된 renderer는 미래의 스키마 버전을 예측할 수 없으므로, 스키마가 "나를 렌더링하려면 최소 X 버전의 renderer가 필요해"라고 선언하는 방식이 합리적입니다.

### 2.3 디자인 토큰 아키텍처

SDUI Engine은 디자인 토큰 기반 스타일링을 사용합니다. 픽셀 값 대신 토큰 이름을 사용하여 일관된 디자인 시스템을 유지합니다.

#### 2.3.1 토큰 번들링 구조

```
SDUI Engine Core (npm 패키지)
├── @skt/components        # UI 컴포넌트 라이브러리
└── @skt/design-tokens     # 디자인 토큰 (spacing, colors, typography)
```

- 디자인 토큰은 Component Library와 함께 번들링되어 배포됩니다
- SDUI Engine은 토큰 이름을 실제 CSS 값으로 해석합니다

#### 2.3.2 Spacing 토큰 스케일

@skt/design-tokens의 spacing은 4px 그리드 기반 숫자 스케일을 사용합니다.

| 0 | 0 | 간격 없음 |
| --- | ---- | -------------- |
| 1 | 4px | 아이콘 내부 간격 |
| 2 | 8px | 컴포넌트 내부 패딩 |
| 3 | 12px | 작은 간격 |
| 4 | 16px | 기본 간격 |
| 5 | 20px | 중간 간격 |
| 6 | 24px | 섹션 간 간격 |
| 7 | 28px | 큰 간격 |
| 8 | 32px | 페이지 패딩 |
| 9 | 36px | 대형 간격 |
| 10 | 40px | 큰 섹션 간격 |
| 11 | 44px | 대형 섹션 구분 |
| 12 | 48px | 초대형 간격 |
| 13 | 52px | 최대 간격 |

허용 스케일: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13

#### 2.3.3 토큰 사용 원칙

```json
// ❌ 금지: 임의의 픽셀 값
{
"className": "gap-[15px] p-[22px]"
}
// ✅ 권장: 토큰 스케일에 매핑된 Tailwind 클래스 사용
{
"className": "gap-4 p-6"
}
```

- 모든 spacing, padding, gap 값은 **토큰 스케일(숫자)**로 지정
- 토큰에 정의되지 않은 임의 값 사용 금지
- SDUI Engine이 spacing[4] → '16px'로 변환

## 3. 페이지 스키마 (SDUISchema)

### 3.1 전체 예시

```json
{
"version": "1.0.0",
"metadata": {
"id": "troaming-pricing-list",
"title": "T로밍 요금제",
"author": "digitalDigm",
"updatedAt": "2025-12-12T10:00:00Z"
},
"theme": { "mode": "light" },
"data": {
"plans": [],
"selectedRegion": "전체"
},
"children": [
{
"type": "HeroSection",
"id": "hero-1",
"componentVersion": "1.0.0",
"props": {
"title": "해외에서도 T로밍",
"subtitle": "전 세계 어디서나 편리하게"
}
}
]
}
```

### 3.2 필드 정의

| version | string | ✅ | - | SDUI 스키마 버전 (Semantic Versioning) |
| -------------------- | ------------ | --- | ------- | -------------------------------------------------- |
| minRendererVersion | string | - | "1.0.0" | 이 스키마를 렌더링하기 위한 최소 renderer 버전 |
| minComponentsVersion | string | - | "1.0.0" | 이 스키마를 렌더링하기 위한 최소 컴포넌트 버전 |
| metadata | SDUIMetadata | - | - | 페이지 메타 정보 |
| theme | SDUITheme | - | - | 테마 설정 ( { mode?, primaryColor?, fontFamily? } ) |
| data | object | - | - | 페이지 초기 데이터 |
| children | SDUINode[] | ✅ | - | 컴포넌트 노드 배열 |

## 4. 메타데이터 (SDUIMetadata)

### 4.1 필드 정의

| id | string | - | 페이지 고유 식별자 |
| ----------- | ------ | --- | ------------------------- |
| title | string | ✅ | 페이지 제목 |
| description | string | - | 페이지 설명 |
| author | string | - | 작성자 |
| createdAt | string | - | 생성일 (ISO 8601 형식 ) |
| updatedAt | string | - | 최종 수정일 (ISO 8601 형식 ) |

### 4.2 예시

```json
{
"metadata": {
"id": "troaming-pricing-list",
"title": "T로밍 요금제",
"author": "digitalDigm",
"updatedAt": "2025-12-12T10:00:00Z"
}
}
```

## 5. 컴포넌트 노드 (SDUINode)

### 5.1 필드 정의

| type | string | ✅ | - | 컴포넌트 타입명 (Registry 매핑용 ) |
| ---------------- | ------------------------- | --- | -------- | --------------------------------- |
| id | string | ✅ | - | 컴포넌트 인스턴스 고유 ID |
| componentVersion | string | - | "latest" | 컴포넌트 버전 |
| props | Record<string, PropValue> | - | - | 컴포넌트 속성 ( 정적값 또는 바인딩 ) |
| className | string | - | - | Tailwind CSS 클래스 ( 세밀한 스타일링 ) |
| style | SDUIStyleProps | - | - | 공통 스타일 속성 (§ 5.3 참조 ) |
| display | SDUIDisplay | - | - | 조건부 렌더링 제어 |
| events | SDUIEvents | - | - | 이벤트 핸들러 ( 표준 + 커스텀 이벤트 ) |
| validation | array | - | - | 유효성 검사 규칙 |
| errorHandling | object | - | - | 에러 처리 설정 |
| children | SDUINode[] | - | - | 자식 컴포넌트 (§ 5.9 중첩 규칙 참조 ) |

### 5.2 className 필드

컴포넌트에 추가적인 Tailwind CSS 클래스를 적용할 때 사용합니다.

```json
{
"type": "Card",
"id": "card-1",
"className": "shadow-lg hover:shadow-xl transition-shadow",
"props": {
"title": "상품 카드"
}
}
```

사용 지침:
- 디자인 토큰으로 표현하기 어려운 세밀한 스타일에만 사용
- 컴포넌트 기본 스타일과 충돌하지 않도록 주의

### 5.3 style 필드 (공통 스타일 속성)

컴포넌트에 inline CSS로 적용되는 공통 스타일 속성을 정의합니다. style 필드의 속성들은 SDUI Renderer가 wrapper div의 style에 적용합니다.
> v1.13.0 변경: style은 backgroundColor와 opacity만 포함합니다. 기타 스타일 속성(margin, padding, width, borderRadius, shadow 등)은 className(Tailwind CSS)으로 관리합니다.
> v1.17.0 변경: backgroundColor → background로 키 변경. CSS background shorthand를 통해 색상, 그라디언트, 이미지를 단일 문자열로 표현합니다.

#### 5.3.1 필드 정의

| background | string | - | - | 배경 (CSS background shorthand: 색상 , 그라디언트 , 이미지 모두 가능 ) |
| ---------- | ------ | --- | --- | -------------------------------------------------------------- |
| opacity | number | - | - | 불투명도 (0-1) |

#### 5.3.2 예시

```json
{
"type": "Card",
"id": "product-card",
"style": {
"background": "#FFFFFF",
"opacity": 0.9
},
"className": "my-4 p-6 rounded-lg shadow-md w-full",
"props": {
"title": "상품 카드"
}
}
```

#### 5.3.3 props vs style vs className 분리 원칙

| 컴포넌트 기능 속성 | props | variant , size , disabled , label , sectionType , background |
| ----------------- | --------- | ------------------------------------------------------------------------------------------- |
| inline CSS 스타일 | style | background , opacity |
| Tailwind CSS 스타일 | className | my-4 , p-6 , rounded-8 , shadow-theme-md , border border-solid border-line-01 , w-full |
| 조건부 표시 | display | when |

### 5.4 props 필드와 데이터 바인딩

props의 각 속성은 정적 값, 템플릿 문자열 ({{...}}), 또는 바인딩 객체 ({ bind, default })로 지정할 수 있습니다.

```typescript
type PropValue<T> =
  | T                                // 정적 값
  | string                           // 템플릿 문자열 ({{...}} 포함 시)
  | { bind: string; default?: T };   // 바인딩 객체 (폴백 지원)
```

```json
{
  "type": "Button",
  "props": {
    "variant": "primary",             // 정적 값
    "text": "{{button.label}}",       // 템플릿 문자열
    "disabled": {
      // 바인딩 객체 (폴백 포함)
      "bind": "{{cart.isEmpty}}",
      "default": false
    }
  }
}
```

> 상세 설명: § 6. 데이터 바인딩 참조

### 5.5 전체 예시

```json
{
"type": "Button",
"id": "btn-purchase-001",
"componentVersion": "1.0.0",
"className": "shadow-md",
"props": {
"variant": "primary",
"size": "md",
"text": {
"bind": "{{product.name}} 구매하기",
"default": "구매하기"
}
},
"events": {
"onClick": [
{ "action": "navigate", "url": "/purchase/{{product.id}}" },
{ "action": "track", "event": "purchase_clicked" }
]
},
"validation": [{ "required": true, "errorMessage": "필수 선택입니다" }],
"errorHandling": {
"fallback": {
"type": "Text",
"id": "err-fallback",
"props": { "text": "오류가 발생했습니다." }
},
"reportError": true
},
"children": []
}
```

### 5.6 자식 배치 예시

```json
{
"type": "Card",
"id": "product-card",
"className": "flex flex-col gap-4 p-6",
"children": [
{
"type": "Image",
"id": "product-img",
"props": { "src": "/images/product.jpg", "alt": "상품 이미지" }
},
{
"type": "Container",
"id": "info-container",
"className": "flex flex-row gap-2 justify-between",
"children": [
{
"type": "Text",
"id": "price",
"props": {
"text": {
"bind": "{{product.price}}",
"default": "₩0"
}
}
},
{
"type": "Badge",
"id": "badge",
"props": {
"text": {
"bind": "{{product.badge}}",
"default": "NEW"
}
}
}
]
},
{
"type": "Button",
"id": "buy-btn",
"className": "w-full",
"props": {
"text": {
"bind": "{{product.name}} 구매하기",
"default": "구매하기"
},
"variant": "primary"
}
}
]
}
```

### 5.7 componentVersion 필드

| 고정 버전 | "1.2.0" | 특정 버전 고정 (QA 완료 버전 ) |
| ------- | -------- | ---------------------------- |
| 범위 버전 | "^1.2.0" | 마이너 자동 업데이트 |
| 최신 버전 | "latest" | 항상 최신 ( 개발 / 테스트용 ) |

### 5.8 버전 지정자 해석 규칙

컴포넌트 버전 지정자는 Semantic Versioning 범위 문법을 지원합니다.

| 1.2.3 | 정확히 해당 버전 | 1.2.3 → 1.2.3 |
| ------- | ---------------------- | ------------------------------- |
| ^1.2.3 | 마이너 호환 (1.x.x 범위 ) | ^1.2.3 → 1.2.3 ~ 1.9.9 중 최신 |
| ~1.2.3 | 패치 호환 (1.2.x 범위 ) | ~1.2.3 → 1.2.3 ~ 1.2.9 중 최신 |
| 1.2.x | 패치 와일드카드 | 1.2.x → 1.2.0 ~ 1.2.9 중 최신 |
| 1.x | 마이너 와일드카드 | 1.x → 1.0.0 ~ 1.9.9 중 최신 |
| latest | 항상 최신 버전 | latest → 등록된 최신 버전 |
| >=1.2.3 | 이상 범위 | >=1.2.3 → 1.2.3 이상 중 최신 |
| <2.0.0 | 미만 범위 | <2.0.0 → 2.0.0 미만 중 최신 |

버전 해석 우선순위:
1. 정확한 버전이 있으면 해당 버전 사용
2. 범위 지정자는 해당 범위 내 최신 버전으로 해석
3. 버전 미지정 시 latest로 처리 (기본값)
버전 호환성 검사:

| 일치 | 정상 렌더링 |
| --------- | --------------------------------- |
| Minor 차이 | 경고 로그 + 렌더링 진행 |
| Major 차이 | 에러 (COMPONENT_201) + 차단 |
| 미존재 | 에러 (COMPONENT_200) + Fallback UI |

### 5.9 컴포넌트 중첩 규칙

일반적으로 Layout 컴포넌트(Container, Section 등)는 다른 Layout 컴포넌트를 children으로 포함할 수 없습니다. 단, Section 컴포넌트는 예외적으로 children에 다른 Section을 포함할 수 있습니다 (재귀적 중첩 허용).

## 6. 데이터 바인딩 (Binding)

### 6.1 바인딩 문법

데이터 바인딩은 {{expression}} 형식의 Mustache 스타일 문법을 사용합니다. 바인딩은 props 내에서 직접 정의합니다.

### 6.2 바인딩 표현 방식

props의 각 속성은 정적 값, 템플릿 문자열, 또는 바인딩 객체로 지정할 수 있습니다.

```typescript
type PropValue<T> =
| T // 정적 값
| string // 템플릿 문자열 ({{...}} 포함 시)
| {
bind: string; // 바인딩 표현식
default?: T; // 폴백 값 (선택)
};
```

| 정적 값 | "text": " 구매하기 " | - | 고정 값 표시 |
| --------- | --------------------------------------------------- | --- | ------------------------------------ |
| 템플릿 문자열 | "text": "{{ product.name }}" | ❌ | 최대한 바인딩 ( 없으면 빈 문자열 ) |
| 바인딩 객체 | { "bind": "{{ product.name }}", "default": " 상품 " } | ✅ | 모든 필드 유효해야 바인딩 , 아니면 default |

#### 단순 바인딩

```json
{
"type": "Button",
"props": {
"text": "{{button.label}}" // 템플릿 문자열
}
}
```

#### 폴백이 필요한 경우

```json
{
"type": "ProductCard",
"props": {
"title": {
"bind": "{{product.name}}",
"default": "상품명"
}
}
}
```

#### 복합 템플릿 (여러 {{...}} 조합)

```json
// default 있음: 모든 필드 유효해야 바인딩
{
"text": {
"bind": "{{user.name}}님, 포인트: {{user.point}}P",
"default": "로그인 필요"
}
}
// user = { name: "홍길동", point: 0 } → "홍길동님, 포인트: 0P" (0은 유효)
// user = { name: "홍길동" } → "로그인 필요" (point 없음)
// default 없음: 최대한 바인딩
{
"text": "{{user.name}}님, 포인트: {{user.point}}P"
}
// user = { name: "홍길동" } → "홍길동님, 포인트: P"
유효성 판단: undefined, null만 무효. 0, "", false는 유효한 값.
```

### 6.3 바인딩 유형

현재 지원되는 바인딩:

| 단순 바인딩 | {{username}} | 데이터 경로 접근 | " 홍길동 " |
| -------- | --------------------- | ------------- | ------- |
| 배열 객체 | {{products}} | 배열 참조 전달 | |
| 배열 접근 | {{products[0].name}} | 배열 인덱스 | " 상품 A" |
| 중첩 객체 | {{user.address.city}} | 깊은 경로 접근 | " 서울 " |

향후 지원 예정 (v2.0):
현재 버전에서는 지원하지 않습니다.

| 표현식 | {{user.point + 100}} | 산술 연산 |
| ------- | -------------------------------------------- | -------- |
| 조건부 | {{user.grade === 'VIP' ? ' 특별혜택 ' : ' 일반 '}} | 삼항 연산자 |
| Nullish | {{user.nickname ?? user.name }} | null 병합 |
| 필터 | {{product.price | currency}} | 파이프 필터 |

### 6.4 데이터 컨텍스트

데이터는 출처에 따라 2가지로 구분됩니다.

| 전역 데이터 | SDUIRenderer 의 data props 로 외부 ( 앱 ) 에서 주입 | {{ user.name }} , {{api.products}} |
| -------- | ------------------------------------------------- | ----------------------------------- |
| 로컬 데이터 | 스키마 data 필드에 정의 + 내부에서 생성 / 변경 | {{selectedTab}} , {{showDetails}} |

#### 전역 데이터

앱에서 SDUIRenderer에 props로 주입하는 데이터입니다.

```typescript
// 앱 레이어에서 주입
<SDUIRenderer
id="home"
data={{
user: { name: "홍길동", grade: "VIP" },
api: { products: [...] },
config: { theme: "light" }
}}
/>
```

#### 로컬 데이터

스키마의 data 필드에 정의되거나, 내부 이벤트의 결과로 생성/변경되는 데이터입니다.

```json
{
"data": {
"selectedTab": 0,
"showDetails": false
},
"children": [
{
"type": "Button",
"props": { "text": "상세 보기" },
"events": {
"onClick": [
{ "action": "setState", "key": "showDetails", "value": true }
]
}
}
]
}
```

#### 네이밍 컨벤션 (권장)

아래 접두사는 권장 사항이며, 강제는 아닙니다.

| user.* | 사용자 정보 ( 전역 ) | {{ user.name }} |
| -------- | --------------------- | --------------------- |
| api.* | API 응답 데이터 ( 전역 ) | {{api.products}} |
| config.* | 앱 설정 ( 전역 ) | {{config.apiBaseUrl}} |

### 6.5 예약어 (Reserved Keywords)

event 접두어는 런타임 이벤트 컨텍스트 전용 예약어로, 데이터 키로 사용할 수 없습니다.

#### 6.5.1 event.* 예약어

event.*는 이벤트 핸들러 내에서 JavaScript 표준 DOM Event 객체의 모든 속성에 접근할 수 있는 특수 컨텍스트입니다. 데이터 컨텍스트(스키마 data 또는 SDUIRenderer data props)에서 찾을 수 없으며, 이벤트가 발생할 때 런타임에 주입됩니다.
주요 사용 예시:

| {{event.target.value}} | 입력 필드의 현재 값 | onChange 이벤트 핸들러 |
| ------------------------ | -------------------------- | --------------------- |
| {{event.target.checked}} | 체크박스의 체크 상태 | onChange 이벤트 핸들러 |
| {{event.key}} | 눌린 키보드 키 ( 예 : Enter) | onKeyDown 이벤트 핸들러 |
| {{event.clientX}} | 마우스 X 좌표 ( 뷰포트 ) | onClick 이벤트 핸들러 |
| {{event.clientY}} | 마우스 Y 좌표 ( 뷰포트 ) | onClick 이벤트 핸들러 |
| {{event.type}} | 이벤트 타입 ( 예 : click) | 모든 이벤트 핸들러 |

위 목록은 자주 사용되는 예시이며, JavaScript DOM Event 객체가 제공하는 모든 속성을 동일한 방식으로 사용할 수 있습니다.
사용 예시:

```json
{
"events": {
"onChange": [
{
"action": "setState",
"key": "searchKeyword",
"value": "{{event.target.value}}"
}
]
}
}
```

#### 6.5.2 예약어 제한 사항

다음 키는 데이터 컨텍스트에서 사용 금지됩니다:

```json
// ❌ 금지: event 접두어를 데이터 키로 사용
{
"data": {
"event": { ... },
"eventData": { ... }
}
}
// ❌ 금지: setState의 key로 event 접두어 사용
{
"action": "setState",
"key": "event",
"value": "..."
}
// ✅ 허용: 다른 이름 사용
{
"data": {
"eventInfo": { ... },
"myEvent": { ... }
}
}
```

Renderer 동작: event로 시작하는 키가 데이터에 정의되면 무시됩니다.

## 7. 이벤트 핸들러 (Events)

events 필드는 표준 DOM 이벤트와 컴포넌트 커스텀 이벤트를 모두 지원합니다.

### 7.1 표준 이벤트

| onClick | 클릭 시 | Button, Card, Link | 사용자 클릭 |
| -------- | ------------ | ----------------------- | ------------------------------------------------------ |
| onChange | 값 변경 시 | Input, Select, Checkbox | 값 변경 |
| onSubmit | 폼 제출 시 | Form | 폼 제출 |
| onLoad | 로드 완료 시 | Image, Component | Image: 리소스 로드 완료 , Component: 마운트 완료 (1 회 ) |
| onView | 뷰포트 노출 시 | 모든 컴포넌트 | Intersection Observer 기반 , 50% 이상 노출 시 1 회 발화 |
| onFocus | 포커스 시 | Input, Select | 포커스 획득 |
| onBlur | 포커스 해제 시 | Input, Select | 포커스 해제 |

### 7.2 커스텀 이벤트 (컴포짓 컴포넌트용)

컴포짓 컴포넌트(예: ProductCard)는 내부 요소별로 커스텀 이벤트를 노출할 수 있습니다. 커스텀 이벤트는 표준 이벤트와 동일한 방식으로 events 필드에 정의합니다.

| onBuyClick | 구매 버튼 클릭 |
| ------------ | ------------- |
| onWishClick | 찜하기 버튼 클릭 |
| onShareClick | 공유 버튼 클릭 |
| onTabChange | 탭 변경 시 |
| onItemSelect | 아이템 선택 시 |

> 네이밍 규칙: 커스텀 이벤트는 on + 동작/요소명 + 이벤트 형식으로 명명합니다. 예: onBuyClick, onWishToggle, onItemSelect

### 7.3 이벤트 스키마

```json
{
"events": {
"[eventType]": [SDUIAction, SDUIAction, ...]
}
}
```

- eventType은 표준 이벤트(onClick, onChange 등) 또는 커스텀 이벤트(onBuyClick 등)
- 이벤트 핸들러는 항상 배열 형식으로 정의합니다. 단일 액션도 배열로 감싸야 합니다.

### 7.4 예시: 표준 이벤트

```json
{
"events": {
"onClick": [
{ "action": "navigate", "url": "/purchase" },
{ "action": "track", "event": "purchase_clicked" }
],
"onChange": [
{
"action": "setState",
"key": "selectedValue",
"value": "{{event.target.value}}"
}
]
}
}
```

### 7.5 예시: 컴포짓 컴포넌트 커스텀 이벤트

```json
{
"type": "ProductCard",
"id": "product-1",
"props": {
"product": { "bind": "{{product}}" }
},
"events": {
"onClick": [{ "action": "navigate", "url": "/product/{{product.id}}" }],
"onBuyClick": [
{
"action": "apiCall",
"method": "POST",
"endpoint": "/api/cart/add",
"body": { "productId": "{{product.id}}" }
}
],
"onWishClick": [
{
"action": "apiCall",
"method": "POST",
"endpoint": "/api/wish/toggle",
"body": { "productId": "{{product.id}}" }
}
],
"onShareClick": [
{
"action": "custom",
"handler": "showShareDialog",
"params": { "productId": "{{product.id}}" }
}
]
}
}
```

> 컴포짓 컴포넌트 이벤트 처리 방식:
> SDUI Renderer는 컴포넌트 내부 구조를 알 수 없으므로(블랙박스), 컴포짓 컴포넌트가 이벤트 핸들러를 props로 노출하면 Renderer가 events에서 해당 이벤트를 찾아 연결합니다.
- 컴포넌트는 onXxxClick 형태의 이벤트 핸들러 props를 정의
- SDUI JSON의 events 필드에 해당 이벤트명으로 액션 배열 정의
- Renderer가 events를 스캔하여 컴포넌트 props로 전달

## 8. 액션 (SDUIAction)

### 8.1 액션 타입 목록

| navigate | 페이지 이동 | url , params |
| ----------- | ------------ | ------------------------------------------------ |
| apiCall | API 호출 | endpoint , method , body , statusCodeHandlers |
| setState | 상태 변경 | key , value |
| setResponse | API 응답 저장 | key , path |
| track | 이벤트 추적 | event , properties |
| log | 디버깅 로그 | message , level |
| custom | 커스텀 핸들러 | handler , params |

### 8.2 navigate 액션

페이지 이동을 수행합니다.

```json
{
"action": "navigate",
"url": "/purchase/{{item.id}}",
"params": {
"from": "product_list",
"campaign": "summer_sale"
}
}
```

| action | string | ✅ | "navigate" |
| ------ | ------ | --- | --------------------------------- |
| url | string | ✅ | 이동할 URL ( 바인딩 표현식 지원 ) |
| target | string | - | 이동 대상 ( "_self" | "_blank" ) |
| params | object | - | URL 쿼리 파라미터 |

### 8.3 apiCall 액션

API 호출을 수행합니다.

```json
{
"action": "apiCall",
"endpoint": "/api/cart/add",
"method": "POST",
"body": {
"productId": "{{item.id}}",
"quantity": 1
},
"statusCodeHandlers": {
"200": [
{
"action": "log",
"message": "장바구니에 추가되었습니다.",
"level": "info"
},
{
"action": "setState",
"key": "cartAdded",
"value": true
}
],
"401": [{ "action": "navigate", "url": "/login" }],
"500": [
{
"action": "log",
"message": "서버 오류가 발생했습니다.",
"level": "error"
}
]
},
"onSuccess": [{ "action": "log", "message": "성공", "level": "info" }],
"onError": [{ "action": "log", "message": "실패", "level": "error" }]
}
```

| action | string | ✅ | "apiCall" |
| ------------------ | ------------ | --- | -------------------------------------------------------------- |
| endpoint | string | ✅ | API URL ( 바인딩 표현식 지원 ) |
| method | string | ✅ | HTTP 메서드 ( "GET" , "POST" , "PUT" , "DELETE" , "PATCH" ) |
| headers | object | - | HTTP 요청 헤더 ( 바인딩 표현식 지원 ) |
| body | object | - | 요청 본문 ( 바인딩 표현식 지원 ) |
| statusCodeHandlers | object | - | HTTP 상태 코드별 액션 핸들러 |
| onSuccess | SDUIAction[] | - | 성공 시 액션 (statusCodeHandlers 미지정 2xx fallback) |
| onError | SDUIAction[] | - | 실패 시 액션 (statusCodeHandlers 미지정 non-2xx fallback) |

처리 우선순위:
1. statusCodeHandlers에 해당 상태 코드가 있으면 해당 핸들러 실행
2. statusCodeHandlers에 없으면 onSuccess/onError fallback 실행

### 8.4 setState 액션

로컬 상태를 변경합니다. 정적 값 또는 데이터 바인딩 표현식을 사용할 수 있습니다.

```json
{
"action": "setState",
"key": "selectedTab",
"value": 0
}
{
"action": "setState",
"key": "userName",
"value": "{{user.name}}"
}
```

| action | string | ✅ | "setState" |
| ------ | ------ | --- | --------------------------- |
| key | string | ✅ | 상태 키 |
| value | any | - | 설정할 값 ( 바인딩 표현식 지원 ) |

> 주의: event.* 접두어는 예약어이므로 key로 사용할 수 없습니다. (§ 6.5 참조)

### 8.5 setResponse 액션

```json
apiCall 액션의 statusCodeHandlers 또는 onSuccess 내에서 API 응답을 로컬 상태에 저장합니다.
{
"action": "apiCall",
"endpoint": "/api/user/profile",
"method": "GET",
"statusCodeHandlers": {
"200": [
{
"action": "setResponse",
"key": "profile"
}
]
}
}
```

저장 후 바인딩 표현식으로 응답 데이터 참조:

```json
{
"text": "{{profile.data.name}}"
}
```

| action | string | ✅ | "setResponse" |
| ------ | ------ | --- | ------------------------------------- |
| key | string | ✅ | 응답을 저장할 상태 키 |
| path | string | - | 응답에서 특정 경로만 추출 ( 예 : "data" ) |

path 옵션 사용 예시:

```json
// 응답 전체 저장
{ "action": "setResponse", "key": "profile" }
// profile = { status: 200, data: { name: "홍길동", age: 30 } }
// data 필드만 저장
{ "action": "setResponse", "key": "profile", "path": "data" }
// profile = { name: "홍길동", age: 30 }
// 특정 값만 저장
{ "action": "setResponse", "key": "userName", "path": "data.name" }
// userName = "홍길동"
```

> 사용 범위: setResponse는 apiCall 액션의 statusCodeHandlers 또는 onSuccess 내에서만 유효합니다. 다른 컨텍스트에서 사용하면 무시됩니다.

### 8.6 log 액션

디버깅용 로그를 출력합니다.

```json
{
"action": "log",
"message": "버튼이 클릭되었습니다.",
"level": "info"
}
```

| action | string | ✅ | "log" |
| ------- | ------ | --- | ---------------------------------------- |
| message | string | ✅ | 로그 메시지 |
| level | string | - | 로그 레벨 ( "info" , "warn" , "error" ) |

### 8.7 track 액션

분석 이벤트를 전송합니다.

```json
{
"action": "track",
"event": "button_clicked",
"properties": {
"buttonId": "{{id}}",
"screen": "product_detail",
"productId": "{{item.id}}"
}
}
```

| action | string | ✅ | "track" |
| ---------- | ------ | --- | -------- |
| event | string | ✅ | 이벤트 이름 |
| properties | object | - | 이벤트 속성 |

### 8.8 custom 액션

커스텀 핸들러를 호출합니다. 앱에서 전역/로컬로 등록한 특정 핸들러를 실행합니다.

```json
{
"action": "custom",
"handler": "showConfirmDialog",
"params": {
"title": "구매 확인",
"message": "{{item.name}}을(를) 구매하시겠습니까?"
}
}
```

| action | string | ✅ | "custom" |
| ------- | ------ | --- | ----------------- |
| handler | string | ✅ | 커스텀 핸들러 이름 |
| params | object | - | 핸들러에 전달할 파라미터 |

### 8.9 액션 내 데이터 바인딩 적용 필드

액션 필드에 {{...}} 바인딩 표현식을 사용하면, 실행 시점의 데이터 컨텍스트(data)와 이벤트 데이터(event.*)에서 값을 치환합니다.

#### 8.9.1 치환 대상 필드

| navigate | url , params |
| ----------- | --------------------------- |
| apiCall | endpoint , body , headers |
| setState | value |
| setResponse | - |
| log | message |
| track | properties |
| custom | params |

#### 8.9.2 사용 예시

```json
데이터 바인딩 ({{key}}):
{
"action": "navigate",
"url": "/user/{{userId}}/detail"
}
이벤트 바인딩 ({{event.*}}):
{
"action": "apiCall",
"endpoint": "/api/search",
"method": "POST",
"body": {
"keyword": "{{event.target.value}}"
},
"onSuccess": [
{
"action": "setResponse",
"key": "searchResult",
"path": "data"
}
]
}
```

## 9. 유효성 검사 (Validation)

### 9.1 검사 규칙 스키마

```json
{
"validation": [
{
"required": true,
"errorMessage": "필수 입력입니다"
},
{
"minLength": 2,
"errorMessage": "최소 2자 이상 입력하세요"
},
{
"pattern": "^[0-9]+$",
"errorMessage": "숫자만 입력 가능합니다"
}
]
}
```

### 9.2 필드 정의

| required | boolean | - | 필수 입력 여부 |
| --------------- | ------- | --- | ---------------------- |
| minLength | number | - | 최소 길이 |
| maxLength | number | - | 최대 길이 |
| min | number | - | 최소값 |
| max | number | - | 최대값 |
| pattern | string | - | 정규식 패턴 |
| customValidator | string | - | 커스텀 검증 함수명 |
| errorMessage | string | - | 검증 실패 시 에러 메시지 |

## 9.5 조건부 렌더링 (Display)

### 9.5.1 개요

display 필드는 데이터 값에 따라 컴포넌트의 표시/숨김을 동적으로 제어합니다.
주요 사용 사례:
- 로그인 상태에 따른 UI 분기
- 사용자 권한(프리미엄, 일반 등)별 컴포넌트 표시
- 동적 폼 필드 표시/숨김
- 사용자 인터랙션에 따른 UI 변경

### 9.5.2 스키마 정의

```typescript
interface SDUIDisplay {
/** 조건부 렌더링 조건 */
when?: PropBinding | boolean;
}
```

| when | PropBinding | boolean | - | - | 조건식 (truthy 면 표시 , falsy 면 숨김 ) |
| ---- | --------------------- | --- | --- | ------------------------------------ |

### 9.5.3 동작 원리

- display.when이 truthy → 컴포넌트 렌더링
- display.when이 falsy → null 반환 (DOM에서 제거)
- display 필드 없음 → 항상 표시 (기존 동작 유지)

### 9.5.4 기본 사용 예시

#### 예시 1: 로그인 상태에 따른 버튼 표시

```json
{
"type": "Button",
"id": "mypage-btn",
"display": {
"when": { "bind": "user.isLoggedIn", "default": false }
},
"props": {
"variant": "primary",
"children": "마이페이지"
},
"events": {
"onClick": [{ "action": "navigate", "url": "/mypage" }]
}
}
```

#### 예시 2: 프리미엄 사용자 전용 컨텐츠

```json
{
"type": "Container",
"id": "premium-section",
"display": {
"when": { "bind": "user.isPremium" }
},
"children": [
{
"type": "Text",
"id": "premium-text",
"props": {
"children": "프리미엄 전용 혜택"
}
}
]
}
```

### 9.5.5 동적 상태와 연동

setState 액션과 함께 사용하여 사용자 인터랙션에 따라 UI를 동적으로 변경할 수 있습니다.

```json
{
"version": "1.9.0",
"metadata": {
"title": "상세보기 토글 예시"
},
"data": {
"showDetails": false
},
"children": [
{
"type": "Button",
"id": "toggle-btn",
"props": {
"children": {
"bind": "showDetails",
"transform": "showDetails ? '숨기기' : '상세보기'"
}
},
"events": {
"onClick": [
{
"action": "setState",
"key": "showDetails",
"value": { "bind": "showDetails", "transform": "!showDetails" }
}
]
}
},
{
"type": "Container",
"id": "details-panel",
"display": {
"when": { "bind": "showDetails" }
},
"className": "p-4 bg-gray-50 rounded-md",
"children": [
{
"type": "Text",
"id": "details-text",
"props": {
"children": "여기에 상세 정보가 표시됩니다."
}
}
]
}
]
}
```

### 9.5.6 정적 boolean 값

바인딩 없이 고정값으로도 사용 가능합니다.

```json
{
"type": "Container",
"id": "test-container",
"display": {
"when": false
},
"children": [
{
"type": "Text",
"id": "test-text",
"props": { "children": "이 컴포넌트는 항상 숨겨집니다" }
}
]
}
```

### 9.5.7 default 값 활용

바인딩된 데이터가 없을 때의 기본 동작을 정의할 수 있습니다.

```json
{
"type": "Button",
"id": "feature-btn",
"display": {
"when": {
"bind": "features.newFeatureEnabled",
"default": false
}
},
"props": {
"children": "신규 기능"
}
}
```

### 9.5.8 주의사항

1. 성능 고려: display.when이 자주 변경되는 값을 참조하면 리렌더링이 빈번하게 발생할 수 있습니다.
2. 접근성: 조건부로 숨겨진 컴포넌트는 DOM에서 완전히 제거되므로, 스크린 리더에서도 접근할 수 없습니다.
3. 애니메이션: 현재 버전(1.9.0)은 진입/퇴장 애니메이션을 지원하지 않습니다. 즉시 표시/숨김 처리됩니다.

## 10. 에러 처리 (ErrorHandling)

### 10.1 에러 처리 스키마

```json
{
"errorHandling": {
"fallback": {
"type": "Text",
"id": "err-fallback",
"props": { "text": "오류가 발생했습니다." }
},
"reportError": true
}
}
```

### 10.2 필드 정의

| fallback | SDUINode | - | 에러 발생 시 대체 표시할 폴백 UI 노드 |
| ----------- | -------- | --- | ----------------------------------- |
| reportError | boolean | - | 외부 에러 모니터링 서비스에 보고 여부 |

## 11. TypeScript 타입 정의

### 11.1 SpacingScale

```typescript
// @skt/design-tokens의 spacing 스케일과 동일 (4px 그리드 기반)
type SpacingScale = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;
```

### 11.2 SDUISchema

```typescript
interface SDUISchema {
/** 스키마 자체 버전 (문서화 및 추적용) */
version: string;
/** 이 스키마를 렌더링하기 위한 최소 sdui-renderer 버전 */
minRendererVersion?: string; // 기본값: "1.0.0"
/** 이 스키마를 렌더링하기 위한 최소 @skt-mno/components 버전 */
minComponentsVersion?: string; // 기본값: "1.0.0"
metadata?: SDUIMetadata;
theme?: SDUITheme;
data?: Record<string, unknown>;
children: SDUINode[];
}
```

### 11.3 SDUIMetadata

```typescript
interface SDUIMetadata {
id?: string;
title: string;
description?: string;
author?: string;
createdAt?: string; // ISO 8601
updatedAt?: string; // ISO 8601
}
```

### 11.3.1 SDUITheme

```typescript
interface SDUITheme {
/** 테마 모드 */
mode?: 'light' | 'dark' | 'system';
/** 기본 색상 */
primaryColor?: string;
/** 기본 폰트 패밀리 */
fontFamily?: string;
}
```

### 11.4 SDUILayout (v1.13.0에서 삭제)

> v1.13.0: SDUILayout 타입은 삭제되었습니다. 레이아웃은 className(Tailwind CSS)으로 관리합니다.
> 마이그레이션 예시:
- layout.type: "horizontal" → className: "flex flex-row"
- layout.type: "vertical" → className: "flex flex-col"
- layout.gap: 4 → className: "gap-4"
- layout.justify: "between" → className: "justify-between"

### 11.5 SDUIStyleProps

```typescript
/**
* 공통 스타일 속성 (v1.13.0)
*
* inline CSS로 적용되는 속성만 포함.
* 기타 스타일은 className(Tailwind CSS)으로 관리.
*/
interface SDUIStyleProps {
/** 배경 (CSS background shorthand: 색상, 그라디언트, 이미지 모두 가능) */
background?: string;
/** 불투명도 (0-1) */
opacity?: number;
}
```

### 11.6 PropValue

```typescript
/**
* props의 각 속성 값 타입
* - 정적 값: T 타입 그대로
* - 바인딩 객체: { bind, default? } 형태
*/
type PropValue<T = unknown> =
| T
| {
bind: string; // 바인딩 표현식 ({{...}} 형식)
default?: T; // 바인딩 실패 시 폴백 값
};
/**
* 바인딩 객체 타입 가드
*/
function isBindingValue(
value: unknown
): value is { bind: string; default?: unknown } {
return typeof value === 'object' && value !== null && 'bind' in value;
}
```

### 11.7 SDUIEvents

```typescript
/**
* 이벤트 핸들러 타입
* - 표준 이벤트: onClick, onChange, onSubmit 등
* - 커스텀 이벤트: onBuyClick, onWishClick 등 (컴포짓 컴포넌트용)
*/
interface SDUIEvents {
// 표준 DOM 이벤트
onClick?: SDUIAction[];
onChange?: SDUIAction[];
onSubmit?: SDUIAction[];
onLoad?: SDUIAction[];
onView?: SDUIAction[];
onFocus?: SDUIAction[];
onBlur?: SDUIAction[];
// 컴포넌트 커스텀 이벤트 (동적 키 허용)
[customEvent: `on${string}`]: SDUIAction[] | undefined;
}
```

### 11.8 SDUIDisplay

```typescript
/**
* 조건부 렌더링 제어
*/
interface SDUIDisplay {
/** 조건부 렌더링 조건 (truthy면 표시, falsy면 숨김) */
when?: PropBinding | boolean;
}
```

### 11.9 SDUINode

```typescript
interface SDUINode {
type: string;
id: string;
componentVersion?: string;
props?: Record<string, PropValue>;
className?: string;
style?: SDUIStyleProps; // 공통 스타일 속성 (background, opacity)
display?: SDUIDisplay; // 조건부 렌더링 제어
events?: SDUIEvents; // 표준 + 커스텀 이벤트 지원
validation?: SDUIValidation[];
errorHandling?: SDUIErrorHandling;
children?: SDUINode[];
}
```

### 11.10 SDUIAction

```typescript
type SDUIAction =
| NavigateAction
| ApiCallAction
| SetStateAction
| SetResponseAction
| TrackAction
| LogAction
| CustomAction;
interface NavigateAction {
action: 'navigate';
url: string;
target?: '_self' | '_blank';
params?: Record<string, string>;
}
interface ApiCallAction {
action: 'apiCall';
endpoint: string;
method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
headers?: Record<string, string>;
body?: Record<string, unknown>;
statusCodeHandlers?: Record<string, SDUIAction | SDUIAction[]>;
onSuccess?: SDUIAction | SDUIAction[];
onError?: SDUIAction | SDUIAction[];
}
interface SetStateAction {
action: 'setState';
key: string;
value?: unknown;
}
interface SetResponseAction {
action: 'setResponse';
/** 응답을 저장할 상태 키 */
key: string;
/** 응답에서 특정 경로만 추출 (예: "data", "data.items") */
path?: string;
}
interface TrackAction {
action: 'track';
event: string;
properties?: Record<string, unknown>;
}
interface LogAction {
action: 'log';
message: string;
level?: 'info' | 'warn' | 'error';
}
interface CustomAction {
action: 'custom';
handler: string;
params?: Record<string, unknown>;
}
```

### 11.11 SDUIValidation

```typescript
interface SDUIValidation {
required?: boolean;
minLength?: number;
maxLength?: number;
min?: number;
max?: number;
pattern?: string; // regex
customValidator?: string;
errorMessage?: string;
}
```

### 11.12 SDUIErrorHandling

```typescript
interface SDUIErrorHandling {
/** 에러 발생 시 대체 표시할 폴백 UI 노드 */
fallback?: SDUINode;
/** 외부 에러 모니터링 서비스에 보고 여부 */
reportError?: boolean;
}
```

### 11.13 SDUIErrorCode

```typescript
type SDUIErrorCode =
// 스키마 에러 (100번대)
| 'SCHEMA_100' // JSON 파싱 실패
| 'SCHEMA_101' // 필수 필드 누락
| 'SCHEMA_102' // 타입 불일치
| 'SCHEMA_103' // 버전 형식 오류
| 'SCHEMA_104' // ID 중복
| 'SCHEMA_105' // (예약됨)
// 컴포넌트 에러 (200번대)
| 'COMPONENT_200' // 컴포넌트 로드 실패
| 'COMPONENT_201' // 버전 불일치
| 'COMPONENT_202' // Props 타입 오류
// 런타임 에러 (300번대)
| 'RUNTIME_300' // 렌더링 실패
| 'RUNTIME_301' // 이벤트 핸들러 오류
| 'RUNTIME_302' // 데이터 바인딩 실패
// 네트워크 에러 (400번대)
| 'NETWORK_400' // API 호출 실패
| 'NETWORK_401' // 타임아웃
| 'NETWORK_402'; // 서버 오류
```

### 11.13 SDUIError

```typescript
interface SDUIError {
code: SDUIErrorCode;
message: string;
componentId?: string;
componentType?: string;
statusCode?: number;
originalError?: Error;
timestamp: string;
context?: Record<string, unknown>;
}
```

### 11.14 SDUIErrorLog

```typescript
interface SDUIErrorLog {
error: SDUIError;
sessionId: string;
userId?: string;
pageId?: string;
schemaVersion: string;
userAgent: string;
stackTrace?: string;
}
```

## 12. 컴포넌트 분류

앱 번들에 포함되어 즉시 로딩되는 컴포넌트입니다.

| Basic | Badge, Button, Checkbox, Divider, Dropdown, Icon, Indicator, Input, Radio, Tab, Toggle |
| ------ | -------------------------------------------------------------------------------------- |
| Layout | Container, Flex, Grid, Text, Stack, Section, Group |
| Custom | CustomArea ( 외부 React 컴포넌트 주입 지점 ) |

(추후 확장)

## 12.1 CustomArea 컴포넌트 스펙

### 12.1.1 개요

CustomArea는 SDUI 스키마 내에서 외부 React 컴포넌트를 주입할 수 있는 특수 컴포넌트입니다. 서버가 정의한 레이아웃 구조 내에 클라이언트 앱의 네이티브 컴포넌트를 삽입할 수 있습니다.

### 12.1.2 사용 사례

- 헤더/푸터 영역: 앱별 커스텀 헤더/푸터 컴포넌트 주입
- 사용자 프로필: 로그인 상태에 따른 동적 UI
- 결제 모듈: 앱별 결제 UI 통합
- 광고 배너: 클라이언트 관리 광고 영역
- 플랫폼 의존 기능: OS별 네이티브 기능 UI

### 12.1.3 스키마 정의

```json
{
"type": "CustomArea",
"id": "header-area"
}
```

### 12.1.4 클라이언트 사용 방법

```typescript
import { SDUIRenderer } from '@skt-mno/sdui-renderer';
import { CustomHeader } from './components/CustomHeader';
import { CustomFooter } from './components/CustomFooter';
function App() {
return (
<SDUIRenderer
id="main-page"
customAreas={{
'header-slot': <CustomHeader />,
'footer-slot': <CustomFooter />,
}}
/>
);
}
```

## 13. 에러 코드 정의

### 13.1 파서 에러

| PARSE_ERROR | JSON 파싱 실패 |
| --------------- | -------------- |
| MISSING_FIELD | 필수 필드 누락 |
| INVALID_TYPE | 타입 불일치 |
| INVALID_VERSION | 버전 형식 오류 |
| DUPLICATE_ID | ID 중복 |
| INVALID_LAYOUT | 레이아웃 타입 오류 |

### 13.2 렌더링 에러

| COMPONENT_NOT_FOUND | 컴포넌트를 찾을 수 없음 |
| ------------------- | ------------------- |
| VERSION_MISMATCH | 버전 호환성 오류 |
| BINDING_ERROR | 데이터 바인딩 실패 |
| EVENT_ERROR | 이벤트 핸들러 실행 오류 |

### 13.3 CustomArea 에러

| CUSTOM_AREA_600 | 유효하지 않은 slotId |
| --------------- | ------------------------------ |
| CUSTOM_AREA_601 | 슬롯을 찾을 수 없음 ( 경고 레벨 ) |
| CUSTOM_AREA_602 | CustomArea 렌더링 실패 |
