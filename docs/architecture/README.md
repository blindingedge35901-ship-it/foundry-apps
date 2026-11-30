# Architecture overview

## System shape

The Foundry apps are separate PWAs with shared data contracts. They can be installed and used independently. A household may choose to use one, two or all three.

- **Home Resilience** owns household readiness data: pantry, household profile, food/water coverage, recipes, storage guidance and preparedness plans.
- **Gardening** owns crop knowledge, planting plans, growing logs and harvest records.
- **Home Energy** owns energy use, generation, storage, backup capacity and outage-related operating information.
- **Shared package** defines portable event envelopes and identifiers. It does not own user data.

## Data flow

Gardening may prepare a harvest event. Home Resilience imports it into the pantry only after validation and user confirmation. The import must be idempotent so retrying the same event cannot add duplicate stock.

Home Energy may publish a backup-power status snapshot for resilience planning. Home Resilience treats it as advisory input and must remain usable if Home Energy is absent.

## Storage and origins

Local IndexedDB is the default household data store. Browser storage is origin-scoped: different subdomains do not share IndexedDB or local storage. If independent subdomains are used, integration must use an explicit export/import or secure message/API bridge; never assume shared browser storage.

## AI boundary

Core workflows must function without AI. Optional AI calls go through a provider interface that can target on-device inference first and a future Foundry-managed inference service later. No provider credentials or household data are embedded in the public source repository.

## Current implementation status

Architecture baseline only. The actual app source import, cross-app integration tests, production build, device testing and deployment are still outstanding.
