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
