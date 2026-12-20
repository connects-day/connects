# CONNECTS.DAY V1.16 — Unified Member Experience & Owner Operations

## What changed
- Added one consistent cross-module navigation bar to authenticated member workspaces.
- Refined the workspace visual language with light neutral surfaces, readable typography, rounded cards, and the CONNECTS.DAY cyan accent (`#12B6E9`).
- Kept existing Supabase authentication and data ownership behavior; the shared Supabase session is reused when navigating between modules.
- Added member password recovery: Forgot password sends a Supabase recovery email; the recovery link opens a dedicated new-password form; the member must save the new password before returning to sign-in.
- Owner Console no longer auto-opens from a previously persisted session on page load. Owner must explicitly sign in. A recovery link opens the password reset form, and a successful password change signs out and requires a fresh sign-in.
- Added an owner-only platform overview RPC and dashboard for aggregate member, post, listing, event, workspace, and usage counts plus the latest 20 records across modules.

## Deployment
1. Deploy the updated `public/` files.
2. Apply `supabase/migrations/0012_owner_platform_overview.sql` after migrations 0001–0011.
3. Confirm the Owner account is present in `public.platform_developers` with `access_level = 'owner'` or `developer`.
4. In Supabase Authentication URL Configuration, allow the production and preview callback URLs used by `/login.html?mode=recovery` and `/developer-console.html?mode=recovery`.
5. Test both password recovery flows using real Supabase email delivery.

## Security notes
- The browser never receives a service-role key.
- Owner metrics are returned only after server-side allow-list verification in the RPC.
- The overview intentionally exposes aggregate metrics and recent record titles/statuses, not private member profile fields.
- The shared session does not grant public members Owner privileges. Owner access remains controlled by `public.platform_developers`.
- Existing module RLS policies remain authoritative for member data access.
