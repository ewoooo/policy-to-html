---
오가니즘_ID: ogn-mbr-existing-member-check
오가니즘_명: 기존 회원 여부 확인
오가니즘_설명: 기존 회원(정상·휴면·탈퇴·제한) 식별 결과를 안내하고 후속 경로로 유도하는 오가니즘
관련_정책서: POL-MBR-INFO-003-07, POL-MBR-INFO-003-08, POL-MBR-INFO-003-09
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
| ogn-mbr-existing-member-check | 기존 회원 여부 확인 | 기존 회원 식별 결과 안내 및 후속 경로 유도 오가니즘 | vertical | 조건부 (기존 회원 식별 시) | [영역명] 기존 회원 여부 확인 — 기존 회원 식별 결과 안내<br>[상태:loading] skeleton 표시<br>[상태:error] 휴면 회원: 휴면 해제 안내 / 재가입 제한 대상: 제한 안내 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 미가입 정상 진입 시 미노출 | - |
| loading | 회원 상태 API 조회 | skeleton 표시 | - |
| error | 기존 회원(휴면·탈퇴·제한) 식별 | section-message 안내 및 분기 버튼 노출 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-member-status | 회원 상태 안내 | section-message | cautionary | - | - | - | 휴면·탈퇴·제한 안내 |
| 2 | button-dormant-release | 휴면 해제 이동 버튼 | button | solid, primary | onClick | navigate | NOVA-MBR-FP-DORMANT | [정책:POL-MBR-INFO-003-08] |
