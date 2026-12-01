# Phase 04 WU Audit — WU-001 기본 OpenCode 단축키

- Mode: `wu_candidate_audit` · WU-001 첫 구현 감사. 대상: Lead Engineer의 후보 1. 제품 Git은 HEAD 없는 초기 작업 트리이며, `04_candidate_WU-001.sha256` (`44edb662b8b6c7ed793c199c330dbf7f3f260527f1508946789b129d7843b7ce`)과 `04_impl_WU-001.md` (`eaaa119ae3f07465f512c997829db4cfde16552aba07a99f852a565bda8454f2`)로 대상 소스·보조 파일·빌드를 식별했다. ZIP: 호스트 `.work/01-basic-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.1.0.zip`, SHA-256 `e789f70195ed70065b1fea8399c70b525c2be583c4f707c284eafc9b31a8b893`.
- 기준: 승인된 제품 기준 1판, Coding OpenCode Profile, Manuals 05/50/60, 승인 Conception 1 및 Plan 1(실제 해시가 `02_plan_review.md`와 일치), `READY_FOR_USER_DECISION` 후 `_pipeline_state.json`에 기록된 Plan 1/비공개 Beta RUN 사용자 승인. 적용 설계는 `03_step_audit_WU-001_attempt-002.md`의 `STEP_DESIGN_PASS`가 식별한 Step 2/계약 2와 Step 1/계약 1의 상속 부분(각 파일 해시 일치)이다. 직전 설계의 두 차단 사항은 취소 검증과 배치 상태 관찰에 관한 것으로, 아래에서 구현과 대조했다. 이번 판정은 설계 재심이 아니다.

## 독립 관찰 및 평가

**R1–R3 / DS-001·002 / V1 정상 및 오류.** `app.js:3–53`에서 알려진 `run` UUID만 고정 키에 매핑하고, OPEN인 최초 소켓과 한 개의 진행 토큰만 잡으며 다른 입력을 큐잉하지 않음을 확인했다. 전역 `hotkey` JSON은 핀된 SDK의 `send`/`hotkey` 필드와 일치한다. SDK의 등록·이벤트 응답은 그대로이며 `run` 응답의 `code:0`은 키 처리 성공이 아니다. 리더 콜백 성공 후 120ms 타이머를 시작하고 후속 전송 전에 토큰 및 동일 OPEN 소켓을 확인한다. SDK 오류/종료, 동기 예외, 콜백 오류와 기한 초과는 토큰·타이머를 지우고, 무효 토큰의 늦은 콜백은 무시한다. 자동 재연결·재시도·보정·선택이나 포커스 조작 경로가 없다. 후속 요청이 이미 나간 경우의 실제 키 소비는 알 수 없다.

제품 루트에서 후보 목록 20개를 `sha256sum -c`로 확인했고 ZIP 해시와 CRC를 독립 확인했다. 자체 경로에 푼 ZIP의 진입점·매니페스트·런타임 매니페스트/lock·SDK·애셋을 대상 소스와 바이트 대조했다. 추출본의 `ws` 버전은 lock과 같은 `8.23.1`이다. 실제 추출본을 `TEST_PLUGIN`으로 지정하고 제품 루트에서 `/home/ubuntu/.local/bin/node --test test/shortcuts.test.mjs`를 Node v24.21.0으로 실행해 **7/7 통과**했다. `test/shortcuts.test.mjs:26–55,71–118`과 `test/fault.cjs`를 대조했다. 무주입 실제 진입점의 루프백 수신에서 동작별 정확히 `Ctrl+X` 뒤 `L`/`M`/`A` 하나, 제외 입력 및 진행 중 추가 입력에서 추가 요청 없음이 확인됐다. 첫 전송의 오류 콜백·동기 예외·시간 초과 후의 늦은 콜백과, 리더 송신 직후의 SDK 오류 주입은 각 주입 및 의도된 취소 진단, 제한 시간에 추가 프레임 없음, 생존 및 별도 정상 `run`으로 구별했다. 실제 WebSocket 종료는 리더 뒤에 일으켜 종료 취소 진단·추가 키 부재와 비정상 종료 없음으로 구별했다. 단순 무응답이나 자식 크래시를 취소로 간주하지 않았다. 주입 결과는 Studio에서 동일 오류가 발생했다는 증거가 아니다.

**R4 / DS-001·003 / V2.** ZIP에는 단일 `com.ulanzi.opencode.ulanziPlugin` 루트와 JS 진입점, Windows/D200H/Keypad 선언, 구별되는 이름·아이콘·상태 리소스의 세 액션, 잠긴 WebSocket 의존성과 공식 SDK 출처/라이선스가 있고 개발 테스트나 관찰 도구는 배포물에 없다. 사용한 SDK JS 세 파일과 라이선스를 `common-node` 핀 `112bd13a7ff9d45bd68656f7e069fd61851d1812`와 대조했다. 빌드의 고정 의존성, 타임스탬프/정렬 및 ZIP 생성 절차를 확인하고 생산자가 독립 출력 경로에 만든 두 ZIP을 직접 `cmp`한 결과 동일했다. 설치를 재실행하거나 온라인에서 빌드하지 않았다. `docs/usage.md`에는 해시 대조, ZIP 추출/폴더 단위 설치, 세 버튼 배치, 기본 키맵과 수동 포커스 조건, 불명확할 때 중단 및 충돌 시 덮어쓰지 않기, 제거 방법이 있다. 실제 설치 폴더와 Studio 탐지는 이 감사에서 검증되지 않았다. 별도 선택 UI 화면 레퍼런스는 없으며 Studio 렌더링을 확인했다고 주장하지 않는다.

**상속 의무와 한계.** `scripts/observe-simulator.mjs:25–38,86–125`에서 고정 SDK의 기존 라우팅을 보존하며, 탐지된 액션을 `activeKeys`로 설정하고 새 클라이언트 `init.activeKeys`가 일치해야 그 상태에서 `run`을 생성하는 것을 확인했다. 고정 `run`으로 배치 증거를 우회하지 않는다. 같은 ZIP 해시의 기존 개발 스모크 JSON에도 키별 대응 `run` 응답과 정확한 두 요청이 있다. 이는 개발 보조 경로의 근거이며 이번에 재실행하지 않았고 Phase 05 Validator 관찰로 채택하지 않는다. 05 최종 통합 및 06 동일 빌드의 Windows 11/Studio 3.4.16/D200H 실기기 의무는 그대로다. Windows 설치/탐지, Node 20 실환경, 연속 키 전달·120ms 적합성, VS Code Remote 포커스와 가로채기, OpenCode의 실제 목록 열림은 이 감사의 확인 결과가 아니다. 네트워크 외부 접근, 의존성 설치, Windows 실행 또는 제품 소스 변경은 하지 않았다.

## 판정 및 다음 책임

P0/P1 차단 사항 없음. 후보 1의 Phase 04 요구에 대한 실제 패키지·소스·루프백 관찰이 일치한다.

**Disposition: `WU_TECHNICAL_PASS`**

다음 책임: Main(Lead Engineer)이 이 판정과 후보 식별값을 대조한 뒤 승인 Plan 및 계약 2의 V3에 따라 동일 ZIP에 대한 Phase 05 Validator 관찰을 요청한다. 이 판정은 Phase 05/06 결과, 호환성, 외부 전달이나 Git 작업의 결정이 아니다.

실행 자료: 자체 감사 경로 `.work/01-basic-shortcuts/inspector/wu-01/`의 `test.log`는 독립 재실행 원본으로 Main의 판정·후보 대조까지 보존한다. 추출본은 위 ZIP으로 재생성 가능하여 게시 뒤 자체 실행 경로에서만 정리 가능하다. 독립 검사 자식/루프백 fixture는 종료됐다. 생산자 빌드 `.work/01-basic-shortcuts/lead-engineer/build-01/`과 공유 SDK `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 변경하지 않았고 Main이 기존 보고서/제품 AGENTS의 보존·정리 조건에 따라 관리한다.
