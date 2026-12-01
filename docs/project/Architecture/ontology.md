# Ulanzi_opencode — 온톨로지

`Ulanzi_opencode`는 Ulanzi 키와 다이얼에서 OpenCode 편의 기능에 접근할 수 있도록 만드는 Ulanzi Studio 플러그인이다. OpenCode 자체, Ulanzi Studio, Ulanzi 기기 펌웨어를 대체하지 않는다.

| 용어 | 의미 |
|---|---|
| 액션 | Ulanzi Studio에서 사용자가 키나 다이얼에 배치할 수 있는 플러그인 기능. 지원 컨트롤러와 첫 액션 목록은 미정이다. |
| 액션 인스턴스 | 액션을 특정 컨트롤에 배치한 개별 항목. 같은 액션을 여러 곳에 배치할 수 있으며 SDK의 `context`로 구별한다. |
| Property Inspector | Ulanzi Studio에서 액션 설정을 편집하는 HTML 화면. OpenCode의 설정 화면은 아니다. |
| OpenCode 대상 | 액션이 참조하거나 조작하는 OpenCode의 세션·인스턴스 등의 대상. 선택 및 연결 방식은 아직 정하지 않았다. |

기기 입력은 Ulanzi Studio가 플러그인에 전달한다. 플러그인은 액션에 대응하는 OpenCode 동작을 연결한다. 기기의 입력, 플러그인에 전달된 이벤트, OpenCode에서 실제로 일어난 결과는 서로 구분한다.
