# Phase 03 독립 설계 재감사 — WU-001 / 0.5.0

- Mode: `step_design_audit` · Work: `05-agent-navigation`.
- 대상: [Step 2](03_step_WU-001_attempt-002.md) SHA-256 `21214c073982bb072fe218ad40a74be0ff8752e3608a576167451c7bdeebeb31`, [검증 계약 2](03_validation_contract_WU-001_attempt-002.md) SHA-256 `4c6964627aa2e98a1281550b11977e33a5791e67ebee4194f159b3d2dd55369d`. [Step 1](03_step_WU-001.md)의 DS-001–003과 [최초 계약](03_validation_contract.md)의 V1–V4는 직전 감사가 식별한 바이트 그대로이며, 이번 두 문서가 바꾼 R8 사전 근거만 교체해서 판단했다.
- 기준: [Conception 2](01_conception_attempt-002.md)와 [Conception 1](01_conception.md), [승인 Plan 2](02_plan_attempt-002.md) 및 [상속 Plan 1](02_plan.md). 두 Plan 해시는 [READY 판정](02_plan_review_attempt-002.md)과 일치했고, [상태의 승인 기록](_pipeline_state.json)은 정확한 Plan 2와 제한된 비공개 06을 연결한다. 승인된 제품 기준, 활성 Profile, Manual40/60을 적용했다.
- 직전 [첫 설계 감사](03_step_audit_WU-001.md)는 `STEP_DESIGN_NON_ACCEPTANCE`. 실제 재감사 사유는 같은 사용자 시험의 무실행 답변과 고정 소스 fixture가 새로 제출된 것이다. 첫 판정과 최초 사용자 기록을 보존한다.

## P1 — R8: 토글과 다른 명령 무실행은 뒷받침되나, 무선택의 근거는 아직 부족하다

**실제 대상의 사용자 보고.** [첫 기록](02_user_key_trial.md)은 기존 VS Code Remote 통합 터미널의 OpenCode v2.4.3에서 물리 키보드 `Ctrl+Alt+K`로 패널이 열렸다 닫혔다는 사용자 관찰이다. 무반응이나 열기 전용 동작과 구별된다. [후속 기록](02_user_key_trial_followup.md) SHA-256 `356095d4630a1e8936f337d24ca06fe9840091c7bf614f18eec3efca417d479c`에서 질문은 선택과 실행을 모두 물었지만, 답은 “다른 명령어는 실행되지 않았어. 계속 진행해”였다. 같은 시험의 다른 명령 실행 부재를 명시한 새 근거이며 재시험은 아니다. 다만 실행하지 않고 다른 명령 항목을 선택하는 효과가 있었다 해도 인용된 답과 모순되지 않는다. 단순한 패널 포커스나 기본 강조 표시를 금지하는 새 조건을 두는 것이 아니다. 현재 증거에서 사용자 창과 버전은 식별되지만, Rust/TS 등 실제 TUI 경로는 독립적으로 식별되지 않았다. Inspector가 실제 화면을 관찰한 것은 아니다.

**고정 소스의 증거 범위.** Main 보유 `.work/05-agent-navigation/lead-engineer/source-01/upstream/`의 v2.4.3 `4e517ca4987fd57daffef1b47dd16c31c165b114`에서 `packages/cli-rs/parity/fixtures/U.2/keymap.json`을 보관 아카이브의 동일 항목과 바이트 대조했다(SHA-256 `5af2133564cff3be00ee61aca06f76ecc83eee2b1c4ac058328bfa7900ce33ad`). 389–390행은 `defaults isolated`로 두 입력 인코딩 모두 `["which-key.toggle"]`을 기록한다. 단일 등록이라 다른 명령과의 경쟁을 재현하지 않는 사례다. `defaults all` 657–658행과 textarea 포커스가 있는 `defaults all` 932–933행도 토글 ID만 기록하므로, 다른 기본 바인딩을 함께 등록한 **키맵 모델**에서의 보조 근거는 있다.

그러나 같은 트리 `packages/cli-rs/parity/oracle/U.2-keymap/harness.ts:197–220,238–259`는 TS `Keymap.Provider`를 사용하되 실제 UI 핸들러 대신 등록한 ID를 `calls`에 추가하는 콜백을 쓴다. 패널을 열거나 닫은 후의 UI 상태를 검사하지 않는다. `packages/cli-rs/crates/ui/src/keymap/tests.rs:25–46,59–82` 역시 ID 기록 콜백으로 Rust 결과를 TS fixture와 비교하도록 작성되어 있다. 이 감사에서 그 테스트를 실행하지 않았다. `packages/tui/src/config/keybind.ts:299` 및 Rust `crates/ui/src/keymap/generated.rs:253`에 기본값은 있지만, 검토한 트리에서 실제 Which-Key 핸들러를 확인하지 못했다. 이는 사용자 토글 보고에 대한 반증이 아니다. 단일 디스패치 결과는 별도 키맵 콜백을 함께 호출하는 경우에는 반대 근거지만, **토글 핸들러나 UI에서 다른 명령을 선택하고 실행하지 않는 경우**는 구별하지 못한다. 사용자 보고와 fixture를 결합해도 그 구별이 남는다.

**닫힘 조건과 반환.** [Plan 2:7](02_plan_attempt-002.md#which-key-r8-설계-근거와-최종-zip을-구분)은 03 수용 전에 실제 대상에 적용되는 실행·토글 경로 또는 같은 사용자 환경에서의 토글과 무선택·무실행 관찰을 요구한다. Main/Lead Engineer는 같은 시험에서 사용자가 확인할 수 있었던 명령 선택 여부를 명확히 하거나, 실제 대상 모드와 연결되는 실행 경로로 두 상태에서 패널 토글만 일어남을 뒷받침해야 한다. 사용자가 이미 관찰한 범위를 확인하는 데 재입력이나 새 보고 형식은 필요 없다. 해당 근거를 승인 범위 안에서 확보할 수 없다면 R8 제외 또는 목표 환경 변경을 사용자에게 반환한다. 키맵 단일 ID나 미래 06을 빠진 03 근거로 대체하거나, 41개 설계 및 이에 의존하는 구현·전달을 진행하는 것은 닫힘이 아니다. 최종 동일 ZIP의 D200H 양방향 토글과 다른 명령 무선택·무실행은 별개 의무로 남는다.

## 나머지 검증 기준

- R1: 현 소스 `app.tsx:776–782`의 Commands 열기는 알려진 VS Code 빠른 열기 선점을 해결하지 않는다. 상속 DS-001/003·V4와 Plan 2의 사용자 전용 설정, 최종 ZIP에서 터미널 Commands와 에디터 Quick Open을 별개 확인, 무선택·무실행 및 결과 불명 시 중단 조건은 유지된다. 사전 전달은 미확인이고 Plan은 이를 별도 03 차단으로 정하지 않았다.
- R2/R5/R9: 고정 `routes/session/index.tsx:1534–1565`, `app.tsx:870–884`와 대조해 닫힌 picker의 실제 하위 에이전트 탭, `parentID` 복귀, 탭 모드의 A–B–C 양방향을 구별하도록 유지했다. 좌우 하위 이동 R3/R4는 범위 밖이다. R6/R7은 `routes/session/index.tsx:1048–1089`의 한 줄·페이지·Half page 차이에 맞춰 V4의 방향별 중간 시작점과 같은 버전 비교를 유지하며 픽셀을 고정하지 않는다.
- R10 및 04/05: 제품 Git에 HEAD는 없으며 [0.4.0 목록](../04-session-shortcuts/04_candidate_WU-001.sha256) 53개와 현재 파일의 체크섬 일치를 확인했다. `manifest.json`/`app.js`의 35개 기준, 두 일반 탭 요청만 교체하고 단일 여섯 개를 추가하는 산식, 같은 소켓·토큰과 120/750ms 경로 및 lock의 `ws` 8.23.1은 직전 평가에 적용된 것과 같다. 41개 액션/51개 요청은 **검증할 기대치**다. SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`의 `activeKeys` 저장과 제품 `scripts/observe-simulator.mjs`의 재조회는 합성 배치 관찰 근거다. 동일 0.4.0 복구 ZIP의 해시 `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b`를 확인했다. 04 후보 ZIP/루프백 회귀, 05 최종 대상 Validator 사실 및 Main 판단, 06 동일 ZIP의 사용자 효과·배치·복구 확인은 모두 나중에 해당 대상에서 해야 한다. 다른 설계 차단은 확인하지 않았다.

## Disposition: `STEP_DESIGN_NON_ACCEPTANCE`

다음 책임은 Main/Lead Engineer가 승인 Plan 2에 따라 R8 사전 근거의 남은 구별을 해소하거나 사용자에게 범위·환경 결정을 반환하는 것이다. 이 판정은 R8 기능 부재, 0.5.0 구현 실패, Windows/D200H 적용 또는 전달 판단이 아니다. 문서·파일·소스와 체크섬을 읽기 전용으로 대조했다. 설치, 네트워크, 빌드, 테스트, Node/npm, 시뮬레이터, Windows·설정 조작은 하지 않았다.

실행 인계: `.work/05-agent-navigation/inspector/step-02/`는 생성하지 않았고 남은 Inspector 프로세스나 정리 대상은 없다. Main 소유 `.work/05-agent-navigation/lead-engineer/source-01/`의 아카이브와 추출물은 인용한 근거를 보존하고 의존 판정이 끝날 때까지 남긴다. Main 소유 `.work/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip`은 기준 대조 및 복구에 필요한 동안 유지한다. 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 인수 Main이 사용·참조 종료와 대체 환경을 확인한 뒤 정리한다.
