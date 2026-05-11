---
screen_id: NOVA-MBR-FP-006-0
process_id: PR-MBR-CS-002-01
writer: "(auto)"
---

# 화면 정보
- **모듈 코드**: MBR
- **화면 이름** (영문 kebab-case): login
- **화면 한글명**: 로그인
- **출처**: PR-MBR-CS-002-01
- **User Flow 내 위치**: /login

# 기능 목록

## 기능 1: 회원 식별 및 상태 조회 (FN-MBR-COM-001)
- **설명**: 고객이 로그인 시도 시 식별정보로 회원 상태를 조회하여 정상/휴면/탈퇴/가입제한 상태를 판정하고 다음 가능 업무를 반환한다
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 1 | dynamic | 회원 상태 조회 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) / 순서 | 1 | 1 | 1 | 오류 항목 ogn-mbr-member-status-view로 대체 |

### Organism: ogn-mbr-member-identifier-check (회원 식별정보 확인)
- **노출 조건**: 항상
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 회원 식별정보 확인 — 식별정보 확인
[액션:tap 로그인 버튼] apiCall -
[상태:loading] skeleton 표시
[상태:error] 식별정보 불일치 시 오류 안내 / 조회 시스템 오류 시 재시도 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | text-field-id | 아이디 입력 | text-field | - | onChange | setState | loginId | 로그인 ID 입력 필드 |
| 2 | text-field-password | 비밀번호 입력 | text-field | - | onChange | setState | loginPw | 비밀번호 입력 필드 |
| 3 | action-area-login | 로그인 CTA 영역 | action-area | strong | onClick | apiCall | - | 로그인 버튼 영역 |
| 4 | section-message-error | 로그인 오류 안내 | section-message | negative | - | setState | errorMsg | 오류 시 노출 |

### Organism: ogn-mbr-member-status-view (회원 상태 조회 결과)
- **노출 조건**: 조건부 (API 응답 후)
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 회원 상태 조회 결과 — 상태 판정 결과 표시
[상태:loading] skeleton 표시
[상태:error] 조회 실패 시 재시도 안내 section-message 노출
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-status | 회원 상태 안내 메시지 | section-message | info | - | setState | memberStatus | 상태별 안내 텍스트 서버 제어 |
| 2 | section-message-error | 조회 오류 안내 | section-message | negative | - | setState | errorMsg | 조회 실패 시 노출 |

### Organism: ogn-mbr-next-action-return (다음 가능 업무 안내)
- **노출 조건**: 조건부 (상태 조회 완료 후)
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용) / 순서

**노출 케이스**:
```
[영역명] 다음 가능 업무 안내 — 업무별 이동 경로 안내
[액션:tap 휴면 해제 버튼] navigate NOVA-MBR-AP-007-0
[액션:tap 재가입 버튼] navigate -
[상태:error] 다음 업무 판정 불가 시 고객센터 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | button-dormant-release | 휴면 해제 버튼 | button | solid, primary | onClick | navigate | NOVA-MBR-AP-007-0 | 휴면 상태일 때만 노출 |
| 2 | button-rejoin | 재가입 안내 버튼 | button | outlined, primary | onClick | navigate | - | 탈퇴 상태일 때만 노출 |
| 3 | section-message-restrict | 가입 불가 안내 | section-message | cautionary | - | - | - | 가입제한 상태 시 노출 |

---

## 기능 2: 휴면 회원 감지 및 안내 (FN-MBR-DORM-001)
- **설명**: 로그인 시도 계정이 휴면 상태임을 감지하여 휴면 해제 안내 메시지와 플로우 진입 버튼을 제공한다
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 2-1 | dynamic | 휴면 감지 및 안내 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) | 0 | 1 | 2 | 영역 전체 숨김 |
| 2-2 | dynamic | 휴면 감지 및 안내 영역 | vertical | 유형(노출 여부) | 0 | 1 | 3 | 영역 전체 숨김 |
| 2-3 | dynamic | 휴면 감지 및 안내 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) | 0 | 1 | 4 | 영역 전체 숨김 |

### Organism: ogn-mbr-login-attempt-confirm (로그인 시도 확인)
- **노출 조건**: 조건부 (휴면 계정 로그인 시도 시)
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 로그인 시도 확인 — 로그인 계정 존재 확인
[상태:loading] skeleton 표시
[상태:error] 계정 미존재 시 가입 또는 아이디 찾기 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-login-check | 로그인 계정 확인 안내 | section-message | info | - | setState | loginCheckMsg | 서버 제어 텍스트 |

### Organism: ogn-mbr-dormant-detect (휴면 상태 감지)
- **노출 조건**: 조건부 (휴면 계정 확인된 경우)
- **서버 제어 항목**: 유형(노출 여부)

**노출 케이스**:
```
[영역명] 휴면 상태 감지 — 휴면 회원 여부 표시
[상태:loading] skeleton 표시
[상태:error] 상태 확인 실패 시 재시도 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | thumbnail-dormant | 휴면 안내 이미지 | thumbnail | - | - | - | - | 휴면 상태 일러스트 |
| 2 | section-message-dormant | 휴면 상태 안내 문구 | section-message | cautionary | - | - | - | "휴면 상태입니다. 본인인증 후 다시 이용할 수 있습니다." |

### Organism: ogn-mbr-dormant-release-guide (휴면 해제 필요 안내)
- **노출 조건**: 조건부 (휴면 감지 완료 후)
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 휴면 해제 필요 안내 — 휴면 해제 진입 유도
[액션:tap 휴면 해제 버튼] navigate NOVA-MBR-AP-007-0
[상태:error] 비정상 상태 시 고객센터 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-guide | 휴면 해제 안내 메시지 | section-message | info | - | - | - | 안내 문구 서버 제어 |
| 2 | action-area-release | 휴면 해제 CTA 영역 | action-area | strong | onClick | navigate | NOVA-MBR-AP-007-0 | 휴면 해제 진입 버튼 |
