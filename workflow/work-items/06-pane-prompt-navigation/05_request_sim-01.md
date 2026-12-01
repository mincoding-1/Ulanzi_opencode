# Phase 05 sim-01 — 0.6.0 최종 후보 관찰 요청

Lead Engineer · [승인 Plan 2](02_plan_attempt-002.md), [승인 계약 V3](03_validation_contract_WU-001_attempt-002.md) 및 상속 [계약](03_validation_contract.md), [후보](04_impl_WU-001.md). 04 독립 기술 수용 확인 후 Main이 명시 배정할 때만 실행한다.

제품 cwd `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`. [제품 실행 가이드](../../../AGENTS.md)의 Node v24.21.0과 고정 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`, 기존 설치·lock 의존성만 사용한다. [67개 소스 목록](04_candidate_WU-001.sha256) 자체 SHA-256 `1454b5de3bb9d9ab98af8199062dbc25816d057abc1537c15b497e74513bde7c`. 지정 명령을 순서대로 각각 1회만 실행한다. 입력 불일치나 실행 실패 시 대체·재시도하지 않는다.

```sh
sha256sum -c workflow/work-items/06-pane-prompt-navigation/04_candidate_WU-001.sha256
```

```sh
set -euo pipefail
h=/home/ubuntu/dev/Ulanzi_Plugins/opencode/.work
a="$h/05-agent-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.5.0.zip"
b="$h/06-pane-prompt-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.6.0.zip"
printf '%s  %s\n' 93088e9f3804805e0706084d3dc9484c2714ce2caed3ce307a78625210fd43fc "$a" 019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e "$b" | sha256sum -c -
for zip in "$a" "$b"; do
  unzip -p "$zip" com.ulanzi.opencode.ulanziPlugin/manifest.json | jq -ce '{Version,UUID,count:(.Actions|length),existing:(.Actions[0:41]|map(.UUID))}'
done
```

```sh
/home/ubuntu/.local/bin/node scripts/observe-simulator.mjs /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/06-pane-prompt-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.6.0.zip 019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/ulanzi-opencode-setup/project-foundation/run-01/sdk /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/06-pane-prompt-navigation/validator/sim-01/fixture
```

지정 fixture/부모, 격리 루프백 자식, Work 내 `05_validator_observation_sim-01.md`, 실제 수신 `validator-evidence/sim-01/received.json`만 작성할 수 있다. 50개 재조회 배치/응답, 64개 예상 프레임과 입력별 값·순서·관찰 구간 내 추가 요청, 기존 41 UUID/순서와 ZIP 식별, 명령 종료 및 직접 한계를 기록한다. 자식 종료를 확인하고 지정 `fixture`만 정리한다. Windows·설정·키 소비는 관찰하지 않으며 외부 네트워크/설치/전달/소스 변경/의미 판정은 하지 않는다.
