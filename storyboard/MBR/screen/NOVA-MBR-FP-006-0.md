---
화면_ID: NOVA-MBR-FP-006-0
화면명: 로그인
화면경로: /login
구현유형: FP
관련_정책_그룹: PG-MBR-LOGIN-001 (로그인 계정 상태 확인 및 휴면 해제 진입 정책) / PG-MBR-STAT-001 (회원 상태 조회 및 해석 기준 정책) / PG-MBR-DORM-001 (휴면 해제 진입 판정 기준 정책)
관련_기능: FN-MBR-COM-001 / FN-MBR-DORM-001
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 화면 구성

| no. | 영역 유형 | 영역 설명 | 영역 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버 제어 항목 | 노출 개수 (최소) | 노출 개수 (최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | dynamic | 회원 상태 조회 영역 | vertical | ogn-mbr-member-identifier-check | 회원 식별정보 확인 | 로그인 ID·비밀번호 입력 및 로그인 요청 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용)<br>☑ 순서 | 1 | 1 | 1 | 오류 항목 ogn-mbr-member-status-view로 대체 |
| 2-1 | dynamic | 휴면 감지 및 안내 영역 | vertical | ogn-mbr-login-attempt-confirm | 로그인 시도 확인 | 로그인 계정 존재 확인 안내 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 0 | 1 | 2 | 영역 전체 숨김 |
| 2-2 | dynamic | 휴면 감지 및 안내 영역 | vertical | ogn-mbr-dormant-detect | 휴면 상태 감지 | 휴면 회원 여부 표시 및 안내 이미지 | ☑ 유형(노출 여부) | 0 | 1 | 3 | 영역 전체 숨김 |
| 2-3 | dynamic | 휴면 감지 및 안내 영역 | vertical | ogn-mbr-dormant-release-guide | 휴면 해제 필요 안내 | 휴면 해제 진입 유도 CTA | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 0 | 1 | 4 | 영역 전체 숨김 |
| 3 | dynamic | 다음 가능 업무 안내 영역 | vertical | ogn-mbr-next-action-return | 다음 가능 업무 안내 | 회원 상태별 이동 경로 버튼 제공 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용)<br>☑ 순서 | 0 | 1 | 5 | 영역 전체 숨김 |
| 4 | dynamic | 회원 상태 조회 결과 영역 | vertical | ogn-mbr-member-status-view | 회원 상태 조회 결과 | 상태 판정 결과 및 오류 안내 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 0 | 1 | 6 | 오가니즘 미노출 |

## 화면 전환

| From | → | To | 전환 조건 | 전달 데이터 |
|---|---|---|---|---|
| NOVA-MBR-FP-006-0 | → | NOVA-MBR-AP-007-0 | 회원 상태 휴면 확인 및 휴면 해제 버튼 클릭 | memberStatusCode, sessionId |

## 정책 참조

### States (FN 예외 케이스)

| State | 분류 | UX 처리 | FN Ref |
|-------|------|--------|--------|
| default | 기본 | 로그인 폼 표시 | — |
| dormant_detected | 휴면 감지 | 휴면 안내 영역 노출, 해제 버튼 표시 | FN-MBR-DORM-001 |
| login_fail | 로그인 실패 | 오류 메시지 표시 (최대 5회 재시도) | FN-MBR-COM-001 |
| status_check_error | 상태 조회 실패 | section-message 재시도 안내 노출 | FN-MBR-COM-001 |
| withdrawn | 탈퇴 상태 | 재가입 안내 버튼 노출 | FN-MBR-COM-001 |
| restricted | 가입제한 | 로그인 불가 안내 section-message 노출 | FN-MBR-COM-001 |
