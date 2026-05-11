---
모듈_ID: MBR
컴포넌트_ID: ogn-MBR-list-cell-auth-method
컴포넌트_명: MBR 본인인증 수단 선택 및 인증
컴포넌트_설명: 휴대폰/PASS/공동인증서 중 인증수단을 선택하고 인증번호를 입력·검증하는 영역
관련_정책서: PG-MBR-AUTH-001, PG-MBR-AUTH-002, PG-MBR-AUTH-003, PG-MBR-AUTH-004, PG-MBR-AUTH-005, PG-MBR-AUTH-006
연관_설계서: NOVA-MBR-PG-003-0, NOVA-DORM-PG-002-0
사용된_화면: NOVA-MBR-PG-003-0, NOVA-DORM-PG-002-0
관련_정책_그룹: PG-MBR-AUTH (본인인증)
관련_기능: FN-MBR-COM-002
배포일: 2026-05-11
배포자: hkylee
현재_버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|------|------|
| 오가니즘 ID | ogn-MBR-list-cell-auth-method |
| 오가니즘 명 | MBR 본인인증 수단 선택 및 인증 |
| 오가니즘 설명 | 허용 인증수단(휴대폰/PASS/공동인증서) 목록 표시 후 선택된 수단으로 인증번호 발급·검증. 인증번호 유효시간 3분(POL-MBR-AUTH-003-03), 재요청 쿨다운 60초 / 최대 5회(POL-MBR-AUTH-004-01/02), 실패 최대 5회 / 잠금 10분(POL-MBR-AUTH-005-01/03). 회원 가입(PG-003)과 휴면 해제(DORM-002) 공통 사용. businessType 파라미터로 업무 분기. |
| 영역 레이아웃 | vertical |
| 노출 조건 | 항상 |
| 노출 케이스 | 기본: 인증수단 선택 목록 표시, 인증번호 입력 영역 비활성<br>error: 인증번호 불일치 / 시간 초과 시 오류 안내 및 잔여 횟수 표시<br>blocked: 최대 실패 5회 초과 시 인증 제한 안내, 버튼 disabled, 10분 타이머 시작 |
| 사용된 화면 | NOVA-MBR-PG-003-0 본인인증, NOVA-DORM-PG-002-0 본인인증 (휴면 해제) |
| 관련 정책 그룹 | PG-MBR-AUTH 본인인증 — PG-MBR-AUTH-001~006 |
| 관련 기능 | FN-MBR-COM-002 인증번호 발급·검증 오류 |

## 상태 시나리오

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|------|--------|-------------|------|
| default | 화면 진입 정상 | 인증수단 선택 목록 표시, 인증번호 입력 영역 비활성 | - |
| loading | API 호출 중 | skeleton 표시 | - |
| error | 인증번호 불일치 / 시간 초과 | section-message-auth-error 노출, 잔여 횟수 표시 | setState authErrorVisible |
| blocked | 최대 실패 5회 초과 | 인증 제한 안내, 버튼 disabled, 10분 타이머 시작 | setState authLocked |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|-----|------------|-----------|----------------|---------|--------|------|-------------|------|
| 1 | list-cell-auth-method | 인증수단 선택 목록 | list-cell | - | onClick | setState | selectedAuthMethod | POL-MBR-AUTH-002-01 휴대폰\|PASS\|공동인증서 / POL-MBR-AUTH-002-09 노출 순서 |
| 2 | text-field-auth-code | 인증번호 입력 | text-field | - | onChange | setState | authCode | 인증번호 6자리 숫자(POL-MBR-AUTH-003-01/02) |
| 3 | text-timer | 인증 유효시간 타이머 | text | - | - | - | - | POL-MBR-AUTH-003-03 timerDuration: 180초 |
| 4 | button-auth-request | 인증번호 요청 버튼 | button | solid | onClick | apiCall | - | 최초 요청 버튼 |
| 5 | button-auth-resend | 재요청 버튼 | button | outlined | onClick | apiCall | - | POL-MBR-AUTH-004-01 쿨다운 60초 / POL-MBR-AUTH-004-02 최대 5회 |
| 6 | section-message-auth-error | 인증 오류 안내 | section-message | negative | - | setState | authErrorVisible | POL-MBR-AUTH-005-01 max 5회 / POL-MBR-AUTH-005-03 잠금 10분 |
| 7 | action-area-auth-complete | 인증 완료 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-005-0 | 인증 미완료 시 disabled |
