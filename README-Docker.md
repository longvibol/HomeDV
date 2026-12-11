# HomeLedger SaaS 4.0 — development release
Upgrade of Enterprise 3.0. Existing database schema and Docker volume name are retained. Keep the same Compose project name (`-p` if needed) and DB password to reuse your existing database. Back up before upgrading. Public mode requires an account; old browser-only records are not automatically imported. Export them from v3 first and import JSON under Backup after signing in.

## Local Windows / Docker Desktop
Copy-Item .env.example .env
Set DB_PASSWORD to a long random alphanumeric password (avoid URL reserved characters). Then:
```
docker compose up --build -d
docker compose ps
```
Open http://localhost:8080 and register. Password minimum 12 characters. No shared default admin password.

## Public server
Use a Linux server with Docker Compose, a real domain pointing to its public IP, and firewall ports 80/443 open. Do not expose PostgreSQL or 8080 publicly. Set DOMAIN and DB_PASSWORD in .env. Run:
```
docker compose -f compose.yaml -f compose.public.yaml up --build -d
```
Caddy provisions TLS when DNS and ports are correct. Open https://YOUR-DOMAIN. The local 8080 binding remains loopback-only; public mode uses secure cookies so sign in via HTTPS. Do not use the direct app port as a public endpoint.

## Backup and recovery
Use `docker compose exec -T db pg_dump -U homeledger -Fc -f /tmp/ledger.dump homeledger` then `docker compose cp db:/tmp/ledger.dump ./ledger.dump`. Store encrypted backups off-server and test restores separately. Never use `down -v` unless intentionally deleting data. Users can export JSON/CSV in Backup.

## Verification and limitations
Node syntax checked only; Angular build, PostgreSQL integration, Caddy and multi-user isolation require runtime testing. Existing JSONB snapshot storage and receipt limits remain. No email verification, password reset, MFA, billing, platform admin console or automated recurring job yet. Rate limiting is per-process; use one app replica until shared rate limits are implemented. Do not launch for untrusted public users before security review, privacy policy, account recovery, abuse controls, restore testing and load testing. No claim of unlimited scale. Existing roles remain owner/editor/viewer; viewer writes are rejected server-side. Local mode now requires the backend. Test two accounts, separate records, workspace membership, logout, conflicting writes, receipt downloads and backup restore before launch.
