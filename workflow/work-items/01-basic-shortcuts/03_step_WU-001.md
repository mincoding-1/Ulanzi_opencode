# Step 1 — D200H 기본 OpenCode 단축키

Target Work Unit: WU-001 · 설계: Lead Engineer, 직접 구현 예정.

기준: [승인된 Conception 1](01_conception.md), [Plan 1](02_plan.md), [Plan 독립 검토](02_plan_review.md), [검증 계약](03_validation_contract.md). 사용자는 Plan 1 및 비공개 Windows 베타 범위를 제시한 직후 “승인할게 진행해”라고 답했다(2026-11-29; [Work 기록](_pipeline_state.json)). 제품 루트에는 현재 기준 문서와 Work 기록만 있다.

## DS-001: 앱과 키 계약

Windows용 JavaScript `Keypad` 액션 셋을 `com.ulanzi.opencode.ulanziPlugin` 폴더 하나로 만든다. Studio 서비스 UUID `com.ulanzi.ulanzistudio.opencode`, 액션 UUID는 그 뒤에 각각 `.sessions`, `.models`, `.agents`를 붙인다. SDK 예제와 `manifest.md`의 4/5 세그먼트 및 상대 리소스 경로를 따른다. `Devices`에 `D200H`, OS에 Windows를 명시한다. 기능에 설정 입력이 없으므로 Property Inspector는 생략한다. 세 액션의 표시 이름과 상태·아이콘을 구별하되 별도 테마 또는 레이아웃은 만들지 않는다.

`run`에서만 `message.uuid`로 알려진 액션을 선택한다. 버튼 이름과 UUID 끝 부분의 고정 순서는 sessions=`Ctrl+X` 후 `L`, models=`Ctrl+X` 후 `M`, agents=`Ctrl+X` 후 `A`다. `keydown`, `keyup`, `add`, 알 수 없는 UUID 및 핸들러 인자 없는 호출로 키를 보내지 않는다. `Enter`, `Ctrl+P`, 확인이나 추가 시퀀스는 없다. Studio의 프로토콜 응답용 `code` 필드는 성공 확인이 아니다.

## DS-002: Windows 전달과 실패 경계

공식 `common-node` 핀 `112bd13a7ff9d45bd68656f7e069fd61851d1812`의 `libs/ulanziApi.js` 및 직접 상대 의존(상수·유틸)만 라이선스/출처와 함께 묶는다. 런타임 WebSocket 의존은 제품 런타임 매니페스트·npm lock에서 고정하고 패키지에 포함한다. Windows에서 별도 설치는 요구하지 않는다. Node 20 문법/API를 사용한다. SDK의 호스트 인자/등록/`onRun`/`hotkey()`를 사용한다. 공식 소스 `send`는 실제 OPEN 소켓에서 `cmd`, `uuid`, `key`, `actionid`를 직렬화하고 `hotkey`는 `keylist` 문자열을 추가한다. Simulator의 `send`는 이름이 지정된 액션 UUID를 메인 서비스로 라우팅한다.

서로 다른 두 `hotkey` 요청에 짧은 간격(초기 120ms, 현장 확인에 따라 조정)을 두고, 한 시퀀스가 진행 중일 때 새 `run`은 큐잉하지 않는다. 리더 전송 전과 후속 키 전송 시 현재 같은 SDK 소켓이 OPEN인지 확인한다. 도중 연결이 끊기면 남은 키를 취소한다. 전송 오류나 결과 불명확 상태에서 자동 재시도/보정 키를 보내지 않는다. 확인된 Studio API는 단일 `keylist` 키 요청까지만이며, 리더와 단일 문자가 Windows 11의 포커스된 원격 터미널에서 전달·해석되는지는 **미검증**이다. 네이티브 입력 도구 설치나 포커스 제어로 우회하지 않는다. 사용자 사전 조건은 열린 다른 대화상자가 없고 기본 키맵의 OpenCode 통합 터미널에 포커스가 놓여 있는 것이다. 포커스는 확인·조작할 수 없으니 배치/안내에서 사전 조건을 알린다.

## DS-003: 빌드와 검증

초기 제품 경로: `plugin/com.ulanzi.opencode.ulanziPlugin/`에 매니페스트·애셋·JS 서비스, `scripts/`와 `test/`에 빌드·관찰 도구 및 테스트. 빌드는 잠긴 런타임 의존성과 필요한 파일만 모아 Studio 플러그인 폴더를 포함한 ZIP과 SHA-256을 산출한다. ZIP은 **전달용 컨테이너**이며 Studio가 ZIP 자체를 인식한다는 계약이 아니다. 사용자가 지정된 플러그인 설치 폴더로 풀어 설치하는 경로를 안내한다. Windows의 실제 폴더/설치 조작은 06에서 검증되고 없거나 충돌하면 사용자에게 정확한 상태를 확인한다. 다른 플러그인/프로필은 덮어쓰지 않는다.

Simulator 일반 UI/서버는 `hotkey`를 처리하지 않는다([Plan Review](02_plan_review.md)). 격리된 공식 SDK 시뮬레이터 복사본을 루프백에만 열고 플러그인 WebSocket이 실제로 보낸 프레임을 서버 수신에서 관찰한다. 관찰 훅은 결과를 전달하거나 입력으로 되돌리지 않고 시뮬레이터 라우팅을 유지한다. 패키지 목록에서 세 항목을 확인하고 deckClient로 각 `add`/`run`을 보내는 실제 소켓을 사용한다. 관찰한 `hotkey` 요청을 액션별로 연결하며 Windows 키는 발생시키지 않는다. 최종 빌드는 05 관찰과 06 실기기에서 해시로 연결한다.

권한: 제품 개발 및 격리 Linux 검사, 비공개 베타 파일 전달만. Git 커밋·푸시, Windows 원격 조작, 공유 서비스 설정, 비밀은 대상 아님.
