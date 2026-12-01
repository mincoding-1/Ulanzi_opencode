# Step 1 — WU-001 / 0.6.0 / 50개

Target Work Unit: WU-001 · Lead Engineer 직접 설계·구현. [승인 Plan 2](02_plan_attempt-002.md), [승인 범위](01_conception_attempt-002.md), [검증 계약](03_validation_contract.md). [0.5.0 기준 소스](../05-agent-navigation/04_candidate_WU-001.sha256) 및 [동일 ZIP 통합 근거](../05-agent-navigation/05_integration_report.md)를 적용한다. 사용자 0.5.0 포괄 보고는 새 효과나 과거 실기기 완료를 입증하지 않는다.

## DS-001 — 고정 매핑과 적용 화면

매니페스트와 `app.js`에서 서비스 `com.ulanzi.ulanzistudio.opencode` 및 설치 폴더 `com.ulanzi.opencode.ulanziPlugin`, 기존 41개 선언 및 키를 그대로 유지한다. 다음 접미사만 추가한다. 기존과 같은 SVG·Keypad/D200H 선언을 사용한다.

| UUID 접미사 | 순서대로 보내는 `keylist` | 사용자 화면 및 결과 |
|---|---|---|
| `focusSessionPane` | `Ctrl+X`, `Left` | 대화와 오른쪽 패널이 함께 열린 상태, 오른쪽에 있던 포커스가 세션으로 이동 |
| `focusRightPane` | `Ctrl+X`, `Right` | 같은 화면에서 세션 포커스가 오른쪽 패널로 이동 |
| `selectTerminal` | `Ctrl+X`, `Down` | OpenCode 내부 터미널 선택기 표시. 자동 선택·실행 없음 |
| `lineUp` / `lineDown` | `Ctrl+Alt+Y` / `Ctrl+Alt+E` (각 단일 프레임) | 긴 대화 중간에서 한 줄씩 이동. 페이지/반 페이지 또는 에디터 이동이 아님 |
| `renameSession` | `Ctrl+R` | 현재 세션의 이름 편집창 표시. 기존 이름 유지, 입력과 확정은 수동 |
| `previewPromptImage` | `Ctrl+X`, `I` | 비민감 이미지가 첨부된 미전송 프롬프트를 미리 봄. 선택·프롬프트 변경·전송 없음 |
| `previousUserMessage` / `nextUserMessage` | `Ctrl+Shift+F7` / `Ctrl+Shift+F8` (각 단일 프레임) | 여러 사용자 메시지 사이에서 이전/다음 사용자 메시지로 이동. assistant·도구 출력 경계를 건너뜀 |

[v2.4.3 고정 소스](https://github.com/anomalyco/opencode/tree/4e517ca4987fd57daffef1b47dd16c31c165b114/packages/tui/src)의 `component/session-frame.tsx:165–182,221–230`은 다른 모달이 없는 패널 포커스와 내부 선택기 경로를, `routes/session/index.tsx:1062–1073,1175–1185,1392–1403`은 한 줄, 이름 편집 및 `userOnly` 분기를, `component/prompt/index.tsx:524–529,689`는 이미지가 있는 경우의 미리보기를 뒷받침한다. 포커스 시험은 탭을 유지한 비전체화면의 두 패널, 선택기 시험은 구별 가능한 OpenCode 내부 터미널이 있는 유휴 세션에서 시작한다. 키 전달·Windows 화면 결과는 이 근거로 추정하지 않는다.

`Ctrl+Shift+F7/F8`은 이미 대상 서버 사용자 쪽에 저장된 사용자 지정 키다. 현재 Work는 설정을 설치·변경·검출하지 않는다. 두 키가 VS Code를 통과하는지는 미확인으로 두며 키보드 사전 보고가 생기더라도 같은 ZIP의 D200H 관찰은 별도다. 이름 바꾸기/이미지 미리보기는 해당 화면에서만 사용하고, 문자 후속키는 영문 입력 상태를 안내한다. 타 앱 선점, 불명확한 효과, 사용 조건 불충족 시 반복이나 보정 없이 관찰대로 기록한다. `Ctrl+F`와 `Ctrl+I`는 신규 등록하지 않고 탭 설정은 그대로다.

## DS-002 — 전달과 복구

기존 동일 OPEN 소켓의 활성 토큰 하나, 성공한 리더 콜백 이후 120ms 간격, 각 송신 750ms 제한, 실패·close 취소, 늦은 콜백 무효·큐/자동 재시도 없음의 코드를 그대로 재사용한다. 0.6.0의 매니페스트, runtime 및 lock 두 필드를 일치시키되 `ws`/SDK 핀과 포커스/권한을 변경하지 않는다. 50개 액션을 하나의 ZIP으로 만들고, 0.5.0은 복구용으로 보존한다. 사용자만 Studio 종료·배치 기록과 한 폴더 백업/교체/복구를 한다. Windows 해시 및 동시 50개 물리 배치는 필요 없다. 05/06 판단과 07 인계까지 [계약](03_validation_contract.md) 및 승인 계획을 따른다.
