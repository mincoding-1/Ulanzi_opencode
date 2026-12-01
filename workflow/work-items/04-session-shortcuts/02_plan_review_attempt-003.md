# Phase 02 독립 재검토 — 세션 바로가기 Plan 3

- Mode: `plan_review` · Work: `04-session-shortcuts`.
- 대상: [Plan 3](02_plan_attempt-003.md) SHA-256 `ea32f86e8c7ab71aaf2947f05414466f0bdf5dc7e870d4f7c1a3960eb9d9a330`; 상속 [Plan 2](02_plan_attempt-002.md) `abe8bc7fb02b5a9c4999f4d72c6e4147c9d78c8cdbcf9e9c118cc3868614a72a`와 [Plan 1](02_plan.md) `3acc3b5b3ccbf4133ad676951e5c853981d482b018d1a0432da107341d71b157` 중 Plan 3이 교체하지 않은 범위.
- 기준: [승인 Conception 2](01_conception_attempt-002.md) `11de61869de3399228949adc4c8b27612c40a2d3d9ee1fb25c7435627dd6435f` 및 [Conception 1](01_conception.md) `af734bb8cb46d113bf5fcc2e3fb1e43fef1bbe2cea60e7b3937f4fdccec8ff9b`, 승인 제품 기준, 활성 Profile, Manual30/60. [직전 검토](02_plan_review_attempt-002.md) 후 [Step 2 감사](03_step_audit_WU-001_attempt-002.md)의 R13 P1과 그에 대한 사용자 범위 변경으로 새 검토가 필요하다. [Work 상태](_pipeline_state.json)의 기존 Plan 2/Beta RUN 승인은 Plan 3에 대한 승인이 아니다.

## 승인 변경과 수량

Conception 2는 2026-11-30 사용자의 “좋아 너의 권고대로 진행해”를 **검색만 빼고 35개로 진행**하는 범위 변경 승인으로 기록한다. [지원 범위 대조](03_search_compatibility.md)와 로컬 자료를 비교했다. v2.4.2 풀스크린 TS TUI의 `src/`에서 `session.find` 및 `<leader>f`를 찾지 못했다. 주요 소스 여섯 파일은 로컬 트리의 `fc31a485317970bcf6be7b431a9830aaef875731` blob과 일치했다. 로컬 v2.4.3 발췌에서 키가 정의돼 있어도 `session.find`의 활성 조건에 `findEnabled()`와 프롬프트가 필요하고, 설정 접근자는 `experimental["session-find"] === true`를 요구한다. v2.4.3 발췌를 원격과 다시 대조하거나 실제 사용자 설치를 식별하지 않았다. 따라서 이는 사용자의 모든 TUI에 검색이 없다는 결론이 아니라, 현재 권한에서 검색 동작을 확립하지 못한 이유다.

Plan 3은 P1을 검색 경로가 수정됐다고 처리하지 않고, 승인된 범위 변경으로 해당 요구를 이번 Work에서 제외한다. R1–R12 및 R14–R18은 번호 탭 10개와 나머지 7개이므로 R19의 기존 18개를 합해 35개다. 하나의 자체 완결 ZIP과 같은 설치 폴더·복구 경계가 그대로여서 WU-001 하나가 타당하다. 35개에는 검색 선언·전용 요청·대체 액션을 넣지 않고, 06에서도 검색 결과를 요구하지 않는다. 이 명시적 교체가 상속 문서의 36개와 검색 문구보다 우선한다. 기존 대화 타임라인과 세션 목록은 R19의 기존 기능으로 남으며 검색 대체 기능이 아니다. 과거 Step/계약의 `findInSession`, 수량과 47프레임 합계는 역사적 기준이다. 승인 후 후속 Step/계약에서 독립 기대 목록과 패키지·배치·`run`별 프레임 값/순서/수량을 승인된 35개에 맞추고 fresh Step Audit을 받아야 한다. 35개라는 합계만 맞거나 검색 프레임을 남기는 것은 충분하지 않다.

## 유지된 관찰과 권한

- **04/05, R19–R20:** 제품 Git에는 확인 가능한 HEAD가 없다. [0.3.0 기준 목록](../03-conversation-shortcuts/04_candidate_WU-001.sha256) SHA-256 `47422108085e65b4ab6bf7f045fa987bc3b5d41ddc721a6f1923ff00b3999934`의 제품 파일 36개가 일치했다. 파일 수 36은 액션 수가 아니다. `manifest.json`과 `app.js`는 단일 서비스의 기존 18개이며 제품 lock은 `ws` 8.23.1이다. `scripts/observe-simulator.mjs`는 패키지 발견, 새 연결에서의 배치 재조회, `run`별 소켓 프레임을 연결한다. 실제 SDK HEAD `550ab80c69285ecf259bd494a7fff767c14f0c0f`의 `UlanziDeckSimulator/server/clients.js`는 `activeKeys` 맵을 받아 재조회 및 `run` 라우팅을 지원한다. 35개 고유 합성 배치로 확장할 소스상 근거이며 Windows 슬롯이나 실제 키 소비 증거는 아니다. 최종 후보 ZIP의 식별, 기존 폴더/서비스/18개 ID와 키·동작 회귀, 분리된 패키지 검사 및 Validator의 같은 최종 ZIP 격리 관찰은 유지된다. 기준 복구 ZIP은 실제 SHA-256 `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1`로 [선행 통합 판단](../03-conversation-shortcuts/05_integration_report.md)과 일치했다. [선행 사용자 보고](../03-conversation-shortcuts/06_user_trial.md)는 새 후보의 기존 배치 보존, 개별 키 효과나 Windows 바이트 동일성을 입증하지 않는다.
- **R1–R10:** 로컬 v2.4.2의 `keybind.ts`, `app.tsx`, `keymap.tsx`, `session-tabs.tsx`, `local.tsx`에서 기본 번호 키가 연결되는 탭 활성 레이어와 `selectIndex`의 기존 탭 참조, 반대 레이어의 빠른 슬롯 `quickSwitch` 참조를 구별했다. 탭 활성·유효 바인딩·TUI 도달 조건의 05 전 근거이지 Windows에서 소비됐다는 증거가 아니다. Plan 2의 V4 의무는 유지된다. 가능한 경우 번호 위치와 빠른 슬롯이 서로 다른 상태에서 번호별로 다른 시작 탭·기대 도착을 확인한다. 구별 상태를 만들 수 없으면 실제 버전·모드의 해당 키 해석 근거가 필요하고, 이 경우에도 번호별 실제 시작/도착, 새 탭·세션 없음, VS Code 그룹/탭 불변을 본다. 근거가 없거나 탭이 없으면 그 번호는 미검증으로 남긴다. 몇 개 번호가 맞거나 송신 프레임이 맞다는 이유로 나머지를 채택하지 않는다.
- **06/07:** R11–R12/R14–R18의 상속 효과를 그대로 관찰한다. 특히 유휴 테스트 세션에서 탭만 닫히고 세션이 목록에 남으며 같은 OpenCode 탭이 다시 열려야 한다. 06 RUN 제안은 Windows 11 / Studio 3.4.16 / D200H / VS Code Remote 통합 터미널에서 사용자가 직접 설치·시험·복구하고 Main은 같은 최종 ZIP과 안내를 비공개로 전달하는 범위다. 필요한 물리 버튼만 배치하며, 출처 보고와 서버 해시를 Windows 해시나 바이트 확인으로 바꾸지 않는다. 선점·오동작·불명 시 반복하지 않으며, 필요 시 Studio 종료 후 사용자만 해당 폴더를 0.3.0으로 복구한다. 업데이트·키맵/설정 변경·원격 조작·공개 게시·Git 권한은 없고, 07에서 검색 보류 및 검증 한계를 남긴다. 최종 05/06 관찰 및 Main 판단은 별도다.

## Disposition: `READY_FOR_USER_DECISION`

차단 소견 없음. 다음 책임은 Main/Lead Engineer가 Manual30 및 활성 Profile에 따라 이 정확한 Plan 3과 유지된 비공개 06 범위를 사용자 결정에 올리는 것이다. 이 판정은 Plan 승인, 착수, Step/WU 수용, Windows 호환 또는 전달 허가가 아니다. 이전 비수용 감사는 그대로 보존한다.

실행·보존: 지정 제품 cwd에서 읽기 전용 파일·Git 참조·해시 대조만 했다. 빌드·테스트·설치·네트워크·제품/Simulator/OpenCode 런타임·Windows 작업이나 키 입력은 발생하지 않았다. `.work/04-session-shortcuts/inspector/plan-03/`은 생성하지 않았으며 남은 Inspector 프로세스나 정리 자원은 없다. Main 소유 `.work/04-session-shortcuts/lead-engineer/source-01/`은 고정 근거를 보존하고 후속 설계·검토 참조가 끝날 때까지, Main 소유 `.work/03-conversation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.3.0.zip`은 기준 대조·복구 참조 종료까지, Main이 인수한 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 대체 환경 및 사용·참조 종료 확인까지 보존한다.
