# CONNECTCS — Feature Access Model

This is the proposed commercial boundary for the current build. No prices are hard-coded because pricing should be validated against operating costs, payment fees and willingness to pay by role.

| Role | Free starter access | Advanced / separately monetised access |
|---|---|---|
| Fan | Profile, follows, basic saved activity, limited collections | Curated collections, early-access alerts, premium community experiences |
| Artist | Public artist profile, starter release/project records | Audience analytics, campaign attribution, exportable reports, fan segmentation |
| Creator | Public creator profile, starter portfolio/project records | Audience insights, content performance, campaign reporting, advanced portfolio analytics |
| Brand | Basic brief and partner discovery | Multi-campaign management, approvals, creator shortlisting at scale, reporting exports |
| Business | Business profile and starter opportunity records | Team seats, CRM automation, advanced pipeline reporting, organisation controls |
| Organizer | Starter event workspace and event details | Multi-event operations, ticketing integrations, attendance analytics, team/crew controls |

## Starter limits in this build

- Five new workspace records per user per calendar month.
- Records can be created, viewed, marked complete, archived and deleted.
- The quota is enforced by a Postgres trigger, not only by the browser UI.
- An active subscription whose `plan_code` is not `free` or `starter` bypasses this record quota.

## Paid access and usage-based billing

The workspace presents advanced capabilities as paid-plan features, but checkout, payment webhooks, metered billing, invoices, tax handling and entitlement activation are **not yet implemented**. Do not accept payment or promise paid feature access until those server-side services are connected. Recommended next implementation is to meter high-cost actions separately (for example analytics exports, audience reports, team seats, campaign volume and ticketing integrations), then charge by monthly allowance plus overage or role-specific add-ons. Avoid charging simply because a member opens a page; meter meaningful resource-consuming actions.
