<!--
===============================================
정책서 문서 템플릿 (Policy Document Template)
===============================================

이 템플릿은 AI가 읽기 쉬운 구조화된 정책 문서 작성을 위한 표준 형식입니다.

## 문서 구조 (Document Structure)
1. Usecase (유즈케이스): 최상위 비즈니스 시나리오
2. Process (프로세스): Usecase를 구성하는 단계별 프로세스
3. Function (기능): Process를 구현하는 세부 기능
4. Policy Group (정책 그룹): Function의 동작을 제어하는 정책 집합
5. Policy Items (정책 항목): 정책의 구체적인 규칙과 값

## 메타데이터 형식 (Metadata Format)
- YAML: 메타데이터 (ID, 명칭, 설명, 관계)
- Table: 상세 정보 (입력/출력, 조건, 처리 흐름)

## 작성 가이드 (Writing Guide)
- {PLACEHOLDER} 형식의 값을 실제 내용으로 교체
- 각 섹션의 YAML과 테이블 모두 작성 필요
- 관계 정의 (관련_기능, 관련_정책_그룹)를 명확히 작성
- Policy Items는 테이블 형식 유지

===============================================
-->

---
유즈케이스_ID: {USECASE_ID}
액터: {ACTOR}
설명: {USECASE_DESCRIPTION}
프로세스 정의 대상: {Y/N}
---

# Usecase: {USECASE_ID}

## Flowchart

```mermaid
graph LR
    Start((시작)) --> P1[{PROCESS_NAME_1}<br/>{PROCESS_ID_1}]
    P1 --> P2[{PROCESS_NAME_2}<br/>{PROCESS_ID_2}]
    P2 --> Decision{조건?}
    Decision -->|예| P3[{PROCESS_NAME_3}<br/>{PROCESS_ID_3}]
    Decision -->|아니요| End((종료))
    P3 --> End
```

## Process: {PROCESS_ID}

```yaml
프로세스_ID: {PROCESS_ID}
프로세스명: {PROCESS_NAME}
설명: {PROCESS_DESCRIPTION}
관련_기능: [{FUNCTION_ID_1}, {FUNCTION_ID_2}, ...]
```

| 항목 | 내용 |
| --- | --- |
| 액터 | {ACTOR} |
| 진입 조건 | {ENTRY_CONDITION} |
| 종료 조건 | {EXIT_CONDITION} |
| 선행 프로세스 | {PRECEDING_PROCESS or "-"} |
| 후행 프로세스 | {FOLLOWING_PROCESS or "-"} |

### Function: {FUNCTION_ID}

```yaml
기능_ID: {FUNCTION_ID}
기능명: {FUNCTION_NAME}
설명: {FUNCTION_DESCRIPTION}
관련_정책_그룹: [{POLICY_GROUP_ID_1}, {POLICY_GROUP_ID_2}, ...]
```

| 항목 | 내용 |
| --- | --- |
| 입력 정보 | {INPUT_INFO} |
| 세부 기능 구성 | {DETAILED_FUNCTIONS} |
| 출력 정보 | {OUTPUT_INFO} |
| 실패/예외 케이스 | {FAILURE_CASES} |

#### Policy Group: {POLICY_GROUP_ID}

```yaml
정책_ID: {POLICY_GROUP_ID}
정책명: {POLICY_GROUP_NAME}
설명: {POLICY_GROUP_DESCRIPTION}
```

| Policy Item ID | 정책 항목명 | 정책 항목 설명 |
| --- | --- | --- |
| {POLICY_ITEM_ID_01} | {POLICY_ITEM_NAME_01} | {POLICY_VALUE_01} |
| {POLICY_ITEM_ID_02} | {POLICY_ITEM_NAME_02} | {POLICY_VALUE_02} |
| {POLICY_ITEM_ID_03} | {POLICY_ITEM_NAME_03} | {POLICY_VALUE_03} |

<!--
===============================================
PLACEHOLDER 설명 (Placeholder Descriptions)
===============================================

### Usecase Level
- {USECASE_ID}: 유즈케이스 ID (예: US-MBR-CS-001)
- {ACTOR}: 주체 (예: 고객, 관리자)
- {USECASE_DESCRIPTION}: 유즈케이스 설명

### Process Level
- {PROCESS_ID}: 프로세스 ID (예: PR-MBR-CS-001-01)
- {PROCESS_NAME}: 프로세스명 (예: 약관 동의)
- {PROCESS_DESCRIPTION}: 프로세스 설명
- {FUNCTION_ID_N}: 관련된 기능 ID 목록
- {ENTRY_CONDITION}: 프로세스 시작 조건
- {EXIT_CONDITION}: 프로세스 종료 조건
- {PRECEDING_PROCESS}: 선행 프로세스 (없으면 "-")
- {FOLLOWING_PROCESS}: 후행 프로세스 (없으면 "-")

### Function Level
- {FUNCTION_ID}: 기능 ID (예: FN-MBR-COM-003)
- {FUNCTION_NAME}: 기능명 (예: 약관 동의 처리)
- {FUNCTION_DESCRIPTION}: 기능 설명
- {POLICY_GROUP_ID_N}: 관련된 정책 그룹 ID 목록
- {INPUT_INFO}: 입력 정보 (쉼표로 구분)
- {DETAILED_FUNCTIONS}: 세부 기능 구성 (쉼표로 구분)
- {OUTPUT_INFO}: 출력 정보 (쉼표로 구분)
- {FAILURE_CASES}: 실패/예외 케이스 (콜론과 쉼표로 구분)

### Policy Group Level
- {POLICY_GROUP_ID}: 정책 그룹 ID (예: PG-MBR-TERM-001)
- {POLICY_GROUP_NAME}: 정책 그룹명
- {POLICY_GROUP_DESCRIPTION}: 정책 그룹 설명
- {POLICY_ITEM_ID_NN}: 정책 항목 ID (예: POL-MBR-TERM-001-01)
- {POLICY_ITEM_NAME_NN}: 정책 항목명
- {POLICY_VALUE_NN}: 정책 항목 값

===============================================
사용 예시 (Usage Example)
===============================================

실제 작성 시 placeholder를 다음과 같이 교체:

{USECASE_ID} → US-MBR-CS-001
{PROCESS_ID} → PR-MBR-CS-001-01
{PROCESS_NAME} → 약관 동의
{FUNCTION_ID} → FN-MBR-COM-003
{POLICY_GROUP_ID} → PG-MBR-TERM-001
{POLICY_ITEM_ID_01} → POL-MBR-TERM-001-01

여러 Process/Function/Policy Group이 있는 경우:
- 동일한 구조를 반복하여 추가
- 계층 관계 유지 (Process > Function > Policy Group)
- YAML 배열에서 관계 명시 (관련_기능, 관련_정책_그룹)

===============================================
-->
