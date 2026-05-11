---
오가니즘_ID: ogn-mbr-member-status-view
오가니즘_명: 회원 상태 조회 결과
오가니즘_설명: 로그인 API 응답 후 회원 상태 판정 결과(정상/휴면/탈퇴/가입제한)를 안내하는 오가니즘
관련_정책서: POL-MBR-STAT-001-01, POL-MBR-STAT-001-10
연관_설계서: NOVA-MBR-FP-006-0
사용된_화면: NOVA-MBR-FP-006-0
관련_정책_그룹: PG-MBR-STAT-001 (회원 상태 조회 및 해석 기준 정책)
관련_기능: FN-MBR-COM-001
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성

| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-member-status-view | 회원 상태 조회 결과 | 로그인 API 응답 후 회원 상태 판정 결과를 표시하는 오가니즘 | vertical | 조건부 (API 응답 후) | [영역명] 회원 상태 조회 결과 — 상태 판정 결과 표시<br>[상태:loading] skeleton 표시<br>[상태:error] 조회 실패 시 재시도 안내 section-message 노출 |

## 케이스 분기

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 상태 안내 메시지 표시 | - |
| loading | API 호출 중 | skeleton 표시 | - |
| error | 조회 실패 | section-message-error 노출 | apiCall |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-status | 회원 상태 안내 메시지 | section-message | info | - | setState | memberStatus | 상태별 안내 텍스트 서버 제어 |
| 2 | section-message-error | 조회 오류 안내 | section-message | negative | - | setState | errorMsg | 조회 실패 시 노출 |
