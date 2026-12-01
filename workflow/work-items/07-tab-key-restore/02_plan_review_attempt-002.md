# Phase 02 독립 Plan Review — 0.6.1 일반 탭 키 복원 (2차)

**Mode:** `plan_review` · **Disposition:** `READY_FOR_USER_DECISION`

## 대상과 기준

[Plan 2](02_plan_attempt-002.md) SHA-256 `395772c35e11bbe0062be4eb2f6f443dfffd7947dfeb0e7f8e2e171ff6bf9e61` 및 상속 [Plan 1](02_plan.md) SHA-256 `e392660cf98cd3dfc0eaa8bf33c58e2285d34d34177b000a987c4e4fc319bc88`를 하나의 제안으로 평가했다. 직전 [Plan 1 판정](02_plan_review.md)은 `REVISION_REQUIRED`; 06 첫 시험과 중단 조건의 실질적 변경이 이번 재검토의 근거다. [Conception](01_conception.md) SHA-256 `d3e7728059f7aacf59d49ab5b879c488e72a814d2ffd123ac2031c20695f707a`와 [승인 기록](_pipeline_state.json), 승인 제품 기준·Coding OpenCode Profile·Manuals 30/60을 적용했다. 기록상 새 50개 ZIP과 정식 경로는 기획 승인 범위이며, Plan 승인과 비공개 RUN/Effect 결정은 아직 없다.

## P1 종결 — 최종 ZIP의 첫 실기기 관찰과 중단 조건

[Plan 2:7–13](02_plan_attempt-002.md#06-동일-zip-적용-직후-두-키부터)은 05를 통과한 정확한 ZIP을 사용자만 단일 폴더에 교체한 직후, 다른 키의 표본보다 먼저 두 D200H 버튼을 확인한다. 같은 VS Code 그룹에 구별되고 실제로 전환 가능한 에디터 탭과 마지막 선택을 두고, 탭이 활성화된 OpenCode A–B–C와 탭 수를 별도로 기록하며 통합 터미널의 OpenCode에 입력 포커스를 둔다. 각 방향을 동일한 B와 초기 편집기 선택·포커스에서 한 번 시험해 A/C 도착, TUI 탭 수 불변과 VS Code 편집기 선택 불변을 독립적으로 판별한다. 에디터 선택이 바뀌면 TUI가 목적지에 도착했더라도 성공이 아니다. 선점·오동작·판별 불가 시 즉시 중단해서 미시험 항목과 실제 관찰을 Main에 반환한다. 실패 입력 반복, 설정 열기/변경, 자동 대안, 다른 표본 진행은 없으며 필요 시 사용자만 0.6.0 단일 폴더로 복구한다. 출처와 버전·모드 및 전후 결과는 동일 대상의 06 Validator 사실 보고와 Main 판단에 연결된다.

[0.2.0 Step](../02-navigation-shortcuts/03_step_WU-001.md)은 Ctrl 계열의 VS Code 선점 가능성을 명시했고 [0.4.0 사용자 보고](../04-session-shortcuts/06_user_trial.md)는 두 방향의 효과와 편집기 불변을 개별 입증하지 않는다. 고정 스냅샷 `4e517ca4987fd57daffef1b47dd16c31c165b114`의 tar와 추출본을 대조했다. `packages/tui/src/config/keybind.ts:113–118`의 Ctrl 및 Alt 대안과 `app.tsx:869–884`의 탭 활성 조건·`cycle(1)/cycle(-1)`은 매핑의 타당성을 지지하되 실제 키 소비는 입증하지 않는다. 별도 키보드 사전 진단은 최종 ZIP의 D200H 경로를 판별하지 못하므로 요구하지 않는 선택이 적절하다. 이번 시험은 그 경로에서 가능한 첫 관찰을 고정하며 P1을 계획 수준에서 닫는다. 실기기에서의 실제 호환 결과는 아직 미관찰이다.

## 상속 범위·증거·권한

- 제품 HEAD `e5ee845b856ebbde45f2392b6663a43789f69a58`에서 [0.6.0 후보 소스 목록](../06-pane-prompt-navigation/04_candidate_WU-001.sha256) 67개가 일치했다. 보관 ZIP의 실제 SHA-256 `019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e` 및 `app.js`·매니페스트·패키지·lock의 바이트를 기준 소스와 대조했다. 포장과 복구의 한 WU에서 일반 `previousTab` / `nextTab` 단일 프레임만 `Alt+Up` / `Alt+Down`에서 지정된 Ctrl 조합으로 바꾸고, 50개 전체 액션 선언·ID와 나머지 48개 매핑(읽지 않은 탭 및 서버 사용자 지정 키 포함), 서비스·폴더·SDK·잠긴 `ws` 8.23.1 및 순서/오류/취소/무재시도 동작은 유지한다. 네 버전값·기대값·안내 갱신과 재현 ZIP/실제 추출물 회귀 확인은 상속된다.
- [0.6.0 통합](../06-pane-prompt-navigation/05_integration_report.md) 및 [수신 원문](../06-pane-prompt-navigation/validator-evidence/sim-01/received.json)에서 동일 기준 ZIP과 고정 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`, 매니페스트와 순서가 같은 고유 50 슬롯, `run` 50개와 `hotkey` 64개(단일 36·복합 14), 이전 두 키를 확인했다. 새 최종 ZIP의 05는 이 수량뿐 아니라 기존 ID, 재조회된 슬롯, 입력별 값·순서·초과 전송을 새로 대조한다. 기존 증거는 같은 SDK 프로세스의 합성 재연결 경로를 지지할 뿐 새 ZIP의 관찰, Windows 배치 복원 또는 키 소비의 증거가 아니다.
- [0.6.0 전달 및 미완료 Windows 베타](../06-pane-prompt-navigation/06_delivery.md)는 유지하고 새 관찰로 소급 완료하지 않는다. Windows 해시와 50개 실기기 전수 배치를 요구하지 않는 점, 사용자만 설치·시험·복구하고 VS Code/OpenCode 설정 변경, 공개 배포 및 추가 Git 커밋·푸시를 제외하는 점도 유지한다. 새 후보의 실기기 증거가 부족하면 수용하지 않는다.

남은 차단 발견은 없다. **다음 책임은 Main(Lead Engineer)**이 이 판정을 대조하고 제안된 Plan 및 한정된 비공개 Beta RUN 범위를 사용자 결정에 올리는 것이다. 이 판정은 구현·시험·전달 승인이나 03–06 기술 수용이 아니다.

## 실행 및 자원

읽기·해시·바이트/기존 수신 기록 대조만 했다. Node v24.21.0/npm 11.19.0은 제품 AGENTS의 환경 기록만 참조했다. 빌드, 런타임·시뮬레이터 실행, 설치, 네트워크, Windows, 비공개 설정 접근 및 제품/상태 수정은 하지 않았다. Inspector 임시 경로·잔류 프로세스는 없다. Main이 `.work/06-pane-prompt-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.6.0.zip`을 기준·복구 의무 종료까지, 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/` 및 `.work/05-agent-navigation/lead-engineer/source-01/`을 참조 종료 또는 검증된 대체 인계까지 유지한다. 기존 Work 판정·관찰·원문은 보존한다.
