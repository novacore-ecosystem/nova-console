# 2026-12-009 Sensitive config fields: masked, locked, send only when changed
- Status: open
- Created: 2026-12-22
- Done: -
- Commit: -

## Goal
Tenant and app-tenant configuration never show or resend secrets: masked value locked, new value entered twice, only changed secrets in the request.

## Where
src/features/tenant, src/features/tenant-app config forms

## Reuse check
Uses frontend-foundation 2026-12-002 and frontend-nextjs 2026-12-001.

## Notes
Depends on backend returning masked values (tenant 2026-12-006).
