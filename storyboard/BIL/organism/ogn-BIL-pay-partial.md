---
모듈 ID: BIL
컴포넌트 ID: ogn-BIL-pay-partial
컴포넌트 명: 부분·전체 납부 구분
컴포넌�� 설명: 전체 납부 또는 부분 납부를 선택할 수 있는 구분 UI를 제공한다
관��� 정책서: PG-BIL-PAY-001
연관 설계서: NOVA-BIL-PG-002-0
배포일: 2026-05-06
배포자: Claude
현재 버전: v1.0
---

## 오가니즘 ��보

| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |
|------------|-----------|-------------|-------------|----------|-----------|
| ogn-BIL-pay-partial | 부분·전체 납부 구분 | 전체 납부 또는 부분 납부를 선택할 수 있는 구분 UI를 제공한다 | vertical | 납부 대상 있음 AND 부분 납부 가능 | BSS가 부분 납부 가능으로 반환한 경우 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |
|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|
| 1 | segmented-control-pay-type | 납부 유형 선택 | segmented-control | solid | onChange | setState | paymentType | - | [정책:POL-BIL-PAY-001-05] BSS 부분 납부 가능 범위 내에서만 허용<br>전체/부분 선택 |
| 2 | text-field-partial-amount | 부분 납부 금액 입력 | text-field | - | onChange | setState | partialAmount | 노출 여부 | 부분 납부 선택 시 노출 |
