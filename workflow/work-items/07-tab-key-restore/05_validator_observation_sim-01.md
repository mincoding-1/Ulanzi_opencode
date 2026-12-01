# Validator 관찰 — Phase 05 / sim-01

## 대상 식별

- Main 요청: [05_request_sim-01.md](05_request_sim-01.md). 기준: [승인 Plan 2](02_plan_attempt-002.md), [Plan 1](02_plan.md), [검증 계약 V3](03_validation_contract.md). 배정 근거는 Main이 제공한 [04 후속 감사](04_impl_audit_WU-001_attempt-002.md)다. 해당 감사는 이 실행의 결과가 아니다.
- 실제 제품 Git 루트 및 명령 cwd: `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`. HEAD `e5ee845b856ebbde45f2392b6663a43789f69a58` 위의 [후보 2 목록](04_candidate_WU-001_attempt-002.sha256), 목록 실측 SHA-256 `1c43a103ad3a2f973d7aca41bebdbf74398bcfe96bcfcbe2cc38ce504e76a8a7`. 승인 Plan 2의 SHA-256도 승인 기록의 `395772c35e11bbe0062be4eb2f6f443dfffd7947dfeb0e7f8e2e171ff6bf9e61`과 일치했다.
- 최종 ZIP: 호스트 기준 `.work/07-tab-key-restore/lead-engineer/build-01/first/Ulanzi_opencode-0.6.1.zip`, 실측 SHA-256 `e14348226792aaae0a42522333bda54841d165c623232487fa9a5d5f20a305b9`. 기준 ZIP: `.work/06-pane-prompt-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.6.0.zip`, 실측 SHA-256 `019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e`.
- Linux `/home/ubuntu/.local/bin/node` 실측 `v24.21.0`. SDK는 호스트 기준 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk`, 실측 HEAD `550ab80c69285ecf259bd494a7fff767c14f0c0f`. [제품 실행 가이드](../../../AGENTS.md)가 지정한 기존 SDK `node_modules` 복사본을 사용했다(설치 없음; 설치 트리 전체의 바이트를 lock과 재대조하지 않음). 관찰기는 ZIP을 지정 fixture에 풀고, 고정 SDK `app.js`에서 수신 로그 및 루프백 임시 포트 바인딩만 계측했다. 이번 주소는 `ws://127.0.0.1:33159/deckClient`였다.

## 실행 기록

| 항목 | 정확한 명령 | 실행 / 대상 | 시작–종료 (`2026-12-02`, UTC+09:00) | 종료 | 결과 근거 및 직접 한계 |
|---|---|---|---|---|---|
| 1 | 요청의 첫 코드 블록 `sha256sum -c workflow/work-items/07-tab-key-restore/04_candidate_WU-001_attempt-002.sha256` | 1회 / 제품 후보 목록 | 07:29:47–07:29:47 | 정상, `0` | stdout 67개 항목 모두 `OK`. 목록에 든 바이트만 확인했다. |
| 2 | [요청의 두 번째 코드 블록](05_request_sim-01.md#05-sim-01--061-최종-zip-v3-사실-관찰) 전체 (`set -euo pipefail`, 두 ZIP 해시, 각 매니페스트 `unzip -p` → `jq -ce`) | 1회 / 기준·최종 ZIP | 07:29:53–07:29:53 | 정상, `0` | stdout 두 ZIP `OK`, 각 `Version`, `UUID`와 50개 `ids` 배열. 아래 표에 두 배열의 공통 순서를 보존했다. 0.6.0은 정적 조회만 했다. |
| 3 | [요청의 세 번째 코드 블록](05_request_sim-01.md#05-sim-01--061-최종-zip-v3-사실-관찰) 전체 (지정 Node, `scripts/observe-simulator.mjs`, 지정 ZIP·해시·SDK·fixture) | 1회 / Linux 루프백, 최종 ZIP 추출물 | 07:29:59–07:30:14 | 정상, `0` | stdout 원문 [received.json](validator-evidence/sim-01/received.json). 별도 stderr에 시뮬레이터 라우팅 로그(`add`, `paramfromapp`, `setactive`, `keydown`, `run`, `keyup`)가 출력됐다. JSON은 플러그인 측 수신 관찰을 입력별로 정리한 관찰기의 원래 출력으로, 전체 소켓 트랜스크립트는 아니다. |

## ZIP 및 수신 사실

- 두 ZIP의 매니페스트 경로는 `com.ulanzi.opencode.ulanziPlugin/manifest.json`, `Version`은 각각 `0.6.0`과 `0.6.1`이었다. 최상위 `UUID`는 둘 다 `com.ulanzi.ulanzistudio.opencode`였다. `Actions[].UUID` 50개는 두 ZIP에서 값과 순서가 동일했다.
- 첫 합성 deckClient로 50개 배치를 전송해 슬롯별 `add` 응답을 받은 뒤 그 연결을 닫았다. 같은 시뮬레이터 프로세스에 연결한 두 번째 deckClient의 `init.activeKeys`를 관찰기가 첫 배치와 대조했다. [원문](validator-evidence/sim-01/received.json)의 `rows`에는 그 `init`에서 읽은 슬롯 1–50의 `uuid`, `key`, `actionid`와 각각의 `run` 응답 및 수신한 `hotkeys`가 있다. 이 재조회는 서버 재시작이나 Windows 배치 복원이 아니다.
- 계약의 예상은 `run` 50개와 `hotkey` 64개였다. 실제로 입력별 `run` 응답이 하나씩 총 50개였고, `hotkey`는 단일 프레임 입력 36개 및 2프레임 입력 14개에서 총 64개였다. 관찰기는 입력에서 예상 수량 도달 후 250 ms까지 입력별 `run` 수량, `hotkey` 값·순서를 대조했고, 첫 `run` 이전 `hotkey` 0개와 종료 직전 누적 `hotkey` 64개를 확인했다. 이 구간에 추가 `run` 응답 또는 추가 `hotkey`는 관찰되지 않았다. 원문은 `run`과 `hotkeys`를 별도 필드로 보존하므로 둘 사이의 상대 수신 시각을 제시하지 않는다.

아래 `UUID` 접미부에는 두 ZIP 공통 접두부 `com.ulanzi.ulanzistudio.opencode.`가 붙는다. 표의 순번은 양 ZIP의 매니페스트 순서이자 0.6.1 합성 슬롯의 `key`/`actionid`다. 화살표는 별도 `hotkey` 프레임 두 개를 수신한 순서다.

| 순번 | 액션 UUID 접미부 | 0.6.1 실제 `keylist` |
|---:|---|---|
| 1 | `sessions` | `Ctrl+X` → `L` |
| 2 | `models` | `Ctrl+X` → `M` |
| 3 | `agents` | `Ctrl+X` → `A` |
| 4 | `newSession` | `Ctrl+X` → `N` |
| 5 | `previousTab` | **`Ctrl+Shift+Tab`** |
| 6 | `nextTab` | **`Ctrl+Tab`** |
| 7 | `latestMessage` | `End` |
| 8 | `recentModel` | `F2` |
| 9 | `pageUp` | `PageUp` |
| 10 | `pageDown` | `PageDown` |
| 11 | `firstMessage` | `Home` |
| 12 | `lastUserMessage` | `Alt+End` |
| 13 | `previousUnreadTab` | `Alt+Shift+Up` |
| 14 | `nextUnreadTab` | `Alt+Shift+Down` |
| 15 | `nextAgent` | `Shift+Tab` |
| 16 | `recentModelReverse` | `Shift+F2` |
| 17 | `timeline` | `Ctrl+X` → `G` |
| 18 | `copyMessage` | `Ctrl+X` → `Y` |
| 19 | `tab1` | `Ctrl+1` |
| 20 | `tab2` | `Ctrl+2` |
| 21 | `tab3` | `Ctrl+3` |
| 22 | `tab4` | `Ctrl+4` |
| 23 | `tab5` | `Ctrl+5` |
| 24 | `tab6` | `Ctrl+6` |
| 25 | `tab7` | `Ctrl+7` |
| 26 | `tab8` | `Ctrl+8` |
| 27 | `tab9` | `Ctrl+9` |
| 28 | `tab10` | `Ctrl+0` |
| 29 | `reopenTab` | `Ctrl+Shift+T` |
| 30 | `openRecent` | `Ctrl+O` |
| 31 | `cycleVariant` | `Ctrl+T` |
| 32 | `showStatus` | `Ctrl+X` → `S` |
| 33 | `toggleSidebar` | `Ctrl+X` → `B` |
| 34 | `toggleTerminal` | `Ctrl+X` → `T` |
| 35 | `closeTab` | `Ctrl+X` → `W` |
| 36 | `commandPalette` | `Ctrl+P` |
| 37 | `subagentPicker` | `Down` |
| 38 | `parentSession` | `Up` |
| 39 | `halfPageUp` | `Ctrl+Alt+U` |
| 40 | `halfPageDown` | `Ctrl+Alt+D` |
| 41 | `whichKey` | `Ctrl+Alt+K` |
| 42 | `focusSessionPane` | `Ctrl+X` → `Left` |
| 43 | `focusRightPane` | `Ctrl+X` → `Right` |
| 44 | `selectTerminal` | `Ctrl+X` → `Down` |
| 45 | `lineUp` | `Ctrl+Alt+Y` |
| 46 | `lineDown` | `Ctrl+Alt+E` |
| 47 | `renameSession` | `Ctrl+R` |
| 48 | `previewPromptImage` | `Ctrl+X` → `I` |
| 49 | `previousUserMessage` | `Ctrl+Shift+F7` |
| 50 | `nextUserMessage` | `Ctrl+Shift+F8` |

## 한계, 미실행 및 정리

- 미실행 요청 항목 없음. 대체·재시도 없이 세 항목을 주어진 순서로 한 번씩 실행했다. **요청 실행 완결성: `complete`.**
- Linux 루프백의 합성 슬롯과 한정 관찰 구간만 해당한다. 구간 이후의 전송, Windows 11 / Ulanzi Studio 3.4.16 / D200H 동작, VS Code 또는 OpenCode에서 누가 키를 소비하는지, 탭 도착·개수·편집기 선택은 관찰하지 않았다. Windows 시험, 설정 접근·변경, 외부 네트워크, 설치, 전달·배포, 소스·Git·권한 상태 변경은 `NOT_ATTEMPTED`.
- 지정 관찰기의 `finally`는 두 deckClient 소켓을 종료하고, 시뮬레이터 및 플러그인 직접 자식에 대해 이미 종료 상태이거나 `exit` 이벤트를 받을 때까지 기다린다. 해당 경로를 포함해 관찰기 프로세스가 정상 종료 `0`으로 반환했다. 개별 자식 PID·종료 신호는 관찰기 출력에 없다.
- 수신 원문을 Work에 보존한 뒤, 지정 `.work/07-tab-key-restore/validator/sim-01/fixture`만 삭제하고 경로가 남지 않았음을 확인했다. 빈 `sim-01/` 및 그 상위 `validator/`는 삭제하지 않았다. Main이 인수하며 후속 참조·실행이 없고 별도 정리 범위가 정해질 때 정리할 수 있다.
- Work의 이 보고서와 원문은 Main 소유 관찰 기록으로 보존한다. 두 ZIP은 Main이 각각 최종 검증·전달 및 기준·복구 참조가 끝날 때까지, 공유 SDK 및 기설치 의존성은 의존 관찰이 끝나거나 검증된 대체 환경이 인계될 때까지 보존한다. 이번 실행에서 이 자원들은 정리하지 않았다.
