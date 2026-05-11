---
화면_ID: NOVA-MBR-FP-002-0
화면명: 개인정보 입력
화면경로: /join/terms → /join/info
구현유형: FP
관련_정책_그룹: PG-MBR-INFO-001 (회원 정보 입력 항목 정책), PG-MBR-INFO-002 (회원 정보 입력값 검증 정책), PG-MBR-INFO-003 (회원 식별정보 중복 확인 정책)
관련_기능: FN-MBR-JOIN-002, FN-MBR-JOIN-001
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 화면 구성
| no. | 영역 유형 | 영역 설명 | 영역 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버 제어 항목 | 노출 개수 (최소) | 노출 개수 (최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1-1 | static | 회원정보 입력 및 검증 영역 | vertical | ogn-mbr-required-input-check | 필수 입력값 확인 | 아이디·비밀번호·이메일·연락처 필수 입력 폼 | - | - | - | - | 기본값 표시 |
| 1-2 | static | 회원정보 입력 및 검증 영역 | vertical | ogn-mbr-input-format-validation | 입력 형식 검증 | 실시간 형식 검증 피드백 | - | - | - | - | 기본값 표시 |
| 1-3 | static | 회원정보 입력 및 검증 영역 | vertical | ogn-mbr-duplicate-info-check | 중복 정보 확인 | 아이디·이메일·연락처 중복 확인 및 다음 단계 진행 | - | - | - | - | 기본값 표시 |
| 2-1 | dynamic | 가입 진입 조건 확인 영역 | vertical | ogn-mbr-entry-channel-check | 진입 채널 확인 | 채널별 가입 가능 여부 확인 | ☑ 유형(노출 여부) | 0 | 1 | 1 | 오가니즘 미노출 |
| 2-2 | dynamic | 가입 진입 조건 확인 영역 | vertical | ogn-mbr-login-status-check | 로그인 상태 확인 | 기존 로그인 회원 진입 시 안내 | ☑ 유형(노출 여부) | 0 | 1 | 2 | 오가니즘 미노출 |
| 2-3 | dynamic | 가입 진입 조건 확인 영역 | vertical | ogn-mbr-existing-member-check | 기존 회원 여부 확인 | 기존 회원 식별 결과 안내 | ☑ 유형(노출 여부) | 0 | 1 | 3 | 오가니즘 미노출 |
| 2-4 | dynamic | 가입 진입 조건 확인 영역 | vertical | ogn-mbr-join-path-branch | 가입 가능 경로 분기 | 회원 상태별 경로 분기 안내 | ☑ 유형(노출 여부) | 0 | 1 | 4 | 오가니즘 미노출 |

## 화면 전환
| From | → | To | 전환 조건 | 전달 데이터 |
|---|---|---|---|---|
| NOVA-MBR-FP-002-0 | → | NOVA-MBR-FP-003-0 | 필수 입력 완료 및 중복 확인 통과 | userId, userEmail, userPhone |
| NOVA-MBR-FP-002-0 | → | NOVA-MBR-FP-DORMANT | 휴면 회원 식별 | - |

## 정책 참조

### States (FN 예외 케이스)
| State | 분류 | UX 처리 | FN Ref |
|---|---|---|---|
| default | 기본 | — | — |
| required_missing | 필수값 누락 | 다음 단계 진행 불가, 오류 안내 | FN-MBR-JOIN-002 |
| format_invalid | 형식 오류 | 해당 필드 오류 안내 노출 | FN-MBR-JOIN-002 |
| duplicate_found | 중복 정보 발견 | 중복 안내 메시지 노출, 수정 요청 | FN-MBR-JOIN-002 |
| already_member | 이미 가입된 회원 | 로그인 또는 내정보 안내 | FN-MBR-JOIN-001 |
| dormant_member | 휴면 회원 | 휴면 해제 안내 | FN-MBR-JOIN-001 |
| rejoin_limited | 재가입 제한 대상 | 제한 안내 | FN-MBR-JOIN-001 |
