# Project memory

## Product intent & audience

- User is migrating Angular components from an external repo named `ladfoundation` into this workspace; repo name suggests a foundation/nonprofit (possibly related to "LAD"), but purpose is unconfirmed.
- User wants **all** components copied over, not a subset.

## Brand personality & voice

- Not yet established.

## Visual design & UX direction

- Not yet established; may inherit from components in the `ladfoundation` repo once available.

## Decisions, constraints & rationale

- Framework is Angular.
- No `.bolt/prompt` present; no authoritative user instructions stored.
- Git is blocked in the workspace; external code must arrive via a fetchable public URL or pasted/uploaded files.
- Repo `https://github.com/shakalya195/ladfoundation` is public and was successfully fetched, but is essentially empty: single `main` branch, one "Initial commit", containing only `README.md` (StackBlitz link), `.gitignore`, and `.env` (two Supabase settings — intentionally not copied; workspace has its own). No `src`, components, HTML, CSS, or other branches exist.
- No `.bolt/prompt` present; no authoritative user instructions stored.

## Open questions & assumptions

- Where is the actual component code? Possibilities raised to user: (1) code exists only locally and was never pushed (`git add/commit/push` needed), (2) code lives in a different repo (e.g., a StackBlitz-created one under `shakalya195`), (3) code is in a private repo — in which case user must paste or upload files.
- Does the project include related services, modules, styles, or dependencies that must come along with the components?
- The `.env` Supabase keys suggest the original project uses Supabase; backend wiring may need porting alongside components (unconfirmed).
- Assumption: target is this existing Angular app; all components will be wired into its module/routing and kept building.