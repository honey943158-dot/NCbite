import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { AuthHeader } from '../../components/auth/AuthLayout.jsx'
import FormField from '../../components/ui/FormField.jsx'
import Button from '../../components/ui/Button.jsx'
import Alert from '../../components/ui/Alert.jsx'
import Spinner from '../../components/ui/Spinner.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { getAuthErrorMessage, getErrorCode } from '../../utils/authErrors.js'

const EMPTY = { name: '', email: '', password: '', confirm: '' }

function validate({ name, email, password, confirm }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Please enter your name.'
  else if (name.trim().length > 60) errors.name = 'Name must be 60 characters or fewer.'
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = 'Please enter a valid email address.'
  if (password.length < 6) errors.password = 'Password must be at least 6 characters.'
  if (confirm !== password) errors.confirm = 'Passwords do not match.'
  return errors
}

export default function Signup() {
  const { user, profile, signup, isConfigured } = useAuth()
  const [form, setForm] = useState(EMPTY)
  const [fieldErrors, setFieldErrors] = useState({})
  const [error, setError] = useState(null) // { message, code }
  const [status, setStatus] = useState('idle') // idle | submitting | success

  // Wait for the profile so we never land on a dashboard before it exists.
  if (user && profile) return <Navigate to="/dashboard" replace />

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
    setFieldErrors((fe) => ({ ...fe, [e.target.name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    const errors = validate(form)
    setFieldErrors(errors)
    if (Object.keys(errors).length) return

    setStatus('submitting')
    try {
      await signup({ name: form.name.trim(), email: form.email, password: form.password })
      setStatus('success') // redirect happens once the profile is available
    } catch (err) {
      console.error('[NCBite] Signup failed:', err.code, err.message)
      setError({ message: getAuthErrorMessage(err), code: getErrorCode(err) })
      setStatus('idle')
    }
  }

  const busy = status !== 'idle'
  const disabled = !isConfigured || busy

  return (
    <>
      <AuthHeader title="Create your account" subtitle="Join NCBite as a student and start ordering in minutes." />

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {error && (
          <Alert key={error.message} code={error.code}>
            {error.message}
          </Alert>
        )}
        {status === 'success' && <Alert tone="success">Account created! Setting up your dashboard…</Alert>}
        <FormField
          label="Full name"
          id="name"
          autoComplete="name"
          placeholder="Aarav Sharma"
          value={form.name}
          onChange={handleChange}
          error={fieldErrors.name}
          disabled={disabled}
        />
        <FormField
          label="Email"
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@university.edu"
          value={form.email}
          onChange={handleChange}
          error={fieldErrors.email}
          disabled={disabled}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            label="Password"
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder="Min. 6 characters"
            value={form.password}
            onChange={handleChange}
            error={fieldErrors.password}
            disabled={disabled}
          />
          <FormField
            label="Confirm password"
            id="confirm"
            type="password"
            autoComplete="new-password"
            placeholder="Repeat password"
            value={form.confirm}
            onChange={handleChange}
            error={fieldErrors.confirm}
            disabled={disabled}
          />
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={disabled}>
          {busy ? (
            <>
              <Spinner /> {status === 'success' ? 'Redirecting…' : 'Creating account…'}
            </>
          ) : (
            'Create student account'
          )}
        </Button>
        <p className="text-center text-xs text-slate-500">
          Cafe owner accounts are set up by the NCBite admin.
        </p>
      </form>

      <p className="mt-8 text-center text-sm text-slate-400">
        Already have an account?{' '}
        <Link to="/login" replace className="font-semibold text-brand-400 transition-colors duration-300 hover:text-brand-300">
          Log in
        </Link>
      </p>
    </>
  )
}
