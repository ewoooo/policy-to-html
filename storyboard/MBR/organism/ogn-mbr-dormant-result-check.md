---
오가니즘_ID: ogn-mbr-dormant-result-check
오가니즘_명: 해제 결과 확인
오가니즘_설명: 휴면 해제 처리 결과를 표시하고 조회 실패 시 오류 안내를 제공하는 오가니즘
관련_정책서: POL-MBR-DORM-004-01
연관_설계서: NOVA-MBR-AP-010-0
사용된_화면: NOVA-MBR-AP-010-0
관련_정책_그룹: PG-MBR-DORM-004 (휴면 해제 완료 안내 정책)
관련_기능: FN-MBR-DORM-004
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-dormant-result-check | 해제 결과 확인 | 휴면 해제 처리 결과를 표시하고 조회 실패 시 오류 안내를 제공하는 오가니즘 | vertical | 항상 | [영역명] 해제 결과 확인 — 휴면 해제 처리 결과 표시<br>[상태:loading] skeleton 표시 (PR-005 처리 중)<br>[상태:error] 결과 조회 실패 시 해제 상태 재조회 안내 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 완료 이미지 및 해제 결과 안내 표시 | - |
| loading | PR-005 처리 중 | skeleton 표시 | - |
| error | 결과 조회 실패 | section-message 오류 안내 표시 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | thumbnail-complete | 완료 이미지 | thumbnail | - | - | - | - | 휴면 해제 완료 일러스트 |
| 2 | section-message-release-result | 해제 결과 안내 | section-message | positive | - | - | - | 해제 완료 시각 / 복원 범위 텍스트 서버 제어 |
| 3 | section-message-result-error | 결과 조회 오류 안내 | section-message | negative | - | apiCall | - | 조회 실패 시 노출 |
