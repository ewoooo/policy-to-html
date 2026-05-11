---
screen_id: NOVA-MBR-FP-002-0
process_id: PR-MBR-CS-001-02
writer: "(auto)"
---

# 화면 정보
- **모듈 코드**: MBR
- **화면 이름** (영문 kebab-case): member-info-input
- **화면 한글명**: 개인정보 입력
- **출처**: PR-MBR-CS-001-02
- **User Flow 내 위치**: /join/terms → /join/info

# 기능 목록

## 기능 1: 회원정보 입력 및 검증
- **설명**: 가입에 필요한 기본 회원정보(아이디, 비밀번호, 이메일, 연락처)를 입력받고 형식·중복을 검증한다. 검증 실패 시 진행 불가.
- **우선순위**: P0
- **노출 방식**: static

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 1-1 | static | 회원정보 입력 및 검증 영역 | vertical | - | - | - | - | - |
| 1-2 | static | 회원정보 입력 및 검증 영역 | vertical | - | - | - | - | - |
| 1-3 | static | 회원정보 입력 및 검증 영역 | vertical | - | - | - | - | - |

### Organism: ogn-mbr-required-input-check (필수 입력값 확인)
- **노출 조건**: 항상
- **서버 제어 항목**: -

**노출 케이스**:
```
[영역명] 필수 입력값 확인 — 아이디·비밀번호·이메일·연락처 입력 폼
[상태:error] 필수값 누락: 다음 단계 진행 불가 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-header-info | 개인정보 입력 헤더 | section-header | mobile | - | - | - | 섹션 제목 영역 |
| 2 | text-field-id | 아이디 입력 필드 | text-field | - | onChange | setState | userId | [정책:POL-MBR-INFO-002-03] 영문·숫자 6~20자 |
| 3 | text-field-password | 비밀번호 입력 필드 | text-field | - | onChange | setState | userPassword | [정책:POL-MBR-INFO-002-05] 10~20자 3종 조합 |
| 4 | text-field-email | 이메일 입력 필드 | text-field | - | onChange | setState | userEmail | [정책:POL-MBR-INFO-002-07] 이메일 형식 |
| 5 | text-field-phone | 연락처 입력 필드 | text-field | - | onChange | setState | userPhone | [정책:POL-MBR-INFO-002-08] 휴대폰번호 숫자 |
| 6 | section-message-input-error | 입력 오류 안내 | section-message | negative | - | - | - | 검증 실패 시 노출 |

### Organism: ogn-mbr-input-format-validation (입력 형식 검증)
- **노출 조건**: 항상
- **서버 제어 항목**: -

**노출 케이스**:
```
[영역명] 입력 형식 검증 — 실시간 형식 검증 피드백
[상태:error] 검증 실패: 입력값을 다시 확인해 주세요.
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-id-error | 아이디 형식 오류 안내 | section-message | negative | - | - | - | [정책:POL-MBR-INFO-002-13] |
| 2 | section-message-pw-error | 비밀번호 형식 오류 안내 | section-message | negative | - | - | - | [정책:POL-MBR-INFO-002-06] |
| 3 | section-message-email-error | 이메일 형식 오류 안내 | section-message | negative | - | - | - | 이메일 형식 위반 시 노출 |

### Organism: ogn-mbr-duplicate-info-check (중복 정보 확인)
- **노출 조건**: 항상
- **서버 제어 항목**: -

**노출 케이스**:
```
[영역명] 중복 정보 확인 — 아이디·이메일·연락처 중복 확인
[액션:tap 다음] navigate NOVA-MBR-FP-003-0
[상태:loading] skeleton 표시
[상태:error] 중복 확인 실패: 다음 단계 진행 불가
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | button-id-duplicate-check | 아이디 중복확인 버튼 | button | outlined, primary | onClick | apiCall | - | [정책:POL-MBR-INFO-003-04] 아이디 중복 처리 |
| 2 | section-message-duplicate-error | 중복 안내 메시지 | section-message | cautionary | - | - | - | 중복 발견 시 노출 |
| 3 | action-area-next | 다음 단계 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-FP-003-0 | 검증 완료 시 활성화 |

## 기능 2: 가입 진입 조건 확인
- **설명**: 고객이 회원 가입 플로우에 진입할 수 있는지 기본 조건을 확인한다. 이미 가입된 회원·휴면 회원·재가입 제한 대상은 진행이 제한된다.
- **우선순위**: P1
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 2-1 | dynamic | 가입 진입 조건 확인 영역 | vertical | ☑ 유형(노출 여부) | 0 | 1 | 1 | 오가니즘 미노출 |
| 2-2 | dynamic | 가입 진입 조건 확인 영역 | vertical | ☑ 유형(노출 여부) | 0 | 1 | 2 | 오가니즘 미노출 |
| 2-3 | dynamic | 가입 진입 조건 확인 영역 | vertical | ☑ 유형(노출 여부) | 0 | 1 | 3 | 오가니즘 미노출 |
| 2-4 | dynamic | 가입 진입 조건 확인 영역 | vertical | ☑ 유형(노출 여부) | 0 | 1 | 4 | 오가니즘 미노출 |

### Organism: ogn-mbr-entry-channel-check (진입 채널 확인)
- **노출 조건**: 조건부 (진입 채널 검증 필요 시)
- **서버 제어 항목**: ☑ 유형(노출 여부)

**노출 케이스**:
```
[영역명] 진입 채널 확인 — 채널별 가입 가능 여부 확인
[상태:error] 제한 채널 접근 시 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-channel-info | 채널 안내 메시지 | section-message | info | - | - | - | 채널 제한 안내 |

### Organism: ogn-mbr-login-status-check (로그인 상태 확인)
- **노출 조건**: 조건부 (기존 로그인 회원 진입 시)
- **서버 제어 항목**: ☑ 유형(노출 여부)

**노출 케이스**:
```
[영역명] 로그인 상태 확인 — 기존 로그인 회원 진입 시 안내
[상태:error] 이미 가입된 회원: 로그인 또는 내정보 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-login-warn | 로그인 상태 경고 | section-message | cautionary | - | - | - | 이미 로그인된 회원 안내 |
| 2 | button-go-login | 로그인 이동 버튼 | button | outlined, primary | onClick | navigate | NOVA-MBR-FP-LOGIN | 기존 회원 로그인 유도 |

### Organism: ogn-mbr-existing-member-check (기존 회원 여부 확인)
- **노출 조건**: 조건부 (기존 회원 식별 시)
- **서버 제어 항목**: ☑ 유형(노출 여부)

**노출 케이스**:
```
[영역명] 기존 회원 여부 확인 — 기존 회원 식별 결과 안내
[상태:loading] skeleton 표시
[상태:error] 휴면 회원: 휴면 해제 안내 / 재가입 제한 대상: 제한 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-member-status | 회원 상태 안내 | section-message | cautionary | - | - | - | 휴면·탈퇴·제한 안내 |
| 2 | button-dormant-release | 휴면 해제 이동 버튼 | button | solid, primary | onClick | navigate | NOVA-MBR-FP-DORMANT | [정책:POL-MBR-INFO-003-08] |

### Organism: ogn-mbr-join-path-branch (가입 가능 경로 분기)
- **노출 조건**: 조건부 (분기 안내 필요 시)
- **서버 제어 항목**: ☑ 유형(노출 여부)

**노출 케이스**:
```
[영역명] 가입 가능 경로 분기 — 회원 상태별 경로 분기 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | list-cell-branch-option | 경로 분기 선택 항목 | list-cell | - | onClick | navigate | {branch-target-screen} | 로그인·회원가입·재가입 분기 |
