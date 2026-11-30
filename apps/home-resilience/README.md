# Home Resilience

First app in The Foundry roadmap. It is the household readiness hub, not a required dependency for the other apps.

## Scope

- Pantry inventory and stock thresholds.
- Household profile and food/water coverage estimates.
- Recipes and pantry-aware meal planning.
- Food storage guidance.
- Water management and preparedness planning.
- Grocery budgeting, stock-up plans and deal discovery.
- Barcode scanning, product lookup and QR container labels.
- Import of user-approved Gardening harvest events.
- Optional AI assistance behind a provider interface; core workflows remain non-AI.

## Current PWA milestone — v0.4 prototype

The local PWA prototype includes pantry CRUD, household settings, low-stock tracking, JSON backup/restore, and a manual Gardening harvest JSON import. The harvest import validates the shared event format, asks for confirmation, stores the pantry record and event ID atomically, and rejects duplicate event IDs.

Backup format v3 preserves imported event IDs and remains backward-compatible with v1/v2 PWA backups. IndexedDB schema v2 adds an import ledger without clearing existing pantry or settings records.

## Migration source and safety

The supplied Android Studio project is the reference for existing features and data fields. Its Room database is version 8 and includes a destructive migration fallback. Do not reproduce that fallback. The web app cannot directly access the Android app's private Room database; a deliberate export/import bridge is required for users who need to transfer existing records.

The Android source review identified the existing Dashboard, Pantry, Cook/recipes, Guide, Budget & Prep, Water Management, barcode scanner, QR container labels, and grocery circular/deal logic. The Garden Encyclopedia is excluded from this app and belongs in the standalone Gardening app.

## Not yet implemented or verified

Recipes, QR label generation/printing, barcode camera flow and product lookup, detailed water-management migration, savings ledger, incremental stock-up plans, preferred stores/deals, receipt OCR, subscription entitlement, and AI runtime remain future work. The harvest handoff is currently a user-selected JSON file; automatic app-to-app messaging is not implemented.

The prototype has passed strict TypeScript checking for its core data/contracts modules and focused contract behavior checks. A full React/Vite production build has not been verified because the development environment cannot resolve the npm package registry. Do not deploy until dependencies install, the production build passes, and Android/iOS browser testing is complete.
