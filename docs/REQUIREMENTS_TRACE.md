# Requirements Trace

| Source requirement | Export location |
| --- | --- |
| Brand identity: Baja Live Tour, bajalive.net, guided overland adventures | `apps/web/lib/content/brand.ts` |
| Six tour pages: winter, surf, kite, sportfishing, dive, whale watching | `apps/web/lib/content/tours.ts`, `apps/web/app/(marketing)/tours/[slug]/page.tsx` |
| Booking flow: date, details, addons, payment, confirmation | `apps/web/app/(booking)/book/[tourSlug]/*` |
| API routes for tours, bookings, lead, contact, webhooks, account, admin | `apps/web/app/api/**/route.ts` |
| PostgreSQL schema for users, tours, departures, bookings, travelers, addons, subscribers, reviews, contacts | `apps/web/lib/db/schema.ts` |
| Sanity schemas for tour, blog post, author, site settings | `sanity/schemas/*` |
| ConvertKit tags and email automation | `apps/web/lib/email/convertkit.ts`, `apps/web/lib/content/brand.ts` |
| Stripe Checkout flow and webhooks | `apps/web/lib/stripe/checkout.ts`, `apps/web/app/api/bookings/create/route.ts`, `apps/web/app/api/webhooks/stripe/route.ts` |
| Mapbox route map | `apps/web/lib/maps/mapbox.ts`, `apps/web/components/marketing/RouteMap.tsx` |
| Analytics events | `apps/web/lib/analytics/events.ts` |
| CI/CD pipeline and secret list | `.github/workflows/*`, `.env.example` |
