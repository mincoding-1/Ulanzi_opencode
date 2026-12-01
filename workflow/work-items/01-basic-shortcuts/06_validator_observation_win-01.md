# Validator 관찰 — win-01

## 관찰 대상

- Phase 06 / WU-001. Main(Lead Engineer) 요청: [06_request_win-01.md](06_request_win-01.md).
- [승인 Plan 1의 Beta RUN 범위](02_plan.md#관찰과-완료): 비공개 파일 전달 및 사용자 직접 실기기 시험. [승인·권한 기록](_pipeline_state.json) 및 [05 통합 판단](05_integration_report.md)을 참조했다.
- 후보 1: `Ulanzi_opencode-0.1.0.zip`. [05 통합 판단](05_integration_report.md)에 기록된 SHA-256: `e789f70195ed70065b1fea8399c70b525c2be583c4f707c284eafc9b31a8b893`.
- 직접 관찰: Linux 호스트의 지정 ZIP과 사용자 응답 기록. 두 명령의 작업 디렉터리는 `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`이다. 간접 관찰 대상은 사용자 Windows 11 / Ulanzi Studio 3.4.16 / D200H 및 VS Code Remote의 OpenCode 통합 터미널이다.

## 실행 및 원문

| 순서 | 지정 명령 | 실행 | 시작·종료 | 종료 상태 | 원문·직접 제한 |
|---|---|---|---|---|---|
| 1 | `sha256sum /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/01-basic-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.1.0.zip` | 1회 | 첫 호출이 반환된 뒤 2번 시작. 시각 미표시. | 정상 반환, 종료 오류 표시 없음. 숫자 종료 코드 미표시. | 아래 stdout. Linux 서버 파일만 해시했다. |
| 2 | `cat workflow/work-items/01-basic-shortcuts/06_user_trial.md` | 1회 | 1번 반환 뒤 시작해 보고서 작성 전 반환. 시각 미표시. | 정상 반환, 종료 오류 표시 없음. 숫자 종료 코드 미표시. | stdout은 [06_user_trial.md](06_user_trial.md) 본문. Windows 실행 출력이 아니라 Main이 보존한 사용자 진술과 해시다. |

1번 stdout:

```text
e789f70195ed70065b1fea8399c70b525c2be583c4f707c284eafc9b31a8b893  /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/01-basic-shortcuts/lead-engineer/build-01/first/Ulanzi_opencode-0.1.0.zip
```

## 관찰 사실과 제한

- 사용자 제공 PowerShell `Get-FileHash` SHA-256은 `E789F70195ED70065B1FEA8399C70B525C2BE583C4F707C284EAFC9B31A8B893`이다. 대소문자를 무시하면 Linux 실측값 및 Phase 05에 기록된 값과 모두 일치한다. 사용자의 로컬 경로는 보존되지 않았다.
- 비공개 ZIP 전달 `OCCURRED`: Main이 제공한 [비공개 인계 기록](06_delivery.md)과 이후 사용자가 수령한 ZIP의 해시를 보고했다는 [응답 기록](06_user_trial.md)에 근거한다. Validator가 전달을 수행하거나 직접 관찰하지는 않았다.
- 사용자는 “세션, 모델, 에이전트 전부 기능이 동작했어”, “해당 목록이 열리고 자동으로 선택되지는 않았어”라고 보고했다. 이는 세 목록 열림과 자동 선택 없음에 대한 사용자 직접 사용 보고다. 사용자 기록에는 Esc/뒤로 가기 키에 관한 별도 의견도 있다.
- Windows는 간접 관찰에 한정된다. Main과 Validator는 Windows 화면을 직접 보거나 사용자 PC에 설치하거나 키를 실행하지 않았다. Validator가 Studio 감지, 키 배치 과정 또는 물리 키 입력 횟수를 별도로 직접 관찰하지 않았다.

## 미실행 및 보존

- 지정 명령 중 미실행 항목 없음. 재시도, Windows 접근, 설치·배포, 네트워크 사용, 소스·fixture 변경, 증거 복제 또는 정리 작업 없음.
- 새 실행 자료나 scratch는 생성하지 않았다. 기존 서버 ZIP은 [인계 기록](06_delivery.md)에 따라 Main이 최종 인계 이후 사용자가 사본을 확보하고 대체·보존 결정을 할 때까지 보관한다. 사용자 진술 원본은 위 Work 경로를 참조하며, 이 관찰 보고서는 지정 Work 경로에 보존한다.

요청 실행 완전성: `complete` (지정 명령 2개 각각 1회 실행).
