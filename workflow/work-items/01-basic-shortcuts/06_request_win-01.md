# 06 요청 win-01 — 동일 빌드와 Windows 사용자 실행 자료

Main/Lead Engineer. [승인 Plan 1](02_plan.md), 승인 및 Beta RUN은 [_pipeline_state.json](_pipeline_state.json), [05 통합 판단](05_integration_report.md), [비공개 전달 출처](06_delivery.md), [사용자 직접 실행 원문과 PowerShell SHA-256](06_user_trial.md).

대상: 후보 `Ulanzi_opencode-0.1.0.zip`, SHA-256 `e789f70195ed70065b1fea8399c70b525c2be583c4f707c284eafc9b31a8b893`, 사용자 지정 Windows 11/Studio 3.4.16/D200H 및 VS Code Remote OpenCode 통합 터미널. Windows 직접 접근 불가. Main 제공 자료는 사용자가 직접 세 목록을 열어 확인했다고 보고한 것과 사용한 ZIP 해시다. 자동 선택이 없었다는 원문을 기록하고 그 밖의 관찰하지 않은 사실을 추정하지 않는다. 후보 전달은 사용자가 받은 해시를 보고함으로써 확인된다. Main/Validator의 Windows 설치·키 실행은 하지 않았다.

실행은 제품 cwd `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`에서 아래 두 명령을 각 한 번 순서대로:

```sh
sha256sum /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/01-basic-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.1.0.zip
```

```sh
cat workflow/work-items/01-basic-shortcuts/06_user_trial.md
```

사용자 해시와 실측 해시의 동일 여부(대소문자 무시), 사용자 보고의 세 목록과 자동 선택 유무, 직접 관찰이 아니라는 제한, 실행 상태를 기록한다. 뒤로 키 의견은 기존 요구 충족 여부와 섞지 말고 관찰 자료에 있다는 사실만 필요 시 기록한다. 보고서 `06_validator_observation_win-01.md` 한 개만 작성한다. scratch, 증거 복제, 설치, 네트워크, 프로세스 생성(지정 명령 외), 재시도, 정리, 의미 판단을 요청하지 않는다.
