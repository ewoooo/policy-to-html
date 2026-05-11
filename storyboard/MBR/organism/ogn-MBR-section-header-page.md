---
모듈_ID: MBR
컴포넌트_ID: ogn-MBR-section-header-page
컴포넌트_명: MBR 화면 제목 영역
컴포넌트_설명: PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘
관련_정책서: -
연관_설계서: NOVA-MBR-PG-001-0, NOVA-MBR-PG-002-0, NOVA-MBR-PG-003-0, NOVA-MBR-PG-005-0, NOVA-DORM-PG-001-0, NOVA-DORM-PG-002-0, NOVA-DORM-PG-003-0, NOVA-DORM-PG-004-0
사용된_화면: NOVA-MBR-PG-001-0, NOVA-MBR-PG-002-0, NOVA-MBR-PG-003-0, NOVA-MBR-PG-005-0, NOVA-DORM-PG-001-0, NOVA-DORM-PG-002-0, NOVA-DORM-PG-003-0, NOVA-DORM-PG-004-0
관련_정책_그룹: '-'
관련_기능: '-'
배포일: 2026-05-11
배포자: hkylee
현재_버전: 1.0.0
---

## 오가니즘 정보

| 항목 | 내용 |
|------|------|
| 오가니즘 ID | ogn-MBR-section-header-page |
| 오가니즘 명 | MBR 화면 제목 영역 |
| 오가니즘 설명 | PG 화면 최상단에 위치하며 뒤로가기 버튼과 화면 제목을 표시하는 공용 헤더 오가니즘. 모든 MBR/DORM PG 화면에서 공통으로 사용. |
| 영역 레이아웃 | vertical |
| 노출 조건 | 항상 |
| 노출 케이스 | 기본: 화면명 텍스트 표시 |
| 사용된 화면 | NOVA-MBR-PG-001-0 약관 동의, NOVA-MBR-PG-002-0 개인정보 입력, NOVA-MBR-PG-003-0 본인인증, NOVA-MBR-PG-005-0 가입 완료, NOVA-DORM-PG-001-0 로그인+휴면 감지, NOVA-DORM-PG-002-0 본인인증 (휴면), NOVA-DORM-PG-003-0 약관 재동의, NOVA-DORM-PG-004-0 휴면 해제 완료 |
| 관련 정책 그룹 | - |
| 관련 기능 | - |

## 상태 시나리오

| 상태 | 트리거 | 컴포넌트 변화 | 액션 |
|------|--------|-------------|------|
| default | 화면 진입 정상 | 화면명 텍스트 표시 | - |

## 컴포넌트 상세

| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |
|-----|------------|-----------|----------------|---------|--------|------|-------------|------|
| 1 | section-header-title | 화면 제목 | section-header | mobile | - | - | - | 서버 제어: 텍스트 내용 |
