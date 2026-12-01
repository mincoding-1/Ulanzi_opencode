# Validator Observation: Phase 05 / V3 / sim-01

## Observation Set Identity

- Main 요청: [05_request_sim-01.md](05_request_sim-01.md). Main이 [04 독립 후보 감사](04_impl_audit_WU-001.md)의 기술 수용을 확인하고 이 요청을 배정했다. 승인 기준은 [Plan 3](02_plan_attempt-003.md) 및 [Plan 2](02_plan_attempt-002.md)/[Plan 1](02_plan.md), [계약 3](03_validation_contract_WU-001_attempt-003.md) 및 [계약 2](03_validation_contract_WU-001_attempt-002.md)/[상속 V3](03_validation_contract.md)다.
- 후보: [WU-001 후보 1](04_impl_WU-001.md), Git HEAD 대신 [58개 소스 목록](04_candidate_WU-001.sha256)으로 식별. 목록 자체의 SHA-256 `3a18af8061cd8fe8849df53db1a57ce05230080adf03dd7eb3ba598a13053a5c`는 Main 요청 및 04 감사에서 제공했다. 명령 1은 목록 항목을 검증했으며 목록 파일 자체의 해시를 다시 출력하지 않았다.
- 호스트: `/home/ubuntu/dev/Ulanzi_Plugins/opencode`. 모든 요청 명령 cwd: `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`. 아래 `.work/` 경로의 기준은 호스트다.
- 실행 대상: `.work/05-agent-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.5.0.zip`, SHA-256 `93088e9f3804805e0706084d3dc9484c2714ce2caed3ce307a78625210fd43fc`.
- 비교 대상: `.work/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip`, SHA-256 `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b`. 이 ZIP은 매니페스트를 읽었으며 실행하지 않았다.
- 런타임: 지정 `/home/ubuntu/.local/bin/node`(Main 및 [제품 실행 가이드](../../../AGENTS.md)의 v24.21.0; 지정 명령은 버전 문자열을 출력하지 않음). `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk`의 고정 `550ab80c69285ecf259bd494a7fff767c14f0c0f`, 지정 사전 설치 의존성 복사본과 ZIP 내 런타임 의존성을 사용했다. 별도 설치나 의존성 재검증은 하지 않았다.

## Observations

| 요청 항목 | 제공된 명령 | 실행 | 표면 | 시작 → 종료 (2026-12-02, UTC+09:00) | 종료 | 원시 결과 참조 및 직접 한계 |
|---|---|---|---|---|---|---|
| 1 | 요청 첫 번째 코드 블록(8행), `sha256sum -c workflow/work-items/05-agent-navigation/04_candidate_WU-001.sha256` | 1회 | 제품 소스 58개 | 06:13:20 → 06:13:20 | 0, 정상 종료 | 도구 stdout의 `OK` 58행. 목록 자체 해시 재측정 아님. |
| 2 | 요청 두 번째 코드 블록(12–19행), `set -euo pipefail`부터 `done`까지 | 1회 | 두 ZIP, 각 `com.ulanzi.opencode.ulanziPlugin/manifest.json` | 06:13:29 → 06:13:29 | 0, 정상 종료 | 도구 stdout에 두 ZIP `OK` 및 각 매니페스트 JSON 요약 한 줄. 아래에 버전·UUID·수량·기존 ID를 보존했다. 설치/복구 실행 아님. |
| 3 | 요청 세 번째 코드 블록(23행), `/home/ubuntu/.local/bin/node scripts/observe-simulator.mjs`와 지정 ZIP·해시·SDK·fixture 인자 그대로 | 1회 | `127.0.0.1:35179`, 격리 SDK 시뮬레이터 및 실제 0.5.0 ZIP 진입점 | 06:13:37 → 06:13:50 | 0, 정상 종료 | stdout 원본 [received.json](validator-evidence/sim-01/received.json). 두 자식의 stderr는 도구 출력으로 전달됐다. 원본 JSON은 `placement`, `run`, `hotkeys`를 담으며 전체 소켓 기록은 아니다. |

### ZIP 매니페스트 및 재조회 배치

두 ZIP의 서비스 UUID는 동일한 `com.ulanzi.ulanzistudio.opencode`였다. 0.4.0은 액션 35개, 0.5.0은 41개를 보고했다. 양쪽 stdout의 첫 35개 UUID는 순서까지 동일했다. 아래 표의 1–35행 액션명에 `com.ulanzi.ulanzistudio.opencode.`를 앞에 붙이면 출력된 두 `existing` 배열의 값과 순서다.

실제 관찰기는 지정 ZIP 해시와 SDK HEAD를 대조한 뒤, 고정 SDK 앱의 복사본에 루프백 임시 포트와 수신 로깅만 적용했다. 첫 `/deckClient`에서 패키지 검색 및 `add` 응답 41개를 확인하고 연결을 닫았다. 두 번째 `/deckClient`의 `init.activeKeys`를 최초 합성 배치와 대조한 뒤, 그 배치만 사용해 `run`을 보냈다. `received.json`의 41행은 재조회 슬롯 `1`–`41`을 나타내며 각 슬롯의 `key` 및 `actionid`는 같은 문자열이다. 각 슬롯에서 배치의 UUID/`key`/`actionid`가 같은 `run` 응답이 1개씩 수신되었고 원본의 응답 `code`는 모두 `0`이다. `add` 및 `init` 전문은 원본 JSON에 포함되지 않는다.

### 수신 `hotkey` 값과 순서

| 슬롯 | 액션 UUID 접미사 | 수신 `keylist` 순서 |
|---:|---|---|
| 1 | `sessions` | `Ctrl+X` → `L` |
| 2 | `models` | `Ctrl+X` → `M` |
| 3 | `agents` | `Ctrl+X` → `A` |
| 4 | `newSession` | `Ctrl+X` → `N` |
| 5 | `previousTab` | `Alt+Up` |
| 6 | `nextTab` | `Alt+Down` |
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

첫 `run` 전 `hotkey` 0개. 총 51개(단일 프레임 31슬롯, 두 프레임 10슬롯)이며 `run` 응답은 총량에서 제외했다. 각 슬롯의 수신 구간은 `run` 전송 직전부터 관찰기가 지정 수량을 감지한 뒤 250ms를 더 기다려 집계한 시점까지다. 마지막 Which-Key 슬롯에서는 그 구간에 `Ctrl+Alt+K` 한 프레임만 들어왔으며 추가 `hotkey`는 없었다. 최종 총량 검사 이후 별도 대기 관찰은 없었다.

## Observed Mismatches And Limitations

| 요청 항목 | 유형 | 직접 관찰 | 한계 |
|---|---|---|---|
| 1–3 | 실행 결과 | 요청의 세 명령 모두 종료 코드 0. 두 ZIP의 첫 35개 UUID에 차이 없음. | 목록의 자체 해시 및 Node 버전은 제공된 식별값이며 이 실행에서 별도로 출력되지 않았다. |
| 3 | 관찰 표면 | 합성 슬롯과 루프백 소켓에서만 관찰했다. | Windows/Studio/D200H, 물리 배치, 키 소비, VS Code/OpenCode 화면 및 Which-Key 실제 토글·무선택·무실행은 관찰하지 않았다. |
| 3 | 로컬 발생 | `OCCURRED`: 격리 fixture 생성·실행, 루프백 자식, 원시 JSON 저장, 지정 fixture 제거. | 제품 설치, 배포·전달·게시, 외부 네트워크/WRITE, 소스·권한 State 변경, Windows 조작은 `NOT_ATTEMPTED`. |

## Not Executed

요청 명령 중 미실행 항목 없음. 재시도나 대체 실행 없음.

Request execution completeness: `complete`.

## 정리와 인계

- 명령 3이 관찰기의 `finally`에서 소켓을 종료하고 시뮬레이터 및 플러그인 자식의 종료를 확인하거나 `exit`를 기다린 후 종료 코드 0으로 반환했다. 개별 자식 PID·종료 코드는 출력되지 않았다.
- 원시 JSON 보존 및 열람 후 `.work/05-agent-navigation/validator/sim-01/fixture`만 삭제했다. 부모 `.work/05-agent-navigation/validator/sim-01/`가 비어 있음을 확인했고 부모는 지시대로 남겼다. 빈 부모는 Main이 인수하며, 더 이상 해당 실행 경로가 필요하지 않을 때 Main의 범위에 따라 정리할 수 있다.
- 이 보고와 [원시 JSON](validator-evidence/sim-01/received.json)은 Main 인수용 Work 근거로 보존한다. Main 소유의 지정 0.5.0 및 0.4.0 ZIP은 동일 출처 확인과 복구에 필요한 동안, 공유 SDK와 사전 설치 의존성은 인수 Main이 사용·참조 종료 및 필요한 대체 환경을 확인할 때까지 유지한다. 해당 입력 또는 다른 실행 자료는 이 요청에서 정리하지 않았다.
