# 05 통합 판단 — 0.3.0 후보 1

2026-11-30 · Lead Engineer/Main. [승인 Plan 2](02_plan_attempt-002.md), [04 기술 판정](04_impl_audit_WU-001.md), [Validator 최종 관찰](05_validator_observation_sim-01.md), [수신 JSON](validator-evidence/sim-01/received.json).

**Linux 통합 수용, 동일 ZIP의 비공개 Windows 베타로 진행.** 지정 ZIP의 SHA-256은 `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1`로 후보·04·05가 일치한다. 0.2.0의 서비스 및 기존 액션 ID 8개는 그대로다. V3에서 새 연결로 재조회한 18개 배치별 `run` 18개와 키 프레임 24개를 Step과 대조했다. 일반 탭 두 조합은 각 한 프레임, 복사와 타임라인 키는 각 두 프레임이며 예상 외 키 요청은 관찰 구간에 없었다. 04에서 확인한 V1/V2의 패키지·런타임 및 전송 경계와 함께 계획된 R1–R12의 Linux 통합 범위를 충족한다.

SDK의 합성 슬롯·수신 관찰은 Windows에서의 기존 키 보존, 실제 키 소비, 탭 방향, 모델 순환 또는 클립보드 귀착을 보장하지 않는다. 이 효과는 V4에서 사용자 직접 실기기 관찰로 남긴다. 지정 fixture와 프로세스가 종료됐고 입력/ZIP/SDK에 변경 없음. 사용자 PC 작업·네트워크 공개·Git 게시는 이 단계에서 하지 않았다.
