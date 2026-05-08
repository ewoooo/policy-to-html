---
screen_id: NOVA-MBR-PG-002-0
process_id: PR-MBR-CS-001-02
writer: "(auto)"
---

# 화면 정보

- **모듈 코드**: MBR
- **화면 이름** (영문 kebab-case): member-info-input
- **화면 한글명**: 개인정보 입력
- **출처**: PR-MBR-CS-001-02
- **User Flow 내 위치**: 회원 가입 > 약관 동의 > 개인정보 입력

# 컨텍스트

- **UX 단계**: 5 실행
- **사용자 상황**: 약관 동의 완료 후. 회원 가입을 위한 아이디, 비밀번호, 이메일 등 필수 정보를 입력하는 단계.
- **사용자 task**: 필수 입력값 검증 통과 및 임시 저장 완료
- **가능 케이스**:
  - 정상: 모든 필수값 입력 후 검증 통과 및 다음 단계 진행
  - 오류: 필수값 누락 시 다음 단계 진행 불가 / 형식 불일치 시 오류 메시지 / 중복 아이디·이메일·휴대폰 안내
  - 조건부: 이미 가입된 회원 / 휴면 회원 / 재가입 제한 대상 시 분기 안내
- **정보 위계**:
  1. 화면 인지 (section-header)
  2. 회원정보 입력 폼 — 아이디, 비밀번호, 이메일, 연락처 (P0)
  3. 가입 진입 분기 안내 — 조건부 (P1)
  4. 하단 CTA 다음 버튼 (P0)

- **화면 sketch**:
  ```
  ┌─────────────────────────────┐
  │[0] ← 개인정보 입력           │
  ├─────────────────────────────┤
  │[1]                          │
  │  아이디 입력 필드             │
  │  비밀번호 입력 필드           │
  │  비밀번호 확인 필드           │
  │  이메일 입력 필드             │
  │  휴대폰번호 입력 필드         │
  ├─────────────────────────────┤
  │[2] ▲ 진입 제한 사유 존재 시  │
  │  제한 안내 메시지             │
  ├─────────────────────────────┤
  │           [ 다음 ]           │
  └─────────────────────────────┘
  ```

- **상태 시나리오**:
  | 상태 | 트리거 | 시각/액션 |
  |---|---|---|
  | default | 화면 진입 정상 | 빈 입력 폼 표시 |
  | error | 형식 불일치 / 중복 확인 실패 | 해당 필드 하단 오류 메시지 표시 |
  | blocked | 진입 제한 사유 존재 | section-message 안내 및 다음 버튼 disabled |

# 기능 목록

## 기능 1: 회원정보 입력 및 검증

- **설명**: [조건] 약관 동의 완료 후 / [출력] 입력 완료 여부, 검증 결과, 임시 저장 완료
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행

| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 1 | dynamic | 회원정보 입력 영역 | vertical | 텍스트 내용, 노출 여부 | 1 | 1 | 1 | 기본값 표시 |

### Organism: ogn-MBR-member-info-form (회원정보 입력 폼)

- **노출 조건**: 항상
- **서버 제어 항목**: 텍스트 내용, 노출 여부

**노출 케이스**:
```
[영역명] 회원정보 입력 폼 — 아이디, 비밀번호, 이메일, 연락처 입력
[액션:tap 아이디 필드] setState userId
[액션:tap 비밀번호 필드] setState password
[액션:tap 비밀번호 확인 필드] setState passwordConfirm
[액션:tap 이메일 필드] setState email
[액션:tap 휴대폰번호 필드] setState phone
[액션:tap 중복확인 버튼] apiCall
[상태:error] 필수값 누락 / 형식 불일치 / 중복 아이디·이메일·휴대폰 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | text-field-user-id | 아이디 입력 | text-field | - | onChange | setState | userId | [정책:POL-MBR-INFO-002-03] 영숫자, [정책:POL-MBR-INFO-002-04] 길이 6~20자 |
| 2 | button-id-duplicate-check | 아이디 중복확인 버튼 | button | outlined | onClick | apiCall | - | 중복 아이디 시 오류 메시지 표시 |
| 3 | text-field-password | 비밀번호 입력 | text-field | - | onChange | setState | password | [정책:POL-MBR-INFO-002-05] 길이 10~20자 |
| 4 | text-field-password-confirm | 비밀번호 확인 입력 | text-field | - | onChange | setState | passwordConfirm | 비밀번호 불일치 시 오류 표시 |
| 5 | text-field-email | 이메일 입력 | text-field | - | onChange | setState | email | [정책:POL-MBR-INFO-002-06] 이메일 형식 검증 |
| 6 | text-field-phone | 휴대폰번호 입력 | text-field | - | onChange | setState | phone | [정책:POL-MBR-INFO-002-08] 휴대폰 형식 검증 |
| 7 | section-message-input-error | 입력 오류 안내 | section-message | negative | - | setState | inputErrorVisible | 형식 불일치 또는 중복 시 해당 필드 하단 노출 |

---

## 기능 2: 가입 진입 조건 확인

- **설명**: [조건] 이미 가입된 회원 / 휴면 회원 / 재가입 제한 대상 진입 시 / [출력] 진입 가능 여부, 분기 경로
- **우선순위**: P1
- **노출 방식**: dynamic

### Screen-SB 행

| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 2 | dynamic | 가입 진입 분기 안내 영역 | vertical | 노출 여부, 텍스트 내용 | 0 | 1 | 2 | 오류 항목 미노출 |

### Organism: ogn-MBR-join-entry-guide (가입 진입 분기 안내)

- **노출 조건**: 진입 제한 사유 존재 시
- **서버 제어 항목**: 노출 여부, 텍스트 내용

**노출 케이스**:
```
[영역명] 가입 진입 분기 안내 — 이미 가입 / 휴면 / 재가입 제한 대상 안내
[조건:이미 가입된 회원] 로그인 또는 내정보 안내
[조건:휴면 회원] 휴면 해제 안내
[조건:재가입 제한 대상] 제한 안내
[상태:error] 진입 제한 조건 해당 시 안내 메시지 노출
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-entry-guide | 진입 분기 안내 메시지 | section-message | cautionary | - | - | - | [정책:PG-MBR-INFO-003] 가입 진입 조건 기준 적용 |
| 2 | button-entry-action | 분기 안내 액션 버튼 | button | outlined | onClick | navigate | - | 이미 가입: 로그인 이동 / 휴면: 휴면해제 이동 |
