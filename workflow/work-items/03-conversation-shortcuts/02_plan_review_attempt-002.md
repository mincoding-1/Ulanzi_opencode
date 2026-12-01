# Phase 02 독립 Plan Review — 일반 탭 키 교체와 18개 통합본

**Mode:** `plan_review` (후속 후보의 새 독립 평가). **Disposition: `READY_FOR_USER_DECISION`.**

## 검토 대상과 변경 근거

- [Plan 2](02_plan_attempt-002.md) SHA-256 `7e5f832143e92ec968e487ca632b66bc0870252ac1028c3f4d481e4ebc9c4294`와 그 문서가 명시적으로 상속하는 [Plan 1](02_plan.md) `905f96a9a8ab82998252f81ae254c09bd330469940e9008d10a202a6885c4340`을 한 후보로 평가했다. [승인 Conception 1](01_conception.md) `a4c5574094c5bdbecf29d5d4e887d3b375e61f13cb54f19a06a8d6722e2ae2d9`, 승인된 제품 기준, 활성 Coding Profile, Manuals 30/60 및 [현재 상태](_pipeline_state.json)를 적용했다. 상태에는 Plan 승인 및 베타 선택이 아직 없다.
- 직전 [Plan 1 Review](02_plan_review.md)는 준비 판정이었다. 재검토 사유는 미해결 발견이 아니라 VS Code 선점 가능성을 설명받은 사용자가 일반 탭 이전 `Ctrl+Shift+Tab`, 다음 `Ctrl+Tab`을 선택한 것이다. 이 선택은 두 매핑의 변경 근거이지 Plan 전체나 전달 승인, 실제 호환성 증거가 아니다.
- 제품 Git 루트는 `project`이고 HEAD는 아직 없다. [0.2.0 후보 2 목록](../02-navigation-shortcuts/04_candidate_WU-001_attempt-002.sha256)의 현재 26개 파일이 모두 일치했다. 0.2.0 서버 ZIP의 실측 SHA-256 `1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b`는 [선행 통합 판단](../02-navigation-shortcuts/05_integration_report.md)과 일치한다. Node `v24.21.0`, npm `11.19.0`, lock 및 설치된 `ws`의 버전 `8.23.1`, 공식 SDK HEAD `550ab80c69285ecf259bd494a7fff767c14f0c0f`와 시뮬레이터의 기존 로컬 `app.js` 변경을 확인했다.

## 변경과 상속 범위 평가

- **R11, 개발·04/05:** 현재 `manifest.json`의 서비스 및 두 액션 UUID와 `app.js:4–13,24–62`의 요청 경로를 확인했다. `.previousTab`은 `Alt+Up`, `.nextTab`은 `Alt+Down`을 보내며 각 한 프레임이다. Plan 2는 Plan 1의 기존 8개 매핑 일치 조건 중 정확히 이 두 요청값만 대체한다. UUID, 기존 배치 호환, 기능 방향, 서비스/폴더와 나머지 6개의 값·순서·수량을 유지한다. 독립 기대 목록과 최종 후보 배치별 관찰의 조합으로 방향 교환, 누락, 예전 키의 동시 전송 및 추가 프레임을 구별할 수 있다. 새 읽지 않은 탭 R5/R6의 `Alt+Shift+↑/↓`는 별개의 두 액션이다. 변경은 한 WU 안에서 기존 단일/순차 전송 및 무재시도 경로를 활용할 수 있으며 자동 대체 키, 키맵 수정, 자동 포커스 권한을 더하지 않는다.
- **R11, 06:** 이전 Work는 VS Code가 `Ctrl+Tab` 계열을 받을 수 있어 `Alt+Up/Down`을 택했다([선행 Step](../02-navigation-shortcuts/03_step_WU-001.md)). 이 위험은 이번 선택으로 사라지지 않는다. 최종 ZIP 적용 직후 다른 새 키보다 먼저, 식별 가능한 OpenCode A–B–C에서 두 시험 모두 B로 돌아와 이전은 A, 다음은 C여야 하고 VS Code 에디터 탭은 바뀌지 않아야 한다. 이 조건은 방향이 바뀐 경우와 VS Code만 동작한 경우를 구별한다. 선점·무반응·불명 시 반복하지 않고 중단하여 Main이 사용자에게 선택을 돌려준다. `Alt+↑/↓` 복원은 현 Plan의 자동 대체 경로가 아니다. [선행 win-01](../02-navigation-shortcuts/06_validator_observation_win-01.md)과 [win-02](../02-navigation-shortcuts/06_validator_observation_win-02.md)는 지정 ZIP·기존 세 배치, 한글 입력 제약 및 이전=왼쪽/다음=오른쪽이라는 **이전 매핑의 사용자 보고**다. 동일 B 시작, 에디터 탭 불변 또는 이번 조합의 전달을 입증하지 않는다. 선행 Windows 최종 판단도 아직 별도 의무이며 Plan 1에서 정한 설계 진입 전 대조를 유지한다.
- **상속된 개발·04/05 및 R12:** 단일 최종 추출본의 진입점, 18개 리소스/식별자와 버전·lock, 요청값·순서·수량, 무효 입력 및 영향받는 오류/타임아웃/동시 입력 회귀는 여전히 평가 대상이다. [선행 05 관찰](../02-navigation-shortcuts/05_validator_observation_sim-01.md)과 현재 `scripts/observe-simulator.mjs`는 ZIP 진입점에서 `/deckClient`와 플러그인 수신 경계를 연결하지만 현재 수량은 8개 배치/12개 프레임에 고정되어 있다. 핀의 `server/clients.js`는 슬롯별 `activeKeys` 맵을 받아 새 연결의 `init`에 돌려주고 `run`을 서비스로 전달한다. 따라서 18개의 서로 다른 배치를 재조회해 최종 ZIP과 외부 기대 목록을 대조하는 설계가 가능하다. 한 슬롯을 재사용하거나 현재 스크립트를 그대로 통과시키는 것으로는 충족되지 않는다. 이 관찰은 Windows 배치 복원, 실기기 입력이나 키 해석을 입증하지 않는다.
- **상속된 R1–R10 및 06/07:** 긴 대화의 이동·마지막 사용자 요청, 방향마다 별도 초기화한 읽지 않은 탭, 에이전트 1회 전환, 3개 이상 구별 가능한 최근 모델의 역방향, 항목 선택 없는 타임라인, 비민감 예시의 실제 Windows 클립보드 귀착을 그대로 확인한다. 복사 확인은 이전 값과 구별되는 예시를 사용하고, Linux 프레임 또는 TUI 알림만으로 갈음하지 않는다. 클립보드 조회·저장, 붙여넣기·전송을 플러그인에 추가하지 않는다. 06에서 기존 8개는 재배치 없이 동작해야 하며, 단일 비공개 ZIP의 서버 해시와 사용자의 안내 파일 사용 보고는 출처를 연결할 뿐 Windows 바이트 일치가 아니다. 사용자 직접 교체·복구와 0.2.0 복구 사본, 같은 최종 후보의 관찰 및 Main 판단, 인계 의무를 유지한다.

## 다음 책임 및 보존

차단 발견 없음. Main은 이 정확한 Plan 2 후보와 비공개 Beta RUN 범위에 대해 사용자 결정을 받는다. 이 판정은 Plan 승인, 03/04 기술 PASS, 05/06 수용, 시험·전달·배포 권한이 아니다. SDK의 새 키 표기 및 실제 Studio/VS Code/OpenCode 전달과 Windows 클립보드 효과는 미검증이다.

소스·기록·해시·버전만 읽기 확인했다. 빌드, 테스트, 설치, 시뮬레이터/Windows 실행, 네트워크, 소스·상태 변경 및 전달은 하지 않았다. Inspector scratch나 실행 프로세스는 없다. 두 Plan, 직전 판정, 선행 관찰과 수신 JSON은 Work 근거로 보존한다. Main 소유 `.work/02-navigation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.2.0.zip`은 기준 대조·복구·참조 종료까지, 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk`는 Main이 대체 환경과 사용·참조 종료를 확인할 때까지 유지한다. 어느 자원도 이 평가에서 정리하지 않았다.
