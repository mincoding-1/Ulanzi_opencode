# Step 1 — 0.5.0 / 41개 OpenCode 단축키

Target Work Unit: WU-001 · Lead Engineer 직접 설계·구현. [승인 Plan 2](02_plan_attempt-002.md), [Plan 1 상속](02_plan.md), [승인 기록](_pipeline_state.json), [검증 계약](03_validation_contract.md). [0.4.0 후보](../04-session-shortcuts/04_candidate_WU-001.sha256)의 실제 폴더·ID·매핑, 고정된 [서버 ZIP](../04-session-shortcuts/06_delivery.md) 및 [통합 근거](../04-session-shortcuts/05_integration_report.md)를 출발점으로 삼는다. 선행 사용자 보고는 0.5.0 검증을 대체하지 않는다.

## DS-001 — 매핑과 적용 가능한 화면

같은 서비스 UUID `com.ulanzi.ulanzistudio.opencode`, 설치 폴더 `com.ulanzi.opencode.ulanziPlugin`, D200H 및 Windows 선언과 기존 35개 전체 액션 선언을 유지한다. 기존 `previousTab` / `nextTab` 요청 **두 개만** `Alt+Up` / `Alt+Down`으로 복원한다. 그 외 기존 33개는 그대로다.

| ID | 서비스 UUID 접미사 | Studio 키 요청 | 사용자가 확인할 조건 |
|---|---|---|---|
| R1 | `commandPalette` | `Ctrl+P` | 사용자가 터미널 포커스에서 키가 OpenCode로 전달되도록 직접 설정한 경우 Commands만 열림, 자동 선택·실행 없음. 에디터 포커스에서는 원래 VS Code 빠른 열기 보존. |
| R2 | `subagentPicker` | `Down` | 상위 테스트 세션, picker 닫힘, 실제 하위 에이전트가 있고 활성 스크립트 등 다른 탭 우선 상태가 없으며 프롬프트 기록이나 다른 메뉴가 이 입력을 받지 않는 상태에서 하위 에이전트 탭이 보임. 프롬프트 내용·선택 변경 없음. |
| R5 | `parentSession` | `Up` | 상위가 알려진 하위 세션에서 그 상위 대화로 이동. 프롬프트/다른 목록이 입력을 받으면 성공 아님, 세션을 삭제·중단하지 않음. |
| R6/R7 | `halfPageUp` / `halfPageDown` | `Ctrl+Alt+U` / `Ctrl+Alt+D` | 긴 대화의 구별 가능한 중간 위치에서 해당 버전의 Half page와 일치하는 위/아래 이동. 한 줄 또는 일반 페이지와 별도로 구별. |
| R8 | `whichKey` | `Ctrl+Alt+K` | 다른 메뉴가 없는 적절한 OpenCode 화면에서 닫힘→열림, 실제 열림 확인 뒤 별도 입력으로 닫힘, 명령 자동 선택·실행 없음. |

적용 근거: 사용자의 실제 시험 런타임 v2.4.3과 동일한 [고정 v2.4.3 TS TUI](https://github.com/anomalyco/opencode/tree/4e517ca4987fd57daffef1b47dd16c31c165b114/packages/tui/src)에서 `config/keybind.ts`의 기본값을 읽었다. `app.tsx:776…`의 팔레트 경로와 `870…`의 이전/다음, `routes/session/index.tsx:1076…`의 반 페이지 및 `1534…`의 picker/상위 세션 명령을 확인했다. 고정 구현의 Half page는 일반 페이지보다 작으며 정확한 Windows 픽셀 위치는 고정하지 않는다. 실제 which-key 코드 등록은 같은 소스 트리에서 찾지 못했으나 **[동일 사용자 v2.4.3 환경의 직접 키보드 토글 보고](02_user_key_trial.md)**가 있어 Plan 2의 별도 사전 근거로 사용한다. D200H/동일 ZIP의 최종 토글, 무실행 및 실제 적용은 별개다.

## DS-002 — 변경하지 않는 키 전달 경계

현재 `app.js`의 알려진 `run`·같은 OPEN 소켓의 단일 요청 토큰을 재사용한다. 여섯 신규 및 두 변경 요청은 각 하나의 `keylist` 프레임이다. 0.4.0의 기존 2키 단축키 종료/오류 취소, 120ms 후속 간격, 750ms 제한, 늦은 콜백 무시 및 무큐잉·무자동 재시도는 기존 경계다. 화살표가 들어간 이름과 안내는 사용 화면을 드러내되 앱이 OpenCode 화면 상태를 읽거나 포커스를 보정한다고 하지 않는다. 하위 좌우 액션, `Esc`, 직접 요청 전송·설정 변경은 없음. 확인되지 않은 효과는 반복하지 않는다.

## DS-003 — ZIP 및 복구

Studio/런타임/lock의 제품 버전은 `0.5.0`; SDK/의존 핀 유지. 41개 액션 및 동일 스타일의 독립 SVG, 고정 키 기대 목록, 현재 빌더·루프백 검사는 41개로 확장한다. 시뮬레이터 합성 슬롯은 41개, 실제 수신 요청 51개(2키 10, 단일 31). 물리 슬롯 수와 무관하다. 기존 0.4.0 ZIP/폴더는 복구용으로 유지. Windows에서 현재 배치 위치를 먼저 기록하고 Studio 종료 후 해당 플러그인 폴더만 백업/교체/복원한다. 서버 ZIP 출처만 사용자에게 확인한다. `Ctrl+P`의 VS Code 전달 설정은 사용자만 결정·수행하며 플러그인이나 Main/Validator가 설정에 접근하지 않는다. 실기기 조건이 안 맞으면 [Plan 2](02_plan_attempt-002.md)의 반환·중단을 따른다.
