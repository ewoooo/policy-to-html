---
오가니즘_ID: ogn-mbr-rejoin-limit-check
오가니즘_명: 재가입 제한 확인
오가니즘_설명: 재가입 제한 대상 고객에게 제한 사유를 안내하고 판정 실패 시 재시도를 제공한다.
관련_정책서: POL-MBR-JOIN-001-09, POL-MBR-JOIN-001-10, POL-MBR-JOIN-001-11
연관_설계서: NOVA-MBR-FP-004-0
사용된_화면: NOVA-MBR-FP-004-0
관련_정책_그룹: PG-MBR-JOIN-001 (신규가입 가능 여부 판정 정책), PG-MBR-ROUTE-001 (회원 경로 분기 정책)
관련_기능: FN-MBR-JOIN-003
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-rejoin-limit-check | 재가입 제한 확인 | 재가입 제한 대상 고객에게 제한 사유를 안내하고 판정 실패 시 재시도를 제공한다. | vertical | 조건부 (재가입 제한 대상 확인 필요 시) | [영역명] 재가입 제한 확인 — 재가입 가능 여부 및 제한 안내<br>[상태:error] 재가입 제한 존재: 제한 사유 안내 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 재가입 제한 안내 및 재시도 버튼 표시 | - |
| error | 재가입 제한 판정 또는 판정 시스템 오류 | section-message 오류 안내 노출 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-rejoin-limit | 재가입 제한 안내 | section-message | cautionary | - | - | - | [정책:POL-MBR-JOIN-001-11] 제한 사유 코드 |
| 2 | button-retry-eligibility | 재시도 버튼 | button | outlined, primary | onClick | apiCall | - | [정책:POL-MBR-JOIN-001-10] 판정 실패 재시도 |
