# 05 통합 판단 — 후보 1

Lead Engineer / Main · 2026-11-29. [승인 Plan 1](02_plan.md), [기술 감사](04_impl_audit_WU-001.md), [V3 계약](03_validation_contract_WU-001_attempt-002.md), [최종 대상 Validator 관찰](05_validator_observation_sim-01.md) 및 [수신 자료](validator-evidence/sim-01/received.json).

**판단: 계획된 Linux 통합을 수용하고, 같은 패키지의 비공개 Windows 베타 검증으로 진행한다.** 최종 ZIP `Ulanzi_opencode-0.1.0.zip`의 SHA-256은 `e789f70195ed70065b1fea8399c70b525c2be583c4f707c284eafc9b31a8b893`이다. 후보 파일 20개의 해시와 ZIP이 04 감사와 일치한다. Validator가 고정 SDK `550ab80…`의 격리 루프백에서 검증된 시뮬레이터 배치의 세 `run` 응답에 대해 `Ctrl+X` 다음 `L`/`M`/`A`가 각각 정확히 한 번 수신됐다고 기록했다. 04 감사에서 설치 ZIP의 내용·런타임과 취소 경계도 관찰됐다. 별도 수정은 없었다. 이 조합은 R1–R4에 대한 승인 Plan의 **통합** 범위를 충족한다.

보고서의 `init.activeKeys` 원문은 전체 저장되지 않았으나 일치 조건을 검사한 소스는 최종 후보에 고정되어 있고, 실제 배치별 응답과 수신 키 6개가 남아 있다. `run code:0`은 SDK 응답이며 실제 키 소비가 아니다. Windows 설치 위치/탐지와 D200H 버튼의 실제 목록 열림은 V4에서 확인해야 한다. 통합 중 사용자 PC 조작, 외부 공개나 게시 효과는 없었다.
