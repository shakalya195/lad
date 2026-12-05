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
- User supplied `https://github.com/your-username/ladfoundation`, which is a placeholder URL and returned 404 — the real repo location is still unknown. Assistant asked for the actual GitHub URL (public) or pasted/uploaded component files (`.ts`, `.html`, `.css` under `src`).

## Open questions & assumptions

- What is the real URL of the `ladfoundation` repo, and is it public? (Last answer was a placeholder; awaiting correction.)
- If the repo is private, will the user paste or upload the component files instead?
- Does the repo include related services, modules, styles, or dependencies that must come along with the components?
- Assumption: target is this existing Angular app; all components will be wired into its module/routing and kept building.