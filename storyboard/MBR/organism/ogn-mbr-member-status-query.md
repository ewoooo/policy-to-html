---
오가니즘_ID: ogn-mbr-member-status-query
오가니즘_명: 회원 상태 조회
오가니즘_설명: 회원 상태 조회 결과(정상·휴면·탈퇴·가입제한)에 따라 후속 경로를 안내하는 분기 오가니즘이다.
관련_정책서: POL-MBR-STAT-001-04, POL-MBR-STAT-001-05, POL-MBR-STAT-001-06, POL-MBR-STAT-001-07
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
| ogn-mbr-member-status-query | 회원 상태 조회 | 회원 상태 조회 결과(정상·휴면·탈퇴·가입제한)에 따라 후속 경로를 안내하는 분기 오가니즘이다. | vertical | 조건부 (상태 분기 안내 필요 시) | [영역명] 회원 상태 조회 — 상태별 분기 결과 안내<br>[상태:loading] skeleton 표시<br>[상태:error] 조회 시스템 오류: 재시도 안내 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 상태 분기 안내 메시지 표시 | - |
| loading | 회원 상태 조회 API 호출 | skeleton 표시 | - |
| error | 조회 시스템 오류 | section-message 오류 안내 노출 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-member-route | 회원 상태 분기 안내 | section-message | cautionary | - | - | - | [정책:POL-MBR-STAT-001-05] 휴면·탈퇴·제한 안내 |
| 2 | button-go-dormant | 휴면 해제 이동 | button | solid, primary | onClick | navigate | NOVA-MBR-FP-DORMANT | [정책:POL-MBR-STAT-001-05] |
| 3 | button-go-rejoin | 재가입 이동 | button | outlined, primary | onClick | navigate | NOVA-MBR-FP-REJOIN | [정책:POL-MBR-STAT-001-06] |
