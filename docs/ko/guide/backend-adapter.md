# 실제 백엔드 연동

`create-antdv-next-admin@0.2.0` 이상으로 [생성한 Starter 및 Full](./getting-started#npm-create)과 원본 저장소에서 백엔드 어댑터와 `doctor`로 실제 API를 확인하세요. Minimal은 인증 기능을 포함하지 않습니다.

## 1. API 형식에 맞는 어댑터 선택

민감한 데이터를 제거한 로그인, 현재 사용자, 사용자 목록 응답을 대조하여 `VITE_BACKEND_ADAPTER` 값을 선택하세요.

| 어댑터 | API 형식 |
| --- | --- |
| `default` | 성공 코드 `200`, 토큰 `data.token`, 역할과 권한은 `code`가 있는 객체 배열입니다. 사용자 목록은 `current/pageSize`와 `list/total`을 사용합니다. |
| `custom` | 성공 코드 `0`, 메시지 `msg`, 토큰 `data.accessToken`, 역할과 권한은 문자열 배열입니다. 사용자 목록은 `page/size`와 `records/total`을 사용합니다. |
| `continew` | 동일 출처 게이트웨이를 통해 ContiNew Admin v4.2.0에 연결합니다. 먼저 [게이트웨이 요구 사항](#continew)을 확인하세요. |

`src/adapters/custom.ts`에서 `response`, `auth`, `pagination`, `users`, `dict`를 조정합니다. `auth.mapUser`에서 역할과 권한을 따로 변환하고, 서버가 명시적으로 부여한 사용자 조회 권한만 `system.user.view`에 매핑하세요. 누락된 권한에 와일드카드를 부여하지 마세요. 생성한 페이지는 공통 요청 계층에서 성공 코드를 처리하며 페이지와 필터 키는 개별 생성 설정을 따릅니다.

이 예시는 인증, 현재 사용자, 사전 및 사용자 목록에 적용됩니다. 사용자 수정, 역할 할당 또는 다른 관리 페이지를 사용하려면 실제 API 경로, 요청 본문과 권한을 확인하세요.

## 2. 개발 프록시 설정

아래는 `custom` 예시입니다. 독립 프로젝트와 원본 저장소의 `npm run dev`는 `.env.development.local`을, 원본 저장소의 `npm run dev:starter`는 `.env.starter.local`을 사용합니다. 수정한 후 개발 서버를 다시 시작하세요.

```dotenv
VITE_USE_MOCK=false
VITE_DEMO_MODE=false
VITE_API_BASE_URL=/api
DEV_API_PROXY_TARGET=http://127.0.0.1:8080
VITE_BACKEND_ADAPTER=custom
```

프록시는 `/api`를 유지하므로 대상에는 프로토콜, 호스트와 포트만 지정합니다. 개발용 모의 API와 정적 데모는 기본 어댑터를 사용합니다. `VITE_` 변수는 브라우저에 전달되므로 비밀 정보를 입력하지 마세요.

로그인 정보는 Mock 사용 여부, 어댑터 이름, API 기본 URL에 따라 구분됩니다. 이전 버전에서 업그레이드한 후에는 다시 로그인하세요. 개발 프록시 대상만 변경할 때는 먼저 로그아웃하세요.

## 3. 서비스에 연결하기 전에 로컬에서 확인

```bash
npm run doctor
npm run doctor -- --sample docs/examples/custom-responses.json
```

첫 번째 명령은 로컬 설정을 확인하고 두 번째 명령은 선택한 어댑터로 내장 `custom` 샘플을 검증합니다. 직접 준비한 JSON의 최상위 키에는 `login`, `user`, `dict`, `users` 중 하나 이상을 포함하세요. 각 값은 성공 코드를 포함한 응답 본문 전체입니다. 비어 있지 않은 가상 토큰과 테스트 데이터를 사용하세요.

원본 저장소의 Starter 모드는 `npm run doctor -- --mode starter`, 프로덕션 설정은 `npm run doctor -- --mode production`으로 확인합니다. 개발 프록시는 배포되지 않으므로 프로덕션 게이트웨이를 설정하세요.

오프라인 검증은 모의 API 사용 중에도 지정한 어댑터를 사용합니다. 연결 확인 전에 모의 API를 끄세요.

```bash
npm run doctor -- --probe
```

`--probe`는 Vite를 거치지 않고 설정된 API 또는 프록시 대상의 현재 사용자 API에 익명 GET 요청을 보냅니다. 로그인 정보는 보내지 않습니다. 401이나 403은 서버에 연결되었다는 의미입니다. 브라우저에서 로그인해 권한을 확인하세요. HTML이 반환되면 API 접두사와 게이트웨이의 대체 경로 규칙을 확인하세요.

## 4. 테스트 계정으로 검증

1. 로그아웃하고 `/organization/user`를 직접 엽니다. `system.user.view`가 있는 테스트 계정으로 로그인해 사용자 목록으로 돌아오는지 확인합니다.
2. 네트워크 패널에서 현재 사용자, 사전, 페이지 매개변수와 필터링된 전체 건수를 확인합니다. 다음 페이지, 빈 결과, 필터 초기화와 새로고침도 시험하세요.
3. 읽기 전용 계정에는 쓰기 동작을 표시하지 않고 서버에서도 권한을 확인합니다. 다음으로 [AI로 주문 페이지를 생성](./ai-workflows)하고 API 권한을 확인하세요.

## ContiNew v4.2.0 예시 {#continew}

`VITE_BACKEND_ADAPTER`를 `continew`로 변경하고 동일 출처의 `/api`를 유지합니다. [게이트웨이 안내](https://github.com/yelog/antdv-next-admin/blob/main/docs/continew.md)에 따라 캡차, 비밀번호 암호화, 테넌트 및 쿠키 기반 갱신을 처리하세요. 사용자 목록은 읽기 전용입니다. 공지 목록을 미리 보고 `system.notice.view`의 매핑을 확인한 뒤 파일을 생성하세요.

게이트웨이와 필요한 캡차 화면은 직접 준비하세요. 읽기 권한은 `system:user:list` → `system.user.view`, `system:notice:list` → `system.notice.view`로 매핑합니다. 어댑터를 전환한 후 ContiNew 샘플을 오프라인으로 검증하세요.

```bash
npm run doctor -- --sample docs/examples/continew-check.json
npm run generate:page -- --openapi docs/examples/continew-notices.json --path /system/notice --name notice --dry-run
```

[연동 가이드](https://github.com/yelog/antdv-next-admin/blob/main/docs/integration.md) · [테스트](./testing)
