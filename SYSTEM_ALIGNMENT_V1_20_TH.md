# CONNECTS.DAY V1.20 — Account flow alignment

- V1.18 remains the visual and layout baseline. The shared stylesheet and existing page-specific CSS are preserved.
- The supplied login.html is used as the canonical login page at /login.html.
- Join links and sign-in links route to /login.html; authenticated Join links point to /member-workspace.html.
- The additive account bridge reads the Supabase session, updates Join destinations, and protects the member workspace route.
- Login supports a safe internal `next` return path after authentication.
- No production Supabase credentials, OAuth provider configuration, or live database behavior is assumed.
