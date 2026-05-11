---
오가니즘_ID: ogn-mbr-dormant-release-eligibility
오가니즘_명: 해제 가능 여부 안내
오가니즘_설명: 휴면 해제 가능/불가 판정 결과를 고객에게 표시하는 오가니즘
관련_정책서: POL-MBR-DORM-001-01, POL-MBR-DORM-001-02, POL-MBR-DORM-001-07
연관_설계서: NOVA-MBR-AP-007-0
사용된_화면: NOVA-MBR-AP-007-0
관련_정책_그룹: PG-MBR-DORM-001 (휴면 해제 진입 판정 기준 정책)
관련_기능: FN-MBR-DORM-002
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-dormant-release-eligibility | 해제 가능 여부 안내 | 휴면 해제 가능/불가 판정 결과를 고객에게 표시하는 오가니즘 | vertical | 항상 (판정 결과 기반) | [영역명] 해제 가능 여부 안내 — 해제 가능/불가 결과 표시<br>[상태:error] 판정 실패 시 재시도 안내 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 해제 가능/불가 안내 메시지 표시 | - |
| error | 판정 실패 | section-message 오류 안내 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-eligibility | 해제 가능 여부 안내 | section-message | info | - | - | - | 가능/불가 텍스트 서버 제어 |
| 2 | section-message-restrict-reason | 해제 불가 사유 안내 | section-message | negative | - | - | - | 해제 불가 시 노출 |
