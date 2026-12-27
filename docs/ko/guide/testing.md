# 테스트

## 업무 프로젝트 검증

의존성을 설치한 후 원본 저장소 또는 독립 Starter 및 Full 프로젝트에서 다음 명령을 실행합니다. Minimal은 마지막 세 명령을 지원합니다.

```bash
npm run test:unit:run
npm run type-check
npm run lint
npm run build
```

Vitest는 Node.js 환경에서 `tests/unit/**/*.spec.ts`를 실행합니다. 주문 페이지를 생성한 뒤 `npm run test:unit:run -- tests/unit/order-generated.spec.ts`로 페이지 매개변수와 필터를 검증할 수 있습니다. 생성된 테스트는 요청 계층을 모의 처리하므로 [실제 API의 응답과 권한](./backend-adapter)도 별도로 확인하세요.

## 원본 저장소에서 전체 회귀 테스트 실행

```bash
npm run test:build
npx playwright install --only-shell chromium
npm run test:e2e
```

- `test:build`는 Node.js로 프로젝트 초기화 도구, 페이지 생성, Starter와 프로덕션 로그인 화면의 빌드 결과를 검사합니다. 초기화 도구만 확인하려면 `npm run test:create`를 사용하세요.
- Playwright를 처음 실행하기 전에 Chromium을 설치합니다. 독립 프로젝트에는 원본 저장소의 Playwright 테스트가 포함되지 않습니다.
- `playwright.config.ts`는 엄격한 모의 응답 검사를 적용한 정적 데모를 빌드한 후 `http://127.0.0.1:4177`에서 미리보기를 시작합니다. 이 포트를 비워 두세요. Playwright 기본 동시 실행 설정으로 로그인 후 이동, 권한, 대시보드와 표 동작을 검증합니다.

## 실패 원인 확인

로그인 후 이동 테스트만 다시 실행하려면 다음 명령을 사용합니다.

```bash
npm run test:e2e -- tests/e2e/login-redirect.spec.ts
```

`node_modules/.cache/antdv-e2e-results/`에서 실패한 테스트의 `trace.zip`을 찾아 `npx playwright show-trace <파일 경로>`로 열면 요청, 화면과 검증 내용을 확인할 수 있습니다. 공유하기 전에 민감한 정보가 있는지 확인하세요.

CI의 [Build 워크플로](https://github.com/yelog/antdv-next-admin/blob/main/.github/workflows/build.yml)는 Node.js 22와 pnpm 10을 사용합니다.
