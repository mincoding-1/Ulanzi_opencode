# 06 비공개 베타 전달 — 0.6.0

Lead Engineer · [승인 Plan 2](02_plan_attempt-002.md) · [05 판단](05_integration_report.md) · [설치·시험·복구](../../../docs/usage.md#060-통합-zip-050에서-업그레이드).

- VS Code Remote 탐색기에서 비공개 다운로드: `/home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/06-pane-prompt-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.6.0.zip`. 05와 같은 서버 SHA-256 `019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e`. 다운로드 완료는 아직 확인하지 않았으며 Windows 해시를 요구하지 않는다.
- 기존 키 위치를 기록하고 Studio 완전 종료 뒤 `com.ulanzi.opencode.ulanziPlugin` 하나만 백업/교체한다. 복구는 보관한 0.5.0 폴더 또는 호스트 `.work/05-agent-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.5.0.zip`. 나머지 프로필·설정은 그대로다.
- 기존 키를 재배치하지 않고 확인한다. 새 9개는 빈 키를 번갈아 사용한다. 특히 이름 편집창만 열리는지, 모달 없는 기본 세션에서 사용자 텍스트 프롬프트 A/B/C의 B를 각각 출발해 F7로 A, F8로 C로 이동하는지 구별한다. 첨부 전용/공백은 건너뛴다. 분할 화면의 실제 오른쪽 내부 터미널과 세션 사이 포커스 이동을 일반 정보 사이드바나 VS Code 포커스와 구별한다. 터미널 선택기, 한 줄 이동 양방향, 첨부 미리보기는 안내의 해당 조건에서 확인한다.
- 출처 및 실제 OpenCode 버전·모드, 배치 보존·복구 사본, 확인한 결과와 미시험 항목을 받는다. 결과 불명·선점 시 반복 없이 보고한다. 사용자만 시험·복구하며 06 Validator 관찰·Main 판단과 07 인계가 남아 있다.
