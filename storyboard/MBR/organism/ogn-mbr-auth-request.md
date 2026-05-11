---
오가니즘_ID: ogn-mbr-auth-request
오가니즘_명: 인증 요청
오가니즘_설명: 선택된 인증수단 기반으로 인증번호를 발송하고 입력값을 검증하는 오가니즘
관련_정책서: POL-MBR-AUTH-003-01, POL-MBR-AUTH-004-01, POL-MBR-AUTH-005-01
연관_설계서: NOVA-MBR-FP-003-0, NOVA-MBR-FP-008-0
사용된_화면: NOVA-MBR-FP-003-0, NOVA-MBR-FP-008-0
관련_정책_그룹: PG-MBR-AUTH-003 (인증번호 생성 및 발급 정책) / PG-MBR-AUTH-004 (인증번호 재요청 정책) / PG-MBR-AUTH-005 (인증 실패 재시도 및 잠금 정책) / PG-MBR-AUTH-006 (외부 인증 결과 판정 및 코드 매핑 정책)
관련_기능: FN-MBR-COM-002
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-auth-request | 인증 요청 | 선택된 인증수단 기반으로 인증번호를 발송하고 입력값을 검증하는 오가니즘 | vertical | 항상 | [영역명] 인증 요청 — 선택 수단 기반 인증번호 발송 및 입력<br>[액션:tap 인증 요청 버튼] apiCall -<br>[액션:tap 인증 확인 버튼] apiCall -<br>[액션:tap 재발송 버튼] apiCall -<br>[상태:loading] skeleton 표시<br>[상태:error] 인증번호 만료 시 재발급 안내 / 실패 한도 초과 시 재시도 제한 / 외부 인증기관 오류 시 대체 수단 안내 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 인증번호 입력 필드 및 발송 버튼 표시 | - |
| loading | API 호출 | skeleton 표시 | - |
| error | 인증 실패 / 만료 / 기관 오류 | section-message 오류 안내 표시 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | text-field-auth-number | 인증번호 입력 | text-field | - | onChange | setState | authNumber | 6자리 숫자 |
| 2 | button-resend | 인증번호 재발송 | button | outlined, primary | onClick | apiCall | - | 60초 후 활성화, 최대 5회 |
| 3 | action-area-auth-confirm | 인증 확인 CTA 영역 | action-area | strong | onClick | apiCall | - | 인증 결과 검증 |
| 4 | section-message-auth-error | 인증 오류 안내 | section-message | negative | - | setState | authErrorMsg | 실패 횟수 포함 안내 |
| 5 | section-message-auth-info | 인증번호 발송 안내 | section-message | info | - | - | - | 3분 유효시간 안내 |
