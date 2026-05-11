---
모듈_ID: MBR
컴포넌트_ID: ogn-DORM-dormancy-notice
컴포넌트_명: DORM 휴면 감지 안내 및 해제 진입 CTA
컴포넌트_설명: 로그인 시 휴면 계정이 감지되었을 때 휴면 상태 안내 메시지와 해제 진입 CTA를 제공하는 영역
관련_정책서: PG-MBR-LOGIN-001, PG-MBR-DORM-001
연관_설계서: NOVA-DORM-PG-001-0
사용된_화면: NOVA-DORM-PG-001-0
관련_정책_그룹: PG-MBR-LOGIN (로그인), PG-MBR-DORM (휴면 처리)
관련_기능: FN-MBR-COM-001
배포일: 2026-05-11
배포자: hkylee
현재_버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|------|------|
| 오가니즘 ID | ogn-DORM-dormancy-notice |
| 오가니즘 명 | DORM 휴면 감지 안내 및 해제 진입 CTA |
| 오가니즘 설명 | 로그인 시도 중 휴면 상태가 감지된 경우 노출(POL-MBR-LOGIN-001-06). 안내 문구(POL-MBR-LOGIN-001-12), 휴면 전환일·복원 가능 데이터 안내, 해제 시작 버튼 표시. 휴면 해제 불가 상태(탈퇴·가입제한)는 error 상태로 해제 불가 사유 표시 후 CTA 비활성. |
| 영역 레이아웃 | vertical |
| 노출 조건 | 로그인 시 휴면 계정 감지된 경우 |
| 노출 케이스 | 기본: 휴면 안내 메시지 + 휴면 전환일·복원 범위 + 해제 시작 버튼<br>error: 휴면 해제 불가 상태(탈퇴·가입제한) 시 불가 사유 안내, CTA 비활성 |
| 사용된 화면 | NOVA-DORM-PG-001-0 로그인+휴면 감지 |
| 관련 정책 그룹 | PG-MBR-LOGIN 로그인 — PG-MBR-LOGIN-001 / PG-MBR-DORM 휴면 처리 — PG-MBR-DORM-001 |
| 관련 기능 | FN-MBR-COM-001 식별정보 조회 오류 |

## 상태 시나리오

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|------|--------|-------------|------|
| default | 로그인 시 휴면 계정 감지 | 휴면 안내 메시지 + 해제 진입 버튼 표시 | - |
| loading | 휴면 여부 API 호출 중 | skeleton 표시 | - |
| error | 휴면 해제 불가 상태 (탈퇴·제한) | section-message-dorm-block 노출, CTA 비활성 | setState dormBlockVisible |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|-----|------------|-----------|----------------|---------|--------|------|-------------|------|
| 1 | section-message-dorm-notice | 휴면 상태 안내 메시지 | section-message | cautionary | - | - | - | POL-MBR-LOGIN-001-12 "휴면 상태입니다. 본인인증 후 다시 이용할 수 있습니다." |
| 2 | text-dorm-info | 휴면 전환일·복원 범위 | text | - | - | - | - | 휴면 전환일, 복원 가능 데이터 안내 |
| 3 | section-message-dorm-block | 해제 불가 안내 | section-message | negative | - | setState | dormBlockVisible | POL-MBR-DORM-001-07 해제 불가 사유·후속 문의 경로 표시 |
| 4 | button-dorm-release-start | 휴면 해제 시작 버튼 | button | solid | onClick | navigate | NOVA-DORM-PG-002-0 | POL-MBR-LOGIN-001-07 휴면 해제 프로세스 진입 / POL-MBR-DORM-001-05 허용 채널: 앱·모바일웹·PC웹 |
