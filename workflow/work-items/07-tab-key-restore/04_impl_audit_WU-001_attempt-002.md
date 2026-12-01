# Phase 04 독립 WU Audit — WU-001 일반 탭 키 복원 (후속)

**Mode:** `wu_candidate_audit` · **Disposition:** `WU_TECHNICAL_PASS`

## 대상과 기준

[직전 `WU_TECHNICAL_NON_ACCEPTANCE`](04_impl_audit_WU-001.md)는 그대로 보존한다. 재감사 사유는 첫 실기기 시험의 성공·중단 조건을 바꾼 사용 안내의 실질적 수정이다. 이번 대상은 [후속 구현 보고](04_impl_WU-001_attempt-002.md) SHA-256 `d2333efc80a415e3687dff1cf1507d931e483a670938471605e75550c0e44401`, 제품 HEAD `e5ee845b856ebbde45f2392b6663a43789f69a58` 위의 [후속 후보 목록](04_candidate_WU-001_attempt-002.sha256) SHA-256 `1c43a103ad3a2f973d7aca41bebdbf74398bcfe96bcfcbe2cc38ce504e76a8a7` 및 호스트 `.work/07-tab-key-restore/lead-engineer/build-01/first/Ulanzi_opencode-0.6.1.zip` SHA-256 `e14348226792aaae0a42522333bda54841d165c623232487fa9a5d5f20a305b9`이다. 후보 67개 전부 실측 일치하며 [직전 목록](04_candidate_WU-001.sha256)과의 차이는 `docs/usage.md` 해시 한 줄뿐이다.

승인된 제품 기준과 Coding OpenCode Profile, Manuals 50/60을 적용했다. [Conception](01_conception.md)·[승인 Plan 2](02_plan_attempt-002.md)는 [승인 기록](_pipeline_state.json), 상속 [Plan 1](02_plan.md)·[Step 1](03_step_WU-001.md)·[검증 계약](03_validation_contract.md)은 [Step 설계 수용](03_step_audit_WU-001.md)의 식별값과 일치한다. Plan 2의 06 조건이 Plan 1의 해당 절차를 대체한다.

## 독립 평가

- **P1 종결 — V2 사용 안내 / DS-003 / V4의 시험 절차.** 실제 [0.6.1 안내](../../../docs/usage.md#061-통합-zip-일반-탭-키-복원) 107–115행을 대조했다. 배치와 백업을 먼저 기록·확보하고 Studio를 완전히 종료해 한 폴더만 교체한다. 다른 표본 전에 같은 VS Code 그룹의 구별되는 편집기 탭과 활성 선택, OpenCode A–B–C와 탭 수, 통합 터미널 포커스를 준비한다. 111–112행은 B→A와 편집기 선택·탭 수 불변을 모두 충족할 때만 동일 시작 상태에서 B→C를 한 번 시험하게 한다. 113행은 양방향에서 목적지와 두 불변 조건을 모두 충족해야만 다음 표본으로 넘어가게 한다. 직전 반례인 두 번째 입력의 명백한 C 아닌 A 도착은 이제 ‘다른 탭으로 이동’으로 즉시 중단되고, 성공 조건도 충족하지 않는다. 무반응, 선점, 두 불변 조건 위반, 판별 불가도 어느 방향이든 즉시 중단한다. 재입력·설정 조작·대체 시험이 아니라 실제 결과와 미시험 항목을 반환하며, 필요 시 사용자가 백업한 0.6.0 폴더 하나만 같은 위치로 복구한다. README의 안내 링크도 유지된다. 이는 절차의 수용이며 실기기 결과가 아니다.
- **V1 — 기존 독립 루프백 9/9 적용.** 직전 감사가 지정 제품 cwd에서 `/home/ubuntu/.local/bin/node` v24.21.0 및 `TEST_PLUGIN`으로 바로 이 ZIP의 자체 추출물을 시험했다. `.work/07-tab-key-restore/inspector/wu-01/v1.tap`의 실측 SHA-256 `c6c396da2fe37fea7316eb2c8725394396f16941b2ba70f5e3e2b4ae89d90dee`가 직전 결정과 일치하며, 원문은 9 통과·실패/취소/건너뜀 0이다. 현재 테스트는 ZIP의 매니페스트 진입점과 번들 `ws`를 사용하고, 독립 기대 목록에 대해 50개 입력별 값·순서·수량을 검사한다. 이전 관찰은 미지/제외 입력, 겹침, 오류·예외·타임아웃·실제 소켓 닫힘·지연 콜백 이후 회복 및 시험 구간 내 추가 송신 부재를 포함한다. ZIP 바이트와 테스트·기대 목록·장애 주입 파일 해시가 모두 직전 대상과 같아 지지 범위가 유지된다. Windows에서 키를 어느 쪽이 소비하는지는 이 결과로 판단하지 않는다.
- **V2 — 기존 패키지 대조 적용.** 현재 `app.js`의 기준 커밋 대비 차이는 `previousTab`의 `Ctrl+Shift+Tab`, `nextTab`의 `Ctrl+Tab` 두 단일 프레임 값뿐이다. 현재 빌드 스크립트의 복사 대상과 ZIP 멤버 목록에 `docs/usage.md`가 없다. 두 격리 빌드의 ZIP 해시가 각각 위 후보 ZIP과 같고, 0.6.0 기준 ZIP의 실측 해시도 직전 판정의 `019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e`와 같다. 따라서 직전 CRC·바이트 비교 및 50개 전체 액션 선언/ID·순서·리소스·설치 루트/서비스·SDK 보존, 나머지 48개 매핑과 전송/취소/무재시도 보존, 네 버전 값 0.6.1 및 `ws` 8.23.1 보존 관찰이 적용된다. npm 생성 lock의 루트 버전 메타데이터 한 값이 따라 바뀐 점은 직전 판정대로 유지되며 의존성 변경이 아니다. 수정된 문서 자체는 위에서 별도로 평가했다.

## 다음 책임과 한계

Phase 04 차단 발견은 없다. **Main(Lead Engineer)**이 이 결정과 정확한 후보를 대조한 뒤 승인 Plan 및 Profile에 따라 동일 ZIP의 05/V3 최종 대상 관찰을 별도 Validator에게 의뢰하고 그 결과를 판단한다. 고정 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`는 적용 기준으로만 참조했다. V3의 50 슬롯/50 run/64 hotkey 관찰, V4의 Windows 11/Studio 3.4.16/D200H/VS Code 실기기 입력 소비 및 V5 인계를 이 결정이 대신하지 않는다. 0.6.0 Windows 베타도 여전히 미확인이다. 이 결정은 05/06 수용, 전달, 설정 변경 또는 새 Effect 권한이 아니다.

## 실행과 자원

읽기·해시·목록/소스 대조만 수행했다. 이번에는 Node·테스트·시뮬레이터 실행, 빌드, 설치, 네트워크, Windows 시험, 설정/소스/상태/Git 변경을 시도하지 않았다. `inspector/wu-02/` 실행 자료나 잔류 프로세스는 없다. Main은 위 0.6.1 첫 ZIP과 `.work/06-pane-prompt-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.6.0.zip`을 최종 검증·전달 및 복구 필요가 끝날 때까지 보존한다. `inspector/wu-01/v1.tap`과 `lead-engineer/build-01/`의 근거 로그는 필요한 증거를 보존하고 후속 참조가 끝날 때 Main이 정리한다. 중복 빌드·추출물도 사용 및 참조 종료 확인 후 Main만 정리한다. 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 Main이 05 등 의존 관찰 종료 또는 검증된 대체 인계까지 유지한다.
