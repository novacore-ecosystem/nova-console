# 2026-12-008 Tenant service DB config: check connection, init DB, event list
- Status: done
- Created: 2026-12-22
- Done: 2026-12-22
- Commit: 0098d6f, 3c5bd2d, sync events modal commit

## Goal
Per-service DB config shows a Check connection button; Init DB enabled only after a successful check; a modal lists re-runnable sync events. Root only. Postgres only for now; event list hidden for services with no events.

## Where
src/features/tenant (service config), services/tenant

## Reuse check
Done: backend endpoints exist. Console never calls Kafka itself.

## Notes
Backend contracts exist (tenant 004-006, account 005-006).
Progress 2026-12-22 (commits 528bc4f, 2890dec): Connections tab on tenant detail = write-only password field (never read back, cleared after save), Save (PUT connections) and Check connection (POST connections/check) with the result shown. typecheck and lint clean in WSL, i18n keys in en/vi/zh-CN.
DONE 2026-12-22: Init DB button (disabled until every stored check is Succeeded), connection list with last check, sync events dialog (GET /accounts/admin/tenants/{id}/sync-events, hidden when the list is empty; account service lists tenant-initialize). Re-run is the Initialize button, which is idempotent upsert.
Known: src/shared/i18n/dictionary.test.ts already fails on ~219 keys used without locale entries (not from this task).
