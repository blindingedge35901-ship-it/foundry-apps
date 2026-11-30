# Security and privacy baseline

## Data minimization

- Keep household records on-device by default.
- Do not send pantry contents, household composition, location or readiness data to third parties without a clear user action and explanation.
- Process receipt images and other sensitive inputs locally where practical; let users discard source images after extraction.
- Do not store secrets, tokens, household backups or private records in GitHub.

## Local data protection

- Provide clear export, backup and restore workflows.
- Validate backup format and records before writing.
- Make restore an explicit user-confirmed operation.
- Use non-destructive schema migrations. Never silently clear a database to recover from a migration error.
- Explain that browser data can be lost when app storage is cleared or a device is lost; encourage periodic backups.

## App-to-app trust

- Treat imported events as untrusted input.
- Validate schema, type, quantity, units, lengths and dates.
- Require user confirmation before changing pantry or energy planning data.
- Make imports idempotent and auditable.

## Web security

- Serve only over HTTPS.
- Keep dependencies maintained and review advisories.
- Avoid embedding API keys in client bundles.
- Apply a restrictive Content Security Policy when deployment permits.
- Scope service-worker caches to each app; one app must never delete another app's caches.
- Test backup import against malformed and oversized files.

## Release gates

No public release until production build, dependency audit, offline behavior, data migration, backup/restore and Android/iOS browser tests pass.
