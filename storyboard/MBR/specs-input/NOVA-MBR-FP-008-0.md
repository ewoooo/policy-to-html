---
screen_id: NOVA-MBR-FP-008-0
process_id: PR-MBR-CS-002-03
writer: "(auto)"
---

# 화면 정보
- **모듈 코드**: MBR
- **화면 이름** (영문 kebab-case): identity-verification
- **화면 한글명**: 본인인증
- **출처**: PR-MBR-CS-002-03
- **User Flow 내 위치**: /login/dormant-check/identity-verification

> **참고**: US-MBR-CS-001의 본인인증 화면(NOVA-MBR-FP-003-0)과 구조 공유. 업무구분=휴면해제로 컨텍스트 분기. ogn-mbr-auth-method, ogn-mbr-auth-request는 공유 Organism으로 CS-001에서 owner 생성.

# 기능 목록

## 기능 1: 본인인증 처리 (FN-MBR-COM-002)
- **설명**: 휴면 해제 업무구분으로 인증수단(휴대폰/PASS/공동인증서)을 선택하고 인증 요청을 생성하여 본인인증을 완료한다. 인증 실패 시 최대 5회 재시도 가능, 초과 시 제한 처리
- **우선순위**: P0
- **노출 방식**: dynamic

### Screen-SB 행
| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 서버제어항목 | 노출개수(최소) | 노출개수(최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|
| 1-1 | dynamic | 본인인증 처리 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) / 순서 | 1 | 1 | 1 | 기본값 표시 |
| 1-2 | dynamic | 본인인증 처리 영역 | vertical | 유형(노출 여부) / 유형(텍스트 내용) | 1 | 1 | 2 | 기본값 표시 |

### Organism: ogn-mbr-auth-method (인증수단 선택) — [공유 Organism, owner: US-MBR-CS-001]
- **노출 조건**: 항상
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용) / 순서

**노출 케이스**:
```
[영역명] 인증수단 선택 — 업무구분=휴면해제 기준 인증수단 노출
[액션:tap 인증수단 선택] setState selectedAuthMethod
[상태:loading] skeleton 표시
[상태:error] 수단 조회 실패 시 기본값(휴대폰 본인인증) 표시
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | list-cell-phone-auth | 휴대폰 본인인증 | list-cell | - | onClick | setState | selectedAuthMethod=phone | 기본 노출 수단 |
| 2 | list-cell-pass-auth | PASS 인증 | list-cell | - | onClick | setState | selectedAuthMethod=pass | - |
| 3 | list-cell-cert-auth | 공동인증서 | list-cell | - | onClick | setState | selectedAuthMethod=cert | - |

### Organism: ogn-mbr-auth-request (인증 요청) — [공유 Organism, owner: US-MBR-CS-001]
- **노출 조건**: 항상
- **서버 제어 항목**: 유형(노출 여부) / 유형(텍스트 내용)

**노출 케이스**:
```
[영역명] 인증 요청 — 선택 수단 기반 인증번호 발송 및 입력
[액션:tap 인증 요청 버튼] apiCall -
[액션:tap 인증 확인 버튼] apiCall -
[액션:tap 재발송 버튼] apiCall -
[상태:loading] skeleton 표시
[상태:error] 인증번호 만료 시 재발급 안내 / 실패 한도 초과 시 재시도 제한 / 외부 인증기관 오류 시 대체 수단 안내
```

**컴포넌트 상세**:
| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | text-field-auth-number | 인증번호 입력 | text-field | - | onChange | setState | authNumber | 6자리 숫자 |
| 2 | button-resend | 인증번호 재발송 | button | outlined, primary | onClick | apiCall | - | 60초 후 활성화, 최대 5회 |
| 3 | action-area-auth-confirm | 인증 확인 CTA 영역 | action-area | strong | onClick | apiCall | - | 인증 결과 검증 |
| 4 | section-message-auth-error | 인증 오류 안내 | section-message | negative | - | setState | authErrorMsg | 실패 횟수 포함 안내 |
| 5 | section-message-auth-info | 인증번호 발송 안내 | section-message | info | - | - | - | 3분 유효시간 안내 |
