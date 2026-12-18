# CONNECTS.DAY V1.19 — Account, workspace and navigation alignment

## Navigation and authentication
- Removed the nested `public/login/` route and its `index.html`.
- Installed the supplied `login.html` as `public/login.html`.
- Updated all `/login/` destinations to `/login.html`, including global Join calls-to-action.
- After authentication, members are directed to `/member-workspace.html`.
- When a valid Supabase session exists, the shared Join navigation action changes to My workspace.

## Account and workspace
- The member workspace checks for an active Supabase session and routes unauthenticated visitors to the sign-in page.
- It reads the signed-in member's `profiles` row and their own `workspace_records` using the existing owner-scoped RLS model.
- Members can create a workspace record from the member workspace. The database remains authoritative for permissions and starter-plan limits.
- Sign out clears the Supabase session and returns to `/login.html`.

## Design system
- Unified typography scale, responsive heading sizes, spacing, surfaces, borders, controls, focus states and motion preferences.
- Accent is `#12B6E9` for restrained highlights; buttons remain neutral white/black.
- Shared stylesheet is loaded last on each page so page-level styles do not override the common design tokens.

## Deployment requirements
- Keep `public/config.js` populated with the correct Supabase project URL and publishable key.
- Ensure migrations `0001` and `0002` (at minimum) have been applied to the connected Supabase project.
- Verify the Supabase Auth redirect URL includes `https://connects.day/member-workspace.html`.
- This update does not invent or alter payment activation, subscription entitlements, social-provider setup or privileged role permissions.
