// S12: summary report (FR-052).
import { Alert, Card, FullPageSpinner } from '../../shared/ui/index.js'
import { useApi } from '../../shared/hooks.js'
import { friendlyError } from '../../shared/errors.js'
import { formatBdt, titleCase } from '../../shared/format.js'
import { getSummary } from './adminApi.js'

const Counts = ({ title, map }) => (
  <Card title={title}>
    {Object.keys(map).length === 0 ? <p className="text-sm text-slate-600">None yet.</p> : (
      <dl className="space-y-1 text-sm">{Object.entries(map).map(([k, n]) => <div key={k} className="flex justify-between"><dt>{titleCase(k)}</dt><dd className="font-semibold">{n}</dd></div>)}</dl>
    )}
  </Card>
)
const Row = ({ k, v }) => <div className="flex justify-between text-sm"><dt>{k}</dt><dd className="font-semibold">{v}</dd></div>

export default function ReportsPage() {
  const { data: s, error, loading } = useApi(getSummary, [])
  if (loading) return <FullPageSpinner />
  if (error) return <Card title="Reports"><Alert variant="error">{friendlyError(error)}</Alert></Card>
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-brand">Summary report</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="People"><dl className="space-y-1"><Row k="All accounts" v={s.users.total} /><Row k="Students" v={s.users.students} /><Row k="Professionals" v={s.users.professionals} /><Row k="Identity verified" v={s.users.identityVerified} /><Row k="Suspended now" v={s.users.suspended} /></dl></Card>
        <Card title="Rides"><dl className="space-y-1"><Row k="Published offers" v={s.offersPublished} /></dl></Card>
        <Card title="Payments"><dl className="space-y-1"><Row k="Confirmed payments" v={s.payments.confirmedCount} /><Row k="Money received" v={formatBdt(s.payments.confirmedTotalBdt)} /><Row k="Waiting for a refund" v={s.payments.needsRefund} /></dl></Card>
        <Counts title="Bookings" map={s.bookings} /><Counts title="Trips" map={s.trips} /><Counts title="Complaints" map={s.complaints} /><Counts title="No-show reports" map={s.noShows} />
      </div>
    </div>
  )
}
