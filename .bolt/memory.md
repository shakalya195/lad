# Project memory

## Product intent & audience

- User is migrating Angular components from an external repo named `ladfoundation` into this workspace; repo name suggests a foundation/nonprofit (possibly related to "LAD"), but purpose is unconfirmed.

## Brand personality & voice

- Not yet established.

## Visual design & UX direction

- Not yet established; may inherit from components in the `ladfoundation` repo once available.

## Decisions, constraints & rationale

- Framework is Angular.
- No `.bolt/prompt` present; no authoritative user instructions stored.
- `ladfoundation` repo is not in this workspace and couldn't be located; assistant asked user for a source (GitHub URL, pasted files, or uploads) and which components to copy.

## Open questions & assumptions

- Where does the `ladfoundation` repo live (public GitHub URL, private, or manual file transfer)?
- Which components should be copied — all or a subset (e.g., header, donation form)?
- Does the user's repo include related services, modules, styles, or dependencies that must come along with the components?
- Assumption: target is this existing Angular app; components will be wired into its module/routing and kept building.