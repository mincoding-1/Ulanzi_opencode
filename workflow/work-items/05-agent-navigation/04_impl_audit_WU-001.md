# Phase 04 독립 후보 감사 — WU-001 / 0.5.0

- Mode: `wu_candidate_audit` · Work: `05-agent-navigation` · WU-001 후보 1. Phase 04의 V1/V2를 판단한다.
- 대상: [구현 기록](04_impl_WU-001.md) SHA-256 `59ab9df887e596625d769611ebccdb8e3e15f260c5ef3484fac12350969a9250`, [후보 목록](04_candidate_WU-001.sha256) SHA-256 `3a18af8061cd8fe8849df53db1a57ce05230080adf03dd7eb3ba598a13053a5c`, 호스트 `.work/05-agent-navigation/lead-engineer/build-01/first/Ulanzi_opencode-0.5.0.zip` SHA-256 `93088e9f3804805e0706084d3dc9484c2714ce2caed3ce307a78625210fd43fc`. 제품 Git에 HEAD가 없어 제품 루트에서 목록 58개를 실행 전후에 검증했고, 시험 후 ZIP 해시도 동일했다.
- 기준: 승인된 [제품 기준](../../../docs/project/Architecture/README.md)과 온톨로지·헌법·아키텍처 가이드, 활성 Profile, Manual50/60. [Plan 3](02_plan_attempt-003.md) SHA-256 `7361a637ab5cf14ae0c18fc2265053fe3debac08c0ba2ba3cd10fae9f18157dd`는 [READY 판정](02_plan_review_attempt-003.md) 및 [사용자 승인 기록](_pipeline_state.json)과 일치한다. [Plan 2](02_plan_attempt-002.md)/[Plan 1](02_plan.md)과 [Conception 2](01_conception_attempt-002.md)의 범위가 상속된다. [Step 3](03_step_WU-001_attempt-003.md) `c192d66573dcc75561428d66d1f4e3649d980c0ba222e13b705ded3a90aed891`과 [계약 3](03_validation_contract_WU-001_attempt-003.md) `4cf0906c382b5008038e925583d0ab9815352c84c89d61cbd4333e589ff0e642`를 [설계 수용](03_step_audit_WU-001_attempt-003.md)의 식별과 대조했다. Step/계약 1·2의 DS-001–003 및 V1–V4는 Plan 3이 명시적으로 바꾼 R8 관찰 시점 외에는 적용된다. 이전 설계 미수용은 소급 변경하지 않는다.

## V1 — 실제 ZIP 진입점의 단축키와 취소 경계

제품 cwd `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`에서 Inspector 전용 후보 ZIP 추출 폴더를 `TEST_PLUGIN`으로 지정해 `/home/ubuntu/.local/bin/node --test test/shortcuts.test.mjs`를 한 번 독립 실행했다. Node v24.21.0, ZIP에 포함된 `ws`만 사용했다. 테스트는 매니페스트 진입점을 자식 프로세스로 실행하고 `127.0.0.1`의 임시 포트에서 수신한다. **9/9 통과, 실패·취소·건너뜀 0**. Main의 `development.tap`과 결과가 일치한다.

- **R1/R2/R5/R6/R7/R8/R9:** ZIP의 `app.js:4–37`과 매니페스트를 DS-001 및 별도 `test/expected-shortcuts.mjs`에 대조했다. 기존 `previousTab`/`nextTab` UUID는 유지하고 `Alt+Up`/`Alt+Down`으로 복원했다. 신규 `commandPalette` → `Ctrl+P`, `subagentPicker` → `Down`, `parentSession` → `Up`, `halfPageUp`/`halfPageDown` → `Ctrl+Alt+U`/`Ctrl+Alt+D`, `whichKey` → `Ctrl+Alt+K`는 각각 단일 프레임이다. 기존 33개는 동적 번호 탭 10개를 포함해 기준 ZIP과 동일하다. `test/shortcuts.test.mjs:76–92`가 실제 수신값 전체를 각 입력 뒤 대조했다. 41개 순서로 총 51개 `hotkey`(단일 31, 두 프레임 10), Which-Key 입력의 증가분은 정확히 `Ctrl+Alt+K` 하나이며 추가 키 요청은 관찰되지 않았다. SDK의 `run` 응답은 키 요청으로 세지 않았다.
- **R3/R4 및 기타 제외:** 실제 매니페스트와 키 맵에 하위 좌우 이동이나 검색 등록/대체 매핑이 없고 `Esc`, Diff·긴 프롬프트 기능, 자동 승인·메시지 제출, 포커스·키 배정·설정 변경 경로가 추가되지 않았다. 시험에서 별도 `run`으로 보낸 `previousChildSession`, `nextChildSession`, `findInSession`, 미지/누락 UUID와 `add`·`keydown`·`keyup`의 최초 묶음은 `hotkey` 0개였다. Windows 설정에는 접근하지 않았다.
- **DS-002/R10:** 기준과 후보의 전달·취소 코드 및 SDK가 바이트 동일하다. `app.js:41–86`에 활성 토큰 하나, 캡처한 동일 OPEN 소켓 검사, 성공한 리더 콜백 후 120ms 간격, 송신 단계별 750ms 제한, 오류·예외·close 종료, 이전 토큰 콜백 무시가 유지된다. 큐·자동 재시도는 없다. 새 매핑도 같은 경로를 탄다. 독립 시험에서 두 프레임의 처리 중 겹친 `run`은 무효였고, 콜백 오류·예외·타임아웃·SDK 오류 및 F2 단일 실패 주입에서 추가 키 없이 취소하고 후속 정상 입력으로 회복했다. 지연된 `N` 콜백은 다음 `Ctrl+X → L`의 리더 콜백이 보류된 동안 전달됐어도 새 토큰을 방해하거나 키를 더 보내지 않았다. 실제 소켓 close 관찰은 오류 주입과 별개이며 리더만 남고 후속 송신/재시도가 없었다. 시간값과 소켓 동일성은 코드 비교로 확인했으며 Windows 키 소비를 관찰한 것은 아니다.

## V2 — 패키지와 기존 설치 경계

- 제공된 `build-01/first`·`second` ZIP을 `cmp`로 직접 비교하여 동일 바이트임을 확인했다. 둘과 실제 복구 ZIP 모두 `unzip -tq`를 통과했다. 복구 기준 `.work/04-session-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.4.0.zip`의 SHA-256 `0d7b7e05a7b77de1a788201222ecc93fe3c6a8f4fdbbc8cda5fbbe12e288b19b`는 [선행 04 판단](../04-session-shortcuts/04_impl_audit_WU-001.md)과 일치한다. 재빌드는 하지 않았다.
- 후보 ZIP의 71개 일반 파일은 중복 경로나 상위 이동 없이 동일한 `com.ulanzi.opencode.ulanziPlugin` 루트 아래 있으며, `node_modules` 밖의 51개는 제품 패키지 소스와 바이트 동일하다. 0.4.0 대비 삭제 없이 신규 SVG 6개만 추가됐고, 서비스 UUID `com.ulanzi.ulanzistudio.opencode`, `app.js` 진입점, Windows 선언과 기존 액션 선언 35개 전체가 유지된다. 41개 고유 UUID의 Keypad/D200H 선언을 검사했고 액션 아이콘·상태 SVG 및 서비스 SVG를 ZIP에서 직접 파싱했다. 기존 자원과 SDK는 바이트 동일하다.
- Studio 매니페스트, 런타임 패키지, lock 최상위 및 루트 패키지 네 버전 값은 `0.5.0`이다. 의존성은 lock의 버전·무결성 항목이 동일한 `ws` 8.23.1이며 ZIP의 `node_modules/ws` 바이트도 기준과 동일하고 실제 시험에서 로드됐다. npm 생성 `node_modules/.package-lock.json`은 제품 버전 값만 바뀌었다. 소스 목록 비교에서 빌더와 오류 주입 파일도 기준과 동일하다.
- [사용 안내](../../../docs/usage.md)의 0.5.0 절은 동일 출처, Studio 완전 종료, 기존 키 위치 기록과 무재배치 확인, 한 폴더만 백업·교체·복구, 수동 포커스와 조건별 시작 상태, 결과 불명/상이 시 반복 금지, 사용자만의 터미널 범위 `Ctrl+P` 설정 및 Windows 해시 미요구를 보존한다. 소스·ZIP으로 배치 호환을 지원하는 동일성은 입증되지만 실기기 프로필 보존이나 복구 성공을 관찰한 것은 아니다.

## 판정 범위와 남은 관찰

- **05/V3:** `scripts/observe-simulator.mjs:87–126`은 41개 합성 배치를 새 deckClient에서 재조회하고 입력별 `run` 및 키 배열과 총 51프레임을 확인하도록 갱신됐다. 소스만 확인했다. 같은 최종 ZIP의 고정 SDK 시뮬레이터 및 복구 기준 비교는 별도 Validator 관찰과 Main 판단이 필요하다. 이 루프백 시험은 그 결과가 아니다.
- **06/V4:** 동일 ZIP의 비공개 전달 범위 및 사용자 직접 Windows 11/Studio 3.4.16/D200H 설치·시험·필요 시 복구가 별도다. 실제 OpenCode 버전·모드, 출처, 시작 상태·결과·미시험을 연결해야 한다. `Ctrl+P` 터미널 Commands만 열림(무선택·무실행)과 에디터 Quick Open 보존, 하위 에이전트 탭/프롬프트 불변과 실제 상위 복귀, 양방향 Half page의 한 줄·일반 페이지와의 구별, 일반 탭 B 기준 A/C 및 VS Code 불변, 기존 배치·동작 보존은 모두 실제 효과 단계에 남는다. R8의 v2.4.3 사전 키보드 보고는 두 방향 토글·다른 명령 무실행에 한정되고 **무선택은 미확인**이다. 최종 동일 ZIP의 D200H에서 닫힘→열림, 확인된 열림→닫힘 및 두 경우 모두 다른 명령 무선택·무실행을 명시적으로 확인해야 한다. 불명·상이한 효과는 반복/보정하지 않으며 미관찰은 수용하지 않는다. 최종 Validator 사실 보고와 Main 판단을 이 감사로 대신하지 않는다.

## Disposition: `WU_TECHNICAL_PASS`

이 후보의 Phase 04 V1/V2에 차단 소견이 없다. 다음 책임은 Profile과 승인 Plan 3에 따라 Main/Lead Engineer가 정확한 최종 ZIP을 지정하여 05의 별도 Validator 관찰을 요청하는 것이다. 본 판정은 05/06 수용, Windows 호환·설치 확인, 전달·공개 게시·Git 효과 권한이 아니다.

실행 인계: 읽기 전용 대조와 격리 루프백 테스트만 수행했다. 시뮬레이터, Windows 입력, 빌드, 설치, 외부 네트워크 접근, 전달, 제품 코드/상태 수정 및 Git 변경은 시도하지 않았다. 테스트 종료와 전용 경로를 참조하는 프로세스가 남지 않았음을 확인하고 `wu-01`의 추출물과 임시 디렉터리를 정리했다. Inspector 실행 증거 `.work/05-agent-navigation/inspector/wu-01/independent.tap` SHA-256 `133a505d9d168cec22585231ad98dd8e998afbf9cbb0c0423006dd2cd9d188ee`만 남겼다. Main 인수 및 증거 참조 종료 후 이 로그를 정리할 수 있다. Main 소유 `build-01/`의 중복 빌드·추출물은 근거 보존과 사용 종료를 확인한 뒤 Main이 정리하고, 최초 0.5.0 ZIP 및 0.4.0 복구 ZIP은 최종 검증·동일 출처·복구에 필요한 동안 보존한다. Main 소유 `source-01/`과 공유 SDK는 근거 참조 및 사용이 끝나고 필요한 대체 환경을 확인한 뒤 Main이 정리 여부를 결정한다.
