# Phase 04 독립 후보 감사 — 세션 바로가기 WU-001

- Mode: `wu_candidate_audit` · Work: `04-session-shortcuts` · WU: `WU-001` · 후보 1.
- 대상: [04_impl_WU-001.md](04_impl_WU-001.md) SHA-256 `ec2e013560a36b2a5ed8cca7a13fa486067b09ca49e392c6cd0fdc708f9b354c`, [04_candidate_WU-001.sha256](04_candidate_WU-001.sha256) SHA-256 `d1aebda3f3c9694338ae17b645363e06be46ad3fef551b466cf788e921c93b1f`의 53개 파일과 호스트 `.work/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip` SHA-256 `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b`. 제품 Git에 검증 가능한 HEAD가 없어 목록과 ZIP 바이트로 대상을 고정했다. 제품 루트에서 목록 53개를 재검증했으며, ZIP의 비의존성 파일 45개는 그 목록 중 패키지 경로의 바이트와 정확히 일치했다.
- 기준: 승인 [제품 기준](../../../docs/project/Architecture/README.md), 활성 Profile, Manual50/60. 승인 [Conception 2](01_conception_attempt-002.md)와 [Conception 1](01_conception.md)의 유지 범위, [Plan 3](02_plan_attempt-003.md) 및 [Plan 2](02_plan_attempt-002.md)/[Plan 1](02_plan.md) 상속 부분. Plan 3 SHA-256 `ea32f86e8c7ab71aaf2947f05414466f0bdf5dc7e870d4f7c1a3960eb9d9a330`을 [준비 판정](02_plan_review_attempt-003.md), [사용자 승인 기록](_pipeline_state.json)의 대상과 대조했다. [Step 3](03_step_WU-001_attempt-003.md) `731dc45e7035d3f6d56cac5894ed3140ea9173790967add0433505175ec43917`, [계약 3](03_validation_contract_WU-001_attempt-003.md) `acaa22913a5b2d41830fa3098684b7a74884f90bb62ad4ae851f8473da6897b9` 및 그 상속 부분은 [STEP_DESIGN_PASS](03_step_audit_WU-001_attempt-003.md)의 기준이다. R13은 사용자 승인으로 제외되었으며 과거 검색 미수용 판정은 변경하지 않는다.

## V1 — 실제 진입점의 고정 요청과 실패 경계

제품 루트 `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`에서 위 ZIP의 Inspector 전용 추출 폴더를 `TEST_PLUGIN`으로 지정하고 `/home/ubuntu/.local/bin/node --test test/shortcuts.test.mjs`를 한 번 독립 실행했다. Linux Node v24.21.0과 ZIP에 포함된 `ws`를 사용했다. **9/9 통과, 실패·취소·건너뜀 0**. 테스트는 manifest의 진입점을 자식으로 구동하고 `127.0.0.1` 임시 소켓에서 실제 요청을 수신한다. 앱과 별도인 `test/expected-shortcuts.mjs`를 승인 Step의 키 값과 대조했다.

- R1–R12, R14–R18: 35개 각 `run`에 키 값·순서·수량이 일치했다. 번호 1–9는 `Ctrl+1`–`Ctrl+9`, 10은 `Ctrl+0`; 재열기·최근·변형은 `Ctrl+Shift+T` / `Ctrl+O` / `Ctrl+T`; 상태·사이드바·터미널·닫기는 `Ctrl+X` 뒤 각각 `S` / `B` / `T` / `W`. 총 45프레임(단일 25, 두 프레임 10)이다. 닫기/재열기에 별도 Esc·삭제·중단·추가 키/전송 경로가 없다. 소켓에서 본 것은 OS 키 요청이지 탭 닫힘이나 세션 보존 결과가 아니다.
- R19 및 실패 회귀: 0.3.0/0.4.0 ZIP의 `app.js` 차이는 새 매핑 17개 삽입뿐이다. 기존 18개 배열과 진입점의 단일 활성 토큰, 동일 OPEN 소켓, 750ms 타임아웃, 첫 콜백 후 120ms 간격, 오류/close 취소와 무큐잉·무재시도 경로가 동일하다. 두 프레임 중 겹치는 `run`, 리더 콜백 오류/예외/타임아웃/SDK 오류, F2 단일 실패, 실제 소켓 close를 관찰했다. 늦은 `N` 콜백은 새 요청의 리더 콜백이 보류된 사이에 주입되어도 새 `Ctrl+X → L`을 방해하거나 다른 키를 보내지 않았다. 주입된 실패와 실제 close를 구분한다.
- 제외 경계: ZIP 매니페스트와 키 맵에 `findInSession`, 전용 SVG나 `Ctrl+X → F`가 없으며 다른 액션으로 대체되지 않았다. `run(findInSession)`, 미지 UUID/누락 UUID 및 `add`·`keydown`·`keyup` 입력 묶음에서 `hotkey` 0개가 관찰됐다. 검색 자체를 검증 성공으로 보지 않는다.

## V2 — 패키지, 기존 18개 보존과 복구 안내

제공된 `first/`와 `second/`의 ZIP을 `cmp`로 직접 비교해 동일 바이트를 확인했다(새 빌드는 실행하지 않았다). 후보와 기준 ZIP은 `unzip -tq`를 통과했다. 기준은 호스트 `.work/03-conversation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.3.0.zip`, 실제 SHA-256 `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1`로 [선행 통합 보고](../03-conversation-shortcuts/05_integration_report.md)와 일치한다.

- 단일 `com.ulanzi.opencode.ulanziPlugin` 루트와 서비스 `com.ulanzi.ulanzistudio.opencode`, 진입점, 기존 18개 액션 선언 전체가 기준 ZIP과 동일하다. 35개 고유 UUID는 Windows/D200H Keypad용이며 올바른 경로의 구별된 SVG를 가리킨다. 액션 SVG 35개와 서비스 아이콘을 ZIP에서 직접 파싱했으며 기존 자원·SDK 바이트도 동일하다. Studio/런타임/lock 최상위 및 루트 버전 네 값은 `0.4.0`이다. lock의 `ws` 8.23.1 버전·무결성 항목은 그대로이며, 포함된 `ws` 파일 19개는 기준과 바이트가 같고 실제 테스트에서 로드됐다. npm의 생성된 `node_modules/.package-lock.json` 차이는 최상위 제품 버전 값뿐이다.
- 보조 증거: Main의 두 `build-01/simulator-smoke.json`에서 각 ZIP 해시와 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`, 고유 배치와 해당 `run` 연결을 확인했다. 두 JSON의 기존 18개 UUID·키 배열은 순서까지 동일(24프레임)하고, 후보의 나머지 17개도 Step의 값·순서와 일치했다. 이는 개발 스모크에 한하며 독립 최종 Validator 관찰로 승격하지 않는다.
- [사용 안내](../../../docs/usage.md)는 Studio 완전 종료, 기존 배치의 무재배치 확인, 해당 폴더 하나만 교체/복구, 번호별 출발·도착·VS Code 불변과 중단, 유휴 탭 닫기·복구, 검색 제외 및 Windows 해시 미요구를 안내한다. 이는 사용 경로의 근거이지 Windows 설치·복구나 실제 프로필 보존의 관찰이 아니다. 선행 [0.3.0 사용자 보고](../03-conversation-shortcuts/06_user_trial.md)도 0.4.0의 Windows 증거가 아니다.

## Disposition: `WU_TECHNICAL_PASS`

차단 소견 없음. Phase 04의 V1/V2만 수용한다. V0의 번호 탭 구별 근거는 고정 v2.4.2의 탭 활성 풀스크린 TS TUI에 기본 바인딩이 유효하고 해당 입력이 도달하는 경우에만 적용된다. VS Code 선점, 실제 번호 탭/빠른 슬롯 구별, OS 키 소비, Windows Studio/Node 및 D200H 호환·배치 보존은 관찰하지 않았다. 다음 책임은 승인 Plan 3과 Profile에 따라 Main/Lead Engineer가 정확한 최종 대상의 별도 05 관찰을 지정하는 것이다. 본 판정은 05/06 판단, 전달·배포 승인이나 Git 권한이 아니다.

실행·보존: Linux 읽기 전용 대조와 격리 루프백 테스트는 `OCCURRED`. 재빌드·설치·네트워크 외부 접근·Windows 입력/변경·전달·Git 게시·제품 소스/상태 수정은 `NOT_ATTEMPTED`. 테스트는 종료되었고 해당 테스트/자식 프로세스 잔류는 확인되지 않았다. Inspector 소유 `.work/04-session-shortcuts/inspector/wu-01/`의 `v1.log` SHA-256 `542c2bfb8da8f3f627848b260141056a8c62fcee88b7d68efecd2ccfe9f108af`는 Main 인수·참조 종료까지 보존한다. 결과 보존 후 해당 run의 재현 가능한 추출본·빈 임시 폴더만 정리 가능하다. Main의 `build-01/` 산출물·스모크는 의존 근거 보존 및 사용 종료 뒤 Main이 범위 한정 정리하며, 최종 ZIP과 0.3.0 기준 ZIP은 전달·복구·대조 필요가 끝날 때까지 보존한다. Main 소유 `source-01/`과 Main이 인수한 공유 SDK는 각각 고정 근거의 참조 종료, 대체 환경 및 사용·참조 종료 확인 때 Main이 정리한다.
