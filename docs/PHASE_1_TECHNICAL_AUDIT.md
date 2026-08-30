# Phase 1 Technical Audit

Source: `docs/source/Bajalive-project.docx`

## Scope

Phase 1 is the foundation block for the Baja Live Tour website and booking platform. The source document defines it as Weeks 1-2 and includes project setup, planning, design system, technical foundation, CMS architecture, initial seed data, environment templates, and deployment process documentation.

## Canonical Stack From Source

- Framework: Next.js 14 with App Router
- Repository shape: monorepo with `apps/web` and shared `packages`
- Package manager: pnpm
- Build orchestration: Turborepo
- CMS: Sanity
- Database: PostgreSQL, later specified as PostgreSQL via Supabase
- Auth: Clerk
- Payments: Stripe Checkout, with some Stripe Elements terminology present
- Email: ConvertKit for marketing automation; Resend for transactional email
- Maps: Mapbox GL JS and Mapbox Static Images API
- Analytics: PostHog or custom tracking; later also GA4/Looker Studio references
- Hosting: Vercel
- Testing: Vitest, Supertest, Playwright
- CI/CD: GitHub Actions

## Phase 1 Coverage in This Export

Done in this package:

- Created the monorepo folder structure from the technical spec.
- Added Next.js App Router routes for marketing, tours, booking, account, auth, and API surfaces.
- Added source-derived tour and brand data.
- Added TypeScript, Tailwind, ESLint, Vitest, and Playwright configuration files.
- Added Sanity schema files for tour, post, author, and site settings.
- Added Drizzle-style PostgreSQL schema and seed script skeletons.
- Added safe integration adapters that require explicit env configuration.
- Added GitHub workflow skeletons for CI, deployment, migrations, security, and Lighthouse.
- Added `.env.example` and required secret references.
- Added audit, manifest, traceability, and integration-status docs.

Not done because credentials/configuration are not available:

- No live Stripe products, prices, webhooks, or payments.
- No live Sanity project, dataset, content sync, or asset library.
- No live Clerk auth tenant.
- No live ConvertKit forms, tags, sequences, or webhooks.
- No live Resend transactional sender/domain.
- No live Mapbox style/token.
- No live PostHog, GA4, Looker Studio, Sentry, Slack, Codecov, or Vercel project.
- No DNS changes for `bajalive.net` or `staging.bajalive.net`.

## Launch Blockers

- Real service accounts and credentials must be created.
- Pricing remains unresolved in several places as `$X,XXX`, while financial tables imply an average booking value.
- Route start point has conflicting language: Tijuana to La Paz appears earlier; Mexicali-Calexico to La Paz appears later.
- ORM is unresolved in the source: `Drizzle/Prisma` is stated, while later examples use Drizzle.
- Payment UI has conflicting terminology: Stripe Checkout is the flow, but `PaymentForm (Stripe Elements)` appears in component architecture.
- The source shows a project dashboard with "Phase 1 Foundation 100%" as a template/example. This export does not treat that as actual completion.

## Phase 1 Next Actions

1. Confirm route start point and update all copy, data, maps, FAQs, and booking logistics.
2. Confirm pricing and capacity for each tour/departure.
3. Choose Drizzle or Prisma. This export uses Drizzle-style files because the later test/seed examples use Drizzle.
4. Confirm whether account/auth belongs in MVP or Phase 3.
5. Create real service projects and fill `.env.local`.
6. Run a dependency install and baseline local build.
7. Replace placeholder media with licensed Baja Live assets.
