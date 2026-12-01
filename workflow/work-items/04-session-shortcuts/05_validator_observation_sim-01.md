# Phase 05 Validator 관찰 — sim-01

## 관찰 대상

- Work `04-session-shortcuts` / `WU-001` · Main 요청 [05_request_sim-01.md](05_request_sim-01.md). 실행 cwd: `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`.
- [Plan 3](02_plan_attempt-003.md) 및 대체되지 않은 Plan 2/1. [승인 기록](_pipeline_state.json)은 2026-11-30 사용자 “승인할게 진행해”와 Plan 3 SHA-256 `ea32f86e8c7ab71aaf2947f05414466f0bdf5dc7e870d4f7c1a3960eb9d9a330`을 식별한다. 이번 요청은 [계약 3의 V3](03_validation_contract_WU-001_attempt-003.md)이다.
- 후보 1: Main 요청과 [04 감사](04_impl_audit_WU-001.md)가 식별한 [후보 목록](04_candidate_WU-001.sha256) SHA-256 `d1aebda3f3c9694338ae17b645363e06be46ad3fef551b466cf788e921c93b1f` 및 아래 실측 0.4.0 ZIP. 항목 1은 목록 안의 파일을 검사했으며 목록 파일 자체의 해시를 별도로 측정하지 않았다.
- 대상: Linux 로컬 격리 SDK 시뮬레이터 `127.0.0.1:44089`, `/deckClient`; SDK 핀 `550ab80c69285ecf259bd494a7fff767c14f0c0f`. 실행 파일은 `/home/ubuntu/.local/bin/node`(Main과 제품 AGENTS가 식별한 `v24.21.0`; 별도 버전 명령은 실행하지 않음). 지정 관찰기가 SDK HEAD를 확인하고 기존 `UlanziDeckSimulator/node_modules`를 fixture에 복사해 사용했다. 설치는 하지 않았다.

## 명령과 종료

| 항목 | 지정 명령 | 실행 | 대상 | 시작 → 종료 (Unix epoch 초) | 종료 | 원출력/직접 제한 |
|---|---|---|---|---|---|---|
| 1 | 요청 코드 블록 1: `sha256sum -c workflow/work-items/04-session-shortcuts/04_candidate_WU-001.sha256` | 1회 | 제품 cwd, 목록 53개 항목 | `1796039135.892760` → `1796039135.895199` | 정상, 0 | 셸 출력 53개 `OK`. Git HEAD나 목록 자체 해시를 측정하지 않음. |
| 2 | 요청 코드 블록 2: `set -o pipefail; for zip ...` | 1회 | 아래 두 ZIP과 내부 `com.ulanzi.opencode.ulanziPlugin/manifest.json` | `1796039142.108338` → `1796039142.115576` | 정상, 0 | 셸 출력의 SHA-256, `Version`, `UUID`, `Actions[0:18]`의 UUID를 아래 기록. 이 명령에서 기준 ZIP은 실행하지 않음. |
| 3 | 요청 코드 블록 3: `/home/ubuntu/.local/bin/node scripts/observe-simulator.mjs ...` | 1회 | 아래 최종 ZIP, 지정 SDK 및 새 fixture | `1796039150.561110` → `1796039161.610472` | 정상, 0 | stdout 원본 [received.json](validator-evidence/sim-01/received.json); stderr의 SDK 로그에 `add`/`paramfromapp`/`setactive` 및 `keydown`/`run`/`keyup`이 표시됨. OS 입력 관찰 아님. |

### ZIP 비교 실측

두 경로는 호스트 `/home/ubuntu/dev/Ulanzi_Plugins/opencode` 기준이다.

| 실제 경로 | SHA-256 | `Version` | `UUID` |
|---|---|---|---|
| `.work/03-conversation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.3.0.zip` | `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1` | `0.3.0` | `com.ulanzi.ulanzistudio.opencode` |
| `.work/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip` | `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b` | `0.4.0` | `com.ulanzi.ulanzistudio.opencode` |

두 실측 해시는 각각 요청값과 동일했다. 두 매니페스트의 첫 18개 액션 ID는 값과 순서가 같았다. 각 ID의 실제 접두사는 `com.ulanzi.ulanzistudio.opencode.`이며, 순서대로 아래 표 1–18행의 접미사가 뒤따른다.

### 재조회 배치와 수신 프레임

관찰기는 패키지 발견 후 35개의 `add` 응답에서 각 `uuid`/`key`를 확인하고, 첫 클라이언트를 닫은 뒤 새 연결의 `init.activeKeys`를 요청한 35개 고유 배치 맵과 비교했다. 아래는 그 재조회 배치와 배치별 `run` 응답 및 `hotkey`의 `keylist` 수신 순서다. 모든 행의 `run` 응답은 1개로, 표의 `key`·`actionid`·액션 UUID와 동일했고 `code: 0`, `param: null`이었다. `hotkey`의 `uuid`는 모두 `com.ulanzi.ulanzistudio.opencode`이며 `key`·`actionid`는 빈 문자열이었다.

| `key` = `actionid` (문자열) | 액션 UUID 접미사 | 수신 `hotkey.keylist` 순서 | 프레임 수 |
|---:|---|---|---:|
| 1 | `sessions` | `Ctrl+X` → `L` | 2 |
| 2 | `models` | `Ctrl+X` → `M` | 2 |
| 3 | `agents` | `Ctrl+X` → `A` | 2 |
| 4 | `newSession` | `Ctrl+X` → `N` | 2 |
| 5 | `previousTab` | `Ctrl+Shift+Tab` | 1 |
| 6 | `nextTab` | `Ctrl+Tab` | 1 |
| 7 | `latestMessage` | `End` | 1 |
| 8 | `recentModel` | `F2` | 1 |
| 9 | `pageUp` | `PageUp` | 1 |
| 10 | `pageDown` | `PageDown` | 1 |
| 11 | `firstMessage` | `Home` | 1 |
| 12 | `lastUserMessage` | `Alt+End` | 1 |
| 13 | `previousUnreadTab` | `Alt+Shift+Up` | 1 |
| 14 | `nextUnreadTab` | `Alt+Shift+Down` | 1 |
| 15 | `nextAgent` | `Shift+Tab` | 1 |
| 16 | `recentModelReverse` | `Shift+F2` | 1 |
| 17 | `timeline` | `Ctrl+X` → `G` | 2 |
| 18 | `copyMessage` | `Ctrl+X` → `Y` | 2 |
| 19 | `tab1` | `Ctrl+1` | 1 |
| 20 | `tab2` | `Ctrl+2` | 1 |
| 21 | `tab3` | `Ctrl+3` | 1 |
| 22 | `tab4` | `Ctrl+4` | 1 |
| 23 | `tab5` | `Ctrl+5` | 1 |
| 24 | `tab6` | `Ctrl+6` | 1 |
| 25 | `tab7` | `Ctrl+7` | 1 |
| 26 | `tab8` | `Ctrl+8` | 1 |
| 27 | `tab9` | `Ctrl+9` | 1 |
| 28 | `tab10` | `Ctrl+0` | 1 |
| 29 | `reopenTab` | `Ctrl+Shift+T` | 1 |
| 30 | `openRecent` | `Ctrl+O` | 1 |
| 31 | `cycleVariant` | `Ctrl+T` | 1 |
| 32 | `showStatus` | `Ctrl+X` → `S` | 2 |
| 33 | `toggleSidebar` | `Ctrl+X` → `B` | 2 |
| 34 | `toggleTerminal` | `Ctrl+X` → `T` | 2 |
| 35 | `closeTab` | `Ctrl+X` → `W` | 2 |

관찰된 `run` 35개, `hotkey` 45개(2개 배치 10곳, 1개 배치 25곳; 기존 ID 배치 24프레임, 신규 ID 배치 21프레임). 지정 관찰기의 기대값과 수신 배열에서 키 값·순서·개수의 차이는 없었다. 관찰기 범위 내 첫 `run` 전 `hotkey` 0개, 각 배치의 기대 프레임 도달 후 250ms를 포함한 검사 구간에서 예상 외 `hotkey` 및 추가 `run` 0개. 이는 모든 종류의 메시지가 없었다거나 관찰 종료 이후의 부재를 뜻하지 않는다. `received.json`은 `init.activeKeys` 전체 원문이나 모든 트래픽을 저장하는 덤프가 아니라 배치 식별자, `run` 응답, `hotkey`를 저장한 관찰기 원출력이다.

## 제한과 실행·자원 처분

- V0는 앞선 03 승인 문서의 고정 소스 읽기 근거다. 이번에는 OpenCode 런타임의 키 해석·번호 탭과 빠른 슬롯의 실제 구별, VS Code 선점, 탭/세션 결과, 클립보드, Windows/Studio/D200H 호환, 실제 배치 유지나 복구 절차를 관찰하지 않았다.
- 격리 루프백 실행과 지정 fixture 작성·정리: `OCCURRED`. 관찰기의 `finally`가 소켓을 종료하고 시뮬레이터 및 ZIP 진입점 자식의 `exit`를 기다린 뒤 호스트 명령이 0으로 종료했다. 개별 PID·종료 코드는 출력되지 않았으며 별도 프로세스 조회는 하지 않았다. JSON을 보존한 뒤 `.work/04-session-shortcuts/validator/sim-01/fixture`만 제거했다. 남긴 Validator 실행 경로는 빈 `sim-01/`과 그 부모 `validator/`이며, 추가 삭제는 하지 않았다. 해당 부모 경로를 정리하려면 Main이 후속 사용 여부와 정리 범위를 확인한다.
- 이 보고서와 [received.json](validator-evidence/sim-01/received.json)은 제품 Work의 관찰 기록으로 Main에 인계한다. 두 ZIP은 Main 소유로 각각 최종 대상 및 기준 대조·복구 참조가 끝날 때까지 보존한다. Main이 인수한 공유 SDK `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 대체 환경 및 사용·참조 종료가 확인될 때까지 보존한다.
- 외부 네트워크, 설치, 빌드, Windows 입력·변경, 배포·게시, 제품 소스·권한 State 변경 및 재시도: `NOT_ATTEMPTED`. 미실행 요청 항목 없음.

요청 실행 완결성: `complete` (지정 순서로 3개 명령을 각 1회 실행).
