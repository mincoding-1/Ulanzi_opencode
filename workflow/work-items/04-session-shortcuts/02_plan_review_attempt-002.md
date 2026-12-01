# Phase 02 독립 재검토 — 세션 바로가기 Plan 2

- Mode: `plan_review` · Work: `04-session-shortcuts`.
- 대상: [Plan 2](02_plan_attempt-002.md), SHA-256 `abe8bc7fb02b5a9c4999f4d72c6e4147c9d78c8cdbcf9e9c118cc3868614a72a`; 교체하지 않은 범위는 [Plan 1](02_plan.md), `3acc3b5b3ccbf4133ad676951e5c853981d482b018d1a0432da107341d71b157`.
- 기준: [승인 Conception 1](01_conception.md), `af734bb8cb46d113bf5fcc2e3fb1e43fef1bbe2cea60e7b3937f4fdccec8ff9b`, 승인된 제품 기준, 활성 Profile, Manual30/60. [첫 검토](02_plan_review.md)의 P1에 대해 06의 번호별 합격 근거가 달라져 재검토한다. [Work 상태](_pipeline_state.json)에 Plan 승인 및 Beta 선택은 아직 없다.

## R1–R10: 이전 P1의 관찰 공백 해소

이전 Plan에서 번호 위치와 빠른 슬롯 대상이 일치하면 잘못된 명령도 예상 탭에 도착해 통과할 수 있었다. Plan 2는 `Ctrl+숫자`와 대체 기본키 모두에 번호별 구별 근거를 요구한다. 빠른 슬롯 대상을 확인할 수 있을 때는 번호 위치의 기존 탭과 다른 대상이 되도록 시작 상태를 정하고, 상속된 조건에 따라 목표 탭이 이미 선택되어 있지 않은 상태에서 한 번만 입력한다. 기대 도착과 구별되는 빠른 슬롯 대상을 기록하므로, 맞는 위치에 실제로 도착했는지와 빠른 전환으로도 같은 결과가 나오는지를 구분할 수 있다. 기존 탭·세션의 개수와 VS Code 편집기 그룹/탭 불변도 함께 확인한다.

구별 상태를 만들 수 없는 경우에도 실제 대상 버전·모드에서 해당 조합이 빠른 전환이 아닌 `session.tab.select.*`로 해석된다는 근거와, 그 번호에 대한 실제 D200H → Studio → VS Code 통합 터미널의 시작/도착·부수 효과 관찰이 모두 필요하다. 문서의 기본 키 표, 등록 이름만으로 디스패치를 추정한 것, Linux 송신 프레임, 또는 Windows에서 이름 하나가 일치한 것만으로는 이 대체 근거를 충족하지 않는다. 탭이 없거나 번호별 구별 근거가 없으면 미검증이며 성공으로 합산하지 않는다. 05 전 근거 대조는 후보를 좁히는 설계 책임이고, Windows 소비 확인을 대신하지 않는다. 이것으로 P1의 **계획상** 공백은 닫혔다. 실제 바인딩, 선점 여부, 10개 탭의 존재나 번호별 동작이 검증됐다는 뜻은 아니다.

## 상속 범위와 권한

- 제품에 Git HEAD가 없어 [0.3.0 후보 파일 목록](../03-conversation-shortcuts/04_candidate_WU-001.sha256)(목록 SHA-256 `47422108085e65b4ab6bf7f045fa987bc3b5d41ddc721a6f1923ff00b3999934`)의 36개 파일 해시로 읽기 전용 소스 대조를 했다. 현재 매니페스트·`app.js`는 단일 서비스의 18개 액션과 키 요청을 연결한다. `scripts/observe-simulator.mjs`는 18개 합성 배치를 새 연결에서 다시 읽고 `run`별 송신 프레임을 확인한다. 핀된 SDK `550ab80c69285ecf259bd494a7fff767c14f0c0f`의 `UlanziDeckSimulator/server/clients.js`는 클라이언트의 `activeKeys` 맵을 받으므로 36개 합성 배치로 확대할 소스상 근거가 있다. D200H 물리 슬롯이나 Windows 동작의 근거는 아니다. 한 패키지·설치 폴더·복구 단위에 대한 한 WU와 04/05의 패키지·프레임 조건은 유효하다.
- R11–R18은 각각 Conception의 실제 OpenCode 효과로 판단한다. 특히 유휴 테스트 세션에서 탭 닫힘, 세션 목록에 남음, 닫힌 OpenCode 탭 다시 열기를 확인하는 조건은 유지된다. R19–R20은 기존 18개 ID·기본키·배치 유지와 자체 완결 ZIP, 출처 확인 및 0.3.0 단일 폴더 복구가 기준이다. [선행 통합 판단](../03-conversation-shortcuts/05_integration_report.md)의 0.3.0 서버 ZIP 해시 `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1`를 실제 파일과 대조했다. [선행 사용자 보고](../03-conversation-shortcuts/06_user_trial.md)는 후속 후보의 개별 회귀 결과나 Windows 바이트 동일성을 입증하지 않는다.
- 06 `RUN`은 비공개 ZIP·안내 전달과 사용자 직접 설치·시험·복구에 한정한 제안이다. Main/Validator의 원격 Windows 조작, 키맵·터미널 설정 변경, 다른 폴더 변경 또는 공개·Git 게시를 허용하지 않는다. 선점·오동작·결과 불명 시 같은 입력을 반복하지 않고, 승인된 의미나 설정을 바꿔야 진행할 수 있으면 사용자에게 돌려준다. 05/06의 최종 후보 관찰과 Main 판단은 여전히 필요하다.

## Disposition: `READY_FOR_USER_DECISION`

다음 책임은 Main/Lead Engineer가 Manual30 및 활성 Profile에 따라 이 정확한 Plan과 비공개 06 `RUN` 범위를 사용자 결정에 올리는 것이다. 본 검토는 Plan 승인, 구현 착수 권한, 기술 수용, 실기기 호환이나 전달 허가가 아니다. 빌드·테스트·설치·네트워크·런타임 실행 및 Windows 작업은 하지 않았다.

실행 인계: `.work/04-session-shortcuts/inspector/plan-02/`는 생성하지 않았고 남은 Inspector 프로세스나 정리 대상은 없다. Main 소유의 `.work/03-conversation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.3.0.zip`은 기준 대조 및 복구 참조 종료까지, Main이 인수한 공유 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`는 대체 환경과 사용·참조 종료를 확인할 때까지 보존한다.
