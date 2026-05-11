---
화면_ID: NOVA-MBR-FP-008-0
화면명: 본인인증
화면경로: /login/dormant-check/identity-verification
구현유형: FP
관련_정책_그룹: PG-MBR-AUTH-001 (본인인증 필수 여부 및 재사용 정책) / PG-MBR-AUTH-002 (업무별 인증수단 정책) / PG-MBR-AUTH-005 (인증 실패 재시도 및 잠금 정책) / PG-MBR-AUTH-006 (외부 인증 결과 판정 및 코드 매핑 정책) / PG-MBR-AUTH-003 (인증번호 생성 및 발급 정책) / PG-MBR-AUTH-004 (인증번호 재요청 정책) / PG-MBR-AUTH-007 (인증 이력 저장 및 보관 정책)
관련_기능: FN-MBR-COM-002
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 화면 구성

| no. | 영역 유형 | 영역 설명 | 영역 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버 제어 항목 | 노출 개수 (최소) | 노출 개수 (최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1-1 | dynamic | 본인인증 처리 영역 | vertical | ogn-mbr-auth-method-select | 인증수단 선택 | 업무구분=휴면해제 기준 인증수단 목록 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용)<br>☑ 순서 | 1 | 1 | 1 | 기본값 표시 |
| 1-2 | dynamic | 본인인증 처리 영역 | vertical | ogn-mbr-auth-request | 인증 요청 | 인증번호 발송 및 입력 확인 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 1 | 1 | 2 | 기본값 표시 |

## 화면 전환

| From | → | To | 전환 조건 | 전달 데이터 |
|---|---|---|---|---|
| NOVA-MBR-FP-008-0 | → | NOVA-MBR-FP-009-0 | 본인인증 완료 (SUCCESS) | authSessionId, authResult |
| NOVA-MBR-FP-008-0 | → | NOVA-MBR-AP-007-0 | 인증 취소 또는 뒤로가기 | - |

## 정책 참조

### States (FN 예외 케이스)

| State | 분류 | UX 처리 | FN Ref |
|-------|------|--------|--------|
| default | 기본 | 인증수단 선택 화면 표시 | — |
| auth_code_sent | 인증번호 발송 | 인증번호 입력 필드 활성화, 3분 타이머 표시 | FN-MBR-COM-002 |
| auth_fail | 인증 실패 | 실패 횟수 포함 오류 안내, 재시도 유도 | FN-MBR-COM-002 |
| auth_limit_exceeded | 실패 한도 초과 | 재시도 제한 안내, 10분 후 자동 해제 | FN-MBR-COM-002 |
| auth_code_expired | 인증번호 만료 | 재발급 안내, 재발송 버튼 활성화 | FN-MBR-COM-002 |
| external_auth_error | 외부 인증기관 오류 | 대체 수단 안내 section-message 노출 | FN-MBR-COM-002 |
