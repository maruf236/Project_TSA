// Owner: Sarwar. Run: npm test
import test from 'node:test'
import assert from 'node:assert/strict'
import { STAFF_ROLES, isFinal, isSuspended, query, roleLabel, validateOutcome, validateRefundRef, validateSuspend } from './adminRules.js'

test('outcome and reference rules match the backend limits', () => {
  assert.ok(validateOutcome('')); assert.ok(validateOutcome('ab')); assert.ok(validateOutcome('x'.repeat(501))); assert.equal(validateOutcome('Warning sent'), null)
  assert.ok(validateRefundRef('ab')); assert.ok(validateRefundRef('x'.repeat(101))); assert.equal(validateRefundRef('BK-12345'), null)
})
test('suspension: 1 to 365 whole days and a reason', () => {
  assert.deepEqual(validateSuspend({ days: '60', reason: 'Repeated rule breaking' }), {})
  assert.ok(validateSuspend({ days: '0', reason: 'abc' }).days); assert.ok(validateSuspend({ days: '366', reason: 'abc' }).days)
  assert.ok(validateSuspend({ days: '1.5', reason: 'abc' }).days); assert.ok(validateSuspend({ days: '5', reason: 'a' }).reason)
  assert.ok(validateSuspend({ days: '5', reason: 'x'.repeat(301) }).reason)
})
test('suspended or not, and decided or not', () => {
  const now = Date.parse('2026-12-01T00:00:00Z')
  assert.equal(isSuspended({ suspendedUntil: '2026-12-02T00:00:00Z' }, now), true); assert.equal(isSuspended({ suspendedUntil: '2026-11-30T00:00:00Z' }, now), false); assert.equal(isSuspended({ suspendedUntil: null }, now), false)
  assert.equal(isFinal('confirmed'), true); assert.equal(isFinal('dismissed'), true); assert.equal(isFinal('responded'), false)
})
test('roles and query strings', () => {
  assert.equal(STAFF_ROLES.length, 5); assert.equal(roleLabel('payment_reviewer'), 'Payment reviewer'); assert.equal(roleLabel('weird'), 'weird')
  assert.equal(query({ limit: 50, before: undefined, action: '' }), 'limit=50'); assert.equal(query({ email: 'a b' }), 'email=a+b')
})
