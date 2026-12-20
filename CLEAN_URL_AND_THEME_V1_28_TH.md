CONNECTS.DAY V1.28 — UNIFIED THEME + CLEAN URL UPDATE

WHAT CHANGED
- Loaded the shared connects-theme.css design system on the root landing page as well as the existing application pages.
- Bumped the shared stylesheet cache version to 1.28.
- Updated internal page links and app navigation route references to extensionless URLs.
- Added extensionless directory aliases (for example /login/index.html) for static-host compatibility.
- Added Cloudflare Pages _redirects rules: legacy .html URLs permanently redirect to clean paths; clean paths rewrite to the existing HTML documents.
- Updated canonical tags and sitemap entries to clean URLs.
- Kept page content, authentication, Supabase logic, and existing application workflows unchanged.

DEPLOYMENT NOTE
The _redirects file is processed by Cloudflare Pages, not standard GitHub Pages. Directory aliases are included so clean URLs also work on GitHub Pages-style static hosting. For old .html URLs to issue an HTTP 301 on GitHub Pages, configure equivalent redirects at the hosting/CDN layer.

EXAMPLES
/login.html -> /login
/global-discovery.html -> /global-discovery
/member-workspace.html -> /member-workspace
