# 기획 확인 — 하위 세션 좌우 화살표

2026-12-02 · Lead Engineer. 사용자가 승인한 43개 [기획안](01_conception.md)의 보호 범위를 임의로 줄이지 않는다. 0.4.0 Work의 선행 [v2.4.2 고정 소스](../04-session-shortcuts/03_step_WU-001_attempt-002.md)에서 다음을 대조했다.

- [기본 키 정의](https://github.com/anomalyco/opencode/blob/fc31a485317970bcf6be7b431a9830aaef875731/packages/tui/src/config/keybind.ts#L138-L141)는 `session.child.next`/`previous`에 `right`/`left`를 나열하지만, 이 고정 풀스크린 TypeScript TUI의 `src` 전체에서 두 ID에 대한 키 정의 이외의 명령 등록·처리는 찾지 못했다. v2.4.3의 확인 가능한 세션 라우트에서도 두 ID가 보이지 않았다. 다른 구현이나 버전까지 부재라고 가정하지 않는다. 화살표 전송 자체로 하위 세션 이동을 보장하지 않는다.
- [세션 라우트의 `↓`와 `↑`](https://github.com/anomalyco/opencode/blob/fc31a485317970bcf6be7b431a9830aaef875731/packages/tui/src/routes/session/index.tsx#L1407-L1441)는 등록되어 있다. 다만 `↓`는 상위 세션에서 composer의 상태에 따라 하위 에이전트·셸·스크립트 등 먼저 표시할 탭을 고르는 토글이다. 하위 에이전트가 있는 시험 상태와 실제 표시 탭을 구분해야 한다. `↑` 복귀는 현재 세션의 `parentID`가 있는 상태에 적용된다. 실제 Windows 터미널 전달은 미관찰이다.
- 추천: 좌우 두 버튼만 보류, 명령 메뉴·하위 에이전트 패널·상위 세션 복귀·반 페이지 위/아래·단축키 도움말의 여섯 신규 버튼과 기존 두 일반 탭 키 복원을 계속한다. 기존 35개 + 6개 = 41개. 이는 사용자 승인 범위 변경이며 제품 수정이나 대체 동작 승인이 아니다.

재현: 호스트에 이미 있는 `.work/04-session-shortcuts/lead-engineer/source-01/upstream/packages/tui/src`와 같은 경로의 고정 v2.4.3 세션 소스를 읽기 전용으로 사용했다. 제품/설정/Windows 동작을 바꾸지 않았다.
