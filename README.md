# CONNECTCS — Global Connection Platform

Premium white editorial frontend for **https://connects.day**, with Supabase as the optional authentication and data layer.

- **Frontend:** HTML, CSS and Vanilla JavaScript (no build step)
- **Hosting:** GitHub Pages (GitHub Actions workflow included)
- **DNS:** Cloudflare
- **Backend:** Supabase Auth + Postgres + Row Level Security

## Repository layout

```text
public/
  index.html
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
2. For a **new, empty project only**, run `supabase/migrations/0001_connectcs_global_core.sql` once in SQL Editor. Do not rerun it on a database where these objects already exist.
3. In **Project Settings → API**, copy the Project URL and the publishable key (or legacy anon key).
4. Put those two public values in `public/config.js`:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
5. Set Supabase **Authentication → URL Configuration → Site URL** to `https://connects.day`.
6. Add `https://connects.day/**` and any approved preview URLs to Redirect URLs.
7. Configure email delivery and templates before opening registration publicly.

Only the Supabase publishable/anon key belongs in browser configuration. Never expose a `service_role` key, database password, payment secret or private API key in GitHub or frontend code.

## 3. Deploy through Cloudflare Pages instead (optional)

If the project is connected to Cloudflare Pages rather than GitHub Pages, use:
- Framework preset: **None**
- Build command: leave blank
- Build output directory: `public`
- Root directory: `/`

The `public/_redirects` and `public/_headers` files are included for Cloudflare Pages. Do not run two production deployments against the same domain at the same time.

## 4. What is implemented

- Premium responsive marketing homepage and ecosystem navigation
- Detail pages for Fan, Creator, Business, Events and Market
- About page and legal information pages
- Search of published marketplace listings from Supabase
- Listing detail modal for published listings
- Supabase email/password signup and login UI
- Authenticated user workspace and draft listing creation
- GitHub Pages workflow and clean route entry points

## 5. Launch gates / features not represented as complete

Payment checkout, subscription billing, media uploads, moderation console, privileged admin operations, social platform API integrations, messaging, analytics pipelines, international tax handling and full localization are not implemented in this package. Privacy and Terms are draft policy text and require legal review before commercial launch. Supabase credentials and database setup are required before live account and data features can work.

