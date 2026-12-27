# CONNECTS.DAY V1.39 — Reference-led monochrome workspace repair

## Scope
- Reworks authenticated workspace UI only. The public landing page (`public/index.html`) and member login (`public/login.html`) are unchanged.
- Uses the supplied app references for the information architecture: persistent left navigation on desktop, compact bottom navigation on mobile, a top search bar, a primary content column and a contextual right rail.
- Uses the black / white visual language from the public homepage. Media content may retain its natural image colours; UI chrome, navigation, controls and cards are monochrome.

## Critical blank-page repair
- The previous workspace CSS applied a 252px left margin to every nested `<main>` element as well as to `#app`.
- The app shell already offsets `#app` for the fixed sidebar. The nested `main.cd-app` therefore received a second sidebar offset and could be pushed outside the visible content area.
- V1.39 resets the nested `main.cd-app` to `margin:0`, `width:100%`, and normal positioning. Only the app root owns the sidebar offset.

## Application loading reliability
- Supabase JS is loaded dynamically after a visible workspace loading shell is rendered. A CDN/module failure now produces an explicit retry state rather than leaving the user with an empty black page.
- Session confirmation has a 12-second timeout with a visible retry state.
- Runtime failures render an explicit error state with a retry link.
- Global search submits to Global Discovery and carries the search term through the URL.

## Product areas and navigation
- Workspace: My Workspace, Discover, Community, Studio, Experiences, Profile.
- Tools: Fan Space, Commerce & IP, Publishing, Analytics, Connections, Listing Manager.
- My Workspace now includes live workspace records, public community-post previews and published upcoming-event previews, all sourced from the existing Supabase tables. Empty states are explicit; no sample metrics or fake content are added.
- Existing role permissions, Supabase queries, RLS policies, migrations, and Edge Functions are retained.

## Validation
- `node --check --input-type=module < public/app.js` passed.
- `npm run check` passed: 62 inline JavaScript blocks across 21 HTML pages.
- Landing page and login files were not modified.
- No database migration is added by this UI release.
- A production browser/session test still requires deployment and a real signed-in account.
