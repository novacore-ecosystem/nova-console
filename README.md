# nova-console

Operator console of NovaCore (Next.js): platform dashboard, tenants, apps and tenant-apps, per-app configuration, storage quotas and notifications. It talks to the backend only through the API gateway.

## Stack
Next.js App Router, React Query, react-hook-form and zod, `@novacore/frontend-foundation` and `@novacore/frontend-next-shadcn` (linked with `file:` until they are consumed from the registry).

## Layout
- `src/app`: routes; `src/app/api/[...path]` proxies `/api/*` to the gateway, `src/app/api/session/*` keeps the operator token in an httpOnly cookie
- `src/features/<name>`: screens and their hooks; `src/services/<name>`: gateway clients
- `src/shared`: layout, forms, i18n (`en`, `vi`, `zh-CN`), API client

## Run
```bash
yarn install
cp .env.example .env     # API_BASE_URL points at the gateway
yarn dev
```
Sign in with an operator account of the tenant service. Checks: `yarn typecheck`, `yarn test`, `yarn lint`, `yarn build`.

## Tasks
Open and done work is tracked in `Tasks/README.md`.
