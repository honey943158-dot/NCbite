import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { AuthHeader } from '../../components/auth/AuthLayout.jsx'
import FormField from '../../components/ui/FormField.jsx'
import Button from '../../components/ui/Button.jsx'
import Alert from '../../components/ui/Alert.jsx'
import Spinner from '../../components/ui/Spinner.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { getAuthErrorMessage, getErrorCode } from '../../utils/authErrors.js'

export default function Login() {
  const { user, loading, login, isConfigured } = useAuth()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState(null) // { message, code }
  const [status, setStatus] = useState('idle') // idle | submitting | success

  // Logged in → the page they wanted, or /dashboard (which routes by role).
  if (user && !loading) {
    return <Navigate to={location.state?.from?.pathname ?? '/dashboard'} replace />
  }

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!form.email.trim() || !form.password) {
      setError({ message: 'Please enter your email and password.' })
      return
    }
    setStatus('submitting')
    try {
      await login(form.email, form.password)
      setStatus('success') // redirect happens once the profile has loaded
    } catch (err) {
      console.error('[NCBite] Login failed:', err.code, err.message)
      setError({ message: getAuthErrorMessage(err), code: getErrorCode(err) })
      setStatus('idle')
    }
  }

  const busy = status !== 'idle'
  const disabled = !isConfigured || busy

  return (
    <>
      <AuthHeader title="Welcome back" subtitle="Log in to order from your favourite campus cafes." />

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {error && (
          <Alert key={error.message} code={error.code}>
            {error.message}
          </Alert>
        )}
        {status === 'success' && <Alert tone="success">Signed in! Taking you to your dashboard…</Alert>}

        <FormField
          label="Email"
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@university.edu"
          value={form.email}
          onChange={handleChange}
          disabled={disabled}
        />
        <FormField
          label="Password"
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange}
          disabled={disabled}
        />
        <Button type="submit" size="lg" className="w-full" disabled={disabled}>
          {busy ? (
            <>
              <Spinner /> {status === 'success' ? 'Redirecting…' : 'Logging in…'}
            </>
          ) : (
            'Log in'
          )}
        </Button>
        <p className="text-center text-xs text-slate-500">
          Cafe owner or admin? Use the account provided by the NCBite admin.
        </p>
      </form>

      <p className="mt-8 text-center text-sm text-slate-400">
        New to NCBite?{' '}
        <Link to="/signup" replace className="font-semibold text-brand-400 transition-colors duration-300 hover:text-brand-300">
          Create a student account
        </Link>
      </p>
    </>
  )
}
