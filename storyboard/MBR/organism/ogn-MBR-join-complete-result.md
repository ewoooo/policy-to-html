---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-join-complete-result
컴포넌트 명: 가입 완료 안내
컴포넌트 설명: 가입 완료 메시지, 일러스트, 홈 이동 CTA로 구성된 완료 화면 영역
관련 정책서: PG-MBR-SESS-001, PG-MBR-PROF-001
연관 설계서: NOVA-MBR-PG-005-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |
|---|---|---|---|---|---|
| ogn-MBR-join-complete-result | 가입 완료 안내 | 가입 완료 메시지, 일러스트, 홈 이동 CTA로 구성된 완료 화면 영역 | vertical | 항상 | [영역명] 가입 완료 안내 — 완료 메시지 및 후속 액션<br>[액션:tap 홈으로 이동 버튼] navigate NOVA-MBR-PG-HOME-0<br>[상태:error] 세션 전환 실패 — 재로그인 안내<br>[고지:사용성\|POL-MBR-SESS-001-03] 가입 완료 후 자동 로그인 |

## 상태 시나리오

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|---|---|---|---|
| default | 화면 진입 정상 | 가입 완료 일러스트 및 안내 메시지 표시, 홈 이동 CTA 활성 | - |
| error | 세션 전환 실패 | section-message-session-error 노출 | setState sessionErrorVisible |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | thumbnail-join-complete | 가입 완료 일러스트 | thumbnail | - | - | - | - | 가입 완료 상태 이미지 |
| 2 | section-message-join-success | 가입 완료 안내 메시지 | section-message | positive | - | - | - | 회원명 포함 완료 안내 문구 |
| 3 | section-message-session-error | 세션 전환 실패 안내 | section-message | negative | - | setState | sessionErrorVisible | 세션 전환 실패 시 재로그인 안내 |
| 4 | action-area-home | 홈으로 이동 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-HOME-0 | [정책:POL-MBR-SESS-001-03] 가입 완료 후 자동 로그인 처리 |
