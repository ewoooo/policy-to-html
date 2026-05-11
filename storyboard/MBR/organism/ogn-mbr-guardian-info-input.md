---
오가니즘_ID: ogn-mbr-guardian-info-input
오가니즘_명: 법정대리인 정보 접수
오가니즘_설명: 미성년자 가입 시 법정대리인 이름·연락처·관계를 입력받아 동의 요청을 발송한다.
관련_정책서: POL-MBR-TERM-002-04, POL-MBR-TERM-002-05, POL-MBR-TERM-002-08
연관_설계서: NOVA-MBR-FP-003-0
사용된_화면: NOVA-MBR-FP-003-0
관련_정책_그룹: PG-MBR-TERM-002 (법정대리인 동의 정책)
관련_기능: FN-MBR-COM-004
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-guardian-info-input | 법정대리인 정보 접수 | 미성년자 가입 시 법정대리인 이름·연락처·관계를 입력받아 동의 요청을 발송한다. | vertical | 조건부 (고객 유형 = 미성년자) | [영역명] 법정대리인 정보 접수 — 법정대리인 이름·연락처·관계 입력<br>[상태:error] 보호자 정보 불일치: 업무 진행 보류<br>[고지:필수\|POL-MBR-TERM-002-04] 법정대리인 본인인증 후 전자 동의 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 (미성년자 조건) | 법정대리인 입력 폼 표시 | - |
| error | 보호자 정보 불일치 또는 동의 요청 실패 | section-message 오류 안내 노출 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | text-field-guardian-name | 법정대리인 이름 입력 | text-field | - | onChange | setState | guardianName | [정책:POL-MBR-TERM-002-08] |
| 2 | text-field-guardian-phone | 법정대리인 연락처 입력 | text-field | - | onChange | setState | guardianPhone | [정책:POL-MBR-TERM-002-08] |
| 3 | select-guardian-relation | 관계 선택 | select | single | onChange | setState | guardianRelation | [정책:POL-MBR-TERM-002-08] |
| 4 | button-request-guardian-consent | 동의 요청 버튼 | button | solid, primary | onClick | apiCall | - | [정책:POL-MBR-TERM-002-05] 24시간 유효 |
