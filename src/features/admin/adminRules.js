// Owner: Sarwar. Pure checks for the admin forms (no React). The backend repeats every one of them.
export const STAFF_ROLES = [
  { value: 'none', label: 'No staff role' }, { value: 'verification_officer', label: 'Verification officer' },
  { value: 'complaint_officer', label: 'Complaint officer' }, { value: 'payment_reviewer', label: 'Payment reviewer' }, { value: 'admin', label: 'Administrator' },
]
const len = (s) => String(s || '').trim().length

export const validateOutcome = (text) => (len(text) < 3 ? 'Write at least 3 characters.' : len(text) > 500 ? 'Please keep it under 500 characters.' : null)
export const validateRefundRef = (ref) => (len(ref) < 3 ? 'Enter the bKash refund reference (at least 3 characters).' : len(ref) > 100 ? 'The reference is too long.' : null)
export function validateSuspend({ days, reason }) {
  const e = {}
  const d = Number(days)
  if (!Number.isInteger(d) || d < 1 || d > 365) e.days = 'Days must be a whole number from 1 to 365.'
  if (len(reason) < 3) e.reason = 'Give a reason (at least 3 characters).'
  else if (len(reason) > 300) e.reason = 'The reason is too long (300 characters at most).'
  return e
}
export const isSuspended = (u, now = Date.now()) => !!u.suspendedUntil && new Date(u.suspendedUntil).getTime() > now
export const isFinal = (status) => status === 'confirmed' || status === 'dismissed'           // a no-show decision that is already made
export const roleLabel = (v) => STAFF_ROLES.find((r) => r.value === v)?.label || v
export const query = (o) => new URLSearchParams(Object.entries(o).filter(([, v]) => v !== '' && v != null)).toString()
