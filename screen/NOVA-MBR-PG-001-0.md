---
화면 ID: NOVA-MBR-PG-001-0
화면명: 약관 동의
화면경로: 회원 가입 > 약관 동의
구현유형: PG
버전: 1.0.0
작성일: 2026-05-08
작성자: (auto)
---

## 화면 구성

| no. | 영역 유형 | 영역 설명 | 영역 레이아웃 | 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 서버 제어 항목 | 노출 개수 (최소) | 노출 개수 (최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | dynamic | 화면 제목 영역 | vertical | ogn-MBR-section-header | 화면 제목 영역 | 약관 동의 화면 상단 제목 표시 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |
| 2-1 | dynamic | 약관 동의 처리 영역 | vertical | ogn-MBR-terms-list | 약관 목록 조회 | 필수·선택 약관 목록 및 전체 동의 체크박스 | 약관 목록<br>필수·선택 구분<br>약관 버전 | 1 | 1 | 1 | ogn-MBR-terms-list로 대체 |
| 2-2 | dynamic | 약관 동의 처리 영역 | vertical | ogn-MBR-terms-required-check | 필수 약관 확인 | 필수 약관 체크박스 및 미동의 안내 | 필수 동의 완료 여부 | 1 | 1 | 2 | ogn-MBR-terms-list로 대체 |
| 2-3 | dynamic | 약관 동의 처리 영역 | vertical | ogn-MBR-terms-optional-agree | 선택 약관 동의 접수 | 선택 약관 개별 동의 체크박스 | 선택 약관 동의값 | 1 | 1 | 3 | ogn-MBR-terms-list로 대체 |
| 3-1 | dynamic | 법정대리인 동의 처리 영역 | vertical | ogn-MBR-guardian-info-input | 법정대리인 정보 접수 | 법정대리인 이름·연락처 입력 및 동의 요청 | 동의 요청 상태<br>동의 유효시간 | 0 | 1 | 1 | 섹션 전체 숨김 |
| 3-2 | dynamic | 법정대리인 동의 처리 영역 | vertical | ogn-MBR-guardian-consent-result | 동의 결과 확인 | 법정대리인 동의 완료 여부 안내 | 동의 완료 여부 | 0 | 1 | 2 | 섹션 전체 숨김 |
