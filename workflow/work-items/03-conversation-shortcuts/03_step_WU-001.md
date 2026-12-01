# Step 1 — 0.3.0 OpenCode 대화 단축키

WU-001 · Lead Engineer 직접 설계/구현 · [승인 Plan 2](02_plan_attempt-002.md) 및 [상속 Plan 1](02_plan.md), [V1–V4](03_validation_contract.md). 기준 0.2.0은 [기술 감사](../02-navigation-shortcuts/04_impl_audit_WU-001_attempt-002.md)와 [통합 판단](../02-navigation-shortcuts/05_integration_report.md)의 동일 ZIP `1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b`. 26개 소스·테스트·문서의 기준 해시와 일치했다. 선행 Windows 사용자는 전체 기능, 기존 세 배치 및 좌/우 방향을 보고했으나 [직접 관찰 내역](../02-navigation-shortcuts/06_validator_observation_win-02.md)에 없는 세부 사항 및 선행 베타 종료를 가정하지 않는다. 0.3.0은 별도 시험을 수행한다.

## DS-001 — 입력 계약

같은 서비스 `com.ulanzi.ulanzistudio.opencode` 및 설치 폴더 `com.ulanzi.opencode.ulanziPlugin`, D200H `Keypad`, Windows. 기존 여덟 UUID 전부 및 이름/아이콘을 유지한다. `.previousTab`만 `Ctrl+Shift+Tab` 한 프레임, `.nextTab`만 `Ctrl+Tab` 한 프레임으로 바꾼다. 나머지 여섯 키 배열은 0.2.0 그대로. 새 액션은 아래 접미사 및 SDK `hotkey.keylist`를 사용한다.

| 요구 | 접미사 | 전송 순서 |
|---|---|---|
| R1 | `pageUp` | `PageUp` |
| R2 | `pageDown` | `PageDown` |
| R3 | `firstMessage` | `Home` |
| R4 | `lastUserMessage` | `Alt+End` |
| R5 | `previousUnreadTab` | `Alt+Shift+Up` |
| R6 | `nextUnreadTab` | `Alt+Shift+Down` |
| R7 | `nextAgent` | `Shift+Tab` |
| R8 | `recentModelReverse` | `Shift+F2` |
| R9 | `timeline` | `Ctrl+X` → `G` |
| R10 | `copyMessage` | `Ctrl+X` → `Y` |

OpenCode 기본키는 Conception의 공식 근거를 따른다. `PageUp`/`PageDown`과 여러 modifier 조합은 Studio에서의 실제 문자열 해석을 아직 확인하지 못했다. 한글/영문 조건은 문자 키에 안내하고 키맵이나 입력 모드를 조작하지 않는다. 읽지 않은 탭, 마지막 사용자 메시지의 `Alt` 없는 동일 기능 기본키는 문서에 없어 유지한다. 자원은 기존 구별 가능한 SVG 스타일, 별도 편집 UI는 없음.

## DS-002 — 기존 제한과 복사 효과

`app.js`의 고정 UUID→요청 배열에 추가한다. 알려진 `run`과 OPEN 소켓에서만 시작, 하나의 토큰, 2키 간격 120ms, send 제한 750ms, 동일 소켓·토큰 확인, SDK 오류/close/실패 시 종료, 겹친 입력 미큐잉 및 늦은 콜백 무시는 유지한다. 시퀀스 완료가 키 수신·동작 성공을 뜻하지 않는다. 탭 조합 실패 시 `Alt` 대체 또는 설정 조정을 자동으로 하지 않는다.

복사는 키 전송만 한다. 앱이나 관찰 도구는 클립보드를 읽거나 추가로 보내지 않고, 붙여넣기·전송·`Esc` 프레임을 만들지 않는다. 실제 확인은 사용자가 민감하지 않은 예시만 담긴 테스트 세션에서 OpenCode 기본 복사 키가 선택하는 메시지를 미리 식별하고 Windows 클립보드에서 확인한다. 로컬 빈 메모장에 수동 확인할 수 있으나 저장·서버 전송·비밀 캡처는 요구하지 않는다. Windows에 예상 내용이 없으면 실패/미관찰로 기록해 중단한다.

## DS-003 — 패키지·업그레이드·관찰

0.3.0 manifest, 런타임 manifest/lock 루트 버전 동기화, SDK와 npm 의존성 핀 그대로. 기존 빌더로 새 출력 경로에 재현 ZIP. 0.2.0 ZIP은 교체하지 않는다. 기준 ZIP 대비 폴더/서비스/기존 액션 8개 ID 및 자원 보존을 확인한다. 테스트 기대 매핑은 실제 앱에서 읽지 않고 승인 키 계약에 고정한다.

Linux 05의 18개는 실제 SDK에 `activeKeys`를 저장해 새 deckClient에서 읽어 확인하는 합성 슬롯이다. 표준 모의 라우팅은 유지하고 루프백에서만 서버가 받은 실제 프레임을 남긴다. D200H에 18개 물리 키가 동시에 필요하다는 요구는 아니다. Windows에서는 기존 배치 유지→일반 탭 두 개의 우선 확인→빈 키로 신규 액션을 순차 시험하고 원할 때만 원하는 키에 배치한다. 0.2.0 사본과 위치 기록, Studio 종료 후 단일 폴더 교체·복구, 다른 플러그인·프로필 유지. 사용자 Windows 해시 요청 없음.
