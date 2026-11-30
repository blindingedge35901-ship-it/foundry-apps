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

## Migration source

The supplied Android Studio project is the reference for existing features and data fields. Its Room database is version 8 and includes a destructive migration fallback. Do not reproduce that fallback. The web app cannot directly access the Android app's private Room database; a deliberate export/import bridge is required for users who need to transfer existing records.

## Current status

A v0.3 prototype archive exists in Dropbox. The complete source has not yet been committed into this repository. Build and device validation are not complete. See the migration review in the prototype archive before changing data models.
