# 빠른 시작

Node.js 22.18 이상의 LTS 버전과 npm을 준비합니다. Git은 저장소를 복제할 때만 필요합니다.

## 업무용 앱 시작하기 {#npm-create}

새 프로젝트를 만들 상위 디렉터리에서 다음 명령을 실행합니다. npm이 독립 실행형 도구 `create-antdv-next-admin`을 실행하므로 저장소를 복제할 필요가 없습니다. 사용 중인 레지스트리에 아직 패키지가 없다면 [소스에서 프로젝트를 생성](#from-source)하세요.

`create-antdv-next-admin@0.2.0`부터 Starter와 Full에 백엔드 어댑터, `doctor`, OpenAPI CLI가 포함됩니다. 아래 명령은 이 버전을 지정합니다. `npm create antdv-next-admin`을 실행해도 대화형으로 템플릿을 고를 수 있습니다.

```bash
npm create antdv-next-admin@0.2.0
```

안내에 따라 디렉터리, 템플릿, 기능을 선택합니다. 기본값을 사용하면 현재 디렉터리 아래에 `my-admin`을 만들고 `starter` 템플릿을 적용합니다. 새 디렉터리나 빈 디렉터리를 지정하세요.

디렉터리와 템플릿을 직접 지정할 수도 있습니다. 도구 옵션은 `--` 뒤에 입력합니다. 아래 예제에서는 `--i18n`으로 언어 전환을 활성화합니다.

```bash
npm create antdv-next-admin@latest my-admin -- --template starter --i18n
```

두 방법 중 하나로 프로젝트를 생성한 후 해당 디렉터리에서 의존성을 설치하고 개발 서버를 시작합니다.

```bash
cd my-admin
npm ci
npm run dev
```

다른 디렉터리 이름을 선택했다면 `my-admin`을 해당 이름으로 바꾸세요. 서버가 시작되면 [http://localhost:3000](http://localhost:3000)을 엽니다.

개발용 모의 API와 정적 데모에서는 `admin` / `123456`으로 전체 기능을, `user` / `123456`으로 일반 사용자의 작업 공간을 확인할 수 있습니다.

## 템플릿과 옵션

| 템플릿 | 포함 기능 |
| --- | --- |
| `minimal` | Vue, Vue Router, antdv-next와 기본 레이아웃. 인증 및 생성기 제외 |
| `starter` (기본값) | 로그인, 권한, Pro 컴포넌트, 조직·시스템 관리, 개발용 생성기, 모의 API 및 AI Skill. 기본 언어는 중국어입니다 |
| `full` | 모든 예제와 4개 언어, 차트, 편집기. 모의 API를 유지하면 `npm run build:demo` 사용 가능 |

Starter는 `--i18n`(4개 언어), `--charts`(ECharts 대시보드), `--editors`(TipTap, Milkdown, CodeMirror)를 선택할 수 있습니다. Full은 예제 실행에 세 가지 모두 필요합니다. 두 템플릿에서 `--no-mock`으로 실제 백엔드에 연결하거나 `--no-skills`로 에이전트 가이드를 제외할 수 있습니다.

```bash
npm create antdv-next-admin@latest ops -- --template starter --i18n --charts --no-mock
npm create antdv-next-admin@latest -- --help
```

## 소스에서 프로젝트 생성하기 {#from-source}

로컬 변경 사항이나 아직 배포되지 않은 템플릿을 사용하려면 Git으로 저장소를 복제합니다. 원본 저장소에는 의존성을 설치할 필요가 없습니다. `npm run create`로 대화식 설정을 시작하거나 아래 명령으로 저장소와 같은 상위 디렉터리에 Starter 프로젝트를 생성합니다.

```bash
git clone https://github.com/yelog/antdv-next-admin.git
cd antdv-next-admin
npm run create -- ../my-admin --template starter --i18n
cd ../my-admin
npm ci
npm run dev
```

## 원본 저장소의 네 가지 실행 모드

원본 저장소를 직접 실행하려면 먼저 저장소 루트에서 `npm ci`를 실행하세요.

| 모드 | 명령 | 데이터와 출력 경로 |
| --- | --- | --- |
| 개발 `.env.development` | `npm run dev` | 모든 예제를 포함하며 기본적으로 Vite 개발용 모의 API 사용 |
| Starter `.env.starter` | `npm run dev:starter`, `npm run build:starter` | 개발 시 기본적으로 모의 API를 사용하고 빌드 후에는 실제 API에 연결. 기본 경로는 동일 출처의 `/api`이며 출력 경로는 `dist-starter/` |
| 전체 프로덕션 `.env.production` | `npm run build` | 실제 API에 연결. 배포 전 `VITE_API_BASE_URL` 예시 주소를 교체. 출력 경로는 `dist/` |
| 정적 데모 `.env.demo` | `npm run build:demo` | 브라우저에서 모의 API 사용. 출력 경로는 `dist/` |

## 개발 프록시로 백엔드 연결하기

독립 Starter, Full 및 원본 저장소의 `npm run dev`에는 `.env.development.local`을 사용합니다. 원본의 `npm run dev:starter`에는 `.env.starter.local`을 사용합니다. 백엔드 주소를 설정하고 개발 서버를 다시 시작합니다.

```dotenv
VITE_USE_MOCK=false
VITE_DEMO_MODE=false
VITE_API_BASE_URL=/api
DEV_API_PROXY_TARGET=http://127.0.0.1:8080
```

`/api/users` 요청은 `http://127.0.0.1:8080/api/users`로 전달됩니다. 프록시가 `/api` 접두사를 유지하므로 대상 주소에는 프로토콜, 호스트, 포트만 입력합니다. 로그인 화면에서 데모 계정이 사라졌는지 확인합니다. `VITE_` 변수는 클라이언트에 노출될 수 있으므로 비밀 정보를 넣지 마세요.

## 빌드와 미리보기

독립 프로젝트에서는 `npm run type-check`, `npm run build`, `npm run preview`를 실행합니다. 출력 경로는 `dist/`입니다. 원본 저장소에서 `npm run build:starter`와 `npm run preview:starter`는 `dist-starter/`를 사용합니다. 전체 버전과 정적 데모는 `dist/`를 공유합니다.

정적 미리보기에서는 개발 프록시와 개발용 모의 서버가 실행되지 않습니다. Starter를 배포할 때는 게이트웨이에서 `/api`를 백엔드로 전달하고 프런트엔드 경로에는 `index.html`을 반환하도록 설정합니다.

## API 응답으로 페이지 생성

원본 저장소 또는 독립 Starter 프로젝트에서 `npm run dev`를 실행하고 로그인한 뒤 `/examples/generator`를 엽니다. 독립 Starter에서는 개발할 때만 이 페이지가 표시됩니다. 원본 저장소의 `dev:starter` 모드에서는 표시되지 않습니다. 선택한 값이 설정 파일과 생성된 모의 데이터에 들어가므로 익명화한 예제를 사용하세요.

1. **주문 OpenAPI 사용해 보기**를 눌러 `orders-openapi.json`을 불러옵니다. `/orders`에서는 `data` 아래의 `records`와 `total`을 확인합니다. `/returns`로 바꾸고 **필드 인식**을 누르면 루트의 `rows`와 `total`을 볼 수 있습니다. 페이지 단위 응답이나 GET 200 응답에 JSON 예시 또는 간단한 스키마가 있는 OpenAPI 3 문서를 붙여 넣어도 됩니다.
2. 값이 바뀌지 않는 최상위 기본 키, 시작 페이지, 페이지 및 검색 매개변수, 필터 적용 후 전체 건수와 4개 언어의 표시 이름을 확인합니다. 생략 가능한 필드와 `null`을 허용하는 필드, 날짜, 금액, 이미지를 인식하며 열거형과 사전도 지정할 수 있습니다. `customer.name` 같은 중첩 필드는 읽기 전용이며 배열은 기본적으로 건너뛰며 개수만 표시할 수도 있습니다. 필드 이름 옆의 체크를 해제하면 설정에서 예시 값도 빠집니다.
3. 필드를 다시 인식할 때마다 읽기 전용으로 돌아갑니다. POST, PUT, DELETE API와 권한을 확인한 후 편집할 최상위 필드를 선택합니다. `/orders`로 돌아가 필드를 다시 인식하고 설정을 프로젝트 루트에 `orders.json`으로 저장합니다.

```bash
npm run generate:page -- orders.json
npm run generate:page -- orders.json --write
```

첫 번째 명령으로 미리 보고 두 번째 명령으로 페이지, 라우트와 번역 모듈, API, 테스트를 생성합니다. 기존 파일을 덮어쓰지 않습니다. 모의 API를 사용하면 파일 두 개가 더 생성되므로 개발 서버를 다시 시작합니다. `--no-mock`으로 만든 프로젝트에서는 네 파일만 생성하며 실제 백엔드에 연결해야 합니다. [페이지 생성 및 검증](https://github.com/yelog/antdv-next-admin/blob/main/docs/page-generator.md)

## OpenAPI로 주문 페이지 미리보기

원본 저장소 또는 새 Starter 및 Full 프로젝트 루트에서 실행합니다. 로그인은 필요 없습니다. 초기화 도구를 업그레이드해도 기존 프로젝트는 변경되지 않습니다. `doctor` 또는 `--openapi`가 없다면 위에서 다운로드한 설정 파일을 사용하세요.

```bash
npm run doctor
npm run generate:page -- --openapi src/views/examples/generator/orders-openapi.json --path /orders --name order --dry-run
```

[doctor로 백엔드 설정을 확인](./backend-adapter)하고 [AI 개발 절차](./ai-workflows)에 따라 API, 권한과 생성할 파일을 검토하세요. 미리보기는 프로젝트 파일을 변경하지 않습니다.

## 다음 단계

- [프로젝트 구조](/guide/project-structure)를 파악하여 코드 구성에 익숙해지기
- [라우팅 시스템](/guide/routing)을 읽고 페이지가 어떻게 구성되는지 이해하기
- [권한 시스템](/guide/permission)을 확인하여 권한 제어 방법 습득하기
- [Pro 컴포넌트](/components/pro-table)를 사용하여 비즈니스 페이지 빠르게 개발하기
