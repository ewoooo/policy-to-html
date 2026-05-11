---
오가니즘_ID: ogn-mbr-terms-mandatory-check
오가니즘_명: 필수 약관 확인
오가니즘_설명: 서비스 이용약관·개인정보 수집·이용 동의 등 필수 약관 동의 처리 및 다음 단계 진행 제어
관련_정책서: POL-MBR-TERM-001-01, POL-MBR-TERM-001-06
연관_설계서: NOVA-MBR-FP-001-0
사용된_화면: NOVA-MBR-FP-001-0
관련_정책_그룹: PG-MBR-TERM-001 (약관 동의 적용 정책)
관련_기능: FN-MBR-COM-003
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-terms-mandatory-check | 필수 약관 확인 | 필수 약관 동의 처리 및 다음 단계 진행 제어 오가니즘 | vertical | 항상 | [영역명] 필수 약관 확인 — 필수 약관 동의 처리<br>[액션:tap 다음] navigate NOVA-MBR-FP-002-0<br>[상태:error] 필수 미동의: 진행 불가 안내<br>[고지:필수\|POL-MBR-TERM-001-01] 서비스 이용약관, 개인정보 수집·이용 동의 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 필수 약관 체크박스 미선택 상태, 다음 버튼 비활성 | - |
| error | 필수 약관 미동의 상태에서 다음 시도 | section-message 오류 안내 노출, 버튼 비활성 유지 | - |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | checkbox-terms-service | 서비스 이용약관 동의 | checkbox | medium | onChange | setState | termsServiceAgreed | [정책:POL-MBR-TERM-001-01] 필수 |
| 2 | checkbox-terms-privacy | 개인정보 수집·이용 동의 | checkbox | medium | onChange | setState | termsPrivacyAgreed | [정책:POL-MBR-TERM-001-01] 필수 |
| 3 | section-message-terms-error | 필수 약관 미동의 안내 | section-message | negative | - | - | - | 필수 약관 미동의 시 노출 |
| 4 | action-area-next | 다음 단계 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-FP-002-0 | [정책:POL-MBR-TERM-001-06] 필수 미동의 시 비활성화 |
