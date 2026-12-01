# Phase 03 독립 Step Audit — WU-001 일반 탭 키 복원

**Mode:** `step_design_audit` · **Disposition:** `STEP_DESIGN_PASS`

## 대상과 기준

최초 독립 감사. 대상은 [Step 1](03_step_WU-001.md) SHA-256 `ddfa5fe3364e7a0c7a5f2d12d0ca508ef93d1c3d6b7ab1d15ea7a6fa80b47547` 및 [검증 계약](03_validation_contract.md) SHA-256 `8dbd05240c95802cc90988959fd8802ecc0b40976047bce7d0513d7ce0166321`이다. [Conception 1](01_conception.md)과 [Plan 2](02_plan_attempt-002.md)의 해시는 [사용자 승인 기록](_pipeline_state.json)과 일치한다. Plan 2가 06 관찰 순서·판정·중단 조건을 대체하며 나머지는 [Plan 1](02_plan.md) SHA-256 `e392660cf98cd3dfc0eaa8bf33c58e2285d34d34177b000a987c4e4fc319bc88`을 상속한다. [Plan 1의 P1](02_plan_review.md)과 [Plan 2 준비도 판정](02_plan_review_attempt-002.md)을 함께 대조했다. 승인된 제품 기준, Coding OpenCode Profile, Manuals 40/60을 적용했다.

## 독립 평가

- **DS-001 — 정확히 두 일반 탭 매핑.** 제품 HEAD `e5ee845b856ebbde45f2392b6663a43789f69a58`에서 [기준 소스 목록](../06-pane-prompt-navigation/04_candidate_WU-001.sha256) 67개가 일치했다. [0.6.0 통합 기록](../06-pane-prompt-navigation/05_integration_report.md)의 ZIP SHA-256 `019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e`와 CRC를 읽기 검사했고, 의존성 폴더 밖의 ZIP 멤버 60개가 제품 파일과 바이트 일치했다. 실제 `app.js:9–10`은 `previousTab`의 `Alt+Up`, `nextTab`의 `Alt+Down`을 각각 한 프레임으로 보낸다. Step이 정의한 `Ctrl+Shift+Tab`, `Ctrl+Tab`도 각각 한 `keylist`이며 방향이 맞다. 로컬 v2.4.3 보관 tar `4e517ca4987fd57daffef1b47dd16c31c165b114`와 해당 추출 파일을 대조했다. `packages/tui/src/config/keybind.ts:113–118`은 두 기본 대안 및 별도의 읽지 않은 탭 키를, `app.tsx:869–899`는 탭 활성 조건에서 `cycle(-1/+1)`과 별도의 `cycleUnread` 경로를 보여 준다. 이는 매핑의 근거이지 실제 설정 또는 입력 소비의 증거는 아니다.
- **DS-002/V1·V2 — 보호 동작과 패키지 회귀를 분리.** 기준 ZIP은 `app.js`로 진입하며 50개 고유 액션을 같은 서비스 UUID·Windows/Keypad/D200H 계약으로 선언한다. 묶인 `ws`와 lock은 8.23.1이다. `app.js:50–95`의 같은 OPEN 소켓·동시 활성 토큰 하나·120ms 간격·단계별 750ms 제한·실패/닫힘 취소·늦은 콜백 무시·무큐잉/무재시도는 맵의 두 값만 바꾸면 유지할 수 있다. 읽지 않은 탭·서버 사용자 지정 두 키 등 나머지 48개와 SDK, 자원, 설치 폴더 및 액션 선언 전체는 보존 대상이다. V2의 두 격리 ZIP 바이트/CRC와 기준 ZIP 전체 선언·내용 비교는 우발 변경을, V1의 실제 `TEST_PLUGIN` 진입점과 독립 기대 목록은 발신값·순서 차이를 판별한다. 기존 테스트 소스에 미지/제외 입력, 겹침, 콜백 오류·예외·타임아웃·SDK 오류, close, 지연 콜백 이후 회복과 추가 전송 검사가 있다. 매니페스트·패키지·lock의 네 버전 값만 0.6.1에 맞추고 lock의 의존성은 유지한다. 기준 ZIP은 덮어쓰지 않는다. 이 감사에서 후보 빌드나 회귀 성공을 주장하지 않는다.
- **V3 — 최종 ZIP의 50/64 관찰.** 기준 [수신 원문](../06-pane-prompt-navigation/validator-evidence/sim-01/received.json)의 ZIP/SDK 식별자, 재조회 슬롯 50개의 고유성 및 매니페스트 순서, 배치와 대응하는 `run` 응답 50개 및 `hotkey` 64개(36×1 + 14×2)를 직접 대조했다. 슬롯 5·6에는 종전 Alt 값이 있다. 고정 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`의 `server/clients.js`에서 같은 서버의 새 연결로 `init.activeKeys`를 돌려주는 경로를 확인했다. `scripts/observe-simulator.mjs`는 ZIP 해시를 확인한 뒤 그 ZIP의 진입점을 띄워 슬롯별 응답과 기대 값·순서·추가 수신을 관찰한다. 공유 SDK의 기존 `app.js` 루프백 수정은 관찰기가 고정 커밋의 `app.js`를 읽어 별도 복사본에 계측하는 경로와 구분된다. 05에서는 0.6.1 최종 ZIP에 이 관찰과 0.6.0 전체 ID 대조가 새로 필요하다. 기준 관찰은 새 프레임 결과, Windows 배치 유지, 재시작 복구 또는 키 소비를 대신하지 않는다.
- **DS-003/V4·V5 — 동일 ZIP, 첫 충돌 판별과 복구.** Step/계약과 승인 Plan 2를 함께 읽으면 05에서 관찰한 바로 그 ZIP을 사용자만 설치·시험한다. 물리 키보드 사전 시험이나 이전 베타 보고는 이 경로를 대체하지 않는다. 같은 VS Code 그룹에 전환 가능한 이름이 다른 편집기 탭을 최소 두 개 준비하고 시작 선택을 기록한다. 탭이 켜진 OpenCode에서 A–B–C 및 탭 수를 구별해 두고 통합 터미널의 OpenCode에 입력 포커스를 둔다. 다른 표본보다 먼저 B→A를 한 번, 첫 결과가 명확히 성공일 때만 같은 편집기 선택·터미널 포커스와 B에서 B→C를 별도로 한 번 확인한다. 각 방향에서 목적지 도착, OpenCode 탭 수 불변, VS Code 편집기 선택 불변이 모두 필요해 탭 선점과 정상 이동을 혼동하지 않는다. 선점·오동작·판별 불가이면 즉시 중단하고 관찰 및 미시험 항목을 반환한다. 반복, 설정 열기/변경, 자동 포커스 보정·대안, 나머지 표본 진행은 없다. 상속 Plan의 배치 사전 기록·복구본 확보·Studio 완전 종료와 단일 폴더 교체, 필요 시 사용자가 보관 0.6.0 폴더만 같은 위치로 되돌리는 경계를 유지한다. ZIP 출처와 실제 환경·방향별 결과는 별도 06 Validator 사실 관찰과 Main 판단에 연결한다. Windows 해시·50개 동시 배치를 추가하지 않고, 앞 Work의 [0.6.0 베타 미확인](../06-pane-prompt-navigation/06_delivery.md)을 소급 완료하지 않는다. Plan 1의 P1이 요구했던 최초 유효 관찰 및 중단 조건은 설계에 유지되며 실제 충돌 유무는 미관찰이다.

## 판단과 다음 책임

차단 발견 없음. **Main(Lead Engineer)**이 이 판정을 현재 Step/계약에 대조하고 승인 범위 안에서 직접 구현한 뒤, 정확한 04 후보와 관찰을 신선한 WU 감사에 제출한다. 이 판정은 설계 수용이며 0.6.1 구현·05 통합·06 호환성/전달 수용이나 새로운 Effect 권한이 아니다.

## 실행과 자원

읽기·해시·ZIP CRC·바이트 및 기존 기록 대조만 했다. `/home/ubuntu/.local/bin/node` v24.21.0/npm 11.19.0과 lock은 제품 실행 가이드 및 파일 참조이며 런타임을 실행하지 않았다. 빌드, 설치, 소켓 실행, 네트워크, Windows, 설정 접근/변경, 소스·상태·Git 변경은 없었다. Inspector 실행 폴더나 잔류 프로세스는 없다. Main은 `.work/06-pane-prompt-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.6.0.zip`을 기준·복구 필요가 끝날 때까지, 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`와 `.work/05-agent-navigation/lead-engineer/source-01/`을 의존 관찰·참조가 끝나거나 검증된 대체본이 인계될 때까지 보존한다. 기존 Work의 판정·수신 원문은 기록으로 남긴다.
