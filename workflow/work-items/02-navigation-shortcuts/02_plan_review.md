# Phase 02 독립 Plan Review — 02-navigation-shortcuts

**Disposition: `REVISION_REQUIRED`**  
모드: `plan_review`. 대상: [Plan 1 후보](02_plan.md), SHA-256 `21b4d9546609fe2a0c60eaf172819a623e10b0847865ed7dc35e2cb128023473`. 승인 기준: [Conception 1](01_conception.md), SHA-256 `509453440e35c4865eb7f4f4d8d0024f3cd7cde45b421a12805ad31ec4061b90`, 제품 기준 1판, Coding OpenCode Profile 및 Manual30/60. 이 판정은 Plan 준비도에 한하며 제품 결함 확정, 실기기 호환성 판정, 사용자 승인 또는 효과 권한이 아니다.

## 독립 확인과 적용 한계

- 제품 Git에는 HEAD가 없다. 대신 [0.1.0 후보 목록](../01-basic-shortcuts/04_candidate_WU-001.sha256)의 20개 항목과 현재 파일이 모두 일치했다. 실제 0.1.0 ZIP의 SHA-256 `e789f70195ed70065b1fea8399c70b525c2be583c4f707c284eafc9b31a8b893`은 [전달 기록](../01-basic-shortcuts/06_delivery.md)과 일치하며, ZIP 내부 매니페스트도 현재 매니페스트와 해시가 같다. 매니페스트는 단일 서비스 UUID와 D200H Keypad 세 액션을 선언하고, `app.js:3–8,42–53`은 그 액션의 `Ctrl+X` → `L/M/A` 전송을 처리한다. [이전 사용자 관찰](../01-basic-shortcuts/06_user_trial.md) 및 [베타 판단](../01-basic-shortcuts/06_beta_report.md)은 해당 ZIP의 세 목록 열림과 자동 선택 없음에 대한 근거다. 새 단축키나 기존 배치의 업그레이드 보존 근거는 아니다.
- R6/R7 및 WU 경계: 하나의 설치 후보에서 서비스·세 액션 ID와 설치 폴더를 보존하고, 기존 배치와 세 목록 동작을 Windows 교체 전후에 확인하며, 0.1.0 복구 파일과 안내를 제공하도록 한 것은 승인 의도에 맞는다. `docs/usage.md:5–9`는 신규 설치 시 동일 폴더가 있으면 중단하도록 하는 이전 안내다. Plan의 업그레이드 안내 작업은 실재하는 차이를 다루며, 이전 안내 또는 빈 슬롯 재배치만으로 보존 확인을 대체할 수 없다.
- Linux/05: 제품의 기존 npm lock, Node `v24.21.0`·npm `11.19.0`, SDK HEAD `550ab80c69285ecf259bd494a7fff767c14f0c0f`를 확인했다. `scripts/observe-simulator.mjs:86–125`는 현재 세 배치를 재조회해 `run` 및 `hotkey`를 실제 소켓에서 확인한다. SDK `server/clients.js`는 `activeKeys` 객체 및 키별 매칭을 사용한다. 따라서 새 ZIP의 8개 고유 인스턴스와 요청 값·순서·수량을 비교하는 계획은 구현 가능한 연장이다. [이전 Linux 관찰](../01-basic-shortcuts/05_validator_observation_sim-01.md)은 세 요청 경로의 참고 근거이며 Windows 키 전달, 배치 이관, TUI 결과를 증명하지 않는다.
- Windows/06 및 권한: 최종 동일 ZIP의 사용자 측 해시와 사용자가 직접 본 결과를 연결하고, Validator의 Windows 관찰을 간접으로 한정한 것은 이 사용 환경에 맞는다. 이전 Work의 비공개 전달 승인은 이번에 승계되지 않는다. Plan 1의 RUN은 제안이며, 사용자 승인 전 전달·시험 권한이 없다. 승인 후에도 비공개 파일과 사용자 직접 적용 범위에 한정하고, 설정 변경·공개·원격 조작이나 불명확한 결과의 반복은 허용하지 않는다. R1/R4/R5의 결과 및 테스트 전제는 승인 범위에 연결되어 있다. 다만 아래 두 검증 공백은 닫혀야 한다.

## 차단 발견

1. **P1 — 키 전달의 핵심 가정을 언제 어디서 판별할지 정하지 않았다.** [Plan 1:12–14,20–22](02_plan.md)는 변경 없는 키 전달을 첫 질문으로 두고 매크로를 쓸 수 있다고만 한다. 실제로 지정한 개발/05 관찰은 소켓 요청에서 끝나고, 최초 지정 Windows 관찰은 전체 후보를 기존 설치에 교체한 뒤다. [Conception:9,13–21,27](01_conception.md)의 기본 설정·실제 터미널 요구와 Manual30의 ‘earliest feasible production-relevant integrated slice’에 비추어, Studio가 보낸 키를 VS Code가 소비하거나 TUI가 다르게 해석할 때 전체 교체 이전에 무엇을 판별할지, 그때 판별할 수 없다면 어느 시점이 첫 적법한 통합 확인인지 명확하지 않다. 이전 Ctrl+X 목록 동작은 신규 키의 근거가 아니고, Linux `hotkey` 프레임도 그 공백을 닫지 않는다. Main은 위험 키에 대해 가장 이른 **실행 가능한** 확인 대상·책임·권한과 중단/반환 조건을 Plan에 정해야 한다. 실제 경로 접근이 베타에만 가능하다면 그 제약, 앞선 진단이 입증하지 못하는 부분, 승인 범위 내 첫 Windows 확인을 명시하면 된다. 새 권한, 원격 키 전송, 설정 변경 또는 별도 WU를 요구하는 발견이 아니다. 권한 내에서 키 충돌을 해소할 수 없으면 R1–R5 중 해당 요구를 충족했다고 판단하지 않고 Main이 선택을 사용자에게 반환해야 한다.
2. **P1 — R2와 R3을 구별하는 Windows 관찰 기준이 부족하다.** [Plan 1:22](02_plan.md)는 두 OpenCode 세션 탭을 전제로 한다. 탭 이동이 순환하면 정확히 두 탭에서 이전·다음 모두 같은 탭에 도착한다. 이 경우 Windows에서 두 액션이 같은 방향으로 소비돼도 현재 관찰로는 둘 다 통과할 수 있다. VS Code 에디터 탭이 그대로이고 Linux 소켓 값이 다르다는 사실만으로는 이 반례를 배제하지 못한다. [Conception R2/R3](01_conception.md#사용자-동작과-성공-기준)에 따라 각 버튼을 한 번 눌렀을 때의 이전·다음 결과가 서로 구별되는 실제 시작 및 기대 도착 상태를 필수 관찰로 지정할 것. 예를 들어 세 탭의 가운데에서 각 버튼을 별도로 관찰하는 방식이면 된다. 특정 키 표기나 향후 테스트 코드를 이 단계에서 고정할 필요는 없다.

## 다음 책임과 보존

Lead Engineer/Main이 위 두 검증 조건을 반영한 후속 Plan 후보를 작성하고 이 판정을 보존해 새 독립 검토를 요청한다. Conception 재승인이나 즉시 Windows 시험을 요구하지 않는다. 준비도 판정 후에도 Plan 및 Beta RUN 범위에 대한 사용자 결정은 별도다.

이번 검토에서 테스트 프로세스·빌드·설치·네트워크·Windows 실행·전달·Git 게시·소스 변경은 `NOT_ATTEMPTED`. 실행 전용 자료나 잔류 프로세스를 만들지 않았다. 기존 Work 증거는 그대로 유지한다. 기존 ZIP(`.work/01-basic-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.1.0.zip`)은 Main이 이번 복구 기준으로 유지하며, 사용자의 사본 확보 및 대체/보존 결정과 이번 참조 종료 전에는 정리하지 않는다. 공유 SDK는 Main이 대체 또는 참조 종료 확인까지 유지한다.
