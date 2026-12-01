# Phase 02 독립 Plan Review — 0.6.1 일반 탭 키 복원

**Mode:** `plan_review` · **Disposition:** `REVISION_REQUIRED`

## 대상과 기준

[Plan 1](02_plan.md) SHA-256 `e392660cf98cd3dfc0eaa8bf33c58e2285d34d34177b000a987c4e4fc319bc88`의 최초 독립 평가다. [Conception 1](01_conception.md) SHA-256 `d3e7728059f7aacf59d49ab5b879c488e72a814d2ffd123ac2031c20695f707a`와 [승인 기록](_pipeline_state.json), 승인 제품 기준, Coding OpenCode Profile 및 Manuals 30/60을 적용했다. 사용자가 정한 두 키와 정식 경로는 확정되었지만 해당 Plan 승인과 06 RUN 범위 승인은 아직 없다. 이 판정은 구현·시험·전달 권한이나 기술 PASS가 아니다.

## 확인된 범위와 근거

- **두 송신만 변경:** 제품 HEAD `e5ee845b856ebbde45f2392b6663a43789f69a58`, [0.6.0 후보 소스 목록](../06-pane-prompt-navigation/04_candidate_WU-001.sha256), 보관 ZIP의 `app.js`·매니페스트·package 및 lock을 읽기 대조했다. 현재 일반 `previousTab`/`nextTab`은 각 `Alt+Up`/`Alt+Down` 단일 프레임이며 변경은 각각 `Ctrl+Shift+Tab`/`Ctrl+Tab` 단일 프레임으로 한정된다. 50개 전체 선언·UUID, 나머지 48개 매핑(읽지 않은 탭 및 서버 사용자 지정 두 키 포함), 서비스·폴더·SDK·잠긴 `ws` 8.23.1과 기존 오류·겹침·닫힘·지연/무재시도 경계를 유지한다. 네 버전값, 기대 목록, 안내의 한정 갱신을 포함한 단일 WU는 적절하다. ZIP 대조와 추출된 실제 진입점 시험은 서로 다른 결함을 판별한다.
- **0.6.0 및 최종 후보 식별:** [0.6.0 통합](../06-pane-prompt-navigation/05_integration_report.md)의 ZIP SHA-256 `019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e`를 실측했다. [05 관찰](../06-pane-prompt-navigation/05_validator_observation_sim-01.md)과 [수신 원문](../06-pane-prompt-navigation/validator-evidence/sim-01/received.json)에 후보 식별자, 고정 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`, 고유 50개 슬롯·50개 `run`·64개 `hotkey`(단일 36, 두 프레임 14) 및 종전 두 키가 있다. 새 연결의 같은 프로세스 내 재조회이며 Windows 배치 복구나 키 소비는 아니다. Plan의 05는 새 최종 ZIP을 정확히 묶어 이 경로를 다시 관찰하고 기존 50 UUID 및 슬롯별 값·순서·수량을 대조한다. 선행 관찰을 새 ZIP의 관찰로 대체하지 않는다. [0.6.0 비공개 전달](../06-pane-prompt-navigation/06_delivery.md)은 그대로 미완료 근거로 보존하고 0.6.0 ZIP은 수정 없이 단일 폴더 복구 기준으로 남긴다.
- **소스와 실제 효과 분리:** 지정 v2.4.3 보관 tar의 `packages/tui/src/config/keybind.ts:113–118` 및 `app.tsx:869–884`를 추출본과 바이트 대조했다. `4e517ca4987fd57daffef1b47dd16c31c165b114` 보관본의 기본 매핑과 탭 활성 시 `cycle(1)/cycle(-1)` 경로는 근거가 된다. 이 소스는 사용 중인 키맵·입력 소비·VS Code 선점을 입증하지 않는다. 06에서 같은 ZIP 출처와 실제 버전·모드를 연결하고 D200H의 두 입력을 각각 B에서 시작해 A/C로 판별하는 방향, 탭 수 불변, 설정 변경 없이 사용자만 설치·시험 및 단일 폴더 복구, 별도 Validator 사실 보고와 Main 판단은 타당하다. 비공개 전달은 사용자 승인 후에만 가능하며 공개·Git 작업·Windows 원격 조작은 권한 밖이다.

## P1 — VS Code 선점의 첫 확인과 진행 중단 기준이 충분히 고정되지 않음

[Plan 1:13–16](02_plan.md#검증과-비공개-beta-run-제안)은 최종 ZIP의 A/B/C와 ‘VS Code 편집기 탭은 그대로’를 요구하고, 07 문장에서 선점·불명 시 반복하지 말라고 한다. 그러나 에디터 전환이 실제로 드러날 수 있는 시작 상태나 이 두 키를 **다른 표본 확인 전 첫 호환성 판단**으로 삼는 진행 조건을 명시하지 않는다. 예를 들어 에디터 전환 대상을 구별할 수 없는 상태에서 ‘에디터 탭 불변’ 보고를 받아도 그 부분의 부수 효과를 판별하지 못한다. [승인 Conception](01_conception.md)은 에디터 탭 불변을 성공 조건으로 삼고, [0.2.0 설계](../02-navigation-shortcuts/03_step_WU-001.md)는 바로 이 Ctrl 키 계열이 VS Code 탭을 바꿀 수 있어 Alt 대안을 택했다. [0.4.0 사용자 보고](../04-session-shortcuts/06_user_trial.md)의 전반적 성공은 이 두 키의 방향별 시작·도착과 에디터 불변 증거가 아니다. Manuals 30/60의 가장 이른 유효 관찰 및 요구/관찰 구별 기준상 03–05의 프레임 성공으로 이 불확실성을 닫을 수 없다.

**종결 조건 — Main/Lead Engineer의 Plan 수정:** 설정을 열거나 바꾸지 않는 범위에서 가능한 가장 이른 확인과 그 한계를 정한다. 사용자 직접 키보드 확인을 더 일찍 할 수 있더라도 선점 진단일 뿐 최종 ZIP 효과 증거는 아니다. 더 이른 사용자 관찰을 선택하지 않거나 할 수 없으면, 승인 후 정확한 ZIP을 적용한 직후 이 두 버튼을 첫 판단으로 명시한다. 실제 통합 터미널에 입력 포커스를 두고 전환 가능한 구별된 VS Code 에디터 탭의 전후와 OpenCode의 B→A/B→C 및 탭 수를 독립적으로 판단할 수 있어야 한다. 선점·오동작·판별 불가 시 반복·설정 변경·자동 대안 없이 그 경계에서 진행을 보류하고 Main에 반환한다. 필요한 복구는 사용자만 0.6.0 단일 폴더로 수행한다. 별도 빌드, Windows 해시, 50개 실기기 전수시험 또는 새 설정 권한은 요구하지 않는다. 고친 Plan은 이 후보와 결정을 보존하고 새 독립 검토를 받는다.

## 실행 한계와 자원

읽기 및 해시/바이트 대조만 했다. Node v24.21.0/npm 11.19.0은 제품 AGENTS의 기록이며 실행하지 않았다. 빌드·설치·테스트·시뮬레이터·네트워크·비공개 설정 접근·Windows 조작·소스/상태 변경은 없었다. Inspector 실행 경로나 프로세스는 만들지 않았다. Main이 `.work/06-pane-prompt-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.6.0.zip`을 기준·사용자 복구 의무 종료까지, 공유 SDK 및 `.work/05-agent-navigation/lead-engineer/source-01/` 보관 소스를 의존 관찰과 참조가 끝나거나 검증된 대체본이 인계될 때까지 유지한다. Work의 선행 결정·관찰·수신 원문은 보존한다.
