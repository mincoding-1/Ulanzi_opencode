# WU-001 직접 구현 — 0.6.1 최종 후보

Lead Engineer · [승인 계획](02_plan_attempt-002.md) · [설계 수용](03_step_audit_WU-001.md) · [계약](03_validation_contract.md) · [후보 목록](04_candidate_WU-001.sha256).

- `previousTab`/`nextTab`만 `Ctrl+Shift+Tab`/`Ctrl+Tab`으로 복원. 제품 버전·테스트 기대·사용 안내를 갱신했다. 전송 로직이나 설정은 변경하지 않았다.
- 후보: 호스트 `.work/07-tab-key-restore/lead-engineer/build-01/first/Ulanzi_opencode-0.6.1.zip`, SHA-256 `e14348226792aaae0a42522333bda54841d165c623232487fa9a5d5f20a305b9`; 67개 소스 목록 SHA-256 `6677b8bc7f0482f387dd8c2645fe73203e96ef8814e12a6a2ac7cd628c55d58e`. 기준 커밋 `e5ee845b856ebbde45f2392b6663a43789f69a58`; 수정분은 미커밋이다.
- **V1:** 제품 cwd, Node v24.21.0, `TEST_PLUGIN=<첫 ZIP 추출 폴더> /home/ubuntu/.local/bin/node --test test/shortcuts.test.mjs` 9/9. 50개 입력별 키 프레임 값·순서·양, 미등록/추가 입력 부재 및 대표 오류·겹침·close·지연/회복 보호를 실제 추출물에서 확인했다. Windows 키 소비 및 화면 효과는 미관찰이다.
- **V2:** Node v24.21.0/npm 11.19.0으로 `npm_config_offline=true bash scripts/build.sh <출력>` 두 격리 ZIP 생성, `cmp` 일치. 양쪽 버전의 CRC 정상. 기준 ZIP SHA-256 `019e007f8e9df75f06b43ca16ea362b2466c98917fbf4071e0156725eacc8a0e` 보존. Python ZIP 멤버 비교에서 80개 경로 및 50개 전체 액션 선언 고정, SVG 파싱 정상. 버전 값과 정확히 두 `app.js` 매핑 외에 ZIP 바이트 차이는 없다. 기존 48개 입력, 설치 루트·서비스, SDK·`ws`와 전송/취소 구현은 유지된다.
- Main의 `build-01/` 내 `development.tap`, `baseline.txt` 및 두 ZIP/추출물은 감사까지 유지한다. 중복 빌드·추출물은 참조 종료 후 정리하고 첫 ZIP, 기준 ZIP 및 근거 로그는 전달·복구를 위해 보존한다. 지금 필요한 단계는 독립 04 후보 감사다. 05/06, 전달, 설정 변경, 커밋/푸시는 미실행이다.
