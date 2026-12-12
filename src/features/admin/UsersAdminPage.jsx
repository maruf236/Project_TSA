// S11: people, staff roles, suspension and reactivation.
import { useState } from 'react'
import { Alert, Button, Card, DataTable, Modal, TextAreaField, TextField, useToast } from '../../shared/ui/index.js'
import { useAuth } from '../../shared/auth/AuthContext.jsx'
import { friendlyError } from '../../shared/errors.js'
import { formatDateTime, titleCase } from '../../shared/format.js'
import { findUsers, reactivateUser, setRole, suspendUser } from './adminApi.js'
import { STAFF_ROLES, isSuspended, validateSuspend } from './adminRules.js'

function RoleCell({ r, disabled, onSave }) {
  const [role, setRoleValue] = useState(r.staffRole)
  return (
    <div className="flex items-center gap-2">
      <select aria-label={`Staff role for ${r.fullName}`} className="rounded border border-slate-300 px-2 py-1 text-sm" value={role} disabled={disabled} onChange={(e) => setRoleValue(e.target.value)}>
        {STAFF_ROLES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <Button variant="secondary" className="!py-1" disabled={disabled || role === r.staffRole} onClick={() => onSave(r, role)}>Save</Button>
    </div>
  )
}

export default function UsersAdminPage() {
  const { user: me } = useAuth()
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [target, setTarget] = useState(null)
  const [form, setForm] = useState({ days: '60', reason: '' })
  const [errs, setErrs] = useState({})
  const [saving, setSaving] = useState(false)

  const load = async () => { try { setRows(await findUsers(email.trim())) } catch (e) { setError(friendlyError(e)) } }
  async function search(ev) {
    ev.preventDefault()
    if (email.trim().length < 2) { setError('Type at least 2 letters of the email.'); return }
    setError(''); setBusy(true); await load(); setBusy(false)
  }
  async function saveRole(u, role) {
    try { await setRole(u.id, role); toast('Role saved.', 'success'); load() } catch (e) { toast(friendlyError(e), 'error') }
  }
  async function reactivate(u) {
    try { await reactivateUser(u.id); toast('Account reactivated.', 'success'); load() } catch (e) { toast(friendlyError(e), 'error') }
  }
  async function suspend() {
    const v = validateSuspend(form); setErrs(v)
    if (Object.keys(v).length) return
    setSaving(true)
    try { await suspendUser(target.id, form.days, form.reason); toast('Account suspended.', 'success'); setTarget(null); setForm({ days: '60', reason: '' }); load() }
    catch (e) { setErrs({ reason: friendlyError(e) }) } finally { setSaving(false) }
  }

  const columns = [
    { key: 'fullName', header: 'Name' }, { key: 'email', header: 'Email' },
    { key: 'category', header: 'Type', render: (r) => titleCase(r.category) },
    { key: 'staffRole', header: 'Staff role', render: (r) => <RoleCell key={`${r.id}-${r.staffRole}`} r={r} disabled={r.id === me.id} onSave={saveRole} /> },
    { key: 'suspendedUntil', header: 'Status', render: (r) => (isSuspended(r) ? `Suspended until ${formatDateTime(r.suspendedUntil)}` : 'Active') },
    { key: 'actions', header: '', render: (r) => r.id === me.id ? <span className="text-xs text-slate-600">This is you</span>
        : isSuspended(r) ? <Button variant="secondary" className="!py-1" onClick={() => reactivate(r)}>Reactivate</Button>
        : <Button variant="danger" className="!py-1" onClick={() => { setTarget(r); setErrs({}) }}>Suspend</Button> },
  ]
  return (
    <Card title="People, roles and suspensions">
      <form onSubmit={search} className="mb-4 flex items-end gap-2" noValidate>
        <div className="flex-1"><TextField label="Find by email (part of it is enough)" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <Button type="submit" loading={busy} className="mb-4">Search</Button>
      </form>
      {error && <Alert variant="error">{error}</Alert>}
      {rows && <DataTable columns={columns} rows={rows} empty="Nobody matches." />}
      <p className="mt-3 text-xs text-slate-600">You cannot change your own role or suspend yourself. Suspending someone blocks every action they try until the date passes or you reactivate them.</p>
      <Modal open={!!target} title={`Suspend ${target?.fullName || ''}`} onClose={() => setTarget(null)}>
        <TextField label="Days (1 to 365)" type="number" min="1" max="365" value={form.days} onChange={(e) => setForm({ ...form, days: e.target.value })} error={errs.days} />
        <TextAreaField label="Reason (recorded in the audit log)" required rows={3} maxLength={300} value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} error={errs.reason} />
        <div className="flex gap-2"><Button variant="danger" loading={saving} onClick={suspend}>Suspend</Button><Button variant="secondary" onClick={() => setTarget(null)}>Cancel</Button></div>
      </Modal>
    </Card>
  )
}
