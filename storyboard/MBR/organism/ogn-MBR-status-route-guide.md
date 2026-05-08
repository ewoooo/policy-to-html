---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-status-route-guide
컴포넌트 명: 다음 가능 업무 반환 (안내)
컴포넌트 설명: 회원 상태 조회 결과에 따라 다음 가능 업무를 안내하고 후속 경로로 이동시키는 오가니즘
관련 정책서: PG-MBR-STAT-001, PG-MBR-JOIN-001
연관 설계서: NOVA-MBR-PG-004-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|---|---|
| 오가니즘 ID | ogn-MBR-status-route-guide |
| 오가니즘 명 | 다음 가능 업무 반환 (안내) |
| 오가니즘 설명 | 회원 상태(미가입/정상/휴면/탈퇴/가입제한)에 따른 분기 안내 및 후속 경로 이동 버튼 영역 |
| 영역 레이아웃 | vertical |
| 노출 조건 | 회원 상태가 정상 미가입이 아닌 경우 (분기 발생 시) |
| 노출 케이스 | [상태:dormant] 휴면 회원 → 휴면 해제 안내<br>[상태:withdrawn] 탈퇴 회원 → 재가입 경로 안내<br>[상태:blocked] 가입제한 → 가입 불가 안내<br>[상태:error] 조회 오류 → 재시도 안내 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-status-guide | 회원 상태 안내 메시지 | section-message | cautionary | - | - | - | [정책:POL-MBR-STAT-001-01] 상태 코드: 미가입/정상/휴면/탈퇴/가입제한<br>[정책:POL-MBR-STAT-001-05] 휴면 → 휴면 해제 프로세스 이동<br>[정책:POL-MBR-STAT-001-06] 탈퇴 → 재가입 가능 여부 확인<br>[정책:POL-MBR-STAT-001-07] 가입제한 → 가입 불가 안내<br>[정책:POL-MBR-JOIN-001-11] 가입 제한 사유 코드: DUPLICATE_CI, DORMANT_MEMBER 등<br>서버 제어: 회원 상태 코드, 후속 처리 경로 |
| 2 | button-status-action | 후속 경로 이동 버튼 | button | outlined | onClick | navigate | - | 서버 응답 기반 후속 경로로 이동 |
