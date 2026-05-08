---
screen_id: NOVA-MBR-PG-001-0
process_id: PR-MBR-CS-001-01
writer: "(auto)"
---

# 화면 정보

- **모듈 코드**: MBR
- **화면 이름** (영문 kebab-case): terms-agreement
- **화면 한글명**: 약관 동의
- **출처**: PR-MBR-CS-001-01
- **User Flow 내 위치**: 회원 가입 > 약관 동의

# 컨텍스트

- **UX 단계**: 5 실행
- **사용자 상황**: 회원 가입 시작 상태 (미로그인 고객). 회원 가입을 위해 필수·선택 약관에 동의하는 단계.
- **사용자 task**: 필수·선택 약관 동의 정보 입력 완료
- **가능 케이스**:
  - 정상: 필수 약관 전체 동의 후 다음 단계 진행
  - 오류: 약관 버전 불일치 시 최신 약관 재동의 요청 / 필수 약관 미동의 시 다음 단계 진행 불가 / 동의 저장 실패 시 재시도 요청
  - 조건부: 만 14세 미만 고객 진입 시 법정대리인 동의 요청 영역 추가 노출
- **정보 위계**:
  1. 화면 인지 (section-header)
  2. 약관 목록 전체 표시 및 전체동의 (P0)
  3. 법정대리인 동의 요청 — 만 14세 미만 조건부 (P1)
  4. 하단 CTA 다음 버튼 (P0)

- **화면 sketch**:
  ```
  ┌─────────────────────────────┐
  │[0] ← 약관 동의               │
  ├─────────────────────────────┤
  │[1-1]                        │
  │  ☑ 전체 동의                 │
  │  ☑ 서비스 이용약관 (필수) ›   │
  │  ☑ 개인정보 처리방침 (필수) › │
  │  □ 마케팅 정보 수신 (선택) ›  │
  ├─────────────────────────────┤
  │[2-1] ▲ 만 14세 미만 시 노출  │
  │  법정대리인 이름 / 연락처     │
  │  법정대리인 동의 요청         │
  ├─────────────────────────────┤
  │[1-2]        [ 다음 ]         │
  └─────────────────────────────┘
  ```

- **상태 시나리오**:
  | 상태 | 트리거 | 시각/액션 |
  |---|---|---|
  | default | 화면 진입 정상 | 약관 목록 표시, 전체동의 체크박스 미선택 |
  | loading | 약관 목록 API 호출 중 | skeleton 표시 |
  | error | 약관 버전 불일치 / 저장 실패 | section-message 오류 안내 |
  | blocked | 필수 약관 미동의 상태에서 다음 버튼 탭 | 다음 버튼 disabled 유지 또는 오류 안내 |

# 기능 목록

## 기능 1: 약관 동의 처리

- **설명**: [조건] 회원 가입 시작 상태 (미로그인 고객) / [출력] 약관 동의 완료 여부, 선택 약관 동의 값
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행

| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 1-1 | dynamic | 약관 동의 영역 | vertical | 노출 여부, 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |
| 1-2 | dynamic | 약관 동의 영역 | vertical | - | 1 | 1 | 2 | 기본값 표시 |

### Organism: ogn-MBR-terms-agree (약관 동의)

- **노출 조건**: 항상
- **서버 제어 항목**: 노출 여부, 텍스트 내용

**노출 케이스**:
```
[영역명] 약관 동의 — 필수·선택 약관 목록 및 전체 동의
[액션:tap 전체동의 체크박스] setState allTermsChecked
[액션:tap 개별약관 체크박스] setState termChecked
[액션:tap 약관 상세보기] setState accordionExpanded
[상태:loading] skeleton 표시
[상태:error] 약관 버전 불일치 / 동의 저장 실패 안내
[고지:필수|POL-MBR-TERM-001-01] 필수 약관 목록
[고지:사용성|POL-MBR-TERM-001-02] 선택 약관 목록
[고지:필수|POL-MBR-TERM-001-06] 필수 약관 미동의 시 진행 불가
[고지:사용성|POL-MBR-TERM-001-08] 전체 동의 범위
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | checkbox-all-terms | 전체 동의 체크박스 | checkbox | medium | onChange | setState | allTermsChecked | [정책:POL-MBR-TERM-001-08] 전체 동의 범위 |
| 2 | checkbox-required-term | 필수 약관 체크박스 | checkbox | small | onChange | setState | termChecked | [정책:POL-MBR-TERM-001-01] 필수 약관 목록 |
| 3 | accordion-term-detail | 약관 상세 펼치기 | accordion | - | onClick | setState | accordionExpanded | 약관 전문 인라인 펼침 |
| 4 | checkbox-optional-term | 선택 약관 체크박스 | checkbox | small | onChange | setState | termChecked | [정책:POL-MBR-TERM-001-02] 선택 약관 목록 |
| 5 | section-message-terms-error | 약관 오류 안내 | section-message | negative | - | setState | termsErrorVisible | 약관 버전 불일치 또는 저장 실패 시 노출 |

### Organism: ogn-MBR-terms-cta (약관 동의 CTA)

- **노출 조건**: 항상
- **서버 제어 항목**: -

**노출 케이스**:
```
[영역명] 약관 동의 CTA — 다음 단계 이동
[액션:tap 다음 버튼] navigate NOVA-MBR-PG-002-0
[조건:필수 약관 미동의] 다음 버튼 disabled 처리
[고지:필수|POL-MBR-TERM-001-06] 필수 약관 미동의 시 진행 불가
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | action-area-next | 다음 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-002-0 | [정책:POL-MBR-TERM-001-06] 필수 약관 미동의 시 disabled |

---

## 기능 2: 법정대리인 동의 요청

- **설명**: [조건] 만 14세 미만 고객 진입 시 / [출력] 법정대리인 동의 요청 완료 여부
- **우선순위**: P1
- **노출 방식**: dynamic

### Screen-SB 행

| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 2-1 | dynamic | 법정대리인 동의 영역 | vertical | 노출 여부 | 0 | 1 | 3 | 오류 항목 미노출 |

### Organism: ogn-MBR-legal-guardian-request (법정대리인 동의 요청)

- **노출 조건**: 만 14세 미만 고객
- **서버 제어 항목**: 노출 여부

**노출 케이스**:
```
[영역명] 법정대리인 동의 요청 — 만 14세 미만 고객 대상
[조건:만 14세 미만] 법정대리인 동의 요청 폼 노출
[액션:tap 동의 요청 버튼] apiCall
[자동:timer 24시간] 만료 시 재요청 필요
[고지:필수|POL-MBR-TERM-002-01] 법정대리인 동의 대상 (만 14세 미만)
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-guardian-info | 법정대리인 동의 안내 | section-message | info | - | - | - | [정책:POL-MBR-TERM-002-01] 법정대리인 동의 대상 안내 |
| 2 | text-field-guardian-name | 법정대리인 이름 입력 | text-field | - | onChange | setState | guardianName | 법정대리인 이름 입력 필드 |
| 3 | text-field-guardian-phone | 법정대리인 연락처 입력 | text-field | - | onChange | setState | guardianPhone | 법정대리인 연락처 입력 필드 |
| 4 | button-guardian-consent-request | 동의 요청 전송 버튼 | button | solid | onClick | apiCall | - | [정책:POL-MBR-TERM-002-05] timerDuration: 86400 |
