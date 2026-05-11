---
오가니즘_ID: ogn-mbr-dormant-status-view
오가니즘_명: 휴면 회원 상태 조회
오가니즘_설명: 휴면 여부 확인 화면에서 현재 휴면 상태를 이미지와 안내 텍스트로 표시하는 오가니즘
관련_정책서: POL-MBR-STAT-001-05, POL-MBR-DORM-001-01
연관_설계서: NOVA-MBR-AP-007-0
사용된_화면: NOVA-MBR-AP-007-0
관련_정책_그룹: PG-MBR-STAT-001 (회원 상태 조회 및 해석 기준 정책)
관련_기능: FN-MBR-DORM-002
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성

| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-dormant-status-view | 휴면 회원 상태 조회 | 휴면 여부 확인 화면에서 현재 휴면 상태 이미지 및 안내 텍스트를 표시하는 오가니즘 | vertical | 항상 | [영역명] 휴면 회원 상태 조회 — 현재 휴면 상태 표시<br>[상태:loading] skeleton 표시<br>[상태:error] 조회 실패 시 재시도 안내 |

## 케이스 분기

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 휴면 상태 이미지 및 안내 텍스트 표시 | - |
| loading | API 호출 중 | skeleton 표시 | - |
| error | 조회 실패 | section-message-dormant-status 재시도 안내 노출 | apiCall |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | thumbnail-dormant-status | 휴면 상태 이미지 | thumbnail | - | - | - | - | 휴면 상태 일러스트 |
| 2 | section-message-dormant-status | 휴면 상태 안내 | section-message | cautionary | - | - | - | 서버 제어 텍스트 |
