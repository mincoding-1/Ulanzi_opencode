# Validator Observation: Phase 05 / sim-01

## 관찰 대상

- Main 요청: [05_request_sim-01.md](05_request_sim-01.md). Main이 [04 독립 감사](04_impl_audit_WU-001.md)의 `WU_TECHNICAL_PASS`를 대조한 후 동일 후보에 대해 배정했다. 근거: [승인 Plan 2](02_plan_attempt-002.md), [계약 2](03_validation_contract_WU-001_attempt-002.md) 및 상속 [V3](03_validation_contract.md).
- [후보](04_impl_WU-001.md): 호스트 기준 `.work/06-pane-prompt-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.6.0.zip`, SHA-256 `019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e`. 제품 Git HEAD가 아닌 [67개 소스 목록](04_candidate_WU-001.sha256)으로 소스 리비전을 특정한다. 목록 파일 자체의 SHA-256 `1454b5de3bb9d9ab98af8199062dbc25816d057abc1537c15b497e74513bde7c`는 요청·04 감사에서 공급된 식별자이며, 이번 명령은 목록의 각 항목을 검사했다.
- 복구 비교: 호스트 기준 `.work/05-agent-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.5.0.zip`, SHA-256 `93088e9f3804805e0706084d3dc9484c2714ce2caed3ce307a78625210fd43fc`.
- 호스트 `/home/ubuntu/dev/Ulanzi_Plugins/opencode`, 실행 cwd `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`. 지정 실행 파일 `/home/ubuntu/.local/bin/node` ([제품 실행 가이드](../../../AGENTS.md) 기준 `v24.21.0`, 별도 버전 명령 미실행). SDK는 호스트 기준 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk`의 `550ab80c69285ecf259bd494a7fff767c14f0c0f` 및 기존 설치 의존성만 사용했다. 실제 소켓은 격리 복사본의 `127.0.0.1:44777`, `/deckClient`였다.

## 실행과 직접 결과

명령 전문은 [Main 요청의 세 코드 블록](05_request_sim-01.md#phase-05-sim-01--060-최종-후보-관찰-요청)에 있다. 각각 지정 순서로 1회 실행했다. 시각은 셸 호출 전후 기록(UTC)으로, 프로세스 내부 타임스탬프가 아니다.

| 항목 / 공급 명령 | 실행 / 대상 | 호출 전후 (2026-12-01 UTC) | 종료 | 원시 결과 참조 / 직접 한계 |
|---|---|---|---|---|
| 1. `sha256sum -c workflow/work-items/06-pane-prompt-navigation/04_candidate_WU-001.sha256` | 실행 / 제품 cwd의 후보 소스 | 21:54:11.820–21:54:14.982 | 정상, 0 | 명령 1 도구 stdout: 67개 항목 모두 `OK`. 목록 자체의 해시 측정과는 구별한다. |
| 2. 두 ZIP의 `sha256sum -c -`, `unzip -p … manifest.json \| jq -ce …` | 실행 / 0.5.0과 0.6.0 ZIP | 21:54:14.982–21:54:21.272 | 정상, 0 | 명령 2 도구 stdout: 두 ZIP 모두 `OK`; `Version`/`UUID`/`count`/`existing` JSON 2행. 아래 비교는 이 출력에 한정된다. |
| 3. `/home/ubuntu/.local/bin/node scripts/observe-simulator.mjs` (요청의 ZIP·해시·SDK·fixture 인자 그대로) | 실행 / 0.6.0 추출물과 고정 SDK의 격리 루프백 소켓 | 21:54:26.968–21:54:47.761 | 정상, 0 | stdout을 [received.json](validator-evidence/sim-01/received.json)에 원문 저장; stderr는 명령 3 도구 출력. 아래 재조회·응답 및 구간 한계 참조. |

- ZIP 매니페스트: 두 파일 모두 UUID `com.ulanzi.ulanzistudio.opencode`. 0.5.0은 `Version: 0.5.0`, 액션 41개; 0.6.0은 `Version: 0.6.0`, 액션 50개. `existing` 두 배열에서 41개 UUID가 항목별·순서별로 같았고, 순서는 [수신 원문](validator-evidence/sim-01/received.json)의 슬롯 1–41 `placement.uuid`에도 동일하게 나타났다. 이 비교에서는 0.5.0을 소켓으로 실행하지 않았고 매니페스트의 다른 필드나 복구 동작은 관찰하지 않았다.
- 첫 `deckClient`가 `listUpdated`에서 발견한 50개 액션을 슬롯 1–50으로 `add` 및 `activeKeys`에 넣었다. 각 슬롯의 `add` 응답(`uuid`와 `key`)을 관찰기의 수신 조건이 확인했다. 도구 stderr에서도 `add` 50개(`code: 0`)와 `paramfromapp` 전송이 나타났다. 첫 연결을 닫고 연 두 번째 `deckClient`의 `init.activeKeys`가 합성 배치 50개와 깊은 동등 비교에서 일치했다. stderr에는 재연결 후 `setactive`도 나타났다. [수신 원문](validator-evidence/sim-01/received.json)의 `placement`는 두 번째 연결의 조회값에서 가져온 슬롯(`uuid`, `key`, `actionid`)이며, `init`/`add` 전체 메시지는 이 JSON에 직렬화되지 않는다. 같은 서버 프로세스 내 재연결이며 재시작 후 복원 관찰은 아니다.
- 50개 슬롯 각각에 `run`을 한 번 보냈고 플러그인에서 시뮬레이터로 돌아온 `run` 응답은 입력별 1개(합계 50개)였다. 응답의 `uuid`, `key`, `actionid`가 배치와 일치한다. 시뮬레이터가 수신한 `hotkey` 64개는 단일 36개 슬롯에서 36개, 복합 14개 슬롯에서 28개였다. 입력별 전체 값과 프레임 순서는 [수신 원문](validator-evidence/sim-01/received.json)의 `rows[].hotkeys`에 있으며, 관찰기의 [기대 목록](../../../test/expected-shortcuts.mjs)과 각 배열의 값·순서·수량이 일치했다. `hotkey.uuid`는 서비스 UUID였다.

| 신규 슬롯 / UUID 접미사 | 실제 `keylist` 순서 |
|---|---|
| 42 `focusSessionPane` | `Ctrl+X` → `Left` |
| 43 `focusRightPane` | `Ctrl+X` → `Right` |
| 44 `selectTerminal` | `Ctrl+X` → `Down` |
| 45 `lineUp` | `Ctrl+Alt+Y` |
| 46 `lineDown` | `Ctrl+Alt+E` |
| 47 `renameSession` | `Ctrl+R` |
| 48 `previewPromptImage` | `Ctrl+X` → `I` |
| 49 `previousUserMessage` | `Ctrl+Shift+F7` |
| 50 `nextUserMessage` | `Ctrl+Shift+F8` |

## 직접 한계와 발생 사실

- 입력 전 `hotkey`는 0개였다. 입력별로 기대 수신 개수에 도달한 뒤 250ms를 더 기다린 구간의 `run` 응답과 `hotkey`에 초과 수신이 없었고, 출력 직전 전체 수신 `hotkey`도 64개였다. 이는 해당 관찰 구간과 필터에 한정된다. 시간 제한 밖의 전송, 다른 종류의 메시지 전체 또는 실제 키 소비는 측정하지 않았다. 도구 stderr의 정상 `keydown`/`keyup` 전달 로그는 추가 `run`이나 `hotkey`로 세지 않았다.
- 격리 fixture 생성과 루프백 실행은 `OCCURRED`. 설치·전달·배포·게시·실제 외부 WRITE·Windows 조작은 `NOT_ATTEMPTED`. 사용자 설정을 열거나 바꾸지 않았다. Windows/Studio/D200H, VS Code/OpenCode 실제 키 소비 및 화면 효과는 미관찰이다. 소스·State·Git 변경, 명령 대체·재시도 없음.
- 미실행 요청 명령: 없음. 요청 실행 완전성: `complete` (실행 사실).

## 정리와 인수 자원

- 관찰 명령의 정상 반환으로 `finally`의 소켓 종료 및 시뮬레이터/플러그인 자식 `exit` 대기가 끝났음을 확인했다. 개별 PID나 종료 신호는 출력되지 않았다. stdout 원문 보존 후 지정된 호스트 `.work/06-pane-prompt-navigation/validator/sim-01/fixture`만 제거했다. 부모 `.work/06-pane-prompt-navigation/validator/sim-01/`가 빈 것을 확인했으며, 부모 경로는 이번 정리 범위 밖으로 남겼다(Validator 실행 경로, Main 인수).
- 관찰 보고서와 [received.json](validator-evidence/sim-01/received.json)은 Main이 인수할 Work 근거로 보존한다. 두 정확한 ZIP은 Lead Engineer 소유로 동일 대상 및 복구 근거가 필요한 동안 유지한다. 공유 SDK와 사전 설치 의존성은 Main 소유로 변경하지 않았으며, 기존 실행 가이드에 따라 교체 또는 참조 종료가 확인될 때에만 정리한다.
