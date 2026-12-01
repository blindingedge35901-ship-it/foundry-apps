# Home Resilience PWA (`apps/home-resilience`)

Offline-first Progressive Web App (PWA) for tracking **pantry, fridge, and freezer** inventory so households can manage food stock and rotation without depending on constant internet connectivity or app-store gatekeepers.

## Core Design Principles

- **Offline-First Storage:** Store inventory items, locations (`pantry`, `fridge`, `freezer`), quantities, and expiration/rotation dates locally using **IndexedDB** paired with a **Service Worker** for instant offline loading.
- **Storage Safety & Export:** Support one-tap **JSON / CSV export and import** and prompt users to install/bookmark the app on their device so browser cache cleanup does not wipe household records.
- **Standalone Hosting:** Build and serve from a dedicated path on `foundryguild.org` (outside WordPress page/cache rules) while keeping articles and guides free on the main site.

## Planned Modules

1. **Inventory Ledger:** Fast add/adjust/consume controls for pantry, fridge, and freezer items with low-stock and expiration indicators.
2. **Offline Sync & Backup:** Local persistence with manual JSON/CSV snapshot export/restore and zero mandatory cloud lock-in.
3. **Foundry Integration:** Linked cleanly from The Foundry's **Physical Infrastructure** track as a practical household tool.
