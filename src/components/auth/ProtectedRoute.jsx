import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { dashboardPath } from '../../utils/roles.js'
import { FullPageLoader } from '../ui/Spinner.jsx'
import Button from '../ui/Button.jsx'

/**
 * Guards a route by login state and (optionally) role.
 * UI guard only — real protection is enforced by Firestore security rules.
 */
export default function ProtectedRoute({ allow, children }) {
  const { user, profile, role, loading, isConfigured, logout } = useAuth()
  const location = useLocation()

  if (!isConfigured) return <Navigate to="/login" replace />
  if (loading) return <FullPageLoader label="Checking your account…" />
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />

  if (!profile) {
    return (
      <section className="mx-auto max-w-md px-4 pt-40 pb-24 text-center">
        <h1 className="text-2xl font-bold">Account not set up</h1>
        <p className="mt-3 text-slate-400">
          We couldn't find an NCBite profile for this account. Please contact the admin.
        </p>
        <Button className="mt-8" variant="outline" onClick={logout}>
          Log out
        </Button>
      </section>
    )
  }

  if (allow && !allow.includes(role)) {
    return <Navigate to={dashboardPath(role)} replace />
  }

  return children
}
