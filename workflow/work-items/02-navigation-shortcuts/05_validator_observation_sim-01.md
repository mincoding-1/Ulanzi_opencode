# Validator Observation: Phase 05 / sim-01

## 관찰 세트

- Main/Lead Engineer [요청](05_request_sim-01.md), [승인 Plan 2](02_plan_attempt-002.md) 및 [상속 Plan 1](02_plan.md), [승인·권한 기록](_pipeline_state.json), [V3](03_validation_contract.md), [후속 계약](03_validation_contract_WU-001_attempt-002.md).
- `WU-001` 후보 2: [후보 목록](04_candidate_WU-001_attempt-002.sha256)의 SHA-256 `57d2358b5d1661ee3732a16f96c9411025464f3f13c92700762f1fcd742c5185`는 Main 및 [04 감사](04_impl_audit_WU-001_attempt-002.md)가 제공한 신원이다. 이번 실행의 1번은 목록 자체의 해시가 아니라 목록의 파일 26개를 직접 검사했다. 제품에 Git HEAD가 없다는 사실은 04 감사 출처이며 여기서 별도로 재검사하지 않았다.
- 작업 디렉터리: `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`. 런타임 실행 경로: `/home/ubuntu/.local/bin/node` (요청 및 제품 AGENTS 식별값 `v24.21.0`; 이번 요청에는 별도 버전 출력 명령 없음).
- 최종 대상은 아래 0.2.0 ZIP에서 추출한 플러그인과, 지정 공유 SDK의 핀을 확인한 뒤 `server/`, `static/`, `package.json`, 설치된 `node_modules/`를 새 fixture에 복사하여 구동한 Linux 시뮬레이터다. 스크립트가 비교한 SDK HEAD는 `550ab80c69285ecf259bd494a7fff767c14f0c0f`; 핀의 `app.js`로 만든 fixture 진입점은 수신 프레임을 기록하며 임시 루프백 `127.0.0.1:33191`에서 동작했다.

## 실행 기록

각 명령은 요청 순서대로 한 번 실행했다. 시각은 2026-11-29, UTC+09:00이다.

| 항목 | 실행 | 시작–종료 | 종료 | 원시 결과 / 한계 |
|---|---|---|---|---|
| 1. 후보 목록 검사 | 예 | 20:25:06–20:25:06 | 코드 0 | `AGENTS.md`, `docs/usage.md`, 목록의 플러그인 파일 18개, `README.md`, `scripts/` 2개, `test/` 3개에 각각 `OK` (총 26개). |
| 2. ZIP·매니페스트 | 예 | 20:25:12–20:25:12 | 코드 0 | 아래 SHA-256과 ZIP 내부 매니페스트의 `Version`, `UUID`, `Actions[0:3]`의 UUID. 런타임 `package.json`과 lock 버전은 이 명령의 출력에 없다. |
| 3. 시뮬레이터 | 예 | 20:25:19–20:25:22 | 코드 0 | [수신 JSON](validator-evidence/sim-01/received.json) (출력 JSON의 공백만 정규화; 진단 로그 제외). `run` 응답과 `hotkey`는 Linux 루프백에서 관찰한 별도 프레임이다. |

### 지정 명령 원문

```sh
sha256sum -c workflow/work-items/02-navigation-shortcuts/04_candidate_WU-001_attempt-002.sha256
```

```sh
for zip in /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/01-basic-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.1.0.zip /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/02-navigation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.2.0.zip; do sha256sum "$zip" && unzip -p "$zip" com.ulanzi.opencode.ulanziPlugin/manifest.json | jq -ce '{Version,UUID,existing:(.Actions[0:3]|map(.UUID))}' || exit 1; done
```

```sh
/home/ubuntu/.local/bin/node scripts/observe-simulator.mjs /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/02-navigation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.2.0.zip 1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/ulanzi-opencode-setup/project-foundation/run-01/sdk /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/02-navigation-shortcuts/validator/sim-01/fixture
```

## ZIP의 실제 해시와 선언

| 파일 | SHA-256 | `Version` | 서비스 `UUID` | 첫 세 액션 UUID (순서대로) |
|---|---|---|---|---|
| `Ulanzi_opencode-0.1.0.zip` | `e789f70195ed70065b1fea8399c70b525c2be583c4f707c284eafc9b31a8b893` | `0.1.0` | `com.ulanzi.ulanzistudio.opencode` | `com.ulanzi.ulanzistudio.opencode.sessions`, `com.ulanzi.ulanzistudio.opencode.models`, `com.ulanzi.ulanzistudio.opencode.agents` |
| `Ulanzi_opencode-0.2.0.zip` | `1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b` | `0.2.0` | `com.ulanzi.ulanzistudio.opencode` | `com.ulanzi.ulanzistudio.opencode.sessions`, `com.ulanzi.ulanzistudio.opencode.models`, `com.ulanzi.ulanzistudio.opencode.agents` |

## 새 deckClient 연결의 배치와 수신 프레임

첫 연결에서 8개를 배치하고 닫았다. 같은 시뮬레이터의 두 번째 연결에서 반환된 `init.activeKeys`의 8개 `(uuid, key, actionid)`로 각각 `run`을 한 번 보냈다. 각 수신 `run` 응답은 해당 배치와 같은 `(uuid, key, actionid)`를 담고 `code: 0`, `param: null`이었다. 아래 숫자 표기는 슬롯과 인스턴스의 문자열 값이다. 모든 `hotkey` 프레임은 `uuid: "com.ulanzi.ulanzistudio.opencode"`, `key: ""`, `actionid: ""`였다.

| 재조회 UUID | 재조회 `key` / `actionid` | 수신 `run`의 `key` / `actionid` (수) | 수신 `hotkey.keylist` 순서 | `hotkey` 수 |
|---|---|---|---|---:|
| `com.ulanzi.ulanzistudio.opencode.sessions` | `"1"` / `"1"` | `"1"` / `"1"` (1) | `Ctrl+X` → `L` | 2 |
| `com.ulanzi.ulanzistudio.opencode.models` | `"2"` / `"2"` | `"2"` / `"2"` (1) | `Ctrl+X` → `M` | 2 |
| `com.ulanzi.ulanzistudio.opencode.agents` | `"3"` / `"3"` | `"3"` / `"3"` (1) | `Ctrl+X` → `A` | 2 |
| `com.ulanzi.ulanzistudio.opencode.newSession` | `"4"` / `"4"` | `"4"` / `"4"` (1) | `Ctrl+X` → `N` | 2 |
| `com.ulanzi.ulanzistudio.opencode.previousTab` | `"5"` / `"5"` | `"5"` / `"5"` (1) | `Alt+Up` | 1 |
| `com.ulanzi.ulanzistudio.opencode.nextTab` | `"6"` / `"6"` | `"6"` / `"6"` (1) | `Alt+Down` | 1 |
| `com.ulanzi.ulanzistudio.opencode.latestMessage` | `"7"` / `"7"` | `"7"` / `"7"` (1) | `End` | 1 |
| `com.ulanzi.ulanzistudio.opencode.recentModel` | `"8"` / `"8"` | `"8"` / `"8"` (1) | `F2` | 1 |

첫 `run` 전 `hotkey` 0개, 수신 `run` 응답 8개 및 `hotkey` 총 12개. 스크립트가 구간별 수신 후 250ms씩 대기해 집계한 범위에서 추가 `hotkey`는 없었다. 진단 로그의 `keydown`/`keyup`은 SDK 시뮬레이터가 보낸 이벤트로, 수신 `hotkey` 수나 OS 키 소비에 포함하지 않았다.

## 종료, 보존 및 직접 한계

- 시뮬레이터와 추출 플러그인 자식은 관찰기 `finally`에서 종료를 확인했다. 관찰기는 소켓을 종료하고, 아직 종료되지 않은 자식에 `kill()`을 호출한 뒤 각각의 `exit`를 기다리는 경로를 완료해 코드 0으로 반환했다. 자식별 PID/종료 코드·신호는 출력되지 않았고 별도 프로세스 명령은 실행하지 않았다.
- 임시 부모 경로 생성, fixture 생성 및 루프백 실행, 수신 JSON 보존, 지정 fixture 정리: `OCCURRED`. 수신 JSON을 먼저 보존했으며 20:25:54 UTC+09:00에 `/home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/02-navigation-shortcuts/validator/sim-01/fixture`만 제거 후 경로 부재를 확인했다. `validator/sim-01/` 부모는 남겨 두었다. 부모는 Main이 소유하며, 참조·사용이 끝났음을 확인한 뒤 정리할 수 있다.
- Main 제공 출처: [후보 2 구현 기록](04_impl_WU-001_attempt-002.md)의 기존 0.2.0 ZIP 빌드 `OCCURRED` (후보 2에서 재빌드하지 않음), Windows 실행 및 전달 `NOT_ATTEMPTED`; 이번 요청에서 이를 실행하거나 반복하지 않았다. 두 ZIP과 공유 SDK는 읽기 전용으로 사용했다. Main은 최종 ZIP을 후속 관찰·인계와 참조 종료까지, 0.1.0 ZIP을 사용자 복구 사본 확보 및 대체/보존 결정과 참조 종료까지, 공유 SDK를 대체 또는 참조 종료까지 유지한다. 이 보고서와 수신 JSON은 Work 관찰 근거로 보존하며 별도 정리 대상이 아니다.
- 이번 요청에서 재빌드, 의존성 설치, 외부 네트워크, 사용자 전달·설치·배포, Windows/실기기 접근, 제품 소스·권한 상태·Git 변경: `NOT_ATTEMPTED`. Windows 기존 배치 이관·복구, Studio/VS Code의 키 전달과 실제 OpenCode TUI 효과는 관찰하지 않았다. 재조회는 같은 Linux 시뮬레이터 프로세스의 새 연결이며, 재시작 후 복원이나 Windows 프로필 유지의 관찰이 아니다.

미실행 요청 항목: 없음. 요청 실행 완전성: `complete` (실행 여부만).
