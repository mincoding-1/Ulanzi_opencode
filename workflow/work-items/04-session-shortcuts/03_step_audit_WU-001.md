# Phase 03 독립 설계 감사 — 세션 바로가기 WU-001

- Mode: `step_design_audit` · Work: `04-session-shortcuts` · 최초 Step 감사.
- 대상: [Step 1](03_step_WU-001.md) SHA-256 `37a20e1f77ffe619813800633174b5a8f3f980c6915d85f3e33a1e985bb93241`, [검증 계약 V1–V4](03_validation_contract.md) SHA-256 `553d709ae0456761b8af362e3e8ba6a056cdcaacff023d5ea58f5da5a427fef0`.
- 기준: [Conception 1](01_conception.md), [Plan 2](02_plan_attempt-002.md) SHA-256 `abe8bc7fb02b5a9c4999f4d72c6e4147c9d78c8cdbcf9e9c118cc3868614a72a` 및 교체하지 않은 [Plan 1](02_plan.md), [Plan 2 독립 준비 판정](02_plan_review_attempt-002.md), [사용자 Plan 승인·비공개 Beta RUN 범위](_pipeline_state.json), 승인된 제품 기준 및 활성 Profile/Manual40·60.

## 소스 대조 및 설계 평가

- 제품 Git에 HEAD가 없어 [선행 0.3.0 후보 파일 목록](../03-conversation-shortcuts/04_candidate_WU-001.sha256)의 SHA-256 `47422108085e65b4ab6bf7f045fa987bc3b5d41ddc721a6f1923ff00b3999934`와 실제 36개 파일 일치를 확인했다. 기존 서버 ZIP의 실제 해시 `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1`는 [선행 통합 판단](../03-conversation-shortcuts/05_integration_report.md)과 같고 ZIP 내 manifest·진입점·lock은 현재 소스와 같다. 실제 매니페스트는 동일 서비스 아래 18개 고유 D200H Keypad 액션을 담고 ZIP에는 잠긴 `ws` 런타임이 있다. DS-001/002, V1/V2가 보존할 ID·키·패키지 경계와 새 18개의 키 요청을 식별한다. 이 기준 ZIP은 0.4.0 패키지나 설치 성공을 입증하지 않는다.
- 기존 `app.js`의 `end`/`send`/`onRun`과 `test/shortcuts.test.mjs`를 대조했다. 알려진 `run`·OPEN 소켓·활성 시퀀스 제한, 동일 소켓/토큰, 750 ms 타임아웃과 120 ms 후속 입력, close/오류 취소, 겹침·늦은 콜백·무재시도 경계의 재사용 및 V1 회귀 확인은 소스에서 실현 가능하다. 기존 두 프레임 액션 6개와 새 5개를 합치면 V3의 36개 `run`에 한 프레임 25개와 두 프레임 11개, 합계 47개가 맞다. 실제 `scripts/observe-simulator.mjs`의 재접속·`init.activeKeys` 대조와 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`의 `UlanziDeckSimulator/server/clients.js` 33–89행은 합성 슬롯 확장을 뒷받침한다. 저장 맵 및 소켓 프레임은 Studio 프로필, 키 소비, Windows 효과의 증거가 아니다.
- V4는 Plan 2의 **06 관찰 기준**을 보존한다. 번호별 기대 위치와 다른 빠른 슬롯 대상이 있는 상태에서 관찰하거나, 그러한 상태를 만들 수 없을 때 실제 대상 버전·모드의 적용 가능한 명령 해석 근거와 Windows 번호별 관찰을 함께 얻는다. 번호별 다른 시작 탭, 기존 번호 탭 도착, 새 탭·세션 없음과 VS Code 편집기 그룹/탭 불변을 확인한다. 두 근거가 모두 없으면 단순 도착 일치나 일부 번호 성공으로 채택하지 않는다. 아래 P1은 이 최종 기준이 아니라 별도의 **05 전 설계 대조**에 관한 것이다.
- R11–R18은 승인 Conception의 직접 소비 효과로 별도 판단하도록 되어 있다. 특히 유휴 테스트 탭이 닫히고 세션은 목록에 남으며 같은 OpenCode 탭이 다시 열려야 한다. Windows에서 기존 18개 배치를 손대지 않고 동작까지 확인하고, 사용자만 지정 ZIP의 출처와 복구 사본·위치를 확인해 Studio를 완전히 종료한 후 해당 폴더 하나를 교체·복원한다. Windows 해시·원격 조작·설정 변경 없이 선점/불명 결과 시 중단하고 반복하지 않는다. [선행 사용자 보고](../03-conversation-shortcuts/06_user_trial.md)의 배치 유지 및 전반적인 동작은 0.4.0 회귀나 개별 효과의 증거가 아니다.

## P1 — R1–R10의 05 전 명령 등록·디스패치 대조가 설계에 없다

[Plan 2 §번호 선택 검증 교체 1항](02_plan_attempt-002.md#번호-선택-검증-교체)은 공식 기본키를 **확인 가능한 실제 OpenCode 버전의 명령 등록·디스패치 근거와 설계에서 대조**해, 번호별 후보의 `session.tab.select.*`, `session.quick_switch.*`, VS Code 선점을 구별하도록 한다. [DS-001 21행](03_step_WU-001.md#ds-001--액션과-전송)은 문서상의 조합과 로컬 버전 문자열 `v2.4.2`만 제시한다. 이 둘을 같은 버전의 실제 등록·모드별 해석에 연결하는 소스/관찰이 없고, 확인 불가 범위와 05 전 이 대조를 수행할 방법·판단도 제시하지 않는다. V1/V3은 발신만 관찰하고, V4에서 실제 모드·명령과 효과를 분리하겠다는 문장은 06의 합격 조건이다. 따라서 문서에 `Ctrl+숫자`가 빠른 슬롯과 겹치지 않아도 실제 모드에서 그 조합이 번호 탭 경로에 등록되고 그 경로로 해석되는지, 또는 VS Code가 입력을 먼저 소비하는지는 현재 설계 근거로 구별되지 않는다. 이는 후보 키가 틀렸다는 판정이 아니다.

**종결 조건 (`DESIGN_OR_BASIS_RETURN`):** 확인 가능한 버전의 실제 등록과 디스패치 근거를 출처·버전·모드와 함께 후보 번호별로 연결하고, 같은 경로인 번호들은 범위 근거로 묶어도 된다. 기존 탭 위치 선택과 빠른 전환을 구별하고, VS Code 선점 및 실제 통합 터미널에 적용 가능한 범위와 미해결 범위를 분리한다. 아직 버전·모드나 근거를 확인할 수 없는 부분은 그 제한과 05 전 확인 방법·판단 기준을 설계에 명시하고 문서 표나 송신 로그를 소비 근거로 승격하지 않는다. 새 Windows 시험을 03/05에 요구하지 않으며 V4의 번호별 직접 시험·미검증 처리와 권한 경계는 그대로 유지한다.

## Disposition: `STEP_DESIGN_NON_ACCEPTANCE`

다음 책임은 Main/Lead Engineer가 승인 Plan 2의 범위 안에서 위 설계·검증 근거를 보완하고, Manual40/60에 따라 이 Decision과 기존 대상은 보존한 채 별도 후속 Step/계약을 fresh Step 감사에 제출하는 것이다. 구현 또는 패키지·실기기 호환 수용은 이 감사의 대상이 아니다.

실행·보존: 읽기 전용 대조만 수행했다. 빌드·테스트 프로세스·설치·네트워크·Windows 작업은 없었고 Inspector scratch `.work/04-session-shortcuts/inspector/step-01/`는 생성하지 않아 남은 Inspector 자원이나 정리 대상이 없다. Main 소유의 `.work/03-conversation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.3.0.zip`은 기준 대조 및 복구 참조 종료까지, Main이 인수한 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 대체 환경과 사용·참조 종료 확인까지 보존한다.
