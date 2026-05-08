---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-required-fields
컴포넌트 명: 필수 입력값 확인
컴포넌트 설명: 회원 가입에 필요한 아이디, 비밀번호, 이메일, 연락처 필수 입력 폼을 제공하는 오가니즘
관련 정책서: PG-MBR-INFO-001, PG-MBR-INFO-002
연관 설계서: NOVA-MBR-PG-002-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|---|---|
| 오가니즘 ID | ogn-MBR-required-fields |
| 오가니즘 명 | 필수 입력값 확인 |
| 오가니즘 설명 | 아이디, 비밀번호, 이메일, 연락처 필수 입력 폼 영역 |
| 영역 레이아웃 | vertical |
| 노출 조건 | 항상 |
| 노출 케이스 | [상태:default] 빈 입력 폼 노출<br>[상태:filled] 입력값 있음 → 실시간 유효성 검증<br>[상태:error] 필수값 누락 → 필드별 오류 표시 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | text-field-id | 아이디 입력 | text-field | - | onChange | setState | idValue | [정책:POL-MBR-INFO-001-01] 필수 입력 항목: 아이디<br>[정책:POL-MBR-INFO-002-03] 아이디 허용 문자: 영문 대소문자, 숫자<br>[정책:POL-MBR-INFO-002-04] 아이디 길이: 6~20자 → idLength: { min: 6, max: 20 }<br>서버 제어: 필수 항목 목록 |
| 2 | text-field-password | 비밀번호 입력 | text-field | - | onChange | setState | passwordValue | [정책:POL-MBR-INFO-002-05] 비밀번호 길이: 10~20자 → pwdLength: { min: 10, max: 20 }<br>[정책:POL-MBR-INFO-002-06] 비밀번호 조합: 3종 이상 → pwdComplexity: { minTypes: 3 } |
| 3 | text-field-email | 이메일 입력 | text-field | - | onChange | setState | emailValue | [정책:POL-MBR-INFO-002-07] 이메일 형식 → format: "email" |
| 4 | text-field-phone | 연락처 입력 | text-field | - | onChange | setState | phoneValue | [정책:POL-MBR-INFO-002-08] 연락처 형식: 휴대폰번호 숫자 → format: "phone_numeric"<br>[정책:POL-MBR-INFO-002-09] 공백 입력 불가 → allowSpace: false |
