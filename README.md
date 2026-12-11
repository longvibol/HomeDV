# V5.1.1 build-root hotfix

Extract this ZIP directly into the Git repository root. The root must contain package.json, angular.json, vercel.json, src/, api/, server/ and scripts/. Set Vercel Root Directory to ./ (not server), Angular preset, npm run build, dist/tracker/browser, Node 22.x. Keep DATABASE_URL unchanged. Run npm install and npm run build before pushing.

# HomeLedger 5.0 — GitHub + Vercel

Angular 19 frontend, Express API via `api/[...path].mjs`, external PostgreSQL. Existing V4 financial modules and schema retained. Docker remains optional (see README-Docker.md).

## Deploy
1. Create a Neon PostgreSQL database at https://neon.tech/ and copy its pooled connection string (SSL required). Use a separate database for previews.
2. Create a GitHub repository, upload the contents of this folder (including hidden configuration files, excluding secrets). Or use:
   ```sh
   git init
   git add .
   git commit -m "HomeLedger V5"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/homeledger.git
   git push -u origin main
   ```
3. At https://vercel.com/new import the repository. Root directory: repository root; framework Angular; build `npm run build`; output `dist/tracker/browser`; Node 22.x.
4. Add environment variable `DATABASE_URL` with the Neon pooled connection string. Set it for Production; configure separate preview DB if needed. Do not commit it. Leave PUBLIC_ORIGIN unset unless you have one fixed canonical origin.
5. Deploy. Open `/api/health` on the deployed domain; expect `{"ok":true}`. Then register an account (12+ character password), create an expense, reload, log out and log in, verify persistence. Test a second account cannot see the first account's data.

## Limits and operations
- Vercel HTTPS enables secure cookies automatically. Same-origin API calls; no separate frontend API URL required.
- Schema initialized on first API request; DB role needs DDL rights. Existing data is not automatically migrated; use a PostgreSQL backup/restore or application JSON export/import.
- Vercel function request/response size limits apply to the existing JSON state and base64 receipts. Keep records/attachments small; object storage and paginated records are future work.
- No background timers in Vercel; schedule database maintenance separately (expired sessions and old auth_limits rows). Rate limits are persisted in PostgreSQL, keyed by IP hash; review proxy configuration and abuse protection before public launch.
- Email verification, password reset and MFA remain unimplemented. Public deployment is not production-certified. Review Vercel plan terms for commercial use.
- Verification: Node syntax and ZIP integrity only. npm dependencies unavailable in local cache; Angular build and actual Vercel/Neon integration not tested.

## v5.1.0 authentication hotfix
The async middleware wrapper now forwards Express next to registration/login rate limiting and authenticated routes. Missing database configuration and common database connectivity failures return a clearer error. No database reset or schema migration is required by this patch.

Copy these files over your existing Git checkout (keep .git and local .env), commit and push. Verify DATABASE_URL in Vercel Production settings and redeploy if changed. Test /api/health, registration, login, refresh, logout and separate-account data isolation. If registration says account already exists, try signing in instead. Never commit database credentials.

Local regression test: `node --test tests/*.test.mjs`. These tests cover middleware forwarding and error propagation, not live PostgreSQL or Vercel integration.
