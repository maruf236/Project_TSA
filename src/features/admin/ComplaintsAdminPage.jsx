// S11: complaint queue and decisions.
import { useState } from 'react'
import { Alert, Button, Card, DataTable, FullPageSpinner, Modal, RadioGroup, SelectField, TextAreaField, useToast } from '../../shared/ui/index.js'
import { useApi } from '../../shared/hooks.js'
import { friendlyError } from '../../shared/errors.js'
import { formatDateTime, titleCase } from '../../shared/format.js'
import { decideComplaint, listComplaints } from './adminApi.js'
import { validateOutcome } from './adminRules.js'

export default function ComplaintsAdminPage() {
  const [status, setStatus] = useState('open')
  const { data, error, loading, reload } = useApi(() => listComplaints(status), [status])
  const toast = useToast()
  const [target, setTarget] = useState(null)
  const [decision, setDecision] = useState('resolved')
  const [outcome, setOutcome] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  async function save() {
    const v = validateOutcome(outcome)
    if (v) { setErr(v); return }
    setErr(''); setBusy(true)
    try { await decideComplaint(target.id, decision, outcome); toast('Decision saved. The person was notified.', 'success'); setTarget(null); setOutcome(''); reload() }
    catch (e) { setErr(friendlyError(e)) } finally { setBusy(false) }
  }
  const columns = [
    { key: 'createdAt', header: 'Date', render: (r) => formatDateTime(r.createdAt) },
    { key: 'reporter', header: 'From' }, { key: 'kind', header: 'About', render: (r) => titleCase(r.kind) },
    { key: 'details', header: 'What happened' }, { key: 'status', header: 'Status', render: (r) => titleCase(r.status) },
    { key: 'outcome', header: 'Outcome', render: (r) => r.outcome || '-' },
    { key: 'actions', header: '', render: (r) => (r.status === 'open' ? <Button className="!py-1" onClick={() => { setTarget(r); setErr('') }}>Decide</Button> : null) },
  ]
  return (
    <Card title="Complaints">
      <div className="max-w-xs"><SelectField label="Show" value={status} onChange={(e) => setStatus(e.target.value)} options={[{ value: 'open', label: 'Open' }, { value: 'resolved', label: 'Resolved' }, { value: 'dismissed', label: 'Dismissed' }, { value: 'all', label: 'All' }]} /></div>
      {loading && <FullPageSpinner />}
      {error && <Alert variant="error">{friendlyError(error)}</Alert>}
      {data && <DataTable columns={columns} rows={data} empty="No complaints here." />}
      <Modal open={!!target} title="Decide this complaint" onClose={() => setTarget(null)}>
        {target && <p className="mb-3 text-sm">{target.details}</p>}
        {err && <Alert variant="error">{err}</Alert>}
        <RadioGroup legend="Decision" name="complaint-decision" value={decision} onChange={setDecision} options={[{ value: 'resolved', label: 'Resolved' }, { value: 'dismissed', label: 'Dismissed' }]} />
        <TextAreaField label="Outcome (the person sees this)" required rows={3} maxLength={500} value={outcome} onChange={(e) => setOutcome(e.target.value)} />
        <div className="flex gap-2"><Button loading={busy} onClick={save}>Save decision</Button><Button variant="secondary" onClick={() => setTarget(null)}>Cancel</Button></div>
      </Modal>
    </Card>
  )
}
