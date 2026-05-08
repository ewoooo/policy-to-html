---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-join-eligibility-notice
컴포넌트 명: 가입 가능 여부 반환 (안내)
컴포넌트 설명: 가입 불가 판정 시 제한 사유와 후속 경로를 안내하는 오가니즘
관련 정책서: PG-MBR-ROUTE-001
연관 설계서: NOVA-MBR-PG-004-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|---|---|
| 오가니즘 ID | ogn-MBR-join-eligibility-notice |
| 오가니즘 명 | 가입 가능 여부 반환 (안내) |
| 오가니즘 설명 | 가입 불가 판정 시 제한 사유(기존 정상회원/휴면/가입제한 등) 및 후속 경로 버튼 영역 |
| 영역 레이아웃 | vertical |
| 노출 조건 | 가입 불가 판정 시 |
| 노출 케이스 | [상태:normal-member] 정상 회원 → 로그인 유도<br>[상태:dormant] 휴면 회원 → 휴면 해제 경로 안내<br>[상태:withdrawn] 탈퇴 회원 → 재가입 가능 여부 확인<br>[상태:blocked] 가입제한 → 가입 불가 안내 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-eligibility | 가입 가능 여부 안내 메시지 | section-message | cautionary | - | - | - | [정책:POL-MBR-ROUTE-001-02] 정상 회원 → 로그인 유도<br>[정책:POL-MBR-ROUTE-001-03] 휴면 회원 → 휴면 해제<br>[정책:POL-MBR-ROUTE-001-04] 탈퇴 회원 → 재가입 가능 여부 확인<br>[정책:POL-MBR-ROUTE-001-05] 가입제한 → 가입 불가 안내<br>서버 제어: 판정 결과, 제한 사유, 안내 메시지 |
| 2 | button-eligibility-action | 후속 경로 이동 버튼 | button | outlined | onClick | navigate | - | 서버 응답 기반 후속 경로로 이동 |
