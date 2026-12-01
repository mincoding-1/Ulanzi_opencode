# WU-001 구현 후보 1

작성 및 구현: Lead Engineer 직접 수행. 승인 범위: [Plan](02_plan.md) 및 [Step 2 판정](03_step_audit_WU-001_attempt-002.md), [검증 계약 2](03_validation_contract_WU-001_attempt-002.md).

- 제품 루트의 `plugin/com.ulanzi.opencode.ulanziPlugin/`에 매니페스트, 세 액션, 애셋, 공식 SDK 일부와 출처/라이선스 및 잠긴 런타임을 추가했다. 오류·종료·콜백 기한/예외에서 현재 토큰을 취소하고 반복하지 않는다. Windows 포커스 조작이나 설정 변경은 없다.
- `scripts/build.sh`로 독립 경로 두 곳에 빌드하고 `cmp`로 바이트가 같은 ZIP을 확인했다. `SHA256` **`e789f70195ed70065b1fea8399c70b525c2be583c4f707c284eafc9b31a8b893`**. 경로는 호스트 `.work/01-basic-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.1.0.zip`. 압축 해제 테스트는 같은 경로의 `extracted/`에 한정했다.
- 제품 루트에서 `TEST_PLUGIN=<추출된 .ulanziPlugin 폴더> /home/ubuntu/.local/bin/node --test test/shortcuts.test.mjs`로 Linux Node 24.21.0에서 7/7: 매니페스트와 애셋, 순서·제외 이벤트·중첩, 오류 콜백·동기 예외·늦은 콜백·SDK 오류·실제 연결 종료. 처음에는 테스트의 CJS 모듈 named import가 생성자를 받지 못했으며 테스트 로더만 수정했다. ZIP은 변경되지 않았다. Windows 런타임 및 실제 키 입력에 대한 결과가 아니다.
- 동일 ZIP으로 `node scripts/observe-simulator.mjs ZIP SHA256 SDK_ROOT NEW_SCRATCH`의 개발 스모크를 수행했다. 새 deckClient가 서버에서 읽은 배치로 세 `run`을 생성했고 수신 `hotkey` 요청은 각각 `Ctrl+X,L` / `Ctrl+X,M` / `Ctrl+X,A`였다. 이 개발자 스모크는 05의 독립 관찰이 아니다. 브라우저 드래그, Windows Studio 설치 및 실제 OpenCode 목록 열림은 확인하지 않았다.
- 재현 근거: 제품 소스/보조 파일과 `04_candidate_WU-001.sha256`에 고정한 바이트, 위 ZIP 해시. `docs/usage.md`는 Windows 설치 후보 경로 확인·포커스 조건·제거·실패 시 중단을 안내한다.
- 실행 자료: 호스트 `.work/01-basic-shortcuts/lead-engineer/build-01/`; Main 소유. 두 번째 빌드·시험 추출·스모크 복사본은 04 재현 검토가 끝나고 참조 불필요 확인 시 정리한다. 최종 ZIP 및 핵심 확인 로그는 05/06/07 인계까지 남긴다. 자식 프로세스는 각 검사에서 종료했다.
