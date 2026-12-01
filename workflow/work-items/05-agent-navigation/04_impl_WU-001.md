# WU-001 후보 1 — 0.5.0 / 41개

Lead Engineer 직접 구현·검사. [승인 Plan 3](02_plan_attempt-003.md), [Step 3 독립 수용](03_step_audit_WU-001_attempt-003.md), [검증 계약 3](03_validation_contract_WU-001_attempt-003.md) 및 상속 기준.

- `app.js`와 매니페스트에 명령 메뉴, 하위 에이전트 선택기, 상위 세션, 반 페이지 위/아래, Which-Key 6개 및 독립 SVG를 추가했다. 두 일반 탭 ID는 그대로 두고 `Alt+Up`/`Alt+Down`으로 바꿨다. 토큰·취소·무재시도 구현 및 SDK 핀은 그대로다. 하위 좌우 및 대화 검색은 등록하지 않았다. README와 `docs/usage.md`에 화면 조건, 사용자 전용 VS Code 설정, 단일 폴더 설치·복구와 실기기 관찰을 명시했다.
- 후보는 호스트 `.work/05-agent-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.5.0.zip`, SHA-256 `93088e9f3804805e0706084d3dc9484c2714ce2caed3ce307a78625210fd43fc`. 제품 Git에 HEAD가 없어 [소스 목록](04_candidate_WU-001.sha256) 58개(`3a18af8061cd8fe8849df53db1a57ce05230080adf03dd7eb3ba598a13053a5c`)으로 후보를 식별했다.
- V2: 제품 cwd에서 Node v24.21.0/npm 11.19.0, `npm_config_offline=true bash scripts/build.sh <새 출력>` 두 개, 잠긴 `ws`; `cmp` 바이트 일치, `unzip -tq` CRC 확인. 복구 ZIP `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b`와 비교해 설치 루트·서비스·기존 35개 전체 선언, 33개 기존 매핑, 상속 자원·SDK·ws 바이트가 동일하다. 두 탭 매핑 복원 및 여섯 신규 매핑 행을 제외하면 런타임 코드도 동일하다. 첫 비교 스크립트는 번호 탭의 동적 선언을 세지 못했으며, 후보 변경 없이 위 전체 코드 대조로 수정했다.
- V1: `TEST_PLUGIN=<최종 ZIP 추출 폴더> /home/ubuntu/.local/bin/node --test test/shortcuts.test.mjs`, **9/9**. 매니페스트·OS/컨트롤러·자원·네 버전 필드, 실제 엔트리로 41개 키 값과 순서 및 불필요 입력, 콜백 오류/예외/타임아웃/SDK 오류/단일 실패/늦은 콜백/실제 소켓 종료를 확인했다. Which-Key는 예상 프레임 `Ctrl+Alt+K` 하나이며 실제 OpenCode 화면의 선택·실행 결과는 이 테스트에서 보지 않았다.
- V3용 기존 관찰기만 41개 슬롯/51개 프레임으로 갱신했다. 독립 시뮬레이터 관찰 및 Windows/D200H 최종 시험은 아직 하지 않았다. 지금 요청하는 독립 책임은 정확한 후보에 대한 04 WU 감사다.
- Main 소유 `build-01/`의 두 ZIP·추출물과 검사 출력(`development.tap`, `baseline.txt`)을 감사까지 유지한다. 중복 빌드/추출은 참조 종료 후 정리하며 최초 ZIP은 비공개 전달·검증을 위해 유지한다. 고정 소스/공유 SDK/0.4.0 ZIP의 기존 보존 조건은 유지한다. 공개 배포·설정 변경·Git 커밋 및 푸시는 없다.
