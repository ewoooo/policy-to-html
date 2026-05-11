---
오가니즘_ID: ogn-mbr-terms-list
오가니즘_명: 약관 목록 조회
오가니즘_설명: 회원 가입에 필요한 필수·선택 약관 목록을 조회하여 표시하는 오가니즘
관련_정책서: POL-MBR-TERM-001-01, POL-MBR-TERM-001-02, POL-MBR-TERM-001-08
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
| ogn-mbr-terms-list | 약관 목록 조회 | 회원 가입에 필요한 필수·선택 약관 목록을 조회하여 표시 | vertical | 항상 | [영역명] 약관 목록 조회 — 약관 목록 표시<br>[상태:loading] skeleton 표시<br>[상태:error] 약관 버전 불일치: 최신 약관 재동의 안내<br>[고지:필수\|POL-MBR-TERM-001-01] 회원 가입 필수 약관<br>[고지:필수\|POL-MBR-TERM-001-02] 회원 가입 선택 약관 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 약관 목록 정상 표시 | - |
| loading | API 호출 | skeleton 표시 | - |
| error | 약관 버전 불일치 또는 조회 실패 | section-message 오류 안내 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-header-terms | 약관 목록 헤더 | section-header | mobile | - | - | - | 섹션 제목 영역 |
| 2 | checkbox-all-agree | 전체 동의 체크박스 | checkbox | medium | onChange | setState | allAgreed | [정책:POL-MBR-TERM-001-08] 전체 동의 적용 범위 |
| 3 | list-cell-terms-item | 약관 항목 셀 | list-cell | - | onClick | setState | termsDetail | 약관 전문 보기 링크 포함 |
