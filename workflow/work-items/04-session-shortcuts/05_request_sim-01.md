# 05 요청 sim-01 — 0.4.0 최종 ZIP

Main/Lead Engineer · [승인 Plan 3](02_plan_attempt-003.md) 및 상속 Plan 1/2 · [V3](03_validation_contract_WU-001_attempt-003.md) · [04 기술 판단](04_impl_audit_WU-001.md) · [권한](_pipeline_state.json). 제품 [AGENTS](../../../AGENTS.md)와 승인 제품 기준 적용.

제품 cwd `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`. 후보 파일 목록의 SHA는 `d1aebda3f3c9694338ae17b645363e06be46ad3fef551b466cf788e921c93b1f`; 비교 ZIP `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1`; 실행 ZIP `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b`. 입력 불일치나 실행 불가 시 대체·재시도하지 않는다. 아래 명령을 정확히 순서대로 각 1회 실행한다.

```sh
sha256sum -c workflow/work-items/04-session-shortcuts/04_candidate_WU-001.sha256
```

```sh
set -o pipefail; for zip in /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/03-conversation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.3.0.zip /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip; do sha256sum "$zip" && unzip -p "$zip" com.ulanzi.opencode.ulanziPlugin/manifest.json | jq -ce '{Version,UUID,existing:(.Actions[0:18]|map(.UUID))}' || exit 1; done
```

```sh
/home/ubuntu/.local/bin/node scripts/observe-simulator.mjs /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip 0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/ulanzi-opencode-setup/project-foundation/run-01/sdk /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/04-session-shortcuts/validator/sim-01/fixture
```

Node v24.21.0과 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`의 설치된 lock 의존성만 사용한다. 지정 fixture 및 부모, 격리 루프백 자식, 보고서 `05_validator_observation_sim-01.md` 및 수신 JSON `validator-evidence/sim-01/received.json`만 작성 가능. 두 ZIP과 실제 기존 18개 ID, 35개 재조회 배치/응답 및 각 키 값·순서·총량(예상 45)과 추가 프레임, 명령 시각과 종료를 기록한다. 기존 V0는 03 승인 문서의 소스 읽기 근거이며 여기서 런타임 소비를 주장하지 않는다. 자식 종료 확인 후 지정 `fixture`만 제거한다. Windows·클립보드·절차 실행·네트워크·설치·배포·소스 변경·의미 판정은 하지 않는다.
