# WU-001 후보 1 — 0.4.0 / 35개

Lead Engineer 직접 구현·검사. [승인 Plan 3](02_plan_attempt-003.md), [Step 3 감사](03_step_audit_WU-001_attempt-003.md), [검증 계약 3](03_validation_contract_WU-001_attempt-003.md) 및 상속 기준.

- 매니페스트/고정 `run` 매핑에 `tab1`…`tab10`, `reopenTab`, `openRecent`, `cycleVariant`, `showStatus`, `toggleSidebar`, `toggleTerminal`, `closeTab`과 구별된 SVG를 추가했다. R13 검색은 등록하지 않는다. 기존 18개·SDK/의존 핀·토큰/재시도 경계는 유지한다. 신규 동작도 OS에 고정 키만 요청한다.
- 대상: 호스트 `.work/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip` SHA-256 `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b`. [목록](04_candidate_WU-001.sha256) 53개, SHA `d1aebda3f3c9694338ae17b645363e06be46ad3fef551b466cf788e921c93b1f`.
- 제품 cwd `npm_config_offline=true bash scripts/build.sh <새 출력>` 두 경로의 결과를 `cmp`로 확인, ZIP SHA/CRC 확인. 0.3.0 ZIP과 서비스 UUID 및 기존 18개 액션 **전체 선언** 일치. 같은 설치 루트, 추출본의 Studio/런타임/lock 네 값 `0.4.0` 및 35개 액션의 경로를 확인했다.
- `TEST_PLUGIN=<같은 ZIP 추출본> /home/ubuntu/.local/bin/node --test test/shortcuts.test.mjs`로 9/9 통과. 35개 요청의 정확한 수량/순서/값, `findInSession` 등 제외 입력의 무효과, 탭 닫기/복구의 합의된 프레임만, 오류 및 진행 중 늦은 콜백 경계를 검사했다. 테스트는 개발 환경의 수신이며 Windows 동작이 아니다.
- 개발 스모크에서 같은 ZIP과 고정 SDK `550ab80…`으로 새 연결이 재조회한 35개 각 배치에서 요청 45개를 수신했다. 이 스모크의 첫 18개 UUID·키 배열은 0.3.0의 실제 이전 V3 JSON과 `cmp`로 같았다. 개발 스모크는 독립 05의 대체가 아니다. [Step 2의 실제 TUI 근거](03_step_WU-001_attempt-002.md)는 유효 조건만 적용한다.
- `docs/usage.md`와 README는 기기에서의 기존 키 확인, 번호 우선 시험과 중단, 유휴 탭 닫기/복구 확인, 0.3.0 단일 폴더 롤백, 해시 제출 없음 및 검색 제외를 안내한다.
- 자원: Main `.work/04-session-shortcuts/lead-engineer/build-01/`의 최종 ZIP/체크섬 및 스모크·재현 빌드/추출/로그. 자식과 루프백 종료. 재현 빌드·추출 등은 04 대조 및 참조 종료 후 정리하고 최종 ZIP은 전달·복구 기간 동안 보존한다. `source-01/`, 0.3.0 ZIP 및 SDK도 기존 조건으로 보존. 공개/Windows 실행/전달/설정 변경/Git 커밋·푸시 없음.
