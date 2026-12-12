// S11: read-only list of cancellations for the complaint officers (UC-015).
import { Alert, Card, DataTable, FullPageSpinner } from '../../shared/ui/index.js'
import { useApi } from '../../shared/hooks.js'
import { friendlyError } from '../../shared/errors.js'
import { formatDateTime, titleCase } from '../../shared/format.js'
import { listCancellations } from './adminApi.js'

export default function CancellationsPage() {
  const { data, error, loading } = useApi(listCancellations, [])
  if (loading) return <FullPageSpinner />
  if (error) return <Card title="Cancellations"><Alert variant="error">{friendlyError(error)}</Alert></Card>
  const columns = [
    { key: 'cancelledAt', header: 'Cancelled', render: (r) => formatDateTime(r.cancelledAt) },
    { key: 'trip', header: 'Trip' }, { key: 'departureAt', header: 'Departure', render: (r) => formatDateTime(r.departureAt) },
    { key: 'cancelledBy', header: 'By', render: (r) => titleCase(r.cancelledBy) },
    { key: 'reason', header: 'Reason', render: (r) => (r.reason === 'hold_expired' ? 'Payment time ran out' : r.reason || '-') },
  ]
  return <Card title="Cancellations"><p className="mb-3 text-xs text-slate-600">A cancellation is never counted as a no-show. This list is for information only.</p><DataTable columns={columns} rows={data} empty="No cancellations." /></Card>
}
