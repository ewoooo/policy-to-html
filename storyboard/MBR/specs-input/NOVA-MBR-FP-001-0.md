---
screen_id: NOVA-MBR-FP-001-0
process_id: PR-MBR-CS-001-01
writer: "(auto)"
---

# 화면 정보
- **모듈 코드**: MBR
- **화면 이름** (영문 kebab-case): terms-agreement
- **화면 한글명**: 약관 동의
- **출처**: PR-MBR-CS-001-01
- **User Flow 내 위치**: /join/terms

# 기능 목록

## 기능 1: 약관 동의 처리
- **설명**: 회원 가입 시작 상태에서 가입에 필요한 필수·선택 약관을 조회하고 동의 결과를 저장한다. 필수 약관 미동의 시 진행 불가, 동의 저장 실패 시 재시도 안내.
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 1-1 | dynamic | 약관 동의 처리 영역 | vertical | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 1 | 1 | 1 | 기본값 표시 |
| 1-2 | dynamic | 약관 동의 처리 영역 | vertical | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 1 | 1 | 2 | 기본값 표시 |
| 1-3 | dynamic | 약관 동의 처리 영역 | vertical | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 0 | 1 | 3 | 오가니즘 미노출 |

### Organism: ogn-mbr-terms-list (약관 목록 조회)
- **노출 조건**: 항상
- **서버 제어 항목**: ☑ 유형(노출 여부) / ☑ 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 약관 목록 조회 — 약관 목록 표시
[상태:loading] skeleton 표시
[상태:error] 약관 버전 불일치: 최신 약관 재동의 안내
[고지:필수|POL-MBR-TERM-001-01] 회원 가입 필수 약관
[고지:필수|POL-MBR-TERM-001-02] 회원 가입 선택 약관
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-header-terms | 약관 목록 헤더 | section-header | mobile | - | - | - | 섹션 제목 영역 |
| 2 | checkbox-all-agree | 전체 동의 체크박스 | checkbox | medium | onChange | setState | allAgreed | [정책:POL-MBR-TERM-001-08] 전체 동의 적용 범위 |
| 3 | list-cell-terms-item | 약관 항목 셀 | list-cell | - | onClick | setState | termsDetail | 약관 전문 보기 링크 포함 |

### Organism: ogn-mbr-terms-mandatory-check (필수 약관 확인)
- **노출 조건**: 항상
- **서버 제어 항목**: ☑ 유형(노출 여부) / ☑ 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 필수 약관 확인 — 필수 약관 동의 처리
[액션:tap 다음] navigate NOVA-MBR-FP-002-0
[상태:error] 필수 미동의: 진행 불가 안내
[고지:필수|POL-MBR-TERM-001-01] 서비스 이용약관, 개인정보 수집·이용 동의
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | checkbox-terms-service | 서비스 이용약관 동의 | checkbox | medium | onChange | setState | termsServiceAgreed | [정책:POL-MBR-TERM-001-01] 필수 |
| 2 | checkbox-terms-privacy | 개인정보 수집·이용 동의 | checkbox | medium | onChange | setState | termsPrivacyAgreed | [정책:POL-MBR-TERM-001-01] 필수 |
| 3 | section-message-terms-error | 필수 약관 미동의 안내 | section-message | negative | - | - | - | 필수 약관 미동의 시 노출 |
| 4 | action-area-next | 다음 단계 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-FP-002-0 | [정책:POL-MBR-TERM-001-06] 필수 미동의 시 비활성화 |

### Organism: ogn-mbr-terms-optional-agree (선택 약관 동의 접수)
- **노출 조건**: 항상 (선택 약관 존재 시)
- **서버 제어 항목**: ☑ 유형(노출 여부) / ☑ 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 선택 약관 동의 접수 — 선택 약관 동의 처리
[고지:필수|POL-MBR-TERM-001-02] 마케팅 정보 수신 동의, 맞춤형 혜택 제공 동의
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | checkbox-terms-marketing | 마케팅 정보 수신 동의 | checkbox | small | onChange | setState | termsMarketingAgreed | [정책:POL-MBR-TERM-001-02] 선택 |
| 2 | checkbox-terms-benefit | 맞춤형 혜택 제공 동의 | checkbox | small | onChange | setState | termsBenefitAgreed | [정책:POL-MBR-TERM-001-02] 선택 |
| 3 | text-button-terms-detail | 약관 상세 보기 | text-button | primary | onClick | setState | termsDetailOpen | 약관 전문 펼치기 |
