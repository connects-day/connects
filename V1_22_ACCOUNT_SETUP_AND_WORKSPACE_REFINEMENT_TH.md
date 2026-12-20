# CONNECTS.DAY V1.22 — Account Setup & Workspace Refinement

## Included
- Reduced nested panel/card framing across authenticated workspace forms and cards.
- Added display name, date of birth and profile photo selection to account creation.
- Profile photo is staged in auth metadata when email confirmation is required, then uploaded to the `connects-media` bucket at first authenticated sign-in.
- Date of birth is stored in the owner-only `account_settings` table and is not placed in public profile fields.
- Added private birthday field to Profile settings for later edits.
- Kept the homepage `public/index.html` unchanged.

## Required Supabase step
Run `supabase/migrations/0014_private_birthday_profile_setup.sql` after migrations 0001–0013. The `connects-media` bucket and storage policies from migration 0013 must already be installed.

## Mission feature audit
The V1.18 and V1.21 source packages inspected for this release do not contain a mission module, mission tables, mission routes or mission UI. This release does not delete or replace a mission feature; the referenced mission system needs its earlier source/version or specification to restore accurately.

## Validation boundary
Static JavaScript syntax and archive integrity should be checked before deployment. Live signup, email-confirmation, storage upload and RLS behaviour require testing against the intended Supabase project.
