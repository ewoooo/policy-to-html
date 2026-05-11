---
화면_ID: NOVA-MBR-FP-004-0
화면명: 가입 완료
화면경로: /join/terms → /join/info → /join/auth → /join/complete
구현유형: FP
관련_정책_그룹: PG-MBR-STAT-001 (회원 상태 조회 정책), PG-MBR-JOIN-001 (신규가입 가능 여부 판정 정책), PG-MBR-ROUTE-001 (회원 경로 분기 정책), PG-MBR-SESS-001 (가입 완료 세션 전환 정책)
관련_기능: FN-MBR-COM-001, FN-MBR-JOIN-003, FN-MBR-JOIN-005
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 화면 구성
| no. | 영역 유형 | 영역 설명 | 영역 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버 제어 항목 | 노출 개수 (최소) | 노출 개수 (최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1-1 | dynamic | 회원 식별 및 상태 조회 영역 | vertical | ogn-mbr-member-status-display | 회원 식별정보 확인 | 본인인증 결과 기반 회원 상태 표시 | ☑ 유형(노출 여부) | 0 | 1 | 1 | 기본값 표시 |
| 1-2 | dynamic | 회원 식별 및 상태 조회 영역 | vertical | ogn-mbr-member-status-query | 회원 상태 조회 | 상태별 분기 결과 안내 | ☑ 유형(노출 여부) | 0 | 1 | 2 | 기본값 표시 |
| 2-1 | dynamic | 가입 가능 여부 판정 영역 | vertical | ogn-mbr-existing-member-state | 기존 회원 상태 확인 | 기존 회원 분기 경로 안내 | ☑ 유형(노출 여부) | 0 | 1 | 1 | 오가니즘 미노출 |
| 2-2 | dynamic | 가입 가능 여부 판정 영역 | vertical | ogn-mbr-rejoin-limit-check | 재가입 제한 확인 | 재가입 가능 여부 및 제한 안내 | ☑ 유형(노출 여부) | 0 | 1 | 2 | 오가니즘 미노출 |
| 3 | static | 가입 완료 처리 영역 | vertical | ogn-mbr-join-complete-screen | 가입 완료 화면 제공 | 가입 성공 결과 및 후속 액션 안내 | - | - | - | - | 기본값 표시 |

## 화면 전환
| From | → | To | 전환 조건 | 전달 데이터 |
|---|---|---|---|---|
| NOVA-MBR-FP-004-0 | → | NOVA-HOME | 가입 완료 후 홈 이동 | loginSessionId |

## 정책 참조

### States (FN 예외 케이스)
| State | 분류 | UX 처리 | FN Ref |
|---|---|---|---|
| default | 기본 | — | — |
| identifier_mismatch | 식별정보 불일치 | 본인인증 재수행 안내 | FN-MBR-COM-001 |
| status_query_error | 조회 시스템 오류 | 재시도 안내 노출 | FN-MBR-COM-001 |
| existing_member_blocked | 기존 정상 회원 | 가입 진행 불가, 로그인 유도 | FN-MBR-JOIN-003 |
| rejoin_limited | 탈퇴유예 대상 | 철회 또는 재가입 제한 안내 | FN-MBR-JOIN-003 |
| eligibility_error | 판정 시스템 오류 | 재시도 안내 | FN-MBR-JOIN-003 |
| notify_failed | 가입 완료 알림 실패 | 화면 안내 유지 | FN-MBR-JOIN-005 |
| session_create_failed | 세션 생성 실패 | 로그인 재시도 안내 | FN-MBR-JOIN-005 |
