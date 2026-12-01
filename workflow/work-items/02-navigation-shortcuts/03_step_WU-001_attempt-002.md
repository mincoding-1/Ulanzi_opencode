# Step 2 — 탐색 버튼 0.2.0

Target Work Unit: WU-001 · Lead Engineer. [Step 1](03_step_WU-001.md)의 DS-001–003 및 [승인 Plan 2](02_plan_attempt-002.md)를 유지한다. [첫 심사 P1 두 건](03_step_audit_WU-001.md#차단-발견-및-닫힘-조건)에 대한 검증 계약 보완은 [계약 2](03_validation_contract_WU-001_attempt-002.md)가 우선한다. 제품 동작, 업그레이드·복구, 실제 Windows 시험 및 권한은 변경하지 않는다.

- **DS-002 보완:** 루프백 fixture의 오류 주입은 `Ctrl+X`뿐 아니라 선택한 단일 키와 연속 요청 마지막 키도 식별한다. 큐잉·자동 보정이 없고, 현재 요청 실패나 기한 초과가 정상 새 입력을 막지 않는지를 직접 관찰한다. 이미 송신된 키의 소비 여부는 여전히 알 수 없고, 실제 사용 중 재시도하지 않는다.
- **DS-003 보완:** 같은 후보 ZIP을 풀어 Studio manifest `Version`, 런타임 `package.json` `version`, npm lock 최상위 `version` 및 `packages[""].version`을 각각 읽는다. 배포명·체크섬 목록이 지목하는 정확한 ZIP에서 이 값 모두 `0.2.0`인지 판별한다.
