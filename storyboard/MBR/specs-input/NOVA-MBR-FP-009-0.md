---
screen_id: NOVA-MBR-FP-009-0
process_id: PR-MBR-CS-002-04
writer: "(auto)"
---

# 화면 정보
- **모듈 코드**: MBR
- **화면 이름** (영문 kebab-case): terms-agreement
- **화면 한글명**: 약관 동의
- **출처**: PR-MBR-CS-002-04
- **User Flow 내 위치**: /login/dormant-check/identity-verification/terms-agreement

> **참고**: ogn-mbr-terms-list, ogn-mbr-optional-terms-agree는 공유 Organism으로 CS-001에서 owner 생성. ogn-mbr-required-terms-confirm은 CS-002 전용 Organism.

# 기능 목록

## 기능 1: 약관 동의 처리 (FN-MBR-COM-003)
- **설명**: 휴면 해제 재동의 대상 약관(개정된 필수 약관, 개인정보 수집·이용 동의)을 조회하고 동의 결과를 저장한다. 필수 약관 미동의 시 진행 불가
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 1-1 | dynamic | 약관 동의 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) / 개수 | 1 | 999 | 1 | 오류 항목 ogn-mbr-terms-list로 대체 |
| 1-2 | dynamic | 약관 동의 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) | 1 | 1 | 2 | 기본값 표시 |
| 1-3 | dynamic | 약관 동의 영역 | vertical | 유형(노출 여부) / 개수 | 0 | 999 | 3 | 오가니즘 미노출 |
| 1-4 | static | 약관 동의 영역 | vertical | - | - | - | - | 기본값 표시 |

### Organism: ogn-mbr-terms-list (약관 목록) — [공유 Organism, owner: US-MBR-CS-001]
- **노출 조건**: 항상 (재동의 대상 약관만 필터링 노출)
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용) / 개수

**노출 케이스**:
```
[영역명] 약관 목록 — 휴면 해제 재동의 대상 약관 목록
[액션:tap 전체 동의] setState allTermsAgreed
[액션:tap 개별 약관 동의] setState termAgreed
[상태:loading] skeleton 표시
[상태:error] 약관 버전 불일치 시 최신 약관 재동의 / 조회 실패 시 ogn-mbr-terms-list 대체 노출
[고지:필수|POL-MBR-TERM-001-03] 개정된 필수 약관 / 개인정보 수집·이용 동의
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | checkbox-all-agree | 전체 동의 체크박스 | checkbox | medium | onClick | setState | allTermsAgreed | [정책:POL-MBR-TERM-001-03] |
| 2 | list-cell-terms-item | 약관 항목 | list-cell | - | onClick | setState | termAgreed | 재동의 대상 약관 반복 |
| 3 | text-button-terms-detail | 약관 상세보기 | text-button | primary | onClick | navigate | - | 약관 상세 화면 이동 |

### Organism: ogn-mbr-required-terms-confirm (필수 약관 확인) — [CS-002 전용]
- **노출 조건**: 항상
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 필수 약관 확인 — 필수 약관 동의 여부 검증
[상태:error] 필수 미동의 시 진행 불가 안내
[고지:필수|POL-MBR-TERM-001-03] 개정된 필수 약관 동의 필수
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-required-terms | 필수 약관 미동의 안내 | section-message | negative | - | setState | requiredTermsError | 필수 미동의 시 노출 |

### Organism: ogn-mbr-optional-terms-agree (선택 약관 동의) — [공유 Organism, owner: US-MBR-CS-001]
- **노출 조건**: 조건부 (선택 약관 존재 시)
- **서버 제어 항목**: 유형(노출 여부) / 개수

**노출 케이스**:
```
[영역명] 선택 약관 동의 — 휴면 해제 맥락 선택 약관 재동의
[액션:tap 선택 약관 동의] setState optionalTermAgreed
[상태:error] 선택 약관 없을 시 오가니즘 미노출
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | checkbox-optional-terms | 선택 약관 체크박스 | checkbox | small | onClick | setState | optionalTermAgreed | 선택 항목 |
| 2 | text-button-optional-detail | 선택 약관 상세보기 | text-button | primary | onClick | navigate | - | 선택 약관 상세 이동 |

### Organism: ogn-mbr-terms-submit-cta (약관 동의 제출 CTA) — [CS-002 전용]
- **노출 조건**: 항상
- **서버 제어 항목**: -

**노출 케이스**:
```
[영역명] 약관 동의 제출 CTA — 필수 약관 동의 완료 시 활성화
[액션:tap 동의하고 계속 버튼] navigate NOVA-MBR-AP-010-0
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | action-area-terms-submit | 약관 동의 제출 CTA 영역 | action-area | strong | onClick | navigate | NOVA-MBR-AP-010-0 | 필수 약관 모두 동의 시 활성화 |
