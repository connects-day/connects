# CONNECTS.DAY V1.25 — Account onboarding and member workspace

## Changes
- Login / Create account now handles authentication only (email + password or social login). Profile photo and date of birth are no longer requested on the public login page.
- After authentication, members complete profile setup inside `/onboarding.html`.
- Profile setup now supports Fan, Artist, Creator, Brand & Business, Media & Press, Industry Professional, Event Organizer and Other.
- Selecting Other reveals a required free-text identity field. Selecting Other for category or country also reveals a required specification field.
- Date of birth is saved privately to `account_settings.date_of_birth`; it is not saved in public member profile data.
- Optional profile photos are uploaded to the existing `connects-media` bucket and saved to `member_profiles.avatar_url`.
- The member workspace header now uses internal workspace navigation instead of the public Discover / Join connects.day header.

## Deployment
1. Deploy all files in `public/` to the existing GitHub Pages / hosting repository, preserving paths.
2. In Supabase SQL Editor, run `supabase/migrations/0015_member_profile_types.sql` after migrations 0010 and 0014 are already applied.
3. No new bucket is created; photo upload uses the existing `connects-media` bucket and its policies from migration 0013.
4. Test a new email account, email confirmation, first sign-in, each profile type, Other detail, photo upload, date of birth save, profile switching and sign-out.

## Notes
- This version does not alter existing member records or authentication providers.
- Organization creation remains enabled for Brand & Business and Event Organizer and uses the existing organizations / organization_members tables.
- If migration 0010, 0013 or 0014 has not been applied, resolve the existing migration prerequisites before deploying this onboarding flow.
