# Conception 1 — 일반 탭 두 키 복원

Lead Engineer · 기준: [0.6.0 Linux 통합](../06-pane-prompt-navigation/05_integration_report.md), [전달된 베타](../06-pane-prompt-navigation/06_delivery.md), [제품 기준](../../../docs/project/Architecture/README.md). 사용자가 “이전탭 다음탭을 Ctrl+Shift+Tab 와 Ctrl+Tab 로 다시 변경해줄래?”라고 요청했다.

일반 `previousTab`은 `Ctrl+Shift+Tab`, 일반 `nextTab`은 `Ctrl+Tab`으로 돌아간다. 두 키는 0.4.0의 기존 매핑이자 v2.4.3의 동일 기능 기본 대안이다. 버튼 ID와 나머지 48개 선언/키, 읽지 않은 탭 키 및 사용 환경을 유지한다. A–B–C에서 양방향 모두 B를 시작점으로 A/C에 도착하고 VS Code 에디터의 탭은 바뀌지 않는 것이 실기기 성공 기준이다. 플러그인과 Main은 OpenCode 및 VS Code 설정을 바꾸지 않는다. 선점이나 불명확한 결과는 반복 보정하지 않는다.

추천은 하나의 새 50개 누적 ZIP을 기존과 같은 정식 경로로 검증하고 비공개 전달하는 것이다. 이미 전달한 0.6.0 ZIP, 복구 기준, Git 이력과 판정은 그대로 둔다. 0.6.0의 Windows 확인을 완료로 추정하지 않는다. 새 후보 설치 시 한 폴더만 백업·교체·필요 시 복구하며, Windows 해시나 50개 동시 배치는 요구하지 않는다. 새 Git 커밋·푸시 또는 공개 배포를 포함하지 않는다. 이전 매핑과 검증 경로를 재사용할 수 있어 별도 Research나 데모는 필요하지 않다.

사용자가 두 키의 의미는 직접 정했다. 위의 후속 ZIP/검증 경로는 사용자 확인을 기다린다.
