# 2026-12-007 Split render and logic into use<Name> hooks
- Status: in-progress
- Created: 2026-12-20
- Done: -
- Commit: -

## Goal
Every component file with logic gets a sibling `use<Name>.ts` hook that holds state, effects, queries and handlers; the component only renders. Rule: nova-core local-docs/platform/frontend-ui-logic-split.md.

## Where
Components with 3 or more hook calls first, then smaller ones when they hold logic. Providers and `app/` layout files are left alone.

## Reuse
No new shared code; hooks live beside their component.

## Notes
Behavior must not change. typecheck, lint and tests pass before commit.

## Progress 2026-12-21
Not started: the working tree holds about 170 uncommitted files of the owner (package rename), including AdminShell and TenantFilters. Split after that work is committed.
