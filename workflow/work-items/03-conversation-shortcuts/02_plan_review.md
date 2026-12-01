# Phase 02 독립 Plan Review — 대화·전환 단축키 통합본

**Mode:** `plan_review` (최초 평가). **Disposition: `READY_FOR_USER_DECISION`.**

## 대상과 독립 근거

- [Plan 1](02_plan.md), SHA-256 `905f96a9a8ab82998252f81ae254c09bd330469940e9008d10a202a6885c4340`; [승인 Conception 1](01_conception.md), SHA-256 `a4c5574094c5bdbecf29d5d4e887d3b375e61f13cb54f19a06a8d6722e2ae2d9`. 사용자의 정식 Work 선택과 Conception 승인을 적용하되 Plan 또는 Beta 승인을 추정하지 않았다. 승인된 제품 기준과 활성 Coding Profile, Manuals 30/60을 적용했다.
- 제품 Git 최상위는 `project`, `HEAD`는 아직 없다. 현재 파일 26개의 해시를 선행 [후보 2 목록](../02-navigation-shortcuts/04_candidate_WU-001_attempt-002.sha256)과 대조했고 모두 일치했다. 선행 0.2.0 서버 ZIP의 실측 SHA-256은 `1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b`로 [05 통합 판단](../02-navigation-shortcuts/05_integration_report.md)과 일치한다. 현재 소스, 매니페스트, 빌드 스크립트, lock, 기대 목록과 관찰기를 읽었다. 이 검토에서 새 패키지의 실행을 검증하지 않았다.

## 요구와 검증 근거의 평가

- **한 후보, R1–R12.** 기존 `manifest.json`의 `CodePath`는 `app.js`이며 이 진입점은 액션 UUID를 한 번 또는 두 번의 순차 `hotkey` 프레임으로 보내고, 오류·타임아웃·소켓 종료 시 재시도하지 않는다. 새 서비스, 포커스 자동화나 사용자 키맵 변경 없이 이 경로에 매핑을 추가하는 단일 WU는 요구와 맞는다. 제품 lock에 `ws`가 고정되어 있고 실제 Linux 도구는 Node `v24.21.0`, npm `11.19.0`이었다. 04의 최종 추출본·독립 기대값·오류/동시 입력 관찰은 패키지 및 요청 의미를 평가할 수 있지만 Windows 런타임이나 키 수신의 증거는 아니다.
- **05의 18개 배치.** [선행 sim-01 관찰](../02-navigation-shortcuts/05_validator_observation_sim-01.md)과 `scripts/observe-simulator.mjs`는 ZIP에서 나온 진입점, SDK `/deckClient`, 실제 플러그인 접속의 수신 프레임을 연결하는 경로를 뒷받침한다. 현재 관찰기는 8개 배치와 12개 `hotkey` 프레임을 전제로 한다. SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`의 브라우저 UI에는 9개 슬롯만 있지만, `server/clients.js`는 `activeKeys` 맵을 받아 새 연결의 `init`에 반환하며 `run`을 서비스에 라우팅한다. 따라서 Plan이 요구하는 18개는 그 메시지 경계에서 서로 다른 슬롯·인스턴스로 배치하고 재조회한 뒤 각 액션의 프레임을 관찰하는 것으로 설계할 수 있다. 기존 스크립트 그대로나 한 슬롯에 액션을 바꿔 끼운 18회 실행으로는 그 요구를 충족하지 않는다. 이는 18개의 브라우저 슬롯, 프로세스 재시작 복원 또는 D200H 배치 검증이 아니다.
- **06의 실제 결과, R1–R10.** 긴 대화와 구별되는 마지막 요청/응답은 R1–R4에 적절하다. R5/R6은 읽지 않은 A/C와 중간 B를 방향마다 별도로 준비하여 B→A와 B→C, VS Code 탭 불변을 구분한다. R8은 이전과 다음의 도착 모델이 다른 알려진 3개 이상 순서에서 역방향 한 칸을 판별한다. R7/R9는 한 번의 전환 또는 선택 없이 열리는 타임라인을 확인한다. R10은 비민감 예시의 **Windows 클립보드 결과**가 필수다. 시험 시에는 이전 클립보드 값과 구별되는 예상 값을 사용해 무효과가 성공으로 보이지 않게 한다. 플러그인의 내용 조회·저장, 붙여넣기·전송 없이 사용자 관찰로 확인하되, 관찰 방법이 없거나 원격 터미널에서 값이 도달하지 않으면 미충족으로 남긴다. TUI 알림이나 Linux 프레임은 대체 증거가 아니다. 키 이름 및 VS Code 선점과 클립보드 귀착은 미검증이며, 승인된 베타에서 실제 설치 직후 빈 키로 조건을 확인하고 불명확한 입력은 반복하지 않는 경로가 적절하다.
- **업그레이드·복구, R11/R12.** Conception의 기존 8개 요구는 ID/매핑뿐 아니라 실제 설치 후 *재배치 없이 기존 위치에서 동작*하는지까지 포함한다. 이 확인은 06에서도 유지되며 04/05 패키지 대조로 대체되지 않는다. Plan의 설치 경계와 0.2.0 복구 사본은 이에 부합한다. 최종 ZIP의 서버 해시와 사용자의 지정 파일 사용 보고를 연결하는 것은 출처 확인이지 Windows 바이트 비교가 아니다.
- **선행 결과의 한계.** [win-01](../02-navigation-shortcuts/06_validator_observation_win-01.md)과 [win-02](../02-navigation-shortcuts/06_validator_observation_win-02.md)는 0.2.0의 전체 동작, 지정 ZIP 설치, 기존 *세* 배치 유지, 한글 입력 시 `N` 대신 `ㅜ`, 그리고 이전=왼쪽·다음=오른쪽의 사용자 보고를 보존한다. 후속 방향 응답은 새 시험이 아니며, 식별된 A/B/C 도착, VS Code 에디터 탭 불변 또는 직접 Windows 관찰을 입증하지 않는다. 선행 06 최종 결정은 별도이고 현재 확인한 기록에는 없었다. Plan은 그 결정을 이미 내린 것으로 취급하지 않고, 선행 확인 범위를 새 후보의 실기기 근거로 승격하지 않는다.

## 다음 책임 및 보존

차단 발견 없음. Main은 검토된 이 Plan과 비공개 Beta RUN의 범위에 대해 사용자 결정을 받는다. 이 판정 자체는 사용자 승인, 실행 권한, 03/04 기술 PASS나 05/06 수용이 아니다.

읽기·해시·도구 버전 확인만 했다. 빌드, 테스트, 설치, 네트워크, Windows·시뮬레이터 실행, 소스 변경은 하지 않았다. Inspector scratch나 실행 프로세스는 남기지 않았다. 제품 Work의 선행 기록 및 수신 JSON은 증거로 보존한다. 기존 Main 소유 `.work/02-navigation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.2.0.zip`은 기준 대조와 복구 의무 및 참조가 끝날 때까지, 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk`는 Main이 대체 환경과 참조 종료를 확인할 때까지 유지한다. 이 검토에서 두 자원 모두 변경·정리하지 않았다.
