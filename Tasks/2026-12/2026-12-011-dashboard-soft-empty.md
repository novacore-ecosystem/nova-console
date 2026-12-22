# 2026-12-011 Dashboard load failures render as a soft empty state
- Status: open
- Created: 2026-12-23
- Done: -
- Commit: -

## Goal
- A dashboard panel that cannot load shows the same empty-box look as a list with no rows (icon, short message "Could not load data", refresh button with cooldown), never red alerts or warnings.
- One shared component used by every dashboard panel; the rule is recorded in docs/reference/design-system.md.

## Where
- features/dashboard panels, a shared empty-state component, design-system doc.

## Reuse check
- Look for an existing empty state used by lists (DataTable empty) in frontend-nextjs and reuse it with a variant.

## Notes
- Depends on 2026-12-010 for the cooldown refresh button.
