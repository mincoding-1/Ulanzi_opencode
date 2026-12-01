# Phase 02 독립 Plan Review — 02-navigation-shortcuts, Plan 3 변경 후보

**Disposition: `READY_FOR_USER_DECISION`**

## 대상과 범위

`plan_review` 대상은 [Plan 3 변경 후보](02_plan_attempt-003.md) (SHA-256 `4ebefdea62ecace246e0afbfdcff2306e12b3378917ad67253b0573198852f1e`)와 그 변경이 미치지 않는 [승인 Plan 2](02_plan_attempt-002.md) 및 [Plan 1](02_plan.md)의 상속 부분이다. [승인 Conception 1](01_conception.md), 제품 기준 1판, Coding OpenCode Profile 및 Manual30/60을 적용했다. Conception과 Plan 1/2의 실측 해시는 [직전 확정 검토](02_plan_review_attempt-002.md)의 식별값과 일치하며, Plan 2는 [승인 기록](_pipeline_state.json)의 해시와도 일치한다. 직전 검토는 `READY_FOR_USER_DECISION`이었다. 이번 새 검토의 계기는 사용자가 반복 Windows 해시 확인을 “병목이니까 생략하자”고 요청했고, 후보가 그에 따라 06 V4의 대상 확인 근거를 실질적으로 바꾼 점이다. 앞선 검토의 수정 사항이나 기존 결과를 다시 판정하는 것이 아니다.

## 근거와 준비도

- **R7 / 06 대상 식별.** Conception은 동일성을 확인할 수 있는 비공개 패키지와 설치·사용·복구 안내를 요구하며, Windows에서의 해시 계산은 Plan 1의 기존 관찰 방법이다. [06 인계](06_delivery.md)가 지정한 서버 ZIP을 읽기 전용으로 해시한 결과 `1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b`로 [05 Validator 관찰](05_validator_observation_sim-01.md) 및 인계 기록과 일치한다. 후보는 이 정확한 서버 파일의 해시와, 사용자가 그 안내 경로에서 받은 ZIP으로 설치했다는 명시적 보고를 실기기 결과와 연결한다. 버전명만 일치하는 보고나 출처 혼동이 해결되지 않은 보고는 동일 후보의 근거가 될 수 없다. 이 방법은 지정 파일을 사용했다는 출처를 확인하지만, 다운로드 이후의 파일 바꿔치기·변형 등을 Windows 바이트 비교로 배제하지는 못한다. 후보가 그 한계를 명시하고 Windows 독립 바이트 일치를 주장하지 않으므로, 변경된 근거의 범위가 구분된 상태로 사용자 결정을 받을 수 있다. 현재 수령·설치 및 실기기 결과는 아직 없다.
- **V1–V3 기존 근거의 적용.** [04 후보 목록](04_candidate_WU-001_attempt-002.sha256)의 26개 파일을 재대조해 모두 일치했다. 동일 ZIP 및 후보 파일을 대상으로 한 [04 기술 판정](04_impl_audit_WU-001_attempt-002.md)과 이 ZIP의 Linux 실제 소켓 관찰([수신 JSON](validator-evidence/sim-01/received.json), [05 판단](05_integration_report.md))은 그대로 적용된다. 후보는 소스·빌드·Linux 검증 대상이나 의무를 바꾸지 않는다. 위 근거는 Windows의 입력 전달, 실제 OpenCode 효과 또는 기존 키 배치 보존으로 승격할 수 없다.
- **R1–R6 및 V4 나머지 의무.** [기존 V4](03_validation_contract.md)와 [Plan 2](02_plan_attempt-002.md)의 실기기 검증은 유지된다. 0.1.0 복구 준비·기존 세 키의 무재배치 보존과 목록만 열림, 빈 키로 시작하는 다섯 동작의 확인, B→A/B→C 및 VS Code 에디터 탭 불변의 구분, 무반응·오동작·결과 불명에서 중단하고 반복하지 않는 조건이 모두 남는다. 비공개 전달 및 사용자 직접 설치·검증·복구 범위도 불변이다. Main/Validator의 원격 Windows 조작, 설정 변경, 공개 배포, Git 게시 등 새 효과는 포함하지 않는다.
- **적용 시 지침 정합성.** 기존 06 인계뿐 아니라 [사용 안내 5·15행](../../../docs/usage.md#020-업그레이드와-010-복구)도 여전히 Windows 해시를 요구한다. 이는 승인된 기존 지침이며, 후보가 예고한 승인 후 적용 지침에서 이번 0.2.0 비공개 베타에는 그 해시 단계 대신 지정 다운로드 출처를 확인한다고 명확히 연결해야 한다. 설치·중단·복구의 나머지 안내는 그대로 적용한다. 기존 문서·관찰·판정을 소급 변경할 이유는 없다.

## 다음 책임 및 보존

준비도 차단 발견 없음. Main/Lead Engineer가 Profile 및 Manual30에 따라 이 정확한 변경 후보를 사용자 결정에 올린다. 승인 전에는 대체 절차를 적용하지 않는다. 이후 같은 ZIP과 사용자 출처·실기기 결과를 바탕으로 Main이 범위를 정한 06 Validator 관찰과 별도 Main 판단이 필요하다. 이 판정은 Plan 승인, Phase 06 수용, Windows 호환 또는 완료 판정이 아니다.

이번 검토는 읽기 및 체크섬 대조만 했다. 런타임·설치·네트워크·Windows 작업은 하지 않았고, 새 scratch나 잔류 프로세스는 없다. Main은 [06의 0.2.0 서버 ZIP](06_delivery.md)을 최종 관찰·인계와 참조 종료까지, [0.1.0 복구 ZIP](../01-basic-shortcuts/06_delivery.md)을 사용자 복구 사본 확보·대체/보존 결정 및 참조 종료까지 유지한다. 기존 Work 증거는 그대로 보존한다.
