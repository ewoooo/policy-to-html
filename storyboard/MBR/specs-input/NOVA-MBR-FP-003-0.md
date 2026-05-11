---
screen_id: NOVA-MBR-FP-003-0
process_id: PR-MBR-CS-001-03
writer: "(auto)"
---

# 화면 정보
- **모듈 코드**: MBR
- **화면 이름** (영문 kebab-case): identity-verification
- **화면 한글명**: 본인인증
- **출처**: PR-MBR-CS-001-03
- **User Flow 내 위치**: /join/terms → /join/info → /join/auth

# 기능 목록

## 기능 1: 본인인증 처리
- **설명**: 개인정보 입력 완료 상태에서 업무별 허용 인증수단(휴대폰 본인인증·PASS·공동인증서)을 확인하고 인증 요청·결과 검증을 처리한다. 인증번호 만료·실패 한도 초과·외부 기관 오류 시 안내.
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 1-1 | dynamic | 본인인증 처리 영역 | vertical | ☑ 유형(노출 여부)<br>☑ 순서 | 1 | 3 | 1 | 기본값 표시 |
| 1-2 | dynamic | 본인인증 처리 영역 | vertical | ☑ 유형(노출 여부)<br>☑ 순서 | 1 | 3 | 2 | 기본값 표시 |
| 1-3 | dynamic | 본인인증 처리 영역 | vertical | ☑ 유형(노출 여부)<br>☑ 순서 | 1 | 3 | 3 | 기본값 표시 |

### Organism: ogn-mbr-auth-method-select (인증수단 확인)
- **노출 조건**: 항상
- **서버 제어 항목**: ☑ 유형(노출 여부) / ☑ 순서

**노출 케이스**:
```
[영역명] 인증수단 확인 — 업무별 인증수단 목록 표시
[상태:loading] skeleton 표시
[상태:error] 외부 인증기관 오류: 대체 수단 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-header-auth | 본인인증 헤더 | section-header | mobile | - | - | - | 인증 안내 제목 |
| 2 | list-cell-auth-phone | 휴대폰 본인인증 선택 | list-cell | - | onClick | setState | selectedAuthMethod | [정책:POL-MBR-AUTH-002-05] 기본 노출 |
| 3 | list-cell-auth-pass | PASS 인증 선택 | list-cell | - | onClick | setState | selectedAuthMethod | [정책:POL-MBR-AUTH-002-01] |
| 4 | list-cell-auth-cert | 공동인증서 선택 | list-cell | - | onClick | setState | selectedAuthMethod | [정책:POL-MBR-AUTH-002-06] 대체 수단 |

### Organism: ogn-mbr-auth-request (인증 요청 생성)
- **노출 조건**: 항상
- **서버 제어 항목**: ☑ 유형(노출 여부) / ☑ 순서

**노출 케이스**:
```
[영역명] 인증 요청 생성 — 인증번호 발송 및 입력 폼
[상태:loading] skeleton 표시
[상태:error] 인증번호 만료: 재발급 안내 / 실패 한도 초과: 재시도 제한
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | text-field-auth-number | 인증번호 입력 필드 | text-field | - | onChange | setState | authNumber | [정책:POL-MBR-AUTH-003-01] 6자리 숫자 |
| 2 | button-request-auth | 인증번호 요청 버튼 | button | solid, primary | onClick | apiCall | - | [정책:POL-MBR-AUTH-004-04] 재요청 제한 시 비활성화 |
| 3 | button-resend-auth | 인증번호 재발송 버튼 | button | outlined, primary | onClick | apiCall | - | [정책:POL-MBR-AUTH-004-01] 60초 후 활성화 |
| 4 | section-message-auth-error | 인증 오류 안내 | section-message | negative | - | - | - | 실패 시 노출 |

### Organism: ogn-mbr-auth-result-verify (인증 결과 검증)
- **노출 조건**: 항상
- **서버 제어 항목**: ☑ 유형(노출 여부) / ☑ 순서

**노출 케이스**:
```
[영역명] 인증 결과 검증 — 인증 결과 확인 및 다음 단계 진행
[액션:tap 인증하기] navigate NOVA-MBR-FP-004-0
[상태:loading] skeleton 표시
[상태:error] 인증 실패: 입력 정보를 확인한 뒤 다시 시도해 주세요.
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | action-area-verify | 인증하기 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-FP-004-0 | 인증 성공 시 다음 단계 이동 |
| 2 | section-message-verify-fail | 인증 실패 안내 | section-message | negative | - | - | - | [정책:POL-MBR-AUTH-005-07] 실패 안내 문구 |
| 3 | section-message-verify-timeout | 시간초과 안내 | section-message | cautionary | - | - | - | [정책:POL-MBR-AUTH-003-03] 3분 유효시간 |

## 기능 2: 법정대리인 동의 처리
- **설명**: 고객이 미성년자(만 14세 미만)인 경우 법정대리인 정보를 접수하고 동의 결과를 확인한다. 법정대리인 인증 실패·동의 유효시간 만료·보호자 정보 불일치 시 안내.
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 2-1 | dynamic | 법정대리인 동의 처리 영역 | vertical | ☑ 유형(노출 여부) | 0 | 1 | 1 | 오가니즘 미노출 |
| 2-2 | dynamic | 법정대리인 동의 처리 영역 | vertical | ☑ 유형(노출 여부) | 0 | 1 | 2 | 오가니즘 미노출 |
| 2-3 | dynamic | 법정대리인 동의 처리 영역 | vertical | ☑ 유형(노출 여부) | 0 | 1 | 3 | 오가니즘 미노출 |

### Organism: ogn-mbr-minor-check (미성년자 여부 확인)
- **노출 조건**: 조건부 (고객 유형 = 미성년자)
- **서버 제어 항목**: ☑ 유형(노출 여부)

**노출 케이스**:
```
[영역명] 미성년자 여부 확인 — 만 14세 미만 고객 대상 안내
[고지:필수|POL-MBR-TERM-002-01] 법정대리인 동의 대상 고객
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-minor-info | 미성년자 안내 메시지 | section-message | info | - | - | - | [정책:POL-MBR-TERM-002-01] 만 14세 미만 |

### Organism: ogn-mbr-guardian-info-input (법정대리인 정보 접수)
- **노출 조건**: 조건부 (고객 유형 = 미성년자)
- **서버 제어 항목**: ☑ 유형(노출 여부)

**노출 케이스**:
```
[영역명] 법정대리인 정보 접수 — 법정대리인 이름·연락처·관계 입력
[상태:error] 보호자 정보 불일치: 업무 진행 보류
[고지:필수|POL-MBR-TERM-002-04] 법정대리인 본인인증 후 전자 동의
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | text-field-guardian-name | 법정대리인 이름 입력 | text-field | - | onChange | setState | guardianName | [정책:POL-MBR-TERM-002-08] |
| 2 | text-field-guardian-phone | 법정대리인 연락처 입력 | text-field | - | onChange | setState | guardianPhone | [정책:POL-MBR-TERM-002-08] |
| 3 | select-guardian-relation | 관계 선택 | select | single | onChange | setState | guardianRelation | [정책:POL-MBR-TERM-002-08] |
| 4 | button-request-guardian-consent | 동의 요청 버튼 | button | solid, primary | onClick | apiCall | - | [정책:POL-MBR-TERM-002-05] 24시간 유효 |

### Organism: ogn-mbr-guardian-consent-result (동의 결과 확인)
- **노출 조건**: 조건부 (고객 유형 = 미성년자, 동의 요청 발송 후)
- **서버 제어 항목**: ☑ 유형(노출 여부)

**노출 케이스**:
```
[영역명] 동의 결과 확인 — 법정대리인 동의 대기 및 결과 표시
[상태:loading] skeleton 표시
[상태:error] 동의 유효시간 만료: 재요청 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-consent-pending | 동의 대기 안내 | section-message | info | - | - | - | 동의 대기 상태 안내 |
| 2 | section-message-consent-error | 동의 실패 안내 | section-message | negative | - | - | - | [정책:POL-MBR-TERM-002-06] 동의 미완료 처리 |
| 3 | button-resend-consent | 재요청 버튼 | button | outlined, primary | onClick | apiCall | - | [정책:POL-MBR-TERM-002-09] 완료 전까지 철회 가능 |
