# Step 2 — Which-Key 사전 근거 보완

Target Work Unit: WU-001 · Lead Engineer. [Step 1](03_step_WU-001.md)의 DS-001–003과 [승인 Plan 2](02_plan_attempt-002.md)를 유지한다. [확정 첫 감사 P1](03_step_audit_WU-001.md) 이후 아래 근거로 R8의 사전 근거 표현만 교체한다. [검증 계약 2](03_validation_contract_WU-001_attempt-002.md).

- [보존된 최초 관찰](02_user_key_trial.md)에서 실제 사용 중인 VS Code Remote 통합 터미널의 OpenCode v2.4.3에서 `Ctrl+Alt+K`로 닫힘→열림, 열림→닫힘을 확인했다. [별도 후속 답변](02_user_key_trial_followup.md)은 같은 시험에서 다른 명령 실행은 없었다고 명시한다. 보이지 않는 포커스까지 확인했다고 쓰지 않는다.
- 공개 v2.4.3 커밋 `4e517ca4987fd57daffef1b47dd16c31c165b114`의 [Rust/TS 키맵 패리티 fixture 389–390행](https://github.com/anomalyco/opencode/blob/4e517ca4987fd57daffef1b47dd16c31c165b114/packages/cli-rs/parity/fixtures/U.2/keymap.json#L389-L390)은 두 인코딩 모두 명령 배열에 `which-key.toggle` 하나만 기록한다. 이는 사용자 환경의 실제 실행 경로를 단독 입증하거나 패널 내부 포커스를 관찰한 결과가 아닌, **해당 버전의 키 디스패치 모델에서 다른 명령 선택·실행 요청이 같이 나오지 않는 보조 근거**다. 고정 아카이브의 Rust 소스를 기존 Main 소유 `source-01/upstream/`에 추가로 추출해 읽었다. 검사를 실행하거나 사용자 설정을 변경하지 않았다.
- 두 입력의 실제 토글·다른 실행 없음이라는 사용자 보고, 실제 키 조합의 단일 명령 디스패치 근거를 함께 제출한다. 06의 최종 0.5.0 D200H에 대한 열림/닫힘·다른 명령 무선택/무실행의 별도 관찰은 그대로다. 사전 판정이 끝나지 않으면 구현/전달을 진행하지 않는다.
