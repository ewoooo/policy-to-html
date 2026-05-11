---
오가니즘_ID: ogn-mbr-terms-optional-agree
오가니즘_명: 선택 약관 동의 접수
오가니즘_설명: 마케팅 정보 수신 동의·맞춤형 혜택 제공 동의 등 선택 약관 동의 처리
관련_정책서: POL-MBR-TERM-001-02, POL-MBR-TERM-001-07, POL-MBR-TERM-001-09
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
| ogn-mbr-terms-optional-agree | 선택 약관 동의 접수 | 마케팅 수신·맞춤형 혜택 등 선택 약관 동의 처리 오가니즘 | vertical | 항상 (선택 약관 존재 시) | [영역명] 선택 약관 동의 접수 — 선택 약관 동의 처리<br>[고지:필수\|POL-MBR-TERM-001-02] 마케팅 정보 수신 동의, 맞춤형 혜택 제공 동의 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 선택 약관 체크박스 미선택 상태로 표시 | - |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | checkbox-terms-marketing | 마케팅 정보 수신 동의 | checkbox | small | onChange | setState | termsMarketingAgreed | [정책:POL-MBR-TERM-001-02] 선택 |
| 2 | checkbox-terms-benefit | 맞춤형 혜택 제공 동의 | checkbox | small | onChange | setState | termsBenefitAgreed | [정책:POL-MBR-TERM-001-02] 선택 |
| 3 | text-button-terms-detail | 약관 상세 보기 | text-button | primary | onClick | setState | termsDetailOpen | 약관 전문 펼치기 |
