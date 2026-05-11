---
screen_id: NOVA-MBR-AP-010-0
process_id: PR-MBR-CS-002-06
writer: "(auto)"
---

# 화면 정보
- **모듈 코드**: MBR
- **화면 이름** (영문 kebab-case): dormant-release-complete
- **화면 한글명**: 휴면 해제 결과 안내
- **출처**: PR-MBR-CS-002-06
- **User Flow 내 위치**: /login/dormant-check/identity-verification/terms-agreement/complete

> **참고**: PR-MBR-CS-002-05(시스템 처리 — 휴면 해제 처리, FN-MBR-DORM-003)의 결과 UI를 포함. PR-005 처리 중 로딩 상태 포함.

# 기능 목록

## 기능 1: 휴면 해제 완료 안내 (FN-MBR-DORM-004)
- **설명**: 휴면 해제 처리 결과(해제 완료 시각, 복원 범위)와 후속 조치를 고객에게 안내하고 로그인 또는 홈으로 이동시킨다. 알림 실패 시 화면 안내 유지
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 1-1 | dynamic | 휴면 해제 완료 안내 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) | 1 | 1 | 1 | 기본값 표시 |
| 1-2 | dynamic | 휴면 해제 완료 안내 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) | 1 | 1 | 2 | 기본값 표시 |
| 1-3 | static | 휴면 해제 완료 안내 영역 | vertical | - | - | - | - | 기본값 표시 |

### Organism: ogn-mbr-dormant-result-check (해제 결과 확인)
- **노출 조건**: 항상
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 해제 결과 확인 — 휴면 해제 처리 결과 표시
[상태:loading] skeleton 표시 (PR-005 처리 중)
[상태:error] 결과 조회 실패 시 해제 상태 재조회 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | thumbnail-complete | 완료 이미지 | thumbnail | - | - | - | - | 휴면 해제 완료 일러스트 |
| 2 | section-message-release-result | 해제 결과 안내 | section-message | positive | - | - | - | 해제 완료 시각 / 복원 범위 텍스트 서버 제어 |
| 3 | section-message-result-error | 결과 조회 오류 안내 | section-message | negative | - | apiCall | - | 조회 실패 시 노출 |

### Organism: ogn-mbr-dormant-release-complete (휴면 해제 완료 안내)
- **노출 조건**: 항상
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 휴면 해제 완료 안내 — 복원 범위 및 후속 안내 제공
[상태:error] 복원 범위 없음 시 기본 이용 가능 안내 표시
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | list-cell-restore-range | 복원 범위 항목 | list-cell | - | - | - | - | 복원 범위 텍스트 서버 제어 |
| 2 | section-message-post-action | 후속 조치 안내 | section-message | info | - | - | - | 일부 정보 점검 필요 시 노출 |

### Organism: ogn-mbr-post-release-action (해제 후 이동 경로 안내)
- **노출 조건**: 항상
- **서버 제어 항목**: -

**노출 케이스**:
```
[영역명] 해제 후 이동 경로 안내 — 로그인 또는 홈 이동
[액션:tap 로그인하기 버튼] navigate NOVA-MBR-FP-006-0
[액션:tap 홈으로 이동 버튼] navigate -
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | action-area-post-release | 해제 후 이동 CTA 영역 | action-area | strong | onClick | navigate | NOVA-MBR-FP-006-0 | 로그인하기 (메인) / 홈으로 (보조) |
