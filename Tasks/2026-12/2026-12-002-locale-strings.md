# 2026-12-002 Add en, vi and zh-CN strings for the new console texts
- Status: done
- Created: 2026-12-19
- Done: 2026-12-22
- Commit: -

## Goal
Every new key used by the dashboard, tenant, app and config pages exists in the three locale files.

## Where
src/shared/i18n/locales.

## Reuse check
-

## Notes
The user's uncommitted locale edits are in the same files; merge carefully.

Done 2026-12-22: 73 missing keys (not ~219) added to en, vi and zh-CN; the dictionary test and the whole suite pass (55/55). Two call keys were renamed because a key cannot be both a string and a group: `tenantApp.discard` -> `tenantApp.discardChanges`, `secret.*` -> `tenant.secret.*`.
