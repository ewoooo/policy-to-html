---
오가니즘_ID: ogn-mbr-login-attempt-confirm
오가니즘_명: 로그인 시도 확인
오가니즘_설명: 로그인 계정의 존재 여부를 확인하고 휴면 계정 진입 시 안내 메시지를 표시하는 오가니즘
관련_정책서: POL-MBR-LOGIN-001-02, POL-MBR-LOGIN-001-06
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
| ogn-mbr-login-attempt-confirm | 로그인 시도 확인 | 휴면 계정 로그인 시도 시 계정 존재 확인 및 안내 오가니즘 | vertical | 조건부 (휴면 계정 로그인 시도 시) | [영역명] 로그인 시도 확인 — 로그인 계정 존재 확인<br>[상태:loading] skeleton 표시<br>[상태:error] 계정 미존재 시 가입 또는 아이디 찾기 안내 |

## 케이스 분기

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 로그인 계정 확인 안내 메시지 표시 | - |
| loading | API 호출 중 | skeleton 표시 | - |
| error | 계정 미존재 | section-message-login-check 오류 안내 노출 | setState |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-login-check | 로그인 계정 확인 안내 | section-message | info | - | setState | loginCheckMsg | 서버 제어 텍스트 |
