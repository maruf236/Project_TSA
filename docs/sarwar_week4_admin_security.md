# Frontend Week 4 - Sarwar (S11, S12, S13)
Every admin screen uses the REAL admin API (`app/routes/admin.py`, contract in `docs/14_admin_api_contract.md`).

| Task | Screen | Path | Roles (same as the backend) |
|---|---|---|---|
| S11 | People, staff roles, suspend and reactivate | `/admin/users` | admin |
| S11 | Complaint queue and decisions | `/admin/complaints` | complaint_officer, admin |
| S11 | No-show disputes (response, appeal, evidence, decision) | `/admin/no-shows` | complaint_officer, admin |
| S11 | Cancellations (read only) | `/admin/cancellations` | complaint_officer, admin |
| S11 | Payments to refund (records the refund reference) | `/admin/refunds` | payment_reviewer, admin |
| S12 | Summary report | `/admin/reports` | admin |
| S12 | Audit log viewer with paging and action filter | `/admin/audit` | admin |
| S12 | RBAC menu: each role sees only its own screens | `/admin` | any staff role |

## Behaviour that follows the backend rules
- A person cannot change their own role or suspend themselves (the screen disables it; the backend refuses it too).
- A no-show can be decided only after a response, after 48 hours, or on appeal; officers cannot decide a report they are part of. Confirming a third no-show shows "account suspended for two months"; overturning one on appeal shows "suspension lifted".
- Evidence files are downloaded with the login token and previewed in the page (new shared `BlobPreview`); the backend logs every view.
- Every action is audited by the backend; this week's audit viewer shows them.

## S13 security and deployment
`deploy/nginx.conf.example` (HTTPS, security headers, content policy that matches the map, routing server and document preview, location allowed for GPS, `/api` forwarded to Flask), `deploy/DEPLOY.md` (build, publish, monitoring, honest limits), `.env.production.example`, `ErrorBoundary` (calm crash screen), build without source maps, and two automatic checks: `security.audit.test.js` (9 rules over the code and the server file) and `syntax.smoke.test.js` (every `.js` file parsed by Node; `.jsx` files checked for balanced brackets and closed tags). Both checks were tried against deliberately planted mistakes and caught them.

## Shared changes
`AppLayout.jsx` (menu items can show a badge, used by notifications), `main.jsx` (error boundary), `Home.jsx` (guests see Ali's landing page), `ui/BlobPreview.jsx` + `ui/index.js`, `App.jsx` (admin routes).

## Tests
`adminMenu.test.js` (4), `adminRules.test.js` (4), `security.audit.test.js` (9), `syntax.smoke.test.js` (5).

## Not done / limits (honest)
- Never opened in a browser here; `npm run build` was never run (no internet). The `.jsx` check is a heuristic, not a real parser: run `npm run build` once.
- No automatic reporting of browser errors to a server (see `deploy/DEPLOY.md`).
- Backend deployment, HTTPS certificates, backups, encryption at rest and a malware scan are Sarwar's backend Week 8.
