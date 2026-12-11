import { useState } from 'react'
import { ForgotPasswordForm } from '@/features/auth/components/ForgotPasswordForm'
import { LoginForm } from '@/features/auth/components/LoginForm'

export function LoginPage() {
  const [mode, setMode] = useState('login')

  return (
    <main className="cl-auth-shell">
      {mode === 'login' ? (
        <LoginForm onForgotPassword={() => setMode('forgot')} />
      ) : (
        <ForgotPasswordForm onBack={() => setMode('login')} />
      )}
    </main>
  )
}
