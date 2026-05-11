---
screen_id: NOVA-MBR-AP-007-0
process_id: PR-MBR-CS-002-02
writer: "(auto)"
---

# 화면 정보
- **모듈 코드**: MBR
- **화면 이름** (영문 kebab-case): dormant-check
- **화면 한글명**: 휴면 여부 확인
- **출처**: PR-MBR-CS-002-02
- **User Flow 내 위치**: /login/dormant-check

# 기능 목록

## 기능 1: 회원 식별 및 상태 조회 (FN-MBR-COM-001) — 상태 조회 결과 표시
- **설명**: 이전 화면에서 식별된 회원 상태(휴면)를 기반으로 현재 상태를 표시한다
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 1 | dynamic | 회원 상태 조회 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) | 1 | 1 | 1 | 기본값 표시 |

### Organism: ogn-mbr-dormant-status-view (휴면 회원 상태 조회)
- **노출 조건**: 항상
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 휴면 회원 상태 조회 — 현재 휴면 상태 표시
[상태:loading] skeleton 표시
[상태:error] 조회 실패 시 재시도 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | thumbnail-dormant-status | 휴면 상태 이미지 | thumbnail | - | - | - | - | 휴면 상태 일러스트 |
| 2 | section-message-dormant-status | 휴면 상태 안내 | section-message | cautionary | - | - | - | 서버 제어 텍스트 |

---

## 기능 2: 휴면 해제 가능 여부 판정 (FN-MBR-DORM-002)
- **설명**: 본인인증 필요 여부, 재동의 필요 약관, 해제 가능 여부를 판정하여 안내하고 다음 단계로 이동시킨다
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 2-1 | dynamic | 휴면 해제 가능 여부 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) | 1 | 1 | 2 | 기본값 표시 |
| 2-2 | dynamic | 휴면 해제 가능 여부 영역 | vertical | 유형(노출 여부) | 0 | 1 | 3 | 오가니즘 미노출 |
| 2-3 | dynamic | 휴면 해제 가능 여부 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) | 1 | 1 | 4 | 기본값 표시 |
| 2-4 | dynamic | 휴면 해제 가능 여부 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) | 1 | 1 | 5 | 기본값 표시 |

### Organism: ogn-mbr-auth-required-check (본인인증 필요 여부 확인)
- **노출 조건**: 항상
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 본인인증 필요 여부 확인 — 인증 필요 안내
[상태:loading] skeleton 표시
[상태:error] 확인 실패 시 재시도 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | list-cell-auth-required | 본인인증 필요 항목 | list-cell | - | - | - | - | 인증 필수 여부 표시 |
| 2 | section-message-auth-info | 본인인증 안내 메시지 | section-message | info | - | - | - | 서버 제어 텍스트 |

### Organism: ogn-mbr-terms-reagree-check (재동의 필요 약관 확인)
- **노출 조건**: 조건부 (재동의 대상 약관 존재 시)
- **서버 제어 항목**: 유형(노출 여부)

**노출 케이스**:
```
[영역명] 재동의 필요 약관 확인 — 개정 약관 재동의 필요 안내
[상태:loading] skeleton 표시
[상태:error] 약관 조회 실패 시 오가니즘 미노출
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-terms-reagree | 재동의 필요 안내 | section-message | cautionary | - | - | - | 개정 약관 존재 시 노출 |

### Organism: ogn-mbr-dormant-release-eligibility (해제 가능 여부 안내)
- **노출 조건**: 항상 (판정 결과 기반)
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 해제 가능 여부 안내 — 해제 가능/불가 결과 표시
[상태:error] 판정 실패 시 재시도 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-eligibility | 해제 가능 여부 안내 | section-message | info | - | - | - | 가능/불가 텍스트 서버 제어 |
| 2 | section-message-restrict-reason | 해제 불가 사유 안내 | section-message | negative | - | - | - | 해제 불가 시 노출 |

### Organism: ogn-mbr-dormant-detect (휴면 해제 플로우 진입 CTA) — [참조: 진입 유도]
- **노출 조건**: 항상
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 해제 플로우 CTA — 다음 단계 이동
[액션:tap 본인인증 진행 버튼] navigate NOVA-MBR-FP-008-0
[액션:tap 취소 버튼] navigate NOVA-MBR-FP-006-0
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | action-area-dormant-check | 본인인증 진입 CTA 영역 | action-area | strong | onClick | navigate | NOVA-MBR-FP-008-0 | 해제 가능 시 활성화 |
