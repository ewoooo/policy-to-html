# 정책서 → 화면설계서(SB) 변환 매핑 규칙

> 정책서의 각 구성 요소를 SDUI 기반 화면설계서(SB)로 변환하는 상세 매핑 규칙

---

## 1. 핵심 매핑 개요

### 1.1 조건부 매핑 규칙 (Actor 기반 필터링)

**SB 생성 범위:**
- **FO (Front Office) Usecase만 SB 생성 대상**: Actor가 "고객"인 Process만 Screen으로 도출
- **BO (Back Office) 제외**: Actor가 "운영자", "BSS", "연계 시스템", "외부 인증기관" 등인 Process는 SB 생성 대상에서 제외

### 1.2 3-Level 구조 매핑

**FO Usecase 내에서:**
- **PR** (Process, Actor=고객) → **Screen**
- **FN** (Function, UI 필요) → **Section**
- **세부 기능 구성** (UI 요소) → **Organism**

### 1.3 상세 매핑 테이블

| 정책서 요소 | 정책서 필드 | SB 타입 | SB 필드 | 변환 규칙 | 예시 |
|------------|------------|---------|---------|----------|------|
| **설계 원칙** | 원칙명, 설명 | 전역 | UX 제약, 필수 안내 패턴 | 원칙 → Screen/Section/Organism 전역 UX 제약으로 적용 | `"결과 실시간 반영"` → 수납 결과 Screen에 실시간 조회 Section 필수 |
| **Actor** | 액터명, 설명 | Screen | 진입 권한, 사용자 분기 | **FO 필터**: Actor=고객만 Screen 도출<br>Actor=운영자/BSS/연계시스템 → Screen 제외 | Actor=고객 → Screen 생성<br>Actor=BSS → Screen 생성 제외 |
| **UseCase** | 유즈케이스명, 설명 | Journey | 화면 그룹, 여정 | FO Usecase → Screen 그룹 도출<br>BO Usecase → Screen 제외 | `US-MBR-CS-001` (고객 탈퇴) → Screen 그룹 생성 |
| **State** | 상태 코드, 전이 기준 | Section/Organism | 상태 표시, 버튼 활성화, 노출 조건 | 상태 코드 → UI 상태 분기<br>전이 이벤트 → 버튼 액션 | `ST-MBR-003` (미납) → 미납 금액 표시 Section + 즉시 납부 버튼 |
| **Process** | 프로세스 ID, 설명, Actor | Screen | 화면 ID | **조건부 1:1**: Actor=고객인 Process만 Screen으로 도출<br>NNN은 모듈 내 고유 순번 | `PR-MBR-CS-001-01` (Actor=고객) → `NOVA-MBR-PG-001-0`<br>`PR-MBR-BS-001-01` (Actor=BSS) → Screen 제외 |
| **Function** | 기능 ID, 세부 기능 구성 | Section | 섹션 ID, 섹션 구성 | **조건부 1:1**: UI 필요한 Function만 Section으로 도출<br>순수 백엔드 Function → Section 제외 | `FN-MBR-COM-001` (본인인증, UI 필요) → `sec-MBR-auth`<br>`FN-MBR-COM-005` (이력 처리, 백엔드만) → Section 제외 |
| **세부 기능 구성** | 세부 기능 항목 | Organism | 오가니즘 구성 | **조건부 1:1**: UI 요소만 Organism으로 도출<br>백엔드 로직 → Organism 제외 | `"약관 동의"` (UI 요소) → `ogn-MBR-terms-agree`<br>`"이력 저장"` (백엔드) → Organism 제외 |
| **Policy Group** | 정책 ID, 정책 항목 | Section/Organism | `[규칙:]` 태그, `display.when` | 정책 그룹 → 노출 조건 집합 | `PG-MBR-AUTH-001` (인증 정책) →<br>`display.when: "인증 수단 = 휴대폰 OR PASS"` |
| **Policy Item** | 정책 항목 ID, 정책 내용 | Organism | `[조건:]` 태그, props 바인딩 | 정책값 → SDUI props 직접 바인딩 | `POL-MBR-AUTH-001-02` (유효시간 10분) →<br>`timerDuration: 600` |
| **Term** | 용어 ID, 용어명, 설명 | 전역 | 용어 설명, 툴팁 | 용어 → UI 텍스트 일관성 유지 | `TM-MBR-001` (휴면 회원) →<br>툴팁: "장기 미이용으로 제한된 계정" |

---

## 2. 변환 플로우 상세

### 2.1 Actor → Screen 진입 권한

**정책서 예시:**
```
| ACT-MBR-001 | 고객 | 회원탈퇴를 신청하는 주체 |
| ACT-MBR-002 | 법정대리인 | 미성년자 대신 탈퇴 동의하는 주체 |
```

**SB 변환:**

| 화면 ID | 화면 명 | 진입 조건 | 비고 |
|---------|---------|----------|------|
| NOVA-MBR-PG-001-0 | 회원탈퇴 | 로그인 사용자 AND 정상 회원 | 고객용 |
| NOVA-MBR-PG-001-1 | 회원탈퇴 (법정대리인) | 로그인 사용자 AND 미성년자 회원 AND 법정대리인 인증 | 법정대리인용 |

---

### 2.2 Process → Screen (핵심)

**정책서 예시:**
```
| PR-MBR-CS-001-01 | 탈퇴 사유 입력 | 고객이 탈퇴 사유를 선택하고 추가 의견 입력 |
| PR-MBR-CS-001-02 | 영향도 확인 | 포인트 소멸, 구독 해지, 할인 상실 안내 |
| PR-MBR-CS-001-03 | 본인 인증 | 휴대폰 본인인증 또는 PASS 인증 |
| PR-MBR-CS-001-04 | 탈퇴 신청 | 탈퇴 신청 완료, 유예 기간 안내 |
```

**SB 변환 (Screen-SB):**

| Process ID | 화면 ID | 화면 명 | DEV_TYPE 판정 |
|-----------|---------|---------|--------------|
| PR-MBR-CS-001-01 | NOVA-MBR-PG-009-0 | 탈퇴 사유 입력 | PG (입력 폼 전체 화면) |
| PR-MBR-CS-001-02 | NOVA-MBR-PG-010-0 | 영향도 확인 | PG (안내 전체 화면) |
| PR-MBR-CS-001-03 | NOVA-MBR-PG-011-0 | 본인 인증 | PG (재사용 Screen 참조) |
| PR-MBR-CS-001-04 | NOVA-MBR-CP-012-0 | 탈퇴 최종 동의 | CP (확인/취소 2버튼 팝업) |

**조건부 1:1 매핑 규칙:**
- **Actor 필터링**: Actor=고객인 Process만 Screen으로 도출
  - Actor=운영자/BSS/연계 시스템/외부 인증기관 → Screen 제외
- **원칙: 1 Process (Actor=고객) = 1 Screen**
- **예외: 외부 시스템 연동(인증, 결제 등) 또는 수단 선택 분기가 있는 경우, 스텝별 Screen 분해 허용**
- **NNN은 모듈 내 고유 순번** (여정 순서가 아닌 식별 번호)
- 백엔드 자동 처리 Process 또는 BO Process는 Screen 제외 (→ 섹션 3.1 참조)

---

### 2.3 Function → Section

**조건부 1:1 매핑 규칙:**
- **UI 필요 Function만 Section으로 도출**
  - UI 필요 판별 키워드: 조회, 선택, 입력, 표시, 확인, 안내, 접수, 설정
  - 백엔드 전용 키워드: 마스킹, 검증, 판정, 처리, 저장, 이력, 알림, 세션, 연동
- **원칙: 1 Function (UI 필요) = 1 Section**
- Section ID 형식: `sec-{MODULE_ID}-{function-name}`

**Section 도출 판정:**

| 판정 | 조건 | 예시 |
|------|------|------|
| **Section으로 도출** | Function에 UI 요소가 필요한 경우 | 약관 동의 처리, 본인인증 수행, 회원정보 입력 |
| **Section 제외** | 순수 백엔드 처리만 필요한 경우 | 회원 검증 (BSS 자동 판정), 마스킹 처리, 이력 저장 |

---

### 2.4 세부 기능 구성 → Organism

**조건부 1:1 매핑 규칙:**
- **세부 기능 구성 중 UI 요소만 Organism으로 도출**
- **원칙: 1 세부 기능 (UI 요소) = 1 Organism**
- Organism ID 형식: `ogn-{MODULE_ID}-{component-name}`

**Organism 도출 판정:**

| 판정 | 조건 | 예시 |
|------|------|------|
| **Organism으로 도출** | 세부 기능이 UI 컴포넌트인 경우 | 약관 목록 표시, 인증번호 입력 폼, 완료 안내 메시지 |
| **Organism 제외** | 세부 기능이 백엔드 로직인 경우 | 회원 상태 조회, 약관 동의 이력 저장, API 호출 |

**UI/백엔드 자동 분류:** `docs/policy-structure.md` 섹션 6 참조

---

### 2.5 Function → Organism 분해 (구버전, 참고용)

**정책서 예시:**
```
| FN-MBR-COM-001 | 본인인증 | 휴대폰 본인인증 또는 PASS 인증 수행 |
세부 기능:
- 인증 수단 선택
- 인증 요청 API
- 인증 결과 검증
- 유효시간 타이머
```

**SB 변환 (Organism-SB):**

**오가니즘 정보:**
| 오가니즘 ID | 오가니즘 명 | 노출 조건 | 컨테이너 유형 |
|------------|-----------|----------|-------------|
| ogn-MBR-auth-method | 본인 인증 수단 선택 | 항상 | vertical |

**컴포넌트 상세:**
| no. | 컴포넌트 ID | 컴포넌트 명 | 이벤트 | 액션 | 비고 |
|-----|------------|-----------|--------|------|------|
| 1 | mlc-auth-phone | 휴대폰 인증 버튼 | onClick | apiCall | /auth/phone |
| 2 | mlc-auth-pass | PASS 인증 버튼 | onClick | apiCall | /auth/pass |
| 3 | atom-timer | 유효시간 타이머 | - | - | 10분 카운트다운 |
| 4 | atom-btn-verify | 인증 확인 버튼 | onClick | apiCall | /auth/verify |

---

### 2.6 Policy → 노출 조건 + 서버 제어

**정책서 예시:**
```
| PG-MBR-AUTH-001 | 인증 정책 | 본인인증 수단과 유효시간 기준 |
정책 항목:
- 인증 수단: 휴대폰, PASS
- 유효시간: 10분
- 재인증 조건: 5회 실패 시 30분 제한
```

**SB 변환:**

| 오가니즘 ID | 오가니즘 명 | 노출 조건 | 서버 제어 항목 |
|------------|-----------|----------|-------------|
| ogn-MBR-auth-method | 본인 인증 | 로그인 사용자 | ☑ 인증 수단<br>☑ 유효시간 |

**정책 항목 → props 매핑:**
| 정책 항목 | 정책값 | props 바인딩 |
|----------|--------|-------------|
| 인증 수단 | 휴대폰, PASS | `{ "bind": "data.authMethods", "default": ["phone", "pass"] }` |
| 유효시간 | 10분 | `{ "bind": "data.authDuration", "default": 600 }` |
| 재인증 조건 | 5회 실패 → 30분 | `{ "bind": "data.maxRetry", "default": 5 }` |

**자동 바인딩 상세 규칙:**

| Policy 값 패턴 | 컴포넌트 타입 | 변환 규칙 | 비고 작성 예시 |
|--------------|-------------|----------|-------------|
| `N분`, `N초` | timer | 초 단위 변환 | `[정책:POL-*] 유효시간 10분 → timerDuration: 600` |
| `A, B, C` | radio, checkbox | 배열 변환 | `[정책:POL-*] 인증 수단: 휴대폰, PASS → options: ["phone", "pass"]` |
| `N회` | text-field, counter | 정수 추출 | `[정책:POL-*] 최대 시도 5회 → maxRetry: 5` |
| `최소 N개`, `최대 N개` | list, grid | min/max 추출 | `[정책:POL-*] 최소 1개, 최대 5개` |
| 조건문 | display.when | 조건식 변환 | `[정책:POL-*] VIP 회원만 노출` |

Writer Agent는 이 규칙을 적용하여 Organism-SB의 비고 컬럼에 Policy 바인딩 정보를 자동 생성한다.

---

## 3. 변환 규칙 상세

### 3.1 Process → Screen 도출

**핵심 원칙: `1 Process = 1 Screen`**

정책서의 프로세스(PR-*) 1개가 Screen-SB 1개에 대응한다. UseCase 단위가 아니라 Process 단위로 화면을 도출한다.

> **예외:** 외부 시스템 연동(인증, 결제 등) 또는 수단 선택 분기가 포함된 Process는 내부 스텝별로 Screen을 분해할 수 있다. 이 경우 하나의 Process ID에서 복수의 Screen이 파생되며, 각 Screen에 모듈 내 고유 NNN을 순번으로 부여한다.

#### 화면 도출 판정 기준

| 판정 | 조건 | 예시 |
|------|------|------|
| **Screen으로 도출** | 고객이 직접 보거나 조작하는 UI가 필요한 프로세스 | 약관 동의, 본인인증, 사유 입력, 결과 안내 |
| **Screen에서 제외** | 백엔드 자동 처리만으로 완결되는 프로세스 | 회원 검증 (BSS 자동 판정), 가입 처리 (계정 생성) |
| **인접 Screen에 합침** | 제외 대상이지만 결과 UI가 필요한 경우, 직후 Screen에 로딩/결과 영역으로 포함 | 회원 검증 → 가입 완료 화면의 로딩 상태로 합침 |

#### DEV_TYPE 결정 기준

> DEV_TYPE 전체 목록 → [`dev-type-list.md`](taxonomy/dev-type-list.md)

| 프로세스 성격 | DEV_TYPE | 판정 근거 |
|-------------|-----------|----------|
| 전체 화면 폼/목록/안내 | `PG` | 하단 네비 포함, 독립 화면 |
| 단계형 플로우 (가입, 인증 등) | `PG` 또는 `FP` | 하단 네비 없이 단계 진행이면 FP |
| 확인/취소 의사 결정 | `CP` | "탈퇴 최종 동의" 등 2버튼 팝업 |
| 상태 알림 (1버튼) | `AP` | "휴면 상태입니다" 등 알림 |

#### 재사용 Screen 규칙

동일한 UI 구조가 context만 다른 경우 (예: 본인인증이 가입/탈퇴/휴면해제에서 반복), **1개 Screen-SB를 작성**하고 다른 화면에서 참조한다.

- Screen-SB 메타데이터에 `재사용 대상` 필드를 추가
- 참조하는 Screen-SB에서 `연관 설계서`로 링크
- context별 차이는 `노출 조건` 또는 `서버 제어 항목`으로 분기

---

### 3.2 변환 단계 요약

| 단계 | 작업 | 기준 |
|------|------|------|
| 1. IA 도출 | 정책서 프로세스(PR-*)를 화면으로 변환 | 원칙: 1 Process = 1 Screen (백엔드 전용 제외)<br>예외: 외부 연동·수단 선택 분기 시 스텝별 분해 |
| 2. 화면 판정 | 각 프로세스의 Screen 도출 여부 결정 | 위 3.1 판정 기준 적용 |
| 3. DEV_TYPE 결정 | 프로세스 성격에 맞는 구현 유형 부여 | 위 3.1 DEV_TYPE 기준 적용 |
| 4. 화면 ID 부여 | NOVA 규칙으로 ID 할당 | 모듈 내 고유 순번으로 NNN 부여 |
| 5. 섹션/Organism 정의 | Function 단위로 Organism 분해 | 섹션 3.3 참조 |
| 6. 갭 식별 | 정책서에 없는 플로우/값/조건 마킹 | G-NN 번호로 추적 |

> 단계별 상세 절차 → `/create-sb` 스킬이 자동 처리

---

### 3.3 Function → Organism/Molecule/Atom 구분

| 기능 크기 | 분류 | 예시 |
|----------|------|------|
| 화면 단위 복합 기능 (2개 이상 세부 기능) | Organism | 인증 수단 + 타이머 + 확인 버튼 |
| 재사용 가능한 UI 블록 (1~2개 세부 기능) | Molecule | 휴대폰 인증 버튼 + 상태 표시 |
| 단일 입력/버튼/텍스트 | Atom | 버튼, 타이머, 텍스트 |

---

### 3.4 Policy → SDUI 필드 매핑

| 정책 유형 | SDUI 필드 | 예시 |
|----------|----------|------|
| 노출 조건 | `display.when` | `"로그인 사용자 AND 정상 회원"` |
| 기준값 (숫자) | props 바인딩 | `timerDuration: 600` |
| 허용 목록 | props 배열 | `authMethods: ["phone", "pass"]` |
| 서버 제어 | 서버 제어 항목 체크 | `☑ 노출 여부` |
| 오류 처리 | 오류 처리 방식 | `영역 숨김`, `대체 UI 표시` |

---

### 3.5 State → UI 상태 관리

| 정책서 요소 | SDUI 매핑 |
|-----------|----------|
| 현재 상태 | `data.status` |
| 전이 이벤트 | `events.onClick` → `apiCall` |
| 다음 상태 | `setResponse` |
| 처리 기준 | `statusCodeHandlers` |

---

## 4. 실전 예시

### 회원탈퇴 정책서 → SB 변환

**정책서:**
- UseCase: `US-MBR-CS-001` (회원 탈퇴 신청)
- Process: 4단계
- Function: 6개
- Policy: 3개 그룹

**SB 변환:**

**Screen-SB 목록:**

| no. | Process ID | 화면 ID | 화면 명 | DEV_TYPE |
|-----|-----------|---------|---------|----------|
| 1 | PR-MBR-CS-001-01 | NOVA-MBR-PG-009-0 | 탈퇴 사유 입력 | PG |
| 2 | PR-MBR-CS-001-02 | NOVA-MBR-PG-010-0 | 영향도 확인 | PG |
| 3 | PR-MBR-CS-001-03 | NOVA-MBR-PG-011-0 | 본인 인증 | PG |
| 4 | PR-MBR-CS-001-04 | NOVA-MBR-CP-012-0 | 탈퇴 최종 동의 | CP |

---

## 5. 변환 체크리스트

**정책서 → SB 변환 시 필수 확인:**
- [ ] UseCase 1개 = Screen 1개 이상 정의됨
- [ ] 각 Screen에 모듈 내 고유 NNN 순번 부여
- [ ] Function 세부 구성 = Organism 컴포넌트 상세 완성
- [ ] Policy 항목 = `display.when` 또는 props 바인딩
- [ ] State 전이 = 이벤트/액션으로 정의
- [ ] 모든 정책 그룹 = 서버 제어 항목 체크
- [ ] Actor 분기 = 진입 조건 명시

---

**버전:** 1.1
**작성일:** 2026-04-30
**참고 문서:**
- `정책서-템플릿.html`
- `sb-writing-rules.md`
- SDUI 스키마 v1.17.0

---

## 6. 세부 기능 구성의 UI/백엔드 자동 분류

### 6.1 분류 목적

Function의 "세부 기능 구성"에서 UI 요소만 Organism으로 도출하고, 백엔드 로직은 제외한다.

### 6.2 UI 요소 키워드 (Organism 생성 대상)

| 카테고리 | 키워드 | 예시 |
|---------|-------|------|
| 표시/조회 | 표시, 조회, 확인, 안내, 제공, 노출, 반환 | 약관 목록 조회, 완료 화면 제공 |
| 입력/선택 | 입력, 접수, 선택, 동의, 수정, 설정 | 개인정보 입력, 약관 동의 접수 |
| 검증(고객) | 검증, 형식, 필수값, 중복 | 입력 형식 검증, 필수값 확인 |
| 요청 | 요청 생성 (화면에서 시작) | 인증 요청 생성 |
| 분기/안내 | 분기, 경로, 감지, 필요 | 휴면 상태 감지, 해제 필요 안내 |

### 6.3 백엔드 로직 키워드 (Organism 제외)

| 카테고리 | 키워드 | 예시 |
|---------|-------|------|
| 저장/기록 | 저장, 이력, 기록, 등록, 업데이트 | 약관 동의 저장, 이력 생성 |
| 검증(시스템) | 판정, 확정, 연결, 매핑, 전환 | 가입 가능 여부 판정, 상태 전환 |
| 처리/계산 | 처리, 계산, 산출, 집계, 누적 | 청구액 계산, 실패 횟수 누적 |
| 보안 | 마스킹, 암호화, 복호화, 파기, 보관 | 개인정보 마스킹, 데이터 파기 |
| 알림/연동 | 알림, 발송, 전송, SMS, 이메일, 연계, API | 알림 발송, 외부 연계 |
| 세션/권한 | 세션, 토큰, 권한, 인가 | 세션 생성, 권한 확인 |
| 템플릿 | 템플릿, 설정값, 기본값 | 알림 템플릿 선택 |

### 6.4 분류 로직

```
각 세부 기능 구성 항목에 대해:

1. UI 키워드 포함?
   YES → Organism 생성
   NO → 2단계

2. 백엔드 키워드 포함?
   YES → Organism 제외
   NO → manual_check_required: true
```

### 6.5 전체 백엔드 Function 처리

세부 기능 구성의 **모든 항목이 백엔드**인 경우:
- Function 자체를 UI 불필요로 판정
- Section 생성 제외
- 인접 Screen의 서버 제어 항목으로 흡수

**예시**: FN-MBR-COM-005 (처리 이력 및 알림 처리)
```
세부 기능 구성:
- 처리 이력 생성  ← 백엔드
- 알림 발송      ← 백엔드
→ Section 생성 안 함
```

