---
모듈_ID: MBR
컴포넌트_ID: ogn-MBR-text-field-guardian-request
컴포넌트_명: MBR 법정대리인 동의 요청
컴포넌트_설명: 만 14세 미만 고객의 법정대리인 이름·연락처를 입력받고 동의 요청을 발송하는 영역
관련_정책서: PG-MBR-TERM-002
연관_설계서: NOVA-MBR-PG-001-0
사용된_화면: NOVA-MBR-PG-001-0
관련_정책_그룹: PG-MBR-TERM (약관 동의)
관련_기능: FN-MBR-COM-003
배포일: 2026-05-11
배포자: hkylee
현재_버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|------|------|
| 오가니즘 ID | ogn-MBR-text-field-guardian-request |
| 오가니즘 명 | MBR 법정대리인 동의 요청 |
| 오가니즘 설명 | 본인인증 결과 만 14세 미만으로 확인된 고객에게만 노출(dynamic). 법정대리인 이름·연락처 입력 후 동의 요청을 발송. 동의 유효시간 24시간(POL-MBR-TERM-002-05). |
| 영역 레이아웃 | vertical |
| 노출 조건 | 만 14세 미만 고객 |
| 노출 케이스 | 기본: 법정대리인 정보 입력 폼 및 안내 메시지 표시<br>error: 동의 요청 실패 / 유효시간 만료 시 오류 안내 |
| 사용된 화면 | NOVA-MBR-PG-001-0 약관 동의 |
| 관련 정책 그룹 | PG-MBR-TERM 약관 동의 — PG-MBR-TERM-002 |
| 관련 기능 | FN-MBR-COM-003 약관 동의 오류 |

## 상태 시나리오

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|------|--------|-------------|------|
| default | 만 14세 미만 고객 화면 진입 | 법정대리인 정보 입력 폼 및 안내 메시지 표시 | - |
| error | 동의 요청 실패 / 유효시간 만료 | section-message-guardian-info 오류 안내 표시 | apiCall |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|-----|------------|-----------|----------------|---------|--------|------|-------------|------|
| 1 | section-message-guardian-info | 법정대리인 동의 안내 | section-message | info | - | - | - | POL-MBR-TERM-002-01 법정대리인 동의 대상 안내 |
| 2 | text-field-guardian-name | 법정대리인 이름 입력 | text-field | - | onChange | setState | guardianName | - |
| 3 | text-field-guardian-phone | 법정대리인 연락처 입력 | text-field | - | onChange | setState | guardianPhone | - |
| 4 | button-guardian-consent-request | 동의 요청 전송 버튼 | button | solid | onClick | apiCall | - | POL-MBR-TERM-002-05 유효시간 24시간 |
