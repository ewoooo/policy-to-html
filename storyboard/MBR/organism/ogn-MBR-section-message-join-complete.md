---
모듈_ID: MBR
컴포넌트_ID: ogn-MBR-section-message-join-complete
컴포넌트_명: MBR 가입 완료 안내
컴포넌트_설명: 가입 완료 메시지, 일러스트, 홈 이동 CTA로 구성된 완료 화면 영역
관련_정책서: PG-MBR-SESS-001, PG-MBR-PROF-001
연관_설계서: NOVA-MBR-PG-005-0
사용된_화면: NOVA-MBR-PG-005-0
관련_정책_그룹: PG-MBR-SESS (세션 관리), PG-MBR-PROF (프로필)
관련_기능: FN-MBR-JOIN-005, FN-MBR-COM-006
배포일: 2026-05-11
배포자: hkylee
현재_버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|------|------|
| 오가니즘 ID | ogn-MBR-section-message-join-complete |
| 오가니즘 명 | MBR 가입 완료 안내 |
| 오가니즘 설명 | 가입 완료 후 자동 로그인 세션 생성(POL-MBR-SESS-001-03)되며 표시되는 완료 화면. 완료 일러스트, 환영 메시지(회원명 포함), 홈 이동 CTA로 구성. 세션 전환 실패 시 재로그인 안내 노출. |
| 영역 레이아웃 | vertical |
| 노출 조건 | 항상 |
| 노출 케이스 | 기본: 가입 완료 일러스트 및 환영 메시지 표시, 홈 이동 CTA 활성<br>error: 세션 전환 실패 시 재로그인 안내 메시지 노출 |
| 사용된 화면 | NOVA-MBR-PG-005-0 가입 완료 |
| 관련 정책 그룹 | PG-MBR-SESS 세션 관리 — PG-MBR-SESS-001 / PG-MBR-PROF 프로필 — PG-MBR-PROF-001 |
| 관련 기능 | FN-MBR-JOIN-005 가입 알림 실패 / FN-MBR-COM-006 세션 오류 |

## 상태 시나리오

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|------|--------|-------------|------|
| default | 가입 완료 화면 진입 | 가입 완료 일러스트 및 안내 메시지 표시, 홈 이동 CTA 활성 | - |
| error | 세션 전환 실패 | section-message-session-error 노출 | setState sessionErrorVisible |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|-----|------------|-----------|----------------|---------|--------|------|-------------|------|
| 1 | thumbnail-join-complete | 가입 완료 일러스트 | thumbnail | - | - | - | - | 가입 완료 상태 이미지 |
| 2 | section-message-join-success | 가입 완료 안내 메시지 | section-message | positive | - | - | - | 회원명 포함 환영 문구 |
| 3 | section-message-session-error | 세션 전환 실패 안내 | section-message | negative | - | setState | sessionErrorVisible | 세션 전환 실패 시 재로그인 안내 |
| 4 | action-area-home | 홈으로 이동 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-HOME-0 | POL-MBR-SESS-001-03 가입 완료 후 자동 로그인 |
