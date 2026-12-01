# Ulanzi_opencode 개발 진입점

- OpenCode 시작 위치(호스트): `/home/ubuntu/dev/Ulanzi_Plugins/opencode`
- 제품 및 검증된 독립 Git 루트: `/home/ubuntu/dev/Ulanzi_Plugins/opencode/project`
- 제품 Work 경로: `workflow/work-items/` (제품 루트 기준).
- 활성 프로필: `docs/AI_coding_profiles/Coding_OpenCode_Profile.md` (호스트 기준).
- [제품 기준과 승인 상태](docs/project/Architecture/README.md)를 열고 [온톨로지](docs/project/Architecture/ontology.md) → [헌법](docs/project/Architecture/constitution.md) → [아키텍처 가이드](docs/project/Architecture/architecture_guide.md)를 직접 읽는다. 승인 상태는 제품 기준 진입점이 소유한다.
- 사용자 자료: `/home/ubuntu/사진/`, `/home/ubuntu/비디오/`, `/home/ubuntu/문서/`, `/home/ubuntu/음악/`, `/home/ubuntu/다운로드/`. 사용자가 지정한 자료만 연다.
- 제품 Git의 `origin`: [mincoding-1/Ulanzi_opencode](https://github.com/mincoding-1/Ulanzi_opencode). 저장된 URL은 `https://github.com/mincoding-1/Ulanzi_opencode.git`이며, 개발 서버의 기존 Git 설정이 이를 SSH 별칭 `github-coding`으로 변환한다. 커밋·푸시·배포는 승인되지 않았다. Git 작업 전 제품 루트가 실제 Git 최상위인지 확인한다.

## Linux 개발 환경

사용자 PC는 Windows 11이고, VS Code Remote로 이 Linux 개발 서버에 접속한다. OpenCode 확장 패널이 아니라 **VS Code 통합 터미널에서 `opencode`를 직접 실행**해 사용한다. 개발과 시뮬레이터 실행은 Linux 서버에서, Ulanzi Studio와 실기기 검증은 Windows 쪽에서 진행한다. 사용자가 알려 준 실기기 검증 환경은 **Ulanzi D200H / Ulanzi Studio 3.4.16**이다. 해당 조합에서 플러그인을 실행해 보지는 않았다.

호스트의 공식 SDK 체크아웃은 `.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/`에 있다(호스트 기준). 제품 Git에는 포함되지 않는다. 시뮬레이터 의존성은 공식 SDK의 `UlanziDeckSimulator/package.json`과 `package-lock.json`에서 설치했다. 제품 런타임은 `plugin/com.ulanzi.opencode.ulanziPlugin/package.json` 및 npm lock을 사용한다. 호스트의 Bun/Python 의존성은 이 제품의 의존성이 아니다.

제품 Git 루트에서 `bash scripts/build.sh <새-출력-경로>`로 ZIP을 만들고, 해당 ZIP을 푼 폴더를 `TEST_PLUGIN`으로 지정해 `/home/ubuntu/.local/bin/node --test test/shortcuts.test.mjs`로 확인한다. 출력과 추출 경로는 호스트 `.work/` 내 사용 중이 아닌 경로를 사용한다. [Windows 설치 안내](docs/usage.md)는 호환성 검증을 대신하지 않는다.

```sh
cd /home/ubuntu/dev/Ulanzi_Plugins/opencode/.work/ulanzi-opencode-setup/project-foundation/run-01/sdk/UlanziDeckSimulator
export PATH="/home/ubuntu/.local/bin:$PATH"
/home/ubuntu/.local/bin/node --version   # 관측값 v24.21.0
/home/ubuntu/.local/bin/npm --version    # 관측값 11.19.0
# 이 시뮬레이터 의존성을 다시 설치할 필요가 생긴 경우에만:
/home/ubuntu/.local/bin/npm ci --ignore-scripts --no-audit --no-fund
/home/ubuntu/.local/bin/node app.js
```

서버의 시뮬레이터 주소는 `http://127.0.0.1:39069/`다. Windows 브라우저에서 열려면 VS Code 원격 창의 **Ports**에서 서버 포트 `39069`를 포워딩한 뒤 표시된 로컬 주소를 연다. Windows 쪽 포트가 이미 사용 중이면 표시된 주소의 포트가 다를 수 있다. Windows에서의 포워딩은 아직 검증하지 않았다. 이 SDK 작업 복사본의 `app.js`만 `127.0.0.1`에 바인딩하도록 수정했다. 재생성 시에도 실행 전에 루프백 바인딩을 확인하며 외부에 공개하지 않는다. 업스트림 서브모듈은 글로벌 Git 설정 변경 없이 명령 한정 HTTPS 변환으로 내려받았다. 기준 커밋은 [제품 기준](docs/project/Architecture/README.md)에 있다.

실제 확인: `node --check app.js`, HTTP 홈 응답, `/deckClient` WebSocket 연결, 루프백 리스너. 체크 후 서버를 종료했다. 브라우저에서 액션을 실행하거나 Windows Studio/기기/OpenCode와 통합한 것은 아니다. SDK가 안내하는 제품 런타임 Node.js v20은 확인하지 않았다.

SDK 작업 복사본과 설치 결과는 첫 액션 개발에 재사용할 수 있도록 남겨 둔다. 인수할 Main이 소유하며, 다른 검증 환경으로 교체되거나 더 이상 참조되지 않는 것이 확인되면 해당 실행 자료를 정리한다. 로그와 HTML 응답은 같은 실행 경로 내 설정 진단 자료이며 제품 기능의 증거가 아니다.
