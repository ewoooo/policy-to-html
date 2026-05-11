---
모듈_ID: MBR
컴포넌트_ID: ogn-MBR-section-message-entry-branch
컴포넌트_명: MBR 가입 진입 분기 안내
컴포넌트_설명: 이미 가입된 회원 / 휴면 회원 / 재가입 제한 대상 진입 시 분기 안내 메시지와 액션 버튼을 제공하는 영역
관련_정책서: PG-MBR-INFO-003, PG-MBR-ROUTE-001
연관_설계서: NOVA-MBR-PG-002-0
사용된_화면: NOVA-MBR-PG-002-0
관련_정책_그룹: PG-MBR-INFO (개인정보 입력)
관련_기능: FN-MBR-JOIN-001, FN-MBR-JOIN-002
배포일: 2026-05-11
배포자: hkylee
현재_버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|------|------|
| 오가니즘 ID | ogn-MBR-section-message-entry-branch |
| 오가니즘 명 | MBR 가입 진입 분기 안내 |
| 오가니즘 설명 | 회원 검증 결과 가입 제한 조건에 해당하는 경우에만 노출(dynamic). 상태별 분기 안내: 정상 회원→로그인 유도(POL-MBR-ROUTE-001-02), 휴면 회원→휴면 해제 유도(POL-MBR-ROUTE-001-03), 재가입 제한→제한 안내. |
| 영역 레이아웃 | vertical |
| 노출 조건 | 진입 제한 사유 존재 시 (min=0) |
| 노출 케이스 | 이미 가입: 로그인 유도 안내 메시지 + 로그인 이동 버튼<br>휴면 회원: 휴면 해제 유도 안내 메시지 + 휴면 해제 이동 버튼<br>재가입 제한: 제한 사유 안내 메시지 |
| 사용된 화면 | NOVA-MBR-PG-002-0 개인정보 입력 |
| 관련 정책 그룹 | PG-MBR-INFO 개인정보 입력 — PG-MBR-INFO-003 |
| 관련 기능 | FN-MBR-JOIN-001 가입 분기 (이미 가입 / 휴면 / 재가입 제한) / FN-MBR-JOIN-002 중복 정보 처리 |

## 상태 시나리오

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|------|--------|-------------|------|
| default | 진입 제한 사유 존재 시 | section-message-entry-guide 및 button-entry-action 표시 | - |
| error | 진입 제한 조건 해당 | section-message cautionary 안내 메시지 표시 | setState entryGuideVisible |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|-----|------------|-----------|----------------|---------|--------|------|-------------|------|
| 1 | section-message-entry-guide | 진입 분기 안내 메시지 | section-message | cautionary | - | - | - | PG-MBR-INFO-003 / PG-MBR-ROUTE-001 조건 기준 상태별 문구 |
| 2 | button-entry-action | 분기 안내 액션 버튼 | button | outlined | onClick | navigate | 조건부 | POL-MBR-ROUTE-001-02 로그인 \| POL-MBR-ROUTE-001-03 휴면 해제 |
