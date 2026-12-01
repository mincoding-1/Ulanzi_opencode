# Phase 02 독립 검토 — Plan 3 / R8 관찰 시점 변경

- Mode: `plan_review` · Work: `05-agent-navigation` · WU-001.
- 대상: [Plan 3](02_plan_attempt-003.md), SHA-256 `7361a637ab5cf14ae0c18fc2265053fe3debac08c0ba2ba3cd10fae9f18157dd`. 상속 [Plan 2](02_plan_attempt-002.md) `b8c585cf03377b3e1814fc22fc246c7cb70be57cdcce5f939bbe6b2306de173b`와 [Plan 1](02_plan.md) `64c987878b7511f451e68ff4283207b3322e0ce925ab5ba15da73b36101f18e6`은 [직전 READY 판정](02_plan_review_attempt-002.md)의 식별과 일치한다. [상태](_pipeline_state.json)의 현행 승인은 Plan 2 및 제한된 비공개 06 RUN에 대한 것이다. Plan 3:3이 인용한 사용자의 변경 방향 선택은 검토 후 정확한 수정 Plan에 대한 승인과 구별한다.
- 기준: [승인 Conception 2](01_conception_attempt-002.md), [상속 Conception 1](01_conception.md)의 R8 및 효과/권한 경계, [승인 제품 기준](../../../docs/project/Architecture/README.md)과 그 소유 문서, 활성 Profile 및 Manual30/55/60. 재검토 사유는 의무 관찰의 단계가 실질적으로 변경된 점이다. [Step 2 감사](03_step_audit_WU-001_attempt-002.md)의 `STEP_DESIGN_NON_ACCEPTANCE`는 Plan 2 기준의 확정 판단으로 그대로 남는다.

## R8 근거와 그 한계

- [최초 사용자 기록](02_user_key_trial.md)의 v2.4.3 VS Code Remote 통합 터미널 내 물리 키보드 `Ctrl+Alt+K` 열림·닫힘 보고는 무반응이나 열기 전용 결과와 구별된다. [후속 기록](02_user_key_trial_followup.md)의 “다른 명령어는 실행되지 않았어”는 **같은 시험**의 무실행 보고이지 별도 재시험이나 무선택 확인이 아니다. 선택만 일어나고 실행되지 않아도 이 두 답이 가능하다. Plan 3:3,7은 선택 여부를 기억하지 못한다는 답을 근거로 이를 미확인으로 유지한다. 실제 Rust/TS 등 사용자 TUI 구현 경로는 확인되지 않았고, Inspector가 화면을 직접 보거나 동일 ZIP/D200H 동작을 관찰한 것이 아니다.
- 로컬의 고정 v2.4.3 `4e517ca4987fd57daffef1b47dd16c31c165b114`에서 `packages/tui/src/config/keybind.ts:299` 및 `packages/cli-rs/crates/ui/src/keymap/generated.rs:253`의 기본 바인딩을 확인했다. 보관 아카이브와 추출본의 `packages/cli-rs/parity/fixtures/U.2/keymap.json` SHA-256은 `5af2133564cff3be00ee61aca06f76ecc83eee2b1c4ac058328bfa7900ce33ad`로 일치한다. 389–390행의 격리 사례뿐 아니라 657–658행 및 932–933행의 전체 등록 사례에서도 두 키 인코딩의 기록은 `which-key.toggle` 하나다. 그러나 TS `parity/oracle/U.2-keymap/harness.ts:197–220,238–259`와 Rust `crates/ui/src/keymap/tests.rs:25–46,59–82`는 실제 UI 핸들러 대신 호출 ID를 기록한다. 이는 키맵 디스패치 모델의 보조 근거이지 실제 패널/명령 선택 상태나 런타임 동일성의 근거가 아니다. 검토한 TS/Rust UI 소스에서 이 ID의 실제 토글 핸들러를 확립하지 못했지만 사용자 보고의 반증은 아니다. 패리티 검사를 실행하지 않았다.

## 변경된 관찰 의무 평가

- **03:** Plan 3:7은 Plan 2:7 전체를 과거에 충족했다고 주장하지 않는다. 사용 환경에서 관찰한 실제 토글·다른 명령 무실행을 선행 근거로 남기고, 확인되지 않은 **무선택 한 항목만** 최종 06 필수 관찰로 옮긴다. 사용자 런타임/모드 변경 또는 토글·무실행의 상충 자료 발생 시 근거 적용을 재평가한다. 이는 검증하지 않은 효과의 수용이나 임의의 사전 입력 반복이 아니다. 승인 제품 헌법의 대상·입력 확정 및 불명 결과의 무자동 반복과 양립한다.
- **04/05:** 제품 Git에는 HEAD가 없고 [0.4.0 기준 목록](../04-session-shortcuts/04_candidate_WU-001.sha256)의 53개 파일이 현재 파일과 일치한다. 기존 `app.js:42–59,65–80`은 알려진 `run`을 단일 토큰으로 처리하며 단일 키 경로에서 `hotkey` 요청 하나를 보낸다. 이 소스는 후보의 `Ctrl+Alt+K` 단일 요청 관찰을 계획할 근거다. Plan 3:11의 후보 패키지/루프백과 합성 배치에서 다른 요청이 없음을 확인하는 의무는 플러그인의 추가 입력을 구별하되, Windows 전달이나 한 요청으로 OpenCode 내부에서 생기는 선택·실행을 증명하지 않는다.
- **06:** 같은 최종 ZIP의 D200H 입력에서 사용자가 확인된 닫힘·열림 상태 각각에서 한 번씩 눌러 양방향 토글 및 다른 명령 **무선택·무실행**을 명시적으로 확인한다. 패널이 닫히지 않거나, 토글하더라도 다른 명령을 선택하거나 실행하면 이 기준은 성립하지 않는다. 첫 결과가 불명확하면 반복하지 않으며, 미관찰이나 의도 외 효과는 R8 및 전체 베타 수용을 막는다. 사전 키보드 보고·키맵 모델·05 전달 프레임은 이를 대체하지 않는다. 상속 Plan 2:19의 동일 ZIP 출처·실제 환경과 모드·사용자의 초기 상태 및 효과/미시험 기록 → 정확한 최종 대상에 대한 제한된 Validator 사실 관찰 → Main 판단도 유지된다. 변경은 필요한 최종 효과의 면제나 인계 이후로의 이월이 아니다.
- 나머지 승인 의미는 달라지지 않는다. 기존 35개 및 신규 6개, 일반 탭 `Alt` 복원, 좌우 하위 이동 제외, `Ctrl+P` 사용자 전용 설정, 비공개 동일 ZIP 및 사용자 직접 교체/복구와 Windows 해시 미요구는 상속 Plan 그대로다. 변경 없는 관찰 의무의 계획 근거는 직전 Plan 리뷰를 적용했다. 기존 복구 ZIP의 SHA-256은 `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b`와 일치한다.

## Disposition: `READY_FOR_USER_DECISION`

변경된 Plan은 사전 근거의 한계를 인정하면서 보호된 최종 효과를 직접 판별할 수 있게 남긴다. 이 한정된 변경에서 준비도를 막는 결함은 확인하지 않았다. 다음 책임은 Main/Lead Engineer가 Manual30과 Profile에 따라 검토된 정확한 Plan 3을 사용자 결정에 올리는 것이다. 승인 후에만 변경된 Plan을 기준으로 후속 Step/검증 계약을 마련하고 새 Inspector의 03 판단을 받는다. 이전 미수용은 소급 변경하지 않으며, 후속 03 수용 전 구현·전달을 진행하지 않는다. 본 판정은 Plan 승인, 설계 수용, R8 실기기 호환 또는 베타 실행/수용의 판단이 아니다.

실행 인계: 읽기 전용 소스·문서·체크섬 대조만 수행했다. 제품 코드/상태 수정, 런타임·시험·빌드·설치·네트워크·Windows 작업은 없었다. `.work/05-agent-navigation/inspector/plan-03/`은 생성하지 않았고 남은 Inspector 프로세스나 정리 대상은 없다. Main 소유 `.work/05-agent-navigation/lead-engineer/source-01/`과 상속 근거 `.work/04-session-shortcuts/lead-engineer/source-01/`은 의존 판정·재현에 필요한 근거를 보존하고 참조가 끝난 뒤 Main이 정리한다. Main 소유 `.work/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip`은 기준 대조·복구에 필요한 동안 유지한다. 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 인수 Main이 사용·참조 종료와 대체 환경을 확인할 때까지 보존한다.
