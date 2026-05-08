---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-input-format-validation
컴포넌트 명: 입력 형식 검증
컴포넌트 설명: 회원정보 입력값의 형식·길이·필수값을 실시간으로 검증하고 오류 피드백을 제공하는 오가니즘
관련 정책서: PG-MBR-INFO-002
연관 설계서: NOVA-MBR-PG-002-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|---|---|
| 오가니즘 ID | ogn-MBR-input-format-validation |
| 오가니즘 명 | 입력 형식 검증 |
| 오가니즘 설명 | 입력 중 및 다음 단계 이동 시 실시간 형식 오류 피드백을 제공하는 영역 |
| 영역 레이아웃 | vertical |
| 노출 조건 | 입력 중 / 다음 단계 이동 시 |
| 노출 케이스 | [상태:valid] 유효한 입력값 → 정상 표시<br>[상태:error] 형식 오류 → section-message negative 표시<br>[상태:loading] 서버 검증 중 → 필드 로딩 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | section-message-format-error | 입력 형식 오류 안내 | section-message | negative | - | - | - | [정책:POL-MBR-INFO-002-13] 오류 안내 문구: '입력값을 다시 확인해 주세요.'<br>[정책:POL-MBR-INFO-002-12] 검증 시점: 입력 중, 다음 단계 이동 시, 가입 완료 요청 시<br>서버 제어: 검증 규칙 |
