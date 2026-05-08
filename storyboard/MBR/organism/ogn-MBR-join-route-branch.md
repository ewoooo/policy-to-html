---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-join-route-branch
컴포넌트 명: 가입 가능 경로 분기
컴포넌트 설명: 진입 조건 확인 결과에 따라 기존 회원 상태별 후속 경로를 안내하는 오가니즘
관련 정책서: PG-MBR-INFO-003
연관 설계서: NOVA-MBR-PG-002-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|---|---|
| 오가니즘 ID | ogn-MBR-join-route-branch |
| 오가니즘 명 | 가입 가능 경로 분기 |
| 오가니즘 설명 | 기존 회원 상태(정상/휴면/탈퇴)에 따른 분기 안내 및 경로 이동 버튼 영역 |
| 영역 레이아웃 | vertical |
| 노출 조건 | 진입 조건 확인 결과 분기 발생 시 |
| 노출 케이스 | [상태:normal-member] 기존 정상 회원: 로그인, 아이디 찾기 경로 안내<br>[상태:dormant-member] 기존 휴면 회원: 휴면 해제 경로 안내<br>[상태:withdrawn-member] 탈퇴 회원: 재가입 가능 여부 확인 안내 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-route-guide | 경로 분기 안내 메시지 | section-message | cautionary | - | - | - | [정책:POL-MBR-INFO-003-07] 기존 정상 회원: 로그인, 아이디 찾기 경로 안내<br>[정책:POL-MBR-INFO-003-08] 기존 휴면 회원: 휴면 해제 경로 안내<br>[정책:POL-MBR-INFO-003-09] 기존 탈퇴 회원: 재가입 가능 여부 확인<br>서버 제어: 진입 가능 여부, 제한 사유, 후속 경로 |
| 2 | button-route-action | 경로 이동 버튼 | button | outlined | onClick | navigate | - | 서버에서 지정한 후속 경로로 이동. 외부 화면이므로 파라미터는 서버 응답값 사용 |
