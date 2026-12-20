# CONNECTS.DAY V1.19 — Premium Dark & Social Experience

- Unified premium dark visual system across static pages and authenticated modules.
- Accent color locked to #AEEFFF.
- Contextual workspace navigation labels by module.
- Authenticated workspace shell includes Profile and Log out actions.
- Added member profile editor with avatar upload using `profiles.avatar_url`.
- Added photo/video uploads and external post URL attachment to Network Hub posts using `hub_posts.metadata`.
- Added Supabase Storage bucket and owner-scoped policies in migration 0013.

## Deployment
1. Deploy the updated `public/` static assets.
2. Apply `supabase/migrations/0013_connects_media_storage.sql` after migrations 0001–0012.
3. Ensure Supabase Storage and the existing profile / hub_posts RLS policies are enabled.
4. Test avatar upload, image/video post upload, external link posts, and sign out using a member account.

External platform URLs are stored as links in the post card; native inline embeds depend on each platform's embed/OEmbed policy and are not falsely represented as guaranteed.
