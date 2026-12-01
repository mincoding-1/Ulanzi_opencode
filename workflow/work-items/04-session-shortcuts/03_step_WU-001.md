# Step 1 — 0.4.0 세션 바로가기

WU-001 · Lead Engineer 직접 설계/구현. [승인 Plan 2](02_plan_attempt-002.md) 및 [상속 Plan 1](02_plan.md), [검증 계약](03_validation_contract.md), [사용자 승인](_pipeline_state.json). 현재 제품 파일 36개가 [0.3.0 기준](../03-conversation-shortcuts/04_candidate_WU-001.sha256)과 일치. 기준 ZIP `b11e18b9580a08f64f14c7f9e41ffd67e7dd5f295115bb6d535dbf9de0ba0ca1`; 기준의 Linux 수용과 Windows 사용자 보고는 참고이며 새 후보 증거가 아니다.

## DS-001 — 액션과 전송

같은 `com.ulanzi.opencode.ulanziPlugin` 폴더, `com.ulanzi.ulanzistudio.opencode` 서비스, D200H Keypad/Windows 및 기존 18개 액션 선언·요청을 유지한다. 새 18개는 아래 안정된 접미사와 고정 요청 배열을 사용한다.

| 결과 | 액션 접미사 | `hotkey.keylist` 순서 |
|---|---|---|
| 기존 세션 탭 1–10 선택 | `tab1` … `tab10` | `Ctrl+1` … `Ctrl+9`, `Ctrl+0` 각각 한 프레임 |
| 닫은 OpenCode 탭 복구 | `reopenTab` | `Ctrl+Shift+T` |
| 최근 세션·프로젝트 열기 | `openRecent` | `Ctrl+O` |
| 현재 대화 검색 열기 | `findInSession` | `Ctrl+X` → `F` |
| 같은 모델의 변형 전환 | `cycleVariant` | `Ctrl+T` |
| OpenCode 상태 보기 | `showStatus` | `Ctrl+X` → `S` |
| OpenCode 사이드바 | `toggleSidebar` | `Ctrl+X` → `B` |
| OpenCode 터미널 패널 | `toggleTerminal` | `Ctrl+X` → `T` |
| 현재 세션 탭만 닫기 | `closeTab` | `Ctrl+X` → `W` |

선택 근거는 [공식 기본 키](https://opencode.ai/docs/cli/keybinds). 문서상의 `session.tab.select.1` … `.10`은 `ctrl+숫자`와 `<leader>숫자`를 함께 나열하고, `session.quick_switch.1` … `.9`는 `<leader>숫자`를 나열한다. 따라서 비문자, 비-Alt이면서 **공개 문서에서 빠른 슬롯과 충돌하지 않는** `Ctrl+숫자`를 우선한다. 로컬 `/home/ubuntu/.opencode/bin/opencode --version`은 v2.4.2다. 사용자의 실제 통합 터미널과 그 버전의 유효 바인딩·우선순위는 이 자료로 확정하지 않는다. V4의 실제 버전/모드·명령과 관찰을 분리한다. 검색의 `super+f`는 Windows의 시스템 modifier와 실제 VS Code 전달을 근거로 확인하지 못했으므로 영문 `Ctrl+X → F`를 우선한다. 키와 Studio 표기의 실제 해석은 미검증이다. 자동 대체키, 설정 변화, 다른 기능 매핑을 하지 않는다.

기존 한 시퀀스 토큰, 알려진 `run`/OPEN 소켓 한정, 콜백 후 120ms 간격 및 750ms 타임아웃, 동일 소켓·토큰 검사, 오류/close 취소, 늦은 콜백 무시 및 무큐잉·무재시도를 그대로 재사용한다. 탭 닫기나 복구는 키 요청일 뿐이며 앱에서 세션을 직접 삭제·생성하지 않는다. Esc·자동 입력·전송 없음.

## DS-002 — 패키지 및 확인

Studio/런타임 manifest와 lock 루트 `0.4.0`, SDK와 ws 핀 유지. 매핑·manifest와 구별되는 SVG 자원, 테스트 기대 목록과 Simulator 관찰기를 확장한다. 36개 고유 합성 배치에서 새 클라이언트가 실제로 읽은 슬롯만 사용한다. 기존 두 종류 전송 및 오류·활성 요청과 겹치는 지연 콜백 테스트를 유지한다. 0.3.0 비교 ZIP은 덮어쓰지 않고, 동일 폴더/기존 ID/키 회귀·두 독립 빌드 출력의 바이트·내부 버전을 확인한다.

Windows는 기존 배치를 재배치 없이 확인한 뒤 빈 키로 1~3 → 4~10 → 탭 닫기·재열기 → 기타 액션 순으로 시험한다. 번호별 **실제 운영 모드의 명령 구별 증거**를 요구하고, 명령 해석 증거가 없으면 빠른 슬롯 대상과 번호 탭이 다른 시험 상태를 사용한다. 같은 도착 표시만으로 추정하지 않는다. 둘 다 확보 못하면 미검증. 에디터 전환/앱 선점 또는 결과 불명 시 그 자리에서 반복하지 않는다. 비공개 ZIP 출처만 확인하며 Windows 해시는 없다. 설치/복구는 Studio 종료 후 해당 폴더 하나에 한정하며 필요하면 0.3.0으로 복원한다.
