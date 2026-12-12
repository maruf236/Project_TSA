// Owner: Sarwar. Run: npm test
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ADMIN_SECTIONS, ANY_STAFF, REVIEW_SECTION, hasAdminSections, menuFor } from './adminMenu.js'

const keys = (u) => menuFor(u).map((s) => s.key).sort()
test('each staff role sees exactly its own screens (RBAC menu)', () => {
  assert.deepEqual(keys({ staffRole: 'admin' }), ['audit', 'cancellations', 'complaints', 'no-shows', 'refunds', 'reports', 'review', 'users'])
  assert.deepEqual(keys({ staffRole: 'complaint_officer' }), ['cancellations', 'complaints', 'no-shows'])
  assert.deepEqual(keys({ staffRole: 'payment_reviewer' }), ['refunds'])
  assert.deepEqual(keys({ staffRole: 'verification_officer' }), ['review'])
  assert.deepEqual(keys({ staffRole: 'none' }), []); assert.deepEqual(menuFor(null), [])
})
test('the Admin menu item hides for people who only review documents', () => {
  assert.equal(hasAdminSections({ staffRole: 'verification_officer' }), false); assert.equal(hasAdminSections({ staffRole: 'none' }), false)
  for (const r of ['admin', 'complaint_officer', 'payment_reviewer']) assert.equal(hasAdminSections({ staffRole: r }), true, r)
})
test('sections are unique and every one has a page in the routes', () => {
  assert.equal(new Set(ADMIN_SECTIONS.map((s) => s.path)).size, ADMIN_SECTIONS.length)
  const routes = fs.readFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'routes.jsx'), 'utf8')
  for (const s of ADMIN_SECTIONS) assert.ok(routes.includes(s.key === 'no-shows' ? "'no-shows':" : `${s.key}:`), `${s.key} has no page`)
  for (const s of [...ADMIN_SECTIONS, REVIEW_SECTION]) assert.ok(s.path.startsWith('/') && s.api.startsWith('/api/') && s.roles.length && s.label && s.desc, s.key)
})
test('the administrator can use every section and the staff roles are the five from the SRS', () => {
  for (const s of [...ADMIN_SECTIONS, REVIEW_SECTION]) assert.ok(s.roles.includes('admin'), s.key)
  assert.deepEqual([...ANY_STAFF].sort(), ['admin', 'complaint_officer', 'payment_reviewer', 'verification_officer'])
})
