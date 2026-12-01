# Phase 03 독립 설계 감사 — WU-001 / 0.5.0

- Mode: `step_design_audit` · Work: `05-agent-navigation` · 최초 Step 감사.
- 대상: [Step 1](03_step_WU-001.md) SHA-256 `4658c134c6595708c98409949f5b6b6ff22e7806530870bb86892165ca1faaad`, [검증 계약](03_validation_contract.md) SHA-256 `286b09317b3158797d8474b5989ece4576b2666abb30c0f745037c25e7013f86`.
- 기준: [Conception 2](01_conception_attempt-002.md)와 [상속 Conception 1](01_conception.md), [승인 Plan 2](02_plan_attempt-002.md) `b8c585cf03377b3e1814fc22fc246c7cb70be57cdcce5f939bbe6b2306de173b` 및 [상속 Plan 1](02_plan.md) `64c987878b7511f451e68ff4283207b3322e0ce925ab5ba15da73b36101f18e6`. 두 Plan 체크섬을 [READY 판정](02_plan_review_attempt-002.md)과 대조했다. [상태 기록](_pipeline_state.json)은 그 Plan과 제한된 비공개 RUN에 대한 사용자 승인을 인용하며, READY나 사용자 승인이 03 기술 근거를 대신하지 않는다. 제품 기준·활성 Profile·Manual40/60을 적용했다.

## P1 — R8 사전 근거가 토글은 뒷받침하지만 무선택·무실행까지 뒷받침하지 않는다

[사전 사용자 기록](02_user_key_trial.md) SHA-256 `718cf990e7bb0946441a5134d4252677b88bacf5f497ecd548d92ac027475fd6`에서 사용자는 기존 VS Code Remote 통합 터미널의 OpenCode에서 키보드 `Ctrl+Alt+K`로 도움말이 “열리고 닫혔어”라고 답했고, 그 버전을 `2.4.3`으로 확인했다. 이 결과는 무반응이나 열기 전용 동작과 구별되는 사용자 보고다. 다만 해당 답은 명령 선택·실행의 부재를 확인하지 않으며 기록도 이를 명시한다. 실제 시험 창은 식별되지만 구체 TUI 모드는 그 인용 응답에 따로 특정되지 않았다. 토글과 동시에 다른 명령이 선택/실행되었어도 같은 답이 가능하다. 승인 문구나 버전 문자열에서 부수 효과의 부재를 추론할 수 없다.

Plan 2:7은 **03 수용 전** 실제 대상 버전·모드에 맞는 소스 실행·토글 경로 또는 동일 환경의 키보드 관찰을 요구하며, 키보드 경로에는 별도 열림/닫힘과 **명령 선택·실행 없음**이 포함된다. 고정 v2.4.3(`4e517ca4987fd57daffef1b47dd16c31c165b114`) `packages/tui/src`를 대조하니 `config/keybind.ts:299–309`에서 관련 기본 바인딩은 찾았지만 이 트리에서 실제 Which-Key 실행 경로는 확립하지 못했다. 이는 사용자 토글 보고와 모순되거나 배포 런타임 전체에 기능이 없다는 뜻이 아니다. DS-001:17의 토글 인용만으로 03 조건 전부는 충족되지 않는다. V4에 동일 최종 ZIP의 D200H 토글 양방향과 무선택·무실행을 둔 것은 맞지만, 별개인 06을 03의 빠진 근거로 사용할 수 없다.

**반환:** Main/Lead Engineer가 승인 Plan 내 사전 근거를 해소한다. 기존 관찰에 대해 실제 대상 모드와 두 입력에서 명령을 선택·실행하지 않았는지 사용자가 확인할 수 있는 범위를 명확히 하거나, 해당 대상에 적용되는 실행·토글 경로를 근거로 제시한다. 기존 입력을 다시 누르게 할 필요는 없으며 확인되지 않은 효과를 없었다고 기록하지 않는다. 적용 근거를 확보할 수 없으면 승인 Plan대로 범위/환경 선택을 사용자에게 반환한다. 근거가 바뀐 정확한 설계/계약은 후속 독립 감사로 판단한다. 이 상태에서는 41개 설계 수용 및 그에 의존하는 구현·전달을 진행하지 않는다.

## 나머지 설계·검증 범위

- **R1:** 고정 소스의 `config/keybind.ts:57`, `app.tsx:776–782`, `component/command-palette.tsx:30–33`은 명령 메뉴 열기와 선택에 따른 실행을 구별한다. [로드맵](../../../docs/project/roadmap.md)의 VS Code Quick Open 선점은 이 소스로 해소되지 않는다. DS-001/003과 V4는 사용자 전용 터미널 포커스 설정, 동일 최종 ZIP의 D200H 터미널 Commands만 열림 및 별도 에디터 Quick Open 보존, 선점/불명 시 중단을 유지한다. 설치 전 사용자 키보드 전달 관찰이 없으면 미검증이지 03 차단을 별도로 요구하는 Plan 조건은 아니다. Main·플러그인·Validator는 설정에 접근하지 않는다.
- **R2/R5/R9 및 제외:** `config/keybind.ts:113–114,139–142`, `routes/session/index.tsx:1534–1565`, `routes/session/composer/tabs.ts:37–42`, `app.tsx:870–884`를 대조했다. `Down`은 상황에 따라 여는 탭이 달라지는 토글이므로 닫힌 picker·상위 세션·하위 에이전트 및 경쟁 입력 없는 상태에서 하위 탭 표시와 무선택/프롬프트 불변을 확인해야 한다. `Up`은 `parentID`가 있는 하위 세션에서 알려진 상위로 복귀하며 삭제·중단과 구별한다. 두 일반 탭 UUID를 유지하고 탭 사용 상태에서 `Alt+Up`/`Alt+Down`을 B에서 A/C로 별개 확인하는 것이 반대 방향과 VS Code 탭 불변을 판별한다. 보류된 하위 좌우 이동은 키 정의가 있어도 제품 범위 및 수용 항목이 아니다. 플러그인은 포커스나 OpenCode 화면 상태를 감지·보정하지 않는다.
- **R6/R7:** `config/keybind.ts:188–189`, `routes/session/index.tsx:1048–1089`의 한 줄 `±1`, 일반 Page `±height/2`, Half page `±height/4`는 다르다. V4의 방향별 비교 가능한 중간 시작점과 같은 버전 Half page 비교는 방향만 맞는 한 줄/일반 페이지를 성공으로 보지 않는다. 특정 Windows 픽셀 수는 판정 조건이 아니다.
- **R10 / 04·05 / DS-002·003:** 제품 Git에 HEAD가 없다. [0.4.0 후보 목록](../04-session-shortcuts/04_candidate_WU-001.sha256)의 53개 현재 파일이 일치했다. `manifest.json` 진입점 `app.js`, 35개 고유 UUID/아이콘과 `app.js`/독립 기대 목록의 2프레임 10개·단일 25개를 정적으로 대조했다. 이전/다음 두 단일 요청만 치환하고 단일 여섯 개를 추가하면 41개(`10+31`)이며 `10×2+31=51`이다. 이는 [선행 35/45 관찰](../04-session-shortcuts/05_integration_report.md) 및 핀 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`의 `server/clients.js`와 `scripts/observe-simulator.mjs`의 `activeKeys` 저장/새 deckClient 재조회/개별 요청 대조에 들어맞는 **예상치**다. V3는 정확한 ZIP의 41개 합성 배치와 주문별 값·순서·수량 및 추가 전송을 확인해야 하며 물리 슬롯이나 TUI 소비가 아니다. `app.js`의 알려진 `run`, 같은 OPEN 소켓·단일 토큰, 120ms 후속 간격, 750ms 제한, 오류/닫힘 취소, 늦은 콜백 무시·무큐잉·무자동 재시도와 `test/shortcuts.test.mjs`/`test/fault.cjs`를 읽었다. V1은 후보 ZIP 엔트리에서 이 경계와 제외·중첩·회복을 재검증한다. V2는 네 실제 버전 값 `0.5.0`, 자원·경로, 잠긴 `ws` 8.23.1, 두 빌드의 SHA/CRC 및 복구 대조를 유지한다. [0.4.0 복구 ZIP](../04-session-shortcuts/06_delivery.md) SHA-256 `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b`를 확인했다. 같은 최종 다운로드의 기존 배치·동작 및 단일 폴더 교체/복구는 Windows 사용자 증거가 필요하다. 이전 포괄적 사용자 보고로 대신할 수 없다.

## Disposition: `STEP_DESIGN_NON_ACCEPTANCE`

다음 책임은 Main/Lead Engineer의 R8 설계 근거 해소 또는 Plan이 정한 사용자 반환이다. 다른 필수 검증의 실제 성공, 0.5.0 ZIP 존재/정확성, Linux/Windows 실행, Studio·D200H 적용이나 키 전달, 06 수용을 판단하지 않았다. 읽기 전용 소스·문서·체크섬 대조 외에 설치, 빌드, 테스트, Node/npm, 시뮬레이터, 네트워크, Windows/설정 조작을 실행하지 않았다.

Inspector scratch `.work/05-agent-navigation/inspector/step-01/`은 생성하지 않았고 남은 Inspector 작업·프로세스·정리 대상은 없다. `.work/05-agent-navigation/lead-engineer/source-01/`은 Main이 소스 근거와 의존 감사가 남는 동안, `.work/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip`은 Main이 기준 대조·복구가 필요한 동안 유지한다. 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 인수 Main이 사용·참조 종료 및 대체 환경을 확인한 뒤 정리한다. 삭제 전에 의존 관찰 근거를 보존한다.
