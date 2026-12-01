# 06 비공개 베타 안내 — 0.6.1

Lead Engineer · [승인 Plan 2](02_plan_attempt-002.md) · [통합 판단](05_integration_report.md) · [설치·시험·복구 안내](../../../docs/usage.md#061-통합-zip-일반-탭-키-복원).

- VS Code Remote 탐색기에서 `/home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/07-tab-key-restore/lead-engineer/build-01/first/Ulanzi_opencode-0.6.1.zip`을 다운로드한다. 05와 같은 서버 SHA-256 `e14348226792aaae0a42522333bda54841d165c623232487fa9a5d5f20a305b9`. Windows 해시 없이 출처만 확인한다.
- 기존 위치를 기록하고 Studio를 완전히 종료한 뒤 `com.ulanzi.opencode.ulanziPlugin` 폴더만 백업·교체한다. 복구는 보관한 0.6.0 폴더 또는 [이전 ZIP](../06-pane-prompt-navigation/06_delivery.md)이다. 기존 배치와 설정은 건드리지 않는다.
- 같은 VS Code 그룹에 구별되는 편집기 탭을 두 개 이상 둔다. 탭이 켜진 OpenCode의 통합 터미널에 포커스를 두고 B에서 먼저 이전 버튼으로 A에 도착하는지 본다. 편집기 선택·OpenCode 탭 수가 그대로여야 한다. 성공 후 같은 시작점 B에서 다음 버튼으로 C 및 두 불변 조건을 확인한다. 양방향이 성공한 뒤에만 기존 배치와 다른 핵심 키 표본을 시험한다. 오동작·선점·무반응·불명 시 즉시 중단하며 재입력·설정 변경·대체 키 시험은 하지 않는다.
- 사용자에게 다운로드 출처, 실제 버전·탭 모드와 양방향 결과·미시험, 기존 배치 유지 여부를 받는다. 다운로드·설치·실기기 효과는 아직 미확인이다. 06 사실 관찰/판단과 07 인계가 남았다. 커밋·푸시·공개 릴리스 없음.
