---
오가니즘_ID: ogn-mbr-dormant-detect
오가니즘_명: 휴면 상태 감지
오가니즘_설명: 휴면 회원 여부를 감지하여 휴면 상태 일러스트 이미지와 안내 메시지를 표시하는 오가니즘
관련_정책서: POL-MBR-LOGIN-001-12, POL-MBR-DORM-001-09
연관_설계서: NOVA-MBR-FP-006-0, NOVA-MBR-AP-007-0
사용된_화면: NOVA-MBR-FP-006-0, NOVA-MBR-AP-007-0
관련_정책_그룹: PG-MBR-DORM-001 (휴면 해제 진입 판정 기준 정책)
관련_기능: FN-MBR-DORM-001
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성

| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-dormant-detect | 휴면 상태 감지 | 휴면 계정 확인 시 일러스트 이미지와 안내 문구를 표시하는 오가니즘 | vertical | 조건부 (휴면 계정 확인된 경우) | [영역명] 휴면 상태 감지 — 휴면 회원 여부 표시<br>[상태:loading] skeleton 표시<br>[상태:error] 상태 확인 실패 시 재시도 안내 |

## 케이스 분기

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 휴면 이미지 및 안내 문구 표시 | - |
| loading | API 호출 중 | skeleton 표시 | - |
| error | 상태 확인 실패 | section-message-dormant 오류 안내 노출 | - |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | thumbnail-dormant | 휴면 안내 이미지 | thumbnail | - | - | - | - | 휴면 상태 일러스트 |
| 2 | section-message-dormant | 휴면 상태 안내 문구 | section-message | cautionary | - | - | - | "휴면 상태입니다. 본인인증 후 다시 이용할 수 있습니다." |
