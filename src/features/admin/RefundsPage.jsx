// S11: payments received for bookings that are no longer active. The refund itself is paid by hand (for example in the bKash
// merchant panel); this screen records the reference. The refund policy is still an open decision (OR-03).
import { useState } from 'react'
import { Alert, Button, Card, DataTable, FullPageSpinner, Modal, TextField, useToast } from '../../shared/ui/index.js'
import { useApi } from '../../shared/hooks.js'
import { friendlyError } from '../../shared/errors.js'
import { formatBdt, formatDateTime } from '../../shared/format.js'
import { listRefunds, markRefunded } from './adminApi.js'
import { validateRefundRef } from './adminRules.js'

export default function RefundsPage() {
  const { data, error, loading, reload } = useApi(listRefunds, [])
  const toast = useToast()
  const [target, setTarget] = useState(null)
  const [ref, setRef] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  async function save() {
    const v = validateRefundRef(ref)
    if (v) { setErr(v); return }
    setErr(''); setBusy(true)
    try { await markRefunded(target.id, ref); toast('Recorded. The student was notified.', 'success'); setTarget(null); setRef(''); reload() }
    catch (e) { setErr(friendlyError(e)) } finally { setBusy(false) }
  }
  if (loading) return <FullPageSpinner />
  if (error) return <Card title="Payments to refund"><Alert variant="error">{friendlyError(error)}</Alert></Card>
  const columns = [
    { key: 'createdAt', header: 'Paid', render: (r) => formatDateTime(r.createdAt) }, { key: 'student', header: 'Student' }, { key: 'email', header: 'Email' },
    { key: 'trip', header: 'Trip' }, { key: 'amountBdt', header: 'Amount', render: (r) => formatBdt(r.amountBdt) }, { key: 'bkashTrxId', header: 'bKash id', render: (r) => r.bkashTrxId || '-' },
    { key: 'actions', header: '', render: (r) => <Button className="!py-1" onClick={() => { setTarget(r); setErr('') }}>Mark refunded</Button> },
  ]
  return (
    <Card title="Payments to refund">
      <p className="mb-3 text-xs text-slate-600">Money was received but the booking is not active (the seat hold ran out, the booking was cancelled, or the booking was paid twice).</p>
      <DataTable columns={columns} rows={data} empty="No payment needs a refund." />
      <Modal open={!!target} title="Record the refund" onClose={() => setTarget(null)}>
        {target && <p className="mb-3 text-sm">{formatBdt(target.amountBdt)} to {target.student} for {target.trip}.</p>}
        {err && <Alert variant="error">{err}</Alert>}
        <TextField label="bKash refund reference" required value={ref} onChange={(e) => setRef(e.target.value)} />
        <div className="flex gap-2"><Button loading={busy} onClick={save}>Save</Button><Button variant="secondary" onClick={() => setTarget(null)}>Cancel</Button></div>
      </Modal>
    </Card>
  )
}
