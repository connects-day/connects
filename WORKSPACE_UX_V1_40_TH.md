# CONNECTS.DAY V1.40 — Reference-led connected workspace repair

## Product model reviewed
CONNECTS.DAY is a shared entertainment and business ecosystem with one Supabase Auth account, member profile, role and permission scope. Existing modules include Global Discovery, Community Hub, Creator Studio, Live Experiences, Fan Space, Commerce & IP, Listing Manager, Publishing, Performance & Reports and Social Connections.

## Changes
- Replaced the internal app frame with a stable monochrome desktop sidebar + content column + contextual rail; mobile uses a compact bottom navigation.
- Refined My Workspace to follow the supplied mobile-app references: space shortcuts, post composer handoff, editorial action cards, activity metrics, recent records, community feed and upcoming experiences.
- Community media previews use media URLs already stored in published post metadata; no demo people, fake statistics or invented event records are inserted.
- The authenticated right rail now resolves the active member identity from `member_profiles` + `account_settings.preferred_profile_id`, with the legacy `profiles` row as a fallback. When multiple active member profiles exist, the right rail provides a real profile switcher that saves the preferred profile to `account_settings`.
- Profile editing now updates the active `member_profiles` record when one exists, while preserving the legacy `profiles` update path for older accounts.
- New Community Hub posts record the active `member_profile_id` in the existing `hub_posts.metadata` JSONB field; feed author rendering resolves that identity first and falls back to the account profile. No foreign keys or RLS ownership rules are changed.
- Added a bounded Supabase JS ESM loader with a second CDN fallback.
- Added a startup recovery shell so a failed module download does not leave an empty black canvas; the recovery state does not pretend that live data is loaded.
- Cache-busted app and workspace CSS references to V1.40.
- Landing page `index.html`, member login `login.html`, Supabase schema and Edge Functions are unchanged.

## Data and workflow boundaries
- Existing tables and RLS remain the source of truth: `profiles`, `workspace_records`, `hub_posts`, `events`, `marketplace_listings`, `talent_profiles` and existing publishing/reporting records.
- No SQL migration is added.
- Existing feature gaps documented in `FEATURE_ACCESS_MODEL.md` remain gaps: payments/checkout, full bookings and polls, opt-in matching engine, advanced analytics/report exports, organisation team permissions, moderation workflows and provider-side publishing/metrics still require their own backend and approval work.

## Validation
- JavaScript syntax checked for `app.js` and `workspace-failsafe.js`.
- Existing inline JavaScript check run across HTML pages.
- HTML route links, versioned assets and ZIP integrity checked.
- A live signed-in production browser test still requires deployment and an authorised test account.
