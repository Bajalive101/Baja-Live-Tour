# Baja Live Tour

VS Code-ready Phase 1 export for the Baja Live Tour website and booking platform.

This package was generated from `docs/source/Bajalive-project.docx`, which is treated as the source of truth. The scaffold preserves the document's terminology and open requirements, including known conflicts listed in `docs/INCONSISTENCIES.md`.

## What this is

- Next.js App Router web app scaffold
- Marketing, tour, booking, account, auth, API, Sanity, database, CI/CD, and docs folders
- Source-derived tour data and brand requirements
- Placeholder-safe integration adapters
- Phase 1 technical audit and canonical manifest

## What this is not

This export does not make external services live. Stripe, Sanity, Clerk, ConvertKit, Mapbox, PostHog, Resend, Vercel, GitHub Actions, Slack, Codecov, Sentry, and Lighthouse CI require real accounts, credentials, secrets, and deployment setup before production use.

## Open in VS Code

1. Unzip the package.
2. Open the `baja-live-tour` folder in VS Code.
3. Copy `.env.example` to `.env.local` and fill only the services you are actually ready to test.
4. Install dependencies with `pnpm install`.
5. Start the web app with `pnpm dev`.

## Main commands

```bash
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Key documents

- `docs/PHASE_1_TECHNICAL_AUDIT.md`
- `docs/CANONICAL_MANIFEST.md`
- `docs/INCONSISTENCIES.md`
- `docs/REQUIREMENTS_TRACE.md`
- `docs/INTEGRATION_STATUS.md`
