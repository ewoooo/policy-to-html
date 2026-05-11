---
오가니즘_ID: ogn-mbr-auth-method-select
오가니즘_명: 인증수단 확인
오가니즘_설명: 업무별 허용 인증수단(휴대폰 본인인증·PASS·공동인증서) 목록을 표시하고 선택을 처리하는 오가니즘
관련_정책서: POL-MBR-AUTH-002-01, POL-MBR-AUTH-002-05, POL-MBR-AUTH-002-06, POL-MBR-AUTH-002-09
연관_설계서: NOVA-MBR-FP-003-0, NOVA-MBR-FP-008-0
사용된_화면: NOVA-MBR-FP-003-0, NOVA-MBR-FP-008-0
관련_정책_그룹: PG-MBR-AUTH-002 (인증수단 정책)
관련_기능: FN-MBR-COM-002
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-auth-method-select | 인증수단 확인 | 업무별 허용 인증수단 목록 표시 및 선택 처리 오가니즘 | vertical | 항상 | [영역명] 인증수단 확인 — 업무별 인증수단 목록 표시<br>[상태:loading] skeleton 표시<br>[상태:error] 외부 인증기관 오류: 대체 수단 안내 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 인증수단 목록 표시 (휴대폰 기본 선택) | - |
| loading | 인증수단 조회 API 호출 | skeleton 표시 | - |
| error | 외부 인증기관 오류 | section-message 대체 수단 안내 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-header-auth | 본인인증 헤더 | section-header | mobile | - | - | - | 인증 안내 제목 |
| 2 | list-cell-auth-phone | 휴대폰 본인인증 선택 | list-cell | - | onClick | setState | selectedAuthMethod | [정책:POL-MBR-AUTH-002-05] 기본 노출 |
| 3 | list-cell-auth-pass | PASS 인증 선택 | list-cell | - | onClick | setState | selectedAuthMethod | [정책:POL-MBR-AUTH-002-01] |
| 4 | list-cell-auth-cert | 공동인증서 선택 | list-cell | - | onClick | setState | selectedAuthMethod | [정책:POL-MBR-AUTH-002-06] 대체 수단 |
