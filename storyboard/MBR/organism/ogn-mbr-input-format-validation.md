---
오가니즘_ID: ogn-mbr-input-format-validation
오가니즘_명: 입력 형식 검증
오가니즘_설명: 아이디·비밀번호·이메일 등 입력값 형식을 실시간으로 검증하고 오류 피드백을 제공하는 오가니즘
관련_정책서: POL-MBR-INFO-002-03, POL-MBR-INFO-002-06, POL-MBR-INFO-002-07, POL-MBR-INFO-002-13
연관_설계서: NOVA-MBR-FP-002-0
사용된_화면: NOVA-MBR-FP-002-0
관련_정책_그룹: PG-MBR-INFO-002 (회원 정보 입력값 검증 정책)
관련_기능: FN-MBR-JOIN-002
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 오가니즘 구성
| 오가니즘 ID | 오가니즘_명 | 오가니즘 설명 | 오가니즘 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-mbr-input-format-validation | 입력 형식 검증 | 아이디·비밀번호·이메일 입력값 실시간 형식 검증 및 오류 피드백 | vertical | 항상 | [영역명] 입력 형식 검증 — 실시간 형식 검증 피드백<br>[상태:error] 검증 실패: 입력값을 다시 확인해 주세요. |

## 케이스 분기
| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 오류 메시지 미노출 상태 | - |
| error | 형식 검증 실패 (입력 중 또는 이동 시도 시) | 해당 항목 section-message 오류 안내 노출 | - |

## 컴포넌트 상세
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-id-error | 아이디 형식 오류 안내 | section-message | negative | - | - | - | [정책:POL-MBR-INFO-002-13] |
| 2 | section-message-pw-error | 비밀번호 형식 오류 안내 | section-message | negative | - | - | - | [정책:POL-MBR-INFO-002-06] |
| 3 | section-message-email-error | 이메일 형식 오류 안내 | section-message | negative | - | - | - | 이메일 형식 위반 시 노출 |
