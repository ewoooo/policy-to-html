---
오가니즘_ID: ogn-mbr-auth-required-check
오가니즘_명: 본인인증 필요 여부 확인
오가니즘_설명: 휴면 해제 가능 여부 판정 화면에서 본인인증 필요 여부와 관련 안내를 표시하는 오가니즘
관련_정책서: POL-MBR-DORM-001-03, POL-MBR-AUTH-001-02
연관_설계서: NOVA-MBR-AP-007-0
사용된_화면: NOVA-MBR-AP-007-0
관련_정책_그룹: PG-MBR-DORM-001 (휴면 해제 진입 판정 기준 정책)
관련_기능: FN-MBR-DORM-002
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성

| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-auth-required-check | 본인인증 필요 여부 확인 | 휴면 해제 시 본인인증 필수 여부를 항목으로 표시하고 안내 메시지를 제공하는 오가니즘 | vertical | 항상 | [영역명] 본인인증 필요 여부 확인 — 인증 필요 안내<br>[상태:loading] skeleton 표시<br>[상태:error] 확인 실패 시 재시도 안내 |

## 케이스 분기

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 본인인증 필요 항목 및 안내 메시지 표시 | - |
| loading | API 호출 중 | skeleton 표시 | - |
| error | 확인 실패 | section-message-auth-info 재시도 안내 노출 | apiCall |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | list-cell-auth-required | 본인인증 필요 항목 | list-cell | - | - | - | - | 인증 필수 여부 표시 |
| 2 | section-message-auth-info | 본인인증 안내 메시지 | section-message | info | - | - | - | 서버 제어 텍스트 |
