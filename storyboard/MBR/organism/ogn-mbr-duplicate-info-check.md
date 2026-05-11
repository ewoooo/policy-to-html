---
오가니즘_ID: ogn-mbr-duplicate-info-check
오가니즘_명: 중복 정보 확인
오가니즘_설명: 아이디·이메일·연락처 중복 여부를 확인하고 다음 단계 진행을 제어하는 오가니즘
관련_정책서: POL-MBR-INFO-003-01, POL-MBR-INFO-003-04, POL-MBR-INFO-003-05, POL-MBR-INFO-003-06, POL-MBR-INFO-003-12
연관_설계서: NOVA-MBR-FP-002-0
사용된_화면: NOVA-MBR-FP-002-0
관련_정책_그룹: PG-MBR-INFO-003 (회원 식별정보 중복 확인 정책)
관련_기능: FN-MBR-JOIN-002
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-duplicate-info-check | 중복 정보 확인 | 아이디·이메일·연락처 중복 확인 및 다음 단계 진행 제어 | vertical | 항상 | [영역명] 중복 정보 확인 — 아이디·이메일·연락처 중복 확인<br>[액션:tap 다음] navigate NOVA-MBR-FP-003-0<br>[상태:loading] skeleton 표시<br>[상태:error] 중복 확인 실패: 다음 단계 진행 불가 |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 중복확인 버튼 활성, 다음 버튼 비활성 | - |
| loading | 중복 확인 API 호출 | skeleton 표시 | - |
| error | 중복 발견 또는 조회 실패 | section-message 오류 안내 노출 | apiCall |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | button-id-duplicate-check | 아이디 중복확인 버튼 | button | outlined, primary | onClick | apiCall | - | [정책:POL-MBR-INFO-003-04] 아이디 중복 처리 |
| 2 | section-message-duplicate-error | 중복 안내 메시지 | section-message | cautionary | - | - | - | 중복 발견 시 노출 |
| 3 | action-area-next | 다음 단계 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-FP-003-0 | 검증 완료 시 활성화 |
