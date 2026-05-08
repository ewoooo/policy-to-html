---
모듈 ID: MBR
컴포넌트 ID: ogn-MBR-terms-optional-agree
컴포넌트 명: 선택 약관 동의 접수
컴포넌트 설명: 선택 약관 개별 동의 체크박스를 제공하며 미동의 시에도 기본 업무 진행이 가능한 오가니즘
관련 정책서: PG-MBR-TERM-001
연관 설계서: NOVA-MBR-PG-001-0
배포일: 2026-05-08
배포자: (auto)
현재 버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|---|---|
| 오가니즘 ID | ogn-MBR-terms-optional-agree |
| 오가니즘 명 | 선택 약관 동의 접수 |
| 오가니즘 설명 | 선택 약관 목록을 표시하고 개별 동의를 접수하는 영역 |
| 영역 레이아웃 | vertical |
| 노출 조건 | 항상 |
| 노출 케이스 | [상태:default] 선택 약관 체크박스 미체크 상태 (기본 업무 진행 가능)<br>[상태:checked] 선택 약관 개별 또는 전체 체크 |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|---|---|---|---|---|---|---|---|---|
| 1 | checkbox-marketing | 마케팅 정보 수신 동의 | checkbox | small | onChange | setState | isMarketingChecked | [정책:POL-MBR-TERM-001-07] 선택 약관 미동의 처리: 기본 업무 진행 가능<br>[정책:POL-MBR-TERM-001-09] 선택 약관 개별 해제 허용: true<br>서버 제어: 선택 약관 동의값 |
| 2 | checkbox-personalized | 맞춤형 혜택 제공 동의 | checkbox | small | onChange | setState | isPersonalizedChecked | [정책:POL-MBR-TERM-001-09] 선택 약관 개별 해제 허용: true |
