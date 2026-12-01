# 05 요청 sim-01 — 0.5.0 최종 후보 관찰

Lead Engineer · [Plan 3](02_plan_attempt-003.md) 및 상속 계획 · [계약 3](03_validation_contract_WU-001_attempt-003.md) 및 V3 · [후보 기록](04_impl_WU-001.md). **04 독립 기술 수용을 Main이 확인하고 이 요청을 명시적으로 배정한 뒤에만 실행한다.**

제품 cwd `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`, 제품 [실행 가이드](../../../AGENTS.md). Node v24.21.0, 설치된 lock 의존성 및 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`만 사용한다. [후보 소스 목록](04_candidate_WU-001.sha256) SHA-256 `3a18af8061cd8fe8849df53db1a57ce05230080adf03dd7eb3ba598a13053a5c`. 입력 불일치나 실행 불가 시 대체·재시도하지 않는다. 아래 명령 각 1회 순서대로 실행한다.

```sh
sha256sum -c workflow/work-items/05-agent-navigation/04_candidate_WU-001.sha256
```

```sh
set -euo pipefail
h=/home/ubuntu/dev/Ulanzi_Plugins/opencode/.work
a="$h/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip"
b="$h/05-agent-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.5.0.zip"
printf '%s  %s\n' 0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b "$a" 93088e9f3804805e0706084d3dc9484c2714ce2caed3ce307a78625210fd43fc "$b" | sha256sum -c -
for zip in "$a" "$b"; do
  unzip -p "$zip" com.ulanzi.opencode.ulanziPlugin/manifest.json | jq -ce '{Version,UUID,count:(.Actions|length),existing:(.Actions[0:35]|map(.UUID))}'
done
```

```sh
/home/ubuntu/.local/bin/node scripts/observe-simulator.mjs /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/05-agent-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.5.0.zip 93088e9f3804805e0706084d3dc9484c2714ce2caed3ce307a78625210fd43fc /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/ulanzi-opencode-setup/project-foundation/run-01/sdk /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/05-agent-navigation/validator/sim-01/fixture
```

지정 fixture와 부모, 격리 루프백 자식, 보고 `05_validator_observation_sim-01.md` 및 raw JSON `validator-evidence/sim-01/received.json`만 작성 가능. 실제 ZIP·기존 35개 ID, 41개 재조회 배치 및 `run`, 각 핫키 값·순서·총량(예상 51), Which-Key 단일 프레임 및 추가 전송 유무의 관찰 구간과 명령 종료를 기록한다. 자식 종료를 확인하고 지정 fixture만 정리한다. Windows/기기/키 소비는 관찰하지 않으며, 외부 네트워크·설치·전달·소스 수정·의미 판단 권한은 없다.
