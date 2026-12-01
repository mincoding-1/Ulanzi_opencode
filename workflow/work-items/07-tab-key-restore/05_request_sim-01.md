# 05 sim-01 — 0.6.1 최종 ZIP V3 사실 관찰

Lead Engineer · [승인 Plan 2](02_plan_attempt-002.md), [V3 계약](03_validation_contract.md), [후보 2](04_impl_WU-001_attempt-002.md). 후속 04 수용 후 Main이 명시 배정할 때만 실행한다.

제품 cwd `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`. [제품 실행 가이드](../../../AGENTS.md)의 지정 Node v24.21.0, 기존 lock 의존성 및 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`. 후보 2 목록 SHA-256 `1c43a103ad3a2f973d7aca41bebdbf74398bcfe96bcfcbe2cc38ce504e76a8a7`. 아래 명령을 각각 1회 순서대로 실행한다. 불일치·실행 실패 시 대체·재시도하지 않는다.

```sh
sha256sum -c workflow/work-items/07-tab-key-restore/04_candidate_WU-001_attempt-002.sha256
```

```sh
set -euo pipefail
h=/home/ubuntu/dev/Ulanzi_Plugins/opencode/.work
a="$h/06-pane-prompt-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.6.0.zip"
b="$h/07-tab-key-restore/lead-engineer/build-01/first/Ulanzi_opencode-0.6.1.zip"
printf '%s  %s\n' 019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e "$a" e14348226792aaae0a42522333bda54841d165c623232487fa9a5d5f20a305b9 "$b" | sha256sum -c -
for zip in "$a" "$b"; do
  unzip -p "$zip" com.ulanzi.opencode.ulanziPlugin/manifest.json | jq -ce '{Version,UUID,ids:(.Actions|map(.UUID))}'
done
```

```sh
/home/ubuntu/.local/bin/node scripts/observe-simulator.mjs /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/07-tab-key-restore/lead-engineer/build-01/first/Ulanzi_opencode-0.6.1.zip e14348226792aaae0a42522333bda54841d165c623232487fa9a5d5f20a305b9 /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/ulanzi-opencode-setup/project-foundation/run-01/sdk /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/07-tab-key-restore/validator/sim-01/fixture
```

지정 fixture/부모, 루프백 자식, Work의 불변 `05_validator_observation_sim-01.md`와 raw `validator-evidence/sim-01/received.json`만 허용한다. 새 연결이 읽은 50개 슬롯, `run` 50개/`hotkey` 64개 예상 및 입력별 실제 값·순서·관찰 구간의 추가 프레임, 특히 일반 두 탭 `Ctrl+Shift+Tab`/`Ctrl+Tab`, 양쪽 ZIP 식별 및 50개 UUID 순서, 명령 종료·직접 한계를 기록한다. 자식 종료를 확인하고 지정 fixture만 정리한다. Windows 키 소비, 설정, 외부 네트워크·설치·전달·소스 수정 및 의미 판정은 범위 밖이다.
