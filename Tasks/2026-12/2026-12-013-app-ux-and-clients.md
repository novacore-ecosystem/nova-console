# 2026-12-013 Apps: create popup, created date, per-section edit, operational split, client keys
- Status: open
- Created: 2026-12-23
- Done: -
- Commit: -

## Goal
1. Create app opens a popup.
2. List shows the created date.
3. Detail: per-section gear for edit instead of a page-level edit mode.
4. Operational tab: split into config groups that can each become a tab; groups fill the width (grid) with clear gaps.
5. App and tenant-app client keys: list, create, revoke and copy the public key, so a hosted app can put it in its env and sign in scoped to that tenant, app and client.
6. System flag on apps (backend, see tenant-service task): show a badge, hide delete, disable instead.

## Where
- features/app, features/tenant-app (ConfigTabs, operational-panel), services/app, services/tenant-app.

## Reuse check
- Backend already has CreateAppClient, RevokeAppClient, CreateTenantAppClient, RevokeTenantAppClient; only the UI is missing.

## Notes
- Login scoping: the account service already resolves the tenant from X-Tenant-Client-Key. The console must not send the key unless set.
