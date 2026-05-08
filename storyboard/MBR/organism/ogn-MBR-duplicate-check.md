---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-duplicate-check
컴포넌트 명: 중복 정보 확인
컴포넌트 설명: 아이디·이메일·연락처 중복 여부를 확인하고 결과를 표시하는 오가니즘
관련 정책서: PG-MBR-INFO-003
연관 설계서: NOVA-MBR-PG-002-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|---|---|
| 오가니즘 ID | ogn-MBR-duplicate-check |
| 오가니즘 명 | 중복 정보 확인 |
| 오가니즘 설명 | 아이디/이메일/연락처 입력 완료 시 중복 여부를 확인하고 안내하는 영역 |
| 영역 레이아웃 | vertical |
| 노출 조건 | 아이디/이메일/연락처 입력 완료 시 |
| 노출 케이스 | [상태:loading] 중복 확인 API 호출 중<br>[상태:available] 사용 가능한 아이디/이메일/연락처<br>[상태:error] 중복 감지 → section-message negative로 안내 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | button-check-duplicate | 중복 확인 버튼 | button | outlined | onClick | apiCall | - | 아이디/이메일/연락처 중복 확인 API 호출<br>[정책:POL-MBR-INFO-003-11] 중복 확인 시점: 회원 정보 입력 완료 후, 가입 처리 전 |
| 2 | section-message-duplicate-result | 중복 확인 결과 안내 | section-message | negative | - | - | - | [정책:POL-MBR-INFO-003-04] 아이디 중복 처리: 사용 불가 → blockDuplicateId: true<br>[정책:POL-MBR-INFO-003-05] 휴대폰번호 중복: 기존 회원 확인<br>[정책:POL-MBR-INFO-003-06] 이메일 중복: 기존 계정 확인 안내<br>서버 제어: 중복 여부 |
