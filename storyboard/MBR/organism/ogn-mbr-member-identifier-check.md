---
오가니즘_ID: ogn-mbr-member-identifier-check
오가니즘_명: 회원 식별정보 확인
오가니즘_설명: 로그인 ID·비밀번호를 입력하고 로그인 API를 호출하여 회원 식별정보를 확인하는 오가니즘
관련_정책서: POL-MBR-LOGIN-001-01, POL-MBR-LOGIN-001-05, POL-MBR-LOGIN-001-08, POL-MBR-LOGIN-001-11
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
| ogn-mbr-member-identifier-check | 회원 식별정보 확인 | 로그인 ID·비밀번호 입력 및 로그인 요청 오가니즘 | vertical | 항상 | [영역명] 회원 식별정보 확인 — 식별정보 확인<br>[액션:tap 로그인 버튼] apiCall -<br>[상태:loading] skeleton 표시<br>[상태:error] 식별정보 불일치 시 오류 안내 / 조회 시스템 오류 시 재시도 안내 |

## 케이스 분기

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 로그인 폼 표시, 버튼 활성화 | - |
| loading | 로그인 버튼 클릭 | skeleton 표시, 버튼 비활성화 | apiCall |
| error | 로그인 실패 또는 조회 오류 | section-message-error 노출 | setState |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | text-field-id | 아이디 입력 | text-field | - | onChange | setState | loginId | 로그인 ID 입력 필드 |
| 2 | text-field-password | 비밀번호 입력 | text-field | - | onChange | setState | loginPw | 비밀번호 입력 필드 |
| 3 | action-area-login | 로그인 CTA 영역 | action-area | strong | onClick | apiCall | - | 로그인 버튼 영역 |
| 4 | section-message-error | 로그인 오류 안내 | section-message | negative | - | setState | errorMsg | 오류 시 노출 |
