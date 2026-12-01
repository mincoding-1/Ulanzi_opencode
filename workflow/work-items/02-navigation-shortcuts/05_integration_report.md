# 05 통합 판단 — 0.2.0 후보 2

2026-11-29 · Main/Lead Engineer. [승인 Plan 2](02_plan_attempt-002.md), [후속 WU 기술 판정](04_impl_audit_WU-001_attempt-002.md), [최종 관찰](05_validator_observation_sim-01.md), [수신 JSON](validator-evidence/sim-01/received.json).

**Linux 통합을 수용하고, 동일 ZIP의 비공개 Windows 베타로 진행한다.** 최종 ZIP의 실측 SHA-256 `1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b` 및 현재 후보 파일 26개가 감사 대상과 일치한다. Validator가 두 ZIP에서 동일한 서비스/기존 액션 ID를 대조하고, SDK `550ab80…`의 새 연결이 재조회한 8개 배치에서 8개 `run`과 12개 `hotkey`의 값·순서·수량을 관찰했다. Main이 원시 자료를 DS-001과 대조해 기존 요청과 새 다섯 매핑을 확인했다. 추가 프레임이 없었다는 사실은 해당 관찰 구간에 한정된다. V1/V2의 최종 후보 독립 감사와 함께 R1–R7의 계획된 통합 범위(V3)를 충족한다.

Linux 소켓은 Windows 키 전달, VS Code 충돌 여부, 실제 OpenCode 결과, 기존 프로필 배치 보존을 입증하지 않는다. 이 사항은 승인된 06 실기기 의무로 남는다. 05에서 외부 게시·사용자 PC 설치/키 입력은 하지 않았고 제품 바이트도 수정하지 않았다. 시뮬레이터와 자식이 종료되어 지정 fixture만 제거됨을 확인했다.
