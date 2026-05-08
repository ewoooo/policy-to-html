---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-terms-list
컴포넌트 명: 약관 목록 조회
컴포넌트 설명: 회원 가입에 필요한 필수·선택 약관 목록을 조회하고 전체 동의 체크박스를 제공하는 오가니즘
관련 정책서: PG-MBR-TERM-001, PG-MBR-TERM-003
연관 설계서: NOVA-MBR-PG-001-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|---|---|
| 오가니즘 ID | ogn-MBR-terms-list |
| 오가니즘 명 | 약관 목록 조회 |
| 오가니즘 설명 | 필수·선택 약관 목록을 표시하고 전체 동의 및 개별 동의를 처리하는 영역 |
| 영역 레이아웃 | vertical |
| 노출 조건 | 항상 |
| 노출 케이스 | [상태:loading] 약관 목록 API 호출 중 skeleton 표시<br>[상태:default] 약관 목록 정상 노출, 전체 동의 체크박스 + 개별 약관 항목<br>[상태:error] 약관 버전 불일치 시 section-message cautionary 표시 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | checkbox-agree-all | 전체 동의 체크박스 | checkbox | medium | onChange | setState | isAllChecked | [정책:POL-MBR-TERM-001-08] 전체 동의 범위: 필수 + 선택 약관<br>[정책:POL-MBR-TERM-001-09] 선택 약관 개별 해제 허용: true |
| 2 | list-cell-terms-required | 필수 약관 항목 목록 | list-cell | - | - | - | - | [정책:POL-MBR-TERM-001-01] 필수 약관: 서비스 이용약관, 개인정보 수집·이용 동의<br>서버 제어: 약관 목록, 필수·선택 구분, 약관 버전 |
| 3 | list-cell-terms-optional | 선택 약관 항목 목록 | list-cell | - | - | - | - | [정책:POL-MBR-TERM-001-02] 선택 약관: 마케팅 정보 수신 동의, 맞춤형 혜택 제공 동의 |
| 4 | accordion-terms-detail | 약관 전문 펼치기 | accordion | - | onClick | setState | isTermsExpanded | [정책:POL-MBR-TERM-001-11] 약관 상세 노출: 전문, 핵심 요약, 개정 이력 |
