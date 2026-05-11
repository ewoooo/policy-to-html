---
화면_ID: NOVA-MBR-AP-007-0
화면명: 휴면 여부 확인
화면경로: /login/dormant-check
구현유형: AP
관련_정책_그룹: PG-MBR-STAT-001 (회원 상태 조회 및 해석 기준 정책) / PG-MBR-DORM-001 (휴면 해제 진입 판정 기준 정책)
관련_기능: FN-MBR-COM-001 / FN-MBR-DORM-002
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 화면 구성

| no. | 영역 유형 | 영역 설명 | 영역 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버 제어 항목 | 노출 개수 (최소) | 노출 개수 (최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | dynamic | 회원 상태 조회 영역 | vertical | ogn-mbr-dormant-status-view | 휴면 회원 상태 조회 | 현재 휴면 상태 이미지 및 안내 텍스트 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 1 | 1 | 1 | 기본값 표시 |
| 2-1 | dynamic | 휴면 해제 가능 여부 영역 | vertical | ogn-mbr-auth-required-check | 본인인증 필요 여부 확인 | 본인인증 필요 여부 안내 및 목록 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 1 | 1 | 2 | 기본값 표시 |
| 2-2 | dynamic | 휴면 해제 가능 여부 영역 | vertical | ogn-mbr-terms-reagree-check | 재동의 필요 약관 확인 | 개정 약관 재동의 필요 안내 | ☑ 유형(노출 여부) | 0 | 1 | 3 | 오가니즘 미노출 |
| 2-3 | dynamic | 휴면 해제 가능 여부 영역 | vertical | ogn-mbr-dormant-release-eligibility | 해제 가능 여부 안내 | 해제 가능/불가 판정 결과 표시 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 1 | 1 | 4 | 기본값 표시 |
| 2-4 | dynamic | 휴면 해제 가능 여부 영역 | vertical | ogn-mbr-dormant-detect | 휴면 해제 플로우 진입 CTA | 본인인증 진행 / 취소 버튼 영역 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 1 | 1 | 5 | 기본값 표시 |

## 화면 전환

| From | → | To | 전환 조건 | 전달 데이터 |
|---|---|---|---|---|
| NOVA-MBR-AP-007-0 | → | NOVA-MBR-FP-008-0 | 해제 가능 판정 완료 후 본인인증 진행 버튼 클릭 | memberStatusCode, eligibilityResult |
| NOVA-MBR-AP-007-0 | → | NOVA-MBR-FP-006-0 | 취소 버튼 클릭 | - |

## 정책 참조

### States (FN 예외 케이스)

| State | 분류 | UX 처리 | FN Ref |
|-------|------|--------|--------|
| default | 기본 | 휴면 상태 및 해제 필요 정보 표시 | — |
| auth_required | 본인인증 필요 | 본인인증 필요 항목 노출 | FN-MBR-DORM-002 |
| terms_reagree_required | 약관 재동의 필요 | 재동의 약관 안내 노출 | FN-MBR-DORM-002 |
| release_blocked | 해제 불가 | 해제 불가 사유 및 문의 경로 안내 | FN-MBR-DORM-002 |
| eligibility_check_error | 판정 실패 | 재시도 안내 section-message 노출 | FN-MBR-DORM-002 |
