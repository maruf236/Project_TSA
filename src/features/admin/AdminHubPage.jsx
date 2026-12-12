// S12 "RBAC menu": each staff member sees only the screens their role is allowed to use (the backend enforces it again).
import { Link } from 'react-router-dom'
import { Card } from '../../shared/ui/index.js'
import { useAuth } from '../../shared/auth/AuthContext.jsx'
import { menuFor } from './adminMenu.js'
import { roleLabel } from './adminRules.js'

export default function AdminHubPage() {
  const { user } = useAuth()
  const items = menuFor(user)
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-brand">Administration</h1>
      <p className="text-sm text-slate-700">You are signed in as <strong>{roleLabel(user.staffRole)}</strong>. These are the screens your role can use. Every action you take is recorded in the audit log.</p>
      <ul className="grid gap-4 md:grid-cols-2">
        {items.map((s) => (
          <li key={s.key}><Card title={s.label}><p className="mb-3 text-sm text-slate-700">{s.desc}</p><Link className="text-brand underline" to={s.path}>Open</Link></Card></li>
        ))}
      </ul>
    </div>
  )
}
