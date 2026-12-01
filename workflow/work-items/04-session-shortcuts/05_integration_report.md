# 05 통합 판단 — 0.4.0 후보 1

2026-11-30 · Lead Engineer/Main. [승인 Plan 3](02_plan_attempt-003.md), [04 기술 판단](04_impl_audit_WU-001.md), [05 관찰](05_validator_observation_sim-01.md) 및 [수신 JSON](validator-evidence/sim-01/received.json).

**Linux 통합을 수용하고 동일 0.4.0 ZIP의 비공개 Windows 베타로 진행한다.** SHA-256 `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b`는 감사·관찰의 동일 대상이다. 파일 53개와 두 ZIP 비교가 완료됐다. V0의 버전 고정 TUI 근거 및 04 V1/V2와 함께, 05 V3의 재조회된 35개 슬롯에 대해 35개 응답과 45개 키 프레임을 직접 대조했다. 기존 18개 ID와 키 배열은 0.3.0 증거와 순서까지 일치했고, 신규 17개는 승인 Step의 값·순서·개수와 일치했다. 관찰 구간에 추가 패킷이 없었다. R13은 사용자 승인으로 제외되었으며 호환 확인이 아니다.

시뮬레이터 결과는 실제 슬롯 수, VS Code의 선점 여부, Windows의 OpenCode 명령 소비·배치 유지 및 탭 닫기 시 세션 보존을 입증하지 않는다. 이는 06에서 사용자만 시험한다. 격리 자식 프로세스와 지정 fixture의 정리를 대조했고, 외부 공개·Windows 실행·설정 변경은 없었다.
