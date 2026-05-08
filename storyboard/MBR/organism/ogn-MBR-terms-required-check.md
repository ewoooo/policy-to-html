---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-terms-required-check
컴포넌트 명: 필수 약관 확인
컴포넌트 설명: 필수 약관 동의 완료 여부를 확인하고 미동의 시 다음 단계 진행을 차단하는 오가니즘
관련 정책서: PG-MBR-TERM-001
연관 설계서: NOVA-MBR-PG-001-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|---|---|
| 오가니즘 ID | ogn-MBR-terms-required-check |
| 오가니즘 명 | 필수 약관 확인 |
| 오가니즘 설명 | 필수 약관 개별 체크박스 및 동의 완료 여부를 표시하는 영역 |
| 영역 레이아웃 | vertical |
| 노출 조건 | 항상 |
| 노출 케이스 | [상태:default] 필수 약관 체크박스 미체크 상태<br>[상태:checked] 필수 약관 체크 완료 → 다음 버튼 활성화<br>[상태:error] 필수 미동의 상태에서 다음 클릭 → 오류 표시 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | checkbox-required-terms | 필수 약관 체크박스 | checkbox | medium | onChange | setState | isRequiredTermsChecked | [정책:POL-MBR-TERM-001-06] 필수 약관 미동의 처리: 다음 단계 진행 불가 → blockNextStep: true<br>서버 제어: 필수 동의 완료 여부 |
| 2 | section-message-terms-error | 필수 약관 미동의 안내 | section-message | negative | - | - | - | 필수 약관 미동의 시 조건부 노출<br>[정책:POL-MBR-TERM-001-10] 약관 버전 적용 기준: 업무 진행 시점의 최신 버전 |
