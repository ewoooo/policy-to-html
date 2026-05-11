---
오가니즘_ID: ogn-mbr-join-complete-screen
오가니즘_명: 가입 완료 화면 제공
오가니즘_설명: 가입 성공 결과를 안내하고 자동 로그인 후 홈 이동 또는 세션 오류 시 재로그인을 안내한다.
관련_정책서: POL-MBR-SESS-001-03, POL-MBR-SESS-001-07, POL-MBR-SESS-001-08
연관_설계서: NOVA-MBR-FP-004-0
사용된_화면: NOVA-MBR-FP-004-0
관련_정책_그룹: PG-MBR-SESS-001 (가입 완료 세션 전환 정책)
관련_기능: FN-MBR-JOIN-005
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-join-complete-screen | 가입 완료 화면 제공 | 가입 성공 결과를 안내하고 자동 로그인 후 홈 이동 또는 세션 오류 시 재로그인을 안내한다. | vertical | 항상 (가입 완료 후) | [영역명] 가입 완료 화면 제공 — 가입 성공 결과 및 후속 액션 안내<br>[액션:tap 홈으로] navigate NOVA-HOME<br>[상태:error] 세션 생성 실패: 로그인 재시도 안내 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 (가입 완료) | 완료 일러스트·제목·안내 메시지·홈 이동 버튼 표시 | - |
| error | 세션 생성 실패 | section-message-session-error 노출 | - |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | thumbnail-join-success | 가입 완료 일러스트 | thumbnail | - | - | - | - | 가입 성공 이미지 |
| 2 | section-header-join-complete | 가입 완료 제목 | section-header | mobile | - | - | - | "가입이 완료되었습니다" |
| 3 | section-message-join-success | 가입 완료 안내 | section-message | positive | - | - | - | 완료 안내 메시지 |
| 4 | action-area-go-home | 홈으로 이동 버튼 영역 | action-area | strong | onClick | navigate | NOVA-HOME | 자동 로그인 후 홈 이동 |
| 5 | section-message-session-error | 세션 오류 안내 | section-message | negative | - | - | - | [정책:POL-MBR-SESS-001-08] 세션 생성 실패 처리 |
