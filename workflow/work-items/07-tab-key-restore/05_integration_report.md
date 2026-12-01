# 05 통합 판단 — 0.6.1

Lead Engineer · [Plan 2](02_plan_attempt-002.md) · [04 수용](04_impl_audit_WU-001_attempt-002.md) · [독립 최종 관찰](05_validator_observation_sim-01.md) · [수신 기록](validator-evidence/sim-01/received.json).

**Linux 통합 수용; 승인된 비공개 Windows 베타로 진행한다.** 같은 0.6.1 ZIP의 SHA-256 `e14348226792aaae0a42522333bda54841d165c623232487fa9a5d5f20a305b9`를 대조했다. 0.6.0과 50개 UUID/순서가 일치한다. 재연결한 SDK에서 재조회한 50개 슬롯의 입력별 `run` 50개 및 `hotkey` 64개가 기대와 일치했다. 일반 이전·다음은 각각 `Ctrl+Shift+Tab`/`Ctrl+Tab` 단일 프레임이고 지정 관찰 구간에 추가 송신은 없었다.

Windows 키 소비, 실제 B→A/B→C, 편집기 선택·탭 수 및 물리 배치는 미관찰이다. 06에서는 두 키를 먼저 구별하고 실패·불명 시 중단한다. 별도 정확한 사용자 대상 Validator 사실 보고 이후 Main이 판단한다.
