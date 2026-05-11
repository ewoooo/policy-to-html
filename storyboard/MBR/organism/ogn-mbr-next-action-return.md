---
오가니즘_ID: ogn-mbr-next-action-return
오가니즘_명: 다음 가능 업무 안내
오가니즘_설명: 회원 상태(휴면/탈퇴/가입제한)에 따라 다음 가능 업무 버튼을 서버 제어로 노출하는 오가니즘
관련_정책서: POL-MBR-LOGIN-001-03, POL-MBR-LOGIN-001-04, POL-MBR-LOGIN-001-07, POL-MBR-STAT-001-05, POL-MBR-STAT-001-06, POL-MBR-STAT-001-07
연관_설계서: NOVA-MBR-FP-006-0
사용된_화면: NOVA-MBR-FP-006-0
관련_정책_그룹: PG-MBR-LOGIN-001 (로그인 계정 상태 확인 및 휴면 해제 진입 정책)
관련_기능: FN-MBR-COM-001
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성

| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-next-action-return | 다음 가능 업무 안내 | 회원 상태별 이동 경로 버튼을 서버 제어로 제공하는 오가니즘 | vertical | 조건부 (상태 조회 완료 후) | [영역명] 다음 가능 업무 안내 — 업무별 이동 경로 안내<br>[액션:tap 휴면 해제 버튼] navigate NOVA-MBR-AP-007-0<br>[액션:tap 재가입 버튼] navigate -<br>[상태:error] 다음 업무 판정 불가 시 고객센터 안내 |

## 케이스 분기

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 회원 상태에 맞는 버튼 표시 | - |
| error | 판정 불가 | section-message-restrict 노출 (고객센터 안내) | - |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | button-dormant-release | 휴면 해제 버튼 | button | solid, primary | onClick | navigate | NOVA-MBR-AP-007-0 | 휴면 상태일 때만 노출 |
| 2 | button-rejoin | 재가입 안내 버튼 | button | outlined, primary | onClick | navigate | - | 탈퇴 상태일 때만 노출 |
| 3 | section-message-restrict | 가입 불가 안내 | section-message | cautionary | - | - | - | 가입제한 상태 시 노출 |
