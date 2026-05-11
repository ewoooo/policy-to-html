---
오가니즘_ID: ogn-mbr-member-status-display
오가니즘_명: 회원 식별정보 확인
오가니즘_설명: 본인인증 결과 기반으로 회원 상태를 조회하고 조회 결과를 표시한다. 조회 실패 시 재시도 안내.
관련_정책서: POL-MBR-STAT-001-10, POL-MBR-STAT-001-02
연관_설계서: NOVA-MBR-FP-004-0
사용된_화면: NOVA-MBR-FP-004-0
관련_정책_그룹: PG-MBR-STAT-001 (회원 상태 조회 정책)
관련_기능: FN-MBR-COM-001
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-member-status-display | 회원 식별정보 확인 | 본인인증 결과 기반으로 회원 상태를 조회하고 조회 결과를 표시한다. 조회 실패 시 재시도 안내. | vertical | 조건부 (상태 조회 결과 표시 필요 시) | [영역명] 회원 식별정보 확인 — 본인인증 결과 기반 회원 상태 표시<br>[상태:loading] skeleton 표시<br>[상태:error] 식별정보 불일치: 본인인증 재수행 안내 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 상태 조회 중 안내 표시 | - |
| loading | 회원 상태 조회 API 호출 | skeleton 표시 | - |
| error | 식별정보 불일치 또는 조회 실패 | section-message 오류 안내 노출 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-status-loading | 상태 조회 중 안내 | section-message | info | - | - | - | API 조회 중 표시 |
| 2 | section-message-status-error | 조회 실패 안내 | section-message | negative | - | - | - | [정책:POL-MBR-STAT-001-10] 업무 중단 및 오류 안내 |
| 3 | button-retry-status | 재시도 버튼 | button | outlined, primary | onClick | apiCall | - | 조회 실패 시 재시도 |
