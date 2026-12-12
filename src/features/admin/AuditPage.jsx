// S12: audit log viewer (FR-053). Newest first; "Load more" asks for the next page after the last id.
import { useState } from 'react'
import { Alert, Button, Card, DataTable, TextField } from '../../shared/ui/index.js'
import { friendlyError } from '../../shared/errors.js'
import { formatDateTime } from '../../shared/format.js'
import { getAudit } from './adminApi.js'

const PAGE = 50

export default function AuditPage() {
  const [prefix, setPrefix] = useState('')
  const [rows, setRows] = useState(null)
  const [more, setMore] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function load(append) {
    setBusy(true); setError('')
    try {
      const page = await getAudit({ limit: PAGE, before: append && rows?.length ? rows[rows.length - 1].id : undefined, action: prefix.trim() })
      setRows(append ? [...rows, ...page] : page); setMore(page.length === PAGE)
    } catch (e) { setError(friendlyError(e)) } finally { setBusy(false) }
  }
  const columns = [
    { key: 'at', header: 'When', render: (r) => formatDateTime(r.at) }, { key: 'actor', header: 'Who', render: (r) => r.actor || 'system' },
    { key: 'action', header: 'Action' }, { key: 'recordType', header: 'Record', render: (r) => (r.recordType ? `${r.recordType} ${String(r.recordId || '').slice(0, 8)}` : '-') },
    { key: 'reason', header: 'Reason', render: (r) => r.reason || '-' },
  ]
  return (
    <Card title="Audit log">
      <form onSubmit={(e) => { e.preventDefault(); load(false) }} className="mb-4 flex items-end gap-2" noValidate>
        <div className="flex-1"><TextField label="Action starts with (for example booking. or noshow.)" value={prefix} onChange={(e) => setPrefix(e.target.value)} /></div>
        <Button type="submit" loading={busy && !rows} className="mb-4">Show</Button>
      </form>
      {error && <Alert variant="error">{error}</Alert>}
      {rows && <DataTable columns={columns} rows={rows} empty="No entries." />}
      {more && <Button variant="secondary" className="mt-3" loading={busy} onClick={() => load(true)}>Load more</Button>}
    </Card>
  )
}
