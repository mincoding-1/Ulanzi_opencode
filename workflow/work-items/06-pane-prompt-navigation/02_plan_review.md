# Phase 02 독립 Plan Review — 52개 통합 단축키

- 모드: `plan_review` · 최초 평가. 대상: [Plan 1](02_plan.md), SHA-256 `e64463ec6aa7cd7a18536213b008b9d5c337c3818e9bdd107512ebd3f5067fc1`. 승인 기준: [Conception 1](01_conception.md), SHA-256 `34e677a0552f8b8a0b4a1297638d8e87db9d630d679f1b2bd7477e5bbf8c0a44` 및 [_pipeline_state.json](_pipeline_state.json)의 2026-12-02 승인·정식 경로 기록(검토 시 SHA-256 `66b391eaae81472883778a735cb0ebbb72659e7a326e8f49ab96c96578a3883a`). 승인된 제품 기준과 활성 Coding OpenCode Profile 및 Manual30/60을 적용했다.
- 제품 Git 루트에는 아직 HEAD가 없어 [0.5.0 후보 소스 목록](../05-agent-navigation/04_candidate_WU-001.sha256)과 ZIP으로 기준을 식별했다. 목록 SHA-256 `3a18af8061cd8fe8849df53db1a57ce05230080adf03dd7eb3ba598a13053a5c`, 58개 항목 모두 재대조 일치. 실제 `Ulanzi_opencode-0.5.0.zip` SHA-256 `93088e9f3804805e0706084d3dc9484c2714ce2caed3ce307a78625210fd43fc`. OpenCode 근거는 Plan이 가리키는 v2.4.3 `4e517ca4987fd57daffef1b47dd16c31c165b114`의 호스트 보관 TS/Rust 소스다. SDK 체크아웃 HEAD `550ab80c69285ecf259bd494a7fff767c14f0c0f`를 읽기 대조했다.

## 차단 소견 — P1: 세션 고정/해제의 실행 가능 모드와 조기 반환 조건 누락

Conception은 `Ctrl+F`가 세션 목록에서 선택한 세션만 고정/해제할 것을 요구한다. Plan의 「키 효과 근거와 차단 조건」과 06행은 세션 목록 화면에서의 검증과 실제 모드 기록을 요구하지만, **그 목록이 열려 있어도 OpenCode 세션 탭이 활성화되면 해당 명령이 등록되지 않는다**는 전제와, 승인 범위 안에서 이를 충족할 수 없을 때의 사전 반환 시점을 정하지 않았다.

- TS: `packages/tui/src/component/dialog-session-list.tsx:256–262`에서 `hidden: sessionTabs.enabled()`다. `packages/tui/src/ui/dialog-select.tsx:194–195,487–491,549–556`은 숨겨진 액션을 표시만 생략하는 것이 아니라 모달 명령 구성에서 제외한다. `packages/tui/src/config/index.tsx:296,333–338`의 기본 auto는 Herdr 표지가 없는 환경에서 탭을 활성화한다.
- Rust: `packages/cli-rs/crates/tui/src/dialogs/session_list.rs:82–90`도 같은 조건이고 `packages/cli-rs/crates/ui/src/select.rs:1027–1035`는 숨겨진 액션을 등록에서 제외한다. `packages/cli-rs/crates/local/src/cli_config.rs:676–683,699–702`에 대응하는 auto 조건이 있다.
- 따라서 정확한 `Ctrl+F` 송신과 66프레임 전부를 확인해도 실제 대상 모드에서 고정/해제가 불가능할 수 있다. 이는 VS Code 선점 여부와 별개다. 현재 사용자 탭 모드는 관찰하지 않았으므로 실제 증상은 단정하지 않는다. 기존 탭 버튼의 회귀와 고정/해제를 한 모드에서 모두 입증할 수 있다고 가정해서도 안 된다. 예를 들어 TS의 인접 탭 명령은 `packages/tui/src/app.tsx:869–883`에서 탭 활성 상태를 요구한다.

**종결 근거:** Main은 후속 Plan에서 고정/해제의 지원 모드와 선택 대상, 기존 탭 동작을 관찰할 모드와의 관계, 사용자 대상에서 그 전제가 기존 승인 범위 내에 성립하는지의 조기 확인/반환 경계를 명시한다. Phase 03 수용 전에 실제 대상에서 사용할 수 있는 권한 내 경로를 식별할 수 없으면 모드·설정 또는 범위 선택을 사용자에게 돌린다. 별도 모드/설정 변경이 필요하면 기존 두 커스텀 키 권한으로 간주하지 않는다. Phase 06의 동일 ZIP 실기기 관찰에서는 해당 모드, 선택 세션만의 상태 변화와 VS Code 검색과의 구별이 남아야 한다. 키 프레임이나 무반응을 기능 성공으로 간주하거나, 고정을 무단으로 다른 동작으로 바꾸는 것은 종결이 아니다. Plan 단계에서 설치나 전체 실기기 시험까지 요구하는 것은 아니다.

## 나머지 검토 및 관찰 한계

- **Ctrl+I 조기 차단은 적절하다.** `packages/tui/src/config/keybind.ts:115–116`과 Rust `crates/ui/src/keymap/generated.rs:78–79`( `packages/cli-rs/` 기준)에서 기본값을 확인했지만, 확보 소스의 TS `app.tsx` 및 Rust `crates/tui/src/tabs/mod.rs:276–293`의 탭 명령 등록에는 이에 대응하는 실행 분기가 없고 명령 ID의 참조는 선언/생성 설정에서만 찾았다. 이 소스 범위 이상으로 모든 배포본에 부재한다고 단정하지 않는다. Plan은 구별 가능한 실제 대상 실행 경로 또는 앞으로 갈 방문 기록이 있는 사전 물리 키 관찰을 **03 수용 전** 요구하며, 근거가 없으면 구현·전달하지 않고 보류/대안을 사용자에게 반환한다. 키 인코딩, 일반 Tab, 인접 탭 이동 또는 기록 없는 상태의 무반응은 종결 근거가 아니다. 이 조건을 유지하면 Phase 02에서 실제 효과가 아직 없는 것은 그 자체로 추가 차단 사유가 아니다.
- **커스텀 키:** TS `routes/session/index.tsx:1392–1403`과 Rust `crates/tui/src/routes/session/scroll.rs:294–300`의 사용자 메시지 전용 분기를 확인했다. TS 기본값은 `none`이다. `Ctrl+Shift+F7/F8`가 지정 서버에 저장됐다는 것은 Main의 제한된 확인 기록이며 독립 재열람하지 않았다. 소스와 저장 기록은 실행 중 설정 적용, VS Code 통과 또는 Windows/D200H 효과를 입증하지 않는다. Plan은 초기 키보드 확인과 최종 동일 ZIP 실기기 관찰을 분리하고, 앞/뒤 시작점과 사용자 메시지만으로의 이동을 구별하며 충돌 시 자동 재매핑·반복을 금지한다. 다른 포커스/선택기/줄 이동/이름/이미지 동작은 인용된 소스에서 명령 경로를 확인했으며 실제 화면·입력 효과는 여전히 최종 관찰 대상이다.
- **단일 WU와 52/66:** 동일 설치·배치·복구 단위인 한 ZIP이 적절하다. 제품 `app.js`과 [0.5.0 독립 관찰 원본](../05-agent-navigation/validator-evidence/sim-01/received.json)에서 기존 단일 31·복합 10, `run` 41·`hotkey` 51을 대조했다. 승인 표상 신규는 단일 7·복합 4이므로 합계 단일 38·복합 14, `run` 52·`hotkey` 66(`38 + 2×14`)이다. 기존 관찰기 `scripts/observe-simulator.mjs`의 41/51은 현행 기준이지 새 실측값이 아니다. 수량만 맞아도 오매핑·순서 오류를 통과시킬 수 있어 04/05의 입력별 정확 값·순서·추가 송신·재조회 의무가 필요하며 Plan에 있다.
- **복구와 독립 관찰:** [0.5.0 Linux 통합 판단](../05-agent-navigation/05_integration_report.md), [독립 Validator 보고](../05-agent-navigation/05_validator_observation_sim-01.md), [사용자 보고](../05-agent-navigation/06_user_trial.md)의 범위를 구별했다. 기존 선언·매핑/서비스 UUID/설치 루트 보존, Studio 완전 종료, 배치 기록 및 0.5.0 한 폴더 백업·교체·복구는 적절한 경계다. 실제 배치 보존 또는 복구 성공은 SHA·CRC·합성 슬롯으로 증명되지 않는다. 05의 동일 최종 ZIP/고정 SDK Validator 관찰과 06 RUN 승인 후 동일 ZIP/지정 Windows·Studio·기기/실제 OpenCode 버전·모드에 귀속된 사용자 직접 관찰 및 별도 Validator 사실 보고가 각각 필요하다. Main이 단계별 증거를 판단하며 0.5.0의 포괄 성공 응답은 새 효과 또는 미확인 개별 결과를 대신하지 않는다.

## Disposition: `REVISION_REQUIRED`

다음 책임은 Main(Lead Engineer)이 P1을 닫는 후속 Plan 후보를 마련하고, 권한/지원 범위 변경이 필요하면 사용자에게 반환한 후 변경된 후보를 새 Inspector에게 제출하는 것이다(Manual30/60). 이 판정은 Plan 승인, Step/구현 수용 또는 베타/외부 효과 승인이 아니다.

읽기 전용으로 소스·ZIP 식별값·기존 근거만 확인했다. 계정 `cli.json`과 백업을 읽지 않았으며 런타임 실행, 빌드, 설치, 네트워크, Windows 시험, 제품/State/Git 변경은 하지 않았다. 새 scratch나 정리할 프로세스는 없다. 0.5.0 ZIP은 기준·복구가 끝날 때까지, 고정 소스·공유 SDK는 근거 참조 및 사용이 끝날 때까지 Main 소유로 유지한다. 기존 Work의 원본 관찰과 공식 판정은 보존한다.
