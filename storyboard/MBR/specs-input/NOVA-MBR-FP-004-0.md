---
screen_id: NOVA-MBR-FP-004-0
process_id: PR-MBR-CS-001-05
writer: "(auto)"
---

# 화면 정보
- **모듈 코드**: MBR
- **화면 이름** (영문 kebab-case): join-complete
- **화면 한글명**: 가입 완료
- **출처**: PR-MBR-CS-001-05
- **User Flow 내 위치**: /join/terms → /join/info → /join/auth → /join/complete

# 기능 목록

## 기능 1: 회원 식별 및 상태 조회
- **설명**: 본인인증 완료 후 고객 식별정보로 회원 상태를 조회하여 가입 가능 여부를 확인한다. 상태 조회 불가 시 재시도 안내.
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 1-1 | dynamic | 회원 식별 및 상태 조회 영역 | vertical | ☑ 유형(노출 여부) | 0 | 1 | 1 | 기본값 표시 |
| 1-2 | dynamic | 회원 식별 및 상태 조회 영역 | vertical | ☑ 유형(노출 여부) | 0 | 1 | 2 | 기본값 표시 |

### Organism: ogn-mbr-member-status-display (회원 식별정보 확인)
- **노출 조건**: 조건부 (상태 조회 결과 표시 필요 시)
- **서버 제어 항목**: ☑ 유형(노출 여부)

**노출 케이스**:
```
[영역명] 회원 식별정보 확인 — 본인인증 결과 기반 회원 상태 표시
[상태:loading] skeleton 표시
[상태:error] 식별정보 불일치: 본인인증 재수행 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-status-loading | 상태 조회 중 안내 | section-message | info | - | - | - | API 조회 중 표시 |
| 2 | section-message-status-error | 조회 실패 안내 | section-message | negative | - | - | - | [정책:POL-MBR-STAT-001-10] 업무 중단 및 오류 안내 |
| 3 | button-retry-status | 재시도 버튼 | button | outlined, primary | onClick | apiCall | - | 조회 실패 시 재시도 |

### Organism: ogn-mbr-member-status-query (회원 상태 조회)
- **노출 조건**: 조건부 (상태 분기 안내 필요 시)
- **서버 제어 항목**: ☑ 유형(노출 여부)

**노출 케이스**:
```
[영역명] 회원 상태 조회 — 상태별 분기 결과 안내
[상태:loading] skeleton 표시
[상태:error] 조회 시스템 오류: 재시도 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-member-route | 회원 상태 분기 안내 | section-message | cautionary | - | - | - | [정책:POL-MBR-STAT-001-05] 휴면·탈퇴·제한 안내 |
| 2 | button-go-dormant | 휴면 해제 이동 | button | solid, primary | onClick | navigate | NOVA-MBR-FP-DORMANT | [정책:POL-MBR-STAT-001-05] |
| 3 | button-go-rejoin | 재가입 이동 | button | outlined, primary | onClick | navigate | NOVA-MBR-FP-REJOIN | [정책:POL-MBR-STAT-001-06] |

## 기능 2: 가입 가능 여부 판정
- **설명**: 본인인증 결과와 기존 이력을 기준으로 신규 가입 가능 여부를 판정한다. 기존 정상 회원 가입 불가, 탈퇴유예 대상 철회 또는 제한 안내, 판정 시스템 오류 시 재시도.
- **우선순위**: P1
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 2-1 | dynamic | 가입 가능 여부 판정 영역 | vertical | ☑ 유형(노출 여부) | 0 | 1 | 1 | 오가니즘 미노출 |
| 2-2 | dynamic | 가입 가능 여부 판정 영역 | vertical | ☑ 유형(노출 여부) | 0 | 1 | 2 | 오가니즘 미노출 |

### Organism: ogn-mbr-existing-member-state (기존 회원 상태 확인)
- **노출 조건**: 조건부 (기존 회원 상태 분기 안내 필요 시)
- **서버 제어 항목**: ☑ 유형(노출 여부)

**노출 케이스**:
```
[영역명] 기존 회원 상태 확인 — 기존 회원 분기 경로 안내
[상태:error] 기존 정상 회원: 가입 진행 불가
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-join-blocked | 가입 불가 안내 | section-message | negative | - | - | - | [정책:POL-MBR-JOIN-001-02] 기존 회원 로그인 유도 |
| 2 | button-go-login-from-join | 로그인 이동 버튼 | button | solid, primary | onClick | navigate | NOVA-MBR-FP-LOGIN | [정책:POL-MBR-ROUTE-001-02] |

### Organism: ogn-mbr-rejoin-limit-check (재가입 제한 확인)
- **노출 조건**: 조건부 (재가입 제한 대상 확인 필요 시)
- **서버 제어 항목**: ☑ 유형(노출 여부)

**노출 케이스**:
```
[영역명] 재가입 제한 확인 — 재가입 가능 여부 및 제한 안내
[상태:error] 재가입 제한 존재: 제한 사유 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-rejoin-limit | 재가입 제한 안내 | section-message | cautionary | - | - | - | [정책:POL-MBR-JOIN-001-11] 제한 사유 코드 |
| 2 | button-retry-eligibility | 재시도 버튼 | button | outlined, primary | onClick | apiCall | - | [정책:POL-MBR-JOIN-001-10] 판정 실패 재시도 |

## 기능 3: 가입 완료 처리
- **설명**: 가입 결과를 안내하고 가입 직후 이용 가능한 상태로 전환한다. 가입 완료 알림 실패 시 화면 안내 유지, 세션 생성 실패 시 로그인 재시도 안내.
- **우선순위**: P0
- **노출 방식**: static

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 3 | static | 가입 완료 처리 영역 | vertical | - | - | - | - | - |

### Organism: ogn-mbr-join-complete-screen (가입 완료 화면 제공)
- **노출 조건**: 항상 (가입 완료 후)
- **서버 제어 항목**: -

**노출 케이스**:
```
[영역명] 가입 완료 화면 제공 — 가입 성공 결과 및 후속 액션 안내
[액션:tap 홈으로] navigate NOVA-HOME
[상태:error] 세션 생성 실패: 로그인 재시도 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | thumbnail-join-success | 가입 완료 일러스트 | thumbnail | - | - | - | - | 가입 성공 이미지 |
| 2 | section-header-join-complete | 가입 완료 제목 | section-header | mobile | - | - | - | "가입이 완료되었습니다" |
| 3 | section-message-join-success | 가입 완료 안내 | section-message | positive | - | - | - | 완료 안내 메시지 |
| 4 | action-area-go-home | 홈으로 이동 버튼 영역 | action-area | strong | onClick | navigate | NOVA-HOME | 자동 로그인 후 홈 이동 |
| 5 | section-message-session-error | 세션 오류 안내 | section-message | negative | - | - | - | [정책:POL-MBR-SESS-001-08] 세션 생성 실패 처리 |
