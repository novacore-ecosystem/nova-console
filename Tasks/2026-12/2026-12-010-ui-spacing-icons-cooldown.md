# 2026-12-010 Section gaps, button icon size, refresh cooldown
- Status: open
- Created: 2026-12-23
- Done: -
- Commit: -

## Goal
- Sections stacked in a page never touch: 0.5rem between a title and its content, 1-1.5rem between unrelated blocks (e.g. pagination and the help panel).
- Icons in buttons scale with the text (about 1em to 1.25em), never nearly as tall as the button.
- Refresh and reload buttons are disabled for 3-5 s after a click, with a visible countdown.

## Where
- Page shells, list pages (pagination/footer blocks), shared button components, refresh buttons across features.

## Reuse check
- Shared Button/IconButton and a cooldown hook belong in frontend-nextjs (shadcn package), next to the refresh button; console only consumes them.

## Notes
- Audit every page first, list offenders here, then fix by page group.
