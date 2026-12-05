import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { dashboardPath } from '../utils/roles.js'

/** /dashboard → the logged-in user's role dashboard. */
export default function DashboardRedirect() {
  const { role } = useAuth()
  return <Navigate to={dashboardPath(role)} replace />
}
