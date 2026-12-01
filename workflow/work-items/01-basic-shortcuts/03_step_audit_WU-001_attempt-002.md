# Phase 03 Step Audit — WU-001 재심 (attempt-002)

- Mode: `step_design_audit`. 대상: `03_step_WU-001_attempt-002.md` (SHA-256 `bf7b2a31ab966e21d602b797b921b27f8b92326c149f4712f65292a5170ce59b`) 및 `03_validation_contract_WU-001_attempt-002.md` (SHA-256 `2a1e17e06add49c28184cfc403c34345e6d1ee6b3d0ec51bbf49da78882cc968`). 교체된 DS-002 전송 오류 처리, DS-003 배치 관찰, V1·V3이 우선하며, `03_step_WU-001.md` 및 `03_validation_contract.md`의 나머지 적용 부분은 이전 심사에 기록된 해시와 일치한다.
- 기준: 승인된 `01_conception.md` Conception 1과 `02_plan.md` Plan 1(실제 해시가 `02_plan_review.md`와 일치), 해당 리뷰의 `READY_FOR_USER_DECISION`과 `_pipeline_state.json`에 보존된 후속 2026-11-29 사용자 승인(Plan 1 및 비공개 Beta RUN), 제품 기준 1판, Coding OpenCode Profile 및 Manuals 40/60.
- 직전 판정: `03_step_audit_WU-001.md`의 `STEP_DESIGN_NON_ACCEPTANCE`(SHA-256 `9e2f03d6d29d1773e833a7a6a03a1092bff61d787a0e462369e799ede0b377b8`). 재심 사유는 송신 측 오류에 대한 시퀀스 취소·관찰과 05의 서버 배치 상태에서 유래한 이벤트 관찰을 새로 명세한 것이다. 이전 판정은 보존한다.
- 직접 확인한 근거: 제품은 HEAD가 없는 초기 작업 트리이며 구현·빌드·테스트가 없다. 제품 cwd에서 로컬 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f` 및 `common-node` `112bd13a7ff9d45bd68656f7e069fd61851d1812`의 관련 소스를 읽었다. 점검한 SDK 경로의 추적 파일 차이는 시뮬레이터 `app.js`의 기존 루프백 바인딩뿐이다. 시뮬레이터 매니페스트·lock 및 설치된 `ws` 8.18.0 소스, 로컬 Node v24.21.0/npm 11.19.0을 확인했다. 이는 제품 런타임이나 Windows 동작의 실행 근거가 아니다.

## 요구사항 및 직전 차단 사항 평가

**R1–R3 / DS-001·002 / V1 — P1-01 설계 수준에서 해소.** `common-node/libs/ulanziApi.js:12–15,61–77,99–114,183–201,274–278,555–578,630–638`을 대조했다. SDK는 등록·입력 응답 및 `run` 디스패치를 계속 맡고, 원래 `hotkey()`와 동일한 전역 요청 필드를 쓰는 어댑터는 SDK `hotkey()`가 제공하지 않는 전송 콜백을 받을 수 있다(`ws/lib/websocket.js:438–477`, `ws/lib/sender.js:558–566`). 선행 요청의 콜백 성공과 동일 OPEN 소켓·유효 토큰을 모두 확인한 뒤에만 후속 간격을 시작하며, 소켓 오류·종료나 송신 예외·오류·기한 초과에는 토큰/타이머를 무효화한다. 새 입력 없이 재발송·보정하지 않고 늦은 콜백을 무시한다. 콜백은 Studio 처리나 터미널 키 소비를 확인하지 않으며 후속 전송 뒤의 오류는 이미 요청이 나갔을 수 있다. V1은 실제 진입점에서 각 `run`의 `Ctrl+X`와 지정된 단일 `L`/`M`/`A` 요청의 순서·수량 및 제외 이벤트/중첩 입력의 무효과를 본다. 오류 검사는 해당 경로의 주입 또는 실제 연결 종료, 의도된 취소, 생존, 기한 내 남은 프레임 부재를 구분하므로 충돌·크래시·미실행을 취소 성공으로 해석할 수 없다. SDK의 정상 `run` 응답과 `hotkey` 송신 결과는 별개다. 실제 후보로 이 검사를 수행할 의무는 Phase 04에 남는다.

**R1–R4 / DS-003 / V3 — P1-02 설계 수준에서 해소.** `UlanziDeckSimulator/server/menu.js:19–58`, `server/deckClient.js:18–51`, `server/clients.js:34–58,64–102,145–261,317–324,406–431` 및 UI의 `static/assets/index.js:483–504,598–606`을 대조했다. `add`는 배치 저장이 아니고 서버의 `run`도 배치 유효성을 검사하지 않는다. 후속본은 최종 추출 패키지의 `listUpdated`를 읽어 세 키를 매핑하고 `activeKeys`를 별도로 전송한 뒤, 새 연결의 서버 `init.activeKeys`에서 일치하는 세 인스턴스를 읽고 **그 반환 상태에서 키별 `run`을 구성**하도록 한다. 배치가 없거나 다르면 실행/채택하지 않는다. 이로써 단순 열거 및 고정 `run`만으로는 통과할 수 없다. 원래 라우팅을 유지하며 구간별 `run` 응답과 같은 플러그인 연결에서 실제 수신한 두 `hotkey` 프레임을 값·순서·수량으로 연결하는 방식이 적절하다. 서버는 `hotkey`를 처리하지 않으므로 수신 훅은 관찰 전용이며, 05는 시뮬레이터의 실제 상태·메시지 경계를 확인하는 것이지 브라우저 드래그 UI 또는 Windows 키 소비를 확인하는 것이 아니다.

**R4 / DS-001·003 / V2 및 R1–R4 / V4 — 기존 근거 유지.** SDK `manifest.md:74–127,141–153`이 JS 진입점, 서비스·액션 UUID, 선택형 Property Inspector, D200H/Keypad 및 Windows 선언을 뒷받침한다. 잠긴 런타임·애셋을 포함한 추출물/ZIP·해시와 설치·포커스·제거 안내의 V2 의무는 변경되지 않았다. V4는 동일 패키지의 Windows 11/Studio 3.4.16/D200H 설치·배치와 사용자가 포커스를 둔 VS Code Remote OpenCode 테스트 세션의 세 물리 키 결과를 별도로 요구한다. 120ms 간격, 단일 문자 해석, VS Code 가로채기 및 실제 목록 열림은 여전히 미검증이다. 빌드 동일성 또는 직접 사용 결과가 없으면 미검증으로 남는다. 자동 선택·반복·포커스 제어, 원격 입력·설정 변경, 외부 공개·Git 게시로 권한을 넓히지 않는다.

## 판정 및 다음 책임

**Disposition: `STEP_DESIGN_PASS`**

현재 설계의 P0/P1 차단 사항 없음. Main(Lead Engineer)이 승인 Plan과 이 Step/계약 범위에서 직접 구현하고 후보의 개발 관찰을 보존하여 새 Phase 04 독립 WU 감사에 제출한다. 이 판정은 구현 합격, 05/06 판단, 설치·전달 또는 Windows 호환성 확인이 아니다.

실행 발생: 읽기 전용 파일·소스 및 버전 확인만 했다. 네트워크, 의존성 설치, 시뮬레이터 시작, Windows 접근, 제품 수정은 없었다. Inspector scratch 및 남은 실행 작업 없음. 기존 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 제품 AGENTS에 따라 Main 소유로 보존하며, 교체되거나 참조가 없어질 때 Main이 정리한다.
