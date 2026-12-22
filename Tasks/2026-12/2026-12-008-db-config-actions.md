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
