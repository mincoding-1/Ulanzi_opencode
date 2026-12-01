# Step 2 — 번호 탭 명령 근거

WU-001 · Lead Engineer. [Step 1](03_step_WU-001.md)의 키·제품 설계와 [승인 Plan 2](02_plan_attempt-002.md)는 유지하며, [첫 감사의 P1](03_step_audit_WU-001.md#p1--r1r10의-05-전-명령-등록디스패치-대조가-설계에-없다)에 해당하는 DS-001의 근거를 아래로 보완한다. [후속 검증 계약](03_validation_contract_WU-001_attempt-002.md).

## 확인 가능한 버전의 실제 명령 등록과 소비 경로

공식 저장소 `anomalyco/opencode`의 태그 `v2.4.2`를 커밋 `fc31a485317970bcf6be7b431a9830aaef875731`에 고정하여 TUI 소스를 직접 읽었다. 이 호스트 CLI의 버전 출력도 `v2.4.2`였지만, 소스 평가의 적용 대상은 이 커밋의 **기본 바인딩을 쓴 풀스크린 TypeScript TUI**다. 실제 Windows에서 구동 중인 사용자 VS Code 터미널의 원격 CLI 실행 경로·버전·설정 및 키 전달을 이 출력으로 갈음하지 않는다.

| 대상 | 실제 소스의 근거 | 결론 |
|---|---|---|
| R1–R9 (`Ctrl+1`…`Ctrl+9`), R10 (`Ctrl+0`) | [기본 바인딩 143–161](https://github.com/anomalyco/opencode/blob/fc31a485317970bcf6be7b431a9830aaef875731/packages/tui/src/config/keybind.ts#L143-L161), [번호 명령 914–921](https://github.com/anomalyco/opencode/blob/fc31a485317970bcf6be7b431a9830aaef875731/packages/tui/src/app.tsx#L914-L921), [`selectIndex` 501–505](https://github.com/anomalyco/opencode/blob/fc31a485317970bcf6be7b431a9830aaef875731/packages/tui/src/context/session-tabs.tsx#L501-L505) | 숫자 각각 `session.tab.select.1`…`.10`; 등록은 인덱스 `i=0…9`로 공통이며, 탭 사용 중에만 기존 `state().tabs[i]`의 세션으로 이동한다. 범위 밖 인덱스에서 아무 탭도 선택하지 않는다. |
| 빠른 전환 1–9 | [빠른 명령 860–867](https://github.com/anomalyco/opencode/blob/fc31a485317970bcf6be7b431a9830aaef875731/packages/tui/src/app.tsx#L860-L867), [`quickSwitch` 704–709](https://github.com/anomalyco/opencode/blob/fc31a485317970bcf6be7b431a9830aaef875731/packages/tui/src/context/local.tsx#L704-L709) | 기본값은 `<leader>숫자`뿐이다. `quickSwitch(i+1)`은 탭 순서가 아니라 `slots()[slot-1]`를 쓴다. 빠른 전환 10은 이 등록에 없다. |
| 모드와 디스패치 입력 | [레이어 등록 1358–1367](https://github.com/anomalyco/opencode/blob/fc31a485317970bcf6be7b431a9830aaef875731/packages/tui/src/app.tsx#L1358-L1367), [키맵 연결 254–261](https://github.com/anomalyco/opencode/blob/fc31a485317970bcf6be7b431a9830aaef875731/packages/tui/src/context/keymap.tsx#L254-L261), [탭 활성 설정 69](https://github.com/anomalyco/opencode/blob/fc31a485317970bcf6be7b431a9830aaef875731/packages/tui/src/context/session-tabs.tsx#L69) | 전체 화면 TUI의 global 레이어에서 `sessionTabs.enabled()`이면 번호 탭 바인딩만, 꺼져 있으면 빠른 슬롯 바인딩 레이어가 활성화된다. 레이어는 명명된 명령과 유효 설정을 연결한다. 두 기본 명령은 같은 모드에 동시에 활성화되지 않는다. 사용자 키맵/별도 레이어가 우선하는 경우 또는 입력이 터미널까지 오지 않으면 해당 결론을 적용할 수 없다. |

## 05 전 판단과 06 연결

이 읽기 전용 대조로 Plan 2의 05 전 등록·디스패치 의무를 실행했다. R1–R10의 고정 요청은 그대로이며, `Ctrl+숫자`가 **기본 탭 모드에서 TUI에 도달할 때** 번호 선택을 가리킴이 근거다. Windows VS Code가 키를 먼저 처리하는 경계는 소스 밖이다. 04/05는 Studio 요청 프레임까지만 보며 실제 소비 근거로 승격하지 않는다.

06에서 사용자가 실제 OpenCode 버전, 일반 TUI 및 탭 사용 상태, 기본 바인딩을 사용하는지를 확인하고, 번호별 기존 탭/목표/도착과 추가 탭·세션 및 VS Code 에디터 전환 유무를 보고한다. 확인된 동일 버전·모드·기본 설정에는 위 상호 배타적 등록 근거를 적용한다. 다르면 해당 버전·모드의 동등 소스를 읽거나 승인 Plan의 구별 가능한 시험을 사용하고, 어느 쪽도 근거 없으면 그 번호를 미검증으로 남긴다. 사용자 설정 파일 변경·자동 키 대체·원격 조작은 하지 않는다.

실행 재료: 호스트 `.work/04-session-shortcuts/lead-engineer/source-01/`의 고정 소스 추출은 Main 소유이며 재감사 후 필요치 않으면 정리한다. 근거의 커밋·라인 영구 링크 및 결과는 이 문서에 남는다. OpenCode 런타임이나 사용자 설정을 실행·변경하지 않았다(로컬 버전 조회 제외).
