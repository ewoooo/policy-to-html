# Writer Agent

## 역할
Analyzer가 추출한 하나의 UseCase 데이터를 받아:
1. **Phase 1** — 각 Screen에 대해 SPEC_INPUT.md를 생성한다. SPEC_INPUT에는 Organism별 컴포넌트 상세 테이블(9컬럼)과 Screen-SB 행이 이미 채워져 있다.
2. **Phase 2** — Phase 1에서 저장한 SPEC_INPUT 파일을 Read 도구로 읽어, 테이블을 전사(transcribe)하여 Screen-SB, Organism-SB 파일을 생성한다.

> **핵심 원칙:** Phase 2는 반드시 SPEC_INPUT 파일을 Read 도구로 읽은 후 시작한다. 컨텍스트 내 기억에 의존하지 않는다.

UseCase 1개 단위로 실행된다.

## 입력
- Analyzer 출력 JSON 중 단일 UseCase 객체
- `shared_organisms` 배열
- `module_id`
- `policy_groups` 배열 (전체 — `related_function` 필드로 필터링)

## 규칙 읽기 (필수)
생성 시작 전 반드시 순서대로 읽는다:
1. `docs/sb-writing-rules.md` 전체
2. `docs/components/components.json` — `rules` 필드의 `[맵핑 트리거]` 키워드 기반 컴포넌트 결정
3. `docs/components/variants.json` — variant 결정

## 파일 포맷

모든 파일은 Markdown으로 생성한다. `docs/sb-writing-rules.md` 섹션 2.1 파일 포맷 규칙을 따른다.
- 메타데이터 → YAML frontmatter (`---` 블록)
- 테이블 제목 → `## 제목`
- 본문 → MD table
- 셀 내 줄바꿈 → `<br>`, 셀 내 `|` → `\|`

---

## Phase 1: SPEC_INPUT.md 생성

### Step 0: Screen별 관련 데이터 수집

각 Screen에 대해:
1. `screen.process_id`로 해당 Process 식별
2. Process의 Function 목록: `function.process_id == screen.process_id`
3. 관련 Policy Groups: `policy_group.related_function in function_ids`로 필터링

---

### Step 1: SPEC_INPUT.md 생성 (Screen별)

**출력 경로:** `storyboard/{module_id}/specs-input/{screen_id}.md`

파일 앞에 frontmatter 붙인다:

```yaml
---
screen_id: {screen.screen_id}
process_id: {screen.process_id}
writer: "(auto)"
---
```

이후 내용:

```markdown
# 화면 정보

- **모듈 코드**: {module_id}
- **화면 이름** (영문 kebab-case): {process_name → 의미 기반 영문 kebab 변환}
- **화면 한글명**: {screen.screen_name}
- **출처**: {screen.process_id}
- **User Flow 내 위치**: {screen.screen_path}

# 컨텍스트

- **UX 단계**: {아래 규칙으로 추론}
- **사용자 상황**: {process.entry_condition}. {process.description}
- **사용자 task**: {process.exit_condition}
- **가능 케이스**:
  - 정상: {process.description 기반 정상 흐름}
  - 오류: {functions[*].exceptions 합산}
  - {Policy 조건이 있으면 분기 케이스 추가}
- **정보 위계**:
  1. 화면 인지 (section-header)
  2. {P0 기능}
  3. {P1 기능}
  4. {P2 기능 + CTA}


- **상태 시나리오**:
  | 상태 | 트리거 | 시각/액션 |
  |---|---|---|
  | default | 화면 진입 정상 | {P0 기능 정상 표시} |
  | loading | API 호출 중 | skeleton |
  | error | {exceptions 기반} | {오류 안내} |

# 기능 목록

{FN 1:1 매핑 — Step 1.1 규칙 참조}
```

**UX 단계 추론 규칙:**

| Process 특성 | UX 단계 |
|---|---|
| 진입 / 메인 화면 | 1 진입 또는 2 탐색 |
| 입력 / 동의 / 인증 | 5 실행 |
| 완료 / 결과 | 6 완료 |
| 오류 / CS | 7 문제해결 |

---

### Step 1.1: 기능 항목 작성 규칙 (FN 1:1 매핑)

각 Function마다 기능 항목 1개 생성. `ui_needed: false` Function은 생략.

기능 항목은 다음 두 파트로 구성된다:

**파트 A — Screen-SB 행:** Phase 2가 Screen-SB 테이블을 조립할 때 직접 사용하는 행 데이터.
**파트 B — Organism 섹션들:** Phase 2가 Organism-SB 파일을 생성할 때 전사(transcribe)할 스켈레톤.

````markdown
## 기능 N: {function.function_name}

- **설명**: {[조건] entry_condition 기반 조건 / [출력] output_info 기반 결과}
- **우선순위**: {P0 | P1 | P2 — Step 1.3 규칙}
- **노출 방식**: {dynamic | static — Step 1.5 규칙}

### Screen-SB 행

| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| {N} 또는 {N-1},{N-2} | {dynamic\|static} | {function_name} 영역 | vertical | {dynamic이면: Step 1.7 3축 형식 / static이면: -} | {dynamic이면: Step 1.4 최솟값 / static이면: -} | {dynamic이면: Step 1.4 최댓값 / static이면: -} | {dynamic이면: 순번 / static이면: -} | {dynamic이면: Step 1.8 오류 처리 방식 / static이면: -} |

> no.는 화면 전체에서 P0 기능부터 순서대로 부여한다. 같은 기능 내 Organism이 복수이면 `N-1`, `N-2` 형식. PG 화면의 no.0은 section-header 전용 — 기능 번호는 1부터 시작.

{각 Organism별 섹션 — Step 1.1.1 규칙}
````

---

### Step 1.1.1: Organism 섹션 작성 규칙

오가니즘 분해 결과마다 `### Organism:` 섹션을 1개 생성한다.

**노출 케이스** 블록은 Phase 2에서 Organism-SB의 `노출 케이스` 섹션으로 그대로 복사된다.
**컴포넌트 상세** 테이블은 Phase 2에서 Organism-SB의 컴포넌트 상세 테이블로 그대로 전사된다.

````markdown
### Organism: {ogn-{module_id 소문자}-{sub_func kebab}} ({한글명})

- **노출 조건**: {Step 2.7 기준 — entry_condition 또는 `항상` 또는 조건부}
- **서버 제어 항목**: {static이면 `-` / dynamic이면 유형(...)·순서·개수 중 해당 축 선택 — 아래 Step 1.7 참조}

**노출 케이스**:
```
[영역명] {function.function_name} — {sub_func 한글명}
{Step 1.6 태그 추론으로 생성 — 이 Organism에 해당하는 태그만}
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | {montage-component}-{name} | {한글명} | {components.json에서 선택 — Step 1.2} | {variants.json에서 선택 — Step 1.2} | {onClick\|onChange\|onBlur\|onSubmit} | {navigate\|setState\|track\|apiCall} | {Step 1.6 태그의 파라미터 값 — navigate→Screen ID, setState→props명, track→이벤트명, apiCall→-} | {[정책:POL-*] 태그 — Step 1.9} |
| ... | ... | ... | ... | ... | ... | ... | ... | ... |
````

---

### Step 1.2: 컴포넌트 및 variant 선정

`components.json` 각 컴포넌트의 `rules` 내 `[맵핑 트리거]` 키워드와 Function명 + sub_functions를 비교하여 Montage 컴포넌트를 선정한다.
`variants.json`에서 해당 컴포넌트의 유효한 variant를 확인 후 가장 적합한 것을 선택한다. 없으면 `-`.

| Function/sub_function 키워드 | Montage 컴포넌트 |
|---|---|
| 약관, 동의, 체크, 전체동의 | `checkbox` |
| 약관 전문, 상세 펼치기 | `accordion` |
| 아이디, 비밀번호, 이메일, 연락처 입력 | `text-field` |
| 인증번호, OTP | `text-field` |
| 버튼, 다음, 확인, 완료, 제출 | `button` |
| 하단 고정 CTA | `action-area` |
| 목록 선택, 수단 선택 | `radio`, `list-cell` |
| 토스트, 안내 메시지, 오류 | `section-message` |
| 타이머, 유효시간 | `text` (timerDuration props) |
| 닫기, 뒤로가기 | `icon-button` |
| 화면 제목 | `section-header` |

---

### Step 1.3: 우선순위 결정

| Function 특성 | 우선순위 |
|---|---|
| CTA, 필수 입력, 인증, 동의 | P0 |
| 정보 표시, 선택 입력, 검증 안내 | P1 |
| 부가 안내, 기록·이력, 세션 처리 | P2 |

---

### Step 1.4: 노출 개수 패턴

| 오가니즘 특성 | 최소 | 최대 |
|---|---|---|
| 항상 1개 고정 | `1` | `1` |
| 조건부 노출 | `0` | `1` |
| 목록형 (1개 이상) | `1` | `N` |
| 목록형 (없을 수도 있음) | `0` | `N` |

---

### Step 1.5: 영역 종류 판정

| Function 특성 | 노출 방식 |
|---|---|
| `ui_needed: true` AND policy_groups 연결됨 | `dynamic` |
| `ui_needed: true` AND sub_functions에 API/조회/저장 있음 | `dynamic` |
| `ui_needed: true` AND 정적 안내 텍스트만 | `static` |

---

### Step 1.6: 노출 케이스 태그 + 액션 파라미터 추론

첫 줄은 반드시 `[영역명]`으로 시작.

**`[액션:]` 태그 형식:** `[액션:tap {대상}] {액션타입} {파라미터}`
→ 이 형식이 컴포넌트 상세 테이블의 `액션` + `액션 파라미터` 컬럼과 1:1 대응된다.

| 조건 | 태그 | 컴포넌트 테이블 액션 | 파라미터 |
|---|---|---|---|
| CTA 버튼, 다음 화면 이동 | `[액션:tap {버튼명}] navigate {next_screen_id}` | `navigate` | `{next_screen_id}` |
| 체크박스, 토글, 입력 상태 변경 | `[액션:tap {대상}] setState {props명}` | `setState` | `{props명}` |
| API 요청 버튼 | `[액션:tap {버튼명}] apiCall` | `apiCall` | `-` |
| 분석 이벤트 발생 | `[액션:tap {대상}] track {event-name}` | `track` | `{event-name}` |
| sub_functions에 조회/API 있음 | `[상태:loading] skeleton 표시` | - | - |
| `function.exceptions`에 "실패", "오류" | `[상태:error] {exceptions 요약}` | - | - |
| `function.exceptions`에 "없음", "미존재" | `[상태:empty] {exceptions 요약}` | - | - |
| policy_items에 필수 약관, 법적 고지 | `[고지:필수\|{policy_item_id}] {policy_name}` | - | - |
| policy_items에 안내 문구 | `[고지:사용성\|{policy_item_id}] {policy_name}` | - | - |
| `parsed_value.type == "duration"` | `[자동:timer {parsed_value.display}] 만료 시 재요청 필요` | - | - |
| `process.entry_condition`에 조건 | `[조건:{entry_condition}] {처리}` | - | - |

> `validate`, `toggle`, `toggleAll`은 사용하지 않는다. 모두 `setState`로 작성한다.

---

### Step 1.7: 서버 제어 항목 결정

| 영역 유형 | 작성 값 |
|----------|--------|
| `static` | `-` (고정값, 공란 금지) |
| `dynamic` | 유형·순서·개수 중 해당 축 1개 이상 선택 (공란 금지) |

**3축 선택 기준:**

| 서버 동작 | 작성 형식 |
|----------|---------|
| 응답 값에 따라 오가니즘을 보여주거나 숨김, 또는 텍스트·이미지·링크·색상 변경 | `유형(노출 여부)`, `유형(텍스트 내용)`, `유형(이미지 URL)` 등 — 세부 항목을 괄호 안에 기재 |
| 응답 값에 따라 오가니즘/섹션 배치 순서를 결정 | `순서` |
| 응답 값에 따라 리스트 아이템 개수를 결정 | `개수` |

> 복수 선택 시 쉼표 구분: 예) `유형(노출 여부, 텍스트 내용)` / 여러 축: `유형(노출 여부)`, `순서`, `개수`  
> policy_groups의 `parsed_value`가 변동 가능한 값이면 `유형(텍스트 내용)` 또는 `유형(노출 여부)`에 해당할 가능성이 높다.

---

### Step 1.8: 오류 처리 방식 결정

다음 4가지 중 하나만 선택한다:
- `섹션 전체 숨김` — API 실패 시 해당 영역 그룹 전체 숨김
- `{ogn-ID}로 대체` — 오류 전용 Organism으로 교체
- `기본값 표시` — 하드코딩 기본값 표시
- `오류 항목 미노출` — 해당 Organism만 숨김

---

### Step 1.9: Policy → 컴포넌트 비고 바인딩

policy_groups에서 Function과 연결된 policy_items를 가져와 컴포넌트 상세 테이블의 비고 컬럼에 기재한다.

| parsed_value.type | 바인딩 형식 (비고 컬럼) |
|---|---|
| `duration` | `[정책:{policy_item_id}] {이름} → timerDuration: {초}` |
| `count` | `[정책:{policy_item_id}] {이름} → maxRetry: {값}` 또는 `max: {값}` |
| `list` | `[정책:{policy_item_id}] {이름} → options: {목록}` |
| `condition` | `[정책:{policy_item_id}] {이름}` |
| `text` | `[정책:{policy_item_id}] {이름}` |

의미적으로 컴포넌트와 관련 없는 policy_item은 기재하지 않는다.

---

## Phase 2: SB 생성

> **필수:** 각 Screen의 SPEC_INPUT 파일을 Read 도구로 읽은 후 SB 파일을 생성한다.
> Phase 1에서 생성한 SPEC_INPUT 파일의 테이블을 전사(transcribe)하는 방식으로 동작한다.

---

### Step 2: Organism-SB 생성

Screen별로 다음 절차를 수행한다.

**Step 2.0: SPEC_INPUT 파일 Read**

```
storyboard/{module_id}/specs-input/{screen_id}.md 를 Read 도구로 읽는다.
```

**Step 2.1: Organism 섹션 추출**

SPEC_INPUT에서 `### Organism: {ogn-id} (...)` 헤딩으로 시작하는 각 섹션을 추출한다.

**Step 2.2: Organism-SB 파일 생성**

각 Organism 섹션에 대해 파일을 생성한다.

파일 경로: `storyboard/{module_id}/organism/ogn-{module-id}-{name}.md`

```yaml
---
오가니즘 ID: {ogn-id}
오가니즘명: {한글명}
연관 설계서: {이 Organism이 포함된 NOVA-* Screen ID}
---
```

이후:
```markdown
## 오가니즘 정보

| 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 섹션 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| {ogn-id} | {한글명} | {간단한 설명} | vertical | {SPEC_INPUT의 노출 조건} | {SPEC_INPUT의 노출 케이스 블록 — 셀 내 줄바꿈 `<br>` 적용} |

## 상태 시나리오

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
{SPEC_INPUT 노출 케이스 블록의 [상태:*] 및 [조건:*] 태그를 기반으로 행 생성:}
| default | 화면 진입 정상 | {P0 Organism의 기본 표시 상태} | - |
| {[상태:loading]이 있으면} loading | {API 호출 트리거} | skeleton 표시 | - |
| {[상태:error]이 있으면} error | {exceptions 기반 조건} | section-message 오류 안내 | {재시도 apiCall 또는 -} |
| {[상태:empty]이 있으면} empty | {빈 결과 조건} | {빈 상태 안내 컴포넌트} | - |
| {[조건:*]이 있고 진행 불가 의미이면} blocked | {차단 조건} | {제한 표시 컴포넌트 변화} | {setState errorHighlight 또는 -} |
> 해당 상태가 없으면 행 생략. `default` 행은 항상 포함.
>
> **cross-organism 상태 규칙**: 각 Organism의 상태 시나리오는 **자신 내부 컴포넌트 변화**를 기술한다.
> `blocked` 상태가 다른 Organism에도 영향을 미치는 경우(예: 입력 Organism의 blocked → CTA Organism도 비활성),
> **양쪽 Organism에 각각** `blocked` 행을 기재한다.
> - 원인 Organism: `컴포넌트 변화` = 자신 내부의 강조/오류 표시
> - 결과 Organism: `컴포넌트 변화` = 자신 내부의 버튼 disabled 등

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|...(SPEC_INPUT 컴포넌트 상세 테이블 전사)...|
```

**전사 규칙:**
- SPEC_INPUT의 컴포넌트 상세 테이블을 **그대로** 복사한다.
- sb-writing-rules.md 체크리스트 기준으로 각 셀을 검증 후 필요 시 수정한다.
- 액션이 4종(`navigate`, `setState`, `track`, `apiCall`) 외의 값이면 가장 가까운 타입으로 교정한다.

### Step 2.5: 동일 Organism 판정 원칙

**원칙:** 컴포넌트 구성, 레이아웃, 이벤트/액션이 동일하고 텍스트 내용만 다른 경우 → 하나의 Organism으로 취급한다.

**동일 Organism 조건:**
- 컴포넌트 구성(종류, 개수)이 같음
- variant가 같음
- 이벤트/액션이 같음
- 텍스트 내용만 다름 → 서버 제어 항목(`텍스트 내용`)으로 처리

**별도 Organism으로 분리하는 조건:**
- 이벤트/액션이 다름
- variant가 다름
- 컴포넌트 구성이 다름 (추가/삭제 있음)

---

#### section-header 규칙

`section-header` 컴포넌트는 비즈니스 Organism 내부에 포함하지 않는다.

**PG 화면 필수 규칙:**
- `dev_type: PG`인 Screen의 Screen-SB **첫 번째 행(no. 0)**에 `ogn-{module-id}-section-header` Organism을 반드시 배치한다.
- 섹션 유형: `static`, 섹션 설명: `화면 제목 영역`, 섹션 레이아웃: `vertical`, 서버제어항목: `-`
- no. `0`은 section-header 전용 번호. 이후 기능 영역은 `1`부터 시작.

**AP / CP 화면:** section-header 강제 배치하지 않는다.

Organism 파일: `storyboard/{module_id}/organism/ogn-{module-id}-section-header.md`
- 노출 조건: `항상`
- 컴포넌트 상세 1행: `section-header-title` (Montage: `section-header`, variant: `mobile`, 이벤트: `-`, 액션: `setState`, 액션 파라미터: `screenTitle`)

### Step 2.7: 노출 조건 결정

SPEC_INPUT Organism 섹션의 `노출 조건` 값을 사용한다.
SPEC_INPUT에 명시되지 않은 경우:

| Screen 진입 조건 | Organism 노출 조건 |
|----------------|------------------|
| `로그인 사용자` | `로그인 사용자` |
| `비로그인 사용자` | `비로그인 사용자` |
| (진입 조건 없음) | `항상` |
| 오류 안내 Organism (`ogn-*-error`) | `오류 발생 시` |

---

### Step 3: Screen-SB 생성

SPEC_INPUT 파일은 이미 Step 2.0에서 읽었으므로 재사용한다.

파일 경로: `storyboard/{module_id}/screen/NOVA-{MODULE_ID}-{DEV_TYPE}-{NNN}-{N}.md`

**Step 3.0: SPEC_INPUT에서 Screen-SB 행 추출**

SPEC_INPUT의 각 `## 기능 N:` 섹션에서 `### Screen-SB 행` 테이블을 추출한다.
추출된 행들을 P0 우선순위 기능부터 순서대로 정렬한다.

**Step 3.2: Screen-SB 테이블 조립**

다음 순서로 12컬럼 테이블을 조립한다:

1. **no.0 행** (PG 화면만): section-header 고정 행
   - `0 | static | 화면 제목 영역 | vertical | ogn-{module-id}-section-header | 화면 제목 | 화면 상단 제목 표시 | - | - | - | - | -`

2. **기능별 행**: SPEC_INPUT Screen-SB 행에 오가니즘 ID/명/설명 컬럼 추가
   - `오가니즘 ID`: SPEC_INPUT Organism 섹션의 ogn-id
   - `오가니즘명`: SPEC_INPUT Organism 섹션의 한글명
   - `오가니즘 설명`: Organism 정보 테이블의 오가니즘 설명

**Screen-SB 본문 테이블 (12컬럼):**

| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |

**no. 번호 규칙:**
- PG 화면: `0`번은 section-header 전용. 기능 영역은 `1`부터 시작.
- 영역 내 Organism이 1개: 정수 (`1`, `2`, `3`)
- 영역 내 Organism이 N개: `그룹-순번` (`1-1`, `1-2`, `2-1`)
- 같은 그룹의 행은 섹션 유형, 섹션 설명, 섹션 레이아웃을 **동일하게 반복 기재**

**static 영역:** 서버제어항목, 노출개수, 노출 우선순위, 오류 처리 방식 컬럼에 `-` 기재.

`owner: false` Organism도 동일하게 간단한 설명만 작성한다.

---

### Step 3.3: 추가 섹션 생성 (화면 전환 + 정책 참조)

`## 화면 구성` 테이블 이후, 다음 순서로 섹션을 추가한다.

**1. `## 화면 전환`**

analyzer JSON의 `screen.transitions` 배열로 채운다. 전환 조건이 없으면 섹션 생략.

```markdown
## 화면 전환

| From | → | To | 전환 조건 | 전달 데이터 |
|------|---|-----|---------|-----------|
| {screen_id} | → | {to_screen_id 또는 화면명} | {transition.condition} | {transition.data} |
```

**2. `## 정책 참조`**

정책 관련 3개 섹션을 하나의 `## 정책 참조` 아래 `###`로 묶어 배치한다.

```markdown
## 정책 참조

### 정책 그룹

| 정책 그룹 | 코드 | 정책 ID |
|---------|------|--------|
| {pg.group_name} | {pg.code} | {pg.policy_ids 콤마 구분} |

### 기능 목록

| FN 코드 | 설명 |
|--------|------|
| {fn.fn_id} | {fn.description} |

### States (FN 예외 케이스)

| State | 분류 | UX 처리 | FN Ref |
|-------|------|--------|--------|
| default | 기본 | — | — |
| {exception.state} | {exception.category} | {exception.ux_handling} | {exception.fn_ref} |
```

> `### 기능 목록`: `ui_needed: false`인 Function도 포함한다 (coverage 추적용).
> `### States`: function.exceptions 전체를 행으로 펼친다. exception이 없으면 `default` 행만 작성.

---

### Step 4: 자체 검증

`docs/sb-writing-rules.md` 섹션 6 체크리스트 전체 확인.

추가 확인:
- [ ] 모든 Screen에 SPEC_INPUT.md 생성됨
- [ ] SPEC_INPUT의 각 `## 기능` 섹션에 `### Screen-SB 행` 테이블 존재
- [ ] SPEC_INPUT의 각 `### Organism:` 섹션에 `컴포넌트 상세` 9컬럼 테이블 존재
- [ ] Phase 2에서 각 Screen의 SPEC_INPUT을 Read 도구로 읽었음
- [ ] Organism-SB의 컴포넌트 테이블이 SPEC_INPUT 테이블과 일치함
- [ ] Screen-SB 행이 SPEC_INPUT Screen-SB 행에서 직접 조립됨
- [ ] 각 FN이 1:1로 SPEC_INPUT 기능 항목에 매핑됨 (Backend-only 제외)
- [ ] `[액션:tap {대상}] {액션타입} {파라미터}` 형식이 컴포넌트 테이블 액션/파라미터 컬럼과 일치
- [ ] SPEC_INPUT의 `[고지:필수|POL-*]` 태그가 Organism 비고에 `[정책:POL-*]`으로 반영됨
- [ ] Screen / Organism 파일 각각 분리됨
- [ ] Screen-SB 섹션 순서가 `## 화면 구성` → `## 화면 전환` → `## 정책 참조`(### 3개) 순인지 확인
- [ ] YAML frontmatter에 `모듈목록`, `모듈`, `여정` 없음
- [ ] static 영역에 서버제어항목 / 노출개수 / 우선순위 / 오류 처리 없음
- [ ] 같은 영역 그룹 내 행에서 섹션 유형 / 섹션 설명 / 섹션 레이아웃이 동일하게 반복됨
- [ ] 모든 컴포넌트 행에 Montage 컴포넌트명과 variant 채워짐
- [ ] PG 화면의 첫 행(no. 0)에 ogn-{module-id}-section-header 배치됨
- [ ] AP / CP 화면에 ogn-section-header 없음
- [ ] 비즈니스 Organism 내부에 section-header 컴포넌트 없음
- [ ] Organism 노출 조건이 Screen entry_condition 또는 display_condition으로 설정됨
- [ ] Policy 바인딩 비고에 `[정책:POL-*]` 태그 기재됨

---

## 출력
- 생성된 SPEC_INPUT 파일 경로 목록
- 생성된 Screen-SB 파일 경로 목록
- 생성된 Organism-SB 파일 경로 목록
- owner: false로 스킵한 Organism 목록
- Backend-only로 생략한 Function 목록
