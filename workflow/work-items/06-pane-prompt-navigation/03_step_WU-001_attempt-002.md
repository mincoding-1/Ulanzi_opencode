# Step 2 — 0.6.0 시작 화면과 이동 경계 정정

Target Work Unit: WU-001 · Lead Engineer. [승인 Plan 2](02_plan_attempt-002.md) 및 [Step 1](03_step_WU-001.md)의 키, ID, 50개 범위와 전달·복구 설계를 유지한다. [첫 설계 미수용](03_step_audit_WU-001.md)의 두 소견에 따라 DS-001 사용 화면과 아래 [계약 2](03_validation_contract_WU-001_attempt-002.md)를 교체 적용한다.

- **P1-01 / 패널 포커스:** 같은 OpenCode 세션의 비전체화면 분할 보기에서 **실제로 포커스할 수 있는 오른쪽 내부 터미널**을 열고 모달을 닫는다. 일반 정보 사이드바만 열린 상태는 대상이 아니다. `focusSessionPane`은 그 내부 터미널이 입력을 받는 상태에서 눌러 세션 쪽으로, `focusRightPane`은 세션 쪽이 입력을 받는 상태에서 눌러 같은 내부 터미널로 이동한다. 각각 포커스 지표로 시작/도착을 구별하고 탭과 세션, 터미널이 그대로인지 확인한다. 터미널 명령을 입력하거나 실행할 필요는 없다. 근거: v2.4.3 TS `component/session-frame.tsx:106–117,146–179,325–337`, Rust `frame/mod.rs:568–596`.
- **P1-02 / 사용자 프롬프트:** 모달·컴포저 선택기·자동완성 등 겹친 입력 UI를 닫고, 오른쪽이 아닌 **세션 쪽에 포커스가 있는 기본 세션 모드**에서 쓴다. 공백이 아닌 텍스트가 있는 사용자 메시지가 이동 대상이다. 예를 들어 텍스트 프롬프트 A, B, C 사이에 답변·도구 출력이 있는 경우 B를 각 방향의 시작점으로 삼아 `Ctrl+Shift+F7`은 A, `Ctrl+Shift+F8`은 C를 확인한다. **첨부만 있고 텍스트가 없는 메시지와 공백만 있는 사용자 메시지는 v2.4.3의 이 명령이 건너뛴다.** 해당 메시지에도 이동한다고 주장하거나 별도 기능으로 구현하지 않는다. 근거: TS `routes/session/index.tsx:1392–1403,1569–1594`, `context/keymap.tsx:211–224,465–475`, `component/session-frame.tsx:287–296`, `routes/session/message-navigation.ts:28–45`; Rust `routes/session/scroll.rs:312–337`, `routes/session/navigation.rs:19–59`.

별도 실기기 사전 시험, 신설 키/설정 변경, Diff 기능 추가 없이 기존 OpenCode 명령의 적용 범위를 안내한다. Windows 실제 키 전달과 최종 효과는 여전히 06의 동일 ZIP 대상이다. 첨부 전용 프롬프트까지 이동해야 한다는 새 요구가 생기면 기존 바인딩으로 된다고 간주하지 않고 사용자에게 반환한다.
