# 05 요청 sim-01 — 최종 ZIP의 시뮬레이터 통합 관찰

Main/Lead Engineer. [승인 Plan 1](02_plan.md), [검증 계약 V3](03_validation_contract_WU-001_attempt-002.md), [04 WU 기술 판정](04_impl_audit_WU-001.md). 제품 진입·실행 안내는 [제품 AGENTS](../../../AGENTS.md), [승인 기준](../../../docs/project/Architecture/README.md) 및 링크된 세 문서. 사용자 승인과 Beta RUN은 [_pipeline_state.json](_pipeline_state.json) 참조.

제품 명령 cwd: `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`. 최종 후보는 `04_candidate_WU-001.sha256`의 파일 집합(목록 자체 해시 `44edb662b8b6c7ed793c199c330dbf7f3f260527f1508946789b129d7843b7ce`)과 아래 ZIP이다. 대상: 고정 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`, 별도 루프백 임시 포트, Node `/home/ubuntu/.local/bin/node` v24.21.0, 기존 SDK simulator의 package-lock 설치본. 불일치나 필수 입력 누락 시 대체 명령/시도 없이 반환.

실행은 다음 두 명령을 순서대로 각 한 번(email/계정/시스템이나 제품 소스와 무관):

```sh
sha256sum -c workflow/work-items/01-basic-shortcuts/04_candidate_WU-001.sha256
```

```sh
/home/ubuntu/.local/bin/node scripts/observe-simulator.mjs /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/01-basic-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.1.0.zip e789f70195ed70065b1fea8399c70b525c2be583c4f707c284eafc9b31a8b893 /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/ulanzi-opencode-setup/project-foundation/run-01/sdk /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/01-basic-shortcuts/validator/sim-01/fixture
```

정확한 보고서: `05_validator_observation_sim-01.md`(이 Work 상대), 필요하면 같은 Work의 `validator-evidence/sim-01/`에 원시 수신 JSON 또는 보고서 내 정확한 발췌만 보존한다. 수신된 키별 배치와 routed run 응답, `hotkey`의 실제 값·순서·수량, 빌드와 타깃, 명령 시작/종료·상태, 제한을 기록한다. 후보 ZIP과 공유 SDK는 읽기 전용이다. Linux 전용이며 UI 드래그/Windows 입력을 하지 않는다. 생성 허용: 지정 validator run의 부모, 해당 fixture, 해당 보고서/증거 경로뿐이다. 자식 종료 관찰 후 해당 `sim-01/fixture`만 제거 가능, 프로세스 불명확하면 무차별 종료/제거하지 말고 상태와 경로를 전달한다. 재시도·배포·Windows 실행·설정 변경·판정은 금지한다.
