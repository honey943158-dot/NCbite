import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import AuthLayout from '../../components/auth/AuthLayout.jsx'
import FormField from '../../components/ui/FormField.jsx'
import Button from '../../components/ui/Button.jsx'
import Alert from '../../components/ui/Alert.jsx'
import Spinner from '../../components/ui/Spinner.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { getAuthErrorMessage } from '../../utils/authErrors.js'

export default function Login() {
  const { user, loading, login, isConfigured } = useAuth()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Already logged in → go to the page they wanted, or their role dashboard.
  if (user && !loading) {
    return <Navigate to={location.state?.from?.pathname ?? '/dashboard'} replace />
  }

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) {
      setError('Please enter your email and password.')
      return
    }
    setSubmitting(true)
    try {
      await login(form.email, form.password)
      // Redirect happens automatically once the profile loads.
    } catch (err) {
      setError(getAuthErrorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to order from your favourite campus cafes."
      footer={
        <>
          New to NCBite?{' '}
          <Link to="/signup" className="font-semibold text-brand-400 transition-colors duration-300 hover:text-brand-300">
            Create a student account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {error && <Alert>{error}</Alert>}
        <FormField
          label="Email"
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@university.edu"
          value={form.email}
          onChange={handleChange}
          disabled={!isConfigured || submitting}
        />
        <FormField
          label="Password"
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange}
          disabled={!isConfigured || submitting}
        />
        <Button type="submit" size="lg" className="w-full" disabled={!isConfigured || submitting}>
          {submitting ? (
            <>
              <Spinner /> Logging in…
            </>
          ) : (
            'Log in'
          )}
        </Button>
        <p className="text-center text-xs text-slate-500">
          Cafe owner or admin? Use the account provided by the NCBite admin.
        </p>
      </form>
    </AuthLayout>
  )
}
