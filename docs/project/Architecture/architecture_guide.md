# Ulanzi_opencode — 아키텍처 가이드

[온톨로지](ontology.md) · [헌법](constitution.md)

## 시작 구조

- Ulanzi SDK의 JavaScript 플러그인 형식을 따른다. 패키지 매니페스트(`manifest.json`)는 진입점과 액션을 선언한다. 패키지 ID와 액션 ID는 아직 정하지 않았다.
- **Node.js 메인 서비스**가 Ulanzi 이벤트와 OpenCode 연동을 처리하고, **HTML Property Inspector**는 액션 설정을 담당한다. 이벤트 처리와 OpenCode 연동을 분리하는 방향으로 시작하되, 모듈 배치는 첫 기능 설계에서 정한다.
- Ulanzi Studio가 전달하는 이벤트와 설정은 공식 SDK 계약을 기준으로 삼는다. OpenCode 연결 방식(CLI·API 등), 연결 위치, 인증, 설정 보관, 버튼에 보여 줄 상태는 첫 기능의 요구에 맞춰 정하고 실제 호환성을 확인한다.

## Windows와 개발 서버의 경계

Ulanzi Studio 및 제품 플러그인의 첫 실행 대상은 Windows 11 PC다. 사용자는 VS Code Remote로 Linux 개발 서버에 접속해 VS Code에서 OpenCode를 사용한다. Windows 플러그인이 Linux 서버의 OpenCode와 통신하는 방식은 별도로 설계해야 한다. VS Code 원격 접속이나 시뮬레이터 포트 포워딩이 플러그인에 기존 OpenCode 세션 접근을 자동으로 제공하지 않는다. 첫 기능에 현재 사용 중인 세션 조작이 필요한지 먼저 확인하고, 필요한 경우 연결·인증과 세션 식별 방식을 정한다.

## 검증 경계

공식 SDK README는 프로토콜 2.1.2, Ulanzi Studio 3.0.11, Node.js 플러그인 런타임 v20을 안내한다. 실제 검증에 사용할 기기와 Studio 버전은 [제품 AGENTS](../../../AGENTS.md)의 환경 정보를 따른다. Linux 개발 호스트에서 시뮬레이터를 실행한 Node 버전은 Windows의 플러그인 런타임을 검증하지 않는다. 첫 기능에서 시뮬레이터 이벤트와 Windows 실기기 동작을 별도로 확인한다.

위 구조는 설계 기준이며, 구현·설치된 플러그인이나 기능이 있다는 뜻은 아니다. 환경 실행은 [제품 AGENTS](../../../AGENTS.md)를 참고한다.
