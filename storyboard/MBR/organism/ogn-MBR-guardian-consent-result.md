---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-guardian-consent-result
컴포넌트 명: 동의 결과 확인
컴포넌트 설명: 법정대리인 동의 요청 발송 후 동의 완료 여부를 확인하고 안내하는 오가니즘
관련 정책서: PG-MBR-TERM-002
연관 설계서: NOVA-MBR-PG-001-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|---|---|
| 오가니즘 ID | ogn-MBR-guardian-consent-result |
| 오가니즘 명 | 동의 결과 확인 |
| 오가니즘 설명 | 법정대리인 동의 완료 여부를 고객에게 안내하는 영역 |
| 영역 레이아웃 | vertical |
| 노출 조건 | 동의 요청 발송 후 |
| 노출 케이스 | [상태:pending] 동의 대기 중 안내 메시지 표시<br>[상태:complete] 동의 완료 긍정 안내<br>[상태:error] 동의 미완료: 다음 단계 진행 불가 안내 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-consent-status | 동의 결과 안내 메시지 | section-message | info | - | - | - | [정책:POL-MBR-TERM-002-06] 동의 미완료: 다음 단계 진행 불가 → blockNextStep: true<br>[정책:POL-MBR-TERM-002-10] 결과 통지 대상: 고객, 법정대리인<br>서버 제어: 동의 완료 여부 |
