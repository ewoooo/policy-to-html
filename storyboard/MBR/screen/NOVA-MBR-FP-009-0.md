---
화면_ID: NOVA-MBR-FP-009-0
화면명: 약관 동의
화면경로: /login/dormant-check/identity-verification/terms-agreement
구현유형: FP
관련_정책_그룹: PG-MBR-TERM-001 (약관 적용 대상 및 동의 조건 정책) / PG-MBR-TERM-003 (약관 동의 이력 관리 정책)
관련_기능: FN-MBR-COM-003
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 화면 구성

| no. | 영역 유형 | 영역 설명 | 영역 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버 제어 항목 | 노출 개수 (최소) | 노출 개수 (최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1-1 | dynamic | 약관 동의 영역 | vertical | ogn-mbr-terms-list | 약관 목록 | 휴면 해제 재동의 대상 약관 목록 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용)<br>☑ 개수 | 1 | 999 | 1 | 오류 항목 ogn-mbr-terms-list로 대체 |
| 1-2 | dynamic | 약관 동의 영역 | vertical | ogn-mbr-required-terms-confirm | 필수 약관 확인 | 필수 약관 동의 여부 검증 안내 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 1 | 1 | 2 | 기본값 표시 |
| 1-3 | dynamic | 약관 동의 영역 | vertical | ogn-mbr-terms-optional-agree | 선택 약관 동의 | 휴면 해제 맥락 선택 약관 재동의 | ☑ 유형(노출 여부)<br>☑ 개수 | 0 | 999 | 3 | 오가니즘 미노출 |
| 2 | static | CTA 영역 | vertical | ogn-mbr-terms-submit-cta | 약관 동의 제출 CTA | 필수 약관 동의 완료 시 다음 단계 이동 | - | - | - | - | 기본값 표시 |

## 화면 전환

| From | → | To | 전환 조건 | 전달 데이터 |
|---|---|---|---|---|
| NOVA-MBR-FP-009-0 | → | NOVA-MBR-AP-010-0 | 필수 약관 모두 동의 후 동의하고 계속 버튼 클릭 | termsAgreedList, agreementHistoryId |
| NOVA-MBR-FP-009-0 | → | NOVA-MBR-FP-008-0 | 뒤로가기 | - |

## 정책 참조

### States (FN 예외 케이스)

| State | 분류 | UX 처리 | FN Ref |
|-------|------|--------|--------|
| default | 기본 | 재동의 대상 약관 목록 표시 | — |
| required_terms_missing | 필수 미동의 | 진행 불가 안내, 버튼 비활성화 유지 | FN-MBR-COM-003 |
| terms_version_mismatch | 약관 버전 불일치 | 최신 약관 재동의 유도 | FN-MBR-COM-003 |
| terms_load_error | 약관 조회 실패 | 재시도 안내 section-message 노출 | FN-MBR-COM-003 |
| terms_save_error | 동의 저장 실패 | 재시도 안내 section-message 노출 | FN-MBR-COM-003 |
