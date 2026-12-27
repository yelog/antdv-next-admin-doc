# AI로 업무 페이지 개발

`create-antdv-next-admin@0.2.0` 이상으로 [생성한 Starter 및 Full](./getting-started#npm-create)과 원본 저장소에서 `--openapi`로 페이지를 생성할 수 있습니다. Minimal에는 생성기가 없습니다. `--no-skills`로 Skill 파일을 제외해도 CLI는 사용할 수 있습니다.

## 미리보기 요청

코딩 도우미에 다음 작업을 요청해 보세요. 미리보기, 설정과 모의 응답에 샘플 값이 포함될 수 있으므로 민감한 정보를 제거한 로컬 OpenAPI 3 JSON만 사용하세요.

> `.agents/skills/antdv-next-admin/SKILL.md`를 읽고 프로젝트 생성기로 `src/views/examples/generator/orders-openapi.json`의 GET `/orders`에서 읽기 전용 주문 페이지 `order`를 미리 보여 주세요. 생성할 파일, 기본 키, 필터, 제외된 필드와 필요한 권한을 정리해 주세요. 아직 파일을 변경하지 마세요.

```bash
npm run generate:page -- --openapi src/views/examples/generator/orders-openapi.json --path /orders --name order --dry-run
```

기본 동작은 미리보기입니다. `id`가 변하지 않는 고유 값인지, `page/size`가 1페이지부터 시작하는지, `status`를 API에 전달하고 전체 건수는 `data.total`에서 가져오는지 확인합니다. 기본 키는 `--key 필드명`으로 지정할 수 있습니다. 목록은 `data.records`에 있으며 `customer.name` 같은 중첩 필드는 읽기 전용입니다. 쓰기 API가 있어도 OpenAPI에서 직접 생성하는 페이지는 읽기 전용입니다.

## 검토 후 생성

매핑이 정확하다면 미리보기 명령의 `--dry-run`을 `--write`로 바꿉니다. 먼저 필드, 권한 또는 다국어 이름을 편집하려면 대신 아래 설정 파일을 사용합니다. 두 방식 중 하나만 선택하세요.

```bash
npm run --silent generate:page -- --openapi src/views/examples/generator/orders-openapi.json --path /orders --name order --print-config
```

출력된 JSON을 새 `order.json` 파일로 저장하고 검토 및 편집한 뒤 다음 명령을 실행합니다. 명령 하나에 `--print-config`, `--dry-run`, `--write` 중 하나만 지정할 수 있습니다.

```bash
npm run generate:page -- order.json --dry-run
npm run generate:page -- order.json --write
npm run test:unit:run -- tests/unit/order-generated.spec.ts
npm run type-check
npm run lint
```

페이지, 라우트와 번역 모듈, API 및 테스트가 생성됩니다. 모의 API를 포함한 프로젝트에서는 모의 파일 두 개도 생성합니다. 파일이 이미 있다면 차이를 확인하고 기존 소스를 직접 수정하세요. 개발 서버를 다시 시작한 뒤 `system.order.view` 권한으로 `/system/order`를 엽니다. 내장 모의 데이터에서 `paid`로 필터링하면 `SO-101`만 표시됩니다.

## 후속 작업과 검증

> 주문 요청은 HTTP 200을 반환하지만 표가 비어 있습니다. `npm run doctor`를 실행하고 민감한 정보를 제거한 응답과 `src/api/order.ts`의 `loadRows`를 대조하세요. 성공 코드, `data.records`, `data.total`, `system.order.view` 중 처음으로 일치하지 않는 항목을 알려 주세요. 기존 권한 검사는 유지하세요.

- **기존 페이지**　기존 소스에서 검색 항목을 수정하고 `search.formItems` 순서를 유지하며 요청 매개변수도 확인하도록 요청하세요.
- **복잡한 폼**　부서와 구성원 API 및 검증 규칙을 제공합니다. 부서 변경 시 유효하지 않은 구성원을 지우고 빠른 전환, 기존 값 채우기와 저장 실패 후 재시도를 검증하세요.
- **문제 해결**　권한 부족, 잘못된 매핑과 정상적인 빈 목록을 구분하고 실제 실행한 테스트 결과를 요청하세요. 생성 테스트는 요청 계층을 모의 처리합니다. `--no-mock`을 사용한다면 [실제 백엔드 검증](./backend-adapter)도 진행하세요.

[에이전트 가이드](https://github.com/yelog/antdv-next-admin/blob/main/docs/ai-workflows.md) · [생성기 사용법](https://github.com/yelog/antdv-next-admin/blob/main/docs/page-generator.md) · [테스트](./testing)
