import { useState } from 'react'
import { Button, Input } from '@/components/ui'
import { ROUTES } from '@/config/constants'
import { DEMO_USER } from '@/data/seedData'
import { useAuth, useRouter } from '@/hooks/useAppContexts'
import './LoginForm.css'

export function LoginForm({ onForgotPassword }) {
  const { login } = useAuth()
  const { navigate } = useRouter()
  const [email, setEmail] = useState(DEMO_USER.email)
  const [password, setPassword] = useState(DEMO_USER.password)
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = login(email, password)
    if (result.ok) {
      setError('')
      navigate(ROUTES.DASHBOARD)
    } else {
      setError(result.error)
    }
  }

  return (
    <div className="cl-auth-card">
      <h1 className="cl-auth-card__brand">CloseLoop</h1>
      <p className="cl-auth-card__subtitle">Sign in to your account</p>

      <form className="cl-auth-form" onSubmit={handleSubmit} noValidate>
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (error) setError('')
          }}
          placeholder="name@company.com"
          required
        />

        <Input
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            if (error) setError('')
          }}
          placeholder="••••••••"
          required
        />

        {error && (
          <div className="cl-auth-alert cl-auth-alert--error" role="alert">
            {error}
          </div>
        )}

        <Button type="submit" size="lg" fullWidth>
          Sign in
        </Button>
      </form>

      <div className="cl-auth-footer">
        <button
          type="button"
          className="cl-auth-link"
          onClick={onForgotPassword}
        >
          Forgot password?
        </button>
      </div>
    </div>
  )
}
