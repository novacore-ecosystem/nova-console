# 2026-12-006 SSO: sign in through the account service
- Status: done
- Created: 2026-12-20
- Done: 2026-12-21
- Commit: 56c8d64

## Goal
Console signs operators in with `POST /api/accounts/auth/login` (host accounts). The session reads permissions from the token; navigation and actions follow `ops:*` and tenancy permissions.

## Where
src/app/api/session/login/route.ts, src/services/auth, session and permission parsing, README and .env.example.

## Reuse check
Claims parsing is duplicated in four apps; see the foundation task for a shared helper.

## Notes
Direction: local-docs/platform/auth-consolidation.md. Needs the host operator account (task in the account service). Until then the root account of the account service signs in (system:root).

## Result
Session route calls /api/accounts/auth/login with identifier. Checked: tsc, lint. The console repo holds many unrelated uncommitted changes (package rename), left untouched. Not verified against a running backend.
