---
name: create-sb
description: 구조화된 MD 정책서를 기반으로 SDUI 화면설계서를 생성합니다. Analyzer → Writer(병렬) → Inspector 순서로 에이전트를 실행합니다. 사용법: /create-sb [구조화된 MD 경로]
allowed-tools: Read Write Edit Bash Agent
---

# create-sb 오케스트레이터

## 입력
- **정책서 경로** (선택): 사용자가 전달한 `.md` 파일 경로. 없으면 Step -1에서 `docs/input/` 목록으로 선택한다.

## Step -1: 처리 파일 선택

경로 인수 유무와 관계없이 **항상 먼저 실행**한다.

1. Bash로 `docs/input/`을 스캔한다:
   ```
   find docs/input -name "*.md" | sort
   ```
2. 발견된 파일 목록을 번호와 함께 아래 형식으로 출력한다:

   > `docs/input`에서 무엇을 처리할까요?
   >
   > [1] 정책서-US-MBR-CS-001-회원 가입.md
   > [2] 정책서-US-MBR-CS-002-휴면 해제.md
   >
   > 번호를 입력하거나 직접 경로를 입력하세요:

3. 사용자가 **번호**를 선택하면: 전체 경로 = `{프로젝트 루트}/docs/input/{파일명}`을 `{정책서 경로}`로 설정한다.  
   사용자가 **직접 경로**를 입력하면: 입력값을 그대로 `{정책서 경로}`로 사용한다.

4. `{정책서 경로}` 확정 후 Step 0으로 진행한다.

## 입력 검증 (Step 0)

Analyzer 실행 전에 입력 파일을 검증한다:

1. **파일 존재 확인**: 경로의 파일이 존재하지 않으면 중단하고 사용자에게 알린다.
2. **확장자 확인**: `.html` 파일이 전달된 경우 → 중단하고 아래 메시지를 출력한다:
   > "HTML 정책서입니다. 먼저 `/convert-policy {경로}`를 실행하여 구조화된 MD로 변환하세요."
3. **구조화 MD 형식 확인**: `.md` 파일을 Read한 후 `## 4. Usecase별 상세 정의` 헤딩이 존재하는지 확인한다.
   - 없으면 → 중단하고 아래 메시지를 출력한다:
   > "구조화되지 않은 MD 파일입니다. `/convert-policy`로 변환된 MD를 사용하세요."

검증 통과 시에만 Step 1로 진행한다.

## 에이전트 흐름

```
[Analyzer]
    ↓ usecase별 구조화 JSON
[Writer × usecase 수] ← 병렬 실행
    ↓ SPEC_INPUT.md + Screen-SB + Organism-SB 생성
[Inspector]
    ↓ 검수 리포트 + 자동 수정
```

---

## Step 1: Analyzer 실행

`.claude/skills/create-sb/agents/analyzer.md`를 Read 도구로 읽는다.
읽은 내용을 `{ANALYZER_PROMPT}`로 보관한다.

아래 형식으로 Agent를 실행한다:

```
Agent(
  prompt: "{ANALYZER_PROMPT}\n\n---\n\n변환된 MD 파일 경로: {정책서 경로}\n\n위 경로의 MD 파일을 분석하여 analyzer.md에 정의된 JSON 스키마를 완전히 채워서 출력하라."
)
```

Analyzer 출력 JSON을 `{ANALYZER_OUTPUT}`으로 보관한다.

---

## Step 2: Writer 병렬 실행

`.claude/skills/create-sb/agents/writer.md`를 Read 도구로 읽는다.
읽은 내용을 `{WRITER_PROMPT}`로 보관한다.

`{ANALYZER_OUTPUT}`의 `usecases` 배열을 순회하여 **각 UseCase마다 Agent를 동시에 실행**한다.
모든 Agent 호출을 단일 메시지로 묶어 병렬 실행한다.

각 Writer Agent 형식:

```
Agent(
  prompt: "{WRITER_PROMPT}\n\n---\n\nmodule_id: {module_id}\nshared_organisms: {shared_organisms 배열 JSON}\npolicy_groups: {policy_groups 배열 JSON}\n\n담당 UseCase:\n{해당 usecase 객체 JSON}"
)
```

모든 Writer가 완료될 때까지 기다린다.
각 Writer 출력(SPEC_INPUT 파일 목록, SB 파일 목록, owner:false 스킵 목록)을 수집하여 `{WRITER_OUTPUTS}`로 보관한다.

---

## Step 3: Inspector 실행

`.claude/skills/create-sb/agents/inspector.md`를 Read 도구로 읽는다.
읽은 내용을 `{INSPECTOR_PROMPT}`로 보관한다.

아래 형식으로 Agent를 실행한다:

```
Agent(
  prompt: "{INSPECTOR_PROMPT}\n\n---\n\n원본 정책서: {정책서 경로}\nAnalyzer 출력: {ANALYZER_OUTPUT}\n생성된 파일 목록:\n{WRITER_OUTPUTS 전체}"
)
```

---

## Step 4: 완료 보고

Inspector 결과를 사용자에게 출력한다:
- 생성된 SPEC_INPUT 파일 목록 (경로)
- 생성된 SB 파일 목록 (경로)
- 자동 수정된 항목
- 수동 확인이 필요한 누락/위반 항목
