# CONNECTCS — Global Entertainment Network Product & Access Model

## Product promise
One account and one connected network for fans, artists, creators, brands and businesses. Each role gets a dedicated management workspace, while all roles can meet through the shared Network Hub: publish, discover, match, collaborate, book, vote, transact and report.

## Role workspaces
| Role | Management tools |
|---|---|
| Fan | Follow lists, community memberships, saved content, event calendar, voting and booking history |
| Artist | Artist profile, releases, content calendar, fan/community management, availability and booking requests, performance reports |
| Creator / KOL | Portfolio, media kit, rate card, availability, project pipeline, campaign deliverables, booking requests and performance reports |
| Brand | Campaign briefs, creator shortlists, approvals, campaign calendar, budget tracking, deliverables, ROI/report workspace |
| Business / Agency / Label | Organisation profile, team access, partner CRM, project pipeline, service/product catalogue, contract milestones and business reports |
| Event organiser | Event publishing, schedules, ticket/booking inventory, crew tasks, attendee communication, check-in and event performance reports |
| Admin / Moderator | Member and listing review, moderation queue, abuse reports, platform operations and audit review |

## Shared Network Hub
All members can publish within their permission scope:
- Content posts and announcements
- Products, services and merchandise
- Events, schedules and event updates
- Availability and booking offers
- Polls and voting
- Project ideas, briefs and collaboration requests
- Role-to-role discovery and opt-in matching

The current `network-workspace.html` provides the shared publishing interface and live public feed. The `0003_global_network_hub.sql` migration provides the database foundation for posts, bookings, polls, opt-in matching preferences, reports and usage metering. Poll option creation/voting UI, booking workflows, checkout and reporting dashboards still need dedicated implementation before production.

## Network flywheel
1. Users Join — Fan, Artist, Creator, Brand and Business.
2. Data Accumulation — use declared interests and permissioned activity signals only.
3. Better Discovery — recommend relevant content, artists, creators, events and businesses.
4. More Transactions — membership, booking, campaign and commerce.
5. More Network Value — useful outcomes encourage members to return and invite others.
6. Recurring Revenue Growth — subscription and transaction revenue can fund product improvement.

## Freemium boundary
| Capability | Starter | Advanced / paid add-on |
|---|---|---|
| Profile and discovery | Public profile, basic search | Enhanced discovery, advanced filters and saved searches |
| Publishing | Up to 10 new shared posts/month | Higher volume, scheduled publishing and team approvals |
| Fan tools | Follow, basic community participation | Premium community tools, member segmentation and advanced engagement |
| Artist / Creator | Starter profile, limited portfolio and project records | Audience analytics, media kit exports, campaign attribution, advanced booking and CRM |
| Brand | Starter brief and limited creator discovery | Multi-campaign workspace, approvals, shortlisting at scale and exportable campaign reports |
| Business | Basic organisation profile and opportunity records | Team seats, CRM automation, pipeline intelligence and organisation controls |
| Events | Basic event listing | Multi-event operations, ticketing integrations, check-in and attendance analytics |
| Reports | Basic activity overview | Advanced audience, campaign, event, commerce and business impact reports |
| Automation / API | Not included | Usage-metered automation, integrations and API access |

## Monetisation principles
- Charge for meaningful value or resource use, not for opening a screen.
- Offer role-based subscriptions plus add-ons for high-cost features.
- Meter report exports, advanced analytics, automation runs, team seats, campaign volume and ticketing integrations.
- Show clear usage allowances, overage rules and renewal terms before purchase.
- Payment provider, tax, invoices, refunds and webhook entitlement activation must be implemented server-side before accepting payment.

## Privacy, trust and international readiness
- Matching is opt-in and uses member-declared roles, capabilities and interest tags.
- Do not infer sensitive attributes or expose private behavioural profiles.
- Users control profile visibility and public/private post settings.
- Add moderation, reporting, blocking, consent, data export and deletion workflows before broad launch.
- Country, language and currency fields are groundwork, not proof of full localisation. Add translated UI, timezone-safe event operations, local tax/payment support and jurisdiction-specific privacy compliance before entering each market.

## Current implementation status
- Implemented in this build: refreshed homepage, role-oriented ecosystem cards, central Network Hub page, shared post publishing and public feed when Supabase is configured, database schema for bookings/polls/matching/reports/usage events, starter post quota.
- Not yet production-complete: payment checkout/webhooks, full role dashboards, poll and booking front-end workflows, matching engine, advanced analytics calculations, report exports, organisation/team permission matrix, moderation reporting UI, full translations and legal review.
