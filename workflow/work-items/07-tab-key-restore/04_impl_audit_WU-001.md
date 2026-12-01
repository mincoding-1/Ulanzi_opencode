# Phase 04 독립 WU Audit — WU-001 일반 탭 키 복원

**Mode:** `wu_candidate_audit` · **Disposition:** `WU_TECHNICAL_NON_ACCEPTANCE`

## 대상과 적용 기준

최초 독립 구현 감사. 호스트 `.work/07-tab-key-restore/lead-engineer/build-01/first/Ulanzi_opencode-0.6.1.zip`의 실측 SHA-256은 `e14348226792aaae0a42522333bda54841d165c623232487fa9a5d5f20a305b9`이다. 제품 HEAD `e5ee845b856ebbde45f2392b6663a43789f69a58` 및 미커밋 작업 소스를 [67개 후보 목록](04_candidate_WU-001.sha256)(목록 SHA-256 `6677b8bc7f0482f387dd8c2645fe73203e96ef8814e12a6a2ac7cd628c55d58e`, 전부 일치)과 [구현 보고](04_impl_WU-001.md)(SHA-256 `8127f4d910bc2692933a5a4ab1c0be112e45c9d2031b3a73336f67e2d0c1c98c`)에 연결했다. [승인 기록](_pipeline_state.json)과 해시가 일치한 [Conception 1](01_conception.md) 및 [승인 Plan 2](02_plan_attempt-002.md), 상속 [Plan 1](02_plan.md), [수용 Step](03_step_WU-001.md), [계약](03_validation_contract.md), [STEP_DESIGN_PASS](03_step_audit_WU-001.md)를 적용했다. 현재 Step/계약의 해시를 03 판정과 대조했다. 승인된 제품 기준, Coding OpenCode Profile, Manuals 50/60에 따른 Phase 04 한정 판단이다.

## 지지 증거

- **V1 — 실제 ZIP의 루프백 전송/회귀 충족.** 지정 제품 cwd `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`에서 `TEST_PLUGIN`을 자체 추출 폴더의 플러그인 루트로 지정해 `/home/ubuntu/.local/bin/node --test test/shortcuts.test.mjs`를 한 번 실행했다. Node `v24.21.0`, 번들 `ws` `8.23.1`, `127.0.0.1`의 임시 포트. 종료 0, 9 통과·실패/취소/건너뜀 0. 테스트는 독립 기대 목록을 읽고 실제 매니페스트 진입점을 별도 프로세스로 실행한다. 50개 입력마다 누적 수신의 정확한 값·순서·수량을 검사하고, 미지/제외 이벤트, 복합 입력 중 겹친 요청, 콜백 오류·예외·타임아웃·SDK 오류, F2 취소, 늦은 N 콜백과 새 입력 중첩 후 회복, 실제 소켓 닫힘 뒤 접미사·재시도 부재를 관찰했다. 추가 송신 부재는 시험 관찰 구간에 한한다.
- **V2 — 패키지 및 소스 대조 충족.** 제작자의 분리된 `first/`·`second/` 0.6.1 ZIP을 직접 `cmp`해 일치했다. 재빌드하지 않았다. [0.6.0 전달 기록](../06-pane-prompt-navigation/06_delivery.md)이 참조하는 실제 복구 ZIP `.work/06-pane-prompt-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.6.0.zip`의 SHA-256은 `019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e`로 일치한다. 두 버전 CRC 정상, 동일한 80개 경로, 75개 페이로드 바이트 동일, 후보의 의존성 밖 60개 멤버와 제품 소스 바이트 동일. 모든 50개 `Actions` 선언/ID와 순서, 루트·서비스 UUID, Windows/Keypad/D200H, SDK 및 51개 SVG(공용 아이콘 포함)를 확인했다. `app.js`는 `previousTab`의 `Alt+Up` → `Ctrl+Shift+Tab`, `nextTab`의 `Alt+Down` → `Ctrl+Tab` 단일 프레임 두 값만 치환하면 완전히 동일하다. 나머지 48개 매핑(읽지 않은 탭과 서버 사용자 지정 키 포함), 같은 OPEN 소켓·활성 토큰·120ms 간격·750ms 제한·취소와 무큐잉/무재시도 코드, 설정/포커스 비개입이 유지된다. 매니페스트·패키지·npm lock의 네 소스 버전 값은 모두 `0.6.1`. 다섯 번째 변경 멤버 `node_modules/.package-lock.json`은 npm이 생성한 루트 버전 메타데이터 한 값만 따라 바뀌었다. 두 lock의 `ws` 레코드와 실제 번들 바이트는 유지되어 의존성/런타임 확장이 아니다. 테스트 소스 차이는 두 기대 키와 버전뿐이다.

## P1 — 0.6.1 첫 시험 안내가 명백한 오동작에서도 다음 표본 시험을 막지 않음

**`IMPLEMENTATION_WITHIN_ACCEPTED_DESIGN`.** [0.6.1 사용 안내](../../../docs/usage.md#061-통합-zip-일반-탭-키-복원)는 같은 그룹의 이름이 다른 VS Code 편집기 탭, 활성 편집기 기록, 탭이 켜진 OpenCode A–B–C와 탭 수, 터미널 포커스, B를 기준으로 한 방향별 목적지·불변 조건, 단일 폴더 백업·복구를 제시한다. 그러나 `docs/usage.md:112–113`에서 첫 시험은 “명확히 동작”을 조건으로 두고, 표본 시험은 “두 방향을 확인한 뒤”로만 연결한다. 중단 문구는 VS Code 선점과 결과가 애매한 경우만 열거한다. 예를 들어 첫 시험은 정상이고 `Ctrl+Tab`이 **명백히 C가 아닌 A로 이동**했으며 편집기 선택과 탭 수는 그대로라면, 결과가 분명하고 VS Code 선점도 아니다. 안내는 두 방향을 확인했으므로 다음 표본으로 넘어가는 읽기를 허용한다. [승인 Plan 2 §06 2–3](02_plan_attempt-002.md#06-동일-zip-적용-직후-두-키부터), Step DS-003, 계약 V4는 오동작 시에도 즉시 중단해 실제 관찰과 미시험 항목을 반환하고, **두 방향 모두 성공한 뒤에만** 다음 표본을 허용한다. 이 절은 V2의 현재 후보 사용 안내이며 미래 06 사실 관찰 누락을 결함으로 삼는 것이 아니다. 0.6.1 루프백 성공은 이 안내의 진행 조건을 보완하지 않는다.

**종결과 다음 책임:** Main(Lead Engineer)이 수용된 설계 내에서 0.6.1 안내를 바로잡고 수정 후보/목록과 보고를 후속 감사에 제시한다. 방향별 목적지와 두 불변 조건을 충족할 때만 두 번째 입력 또는 후속 표본을 진행하고, 선점·명백한 오동작(무반응, 잘못된 목적지, 불변 조건 위반 포함)·판별 불가 중 어느 하나라도 즉시 중단·보고하도록 되어 있음을 문서로 대조하면 닫힌다. 이때 실패 입력 반복·설정 열기/변경·자동 대안 없이, 필요 시 사용자만 기존 0.6.0 폴더를 복구하는 경계를 유지한다. ZIP/테스트 대상이 그대로임을 확인하면 V1/V2 ZIP 증거를 재사용할 수 있으며 이 발견만으로 재빌드나 루프백 재실행을 요구하지 않는다.

## 한계, 발생 및 자원

읽기 대조와 격리 추출, 로컬 루프백 V1은 `OCCURRED`. 검사 스크립트의 초기 ZIP 비교 단언 두 건은 각각 npm 생성 메타데이터 및 동적 번호 탭 10개를 비교식에서 빠뜨린 것으로, 후속 읽기 대조에서 확인했다. V1은 실패/재시도 없이 한 번만 실행했다. 설치, 재빌드, 외부 네트워크, 시뮬레이터(V3), Windows/D200H/Studio, 실제 키 소비·화면 효과(V4), 07 인계(V5), 비공개 전달, 설정/제품 소스/상태 변경, 커밋·푸시·배포는 Inspector가 시도하지 않았다(`NOT_ATTEMPTED`). 0.6.0 Windows 베타도 여전히 미확인이다. 이 판정은 05/06 승인이나 새 Effect 권한이 아니다.

검사 종료와 추출 경로의 Node 잔류 없음 확인 후 자체 `inspector/wu-01/extracted/`만 제거했다. 원시 결과 `.work/07-tab-key-restore/inspector/wu-01/v1.tap`(SHA-256 `c6c396da2fe37fea7316eb2c8725394396f16941b2ba70f5e3e2b4ae89d90dee`)은 Main 인계 대상으로 남긴다. Main은 필요한 증거를 보존하고 후속 판단에서 참조가 끝나면 정리한다. Main 소유 첫 0.6.1 ZIP과 0.6.0 복구 ZIP 및 개발 근거는 전달·복구와 참조 의무 종료까지 유지하고, `build-01/` 중복 빌드·추출물은 사용·참조 종료 확인 후 Main만 정리한다.
