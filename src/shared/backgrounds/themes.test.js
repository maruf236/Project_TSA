import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { THEMES, themeForPath } from './themes.js'

const here = path.dirname(fileURLToPath(import.meta.url))

test('every page of the app gets the background that fits it', () => {
  const expected = {
    '/': 'hero', '/how-it-works': 'hero',
    '/login': 'auth', '/register': 'auth', '/recover': 'auth', '/verify-email': 'auth', '/verify-phone': 'auth',
    '/search': 'routes', '/offers': 'routes', '/offers/new': 'routes', '/book/12': 'routes', '/bookings': 'routes', '/map-demo': 'routes',
    '/pay/7': 'payments', '/payment/result': 'payments', '/payments': 'payments',
    '/trips': 'trips', '/trips/start/3': 'trips', '/trips/55': 'trips',
    '/admin': 'admin', '/admin/refunds': 'admin', '/officer': 'admin',
    '/dashboard': 'calm', '/profile': 'calm', '/verification': 'calm', '/verification/upload': 'calm', '/rider': 'calm',
    '/notifications': 'calm', '/complaints': 'calm', '/forbidden': 'calm', '/nothing-here': 'calm',
  }
  for (const [p, t] of Object.entries(expected)) assert.equal(themeForPath(p), t, p)
})
test('similar-looking words do not match by accident', () => {
  assert.equal(themeForPath('/payments-extra'), 'calm'); assert.equal(themeForPath('/tripsy'), 'calm'); assert.equal(themeForPath('/administrator'), 'calm')
  assert.equal(themeForPath(undefined), 'hero')
})
test('every theme has a scene, and no scene is left without a theme', () => {
  const scenes = fs.readFileSync(path.join(here, 'scenes.jsx'), 'utf8')
  const block = scenes.match(/export const SCENES = \{([^}]*)\}/)[1]
  const keys = [...block.matchAll(/(\w+):/g)].map((m) => m[1]).sort()
  assert.deepEqual(keys, [...THEMES].sort())
})
test('the background is decoration only: hidden from screen readers, ignores the mouse, respects reduced motion', () => {
  assert.match(fs.readFileSync(path.join(here, 'PageBackground.jsx'), 'utf8'), /aria-hidden="true"/)
  const css = fs.readFileSync(path.join(here, 'backgrounds.css'), 'utf8')
  assert.match(css, /pointer-events:\s*none/); assert.match(css, /prefers-reduced-motion:\s*reduce/)
})
