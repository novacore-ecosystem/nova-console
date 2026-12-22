# 2026-12-014 Dead letters: tabs with counts, repaired search
- Status: open
- Created: 2026-12-23
- Done: -
- Commit: -

## Goal
- Fix the search calls (none works today); find out whether the console path or the backend endpoint is wrong.
- One tab per service instead of a select. Each tab label has a count fetched sequentially with a light count call; a failed count shows an (!) icon. Only the active tab runs the search, no state kept between tab switches.

## Where
- features/dead-letter, services/dead-letter; the shared dead-letter endpoint block if the count call is missing.

## Reuse check
- BuildingBlock.Web.DeadLetters exposes the endpoints; check for a count/summary route before adding one.

