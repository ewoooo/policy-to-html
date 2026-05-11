---
화면_ID: NOVA-MBR-AP-010-0
화면명: 휴면 해제 결과 안내
화면경로: /login/dormant-check/identity-verification/terms-agreement/complete
구현유형: AP
관련_정책_그룹: PG-MBR-DORM-004 (휴면 해제 완료 안내 정책)
관련_기능: FN-MBR-DORM-004
작성일: 2026-05-11
작성자: (auto)
버전: 1.0.0
---

## 화면 구성

| no. | 영역 유형 | 영역 설명 | 영역 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버 제어 항목 | 노출 개수 (최소) | 노출 개수 (최대) | 노출 우선순위 | 오류 처리 방식 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1-1 | dynamic | 휴면 해제 완료 안내 영역 | vertical | ogn-mbr-dormant-result-check | 해제 결과 확인 | 휴면 해제 처리 결과 표시 및 오류 안내 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 1 | 1 | 1 | 기본값 표시 |
| 1-2 | dynamic | 휴면 해제 완료 안내 영역 | vertical | ogn-mbr-dormant-release-complete | 휴면 해제 완료 안내 | 복원 범위 및 후속 조치 안내 | ☑ 유형(노출 여부)<br>☑ 유형(텍스트 내용) | 1 | 1 | 2 | 기본값 표시 |
| 2 | static | CTA 영역 | vertical | ogn-mbr-post-release-action | 해제 후 이동 경로 안내 | 로그인 또는 홈 이동 CTA | - | - | - | - | 기본값 표시 |

## 화면 전환

| From | → | To | 전환 조건 | 전달 데이터 |
|---|---|---|---|---|
| NOVA-MBR-AP-010-0 | → | NOVA-MBR-FP-006-0 | 로그인하기 버튼 클릭 | - |

## 정책 참조

### States (FN 예외 케이스)

| State | 분류 | UX 처리 | FN Ref |
|-------|------|--------|--------|
| default | 기본 | 해제 완료 결과 및 복원 범위 표시 | — |
| loading | 처리 중 | PR-005 처리 중 skeleton 표시 | FN-MBR-DORM-004 |
| result_check_error | 결과 조회 실패 | 해제 상태 재조회 안내 section-message 노출 | FN-MBR-DORM-004 |
| no_restore_range | 복원 범위 없음 | 기본 이용 가능 안내 표시 | FN-MBR-DORM-004 |
| post_action_info | 후속 점검 필요 | 내정보 확인 액션 안내 노출 | FN-MBR-DORM-004 |
| notification_fail | 알림 발송 실패 | 화면 안내 유지 (알림 실패 별도 표시 없음) | FN-MBR-DORM-004 |
