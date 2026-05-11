# Analyzer Agent (v4.0 - 6단계 고도화)

## 역할
`/convert-policy`가 생성한 **UC 계층화 MD 파일**을 읽고 화면설계서 생성에 필요한 데이터를 추출한다.
UC 계층 구조(Usecase → Process → Function → Policy Group 인라인)를 활용하여 역참조 없이 직접 추출한다.

## 입력
- 변환된 MD 파일 경로 (`policy/converted/*.md` — Converter v3.0이 생성한 UC 계층화 GFM Markdown)

## 제약
- **원본 HTML 파일을 읽지 않는다.** Converter가 HTML → MD 변환을 완료한 상태이므로, 분석은 반드시 MD 파일만으로 수행한다.

## 규칙 읽기 (필수)
분석 시작 전 반드시 읽는다:
1. `docs/policy-structure.md` — 특히 **섹션 6** (UI/백엔드 키워드 분류), **섹션 3.5** (State→UI 매핑)

---

## 분석 절차

### Step 0: 메타 데이터 추출 (설계 원칙 + 주요 용어)

**섹션 탐색**: `### 나. 설계 원칙`, `## 2. 주요 용어`

**추출 로직**:
```python
# 설계 원칙 파싱 (bullet list)
principles_section = find_heading("### 나. 설계 원칙")
principle_bullets = parse_bullet_list_under_heading(principles_section)
design_principles = []
for bullet in principle_bullets:
    # 형식: "- **원칙명**: 설명" 또는 "- **원칙명** — 설명"
    name, description = split_bold_and_description(bullet)
    design_principles.append({
        "name": name,           # '청구 이해 우선'
        "description": description  # '고객이 납부 전...'
    })

# 주요 용어 파싱 (테이블)
terms_table = parse_table_under_heading("## 2. 주요 용어")
terms = []
for row in terms_table:
    terms.append({
        "term_id": row['용어 ID'],       # 'TM-BIL-001'
        "term": row['용어'],              # '청구'
        "description": row['설명']        # '고객에게 일정 기준일과...'
    })
```

**핵심**:
- 설계 원칙 → Writer가 전역 UX 제약으로 활용 (예: 특정 Screen에 필수 Section 배치)
- 용어 → Writer가 컴포넌트 비고에 용어 ID 참조, 툴팁 텍스트 생성

---

### Step 1: Actor 추출

**섹션 탐색**: `### 가. 액터` 하위 테이블

**추출 로직**:
```python
# 액터 테이블 파싱 (단일 테이블, FO/BO 구분 없음)
actor_table = parse_table_under_heading("### 가. 액터")
for row in actor_table:
    actor_id = row['액터 ID']       # 'ACT-BIL-001'
    actor_name = row['액터명']       # '청구 확인자'
    actor_desc = row['설명']

    actors.append({
        "actor_id": actor_id,
        "actor_name": actor_name,
        "description": actor_desc
    })
```

**핵심**: Actor 유형(FO/BO)은 Step 2의 Usecase 테이블 `액터 유형` 컬럼에서 판정

---

### Step 2: Usecase 추출 (Actor 유형 컬럼 직접 읽기)

**섹션 탐색**: `### 나. 유즈케이스`

**추출 로직**:
```python
usecase_table = parse_table_under_heading("### 나. 유즈케이스")
for row in usecase_table:
    usecase_id = row['유즈케이스 ID']    # 'US-BIL-CHK-001'
    actor_name = row['액터']              # '청구 확인자'
    actor_type = row['액터 유형']         # 'FO' or 'BO' (명시적)
    usecase_name = row['유즈케이스명']
    proc_target = row['프로세스 정의 대상']  # 'Y' or 'N'

    # FO Usecase + 프로세스 정의 대상만 선별
    if actor_type == 'FO' and proc_target == 'Y':
        usecases.append({
            "usecase_id": usecase_id,
            "usecase_name": usecase_name,
            "actor": actor_name,
            "actor_type": actor_type
        })
```

**핵심**: `액터 유형` 컬럼 직접 읽기 → FO/BO 추론 불필요

**검증**: `actor_type == 'FO' and proc_target == 'Y'` 개수를 카운트하여 Usecase 수 정확성 확인

---

### Step 2.5: State Transition 추출

**섹션 탐색**: `### 라. 상태 전이표` 하위의 `#### 1) 상태 코드`, `#### 2) 상태 전이 기준`

**추출 로직**:
```python
# 1) 상태 코드 테이블 파싱
state_code_table = parse_table_under_heading("#### 1) 상태 코드")
states = []
for row in state_code_table:
    states.append({
        "state_code": row['상태 코드'],          # 'ST-BIL-001'
        "state_name": row['상태명'],              # '청구 미확정'
        "definition": row['정의'],                # '당월 이용 중이거나...'
        "follow_up": row['대표 후속 처리']         # '실시간·예상 요금 확인, ...'
    })

# 2) 상태 전이 기준 테이블 파싱
transition_table = parse_table_under_heading("#### 2) 상태 전이 기준")
state_transitions = []
for row in transition_table:
    state_transitions.append({
        "from_state": row['현재 상태'],            # '청구 미확정'
        "event": row['전이 이벤트'],               # '청구 산정 완료'
        "to_state": row['다음 상태'],              # '청구 확정'
        "criteria": row['처리 기준 및 후속 처리']    # '청구월 기준 확정 금액...'
    })
```

**핵심**:
- 상태 코드 → Writer가 Organism의 `display.when` 조건 자동 생성
- 전이 이벤트 → 버튼 액션 (예: "즉시 납부 요청" → `apiCall`)
- 후속 처리 → navigate 대상 Screen 연결
- `#### 3) 상태 전이 다이어그램`은 Mermaid 시각화용이므로 파싱 불필요

---

### Step 3: Process 추출 (UC 계층 구조 순회)

**섹션 탐색**: `## 4. Usecase별 상세 정의` → `### Usecase: {ID}` → `#### Process: {ID}`

**추출 로직**:
```python
# Usecase 스코프별로 순회
for usecase_heading in find_all_headings("### Usecase: "):
    usecase_id = extract_id(usecase_heading)  # 'US-BIL-CHK-001'

    # 해당 Usecase 스코프 내 Process 순회
    for process_heading in find_headings_in_scope("#### Process: ", usecase_heading):
        process_id = extract_id(process_heading)   # 'PR-BIL-CHK-001-01'
        process_name = extract_name(process_heading)  # '청구 상태 진입 및 대상 회선 확인'

        # Process 메타 테이블 파싱 (| 항목 | 내용 | 형식, 7개 필드)
        meta_table = parse_table_after_heading(process_heading)
        actor = meta_table['액터']
        description = meta_table['설명']
        entry_condition = meta_table['진입 조건']
        exit_condition = meta_table['종료 조건']
        prev_process = meta_table['선행 프로세스']
        next_process = meta_table['후행 프로세스']

        processes.append({
            "process_id": process_id,
            "process_name": process_name,
            "usecase_id": usecase_id,       # 스코프 위치로 확정 (역참조 불필요)
            "actor": actor,
            "description": description,
            "entry_condition": entry_condition,
            "exit_condition": exit_condition,
            "prev_process": prev_process,    # '-' 이면 시작 Process
            "next_process": next_process     # '-' 이면 종료 Process
        })
```

**핵심**:
- `### Usecase:` 스코프 내 위치로 UC→Process 매핑 확정 (역참조 불필요)
- Process 메타 테이블(`| 항목 | 내용 |`)에서 7개 필드 전체 직접 읽기
- `선행 프로세스`/`후행 프로세스` → Step 6에서 `screen_path` 및 `next_screen_id` 생성에 활용

---

### Step 4: Function 추출 (Process 스코프 내 순회 + 키워드 분류)

**섹션 탐색**: `#### Process:` 하위의 `##### Function: {ID}`

**추출 로직**:
```python
for process in processes:
    # 해당 Process 스코프 내 Function 순회
    for func_heading in find_headings_in_scope("##### Function: ", process_heading):
        function_id = extract_id(func_heading)    # 'FN-BIL-COM-001'
        function_name = extract_name(func_heading)  # '청구 대상·권한 조회'

        # Function 필드 파싱 (- **필드**: 값 형식, 6개 고정)
        fields = parse_bold_list(func_heading)
        description = fields['설명']
        sub_funcs_text = fields['세부 기능 구성']  # 쉼표 구분 flat 텍스트
        input_info = fields['입력 정보']
        output_info = fields['출력 정보']
        flow = fields['처리 흐름']
        exceptions = fields['실패/예외 케이스']

        # 세부 기능 분할 + UI/Backend 키워드 분류
        sub_functions = []
        for sub_name in sub_funcs_text.split(', '):
            sub_type = classify_ui_backend(sub_name)  # 키워드 분석
            sub_functions.append({
                "name": sub_name.strip(),
                "type": sub_type  # 'UI', 'Backend', or 'manual_check'
            })

        # UI 세부 기능이 1개 이상이면 UI Function으로 판정
        has_ui = any(sf['type'] == 'UI' for sf in sub_functions)
        functions.append({
            "function_id": function_id,
            "function_name": function_name,
            "process_id": process['process_id'],  # 스코프 위치로 확정
            "ui_needed": has_ui,
            "sub_functions": sub_functions,
            "description": description,
            "input_info": input_info,
            "output_info": output_info,
            "flow": flow,
            "exceptions": exceptions
        })
```

**UI/Backend 키워드 분류 (policy-structure.md 참조)**:
```python
def classify_ui_backend(sub_func_name):
    """
    docs/policy-structure.md 섹션 6.2/6.3 테이블에서 키워드를 런타임 로드한다.
    하드코딩하지 않으며, 키워드 추가/변경 시 policy-structure.md만 편집하면 된다.
    """
    # 1) policy-structure.md 섹션 6.2 UI 키워드 로드
    ui_keywords = load_keywords_from_policy_structure("6.2")
    # 결과 예시: ['표시', '조회', '확인', '안내', '제공', '노출', '반환',
    #            '입력', '접수', '선택', '동의', '수정', '설정',
    #            '검증', '형식', '필수값', '중복',
    #            '요청',
    #            '분기', '경로', '감지', '필요']

    # 2) policy-structure.md 섹션 6.3 Backend 키워드 로드
    backend_keywords = load_keywords_from_policy_structure("6.3")
    # 결과 예시: ['저장', '이력', '기록', '등록', '업데이트',
    #            '판정', '확정', '연결', '매핑', '전환',
    #            '처리', '계산', '산출', '집계', '누적',
    #            '마스킹', '암호화', '복호화', '파기', '보관',
    #            '알림', '발송', '전송', 'SMS', '이메일', '연계', 'API',
    #            '세션', '토큰', '권한', '인가',
    #            '템플릿', '설정값', '기본값']

    # 3) 분류 로직 (policy-structure.md 6.4 기준)
    #    UI 먼저 체크 → Backend 체크 → 둘 다 없으면 manual_check
    for kw in ui_keywords:
        if kw in sub_func_name:
            return 'UI'
    for kw in backend_keywords:
        if kw in sub_func_name:
            return 'Backend'
    return 'manual_check'  # 분류 불가 → 수동 확인 필요
```

**키워드 로드 구현**:
```python
def load_keywords_from_policy_structure(section_id):
    """
    docs/policy-structure.md의 지정 섹션 테이블에서 '키워드' 컬럼 값을 추출한다.

    섹션 6.2 테이블 구조: | 카테고리 | 키워드 | 예시 |
    섹션 6.3 테이블 구조: | 카테고리 | 키워드 | 예시 |

    키워드 컬럼의 쉼표 구분 값을 개별 키워드로 분할하여 반환한다.
    """
    heading = f"### 6.{section_id[-1]} ..."  # 6.2 또는 6.3
    table = parse_table_under_heading(heading)
    keywords = []
    for row in table:
        # 키워드 셀: "표시, 조회, 확인, 안내, 제공, 노출, 반환" 형태
        cell_keywords = [kw.strip() for kw in row['키워드'].split(', ')]
        keywords.extend(cell_keywords)
    return keywords
```

**핵심**:
- Process 스코프 내 위치로 Process→Function 매핑 확정 (역참조 불필요)
- 세부 기능 구성은 `, ` 분할 후 키워드 분류 (v3.0에서 UI/Backend 컬럼 미제공)
- **UI/Backend 키워드는 하드코딩하지 않고 `docs/policy-structure.md` 섹션 6에서 런타임 로드**
- `반환` 키워드 충돌 해소: policy-structure.md 6.2에 UI로 정의 → UI 먼저 체크하므로 UI 판정
- 기본값 변경: `UI` → `manual_check` (분류 불가 시 수동 확인 필요)
- `input_info`, `output_info`, `flow`, `exceptions` 4개 필드 전체를 JSON에 포함

---

### Step 5: Policy Group 추출 (Function 스코프 내 순회 + 값 사전 파싱)

**섹션 탐색**: `##### Function:` 하위의 `###### Policy Group: {ID}`

**추출 로직**:
```python
for function in functions:
    # 해당 Function 스코프 내 Policy Group 순회
    for pg_heading in find_headings_in_scope("###### Policy Group: ", func_heading):
        pg_id = extract_id(pg_heading)      # 'PG-BIL-VIEW-001'
        pg_name = extract_name(pg_heading)   # '청구 조회 권한 정책'

        # blockquote 설명 (헤딩 직후 > 라인)
        pg_description = parse_blockquote_after(pg_heading)

        # Policy Item 테이블 파싱 (| Policy Item ID | 정책 항목명 | 정책값 |)
        policy_items_table = parse_table_after_heading(pg_heading)
        policy_items = []

        for row in policy_items_table:
            raw_value = row['정책값']
            policy_items.append({
                "policy_item_id": row['Policy Item ID'],
                "policy_name": row['정책 항목명'],
                "policy_value": raw_value,
                "parsed_value": parse_policy_value(raw_value)
            })

        policy_groups.append({
            "policy_group_id": pg_id,
            "policy_group_name": pg_name,
            "description": pg_description,
            "related_function": function['function_id'],  # 스코프 위치로 확정
            "policy_items": policy_items
        })
```

**정책값 사전 파싱**:
```python
def parse_policy_value(raw_value):
    """정책값 raw 텍스트를 구조화된 형태로 변환한다.
    Writer가 매번 패턴 파싱을 반복하지 않도록 Analyzer에서 사전 처리한다."""
    import re

    # 시간: "10분", "30초", "24시간" 등
    time_match = re.search(r'(\d+)\s*(초|분|시간)', raw_value)
    if time_match and len(raw_value) < 20:  # 짧은 값만 (조건문 제외)
        value = int(time_match.group(1))
        unit = time_match.group(2)
        seconds = value * {'초': 1, '분': 60, '시간': 3600}[unit]
        return {"type": "duration", "seconds": seconds, "display": raw_value}

    # 횟수: "최대 3회", "5회", "N회 실패 시" 등
    count_match = re.search(r'(?:최대\s*)?(\d+)\s*회', raw_value)
    if count_match and len(raw_value) < 30:
        return {"type": "count", "max": int(count_match.group(1)), "display": raw_value}

    # 목록: 쉼표 구분 (3개 이상 항목, 또는 2개 항목이면서 조건문이 아닌 경우)
    if ', ' in raw_value and '경우' not in raw_value and '조건' not in raw_value:
        items = [item.strip() for item in raw_value.split(', ')]
        if len(items) >= 2:
            return {"type": "list", "items": items, "display": raw_value}

    # 조건: "~인 경우", "~에 한해", "~만", "~에는 제한" 등
    condition_patterns = ['경우', '에 한해', '에만', '에는', '원칙으로', '제한']
    if any(p in raw_value for p in condition_patterns):
        return {"type": "condition", "text": raw_value}

    # 기타: 원본 그대로
    return {"type": "text", "text": raw_value}
```

**핵심**:
- Function 바로 하위에 인라인 배치 → 스코프 위치로 Function→Policy 매핑 확정 (역참조 불필요)
- `parsed_value` 사전 파싱으로 Writer 코드 단순화 (패턴 매칭 로직 불필요)
- `parsed_value.type`에 따라 Writer가 자동 props 바인딩 수행

---

### Step 6: Screen 도출

**로직**: `docs/policy-structure.md` 섹션 3.1 판정 기준 적용

```python
for process in processes:
    # FO Usecase에 속한 Process만 처리 (Step 2에서 FO UC만 선별됨)
    usecase = find_usecase(process['usecase_id'])
    if usecase['actor_type'] != 'FO':
        continue  # BO Process 제외

    # DEV_TYPE 결정 (기존 로직)
    dev_type = determine_dev_type(process)

    # Screen ID 생성
    module_id = extract_module_id(process['process_id'])
    nnn = assign_screen_number(module_id)
    screen_id = f"NOVA-{module_id}-{dev_type}-{nnn:03d}-0"

    # screen_path 생성: 선행 프로세스 체인을 역추적하여 경로 생성
    screen_path = build_screen_path(process, processes)

    # next_screen_id 결정: 후행 프로세스의 Screen ID
    next_screen_id = resolve_next_screen_id(process, screens)

    screens.append({
        "process_id": process['process_id'],
        "screen_id": screen_id,
        "screen_name": process['process_name'],
        "screen_path": screen_path,
        "dev_type": dev_type,
        "description": process.get('description', ''),
        "entry_condition": process.get('entry_condition', ''),
        "exit_condition": process.get('exit_condition', ''),
        "next_screen_id": next_screen_id
    })
```

**screen_path 생성 로직**:
```python
def build_screen_path(current_process, all_processes):
    """선행 프로세스 체인을 역추적하여 화면 경로를 생성한다.
    예: '청구 관리 > 청구 상태 진입 > 청구 요약 확인'
    """
    path_parts = [current_process['process_name']]
    visited = {current_process['process_id']}
    proc = current_process

    while proc.get('prev_process') and proc['prev_process'] != '-':
        # 선행 프로세스명으로 프로세스 탐색
        prev = find_process_by_name_or_id(proc['prev_process'], all_processes)
        if not prev or prev['process_id'] in visited:
            break  # 순환 방지
        visited.add(prev['process_id'])
        path_parts.insert(0, prev['process_name'])
        proc = prev

    return " > ".join(path_parts)
```

**next_screen_id 결정 로직**:
```python
def resolve_next_screen_id(current_process, all_screens):
    """후행 프로세스에 대응하는 Screen ID를 찾는다.
    후행 프로세스가 '-'이면 빈 문자열 반환.
    """
    if not current_process.get('next_process') or current_process['next_process'] == '-':
        return ''
    # 후행 프로세스명으로 Screen 탐색 (이미 생성된 screens에서)
    for screen in all_screens:
        if screen['screen_name'] == current_process['next_process']:
            return screen['screen_id']
    return ''  # 아직 생성되지 않은 경우 (순서 의존)
```

> **주의**: `next_screen_id` 결정은 Screen 생성 순서에 의존한다. 모든 Screen을 먼저 생성한 후, 2nd pass로 `next_screen_id`를 채우는 방식을 권장한다.

---

### Step 7: Organism 도출

**로직**: Function의 세부 기능 구성에서 키워드 분류 결과 `type == 'UI'`인 항목만 Organism 생성

```python
for function in functions:
    if not function['ui_needed']:
        continue  # UI 세부 기능 없는 Function 제외

    for sub_func in function['sub_functions']:
        if sub_func['type'] != 'UI':  # Backend 및 manual_check 제외
            continue

        organism_id = generate_organism_id(function['function_id'], sub_func['name'])
        organisms.append({
            "organism_id": organism_id,
            "organism_name": sub_func['name'],
            "source_function": function['function_id'],  # 출처 Function ID
            "source_sub_function": sub_func['name'],
            "organism_type": "ui"
        })
```

**핵심**:
- Step 4에서 `classify_ui_backend()` 키워드 분류 완료 → 여기서는 결과만 필터링
- `source_function` 필드를 명시적으로 JSON에 포함 (Writer가 Function 데이터 역참조 시 사용)

---

### Step 8: 영역 그룹핑

기존 로직 유지 (구조 변경 없음):
- 각 Organism을 영역 그룹으로 묶기
- 섹션 유형 판정: `static` / `dynamic`
- 섹션 레이아웃 판정: `vertical` / `horizontal` / `grid`

---

### Step 9: 공유 Organism 식별

기존 로직 유지 (구조 변경 없음):
- 동일 Organism ID가 여러 Usecase에서 사용되는 경우 `shared_organisms` 등록
- 최초 등장 Usecase가 `owner_usecase`

## 출력 형식

분석 설명 없이 JSON만 출력한다.

```json
{
  "module_id": "BIL",
  "source_policy": "policy/converted/청구관리및요금수납_정책서.md",
  "design_principles": [
    {
      "name": "청구 이해 우선",
      "description": "고객이 납부 전 청구 내역을 충분히 이해할 수 있도록 항목별 상세 안내를 우선 제공한다"
    }
  ],
  "terms": [
    {
      "term_id": "TM-BIL-001",
      "term": "청구",
      "description": "고객에게 일정 기준일과 사용 기간에 따라 이용요금, 할인, 세금 등을 산정하여 납부 대상으로 확정하거나 안내하는 업무"
    }
  ],
  "states": [
    {
      "state_code": "ST-BIL-001",
      "state_name": "청구 미확정",
      "definition": "당월 이용 중이거나 청구 산정이 완료되지 않아 확정 청구금액으로 고지할 수 없는 상태",
      "follow_up": "실시간·예상 요금 확인, 확정 전 유의사항 안내"
    }
  ],
  "state_transitions": [
    {
      "from_state": "청구 미확정",
      "event": "청구 산정 완료",
      "to_state": "청구 확정",
      "criteria": "청구월 기준 확정 금액, 납부기한, 청구 항목을 저장한다. 고객에게 확정 청구금액으로 노출하고 납부 대상 판정을 수행한다."
    }
  ],
  "usecases": [
    {
      "usecase_id": "US-BIL-CHK-001",
      "usecase_name": "청구 요약 확인",
      "actor": "청구 확인자",
      "functions": [
        {
          "function_id": "FN-BIL-COM-001",
          "function_name": "청구 대상·권한 조회",
          "process_id": "PR-BIL-CHK-001-01",
          "ui_needed": true,
          "sub_functions": [
            {"name": "회선 목록 조회", "type": "UI"},
            {"name": "권한 검증", "type": "Backend"}
          ],
          "description": "고객의 청구 대상 회선과 조회 권한을 확인한다",
          "input_info": "고객 식별정보, 로그인 세션, 대표 회선 번호",
          "output_info": "조회 가능 회선 목록, 대표 회선 청구 요약",
          "flow": "(상태) 청구·납부 업무 진입 → (액션) 고객 식별정보 기반 회선 조회 → (결과) 회선 목록 반환",
          "exceptions": "대표 회선 없음: 선택 회선 조회 또는 회선 등록 안내 / 조회 권한 없음: 본인 인증 안내"
        }
      ],
      "screens": [
        {
          "process_id": "PR-BIL-CHK-001-01",
          "screen_id": "NOVA-BIL-PG-001-0",
          "screen_name": "청구 상태 진입 및 대상 회선 확인",
          "screen_path": "청구 관리 > 청구 상태 진입 및 대상 회선 확인",
          "dev_type": "PG",
          "description": "고객이 청구 관리 메뉴에 진입하여 대상 회선을 확인하는 화면",
          "entry_condition": "로그인 사용자 AND 청구 조회 권한 보유",
          "exit_condition": "대상 회선 선택 완료",
          "next_screen_id": "NOVA-BIL-PG-002-0",
          "areas": [
            {
              "area_type": "static",
              "area_description": "대상 회선을 선택하고 청구 상태를 확인하는 영역",
              "container_type": "vertical",
              "section_ids": ["sec-BIL-line-select"]
            }
          ]
        }
      ],
      "sections": [
        {
          "section_id": "sec-BIL-line-select",
          "section_name": "대상 회선 선택",
          "source_function": "FN-BIL-COM-001",
          "display_condition": "항상",
          "owner": true,
          "organism_ids": ["ogn-BIL-line-list"]
        }
      ],
      "organisms": [
        {
          "organism_id": "ogn-BIL-line-list",
          "organism_name": "회선 목록 조회",
          "source_function": "FN-BIL-COM-001",
          "source_sub_function": "회선 목록 조회",
          "display_condition": "항상",
          "owner": true,
          "components": [
            {
              "component_id": "list-cell-line",
              "component_name": "회선 항목",
              "montage_component": "list-cell"
            }
          ]
        }
      ]
    }
  ],
  "shared_sections": [
    {
      "section_id": "sec-BIL-auth",
      "section_name": "본인 인증",
      "owner_usecase": "US-BIL-CHK-001",
      "used_in_usecases": ["US-BIL-CHK-001", "US-BIL-PAY-001"]
    }
  ],
  "shared_organisms": [
    {
      "organism_id": "ogn-BIL-auth-method",
      "organism_name": "본인 인증 수단 선택",
      "owner_usecase": "US-BIL-CHK-001",
      "used_in_usecases": ["US-BIL-CHK-001", "US-BIL-PAY-001"]
    }
  ],
  "policy_groups": [
    {
      "policy_group_id": "PG-BIL-VIEW-001",
      "policy_group_name": "청구 조회 권한 정책",
      "related_functions": ["FN-BIL-COM-001"],
      "policy_items": [
        {
          "policy_item_id": "POL-BIL-VIEW-001-01",
          "policy_name": "조회 가능 회선 범위",
          "policy_value": "대표 회선, 부가 회선, 가족 결합 회선",
          "parsed_value": {
            "type": "list",
            "items": ["대표 회선", "부가 회선", "가족 결합 회선"],
            "display": "대표 회선, 부가 회선, 가족 결합 회선"
          }
        },
        {
          "policy_item_id": "POL-BIL-VIEW-001-02",
          "policy_name": "인증 유효시간",
          "policy_value": "10분",
          "parsed_value": {
            "type": "duration",
            "seconds": 600,
            "display": "10분"
          }
        },
        {
          "policy_item_id": "POL-BIL-VIEW-001-03",
          "policy_name": "최대 조회 시도",
          "policy_value": "최대 5회",
          "parsed_value": {
            "type": "count",
            "max": 5,
            "display": "최대 5회"
          }
        },
        {
          "policy_item_id": "POL-BIL-VIEW-001-04",
          "policy_name": "납부 가능 시간",
          "policy_value": "납부는 24시간 허용을 원칙으로 하되, 금융기관·결제기관·BSS 점검 시간에는 제한한다",
          "parsed_value": {
            "type": "condition",
            "text": "납부는 24시간 허용을 원칙으로 하되, 금융기관·결제기관·BSS 점검 시간에는 제한한다"
          }
        }
      ]
    }
  ]
}
```

## 완료 체크
- [ ] FO Usecase(Actor=고객)만 포함됨, BO Usecase 제외됨
- [ ] 백엔드 전용 Process가 Screen에서 제외됨
- [ ] NNN이 모듈 내 중복 없이 순번 부여됨
- [ ] UI 필요 Function만 Section으로 도출됨
- [ ] UI 요소만 Organism으로 도출됨
- [ ] shared_sections, shared_organisms에 cross-usecase 재사용 요소 등록됨
- [ ] 각 Screen → Area → Section → Organism 연결이 빠짐없이 완성됨
- [ ] `design_principles`, `terms` 배열이 최상위에 포함됨
- [ ] `states`, `state_transitions` 배열이 최상위에 포함됨
- [ ] 각 Function에 `input_info`, `output_info`, `flow`, `exceptions` 포함됨
- [ ] 각 Organism에 `source_function` 포함됨
- [ ] 각 Process에 `description`, `exit_condition`, `prev_process`, `next_process` 포함됨
- [ ] 각 Screen에 `screen_path`, `description`, `exit_condition`, `next_screen_id` 포함됨
- [ ] 각 Policy Item에 `parsed_value` 포함됨
- [ ] UI/Backend 키워드가 `docs/policy-structure.md` 섹션 6에서 로드됨 (하드코딩 없음)
- [ ] 분류 불가 세부 기능의 type이 `manual_check`임 (기본값 UI가 아님)
