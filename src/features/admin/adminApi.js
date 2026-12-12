// Owner: Sarwar. Every endpoint exists in the Flask backend (app/routes/admin.py). Contract: docs/14_admin_api_contract.md
import { apiBlob, get, post } from '../../shared/api/client.js'
import { query } from './adminRules.js'

export const findUsers = (email) => get(`/api/admin/users?${query({ email })}`)
export const setRole = (id, staffRole) => post(`/api/admin/users/${id}/role`, { staff_role: staffRole })
export const suspendUser = (id, days, reason) => post(`/api/admin/users/${id}/suspend`, { days: Number(days), reason: reason.trim() })
export const reactivateUser = (id) => post(`/api/admin/users/${id}/reactivate`, {})

export const listComplaints = (status) => get(`/api/admin/complaints?${query({ status })}`)
export const decideComplaint = (id, status, outcome) => post(`/api/admin/complaints/${id}/decide`, { status, outcome: outcome.trim() })

export const listNoShows = (scope) => get(`/api/admin/no-shows?${query({ scope })}`)
export const noShowEvidence = (id) => apiBlob(`/api/admin/no-shows/${id}/evidence`)
export const decideNoShow = (id, decision, note) => post(`/api/admin/no-shows/${id}/decide`, { decision, note: note.trim() })

export const listCancellations = () => get('/api/admin/cancellations')
export const listRefunds = () => get('/api/admin/payments/needs-refund')
export const markRefunded = (id, reference) => post(`/api/admin/payments/${id}/refunded`, { reference: reference.trim() })

export const getSummary = () => get('/api/admin/reports/summary')
export const getAudit = ({ limit = 50, before, action } = {}) => get(`/api/admin/audit?${query({ limit, before, action })}`)
