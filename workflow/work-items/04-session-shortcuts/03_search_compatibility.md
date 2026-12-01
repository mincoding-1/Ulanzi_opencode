# R13 대화 검색 — 지원 범위 확인

2026-11-30, Lead Engineer. [두 번째 설계 감사 P1](03_step_audit_WU-001_attempt-002.md) 대응. 번호 탭의 [Step 2 근거](03_step_WU-001_attempt-002.md)는 이전 P1을 해소했다. 제품 수정은 하지 않았다.

- 로컬에서 확인한 OpenCode v2.4.2의 고정 소스 `fc31a485317970bcf6be7b431a9830aaef875731`: 풀스크린 TS TUI 전체 `src`에서 `session.find` 등록을 찾지 못했다. 세션 목록/최근 목록 검색은 현재 대화 검색과 다르다.
- [v2.4.3 키 정의](https://github.com/anomalyco/opencode/blob/4e517ca4987fd57daffef1b47dd16c31c165b114/packages/tui/src/config/keybind.ts#L122)에는 `session.find`의 `<leader>f,super+f`가 있다. [세션 라우트](https://github.com/anomalyco/opencode/blob/4e517ca4987fd57daffef1b47dd16c31c165b114/packages/tui/src/routes/session/index.tsx#L1197-L1211)에는 `findEnabled()` 및 `prompt()` 조건이 있고, [실험 설정](https://github.com/anomalyco/opencode/blob/4e517ca4987fd57daffef1b47dd16c31c165b114/packages/tui/src/config/index.tsx#L421-L425)은 `experimental["session-find"] === true`일 때만 활성이다. v2.4.3으로 버전만 바꿔도 기본 설정에는 꺼져 있다. 로컬 설치가 아닌 읽기 전용 소스 관찰이며 Windows 경로는 미확인이다.
- 사용자 실제 TUI가 이미 지원하는 버전이고 검색이 켜져 있다는 증거가 없으므로, 현재 권한의 **설정·업데이트 불변** 조건에서 채택 가능한 R13 경로는 확립되지 않았다. 임의로 제거하거나 VS Code 찾기·세션 목록으로 대체하지 않는다. 권고는 R13 대화 검색만 보류하여 35개 통합본으로 범위를 변경하는 것이다. 사용자 승인 후 영향받은 기획·계획·Step/계약을 보완하고 심사를 재개한다. 다른 선택지는 사용자가 이미 지원되는 환경이라고 확인하여 원래 범위를 유지하는 것이며, 현재 환경을 바꾸는 것은 별도 승인 필요.

Main 로컬 소스는 `.work/04-session-shortcuts/lead-engineer/source-01/`에 있으며 원본 자료와 필요한 근거를 보존해 후속 검토/사용 종료 시 해당 경로만 정리한다.
