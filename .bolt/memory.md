# Project memory

## Product intent & audience

- Foundation/nonprofit website (project `ladfoundation`, owner `shakalya195`) in Angular; user builds remaining content/components here page by page.
- Site has 8 routed pages: Home `/`, Donate `/donate`, Work with us `/work-with-us`, Internships `/internships`, Partners `/partners`, Contact `/contact`, plus legal pages `/terms` and `/privacy` (routed but intentionally not in top nav).
- Top nav shows: Home, Donate, Work with us, Internships, Partners, Contact.

## Brand personality & voice

- Nonprofit/foundation tone implied; not explicitly established.

## Visual design & UX direction

- Clean green-accented nonprofit design; top nav with foundation name, route links, active page highlighted; footer included; responsive/mobile-friendly.
- Placeholder text on each page marks where user content goes; lazy-loaded routes for performance.
- Pattern to keep: legal pages exist in routes but out of the main menu.

## Decisions, constraints & rationale

- Framework: Angular.
- Git blocked in workspace; external code must come via public URL or pasted/uploaded files. StackBlitz projects cannot be cloned; user's `stackblitz-starters-hmgcwtkv` exists but is unretrievable — advised GitHub push or paste/upload.
- Nothing to migrate from GitHub: `ladfoundation` repo is empty (README, `.gitignore`, `.env` with Supabase settings — not copied); `lad` repo mirrors this workspace.
- Earlier: page files were lost while routes pointed at them; all 8 route components recreated, nav updated, build clean. Treat current shell as base for future additions.
- Unknown routes redirect to Home (wildcard route).
- Contact form wired to email: sends to **admin@ladfoundation.in**, BCC **shakalya195@gmail.com**, visitor's email set as reply-to; subject/body is a summary (name, email, phone, topic, resume attached?, message). Handled via a deployed secure server-side mail function (recipient/BCC/attachment never in browser code).
- Attachment: real file attachment, PDF/Word, max 5 MB, validated client and server side.
- Email provider chosen: **Resend**; API key pending from user, to be stored in secure server settings (not in visible code). Until configured, form shows friendly "email service not configured yet" message instead of failing silently.
- User's to-dos: create Resend account, copy `re_` API key, optionally verify `ladfoundation.in` domain via DNS records so "from" shows the domain.

## Open questions & assumptions

- Original project apparently used Supabase (per empty repo's `.env`); backend wiring may be needed later (unconfirmed).
- User's original component code likely exists only locally or in the un-pushed StackBlitz project; may arrive later via paste/upload.
- Pending: user to supply Resend API key to activate email delivery; domain verification status unknown.
- Assumption: pages will be filled with user-provided content; routes/nav already in place to receive it.