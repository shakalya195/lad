# Project memory

## Product intent & audience

- Foundation/nonprofit website (project `ladfoundation`, owner `shakalya195`) in Angular; user builds remaining content/components here page by page.
- Site now has 8 routed pages: Home `/`, Donate `/donate`, Work with us `/work-with-us`, Internships `/internships`, Partners `/partners`, Contact `/contact`, plus legal pages `/terms` and `/privacy` (routed but intentionally not in top nav).
- Top nav shows: Home, Donate, Work with us, Internships, Partners, Contact.

## Brand personality & voice

- Nonprofit/foundation tone implied; not explicitly established.

## Visual design & UX direction

- Clean green-accented nonprofit design; top nav with foundation name, route links, active page highlighted; footer included; responsive/mobile-friendly.
- Placeholder text on each page marks where user content goes; lazy-loaded routes for performance.
- Pattern to keep: legal pages exist in routes but out of the main menu.

## Decisions, constraints & rationale

- Framework: Angular.
- Git blocked in workspace; external code must come via public URL or pasted/uploaded files. StackBlitz projects cannot be cloned (only viewer shell served); user's `stackblitz-starters-hmgcwtkv` exists but is unretrievable — advised GitHub push or paste/upload.
- Nothing to migrate from GitHub: `ladfoundation` repo is empty (README, `.gitignore`, `.env` with Supabase settings — not copied); `lad` repo mirrors this workspace.
- Page files were lost while routes pointed at them, causing build errors; recreated all 8 route components, updated nav, build is clean again. Treat current shell as base for future additions.
- Unknown routes redirect to Home (wildcard route).
- No `.bolt/prompt` present.

## Open questions & assumptions

- Original project apparently used Supabase (per empty repo's `.env`); backend wiring may be needed later (unconfirmed).
- User's original component code likely exists only locally or in the un-pushed StackBlitz project; may arrive later via paste/upload.
- Assumption: pages will be filled with user-provided content; routes/nav already in place to receive it.