# CONNECTCS — Global Connection Platform

Premium dark editorial frontend for **https://connects.day**, with Supabase as the optional authentication and data layer.

- **Frontend:** HTML, CSS and Vanilla JavaScript (no build step)
- **Hosting:** GitHub Pages (GitHub Actions workflow included)
- **DNS:** Cloudflare
- **Backend:** Supabase Auth + Postgres + Row Level Security

## Repository layout

```text
public/
  index.html                 # primary homepage
  home.html                  # explicitly named homepage entry
  fan-economy.html
  creator-studio.html
  business-hub.html
  live-experiences.html
  commerce-ip-market.html
  global-discovery.html
  account-access.html
  member-workspace.html
  listing-manager.html
  platform-control.html
  about-connectcs.html
  privacy-center.html
  terms-of-use.html
  app.js
  styles.css
  config.js
  CNAME
  .nojekyll
  404.html                 # optional fallback
  fan/index.html           # clean route entry points for GitHub Pages
  creator/index.html
  business/index.html
  events/index.html
  market/index.html
  discover/index.html
  login/index.html
  dashboard/index.html
  dashboard/listings/index.html
  about/index.html
  privacy/index.html
  terms/index.html
  _redirects               # Cloudflare Pages fallback
  _headers                 # Cloudflare Pages security headers
  robots.txt
  sitemap.xml
supabase/migrations/
  0001_connectcs_global_core.sql
  0002_role_workspaces_and_entitlements.sql
.github/workflows/pages.yml
```

## 1. Publish with GitHub Pages

1. Upload the contents of this project to the root of the GitHub repository (keep the `public/` folder and `.github/` folder).
2. In GitHub, open **Settings → Pages**.
3. Set **Build and deployment → Source** to **GitHub Actions**.
4. Confirm the repository's production branch is `main`, then commit/push the files.
5. Open the **Actions** tab and wait for **Deploy CONNECTCS to GitHub Pages** to finish successfully.
6. The workflow publishes the `public/` directory and includes `connects.day` as the custom domain.

Cloudflare DNS should point to GitHub Pages using the official GitHub Pages DNS records. Keep the records set to **DNS only** while GitHub verifies the domain and provisions HTTPS. Do not remove the existing domain-verification TXT record unless GitHub explicitly instructs you to.

## 2. Configure Supabase (required for live accounts and database listings)

The visual site and navigation work without Supabase. Account creation, login, live published listings and workspace data require a real Supabase project.

1. Open the Supabase project intended for CONNECTCS.
2. For a **new, empty project only**, run `supabase/migrations/0001_connectcs_global_core.sql` once in SQL Editor.
3. Then run `supabase/migrations/0002_role_workspaces_and_entitlements.sql`. Do not rerun either migration on a database where its objects already exist.
4. In **Project Settings → API**, copy the Project URL and the publishable key (or legacy anon key).
5. Put those two public values in `public/config.js`:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
6. Set Supabase **Authentication → URL Configuration → Site URL** to `https://connects.day`.
7. Add `https://connects.day/**` and any approved preview URLs to Redirect URLs.
8. Configure email delivery and templates before opening registration publicly.

Only the Supabase publishable/anon key belongs in browser configuration. Never expose a `service_role` key, database password, payment secret or private API key in GitHub or frontend code.

## 3. Deploy through Cloudflare Pages instead (optional)

If the project is connected to Cloudflare Pages rather than GitHub Pages, use:
- Framework preset: **None**
- Build command: leave blank
- Build output directory: `public`
- Root directory: `/`

The `public/_redirects` and `public/_headers` files are included for Cloudflare Pages. Do not run two production deployments against the same domain at the same time.

## 4. What is implemented

- Dark CONNECTCS homepage with six interactive feature cards and smooth carousel
- Feature previews with sample workspace data and working demo interactions
- Free signup entry points for Fan, Artist, Creator, Organizer, Brand and Business roles
- Freemium positioning: core participation is free; visibility boosts, sponsored promotion and advanced data/reporting are optional paid add-ons (presentation only until billing is integrated)
- Prompt Light / SemiBold typography and shared black theme across app-rendered pages
- Premium responsive marketing homepage and ecosystem navigation
- Detail pages for Fan, Creator, Business, Events and Market
- About page and legal information pages
- Search of published marketplace listings from Supabase
- Listing detail modal for published listings
- Supabase email/password signup and login UI
- Authenticated role-based member workspace with persistent records and a five-record monthly starter quota
- Semantic HTML entry filenames; clean-route folders remain for backward compatibility
- GitHub Pages workflow and clean route entry points

## 5. Launch gates / features not represented as complete

Payment checkout, subscription billing and paid add-on entitlement activation are not implemented in this package. The homepage shows the proposed add-on model but does not charge users. Real signup requires valid Supabase URL and publishable/anon key in public/config.js. Media uploads, privileged role administration, social platform API integrations, messaging, analytics pipelines, international tax handling and full interface localization are also not implemented. A basic admin listing-review queue is included; it is not a complete trust-and-safety operation. Privacy and Terms are draft policy text and require legal review before commercial launch. Supabase credentials and database setup are required before live account and data features can work.



## 6. Role workspaces and freemium boundaries

The member workspace adapts its management language and workflows to Fan, Artist, Creator, Brand, Business and Organizer roles. Members can create, view, complete, archive and delete their own role-related workspace records. Account preferences include country code, language preference and preferred currency; the interface itself is currently English-first, not fully translated. The starter tier supports a limited number of persistent workspace records per month. Migration `0002_role_workspaces_and_entitlements.sql` adds row-level security and server-side quota enforcement. Active non-free subscription records can bypass the starter quota, but a trusted payment webhook and entitlement administration must be implemented before accepting payments. Advanced analytics, team permissions, ticketing, CRM automation, exports and paid-plan checkout are presented as upgrade capabilities, not falsely represented as live services.

The named root HTML files (for example `creator-studio.html`) are the maintainable page entry points. Existing folder `index.html` files are intentionally retained as legacy clean-route entry points so existing links do not break; they are not accidental duplicate source pages.


## Global Network Hub update (V3)

- Homepage refreshed around the CONNECTCS music and entertainment ecosystem using the requested cyan / ice-blue / pink / wine / midnight palette on white.
- Added `public/network-workspace.html` as the shared publishing and discovery hub.
- Added `supabase/migrations/0003_global_network_hub.sql` for posts, bookings, polls, opt-in matching preferences, reports and server-metered usage events.
- Apply migrations 0001, 0002 and 0003 in order. Configure `public/config.js` with the Supabase project URL and publishable key.
- The shared publishing/feed flow requires an authenticated Supabase user. Do not deploy publicly until RLS, moderation, privacy and legal review are complete.
- Payments, webhooks, full booking/poll interfaces, matching engine and advanced reports are foundations or planned modules, not yet complete production services. See `FEATURE_ACCESS_MODEL.md`.


## V6 Product Experience update (14 Dec 2026)
- Reworked the home hero around a live, interactive Creator / Brand / Events / Fan workspace preview.
- Unified legacy colour styles to the CONNECTCS CI: #12B6E9, #AEEFFF, #FFD6E0, #FF88A5, black and white.
- Removed legacy violet/lavender treatments and replaced cyan button fills with white/black controls; cyan remains a typography accent.
- Preserved the existing Supabase, navigation, workspace and migration files.

## Global Entertainment Foundation (v1.2.0)

See `GLOBAL_ENTERTAINMENT_FOUNDATION_TH.md` for the new Global Entertainment page, additive Supabase migration `0006`, data model, RLS boundaries and deployment steps. The new page is available at `/global-entertainment.html`. The migration reuses the existing `profiles` and `organizations` tables. External social APIs, music distribution and payment/payout providers are not marked as live integrations.


## Social API connection foundation (v1.3)

- Added `public/social-connections.html` for Facebook Pages, Instagram Professional, TikTok, YouTube, X and SoundCloud account authorization.
- Added `supabase/functions/social-oauth/` for OAuth start/callback/status/disconnect. Provider tokens are encrypted server-side with AES-256-GCM.
- Added `supabase/migrations/0007_social_connections.sql`; token and OAuth state tables have RLS enabled with no browser grants.
- Added `SOCIAL_API_SETUP_TH.md` and `supabase/functions/.env.example` for deployment setup.
- This is the secure account-connection foundation only. Publishing queues, metrics collection, provider-specific token refresh and webhooks remain separate implementation phases.


## V1.4 Publishing & Metrics foundation

See `PUBLISHING_METRICS_SETUP_TH.md` for migration, deployment, provider capability limits, and test steps. This release adds a server-side publishing job queue, attempt history, provider metric snapshots, and the Publishing Studio page. Provider execution remains subject to credentials, scopes, account eligibility, API access tier and app review. Scheduled publishing is not automated yet.


## V1.5 Unified Performance & Reports

- Added `supabase/migrations/0009_unified_performance_reporting.sql` after migration 0008. It creates a private saved-report table and a canonical latest-metrics view over published jobs and immutable provider snapshots.
- Extended `supabase/functions/social-publishing/` with authenticated `performance`, `report_create`, and `reports_list` actions. Performance and saved reports use the same server-side aggregation/normalization function and the same source records.
- Added `public/performance-reports.html` with date filters, cross-platform totals, per-platform breakdown, published-post metrics and saved report snapshots.
- Publishing Studio now links to Performance & Reports.
- Metrics remain provider-reported; unsupported/missing metrics are represented as zero for aggregate arithmetic while each post separately flags whether a real provider snapshot exists. Provider metric definitions can differ, so totals are not a substitute for a provider-specific audited analytics export.
- Apply migration 0009 after confirming 0001–0008 are already applied, then redeploy the `social-publishing` Edge Function and publish the updated `public/` directory. No live deployment or provider-account test is performed by creating this ZIP.

## Private Developer / Owner access

A private `/developer-console.html` entry point has been added. It uses the same Supabase Auth account as the member login, then checks the private `platform_developers` allow-list through the `is_platform_developer()` database function. It is deny-by-default; public signup cannot grant developer privileges.

Setup instructions and the one-time Owner bootstrap SQL are in `docs/OWNER_DEVELOPER_ACCESS_SETUP_TH.md`. Apply migration `0011_platform_developer_access.sql` after the existing migrations, configure `public/config.js` with the Supabase project URL and publishable/anon key, create and verify the owner account, then grant it in Supabase SQL Editor. Never place a service-role key or password in the public repository.

The Developer Console is an authenticated access hub and test navigation page, not a claim that all product integrations are production-ready. Payment, social provider execution, automated publishing and external metrics still depend on separate credentials, server-side functions and provider approvals.


## V1.22 Account setup and workspace refinement
- Added signup display name, private date of birth and profile photo selection.
- Profile photo is uploaded to Supabase Storage after authenticated sign-in; birthday is saved in owner-only account settings.
- Flattened workspace forms and reduced nested panel framing.
- Run migration `0014_private_birthday_profile_setup.sql` after `0013`.
- Mission module is not present in the inspected V1.18/V1.21 source packages; it was not silently removed by this release.


## V1.32 — unified page theme

- The existing `public/index.html` is preserved unchanged as the master visual reference.
- All other HTML routes load `public/connects-theme.css` last in the document head.
- App-rendered routes also receive the same theme override after their legacy injected CSS.
- The ZIP contains the repository contents directly at its root; there is no extra `cday_patch/` wrapper directory.
- Presentation-only changes: routes, auth, Supabase calls, database schema and business logic are retained.

## V1.39 — Reference-led monochrome workspace repair
- Rebuilt the authenticated workspace shell around the supplied app references: desktop left navigation, mobile bottom navigation, top-level search, main content and contextual tool rail.
- Unified internal UI chrome to the black/white language of the public homepage; public landing and login files remain unchanged.
- Fixed the blank content defect caused by the nested workspace `<main>` inheriting the fixed sidebar's left margin in addition to the root app offset.
- Added visible loading, connection-timeout and retry states around the Supabase client/session startup.
- Added Global Discovery search handoff and data-backed community/event previews on My Workspace.
- Existing database schema, RLS, account roles, routes and workflows are retained. No migration is required for this UI update.

## V1.41 — Reference-led My Workspace visual refinement (27 Dec 2026)
- Refined My Workspace using the supplied mobile app and recap references: story-like space shortcuts, compact profile action, editorial feature tiles, a bold three-metric strip and horizontal community / experience shelves.
- Retained connects.day monochrome CI and uses only existing Supabase-backed content; community media stays in natural colour.
- The top profile action now resolves the active member avatar or initial from the same profile identity as the account rail.
- No database, authentication, RLS, migration or public landing/login changes.

## V1.40 — Connected monochrome workspace repair (27 Dec 2026)
- Rebuilt the authenticated workspace frame with a persistent monochrome desktop sidebar, centered working column, contextual right rail and mobile bottom navigation.
- Reworked My Workspace around the supplied mobile app references: connected-space shortcuts, post composer handoff, feature tiles, live activity, community feed and upcoming experiences.
- The active member identity is resolved from `member_profiles` and `account_settings.preferred_profile_id`, with legacy `profiles` fallback. Profile switching and profile editing update the existing account/profile records.
- Community posts created from the workspace store the active `member_profile_id` inside the existing `hub_posts.metadata` JSONB field; the feed uses it for author display, with account-profile fallback.
- Added a static startup shell and runtime failsafe so a failed app module download does not leave the workspace as an empty black canvas.
- Added bounded Supabase client loading with a second ESM CDN fallback and cache-busted asset versions.
- No SQL migration is included. Landing page and login remain unchanged. Existing feature gaps and third-party API requirements remain documented in `FEATURE_ACCESS_MODEL.md` and the provider setup guides.


## V1.42 — Full system audit and integrity repair

- Added a scoped final layout guard for the legacy Member Workspace sidebar and mobile navigation.
- Hardened session and sign-out error handling on the member profile switcher.
- Made currency formatting resilient to invalid stored values.
- Added `supabase/migrations/0016_workspace_integrity_and_privacy.sql` after migrations 0001–0015. This migration protects listing moderation, member verification fields, active-profile ownership, booking participants and poll voter privacy.
- See `SYSTEM_AUDIT_V1_42_TH.md` for audit findings, validation boundaries and deployment steps.
- Static checks do not replace staging tests against the deployed Supabase project and real provider credentials.

## Latest engineering patch

See `V1_44_RELEASE_NOTES_TH.md` and `V1_44_QA_REPORT_TH.md` for the detailed runtime/layout repairs and verified test scope. Run `npm run check` before deployment.
