---
오가니즘_ID: ogn-mbr-existing-member-state
오가니즘_명: 기존 회원 상태 확인
오가니즘_설명: 기존 정상 회원이 가입 진행 시 가입 불가 사실을 안내하고 로그인으로 유도한다.
관련_정책서: POL-MBR-JOIN-001-02, POL-MBR-ROUTE-001-02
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
| ogn-mbr-existing-member-state | 기존 회원 상태 확인 | 기존 정상 회원이 가입 진행 시 가입 불가 사실을 안내하고 로그인으로 유도한다. | vertical | 조건부 (기존 회원 상태 분기 안내 필요 시) | [영역명] 기존 회원 상태 확인 — 기존 회원 분기 경로 안내<br>[상태:error] 기존 정상 회원: 가입 진행 불가 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 가입 불가 안내 및 로그인 버튼 표시 | - |
| error | 기존 정상 회원 가입 시도 | section-message 가입 불가 안내 노출 | - |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-join-blocked | 가입 불가 안내 | section-message | negative | - | - | - | [정책:POL-MBR-JOIN-001-02] 기존 회원 로그인 유도 |
| 2 | button-go-login-from-join | 로그인 이동 버튼 | button | solid, primary | onClick | navigate | NOVA-MBR-FP-LOGIN | [정책:POL-MBR-ROUTE-001-02] |
