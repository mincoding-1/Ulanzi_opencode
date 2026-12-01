# Phase 02 독립 검토 — 36개 세션 단축키 Plan 1

- Mode: `plan_review` · Work: `04-session-shortcuts` · 대상: [Plan 1](02_plan.md), SHA-256 `3acc3b5b3ccbf4133ad676951e5c853981d482b018d1a0432da107341d71b157`.
- 기준: [승인 Conception 1](01_conception.md), SHA-256 `af734bb8cb46d113bf5fcc2e3fb1e43fef1bbe2cea60e7b3937f4fdccec8ff9b`; [상태](_pipeline_state.json)는 정식 Work 선택, Conception 승인, Plan 및 Beta 권한 미승인을 기록한다. 제품 기준, 활성 Profile, Manual30/60을 적용했다. 최초 검토이며 선행 Work의 판정을 승계하지 않는다.
- 소스 식별: 제품 Git에 아직 HEAD가 없다. 읽기 전용으로 [선행 0.3.0 후보 목록](../03-conversation-shortcuts/04_candidate_WU-001.sha256) (목록 SHA-256 `47422108085e65b4ab6bf7f045fa987bc3b5d41ddc721a6f1923ff00b3999934`)의 36개 파일을 대조했고 모두 일치했다. [선행 전달](../03-conversation-shortcuts/06_delivery.md)의 서버 복구 ZIP도 실제 SHA-256 `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1`로 [선행 Linux 통합 판단](../03-conversation-shortcuts/05_integration_report.md)과 일치했다. 이 검토에서 빌드, 테스트, 설치, 네트워크 및 Windows 실행은 하지 않았다.

## 판단 근거

- **36개 합성 슬롯과 단일 WU:** 기존 `manifest.json`/`app.js`는 하나의 서비스와 18개 액션에 해당한다. `scripts/observe-simulator.mjs`는 현재 18개 배치, 새 연결의 재조회, 개별 `run`과 소켓 수신 키를 묶어 검사한다. SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`의 `UlanziDeckSimulator/server/clients.js`에서 `activeKeys`는 고정 물리 격자가 아닌 클라이언트가 제공하는 맵이고, 새 연결의 `init`으로 반환되며 `run`의 UUID·key·actionid가 라우팅된다. 36개 고유 합성 배치로 확장하는 다리는 소스상 타당하다. 이는 Windows Studio의 프로필 보존이나 D200H 물리 슬롯 검증이 아니다. 같은 설치 폴더·후보·복구 경계를 공유하여 단일 WU가 타당하다.
- **R11–R18:** Plan의 단계별 표와 승인 기준은 나머지 새 액션의 사용자 효과와 요청 프레임을 분리한다. 특히 닫기 프레임에 `Esc`·삭제·추가 입력이 없다는 04의 조건만으로 세션 보존을 추정하지 않고, 06에서 유휴 테스트 세션의 탭 닫힘, 그 세션이 목록에 남는 것, 마지막으로 닫은 그 OpenCode 탭이 다시 열리는 것을 본다. 복구 버튼의 성공은 VS Code 편집기 복구나 목록에서의 수동 재선택이 아니다. Windows 결과 및 해당 기본키 선점 여부는 미검증이다.
- **R19–R20 및 0.3.0 지위:** 기존 폴더·서비스·18개 액션 ID와 기본 키·동작을 유지하고, 기존 설치물에 파일을 덧씌우는 패치가 아닌 단일 자체 완결 ZIP을 검사한다. Windows 배치·동작은 사용자 시험으로 별도 확인한다. 선행 [사용자 보고](../03-conversation-shortcuts/06_user_trial.md)는 지정 파일 사용·기존 배치·전반적인 동작 보고이며 개별 효과, VS Code 편집기 탭 불변, 클립보드 귀착 또는 06 최종 판단이 아니다. 후속 후보의 회귀 증거로 대체하지 않는 Plan의 경계가 맞다. R20의 복구 사본·기존 위치·Studio 완전 종료·해당 폴더만 되돌리기와 사용자 전용 권한은 적절하다. 출처 보고와 서버 해시 보존은 Windows 바이트 동일성의 증거가 아니며, Windows 해시 요구는 승인 범위 밖이다.

## P1 — R1–R10의 번호 탭 선택과 빠른 전환을 구별하는 필수 관찰이 없음

[Plan 1의 키 선택](02_plan.md#wu-001-탐색세션-동작-18개-추가-기존-18개-유지)은 `session.quick_switch.*`와 `session.tab.select.*`의 기본키가 겹칠 수 있음을 이미 식별했다. 그러나 27행의 06 기준은 이름이 구별되는 열 개 탭, 목표가 아닌 출발 탭, 번호별 도착과 VS Code 불변만 요구한다. 빠른 전환 대상과 해당 탭 위치가 우연히 같으면 틀린 동작도 같은 관찰을 만든다. 소켓에서 올바른 키 문자를 본 04/05 결과도 어느 동작이 그 키를 소비했는지 구별하지 못한다. 이 공백은 직접 숫자 조합에도, `<leader>+숫자` 대안에도 적용된다. Conception R1–R10은 이미 존재하는 번호 위치의 탭 선택을 요구하며, 다른 세션 전환이나 새 탭 생성으로 대체할 수 없다.

**수정 완료 기준:** Main이 번호별 합격 근거에 두 동작을 구별하는 조건을 명시한다. 예를 들어 실제 대상 OpenCode에서 빠른 전환으로 가는 세션과 번호 위치의 기존 탭이 다른 시작 상태를 만들 수 있다면, 그 상태의 탭 순서/식별자와 한 번 입력한 뒤 도착 탭, 새 탭·세션 없음, VS Code 그룹·편집기 탭 불변을 확인한다. 또는 실제 대상에 적용 가능한 바인딩/동작 근거로 두 경로의 구별 또는 승인된 효과와의 동등성을 입증하고 최종 Windows 경로의 번호별 관찰과 연결한다. 어떤 동작인지, 또는 필요한 번호가 존재하는지 구별할 수 없으면 그 번호는 미검증으로 남긴다. 정확한 테스트 구현, 설정 변경, 자동 재시도나 이번 검토에서의 Windows 실행을 요구하는 것이 아니다.

## Disposition: `REVISION_REQUIRED`

다음 책임은 Main/Lead Engineer의 Manual30 Plan 수정이다. 승인된 동작은 유지하고 위 관찰 공백을 닫는 후속 Plan을 별도 경로에 보존한 뒤 fresh Plan Review에 제출한다. 사용자 Plan 승인, 구현·WU 수용, 전송·Windows 호환 또는 베타 진행을 이 판단으로 확정하지 않는다.

실행 인계: Inspector scratch `.work/04-session-shortcuts/inspector/plan-01/`은 생성하지 않았으며 남긴 프로세스나 정리할 Inspector 자원이 없다. Main이 소유한 `.work/03-conversation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.3.0.zip`은 기준 대조·복구 참조 종료까지, 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 대체 환경 및 사용·참조 종료 확인까지 그대로 둔다.
