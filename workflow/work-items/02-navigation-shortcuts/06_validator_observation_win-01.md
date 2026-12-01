# Validator 관찰 — Phase 06 `win-01`

## 관찰 식별

- 요청: [06_request_win-01.md](06_request_win-01.md).
- 근거: [Plan 2](02_plan_attempt-002.md), [Plan 3: Windows 해시 방식 대체](02_plan_attempt-003.md), [Plan 3 독립 검토](02_plan_review_attempt-003.md), [사용자 승인 및 비공개 Beta RUN 기록](_pipeline_state.json).
- 최종 후보: [05 통합 기록](05_integration_report.md) 및 [06 전달 기록](06_delivery.md)이 가리키는 `Ulanzi_opencode-0.2.0.zip`. 파일 경로와 직접 측정한 해시는 아래에 기록한다.
- 직접 관찰 환경: Linux 호스트의 `sha256sum`, `cat`. 두 명령 모두 `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`에서 실행했다. 사용자 보고 대상 환경은 요청서에 명시된 Windows 11 / Ulanzi Studio 3.4.16 / D200H / VS Code 통합 터미널이다.

## 순서대로 실행한 명령과 직접 관찰

실행일은 2026-11-30이다. 두 명령 모두 각각 한 번 실행했고, 실행 도구가 정상 반환하여 아래 출력을 제공했다. 개별 시작·종료 시각 및 숫자 종료 코드는 도구 응답에 별도로 표시되지 않았다.

1. `sha256sum /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/02-navigation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.2.0.zip`

   ```text
   1dffea298c6bcd31f8cd04c5676fcd3cd7f389cc058aa7b8a7eeee68559eb74b  /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/02-navigation-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.2.0.zip
   ```

   이 Linux 서버 파일의 실측값은 05 통합 기록과 06 전달 기록에 적힌 값과 같다. Windows에 내려받은 파일의 바이트는 측정하지 않았다.

2. `cat workflow/work-items/02-navigation-shortcuts/06_user_trial.md`

   원시 출력 참조: [06_user_trial.md](06_user_trial.md) (2026-11-30 Lead Engineer가 남긴 사용자 보고). 직접 관찰한 것은 문서의 내용이며, 문서에 기록된 Windows 실행 자체는 직접 관찰하지 않았다.

## 보고된 작업 및 관찰 한계

| 항목 | 기록된 사실 및 출처 | 직접 관찰하지 못한 부분 |
|---|---|---|
| 비공개 전달 및 사용자 설치 | 서버 파일의 다운로드 안내는 [06 전달 기록](06_delivery.md)에 있다. 다운로드·설치는 사용자 보고상 `OCCURRED`: 사용자 기록의 “같은 ZIP, 배치 유지”는 안내받은 0.2.0 ZIP을 내려받아 압축을 풀어 설치했다는 출처 확인이다. | Windows 파일 해시나 바이트 일치, 다운로드·설치 화면을 독립 확인하지 않았다. |
| 전체 동작 | 사용자는 “테스트 진행했고 전부 잘 작동했어”라고 전체 결과를 보고했다. | 버튼별 시작 상태·결과, A/B/C 화면 및 B→A·B→C 개별 도착, VS Code 에디터 탭 불변 여부, 키 입력 횟수 등 개별 시험 자료는 제공되지 않았다. |
| 기존 세 배치 | “같은 ZIP, 배치 유지” 선택의 의미로, 0.1.0의 기존 세 버튼이 재배치 없이 남았다고 사용자 기록에 명시되어 있다. | 해당 배치나 버튼별 화면을 직접 보지 않았다. |
| 한글 입력 | 사용자는 한글 자판에서 새 OpenCode 세션 단축키 `Ctrl+X` 뒤 `N` 대신 `ㅜ`가 입력된다고 보고했다. 전체 동작 보고 이후에도 이 제약은 사용자 기록에 남아 있다. | Windows 입력이나 화면을 직접 관찰하지 않았다. |

미실행 요청 항목: 없음. Validator의 Windows 실행·설치·배포·외부 쓰기는 `NOT_ATTEMPTED`이며 요청 범위 밖이다. 재시험, 추가 명령, 임시 자료 생성 및 정리는 하지 않았다. 서버 ZIP은 기존 Main 소유 자료로, 최종 관찰·인계 및 참조 종료까지 보존하며 이 관찰에서 변경하거나 정리하지 않았다. 별도 Validator 실행 자료는 남기지 않았다.

요청 실행 완전성: `complete` (지정된 두 명령을 순서대로 각 1회 실행).
