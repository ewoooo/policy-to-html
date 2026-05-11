---
화면_ID: NOVA-MBR-FP-003-0
화면명: 본인인증
화면경로: /join/terms → /join/info → /join/auth
구현유형: FP
관련_정책_그룹: PG-MBR-AUTH-001 (본인인증 적용 정책), PG-MBR-AUTH-002 (인증수단 정책), PG-MBR-AUTH-003 (인증번호 발급 정책), PG-MBR-AUTH-004 (인증번호 재요청 정책), PG-MBR-AUTH-005 (인증 실패 제한 정책), PG-MBR-AUTH-006 (인증 결과 판정 정책), PG-MBR-TERM-002 (법정대리인 동의 정책)
관련_기능: FN-MBR-COM-002, FN-MBR-COM-004
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 화면 구성
| no. | 영역 유형 | 영역 설명 | 영역 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버 제어 항목 | 노출 개수 (최소) | 노출 개수 (최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1-1 | dynamic | 본인인증 처리 영역 | vertical | ogn-mbr-auth-method-select | 인증수단 확인 | 업무별 허용 인증수단 목록 표시 및 선택 | ☑ 유형(노출 여부)<br>☑ 순서 | 1 | 3 | 1 | 기본값 표시 |
| 1-2 | dynamic | 본인인증 처리 영역 | vertical | ogn-mbr-auth-request | 인증 요청 생성 | 인증번호 발송 및 입력 폼 | ☑ 유형(노출 여부)<br>☑ 순서 | 1 | 3 | 2 | 기본값 표시 |
| 1-3 | dynamic | 본인인증 처리 영역 | vertical | ogn-mbr-auth-result-verify | 인증 결과 검증 | 인증 결과 확인 및 다음 단계 진행 | ☑ 유형(노출 여부)<br>☑ 순서 | 1 | 3 | 3 | 기본값 표시 |
| 2-1 | dynamic | 법정대리인 동의 처리 영역 | vertical | ogn-mbr-minor-check | 미성년자 여부 확인 | 만 14세 미만 고객 대상 법정대리인 동의 안내 | ☑ 유형(노출 여부) | 0 | 1 | 1 | 오가니즘 미노출 |
| 2-2 | dynamic | 법정대리인 동의 처리 영역 | vertical | ogn-mbr-guardian-info-input | 법정대리인 정보 접수 | 법정대리인 이름·연락처·관계 입력 폼 | ☑ 유형(노출 여부) | 0 | 1 | 2 | 오가니즘 미노출 |
| 2-3 | dynamic | 법정대리인 동의 처리 영역 | vertical | ogn-mbr-guardian-consent-result | 동의 결과 확인 | 법정대리인 동의 대기 및 결과 표시 | ☑ 유형(노출 여부) | 0 | 1 | 3 | 오가니즘 미노출 |

## 화면 전환
| From | → | To | 전환 조건 | 전달 데이터 |
|---|---|---|---|---|
| NOVA-MBR-FP-003-0 | → | NOVA-MBR-FP-004-0 | 본인인증 성공 | authSessionId, CI, DI |

## 정책 참조

### States (FN 예외 케이스)
| State | 분류 | UX 처리 | FN Ref |
|---|---|---|---|
| default | 기본 | — | — |
| auth_number_expired | 인증번호 만료 | 재발급 안내 노출 | FN-MBR-COM-002 |
| auth_limit_exceeded | 인증 실패 한도 초과 | 재시도 제한, 대기 안내 | FN-MBR-COM-002 |
| external_auth_error | 외부 인증기관 오류 | 대체 수단 안내 | FN-MBR-COM-002 |
| guardian_auth_fail | 법정대리인 인증 실패 | 정보 수정 안내 | FN-MBR-COM-004 |
| guardian_consent_expired | 법정대리인 동의 유효시간 만료 | 재요청 안내 | FN-MBR-COM-004 |
| guardian_info_mismatch | 보호자 정보 불일치 | 업무 진행 보류 안내 | FN-MBR-COM-004 |
