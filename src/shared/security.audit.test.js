// Owner: Sarwar (S13 security hardening). Static checks of the frontend code and the server settings. Reads the source only.
// It does not replace a real security review or a test of the deployed site.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const FRONT = path.resolve(SRC, '..')
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
const rel = (f) => path.relative(SRC, f).replaceAll('\\', '/')
const code = walk(SRC).filter((f) => /\.jsx?$/.test(f) && !/\.test\.js$/.test(f)).map((f) => ({ f: rel(f), text: fs.readFileSync(f, 'utf8') }))
const nocomment = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1')
const filesWith = (re) => code.filter((c) => re.test(nocomment(c.text))).map((c) => c.f).sort()

test('no way to run text as code or to inject HTML', () => {
  for (const re of [/dangerouslySetInnerHTML/, /\.innerHTML\s*=/, /\beval\(/, /new Function\(/, /document\.write\(/]) assert.deepEqual(filesWith(re), [], String(re))
})
test('the login token is kept in one place only, in sessionStorage', () => {
  assert.deepEqual(filesWith(/ridevai\.token/), ['shared/auth/AuthContext.jsx'])
  assert.deepEqual(filesWith(/\bAuthorization\b/), ['shared/api/client.js'])                          // every request gets its token from the one API client
  assert.deepEqual(filesWith(/localStorage/), ['features/trips/LiveTripPage.jsx'])                   // only unsent GPS points (never the token)
  assert.deepEqual(filesWith(/sessionStorage/), ['features/complaints/complaintsApi.js', 'features/trips/tripsApi.js', 'shared/auth/AuthContext.jsx'])   // two of them are demo (mock) data
})
test('network calls only go through the API client, or to the routing server', () => {
  assert.deepEqual(filesWith(/\bfetch\(/), ['features/map/osrm.js', 'shared/api/client.js'])
  assert.deepEqual(filesWith(/XMLHttpRequest|axios|WebSocket/), [])
})
test('only known outside addresses are used, and never plain http (except local development)', () => {
  const urls = code.flatMap((c) => [...nocomment(c.text).matchAll(/https?:\/\/[^\s'"`)}]+/g)].map((m) => ({ f: c.f, u: m[0] })))
  for (const { f, u } of urls) {
    if (u.startsWith('http://')) assert.match(u, /^http:\/\/localhost/, `${f}: ${u}`)
    else assert.match(u, /^https:\/\/(tile\.openstreetmap\.org|router\.project-osrm\.org|www\.w3\.org)/, `${f}: ${u}`)
  }
})
test('no console output that could leak data', () => {
  assert.deepEqual(filesWith(/console\.log\(/), []); assert.deepEqual(filesWith(/console\.(error|warn)\(/), ['shared/ui/ErrorBoundary.jsx'])
})
test('page changes by script go only where they should', () => {
  assert.deepEqual(filesWith(/window\.location\.(assign|href\s*=|replace)\(?/), ['features/payments/PayPage.jsx', 'shared/ui/ErrorBoundary.jsx'])   // bKash page (address from the server) and the crash screen
})
test('secrets are not in the repository', () => {
  const ignore = fs.readFileSync(path.join(FRONT, '.gitignore'), 'utf8'); assert.ok(/^\.env$/m.test(ignore) && /^dist\/$/m.test(ignore))
  for (const f of ['.env.example', '.env.production.example']) assert.doesNotMatch(fs.readFileSync(path.join(FRONT, f), 'utf8'), /(secret|password|private_key)[ \t]*=[ \t]*\S/i, f)
})
test('the server settings match what the code needs', () => {
  const nginx = fs.readFileSync(path.join(FRONT, 'deploy/nginx.conf.example'), 'utf8')
  for (const needle of ['Strict-Transport-Security', "X-Frame-Options \"DENY\"", 'nosniff', "frame-ancestors 'none'", "script-src 'self'", 'geolocation=(self)',
                        'https://tile.openstreetmap.org', "object-src 'self' blob:", 'blob:', 'location /api/', 'client_max_body_size 8m', 'try_files $uri /index.html']) assert.ok(nginx.includes(needle), `nginx example lacks: ${needle}`)
  assert.doesNotMatch(nginx, /script-src[^;]*unsafe-inline/); assert.doesNotMatch(nginx, /script-src[^;]*unsafe-eval/)
})
test('the production build does not publish readable source', () => assert.match(fs.readFileSync(path.join(FRONT, 'vite.config.js'), 'utf8'), /sourcemap:\s*false/))
