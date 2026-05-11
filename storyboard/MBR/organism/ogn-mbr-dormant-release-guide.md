---
오가니즘_ID: ogn-mbr-dormant-release-guide
오가니즘_명: 휴면 해제 필요 안내
오가니즘_설명: 휴면 감지 완료 후 휴면 해제 안내 메시지와 해제 플로우 진입 CTA를 제공하는 오가니즘
관련_정책서: POL-MBR-LOGIN-001-07, POL-MBR-DORM-001-07
연관_설계서: NOVA-MBR-FP-006-0
사용된_화면: NOVA-MBR-FP-006-0
관련_정책_그룹: PG-MBR-LOGIN-001 (로그인 계정 상태 확인 및 휴면 해제 진입 정책)
관련_기능: FN-MBR-DORM-001
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성

| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-dormant-release-guide | 휴면 해제 필요 안내 | 휴면 해제 안내 메시지와 해제 플로우 진입 CTA를 제공하는 오가니즘 | vertical | 조건부 (휴면 감지 완료 후) | [영역명] 휴면 해제 필요 안내 — 휴면 해제 진입 유도<br>[액션:tap 휴면 해제 버튼] navigate NOVA-MBR-AP-007-0<br>[상태:error] 비정상 상태 시 고객센터 안내 |

## 케이스 분기

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 안내 메시지 및 휴면 해제 버튼 표시 | - |
| error | 비정상 상태 | section-message-guide 고객센터 안내 노출 | - |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-guide | 휴면 해제 안내 메시지 | section-message | info | - | - | - | 안내 문구 서버 제어 |
| 2 | action-area-release | 휴면 해제 CTA 영역 | action-area | strong | onClick | navigate | NOVA-MBR-AP-007-0 | 휴면 해제 진입 버튼 |
