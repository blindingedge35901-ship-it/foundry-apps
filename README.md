# The Foundry Apps

A family of independent, offline-first Progressive Web Apps (PWAs) designed to work together.

## App roadmap

1. **Home Resilience** — household pantry, food and water readiness, recipes, storage guidance, budgeting, and preparedness.
2. **Gardening** — crop planning, growing guidance, harvest records, and garden inventory.
3. **Home Energy** — household energy use, backup power, and resilience planning.

## Architecture principles

- Offline-first and independently useful apps.
- Local-first household data; no cloud sync by default.
- Shared, versioned data contracts for app-to-app integration.
- Home Resilience acts as the household hub, but is not a single point of failure.
- Gardening harvests can be offered to the Home Resilience pantry through an explicit user-approved handoff.
- Home Energy can contribute backup-power information to resilience planning.
- Core functionality must not depend on AI.
- Optional AI provider interface supports on-device inference first and a future Foundry-hosted inference service.
- Never commit household data, credentials, API keys, or private user records.

## Initial technology direction

React, TypeScript, Vite, service workers/PWA support, and IndexedDB (with Dexie or an equivalent wrapper). Validate browser and device capabilities at runtime, especially camera access, local storage, notifications, and background behavior.

## Development status

This repository is the source-control home for The Foundry app family. Individual app implementation and release readiness must be verified through builds and device testing; a source archive alone is not a production release.
