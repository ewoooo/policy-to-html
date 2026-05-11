---
모듈_ID: MBR
컴포넌트_ID: ogn-MBR-text-field-member-info
컴포넌트_명: MBR 회원정보 입력 폼
컴포넌트_설명: 아이디, 비밀번호, 이메일, 연락처 등 회원 가입 필수 정보를 입력하는 폼 영역
관련_정책서: PG-MBR-INFO-001, PG-MBR-INFO-002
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
| 오가니즘 ID | ogn-MBR-text-field-member-info |
| 오가니즘 명 | MBR 회원정보 입력 폼 |
| 오가니즘 설명 | 회원 가입에 필요한 필수 정보(아이디·비밀번호·이메일·연락처)를 입력받고 형식·중복을 검증. 아이디: 영숫자 6~20자(POL-MBR-INFO-002-03/04), 비밀번호: 10~20자 3종 조합(POL-MBR-INFO-002-05/06), 이메일 형식(POL-MBR-INFO-002-07), 휴대폰 형식(POL-MBR-INFO-002-08). |
| 영역 레이아웃 | vertical |
| 노출 조건 | 항상 |
| 노출 케이스 | 기본: 빈 입력 폼 표시<br>error: 형식 불일치 / 중복 확인 실패 시 해당 필드 하단 오류 메시지 노출<br>blocked: 필수값 누락 시 다음 버튼 disabled |
| 사용된 화면 | NOVA-MBR-PG-002-0 개인정보 입력 |
| 관련 정책 그룹 | PG-MBR-INFO 개인정보 입력 — PG-MBR-INFO-001, PG-MBR-INFO-002 |
| 관련 기능 | FN-MBR-JOIN-001 가입 분기 (이미 가입 / 휴면 / 재가입 제한) / FN-MBR-JOIN-002 중복 정보 처리 |

## 상태 시나리오

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|------|--------|-------------|------|
| default | 화면 진입 정상 | 빈 입력 폼 표시 | - |
| error | 형식 불일치 / 중복 확인 실패 | 해당 필드 하단 section-message-input-error 노출 | setState inputErrorVisible |
| blocked | 필수값 누락 | 다음 버튼 disabled 유지 | setState errorHighlight |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|-----|------------|-----------|----------------|---------|--------|------|-------------|------|
| 1 | text-field-user-id | 아이디 입력 | text-field | - | onChange | setState | userId | POL-MBR-INFO-002-03 영숫자 / POL-MBR-INFO-002-04 6~20자 |
| 2 | button-id-duplicate-check | 아이디 중복확인 버튼 | button | outlined | onClick | apiCall | - | 중복 아이디 시 오류 메시지 표시 |
| 3 | text-field-password | 비밀번호 입력 | text-field | - | onChange | setState | password | POL-MBR-INFO-002-05 10~20자 / POL-MBR-INFO-002-06 3종 조합 |
| 4 | text-field-password-confirm | 비밀번호 확인 입력 | text-field | - | onChange | setState | passwordConfirm | 비밀번호 불일치 시 오류 표시 |
| 5 | text-field-email | 이메일 입력 | text-field | - | onChange | setState | email | POL-MBR-INFO-002-07 이메일 형식 검증 |
| 6 | text-field-phone | 휴대폰번호 입력 | text-field | - | onChange | setState | phone | POL-MBR-INFO-002-08 휴대폰 형식 검증 |
| 7 | section-message-input-error | 입력 오류 안내 | section-message | negative | - | setState | inputErrorVisible | 형식 불일치 또는 중복 시 해당 필드 하단 노출 |
