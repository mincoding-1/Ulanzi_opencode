# Validator 관찰 — 05 / sim-01

## 관찰 대상과 입력

- Main 요청: [05_request_sim-01.md](05_request_sim-01.md), `lead-engineer`가 지정한 3개 명령.
- 근거: [승인 Plan 2](02_plan_attempt-002.md) 및 상속 [Plan 1](02_plan.md), [사용자 승인 기록](_pipeline_state.json), [Plan 2 독립 검토](02_plan_review_attempt-002.md), [V3](03_validation_contract.md), [04 기술 확인](04_impl_audit_WU-001.md). 승인 기록의 Plan 2 식별자는 `7e5f832143e92ec968e487ca632b66bc0870252ac1028c3f4d481e4ebc9c4294`이다.
- 후보: WU-001 후보 1. [후보 목록](04_candidate_WU-001.sha256)의 SHA-256은 요청 및 04 기록에서 `47422108085e65b4ab6bf7f045fa987bc3b5d41ddc721a6f1923ff00b3999934`로 식별한다. 이번 명령 1은 목록 안의 파일 36개를 검사했으며 목록 자체의 해시를 별도로 계산하지 않았다.
- 실행 cwd: `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`. 아래 `.work/` 경로는 호스트 `/home/ubuntu/dev/Ulanzi_Plugins/opencode` 기준이다.
- 실측 ZIP SHA-256:
  - 기준 `.work/02-navigation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.2.0.zip`: `1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b`.
  - 실행 대상 `.work/03-conversation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.3.0.zip`: `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1`.
- Linux 실행기: 지정 `/home/ubuntu/.local/bin/node` 사용. `v24.21.0`은 요청 및 [제품 실행 가이드](../../../AGENTS.md)의 환경 기록이며 이번 요청으로 버전을 다시 출력하지 않았다. 공유 SDK는 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk`, 관찰 스크립트가 확인한 HEAD는 `550ab80c69285ecf259bd494a7fff767c14f0c0f`. 기존 설치를 fixture로 복사했고 설치 작업은 하지 않았다. 시뮬레이터 수신 주소는 `127.0.0.1:36629`.

## 실행

| 순서 / 정확한 명령 위치 | 실행 대상 | 실행 전 → 반환 후 관찰 시각 (UTC, 2026-11-30) | 종료 | 원시 결과 / 직접 한계 |
|---|---|---|---|---|
| 1 · [요청 8행](05_request_sim-01.md#L8) | 후보 목록의 제품 파일 | `02:39:01.373Z` → `02:39:05.534Z` | 1회, exit `0` | 셸 stdout: 36개 경로 모두 `OK`. 목록 파일 자체의 해시 출력은 없음. |
| 2 · [요청 12행](05_request_sim-01.md#L12) | 0.2.0 / 0.3.0 ZIP | `02:39:05.534Z` → `02:39:13.103Z` | 1회, exit `0` | 셸 stdout: 위 해시 2개, 아래 매니페스트 투영값 2개. 기준 ZIP은 실행하지 않음. |
| 3 · [요청 16행](05_request_sim-01.md#L16) | 최종 ZIP 실제 진입점 / 격리 SDK Simulator | `02:39:26.315Z` → `02:39:40.691Z` | 1회, exit `0` | stdout 원본 [received.json](validator-evidence/sim-01/received.json); stderr에 `add`/`paramfromapp`/`setactive` 및 `keydown`/`run`/`keyup` Simulator 로그. 키 관찰값은 stderr가 아닌 JSON의 플러그인 소켓 수신 자료에서 읽었다. |

시각은 도구 호출 직전·반환 직후 관찰 구간이며 OS 프로세스 시각은 아니다. 명령 3의 셸 stdout은 기존 파일을 덮어쓰지 않는 모드로 지정 JSON에 연결했다. 관찰 명령 누락 및 재시도 없음. 요청 실행 완전성: `complete`.

## 매니페스트와 소켓에서 읽은 값

ZIP 매니페스트의 `Version`은 각각 `0.2.0`, `0.3.0`. 두 `UUID` 모두 `com.ulanzi.ulanzistudio.opencode`였다. 두 `Actions[0:8]`의 UUID 배열은 아래 1–8행 UUID와 각각 동일한 값·순서였다. 표의 접미사는 모두 `com.ulanzi.ulanzistudio.opencode.` 뒤에 붙는다.

최종 ZIP 실행에서 첫 연결로 배치한 18개 슬롯을 두 번째 `/deckClient` 연결의 `init.activeKeys`에서 다시 읽었다. 아래 각 행은 재조회한 `placement`와 동일한 `uuid`, `key`, `actionid`의 `run` 1개(`code: 0`, `param: null`)를 담고 있다. 각 `hotkey`의 UUID는 서비스 UUID `com.ulanzi.ulanzistudio.opencode`, `key`와 `actionid`는 빈 문자열이었다. 키 값은 수신 순서대로 표기했다.

| `placement` 및 `run`의 `key` / `actionid` (문자열) | `placement` 및 `run`의 UUID 접미사 | `run` 수 | `hotkey.keylist` 수신 순서 | `hotkey` 수 |
|---|---|---:|---|---:|
| `"1"` / `"1"` | `sessions` | 1 | `Ctrl+X` → `L` | 2 |
| `"2"` / `"2"` | `models` | 1 | `Ctrl+X` → `M` | 2 |
| `"3"` / `"3"` | `agents` | 1 | `Ctrl+X` → `A` | 2 |
| `"4"` / `"4"` | `newSession` | 1 | `Ctrl+X` → `N` | 2 |
| `"5"` / `"5"` | `previousTab` | 1 | `Ctrl+Shift+Tab` | 1 |
| `"6"` / `"6"` | `nextTab` | 1 | `Ctrl+Tab` | 1 |
| `"7"` / `"7"` | `latestMessage` | 1 | `End` | 1 |
| `"8"` / `"8"` | `recentModel` | 1 | `F2` | 1 |
| `"9"` / `"9"` | `pageUp` | 1 | `PageUp` | 1 |
| `"10"` / `"10"` | `pageDown` | 1 | `PageDown` | 1 |
| `"11"` / `"11"` | `firstMessage` | 1 | `Home` | 1 |
| `"12"` / `"12"` | `lastUserMessage` | 1 | `Alt+End` | 1 |
| `"13"` / `"13"` | `previousUnreadTab` | 1 | `Alt+Shift+Up` | 1 |
| `"14"` / `"14"` | `nextUnreadTab` | 1 | `Alt+Shift+Down` | 1 |
| `"15"` / `"15"` | `nextAgent` | 1 | `Shift+Tab` | 1 |
| `"16"` / `"16"` | `recentModelReverse` | 1 | `Shift+F2` | 1 |
| `"17"` / `"17"` | `timeline` | 1 | `Ctrl+X` → `G` | 2 |
| `"18"` / `"18"` | `copyMessage` | 1 | `Ctrl+X` → `Y` | 2 |

수신 자료: 고유 배치 18개, 해당 구간의 `run` 18개, `hotkey` 24개(2개씩 6행, 1개씩 12행). 스크립트가 확인하는 첫 `run` 전 `hotkey` 수는 0이며, 각 행의 관찰 구간에서 표 외 추가 `run`·`hotkey`가 없었다. 일반 탭 두 행에 `Alt+Up`/`Alt+Down`은 없었다. 이는 각 행의 기대 수량 도달 뒤 250ms를 포함한 스크립트의 수신 범위이며, 이후의 임의 지연 메시지를 관찰한 것은 아니다. Windows 키 해석·VS Code 선점, D200H 물리 입력, 기존 Studio 배치 보존, 실제 OpenCode 동작 및 Windows 클립보드 귀착은 관찰하지 않았다.

## 종료, 정리 및 인계

- `OCCURRED`: 지정 부모 생성, 최종 ZIP의 격리 fixture 추출, 루프백 소켓 실행, 지정 JSON 보존. 명령 3은 [관찰 스크립트](../../../scripts/observe-simulator.mjs#L127)의 `finally`를 거쳐 종료했다. 이 경로는 소켓을 종료하고 Simulator·플러그인 자식의 종료 상태를 확인하거나 `exit` 이벤트를 기다린다. 개별 자식 PID·종료 코드나 별도 시스템 프로세스 목록은 수집하지 않았다.
- 종료 확인 및 JSON 보존 후 `.work/03-conversation-shortcuts/validator/sim-01/fixture`만 삭제했다. `sim-01/`을 읽어 항목이 0개임을 확인했으며 이 부모와 `validator/`는 남겼다. Main이 인수하며, 추가 사용이 없고 별도 정리 범위에 포함될 때만 부모를 정리할 수 있다.
- 두 ZIP 및 공유 SDK는 읽기 전용으로 사용했다. Main은 최종 ZIP을 후속 검증 및 인계에 필요한 동안, 기준 ZIP은 기준 대조·복구 참조가 끝날 때까지, 공유 SDK는 대체 환경과 사용·참조 종료가 확인될 때까지 유지한다. 이 보고서와 [수신 JSON](validator-evidence/sim-01/received.json)은 Main이 참조할 Work 근거로 남겼다.
- `NOT_ATTEMPTED`: 외부 네트워크·외부 쓰기, Windows 조작, 설치·배포·게시, 소스·권한 State·Git 변경. 이 기록은 해당 작업들의 실행 근거가 아니다.
