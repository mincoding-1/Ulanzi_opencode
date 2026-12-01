# Step 3 — 41개 통합본, Which-Key 판별 시점 갱신

Target Work Unit: WU-001 · Lead Engineer. [승인 Plan 3](02_plan_attempt-003.md), [Plan 3 검토](02_plan_review_attempt-003.md), [승인 기록](_pipeline_state.json), [계약 3](03_validation_contract_WU-001_attempt-003.md). [Step 1](03_step_WU-001.md) DS-001–003 및 [Step 2](03_step_WU-001_attempt-002.md)의 아래 변경되지 않은 내용을 상속한다. [직전 설계 미수용](03_step_audit_WU-001_attempt-002.md)은 당시 Plan 조건에 적용되며 그대로 보존한다.

## DS-001 R8 사전 근거의 적용

OpenCode v2.4.3의 실제 VS Code 통합 터미널에서 사용자가 [키보드 `Ctrl+Alt+K`로 열림과 닫힘](02_user_key_trial.md) 및 [다른 명령 무실행](02_user_key_trial_followup.md)을 보고했다. 사용자가 당시 자동 선택 여부는 기억하지 못한다고 답했고 [Plan 3](02_plan_attempt-003.md)이 그 항목의 확인을 최종 V4로 옮긴다. **사전 무선택은 여전히 미확인**이다. v2.4.3의 단일 토글 디스패치 fixture는 키맵 근거만 보조하며 화면 선택·사용자 빌드의 실제 UI 구현을 입증하지 않는다. 동일 환경에 상충하는 근거가 드러나면 사전 근거를 다시 평가한다.

R8은 고정 UUID `whichKey`와 단일 `Ctrl+Alt+K` 전송 그대로다. 잠긴 소켓 및 토큰 경계, 추가 프레임·설정 변경·자동 반복 금지는 동일하다. 최종 동일 ZIP의 D200H 두 입력에서 닫힌→열린, 확인된 열린→닫힌 상태와 다른 명령 무선택·무실행을 모두 확인한다. 기본 강조 표시나 단순 패널 포커스가 다른 명령 선택인지 혼동하지 않는다. 첫 결과 불명 또는 다른 명령 효과가 발생하면 반복하지 않으며 R8 및 베타 수용을 보류한다. 사용자가 확인하지 못했으면 미확인으로 보고하고 동작·범위를 자의적으로 줄이지 않는다.
