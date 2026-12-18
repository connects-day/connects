# connects.day — Unified Navigation & Footer V1.12

- Reused the landing-page navigation bar and footer markup/styles across every HTML route in this package.
- Main navigation is limited to `Discover` and `Join connects.day`.
- Brand wordmark is consistently `connects.day`.
- Standardized the responsive menu interaction script across all pages.
- Added the `/login/` route shell so the Join destination no longer falls through to an older page shell.

Important: the V1.11 source package did not contain the original login/authentication page implementation (nor its `app.js`). The new `/login/` route therefore standardizes the shell and explains this missing dependency; it does not replace, simulate, or bypass authentication. To restore the real sign-in/sign-up experience inside this route, merge the original login implementation into `public/login/index.html`.
