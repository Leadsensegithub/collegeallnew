# CollegeAll V2 (client)

The rebuild of [collegeall.com](https://collegeall.com) on Next.js. It replaces the legacy PHP site in `D:\collegeall`, which stays untouched and live until the migration is approved.

**Status:** Phase 2 (design system) and the initial homepage (`/`) are in place, along with a 404 page and `robots.txt`. Every page is `noindex`.

## Requirements

- Node.js 22.12 or newer (developed on Node 24)
- npm 10 or newer

## Getting started

```bash
npm install
npm run dev                     # http://localhost:3000 (zero env vars required)
```

Optional local overrides can be placed in `.env.local` (see [.env.example](.env.example)).

## Scripts

| Command                    | What it does                                                               |
| -------------------------- | -------------------------------------------------------------------------- |
| `npm run dev`              | Development server (Turbopack)                                             |
| `npm run build`            | Production build (works with zero env vars configured)                     |
| `npm run start`            | Serve the production build (works with zero env vars)                      |
| `npm run start:standalone` | Serve the `NEXT_OUTPUT=standalone` server bundle                           |
| `npm run lint`             | ESLint, zero warnings allowed                                              |
| `npm run typecheck`        | Generate route types, then `tsc --noEmit` (strict)                         |
| `npm run format`           | Prettier write                                                             |
| `npm run format:check`     | Prettier check (CI)                                                        |
| `npm test`                 | Run Vitest unit and component tests                                        |
| `npm run test:e2e`         | Run Playwright smoke, UI, and WCAG 2.2 AA tests against a production build |
| `npm run check`            | format:check + lint + typecheck + test                                     |

## Environment

All variables are optional for building, starting, and deploying the frontend UI. Integrations validate their own variables only when activated. Summary (see [.env.example](.env.example)):

| Variable                | Scope               | Required                            | Notes                                                                                                           |
| ----------------------- | ------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_NAME` | public (build time) | no                                  | Defaults to `CollegeAll`                                                                                        |
| `NEXT_PUBLIC_APP_URL`   | public (build time) | no                                  | Canonical origin (`metadataBase`); falls back to `http://localhost:3000` in dev and is omitted in prod if unset |
| `APP_ENV`               | server only         | no                                  | `development` \| `staging` \| `production`. Default `development`.                                              |
| `SITE_INDEXING`         | server only         | no                                  | `allow` \| `deny`. Default `deny`.                                                                              |
| `API_BASE_URL`          | server only         | only when backend API calls execute | CollegeAll REST API. Validated lazily inside `serverApiRequest()`.                                              |
| `API_TIMEOUT_MS`        | server only         | no                                  | Default `10000`                                                                                                 |
| `NEXT_OUTPUT`           | build option        | no                                  | `standalone` for Docker/VPS output                                                                              |

Search engines may index the site **only** when `APP_ENV=production` **and** `SITE_INDEXING=allow`, at both build time and runtime.

## Project layout

```text
src/
  app/            routes, layouts, error/loading/not-found boundaries, robots.ts
  components/     ui/ primitives, layout/ (header, nav, footer), brand/, marketing/, feedback/
  features/       feature modules (home/ including schemas.ts, components/, data/)
  config/         environment schemas and accessors, app.config.ts, navigation.ts
  lib/            indexing policy, cache.ts, security.ts, server logging, start-up checks
  schemas/        shared Zod schemas
  services/       api/ (BFF clients, errors, endpoints) and monitoring/ (error & metric adapter)
  types/          shared TypeScript types
  utils/          small pure helpers (URL, cn)
  instrumentation.ts   start-up env validation, monitoring error hook
  proxy.ts             runtime X-Robots-Tag safeguard
docs/             system/frontend/API/security architecture, guides, API contracts, CI/CD, testing
e2e/              Playwright end-to-end and WCAG accessibility tests
```

## Documentation

- [System architecture](docs/architecture/SYSTEM_ARCHITECTURE.md)
- [Frontend architecture](docs/architecture/FRONTEND_ARCHITECTURE.md)
- [API architecture](docs/architecture/API_ARCHITECTURE.md) and [API contracts](docs/API_CONTRACTS.md)
- [Security architecture](docs/architecture/SECURITY.md)
- [Environment configuration](docs/ENVIRONMENT_CONFIGURATION.md)
- [Testing strategy](docs/TESTING_STRATEGY.md)
- [CI/CD pipeline](docs/CI_CD.md)
- [Architecture overview](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN_SYSTEM.md) and [design reference analysis](docs/DESIGN_REFERENCE_ANALYSIS.md)
- [Homepage implementation](docs/HOMEPAGE_IMPLEMENTATION.md)
- [Development guidelines](docs/DEVELOPMENT_GUIDELINES.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Existing project audit (Phase 0)](docs/EXISTING_PROJECT_AUDIT.md)
