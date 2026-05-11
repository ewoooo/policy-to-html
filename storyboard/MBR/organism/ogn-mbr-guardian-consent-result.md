---
오가니즘_ID: ogn-mbr-guardian-consent-result
오가니즘_명: 동의 결과 확인
오가니즘_설명: 법정대리인 동의 대기 상태를 표시하고 동의 완료 또는 만료 결과를 안내한다.
관련_정책서: POL-MBR-TERM-002-05, POL-MBR-TERM-002-06, POL-MBR-TERM-002-09
연관_설계서: NOVA-MBR-FP-003-0
사용된_화면: NOVA-MBR-FP-003-0
관련_정책_그룹: PG-MBR-TERM-002 (법정대리인 동의 정책)
관련_기능: FN-MBR-COM-004
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-guardian-consent-result | 동의 결과 확인 | 법정대리인 동의 대기 상태를 표시하고 동의 완료 또는 만료 결과를 안내한다. | vertical | 조건부 (고객 유형 = 미성년자, 동의 요청 발송 후) | [영역명] 동의 결과 확인 — 법정대리인 동의 대기 및 결과 표시<br>[상태:loading] skeleton 표시<br>[상태:error] 동의 유효시간 만료: 재요청 안내 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 (동의 요청 발송 후) | 동의 대기 안내 메시지 표시 | - |
| loading | 동의 결과 폴링 API 호출 | skeleton 표시 | - |
| error | 동의 유효시간 만료 또는 실패 | section-message 오류 안내 노출 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-consent-pending | 동의 대기 안내 | section-message | info | - | - | - | 동의 대기 상태 안내 |
| 2 | section-message-consent-error | 동의 실패 안내 | section-message | negative | - | - | - | [정책:POL-MBR-TERM-002-06] 동의 미완료 처리 |
| 3 | button-resend-consent | 재요청 버튼 | button | outlined, primary | onClick | apiCall | - | [정책:POL-MBR-TERM-002-09] 완료 전까지 철회 가능 |
