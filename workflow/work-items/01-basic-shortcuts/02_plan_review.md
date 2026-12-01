# Phase 02 Plan Review — D200H 기본 OpenCode 단축키

- Mode: `plan_review` · 첫 심사
- Subject: `02_plan.md` Plan 1 후보 (`sha256:e2875e5b1e7bdc4f023c8a6ce99eddfe878605fb3beac03fd8889c61be34e4bd`).
- Basis: `01_conception.md` 승인된 Conception 1 (`sha256:1bea0000418ca1f61d811ce1cbdfe5bad21de23af465c7be2fb5775256071084`), 제품 기준 1판의 Ontology → Constitution → Architecture Guide, 제품 `AGENTS.md`과 로드맵, Coding OpenCode Profile 및 Manuals 30/55/60. 제품 저장소는 아직 HEAD가 없는 초기 작업 트리이며, 열람 시 플러그인 구현·패키지·테스트가 없었다. SDK는 `550ab80c69285ecf259bd494a7fff767c14f0c0f`와 그 `common-node` 핀 `112bd13a7ff9d45bd68656f7e069fd61851d1812`의 소스를 읽었다.

## 요구사항과 관찰 근거

- **R1–R3, 정해진 목록을 한 번 열고 자동 선택하지 않음:** Conception 1의 세 액션과 수동 포커스 조건을 유지한다. Plan 1의 WU-001은 배치 → 버튼 이벤트 → 해당 키 요청 → 포커스된 OpenCode 목록이라는 흐름을 단일 패키지에서 만든다. SDK 루트 `README.md:439–455,523–531`은 D200H와 Keypad 이벤트, Windows 단일 `hotkey` 예시를 제공한다. `common-node/libs/ulanziApi.js:270–278`은 `HOTKEY` 메시지의 `keylist` 필드로 요청을 보낸다. 이 근거는 설계 출발점이지 `Ctrl+X`와 후속 키의 연속 전달, VS Code의 가로채기 여부, 실제 목록 열림의 증거가 아니다. 첫 액션으로 이른 통합 확인을 하고 정확한 전달 방법을 Step에서 정하는 구성이 적절하다. `Ctrl+P` 변경, 자동 포커스·선택·반복, OpenCode API 및 인증은 포함되지 않는다.
- **R4, 설치·배치와 사용 안내:** 하나의 식별 가능한 빌드에 세 액션과 자원을 묶고, 동일 패키지 출처로 05 통합과 06 실기기를 연결한다. 설치·사용·포커스·제거 안내까지 산출물에 포함한다. 매니페스트·실행·복구 단위가 같아 하나의 WU가 적절하며, Linux와 Windows 관찰을 구분하는 것만으로 WU를 나눌 필요는 없다. 단일 사용자 매크로는 이 패키지·배치 결과를 제공하지 않는다.
- **04/05, 실제 후보의 이벤트와 요청:** 04의 매니페스트·자원·입력 매핑·부수 입력 확인과 05의 최종 패키지 직결 관찰은 역할이 다르다. 핀된 `UlanziDeckSimulator/server/menu.js:19–40`과 `server/clients.js:64–101`에서 패키지 탐색, 배치 및 시뮬레이터 버튼 이벤트 경로를 확인했다. 그러나 `server/clients.js:145–261`에 `hotkey` 처리·응답·표시 분기가 없고, 시뮬레이터 README의 지원 이벤트에도 없다. 따라서 Plan 1 §관찰과 완료의 05 ‘메시지 경계’는 최종 후보가 보낸 실제 요청을 연결에서 관찰하는 의무로 읽힌다. 단순 UI 출력, 버튼 이벤트 발생, SDK 함수 호출만으로는 그 의무를 충족하지 않는다. 그 경계의 관찰 수단은 아직 마련되지 않았으며 구체화는 Step과 Main의 05 요청에 남는다. 제품 AGENTS가 기록한 초기 HTTP·WebSocket 확인도 후보 패키지나 키 요청 증거가 아니다.
- **06, 동일 패키지로 실제 Windows 결과 검증:** Windows 11, Studio 3.4.16, D200H 및 VS Code Remote 통합 터미널의 OpenCode가 지정돼 있다. 사용자가 직접 설치·배치하고 안전한 테스트 세션에서 세 물리 키 각각을 한 번 눌러 해당 목록만 열리는 결과를 남긴다. Validator는 Main이 제공한 정확한 빌드·환경·사용자 관찰 자료의 사실과 원격으로 직접 보지 못한 한계를 기록하고, Main이 요구 충족 여부를 판단한다. 빌드 동일성 또는 실기기 결과를 확인할 수 없으면 의무가 열린 상태로 남는다. 05 통과, 정적 소스 또는 시뮬레이터가 이를 대신할 수 없다.
- **권한과 복구:** 비공개 로컬 파일 전달 및 사용자 직접 설치·제거만 Beta `RUN`으로 제안한다. 외부 공개, Git 게시, 원격 설치·키 입력 및 사용자 환경 변경은 별도 승인 없이 하지 않는다. 포커스 오류나 불명확한 결과가 있으면 반복 입력 대신 중단·확인, 배치 해제 또는 제거가 가능하다. 승인 권한과 05/06 기술·진행 판단 권한도 각각 사용자와 Main에게 남는다.

## 판정과 다음 책임

P0/P1 준비도 차단 사항 없음. 메시지 경계의 관찰 구현과 실제 Windows 동작은 아직 관찰하지 않았으며, 이 리뷰는 Plan 승인, 구현 합격, 설치·전달 또는 호환성 확인이 아니다. 시뮬레이터나 Windows를 실행하지 않았고 별도 Inspector 실행 자료를 생성하지 않았다.

**Disposition: `READY_FOR_USER_DECISION`**

다음 책임: Main(Lead Engineer)은 이 Plan 1 후보와 Beta `RUN`의 제한된 전달·사용자 실행 조건을 사용자 승인에 제출한다. 사용자의 Plan 승인 전에는 Phase 03 진행을 승인된 것으로 간주하지 않는다.
