// Owner: Sarwar. Admin screens (S11, S12). Each section is guarded with the same roles the backend requires.
import { RequireRole } from '../../shared/auth/guards.jsx'
import { ADMIN_SECTIONS, ANY_STAFF, hasAdminSections } from './adminMenu.js'
import AdminHubPage from './AdminHubPage.jsx'
import UsersAdminPage from './UsersAdminPage.jsx'
import ComplaintsAdminPage from './ComplaintsAdminPage.jsx'
import NoShowsAdminPage from './NoShowsAdminPage.jsx'
import CancellationsPage from './CancellationsPage.jsx'
import RefundsPage from './RefundsPage.jsx'
import ReportsPage from './ReportsPage.jsx'
import AuditPage from './AuditPage.jsx'

const PAGES = { users: UsersAdminPage, complaints: ComplaintsAdminPage, 'no-shows': NoShowsAdminPage, cancellations: CancellationsPage, refunds: RefundsPage, reports: ReportsPage, audit: AuditPage }

export const adminRoutes = [
  { path: '/admin', element: <RequireRole staffRoles={ANY_STAFF}><AdminHubPage /></RequireRole> },
  ...ADMIN_SECTIONS.map((s) => { const Page = PAGES[s.key]; return { path: s.path, element: <RequireRole staffRoles={s.roles}><Page /></RequireRole> } }),
]
export const adminNav = [{ to: '/admin', label: 'Admin', visible: hasAdminSections }]
