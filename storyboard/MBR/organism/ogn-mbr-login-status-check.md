---
오가니즘_ID: ogn-mbr-login-status-check
오가니즘_명: 로그인 상태 확인
오가니즘_설명: 기존 로그인 회원이 가입 플로우 진입 시 안내 및 로그인 유도하는 오가니즘
관련_정책서: -
연관_설계서: NOVA-MBR-FP-002-0
사용된_화면: NOVA-MBR-FP-002-0
관련_정책_그룹: PG-MBR-INFO-003 (회원 식별정보 중복 확인 정책)
관련_기능: FN-MBR-JOIN-001
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-login-status-check | 로그인 상태 확인 | 기존 로그인 회원 가입 진입 시 안내 및 로그인 유도 | vertical | 조건부 (기존 로그인 회원 진입 시) | [영역명] 로그인 상태 확인 — 기존 로그인 회원 진입 시 안내<br>[상태:error] 이미 가입된 회원: 로그인 또는 내정보 안내 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 미로그인 정상 진입 시 미노출 | - |
| error | 기존 로그인 회원 진입 | section-message 경고 및 로그인 버튼 노출 | - |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-login-warn | 로그인 상태 경고 | section-message | cautionary | - | - | - | 이미 로그인된 회원 안내 |
| 2 | button-go-login | 로그인 이동 버튼 | button | outlined, primary | onClick | navigate | NOVA-MBR-FP-LOGIN | 기존 회원 로그인 유도 |
