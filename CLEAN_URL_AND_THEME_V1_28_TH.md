CONNECTS.DAY V1.29 — NON-LANDING THEME ALIGNMENT + CLEAN URL

SCOPE
- Restored cday_patch/public/index.html byte-for-byte from the supplied V1.27 source archive. The landing page is the untouched visual/design reference.
- Kept the V1.28 shared theme integration on the other application pages; the root landing page does not load the shared theme stylesheet.
- Kept extensionless route aliases and Cloudflare Pages redirects for legacy .html URLs. Existing landing-page links can remain as originally authored; Cloudflare Pages redirects those legacy URLs to their clean paths.
- Kept application logic and existing workflows from V1.28.

DEPLOYMENT
- Deploy the contents of cday_patch/public.
- Cloudflare Pages processes _redirects for permanent redirects and clean-path rewrites.
- On GitHub Pages, extensionless directory aliases provide clean paths; configure equivalent CDN redirects if you require HTTP 301 behavior for legacy .html paths.

IMPORTANT
- Do not overwrite or redesign public/index.html in future theme passes. Use it as the master visual reference and adjust the other pages to match it.
