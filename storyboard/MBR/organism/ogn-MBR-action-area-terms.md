---
모듈_ID: MBR
컴포넌트_ID: ogn-MBR-action-area-terms
컴포넌트_명: MBR 약관 동의 CTA
컴포넌트_설명: 약관 동의 완료 후 다음 단계로 이동하는 하단 고정 CTA 버튼 영역
관련_정책서: PG-MBR-TERM-001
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
| 오가니즘 ID | ogn-MBR-action-area-terms |
| 오가니즘 명 | MBR 약관 동의 CTA |
| 오가니즘 설명 | 약관 동의 화면의 하단 고정 CTA 버튼 영역. 필수 약관 미동의 시 버튼 disabled. 회원 가입(PG-001)에서는 개인정보 입력으로, 휴면 해제 재동의(DORM-003)에서는 휴면 해제 처리로 이동. |
| 영역 레이아웃 | vertical |
| 노출 조건 | 항상 |
| 노출 케이스 | 기본: 다음 버튼 disabled 상태 (필수 약관 미동의)<br>blocked: 필수 약관 미동의 시 버튼 disabled 유지 |
| 사용된 화면 | NOVA-MBR-PG-001-0 약관 동의, NOVA-DORM-PG-003-0 약관 재동의 |
| 관련 정책 그룹 | PG-MBR-TERM 약관 동의 — PG-MBR-TERM-001 |
| 관련 기능 | FN-MBR-COM-003 약관 동의 오류 |

## 상태 시나리오

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|------|--------|-------------|------|
| default | 화면 진입 정상 | 다음 버튼 disabled 상태 | - |
| blocked | 필수 약관 미동의 | 다음 버튼 disabled 유지 | setState errorHighlight |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|-----|------------|-----------|----------------|---------|--------|------|-------------|------|
| 1 | action-area-next | 다음 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-002-0 | POL-MBR-TERM-001-06 필수 약관 미동의 시 disabled |
