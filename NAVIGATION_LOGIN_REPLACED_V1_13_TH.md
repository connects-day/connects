# connects.day V1.13 — Replace existing Login page

- Updated the existing `public/login/index.html` in place. No second login route or duplicate login directory was introduced.
- Restored the email/password sign-in and account registration flow using the Supabase browser client and the existing `public/config.js` configuration contract.
- Restored Google, Facebook and X (Supabase Twitter provider) sign-in entry points.
- Kept the Landing Page global header, mobile navigation and footer on the Login page.
- Successful password sign-in and social OAuth return to the existing `/member-workspace.html` route.
- Authentication requires valid Supabase project URL/key and enabled OAuth providers in the Supabase project. This ZIP does not contain private credentials and does not claim live authentication is configured.
