---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-guardian-info-input
컴포넌트 명: 법정대리인 정보 접수
컴포넌트 설명: 미성년자 고객의 법정대리인 이름·연락처를 입력받고 동의 요청을 발송하는 오가니즘
관련 정책서: PG-MBR-TERM-002
연관 설계서: NOVA-MBR-PG-001-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|---|---|
| 오가니즘 ID | ogn-MBR-guardian-info-input |
| 오가니즘 명 | 법정대리인 정보 접수 |
| 오가니즘 설명 | 법정대리인 이름·연락처 입력 폼 및 동의 요청 발송 버튼 영역 |
| 영역 레이아웃 | vertical |
| 노출 조건 | 고객 유형 = 미성년자 (만 14세 미만) |
| 노출 케이스 | [상태:default] 법정대리인 정보 입력 폼 노출<br>[상태:loading] 동의 요청 발송 중 버튼 loading<br>[상태:error] 법정대리인 인증 실패: 정보 수정 안내 / 유효시간 만료: 재요청 / 보호자 정보 불일치: 업무 보류 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | text-field-guardian-name | 법정대리인 이름 | text-field | - | onChange | setState | guardianName | [정책:POL-MBR-TERM-002-01] 대상: 만 14세 미만 → display.when: age < 14 |
| 2 | text-field-guardian-phone | 법정대리인 연락처 | text-field | - | onChange | setState | guardianPhone | [정책:POL-MBR-TERM-002-03] 법정대리인 인증수단: 휴대폰 본인인증, PASS 인증 → authMethods: ["phone","pass"] |
| 3 | button-send-consent | 동의 요청 발송 | button | solid | onClick | apiCall | - | 동의 요청 API 호출<br>서버 제어: 동의 요청 상태 |
| 4 | section-message-guardian-info | 동의 유효시간 안내 | section-message | info | - | - | - | [정책:POL-MBR-TERM-002-05] 동의 유효시간: 24시간 → expirySeconds: 86400 |
