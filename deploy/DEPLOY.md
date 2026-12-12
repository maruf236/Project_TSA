# Frontend deployment and monitoring (S13)
Owner: Sarwar. The BACKEND deployment (gunicorn, database, HTTPS certificates, backups) is Sarwar's backend Week 8.

## Build and publish
1. On a computer with Node.js 18+: `cd` into the project root (the folder with package.json), `cp .env.production.example .env.production` and edit it, `npm ci`, `npm run build`.
2. Copy the `dist/` folder to the server (for example `/var/www/ridevai/dist`).
3. Put `deploy/nginx.conf.example` in nginx (change the domain and paths), get a certificate (for example `certbot --nginx`), reload nginx.
4. Run the backend with gunicorn on port 8000: `gunicorn -b 127.0.0.1:8000 run:app`, with `.env` set for production (`APP_ENV=production`, `BKASH_MODE=live` or `sandbox`, a long random `JWT_SECRET`).
5. Check: https://your-domain.example opens the landing page, `/health` answers `{"ok": true}`, and the browser developer tools show no red Content-Security-Policy errors.

## What is hardened
Security headers (HTTPS only, no framing, no content sniffing, strict content policy, location allowed for this site only); the token lives in `sessionStorage` and is never put in an address; protected files are fetched with the token; no scripts from other sites; no secrets in the build. `src/shared/security.audit.test.js` checks the code and this file for these rules on every `npm test`.

## Monitoring (what exists and what does not)
- Exists: `/health` (checks the database; point an uptime service such as UptimeRobot at it); nginx access and error logs; the backend request log (method, path, status, time); a screen crash shows a calm message and is written to the browser console (`ErrorBoundary`).
- Does NOT exist: automatic reporting of browser errors to a server. If you want it, add an error-collection service (for example Sentry) and call it from `ErrorBoundary.componentDidCatch`.

## Limits (honest)
`npm run build` and these server settings were never run here (no internet or server). Run the build once and open every screen in the browser with the real headers: a too-strict content policy can block the map tiles, the routing server or the document preview, and the browser console will say which rule to change.
