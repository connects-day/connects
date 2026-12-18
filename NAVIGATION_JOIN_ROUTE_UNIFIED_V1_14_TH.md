# connects.day V1.14 — Unified Join route and landing navigation

- Added the missing `public/login/index.html` route. The V1.13 archive referenced this route in its notes but did not actually include the directory or page.
- The Join page now uses the exact landing-page global navigation markup, CSS, mobile menu behavior, and footer.
- The Join page provides email/password sign-in and registration plus Google, Facebook and X OAuth entry points through the existing Supabase browser configuration.
- All existing public pages retain their existing shared landing-page navigation shell.
- Authentication requires valid Supabase URL/key in `public/config.js`, email auth enabled, and any desired OAuth providers enabled in Supabase.
