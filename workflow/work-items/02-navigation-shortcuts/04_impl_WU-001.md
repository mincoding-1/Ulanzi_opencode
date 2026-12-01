# WU-001 구현 후보 1 — 0.2.0

Lead Engineer 직접 구현 및 개발 검사. [승인 Plan 2](02_plan_attempt-002.md) / [Step 2 감사](03_step_audit_WU-001_attempt-002.md) / [계약 2](03_validation_contract_WU-001_attempt-002.md) 및 상속 항목 적용.

- 기존 서비스/폴더와 세 액션의 식별자·시퀀스를 유지하고 다섯 액션을 추가했다. 고정 키 배열과 기존 `ws` 콜백 경로를 재사용해 단일·두 키의 종료를 나눴다. SDK와 `ws` 버전은 유지했다. `Esc`, 키 입력 포커스 변경, OpenCode API나 설정 변경은 없다. 사용자 설치·복구 문서는 `docs/usage.md`.
- 후보 목록 `04_candidate_WU-001.sha256` 26개, 목록 해시 `8d5557756c2d9e1bf9c86eb08fc7622c75c8a14c2efc86fd55dbc6d574e47e38`. 최종 ZIP 호스트 `.work/02-navigation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.2.0.zip`, SHA-256 `1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b`.
- 제품 루트에서 `npm_config_offline=true bash scripts/build.sh <새 출력 디렉터리>` 두 번(기존 lock/npm 캐시). ZIP 바이트 동일(`cmp`), `sha256sum -c SHA256SUMS` 및 `unzip -tq` 확인. 0.1.0 및 0.2.0 ZIP 매니페스트의 서비스/기존 세 UUID를 비교해 일치했다. 추출본의 Studio·런타임·lock 4개 버전 값은 각각 `0.2.0`. 스코프는 Linux 빌드이며 Windows 배치 보존 증거가 아니다.
- 제품 루트에서 `TEST_PLUGIN=<동일 ZIP 추출 플러그인 폴더> /home/ubuntu/.local/bin/node --test test/shortcuts.test.mjs` **9/9 통과**. 8개 실제 순서/정확한 수량과 제외·중첩 요청, 리더 오류 및 실제 종료, 단일 `F2`의 전송 오류 후 새 입력 생존, 마지막 `N`의 시간 초과/늦은 콜백 후 같은 연결의 새 입력 무간섭을 확인했다. 주입은 Studio 오류 재현이 아니다.
- 같은 ZIP/고정 SDK `550ab80…`으로 개발 시뮬레이터 스모크: 서버 재조회 배치 8개 각각에서 원래 라우팅을 거쳐 열두 요청을 관찰했다. 대응 키 `Ctrl+X → L/M/A/N`, `Alt+Up`, `Alt+Down`, `End`, `F2`. 개발 스모크는 05 독립 관찰 또는 Windows 키 수신의 근거가 아니다.
- 실행 자료: 호스트 `.work/02-navigation-shortcuts/lead-engineer/build-01/`, Main 소유. `first` ZIP/체크섬을 05·06·07까지 보존하고 독립 검토 종료/미참조 확인 뒤 중복 빌드·개발 추출·스모크 복사본을 정리한다. 개발 소켓·자식 종료. 공유 SDK/0.1.0 복구 ZIP, 제품 기준/이전 확정 근거는 보존했다. 사용자 PC 작업 또는 파일 전달은 미실행.
