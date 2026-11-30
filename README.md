# The Foundry Apps

A family of independent, offline-first Progressive Web Apps (PWAs) designed to work together.

## Roadmap

1. **Home Resilience** — household pantry, food and water readiness, recipes, storage guidance, budgeting and preparedness.
2. **Gardening** — crop planning, growing guidance, harvest records and garden inventory.
3. **Home Energy** — household energy use, backup power and resilience planning.

## Repository layout

- `apps/home-resilience/` — first app; migration from the supplied Android project.
- `apps/gardening/` — standalone gardening app.
- `apps/home-energy/` — standalone home energy app.
- `packages/shared/` — versioned event contracts and shared utilities.
- `docs/architecture/` — architecture, privacy, security and integration decisions.

## Principles

- Each app remains useful independently and works offline for its core workflows.
- Household data stays on the user's device by default; no cloud sync is assumed.
- App-to-app data exchange uses explicit, versioned contracts and user-approved actions.
- Home Resilience coordinates household readiness but is not a single point of failure.
- Core functions do not require AI. Optional AI is behind a provider interface, with on-device inference preferred.
- GitHub stores source code only. Never commit household records, credentials, API keys or private user data.
- Backups and restore paths are product features, not afterthoughts.

## Initial technology direction

React, TypeScript, Vite, service workers/PWA support and IndexedDB. Validate Android Chrome and iOS Safari separately, especially camera, storage, notifications and background behavior.

## Status

The repository structure and architecture baseline are being established. The Home Resilience PWA prototype exists in a separate development archive; it has not yet been imported here as a complete source tree or certified by a production build. See `docs/architecture/README.md` for the current plan.
