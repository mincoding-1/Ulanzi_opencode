# Phase 03 독립 재감사 — 세션 바로가기 WU-001

- Mode: `step_design_audit` · Work: `04-session-shortcuts` · Target Work Unit: `WU-001`.
- 대상: [Step 2](03_step_WU-001_attempt-002.md) SHA-256 `02c18be632c2a5bdf0f8abffe7d2ffeaaa9467eb1d43ee746b3a9c24a2abf88b`, [계약 2](03_validation_contract_WU-001_attempt-002.md) SHA-256 `5a75232eedc86bcf5994531e1c4fa29a80150d29cefb485791d9c50877405f6a`; 상속 [Step 1](03_step_WU-001.md)의 DS-001/002와 [계약 1](03_validation_contract.md)의 V1–V4는 [첫 감사](03_step_audit_WU-001.md)에 기록된 해시와 일치한다.
- 기준: [승인 Conception 1](01_conception.md), [Plan 2](02_plan_attempt-002.md) SHA-256 `abe8bc7fb02b5a9c4999f4d72c6e4147c9d78c8cdbcf9e9c118cc3868614a72a` 및 상속 [Plan 1](02_plan.md), [독립 준비 판정](02_plan_review_attempt-002.md), [Plan 2·비공개 Beta RUN 사용자 승인 기록](_pipeline_state.json), 승인 제품 기준·활성 Profile·Manual40/60. 첫 감사 이후 번호 명령의 소스 대조 및 적용 판별 V0 추가가 재감사 사유다.

## R1–R10 — 첫 감사 P1 종결

Step 2에 인용된 `anomalyco/opencode` v2.4.2 커밋 `fc31a485317970bcf6be7b431a9830aaef875731`의 로컬 추출본을 읽었다. `source-01/tree.json`은 같은 커밋 ID를 가리키며, 아래 TUI 주요 파일 및 R13의 세션 라우트 파일의 Git blob 해시가 그 트리와 일치했다. 네트워크에서 태그를 다시 조회하거나 사용자 바이너리를 대조하지 않았다.

- `packages/tui/src/config/keybind.ts:143–161`의 `ctrl+1`~`ctrl+9`, `ctrl+0`은 각각 `session.tab.select.1`~`.10`이다. `app.tsx:121–150,860–867,914–921,1332–1368`은 명령 ID와 바인딩 목록을 따로 등록하고 탭 활성 여부로 두 레이어를 상호 배타적으로 활성화한다. `context/keymap.tsx:60–79,207–261`의 렌더러 키맵·쉼표 구분 바인딩 처리·`useBindings`에서 유효 설정이 ID에 연결되고 명명된 `run`을 호출하는 경로를 확인했다. 키 표나 등록명만 대조한 것이 아니다.
- `context/session-tabs.tsx:69,501–505`의 `selectIndex(i)`는 탭 모드에서만 기존 `state().tabs[i]`로 이동하며, 자리가 없으면 이동하지 않는다. 반면 `context/local.tsx:657–665,704–709`의 `quickSwitch(i+1)`은 기존 최상위 세션 중 고정된 세션의 슬롯을 별도로 읽는다. 검토한 소스에서 1~9만 있고 기본키는 `<leader>숫자`다. 이 소스의 빠른 슬롯 10 부재를 다른 대상 버전에 일반화하지 않는다.
- V0는 Plan 2의 **05 전** 대조를 충족한다. 근거는 탭이 활성화되고 해당 기본 바인딩이 실제로 유효한 풀스크린 TypeScript TUI에서 입력이 그 레이어에 도달할 경우로 한정된다. 호스트 버전 출력만으로 사용자 실행 파일·TUI 구현·유효 키맵·활성 입력 상태 및 Studio/VS Code 선점 여부를 알 수 없다. 다른 구현의 기본키 정의만으로 디스패치를 추정할 수도 없다. 06에서는 실제 대상에 적용 가능한 해석 근거 또는 번호별로 빠른 슬롯 대상과 탭 위치를 구별할 수 있는 시험이 필요하고, 어느 경우든 각 번호의 다른 시작점·기존 목표 도착·새 탭/세션 없음·VS Code 그룹/탭 불변을 직접 확인한다. 구별 근거가 없거나 탭이 없으면 해당 번호는 미검증이다. 04/05 전송 프레임은 이 관찰을 대신하지 않는다.

## 상속 범위

0.3.0 기준 [후보 목록](../03-conversation-shortcuts/04_candidate_WU-001.sha256)의 36개 제품 파일이 실제 파일과 일치하며, 기준 ZIP SHA-256 `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1`, Simulator SDK HEAD `550ab80c69285ecf259bd494a7fff767c14f0c0f`, 제품 런타임 `ws` 8.23.1 잠금을 확인했다. 이 기준과 보호 의미가 그대로여서 첫 감사의 패키지·시퀀스·격리 Simulator 근거를 재사용한다. V1–V3의 기존 18개 회귀, 단일 자체 완결 ZIP, 36개 합성 배치와 47프레임 확인은 여전히 구현 이후 의무다. R11–R12/R14–R20에는 다른 차단 소견이 없다. 유휴 테스트 탭만 닫기 → 목록에 세션 남음 → 같은 OpenCode 탭 재열기, 기존 18개 무재배치 및 동작, 사용자 전용 Windows 검증과 단일 폴더 복구는 유지된다. 선점·결과 불명 시 반복 금지, 설정 변경·원격 조작·Windows 해시·공개 게시 제외도 그대로다.

## P1 — R13의 고정 검색 키가 확인 가능한 대상 소스의 기본 검색 경로에 연결되지 않는다

[Conception R13](01_conception.md#사용자-성공-기준)은 현재 OpenCode 대화의 검색 화면만 열고 자동 입력·선택하지 않는 효과를 요구한다. [Plan 1 WU-001](02_plan.md#wu-001-탐색세션-동작-18개-추가-기존-18개-유지)은 `Ctrl+X → F`가 같은 `session.find` 동작의 기본키인지 확인하도록 한다. 그러나 상속된 [Step 1 DS-001](03_step_WU-001.md#ds-001--액션과-전송)은 이 두 프레임을 고정하고 공개 문서에 의존한다. 번호 키의 근거로 읽은 같은 고정 v2.4.2 풀스크린 TS TUI의 `packages/tui/src/config/keybind.ts`에서 기본 리더는 `ctrl+x`지만(41–46행), 정의 전체에서 `session.find`, `<leader>f`, `super+f`가 확인되지 않는다. 해당 `src/`에서 `session.find` 등록도 찾지 못했다. `routes/session/index.tsx:1077–1085`의 별도 명령은 메시지로 이동하는 `session.timeline`이며 이 두 프레임의 검색 디스패치 근거가 아니다. 이 충돌은 Windows 선점 이전의 소비 경로 문제다. 다른 버전·구현에서 검색이 없다는 단정은 아니지만, 현재 설계가 채택한 키가 승인 효과에 이르는 경로를 확인 가능한 대상에서 설명하지 못한다. V1/V3에서 두 프레임이 정확해도 이 공백은 남는다.

**종결 조건 — `DESIGN_OR_BASIS_RETURN`:** Main/Lead Engineer는 승인된 설정 불변 범위에서 해당 키 또는 같은 효과의 기본 조합이 실제로 현재 대화 검색을 여는 대상 버전·TUI 구현·모드의 기본 등록과 실행 경로 또는 적용 가능한 기존 관찰을 대조해, 채택할 요청과 검증 계약에 연결한다. 최종 06에서는 OpenCode 대화 검색만 열리고 입력·선택되지 않았음을 직접 구별한다. VS Code/터미널 검색, 검색과 동등함을 보이지 않은 다른 명령, 프레임 성공으로 대체하지 않는다. 사용자 환경에 적용 가능한 경로가 없고 설정 변경이나 기능 축소가 필요하다면 Main이 그 선택을 사용자에게 돌린다. 이 감사에서 새 Windows 시험을 요구하지 않는다.

## Disposition: `STEP_DESIGN_NON_ACCEPTANCE`

다음 책임은 Main/Lead Engineer의 R13 설계·검증 근거 보완이다. 승인 효과와 이번에 닫힌 R1–R10 근거를 보존하고, Manual40/60에 따라 변경된 대상과 이번 판정을 구분하여 fresh Step 감사에 제출한다. 후보 구현, 통합, 실기기 호환, 전달 수용은 이 판정의 범위 밖이다.

실행·보존: 읽기 전용 파일·해시·Git 참조 대조만 했다. 빌드·테스트·설치·네트워크·런타임·Windows 작업, 키 입력 및 제품/설정 변경은 발생하지 않았다. `.work/04-session-shortcuts/inspector/step-02/`는 생성하지 않았고 남은 Inspector 프로세스나 정리 자원은 없다. Main 소유 `.work/04-session-shortcuts/lead-engineer/source-01/`(추출본·트리 메타데이터·아카이브)는 R13 반증 및 다음 검토에서의 재현에 필요하다. 공식 기록과 재현 가능한 고정 근거를 보존하고 해당 참조·사용이 끝난 뒤 Main이 정리한다. Main 소유 `.work/03-conversation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.3.0.zip`은 기준 대조·복구 참조 종료까지, Main이 인수한 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 대체 환경 및 사용·참조 종료 확인까지 보존한다.
