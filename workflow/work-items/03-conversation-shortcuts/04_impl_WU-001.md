# WU-001 구현 후보 1 — 0.3.0

Lead Engineer 직접 구현/검사. [승인 Plan 2](02_plan_attempt-002.md)와 상속 [Plan 1](02_plan.md), [Step 기술 판정](03_step_audit_WU-001.md), [V1–V4 계약](03_validation_contract.md)을 적용했다.

- `app.js`, Ulanzi 매니페스트와 새 SVG 10개를 확장하고, 기존 8 액션 선언 및 서비스/폴더 ID는 보존했다. 이전/다음 키 전송만 `Ctrl+Shift+Tab`/`Ctrl+Tab`으로 교체했다. 나머지 기존 매핑, SDK/lock 의존 핀, 전송 경계는 그대로다. 앱은 복사 조합만 보내고 클립보드 접근·자동 붙여넣기·전송·포커스/설정 변경을 하지 않는다.
- 후보 해시: [목록](04_candidate_WU-001.sha256) 36개 및 목록 SHA-256 `47422108085e65b4ab6bf7f045fa987bc3b5d41ddc721a6f1923ff00b3999934`. ZIP은 호스트 `.work/03-conversation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.3.0.zip`, SHA-256 `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1`.
- 제품 cwd에서 `npm_config_offline=true bash scripts/build.sh <새 출력 경로>` 두 번, 기존 npm 캐시와 lock. `cmp`, `sha256sum -c SHA256SUMS`, `unzip -tq` 성공. 두 ZIP의 바이트 일치. 0.2.0과 0.3.0 내부 매니페스트에서 서비스 ID 및 첫 8개 전체 액션 선언이 동일했다. 추출된 버전 네 값은 `0.3.0`인 것을 테스트로 확인했다.
- `TEST_PLUGIN=<같은 ZIP 추출 플러그인> /home/ubuntu/.local/bin/node --test test/shortcuts.test.mjs` (Linux Node 24.21.0): 9/9 통과. 실제 엔트리의 18개 요청·정확한 값/순서/수량, 오류 취소와 살아 있는 요청에 대한 늦은 콜백의 무간섭 확인. 회귀 지연 콜백 테스트 fixture를 그대로 사용했다. 키 요청은 실제 Windows 키 소비나 복사 증거가 아니다.
- 위 ZIP과 SDK `550ab80…`의 개발 시뮬레이터 스모크: 새 클라이언트에서 다시 읽은 18개 배치에 대응하여 18개 `run`과 프레임 24개를 받았다. 이 자체 관찰은 오직 개발 근거이며 05 독립 확인과 06 Windows 관찰은 별도다.
- `docs/usage.md`와 README를 0.3.0 시험용으로 갱신했다. 같은 ZIP 출처, 기존 키 재배치 없이 확인, 두 일반 탭을 먼저 검증, 빈 키에서 시험, 민감하지 않은 복사, 0.2.0 단일 폴더 복구 안내를 포함한다.
- 실행 자원: 호스트 `.work/03-conversation-shortcuts/lead-engineer/build-01/`(Main 소유). 두 ZIP/로그/개발 추출·스모크는 검토 근거이며 사용 종료 후 중복/재현 가능한 자료를 정리하고 최종 ZIP/체크섬과 필요한 기록을 유지한다. 소켓과 자식은 종료했다. 0.2.0 복구 ZIP과 선행 확정 근거도 변경하지 않았다. 배포/Windows 시험/설정 변경/커밋·푸시는 미실행.
