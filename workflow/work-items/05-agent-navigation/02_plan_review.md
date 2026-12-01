# Phase 02 독립 검토 — 41개 통합 단축키 Plan 1

- Mode: `plan_review` · Work: `05-agent-navigation` · 첫 검토.
- 대상: [02_plan.md](02_plan.md), SHA-256 `64c987878b7511f451e68ff4283207b3322e0ce925ab5ba15da73b36101f18e6`. 기준: [승인 Conception 2](01_conception_attempt-002.md), [상속 Conception 1](01_conception.md), [키 호환성 확인](01_key_compatibility.md), [Work 상태](_pipeline_state.json), 승인된 제품 기준, 활성 Profile 및 Manual30/60. 사용자는 좌우 하위 세션 두 버튼만 보류했다. 정식 Work와 41개 범위는 확정됐으나 Plan 및 06 RUN 승인은 아직 없다.
- 소스 식별: 제품 Git에는 HEAD가 없다. [0.4.0 후보 목록](../04-session-shortcuts/04_candidate_WU-001.sha256)(목록 SHA-256 `d1aebda3f3c9694338ae17b645363e06be46ad3fef551b466cf788e921c93b1f`)의 53개 체크섬이 제품 작업 파일과 일치했다. 0.4.0 원본 ZIP의 SHA-256도 [선행 통합 판단](../04-session-shortcuts/05_integration_report.md)의 `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b`와 일치했다. [선행 사용자 보고](../04-session-shortcuts/06_user_trial.md)는 새 ZIP이나 번호별 Windows 결과의 증거가 아니다.

## 성립하는 계획 근거

- 매니페스트와 `app.js`에는 35개 액션을 연결하는 단일 서비스와 직렬 입력 토큰이 있으며, 일반 두 탭의 현재 값은 `Ctrl+Shift+Tab`/`Ctrl+Tab`이다. 두 ID를 보존해 키만 복원하고 6개를 추가하는 단일 ZIP·교체·복구 WU는 적절하다. 고정 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`의 `UlanziDeckSimulator/server/clients.js`는 `activeKeys` 맵을 보관·반환하며, 기존 `scripts/observe-simulator.mjs`는 다시 읽은 슬롯별 송신 프레임을 대조한다. 41개 합성 슬롯으로 검증을 확장할 근거이지 Windows의 키 소비나 D200H 실물 슬롯 수를 증명하지 않는다. 04와 05의 패키지·루프백·합성 배치 및 복구 관찰 분리는 타당하다.
- 고정 TypeScript TUI v2.4.2(`fc31a485…`)의 `app.tsx:775–781`은 명령 메뉴를 열고, `component/command-palette.tsx:30–33`은 선택 시에 별도로 실행한다. `app.tsx:869–882`는 탭 모드일 때 일반 탭을 각각 `cycle(1)`/`cycle(-1)` 한다. Plan의 B 기준 양방향과 VS Code 편집기 불변은 구별 가능한 실제 결과다. `routes/session/index.tsx:1407–1440` 및 `composer/tabs.ts:36–41`은 상위 세션에서 닫힌 선택기를 열고도 스크립트 등 다른 탭이 먼저 뜰 수 있음을, 그리고 `Up`은 현재 `parentID`로 이동함을 뒷받침한다. 열기 전 상위 화면·선택기/작업 상태를 정하고 실제 하위 에이전트 탭을 보며 자동 선택을 금지한다는 Plan의 의무는 적절하다. `Left`/`Right`는 확인한 두 소스의 키 정의만으로 실행을 뒷받침할 수 없고, 보류한 방향을 다시 넣지 않는 범위가 맞다.

## P1 — R8: 등록 미확인 상태의 종료 기준과 토글 판별

Plan 15행은 키 정의와 실제 실행을 구분하고, Phase03 설계 완료 전 근거 없이 구현·전달하지 않겠다고 명시한다. 그 제한은 유지해야 한다. 실제로 v2.4.2 및 v2.4.3(`4e517ca4…`)의 보관된 `packages/tui/src`에서 `which-key`/`Ctrl+Alt+K` 관련 표기는 `config/keybind.ts`(각각 298행/299행부터)에서만 확인했다. 그 범위에서 실행 등록을 확인하지 못한 것이지, 다른 모드·패키지나 사용 중인 바이너리에서도 없음을 증명한 것은 아니다. 다만 15행의 물리 키 경로와 24행 최종 조건은 모두 패널 **표시**만 요구한다. 열기 전용 동작도 이 관찰을 통과하지만 승인 R8은 **토글**이며 명령 실행·선택이 없어야 한다. 또한 15행의 “필요하면” 반환에는 확인 불가·대상 불일치·반증 시 이 41개 WU를 어떤 상태로 막고 누가 결정해야 풀리는지가 충분히 명확하지 않다.

**닫힘 조건:** Main이 Phase03의 필수 근거(실제 대상 버전·모드에서 해당 키의 실행/토글 경로 또는 그 대상에서 상태를 구별할 수 있는 직접 키 관찰)와 06 동일 ZIP의 효과 관찰을 분리한다. 패널이 닫힌 상태와 열린 상태에서 열림과 닫힘을 구별하고, 명령이 선택·실행되지 않아야 한다. 앞선 결과가 불명이면 같은 입력을 반복하는 시험으로 해석하지 않는다. 바인딩 표, 다른 버전의 화면, Linux 송신 프레임 또는 이름이 비슷한 도움말로 닫지 않는다. 근거가 없거나 충돌하면 41개 설계의 수용 및 그에 의존하는 구현·전달을 막는다. 입증 가능한 동일 승인 경로로 해소되지 않아 R8 제외·키/환경 변경이 필요하면 Main이 사용자에게 명시적으로 돌려 승인 기준과 Plan을 갱신한다. 40개로 조용히 축소하거나 작동 미확인 버튼을 포함하는 것은 닫힘이 아니다. 이 검토가 지금 Windows 시험을 실행하라는 뜻은 아니다.

## P1 — 실제 효과 검증: 알려진 `Ctrl+P` 선점과 최종 06 증거

[로드맵의 사용자 결정](../../../docs/project/roadmap.md)에는 사용자 VS Code가 `Ctrl+P`를 빠른 열기로 선점한 관찰이 있다. Plan 16·24행은 두 화면을 올바르게 구별하고 설정을 사용자에게만 맡긴다. 그러나 16행은 물리 키 확인을 선택 사항으로 두고, 27행은 멈추고 알리는 데서 끝난다. 즉 R1이 실제로 가능하려면 필요한 터미널 전용 전달의 확인 책임과, 사용자가 설정하지 않거나 편집기 빠른 열기를 보존하면서 해결할 수 없을 때의 반환이 명확하지 않다. 06 표에는 사용자 조작·관찰은 있지만 05와 달리 동일 최종 대상의 필수 Validator 사실 관계와 Main 판단에 연결되지 않는다. 반 페이지도 `routes/session/index.tsx:935–976`이 한 줄/페이지/반 페이지를 별도 명령으로 구현하는데, 24행의 ‘작은 위/아래 스크롤’만으로는 잘못된 한 줄 이동도 합격할 수 있다.

**닫힘 조건:** Main이 기존 사용자 환경에서 가능한 가장 이른 비설치 확인 지점과 불가 시 미검증 처리를 정한다. `Ctrl+P`의 터미널 전달을 위해 설정이 필요하면 사용자만 해당 범위로 결정·조작한다. 최종 후보에서는 터미널 포커스에서 실제 OpenCode Commands 메뉴만 열리고 자동 실행이 없으며, 편집기 포커스의 기존 빠른 열기는 유지됨을 구별한다. 선점이 남거나 사용자 전용 설정 범위 내에서 달성할 수 없으면 R1 성공이나 06 수용으로 합산하지 않고 필요한 범위 결정을 Main이 사용자에게 반환한다. 반 페이지는 중앙 위치에서 방향뿐 아니라 해당 버전의 기본 Half page 효과를 일반 페이지/한 줄 이동과 구별한다(고정 소스의 `scroll.height / 4`는 의미 근거이지 Windows 픽셀 고정 요구가 아니다). 06 RUN의 최종 ZIP 출처와 실제 Windows/Studio/D200H/TUI 버전·모드, 기능별 시작 상태·결과 및 미관찰 항목을 연결하고, 사용자만 조작한 사실을 대상으로 Profile/Manual55의 제한된 최종 Validator 관찰과 Main 판단을 연결한다. Windows 해시, Main/Validator의 설정 접근이나 원격 조작, 특정 설정 파일/명령, 새 보고 형식까지 요구하지 않는다. 05 루프백이나 포괄적인 ‘잘 작동’으로 이 관계를 대체하지 않는다.

## Disposition: `REVISION_REQUIRED`

다음 책임은 Main/Lead Engineer가 Manual30에 따라 위 관찰·반환 경계를 Plan에 명확히 하고, 변경된 정확한 Plan을 새로운 독립 검토에 제출하는 것이다. 본 검토는 Plan 승인, 설계·구현 착수, 호환 검증, 배포 또는 Windows 권한을 부여하지 않는다. 읽기 전용 파일·체크섬·고정 소스 대조만 수행했다. 설치·빌드·Node/npm/시뮬레이터 실행·네트워크·Windows 작업·제품 수정은 하지 않았다.

실행 인계: Inspector의 `.work/05-agent-navigation/inspector/plan-01/`은 생성하지 않았으며 남은 Inspector 프로세스·정리 대상은 없다. Main 소유 `.work/04-session-shortcuts/lead-engineer/source-01/` 및 `.work/05-agent-navigation/lead-engineer/source-01/`은 근거 재현과 해당 기능 판별의 참조가 끝나고 의존 증거가 보존된 뒤 Main이 정리할 수 있다. Main 소유 `.work/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip`은 기준 대조 및 사용자 복구에 필요한 동안 보존한다. 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 인수 Main이 사용·참조 종료와 대체 환경을 확인한 뒤 정리한다.
