# 2026-12-008 Tenant service DB config: check connection, init DB, event list
- Status: pending
- Created: 2026-12-22
- Done: -
- Commit: -

## Goal
Per-service DB config shows a Check connection button; Init DB enabled only after a successful check; a modal lists re-runnable sync events. Root only. Postgres only for now; event list hidden for services with no events.

## Where
src/features/tenant (service config), services/tenant

## Reuse check
Blocked: needs backend endpoints (tenant 2026-12-004, account 2026-12-005). Console never calls Kafka itself.

## Notes
Pending until the backend contracts exist (frontend design is the contract: check -> persisted flag -> init -> event, list of events per service).

Progress 2026-12-22 (commits 528bc4f, 2890dec): Connections tab on tenant detail = write-only password field (never read back, cleared after save), Save (PUT connections) and Check connection (POST connections/check) with the result shown. typecheck and lint clean in WSL, i18n keys in en/vi/zh-CN.
LEFT: Init DB button and the sync-event modal (no backend yet: account 2026-12-005); a list of existing connections with their last check (no list endpoint: tenant 2026-12-006). Init must stay disabled until the stored check is Succeeded. Known: src/shared/i18n/dictionary.test.ts already fails on ~219 keys used without locale entries (not from this task).
