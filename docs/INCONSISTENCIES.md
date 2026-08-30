# Inconsistencies and Open Decisions

This file intentionally flags conflicts instead of silently resolving them.

| Area | Source conflict or gap | Handling in export |
| --- | --- | --- |
| Route start | Early content says Tijuana to La Paz; later updates say Mexicali-Calexico border crossing to La Paz. | Data defaults to Mexicali-Calexico because it appears as an explicit later update, but the conflict remains documented. |
| MVP timing | Technical spec says MVP in 8-10 weeks; project plan says 10 weeks MVP plus 4 weeks optimization. | Docs preserve both. |
| Phase 1 status | A dashboard mockup says Phase 1 is 100% complete, while the task list is unchecked. | Treated as an example dashboard, not actual completion. |
| Database provider | PostgreSQL is stated generically; CI/CD recap says PostgreSQL via Supabase. | `.env.example` and docs allow Supabase-backed PostgreSQL without claiming it is configured. |
| ORM | "Drizzle/Prisma" appears as an option; test and seed examples use Drizzle. | Export uses Drizzle-style schema and scripts; decision remains open. |
| Payments | Payment flow specifies Stripe Checkout; components mention Stripe Elements. | Export implements Checkout-oriented API stubs and marks Elements as not active. |
| Emails | ConvertKit is used for marketing; Resend is listed for transactional email. | Separate adapters are stubbed and disabled without keys. |
| Pricing | Product prices appear as `$X,XXX`; financial sections imply values such as average booking value. | No hard prices are treated as final. |
| Auth timing | Clerk is required for account routes, but account portal appears in Phase 3. | Account routes exist as placeholders; auth is not live. |
| External status | Several workflows and checklists imply production endpoints and live services. | Export includes configuration targets only. |
