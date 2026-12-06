# Project memory

## Product intent & audience

- Building a foundation/nonprofit website (project `ladfoundation`, owner `shakalya195`) in Angular; user originally wanted to migrate components from an external repo, but no external component code exists.
- User pivoted: "proceed with whatever you can fetch, rest I'll build here. Make sure routes are there." Assistant created a clean routed foundation shell; user will build remaining pages/components here, page by page.
- Site pages/routes established: Home `/`, About `/about`, Programs `/programs`, Contact `/contact`.

## Brand personality & voice

- Nonprofit/foundation tone implied; not explicitly established.

## Visual design & UX direction

- Clean green-accented design suited to a foundation/nonprofit; top nav bar with foundation name and route links (active page highlighted); footer included; responsive/mobile-friendly layout.
- Each page uses placeholder text marking where user content goes; lazy-loaded route pages for performance.

## Decisions, constraints & rationale

- Framework: Angular.
- Git blocked in workspace; external code must come via public URL or pasted/uploaded files.
- StackBlitz projects cannot be cloned: preview/export endpoints only serve a viewer shell, not source. Verified the user's link (`stackblitz-starters-hmgcwtkv`, "LADFoundation", Angular, edited recently) exists but is not retrievable; advised user to push it to GitHub from StackBlitz or download/paste files.
- Investigation concluded there is nothing to migrate from GitHub: `ladfoundation` repo is empty (README with StackBlitz link, `.gitignore`, `.env` with two Supabase settings — not copied; workspace has its own). The user's other repo `lad` is a mirror of this workspace itself.
- Unknown routes redirect to Home (wildcard route) instead of erroring.
- App builds successfully; treat this shell as the base and add user components into existing routes.
- No `.bolt/prompt` present.

## Open questions & assumptions

- Original project apparently used Supabase (per the empty repo's `.env`); backend wiring may be needed later (unconfirmed).
- User's component code likely exists only on their local machine or in the un-pushed StackBlitz project; they may push to GitHub or paste/upload files later.
- Assumption: pages (About, Programs, Contact) will be filled with user-provided content and components; nav/routes already in place to receive them.