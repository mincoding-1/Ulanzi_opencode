# 06 요청 win-01 — 0.2.0 사용자 실기기 결과

Main/Lead Engineer. [Plan 2](02_plan_attempt-002.md), [Windows 해시 대체 Plan 3](02_plan_attempt-003.md) 및 [독립 검토](02_plan_review_attempt-003.md), [승인과 Beta RUN](_pipeline_state.json), [05 통합 판단](05_integration_report.md), [06 전달](06_delivery.md), [사용자 기록](06_user_trial.md).

최종 후보: 전달된 서버 0.2.0 ZIP, 05 실측 SHA-256 `1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b`. Windows 11, Studio 3.4.16, D200H, VS Code 통합 터미널. 직접 읽을 Linux 자료와 사용자가 제공한 출처·전체 버튼 동작·기존 세 배치 유지·한글 입력 제약을 구분한다. Windows 자체 해시 값, A/B/C별 상세 화면, 키 입력 횟수 등의 직접 Windows 자료는 없다. 사용자 Windows의 출처 확인은 바이트 증명이 아니다.

제품 cwd `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`에서 아래 명령 각 1회, 이 순서 그대로.

```sh
sha256sum /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/02-navigation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.2.0.zip
```

```sh
cat workflow/work-items/02-navigation-shortcuts/06_user_trial.md
```

`06_validator_observation_win-01.md` 한 개에 명령·실측/보고 사실 및 미관찰 한계를 보존한다. 다른 명령·Windows 실행·재시도·테스트·임시 파일·외부 작업·의미 판정은 하지 않는다.
