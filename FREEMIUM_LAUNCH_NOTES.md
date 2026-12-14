# CONNECTCS Freemium Homepage — Implementation Notes

## Homepage experience
- Six feature cards open an interactive in-page preview: Discover, Fan, Artist, Creator, Experiences, Brand & Business.
- Preview interactions (search filtering, follow toggles, event-interest toggles, and sample workspace actions) use clearly labelled sample data. They do not create real network records.
- Every preview offers the relevant free signup path. Brand & Business offers separate Brand and Business role signup. Experiences offers Organizer and Fan signup.
- The homepage has a persistent Join Free action mapped to the selected feature role.

## Free / paid model presented
- Free: account, basic profile, discovery and core participation.
- Optional paid add-ons: visibility boosts, sponsored promotion / advertising, advanced data and downloadable reports.
- No prices or charges are represented as live. Payment checkout, subscriptions, webhooks and paid entitlement enforcement must be implemented server-side before collecting money.

## Production activation required
1. Configure `public/config.js` with the real Supabase project URL and publishable/anon key.
2. Confirm Supabase Auth email/password signup, email templates and allowed redirect URLs.
3. Apply the included SQL migrations to the intended Supabase project.
4. Before monetizing, implement a payment provider, server-side checkout session creation, signed webhook verification, subscription/add-on entitlements, invoices, refunds and cancellation.
5. Replace sample preview data with real permissioned data only after the relevant data models and APIs are ready.

Never put Supabase service-role keys, payment secrets or database passwords in browser files.
