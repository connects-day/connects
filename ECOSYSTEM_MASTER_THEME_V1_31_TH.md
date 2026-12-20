# CONNECTS.DAY V1.31 — Full Ecosystem Theme Alignment

- The homepage `public/index.html` is preserved byte-for-byte from V1.30/V1.27.
- Audited all 21 source HTML documents and 20 clean-route alias documents in the supplied project archive.
- Replaced the legacy dynamic app-shell CSS inside `public/app.js`, which had been injected after the shared stylesheet and was overriding the theme on app-rendered routes such as Global Discovery, Creator Studio and Live Experiences.
- Standardized the dynamic workspace header, navigation, typography, cards, empty states, forms, fields, filters, buttons and responsive behavior to the landing page visual language: near-black, white, ice-blue, Prompt, fine rules and restrained square geometry.
- Added final shared theme overrides for static pages and refreshed stylesheet/script cache versions on all non-homepage source and alias HTML files.
- Hardened clean-route parsing for trailing-slash routes.
- No Supabase schema, authentication flows, data queries, business logic or page functionality intentionally changed.

Deploy the complete `cday_patch` folder as the site root. Clear CDN/browser cache after deployment.
