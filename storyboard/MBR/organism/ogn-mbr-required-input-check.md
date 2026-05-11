---
오가니즘_ID: ogn-mbr-required-input-check
오가니즘_명: 필수 입력값 확인
오가니즘_설명: 아이디·비밀번호·이메일·연락처 필수 입력 폼 및 검증 오가니즘
관련_정책서: POL-MBR-INFO-001-01, POL-MBR-INFO-002-01, POL-MBR-INFO-002-02, POL-MBR-INFO-002-13
연관_설계서: NOVA-MBR-FP-002-0
사용된_화면: NOVA-MBR-FP-002-0
관련_정책_그룹: PG-MBR-INFO-001 (회원 정보 입력 항목 정책)
관련_기능: FN-MBR-JOIN-002
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-required-input-check | 필수 입력값 확인 | 아이디·비밀번호·이메일·연락처 필수 입력 폼 및 검증 | vertical | 항상 | [영역명] 필수 입력값 확인 — 아이디·비밀번호·이메일·연락처 입력 폼<br>[상태:error] 필수값 누락: 다음 단계 진행 불가 안내 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 입력 필드 빈 상태 표시 | - |
| error | 필수값 누락 또는 형식 오류 | section-message 오류 안내 노출 | - |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-header-info | 개인정보 입력 헤더 | section-header | mobile | - | - | - | 섹션 제목 영역 |
| 2 | text-field-id | 아이디 입력 필드 | text-field | - | onChange | setState | userId | [정책:POL-MBR-INFO-002-03] 영문·숫자 6~20자 |
| 3 | text-field-password | 비밀번호 입력 필드 | text-field | - | onChange | setState | userPassword | [정책:POL-MBR-INFO-002-05] 10~20자 3종 조합 |
| 4 | text-field-email | 이메일 입력 필드 | text-field | - | onChange | setState | userEmail | [정책:POL-MBR-INFO-002-07] 이메일 형식 |
| 5 | text-field-phone | 연락처 입력 필드 | text-field | - | onChange | setState | userPhone | [정책:POL-MBR-INFO-002-08] 휴대폰번호 숫자 |
| 6 | section-message-input-error | 입력 오류 안내 | section-message | negative | - | - | - | 검증 실패 시 노출 |
