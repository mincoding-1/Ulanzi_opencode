# WU-001 후보 1 — 0.6.0 / 50개

Lead Engineer 직접 구현. [Plan 2](02_plan_attempt-002.md), [Step 2 수용](03_step_audit_WU-001_attempt-002.md), [계약 2](03_validation_contract_WU-001_attempt-002.md).

- 신규 9개 액션·고정 키·SVG를 매니페스트/런타임에 추가했다. 기존 41개 매핑·서비스·토큰 경계를 그대로 두었다. `Ctrl+F`/`Ctrl+I` 신규 버튼과 설정·전송/자동 선택 경로는 없다. README와 `docs/usage.md`에 맞는 시작 화면, 서버 커스텀 키, 첨부 전용 건너뜀과 한 폴더 복구를 반영했다.
- 후보: 호스트 `.work/06-pane-prompt-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.6.0.zip` SHA-256 `019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e`. 제품 Git HEAD 대신 [67개 소스 목록](04_candidate_WU-001.sha256) SHA-256 `1454b5de3bb9d9ab98af8199062dbc25816d057abc1537c15b497e74513bde7c`.
- 제품 cwd/Node 24.21.0/npm 11.19.0, lock `ws`/SDK 그대로. `npm_config_offline=true bash scripts/build.sh <새 출력>` 두 출력 바이트 일치, 첫 ZIP CRC 정상. 실제 0.5.0 기준과 비교해 설치 루트·서비스, 기존 41개 선언 및 키 매핑, SDK·ws·기존 SVG와 새 9개 행 외 runtime 코드 동일. ZIP의 신규 SVG 9개와 기존 액션 SVG를 XML로 파싱했다.
- `TEST_PLUGIN=<첫 ZIP 추출 폴더> /home/ubuntu/.local/bin/node --test test/shortcuts.test.mjs`, **9/9**. 50개 입력별 값·순서·수량·겹침 무효, 미등록 보류 액션, 실제 close 및 기존 오류/지연/회복과 네 버전/자원 확인. 독립 04 감사 의뢰. 50 슬롯/64 프레임 V3 관찰기는 갱신했으나 시뮬레이터 05 및 Windows 06은 아직 실행하지 않았다.
- Main `build-01/`의 두 ZIP·추출·로그(`development.tap`/`baseline.txt`)를 감사까지 유지한다. 최초 ZIP과 0.5.0 복구 ZIP은 전달·복구에 보존하고, 중복 빌드·추출은 참조 종료 후 정리한다. 고정 소스 및 공유 SDK도 기존 보존 조건. 추가 설정 변경·전달·공개·커밋/푸시 없음.
