# 빠른 시작

Node.js 22.13 이상의 LTS 버전과 Git, npm을 준비합니다. 앱 빌드에는 Vite 8을 사용하고 CI에서는 pnpm 10을 사용합니다. 아래 명령은 npm 기준입니다.

## 업무용 앱 시작하기

```bash
git clone https://github.com/yelog/antdv-next-admin.git
cd antdv-next-admin
npm ci
npm run dev:starter
```

[http://localhost:3000](http://localhost:3000)을 엽니다. Starter에는 로그인, 작업 공간, 조직 및 권한 관리, 시스템 관리와 직접 추가한 업무 모듈이 포함됩니다. 예제와 소개 페이지까지 보려면 `npm run dev`로 실행합니다.

개발용 모의 API와 정적 데모에서는 `admin` / `123456`으로 전체 기능을, `user` / `123456`으로 일반 사용자의 작업 공간을 확인할 수 있습니다.

## 네 가지 실행 모드

| 모드 | 명령 | 데이터와 출력 경로 |
| --- | --- | --- |
| 개발 `.env.development` | `npm run dev` | 모든 예제를 포함하며 기본적으로 Vite 개발용 모의 API 사용 |
| Starter `.env.starter` | `npm run dev:starter`, `npm run build:starter` | 개발 시 기본적으로 모의 API를 사용하고 빌드 후에는 실제 API에 연결. 기본 경로는 동일 출처의 `/api`이며 출력 경로는 `dist-starter/` |
| 전체 프로덕션 `.env.production` | `npm run build` | 실제 API에 연결. 배포 전 `VITE_API_BASE_URL` 예시 주소를 교체. 출력 경로는 `dist/` |
| 정적 데모 `.env.demo` | `npm run build:demo` | 브라우저에서 모의 API 사용. 출력 경로는 `dist/` |

## 개발 프록시로 백엔드 연결하기

프로젝트 루트에 `.env.starter.local` 파일을 만듭니다. 전체 개발 버전에서는 `.env.development.local`을 사용합니다. 대상 주소를 백엔드에 맞게 바꾸고 개발 서버를 다시 시작합니다.

```dotenv
VITE_USE_MOCK=false
VITE_DEMO_MODE=false
VITE_API_BASE_URL=/api
DEV_API_PROXY_TARGET=http://127.0.0.1:8080
```

`/api/users` 요청은 `http://127.0.0.1:8080/api/users`로 전달됩니다. 프록시가 `/api` 접두사를 유지하므로 대상 주소에는 프로토콜, 호스트, 포트만 입력합니다. 로그인 화면에서 데모 계정이 사라졌는지 확인합니다. `VITE_` 변수는 클라이언트에 노출될 수 있으므로 비밀 정보를 넣지 마세요.

## 빌드와 미리보기

`npm run type-check`로 타입을 검사합니다. Starter는 `npm run build:starter`로 빌드하고 `npm run preview:starter`로 확인합니다. 전체 버전과 정적 데모 모두 `dist/`에 출력되므로 `npm run preview`로 마지막에 빌드한 결과를 확인할 수 있습니다.

정적 미리보기에서는 개발 프록시와 개발용 모의 서버가 실행되지 않습니다. Starter를 배포할 때는 게이트웨이에서 `/api`를 백엔드로 전달하고 프런트엔드 경로에는 `index.html`을 반환하도록 설정합니다.

## API 응답으로 페이지 생성

전체 버전을 `npm run dev`로 실행하고 `/examples/generator`에서 익명화한 페이지 응답이나 OpenAPI 3 JSON을 붙여 넣습니다. 기본 키, 4개 언어의 표시 이름, 페이지 설정, 검색 조건과 권한을 확인합니다. 새로 분석한 샘플은 읽기 전용입니다. 쓰기 API를 확인한 후 편집을 활성화하고 설정 파일을 프로젝트 루트에 저장합니다.

```bash
npm run generate:page -- asset-alias.json
```

먼저 미리 보고 `--write`를 추가하여 파일을 생성합니다. 기존 파일은 유지됩니다. 생성한 페이지는 Starter에서도 동작합니다. 입력한 행은 Mock에 포함되므로 가상 데이터를 사용하세요. [페이지 생성 및 검증](https://github.com/yelog/antdv-next-admin/blob/main/docs/page-generator.md)

## 다음 단계

- [프로젝트 구조](/guide/project-structure)를 파악하여 코드 구성에 익숙해지기
- [라우팅 시스템](/guide/routing)을 읽고 페이지가 어떻게 구성되는지 이해하기
- [권한 시스템](/guide/permission)을 확인하여 권한 제어 방법 습득하기
- [Pro 컴포넌트](/components/pro-table)를 사용하여 비즈니스 페이지 빠르게 개발하기
