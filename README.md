# CONNECTCS — Global Connection Platform

Static-first global platform frontend deployed from GitHub to Cloudflare Pages, with Supabase providing authentication and data services.

**Production domain:** https://connectcs.day  
**Frontend:** HTML, CSS, Vanilla JavaScript (no build step)  
**Hosting:** Cloudflare Pages  
**Backend:** Supabase (Auth + Postgres + Row Level Security)

## Repository layout

```text
public/                  Cloudflare Pages output directory
  index.html              App entry point
  app.js                  Frontend routes and Supabase client logic
  styles.css              Responsive UI system
  config.js               Public Supabase URL + publishable/anon key
  _redirects              Client-side route fallback
  _headers                Baseline security headers
  robots.txt
  sitemap.xml
  favicon.svg
supabase/migrations/      Database schema and RLS policies
```

## 1. Configure Supabase

1. Open the Supabase project you intend to use.
2. In **SQL Editor**, run `supabase/migrations/0001_connectcs_global_core.sql` once on a fresh project.
3. In **Project Settings → API**, copy the Project URL and the publishable key (or legacy anon key).
4. Edit `public/config.js` and replace the two `YOUR_...` placeholders.
5. Never place a `service_role` key, database password, Stripe secret, or other private credential in `public/` or any browser code.
6. In **Authentication → URL Configuration**, set the Site URL to `https://connectcs.day` and add the production domain plus your Cloudflare preview domain(s) to Redirect URLs.
7. Configure email templates and SMTP before inviting a global audience; default email delivery may be rate-limited.

The SQL migration includes the core profiles, organizations, follows, marketplace listings, subscriptions, transactions, events, audit log tables, signup profile trigger, indexes and RLS policies. It is intended for a **new Supabase project**. Do not run it again on a database where the same objects already exist.

## 2. Connect GitHub to Cloudflare Pages

1. Push this repository to a GitHub repository.
2. Open Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the GitHub repository and authorize Cloudflare.
4. Set build configuration:
   - Framework preset: **None**
   - Production branch: `main` (or your chosen production branch)
   - Build command: leave blank
   - Build output directory: `public`
   - Root directory: `/` (repository root)
5. Save and deploy. Every push to the production branch will trigger a deployment; other branches can create preview deployments.
6. In the Pages project → **Custom domains**, add `connectcs.day` and follow Cloudflare's DNS instructions. Also add `www.connectcs.day` if you want the www hostname, then configure its redirect/canonical preference.

No Node build, package installation, or separate Worker is required for this static frontend. Supabase remains the backend.

## 3. Test after deployment

- Open `/`, `/discover/`, `/login/`, `/dashboard/` and `/privacy/` directly (not only through homepage navigation).
- Sign up with a real test email and confirm the email link returns to `connectcs.day`.
- Log in, open the workspace, create a listing draft, and confirm it appears only in the owner's workspace.
- Confirm draft listings do not appear in public Discover until an authorized reviewer changes the status to `published`.
- Test mobile widths and at least one desktop browser.

## Current product scope and launch gates

Implemented in this package: responsive marketing/product surfaces, route handling, Supabase email/password signup and login, profile bootstrap through the database trigger, public published-listing discovery, authenticated workspace, listing draft creation, and basic legal-information pages.

Not represented as complete: payment checkout, subscription billing, media uploads/storage UI, moderation console/workflow, social platform API integrations, messaging, analytics pipelines, international tax handling, localization, or production-grade admin authorization. Those require additional backend functions, provider credentials, policy decisions and testing. The legal pages are drafts and must be reviewed for the operating entity and target jurisdictions before public launch.

## Security notes

- Supabase publishable/anon keys are designed for browser use; database access must remain constrained by RLS.
- Never disable RLS to make the UI work.
- Do not expose a service-role key in GitHub, Cloudflare Pages assets, browser code, screenshots or chat.
- Add server-side/Edge Function endpoints for privileged actions and payments.
- Review profile visibility, user-generated content moderation, rate limiting, abuse reporting, backups and incident response before opening registration publicly.
