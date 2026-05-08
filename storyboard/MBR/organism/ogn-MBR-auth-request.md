---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-auth-request
컴포넌트 명: 인증 요청 생성
컴포넌트 설명: 인증수단 선택 후 인증번호 입력, 유효시간 타이머, 재요청 버튼을 제공하는 오가니즘
관련 정책서: PG-MBR-AUTH-003, PG-MBR-AUTH-004, PG-MBR-AUTH-005
연관 설계서: NOVA-MBR-PG-003-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|---|---|
| 오가니즘 ID | ogn-MBR-auth-request |
| 오가니즘 명 | 인증 요청 생성 |
| 오가니즘 설명 | 인증번호 6자리 입력 필드, 3분 카운트다운 타이머, 재요청 버튼으로 구성된 인증 요청 영역 |
| 영역 레이아웃 | vertical |
| 노출 조건 | 인증수단 선택 후 |
| 노출 케이스 | [상태:default] 인증번호 입력 대기, 타이머 3:00 시작<br>[상태:loading] 인증 요청 API 호출 중 버튼 loading<br>[상태:expired] 인증번호 만료 → 재요청 유도<br>[상태:error] 인증 실패 → section-message negative 표시<br>[상태:limit] 재요청 한도 초과 → 재요청 버튼 비활성화 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | text-field-auth-code | 인증번호 입력 (타이머 포함) | text-field | - | onChange | setState | authCode | [정책:POL-MBR-AUTH-003-01] 인증번호 자리수: 6자리 → codeLength: 6<br>[정책:POL-MBR-AUTH-003-03] 인증번호 유효시간: 3분 → timerDuration: 180<br>서버 제어: 인증번호 유효시간 |
| 2 | button-resend-auth | 재요청 버튼 | button | outlined | onClick | apiCall | - | [정책:POL-MBR-AUTH-004-01] 재요청 가능 시간: 발급 후 60초 → resendAfterSeconds: 60<br>[정책:POL-MBR-AUTH-004-02] 재요청 가능 횟수: 최대 5회 → maxResend: 5<br>[정책:POL-MBR-AUTH-004-04] 재요청 제한 시 처리: 재요청 버튼 비활성화 → disableResendBtn: true<br>서버 제어: 재요청 가능 시간, 재요청 횟수 |
| 3 | button-verify | 인증하기 버튼 | button | solid | onClick | apiCall | - | [정책:POL-MBR-AUTH-001-07] 인증 재사용 유효시간: 10분 → reuseExpirySeconds: 600 |
| 4 | section-message-auth-error | 인증 실패 안내 | section-message | negative | - | - | - | [정책:POL-MBR-AUTH-005-07] 실패 안내 문구: '인증에 실패했습니다. 입력 정보를 확인한 뒤 다시 시도해 주세요.'<br>[정책:POL-MBR-AUTH-005-01] 인증번호 입력 실패 허용 횟수: 최대 5회 |
