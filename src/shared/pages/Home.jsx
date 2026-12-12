// Owner: Sarwar. Visitors see the public landing page (Ali's A10); logged-in users go straight to their dashboard (Tamim's /dashboard).
import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'
import { FullPageSpinner } from '../ui/Feedback.jsx'
import LandingPage from '../../features/landing/LandingPage.jsx'

export default function Home() {
  const { user, loading } = useAuth()
  if (loading) return <FullPageSpinner />
  if (user) return <Navigate to="/dashboard" replace />
  return <LandingPage />
}
