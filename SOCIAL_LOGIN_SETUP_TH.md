# CONNECTCS — Social Login Setup (Supabase)

## Included in this update
- Password visibility toggle on the email/password registration and login form.
- OAuth buttons wired to Supabase Auth for Google, Facebook, and X (OAuth 2.0).
- Successful OAuth redirects to `https://connects.day/CentralHub/`.
- Existing email/password signup and login remain in place.

## Required Supabase configuration
1. Open Supabase Dashboard → Authentication → URL Configuration.
2. Set the Site URL to `https://connects.day`.
3. Add `https://connects.day/CentralHub/` and `https://connects.day/login/` to the Redirect URLs allow list.
4. Open Authentication → Sign In / Providers.
5. Enable Google, Facebook, and X / Twitter (OAuth 2.0), and enter each provider's Client ID and Client Secret.
6. For each provider, copy the callback URL shown by Supabase (normally `https://<project-ref>.supabase.co/auth/v1/callback`) into that provider's developer console.

Provider credentials and secrets must be entered in Supabase Dashboard only. Do not put OAuth client secrets in `public/config.js`, browser JavaScript, or GitHub.

## Provider coverage and limitations
- Google, Facebook, and X are wired in the site and supported by Supabase Auth. They will only work after the provider apps and credentials are configured.
- TikTok Login Kit is available, but it is not in Supabase's built-in provider list. It needs a separate server-side OAuth 2.0 flow, state/CSRF validation, code exchange, and secure token handling. Do not expose the TikTok client secret in the browser.
- Instagram is not a standard Supabase social-auth provider. Meta's current Instagram API login is for Instagram professional (Business/Creator) account authorization and access to professional account features; it should not be treated as a general consumer identity login for every Instagram user. Use Facebook Login for broad Meta social sign-in, or build a separate Instagram professional-account connection if that is the actual product requirement.

## New OAuth account role
The current database trigger creates OAuth-first accounts with the default `fan` role unless role metadata is supplied. Email/password signup continues to save the selected role. If CONNECTCS later wants role selection during social signup, implement a trusted post-auth onboarding step that saves the selected role under the existing authorization rules.

## Deployment
Upload the project files from this ZIP to the existing repository and deploy normally. No SQL migration is required for the password visibility or the three Supabase OAuth button handlers.
