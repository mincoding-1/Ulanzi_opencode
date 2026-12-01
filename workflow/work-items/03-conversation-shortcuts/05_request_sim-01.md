# 05 요청 sim-01 — 0.3.0 최종 ZIP

Main/Lead Engineer · [승인 Plan 2](02_plan_attempt-002.md)와 [Plan 1](02_plan.md), [V3](03_validation_contract.md), [04 기술 확인](04_impl_audit_WU-001.md), [권한](_pipeline_state.json). 제품 실행 환경은 [제품 AGENTS](../../../AGENTS.md)에 있다.

제품 cwd `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`. 최종 후보 목록 해시 `47422108085e65b4ab6bf7f045fa987bc3b5d41ddc721a6f1923ff00b3999934`. 기존 0.2.0 ZIP 해시 `1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b`; 새 ZIP `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1`. 아래 정확한 3개 명령을 제품 cwd에서 순서대로 각 1회 실행한다. 입력 불일치 시 추가 명령이나 재시도 없이 사실을 보고한다.

```sh
sha256sum -c workflow/work-items/03-conversation-shortcuts/04_candidate_WU-001.sha256
```

```sh
set -o pipefail; for zip in /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/02-navigation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.2.0.zip /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/03-conversation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.3.0.zip; do sha256sum "$zip" && unzip -p "$zip" com.ulanzi.opencode.ulanziPlugin/manifest.json | jq -ce '{Version,UUID,existing:(.Actions[0:8]|map(.UUID))}' || exit 1; done
```

```sh
/home/ubuntu/.local/bin/node scripts/observe-simulator.mjs /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/03-conversation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.3.0.zip b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1 /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/ulanzi-opencode-setup/project-foundation/run-01/sdk /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/03-conversation-shortcuts/validator/sim-01/fixture
```

Linux Node v24.21.0, SDK 고정 `550ab80c69285ecf259bd494a7fff767c14f0c0f`, 기존 시뮬레이터 설치 lock, 격리 루프백만. 보고서 `05_validator_observation_sim-01.md`와 수신 자료 `validator-evidence/sim-01/received.json`만 Work에 작성할 수 있다. 매니페스트 ID 비교, 실제 Simulator에서 다시 읽은 18개 배치별 `run`, `hotkey` 값·순서·수량과 추가 요청 유무, 명령 시간/종료를 사실로 기록한다. 정리는 자식 종료 확인 후 지정 `sim-01/fixture`만 허용하며, 부모 생성은 가능하다. 양 ZIP/공유 SDK 읽기 전용. Windows 키 입력, 클립보드, 네트워크·설치·배포·소스 수정·판정은 범위 밖이다.
