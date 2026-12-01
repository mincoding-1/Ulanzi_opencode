# Phase 02 독립 검토 — 41개 통합 단축키 Plan 2

- Mode: `plan_review` · Work: `05-agent-navigation`.
- 대상: [Plan 2](02_plan_attempt-002.md), SHA-256 `b8c585cf03377b3e1814fc22fc246c7cb70be57cdcce5f939bbe6b2306de173b`, 및 변경되지 않은 상속 [Plan 1](02_plan.md), SHA-256 `64c987878b7511f451e68ff4283207b3322e0ce925ab5ba15da73b36101f18e6`. 직전 [Plan 1 판정](02_plan_review.md)은 `REVISION_REQUIRED`. 이번 재검토의 근거는 R8의 설계 차단·토글 판별, R1의 전달·반환 조건과 R6/R7·06 최종 관찰 의무의 실질 변경이다. 상속 문서의 해당 구절은 Plan 2의 조건으로 대체하여 판단했다.
- 기준: [승인 Conception 2](01_conception_attempt-002.md), [상속 Conception 1](01_conception.md), [키 호환성 확인](01_key_compatibility.md), [승인 제품 기준](../../../docs/project/Architecture/README.md)과 그 소유 문서, 활성 Profile 및 Manual30/55/60. 사용자 결정은 정식 Work, 신규 6개와 기존 35개(일반 두 탭 ID 유지·`Alt` 복원), 좌우 하위 세션만 보류다. Plan과 제한된 06 RUN은 아직 사용자 승인 대상이다.

## 직전 P1 판단

1. **R8 Which-Key — 계획상 해소, 기능은 미확인.** 로컬에 보관된 v2.4.2(`fc31a485…`)와 v2.4.3(`4e517ca4…`)의 `packages/tui/src`에서 `which-key`/`ctrl+alt+k` 표기는 각각 `config/keybind.ts:298–308`/`:299–309`에만 확인했다. 이 범위의 키 정의는 실행 등록, 실제 사용자 버전·모드 또는 바이너리의 동작을 확증하지 않는다. Plan 2:7은 실제 사용자 대상의 실행·토글 경로 또는 동일 대상의 키보드 관찰을 **03 설계 수용 전** 요구한다. 관찰 경로는 닫힘→열림과 확인된 열림→닫힘을 별도로 구별하고 명령 선택·실행을 금지하므로, 열기 전용 기능은 통과할 수 없다. 첫 결과가 불명이면 두 번째 입력으로 넘어가지 않는다. 근거 부족·충돌 시 41개 설계와 그에 의존하는 구현·전달을 막고, 승인 범위 내에서 해소할 수 없으면 Main이 사용자에게 범위/환경 결정을 반환한다. 동일 ZIP의 D200H 양방향 결과는 06에서 별도로 필요하다. 키표나 Linux 프레임만으로 어느 조건도 충족되지 않는다.
2. **R1 전달 및 최종 효과 검증 — 계획상 해소.** [로드맵](../../../docs/project/roadmap.md)의 사용자 환경에는 VS Code 빠른 열기 선점이 보고되어 있다. v2.4.2 `app.tsx:775–781`의 OpenCode 메뉴 열기와 `component/command-palette.tsx:30–33`의 별도 선택·실행 경로는 구별할 결과의 근거이지, 해당 환경의 키 전달 증거가 아니다. Plan 2:11–13은 기존 사용자 창에서 설치 전 키보드로 터미널과 에디터를 구별할 지점을 정하고, 불가 시 미검증으로 남긴다. 필요한 설정은 사용자만 터미널 포커스 범위에서 결정·수행한다. 최종 ZIP에서는 D200H 입력으로 터미널의 Commands 메뉴만 열림과 에디터의 기존 빠른 열기 보존을 별도로 요구한다. 두 조건이 성립하지 않으면 R1/06을 수용하지 않고 Main이 사용자에게 반환한다. **R6/R7:** v2.4.2 `routes/session/index.tsx:935–976`은 한 줄(`±1`), 일반 페이지(`±height/2`), Half page(`±height/4`)를 분리한다. Plan 2:17의 충분히 긴 대화·중간 시작점·방향별 기준과 같은 버전의 Half page 비교는 방향만 맞는 한 줄 또는 일반 페이지를 배제하며, 구별 불가 시 미확인이다. **06 증거:** Plan 2:19는 동일 최종 ZIP 출처, 사용자 환경·버전·모드, 기능별 초기 상태·결과·미시험을 연결하고, Main의 비어 있지 않은 정확한 최종 대상 요청 → Validator의 서버 ZIP 및 제공된 사용자 관찰에 대한 사실·간접 한계 보고 → Main 판단을 명시한다. 사용자 직접 관찰을 Validator의 Windows 직접 실행으로 바꾸지 않으며, Linux/05·포괄적 성공 응답으로 대체하지 않는다.

## 상속 근거와 한계

제품 Git은 HEAD가 없으며 [0.4.0 목록](../04-session-shortcuts/04_candidate_WU-001.sha256)의 53개 파일과 현재 작업 파일의 체크섬 일치를 다시 확인했다. 매니페스트의 `app.js` 진입점과 35개 고유 Action UUID, `app.js`의 일반 이전/다음 현재 값 `Ctrl+Shift+Tab`/`Ctrl+Tab`과 직렬 입력 취소 경로, npm lock의 `ws` 8.23.1을 확인했다. 원본 복구 ZIP SHA-256 `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b`는 [선행 Linux 판단](../04-session-shortcuts/05_integration_report.md)과 일치한다. [선행 사용자 보고](../04-session-shortcuts/06_user_trial.md)는 번호별 Windows 효과 또는 새 ZIP 증거가 아니다.

v2.4.2의 상위 화면 `Down` 선택기 분기와 하위 화면 `Up`의 `parentID` 복귀(`routes/session/index.tsx:1407–1440`), 탭 모드의 반대 방향 순환(`app.tsx:869–882`)은 상속 Plan에 남은 R2/R5/R9의 시작 상태·결과 구별을 뒷받침한다. 보류한 좌우 하위 이동은 범위에 복귀하지 않는다. SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`의 `UlanziDeckSimulator/server/clients.js` 및 제품 `scripts/observe-simulator.mjs`의 `activeKeys` 맵 저장·재조회·슬롯별 연결은 05의 41개 합성 슬롯 계획 근거이며 물리 슬롯이나 실제 OpenCode 소비 근거는 아니다. 기존 배치/매핑 보존과 41개 ZIP 교체·복구는 하나의 수용 경계로 유지되며, 04의 패키지·루프백과 05의 시뮬레이터·복구 대조 의무는 변경되지 않는다.

## Disposition: `READY_FOR_USER_DECISION`

두 P1은 Plan의 판단·관찰 의무로 해소되었으며 현재 Plan 준비도를 막는 추가 결함은 확인하지 않았다. 다음 책임은 Manual30 및 Profile에 따라 Main/Lead Engineer가 정확한 Plan 2와 제한된 06 RUN 제안을 사용자 결정에 올리는 것이다. 이 판정은 Plan 승인, 03 설계 수용, 실행 허가, Which-Key 호환성 또는 Windows 실기기 성공이 아니다.

읽기 전용 파일·고정 소스·체크섬만 대조했다. 제품 수정, 네트워크, 설치, 빌드, Node/npm·시뮬레이터·Windows 실행이나 시험은 하지 않았다. Inspector의 `.work/05-agent-navigation/inspector/plan-02/`는 생성하지 않았고 남은 실행·정리 대상은 없다. Main 소유의 `.work/04-session-shortcuts/lead-engineer/source-01/`과 `.work/05-agent-navigation/lead-engineer/source-01/`은 인용 근거를 보존하고 의존 검토가 끝난 뒤 Main이 정리할 수 있다. Main 소유의 `.work/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip`은 기준 대조와 복구에 필요한 동안 보존한다. 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 인수 Main이 사용·참조 종료 및 대체 환경을 확인한 뒤 정리한다.
