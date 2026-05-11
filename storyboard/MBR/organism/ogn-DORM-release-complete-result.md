---
모듈_ID: MBR
컴포넌트_ID: ogn-DORM-release-complete-result
컴포넌트_명: DORM 휴면 해제 완료 안내
컴포넌트_설명: 휴면 해제 결과, 복원 범위, 후속 이동 경로를 고객에게 안내하는 완료 화면 영역
관련_정책서: PG-MBR-DORM-004, PG-MBR-SESS-002
연관_설계서: NOVA-DORM-PG-004-0
사용된_화면: NOVA-DORM-PG-004-0
관련_정책_그룹: PG-MBR-DORM (휴면 처리), PG-MBR-SESS (세션 관리)
관련_기능: FN-MBR-COM-006
배포일: 2026-05-11
배포자: hkylee
현재_버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|------|------|
| 오가니즘 ID | ogn-DORM-release-complete-result |
| 오가니즘 명 | DORM 휴면 해제 완료 안내 |
| 오가니즘 설명 | 휴면 해제 완료 즉시 표시(POL-MBR-DORM-004-02). 완료 일러스트, 안내 문구(POL-MBR-DORM-004-12 "휴면 해제가 완료되었습니다. 지금부터 정상적으로 서비스를 이용할 수 있습니다."), 해제 일시·복원 범위(POL-MBR-DORM-004-04), 홈 이동 CTA(POL-MBR-DORM-004-07) 표시. 세션 복구 실패 시 재로그인 안내(POL-MBR-SESS-002-07). |
| 영역 레이아웃 | vertical |
| 노출 조건 | 항상 |
| 노출 케이스 | 기본: 완료 일러스트 및 안내 메시지 표시, 홈 이동 CTA 활성<br>error: 세션 복구 실패 시 재로그인 안내 메시지 노출 |
| 사용된 화면 | NOVA-DORM-PG-004-0 휴면 해제 완료 |
| 관련 정책 그룹 | PG-MBR-DORM 휴면 처리 — PG-MBR-DORM-004 / PG-MBR-SESS 세션 관리 — PG-MBR-SESS-002 |
| 관련 기능 | FN-MBR-COM-006 세션 오류 |

## 상태 시나리오

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|------|--------|-------------|------|
| default | 휴면 해제 완료 | 완료 일러스트 및 안내 메시지 표시, 홈 이동 CTA 활성 | - |
| error | 세션 복구 실패 | section-message-session-error 노출, 재로그인 유도 | setState sessionErrorVisible |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|-----|------------|-----------|----------------|---------|--------|------|-------------|------|
| 1 | thumbnail-dorm-release-complete | 해제 완료 일러스트 | thumbnail | - | - | - | - | 휴면 해제 완료 상태 이미지 |
| 2 | section-message-dorm-success | 해제 완료 안내 메시지 | section-message | positive | - | - | - | POL-MBR-DORM-004-12 안내 문구 |
| 3 | text-dorm-release-info | 해제 시각·복원 범위 | text | - | - | - | - | POL-MBR-DORM-004-04 화면 안내 항목: 정상 회원 전환 완료·서비스 이용 가능 상태·후속 이동 경로 |
| 4 | section-message-session-error | 세션 복구 실패 안내 | section-message | negative | - | setState | sessionErrorVisible | POL-MBR-SESS-002-07 재로그인 유도 |
| 5 | action-area-home | 홈으로 이동 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-HOME-0 | POL-MBR-DORM-004-07 기본 이동 경로: 홈 |
