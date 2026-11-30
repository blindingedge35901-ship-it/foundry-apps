# Gardening harvest import

## Purpose

Allow a user to transfer a harvest record from the standalone Gardening app into the Home Resilience pantry without requiring cloud sync or shared browser storage.

## Current flow

1. Gardening exports one `gardening.harvest-recorded` JSON event.
2. The user opens Home Resilience → Connected apps → Import harvest JSON.
3. Home Resilience validates schema version, source app, event type, event ID, crop name, quantity, unit and dates.
4. Home Resilience shows a confirmation containing crop, quantity, unit and harvest date.
5. The pantry record and imported-event ledger entry are written in one IndexedDB transaction.
6. If the event ID has already been imported, the replay is ignored.

## Data handling

- Crop name becomes the pantry item name.
- Category is `Garden Produce`.
- Quantity and unit are preserved; no silent unit conversion occurs.
- A recognized storage location is retained; unknown locations default to Pantry Shelf.
- Harvest date, cultivar, storage method and notes are retained in notes.
- Expiration date is left blank; it is never inferred from harvest date.
- Imported items remain editable and deletable like other pantry items.
- Editing preserves the original event ID so the same source event cannot be replayed to create a duplicate.

## Backup and restore

Backup v3 includes imported event IDs. Restoring v1/v2 backups remains supported. When restoring older backups, imported IDs are reconstructed from pantry records that contain an `originEventId`.

## Limitations

This is a manual file handoff. It is not automatic synchronization, direct inter-app messaging or cloud transfer. Separate app subdomains have separate IndexedDB stores; do not assume they share data.
