# Step 3 — 0.4.0, 35개 세션 단축키

Target Work Unit: WU-001 · Lead Engineer 직접 설계·구현. [승인 Conception 2](01_conception_attempt-002.md), [Plan 3](02_plan_attempt-003.md), [Plan 3 검토](02_plan_review_attempt-003.md), [Plan 승인](_pipeline_state.json), [계약 3](03_validation_contract_WU-001_attempt-003.md).

[Step 1](03_step_WU-001.md)의 설계 및 [Step 2의 번호 탭 근거](03_step_WU-001_attempt-002.md)를 아래 범위만 빼고 상속한다. [Step 2 미수용](03_step_audit_WU-001_attempt-002.md)과 [검색 지원 근거](03_search_compatibility.md)는 그대로 보존한다. 위 미수용에서 번호 탭 근거는 해소됐으며, 검색 경로에 대한 요구 자체가 사용자의 범위 승인으로 제외되었다. 호환되지 않은 검색 경로를 수용하거나 검증을 약화한 것으로 해석하지 않는다.

## DS-001 변경

`findInSession` 액션·매핑(`Ctrl+X` → `F`)·아이콘·배치·시험·사용 안내를 **추가하지 않는다**. 현재 대화 검색을 최근 세션/프로젝트 메뉴 등 다른 동작과 바꾸지 않는다. 설정·OpenCode 설치를 건드리지 않는다.

기존 18개와 함께 신규 `tab1`…`tab10`, `reopenTab`, `openRecent`, `cycleVariant`, `showStatus`, `toggleSidebar`, `toggleTerminal`, `closeTab`만 추가한다. 각 요청 배열은 Step 1의 값·순서 그대로다. 숫자 탭은 R1–R10의 확인 가능한 v2.4.2 TUI 모드·등록 근거를 계속 적용하고, 사용자의 실제 Windows 경로가 그 근거에 맞는지 결과로 구별한다. SDK·락, 토큰 취소와 무재시도 경계 역시 그대로 유지한다.

## DS-002 변경

매니페스트·런타임·lock 0.4.0의 단일 ZIP에 **35개 액션**을 넣는다. 기존 0.3.0 폴더·서비스·18 액션 ID와 요청을 유지한다. Linux의 35개 고유 합성 배치에서 각각 실제 `run`에 귀속된 **45개 `hotkey` 프레임**을 기대한다(두 키 10개, 단일 25개). 기존 루프백 오류/겹침/지연 콜백의 회귀를 유지한다. Windows에서는 기존 붙여둔 키부터, 숫자 탭과 나머지 해당 신규 기능을 사용자 직접 시험한다. 35개를 기기에 동시에 배치할 필요는 없다. 서버 ZIP 출처만 확인하며 사용자 해시는 요구하지 않는다.
