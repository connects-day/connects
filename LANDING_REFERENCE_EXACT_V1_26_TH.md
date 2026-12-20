# CONNECTS.DAY V1.26 — Landing Page Reference Exact

## Homepage correction
- Replaced `public/index.html` with the exact user-supplied `index(1).html` reference.
- No new theme stylesheet is injected into the homepage.
- Removed the previous homepage-only dark override and shared theme stylesheet link by restoring the complete reference file.
- Preserved the reference's own HTML structure, CSS, JavaScript, navigation labels, page sections, cards, responsive rules, and footer.
- Preserved all other files and the member onboarding/internal navigation changes from V1.25.

## Deployment
Upload the contents of `cday_patch` to the GitHub repository root, preserving folder structure, then commit and push.
No Supabase migration is included or required for this homepage-only correction.
After deployment, hard refresh `https://connects.day/` (Ctrl+F5) and compare with the supplied `index(1).html`.
