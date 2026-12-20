# CONNECTS.DAY V1.23 — Unified Reference Theme

## What changed
- Applied the supplied `index.html` visual language across all public HTML pages.
- Unified the canvas to near-black (#050505), surfaces to charcoal (#101010 / #151515), borders to #292929, text to off-white, and the primary accent to ice blue (#AEEFFF).
- Standardized shared navigation, footer, links, form controls, cards and buttons.
- Added a shared stylesheet without changing page structure, routes, authentication, Supabase calls, or application workflows.

## Deployment
Publish the complete `cday_patch` contents to the repository root as usual. The shared stylesheet is `public/connects-theme.css`; all public HTML pages load it. No Supabase migration or environment-variable change is required.

## Validation boundary
Archive integrity and stylesheet references were checked locally. Live visual appearance, responsive behaviour, and authenticated workflows should still be smoke-tested after publishing.
