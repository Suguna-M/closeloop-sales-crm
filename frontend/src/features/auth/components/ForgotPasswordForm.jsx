import { useState } from 'react'
import { Button, Input } from '@/components/ui'
import { DEMO_USER } from '@/data/seedData'
import './LoginForm.css'

export function ForgotPasswordForm({ onBack }) {
  const [email, setEmail] = useState(DEMO_USER.email)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid work email address.')
      return
    }
    setError('')
    setSent(true)
  }

  return (
    <div className="cl-auth-card">
      <h1 className="cl-auth-card__brand">Reset password</h1>
      <p className="cl-auth-card__subtitle">
        Enter your email and we’ll send a reset link.
      </p>

      <form className="cl-auth-form" onSubmit={handleSubmit} noValidate>
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setSent(false)
            if (error) setError('')
          }}
          placeholder="name@company.com"
          required
        />

        {error && (
          <div className="cl-auth-alert cl-auth-alert--error" role="alert">
            {error}
          </div>
        )}

        {sent && (
          <div className="cl-auth-alert cl-auth-alert--success" role="status">
            Reset link sent to {email}. Demo password is{' '}
            <strong>password123</strong>.
          </div>
        )}

        <Button type="submit" size="lg" fullWidth>
          Send reset link
        </Button>
      </form>

      <div className="cl-auth-footer">
        <button type="button" className="cl-auth-link" onClick={onBack}>
          Back to sign in
        </button>
      </div>
    </div>
  )
}
