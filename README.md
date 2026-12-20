# nova-console
Platform Operator Console for tenants, apps, subscriptions, root permission scope, storage quotas, and notifications

## What it is for
The internal tool of the NovaCore operators. They create tenants (customers), decide which apps and which permissions each tenant gets, manage subscriptions and quotas, and watch platform health such as dead letters.

## Scope
**Owns:** tenants, apps and tenant-apps, the root permission scope (the ceiling) of each tenant, subscriptions, localization, dead letters, platform settings.
**Does not own:** the daily team and role administration of a tenant (`nova-account`), any customer-facing work such as content, support or AI context (`nova-wcm`, `nova-cs`, `nova-ai-studio`).

## Place in NovaCore
Control plane. Used only by operators. Talks to the tenant service and related platform services through the gateway. The permissions it grants to a tenant are the upper limit that `nova-account` can delegate to users.
Status: In progress.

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
