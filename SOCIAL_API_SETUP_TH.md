# connects.day — Social API connection setup (V1.3 foundation)

## What this update implements

- Supabase Edge Function `social-oauth` with OAuth start, callback, connection status and disconnect actions.
- OAuth state validation, 10-minute expiry and PKCE for TikTok, YouTube, X and SoundCloud.
- Server-side token exchange. Access/refresh tokens are encrypted with AES-256-GCM before database storage.
- New account page: `/social-connections.html` for Facebook Pages, Instagram Professional, TikTok, YouTube, X and SoundCloud.
- Migration `0007_social_connections.sql`; token/state tables have RLS enabled and no client grants/policies.

This is the account-connection foundation. It does not yet implement a universal publish queue, external metrics collector, token refresh worker, webhook processor or platform-specific publishing UI. A connected account does not mean every requested scope or API product has been approved.

## 1. Apply the database migration

Run `supabase/migrations/0007_social_connections.sql` only after migrations 0001–0006 have been applied successfully. Do not rerun the earlier migrations blindly.

## 2. Configure Edge Function secrets

Copy `supabase/functions/.env.example` as a checklist. Generate an encryption key:

```bash
openssl rand -base64 32
```

Set secrets in Supabase (do not commit the values):

```bash
supabase secrets set SITE_ORIGIN=https://connects.day
supabase secrets set SOCIAL_OAUTH_REDIRECT_URL="https://YOUR_PROJECT_REF.supabase.co/functions/v1/social-oauth?action=callback"
supabase secrets set SOCIAL_TOKEN_ENCRYPTION_KEY="YOUR_GENERATED_BASE64_KEY"
supabase secrets set META_CLIENT_ID="..." META_CLIENT_SECRET="..."
supabase secrets set TIKTOK_CLIENT_ID="..." TIKTOK_CLIENT_SECRET="..."
supabase secrets set YOUTUBE_CLIENT_ID="..." YOUTUBE_CLIENT_SECRET="..."
supabase secrets set X_CLIENT_ID="..." X_CLIENT_SECRET="..."
supabase secrets set SOUNDCLOUD_CLIENT_ID="..." SOUNDCLOUD_CLIENT_SECRET="..."
```

Supabase provides `SUPABASE_URL` and (on newer projects) `SUPABASE_PUBLISHABLE_KEYS` / `SUPABASE_SECRET_KEYS` to Edge Functions; legacy `SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY` are also supported by this function. Never put a secret key, provider secret or encryption key in `public/config.js` or GitHub.

## 3. Deploy the Edge Function

```bash
supabase functions deploy social-oauth --no-verify-jwt
```

`verify_jwt` is disabled for this function because the OAuth provider callback cannot carry a Supabase user JWT. The function validates the JWT itself for `start`, `status` and `disconnect`; the callback accepts only a short-lived, single-use state hash stored server-side.

## 4. Provider callback URL

Register this exact redirect URI in every provider app:

`https://YOUR_PROJECT_REF.supabase.co/functions/v1/social-oauth?action=callback`

The project ref must match the Supabase project used by the live site.

## 5. Provider requirements

- **Facebook Pages:** Meta app, Facebook Login, Page access and approved permissions such as `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`.
- **Instagram:** this flow targets Instagram Professional accounts (Business/Creator) linked to a Facebook Page. It will fail if no linked professional account is available. Consumer Instagram accounts are not supported by this API flow.
- **TikTok:** add Login Kit and Content Posting API products and request scopes. Direct Post is restricted to private visibility until the app passes TikTok's audit. Users must explicitly select posting privacy and interaction settings in the eventual publishing UI.
- **YouTube:** enable YouTube Data API v3 and configure OAuth consent. Upload and private channel access require OAuth scopes and may be subject to Google verification/quota policies.
- **X:** configure OAuth 2.0 Authorization Code with PKCE and the required read/write scopes. API access and pricing depend on the X developer project tier.
- **SoundCloud:** register a developer application and configure OAuth 2.1 with PKCE. Token refresh must be handled carefully because SoundCloud refresh tokens are single-use.

## 6. Configure Supabase Auth and public frontend

The user must already be signed in to connects.day. `public/config.js` must contain the actual Supabase Project URL and publishable key. Do not replace live credentials with placeholders. Open `/social-connections.html` after deploying the frontend and function.

## Security / known next steps

- The current Instagram connection selects the first linked professional account returned for the authorized Facebook user. A production multi-Page picker should be added before broad rollout.
- Implement provider-specific token refresh and revocation handling before relying on long-lived connections.
- Implement provider-specific publishing, upload status polling, webhook ingestion, metrics snapshots and retry/idempotency separately. Do not treat the connection foundation as those features.
- Add platform app review, privacy policy, data deletion callback and production security review before public launch.
