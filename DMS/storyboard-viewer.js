// ── Embedded Data (fallback for static/offline use) ──
const EMBEDDED_DATA = {"MBR":{"screens":[{"filename":"NOVA-MBR-PG-001-0.md","meta":{"화면 ID":"NOVA-MBR-PG-001-0","화면명":"약관 동의","화면경로":"회원 가입 > 약관 동의","구현유형":"PG","버전":"1.0.0","작성일":"2026-05-08","작성자":"(auto)"},"body":"\n## 화면 스케치\n\n```\n┌─────────────────────────────┐\n│[0] ← 약관 동의               │\n├─────────────────────────────┤\n│[1-1]                        │\n│  ☑ 전체 동의                 │\n│  ☑ 서비스 이용약관 (필수) ›   │\n│  ☑ 개인정보 처리방침 (필수) › │\n│  □ 마케팅 정보 수신 (선택) ›  │\n├─────────────────────────────┤\n│[2-1] ▲ 만 14세 미만 시 노출  │\n│  법정대리인 이름 / 연락처     │\n│  법정대리인 동의 요청         │\n├─────────────────────────────┤\n│[1-2]        [ 다음 ]         │\n└─────────────────────────────┘\n```\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n| 0 | dynamic | 화면 제목 영역 | vertical | ogn-MBR-section-header | 화면 제목 영역 | PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 1-1 | dynamic | 약관 동의 영역 | vertical | ogn-MBR-terms-agree | 약관 동의 | 필수·선택 약관 목록을 표시하고 전체 동의 및 개별 동의를 처리하는 영역 | 노출 여부, 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 1-2 | dynamic | 약관 동의 영역 | vertical | ogn-MBR-terms-cta | 약관 동의 CTA | 약관 동의 완료 후 다음 단계로 이동하는 하단 고정 CTA 버튼 영역 | - | 1 | 1 | 2 | 기본값 표시 |\n| 2-1 | dynamic | 법정대리인 동의 영역 | vertical | ogn-MBR-legal-guardian-request | 법정대리인 동의 요청 | 만 14세 미만 고객의 법정대리인 이름·연락처를 입력받고 동의 요청을 발송하는 영역 | 노출 여부 | 0 | 1 | 3 | 오류 항목 미노출 |\n","raw":"---\n화면 ID: NOVA-MBR-PG-001-0\n화면명: 약관 동의\n화면경로: 회원 가입 > 약관 동의\n구현유형: PG\n버전: 1.0.0\n작성일: 2026-05-08\n작성자: (auto)\n---\n\n## 화면 스케치\n\n```\n┌─────────────────────────────┐\n│[0] ← 약관 동의               │\n├─────────────────────────────┤\n│[1-1]                        │\n│  ☑ 전체 동의                 │\n│  ☑ 서비스 이용약관 (필수) ›   │\n│  ☑ 개인정보 처리방침 (필수) › │\n│  □ 마케팅 정보 수신 (선택) ›  │\n├─────────────────────────────┤\n│[2-1] ▲ 만 14세 미만 시 노출  │\n│  법정대리인 이름 / 연락처     │\n│  법정대리인 동의 요청         │\n├─────────────────────────────┤\n│[1-2]        [ 다음 ]         │\n└─────────────────────────────┘\n```\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n| 0 | dynamic | 화면 제목 영역 | vertical | ogn-MBR-section-header | 화면 제목 영역 | PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 1-1 | dynamic | 약관 동의 영역 | vertical | ogn-MBR-terms-agree | 약관 동의 | 필수·선택 약관 목록을 표시하고 전체 동의 및 개별 동의를 처리하는 영역 | 노출 여부, 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 1-2 | dynamic | 약관 동의 영역 | vertical | ogn-MBR-terms-cta | 약관 동의 CTA | 약관 동의 완료 후 다음 단계로 이동하는 하단 고정 CTA 버튼 영역 | - | 1 | 1 | 2 | 기본값 표시 |\n| 2-1 | dynamic | 법정대리인 동의 영역 | vertical | ogn-MBR-legal-guardian-request | 법정대리인 동의 요청 | 만 14세 미만 고객의 법정대리인 이름·연락처를 입력받고 동의 요청을 발송하는 영역 | 노출 여부 | 0 | 1 | 3 | 오류 항목 미노출 |\n"},{"filename":"NOVA-MBR-PG-002-0.md","meta":{"화면 ID":"NOVA-MBR-PG-002-0","화면명":"개인정보 입력","화면경로":"회원 가입 > 약관 동의 > 개인정보 입력","구현유형":"PG","버전":"1.0.0","작성일":"2026-05-08","작성자":"(auto)"},"body":"\n## 화면 스케치\n\n```\n┌─────────────────────────────┐\n│[0] ← 개인정보 입력           │\n├─────────────────────────────┤\n│[1]                          │\n│  아이디 입력 필드             │\n│  비밀번호 입력 필드           │\n│  비밀번호 확인 필드           │\n│  이메일 입력 필드             │\n│  휴대폰번호 입력 필드         │\n├─────────────────────────────┤\n│[2] ▲ 진입 제한 사유 존재 시  │\n│  제한 안내 메시지             │\n│  [ 분기 안내 액션 버튼 ]      │\n├─────────────────────────────┤\n│           [ 다음 ]           │\n└─────────────────────────────┘\n```\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n| 0 | dynamic | 화면 제목 영역 | vertical | ogn-MBR-section-header | 화면 제목 영역 | PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 1 | dynamic | 회원정보 입력 영역 | vertical | ogn-MBR-member-info-form | 회원정보 입력 폼 | 아이디, 비밀번호, 이메일, 연락처 등 회원 가입 필수 정보를 입력하는 폼 영역 | 텍스트 내용, 노출 여부 | 1 | 1 | 1 | 기본값 표시 |\n| 2 | dynamic | 가입 진입 분기 안내 영역 | vertical | ogn-MBR-join-entry-guide | 가입 진입 분기 안내 | 이미 가입된 회원 / 휴면 회원 / 재가입 제한 대상 진입 시 분기 안내 메시지와 액션 버튼을 제공하는 영역 | 노출 여부, 텍스트 내용 | 0 | 1 | 2 | 오류 항목 미노출 |\n","raw":"---\n화면 ID: NOVA-MBR-PG-002-0\n화면명: 개인정보 입력\n화면경로: 회원 가입 > 약관 동의 > 개인정보 입력\n구현유형: PG\n버전: 1.0.0\n작성일: 2026-05-08\n작성자: (auto)\n---\n\n## 화면 스케치\n\n```\n┌─────────────────────────────┐\n│[0] ← 개인정보 입력           │\n├─────────────────────────────┤\n│[1]                          │\n│  아이디 입력 필드             │\n│  비밀번호 입력 필드           │\n│  비밀번호 확인 필드           │\n│  이메일 입력 필드             │\n│  휴대폰번호 입력 필드         │\n├─────────────────────────────┤\n│[2] ▲ 진입 제한 사유 존재 시  │\n│  제한 안내 메시지             │\n│  [ 분기 안내 액션 버튼 ]      │\n├─────────────────────────────┤\n│           [ 다음 ]           │\n└─────────────────────────────┘\n```\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n| 0 | dynamic | 화면 제목 영역 | vertical | ogn-MBR-section-header | 화면 제목 영역 | PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 1 | dynamic | 회원정보 입력 영역 | vertical | ogn-MBR-member-info-form | 회원정보 입력 폼 | 아이디, 비밀번호, 이메일, 연락처 등 회원 가입 필수 정보를 입력하는 폼 영역 | 텍스트 내용, 노출 여부 | 1 | 1 | 1 | 기본값 표시 |\n| 2 | dynamic | 가입 진입 분기 안내 영역 | vertical | ogn-MBR-join-entry-guide | 가입 진입 분기 안내 | 이미 가입된 회원 / 휴면 회원 / 재가입 제한 대상 진입 시 분기 안내 메시지와 액션 버튼을 제공하는 영역 | 노출 여부, 텍스트 내용 | 0 | 1 | 2 | 오류 항목 미노출 |\n"},{"filename":"NOVA-MBR-PG-003-0.md","meta":{"화면 ID":"NOVA-MBR-PG-003-0","화면명":"본인인증","화면경로":"회원 가입 > 약관 동의 > 개인정보 입력 > 본인인증","구현유형":"PG","버전":"1.0.0","작성일":"2026-05-08","작성자":"(auto)"},"body":"\n## 화면 스케치\n\n```\n┌─────────────────────────────┐\n│[0] ← 본인인증                │\n├─────────────────────────────┤\n│[1]                          │\n│  ○ 휴대폰 인증               │\n│  ○ PASS 인증                 │\n│  ○ 공동인증서 인증            │\n│                             │\n│  인증번호 입력 필드  [타이머]  │\n│  [인증번호 요청] [재요청]     │\n│  오류: 잔여 횟수 안내         │\n│        [ 인증 완료 ]          │\n└─────────────────────────────┘\n```\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n| 0 | dynamic | 화면 제목 영역 | vertical | ogn-MBR-section-header | 화면 제목 영역 | PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 1 | dynamic | 본인인증 영역 | vertical | ogn-MBR-auth-method-select | 본인인증 수단 선택 및 인증 | 휴대폰/PASS/공동인증서 중 인증수단을 선택하고 인증번호를 입력·검증하는 영역 | 허용 인증수단, 노출 여부, 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n","raw":"---\n화면 ID: NOVA-MBR-PG-003-0\n화면명: 본인인증\n화면경로: 회원 가입 > 약관 동의 > 개인정보 입력 > 본인인증\n구현유형: PG\n버전: 1.0.0\n작성일: 2026-05-08\n작성자: (auto)\n---\n\n## 화면 스케치\n\n```\n┌─────────────────────────────┐\n│[0] ← 본인인증                │\n├─────────────────────────────┤\n│[1]                          │\n│  ○ 휴대폰 인증               │\n│  ○ PASS 인증                 │\n│  ○ 공동인증서 인증            │\n│                             │\n│  인증번호 입력 필드  [타이머]  │\n│  [인증번호 요청] [재요청]     │\n│  오류: 잔여 횟수 안내         │\n│        [ 인증 완료 ]          │\n└─────────────────────────────┘\n```\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n| 0 | dynamic | 화면 제목 영역 | vertical | ogn-MBR-section-header | 화면 제목 영역 | PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 1 | dynamic | 본인인증 영역 | vertical | ogn-MBR-auth-method-select | 본인인증 수단 선택 및 인증 | 휴대폰/PASS/공동인증서 중 인증수단을 선택하고 인증번호를 입력·검증하는 영역 | 허용 인증수단, 노출 여부, 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n"},{"filename":"NOVA-MBR-PG-005-0.md","meta":{"화면 ID":"NOVA-MBR-PG-005-0","화면명":"가입 완료","화면경로":"회원 가입 > 약관 동의 > 개인정보 입력 > 본인인증 > 가입 완료","구현유형":"PG","버전":"1.0.0","작성일":"2026-05-08","작성자":"(auto)"},"body":"\n## 화면 스케치\n\n```\n┌─────────────────────────────┐\n│[0] ← 가입 완료               │\n├─────────────────────────────┤\n│[1]                          │\n│       [완료 일러스트]         │\n│    회원 가입이 완료되었습니다  │\n│    환영합니다, {회원명}님!    │\n│   ▲ 세션 전환 실패 시        │\n│     재로그인 안내 메시지      │\n├─────────────────────────────┤\n│       [ 홈으로 이동 ]         │\n└─────────────────────────────┘\n```\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n| 0 | dynamic | 화면 제목 영역 | vertical | ogn-MBR-section-header | 화면 제목 영역 | PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 1 | dynamic | 가입 완료 안내 영역 | vertical | ogn-MBR-join-complete-result | 가입 완료 안내 | 가입 완료 메시지, 일러스트, 홈 이동 CTA로 구성된 완료 화면 영역 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n","raw":"---\n화면 ID: NOVA-MBR-PG-005-0\n화면명: 가입 완료\n화면경로: 회원 가입 > 약관 동의 > 개인정보 입력 > 본인인증 > 가입 완료\n구현유형: PG\n버전: 1.0.0\n작성일: 2026-05-08\n작성자: (auto)\n---\n\n## 화면 스케치\n\n```\n┌─────────────────────────────┐\n│[0] ← 가입 완료               │\n├─────────────────────────────┤\n│[1]                          │\n│       [완료 일러스트]         │\n│    회원 가입이 완료되었습니다  │\n│    환영합니다, {회원명}님!    │\n│   ▲ 세션 전환 실패 시        │\n│     재로그인 안내 메시지      │\n├─────────────────────────────┤\n│       [ 홈으로 이동 ]         │\n└─────────────────────────────┘\n```\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|---|---|---|---|---|---|---|---|---|---|---|---|\n| 0 | dynamic | 화면 제목 영역 | vertical | ogn-MBR-section-header | 화면 제목 영역 | PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 1 | dynamic | 가입 완료 안내 영역 | vertical | ogn-MBR-join-complete-result | 가입 완료 안내 | 가입 완료 메시지, 일러스트, 홈 이동 CTA로 구성된 완료 화면 영역 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n"}],"organisms":[{"filename":"ogn-MBR-auth-method-select.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-auth-method-select","컴포넌트 명":"본인인증 수단 선택 및 인증","컴포넌트 설명":"휴대폰/PASS/공동인증서 중 인증수단을 선택하고 인증번호를 입력·검증하는 영역","관련 정책서":"PG-MBR-AUTH-001, PG-MBR-AUTH-002, PG-MBR-AUTH-003, PG-MBR-AUTH-004, PG-MBR-AUTH-005, PG-MBR-AUTH-006","연관 설계서":"NOVA-MBR-PG-003-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-auth-method-select | 본인인증 수단 선택 및 인증 | 휴대폰/PASS/공동인증서 중 인증수단을 선택하고 인증번호를 입력·검증하는 영역 | vertical | 항상 | [영역명] 본인인증 수단 선택 및 인증 — 휴대폰/PASS/공동인증서 선택 및 인증<br>[액션:tap 인증수단 라디오] setState selectedAuthMethod<br>[액션:tap 인증번호 요청 버튼] apiCall<br>[액션:tap 재요청 버튼] apiCall<br>[액션:tap 인증번호 입력 필드] setState authCode<br>[자동:timer 3분] 만료 시 재요청 필요<br>[상태:loading] skeleton 표시<br>[상태:error] 인증번호 불일치 / 인증 시간 초과 / 잔여 시도 횟수 안내<br>[상태:blocked] 최대 실패 초과 — 인증 제한 10분<br>[고지:필수\\|POL-MBR-AUTH-002-01] 허용 인증수단 (휴대폰, PASS, 공동인증서)<br>[고지:사용성\\|POL-MBR-AUTH-003-03] 인증번호 유효시간 3분<br>[고지:사용성\\|POL-MBR-AUTH-004-01] 재요청 쿨다운 60초<br>[고지:사용성\\|POL-MBR-AUTH-004-02] 재요청 최대 5회<br>[고지:사용성\\|POL-MBR-AUTH-005-01] 인증 실패 최대 5회<br>[고지:사용성\\|POL-MBR-AUTH-005-03] 인증 제한 10분 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 | 인증수단 선택 목록 표시, 인증번호 입력 영역 비활성 | - |\n| loading | API 호출 중 | skeleton 표시 | - |\n| error | 인증번호 불일치 / 시간 초과 | section-message-auth-error 노출, 잔여 횟수 표시 | setState authErrorVisible |\n| blocked | 최대 실패 초과 (5회) | 인증 제한 안내, 버튼 disabled, 10분 타이머 시작 | setState authLocked |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | list-cell-auth-method | 인증수단 선택 목록 | list-cell | - | onClick | setState | selectedAuthMethod | [정책:POL-MBR-AUTH-002-01] 허용 인증수단 options: 휴대폰\\|PASS\\|공동인증서 |\n| 2 | text-field-auth-code | 인증번호 입력 | text-field | - | onChange | setState | authCode | 인증번호 6자리 입력 |\n| 3 | text-timer | 인증 유효시간 타이머 | text | - | - | - | - | [정책:POL-MBR-AUTH-003-03] timerDuration: 180 |\n| 4 | button-auth-request | 인증번호 요청 버튼 | button | solid | onClick | apiCall | - | 최초 요청 버튼 |\n| 5 | button-auth-resend | 재요청 버튼 | button | outlined | onClick | apiCall | - | [정책:POL-MBR-AUTH-004-01] 쿨다운 60초 / [정책:POL-MBR-AUTH-004-02] maxRetry: 5 |\n| 6 | section-message-auth-error | 인증 오류 안내 | section-message | negative | - | setState | authErrorVisible | [정책:POL-MBR-AUTH-005-01] max: 5 / [정책:POL-MBR-AUTH-005-03] lockDuration: 600 |\n| 7 | action-area-auth-complete | 인증 완료 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-005-0 | 인증 미완료 시 disabled |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-auth-method-select\n컴포넌트 명: 본인인증 수단 선택 및 인증\n컴포넌트 설명: 휴대폰/PASS/공동인증서 중 인증수단을 선택하고 인증번호를 입력·검증하는 영역\n관련 정책서: PG-MBR-AUTH-001, PG-MBR-AUTH-002, PG-MBR-AUTH-003, PG-MBR-AUTH-004, PG-MBR-AUTH-005, PG-MBR-AUTH-006\n연관 설계서: NOVA-MBR-PG-003-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-auth-method-select | 본인인증 수단 선택 및 인증 | 휴대폰/PASS/공동인증서 중 인증수단을 선택하고 인증번호를 입력·검증하는 영역 | vertical | 항상 | [영역명] 본인인증 수단 선택 및 인증 — 휴대폰/PASS/공동인증서 선택 및 인증<br>[액션:tap 인증수단 라디오] setState selectedAuthMethod<br>[액션:tap 인증번호 요청 버튼] apiCall<br>[액션:tap 재요청 버튼] apiCall<br>[액션:tap 인증번호 입력 필드] setState authCode<br>[자동:timer 3분] 만료 시 재요청 필요<br>[상태:loading] skeleton 표시<br>[상태:error] 인증번호 불일치 / 인증 시간 초과 / 잔여 시도 횟수 안내<br>[상태:blocked] 최대 실패 초과 — 인증 제한 10분<br>[고지:필수\\|POL-MBR-AUTH-002-01] 허용 인증수단 (휴대폰, PASS, 공동인증서)<br>[고지:사용성\\|POL-MBR-AUTH-003-03] 인증번호 유효시간 3분<br>[고지:사용성\\|POL-MBR-AUTH-004-01] 재요청 쿨다운 60초<br>[고지:사용성\\|POL-MBR-AUTH-004-02] 재요청 최대 5회<br>[고지:사용성\\|POL-MBR-AUTH-005-01] 인증 실패 최대 5회<br>[고지:사용성\\|POL-MBR-AUTH-005-03] 인증 제한 10분 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 | 인증수단 선택 목록 표시, 인증번호 입력 영역 비활성 | - |\n| loading | API 호출 중 | skeleton 표시 | - |\n| error | 인증번호 불일치 / 시간 초과 | section-message-auth-error 노출, 잔여 횟수 표시 | setState authErrorVisible |\n| blocked | 최대 실패 초과 (5회) | 인증 제한 안내, 버튼 disabled, 10분 타이머 시작 | setState authLocked |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | list-cell-auth-method | 인증수단 선택 목록 | list-cell | - | onClick | setState | selectedAuthMethod | [정책:POL-MBR-AUTH-002-01] 허용 인증수단 options: 휴대폰\\|PASS\\|공동인증서 |\n| 2 | text-field-auth-code | 인증번호 입력 | text-field | - | onChange | setState | authCode | 인증번호 6자리 입력 |\n| 3 | text-timer | 인증 유효시간 타이머 | text | - | - | - | - | [정책:POL-MBR-AUTH-003-03] timerDuration: 180 |\n| 4 | button-auth-request | 인증번호 요청 버튼 | button | solid | onClick | apiCall | - | 최초 요청 버튼 |\n| 5 | button-auth-resend | 재요청 버튼 | button | outlined | onClick | apiCall | - | [정책:POL-MBR-AUTH-004-01] 쿨다운 60초 / [정책:POL-MBR-AUTH-004-02] maxRetry: 5 |\n| 6 | section-message-auth-error | 인증 오류 안내 | section-message | negative | - | setState | authErrorVisible | [정책:POL-MBR-AUTH-005-01] max: 5 / [정책:POL-MBR-AUTH-005-03] lockDuration: 600 |\n| 7 | action-area-auth-complete | 인증 완료 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-005-0 | 인증 미완료 시 disabled |\n"},{"filename":"ogn-MBR-auth-request.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-auth-request","컴포넌트 명":"인증 요청 생성","컴포넌트 설명":"인증수단 선택 후 인증번호 입력, 유효시간 타이머, 재요청 버튼을 제공하는 오가니즘","관련 정책서":"PG-MBR-AUTH-003, PG-MBR-AUTH-004, PG-MBR-AUTH-005","연관 설계서":"NOVA-MBR-PG-003-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-auth-request |\n| 오가니즘 명 | 인증 요청 생성 |\n| 오가니즘 설명 | 인증번호 6자리 입력 필드, 3분 카운트다운 타이머, 재요청 버튼으로 구성된 인증 요청 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 인증수단 선택 후 |\n| 노출 케이스 | [상태:default] 인증번호 입력 대기, 타이머 3:00 시작<br>[상태:loading] 인증 요청 API 호출 중 버튼 loading<br>[상태:expired] 인증번호 만료 → 재요청 유도<br>[상태:error] 인증 실패 → section-message negative 표시<br>[상태:limit] 재요청 한도 초과 → 재요청 버튼 비활성화 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | text-field-auth-code | 인증번호 입력 (타이머 포함) | text-field | - | onChange | setState | authCode | [정책:POL-MBR-AUTH-003-01] 인증번호 자리수: 6자리 → codeLength: 6<br>[정책:POL-MBR-AUTH-003-03] 인증번호 유효시간: 3분 → timerDuration: 180<br>서버 제어: 인증번호 유효시간 |\n| 2 | button-resend-auth | 재요청 버튼 | button | outlined | onClick | apiCall | - | [정책:POL-MBR-AUTH-004-01] 재요청 가능 시간: 발급 후 60초 → resendAfterSeconds: 60<br>[정책:POL-MBR-AUTH-004-02] 재요청 가능 횟수: 최대 5회 → maxResend: 5<br>[정책:POL-MBR-AUTH-004-04] 재요청 제한 시 처리: 재요청 버튼 비활성화 → disableResendBtn: true<br>서버 제어: 재요청 가능 시간, 재요청 횟수 |\n| 3 | button-verify | 인증하기 버튼 | button | solid | onClick | apiCall | - | [정책:POL-MBR-AUTH-001-07] 인증 재사용 유효시간: 10분 → reuseExpirySeconds: 600 |\n| 4 | section-message-auth-error | 인증 실패 안내 | section-message | negative | - | - | - | [정책:POL-MBR-AUTH-005-07] 실패 안내 문구: '인증에 실패했습니다. 입력 정보를 확인한 뒤 다시 시도해 주세요.'<br>[정책:POL-MBR-AUTH-005-01] 인증번호 입력 실패 허용 횟수: 최대 5회 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-auth-request\n컴포넌트 명: 인증 요청 생성\n컴포넌트 설명: 인증수단 선택 후 인증번호 입력, 유효시간 타이머, 재요청 버튼을 제공하는 오가니즘\n관련 정책서: PG-MBR-AUTH-003, PG-MBR-AUTH-004, PG-MBR-AUTH-005\n연관 설계서: NOVA-MBR-PG-003-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-auth-request |\n| 오가니즘 명 | 인증 요청 생성 |\n| 오가니즘 설명 | 인증번호 6자리 입력 필드, 3분 카운트다운 타이머, 재요청 버튼으로 구성된 인증 요청 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 인증수단 선택 후 |\n| 노출 케이스 | [상태:default] 인증번호 입력 대기, 타이머 3:00 시작<br>[상태:loading] 인증 요청 API 호출 중 버튼 loading<br>[상태:expired] 인증번호 만료 → 재요청 유도<br>[상태:error] 인증 실패 → section-message negative 표시<br>[상태:limit] 재요청 한도 초과 → 재요청 버튼 비활성화 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | text-field-auth-code | 인증번호 입력 (타이머 포함) | text-field | - | onChange | setState | authCode | [정책:POL-MBR-AUTH-003-01] 인증번호 자리수: 6자리 → codeLength: 6<br>[정책:POL-MBR-AUTH-003-03] 인증번호 유효시간: 3분 → timerDuration: 180<br>서버 제어: 인증번호 유효시간 |\n| 2 | button-resend-auth | 재요청 버튼 | button | outlined | onClick | apiCall | - | [정책:POL-MBR-AUTH-004-01] 재요청 가능 시간: 발급 후 60초 → resendAfterSeconds: 60<br>[정책:POL-MBR-AUTH-004-02] 재요청 가능 횟수: 최대 5회 → maxResend: 5<br>[정책:POL-MBR-AUTH-004-04] 재요청 제한 시 처리: 재요청 버튼 비활성화 → disableResendBtn: true<br>서버 제어: 재요청 가능 시간, 재요청 횟수 |\n| 3 | button-verify | 인증하기 버튼 | button | solid | onClick | apiCall | - | [정책:POL-MBR-AUTH-001-07] 인증 재사용 유효시간: 10분 → reuseExpirySeconds: 600 |\n| 4 | section-message-auth-error | 인증 실패 안내 | section-message | negative | - | - | - | [정책:POL-MBR-AUTH-005-07] 실패 안내 문구: '인증에 실패했습니다. 입력 정보를 확인한 뒤 다시 시도해 주세요.'<br>[정책:POL-MBR-AUTH-005-01] 인증번호 입력 실패 허용 횟수: 최대 5회 |\n"},{"filename":"ogn-MBR-duplicate-check.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-duplicate-check","컴포넌트 명":"중복 정보 확인","컴포넌트 설명":"아이디·이메일·연락처 중복 여부를 확인하고 결과를 표시하는 오가니즘","관련 정책서":"PG-MBR-INFO-003","연관 설계서":"NOVA-MBR-PG-002-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-duplicate-check |\n| 오가니즘 명 | 중복 정보 확인 |\n| 오가니즘 설명 | 아이디/이메일/연락처 입력 완료 시 중복 여부를 확인하고 안내하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 아이디/이메일/연락처 입력 완료 시 |\n| 노출 케이스 | [상태:loading] 중복 확인 API 호출 중<br>[상태:available] 사용 가능한 아이디/이메일/연락처<br>[상태:error] 중복 감지 → section-message negative로 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | button-check-duplicate | 중복 확인 버튼 | button | outlined | onClick | apiCall | - | 아이디/이메일/연락처 중복 확인 API 호출<br>[정책:POL-MBR-INFO-003-11] 중복 확인 시점: 회원 정보 입력 완료 후, 가입 처리 전 |\n| 2 | section-message-duplicate-result | 중복 확인 결과 안내 | section-message | negative | - | - | - | [정책:POL-MBR-INFO-003-04] 아이디 중복 처리: 사용 불가 → blockDuplicateId: true<br>[정책:POL-MBR-INFO-003-05] 휴대폰번호 중복: 기존 회원 확인<br>[정책:POL-MBR-INFO-003-06] 이메일 중복: 기존 계정 확인 안내<br>서버 제어: 중복 여부 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-duplicate-check\n컴포넌트 명: 중복 정보 확인\n컴포넌트 설명: 아이디·이메일·연락처 중복 여부를 확인하고 결과를 표시하는 오가니즘\n관련 정책서: PG-MBR-INFO-003\n연관 설계서: NOVA-MBR-PG-002-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-duplicate-check |\n| 오가니즘 명 | 중복 정보 확인 |\n| 오가니즘 설명 | 아이디/이메일/연락처 입력 완료 시 중복 여부를 확인하고 안내하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 아이디/이메일/연락처 입력 완료 시 |\n| 노출 케이스 | [상태:loading] 중복 확인 API 호출 중<br>[상태:available] 사용 가능한 아이디/이메일/연락처<br>[상태:error] 중복 감지 → section-message negative로 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | button-check-duplicate | 중복 확인 버튼 | button | outlined | onClick | apiCall | - | 아이디/이메일/연락처 중복 확인 API 호출<br>[정책:POL-MBR-INFO-003-11] 중복 확인 시점: 회원 정보 입력 완료 후, 가입 처리 전 |\n| 2 | section-message-duplicate-result | 중복 확인 결과 안내 | section-message | negative | - | - | - | [정책:POL-MBR-INFO-003-04] 아이디 중복 처리: 사용 불가 → blockDuplicateId: true<br>[정책:POL-MBR-INFO-003-05] 휴대폰번호 중복: 기존 회원 확인<br>[정책:POL-MBR-INFO-003-06] 이메일 중복: 기존 계정 확인 안내<br>서버 제어: 중복 여부 |\n"},{"filename":"ogn-MBR-guardian-consent-result-verify.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-guardian-consent-result-verify","컴포넌트 명":"동의 결과 확인 (검증 단계)","컴포넌트 설명":"회원 검증 단계에서 미성년자 고객의 법정대리인 동의 완료 여부를 확인하는 오가니즘","관련 정책서":"PG-MBR-TERM-002","연관 설계서":"NOVA-MBR-PG-004-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-guardian-consent-result-verify |\n| 오가니즘 명 | 동의 결과 확인 (검증 단계) |\n| 오가니즘 설명 | 검증 단계에서 법정대리인 동의 완료 여부를 확인하고 미완료 시 진행 차단하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 고객 유형 = 미성년자 AND 동의 요청 발송 후 |\n| 노출 케이스 | [상태:pending] 동의 대기 중 안내<br>[상태:complete] 동의 완료 → 다음 진행 허용<br>[상태:error] 동의 미완료 → 다음 단계 진행 불가 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-consent-verify | 동의 결과 안내 메시지 | section-message | info | - | - | - | [정책:POL-MBR-TERM-002-06] 동의 미완료 처리: 다음 단계 진행 불가 → blockNextStep: true<br>서버 제어: 동의 완료 여부 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-guardian-consent-result-verify\n컴포넌트 명: 동의 결과 확인 (검증 단계)\n컴포넌트 설명: 회원 검증 단계에서 미성년자 고객의 법정대리인 동의 완료 여부를 확인하는 오가니즘\n관련 정책서: PG-MBR-TERM-002\n연관 설계서: NOVA-MBR-PG-004-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-guardian-consent-result-verify |\n| 오가니즘 명 | 동의 결과 확인 (검증 단계) |\n| 오가니즘 설명 | 검증 단계에서 법정대리인 동의 완료 여부를 확인하고 미완료 시 진행 차단하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 고객 유형 = 미성년자 AND 동의 요청 발송 후 |\n| 노출 케이스 | [상태:pending] 동의 대기 중 안내<br>[상태:complete] 동의 완료 → 다음 진행 허용<br>[상태:error] 동의 미완료 → 다음 단계 진행 불가 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-consent-verify | 동의 결과 안내 메시지 | section-message | info | - | - | - | [정책:POL-MBR-TERM-002-06] 동의 미완료 처리: 다음 단계 진행 불가 → blockNextStep: true<br>서버 제어: 동의 완료 여부 |\n"},{"filename":"ogn-MBR-guardian-consent-result.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-guardian-consent-result","컴포넌트 명":"동의 결과 확인","컴포넌트 설명":"법정대리인 동의 요청 발송 후 동의 완료 여부를 확인하고 안내하는 오가니즘","관련 정책서":"PG-MBR-TERM-002","연관 설계서":"NOVA-MBR-PG-001-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-guardian-consent-result |\n| 오가니즘 명 | 동의 결과 확인 |\n| 오가니즘 설명 | 법정대리인 동의 완료 여부를 고객에게 안내하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 동의 요청 발송 후 |\n| 노출 케이스 | [상태:pending] 동의 대기 중 안내 메시지 표시<br>[상태:complete] 동의 완료 긍정 안내<br>[상태:error] 동의 미완료: 다음 단계 진행 불가 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-consent-status | 동의 결과 안내 메시지 | section-message | info | - | - | - | [정책:POL-MBR-TERM-002-06] 동의 미완료: 다음 단계 진행 불가 → blockNextStep: true<br>[정책:POL-MBR-TERM-002-10] 결과 통지 대상: 고객, 법정대리인<br>서버 제어: 동의 완료 여부 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-guardian-consent-result\n컴포넌트 명: 동의 결과 확인\n컴포넌트 설명: 법정대리인 동의 요청 발송 후 동의 완료 여부를 확인하고 안내하는 오가니즘\n관련 정책서: PG-MBR-TERM-002\n연관 설계서: NOVA-MBR-PG-001-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-guardian-consent-result |\n| 오가니즘 명 | 동의 결과 확인 |\n| 오가니즘 설명 | 법정대리인 동의 완료 여부를 고객에게 안내하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 동의 요청 발송 후 |\n| 노출 케이스 | [상태:pending] 동의 대기 중 안내 메시지 표시<br>[상태:complete] 동의 완료 긍정 안내<br>[상태:error] 동의 미완료: 다음 단계 진행 불가 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-consent-status | 동의 결과 안내 메시지 | section-message | info | - | - | - | [정책:POL-MBR-TERM-002-06] 동의 미완료: 다음 단계 진행 불가 → blockNextStep: true<br>[정책:POL-MBR-TERM-002-10] 결과 통지 대상: 고객, 법정대리인<br>서버 제어: 동의 완료 여부 |\n"},{"filename":"ogn-MBR-guardian-info-input.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-guardian-info-input","컴포넌트 명":"법정대리인 정보 접수","컴포넌트 설명":"미성년자 고객의 법정대리인 이름·연락처를 입력받고 동의 요청을 발송하는 오가니즘","관련 정책서":"PG-MBR-TERM-002","연관 설계서":"NOVA-MBR-PG-001-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-guardian-info-input |\n| 오가니즘 명 | 법정대리인 정보 접수 |\n| 오가니즘 설명 | 법정대리인 이름·연락처 입력 폼 및 동의 요청 발송 버튼 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 고객 유형 = 미성년자 (만 14세 미만) |\n| 노출 케이스 | [상태:default] 법정대리인 정보 입력 폼 노출<br>[상태:loading] 동의 요청 발송 중 버튼 loading<br>[상태:error] 법정대리인 인증 실패: 정보 수정 안내 / 유효시간 만료: 재요청 / 보호자 정보 불일치: 업무 보류 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | text-field-guardian-name | 법정대리인 이름 | text-field | - | onChange | setState | guardianName | [정책:POL-MBR-TERM-002-01] 대상: 만 14세 미만 → display.when: age < 14 |\n| 2 | text-field-guardian-phone | 법정대리인 연락처 | text-field | - | onChange | setState | guardianPhone | [정책:POL-MBR-TERM-002-03] 법정대리인 인증수단: 휴대폰 본인인증, PASS 인증 → authMethods: [\"phone\",\"pass\"] |\n| 3 | button-send-consent | 동의 요청 발송 | button | solid | onClick | apiCall | - | 동의 요청 API 호출<br>서버 제어: 동의 요청 상태 |\n| 4 | section-message-guardian-info | 동의 유효시간 안내 | section-message | info | - | - | - | [정책:POL-MBR-TERM-002-05] 동의 유효시간: 24시간 → expirySeconds: 86400 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-guardian-info-input\n컴포넌트 명: 법정대리인 정보 접수\n컴포넌트 설명: 미성년자 고객의 법정대리인 이름·연락처를 입력받고 동의 요청을 발송하는 오가니즘\n관련 정책서: PG-MBR-TERM-002\n연관 설계서: NOVA-MBR-PG-001-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-guardian-info-input |\n| 오가니즘 명 | 법정대리인 정보 접수 |\n| 오가니즘 설명 | 법정대리인 이름·연락처 입력 폼 및 동의 요청 발송 버튼 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 고객 유형 = 미성년자 (만 14세 미만) |\n| 노출 케이스 | [상태:default] 법정대리인 정보 입력 폼 노출<br>[상태:loading] 동의 요청 발송 중 버튼 loading<br>[상태:error] 법정대리인 인증 실패: 정보 수정 안내 / 유효시간 만료: 재요청 / 보호자 정보 불일치: 업무 보류 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | text-field-guardian-name | 법정대리인 이름 | text-field | - | onChange | setState | guardianName | [정책:POL-MBR-TERM-002-01] 대상: 만 14세 미만 → display.when: age < 14 |\n| 2 | text-field-guardian-phone | 법정대리인 연락처 | text-field | - | onChange | setState | guardianPhone | [정책:POL-MBR-TERM-002-03] 법정대리인 인증수단: 휴대폰 본인인증, PASS 인증 → authMethods: [\"phone\",\"pass\"] |\n| 3 | button-send-consent | 동의 요청 발송 | button | solid | onClick | apiCall | - | 동의 요청 API 호출<br>서버 제어: 동의 요청 상태 |\n| 4 | section-message-guardian-info | 동의 유효시간 안내 | section-message | info | - | - | - | [정책:POL-MBR-TERM-002-05] 동의 유효시간: 24시간 → expirySeconds: 86400 |\n"},{"filename":"ogn-MBR-input-format-validation.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-input-format-validation","컴포넌트 명":"입력 형식 검증","컴포넌트 설명":"회원정보 입력값의 형식·길이·필수값을 실시간으로 검증하고 오류 피드백을 제공하는 오가니즘","관련 정책서":"PG-MBR-INFO-002","연관 설계서":"NOVA-MBR-PG-002-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-input-format-validation |\n| 오가니즘 명 | 입력 형식 검증 |\n| 오가니즘 설명 | 입력 중 및 다음 단계 이동 시 실시간 형식 오류 피드백을 제공하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 입력 중 / 다음 단계 이동 시 |\n| 노출 케이스 | [상태:valid] 유효한 입력값 → 정상 표시<br>[상태:error] 형식 오류 → section-message negative 표시<br>[상태:loading] 서버 검증 중 → 필드 로딩 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-format-error | 입력 형식 오류 안내 | section-message | negative | - | - | - | [정책:POL-MBR-INFO-002-13] 오류 안내 문구: '입력값을 다시 확인해 주세요.'<br>[정책:POL-MBR-INFO-002-12] 검증 시점: 입력 중, 다음 단계 이동 시, 가입 완료 요청 시<br>서버 제어: 검증 규칙 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-input-format-validation\n컴포넌트 명: 입력 형식 검증\n컴포넌트 설명: 회원정보 입력값의 형식·길이·필수값을 실시간으로 검증하고 오류 피드백을 제공하는 오가니즘\n관련 정책서: PG-MBR-INFO-002\n연관 설계서: NOVA-MBR-PG-002-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-input-format-validation |\n| 오가니즘 명 | 입력 형식 검증 |\n| 오가니즘 설명 | 입력 중 및 다음 단계 이동 시 실시간 형식 오류 피드백을 제공하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 입력 중 / 다음 단계 이동 시 |\n| 노출 케이스 | [상태:valid] 유효한 입력값 → 정상 표시<br>[상태:error] 형식 오류 → section-message negative 표시<br>[상태:loading] 서버 검증 중 → 필드 로딩 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-format-error | 입력 형식 오류 안내 | section-message | negative | - | - | - | [정책:POL-MBR-INFO-002-13] 오류 안내 문구: '입력값을 다시 확인해 주세요.'<br>[정책:POL-MBR-INFO-002-12] 검증 시점: 입력 중, 다음 단계 이동 시, 가입 완료 요청 시<br>서버 제어: 검증 규칙 |\n"},{"filename":"ogn-MBR-join-complete-result.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-join-complete-result","컴포넌트 명":"가입 완료 안내","컴포넌트 설명":"가입 완료 메시지, 일러스트, 홈 이동 CTA로 구성된 완료 화면 영역","관련 정책서":"PG-MBR-SESS-001, PG-MBR-PROF-001","연관 설계서":"NOVA-MBR-PG-005-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-join-complete-result | 가입 완료 안내 | 가입 완료 메시지, 일러스트, 홈 이동 CTA로 구성된 완료 화면 영역 | vertical | 항상 | [영역명] 가입 완료 안내 — 완료 메시지 및 후속 액션<br>[액션:tap 홈으로 이동 버튼] navigate NOVA-MBR-PG-HOME-0<br>[상태:error] 세션 전환 실패 — 재로그인 안내<br>[고지:사용성\\|POL-MBR-SESS-001-03] 가입 완료 후 자동 로그인 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 | 가입 완료 일러스트 및 안내 메시지 표시, 홈 이동 CTA 활성 | - |\n| error | 세션 전환 실패 | section-message-session-error 노출 | setState sessionErrorVisible |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | thumbnail-join-complete | 가입 완료 일러스트 | thumbnail | - | - | - | - | 가입 완료 상태 이미지 |\n| 2 | section-message-join-success | 가입 완료 안내 메시지 | section-message | positive | - | - | - | 회원명 포함 완료 안내 문구 |\n| 3 | section-message-session-error | 세션 전환 실패 안내 | section-message | negative | - | setState | sessionErrorVisible | 세션 전환 실패 시 재로그인 안내 |\n| 4 | action-area-home | 홈으로 이동 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-HOME-0 | [정책:POL-MBR-SESS-001-03] 가입 완료 후 자동 로그인 처리 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-join-complete-result\n컴포넌트 명: 가입 완료 안내\n컴포넌트 설명: 가입 완료 메시지, 일러스트, 홈 이동 CTA로 구성된 완료 화면 영역\n관련 정책서: PG-MBR-SESS-001, PG-MBR-PROF-001\n연관 설계서: NOVA-MBR-PG-005-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-join-complete-result | 가입 완료 안내 | 가입 완료 메시지, 일러스트, 홈 이동 CTA로 구성된 완료 화면 영역 | vertical | 항상 | [영역명] 가입 완료 안내 — 완료 메시지 및 후속 액션<br>[액션:tap 홈으로 이동 버튼] navigate NOVA-MBR-PG-HOME-0<br>[상태:error] 세션 전환 실패 — 재로그인 안내<br>[고지:사용성\\|POL-MBR-SESS-001-03] 가입 완료 후 자동 로그인 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 | 가입 완료 일러스트 및 안내 메시지 표시, 홈 이동 CTA 활성 | - |\n| error | 세션 전환 실패 | section-message-session-error 노출 | setState sessionErrorVisible |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | thumbnail-join-complete | 가입 완료 일러스트 | thumbnail | - | - | - | - | 가입 완료 상태 이미지 |\n| 2 | section-message-join-success | 가입 완료 안내 메시지 | section-message | positive | - | - | - | 회원명 포함 완료 안내 문구 |\n| 3 | section-message-session-error | 세션 전환 실패 안내 | section-message | negative | - | setState | sessionErrorVisible | 세션 전환 실패 시 재로그인 안내 |\n| 4 | action-area-home | 홈으로 이동 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-HOME-0 | [정책:POL-MBR-SESS-001-03] 가입 완료 후 자동 로그인 처리 |\n"},{"filename":"ogn-MBR-join-complete-view.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-join-complete-view","컴포넌트 명":"가입 완료 화면 제공","컴포넌트 설명":"가입 성공 후 완료 메시지, 후속 액션 목록, 홈 이동 CTA를 제공하는 오가니즘","관련 정책서":"PG-MBR-ACCT-001, PG-MBR-SESS-001, PG-MBR-PROF-001","연관 설계서":"NOVA-MBR-PG-005-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-join-complete-view |\n| 오가니즘 명 | 가입 완료 화면 제공 |\n| 오가니즘 설명 | 가입 완료 메시지, 후속 액션 목록, 홈 이동 CTA로 구성된 완료 화면 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 가입 성공 후 |\n| 노출 케이스 | [상태:default] 가입 완료 메시지 및 후속 액션 표시<br>[상태:loading] 세션 생성 중 skeleton<br>[상태:error] 세션 생성 실패 → 로그인 재시도 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-complete | 가입 완료 안내 메시지 | section-message | positive | - | - | - | [정책:POL-MBR-ACCT-001-09] 계정 생성 완료 상태: 정상 → statusCode: \"NORMAL\"<br>[정책:POL-MBR-SESS-001-03] 가입 완료 후 자동 로그인 → autoLogin: true<br>서버 제어: 가입 완료 여부 |\n| 2 | list-cell-follow-up-actions | 후속 액션 목록 | list-cell | - | onClick | navigate | - | [정책:POL-MBR-PROF-001-08] 초기 권한 상태: 일반 회원 → role: \"GENERAL_MEMBER\"<br>서버 제어: 후속 액션 목록, 자동 로그인 여부 |\n| 3 | button-go-home | 홈으로 이동 버튼 | button | solid | onClick | navigate | - | [정책:POL-MBR-SESS-001-07] 가입 완료 후 이동 경로: 가입 완료 화면<br>[정책:POL-MBR-SESS-001-04] 세션 유효시간: 24시간 → sessionExpiry: 86400 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-join-complete-view\n컴포넌트 명: 가입 완료 화면 제공\n컴포넌트 설명: 가입 성공 후 완료 메시지, 후속 액션 목록, 홈 이동 CTA를 제공하는 오가니즘\n관련 정책서: PG-MBR-ACCT-001, PG-MBR-SESS-001, PG-MBR-PROF-001\n연관 설계서: NOVA-MBR-PG-005-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-join-complete-view |\n| 오가니즘 명 | 가입 완료 화면 제공 |\n| 오가니즘 설명 | 가입 완료 메시지, 후속 액션 목록, 홈 이동 CTA로 구성된 완료 화면 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 가입 성공 후 |\n| 노출 케이스 | [상태:default] 가입 완료 메시지 및 후속 액션 표시<br>[상태:loading] 세션 생성 중 skeleton<br>[상태:error] 세션 생성 실패 → 로그인 재시도 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-complete | 가입 완료 안내 메시지 | section-message | positive | - | - | - | [정책:POL-MBR-ACCT-001-09] 계정 생성 완료 상태: 정상 → statusCode: \"NORMAL\"<br>[정책:POL-MBR-SESS-001-03] 가입 완료 후 자동 로그인 → autoLogin: true<br>서버 제어: 가입 완료 여부 |\n| 2 | list-cell-follow-up-actions | 후속 액션 목록 | list-cell | - | onClick | navigate | - | [정책:POL-MBR-PROF-001-08] 초기 권한 상태: 일반 회원 → role: \"GENERAL_MEMBER\"<br>서버 제어: 후속 액션 목록, 자동 로그인 여부 |\n| 3 | button-go-home | 홈으로 이동 버튼 | button | solid | onClick | navigate | - | [정책:POL-MBR-SESS-001-07] 가입 완료 후 이동 경로: 가입 완료 화면<br>[정책:POL-MBR-SESS-001-04] 세션 유효시간: 24시간 → sessionExpiry: 86400 |\n"},{"filename":"ogn-MBR-join-eligibility-notice.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-join-eligibility-notice","컴포넌트 명":"가입 가능 여부 반환 (안내)","컴포넌트 설명":"가입 불가 판정 시 제한 사유와 후속 경로를 안내하는 오가니즘","관련 정책서":"PG-MBR-ROUTE-001","연관 설계서":"NOVA-MBR-PG-004-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-join-eligibility-notice |\n| 오가니즘 명 | 가입 가능 여부 반환 (안내) |\n| 오가니즘 설명 | 가입 불가 판정 시 제한 사유(기존 정상회원/휴면/가입제한 등) 및 후속 경로 버튼 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 가입 불가 판정 시 |\n| 노출 케이스 | [상태:normal-member] 정상 회원 → 로그인 유도<br>[상태:dormant] 휴면 회원 → 휴면 해제 경로 안내<br>[상태:withdrawn] 탈퇴 회원 → 재가입 가능 여부 확인<br>[상태:blocked] 가입제한 → 가입 불가 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-eligibility | 가입 가능 여부 안내 메시지 | section-message | cautionary | - | - | - | [정책:POL-MBR-ROUTE-001-02] 정상 회원 → 로그인 유도<br>[정책:POL-MBR-ROUTE-001-03] 휴면 회원 → 휴면 해제<br>[정책:POL-MBR-ROUTE-001-04] 탈퇴 회원 → 재가입 가능 여부 확인<br>[정책:POL-MBR-ROUTE-001-05] 가입제한 → 가입 불가 안내<br>서버 제어: 판정 결과, 제한 사유, 안내 메시지 |\n| 2 | button-eligibility-action | 후속 경로 이동 버튼 | button | outlined | onClick | navigate | - | 서버 응답 기반 후속 경로로 이동 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-join-eligibility-notice\n컴포넌트 명: 가입 가능 여부 반환 (안내)\n컴포넌트 설명: 가입 불가 판정 시 제한 사유와 후속 경로를 안내하는 오가니즘\n관련 정책서: PG-MBR-ROUTE-001\n연관 설계서: NOVA-MBR-PG-004-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-join-eligibility-notice |\n| 오가니즘 명 | 가입 가능 여부 반환 (안내) |\n| 오가니즘 설명 | 가입 불가 판정 시 제한 사유(기존 정상회원/휴면/가입제한 등) 및 후속 경로 버튼 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 가입 불가 판정 시 |\n| 노출 케이스 | [상태:normal-member] 정상 회원 → 로그인 유도<br>[상태:dormant] 휴면 회원 → 휴면 해제 경로 안내<br>[상태:withdrawn] 탈퇴 회원 → 재가입 가능 여부 확인<br>[상태:blocked] 가입제한 → 가입 불가 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-eligibility | 가입 가능 여부 안내 메시지 | section-message | cautionary | - | - | - | [정책:POL-MBR-ROUTE-001-02] 정상 회원 → 로그인 유도<br>[정책:POL-MBR-ROUTE-001-03] 휴면 회원 → 휴면 해제<br>[정책:POL-MBR-ROUTE-001-04] 탈퇴 회원 → 재가입 가능 여부 확인<br>[정책:POL-MBR-ROUTE-001-05] 가입제한 → 가입 불가 안내<br>서버 제어: 판정 결과, 제한 사유, 안내 메시지 |\n| 2 | button-eligibility-action | 후속 경로 이동 버튼 | button | outlined | onClick | navigate | - | 서버 응답 기반 후속 경로로 이동 |\n"},{"filename":"ogn-MBR-join-entry-guide.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-join-entry-guide","컴포넌트 명":"가입 진입 분기 안내","컴포넌트 설명":"이미 가입된 회원 / 휴면 회원 / 재가입 제한 대상 진입 시 분기 안내 메시지와 액션 버튼을 제공하는 영역","관련 정책서":"PG-MBR-INFO-003","연관 설계서":"NOVA-MBR-PG-002-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-join-entry-guide | 가입 진입 분기 안내 | 이미 가입된 회원 / 휴면 회원 / 재가입 제한 대상 진입 시 분기 안내 메시지와 액션 버튼을 제공하는 영역 | vertical | 진입 제한 사유 존재 시 | [영역명] 가입 진입 분기 안내 — 이미 가입 / 휴면 / 재가입 제한 대상 안내<br>[조건:이미 가입된 회원] 로그인 또는 내정보 안내<br>[조건:휴면 회원] 휴면 해제 안내<br>[조건:재가입 제한 대상] 제한 안내<br>[상태:error] 진입 제한 조건 해당 시 안내 메시지 노출 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 진입 제한 사유 존재 시 | section-message-entry-guide 및 button-entry-action 표시 | - |\n| error | 진입 제한 조건 해당 | section-message cautionary 안내 메시지 표시 | setState entryGuideVisible |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-entry-guide | 진입 분기 안내 메시지 | section-message | cautionary | - | - | - | [정책:PG-MBR-INFO-003] 가입 진입 조건 기준 적용 |\n| 2 | button-entry-action | 분기 안내 액션 버튼 | button | outlined | onClick | navigate | 조건부 | 이미 가입: 로그인 화면 이동 / 휴면: 휴면해제 화면 이동 — [정책:POL-MBR-ROUTE-001-02\\|POL-MBR-ROUTE-001-03] |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-join-entry-guide\n컴포넌트 명: 가입 진입 분기 안내\n컴포넌트 설명: 이미 가입된 회원 / 휴면 회원 / 재가입 제한 대상 진입 시 분기 안내 메시지와 액션 버튼을 제공하는 영역\n관련 정책서: PG-MBR-INFO-003\n연관 설계서: NOVA-MBR-PG-002-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-join-entry-guide | 가입 진입 분기 안내 | 이미 가입된 회원 / 휴면 회원 / 재가입 제한 대상 진입 시 분기 안내 메시지와 액션 버튼을 제공하는 영역 | vertical | 진입 제한 사유 존재 시 | [영역명] 가입 진입 분기 안내 — 이미 가입 / 휴면 / 재가입 제한 대상 안내<br>[조건:이미 가입된 회원] 로그인 또는 내정보 안내<br>[조건:휴면 회원] 휴면 해제 안내<br>[조건:재가입 제한 대상] 제한 안내<br>[상태:error] 진입 제한 조건 해당 시 안내 메시지 노출 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 진입 제한 사유 존재 시 | section-message-entry-guide 및 button-entry-action 표시 | - |\n| error | 진입 제한 조건 해당 | section-message cautionary 안내 메시지 표시 | setState entryGuideVisible |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-entry-guide | 진입 분기 안내 메시지 | section-message | cautionary | - | - | - | [정책:PG-MBR-INFO-003] 가입 진입 조건 기준 적용 |\n| 2 | button-entry-action | 분기 안내 액션 버튼 | button | outlined | onClick | navigate | 조건부 | 이미 가입: 로그인 화면 이동 / 휴면: 휴면해제 화면 이동 — [정책:POL-MBR-ROUTE-001-02\\|POL-MBR-ROUTE-001-03] |\n"},{"filename":"ogn-MBR-join-route-branch.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-join-route-branch","컴포넌트 명":"가입 가능 경로 분기","컴포넌트 설명":"진입 조건 확인 결과에 따라 기존 회원 상태별 후속 경로를 안내하는 오가니즘","관련 정책서":"PG-MBR-INFO-003","연관 설계서":"NOVA-MBR-PG-002-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-join-route-branch |\n| 오가니즘 명 | 가입 가능 경로 분기 |\n| 오가니즘 설명 | 기존 회원 상태(정상/휴면/탈퇴)에 따른 분기 안내 및 경로 이동 버튼 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 진입 조건 확인 결과 분기 발생 시 |\n| 노출 케이스 | [상태:normal-member] 기존 정상 회원: 로그인, 아이디 찾기 경로 안내<br>[상태:dormant-member] 기존 휴면 회원: 휴면 해제 경로 안내<br>[상태:withdrawn-member] 탈퇴 회원: 재가입 가능 여부 확인 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-route-guide | 경로 분기 안내 메시지 | section-message | cautionary | - | - | - | [정책:POL-MBR-INFO-003-07] 기존 정상 회원: 로그인, 아이디 찾기 경로 안내<br>[정책:POL-MBR-INFO-003-08] 기존 휴면 회원: 휴면 해제 경로 안내<br>[정책:POL-MBR-INFO-003-09] 기존 탈퇴 회원: 재가입 가능 여부 확인<br>서버 제어: 진입 가능 여부, 제한 사유, 후속 경로 |\n| 2 | button-route-action | 경로 이동 버튼 | button | outlined | onClick | navigate | - | 서버에서 지정한 후속 경로로 이동. 외부 화면이므로 파라미터는 서버 응답값 사용 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-join-route-branch\n컴포넌트 명: 가입 가능 경로 분기\n컴포넌트 설명: 진입 조건 확인 결과에 따라 기존 회원 상태별 후속 경로를 안내하는 오가니즘\n관련 정책서: PG-MBR-INFO-003\n연관 설계서: NOVA-MBR-PG-002-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-join-route-branch |\n| 오가니즘 명 | 가입 가능 경로 분기 |\n| 오가니즘 설명 | 기존 회원 상태(정상/휴면/탈퇴)에 따른 분기 안내 및 경로 이동 버튼 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 진입 조건 확인 결과 분기 발생 시 |\n| 노출 케이스 | [상태:normal-member] 기존 정상 회원: 로그인, 아이디 찾기 경로 안내<br>[상태:dormant-member] 기존 휴면 회원: 휴면 해제 경로 안내<br>[상태:withdrawn-member] 탈퇴 회원: 재가입 가능 여부 확인 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-route-guide | 경로 분기 안내 메시지 | section-message | cautionary | - | - | - | [정책:POL-MBR-INFO-003-07] 기존 정상 회원: 로그인, 아이디 찾기 경로 안내<br>[정책:POL-MBR-INFO-003-08] 기존 휴면 회원: 휴면 해제 경로 안내<br>[정책:POL-MBR-INFO-003-09] 기존 탈퇴 회원: 재가입 가능 여부 확인<br>서버 제어: 진입 가능 여부, 제한 사유, 후속 경로 |\n| 2 | button-route-action | 경로 이동 버튼 | button | outlined | onClick | navigate | - | 서버에서 지정한 후속 경로로 이동. 외부 화면이므로 파라미터는 서버 응답값 사용 |\n"},{"filename":"ogn-MBR-legal-guardian-request.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-legal-guardian-request","컴포넌트 명":"법정대리인 동의 요청","컴포넌트 설명":"만 14세 미만 고객의 법정대리인 이름·연락처를 입력받고 동의 요청을 발송하는 영역","관련 정책서":"PG-MBR-TERM-002","연관 설계서":"NOVA-MBR-PG-001-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-legal-guardian-request | 법정대리인 동의 요청 | 만 14세 미만 고객의 법정대리인 이름·연락처를 입력받고 동의 요청을 발송하는 영역 | vertical | 만 14세 미만 고객 | [영역명] 법정대리인 동의 요청 — 만 14세 미만 고객 대상<br>[조건:만 14세 미만] 법정대리인 동의 요청 폼 노출<br>[액션:tap 동의 요청 버튼] apiCall<br>[자동:timer 24시간] 만료 시 재요청 필요<br>[고지:필수\\|POL-MBR-TERM-002-01] 법정대리인 동의 대상 (만 14세 미만) |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 (만 14세 미만 고객) | 법정대리인 정보 입력 폼 및 안내 메시지 표시 | - |\n| error | 동의 요청 실패 / 유효시간 만료 | section-message-guardian-info 오류 안내 | apiCall |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-guardian-info | 법정대리인 동의 안내 | section-message | info | - | - | - | [정책:POL-MBR-TERM-002-01] 법정대리인 동의 대상 안내 |\n| 2 | text-field-guardian-name | 법정대리인 이름 입력 | text-field | - | onChange | setState | guardianName | 법정대리인 이름 입력 필드 |\n| 3 | text-field-guardian-phone | 법정대리인 연락처 입력 | text-field | - | onChange | setState | guardianPhone | 법정대리인 연락처 입력 필드 |\n| 4 | button-guardian-consent-request | 동의 요청 전송 버튼 | button | solid | onClick | apiCall | - | [정책:POL-MBR-TERM-002-05] timerDuration: 86400 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-legal-guardian-request\n컴포넌트 명: 법정대리인 동의 요청\n컴포넌트 설명: 만 14세 미만 고객의 법정대리인 이름·연락처를 입력받고 동의 요청을 발송하는 영역\n관련 정책서: PG-MBR-TERM-002\n연관 설계서: NOVA-MBR-PG-001-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-legal-guardian-request | 법정대리인 동의 요청 | 만 14세 미만 고객의 법정대리인 이름·연락처를 입력받고 동의 요청을 발송하는 영역 | vertical | 만 14세 미만 고객 | [영역명] 법정대리인 동의 요청 — 만 14세 미만 고객 대상<br>[조건:만 14세 미만] 법정대리인 동의 요청 폼 노출<br>[액션:tap 동의 요청 버튼] apiCall<br>[자동:timer 24시간] 만료 시 재요청 필요<br>[고지:필수\\|POL-MBR-TERM-002-01] 법정대리인 동의 대상 (만 14세 미만) |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 (만 14세 미만 고객) | 법정대리인 정보 입력 폼 및 안내 메시지 표시 | - |\n| error | 동의 요청 실패 / 유효시간 만료 | section-message-guardian-info 오류 안내 | apiCall |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-guardian-info | 법정대리인 동의 안내 | section-message | info | - | - | - | [정책:POL-MBR-TERM-002-01] 법정대리인 동의 대상 안내 |\n| 2 | text-field-guardian-name | 법정대리인 이름 입력 | text-field | - | onChange | setState | guardianName | 법정대리인 이름 입력 필드 |\n| 3 | text-field-guardian-phone | 법정대리인 연락처 입력 | text-field | - | onChange | setState | guardianPhone | 법정대리인 연락처 입력 필드 |\n| 4 | button-guardian-consent-request | 동의 요청 전송 버튼 | button | solid | onClick | apiCall | - | [정책:POL-MBR-TERM-002-05] timerDuration: 86400 |\n"},{"filename":"ogn-MBR-member-info-form.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-member-info-form","컴포넌트 명":"회원정보 입력 폼","컴포넌트 설명":"아이디, 비밀번호, 이메일, 연락처 등 회원 가입 필수 정보를 입력하는 폼 영역","관련 정책서":"PG-MBR-INFO-001, PG-MBR-INFO-002","연관 설계서":"NOVA-MBR-PG-002-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-member-info-form | 회원정보 입력 폼 | 아이디, 비밀번호, 이메일, 연락처 등 회원 가입 필수 정보를 입력하는 폼 영역 | vertical | 항상 | [영역명] 회원정보 입력 폼 — 아이디, 비밀번호, 이메일, 연락처 입력<br>[액션:tap 아이디 필드] setState userId<br>[액션:tap 비밀번호 필드] setState password<br>[액션:tap 비밀번호 확인 필드] setState passwordConfirm<br>[액션:tap 이메일 필드] setState email<br>[액션:tap 휴대폰번호 필드] setState phone<br>[액션:tap 중복확인 버튼] apiCall<br>[상태:error] 필수값 누락 / 형식 불일치 / 중복 아이디·이메일·휴대폰 안내 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 | 빈 입력 폼 표시 | - |\n| error | 형식 불일치 / 중복 확인 실패 | 해당 필드 하단 section-message-input-error 노출 | setState inputErrorVisible |\n| blocked | 필수값 누락 | 다음 버튼 disabled 유지 | setState errorHighlight |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | text-field-user-id | 아이디 입력 | text-field | - | onChange | setState | userId | [정책:POL-MBR-INFO-002-03] 영숫자, [정책:POL-MBR-INFO-002-04] 길이 6~20자 |\n| 2 | button-id-duplicate-check | 아이디 중복확인 버튼 | button | outlined | onClick | apiCall | - | 중복 아이디 시 오류 메시지 표시 |\n| 3 | text-field-password | 비밀번호 입력 | text-field | - | onChange | setState | password | [정책:POL-MBR-INFO-002-05] 길이 10~20자 |\n| 4 | text-field-password-confirm | 비밀번호 확인 입력 | text-field | - | onChange | setState | passwordConfirm | 비밀번호 불일치 시 오류 표시 |\n| 5 | text-field-email | 이메일 입력 | text-field | - | onChange | setState | email | [정책:POL-MBR-INFO-002-06] 이메일 형식 검증 |\n| 6 | text-field-phone | 휴대폰번호 입력 | text-field | - | onChange | setState | phone | [정책:POL-MBR-INFO-002-08] 휴대폰 형식 검증 |\n| 7 | section-message-input-error | 입력 오류 안내 | section-message | negative | - | setState | inputErrorVisible | 형식 불일치 또는 중복 시 해당 필드 하단 노출 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-member-info-form\n컴포넌트 명: 회원정보 입력 폼\n컴포넌트 설명: 아이디, 비밀번호, 이메일, 연락처 등 회원 가입 필수 정보를 입력하는 폼 영역\n관련 정책서: PG-MBR-INFO-001, PG-MBR-INFO-002\n연관 설계서: NOVA-MBR-PG-002-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-member-info-form | 회원정보 입력 폼 | 아이디, 비밀번호, 이메일, 연락처 등 회원 가입 필수 정보를 입력하는 폼 영역 | vertical | 항상 | [영역명] 회원정보 입력 폼 — 아이디, 비밀번호, 이메일, 연락처 입력<br>[액션:tap 아이디 필드] setState userId<br>[액션:tap 비밀번호 필드] setState password<br>[액션:tap 비밀번호 확인 필드] setState passwordConfirm<br>[액션:tap 이메일 필드] setState email<br>[액션:tap 휴대폰번호 필드] setState phone<br>[액션:tap 중복확인 버튼] apiCall<br>[상태:error] 필수값 누락 / 형식 불일치 / 중복 아이디·이메일·휴대폰 안내 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 | 빈 입력 폼 표시 | - |\n| error | 형식 불일치 / 중복 확인 실패 | 해당 필드 하단 section-message-input-error 노출 | setState inputErrorVisible |\n| blocked | 필수값 누락 | 다음 버튼 disabled 유지 | setState errorHighlight |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | text-field-user-id | 아이디 입력 | text-field | - | onChange | setState | userId | [정책:POL-MBR-INFO-002-03] 영숫자, [정책:POL-MBR-INFO-002-04] 길이 6~20자 |\n| 2 | button-id-duplicate-check | 아이디 중복확인 버튼 | button | outlined | onClick | apiCall | - | 중복 아이디 시 오류 메시지 표시 |\n| 3 | text-field-password | 비밀번호 입력 | text-field | - | onChange | setState | password | [정책:POL-MBR-INFO-002-05] 길이 10~20자 |\n| 4 | text-field-password-confirm | 비밀번호 확인 입력 | text-field | - | onChange | setState | passwordConfirm | 비밀번호 불일치 시 오류 표시 |\n| 5 | text-field-email | 이메일 입력 | text-field | - | onChange | setState | email | [정책:POL-MBR-INFO-002-06] 이메일 형식 검증 |\n| 6 | text-field-phone | 휴대폰번호 입력 | text-field | - | onChange | setState | phone | [정책:POL-MBR-INFO-002-08] 휴대폰 형식 검증 |\n| 7 | section-message-input-error | 입력 오류 안내 | section-message | negative | - | setState | inputErrorVisible | 형식 불일치 또는 중복 시 해당 필드 하단 노출 |\n"},{"filename":"ogn-MBR-required-fields.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-required-fields","컴포넌트 명":"필수 입력값 확인","컴포넌트 설명":"회원 가입에 필요한 아이디, 비밀번호, 이메일, 연락처 필수 입력 폼을 제공하는 오가니즘","관련 정책서":"PG-MBR-INFO-001, PG-MBR-INFO-002","연관 설계서":"NOVA-MBR-PG-002-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-required-fields |\n| 오가니즘 명 | 필수 입력값 확인 |\n| 오가니즘 설명 | 아이디, 비밀번호, 이메일, 연락처 필수 입력 폼 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 항상 |\n| 노출 케이스 | [상태:default] 빈 입력 폼 노출<br>[상태:filled] 입력값 있음 → 실시간 유효성 검증<br>[상태:error] 필수값 누락 → 필드별 오류 표시 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | text-field-id | 아이디 입력 | text-field | - | onChange | setState | idValue | [정책:POL-MBR-INFO-001-01] 필수 입력 항목: 아이디<br>[정책:POL-MBR-INFO-002-03] 아이디 허용 문자: 영문 대소문자, 숫자<br>[정책:POL-MBR-INFO-002-04] 아이디 길이: 6~20자 → idLength: { min: 6, max: 20 }<br>서버 제어: 필수 항목 목록 |\n| 2 | text-field-password | 비밀번호 입력 | text-field | - | onChange | setState | passwordValue | [정책:POL-MBR-INFO-002-05] 비밀번호 길이: 10~20자 → pwdLength: { min: 10, max: 20 }<br>[정책:POL-MBR-INFO-002-06] 비밀번호 조합: 3종 이상 → pwdComplexity: { minTypes: 3 } |\n| 3 | text-field-email | 이메일 입력 | text-field | - | onChange | setState | emailValue | [정책:POL-MBR-INFO-002-07] 이메일 형식 → format: \"email\" |\n| 4 | text-field-phone | 연락처 입력 | text-field | - | onChange | setState | phoneValue | [정책:POL-MBR-INFO-002-08] 연락처 형식: 휴대폰번호 숫자 → format: \"phone_numeric\"<br>[정책:POL-MBR-INFO-002-09] 공백 입력 불가 → allowSpace: false |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-required-fields\n컴포넌트 명: 필수 입력값 확인\n컴포넌트 설명: 회원 가입에 필요한 아이디, 비밀번호, 이메일, 연락처 필수 입력 폼을 제공하는 오가니즘\n관련 정책서: PG-MBR-INFO-001, PG-MBR-INFO-002\n연관 설계서: NOVA-MBR-PG-002-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-required-fields |\n| 오가니즘 명 | 필수 입력값 확인 |\n| 오가니즘 설명 | 아이디, 비밀번호, 이메일, 연락처 필수 입력 폼 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 항상 |\n| 노출 케이스 | [상태:default] 빈 입력 폼 노출<br>[상태:filled] 입력값 있음 → 실시간 유효성 검증<br>[상태:error] 필수값 누락 → 필드별 오류 표시 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | text-field-id | 아이디 입력 | text-field | - | onChange | setState | idValue | [정책:POL-MBR-INFO-001-01] 필수 입력 항목: 아이디<br>[정책:POL-MBR-INFO-002-03] 아이디 허용 문자: 영문 대소문자, 숫자<br>[정책:POL-MBR-INFO-002-04] 아이디 길이: 6~20자 → idLength: { min: 6, max: 20 }<br>서버 제어: 필수 항목 목록 |\n| 2 | text-field-password | 비밀번호 입력 | text-field | - | onChange | setState | passwordValue | [정책:POL-MBR-INFO-002-05] 비밀번호 길이: 10~20자 → pwdLength: { min: 10, max: 20 }<br>[정책:POL-MBR-INFO-002-06] 비밀번호 조합: 3종 이상 → pwdComplexity: { minTypes: 3 } |\n| 3 | text-field-email | 이메일 입력 | text-field | - | onChange | setState | emailValue | [정책:POL-MBR-INFO-002-07] 이메일 형식 → format: \"email\" |\n| 4 | text-field-phone | 연락처 입력 | text-field | - | onChange | setState | phoneValue | [정책:POL-MBR-INFO-002-08] 연락처 형식: 휴대폰번호 숫자 → format: \"phone_numeric\"<br>[정책:POL-MBR-INFO-002-09] 공백 입력 불가 → allowSpace: false |\n"},{"filename":"ogn-MBR-sec.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-sec","컴포넌트 명":"화면 제목 영역","컴포넌트 설명":"PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘","관련 정책서":"-","연관 설계서":"NOVA-MBR-PG-001-0, NOVA-MBR-PG-002-0, NOVA-MBR-PG-003-0, NOVA-MBR-PG-005-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-section-header | 화면 제목 영역 | PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘 | vertical | 항상 | [영역명] 화면 제목 영역<br>[액션:tap 뒤로가기] navigate 이전화면 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 | 화면명 텍스트 표시 | - |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-header-title | 화면 제목 | section-header | mobile | - | - | - | 서버 제어: 텍스트 내용 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-sec\n컴포넌트 명: 화면 제목 영역\n컴포넌트 설명: PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘\n관련 정책서: -\n연관 설계서: NOVA-MBR-PG-001-0, NOVA-MBR-PG-002-0, NOVA-MBR-PG-003-0, NOVA-MBR-PG-005-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-section-header | 화면 제목 영역 | PG 화면 최상단 제목을 표시하는 공용 헤더 오가니즘 | vertical | 항상 | [영역명] 화면 제목 영역<br>[액션:tap 뒤로가기] navigate 이전화면 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 | 화면명 텍스트 표시 | - |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-header-title | 화면 제목 | section-header | mobile | - | - | - | 서버 제어: 텍스트 내용 |\n"},{"filename":"ogn-MBR-status-route-guide.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-status-route-guide","컴포넌트 명":"다음 가능 업무 반환 (안내)","컴포넌트 설명":"회원 상태 조회 결과에 따라 다음 가능 업무를 안내하고 후속 경로로 이동시키는 오가니즘","관련 정책서":"PG-MBR-STAT-001, PG-MBR-JOIN-001","연관 설계서":"NOVA-MBR-PG-004-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-status-route-guide |\n| 오가니즘 명 | 다음 가능 업무 반환 (안내) |\n| 오가니즘 설명 | 회원 상태(미가입/정상/휴면/탈퇴/가입제한)에 따른 분기 안내 및 후속 경로 이동 버튼 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 회원 상태가 정상 미가입이 아닌 경우 (분기 발생 시) |\n| 노출 케이스 | [상태:dormant] 휴면 회원 → 휴면 해제 안내<br>[상태:withdrawn] 탈퇴 회원 → 재가입 경로 안내<br>[상태:blocked] 가입제한 → 가입 불가 안내<br>[상태:error] 조회 오류 → 재시도 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-status-guide | 회원 상태 안내 메시지 | section-message | cautionary | - | - | - | [정책:POL-MBR-STAT-001-01] 상태 코드: 미가입/정상/휴면/탈퇴/가입제한<br>[정책:POL-MBR-STAT-001-05] 휴면 → 휴면 해제 프로세스 이동<br>[정책:POL-MBR-STAT-001-06] 탈퇴 → 재가입 가능 여부 확인<br>[정책:POL-MBR-STAT-001-07] 가입제한 → 가입 불가 안내<br>[정책:POL-MBR-JOIN-001-11] 가입 제한 사유 코드: DUPLICATE_CI, DORMANT_MEMBER 등<br>서버 제어: 회원 상태 코드, 후속 처리 경로 |\n| 2 | button-status-action | 후속 경로 이동 버튼 | button | outlined | onClick | navigate | - | 서버 응답 기반 후속 경로로 이동 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-status-route-guide\n컴포넌트 명: 다음 가능 업무 반환 (안내)\n컴포넌트 설명: 회원 상태 조회 결과에 따라 다음 가능 업무를 안내하고 후속 경로로 이동시키는 오가니즘\n관련 정책서: PG-MBR-STAT-001, PG-MBR-JOIN-001\n연관 설계서: NOVA-MBR-PG-004-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-status-route-guide |\n| 오가니즘 명 | 다음 가능 업무 반환 (안내) |\n| 오가니즘 설명 | 회원 상태(미가입/정상/휴면/탈퇴/가입제한)에 따른 분기 안내 및 후속 경로 이동 버튼 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 회원 상태가 정상 미가입이 아닌 경우 (분기 발생 시) |\n| 노출 케이스 | [상태:dormant] 휴면 회원 → 휴면 해제 안내<br>[상태:withdrawn] 탈퇴 회원 → 재가입 경로 안내<br>[상태:blocked] 가입제한 → 가입 불가 안내<br>[상태:error] 조회 오류 → 재시도 안내 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | section-message-status-guide | 회원 상태 안내 메시지 | section-message | cautionary | - | - | - | [정책:POL-MBR-STAT-001-01] 상태 코드: 미가입/정상/휴면/탈퇴/가입제한<br>[정책:POL-MBR-STAT-001-05] 휴면 → 휴면 해제 프로세스 이동<br>[정책:POL-MBR-STAT-001-06] 탈퇴 → 재가입 가능 여부 확인<br>[정책:POL-MBR-STAT-001-07] 가입제한 → 가입 불가 안내<br>[정책:POL-MBR-JOIN-001-11] 가입 제한 사유 코드: DUPLICATE_CI, DORMANT_MEMBER 등<br>서버 제어: 회원 상태 코드, 후속 처리 경로 |\n| 2 | button-status-action | 후속 경로 이동 버튼 | button | outlined | onClick | navigate | - | 서버 응답 기반 후속 경로로 이동 |\n"},{"filename":"ogn-MBR-terms-agree.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-terms-agree","컴포넌트 명":"약관 동의","컴포넌트 설명":"필수·선택 약관 목록을 표시하고 전체 동의 및 개별 동의를 처리하는 영역","관련 정책서":"PG-MBR-TERM-001, PG-MBR-TERM-003, PG-MBR-TERM-002","연관 설계서":"NOVA-MBR-PG-001-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-terms-agree | 약관 동의 | 필수·선택 약관 목록을 표시하고 전체 동의 및 개별 동의를 처리하는 영역 | vertical | 항상 | [영역명] 약관 동의 — 필수·선택 약관 목록 및 전체 동의<br>[액션:tap 전체동의 체크박스] setState allTermsChecked<br>[액션:tap 개별약관 체크박스] setState termChecked<br>[액션:tap 약관 상세보기] setState accordionExpanded<br>[상태:loading] skeleton 표시<br>[상태:error] 약관 버전 불일치 / 동의 저장 실패 안내<br>[고지:필수\\|POL-MBR-TERM-001-01] 필수 약관 목록<br>[고지:사용성\\|POL-MBR-TERM-001-02] 선택 약관 목록<br>[고지:필수\\|POL-MBR-TERM-001-06] 필수 약관 미동의 시 진행 불가<br>[고지:사용성\\|POL-MBR-TERM-001-08] 전체 동의 범위 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 | 약관 목록 표시, 전체동의 체크박스 미선택 | - |\n| loading | API 호출 중 | skeleton 표시 | - |\n| error | 약관 버전 불일치 / 저장 실패 | section-message-terms-error 노출 | setState termsErrorVisible |\n| blocked | 필수 약관 미동의 상태 | 다음 버튼 disabled, 오류 안내 유지 | setState errorHighlight |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-terms-agree\n컴포넌트 명: 약관 동의\n컴포넌트 설명: 필수·선택 약관 목록을 표시하고 전체 동의 및 개별 동의를 처리하는 영역\n관련 정책서: PG-MBR-TERM-001, PG-MBR-TERM-003, PG-MBR-TERM-002\n연관 설계서: NOVA-MBR-PG-001-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-terms-agree | 약관 동의 | 필수·선택 약관 목록을 표시하고 전체 동의 및 개별 동의를 처리하는 영역 | vertical | 항상 | [영역명] 약관 동의 — 필수·선택 약관 목록 및 전체 동의<br>[액션:tap 전체동의 체크박스] setState allTermsChecked<br>[액션:tap 개별약관 체크박스] setState termChecked<br>[액션:tap 약관 상세보기] setState accordionExpanded<br>[상태:loading] skeleton 표시<br>[상태:error] 약관 버전 불일치 / 동의 저장 실패 안내<br>[고지:필수\\|POL-MBR-TERM-001-01] 필수 약관 목록<br>[고지:사용성\\|POL-MBR-TERM-001-02] 선택 약관 목록<br>[고지:필수\\|POL-MBR-TERM-001-06] 필수 약관 미동의 시 진행 불가<br>[고지:사용성\\|POL-MBR-TERM-001-08] 전체 동의 범위 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 | 약관 목록 표시, 전체동의 체크박스 미선택 | - |\n| loading | API 호출 중 | skeleton 표시 | - |\n| error | 약관 버전 불일치 / 저장 실패 | section-message-terms-error 노출 | setState termsErrorVisible |\n| blocked | 필수 약관 미동의 상태 | 다음 버튼 disabled, 오류 안내 유지 | setState errorHighlight |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n\n"},{"filename":"ogn-MBR-terms-cta.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-terms-cta","컴포넌트 명":"약관 동의 CTA","컴포넌트 설명":"약관 동의 완료 후 다음 단계로 이동하는 하단 고정 CTA 버튼 영역","관련 정책서":"PG-MBR-TERM-001","연관 설계서":"NOVA-MBR-PG-001-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-terms-cta | 약관 동의 CTA | 약관 동의 완료 후 다음 단계로 이동하는 하단 고정 CTA 버튼 영역 | vertical | 항상 | [영역명] 약관 동의 CTA — 다음 단계 이동<br>[액션:tap 다음 버튼] navigate NOVA-MBR-PG-002-0<br>[조건:필수 약관 미동의] 다음 버튼 disabled 처리<br>[고지:필수\\|POL-MBR-TERM-001-06] 필수 약관 미동의 시 진행 불가 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 | 다음 버튼 disabled 상태 | - |\n| blocked | 필수 약관 미동의 | 다음 버튼 disabled 유지 | setState errorHighlight |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | action-area-next | 다음 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-002-0 | [정책:POL-MBR-TERM-001-06] 필수 약관 미동의 시 disabled |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-terms-cta\n컴포넌트 명: 약관 동의 CTA\n컴포넌트 설명: 약관 동의 완료 후 다음 단계로 이동하는 하단 고정 CTA 버튼 영역\n관련 정책서: PG-MBR-TERM-001\n연관 설계서: NOVA-MBR-PG-001-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|---|---|---|---|---|---|\n| ogn-MBR-terms-cta | 약관 동의 CTA | 약관 동의 완료 후 다음 단계로 이동하는 하단 고정 CTA 버튼 영역 | vertical | 항상 | [영역명] 약관 동의 CTA — 다음 단계 이동<br>[액션:tap 다음 버튼] navigate NOVA-MBR-PG-002-0<br>[조건:필수 약관 미동의] 다음 버튼 disabled 처리<br>[고지:필수\\|POL-MBR-TERM-001-06] 필수 약관 미동의 시 진행 불가 |\n\n## 상태 시나리오\n\n| 상태 | 트리거 | 컴포넌트 변화 | 액션 |\n|---|---|---|---|\n| default | 화면 진입 정상 | 다음 버튼 disabled 상태 | - |\n| blocked | 필수 약관 미동의 | 다음 버튼 disabled 유지 | setState errorHighlight |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | action-area-next | 다음 버튼 영역 | action-area | strong | onClick | navigate | NOVA-MBR-PG-002-0 | [정책:POL-MBR-TERM-001-06] 필수 약관 미동의 시 disabled |\n"},{"filename":"ogn-MBR-terms-list.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-terms-list","컴포넌트 명":"약관 목록 조회","컴포넌트 설명":"회원 가입에 필요한 필수·선택 약관 목록을 조회하고 전체 동의 체크박스를 제공하는 오가니즘","관련 정책서":"PG-MBR-TERM-001, PG-MBR-TERM-003","연관 설계서":"NOVA-MBR-PG-001-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-terms-list |\n| 오가니즘 명 | 약관 목록 조회 |\n| 오가니즘 설명 | 필수·선택 약관 목록을 표시하고 전체 동의 및 개별 동의를 처리하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 항상 |\n| 노출 케이스 | [상태:loading] 약관 목록 API 호출 중 skeleton 표시<br>[상태:default] 약관 목록 정상 노출, 전체 동의 체크박스 + 개별 약관 항목<br>[상태:error] 약관 버전 불일치 시 section-message cautionary 표시 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | checkbox-agree-all | 전체 동의 체크박스 | checkbox | medium | onChange | setState | isAllChecked | [정책:POL-MBR-TERM-001-08] 전체 동의 범위: 필수 + 선택 약관<br>[정책:POL-MBR-TERM-001-09] 선택 약관 개별 해제 허용: true |\n| 2 | list-cell-terms-required | 필수 약관 항목 목록 | list-cell | - | - | - | - | [정책:POL-MBR-TERM-001-01] 필수 약관: 서비스 이용약관, 개인정보 수집·이용 동의<br>서버 제어: 약관 목록, 필수·선택 구분, 약관 버전 |\n| 3 | list-cell-terms-optional | 선택 약관 항목 목록 | list-cell | - | - | - | - | [정책:POL-MBR-TERM-001-02] 선택 약관: 마케팅 정보 수신 동의, 맞춤형 혜택 제공 동의 |\n| 4 | accordion-terms-detail | 약관 전문 펼치기 | accordion | - | onClick | setState | isTermsExpanded | [정책:POL-MBR-TERM-001-11] 약관 상세 노출: 전문, 핵심 요약, 개정 이력 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-terms-list\n컴포넌트 명: 약관 목록 조회\n컴포넌트 설명: 회원 가입에 필요한 필수·선택 약관 목록을 조회하고 전체 동의 체크박스를 제공하는 오가니즘\n관련 정책서: PG-MBR-TERM-001, PG-MBR-TERM-003\n연관 설계서: NOVA-MBR-PG-001-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-terms-list |\n| 오가니즘 명 | 약관 목록 조회 |\n| 오가니즘 설명 | 필수·선택 약관 목록을 표시하고 전체 동의 및 개별 동의를 처리하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 항상 |\n| 노출 케이스 | [상태:loading] 약관 목록 API 호출 중 skeleton 표시<br>[상태:default] 약관 목록 정상 노출, 전체 동의 체크박스 + 개별 약관 항목<br>[상태:error] 약관 버전 불일치 시 section-message cautionary 표시 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | checkbox-agree-all | 전체 동의 체크박스 | checkbox | medium | onChange | setState | isAllChecked | [정책:POL-MBR-TERM-001-08] 전체 동의 범위: 필수 + 선택 약관<br>[정책:POL-MBR-TERM-001-09] 선택 약관 개별 해제 허용: true |\n| 2 | list-cell-terms-required | 필수 약관 항목 목록 | list-cell | - | - | - | - | [정책:POL-MBR-TERM-001-01] 필수 약관: 서비스 이용약관, 개인정보 수집·이용 동의<br>서버 제어: 약관 목록, 필수·선택 구분, 약관 버전 |\n| 3 | list-cell-terms-optional | 선택 약관 항목 목록 | list-cell | - | - | - | - | [정책:POL-MBR-TERM-001-02] 선택 약관: 마케팅 정보 수신 동의, 맞춤형 혜택 제공 동의 |\n| 4 | accordion-terms-detail | 약관 전문 펼치기 | accordion | - | onClick | setState | isTermsExpanded | [정책:POL-MBR-TERM-001-11] 약관 상세 노출: 전문, 핵심 요약, 개정 이력 |\n"},{"filename":"ogn-MBR-terms-optional-agree.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-terms-optional-agree","컴포넌트 명":"선택 약관 동의 접수","컴포넌트 설명":"선택 약관 개별 동의 체크박스를 제공하며 미동의 시에도 기본 업무 진행이 가능한 오가니즘","관련 정책서":"PG-MBR-TERM-001","연관 설계서":"NOVA-MBR-PG-001-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-terms-optional-agree |\n| 오가니즘 명 | 선택 약관 동의 접수 |\n| 오가니즘 설명 | 선택 약관 목록을 표시하고 개별 동의를 접수하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 항상 |\n| 노출 케이스 | [상태:default] 선택 약관 체크박스 미체크 상태 (기본 업무 진행 가능)<br>[상태:checked] 선택 약관 개별 또는 전체 체크 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | checkbox-marketing | 마케팅 정보 수신 동의 | checkbox | small | onChange | setState | isMarketingChecked | [정책:POL-MBR-TERM-001-07] 선택 약관 미동의 처리: 기본 업무 진행 가능<br>[정책:POL-MBR-TERM-001-09] 선택 약관 개별 해제 허용: true<br>서버 제어: 선택 약관 동의값 |\n| 2 | checkbox-personalized | 맞춤형 혜택 제공 동의 | checkbox | small | onChange | setState | isPersonalizedChecked | [정책:POL-MBR-TERM-001-09] 선택 약관 개별 해제 허용: true |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-terms-optional-agree\n컴포넌트 명: 선택 약관 동의 접수\n컴포넌트 설명: 선택 약관 개별 동의 체크박스를 제공하며 미동의 시에도 기본 업무 진행이 가능한 오가니즘\n관련 정책서: PG-MBR-TERM-001\n연관 설계서: NOVA-MBR-PG-001-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-terms-optional-agree |\n| 오가니즘 명 | 선택 약관 동의 접수 |\n| 오가니즘 설명 | 선택 약관 목록을 표시하고 개별 동의를 접수하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 항상 |\n| 노출 케이스 | [상태:default] 선택 약관 체크박스 미체크 상태 (기본 업무 진행 가능)<br>[상태:checked] 선택 약관 개별 또는 전체 체크 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | checkbox-marketing | 마케팅 정보 수신 동의 | checkbox | small | onChange | setState | isMarketingChecked | [정책:POL-MBR-TERM-001-07] 선택 약관 미동의 처리: 기본 업무 진행 가능<br>[정책:POL-MBR-TERM-001-09] 선택 약관 개별 해제 허용: true<br>서버 제어: 선택 약관 동의값 |\n| 2 | checkbox-personalized | 맞춤형 혜택 제공 동의 | checkbox | small | onChange | setState | isPersonalizedChecked | [정책:POL-MBR-TERM-001-09] 선택 약관 개별 해제 허용: true |\n"},{"filename":"ogn-MBR-terms-required-check.md","meta":{"모듈 ID":"MBR","컴포넌트 ID":"ogn-MBR-terms-required-check","컴포넌트 명":"필수 약관 확인","컴포넌트 설명":"필수 약관 동의 완료 여부를 확인하고 미동의 시 다음 단계 진행을 차단하는 오가니즘","관련 정책서":"PG-MBR-TERM-001","연관 설계서":"NOVA-MBR-PG-001-0","배포일":"2026-05-08","배포자":"(auto)","현재 버전":"1.0.0"},"body":"\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-terms-required-check |\n| 오가니즘 명 | 필수 약관 확인 |\n| 오가니즘 설명 | 필수 약관 개별 체크박스 및 동의 완료 여부를 표시하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 항상 |\n| 노출 케이스 | [상태:default] 필수 약관 체크박스 미체크 상태<br>[상태:checked] 필수 약관 체크 완료 → 다음 버튼 활성화<br>[상태:error] 필수 미동의 상태에서 다음 클릭 → 오류 표시 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | checkbox-required-terms | 필수 약관 체크박스 | checkbox | medium | onChange | setState | isRequiredTermsChecked | [정책:POL-MBR-TERM-001-06] 필수 약관 미동의 처리: 다음 단계 진행 불가 → blockNextStep: true<br>서버 제어: 필수 동의 완료 여부 |\n| 2 | section-message-terms-error | 필수 약관 미동의 안내 | section-message | negative | - | - | - | 필수 약관 미동의 시 조건부 노출<br>[정책:POL-MBR-TERM-001-10] 약관 버전 적용 기준: 업무 진행 시점의 최신 버전 |\n","raw":"---\n모듈 ID: MBR\n컴포넌트 ID: ogn-MBR-terms-required-check\n컴포넌트 명: 필수 약관 확인\n컴포넌트 설명: 필수 약관 동의 완료 여부를 확인하고 미동의 시 다음 단계 진행을 차단하는 오가니즘\n관련 정책서: PG-MBR-TERM-001\n연관 설계서: NOVA-MBR-PG-001-0\n배포일: 2026-05-08\n배포자: (auto)\n현재 버전: 1.0.0\n---\n\n## 오가니즘 정보\n\n| 항목 | 내용 |\n|---|---|\n| 오가니즘 ID | ogn-MBR-terms-required-check |\n| 오가니즘 명 | 필수 약관 확인 |\n| 오가니즘 설명 | 필수 약관 개별 체크박스 및 동의 완료 여부를 표시하는 영역 |\n| 영역 레이아웃 | vertical |\n| 노출 조건 | 항상 |\n| 노출 케이스 | [상태:default] 필수 약관 체크박스 미체크 상태<br>[상태:checked] 필수 약관 체크 완료 → 다음 버튼 활성화<br>[상태:error] 필수 미동의 상태에서 다음 클릭 → 오류 표시 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 비고 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | checkbox-required-terms | 필수 약관 체크박스 | checkbox | medium | onChange | setState | isRequiredTermsChecked | [정책:POL-MBR-TERM-001-06] 필수 약관 미동의 처리: 다음 단계 진행 불가 → blockNextStep: true<br>서버 제어: 필수 동의 완료 여부 |\n| 2 | section-message-terms-error | 필수 약관 미동의 안내 | section-message | negative | - | - | - | 필수 약관 미동의 시 조건부 노출<br>[정책:POL-MBR-TERM-001-10] 약관 버전 적용 기준: 업무 진행 시점의 최신 버전 |\n"}]},"BIL":{"screens":[{"filename":"NOVA-BIL-PG-001-0.md","meta":{"화면 ID":"NOVA-BIL-PG-001-0","화면명":"청구 상태 진입 및 대상 회선 확인","화면경로":"청구관리 > 청구 요약 > 대상 회선 확인","구현유형":"PG","버전":"v1.0","작성일":"2026-05-06","작성자":"Claude"},"body":"\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 대표·선택 회선 조회 영역 | vertical | ogn-BIL-line-select | 대표·선택 회선 조회 | 대표 회선과 선택 가능 회선 목록을 표시하고 회선 선택을 제공한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 2 | dynamic | 가족·위임 회선 권한 영역 | vertical | ogn-BIL-family-line | 가족·위임 회선 권한 조회 | 가족 또는 위임 관계에 있는 회선�� 조회·납부 권한 상태를 표시한다 | 노출 여부, 텍스트 내용 | 0 | 1 | 2 | 오가니즘 미노출 |\n","raw":"---\n화면 ID: NOVA-BIL-PG-001-0\n화면명: 청구 상태 진입 및 대상 회선 확인\n화면경로: 청구관리 > 청구 요약 > 대상 회선 확인\n구현유형: PG\n버전: v1.0\n작성일: 2026-05-06\n작성자: Claude\n---\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 대표·선택 회선 조회 영역 | vertical | ogn-BIL-line-select | 대표·선택 회선 조회 | 대표 회선과 선택 가능 회선 목록을 표시하고 회선 선택을 제공한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 2 | dynamic | 가족·위임 회선 권한 영역 | vertical | ogn-BIL-family-line | 가족·위임 회선 권한 조회 | 가족 또는 위임 관계에 있는 회선�� 조회·납부 권한 상태를 표시한다 | 노출 여부, 텍스트 내용 | 0 | 1 | 2 | 오가니즘 미노출 |\n"},{"filename":"NOVA-BIL-PG-002-0.md","meta":{"화면 ID":"NOVA-BIL-PG-002-0","화면명":"청구 요약 및 납부 필요 여부 확인","화면경로":"청구관리 > 청구 요약 > 요약 확인","구현유형":"PG","버전":"v1.0","작성일":"2026-05-06","작성자":"Claude"},"body":"\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1-1 | dynamic | 청구 요약 정보 영역 | vertical | ogn-BIL-monthly-charge | 당월 청구 금액 조회 | 선택된 회선의 당월 확정 청구 금액을 표시한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 1-2 | dynamic | 청구 요약 정보 영역 | vertical | ogn-BIL-due-date | 납부 기한 조회 | 당월 청구 금액의 납��� 기한과 잔여일을 표시한다 | 텍스트 내용 | 1 | 1 | 2 | 오가니즘 미노출 |\n| 1-3 | dynamic | 청구 요약 정보 영역 | vertical | ogn-BIL-auto-pay-schedule | 자동납부 예정 조회 | 자동납부 등록 여부와 예정 출금일을 표시한다 | 노출 여부, 텍스트 내용 | 0 | 1 | 3 | 오가니즘 미노출 |\n| 1-4 | dynamic | 청구 요약 정보 영역 | vertical | ogn-BIL-unpaid-status | 미납·완납 상태 조회 | 미납 여부, 미납 금액, 완납 상태를 표시한다 | 텍스트 내용 | 1 | 1 | 4 | 기본값 표시 |\n| 2-1 | dynamic | 납부 이력·수납 영역 | vertical | ogn-BIL-payment-history | 납부 이력 조회 | 최근 납부 이력을 목록으로 표시한다 | 텍스트 내용, 노출 개수 | 0 | 5 | 1 | 오가니즘 미노출 |\n| 2-2 | dynamic | 납부 이력·수납 영역 | vertical | ogn-BIL-receipt-status | 수납 상태 조회 | 최근 납부 건의 수납 반영 상태를 표시한다 | 노출 여부, 텍스트 내용 | 0 | 1 | 2 | 오가니즘 미노출 |\n| 2-3 | dynamic | 납부 이력·수납 영역 | vertical | ogn-BIL-receipt-time | 수납 반영 시점 조회 | 수납 반영 예상 시점과 현재 반영 상태를 안내한다 | 노출 여부, 텍스트 내용 | 0 | 1 | 3 | 오가니즘 미노출 |\n| 2-4 | dynamic | 납부 이력·수납 영역 | vertical | ogn-BIL-unpaid-clear | 미납 해소 여부 확인 | 납부 후 미납 해소 여부와 정지 해제 가능 여부를 표시한다 | 노출 여부, 텍스트 내용 | 0 | 1 | 4 | 오가니즘 미노출 |\n| 3-1 | dynamic | 납부 대상·금액 영역 | vertical | ogn-BIL-pay-target | 납부 대상 조회 | 납부 대상 금액을 표시한다 | 텍스트 내용 | 0 | 1 | 1 | 오가니즘 미노출 |\n| 3-2 | dynamic | 납부 대상·금액 영역 | vertical | ogn-BIL-pay-partial | 부분·전체 납부 구분 | 전체 납부 또는 부분 납부를 선택할 수 있는 UI를 제공한다 | 노출 여부 | 0 | 1 | 2 | 오가니즘 미노출 |\n","raw":"---\n화면 ID: NOVA-BIL-PG-002-0\n화면명: 청구 요약 및 납부 필요 여부 확인\n화면경로: 청구관리 > 청구 요약 > 요약 확인\n구현유형: PG\n버전: v1.0\n작성일: 2026-05-06\n작성자: Claude\n---\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1-1 | dynamic | 청구 요약 정보 영역 | vertical | ogn-BIL-monthly-charge | 당월 청구 금액 조회 | 선택된 회선의 당월 확정 청구 금액을 표시한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 1-2 | dynamic | 청구 요약 정보 영역 | vertical | ogn-BIL-due-date | 납부 기한 조회 | 당월 청구 금액의 납��� 기한과 잔여일을 표시한다 | 텍스트 내용 | 1 | 1 | 2 | 오가니즘 미노출 |\n| 1-3 | dynamic | 청구 요약 정보 영역 | vertical | ogn-BIL-auto-pay-schedule | 자동납부 예정 조회 | 자동납부 등록 여부와 예정 출금일을 표시한다 | 노출 여부, 텍스트 내용 | 0 | 1 | 3 | 오가니즘 미노출 |\n| 1-4 | dynamic | 청구 요약 정보 영역 | vertical | ogn-BIL-unpaid-status | 미납·완납 상태 조회 | 미납 여부, 미납 금액, 완납 상태를 표시한다 | 텍스트 내용 | 1 | 1 | 4 | 기본값 표시 |\n| 2-1 | dynamic | 납부 이력·수납 영역 | vertical | ogn-BIL-payment-history | 납부 이력 조회 | 최근 납부 이력을 목록으로 표시한다 | 텍스트 내용, 노출 개수 | 0 | 5 | 1 | 오가니즘 미노출 |\n| 2-2 | dynamic | 납부 이력·수납 영역 | vertical | ogn-BIL-receipt-status | 수납 상태 조회 | 최근 납부 건의 수납 반영 상태를 표시한다 | 노출 여부, 텍스트 내용 | 0 | 1 | 2 | 오가니즘 미노출 |\n| 2-3 | dynamic | 납부 이력·수납 영역 | vertical | ogn-BIL-receipt-time | 수납 반영 시점 조회 | 수납 반영 예상 시점과 현재 반영 상태를 안내한다 | 노출 여부, 텍스트 내용 | 0 | 1 | 3 | 오가니즘 미노출 |\n| 2-4 | dynamic | 납부 이력·수납 영역 | vertical | ogn-BIL-unpaid-clear | 미납 해소 여부 확인 | 납부 후 미납 해소 여부와 정지 해제 가능 여부를 표시한다 | 노출 여부, 텍스트 내용 | 0 | 1 | 4 | 오가니즘 미노출 |\n| 3-1 | dynamic | 납부 대상·금액 영역 | vertical | ogn-BIL-pay-target | 납부 대상 조회 | 납부 대상 금액을 표시한다 | 텍스트 내용 | 0 | 1 | 1 | 오가니즘 미노출 |\n| 3-2 | dynamic | 납부 대상·금액 영역 | vertical | ogn-BIL-pay-partial | 부분·전체 납부 구분 | 전체 납부 또는 부분 납부를 선택할 수 있는 UI를 제공한다 | 노출 여부 | 0 | 1 | 2 | 오가니즘 미노출 |\n"},{"filename":"NOVA-BIL-PG-003-0.md","meta":{"화면 ID":"NOVA-BIL-PG-003-0","화면명":"다음 행동 분기","화면경로":"청구관리 > 청구 요약 > 다음 행동","구현유형":"PG","버전":"v1.0","작성일":"2026-05-06","작성자":"Claude"},"body":"\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 셀프 처리 업무 추천 영역 | vertical | ogn-BIL-self-service | 셀프 처리 가능 업무 추천 | 청구·납부 상태에 따라 셀프로 처리 가능한 업무를 추천한다 | 텍스트 내용, 노출 ��수, 노출 순서 | 1 | 5 | 1 | 기본값 표시 |\n| 2 | dynamic | 상담·운영 연결 영역 | vertical | ogn-BIL-counsel-link | 상담·운영 확인 연결 | 셀프 처리가 불가능한 경우 상담 또는 운영 확인을 요청할 수 있는 연결 경로를 제공한다 | 노출 여부 | 0 | 1 | 2 | 오가니즘 미노출 |\n| 3 | dynamic | 안내 문구 영역 | vertical | ogn-BIL-notice-msg | 안내 문구 생성 | 업무 상태, 처리 결과, 제한 사유에 따른 안내 문구를 표시한다 | 텍스트 내용 | 1 | 1 | 3 | 기본값 표시 |\n","raw":"---\n화면 ID: NOVA-BIL-PG-003-0\n화면명: 다음 행동 분기\n화면경로: 청구관리 > 청구 요약 > 다음 행동\n구현유형: PG\n버전: v1.0\n작성일: 2026-05-06\n작성자: Claude\n---\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 셀프 처리 업무 추천 영역 | vertical | ogn-BIL-self-service | 셀프 처리 가능 업무 추천 | 청구·납부 상태에 따라 셀프로 처리 가능한 업무를 추천한다 | 텍스트 내용, 노출 ��수, 노출 순서 | 1 | 5 | 1 | 기본값 표시 |\n| 2 | dynamic | 상담·운영 연결 영역 | vertical | ogn-BIL-counsel-link | 상담·운영 확인 연결 | 셀프 처리가 불가능한 경우 상담 또는 운영 확인을 요청할 수 있는 연결 경로를 제공한다 | 노출 여부 | 0 | 1 | 2 | 오가니즘 미노출 |\n| 3 | dynamic | 안내 문구 영역 | vertical | ogn-BIL-notice-msg | 안내 문구 생성 | 업무 상태, 처리 결과, 제한 사유에 따른 안내 문구를 표시한다 | 텍스트 내용 | 1 | 1 | 3 | 기본값 표시 |\n"},{"filename":"NOVA-BIL-PG-004-0.md","meta":{"화면 ID":"NOVA-BIL-PG-004-0","화면명":"청구 항목 상세 조회","화면경로":"청구관리 > 청구 상세 > 항목별 조회","구현유형":"PG","버전":"v1.0","작성일":"2026-05-06","작성자":"Claude"},"body":"\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 청구월 선택 영역 | vertical | ogn-BIL-month-select | 청구월 선택 | 조회할 청구월을 선택하는 UI를 제공한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 2 | dynamic | 청구 총액 영역 | vertical | ogn-BIL-charge-display | 청구 상세 표시 | 총 청구 금액, 이용 기간, 청구월 정보를 종합 표시한다 | 텍스트 내용 | 1 | 1 | 2 | 기본값 표시 |\n| 3-1 | dynamic | 청구 항목 상세 영역 | vertical | ogn-BIL-item-detail | 청구 항목별 금액 조회 | 기본료, 부가서비스 등 항목별 금액을 표시한다 | 텍스트 내용, 노출 개수 | 1 | 10 | 1 | 오가니즘 미노출 |\n| 3-2 | dynamic | 청구 항목 상세 영역 | vertical | ogn-BIL-discount-detail | 할인·결합 금액 조회 | 적용된 할인, 결합 할인, 약정 할인 등의 상세 금액을 표시한다 | 노출 여부, 텍스트 내용, 노출 개수 | 0 | 5 | 2 | 오가니즘 미노출 |\n","raw":"---\n화면 ID: NOVA-BIL-PG-004-0\n화면명: 청구 항목 상세 조회\n화면경로: 청구관리 > 청구 상세 > 항목별 조회\n구현유형: PG\n버전: v1.0\n작성일: 2026-05-06\n작성자: Claude\n---\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 청구월 선택 영역 | vertical | ogn-BIL-month-select | 청구월 선택 | 조회할 청구월을 선택하는 UI를 제공한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 2 | dynamic | 청구 총액 영역 | vertical | ogn-BIL-charge-display | 청구 상세 표시 | 총 청구 금액, 이용 기간, 청구월 정보를 종합 표시한다 | 텍스트 내용 | 1 | 1 | 2 | 기본값 표시 |\n| 3-1 | dynamic | 청구 항목 상세 영역 | vertical | ogn-BIL-item-detail | 청구 항목별 금액 조회 | 기본료, 부가서비스 등 항목별 금액을 표시한다 | 텍스트 내용, 노출 개수 | 1 | 10 | 1 | 오가니즘 미노출 |\n| 3-2 | dynamic | 청구 항목 상세 영역 | vertical | ogn-BIL-discount-detail | 할인·결합 금액 조회 | 적용된 할인, 결합 할인, 약정 할인 등의 상세 금액을 표시한다 | 노출 여부, 텍스트 내용, 노출 개수 | 0 | 5 | 2 | 오가니즘 미노출 |\n"},{"filename":"NOVA-BIL-PG-005-0.md","meta":{"화면 ID":"NOVA-BIL-PG-005-0","화면명":"청구 변동 사유 확인","화면경로":"청구관리 > 청구 상세 > 변동 사유","구현유형":"PG","버전":"v1.0","작성일":"2026-05-06","작성자":"Claude"},"body":"\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 전월 대비 비교 영역 | vertical | ogn-BIL-compare-prev | 전월 대비 비교 | 전월 대비 청구 금액 증감 금액과 증감률을 표시한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 2 | dynamic | 일할 계산 영역 | vertical | ogn-BIL-daily-calc | 일할 계산 내역 조회 | 가입·변경·해지에 따른 일할 계산 내역을 표시한다 | 노출 여부, 텍스트 내용, 노출 개수 | 0 | 5 | 2 | 오가니즘 미노출 |\n| 3 | dynamic | 변동 사유 영역 | vertical | ogn-BIL-change-reason | 변동 사유 안내 | 전월 대비 변동 사유를 금액 영향 순으로 안내한다 | 텍스트 ���용, 노출 개수, 노출 순서 | 1 | 10 | 3 | 기본값 표시 |\n","raw":"---\n화면 ID: NOVA-BIL-PG-005-0\n화면명: 청구 변동 사유 확인\n화면경로: 청구관리 > 청구 상세 > 변동 사유\n구현유형: PG\n버전: v1.0\n작성일: 2026-05-06\n작성자: Claude\n---\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 전월 대비 비교 영역 | vertical | ogn-BIL-compare-prev | 전월 대비 비교 | 전월 대비 청구 금액 증감 금액과 증감률을 표시한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 2 | dynamic | 일할 계산 영역 | vertical | ogn-BIL-daily-calc | 일할 계산 내역 조회 | 가입·변경·해지에 따른 일할 계산 내역을 표시한다 | 노출 여부, 텍스트 내용, 노출 개수 | 0 | 5 | 2 | 오가니즘 미노출 |\n| 3 | dynamic | 변동 사유 영역 | vertical | ogn-BIL-change-reason | 변동 사유 안내 | 전월 대비 변동 사유를 금액 영향 순으로 안내한다 | 텍스트 ���용, 노출 개수, 노출 순서 | 1 | 10 | 3 | 기본값 표시 |\n"},{"filename":"NOVA-BIL-PG-006-0.md","meta":{"화면 ID":"NOVA-BIL-PG-006-0","화면명":"이의·문의 후속 연결","화면경로":"청구관리 > 청구 상세 > 문의 연결","구현유형":"PG","버전":"v1.0","작성일":"2026-05-06","작성자":"Claude"},"body":"\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 셀프 처리 업무 추천 영역 | vertical | ogn-BIL-self-service | 셀프 처리 가능 업무 추천 | 청구·납부 상태에 따라 셀프로 처리 가능한 업무를 추천한다 | 텍스트 내용, 노출 개수, 노출 순서 | 1 | 5 | 1 | 기본값 표시 |\n| 2 | dynamic | 상담·운영 연결 영역 | vertical | ogn-BIL-counsel-link | 상담·운영 확인 연결 | 셀프 처리가 불가능한 경우 상담 또는 운영 확인을 요청할 수 있는 연결 경로를 제공한다 | 노출 여부 | 0 | 1 | 2 | 오가니즘 미노출 |\n| 3 | dynamic | 안내 문구 영역 | vertical | ogn-BIL-notice-msg | 안내 문구 생성 | 업무 상태, 처리 결과, 제한 사유에 따른 안내 문구를 표시한다 | 텍스트 내용 | 1 | 1 | 3 | 기본값 표시 |\n","raw":"---\n화면 ID: NOVA-BIL-PG-006-0\n화면명: 이의·문의 후속 연결\n화면경로: 청구관리 > 청구 상세 > 문의 연결\n구현유형: PG\n버전: v1.0\n작성일: 2026-05-06\n작성자: Claude\n---\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 셀프 처리 업무 추천 영역 | vertical | ogn-BIL-self-service | 셀프 처리 가능 업무 추천 | 청구·납부 상태에 따라 셀프로 처리 가능한 업무를 추천한다 | 텍스트 내용, 노출 개수, 노출 순서 | 1 | 5 | 1 | 기본값 표시 |\n| 2 | dynamic | 상담·운영 연결 영역 | vertical | ogn-BIL-counsel-link | 상담·운영 확인 연결 | 셀프 처리가 불가능한 경우 상담 또는 운영 확인을 요청할 수 있는 연결 경로를 제공한다 | 노출 여부 | 0 | 1 | 2 | 오가니즘 미노출 |\n| 3 | dynamic | 안내 문구 영역 | vertical | ogn-BIL-notice-msg | 안내 문구 생성 | 업무 상태, 처리 결과, 제한 사유에 따른 안내 문구를 표시한다 | 텍스트 내용 | 1 | 1 | 3 | 기본값 표시 |\n"},{"filename":"NOVA-BIL-PG-007-0.md","meta":{"화면 ID":"NOVA-BIL-PG-007-0","화면명":"실시간 이용요금 조회","화면경로":"청구관리 > 실시간·예상 요금 > 실시간 조회","구현유형":"PG","버전":"v1.0","작성일":"2026-05-06","작성자":"Claude"},"body":"\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 실시간 이용요금 영역 | vertical | ogn-BIL-realtime-fee | 실시간 이용요금 조회 | 확정 전 현재까지의 실시간 이용요금을 표시한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 2 | dynamic | 잔여 이용요금 영역 | vertical | ogn-BIL-remain-fee | 잔여 이용요금 조회 | 요금제 기준 잔여 사용 가능 이용요금을 표시한다 | 텍스트 내용 | 1 | 1 | 2 | 오가니즘 미노출 |\n","raw":"---\n화면 ID: NOVA-BIL-PG-007-0\n화면명: 실시간 이용요금 조회\n화면경로: 청구관리 > 실시간·예상 요금 > 실시간 조회\n구현유형: PG\n버전: v1.0\n작성일: 2026-05-06\n작성자: Claude\n---\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 실시간 이용요금 영역 | vertical | ogn-BIL-realtime-fee | 실시간 이용요금 조회 | 확정 전 현재까지의 실시간 이용요금을 표시한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 2 | dynamic | 잔여 이용요금 영역 | vertical | ogn-BIL-remain-fee | 잔여 이용요금 조회 | 요금제 기준 잔여 사용 가능 이용요금을 표시한다 | 텍스트 내용 | 1 | 1 | 2 | 오가니즘 미노출 |\n"},{"filename":"NOVA-BIL-PG-008-0.md","meta":{"화면 ID":"NOVA-BIL-PG-008-0","화면명":"예상 청구 금액 확인","화면경로":"청구관리 > 실시간·예상 요금 > 예상 금액","구현유형":"PG","버전":"v1.0","작성일":"2026-05-06","작성자":"Claude"},"body":"\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 예상 청구 금액 영역 | vertical | ogn-BIL-unconfirm-notice | 미확정 금액 안내 | 예상 청구 금액과 변동 가능성을 안내한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n","raw":"---\n화면 ID: NOVA-BIL-PG-008-0\n화면명: 예상 청구 금액 확인\n화면경로: 청구관리 > 실시간·예상 요금 > 예상 금액\n구현유형: PG\n버전: v1.0\n작성일: 2026-05-06\n작성자: Claude\n---\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 예상 청구 금액 영역 | vertical | ogn-BIL-unconfirm-notice | 미확정 금액 안내 | 예상 청구 금액과 변동 가능성을 안내한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n"},{"filename":"NOVA-BIL-PG-009-0.md","meta":{"화면 ID":"NOVA-BIL-PG-009-0","화면명":"선제 조치 연결","화면경로":"청구관리 > 실시간·예상 요금 > 선제 조치","구현유형":"PG","버전":"v1.0","작성일":"2026-05-06","작성자":"Claude"},"body":"\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 셀프 처리 업무 추천 영역 | vertical | ogn-BIL-self-service | 셀프 처리 가능 업무 추천 | 청구·납부 상태에 따라 셀프로 처리 가능한 업무를 추천한다 | 텍스트 내용, 노출 개수, 노출 순서 | 1 | 5 | 1 | 기본값 표시 |\n| 2 | dynamic | 상담·운영 연결 영역 | vertical | ogn-BIL-counsel-link | 상담·운영 확인 연결 | 셀프 처리가 불가능한 경우 상담 또는 운영 확인을 요청할 수 있는 연결 경로를 제공한다 | 노출 여부 | 0 | 1 | 2 | 오가니즘 미노출 |\n| 3 | dynamic | 안내 문구 영역 | vertical | ogn-BIL-notice-msg | 안내 문구 생성 | 업무 상태, 처리 결과, 제한 사유에 따른 안내 문구를 표시한다 | 텍스트 내용 | 1 | 1 | 3 | 기본값 표시 |\n","raw":"---\n화면 ID: NOVA-BIL-PG-009-0\n화면명: 선제 조치 연결\n화면경로: 청구관리 > 실시간·예상 요금 > 선제 조치\n구현유형: PG\n버전: v1.0\n작성일: 2026-05-06\n작성자: Claude\n---\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 셀프 처리 업무 추천 영역 | vertical | ogn-BIL-self-service | 셀프 처리 가능 업무 추천 | 청구·납부 상태에 따라 셀프로 처리 가능한 업무를 추천한다 | 텍스트 내용, 노출 개수, 노출 순서 | 1 | 5 | 1 | 기본값 표시 |\n| 2 | dynamic | 상담·운영 연결 영역 | vertical | ogn-BIL-counsel-link | 상담·운영 확인 연결 | 셀프 처리가 불가능한 경우 상담 또는 운영 확인을 요청할 수 있는 연결 경로를 제공한다 | 노출 여부 | 0 | 1 | 2 | 오가니즘 미노출 |\n| 3 | dynamic | 안내 문구 영역 | vertical | ogn-BIL-notice-msg | 안내 문구 생성 | 업무 상태, 처리 결과, 제한 사유에 따른 안내 문구를 표시한다 | 텍스트 내용 | 1 | 1 | 3 | 기본값 표시 |\n"},{"filename":"NOVA-BIL-PG-010-0.md","meta":{"화면 ID":"NOVA-BIL-PG-010-0","화면명":"이용내역 조회","화면경로":"청구관리 > 휴대폰 결제·콘텐츠 > 이용내역","구현유형":"PG","버전":"v1.0","작성일":"2026-05-06","작성자":"Claude"},"body":"\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 회선·기간 선택 영역 | vertical | ogn-BIL-line-select | 대표·선택 회선 조회 | 대표 회선과 선택 가능 회선 목록을 표시하고 회선 선택을 제공한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 2 | dynamic | 청구월 선택 영역 | vertical | ogn-BIL-month-select | 청구월 선택 | 조회할 청구월을 선택하는 UI를 제공한다 | 텍스트 내용 | 1 | 1 | 2 | 기본값 표시 |\n| 3 | dynamic | 이용내역 목록 영역 | vertical | ogn-BIL-usage-history | 이용내역 목록 | 휴대폰 결제와 콘텐츠 이용료의 이용일시, 가맹점·제공사, 금액, 청구 반영 상태를 표시한다 | 텍스트 내용, 노출 개수 | 0 | 20 | 3 | 오가니즘 미노출 |\n","raw":"---\n화면 ID: NOVA-BIL-PG-010-0\n화면명: 이용내역 조회\n화면경로: 청구관리 > 휴대폰 결제·콘텐츠 > 이용내역\n구현유형: PG\n버전: v1.0\n작성일: 2026-05-06\n작성자: Claude\n---\n\n## 화면 구성\n\n| no. | 섹션 유형 | 섹션 설명 | 섹션 레이아웃 | 오가니즘 ID | 오가니즘명 | 오가니즘 설명 | 서버제어항목 | 노출개수 (최소) | 노출개수 (최대) | 노출 우선순위 | 오류 처리 방식 |\n|-----|----------|----------|-------------|-----------|-----------|-------------|-------------|--------------|--------------|-----------|------------|\n| 0 | static | 화면 제목 영역 | vertical | ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | | | | | |\n| 1 | dynamic | 회선·기간 선택 영역 | vertical | ogn-BIL-line-select | 대표·선택 회선 조회 | 대표 회선과 선택 가능 회선 목록을 표시하고 회선 선택을 제공한다 | 텍스트 내용 | 1 | 1 | 1 | 기본값 표시 |\n| 2 | dynamic | 청구월 선택 영역 | vertical | ogn-BIL-month-select | 청구월 선택 | 조회할 청구월을 선택하는 UI를 제공한다 | 텍스트 내용 | 1 | 1 | 2 | 기본값 표시 |\n| 3 | dynamic | 이용내역 목록 영역 | vertical | ogn-BIL-usage-history | 이용내역 목록 | 휴대폰 결제와 콘텐츠 이용료의 이용일시, 가맹점·제공사, 금액, 청구 반영 상태를 표시한다 | 텍스트 내용, 노출 개수 | 0 | 20 | 3 | 오가니즘 미노출 |\n"}],"organisms":[{"filename":"ogn-BIL-auto-pay-schedule.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-auto-pay-schedule","컴포넌트 명":"자동납부 예정 조회","컴포넌트 설명":"자동납부 등록 여부와 예정 출금일을 표시한다","관련 정책서":"PG-BIL-CHG-001","연관 설계서":"NOVA-BIL-PG-002-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-auto-pay-schedule | 자동납부 예정 조회 | 자동납부 등록 여부와 예정 출금일을 표��한다 | vertical | 자동납부 등록 있음 | 자동납부가 등록된 회선인 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-auto-pay | 자동납부 정보 | list-cell | - | - | - | - | 텍스트 내용 | 출금일, 납부수단 표시 |\n| 2 | content-badge-auto-pay | 자동납부 상태 | content-badge | solid | - | - | - | 텍스트 내용 | 등록/해지 상태 구분 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-auto-pay-schedule\n컴포넌트 명: 자동납부 예정 조회\n컴포넌트 설명: 자동납부 등록 여부와 예정 출금일을 표시한다\n관련 정책서: PG-BIL-CHG-001\n연관 설계서: NOVA-BIL-PG-002-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-auto-pay-schedule | 자동납부 예정 조회 | 자동납부 등록 여부와 예정 출금일을 표��한다 | vertical | 자동납부 등록 있음 | 자동납부가 등록된 회선인 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-auto-pay | 자동납부 정보 | list-cell | - | - | - | - | 텍스트 내용 | 출금일, 납부수단 표시 |\n| 2 | content-badge-auto-pay | 자동납부 상태 | content-badge | solid | - | - | - | 텍스트 내용 | 등록/해지 상태 구분 |\n"},{"filename":"ogn-BIL-change-reason.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-change-reason","컴포넌트 명":"변동 사유 안내","컴포넌트 설명":"전월 대비 변동 사유를 금액 영향 순으로 안내한다","관련 정책서":"PG-BIL-CHG-002","연관 설계서":"NOVA-BIL-PG-005-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-change-reason | 변동 사유 안내 | 전월 대비 변동 사유를 금액 영향 순으로 안내한다 | vertical | 청구 항목 상세 조회 완료 | 전월 대비 변동 사유가 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-reason | 변동 사유 항목 | list-cell | - | - | - | - | 텍스트 내용, 노출 개수, 노출 순서 | [정책:POL-BIL-CHG-002-09] 금액 영향 순 표시 |\n| 2 | content-badge-reason-type | 사유 유형 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | 기본료/사용량/할인/부가서비스/기타 구분 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-change-reason\n컴포넌트 명: 변동 사유 안내\n컴포넌트 설명: 전월 대비 변동 사유를 금액 영향 순으로 안내한다\n관련 정책서: PG-BIL-CHG-002\n연관 설계서: NOVA-BIL-PG-005-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-change-reason | 변동 사유 안내 | 전월 대비 변동 사유를 금액 영향 순으로 안내한다 | vertical | 청구 항목 상세 조회 완료 | 전월 대비 변동 사유가 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-reason | 변동 사유 항목 | list-cell | - | - | - | - | 텍스트 내용, 노출 개수, 노출 순서 | [정책:POL-BIL-CHG-002-09] 금액 영향 순 표시 |\n| 2 | content-badge-reason-type | 사유 유형 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | 기본료/사용량/할인/부가서비스/기타 구분 |\n"},{"filename":"ogn-BIL-charge-display.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-charge-display","컴포넌트 명":"청구 상세 표시","컴포넌트 설명":"총 청구 금액, 이용 기간, 청구월 정보를 종합 표시한다","관련 정책서":"PG-BIL-CHG-001","연관 설계서":"NOVA-BIL-PG-004-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-charge-display | 청구 상세 표시 | 총 청구 금액, 이용 기간, 청구월 정보를 종합 표시한다 | vertical | 청구 확정 상태 | 청구 확정 상태에서 항목 상세가 조회된 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-total-charge | 총 청구 금액 | list-cell | - | - | - | - | 텍스트 내용 | Level.4 (강조) |\n| 2 | list-cell-period | 이용 기간 | list-cell | - | - | - | - | 텍스트 내용 | - |\n| 3 | section-message-inquiry-fail | 조회 실패 안내 | section-message | negative | - | - | - | 노출 여부, 텍스트 내용 | [정책:POL-BIL-CHG-001-10] 조회 실패 시 재조회/예상요금/상담 안내 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-charge-display\n컴포넌트 명: 청구 상세 표시\n컴포넌트 설명: 총 청구 금액, 이용 기간, 청구월 정보를 종합 표시한다\n관련 정책서: PG-BIL-CHG-001\n연관 설계서: NOVA-BIL-PG-004-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-charge-display | 청구 상세 표시 | 총 청구 금액, 이용 기간, 청구월 정보를 종합 표시한다 | vertical | 청구 확정 상태 | 청구 확정 상태에서 항목 상세가 조회된 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-total-charge | 총 청구 금액 | list-cell | - | - | - | - | 텍스트 내용 | Level.4 (강조) |\n| 2 | list-cell-period | 이용 기간 | list-cell | - | - | - | - | 텍스트 내용 | - |\n| 3 | section-message-inquiry-fail | 조회 실패 안내 | section-message | negative | - | - | - | 노출 여부, 텍스트 내용 | [정책:POL-BIL-CHG-001-10] 조회 실패 시 재조회/예상요금/상담 안내 |\n"},{"filename":"ogn-BIL-compare-prev.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-compare-prev","컴포넌트 명":"전월 대비 비교","컴포넌트 설명":"전월 대비 청구 금액 증감 금액과 증감률을 표시한다","관련 정책서":"PG-BIL-CHG-002","연관 설계서":"NOVA-BIL-PG-005-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-compare-prev | 전월 대비 비교 | 전월 대비 청구 금액 증감 금액과 증감률을 표시한다 | vertical | 청구 항목 상세 조회 완료 | 전월 확정 청구 데이터가 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-diff-amount | 증감 금액 | list-cell | - | - | - | - | 텍스트 내용 | [정책:POL-BIL-CHG-002-01] 당월-전월 차액 기준 |\n| 2 | content-badge-diff-rate | 증감률 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | 증가(negative)/감소(positive) 색상 구분 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-compare-prev\n컴포넌트 명: 전월 대비 비교\n컴포넌트 설명: 전월 대비 청구 금액 증감 금액과 증감률을 표시한다\n관련 정책서: PG-BIL-CHG-002\n연관 설계서: NOVA-BIL-PG-005-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-compare-prev | 전월 대비 비교 | 전월 대비 청구 금액 증감 금액과 증감률을 표시한다 | vertical | 청구 항목 상세 조회 완료 | 전월 확정 청구 데이터가 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-diff-amount | 증감 금액 | list-cell | - | - | - | - | 텍스트 내용 | [정책:POL-BIL-CHG-002-01] 당월-전월 차액 기준 |\n| 2 | content-badge-diff-rate | 증감률 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | 증가(negative)/감소(positive) 색상 구분 |\n"},{"filename":"ogn-BIL-counsel-link.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-counsel-link","컴포넌트 명":"상담·운영 확인 연결","컴포넌트 설명":"셀프 처리가 불가능한 경우 상담 또는 운영 확인을 요청할 수 있는 연결 경로를 제공한다","관련 정책서":"PG-BIL-CUS-001","연관 설계서":"NOVA-BIL-PG-003-0, NOVA-BIL-PG-006-0, NOVA-BIL-PG-009-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-counsel-link | 상담·운영 확인 연결 | 셀프 처리가 불가능한 경우 상담 또는 운영 확인을 요청할 수 있는 연결 경로를 제공한다 | vertical | 청구 요약 확인 완료 | 상태가 운영확인필요이거나 셀프 처리 불가 업무가 있는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | button-counsel | 상담 연결 | button | outlined | onClick | navigate | - | - | Level.1 (보조)<br>상담 연결 화면으로 이동 |\n| 2 | text-button-operation | 운영 확인 요청 | text-button | assistive | onClick | navigate | - | - | 운영 확인 요청 화면으로 이동 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-counsel-link\n컴포넌트 명: 상담·운영 확인 연결\n컴포넌트 설명: 셀프 처리가 불가능한 경우 상담 또는 운영 확인을 요청할 수 있는 연결 경로를 제공한다\n관련 정책서: PG-BIL-CUS-001\n연관 설계서: NOVA-BIL-PG-003-0, NOVA-BIL-PG-006-0, NOVA-BIL-PG-009-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-counsel-link | 상담·운영 확인 연결 | 셀프 처리가 불가능한 경우 상담 또는 운영 확인을 요청할 수 있는 연결 경로를 제공한다 | vertical | 청구 요약 확인 완료 | 상태가 운영확인필요이거나 셀프 처리 불가 업무가 있는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | button-counsel | 상담 연결 | button | outlined | onClick | navigate | - | - | Level.1 (보조)<br>상담 연결 화면으로 이동 |\n| 2 | text-button-operation | 운영 확인 요청 | text-button | assistive | onClick | navigate | - | - | 운영 확인 요청 화면으로 이동 |\n"},{"filename":"ogn-BIL-daily-calc.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-daily-calc","컴포넌트 명":"일할 계산 내역 조회","컴포넌트 설명":"가입·변경·해지에 따른 일할 계산 내역을 표시한다","관련 정책서":"PG-BIL-CHG-002","연관 설계서":"NOVA-BIL-PG-005-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-daily-calc | 일할 계산 내역 조회 | 가입·변경·해지에 따른 일할 계산 내역을 표시한다 | vertical | 일할 계산 항목 있음 | 일할 계산이 적용된 항목이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-daily-item | 일할 계산 항목 | list-cell | - | - | - | - | 텍스트 내용, 노출 개수 | 항목명, 적용 기간, 일할 금액 표시 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-daily-calc\n컴포넌트 명: 일할 계산 내역 조회\n컴포넌트 설명: 가입·변경·해지에 따른 일할 계산 내역을 표시한다\n관련 정책서: PG-BIL-CHG-002\n연관 설계서: NOVA-BIL-PG-005-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-daily-calc | 일할 계산 내역 조회 | 가입·변경·해지에 따른 일할 계산 내역을 표시한다 | vertical | 일할 계산 항목 있음 | 일할 계산이 적용된 항목이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-daily-item | 일할 계산 항목 | list-cell | - | - | - | - | 텍스트 내용, 노출 개수 | 항목명, 적용 기간, 일할 금액 표시 |\n"},{"filename":"ogn-BIL-discount-detail.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-discount-detail","컴포넌트 명":"할인·결합 금액 조회","컴포넌트 설명":"적용된 할인, 결합 할인, 약정 할인 등의 상세 금액을 표시한다","관련 정책서":"PG-BIL-CHG-001","연관 설계서":"NOVA-BIL-PG-004-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-discount-detail | 할인·결합 금액 조회 | 적용된 할인, 결합 할인, 약정 할인 등의 상세 금액을 표시한다 | vertical | 할인 항목 있음 | 할인 또는 결합 할인이 적용된 항목이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-discount | 할인 항목 | list-cell | - | - | - | - | 텍스트 내용, 노출 개수 | 할인 유형, 금액 표시 |\n| 2 | section-message-discount-end | 할인 종료 예정 안내 | section-message | cautionary | - | - | - | 노출 여부, 텍스트 내용 | 할인 종료 예정 시 안내 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-discount-detail\n컴포넌트 명: 할인·결합 금액 조회\n컴포넌트 설명: 적용된 할인, 결합 할인, 약정 할인 등의 상세 금액을 표시한다\n관련 정책서: PG-BIL-CHG-001\n연관 설계서: NOVA-BIL-PG-004-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-discount-detail | 할인·결합 금액 조회 | 적용된 할인, 결합 할인, 약정 할인 등의 상세 금액을 표시한다 | vertical | 할인 항목 있음 | 할인 또는 결합 할인이 적용된 항목이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-discount | 할인 항목 | list-cell | - | - | - | - | 텍스트 내용, 노출 개수 | 할인 유형, 금액 표시 |\n| 2 | section-message-discount-end | 할인 종료 예정 안내 | section-message | cautionary | - | - | - | 노출 여부, 텍스트 내용 | 할인 종료 예정 시 안내 |\n"},{"filename":"ogn-BIL-due-date.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-due-date","컴포넌트 명":"납부 기한 조회","컴포넌트 설명":"당월 청구 금액의 납부 기한과 잔여일을 표시한다","관련 정책서":"PG-BIL-CHG-001","연관 설계서":"NOVA-BIL-PG-002-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-due-date | 납부 기한 조회 | 당월 청구 금액의 납부 기��과 잔여���을 표시한다 | vertical | 청구 상태 진입 완료 | 청구 확정 상태이고 납부 기한이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-due-date | 납부 기한 일시 | list-cell | - | - | - | - | 텍스트 내용 | - |\n| 2 | content-badge-remaining | 잔여일 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | D-N 형식 표시 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-due-date\n컴포넌트 명: 납부 기한 조회\n컴포넌트 설명: 당월 청구 금액의 납부 기한과 잔여일을 표시한다\n관련 정책서: PG-BIL-CHG-001\n연관 설계서: NOVA-BIL-PG-002-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-due-date | 납부 기한 조회 | 당월 청구 금액의 납부 기��과 잔여���을 표시한다 | vertical | 청구 상태 진입 완료 | 청구 확정 상태이고 납부 기한이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-due-date | 납부 기한 일시 | list-cell | - | - | - | - | 텍스트 내용 | - |\n| 2 | content-badge-remaining | 잔여일 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | D-N 형식 표시 |\n"},{"filename":"ogn-BIL-family-line.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-family-line","컴포넌트 명":"가족·위임 회선 권한 조회","컴포넌트 설명":"가족 또는 위임 관계��� 있는 회선의 조회·납부 권한 상태를 표시한다","관련 정책서":"PG-BIL-VIEW-001","연관 설계서":"NOVA-BIL-PG-001-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-family-line | 가족·위임 회선 권한 조회 | 가족 또는 위�� 관계에 있�� 회선의 조회·납부 권한 상태를 표시한다 | vertical | 가족·위임 회선 있음 | 로그인 사용자에게 가족 또는 위임 관계 회선이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-family-line | 가족·위임 회선 항목 | list-cell | - | onClick | setState | selectedFamilyLine | 텍스트 내용 | [정책:POL-BIL-VIEW-001-01] 가족·위임 관계 확인 회선만 표시 |\n| 2 | content-badge-permission | 권한 상태 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | 조회 가능/납부 가능/제한 구분 표시 |\n| 3 | section-message-permission-error | 권한 제한 사유 안내 | section-message | cautionary | - | - | - | 텍스트 내용 | [정책:POL-BIL-VIEW-001-08] 권한 검증 실패 시 금액 미노출 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-family-line\n컴포넌트 명: 가족·위임 회선 권한 조회\n컴포넌트 설명: 가족 또는 위임 관계��� 있는 회선의 조회·납부 권한 상태를 표시한다\n관련 정책서: PG-BIL-VIEW-001\n연관 설계서: NOVA-BIL-PG-001-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-family-line | 가족·위임 회선 권한 조회 | 가족 또는 위�� 관계에 있�� 회선의 조회·납부 권한 상태를 표시한다 | vertical | 가족·위임 회선 있음 | 로그인 사용자에게 가족 또는 위임 관계 회선이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-family-line | 가족·위임 회선 항목 | list-cell | - | onClick | setState | selectedFamilyLine | 텍스트 내용 | [정책:POL-BIL-VIEW-001-01] 가족·위임 관계 확인 회선만 표시 |\n| 2 | content-badge-permission | 권한 상태 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | 조회 가능/납부 가능/제한 구분 표시 |\n| 3 | section-message-permission-error | 권한 제한 사유 안내 | section-message | cautionary | - | - | - | 텍스트 내용 | [정책:POL-BIL-VIEW-001-08] 권한 검증 실패 시 금액 미노출 |\n"},{"filename":"ogn-BIL-item-detail.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-item-detail","컴포넌트 명":"청구 항목별 금액 조회","컴포넌트 설명":"기본료, 부가서비스, 단말 할부, 할인, 휴대폰 결제 등 항목별 금액을 표시한다","관련 정책서":"PG-BIL-CHG-001","연관 설계서":"NOVA-BIL-PG-004-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-item-detail | 청구 항목별 금액 조회 | 기본료, 부가서비스, 단말 할부, 할인, 휴대폰 결제 등 항목별 금액을 표시한다 | vertical | 청구 확정 상태 | 선택 청구월의 확정 청구 항목이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-charge-item | 청구 항목 | list-cell | - | onClick | setState | expandedItem | 텍스트 내용, 노출 개수 | [정책:POL-BIL-CHG-001-04] 기본료, 사용료, 부가서비스, 단말·약정, 할인·감면, 세금, 연체료, 휴대폰 결제·콘텐츠 |\n| 2 | accordion-item-detail | 항목 상세 펼치기 | accordion | - | onClick | setState | expandedDetail | - | 항목 클릭 시 세부 내역 펼침 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-item-detail\n컴포넌트 명: 청구 항목별 금액 조회\n컴포넌트 설명: 기본료, 부가서비스, 단말 할부, 할인, 휴대폰 결제 등 항목별 금액을 표시한다\n관련 정책서: PG-BIL-CHG-001\n연관 설계서: NOVA-BIL-PG-004-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-item-detail | 청구 항목별 금액 조회 | 기본료, 부가서비스, 단말 할부, 할인, 휴대폰 결제 등 항목별 금액을 표시한다 | vertical | 청구 확정 상태 | 선택 청구월의 확정 청구 항목이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-charge-item | 청구 항목 | list-cell | - | onClick | setState | expandedItem | 텍스트 내용, 노출 개수 | [정책:POL-BIL-CHG-001-04] 기본료, 사용료, 부가서비스, 단말·약정, 할인·감면, 세금, 연체료, 휴대폰 결제·콘텐츠 |\n| 2 | accordion-item-detail | 항목 상세 펼치기 | accordion | - | onClick | setState | expandedDetail | - | 항목 클릭 시 세부 내역 펼침 |\n"},{"filename":"ogn-BIL-line-select.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-line-select","컴포넌트 명":"대표·선택 회선 조회","컴포넌트 설명":"청구 확인자의 대표 회선과 선택 가능 회선 목록을 표시하고 회선 선택을 제공한다","관련 정책서":"PG-BIL-VIEW-001","연관 설계서":"NOVA-BIL-PG-001-0, NOVA-BIL-PG-010-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-line-select | 대표·선택 회선 조회 | 청구 확인���의 대�� 회선과 선택 가능 회선 목록을 표시하고 회선 선택을 제공한다 | vertical | 항상 | 로그인 사용자가 청구 관리에 진입한 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | section-message-line-info | 대표 회선 안내 | section-message | info | - | - | - | 텍스트 내용 | [정책:POL-BIL-VIEW-001-02] 대표 회선 기본 조회 기준 |\n| 2 | select-line | 회선 선택 | select | single | onChange | setState | selectedLine | 텍스트 내용 | [정책:POL-BIL-VIEW-001-01] 조회 가능 회선: 본인 명의, 대표, 가족·위임 회선 |\n| 3 | button-confirm-line | 회�� 선택 확인 | button | solid | onClick | apiCall | - | - | Level.4 (강조)<br>회선 선택 후 청구 조회 API 호출 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-line-select\n컴포넌트 명: 대표·선택 회선 조회\n컴포넌트 설명: 청구 확인자의 대표 회선과 선택 가능 회선 목록을 표시하고 회선 선택을 제공한다\n관련 정책서: PG-BIL-VIEW-001\n연관 설계서: NOVA-BIL-PG-001-0, NOVA-BIL-PG-010-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-line-select | 대표·선택 회선 조회 | 청구 확인���의 대�� 회선과 선택 가능 회선 목록을 표시하고 회선 선택을 제공한다 | vertical | 항상 | 로그인 사용자가 청구 관리에 진입한 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | section-message-line-info | 대표 회선 안내 | section-message | info | - | - | - | 텍스트 내용 | [정책:POL-BIL-VIEW-001-02] 대표 회선 기본 조회 기준 |\n| 2 | select-line | 회선 선택 | select | single | onChange | setState | selectedLine | 텍스트 내용 | [정책:POL-BIL-VIEW-001-01] 조회 가능 회선: 본인 명의, 대표, 가족·위임 회선 |\n| 3 | button-confirm-line | 회�� 선택 확인 | button | solid | onClick | apiCall | - | - | Level.4 (강조)<br>회선 선택 후 청구 조회 API 호출 |\n"},{"filename":"ogn-BIL-month-select.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-month-select","컴포넌트 명":"청구월 선택","컴포넌트 설명":"조회할 청구월을 선택하는 UI를 제공한다","관련 정책서":"PG-BIL-VIEW-001","연관 설계서":"NOVA-BIL-PG-004-0, NOVA-BIL-PG-010-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-month-select | 청구월 선택 | 조회할 청구월을 선택하는 UI를 제공한다 | vertical | 항상 | 청구 상세 화면 진입 시 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | select-month | 청구월 선택 | select | single | onChange | apiCall | - | 텍스트 내용 | [정책:POL-BIL-VIEW-001-06] 최근 12개월 범위 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-month-select\n컴포넌트 명: 청구월 선택\n컴포넌트 설명: 조회할 청구월을 선택하는 UI를 제공한다\n관련 정책서: PG-BIL-VIEW-001\n연관 설계서: NOVA-BIL-PG-004-0, NOVA-BIL-PG-010-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-month-select | 청구월 선택 | 조회할 청구월을 선택하는 UI를 제공한다 | vertical | 항상 | 청구 상세 화면 진입 시 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | select-month | 청구월 선택 | select | single | onChange | apiCall | - | 텍스트 내용 | [정책:POL-BIL-VIEW-001-06] 최근 12개월 범위 |\n"},{"filename":"ogn-BIL-monthly-charge.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-monthly-charge","컴포넌트 명":"당월 청구 금액 조회","컴포넌트 설명":"선택된 회선의 당월 확정 청구 금액을 ���시한다","관련 정책서":"PG-BIL-CHG-001","연관 설계서":"NOVA-BIL-PG-002-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-monthly-charge | 당월 청구 금액 조회 | 선택된 회선의 당월 확정 청구 금액을 표시한다 | vertical | 청구 상태 진입 완료 | 회선 선택 후 청구 요약 화면 진입 시 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-charge-amount | 당월 청구 금액 | list-cell | - | - | - | - | 텍스트 내용 | Level.4 (강조)<br>[정책:POL-BIL-CHG-001-01] BSS 확정 금액 기준 노출 |\n| 2 | content-badge-charge-status | 청구 상태 뱃지 | content-badge | solid | - | - | - | 텍스트 내용 | 청구확정/미확정/미납 구분 |\n| 3 | text-button-detail | 상세보기 | text-button | primary | onClick | navigate | NOVA-BIL-PG-004-0 | - | 청구 상세 화면으로 이동 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-monthly-charge\n컴포넌트 명: 당월 청구 금액 조회\n컴포넌트 설명: 선택된 회선의 당월 확정 청구 금액을 ���시한다\n관련 정책서: PG-BIL-CHG-001\n연관 설계서: NOVA-BIL-PG-002-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-monthly-charge | 당월 청구 금액 조회 | 선택된 회선의 당월 확정 청구 금액을 표시한다 | vertical | 청구 상태 진입 완료 | 회선 선택 후 청구 요약 화면 진입 시 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-charge-amount | 당월 청구 금액 | list-cell | - | - | - | - | 텍스트 내용 | Level.4 (강조)<br>[정책:POL-BIL-CHG-001-01] BSS 확정 금액 기준 노출 |\n| 2 | content-badge-charge-status | 청구 상태 뱃지 | content-badge | solid | - | - | - | 텍스트 내용 | 청구확정/미확정/미납 구분 |\n| 3 | text-button-detail | 상세보기 | text-button | primary | onClick | navigate | NOVA-BIL-PG-004-0 | - | 청구 상세 화면으로 이동 |\n"},{"filename":"ogn-BIL-notice-msg.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-notice-msg","컴포넌트 명":"안내 문구 생성","컴포넌트 설명":"업무 상태, 처리 결과, 제한 사유에 따른 안내 문구를 표시한다","관련 정책서":"PG-BIL-CUS-001","연관 설계서":"NOVA-BIL-PG-003-0, NOVA-BIL-PG-006-0, NOVA-BIL-PG-009-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-notice-msg | 안내 문구 생성 | 업무 상태, 처리 결과, 제한 사유에 따른 안내 문구를 표시한다 | vertical | 청구 요약 확인 완료 | 안내할 상태 또는 제한 사유가 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | section-message-notice | 안내 메시지 | section-message | info | - | - | - | 텍스트 내용 | [정책:POL-BIL-CUS-001-02] 납부 필요 여부 구분 안내 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-notice-msg\n컴포넌트 명: 안내 문구 생성\n컴포넌트 설명: 업무 상태, 처리 결과, 제한 사유에 따른 안내 문구를 표시한다\n관련 정책서: PG-BIL-CUS-001\n연관 설계서: NOVA-BIL-PG-003-0, NOVA-BIL-PG-006-0, NOVA-BIL-PG-009-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-notice-msg | 안내 문구 생성 | 업무 상태, 처리 결과, 제한 사유에 따른 안내 문구를 표시한다 | vertical | 청구 요약 확인 완료 | 안내할 상태 또는 제한 사유가 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | section-message-notice | 안내 메시지 | section-message | info | - | - | - | 텍스트 내용 | [정책:POL-BIL-CUS-001-02] 납부 필요 여부 구분 안내 |\n"},{"filename":"ogn-BIL-pay-partial.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-pay-partial","컴포넌트 명":"부분·전체 납부 구분","컴포넌�� 설명":"전체 납부 또는 부분 납부를 선택할 수 있는 구분 UI를 제공한다","관��� 정책서":"PG-BIL-PAY-001","연관 설계서":"NOVA-BIL-PG-002-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 ��보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-pay-partial | 부분·전체 납부 구분 | 전체 납부 또는 부분 납부를 선택할 수 있는 구분 UI를 제공한다 | vertical | 납부 대상 있음 AND 부분 납부 가능 | BSS가 부분 납부 가능으로 반환한 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | segmented-control-pay-type | 납부 유형 선택 | segmented-control | solid | onChange | setState | paymentType | - | [정책:POL-BIL-PAY-001-05] BSS 부분 납부 가능 범위 내에서만 허용<br>전체/부분 선택 |\n| 2 | text-field-partial-amount | 부분 납부 금액 입력 | text-field | - | onChange | setState | partialAmount | 노출 여부 | 부분 납부 선택 시 노출 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-pay-partial\n컴포넌트 명: 부분·전체 납부 구분\n컴포넌�� 설명: 전체 납부 또는 부분 납부를 선택할 수 있는 구분 UI를 제공한다\n관��� 정책서: PG-BIL-PAY-001\n연관 설계서: NOVA-BIL-PG-002-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 ��보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-pay-partial | 부분·전체 납부 구분 | 전체 납부 또는 부분 납부를 선택할 수 있는 구분 UI를 제공한다 | vertical | 납부 대상 있음 AND 부분 납부 가능 | BSS가 부분 납부 가능으로 반환한 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | segmented-control-pay-type | 납부 유형 선택 | segmented-control | solid | onChange | setState | paymentType | - | [정책:POL-BIL-PAY-001-05] BSS 부분 납부 가능 범위 내에서만 허용<br>전체/부분 선택 |\n| 2 | text-field-partial-amount | 부분 납부 금액 입력 | text-field | - | onChange | setState | partialAmount | 노출 여부 | 부분 납부 선택 시 노출 |\n"},{"filename":"ogn-BIL-pay-target.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-pay-target","컴포넌트 명":"납�� 대상 조회","컴포넌트 설명":"납부 대상 금액(당월, 미납, 연체료, 선납 가능)을 표시한다","관련 정책서":"PG-BIL-PAY-001","연관 설계서":"NOVA-BIL-PG-002-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-pay-target | 납부 대상 조회 | 납부 대상 금액(당월, 미납, 연체료, 선납 가능)�� 표시한다 | vertical | 납부 대상 있음 | 납부 대상 ��액이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-pay-amount | 납부 대상 금액 | list-cell | - | - | - | - | 텍스트 내용 | Level.3<br>[정책:POL-BIL-PAY-001-01] 당월, 미납, 연체료, 선납 포함 |\n| 2 | section-message-excluded | 제외 항목 안내 | section-message | info | - | - | - | 노출 여부, 텍스트 내용 | [정책:POL-BIL-PAY-001-02] 수납완료/환불처리중/수납대기 금액 제외 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-pay-target\n컴포넌트 명: 납�� 대상 조회\n컴포넌트 설명: 납부 대상 금액(당월, 미납, 연체료, 선납 가능)을 표시한다\n관련 정책서: PG-BIL-PAY-001\n연관 설계서: NOVA-BIL-PG-002-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-pay-target | 납부 대상 조회 | 납부 대상 금액(당월, 미납, 연체료, 선납 가능)�� 표시한다 | vertical | 납부 대상 있음 | 납부 대상 ��액이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-pay-amount | 납부 대상 금액 | list-cell | - | - | - | - | 텍스트 내용 | Level.3<br>[정책:POL-BIL-PAY-001-01] 당월, 미납, 연체료, 선납 포함 |\n| 2 | section-message-excluded | 제외 항목 안내 | section-message | info | - | - | - | 노출 여부, 텍스트 내용 | [정책:POL-BIL-PAY-001-02] 수납완료/환불처리중/수납대기 금액 제외 |\n"},{"filename":"ogn-BIL-payment-history.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-payment-history","컴포넌트 명":"납부 이력 조회","컴포넌트 설명":"최근 납부 이력(일시, 금액, 납부수단, 처리 상태)을 목록으로 표시한다","관련 정책서":"PG-BIL-STAT-001","연관 설계서":"NOVA-BIL-PG-002-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-payment-history | 납부 이력 조회 | 최근 납부 이력(일시, 금���, 납부수단, 처��� 상태)을 목록으로 표시한다 | vertical | 청구 상태 진입 완료 | 납부 이력이 1건 이상 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-payment-item | 납부 이력 항목 | list-cell | - | onClick | navigate | - | 텍스�� 내용, 노출 개수 | 일시, 금액, 납부수단, 상태 표시 |\n| 2 | content-badge-payment-status | ��부 상태 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | 성공/실패/대기 구분 |\n| 3 | text-button-more-history | 납부 이력 더보기 | text-button | primary | onClick | navigate | - | - | 전체 이력 조회 화면으로 이동 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-payment-history\n컴포넌트 명: 납부 이력 조회\n컴포넌트 설명: 최근 납부 이력(일시, 금액, 납부수단, 처리 상태)을 목록으로 표시한다\n관련 정책서: PG-BIL-STAT-001\n연관 설계서: NOVA-BIL-PG-002-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-payment-history | 납부 이력 조회 | 최근 납부 이력(일시, 금���, 납부수단, 처��� 상태)을 목록으로 표시한다 | vertical | 청구 상태 진입 완료 | 납부 이력이 1건 이상 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-payment-item | 납부 이력 항목 | list-cell | - | onClick | navigate | - | 텍스�� 내용, 노출 개수 | 일시, 금액, 납부수단, 상태 표시 |\n| 2 | content-badge-payment-status | ��부 상태 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | 성공/실패/대기 구분 |\n| 3 | text-button-more-history | 납부 이력 더보기 | text-button | primary | onClick | navigate | - | - | 전체 이력 조회 화면으로 이동 |\n"},{"filename":"ogn-BIL-realtime-fee.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-realtime-fee","컴포넌트 명":"실시간 이용요금 조회","컴포넌트 설명":"확정 전 현재까지의 실시간 이용요금을 표시한다","관련 정책서":"PG-BIL-RT-001","연관 설계서":"NOVA-BIL-PG-007-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-realtime-fee | 실시간 이용요금 조회 | 확정 전 현재까지의 실시간 이용요금을 표시한다 | vertical | 항상 | 청구 미확정 상태에서 실시간 요금 조회 시 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-realtime | 실시간 이용 금액 | list-cell | - | - | - | - | 텍스트 내용 | Level.4 (강조)<br>[정책:POL-BIL-RT-001-01] 사용량+요율 기준 산정, 확정액과 구분 |\n| 2 | content-badge-unconfirmed | 미확정 표시 | content-badge | outlined | - | - | - | 텍스트 내용 | [정책:POL-BIL-RT-001-04] 예상/실시간/변동가능/확정전 라벨 |\n| 3 | section-message-realtime-notice | 미확정 유의사항 | section-message | cautionary | - | - | - | 텍스트 내용 | [정책:POL-BIL-CHG-001-07] 확정 전 금액은 예상/실시간으로 구분 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-realtime-fee\n컴포넌트 명: 실시간 이용요금 조회\n컴포넌트 설명: 확정 전 현재까지의 실시간 이용요금을 표시한다\n관련 정책서: PG-BIL-RT-001\n연관 설계서: NOVA-BIL-PG-007-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-realtime-fee | 실시간 이용요금 조회 | 확정 전 현재까지의 실시간 이용요금을 표시한다 | vertical | 항상 | 청구 미확정 상태에서 실시간 요금 조회 시 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-realtime | 실시간 이용 금액 | list-cell | - | - | - | - | 텍스트 내용 | Level.4 (강조)<br>[정책:POL-BIL-RT-001-01] 사용량+요율 기준 산정, 확정액과 구분 |\n| 2 | content-badge-unconfirmed | 미확정 표시 | content-badge | outlined | - | - | - | 텍스트 내용 | [정책:POL-BIL-RT-001-04] 예상/실시간/변동가능/확정전 라벨 |\n| 3 | section-message-realtime-notice | 미확정 유의사항 | section-message | cautionary | - | - | - | 텍스트 내용 | [정책:POL-BIL-CHG-001-07] 확정 전 금액은 예상/실시간으로 구분 |\n"},{"filename":"ogn-BIL-receipt-status.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-receipt-status","컴포넌트 명":"수납 상태 조회","컴포넌트 설명":"최근 납부 건의 수납 반영 상태를 표시한다","관련 정책서":"PG-BIL-STAT-001","연관 설계서":"NOVA-BIL-PG-002-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오���니즘 명 | 오가니즘 설명 | 영역 레이���웃 | 노��� 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-receipt-status | 수납 상태 조회 | 최근 납부 건의 수납 반영 상태를 표시한다 | vertical | 수납 반영 대기 건 있음 | 수납대기 또는 수납완료 상태 건이 존재하는 경우 |\n\n## 컴포넌트 ���세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-receipt | 수납 상태 정보 | list-cell | - | - | - | - | 텍스트 내용 | [정책:POL-BIL-STAT-001-01] 수납완료 판정 기준 |\n| 2 | content-badge-receipt | 수납 상태 뱃지 | content-badge | solid | - | - | - | 텍스트 내�� | 수납대기/수납완료/실패 구��� |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-receipt-status\n컴포넌트 명: 수납 상태 조회\n컴포넌트 설명: 최근 납부 건의 수납 반영 상태를 표시한다\n관련 정책서: PG-BIL-STAT-001\n연관 설계서: NOVA-BIL-PG-002-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오���니즘 명 | 오가니즘 설명 | 영역 레이���웃 | 노��� 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-receipt-status | 수납 상태 조회 | 최근 납부 건의 수납 반영 상태를 표시한다 | vertical | 수납 반영 대기 건 있음 | 수납대기 또는 수납완료 상태 건이 존재하는 경우 |\n\n## 컴포넌트 ���세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-receipt | 수납 상태 정보 | list-cell | - | - | - | - | 텍스트 내용 | [정책:POL-BIL-STAT-001-01] 수납완료 판정 기준 |\n| 2 | content-badge-receipt | 수납 상태 뱃지 | content-badge | solid | - | - | - | 텍스트 내�� | 수납대기/수납완료/실패 구��� |\n"},{"filename":"ogn-BIL-receipt-time.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-receipt-time","컴포넌트 명":"수납 반영 시점 조회","컴포���트 설명":"수납 반영 예상 시점과 현재 반영 상태를 안내한다","관�� 정책서":"PG-BIL-STAT-001","연관 설계서":"NOVA-BIL-PG-002-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니�� 설명 | 영역 레이아웃 | 노��� 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-receipt-time | 수��� 반영 시점 조회 | 수납 반영 예상 시점과 현재 반영 상태를 안���한다 | vertical | 수납 반��� 대기 건 있음 | 수납대기 상태 건이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | section-message-receipt-time | 수납 반영 예상 안내 | section-message | info | - | - | - | 텍스트 내용 | 반영 예상 시점 안내 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-receipt-time\n컴포넌트 명: 수납 반영 시점 조회\n컴포���트 설명: 수납 반영 예상 시점과 현재 반영 상태를 안내한다\n관�� 정책서: PG-BIL-STAT-001\n연관 설계서: NOVA-BIL-PG-002-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니�� 설명 | 영역 레이아웃 | 노��� 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-receipt-time | 수��� 반영 시점 조회 | 수납 반영 예상 시점과 현재 반영 상태를 안���한다 | vertical | 수납 반��� 대기 건 있음 | 수납대기 상태 건이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | section-message-receipt-time | 수납 반영 예상 안내 | section-message | info | - | - | - | 텍스트 내용 | 반영 예상 시점 안내 |\n"},{"filename":"ogn-BIL-remain-fee.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-remain-fee","컴포넌트 명":"잔여 이용요금 조회","컴포넌트 설명":"요금제 기준 잔여 사용 가능 이용요금을 표시한다","관련 정책서":"PG-BIL-RT-001","연관 설계서":"NOVA-BIL-PG-007-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-remain-fee | 잔여 이용요금 조회 | 요금제 기준 잔여 사용 가능 이용요금을 표시한다 | vertical | 항상 | 잔여 이용요금 정보가 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-remain | 잔여 이용요금 | list-cell | - | - | - | - | 텍스트 내용 | 잔여 금액, 사용량 대비 비율 표시 |\n| 2 | progress-indicator-usage | 사용량 그래프 | progress-indicator | - | - | - | - | - | 현재 사용량 대비 요금제 한도 비율 표시 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-remain-fee\n컴포넌트 명: 잔여 이용요금 조회\n컴포넌트 설명: 요금제 기준 잔여 사용 가능 이용요금을 표시한다\n관련 정책서: PG-BIL-RT-001\n연관 설계서: NOVA-BIL-PG-007-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-remain-fee | 잔여 이용요금 조회 | 요금제 기준 잔여 사용 가능 이용요금을 표시한다 | vertical | 항상 | 잔여 이용요금 정보가 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-remain | 잔여 이용요금 | list-cell | - | - | - | - | 텍스트 내용 | 잔여 금액, 사용량 대비 비율 표시 |\n| 2 | progress-indicator-usage | 사용량 그래프 | progress-indicator | - | - | - | - | - | 현재 사용량 대비 요금제 한도 비율 표시 |\n"},{"filename":"ogn-BIL-self-service.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-self-service","컴포넌트 명":"셀프 처리 가능 업무 추천","컴포넌트 설명":"청구·납부 상태에 따라 셀프로 처리 가능한 업무(납부, 선결제, 한도 변경 등)를 추천한다","관련 정책서":"PG-BIL-CUS-001","연관 설계서":"NOVA-BIL-PG-003-0, NOVA-BIL-PG-006-0, NOVA-BIL-PG-009-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-self-service | 셀프 처리 가능 업무 추천 | 청구·납부 상태에 따라 셀프로 처리 가능한 업무를 추천한다 | vertical | 청구 요약 확인 완료 | 상태별 후속 경로가 1건 이상 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-action-item | 추천 업무 항목 | list-cell | - | onClick | navigate | - | 텍스트 내용, 노출 개수, 노출 순서 | [정책:POL-BIL-CUS-001-01] 상태별 다음 행동 매핑 |\n| 2 | content-badge-action-status | 업무 상태 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | 가능/제한/예정 구분 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-self-service\n컴포넌트 명: 셀프 처리 가능 업무 추천\n컴포넌트 설명: 청구·납부 상태에 따라 셀프로 처리 가능한 업무(납부, 선결제, 한도 변경 등)를 추천한다\n관련 정책서: PG-BIL-CUS-001\n연관 설계서: NOVA-BIL-PG-003-0, NOVA-BIL-PG-006-0, NOVA-BIL-PG-009-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-self-service | 셀프 처리 가능 업무 추천 | 청구·납부 상태에 따라 셀프로 처리 가능한 업무를 추천한다 | vertical | 청구 요약 확인 완료 | 상태별 후속 경로가 1건 이상 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-action-item | 추천 업무 항목 | list-cell | - | onClick | navigate | - | 텍스트 내용, 노출 개수, 노출 순서 | [정책:POL-BIL-CUS-001-01] 상태별 다음 행동 매핑 |\n| 2 | content-badge-action-status | 업무 상태 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | 가능/제한/예정 구분 |\n"},{"filename":"ogn-BIL-unconfirm-notice.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-unconfirm-notice","컴포넌트 명":"미확정 금액 안내","컴포넌트 설명":"예상 청구 금액과 변동 가능성을 안내한다","관련 정책서":"PG-BIL-RT-001","연관 설계서":"NOVA-BIL-PG-008-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-unconfirm-notice | 미확정 금액 안내 | 예상 청구 금액과 변동 가능성을 안내한다 | vertical | 실시간 이용요금 조회 완료 | 예상 청구 금액 산출이 완료된 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-estimated | 예상 청구 금액 | list-cell | - | - | - | - | 텍스트 내용 | Level.3 |\n| 2 | section-message-estimate-notice | 예상 금액 유의사항 | section-message | info | - | - | - | 텍스트 내용 | [정책:POL-BIL-RT-001-04] 예상/실시간/변동가능/확정전 라벨<br>[정책:POL-BIL-RT-001-10] 확정 후 예상요금 표시 중단 |\n| 3 | list-cell-change-factors | 변동 요인 목록 | list-cell | - | - | - | - | 텍스트 내용, 노출 개수 | 로밍, 할인 종료, 부가서비스 등 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-unconfirm-notice\n컴포넌트 명: 미확정 금액 안내\n컴포넌트 설명: 예상 청구 금액과 변동 가능성을 안내한다\n관련 정책서: PG-BIL-RT-001\n연관 설계서: NOVA-BIL-PG-008-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-unconfirm-notice | 미확정 금액 안내 | 예상 청구 금액과 변동 가능성을 안내한다 | vertical | 실시간 이용요금 조회 완료 | 예상 청구 금액 산출이 완료된 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-estimated | 예상 청구 금액 | list-cell | - | - | - | - | 텍스트 내용 | Level.3 |\n| 2 | section-message-estimate-notice | 예상 금액 유의사항 | section-message | info | - | - | - | 텍스트 내용 | [정책:POL-BIL-RT-001-04] 예상/실시간/변동가능/확정전 라벨<br>[정책:POL-BIL-RT-001-10] 확정 후 예상요금 표시 중단 |\n| 3 | list-cell-change-factors | 변동 요인 목록 | list-cell | - | - | - | - | 텍스트 내용, 노출 개수 | 로밍, 할인 종료, 부가서비스 등 |\n"},{"filename":"ogn-BIL-unpaid-clear.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-unpaid-clear","컴포넌트 ��":"미납 해소 여부 확인","컴포넌트 설명":"납부 후 미납 해소 여부와 정지 해제 가능 ���부를 표시한다","관련 정책서":"PG-BIL-STAT-001","연관 설계서":"NOVA-BIL-PG-002-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정��\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레���아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-unpaid-clear | 미납 해소 여부 확인 | 납부 후 미납 해소 ���부와 정지 해제 가능 여부를 표시한다 | vertical | 수납완료 건 있음 AND 이전 미납 상태 | 수납 완료 후 미납 해소 확인이 필요한 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-clear-status | 미납 해소 상태 | list-cell | - | - | - | - | 텍스트 내용 | [정책:POL-BIL-STAT-001-04] 잔액=0 AND 수납완료 시 미납 해소 |\n| 2 | section-message-clear-result | 해소 결과 안내 | section-message | positive | - | - | - | 노출 ��부, 텍스��� 내용 | 미납 해소 완료 시 노출 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-unpaid-clear\n컴포넌트 ��: 미납 해소 여부 확인\n컴포넌트 설명: 납부 후 미납 해소 여부와 정지 해제 가능 ���부를 표시한다\n관련 정책서: PG-BIL-STAT-001\n연관 설계서: NOVA-BIL-PG-002-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정��\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레���아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-unpaid-clear | 미납 해소 여부 확인 | 납부 후 미납 해소 ���부와 정지 해제 가능 여부를 표시한다 | vertical | 수납완료 건 있음 AND 이전 미납 상태 | 수납 완료 후 미납 해소 확인이 필요한 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-clear-status | 미납 해소 상태 | list-cell | - | - | - | - | 텍스트 내용 | [정책:POL-BIL-STAT-001-04] 잔액=0 AND 수납완료 시 미납 해소 |\n| 2 | section-message-clear-result | 해소 결과 안내 | section-message | positive | - | - | - | 노출 ��부, 텍스��� 내용 | 미납 해소 완료 시 노출 |\n"},{"filename":"ogn-BIL-unpaid-status.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-unpaid-status","컴포넌트 명":"미납·완납 상태 조회","컴포넌트 설명":"미납 여부, 미납 금액, 완납 상태를 표시한다","관련 정책서":"PG-BIL-CHG-001","연관 설계서":"NOVA-BIL-PG-002-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-unpaid-status | 미납·완납 상태 조회 | 미납 여부, 미납 금액, 완납 상태를 표시한다 | vertical | 청구 상태 진입 완료 | 청구 확정 상태에서 미납 또는 완납 정보가 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-unpaid | 미납·완납 상태 | list-cell | - | - | - | - | - | [서버���어] 텍스트 내용<br>미납 금액, 완납 여부 표시 |\n| 2 | content-badge-unpaid | 미납·완납 뱃지 | content-badge | solid | - | - | - | 텍스트 내용 | 미납(negative)/완납(positive) 구분 |\n| 3 | section-message-unpaid-warning | 미납 경고 안내 | section-message | negative | - | - | - | 노출 여부, 텍스트 내용 | 미납 시 정지 위험 안내 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-unpaid-status\n컴포넌트 명: 미납·완납 상태 조회\n컴포넌트 설명: 미납 여부, 미납 금액, 완납 상태를 표시한다\n관련 정책서: PG-BIL-CHG-001\n연관 설계서: NOVA-BIL-PG-002-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-unpaid-status | 미납·완납 상태 조회 | 미납 여부, 미납 금액, 완납 상태를 표시한다 | vertical | 청구 상태 진입 완료 | 청구 확정 상태에서 미납 또는 완납 정보가 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-unpaid | 미납·완납 상태 | list-cell | - | - | - | - | - | [서버���어] 텍스트 내용<br>미납 금액, 완납 여부 표시 |\n| 2 | content-badge-unpaid | 미납·완납 뱃지 | content-badge | solid | - | - | - | 텍스트 내용 | 미납(negative)/완납(positive) 구분 |\n| 3 | section-message-unpaid-warning | 미납 경고 안내 | section-message | negative | - | - | - | 노출 여부, 텍스트 내용 | 미납 시 정지 위험 안내 |\n"},{"filename":"ogn-BIL-usage-history.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-BIL-usage-history","컴포넌트 명":"이용내역 목록","컴포넌트 설명":"휴대폰 결제와 콘텐츠 이용료의 이용일시, 가맹점·제공사, 금액, 청구 반영 상태를 표시한다","관련 정책서":"PG-BIL-CHG-001","연관 설계서":"NOVA-BIL-PG-010-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-usage-history | 이용내역 목록 | 휴대폰 결제와 콘텐츠 이용료의 이용일시, 가맹점·제공사, 금액, 청구 반영 상태를 표시한다 | vertical | 이용내역 있음 | 선택 기간 내 휴대폰 결제 또는 콘텐츠 이용료 내역이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-usage-item | 이용내역 항목 | list-cell | - | onClick | setState | expandedUsage | 텍스트 내용, 노출 개수 | 이용일시, 가맹점·제공사, 금액, 반영 상태 표시 |\n| 2 | content-badge-usage-status | 반영 상태 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | 반영완료/미반영/취소 구분 |\n| 3 | text-button-more-usage | 이용내�� 더보기 | text-button | primary | onClick | apiCall | - | - | 추가 20건씩 로드 |\n| 4 | fallback-view-no-usage | 이용내역 없음 | fallback-view | mobile | - | - | - | - | 조회 결과 없을 시 빈 화면 안내 |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-BIL-usage-history\n컴포넌트 명: 이용내역 목록\n컴포넌트 설명: 휴대폰 결제와 콘텐츠 이용료의 이용일시, 가맹점·제공사, 금액, 청구 반영 상태를 표시한다\n관련 정책서: PG-BIL-CHG-001\n연관 설계서: NOVA-BIL-PG-010-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-BIL-usage-history | 이용내역 목록 | 휴대폰 결제와 콘텐츠 이용료의 이용일시, 가맹점·제공사, 금액, 청구 반영 상태를 표시한다 | vertical | 이용내역 있음 | 선택 기간 내 휴대폰 결제 또는 콘텐츠 이용료 내역이 존재하는 경우 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | list-cell-usage-item | 이용내역 항목 | list-cell | - | onClick | setState | expandedUsage | 텍스트 내용, 노출 개수 | 이용일시, 가맹점·제공사, 금액, 반영 상태 표시 |\n| 2 | content-badge-usage-status | 반영 상태 뱃지 | content-badge | outlined | - | - | - | 텍스트 내용 | 반영완료/미반영/취소 구분 |\n| 3 | text-button-more-usage | 이용내�� 더보기 | text-button | primary | onClick | apiCall | - | - | 추가 20건씩 로드 |\n| 4 | fallback-view-no-usage | 이용내역 없음 | fallback-view | mobile | - | - | - | - | 조회 결과 없을 시 빈 화면 안내 |\n"},{"filename":"ogn-section-header.md","meta":{"모듈 ID":"BIL","컴포넌트 ID":"ogn-section-header","컴포넌트 명":"화면 제목","컴포넌트 설명":"PG 화면의 시작을 알리는 구조적 제목 영역","관련 정책서":"\"-\"","연관 설계서":"NOVA-BIL-PG-001-0, NOVA-BIL-PG-002-0, NOVA-BIL-PG-003-0, NOVA-BIL-PG-004-0, NOVA-BIL-PG-005-0, NOVA-BIL-PG-006-0, NOVA-BIL-PG-007-0, NOVA-BIL-PG-008-0, NOVA-BIL-PG-009-0, NOVA-BIL-PG-010-0","배포일":"2026-05-06","배포자":"Claude","현재 버전":"v1.0"},"body":"\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | vertical | 항상 | 모든 PG 화면에서 첫 번째 영역으로 노출 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | section-header-title | 화면 제목 | section-header | mobile | - | - | - | 텍스트 내용 | - |\n","raw":"---\n모듈 ID: BIL\n컴포넌트 ID: ogn-section-header\n컴포넌트 명: 화면 제목\n컴포넌트 설명: PG 화면의 시작을 알리는 구조적 제목 영역\n관련 정책서: \"-\"\n연관 설계서: NOVA-BIL-PG-001-0, NOVA-BIL-PG-002-0, NOVA-BIL-PG-003-0, NOVA-BIL-PG-004-0, NOVA-BIL-PG-005-0, NOVA-BIL-PG-006-0, NOVA-BIL-PG-007-0, NOVA-BIL-PG-008-0, NOVA-BIL-PG-009-0, NOVA-BIL-PG-010-0\n배포일: 2026-05-06\n배포자: Claude\n현재 버전: v1.0\n---\n\n## 오가니즘 정보\n\n| 오가니즘 ID | 오가니즘 명 | 오가니즘 설명 | 영역 레이아웃 | 노출 조건 | 노출 케이스 |\n|------------|-----------|-------------|-------------|----------|-----------|\n| ogn-section-header | 화면 제목 | PG 화면의 시작을 알리는 구조적 제목 영역 | vertical | 항상 | 모든 PG 화면에서 첫 번째 영역으로 노출 |\n\n## 컴포넌트 상세\n\n| no. | 컴포넌트 ID | 컴포넌트 명 | Montage 컴포넌트 | variant | 이벤트 | 액션 | 액션 파라미터 | 서버 제어 항목 | 비고 |\n|-----|------------|-----------|----------------|---------|--------|------|-------------|-----------|------|\n| 1 | section-header-title | 화면 제목 | section-header | mobile | - | - | - | 텍스트 내용 | - |\n"}]}};

// ── State ──
let DATA = null;
let tabs = [];           // pinned tabs [{ id, mod, type, idx, item }]
let activeTabId = null;  // currently active pinned tab ID
let isDevServer = false;

// ── Split pane state ──
let splitMode = false;
let panes = [
  { id: 0, tabId: null, previewItem: null, showRaw: false, editing: false }
];
let activePaneId = 0;

// ── Tab helpers ──
function getCurrentItem(paneId) {
  const pid = (paneId !== undefined) ? paneId : activePaneId;
  const pane = panes.find(p => p.id === pid);
  if (!pane) return null;
  if (pane.previewItem) return pane.previewItem;
  if (pane.tabId) return tabs.find(t => t.id === pane.tabId) || null;
  return null;
}
// ── Per-screen organism state ──
// Each screen tab/preview stores its own organism pane state
// Map: screenTabId → { tabId, previewItem, showRaw, editing }
let screenOrganismState = {};

function saveOrganismState() {
  const screenId = getActiveScreenId();
  if (!screenId) return;
  const ognPane = panes.find(p => p.id === 1);
  if (ognPane) {
    screenOrganismState[screenId] = {
      tabId: ognPane.tabId,
      previewItem: ognPane.previewItem,
      showRaw: ognPane.showRaw,
      editing: ognPane.editing
    };
  } else {
    screenOrganismState[screenId] = null;
  }
}

function restoreOrganismState() {
  const screenId = getActiveScreenId();
  const saved = screenId ? screenOrganismState[screenId] : null;
  if (saved && (saved.tabId || saved.previewItem)) {
    ensureSplitOpen();
    const ognPane = panes.find(p => p.id === 1);
    if (ognPane) {
      ognPane.tabId = saved.tabId;
      ognPane.previewItem = saved.previewItem;
      ognPane.showRaw = saved.showRaw;
      ognPane.editing = saved.editing;
    }
    const cur = getCurrentItem(1);
    if (cur) {
      renderRightForPane(cur.mod, cur.type, cur.item, 1);
      centerItems.organism = { mod: cur.mod, type: cur.type, item: cur.item };
    }
  } else {
    // No organism for this screen — close split if open
    if (splitMode) closeSplit();
  }
  rebuildCenterPanel();
}

function getActiveScreenId() {
  const screenPane = panes.find(p => p.id === 0);
  if (!screenPane) return null;
  if (screenPane.previewItem) return screenPane.previewItem.id;
  if (screenPane.tabId) return screenPane.tabId;
  return null;
}

function getTabId(mod, type, idx) {
  return mod + "-" + type + "-" + idx;
}

// ── Linkify organism IDs in rendered markdown tables ──
// ── Open organism in split pane 1 ──
async function openOrganism(mod, idx) {
  const id = getTabId(mod, 'organism', idx);
  if (tabs.find(t => t.id === id)) {
    switchTab(id);
    return;
  }
  const el = document.querySelector('.tree-item[data-mod="' + mod + '"][data-type="organism"][data-idx="' + idx + '"]');
  if (el) pinItem(mod, 'organism', idx, el);
}

function linkifyOrganismIds(container) {
  // Build a lookup: organism ID → { mod, idx }
  const ognMap = {};
  for (const [mod, d] of Object.entries(DATA)) {
    if (!d.organisms) continue;
    d.organisms.forEach((item, idx) => {
      const oid = item.meta['\ucef4\ud3ec\ub10c\ud2b8 ID'] || item.filename.replace('.md','');
      ognMap[oid] = { mod, idx };
    });
  }
  if (Object.keys(ognMap).length === 0) return;

  container.querySelectorAll('td').forEach(td => {
    const text = td.textContent.trim();
    if (ognMap[text]) {
      const info = ognMap[text];
      td.classList.add('ogn-link');
      td.style.cursor = 'pointer';
      td.addEventListener('click', () => {
        openOrganism(info.mod, info.idx);
      });
    }
  });
}

// ── Frontmatter parser (client-side, mirrors server) ──
function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return { meta: {}, body: raw };
  const meta = {};
  for (const line of m[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    if (key) meta[key] = val;
  }
  const body = raw.slice(m[0].length).replace(/^\r?\n/, '');
  return { meta, body };
}

// ── Init ──
document.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('search-input').addEventListener('input', onSearch);

  // Panel fold button
  const leftPanel = document.getElementById('left-panel');
  const foldLeftBtn = document.getElementById('fold-left-btn');
  foldLeftBtn.addEventListener('click', () => {
    leftPanel.classList.toggle('collapsed');
    foldLeftBtn.classList.toggle('rotated');
  });
  try {
    const res = await fetch('/api/tree');
    if (res.ok) {
      DATA = await res.json();
      isDevServer = true;
      connectSSE();
    } else {
      DATA = EMBEDDED_DATA;
    }
  } catch {
    DATA = EMBEDDED_DATA;
  }
  buildTree();
  renderSplitContainer();
});

// ── SSE ──
function connectSSE() {
  if (!isDevServer) return;
  const es = new EventSource('/api/watch');
  es.onmessage = async (e) => {
    try {
      const evt = JSON.parse(e.data);
      if (evt.type === 'reload' && getCurrentItem()) {
        // Refresh tree data
        try {
          const res = await fetch('/api/tree');
          if (res.ok) { DATA = await res.json(); buildTree(); }
        } catch {}
        // Re-fetch current file if it matches
        const anyEditing = panes.some(p => p.editing);
        if (!anyEditing) {
          await reloadCurrentItem();
        }
      }
    } catch {}
  };
  es.onerror = () => {
    setTimeout(connectSSE, 3000);
    es.close();
  };
}

// ── Toast ──
function showToast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show ' + type;
  setTimeout(() => { t.className = 'toast'; }, 2500);
}

// ── Build Tree ──
function buildTree() {
  const wrap = document.getElementById('tree-wrap');
  wrap.innerHTML = '';
  for (const [mod, d] of Object.entries(DATA)) {
    const modEl = document.createElement('div');
    modEl.className = 'tree-module';

    const header = document.createElement('div');
    header.className = 'tree-module-header';
    header.innerHTML = '<span class="mod-name">' + mod + '</span>' +
      '<span class="chevron open">\u25BE</span>';

    const body = document.createElement('div');
    body.className = 'tree-group';

    header.addEventListener('click', () => {
      body.classList.toggle('collapsed');
      header.querySelector('.chevron').classList.toggle('open');
    });

    if (d.screens && d.screens.length > 0) {
      body.appendChild(buildGroup(mod, 'screen', 'Screen', d.screens));
    }
    if (d.organisms && d.organisms.length > 0) {
      body.appendChild(buildGroup(mod, 'organism', 'organism', d.organisms));
    }

    modEl.appendChild(header);
    modEl.appendChild(body);
    wrap.appendChild(modEl);
  }

  // Restore active/open selection for tabs
  updateTreeHighlight();
}

function buildGroup(mod, type, label, items) {
  const frag = document.createDocumentFragment();
  const gh = document.createElement('div');
  gh.className = 'tree-group-header';
  gh.innerHTML = '<span class="grp-name">' + label + '</span>' +
    '<span class="g-count">' + items.length + '</span>' +
    '<span class="chevron open">\u25BE</span>';

  const itemsEl = document.createElement('div');
  itemsEl.className = 'tree-items';

  items.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = 'tree-item';
    el.dataset.mod = mod;
    el.dataset.type = type;
    el.dataset.idx = idx;

    const id = type === 'screen'
      ? (item.meta['\ud654\uba74 ID'] || item.filename.replace('.md',''))
      : (item.meta['\ucef4\ud3ec\ub10c\ud2b8 ID'] || item.filename.replace('.md',''));
    const name = type === 'screen'
      ? (item.meta['\ud654\uba74\uba85'] || '')
      : (item.meta['\ucef4\ud3ec\ub10c\ud2b8 \uba85'] || '');
    const ver = item.meta['\ubc84\uc804'] || item.meta['\ud604\uc7ac \ubc84\uc804'] || '';
    const verHtml = ver ? '<span class="item-ver">v' + escHtml(ver.replace(/^v/,'')) + '</span>' : '';
    el.innerHTML = name
      ? '<div class="item-top"><span class="item-name">' + escHtml(name) + '</span>' + verHtml + '</div><div class="item-id">' + escHtml(id) + '</div>'
      : '<div class="item-top"><span class="item-name">' + escHtml(id) + '</span>' + verHtml + '</div>';
    el.addEventListener('click', () => previewItemFromTree(mod, type, idx, el));
    el.addEventListener('dblclick', () => pinItem(mod, type, idx, el));
    itemsEl.appendChild(el);
  });

  gh.addEventListener('click', () => {
    itemsEl.classList.toggle('collapsed');
    gh.querySelector('.chevron').classList.toggle('open');
  });

  frag.appendChild(gh);
  frag.appendChild(itemsEl);
  return frag;
}

// ── Fetch item data (shared by preview + pin) ──
async function fetchItemData(mod, type, item) {
  if (isDevServer) {
    try {
      const res = await fetch('/api/file/' + encodeURIComponent(mod) + '/' + encodeURIComponent(type) + '/' + encodeURIComponent(item.filename));
      if (res.ok) {
        const raw = await res.text();
        const { meta, body } = parseFrontmatter(raw);
        item.raw = raw;
        item.meta = meta;
        item.body = body;
      }
    } catch {}
  }
}

// ── Preview item (single click — no tab created) ──
async function previewItemFromTree(mod, type, idx, el) {
  const id = getTabId(mod, type, idx);

  // If already pinned as a tab, just switch to it
  if (tabs.find(t => t.id === id)) {
    switchTab(id);
    return;
  }

  const list = DATA[mod][type === 'screen' ? 'screens' : 'organisms'];
  const item = list[idx];

  // Route by type: screen → pane 0, organism → pane 1 (auto-split)
  const targetPaneId = (type === 'organism') ? 1 : 0;

  // Screen switch: save current organism state, then restore for new screen
  if (type === 'screen') saveOrganismState();
  if (type === 'organism') ensureSplitOpen();

  const pane = panes.find(p => p.id === targetPaneId);
  if (pane) {
    pane.editing = false;
    pane.showRaw = false;
  }

  await fetchItemData(mod, type, item);

  if (pane) {
    pane.previewItem = { id, mod, type, idx, item };
    pane.tabId = null;
  }
  activePaneId = targetPaneId;
  renderTabBar();
  updateTreeHighlight();
  renderCenter(mod, type, item);
  renderRightForPane(mod, type, item, targetPaneId);

  // After screen is set, restore its organism state
  if (type === 'screen') restoreOrganismState();
  // After organism is set, save to current screen's state
  if (type === 'organism') saveOrganismState();
}

// ── Pin item (double click — add to tab bar) ──
async function pinItem(mod, type, idx, el) {
  const id = getTabId(mod, type, idx);

  // Already pinned → just switch
  if (tabs.find(t => t.id === id)) {
    switchTab(id);
    return;
  }

  const list = DATA[mod][type === 'screen' ? 'screens' : 'organisms'];
  const item = list[idx];

  // Route by type: organism → pane 1 (auto-split)
  const targetPaneId = (type === 'organism') ? 1 : 0;
  if (type === 'organism') ensureSplitOpen();

  const pane = panes.find(p => p.id === targetPaneId);
  if (pane) {
    pane.editing = false;
    pane.showRaw = false;
    pane.previewItem = null;
  }

  await fetchItemData(mod, type, item);

  tabs.push({ id, mod, type, idx, item });
  switchTabToPane(id, targetPaneId);
}

// ── Tab bar rendering ──
function renderTabBar() {
  const bar = document.getElementById('tab-bar');
  bar.innerHTML = '';
  tabs.filter(t => t.type === 'screen').forEach(t => {
    const tab = document.createElement('div');
    const isActive = t.id === activeTabId;
    tab.className = 'tab' + (isActive ? ' active' : '');
    const name = t.type === 'screen'
      ? (t.item.meta['\ud654\uba74\uba85'] || t.item.meta['\ud654\uba74 ID'] || t.item.filename.replace('.md',''))
      : (t.item.meta['\ucef4\ud3ec\ub10c\ud2b8 \uba85'] || t.item.meta['\ucef4\ud3ec\ub10c\ud2b8 ID'] || t.item.filename.replace('.md',''));
    const label = document.createElement('span');
    label.textContent = name;
    label.addEventListener('click', () => switchTab(t.id));

    const close = document.createElement('button');
    close.className = 'tab-close';
    close.innerHTML = '\u00d7';
    close.addEventListener('click', (e) => { e.stopPropagation(); closeTab(t.id); });

    tab.appendChild(label);
    tab.appendChild(close);
    bar.appendChild(tab);
  });
}

// ── Switch active tab ──
function switchTab(id) {
  const tab = tabs.find(t => t.id === id);
  if (!tab) return;
  const targetPaneId = (tab.type === 'organism') ? 1 : 0;
  if (tab.type === 'organism') ensureSplitOpen();
  switchTabToPane(id, targetPaneId);
}

function switchTabToPane(id, targetPaneId) {
  // Save organism state before switching screens
  if (targetPaneId === 0) saveOrganismState();

  const pane = panes.find(p => p.id === targetPaneId);
  if (pane) {
    pane.previewItem = null;
    pane.tabId = id;
    pane.editing = false;
    pane.showRaw = false;
  }
  activePaneId = targetPaneId;
  activeTabId = id;
  const cur = getCurrentItem(targetPaneId);
  if (!cur) return;
  renderTabBar();
  updateTreeHighlight();
  renderCenter(cur.mod, cur.type, cur.item);
  renderRightForPane(cur.mod, cur.type, cur.item, targetPaneId);

  // After screen is set, restore its organism state
  if (targetPaneId === 0) restoreOrganismState();
  // After organism is set, save to current screen's state
  if (targetPaneId === 1) saveOrganismState();
}

// ── Close tab ──
function closeTab(id) {
  const closedTab = tabs.find(t => t.id === id);
  const idx = tabs.findIndex(t => t.id === id);
  if (idx === -1) return;
  const closedType = closedTab ? closedTab.type : null;

  // Clean up saved organism state for this screen
  if (closedType === 'screen') delete screenOrganismState[id];

  tabs.splice(idx, 1);

  // Clear this tab from its pane
  const targetPaneId = (closedType === 'organism') ? 1 : 0;
  const pane = panes.find(p => p.id === targetPaneId);
  if (pane && pane.tabId === id) {
    pane.tabId = null;
    pane.previewItem = null;
    pane.editing = false;
    pane.showRaw = false;
    // Clear that pane's body
    const paneEl = getPaneEl(targetPaneId);
    if (paneEl) {
      paneEl.querySelector('.right-title').textContent = '';
      paneEl.querySelector('.right-body').innerHTML = '';
    }
  }

  // If closing an organism tab and no more organism content, close split
  if (closedType === 'organism' && splitMode) {
    const hasOrganism = tabs.some(t => t.type === 'organism') ||
      (pane && pane.previewItem && pane.previewItem.type === 'organism');
    if (!hasOrganism) closeSplit();
  }

  // If the active tab was closed, select next same-type tab
  if (activeTabId === id) {
    const sameTypeTabs = tabs.filter(t => t.type === closedType);
    if (sameTypeTabs.length > 0) {
      switchTabToPane(sameTypeTabs[sameTypeTabs.length - 1].id, targetPaneId);
    } else {
      activeTabId = null;
      // Fall back to screen pane's tab
      const screenPane = panes.find(p => p.id === 0);
      if (screenPane && screenPane.tabId) activeTabId = screenPane.tabId;
    }
  }

  renderTabBar();
  updateTreeHighlight();

  // Check if any pane has content at all
  const anyContent = panes.some(p => getCurrentItem(p.id));
  if (!anyContent) {
    document.getElementById('right-panel').classList.remove('open');
    document.getElementById('center-panel').style.flex = '';
    document.getElementById('right-panel').style.flex = '';
    document.getElementById('empty-state').style.display = '';
    document.getElementById('center-content').style.display = 'none';
    document.getElementById('center-content').innerHTML = '';
    document.getElementById('center-tab-bar').style.display = 'none';
    centerItems = { screen: null, organism: null };
  }
}

// ── Update tree sidebar highlight ──
function updateTreeHighlight() {
  document.querySelectorAll('.tree-item').forEach(el => {
    el.classList.remove('active', 'open');
  });
  // Mark pinned tabs as open
  const activePane = panes.find(p => p.id === activePaneId);
  tabs.forEach(t => {
    const el = document.querySelector('.tree-item[data-mod="' + t.mod + '"][data-type="' + t.type + '"][data-idx="' + t.idx + '"]');
    if (el) {
      if (t.id === activeTabId && activePane && !activePane.previewItem) {
        el.classList.add('active');
      } else {
        el.classList.add('open');
      }
    }
  });
  // Mark preview items from all panes
  panes.forEach(p => {
    if (p.previewItem) {
      const el = document.querySelector('.tree-item[data-mod="' + p.previewItem.mod + '"][data-type="' + p.previewItem.type + '"][data-idx="' + p.previewItem.idx + '"]');
      if (el) el.classList.add('active');
    }
  });
}

// ── Reload current item (SSE triggered) ──
async function reloadCurrentItem() {
  if (!isDevServer) return;
  // Reload content for all panes
  for (const pane of panes) {
    const currentItem = getCurrentItem(pane.id);
    if (!currentItem || pane.editing) continue;
    const { mod, type, idx, item } = currentItem;
    try {
      const res = await fetch('/api/file/' + encodeURIComponent(mod) + '/' + encodeURIComponent(type) + '/' + encodeURIComponent(item.filename));
      if (res.ok) {
        const raw = await res.text();
        const { meta, body } = parseFrontmatter(raw);
        item.raw = raw;
        item.meta = meta;
        item.body = body;
        renderRightForPane(mod, type, item, pane.id);
      }
    } catch {}
  }
  // Re-render center for the active pane
  const activeCur = getCurrentItem(activePaneId);
  if (activeCur) renderCenter(activeCur.mod, activeCur.type, activeCur.item);
  renderTabBar();
}

// ── Center Panel Render ──
// ── Center panel tab state ──
let centerItems = { screen: null, organism: null }; // { mod, type, item }
let centerActiveTab = 'screen';

function renderCenter(mod, type, item) {
  // Store the item by type
  centerItems[type] = { mod, type, item };
  // Auto-switch to the newly rendered type
  centerActiveTab = type;
  rebuildCenterPanel();
}

function rebuildCenterPanel() {
  document.getElementById('empty-state').style.display = 'none';
  const content = document.getElementById('center-content');
  content.style.display = 'flex';
  content.innerHTML = '';

  // Show/hide fixed tab bar
  const tabBarEl = document.getElementById('center-tab-bar');
  const hasScreen = !!centerItems.screen;
  const hasOrganism = !!centerItems.organism;
  if (hasScreen && hasOrganism) {
    tabBarEl.style.display = 'flex';
    tabBarEl.innerHTML = '';
    ['screen', 'organism'].forEach(t => {
      const btn = document.createElement('button');
      btn.className = 'center-tab' + (centerActiveTab === t ? ' active' : '');
      const ci = centerItems[t];
      if (t === 'screen') {
        btn.textContent = (ci && ci.item.meta['화면 ID']) || 'Screen';
      } else {
        btn.textContent = (ci && ci.item.meta['컴포넌트 ID']) || 'Organism';
      }
      btn.addEventListener('click', () => {
        centerActiveTab = t;
        rebuildCenterPanel();
      });
      tabBarEl.appendChild(btn);
    });
  } else {
    tabBarEl.style.display = 'none';
  }

  const cur = centerItems[centerActiveTab];
  if (!cur) return;
  if (cur.type === 'screen') {
    renderScreenPreview(content, cur.mod, cur.item);
  } else {
    renderOrganismPreview(content, cur.mod, cur.item);
  }
}

function renderScreenPreview(container, mod, item) {
  const name = item.meta['\ud654\uba74\uba85'] || item.meta['\ud654\uba74 ID'] || item.filename;
  const sketch = extractSketch(item.body);

  const frame = document.createElement('div');
  frame.className = 'phone-frame';
  const bodyContent = sketch
    ? '<pre style="font-family:var(--font-mono);font-size:10px;color:#5b7cf6;line-height:1.4;white-space:pre;overflow-x:auto;background:#f0f4ff;border-radius:8px;padding:12px;border:1px solid #e8eaf6;">' + escHtml(sketch) + '</pre>'
    : '<div style="flex:1;display:flex;align-items:center;justify-content:center;color:#a1a1aa;font-size:12px;">No sketch available</div>';
  frame.innerHTML = '<div class="phone-screen">' +
      '<div class="ui-status-bar"><span>9:41</span><span>\u{1F50B}</span></div>' +
      '<div class="ui-nav-bar"><span class="ui-back">\u2039</span><span class="ui-nav-title">' + escHtml(name) + '</span></div>' +
      '<div class="ui-body">' + bodyContent + '</div>' +
    '</div>';
  container.appendChild(frame);
}

function renderOrganismPreview(container, mod, item) {
  const name = item.meta['\ucef4\ud3ec\ub10c\ud2b8 \uba85'] || item.filename;
  const desc = item.meta['\ucef4\ud3ec\ub10c\ud2b8 \uc124\uba85'] || '';
  const id = item.meta['\ucef4\ud3ec\ub10c\ud2b8 ID'] || '';

  const states = extractStates(item.body);
  if (states.length > 0) {
    const bar = document.createElement('div');
    bar.className = 'state-toggle-bar';
    states.forEach((st, i) => {
      const btn = document.createElement('span');
      btn.className = 'state-btn s-' + getStateClass(st.state) + (i === 0 ? ' active' : '');
      btn.textContent = st.state;
      btn.addEventListener('click', () => {
        bar.querySelectorAll('.state-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateStateDetail(container, st);
      });
      bar.appendChild(btn);
    });
    container.appendChild(bar);
  }

  const card = document.createElement('div');
  card.className = 'ogn-preview-card';
  card.innerHTML = '<div class="ogn-preview-title">ORGANISM</div>' +
    '<div class="ogn-preview-name">' + escHtml(name) + '</div>' +
    '<div class="ogn-preview-desc">' + escHtml(desc) + '</div>' +
    '<div class="ogn-preview-meta">' +
      (id ? '<span class="ogn-meta-chip" style="font-family:monospace;color:var(--accent);">' + escHtml(id) + '</span>' : '') +
      (item.meta['\ubaa8\ub4c8 ID'] ? '<span class="ogn-meta-chip">' + escHtml(item.meta['\ubaa8\ub4c8 ID']) + '</span>' : '') +
    '</div>';
  container.appendChild(card);

  const detailArea = document.createElement('div');
  detailArea.id = 'state-detail';
  detailArea.className = 'ogn-preview-card';
  detailArea.style.display = 'none';
  container.appendChild(detailArea);

  if (states.length > 0) updateStateDetail(container, states[0]);
}

function updateStateDetail(container, st) {
  let d = document.getElementById('state-detail');
  if (!d) return;
  d.style.display = 'block';
  d.innerHTML = '<div class="ogn-preview-title">STATE: ' + escHtml(st.state) + '</div>' +
    '<div style="font-size:12px;color:var(--text-sub);margin-bottom:6px;"><strong style="color:var(--text);">Trigger:</strong> ' + escHtml(st.trigger) + '</div>' +
    '<div style="font-size:12px;color:var(--text-sub);margin-bottom:6px;"><strong style="color:var(--text);">Change:</strong> ' + escHtml(st.change) + '</div>' +
    (st.action && st.action !== '-' ? '<div style="font-size:12px;color:var(--accent);font-family:monospace;"><strong style="color:var(--text);font-family:inherit;">Action:</strong> ' + escHtml(st.action) + '</div>' : '');
}

function extractStates(body) {
  const lines = body.split('\n');
  let inTable = false, headerFound = false;
  const states = [];
  for (const line of lines) {
    if (line.match(/^##\s*\uc0c1\ud0dc\s*\uc2dc\ub098\ub9ac\uc624/)) { inTable = true; headerFound = false; continue; }
    if (inTable && line.startsWith('|')) {
      if (!headerFound) { headerFound = true; continue; }
      if (line.match(/^\|\s*-/)) continue;
      const cols = line.split('|').map(c => c.trim()).filter(c => c);
      if (cols.length >= 4) states.push({ state: cols[0], trigger: cols[1], change: cols[2], action: cols[3] });
    } else if (inTable && !line.startsWith('|') && line.trim() && !line.match(/^\s*$/)) {
      inTable = false;
    }
  }
  return states;
}

function extractSketch(body) {
  const m = body.match(/## \ud654\uba74 \uc2a4\ucf00\uce58[\s\S]*?```[\s\S]*?\n([\s\S]*?)```/);
  return m ? m[1].trim() : null;
}

function getStateClass(state) {
  const s = state.toLowerCase();
  if (s === 'default' || s === '\uae30\ubcf8') return 'default';
  if (s === 'loading' || s.includes('loading')) return 'loading';
  if (s === 'error' || s.includes('error') || s.includes('\uc624\ub958')) return 'error';
  if (s === 'blocked' || s.includes('blocked') || s.includes('\ucc28\ub2e8')) return 'blocked';
  return 'default';
}


// ── Split View ──
const EDIT_SVG = '<svg width="14" height="14" viewBox="22 22 20 20" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M41.3864 22.614C40.3446 21.5721 38.6555 21.572 37.6136 22.6139L28.3637 31.8639C28.1949 32.0326 28.1001 32.2616 28.1001 32.5003V35.0003C28.1001 35.4973 28.503 35.9003 29.0001 35.9003H31.5001C31.7388 35.9003 31.9677 35.8054 32.1365 35.6366L41.3863 26.3865C42.4281 25.3448 42.4281 23.6558 41.3864 22.614ZM38.8864 23.8867C39.2253 23.5478 39.7747 23.5478 40.1135 23.8867C40.4524 24.2255 40.4524 24.7749 40.1135 25.1138L31.1273 34.1003H29.9001V32.873L38.8864 23.8867Z" fill="currentColor"/><path d="M32.1027 23.1032C32.5982 23.1032 33 23.5049 33 24.0005C33 24.496 32.5982 24.8977 32.1027 24.8977H26.8001C25.9855 24.8977 25.7917 24.9088 25.6601 24.9516C25.3253 25.0604 25.0627 25.3229 24.9539 25.6578C24.9112 25.7893 24.9001 25.9832 24.9001 26.7977V37.1977C24.9001 38.0123 24.9112 38.2061 24.9539 38.3377C25.0627 38.6725 25.3253 38.9351 25.6601 39.0439C25.7917 39.0866 25.9855 39.0977 26.8001 39.0977H37.2C38.0146 39.0977 38.2084 39.0866 38.3399 39.0439C38.6748 38.9351 38.9374 38.6725 39.0462 38.3377C39.0889 38.2061 39.1 38.0123 39.1 37.1977V31.9008C39.1 31.4038 39.5029 31.0008 39.9999 31.0008C40.497 31.0008 40.8999 31.4038 40.8999 31.9008V36.8386C40.8999 37.3684 40.8999 37.8197 40.8696 38.1901C40.8378 38.5792 40.7682 38.9578 40.5838 39.3197C40.3058 39.8654 39.8621 40.3091 39.3165 40.5871C38.9545 40.7715 38.5759 40.8411 38.1868 40.8729C37.8164 40.9032 37.3652 40.9032 36.8354 40.9032H27.1645C26.6347 40.9032 26.1835 40.9032 25.8131 40.8729C25.4239 40.8411 25.0453 40.7715 24.6834 40.5871C24.1377 40.3091 23.6941 39.8654 23.416 39.3197C23.2316 38.9578 23.162 38.5792 23.1302 38.1901C23.0999 37.8197 23.0999 37.3685 23.0999 36.8387V27.1678C23.0999 26.638 23.0999 26.1867 23.1302 25.8163C23.162 25.4271 23.2316 25.0485 23.416 24.6866C23.6941 24.1409 24.1377 23.6973 24.6834 23.4193C25.0453 23.2348 25.4239 23.1652 25.8131 23.1334C26.1835 23.1032 26.6346 23.1032 27.1644 23.1032H32.1027Z" fill="currentColor"/></svg>';
const DOWNLOAD_SVG = '<svg width="14" height="14" viewBox="22 22 20 20" fill="none"><path d="M32 22.5996C32.497 22.5996 32.9 23.0026 32.9 23.4996V32.8273L35.8636 29.8637C36.215 29.5122 36.7849 29.5122 37.1364 29.8637C37.4878 30.2152 37.4878 30.785 37.1364 31.1365L32.6364 35.6365C32.2849 35.988 31.715 35.988 31.3636 35.6365L26.8636 31.1365C26.5121 30.785 26.5121 30.2152 26.8636 29.8637C27.2151 29.5122 27.7849 29.5122 28.1364 29.8637L31.1 32.8273V23.4996C31.1 23.0026 31.5029 22.5996 32 22.5996Z" fill="currentColor"/><path d="M41.1502 34.8997C41.1502 34.4026 40.7472 33.9997 40.2502 33.9997C39.7531 33.9997 39.3502 34.4026 39.3502 34.8997V37.4498C39.3502 38.2644 39.3391 38.4582 39.2964 38.5897C39.1875 38.9246 38.925 39.1872 38.5901 39.296C38.4586 39.3387 38.2648 39.3498 37.4502 39.3498H26.5502C25.7357 39.3498 25.5418 39.3387 25.4103 39.296C25.0754 39.1872 24.8129 38.9246 24.7041 38.5897C24.6613 38.4582 24.6502 38.2644 24.6502 37.4498V34.8997C24.6502 34.4027 24.2473 33.9997 23.7502 33.9997C23.2532 33.9997 22.8502 34.4027 22.8502 34.8997V37.0852C22.8502 37.615 22.8502 38.0663 22.8805 38.4367C22.9123 38.8259 22.9819 39.2044 23.1663 39.5664C23.4443 40.112 23.888 40.5557 24.4336 40.8337C24.7956 41.0181 25.1742 41.0878 25.5633 41.1196C25.9337 41.1498 26.3849 41.1498 26.9147 41.1498H37.0856C37.6154 41.1498 38.0667 41.1498 38.4371 41.1196C38.8262 41.0878 39.2048 41.0181 39.5667 40.8337C40.1124 40.5557 40.5561 40.112 40.8341 39.5664C41.0185 39.2044 41.0881 38.8259 41.1199 38.4367C41.1502 38.0663 41.1502 37.6151 41.1502 37.0853V34.8997Z" fill="currentColor"/></svg>';

function ensureSplitOpen() {
  if (splitMode) return;
  splitMode = true;
  panes = [
    panes[0] || { id: 0, tabId: null, previewItem: null, showRaw: false, editing: false },
    { id: 1, tabId: null, previewItem: null, showRaw: false, editing: false }
  ];
  panes[0].id = 0;
  renderSplitContainer();
  // Re-render pane 0 content
  const cur0 = getCurrentItem(0);
  if (cur0) renderRightForPane(cur0.mod, cur0.type, cur0.item, 0);
}

function closeSplit() {
  saveOrganismState();
  splitMode = false;
  // Keep only pane 0 (screen pane)
  const screenPane = panes.find(p => p.id === 0) || panes[0];
  panes = [{ id: 0, tabId: screenPane.tabId, previewItem: screenPane.previewItem, showRaw: screenPane.showRaw, editing: screenPane.editing }];
  activePaneId = 0;
  activeTabId = screenPane.tabId;
  // Clear organism from center
  centerItems.organism = null;
  centerActiveTab = 'screen';
  renderSplitContainer();
  const cur = getCurrentItem(0);
  if (cur) {
    renderRightForPane(cur.mod, cur.type, cur.item, 0);
    rebuildCenterPanel();
  }
}

function buildPaneDOM(paneId) {
  const pane = panes.find(p => p.id === paneId);
  const el = document.createElement('div');
  el.className = 'split-pane';
  el.dataset.paneId = paneId;

  const header = document.createElement('div');
  header.className = 'right-header';
  header.dataset.paneId = paneId;

  const title = document.createElement('span');
  title.className = 'right-title';
  title.dataset.paneId = paneId;
  header.appendChild(title);

  const editBtn = document.createElement('button');
  editBtn.className = 'action-btn';
  editBtn.dataset.paneId = paneId;
  editBtn.title = 'Edit';
  editBtn.innerHTML = EDIT_SVG;
  editBtn.addEventListener('click', () => enterEdit(paneId));
  header.appendChild(editBtn);

  const dlBtn = document.createElement('button');
  dlBtn.className = 'action-btn';
  dlBtn.title = 'Download MD';
  dlBtn.innerHTML = DOWNLOAD_SVG;
  dlBtn.addEventListener('click', () => downloadMD(paneId));
  header.appendChild(dlBtn);

  // Pane 1 (organism) gets a close button
  if (paneId === 1) {
    const closeBtn = document.createElement('button');
    closeBtn.className = 'action-btn pane-close-btn';
    closeBtn.title = 'Close';
    closeBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="2" y1="2" x2="12" y2="12"/><line x1="12" y1="2" x2="2" y2="12"/></svg>';
    closeBtn.addEventListener('click', () => closeSplit());
    header.appendChild(closeBtn);
  }

  const body = document.createElement('div');
  body.className = 'right-body';
  body.dataset.paneId = paneId;

  el.appendChild(header);
  el.appendChild(body);
  return el;
}

function renderSplitContainer() {
  const container = document.getElementById('split-container');
  container.innerHTML = '';
  panes.forEach((pane, i) => {
    if (i > 0) {
      const divider = document.createElement('div');
      divider.className = 'split-divider';
      divider.addEventListener('mousedown', (e) => startSplitResize(e, container));
      container.appendChild(divider);
    }
    container.appendChild(buildPaneDOM(pane.id));
  });
}

function startSplitResize(e, container) {
  e.preventDefault();
  const paneEls = container.querySelectorAll('.split-pane');
  if (paneEls.length < 2) return;
  const left = paneEls[0];
  const right = paneEls[1];
  const rect = container.getBoundingClientRect();

  document.body.classList.add('resizing');

  function onMove(ev) {
    const ratio = (ev.clientX - rect.left) / rect.width;
    const clamped = Math.max(0.2, Math.min(0.8, ratio));
    left.style.flex = '0 0 ' + (clamped * 100) + '%';
    right.style.flex = '0 0 ' + ((1 - clamped) * 100) + '%';
  }
  function onUp() {
    document.body.classList.remove('resizing');
    document.removeEventListener('mousemove', onMove);
    document.removeEventListener('mouseup', onUp);
  }
  document.addEventListener('mousemove', onMove);
  document.addEventListener('mouseup', onUp);
}


function getPaneEl(paneId) {
  return document.querySelector('.split-pane[data-pane-id="' + paneId + '"]');
}

// ── Right Panel Render ──
function renderRight(mod, type, item) {
  const targetPaneId = (type === 'organism') ? 1 : 0;
  renderRightForPane(mod, type, item, targetPaneId);
}

function renderRightForPane(mod, type, item, paneId) {
  const panel = document.getElementById('right-panel');
  panel.classList.add('open');

  const paneEl = getPaneEl(paneId);
  if (!paneEl) return;

  const name = type === 'screen'
    ? (item.meta['화면명'] || item.meta['화면 ID'] || item.filename)
    : (item.meta['컴포넌트 명'] || item.meta['컴포넌트 ID'] || item.filename);
  paneEl.querySelector('.right-title').textContent = name;

  renderRightBody(item, paneId);
}

function renderRightBody(item, paneId) {
  const pid = (paneId !== undefined) ? paneId : activePaneId;
  const pane = panes.find(p => p.id === pid);
  const paneEl = getPaneEl(pid);
  if (!paneEl) return;
  const body = paneEl.querySelector('.right-body');
  body.innerHTML = '';

  if (Object.keys(item.meta).length > 0) {
    const mc = document.createElement('div');
    mc.className = 'meta-card';
    let g = '';
    for (const [k, v] of Object.entries(item.meta)) {
      g += '<div class="meta-row">' +
        '<span class="meta-key">' + escHtml(k) + '</span>' +
        '<span class="meta-val' + (k.includes('ID') ? ' id' : '') + '">' + escHtml(v) + '</span>' +
        '</div>';
    }
    mc.innerHTML = g;
    body.appendChild(mc);
  }

  if (pane && pane.showRaw) {
    const raw = document.createElement('div');
    raw.className = 'md-raw';
    raw.textContent = item.raw;
    body.appendChild(raw);
  } else {
    const rendered = document.createElement('div');
    rendered.className = 'md-rendered';
    rendered.innerHTML = marked.parse(item.body);
    linkifyOrganismIds(rendered);
    body.appendChild(rendered);
  }
}

function toggleRaw(paneId) {
  const pid = (paneId !== undefined) ? paneId : activePaneId;
  const pane = panes.find(p => p.id === pid);
  const currentItem = getCurrentItem(pid);
  if (!currentItem || !pane || pane.editing) return;
  pane.showRaw = !pane.showRaw;
  renderRightBody(currentItem.item, pid);
}

function downloadMD(paneId) {
  const pid = (paneId !== undefined) ? paneId : activePaneId;
  const currentItem = getCurrentItem(pid);
  if (!currentItem) return;
  const item = currentItem.item;
  const blob = new Blob([item.raw], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = item.filename;
  a.click();
  URL.revokeObjectURL(url);
}

// ── Edit Mode ──
function enterEdit(paneId) {
  const pid = (paneId !== undefined) ? paneId : activePaneId;
  const pane = panes.find(p => p.id === pid);
  const currentItem = getCurrentItem(pid);
  if (!currentItem || !pane || pane.editing) return;
  pane.editing = true;

  const paneEl = getPaneEl(pid);
  if (!paneEl) return;
  const body = paneEl.querySelector('.right-body');
  body.innerHTML = '';

  const ta = document.createElement('textarea');
  ta.className = 'edit-textarea';
  ta.value = currentItem.item.raw || '';
  ta.dataset.paneId = pid;
  body.appendChild(ta);

  const actions = document.createElement('div');
  actions.className = 'edit-actions';
  const saveBtn = document.createElement('button');
  saveBtn.className = 'btn-save';
  saveBtn.textContent = '저장';
  saveBtn.addEventListener('click', () => openSaveModal(pid));
  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'btn-cancel';
  cancelBtn.textContent = '취소';
  cancelBtn.addEventListener('click', () => cancelEdit(pid));
  actions.appendChild(saveBtn);
  actions.appendChild(cancelBtn);
  body.appendChild(actions);

  // Hide edit button in this pane's header while editing
  const editBtn = paneEl.querySelector('.action-btn[title="Edit"]');
  if (editBtn) editBtn.style.display = 'none';
}

function openSaveModal(paneId) {
  const pid = (paneId !== undefined) ? paneId : activePaneId;
  const currentItem = getCurrentItem(pid);
  if (!currentItem) return;
  const paneEl = getPaneEl(pid);
  if (!paneEl) return;
  const ta = paneEl.querySelector('.edit-textarea');
  if (!ta) return;
  const { meta } = parseFrontmatter(ta.value);

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML =
    '<div class="modal">' +
      '<div class="modal-title">저장</div>' +
      '<label class="modal-label">버전' +
        '<input class="modal-input" id="modal-version" value="' + escHtml(meta['버전'] || '') + '">' +
      '</label>' +
      '<label class="modal-label">작성자' +
        '<input class="modal-input" id="modal-author" value="' + escHtml(meta['작성자'] || '') + '">' +
      '</label>' +
      '<label class="modal-label">수정 카테고리' +
        '<select class="modal-input" id="modal-category">' +
          '<option value="신규">신규</option>' +
          '<option value="수정">수정</option>' +
          '<option value="삭제">삭제</option>' +
          '<option value="리팩터링">리팩터링</option>' +
          '<option value="오류수정">오류수정</option>' +
        '</select>' +
      '</label>' +
      '<label class="modal-label">비고' +
        '<textarea class="modal-input" id="modal-note" rows="2" placeholder="변경 사항을 간략히 입력하세요"></textarea>' +
      '</label>' +
      '<div class="modal-actions">' +
        '<button class="btn-save" id="modal-confirm">저장</button>' +
        '<button class="btn-cancel" id="modal-cancel">취소</button>' +
      '</div>' +
    '</div>';

  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  document.getElementById('modal-cancel').addEventListener('click', function() { overlay.remove(); });
  document.getElementById('modal-confirm').addEventListener('click', function() {
    const version = document.getElementById('modal-version').value.trim();
    const author = document.getElementById('modal-author').value.trim();
    const category = document.getElementById('modal-category').value;
    const note = document.getElementById('modal-note').value.trim();
    overlay.remove();
    saveEdit(version, author, category, note, pid);
  });
  document.getElementById('modal-version').focus();
}

function updateFrontmatterField(raw, key, value) {
  var re = new RegExp('(^|\\n)(' + key + '\\s*:\\s*)(.*)');
  var match = raw.match(re);
  if (match) return raw.replace(re, '$1$2' + value);
  // Insert before closing ---
  return raw.replace(/\n---/, '\n' + key + ': ' + value + '\n---');
}

async function saveEdit(version, author, category, note, paneId) {
  const pid = (paneId !== undefined) ? paneId : activePaneId;
  const pane = panes.find(p => p.id === pid);
  const currentItem = getCurrentItem(pid);
  if (!currentItem || !pane) return;
  const paneEl = getPaneEl(pid);
  if (!paneEl) return;
  const ta = paneEl.querySelector('.edit-textarea');
  if (!ta) return;
  let newRaw = ta.value;

  if (version) newRaw = updateFrontmatterField(newRaw, '버전', version);
  if (author) newRaw = updateFrontmatterField(newRaw, '작성자', author);
  var now = new Date(); var yyyy = now.getFullYear(); var mm = String(now.getMonth()+1).padStart(2,'0'); var dd = String(now.getDate()).padStart(2,'0');
  newRaw = updateFrontmatterField(newRaw, '작성일', yyyy + '-' + mm + '-' + dd);

  const { mod, type, item } = currentItem;

  if (isDevServer) {
    try {
      const res = await fetch('/api/file/' + encodeURIComponent(mod) + '/' + encodeURIComponent(type) + '/' + encodeURIComponent(item.filename), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ content: newRaw, category: category || '', note: note || '', author: author || '' }),
      });
      if (!res.ok) throw new Error('Save failed');
    } catch (err) {
      showToast('Save failed: ' + err.message, 'error');
      return;
    }
  }

  // Update local item data
  const { meta, body } = parseFrontmatter(newRaw);
  item.raw = newRaw;
  item.meta = meta;
  item.body = body;

  pane.editing = false;
  pane.showRaw = false;
  const editBtn = paneEl.querySelector('.action-btn[title="Edit"]');
  if (editBtn) editBtn.style.display = '';
  renderCenter(mod, type, item);
  renderRightForPane(mod, type, item, pid);
  showToast(isDevServer ? 'Saved' : 'Saved (local only)', 'success');
}

function cancelEdit(paneId) {
  const pid = (paneId !== undefined) ? paneId : activePaneId;
  const pane = panes.find(p => p.id === pid);
  const currentItem = getCurrentItem(pid);
  if (!currentItem || !pane) return;
  pane.editing = false;
  const paneEl = getPaneEl(pid);
  if (paneEl) {
    const editBtn = paneEl.querySelector('.action-btn[title="Edit"]');
    if (editBtn) editBtn.style.display = '';
  }
  renderRightBody(currentItem.item, pid);
}

// ── Search ──
function onSearch(e) {
  const q = e.target.value.toLowerCase().trim();
  document.querySelectorAll('.tree-item').forEach(el => {
    el.style.display = (!q || el.textContent.toLowerCase().includes(q)) ? '' : 'none';
  });
  if (q) {
    document.querySelectorAll('.tree-group, .tree-items').forEach(el => el.classList.remove('collapsed'));
    document.querySelectorAll('.chevron').forEach(el => el.classList.add('open'));
  }
}

// ── Helpers ──
function escHtml(s) {
  if (!s) return '';
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── Drag Resize ──
(function initResize() {
  const left = document.getElementById('left-panel');
  const center = document.getElementById('center-panel');
  const right = document.getElementById('right-panel');
  const aiPanel = document.getElementById('ai-panel');
  const layout = document.querySelector('.main-layout');
  let target = null; // 'left', 'right', or 'ai'

  layout.addEventListener('mousedown', (e) => {
    // Check if click is on the ::after pseudo-element hit area of left-panel
    if (!left.classList.contains('collapsed')) {
      const lr = left.getBoundingClientRect();
      if (e.clientX >= lr.right - 4 && e.clientX <= lr.right + 4) {
        target = 'left';
      }
    }
    // Check right-panel border area
    if (!target && right.classList.contains('open')) {
      const rr = right.getBoundingClientRect();
      if (e.clientX >= rr.left - 4 && e.clientX <= rr.left + 4) {
        target = 'right';
      }
    }
    // Check ai-panel border area
    if (!target && aiPanel.classList.contains('open')) {
      const ar = aiPanel.getBoundingClientRect();
      if (e.clientX >= ar.left - 4 && e.clientX <= ar.left + 4) {
        target = 'ai';
      }
    }
    if (target) {
      e.preventDefault();
      document.body.classList.add('resizing');
    }
  });

  document.addEventListener('mousemove', (e) => {
    if (!target) return;
    const lr = layout.getBoundingClientRect();

    if (target === 'left') {
      const w = Math.max(120, Math.min(e.clientX - lr.left, 480));
      left.style.width = w + 'px';
    } else if (target === 'right') {
      const leftW = left.getBoundingClientRect().width;
      const aiW = aiPanel.classList.contains('open') ? aiPanel.getBoundingClientRect().width : 0;
      const available = lr.width - leftW - aiW;
      const centerW = Math.max(200, Math.min(e.clientX - lr.left - leftW, available - 300));
      center.style.flex = '0 0 ' + centerW + 'px';
      right.style.flex = '0 0 ' + (available - centerW) + 'px';
    } else if (target === 'ai') {
      const w = Math.max(280, Math.min(lr.right - e.clientX, 600));
      aiPanel.style.width = w + 'px';
    }
  });

  document.addEventListener('mouseup', () => {
    if (!target) return;
    target = null;
    document.body.classList.remove('resizing');
  });
})();

// ── AI Analysis Panel ──
(function initAIPanel() {
  let aiAvailable = false;
  let aiChatHistory = []; // [{ role: 'user'|'assistant'|'error', content: '' }]
  let aiSending = false;

  const toggleBtn = document.getElementById('ai-toggle-btn');
  const panel = document.getElementById('ai-panel');
  const messagesEl = document.getElementById('ai-messages');
  const inputEl = document.getElementById('ai-input');
  const sendBtn = document.getElementById('ai-send-btn');
  const clearBtn = document.getElementById('ai-clear-btn');
  const closeBtn = document.getElementById('ai-close-btn');

  // Check if Claude API is available (server env ANTHROPIC_API_KEY)
  async function checkAIAvailability() {
    try {
      const res = await fetch('/api/claude/status');
      if (res.ok) {
        const data = await res.json();
        aiAvailable = data.available;
        if (aiAvailable) {
          toggleBtn.style.display = 'flex';
        }
      }
    } catch {
      // Not on dev server or endpoint unavailable
    }
  }

  function toggleAIPanel() {
    const isOpen = panel.classList.toggle('open');
    toggleBtn.classList.toggle('active', isOpen);
    if (isOpen) inputEl.focus();
  }

  function closeAIPanel() {
    panel.classList.remove('open');
    toggleBtn.classList.remove('active');
  }

  function clearChat() {
    aiChatHistory = [];
    renderMessages();
  }

  function getContextMarkdown() {
    let parts = [];
    for (const pane of panes) {
      const cur = getCurrentItem(pane.id);
      if (cur && cur.item) {
        parts.push(cur.item.raw || cur.item.body || '');
      }
    }
    return parts.join('\n\n---\n\n');
  }

  // Throttle re-render to one per animation frame to avoid token-stream flicker.
  let renderScheduled = false;
  function scheduleRender() {
    if (renderScheduled) return;
    renderScheduled = true;
    requestAnimationFrame(() => { renderScheduled = false; renderMessages(); });
  }

  function renderMessages() {
    messagesEl.innerHTML = '';
    if (aiChatHistory.length === 0) {
      messagesEl.innerHTML =
        '<div class="ai-welcome">' +
          '<div class="ai-welcome-icon">' +
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 3 3v1a2 2 0 0 1-2 2h-1l-2 5H10l-2-5H7a2 2 0 0 1-2-2v-1a3 3 0 0 1 3-3V6a4 4 0 0 1 4-4z"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/></svg>' +
          '</div>' +
          '<p>현재 선택된 화면설계서에 대해 질문하세요.</p>' +
        '</div>';
      return;
    }
    for (const msg of aiChatHistory) {
      const el = document.createElement('div');
      el.className = 'ai-msg ' + msg.role;
      if (msg.role === 'assistant') {
        if (Array.isArray(msg.tools) && msg.tools.length) {
          for (const t of msg.tools) {
            const toolEl = document.createElement('div');
            toolEl.className = 'ai-tool-call';
            const argStr = Object.entries(t.input || {})
              .map(([k, v]) => `${k}=${JSON.stringify(v)}`).join(', ');
            toolEl.innerHTML = `🔧 <code>${t.name.replace(/^mcp__storyboard-tools__/, '')}(${argStr})</code>`;
            el.appendChild(toolEl);
          }
        }
        if (msg.content) {
          const rendered = document.createElement('div');
          rendered.className = 'md-rendered';
          rendered.innerHTML = marked.parse(msg.content);
          el.appendChild(rendered);
        }
      } else if (msg.role === 'error') {
        el.className = 'ai-msg error';
        el.textContent = msg.content;
      } else {
        el.textContent = msg.content;
      }
      messagesEl.appendChild(el);
    }
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showTyping() {
    const el = document.createElement('div');
    el.className = 'ai-typing';
    el.id = 'ai-typing-indicator';
    el.innerHTML = '<span></span><span></span><span></span>';
    messagesEl.appendChild(el);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function hideTyping() {
    const el = document.getElementById('ai-typing-indicator');
    if (el) el.remove();
  }

  async function sendMessage() {
    const text = inputEl.value.trim();
    if (!text || aiSending) return;

    aiSending = true;
    sendBtn.disabled = true;
    inputEl.value = '';
    inputEl.style.height = 'auto';

    aiChatHistory.push({ role: 'user', content: text });
    // Assistant placeholder accumulates text + tool events as they stream in.
    const assistantMsg = { role: 'assistant', content: '', tools: [] };
    aiChatHistory.push(assistantMsg);
    renderMessages();
    showTyping();

    const context = getContextMarkdown();
    const apiMessages = aiChatHistory
      .filter(m => m.role === 'user' || m.role === 'assistant')
      .map(m => ({ role: m.role, content: m.content }));

    try {
      const res = await fetch('/api/claude', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages, context }),
      });
      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => ({ error: 'Unknown error' }));
        hideTyping();
        aiChatHistory.pop(); // drop placeholder
        aiChatHistory.push({ role: 'error', content: err.error || 'API 오류' });
      } else {
        await consumeSSE(res.body, (event, data) => {
          if (event === 'text') {
            assistantMsg.content += data.text;
          } else if (event === 'tool_use') {
            assistantMsg.tools.push({ name: data.name, input: data.input });
          } else if (event === 'tool_result') {
            const last = assistantMsg.tools[assistantMsg.tools.length - 1];
            if (last) last.result = data.text;
          } else if (event === 'error') {
            assistantMsg.content += `\n\n_오류: ${data.error}_`;
          }
          hideTyping();
          scheduleRender();
        });
      }
    } catch (err) {
      hideTyping();
      aiChatHistory.pop();
      aiChatHistory.push({ role: 'error', content: '네트워크 오류: ' + err.message });
    }

    aiSending = false;
    sendBtn.disabled = false;
    renderMessages();
    inputEl.focus();
  }

  // Parse SSE stream: dispatches `event: <name>\ndata: <json>\n\n` chunks.
  async function consumeSSE(stream, onEvent) {
    const reader = stream.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let idx;
      while ((idx = buffer.indexOf('\n\n')) !== -1) {
        const chunk = buffer.slice(0, idx);
        buffer = buffer.slice(idx + 2);
        let event = 'message', data = '';
        for (const line of chunk.split('\n')) {
          if (line.startsWith('event:')) event = line.slice(6).trim();
          else if (line.startsWith('data:')) data += line.slice(5).trim();
        }
        if (data) {
          try { onEvent(event, JSON.parse(data)); } catch {}
        }
      }
    }
  }

  // Auto-resize textarea
  inputEl.addEventListener('input', () => {
    inputEl.style.height = 'auto';
    inputEl.style.height = Math.min(inputEl.scrollHeight, 120) + 'px';
  });

  // Send on Enter (Shift+Enter for newline)
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  toggleBtn.addEventListener('click', toggleAIPanel);
  closeBtn.addEventListener('click', closeAIPanel);
  clearBtn.addEventListener('click', clearChat);
  sendBtn.addEventListener('click', sendMessage);

  // Check availability on load
  checkAIAvailability();
})();
