# Validator 관찰: sim-01

## 관찰 세트 식별

- Phase 05, WU-001 · Main/Lead Engineer의 [정확한 요청](05_request_sim-01.md).
- 근거: [Plan 1](02_plan.md), [Plan 리뷰](02_plan_review.md), [Plan 1 및 비공개 Beta RUN 사용자 승인 기록](_pipeline_state.json), [검증 계약 2의 V3](03_validation_contract_WU-001_attempt-002.md), [04 구현 감사](04_impl_audit_WU-001.md). Plan 1의 실제 SHA-256은 승인 기록의 `e2875e5b1e7bdc4f023c8a6ce99eddfe878605fb3beac03fd8889c61be34e4bd`와 일치했다.
- 후보 1: [후보 파일 목록](04_candidate_WU-001.sha256)의 실측 SHA-256 `44edb662b8b6c7ed793c199c330dbf7f3f260527f1508946789b129d7843b7ce`. 실제 ZIP은 `/home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/01-basic-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.1.0.zip`, 실측 SHA-256 `e789f70195ed70065b1fea8399c70b525c2be583c4f707c284eafc9b31a8b893`로 04 감사의 ZIP 경로 및 해시와 일치했다. 새 빌드를 생성하지 않았다.
- 대상: Linux 제품 cwd `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`, Node `/home/ubuntu/.local/bin/node`의 실측 버전 `v24.21.0`. SDK 루트 `/home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/ulanzi-opencode-setup/project-foundation/run-01/sdk`의 실측 HEAD `550ab80c69285ecf259bd494a7fff767c14f0c0f`. SDK 시뮬레이터의 기존 `node_modules`를 fixture에 복사해 사용했다(예: 설치된 `ws` `8.18.0`). 실제 루프백은 `127.0.0.1:42339`였다. 설치 또는 외부 네트워크 접근은 수행하지 않았다.

## 실행 관찰

두 명령을 제품 cwd에서 순서대로 각 1회 실행했다. 시각은 UTC다.

| 순서 | 실행 | 시작 | 종료 | 종료 상태 | 원시 결과 |
|---|---|---|---|---|---|
| 1 | 실행함 | `2026-11-29T10:31:58.140553542Z` | `2026-11-29T10:31:58.144307153Z` | 코드 `0`, 종료 | 후보 목록의 20개 항목 모두 `: OK` 출력. `scripts/observe-simulator.mjs: OK` 포함. |
| 2 | 실행함 | `2026-11-29T10:32:04.728201878Z` | `2026-11-29T10:32:06.250555124Z` | 코드 `0`, 종료 | [명령이 출력한 수신 JSON](validator-evidence/sim-01/received.json). 전체 서버 프레임 덤프가 아니라 관찰 스크립트가 출력한 세 구간이다. |

명령 1:

```sh
sha256sum -c workflow/work-items/01-basic-shortcuts/04_candidate_WU-001.sha256
```

명령 2:

```sh
/home/ubuntu/.local/bin/node scripts/observe-simulator.mjs /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/01-basic-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.1.0.zip e789f70195ed70065b1fea8399c70b525c2be583c4f707c284eafc9b31a8b893 /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/ulanzi-opencode-setup/project-foundation/run-01/sdk /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/01-basic-shortcuts/validator/sim-01/fixture
```

명령 2는 `listUpdated`에서 찾은 `com.ulanzi.opencode.ulanziPlugin`의 액션을 `activeKeys`로 보내고, 새 `/deckClient`가 받은 `init.activeKeys`와의 일치 검사를 거친 뒤, 그 상태에서 키별 `run`을 생성했다. 아래 배치는 스크립트가 출력한 `placement`이며 전체 `listUpdated` 및 `init` 페이로드는 출력되지 않았다.

| 키 | `actionid` | 배치 및 routed `run`의 `uuid` | 수신 `run` | 수신 `hotkey.keylist` 순서 | 수량 |
|---|---|---|---|---|---|
| `"1"` | `"1"` | `com.ulanzi.ulanzistudio.opencode.sessions` | 1개, `code: 0`, `param: null` | `"Ctrl+X"` → `"L"` | 2 |
| `"2"` | `"2"` | `com.ulanzi.ulanzistudio.opencode.models` | 1개, `code: 0`, `param: null` | `"Ctrl+X"` → `"M"` | 2 |
| `"3"` | `"3"` | `com.ulanzi.ulanzistudio.opencode.agents` | 1개, `code: 0`, `param: null` | `"Ctrl+X"` → `"A"` | 2 |

여섯 `hotkey` 프레임의 `uuid`는 모두 `com.ulanzi.ulanzistudio.opencode`, `key`와 `actionid`는 모두 빈 문자열이었다. 첫 `run` 전에 `hotkey` 0개 및 관찰 종료까지 총 6개인 조건을 검사하는 스크립트가 종료 코드 `0`을 냈다. 세 구간에 추가 `hotkey`는 기록되지 않았다. 별도 SDK 진단 출력에는 각 키의 `add`, `paramfromapp`, `setactive`와 `keydown`, `run`, `keyup`도 있었다. 이 출력은 키 소비를 나타내지 않는다.

## 제한 및 자원 처분

- 합성 클라이언트와 로컬 시뮬레이터 소켓을 관찰했다. `run`의 `code: 0`은 SDK 응답 필드이며 OS 키 입력이나 OpenCode 목록 열림의 관찰이 아니다. 브라우저 드래그, Windows 11/Studio 3.4.16 설치와 배치, D200H 입력, Windows Node 20 호환, VS Code 포커스와 전달, 실제 목록 열림은 관찰하지 않았다. 추가 입력 부재는 스크립트가 기록한 메시지와 관찰 구간에 한정된다.
- Beta RUN은 Plan과 승인 기록의 별도 범위다. 이 관찰에서 배포·전달·Windows 실행·외부 쓰기·설정 변경은 `NOT_ATTEMPTED`였다. 제품 소스와 권한 State를 변경하지 않았다.
- 관찰 프로세스는 소켓 종료와 시뮬레이터 및 플러그인 자식 종료를 기다리는 `finally`를 거쳐 종료했다. 정리 직전 해당 fixture 경로를 명령 인수로 가진 Node 자식 조회는 일치 없음(조회 코드 `1`)이었다. 수신 JSON을 Work에 보존한 후 지정 `sim-01/fixture`만 제거했고 경로 부재를 확인했다.
- 호스트 `.work/01-basic-shortcuts/validator/sim-01/` 및 그 상위 `validator/`는 그대로 남겼다. Main이 인수하며, 이 관찰에서 근거로 참조하는 자료는 Work의 보고서와 JSON에 있다. 남은 부모 디렉터리의 정리는 이 요청 범위 밖이다. 후보 ZIP과 공유 SDK는 읽기 전용으로 사용했다. Main이 ZIP과 핵심 확인 로그를 05/06/07 인계까지 보존하고, 공유 SDK는 제품 AGENTS의 교체 또는 참조 종료 조건에 따라 관리한다.

미실행 요청 명령: 없음. 요청 실행 완결성: `complete`.
