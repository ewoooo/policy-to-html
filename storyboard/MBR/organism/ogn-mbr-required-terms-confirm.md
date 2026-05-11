---
오가니즘_ID: ogn-mbr-required-terms-confirm
오가니즘_명: 필수 약관 확인
오가니즘_설명: 필수 약관 동의 여부를 검증하고 미동의 시 진행 불가 안내를 표시하는 오가니즘
관련_정책서: POL-MBR-TERM-001-03
연관_설계서: NOVA-MBR-FP-009-0
사용된_화면: NOVA-MBR-FP-009-0
관련_정책_그룹: PG-MBR-TERM-001 (약관 적용 대상 및 동의 조건 정책)
관련_기능: FN-MBR-COM-003
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-required-terms-confirm | 필수 약관 확인 | 필수 약관 동의 여부를 검증하고 미동의 시 진행 불가 안내를 표시하는 오가니즘 | vertical | 항상 | [영역명] 필수 약관 확인 — 필수 약관 동의 여부 검증<br>[상태:error] 필수 미동의 시 진행 불가 안내<br>[고지:필수\|POL-MBR-TERM-001-03] 개정된 필수 약관 동의 필수 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 필수 약관 확인 안내 없음 (동의 전) | - |
| error | 필수 약관 미동의 상태에서 제출 시도 | section-message 진행 불가 안내 표시 | setState |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-required-terms | 필수 약관 미동의 안내 | section-message | negative | - | setState | requiredTermsError | 필수 미동의 시 노출 |
