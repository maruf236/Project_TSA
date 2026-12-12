// Owner: Sarwar (S12, RBAC menu). Which admin screens each staff role sees.
// ONE LINE PER SECTION: tests/test_menu_roles.py compares `roles` with the roles the backend requires for `api`.
export const ADMIN_SECTIONS = [
  { key: 'users', path: '/admin/users', api: '/api/admin/users', roles: ['admin'], label: 'People, roles and suspensions', desc: 'Find a person, give a staff role, suspend or reactivate an account.' },
  { key: 'complaints', path: '/admin/complaints', api: '/api/admin/complaints', roles: ['complaint_officer', 'admin'], label: 'Complaints', desc: 'Read complaints and record the outcome.' },
  { key: 'no-shows', path: '/admin/no-shows', api: '/api/admin/no-shows', roles: ['complaint_officer', 'admin'], label: 'No-show disputes', desc: 'Review no-show reports, responses, evidence and appeals.' },
  { key: 'cancellations', path: '/admin/cancellations', api: '/api/admin/cancellations', roles: ['complaint_officer', 'admin'], label: 'Cancellations', desc: 'See who cancelled which booking and why (read only).' },
  { key: 'refunds', path: '/admin/refunds', api: '/api/admin/payments', roles: ['payment_reviewer', 'admin'], label: 'Payments to refund', desc: 'Payments received for bookings that are no longer active.' },
  { key: 'reports', path: '/admin/reports', api: '/api/admin/reports', roles: ['admin'], label: 'Reports', desc: 'Counts of people, bookings, trips, payments and cases.' },
  { key: 'audit', path: '/admin/audit', api: '/api/admin/audit', roles: ['admin'], label: 'Audit log', desc: 'Who did what, to which record, when and why.' },
]
// Document review is Tamim's screen; it appears in the same menu for the roles the backend allows.
export const REVIEW_SECTION = { key: 'review', path: '/officer', api: '/api/verification/queue', roles: ['verification_officer', 'admin'], label: 'Document review', desc: 'Check identity, licence and registration documents.' }

export const menuFor = (user) => (user ? [...ADMIN_SECTIONS, REVIEW_SECTION].filter((s) => s.roles.includes(user.staffRole)) : [])
export const hasAdminSections = (user) => menuFor(user).some((s) => s.key !== 'review')
export const rolesFor = (key) => ADMIN_SECTIONS.find((s) => s.key === key).roles
export const ANY_STAFF = [...new Set([...ADMIN_SECTIONS, REVIEW_SECTION].flatMap((s) => s.roles))]
