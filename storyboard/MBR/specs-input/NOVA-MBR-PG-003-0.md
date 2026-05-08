---
screen_id: NOVA-MBR-PG-003-0
process_id: PR-MBR-CS-001-03
writer: "(auto)"
---

# 화면 정보

- **모듈 코드**: MBR
- **화면 이름** (영문 kebab-case): identity-verification
- **화면 한글명**: 본인인증
- **출처**: PR-MBR-CS-001-03
- **User Flow 내 위치**: 회원 가입 > 약관 동의 > 개인정보 입력 > 본인인증

# 컨텍스트

- **UX 단계**: 5 실행
- **사용자 상황**: 개인정보 입력 완료 후. 본인인증 수단(휴대폰, PASS, 공동인증서)을 선택하고 인증을 완료하는 단계.
- **사용자 task**: 본인인증 완료
- **가능 케이스**:
  - 정상: 인증수단 선택 후 인증번호 입력 또는 PASS/공동인증서 인증 완료
  - 오류: 인증번호 불일치 / 인증 시간 초과 / 최대 실패 초과(10분 제한) / 재요청 쿨다운 중 버튼 비활성화
  - 조건부: 인증수단별 인증 흐름 분기
- **정보 위계**:
  1. 화면 인지 (section-header)
  2. 본인인증 수단 선택 및 인증 (P0)
  3. 하단 CTA 인증 완료 버튼 (P0)

- **화면 sketch**:
  ```
  ┌─────────────────────────────┐
  │[0] ← 본인인증                │
  ├─────────────────────────────┤
  │[1]                          │
  │  ○ 휴대폰 인증               │
  │  ○ PASS 인증                 │
  │  ○ 공동인증서 인증            │
  │                             │
  │  인증번호 입력 필드  [타이머]  │
  │  [인증번호 요청] [재요청]     │
  │  오류: 잔여 횟수 안내         │
  ├─────────────────────────────┤
  │        [ 인증 완료 ]          │
  └─────────────────────────────┘
  ```

- **상태 시나리오**:
  | 상태 | 트리거 | 시각/액션 |
  |---|---|---|
  | default | 화면 진입 정상 | 인증수단 선택 라디오 표시 |
  | loading | 인증 요청 API 호출 중 | skeleton 표시 |
  | error | 인증번호 불일치 / 시간 초과 | section-message 오류 안내, 잔여 횟수 표시 |
  | blocked | 최대 실패 초과 (10분 제한) | 인증 제한 안내, 버튼 disabled |

# 기능 목록

## 기능 1: 본인인증 처리

- **설명**: [조건] 개인정보 입력 완료 후 / [출력] 인증 완료 여부, 본인확인 결과
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행

| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 1 | dynamic | 본인인증 영역 | vertical | 허용 인증수단, 노출 여부, 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |

### Organism: ogn-MBR-auth-method-select (본인인증 수단 선택 및 인증)

- **노출 조건**: 항상
- **서버 제어 항목**: 허용 인증수단, 노출 여부, 텍스트 내용

**노출 케이스**:
```
[영역명] 본인인증 수단 선택 및 인증 — 휴대폰/PASS/공동인증서 선택 및 인증
[액션:tap 인증수단 라디오] setState selectedAuthMethod
[액션:tap 인증번호 요청 버튼] apiCall
[액션:tap 재요청 버튼] apiCall
[액션:tap 인증번호 입력 필드] setState authCode
[자동:timer 3분] 만료 시 재요청 필요
[상태:loading] skeleton 표시
[상태:error] 인증번호 불일치 / 인증 시간 초과 / 잔여 시도 횟수 안내
[상태:blocked] 최대 실패 초과 — 인증 제한 10분
[고지:필수|POL-MBR-AUTH-002-01] 허용 인증수단 (휴대폰, PASS, 공동인증서)
[고지:사용성|POL-MBR-AUTH-003-03] 인증번호 유효시간 3분
[고지:사용성|POL-MBR-AUTH-004-01] 재요청 쿨다운 60초
[고지:사용성|POL-MBR-AUTH-004-02] 재요청 최대 5회
[고지:사용성|POL-MBR-AUTH-005-01] 인증 실패 최대 5회
[고지:사용성|POL-MBR-AUTH-005-03] 인증 제한 10분
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | list-cell-auth-method | 인증수단 선택 목록 | list-cell | - | onClick | setState | selectedAuthMethod | [정책:POL-MBR-AUTH-002-01] 허용 인증수단 options: 휴대폰\|PASS\|공동인증서 |
| 2 | text-field-auth-code | 인증번호 입력 | text-field | - | onChange | setState | authCode | 인증번호 6자리 입력 |
| 3 | text-timer | 인증 유효시간 타이머 | text | - | - | - | - | [정책:POL-MBR-AUTH-003-03] timerDuration: 180 |
| 4 | button-auth-request | 인증번호 요청 버튼 | button | solid | onClick | apiCall | - | 최초 요청 버튼 |
| 5 | button-auth-resend | 재요청 버튼 | button | outlined | onClick | apiCall | - | [정책:POL-MBR-AUTH-004-01] 쿨다운 60초 / [정책:POL-MBR-AUTH-004-02] maxRetry: 5 |
| 6 | section-message-auth-error | 인증 오류 안내 | section-message | negative | - | setState | authErrorVisible | [정책:POL-MBR-AUTH-005-01] max: 5 / [정책:POL-MBR-AUTH-005-03] lockDuration: 600 |
| 7 | action-area-auth-complete | 인증 완료 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-004-0 | 인증 미완료 시 disabled |
