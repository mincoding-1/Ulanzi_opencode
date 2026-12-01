# 05 요청 sim-01 — 0.2.0 최종 ZIP의 배치·프레임

Main/Lead Engineer. [승인 Plan 2](02_plan_attempt-002.md) 및 [Plan 1 상속](02_plan.md), [계약 2](03_validation_contract_WU-001_attempt-002.md)와 [V3](03_validation_contract.md), [04 감사](04_impl_audit_WU-001_attempt-002.md), [승인·권한](_pipeline_state.json). 제품 [AGENTS](../../../AGENTS.md) 및 [제품 기준](../../../docs/project/Architecture/README.md)을 직접 읽는다.

정확한 cwd `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`. 후보 목록 `04_candidate_WU-001_attempt-002.sha256`의 SHA-256은 `57d2358b5d1661ee3732a16f96c9411025464f3f13c92700762f1fcd742c5185`. 후보와 이전 비교 ZIP은 아래 명령의 두 파일이다. Linux Node `/home/ubuntu/.local/bin/node` v24.21.0, SDK HEAD `550ab80c69285ecf259bd494a7fff767c14f0c0f` 및 설치된 시뮬레이터 lock 의존성, 임시 루프백 포트만 사용한다.

지정 명령은 아래 순서로 각 한 번. 신원 불일치나 실행 불가하면 대체·재시도하지 않는다.

```sh
sha256sum -c workflow/work-items/02-navigation-shortcuts/04_candidate_WU-001_attempt-002.sha256
```

```sh
for zip in /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/01-basic-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.1.0.zip /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/02-navigation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.2.0.zip; do sha256sum "$zip" && unzip -p "$zip" com.ulanzi.opencode.ulanziPlugin/manifest.json | jq -ce '{Version,UUID,existing:(.Actions[0:3]|map(.UUID))}' || exit 1; done
```

```sh
/home/ubuntu/.local/bin/node scripts/observe-simulator.mjs /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/02-navigation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.2.0.zip 1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/ulanzi-opencode-setup/project-foundation/run-01/sdk /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/02-navigation-shortcuts/validator/sim-01/fixture
```

보고서 `05_validator_observation_sim-01.md`는 Work 상대 경로. 실제 버전·서비스 ID·기존 3개 ID, ZIP 해시(0.1.0 기준 `e789f70195ed70065b1fea8399c70b525c2be583c4f707c284eafc9b31a8b893`), 새 연결이 읽은 서로 다른 8개 배치에서 각각의 `run`/수신 키 값·순서·수량 및 추가 입력, 시작·종료·상태와 한계를 기록한다. 스크립트 출력 JSON은 `validator-evidence/sim-01/received.json`에 보존 가능. 시뮬레이터는 Windows 배치 이관·TUI 실제 효과를 관찰하지 않는다. 지정 fixture의 부모 생성과 위 경로의 fixture/프로세스/보고서 및 증거만 허용한다. 양쪽 ZIP/공유 SDK는 읽기 전용. 자식 종료 확인 뒤 지정 `sim-01/fixture`만 제거 가능하며, 불확실하면 잔류를 보고한다. Windows 접근, 설치·배포·네트워크, 추가 재실행, 제품 수정, 의미 판정은 하지 않는다.
