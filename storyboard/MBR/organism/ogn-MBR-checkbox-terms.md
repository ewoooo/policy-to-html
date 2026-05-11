---
모듈_ID: MBR
컴포넌트_ID: ogn-MBR-checkbox-terms
컴포넌트_명: MBR 약관 동의
컴포넌트_설명: 필수·선택 약관 목록을 표시하고 전체 동의 및 개별 동의를 처리하는 영역
관련_정책서: PG-MBR-TERM-001, PG-MBR-TERM-003, PG-MBR-TERM-002
연관_설계서: NOVA-MBR-PG-001-0, NOVA-DORM-PG-003-0
사용된_화면: NOVA-MBR-PG-001-0, NOVA-DORM-PG-003-0
관련_정책_그룹: PG-MBR-TERM (약관 동의)
관련_기능: FN-MBR-COM-003
배포일: 2026-05-11
배포자: hkylee
현재_버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|------|------|
| 오가니즘 ID | ogn-MBR-checkbox-terms |
| 오가니즘 명 | MBR 약관 동의 |
| 오가니즘 설명 | 업무별 약관 목록(필수·선택)을 조회하여 전체 동의 및 개별 동의 처리. 회원 가입(PG-001)과 휴면 해제 재동의(DORM-003)에서 공통 사용. businessType 파라미터로 노출 약관 분기. |
| 영역 레이아웃 | vertical |
| 노출 조건 | 항상 |
| 노출 케이스 | 기본: 약관 목록 표시, 전체동의 체크박스 미선택 상태<br>error: 약관 버전 불일치 / 동의 저장 실패 시 오류 안내 노출<br>blocked: 필수 약관 미동의 시 다음 버튼 disabled 유지 |
| 사용된 화면 | NOVA-MBR-PG-001-0 약관 동의, NOVA-DORM-PG-003-0 약관 재동의 |
| 관련 정책 그룹 | PG-MBR-TERM 약관 동의 — PG-MBR-TERM-001, PG-MBR-TERM-002, PG-MBR-TERM-003 |
| 관련 기능 | FN-MBR-COM-003 약관 동의 오류 |

## 상태 시나리오

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|------|--------|-------------|------|
| default | 화면 진입 정상 | 약관 목록 표시, 전체동의 체크박스 미선택 | - |
| loading | API 호출 중 | skeleton 표시 | - |
| error | 약관 버전 불일치 / 저장 실패 | section-message-terms-error 노출 | setState termsErrorVisible |
| blocked | 필수 약관 미동의 상태 | 다음 버튼 disabled, 오류 안내 유지 | setState errorHighlight |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|-----|------------|-----------|----------------|---------|--------|------|-------------|------|
| 1 | checkbox-all-terms | 전체 동의 체크박스 | checkbox | medium | onChange | setState | allTermsChecked | POL-MBR-TERM-001-08 전체 동의 적용 범위: 필수+선택 |
| 2 | checkbox-required-term | 필수 약관 체크박스 | checkbox | small | onChange | setState | termChecked | POL-MBR-TERM-001-01 필수 약관 목록 |
| 3 | accordion-term-detail | 약관 상세 펼치기 | accordion | - | onClick | setState | accordionExpanded | 약관 전문 인라인 펼침 |
| 4 | checkbox-optional-term | 선택 약관 체크박스 | checkbox | small | onChange | setState | termChecked | POL-MBR-TERM-001-02 선택 약관 목록 |
| 5 | section-message-terms-error | 약관 오류 안내 | section-message | negative | - | setState | termsErrorVisible | 약관 버전 불일치 또는 저장 실패 시 노출 |
