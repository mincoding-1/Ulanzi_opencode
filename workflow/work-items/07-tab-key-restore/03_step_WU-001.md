# Step 1 — 일반 탭 Ctrl 키 복원

Target Work Unit: WU-001 · Lead Engineer 직접 설계·구현. [승인 Plan 2](02_plan_attempt-002.md), [상속 Plan 1](02_plan.md), [계약](03_validation_contract.md). 제품 기준 `e5ee845b856ebbde45f2392b6663a43789f69a58`의 [0.6.0 후보 파일 67개](../06-pane-prompt-navigation/04_candidate_WU-001.sha256)가 일치한다. [0.6.0 Linux 관찰](../06-pane-prompt-navigation/05_integration_report.md)은 기준 증거만 제공한다.

## DS-001 — 두 키만 변경

`app.js`의 일반 `previousTab`과 `nextTab`은 각각 단일 `keylist` 문자열 `Ctrl+Shift+Tab`, `Ctrl+Tab`으로 바꾼다. 같은 ID, 순서 및 50개 액션 선언을 유지한다. 나머지 48개 키, SDK, `ws`, 서비스 UUID, Windows/Keypad/D200H 선언 및 설치 폴더를 변경하지 않는다. 세션 탭이 활성화된 OpenCode v2.4.3의 `session.tab.previous/next` 기본 대안과 `cycle(-1/+1)` 경로가 근거다. 사용자의 VS Code 전달·화면 결과는 미확인이다.

## DS-002 — 동일 전송·별도 ZIP

현재 `run` 경로·동일 OPEN 소켓·활성 토큰 하나·120ms 리더 간격·단계별 750ms 제한·실패/close/지연 취소·무큐잉/무재시도를 유지한다. 매니페스트·런타임 패키지·npm lock의 두 필드를 `0.6.1`로 갱신하고 독립 기대 키/테스트 버전, README 및 설치·복구 안내만 조정한다. 기존 0.6.0 ZIP을 바꾸지 않는다. 플러그인·Main·Validator는 VS Code/OpenCode 설정을 열거나 변경하거나 포커스를 보정하지 않는다.

## DS-003 — 첫 실기기 판단

05에서 확인한 바로 그 ZIP을 사용자가 설치한다. 서로 다른 이름으로 전환 가능한 같은 VS Code 그룹의 편집기 탭 2개 이상 중 시작 탭을 기록하고, OpenCode 탭 A–B–C와 탭 수를 기록한다. **다른 버튼보다 먼저** 통합 터미널에 포커스를 두고 B→A를 시험한다. 편집기 선택과 OpenCode 탭 수가 그대로인지 확인한다. 결과가 명확하고 의도대로일 때만 동일 편집기·터미널 포커스 및 B에서 B→C를 따로 시험한다. VS Code 선점·오동작·불명 결과면 즉시 중단하며 반복·설정 변경·다른 표본 시험은 하지 않는다. 사용자만 필요 시 보관된 0.6.0 플러그인 폴더를 복구한다. 양방향 확인 후 배치와 변경 없는 핵심 키의 표본으로 넘어간다. Windows 해시 제출·50개 동시 배치는 없다.
