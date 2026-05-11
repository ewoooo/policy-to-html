---
오가니즘_ID: ogn-mbr-auth-result-verify
오가니즘_명: 인증 결과 검증
오가니즘_설명: 입력된 인증번호의 성공·실패·시간초과 결과를 판정하고 다음 단계 진행 여부를 안내한다.
관련_정책서: POL-MBR-AUTH-005-07, POL-MBR-AUTH-003-03, POL-MBR-AUTH-006-01, POL-MBR-AUTH-006-02
연관_설계서: NOVA-MBR-FP-003-0
사용된_화면: NOVA-MBR-FP-003-0
관련_정책_그룹: PG-MBR-AUTH-005 (인증 실패 제한 정책), PG-MBR-AUTH-006 (인증 결과 판정 정책)
관련_기능: FN-MBR-COM-002
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-auth-result-verify | 인증 결과 검증 | 입력된 인증번호의 성공·실패·시간초과 결과를 판정하고 다음 단계 진행 여부를 안내한다. | vertical | 항상 | [영역명] 인증 결과 검증 — 인증 결과 확인 및 다음 단계 진행<br>[액션:tap 인증하기] navigate NOVA-MBR-FP-004-0<br>[상태:loading] skeleton 표시<br>[상태:error] 인증 실패: 입력 정보를 확인한 뒤 다시 시도해 주세요. |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 인증하기 버튼 영역 표시 | - |
| loading | 인증 결과 검증 API 호출 | skeleton 표시 | - |
| error | 인증 실패 또는 시간초과 | section-message 오류 안내 노출 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | action-area-verify | 인증하기 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-FP-004-0 | 인증 성공 시 다음 단계 이동 |
| 2 | section-message-verify-fail | 인증 실패 안내 | section-message | negative | - | - | - | [정책:POL-MBR-AUTH-005-07] 실패 안내 문구 |
| 3 | section-message-verify-timeout | 시간초과 안내 | section-message | cautionary | - | - | - | [정책:POL-MBR-AUTH-003-03] 3분 유효시간 |
