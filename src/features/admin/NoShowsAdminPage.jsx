// S11 "dispute queue": no-show reports with the response, appeal and evidence, and the officer's decision (FR-047..FR-051).
import { useState } from 'react'
import { Alert, BlobPreview, Button, Card, DataTable, FullPageSpinner, RadioGroup, SelectField, TextAreaField, useToast } from '../../shared/ui/index.js'
import { useApi } from '../../shared/hooks.js'
import { friendlyError } from '../../shared/errors.js'
import { formatDateTime, titleCase } from '../../shared/format.js'
import { decideNoShow, listNoShows, noShowEvidence } from './adminApi.js'
import { isFinal, validateOutcome } from './adminRules.js'

export default function NoShowsAdminPage() {
  const [scope, setScope] = useState('review')
  const { data, error, loading, reload } = useApi(() => listNoShows(scope), [scope])
  const toast = useToast()
  const [sel, setSel] = useState(null)
  const [decision, setDecision] = useState('confirmed')
  const [note, setNote] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  async function save(ev) {
    ev.preventDefault()
    const v = validateOutcome(note)
    if (v) { setErr(v); return }
    setErr(''); setBusy(true)
    try {
      const res = await decideNoShow(sel.id, decision, note)
      toast(res.suspended ? 'Saved. This was the third confirmed no-show: the account is suspended for two months.' : res.reactivated ? 'Saved. The suspension was lifted.' : 'Decision saved.', 'success')
      setSel(null); setNote(''); reload()
    } catch (e) { setErr(friendlyError(e)) } finally { setBusy(false) }
  }
  const columns = [
    { key: 'createdAt', header: 'Reported', render: (r) => formatDateTime(r.createdAt) },
    { key: 'trip', header: 'Trip' }, { key: 'reporter', header: 'Reporter' }, { key: 'accused', header: 'Reported person' },
    { key: 'status', header: 'Status', render: (r) => titleCase(r.status) },
    { key: 'actions', header: '', render: (r) => <Button variant="secondary" className="!py-1" onClick={() => { setSel(r); setErr(''); setNote('') }}>Open</Button> },
  ]
  return (
    <div className="space-y-4">
      <Card title="No-show disputes">
        <p className="mb-3 text-xs text-slate-600">An accusation alone never suspends anyone. You can decide after the person responded, after 48 hours without a response, or on an appeal. You cannot decide a report you are part of.</p>
        <div className="max-w-xs"><SelectField label="Show" value={scope} onChange={(e) => setScope(e.target.value)} options={[{ value: 'review', label: 'Ready for a decision' }, { value: 'all', label: 'All (latest 100)' }]} /></div>
        {loading && <FullPageSpinner />}
        {error && <Alert variant="error">{friendlyError(error)}</Alert>}
        {data && <DataTable columns={columns} rows={data} empty="Nothing is waiting for a decision." />}
      </Card>
      {sel && (
        <Card title={`Report: ${sel.trip}`}>
          <dl className="mb-3 space-y-2 text-sm">
            <div><dt className="font-semibold">What the reporter wrote</dt><dd>{sel.details}</dd></div>
            <div><dt className="font-semibold">Response of the reported person</dt><dd>{sel.response || 'No response yet.'}</dd></div>
            {sel.appeal && <div><dt className="font-semibold">Appeal</dt><dd>{sel.appeal}</dd></div>}
            {sel.decision && <div><dt className="font-semibold">Earlier decision</dt><dd>{titleCase(sel.status)}: {sel.decision}</dd></div>}
          </dl>
          {sel.hasEvidence && <div className="mb-3"><p className="mb-1 text-sm font-semibold">Evidence</p><BlobPreview id={sel.id} load={() => noShowEvidence(sel.id)} alt="Evidence file" /></div>}
          {isFinal(sel.status) && !sel.appeal ? <Alert variant="info">This report was already decided.</Alert> : (
            <form onSubmit={save} noValidate>
              {err && <Alert variant="error">{err}</Alert>}
              <RadioGroup legend={sel.status === 'appealed' ? 'Final decision on the appeal' : 'Decision'} name="noshow-decision" value={decision} onChange={setDecision}
                options={[{ value: 'confirmed', label: 'Confirm the no-show' }, { value: 'dismissed', label: 'Dismiss it' }]} />
              <TextAreaField label="Reason (recorded in the audit log, both people see it)" required rows={3} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} />
              <div className="flex gap-2"><Button type="submit" loading={busy}>Save decision</Button><Button variant="secondary" onClick={() => setSel(null)}>Close</Button></div>
            </form>
          )}
        </Card>
      )}
    </div>
  )
}
