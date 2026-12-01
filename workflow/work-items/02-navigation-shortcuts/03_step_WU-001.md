# Step 1 — 탐색 버튼 0.2.0

Target Work Unit: WU-001. Lead Engineer 직접 설계·구현. [승인 Plan 2](02_plan_attempt-002.md) 및 상속 [Plan 1](02_plan.md), [준비도 판정](02_plan_review_attempt-002.md), [승인 기록](_pipeline_state.json), [검증 계약](03_validation_contract.md). [0.1.0 후보 감사](../01-basic-shortcuts/04_impl_audit_WU-001.md)의 실제 SDK/소켓/오류 계약이 기준이며, 후보 소스는 아직 변경하지 않았다.

## DS-001 — 키·액션 바인딩

현재 SDK `hotkey` 전송 형식, 서비스 UUID `com.ulanzi.ulanzistudio.opencode`, Studio 폴더 `com.ulanzi.opencode.ulanziPlugin`, 기존 세 전체 UUID/표시·키는 유지한다. D200H/Keypad 및 Windows 범위로 다섯 액션을 아래 고정 목록에 추가한다. 키 값은 [OpenCode V2 기본 키](https://opencode.ai/docs/cli/keybinds)에 근거한다. Studio 문자열 표기 및 VS Code 전달은 06에서 확인할 가정이다.

| ID | 서비스 UUID의 접미사 | Studio 요청 순서 | TUI 기능 |
|---|---|---|---|
| R1 | `newSession` | `Ctrl+X`, `N` | `session.new` |
| R2 | `previousTab` | `Alt+Up` | `session.tab.previous` |
| R3 | `nextTab` | `Alt+Down` | `session.tab.next` |
| R4 | `latestMessage` | `End` | `session.last` |
| R5 | `recentModel` | `F2` | `model.cycle_recent` |
| R6 | `sessions` / `models` / `agents` | `Ctrl+X`, `L` / `M` / `A` | 기존 목록만 열기 |

`Alt+Up/Down`은 공식 TUI 대체 기본키이며 VS Code에서 탭을 바꿀 수 있는 `Ctrl+Tab` 계열을 기본 후보로 택하지 않는다. `End`는 공식 세션 최신 위치 키다. 다른 입력 모드에서의 커서 이동과 혼동하지 않도록 테스트는 내용이 있는 대화의 위쪽을 표시하고 미전송 입력이 없는 일반 세션 화면에서 한다. `F2`는 최근 모델 두 개 이상이라는 검증 전제에서 실제 대상 표시를 비교한다. 버튼 이름/아이콘은 기존 SVG 스타일을 이어 가되 서로 구분한다. 액션별 편집 UI, `Esc`, `Enter`, 포커스 변경, 키맵 변경은 없다.

## DS-002 — 단일·연속 요청과 무재시도

현재 `app.js`의 고정 키맵을 액션별 한 개 또는 두 개 요청 배열로 확장한다. `run`인 알려진 액션에만 최초 OPEN 소켓과 현재 시퀀스 토큰을 잡는다. 기존 공식 SDK 등록·응답 및 좁은 `ws.send` 어댑터를 유지한다. 단일 요청이면 송신 콜백 뒤 토큰을 종료한다. 두 요청이면 첫 콜백 성공 후 기존 120ms 타이머로 후속 요청하며 동일 OPEN 소켓과 토큰을 재확인하고, 마지막 콜백 뒤 종료한다. 진행 중 새 `run`을 큐에 넣지 않는다. SDK 오류·닫힘, 동기 예외, 콜백 오류/기한 초과, 소켓 불일치 시 진행 토큰과 타이머를 해제한다. 늦은 콜백 무시, 취소 원인 진단, 자동 재시도·보정 없음은 유지한다. SDK 응답/송신 콜백이 TUI의 성공 신호는 아니다.

## DS-003 — 후보·업그레이드·관찰

`plugin/com.ulanzi.opencode.ulanziPlugin/`의 매니페스트와 런타임 npm 매니페스트 및 lock의 루트 버전을 `0.2.0`으로 맞추되 의존 버전/SDK 핀을 바꾸지 않는다. `scripts/build.sh`는 매니페스트 버전을 기준으로 새 ZIP/체크섬을 생성하고, ZIP 루트·허용 파일·고정 순서와 두 번 빌드한 바이트 동일성은 기존 절차를 유지한다. 기존 복구 ZIP과 감사 근거의 파일을 덮어쓰지 않는다.

제품 `docs/usage.md`에 신규 설치와 업그레이드를 구분한다. 사용자는 0.1.0의 폴더 또는 검증된 ZIP, 기존 키 위치를 기록하고 Studio를 완전히 종료한 뒤 **해당 플러그인 폴더만** 백업 위치로 옮겨 교체한다. 백업은 Studio가 감시하는 폴더 바깥. 되돌릴 때 0.2.0 시험용 배치를 해제하고 Studio 종료 후 같은 해당 폴더만 0.1.0으로 되돌린다. 기존 3개 배치를 지우거나 전체 프로필을 덮지 않는다. 경로나 기존 폴더 식별자가 예상과 다르면 설치 전 중단한다. 실제 보존은 06 전까지 주장하지 않는다.

`test/shortcuts.test.mjs`의 실제 소켓 케이스와 `scripts/observe-simulator.mjs`를 8개로 넓힌다. 예상 값은 앱 코드나 후보 매니페스트에서 추론하지 않고 별도의 DS-001 기대값을 테스트/관찰기에 고정한다. 05는 새 `init.activeKeys`에 서로 다른 8개 키/인스턴스가 남은 경우에만 각 `run`을 만들고, 소켓 프레임을 해당 세그먼트로 귀속한다. Windows 실기기는 승인 Plan 2의 빈 키, 세 탭 시작 상태와 중단 기준을 사용한다.
