# connects.day — Global Entertainment Foundation

## What's included in this release

- `public/global-entertainment.html`: responsive Global Entertainment landing page with eight ecosystem areas, a nine-category talent taxonomy, searchable/filterable categories, and links to the existing sign-in flow.
- `supabase/migrations/0006_global_entertainment_foundation.sql`: additive Supabase migration. It reuses `profiles` and `organizations` and adds:
  - `talent_profiles` — one professional identity per member, with multiple professions, skills, genres, languages and service countries.
  - `talent_portfolio_items` — images, video, audio, showreels, press kits and external work links.
  - `entertainment_credits` — film, series, music, live, advertising and other career credits.
  - `music_releases` — singles, EPs, albums, mixes and live sets with platform-link metadata.
  - `talent_representations` — management, agency, label, booking-agent and publisher relationships.
  - `talent_opportunities` — booking, casting, collaboration, campaign, production, festival and employment opportunities.
  - `talent_opportunity_applications` — private applications and review workflow.
- RLS policies for owner-only edits, public visibility only for published public profiles and their public portfolio/credits/releases, organization-controlled representation approval, public open opportunities, and private applications.
- Navigation and sitemap entry for `/global-entertainment.html`.
- `scripts/check-inline-scripts.mjs` and an updated `npm run check` that validate inline JavaScript in the actual static HTML pages. The previous check referenced a missing `public/app.js`.

## Deployment

1. Review the migration against the target Supabase project and confirm migrations `0001` through `0005` are already applied in order.
2. Run `supabase/migrations/0006_global_entertainment_foundation.sql` in the Supabase SQL Editor or through the project's normal migration workflow.
3. Deploy the updated `public/` directory to the existing GitHub Pages production branch.
4. Open `https://connects.day/global-entertainment.html` and verify desktop/mobile layout and the role filters.
5. Verify RLS with at least two normal test accounts and one organization account before enabling public profile workflows.

## Important capability boundaries

This release establishes the frontend information architecture and database foundation. It does **not** claim that the following integrations are live:

- Instagram, Facebook, TikTok, YouTube or X publishing/metrics APIs.
- SoundCloud/Spotify/Apple Music uploads or music distribution.
- Payment gateway checkout, marketplace payouts, escrow or revenue splits.
- Live profile editor, application forms or API-backed discovery UI.

Those require authenticated frontend workflows, backend/Edge Functions, provider credentials, app review/permissions, webhook verification and end-to-end testing. Do not put provider secrets or Supabase service-role keys in `public/` or the GitHub Pages bundle.
