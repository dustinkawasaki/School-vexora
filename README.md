# Vexora School

Vexora School is an early prototype for a school platform. It is not production-ready and must not be used with real student data yet.

## Website preview
The static preview is in `index.html`. Enable GitHub Pages in **Settings → Pages → Deploy from a branch → main → /(root)**.

## Project contents
The `vexora-school-starter.zip` archive contains the initial project foundation: Supabase schema/migration, seed data, smoke checks, architecture and privacy notes, and app package starter documentation.

## Important
- Keep Vexora School separate from Vexora Security and its database/secrets.
- Do not commit `.env` files, API keys, service-role keys, passwords, or student data.
- The included SQL is a draft foundation, not security-certified. Review and test RLS policies and role workflows before use.
- A website alone cannot reliably block other apps on Android/iOS; native capabilities and platform approvals are separate work.
- Before any school pilot, involve school leadership, guardians as appropriate, and the school's data-protection contact. Complete privacy, safeguarding, and security reviews.

## Development status
Current version: design and database foundation only. Authentication screens, teacher/student clients, native device controls, messaging moderation, and any real AI service are not yet implemented.
