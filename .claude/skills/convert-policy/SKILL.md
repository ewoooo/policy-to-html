---
name: convert-policy
description: 정책서 HTML을 구조화된 MD로 변환합니다. Converter → Inspector 순서로 에이전트를 실행합니다. 사용법: /convert-policy [정책서 HTML 경로]
allowed-tools: Read Write Edit Bash Agent
---

# convert-policy 오케스트레이터

## 입력
- **정책서 경로** (필수): 사용자가 전달한 `.html` 파일 경로

## 에이전트 흐름

```
[Converter]
    ↓ 변환된 .md 파일 경로
[Inspector]
    ↓ 검증 리포트
```

---

## Step 1: Converter 실행

`.claude/skills/convert-policy/agents/converter.md`를 Read 도구로 읽는다.
읽은 내용을 `{CONVERTER_PROMPT}`로 보관한다.

아래 형식으로 Agent를 실행한다:

```
Agent(
  prompt: "{CONVERTER_PROMPT}\n\n---\n\n정책서 HTML 파일 경로: {정책서 경로}\n\n위 경로의 HTML 파일을 converter.md에 정의된 파이프라인대로 변환하여 .md 파일로 저장하라."
)
```

Converter 출력(변환된 MD 파일 경로)을 `{CONVERTED_MD}`로 보관한다.

---

## Step 2: Inspector 실행

`.claude/skills/convert-policy/agents/inspector.md`를 Read 도구로 읽는다.
읽은 내용을 `{INSPECTOR_PROMPT}`로 보관한다.

아래 형식으로 Agent를 실행한다:

```
Agent(
  prompt: "{INSPECTOR_PROMPT}\n\n---\n\n원본 HTML 경로: {정책서 경로}\n변환된 MD 경로: {CONVERTED_MD}\n\n위 두 파일을 비교하여 inspector.md에 정의된 검증 항목을 모두 수행하라."
)
```

Inspector 출력(검증 리포트)을 `{INSPECTOR_REPORT}`로 보관한다.

---

## Step 3: 완료 보고

Inspector 결과를 사용자에게 출력한다:
- 변환된 MD 파일 경로
- 검증 결과 요약 (통과/실패 항목 수)
- 실패 항목 상세 (있는 경우)
- 후속 안내: "변환된 MD로 화면설계서를 생성하려면 `/create-sb {CONVERTED_MD}` 를 실행하세요."
